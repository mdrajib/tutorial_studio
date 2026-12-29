// Drives a full-screen Chrome through one tutorial video while your screen recorder (Camtasia, OBS)
// records. Each scene lasts exactly its slot (longest language + 1 s, same as audio.js), so the full
// narration track lines up with no re-timing. A drawn cursor + click ripple is injected because the
// script never moves the real mouse. Click steps live in projects/<name>/videos.js.
//   node engine/record.js odoo20 A2 bn            (one take per language; the cursor follows that narration)
//   node engine/record.js odoo20 A2 en --dry      (print cue times only, no browser)
//   node engine/record.js odoo20 A2 bn --from A2-S04   (retake from that scene on; splice it in the edit)
//   node engine/record.js odoo20 open odoo/settings    (same Chrome + cursor, driven by your own mouse)
//   node engine/record.js oloinvoicer A5 bn --capture  (no screen recorder: hidden Chrome, writes video/A5.mp4;
//                                                  only for videos with login: false)
//   node engine/record.js oloinvoicer A2 bn --window --to A2-S05   (visible Chrome with address bar, recorded off
//                                                  the screen; waits for you to type secrets and cuts the waits)
//   node engine/record.js oloinvoicer A2 bn --phone --to A2-S05    (Linux: the same at 1080x1920 for Shorts and Reels,
//                                                  on a hidden display; you type secrets into a small viewer)
//   node engine/record.js oloinvoicer A3 bn --hidden              (Linux: --window, on a hidden display the same way)
// Auto-login only on localhost, from the project's .env; on a live site you log in yourself.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright-core');
const { project, scripts, cueNorm, clip, slotOf, hasAudio } = require('./lib');

const p = project(process.argv[2]);
const BASE = (process.env.APP_URL || p.config.url || '').replace(/\/+$/, '');
if (!BASE) throw new Error(`set "url" in projects/${p.name}/project.json or APP_URL in its .env`);
const SCALE = process.env.SCALE || p.config.scale || '1.1'; // browser zoom; 1.5 for bigger on-screen text
const CHROME = process.env.CHROME_PATH || (process.platform === 'linux' ? '/usr/bin/google-chrome' : 'C:/Program Files/Google/Chrome/Application/chrome.exe');
const COLOR = p.config.cursorColor || '#7300d9';
const COUNTDOWN_S = 3; // still seconds before scene 1
const START_IN_S = 15; // on-screen countdown: time to press Record
const CAPTURE = process.argv.includes('--capture');
const PHONE = process.argv.includes('--phone');
// --hidden: the wide take on a hidden display with the viewer, as --phone does, so the screen stays free.
const HIDDEN = PHONE || process.argv.includes('--hidden');
const WINDOW = HIDDEN || process.argv.includes('--window');
const OUT = PHONE ? '1080:1920' : '1920:1080';
const HOME = PHONE ? { x: 250, y: 300 } : { x: 960, y: 540 }; // where the cursor starts
const sleep = (ms) => new Promise((r) => setTimeout(r, Math.max(0, ms)));

// Drawn cursor: follows mousemove, ripples on mousedown, survives page loads via sessionStorage.
const CURSOR_JS = `(() => {
  const COLOR = ${JSON.stringify(COLOR)};
  const start = () => {
    const c = document.createElement('div');
    c.innerHTML = '<svg width="${PHONE ? 46 : 64}" height="${PHONE ? 46 : 64}" viewBox="0 0 24 24"><path d="M4 2l16 9.5-7 1.6-3.6 6.9z" fill="' + COLOR + '" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>';
    c.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;transform:translate(${PHONE ? '-8px,-4px' : '-11px,-5px'});filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))';
    const pos = JSON.parse(sessionStorage.getItem('__cursor') || '[${HOME.x},${HOME.y}]');
    const place = (x, y) => { c.style.left = x + 'px'; c.style.top = y + 'px'; };
    place(...pos);
    document.documentElement.appendChild(c);
    // Hide the real pointer over the page; recorders draw it on their own layer otherwise.
    const hide = document.createElement('style'); hide.textContent = '*{cursor:none!important}${PHONE ? '::-webkit-scrollbar{display:none}' : ''}'; document.documentElement.appendChild(hide);
    // Some pages rebuild the whole document and drop these two: put them back.
    new MutationObserver(() => { if (!c.isConnected) document.documentElement.appendChild(c); if (!hide.isConnected) document.documentElement.appendChild(hide); }).observe(document.documentElement, { childList: true });
    addEventListener('mousemove', (e) => { place(e.clientX, e.clientY); sessionStorage.setItem('__cursor', JSON.stringify([e.clientX, e.clientY])); }, true);
    addEventListener('mousedown', (e) => {
      const r = document.createElement('div');
      r.style.cssText = 'position:fixed;z-index:2147483646;pointer-events:none;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;border:4px solid ' + COLOR + ';background:' + COLOR + '2e;left:' + e.clientX + 'px;top:' + e.clientY + 'px;transition:transform .5s ease-out,opacity .5s ease-out;transform:scale(.3)';
      document.documentElement.appendChild(r);
      requestAnimationFrame(() => { r.style.transform = 'scale(1.4)'; r.style.opacity = '0'; });
      setTimeout(() => r.remove(), 600);
    }, true);
  };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', start) : start();
})();`;

// --capture: Chrome's own frames, each with its time, turned into a steady 1920x1080 30 fps MP4 that
// starts exactly at scene 1, so the full narration track fits at 0:00.
async function startCapture(page, out) {
  const dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'capture-'));
  const cdp = await page.context().newCDPSession(page);
  const frames = [];
  cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
    cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
    const file = path.join(dir, `${String(frames.length).padStart(6, '0')}.jpg`);
    fs.writeFileSync(file, Buffer.from(data, 'base64'));
    frames.push({ file, t: metadata.timestamp });
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 95, maxWidth: 1920, maxHeight: 1080 });
  return async (startMs, endMs) => {
    await cdp.send('Page.stopScreencast').catch(() => {});
    const start = startMs / 1000, end = endMs / 1000;
    // The last frame before the start is what is on screen at 0:00.
    const first = Math.max(0, frames.findLastIndex((f) => f.t <= start));
    const used = frames.slice(first).filter((f) => f.t < end);
    if (!used.length) throw new Error('no frames captured');
    const list = used.map((f, i) => {
      const from = i ? f.t : start;
      return `file '${f.file.replace(/\\/g, '/')}'\nduration ${Math.max(0.001, (used[i + 1]?.t ?? end) - from).toFixed(6)}`;
    });
    list.push(`file '${used[used.length - 1].file.replace(/\\/g, '/')}'`);
    const txt = path.join(dir, 'frames.txt');
    fs.writeFileSync(txt, list.join('\n'));
    fs.mkdirSync(path.dirname(out), { recursive: true });
    require('child_process').execFileSync(require('ffmpeg-static'), [
      '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', txt,
      '-vf', 'fps=30,scale=1920:1080:flags=lanczos,setsar=1', '-t', String(end - start),
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out,
    ], { stdio: ['ignore', 'inherit', 'inherit'] });
    fs.rmSync(dir, { recursive: true, force: true });
    console.log(`  saved ${out} (${used.length} frames)`);
  };
}

// --window: a real, visible Chrome window with its address bar, in its own clean profile (no other tabs,
// bookmarks or extensions), recorded straight off the screen. The screen's top-left 16:9 area is saved,
// so nothing may cover it during the take. A black flash at each end ties the video clock to ours.
const os = require('os');
const { spawn, execFileSync } = require('child_process');
const LINUX = process.platform === 'linux';
// Windows needs ddagrab, so the ffmpeg on PATH; Linux needs x11grab and libx264, which the bundled one has.
const FFMPEG_SCREEN = process.env.FFMPEG_PATH || (LINUX ? require('ffmpeg-static') : 'ffmpeg');
const LINUX_ZOOM = process.env.SCALE || (PHONE ? '2.16' : '1.25'); // 2.16: 1080 px / Chrome's narrowest window, 500
// Linux: Chrome gets a full-screen X display of its own (rootful Xwayland), and only that display is
// recorded, so pop-ups and other windows can't get into the take. Alt+Tab still reaches the desktop.
let xserver, viewer;
async function startDisplay() {
  let n = 80;
  while (fs.existsSync(`/tmp/.X11-unix/X${n}`)) n++;
  xserver = HIDDEN
    ? spawn('Xvfb', [`:${n}`, '-screen', '0', `${OUT.replace(':', 'x')}x24`, '-nolisten', 'tcp', '-noreset'], { stdio: 'ignore' })
    : spawn('Xwayland', [`:${n}`, '-geometry', '1920x1080', '-fullscreen', '-noreset'], { stdio: 'ignore' });
  xserver.on('error', (e) => console.error(`X server: ${e.message}`));
  for (let i = 0; i < 100 && !fs.existsSync(`/tmp/.X11-unix/X${n}`); i++) await sleep(100);
  if (!fs.existsSync(`/tmp/.X11-unix/X${n}`)) throw new Error('the recording display did not start');
  return `:${n}`;
}
const PROFILE = process.env.CHROME_PROFILE || path.join(process.env.LOCALAPPDATA || os.homedir(), 'tutorial-studio', `${p.name}-chrome${PHONE ? '-phone' : ''}`);
async function launchWindow() {
  if (HIDDEN && !LINUX) throw new Error('--phone and --hidden need Linux (Xvfb)');
  const prefs = path.join(PROFILE, 'Default', 'Preferences');
  if (!fs.existsSync(prefs)) {
    fs.mkdirSync(path.dirname(prefs), { recursive: true });
    // No "Save password?" or address bubbles over the take.
    fs.writeFileSync(prefs, JSON.stringify({ credentials_enable_service: false, profile: { password_manager_enabled: false }, autofill: { profile_enabled: false, credit_card_enabled: false } }));
  }
  const display = LINUX ? await startDisplay() : null;
  const env = { ...process.env, ...(display && { DISPLAY: display }) };
  if (display) delete env.WAYLAND_DISPLAY;
  const context = await chromium.launchPersistentContext(PROFILE, {
    env,
    executablePath: CHROME, headless: false, viewport: null, bypassCSP: true, chromiumSandbox: true,
    ignoreDefaultArgs: ['--enable-automation'],
    args: ['--window-position=0,0', '--no-first-run', '--no-default-browser-check', '--hide-crash-restore-bubble', ...(LINUX ? ['--ozone-platform=x11', `--force-device-scale-factor=${LINUX_ZOOM}`] : [])],
  });
  // A rehearsal must not change the account, whatever a step clicks by mistake: only reads get through.
  if (process.env.PAUSE_TEST) await context.route('**/*', (route) => {
    const r = route.request();
    if (/^(GET|HEAD|OPTIONS)$/.test(r.method())) return route.continue();
    console.log(`  rehearsal: blocked ${r.method()} ${r.url().split('?')[0]}`);
    return route.abort();
  });
  await context.addInitScript(CURSOR_JS);
  // No red squiggles under demo names.
  await context.addInitScript("addEventListener('DOMContentLoaded', () => { document.documentElement.spellcheck = false; })");
  // An empty title stops Chrome's "Please fill out this field." tooltip; validation itself is untouched.
  await context.addInitScript("addEventListener('mouseover', (e) => { if (e.target.matches?.('input,select,textarea') && !e.target.title) e.target.title = ''; }, true)");
  // No browser tooltips over the page. Icons in tables keep theirs, since steps find them by it.
  await context.addInitScript("addEventListener('mouseover', (e) => { const el = e.target.closest?.('[title]'); if (el && el.title && !(el.closest('td') && el.matches('a,button'))) el.title = ''; }, true)");
  const page = context.pages()[0] || (await context.newPage());
  const cdp = await context.newCDPSession(page);
  const { windowId } = await cdp.send('Browser.getWindowForTarget');
  const s = await page.evaluate(() => ({ w: screen.width, dpr: devicePixelRatio }));
  if (LINUX) {
    const h = await page.evaluate(() => screen.height);
    await cdp.send('Browser.setWindowBounds', { windowId, bounds: { left: 0, top: 0, width: s.w, height: h } });
    const w = Math.round(s.w * s.dpr), ph = Math.round(h * s.dpr);
    if (Math.abs(w / ph - (PHONE ? 9 / 16 : 16 / 9)) > 0.01) throw new Error(`the recording display is ${w}x${ph}, not ${PHONE ? '9:16' : '16:9'}`);
    if (HIDDEN) {
      viewer = spawn('/usr/bin/python3', [path.join(__dirname, 'viewer.py'), display, FFMPEG_SCREEN, OUT.replace(':', 'x')], { stdio: ['pipe', 'ignore', 'inherit'] });
      viewer.on('error', (e) => console.error(`viewer: ${e.message}`));
      viewer.stdin.on('error', () => {});
    }
    return { context, page, area: HIDDEN ? OUT.replace(':', 'x') : `${w}x${ph}`, display };
  }
  // A little past the captured area, so window edges and rounded corners stay out of it.
  await cdp.send('Browser.setWindowBounds', { windowId, bounds: { left: -8, top: 0, width: s.w + 16, height: Math.round((s.w * 9) / 16) + 16 } });
  const w = Math.floor((s.w * s.dpr) / 2) * 2, h = Math.floor((w * 9) / 16 / 2) * 2;
  return { context, page, area: `${w}x${h}` };
}
const flash = (page, on) => page.evaluate((on) => new Promise((r) => {
  let b = document.getElementById('__flash');
  if (on && !b) { b = document.createElement('div'); b.id = '__flash'; b.style.cssText = 'position:fixed;inset:0;background:#000;z-index:2147483647'; document.documentElement.appendChild(b); }
  if (!on && b) b.remove();
  requestAnimationFrame(() => requestAnimationFrame(r));
}), on);
async function startWindowCapture(page, { area, display }, out) {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const raw = out.replace(/\.mp4$/, '.raw.mkv');
  const ff = spawn(FFMPEG_SCREEN, ['-hide_banner', '-v', 'error', '-y', ...(display
    ? ['-f', 'x11grab', '-framerate', '30', '-draw_mouse', '0', '-video_size', area, '-i', display, '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '12']
    : ['-f', 'lavfi', '-i', `ddagrab=framerate=30:draw_mouse=0:video_size=${area}:offset_x=0:offset_y=0,hwdownload,format=bgra`,
      '-vf', 'format=nv12', '-c:v', 'h264_qsv', '-global_quality', '16']), raw], { stdio: ['pipe', 'inherit', 'inherit'] });
  const exited = new Promise((r) => ff.on('exit', r));
  ff.on('error', (e) => console.error(`ffmpeg: ${e.message}`));
  await flash(page, true);
  await sleep(2500);
  if (ff.exitCode !== null) throw new Error('screen capture did not start');
  await flash(page, false);
  const zero = Date.now(); // the first flash ends here on both clocks
  return async (startMs, endMs, cuts) => {
    await flash(page, true);
    const flashed = Date.now();
    await sleep(1000);
    await flash(page, false);
    ff.stdin.write('q');
    await exited;
    // Middle of the page only: the toolbar never goes black.
    const log = require('child_process').spawnSync(FFMPEG_SCREEN, ['-hide_banner', '-i', raw, '-vf', 'crop=iw/2:ih/2:iw/4:ih/3,scale=320:-2,blackdetect=d=0.4:pix_th=0.05', '-an', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
    const black = [...log.matchAll(/black_start:([\d.]+) black_end:([\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
    if (black.length < 2) throw new Error(`start/end flash not found; the raw take is ${raw}`);
    const base = black[0][1], last = black[black.length - 1][0];
    console.log(`  clock drift over the take: ${(last - base - (flashed - zero) / 1000).toFixed(2)} s`);
    const at = (ms) => base + (ms - zero) / 1000;
    const keep = [];
    let from = startMs;
    for (const [a, b] of cuts.sort((x, y) => x[0] - y[0])) { keep.push([from, a]); from = b; }
    keep.push([from, endMs - 200]); // the end flash can bleed in; the frame before it is held instead
    const parts = keep.filter(([a, b]) => b - a > 20);
    const graph = parts.map(([a, b], i) => `[0:v]trim=${at(a).toFixed(3)}:${at(b).toFixed(3)},setpts=PTS-STARTPTS[v${i}]`).join(';')
      + `;${parts.map((_, i) => `[v${i}]`).join('')}concat=n=${parts.length}:v=1:a=0,fps=30,tpad=stop_mode=clone:stop_duration=1,scale=${OUT}:flags=lanczos,setsar=1[out]`;
    execFileSync(FFMPEG_SCREEN, ['-y', '-v', 'error', '-i', raw, '-filter_complex', graph, '-map', '[out]',
      '-t', ((parts.reduce((n, [a, b]) => n + b - a, 0) + 200) / 1000).toFixed(3), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: ['ignore', 'inherit', 'inherit'] });
    console.log(`  saved ${out} (raw take kept: ${raw})`);
  };
}

function actions(page, start = HOME) {
  let at = { ...start };
  // Eased glide to the element's centre; real mouse events so hover styles show.
  async function moveTo(target, ms = 700) {
    const loc = typeof target === 'string' ? page.locator(target).first() : target;
    await loc.waitFor();
    let b = await loc.boundingBox();
    if (!b) throw new Error(`not visible: ${target}`);
    // Off screen: glide the page there (a jump-cut scroll looks broken on video), then aim.
    const vh = await page.evaluate(() => innerHeight);
    // In a header at the very top there is nowhere to scroll to.
    const top = b.y >= 0 && b.y < 90 && (await page.evaluate(() => scrollY === 0));
    if (!top && (b.y < 90 || b.y + b.height > vh - 40)) {
      await scrollBy(b.y + b.height / 2 - vh / 2, 600);
      await sleep(150);
      b = await loc.boundingBox();
    }
    const to = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
    // Clock-driven, not step-counted: each mouse.move round-trip to Chrome takes time too.
    const begin = Date.now();
    for (let t = 0; t < 1; ) {
      t = Math.min(1, (Date.now() - begin) / ms);
      const e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      await page.mouse.move(at.x + (to.x - at.x) * e, at.y + (to.y - at.y) * e);
      await sleep(8);
    }
    at = to;
  }
  // Timed to the narration: `t` = ms into the current scene (from cue()). The glide starts early so
  // the cursor lands on the item as its name is spoken.
  const GLIDE = 700;
  const until = (t) => sleep(api.sceneStart + t - Date.now());
  async function pointAt(target, t) {
    await until(t - GLIDE);
    await moveTo(target, GLIDE);
  }
  // Arrive ~1 s before the word (rest on a button before clicking), click on it.
  async function clickAt(target, t) {
    await pointAt(target, t - 900);
    await until(t);
    // The page may have shifted since the glide: re-aim at the element's current spot before pressing.
    const loc = typeof target === 'string' ? page.locator(target).first() : target;
    const b = await loc.boundingBox();
    if (b) {
      const to = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
      if (Math.hypot(to.x - at.x, to.y - at.y) > 3) {
        await page.mouse.move(to.x, to.y);
        at = to;
      }
    }
    await page.mouse.down();
    await page.mouse.up();
  }
  async function scrollBy(dy, ms) {
    // The wheel over a focused number field changes its value instead of scrolling.
    await page.evaluate(() => document.activeElement?.type === 'number' && document.activeElement.blur());
    const steps = Math.round(ms / 16);
    for (let i = 0; i < steps; i++) {
      await page.mouse.wheel(0, dy / steps);
      await sleep(16);
    }
  }
  async function smoothScrollTo(selector, ms = 1200) {
    const dy = await page.locator(selector).first().evaluate((el) => el.getBoundingClientRect().top - 120);
    await scrollBy(dy, ms);
  }
  // Click into a field as it is named and type at a readable pace. Demo text only.
  async function typeAt(target, text, t) {
    await pointAt(target, t);
    const loc = typeof target === 'string' ? page.locator(target).first() : target;
    // A page still settling moves the field after the glide, or clears what was typed: aim again, and check.
    for (let i = 0; ; i++) {
      const b = await loc.boundingBox();
      if (b) {
        const to = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
        if (Math.hypot(to.x - at.x, to.y - at.y) > 3) await moveTo(loc, 250);
      }
      await page.mouse.down();
      await page.mouse.up();
      if (await loc.evaluate((el) => el === document.activeElement)) {
        await page.keyboard.type(text, { delay: 30 });
        if ((await loc.inputValue()) === text) return;
        await loc.fill('');
      }
      if (i === 3) throw new Error(`could not type "${text}" into its field`);
      await sleep(150);
    }
  }
  // Stop the narration clock while the owner types a secret; --window cuts this stretch out.
  async function pause(message, done) {
    const begin = Date.now();
    api.pausedAt = page.url();
    console.log(`  PAUSED: ${message}`);
    if (viewer) viewer.stdin.write(`pause ${message}\n`);
    else await page.evaluate((m) => {
      const b = document.createElement('div');
      b.id = '__pause'; b.textContent = m;
      b.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);padding:14px 24px;border-radius:12px;background:#0f172a;color:#fff;font:600 20px system-ui;z-index:2147483646;pointer-events:none';
      document.documentElement.appendChild(b);
    }, message);
    if (process.env.PAUSE_TEST) await sleep(Number(process.env.PAUSE_TEST));
    else await done();
    viewer?.stdin.write('resume\n');
    await page.evaluate(() => document.getElementById('__pause')?.remove()).catch(() => {});
    await page.mouse.move(at.x, at.y);
    await sleep(300);
    const end = Date.now();
    console.log(`  resumed after ${((end - begin) / 1000).toFixed(0)} s`);
    api.sceneStart += end - begin;
    api.paused += end - begin;
    api.cuts.push([begin, end]);
  }
  // A slow save or page load. If the scene overruns, --window cuts the overrun out of this stretch.
  async function wait(done) {
    const begin = Date.now();
    await done();
    api.waits.push([begin, Date.now()]);
  }
  // Work the narration skips over: the clock stops and --window always cuts it out.
  async function skip(done) {
    const begin = Date.now();
    await done();
    await sleep(200);
    const end = Date.now();
    api.sceneStart += end - begin;
    api.paused += end - begin;
    api.cuts.push([begin, end]);
  }
  const api = { sceneStart: Date.now(), paused: 0, cuts: [], waits: [], wait, skip, pause, moveTo, until, pointAt, clickAt, smoothScrollTo, scrollBy, typeAt };
  return api;
}

// cue('dashboard') = ms into the scene when that word is spoken. Each call searches after the previous
// cue, so a repeated word is fine. Pass every language's form: cue('balance', 'ব্যালেন্স'). Words
// match by prefix, so 'workspaces' also finds Bangla "Workspaces-এ".
function cuer(words, id) {
  let from = 0;
  return (...alts) => {
    const i = words.findIndex((w, j) => j >= from && alts.some((a) => cueNorm(w.text).startsWith(a.toLowerCase())));
    if (i < 0) throw new Error(`${id}: no word ${alts.join('/')} in the narration`);
    from = i + 1;
    return words[i].start * 1000;
  };
}

const launch = (kiosk) =>
  chromium.launch({
    executablePath: CHROME,
    headless: CAPTURE,
    ignoreDefaultArgs: ['--enable-automation'], // hides the "controlled by automated software" bar
    // kiosk: no address bar for scripted takes; open mode keeps it reachable (F11 / Ctrl+T).
    args: [kiosk ? '--kiosk' : '--start-fullscreen', `--force-device-scale-factor=${SCALE}`, '--disable-infobars'],
  });
// bypassCSP: a strict script-src blocks waitForFunction and the injected cursor.
async function newPage(browser) {
  const context = await browser.newContext({
    bypassCSP: true,
    ...(CAPTURE
      ? { viewport: { width: Math.round(1920 / SCALE), height: Math.round(1080 / SCALE) }, deviceScaleFactor: Number(SCALE) }
      : { viewport: null }),
  });
  await context.addInitScript(CURSOR_JS);
  return context.newPage();
}

(async () => {
  if (process.argv[3] === 'open') {
    // Pass the path without a leading slash (`open register`): Git Bash rewrites "/register".
    const browser = await launch(false);
    const page = await newPage(browser);
    await page.goto(`${BASE}/${(process.argv[4] || '').replace(/^\/+/, '')}`);
    console.log('Chrome is open; close it when the take is done.');
    await new Promise((r) => browser.on('disconnected', r));
    return;
  }

  const VIDEOS = require(path.join(p.dir, 'videos.js'))({ base: BASE, phone: PHONE });
  const videoId = process.argv[3];
  const lang = process.argv[4] && !process.argv[4].startsWith('--') ? process.argv[4] : p.languages[0];
  const video = VIDEOS[videoId];
  if (!video) throw new Error(`usage: node engine/record.js ${p.name} <${Object.keys(VIDEOS).join('|')}|open> [${p.languages.join('|')}] [--dry] [--from <scene>]`);
  if (!p.languages.includes(lang)) throw new Error(`language must be one of ${p.languages.join(', ')}`);
  const from = process.argv.includes('--from') ? process.argv[process.argv.indexOf('--from') + 1] : null;
  if (from) {
    if (!video.scenes[from]) throw new Error(`no scene ${from} in ${videoId}`);
    const ids = Object.keys(video.scenes);
    video.scenes = Object.fromEntries(ids.slice(ids.indexOf(from)).map((id) => [id, video.scenes[id]]));
  }

  const to = process.argv.includes('--to') ? process.argv[process.argv.indexOf('--to') + 1] : null;
  if (to) {
    if (!video.scenes[to]) throw new Error(`no scene ${to} in ${videoId}`);
    const ids = Object.keys(video.scenes);
    video.scenes = Object.fromEntries(ids.slice(0, ids.indexOf(to) + 1).map((id) => [id, video.scenes[id]]));
  }

  // --skip: a scene that needs another starting state (logged out, say) is taken on its own.
  if (process.argv.includes('--skip')) delete video.scenes[process.argv[process.argv.indexOf('--skip') + 1]];

  // Slots and word timings from the audio. A silent video carries fixed `slots` (ms) and no timings.
  let slot = video.slots, words = {};
  if (!slot) {
    const v = scripts(p).find((x) => x.id === videoId);
    if (!v) throw new Error(`no ## ${videoId}. section in projects/${p.name}/scripts`);
    const missing = Object.keys(video.scenes).filter((id) => !v.scenes.some((s) => s.id === id && hasAudio(p, v, s)));
    if (missing.length) throw new Error(`no audio or word timings for ${missing.join(', ')}; run engine/audio.js ${p.name} ${videoId} first`);
    slot = {};
    for (const s of v.scenes.filter((s) => video.scenes[s.id])) {
      slot[s.id] = slotOf(p, v, s) * 1000;
      words[s.id] = JSON.parse(fs.readFileSync(clip(p, v, s, lang, '.words.json'), 'utf8'));
    }
  }

  // --dry: print when each cursor move lands, from the word timings alone (no browser).
  if (process.argv.includes('--dry')) {
    const stub = new Proxy(() => stub, { get: (_, k) => (k === 'then' ? undefined : k === Symbol.toPrimitive ? () => 0 : stub), apply: () => stub });
    for (const [id, run] of Object.entries(video.scenes)) {
      const log = (kind) => async (_t, t) => console.log(`  ${id} ${kind} at ${(t / 1000).toFixed(1)} s (slot ${slot[id] / 1000} s)`);
      await run(stub, { pause: async () => {}, wait: async () => {}, skip: async () => {}, until: async () => {}, moveTo: async () => {}, smoothScrollTo: async () => {}, scrollBy: async () => {}, pointAt: log('point'), clickAt: log('click'), typeAt: async (_t, _x, t) => log('type')(_t, t) }, cuer(words[id] || [], id));
    }
    return;
  }

  if (CAPTURE && p.config.login && video.login !== false)
    throw new Error(`${videoId} needs a sign-in, which a hidden Chrome can't offer; run it without --capture`);
  const login = p.config.login;
  const autoLogin = /\/\/(localhost|127\.0\.0\.1)[:/]?/.test(BASE) && process.env.DEMO_EMAIL && process.env.DEMO_PASSWORD;
  const win = WINDOW ? await launchWindow() : null;
  const browser = win ? win.context : await launch(true);
  const page = win ? win.page : await newPage(browser);
  try {
    if (login && video.login !== false) {
      await page.goto(BASE + login.path);
      if (autoLogin) {
        await page.fill(login.email, process.env.DEMO_EMAIL);
        await page.fill(login.password, process.env.DEMO_PASSWORD);
        await page.click(login.submit);
      } else {
        console.log('Log in yourself in the Chrome window (live site: the script never types a password).');
      }
      await page.waitForURL(new RegExp(login.landed), { timeout: 0 });
    }
    // A retake can begin on another page: startAt: { 'A2-S06': '/login' }.
    const startAt = from && video.startAt?.[from];
    await page.goto(BASE + (startAt || video.start));
    if (video.ready && !startAt) await video.ready(page);
    if (startAt) await page.waitForLoadState('networkidle').catch(() => {});
    // Put the page as the scene before left it; it returns where the cursor stands.
    const cursorAt = from && (await video.readyAt?.[from]?.(page));
    await page.mouse.move(HOME.x, HOME.y);

    const total = Object.keys(video.scenes).reduce((s, id) => s + slot[id], 0);
    console.log(`${videoId} (${lang}): ${Object.keys(video.scenes).length} scenes, ${(total / 1000).toFixed(0)} s.`);
    // On-page countdown (the terminal is hidden behind full-screen Chrome); trim it out in the edit.
    // Starts by itself so you only press Record; Space starts early.
    if (!CAPTURE && !WINDOW) await page.evaluate(
      (secs) =>
        new Promise((resolve) => {
          const b = document.createElement('div');
          b.style.cssText = 'position:fixed;inset:0;display:grid;place-items:center;text-align:center;background:#0f172a;color:#fff;font:600 30px system-ui;z-index:2147483647';
          document.documentElement.appendChild(b);
          let left = secs;
          // Removed when the countdown ends: left on, it swallowed every Space typed into the page.
          const onKey = (e) => e.code === 'Space' && (e.preventDefault(), done());
          const done = () => (removeEventListener('keydown', onKey), b.remove(), scrollTo(0, 0), resolve());
          const tick = () => {
            b.innerHTML = `Start your screen recorder now<br><span style="font-size:96px">${left}</span>`;
            if (left-- <= 0) return done();
            setTimeout(tick, 1000);
          };
          addEventListener('keydown', onKey);
          tick();
        }),
      START_IN_S
    );
    await sleep(COUNTDOWN_S * 1000);
    console.log('  recording.');

    const outFile = path.join(p.dir, 'video', `${videoId}${PHONE ? '-phone' : ''}${from ? `-from-${from.split('-')[1]}` : ''}${process.env.PAUSE_TEST ? '-test' : ''}.mp4`);
    if (win) {
      // A title of our own, so the owner's other Chrome windows can't match.
      await page.evaluate(() => { window.__t = document.title; document.title = 'tutorial-studio take'; });
      await sleep(400);
      // A click on the empty left margin takes the focus (and its highlight) off the address bar.
      if (LINUX) await page.mouse.click(6, 400);
      else execFileSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'focus-window.ps1'), '-Title', 'tutorial-studio take', '-X', '6', '-Y', '500']);
      await page.evaluate(() => { document.title = window.__t; });
      await sleep(300);
      if (!(await page.evaluate(() => document.hasFocus()))) throw new Error('the page does not have the keyboard focus');
      await page.mouse.move((cursorAt || HOME).x, (cursorAt || HOME).y);
    }
    const stop = win ? await startWindowCapture(page, win, outFile) : CAPTURE ? await startCapture(page, outFile) : null;
    if (stop) await sleep(1000);
    const a = actions(page, cursorAt || HOME);
    let elapsed = 0;
    let t0 = Date.now();
    const rec0 = t0; // recording clock, for the cut points printed below
    const mmss = (ms) => new Date(ms).toISOString().slice(15, 19);
    for (const [id, run] of Object.entries(video.scenes)) {
      console.log(`  ${mmss(Date.now() - rec0)}  ${id}`);
      a.sceneStart = t0 + elapsed;
      a.waits = [];
      await run(page, a, cuer(words[id] || [], id));
      t0 += a.paused;
      a.paused = 0;
      elapsed += slot[id];
      const late = Date.now() - (t0 + elapsed);
      // An overrun (an AI wait, a slow page) pushes the clock, not the next scene's cues; it must be cut.
      if (late > 0) {
        const [begin, end] = a.waits.sort((x, y) => y[1] - y[0] - (x[1] - x[0]))[0] || [0, 0];
        const cut = stop ? Math.max(0, Math.min(late, end - begin - 700)) : 0; // leaves 0.7 s of the wait
        if (cut) a.cuts.push([end - 100 - cut, end - 100]);
        const left = late - cut;
        console.warn(`  ! ${id} ran ${(late / 1000).toFixed(1)} s over: ${(cut / 1000).toFixed(1)} s cut from its wait${left > 40 ? `; STILL ${(left / 1000).toFixed(2)} s TO CUT, ending at ${mmss(Date.now() - rec0)}` : ''}`);
        t0 += late;
      }
      await sleep(t0 + elapsed - Date.now());
    }
    console.log(`  ${mmss(Date.now() - rec0)}  done: stop the recorder.`);
    if (stop) await stop(rec0, Date.now(), a.cuts);
    else await sleep(3000);
    if (win && !process.env.PAUSE_TEST) {
      // Stay open, so a wrong code or an extra step can be finished by hand.
      console.log(`  now at ${page.url()}\n  Chrome stays open until the page moves on from here, or you close it.`);
      page.on('framenavigated', (f) => f === page.mainFrame() && console.log(`  now at ${f.url()}`));
      let closed = false;
      browser.on('close', () => (closed = true));
      while (!closed && a.pausedAt && page.url() === a.pausedAt) await sleep(1000);
      if (!closed) {
        await sleep(6000);
        await page.screenshot({ path: outFile.replace(/\.mp4$/, '.end.png') });
        console.log(`  finished at ${page.url()}`);
      }
    }
  } finally {
    await browser.close();
    viewer?.kill();
    xserver?.kill();
  }
})().catch((e) => {
  console.error(e.message);
  viewer?.kill();
  xserver?.kill();
  process.exitCode = 1;
});
