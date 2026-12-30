// OLO Invoicer click steps, keyed by the ids in scripts/*.md. The scripts folder is a junction to
// Documents\oloinvoicer_tutorial\scripts, so there is one copy of the narration.
// Live site: nothing here types a password. All names typed are invented demo data.

const field = (page, label, nth = 0) => page.getByLabel(label).nth(nth);
const button = (page, text) => page.locator('button:visible', { hasText: text }).first();
// The free page's sign-in box: the header and footer have links with the same words.
const inBox = (page, text) => page.locator('div').filter({ has: page.getByText('Sign in to download') }).filter({ hasText: 'Log in' }).last()
  .locator('button, a').filter({ hasText: new RegExp(`^\\s*${text}\\s*$`, 'i') }).first();
const previewTitle = (page) => page.getByRole('heading', { name: /^(tax )?invoice$/i }).first();

// Point, click, select what is there (number fields start at 0 or 1) and type over it.
async function replace(page, a, target, text, t) {
  await a.pointAt(target, t);
  await page.mouse.down();
  await page.mouse.up();
  await page.keyboard.press('Control+A');
  await page.keyboard.type(text, { delay: 30 });
}

const headerRegister = (page) => page.locator('a:visible', { hasText: /^\s*Register\s*$/ }).first();
// True or false only: what the owner typed is never read out of the page.
const filled = (page, selector, min) => page.locator(selector).evaluateAll((els, min) => els.reduce((n, e) => n + e.value.length, 0) >= min, min);

// DEMO_MOBILE is typed on camera; set it for the real sign-up.
const MOBILE = process.env.DEMO_MOBILE || '01700000000';
// The demo account's email, from this project's .env (not committed).
const EMAIL = process.env.DEMO_EMAIL || 'demo@example.com';

// PAUSE_TEST rehearses: whatever would change the account (saves, uploads, Select) is pointed at, not clicked.
const REHEARSE = !!process.env.PAUSE_TEST;
const press = (a, target, t) => (REHEARSE ? a.pointAt(target, t) : a.clickAt(target, t));
const menuItem = (page, text) => page.locator('a:visible, button:visible').filter({ hasText: new RegExp(`^\\s*${text}\\s*$`) }).first();
const tab = (page, text) => page.locator('button:visible').filter({ hasText: new RegExp(`^\\s*${text}\\s*$`) }).last();
const input = (page, id) => page.locator(`[id="${id}"], [name="${id}"]`).first();
// Some ids are used twice in the invoice page, once hidden; the pop-up's own field comes last.
const shown = (page, id) => page.locator(`[id="${id}"]:visible, [name="${id}"]:visible`).last();

// Saving in Settings logs you out. The login page shows for a moment, the owner types the password, and
// the take goes on in Settings; the waits are cut.
async function loginAgain(page, a) {
  await a.pause('Saving.', async () => {
    await page.waitForURL(/login/, { timeout: 20000 }).catch(async () => {
      console.log(`  ! no login page after saving, now at ${page.url()}`);
      await page.goto(new URL('/login', page.url()).href);
    });
    await page.locator('#password').waitFor();
    await page.waitForTimeout(800);
  });
  await a.until(Date.now() - a.sceneStart + 900);
  await a.pause('Recording is paused. Type the password, then press Tab.', async () => {
    await page.locator('#email').fill(EMAIL);
    await page.locator('#password').click();
    while (!((await filled(page, '#password', 6)) && (await page.evaluate(() => document.activeElement?.id !== 'password')))) await page.waitForTimeout(300);
    await page.locator('button:visible', { hasText: /^\s*Login\s*$/ }).first().click();
    await page.waitForURL(/dashboard/, { timeout: 0 });
    await page.goto(new URL('/dashboard/settings', page.url()).href);
    await tab(page, 'Account').waitFor();
    await page.waitForTimeout(2000);
  });
}

async function upload(page, a, box, file, t, tUpload) {
  if (REHEARSE) {
    await a.pointAt(page.getByText(box), t);
    return a.pointAt(page.locator('button:visible', { hasText: /^\s*Upload\s*$/ }).nth(/Logo/.test(box) ? 0 : 1), tUpload);
  }
  const chosen = page.waitForEvent('filechooser');
  await a.clickAt(page.getByText(box), t);
  await (await chosen).setFiles(require('path').join(__dirname, 'assets', file));
  await a.clickAt(page.locator('button:visible:enabled', { hasText: /^\s*Upload\s*$/ }).first(), tUpload);
}

// A form in a pop-up scrolls inside its own box: bring the target into view there first.
async function reveal(a, target) {
  const dy = await target.evaluate((el) => {
    let p = el.parentElement;
    while (p && !(p.scrollHeight > p.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(p).overflowY))) p = p.parentElement;
    const bottom = Math.min(p ? p.getBoundingClientRect().bottom : innerHeight, innerHeight - 40);
    return Math.max(0, el.getBoundingClientRect().bottom - bottom + 20);
  });
  if (dy) await a.scrollBy(dy, 450);
}

// replace, for number fields that the page may redraw while they are typed into: checked, and typed again.
async function setNumber(page, a, target, text, t) {
  await a.pointAt(target, t);
  await page.mouse.down();
  await page.mouse.up();
  await page.waitForTimeout(150); // a redraw just after the click drops the selection
  await target.selectText();
  await page.keyboard.type(text, { delay: 30 });
  if (typeof page.url() !== 'string') return; // --dry
  for (let i = 0; i < 3 && Number(await target.inputValue()) !== Number(text); i++) {
    await target.selectText();
    await page.keyboard.type(text, { delay: 30 });
    await page.waitForTimeout(100);
  }
  const value = Number(await target.inputValue());
  if (value !== Number(text)) throw new Error(`the number field shows ${value}, not ${text}`);
}

// Chrome saves the file itself, so its download bubble shows the real file name. Resolves to the file's path.
async function chromeDownload(page) {
  const fs = require('fs'), path = require('path');
  const dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'download-'));
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: dir });
  return async () => {
    for (let i = 0; i < 200; i++) {
      const name = fs.readdirSync(dir).find((n) => n.endsWith('.pdf'));
      if (name) return path.join(dir, name);
      await page.waitForTimeout(100);
    }
    throw new Error('the PDF did not download');
  };
}

// The downloaded PDF itself, in a new tab. Opened from the page, so the address bar shows no local folder.
async function openPdf(page, file, view = '') {
  const popup = page.waitForEvent('popup');
  await page.evaluate(([b64, view]) => {
    const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    open(`${URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }))}#toolbar=0&navpanes=0${view}`);
  }, [require('fs').readFileSync(file).toString('base64'), view]);
  return popup;
}

// The phone menu slides in: aim at its items only once it has stopped.
async function openMenu(page, a, t, name) {
  await a.clickAt(page.locator('button.lg\\:hidden:visible').first(), t);
  const box = async () => (await menuItem(page, name).boundingBox().catch(() => null))?.x;
  for (let x = null, i = 0; i < 25; i++) {
    const now = await box();
    if (now >= 0 && now === x) return;
    x = now;
    await page.waitForTimeout(80);
  }
}

// The item form has a Save bar fixed over the bottom of the page: scroll until the target is clear of it.
async function aboveBar(a, target) {
  const dy = await target.evaluate((el) => Math.max(0, el.getBoundingClientRect().bottom - innerHeight + 130));
  if (dy) await a.scrollBy(dy, 500);
}

// A wide table scrolls inside its own box: slide it so its last column shows.
const slideTable = (page, within = page) => within.locator('table tbody tr').first().evaluate((el) => {
  let p = el.parentElement;
  while (p && !(p.scrollWidth > p.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(p).overflowX))) p = p.parentElement;
  p?.scrollBy({ left: p.scrollWidth, behavior: 'smooth' });
});

// False in --dry, where the page is a stand-in.
const isLive = (page) => typeof page.url() === 'string';
const dashboardReady = async (page) => {
  await page.getByText('Collection').first().waitFor();
  await page.waitForTimeout(1500);
};

// Fills a search field and picks the match, off camera.
async function pick(page, id, part, full) {
  await shown(page, id).click();
  await page.keyboard.type(part, { delay: 40 });
  await page.getByText(full, { exact: true }).last().click();
  await page.waitForTimeout(400);
}

// The installment window, and Karim Store's row on the Installment page.
const planBox = (page) => page.locator('div.fixed:visible').filter({ has: page.locator('#installment-amount') }).last();
const planRow = (page) => page.locator('table tbody tr').filter({ hasText: REHEARSE ? /INV\d+/ : 'Karim Store' }).first();
const dmy = (d) => [d.getDate(), d.getMonth() + 1, d.getFullYear()].map((n) => String(n).padStart(2, '0')).join('/');
// Today, n months on; the last day of a shorter month.
const monthsOn = (n) => {
  const d = new Date();
  const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last));
};
// Clicks Create once, only when the form holds the next planned installment, and waits for its row.
async function addInstallment(page, a, t, n, count) {
  if (isLive(page)) {
    const date = await page.locator('#date-picker').inputValue(), amount = await page.locator('#installment-amount').inputValue();
    if (date !== dmy(monthsOn(n)) || Number(amount) !== 400) throw new Error(`the form says ${date} and ${amount}, not ${dmy(monthsOn(n))} and 400`);
  }
  await press(a, planBox(page).locator('button').filter({ hasText: /^\s*Create\s*$/ }).first(), t);
  if (REHEARSE) return;
  await a.wait(() => page.waitForFunction((c) => new RegExp(`PENDING\\s*\\( ${c} \\)`, 'i').test([...document.querySelectorAll('.fixed')].map((e) => e.innerText).join(' ')), count, { timeout: 15000 }));
}

// Karim Store's 1200 invoice that has no schedule yet, and the window that sets one.
const repeatRow = (page) => page.locator('table tbody tr').filter({ hasText: 'Karim Store' }).filter({ hasText: /\b1200\.00/ }).filter({ hasNotText: 'RECURRING' }).first();
const repeatBox = (page) => page.locator('div.fixed:visible').filter({ hasText: 'Enable Recurring Invoice' }).last();
const karimRow = (page) => page.locator('table tbody tr').filter({ hasText: 'Karim Store' }).first();
// The paid 12000 invoice, and the credit note made from it.
const returnRow = (page) => page.locator('table tbody tr').filter({ hasText: 'Karim Store' }).filter({ hasText: /12000\.00/ }).first();
const noteRow = (page) => (REHEARSE
  ? page.locator('table tbody tr').filter({ hasText: /CN\d+/ })
  : page.locator('table tbody tr').filter({ hasText: 'Karim Store' }).filter({ hasText: /2400\.00/ })).first();
// The bill D1 makes.
const billRow = (page) => (REHEARSE
  ? page.locator('table tbody tr').filter({ hasText: /BILL\d+/ })
  : page.locator('table tbody tr').filter({ hasText: 'Dhaka Fabrics' }).filter({ hasText: /16000\.00/ })).first();
// The 16000 bill, and its payment window.
const bigBill = (page) => page.locator('table tbody tr').filter({ hasText: 'Dhaka Fabrics' }).filter({ hasText: /16000\.00/ }).first();
const billBox = (page) => page.locator('div.fixed:visible').filter({ has: page.getByPlaceholder(/Enter amount/) }).last();
// The expense D4 saves (in a rehearsal, whichever is there), and its form.
const costRow = (page) => (REHEARSE
  ? page.locator('table tbody tr').filter({ hasText: /Rent|Utilities/ })
  : page.locator('table tbody tr').filter({ hasText: 'Rent' }).filter({ has: page.locator('td').filter({ hasText: /^\s*5000\s*$/ }) })).first(); // the cell itself: a row's texts run together
const costBox = (page) => page.locator('div.fixed:visible').filter({ has: page.locator('select#cat') }).last();
// Cotton Shirt in the stock report, and one line of its details.
const shirtRow = (page) => page.locator('table tbody tr').filter({ hasText: 'Cotton Shirt' }).first();
const moveRow = (page, qty) => page.locator('table tbody tr').filter({ hasText: qty }).first();
// One item's line in the sales report.
const soldRow = (page, name) => page.locator('table tbody tr').filter({ hasText: name }).first();
// The drawn cursor on an open PDF tab: Chrome's viewer keeps the real mouse to itself, so the page around it
// is told where the cursor goes. x and y are in PDF points; the PDF fills the tab's width (view=FitH).
const onPdf = (pdf, width, x, y, ms = 600) => pdf.frames().find((f) => f.url().startsWith('chrome-extension:')).evaluate(([width, x, y, ms]) => new Promise((done) => {
  const go = (x, y) => dispatchEvent(new MouseEvent('mousemove', { clientX: x, clientY: y }));
  const from = window.__at || [innerWidth * 0.5, innerHeight * 0.45], to = [(x / width) * innerWidth, (y / width) * innerWidth];
  const begin = performance.now();
  const step = () => {
    const t = Math.min(1, (performance.now() - begin) / ms), e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
    go(from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e);
    if (t < 1) return setTimeout(step, 12);
    window.__at = to;
    done();
  };
  step();
}), [width, x, y, ms]);

// The preview and the PDF tab have frames inside them, and each would draw a cursor of its own.
const hideCursor = (frame) => frame.addStyleTag({ content: 'div[style*="2147483647"] { display: none !important }' }).catch(() => {});

// Scrolls a pop-up's own list until the target is in the middle. By the clock: the wheel is slow over big pictures.
const slideInto = (target, ms = 700) => target.evaluate((el, ms) => new Promise((done) => {
  let p = el.parentElement;
  while (p && !(p.scrollHeight > p.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(p).overflowY))) p = p.parentElement;
  if (!p) return done();
  const from = p.scrollTop, box = p.getBoundingClientRect(), b = el.getBoundingClientRect(), begin = performance.now();
  const dy = b.top + b.height / 2 - box.top - box.height * 0.35;
  const step = () => {
    const t = Math.min(1, (performance.now() - begin) / ms), e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
    p.scrollTop = from + dy * e;
    t < 1 ? requestAnimationFrame(step) : done();
  };
  step();
}), ms);

const groupRow = (page) => page.locator('table tbody tr').filter({ hasText: 'Suppliers' }).first();

// Ledger Reports: the entries' table, its rows by type, and its headings.
const ledger = (page) => page.locator('table').filter({ hasText: 'Opening Balance' }).last();
const entry = (page, type) => ledger(page).locator('tr').filter({ has: page.locator('td').filter({ hasText: new RegExp(`^\\s*${type}\\s*$`) }) });
const ledgerHead = (page, text) => ledger(page).locator('tr').first().locator('th, td').filter({ hasText: new RegExp(`^\\s*${text}\\s*$`) }).first();
const slideLedger = (page, left) => ledger(page).evaluate((el, left) => {
  let p = el;
  while (p && !(p.scrollWidth > p.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(p).overflowX))) p = p.parentElement;
  p?.scrollTo({ left, behavior: 'smooth' });
}, left);
// Blurs a table cell holding only a mobile number, before it is ever drawn: the demo account's own number.
const blurMobiles = () => {
  const blur = () => document.querySelectorAll('td').forEach((e) => {
    if (/^\s*(\+?88)?01\d{9}\s*$/.test(e.textContent) && !e.style.filter) e.style.filter = 'blur(9px)';
  });
  new MutationObserver(blur).observe(document, { childList: true, subtree: true, characterData: true });
};

// Karim Store's 2360 invoice in the list, and one of the design pictures in Settings.
const lookRow = (page) => page.locator('table tbody tr').filter({ hasText: 'Karim Store' }).filter({ hasText: /2360\.00/ }).first();
const design = (page, name) => page.locator('button:visible').filter({ hasText: new RegExp(`^\\s*${name}\\s*$`) }).first();
// Opens the PDF off camera and waits until Chrome's download bubble has gone.
async function showPdf(page, a, saved) {
  await a.skip(async () => {
    page.look = await openPdf(page, await saved());
    await page.waitForTimeout(6000);
    for (const f of page.look.frames()) if (!f.url().startsWith('chrome-extension:')) await hideCursor(f);
    await onPaper(page.look, 300, 200, 50);
  });
}
// onPdf for an A4 page at its own size, in the middle of the tab. x and y are in points on the paper.
async function onPaper(pdf, x, y, ms) {
  const w = await pdf.frames().find((f) => f.url().startsWith('chrome-extension:')).evaluate(() => innerWidth);
  const full = Math.max(595, w / (4 / 3)); // the tab's width in points
  await onPdf(pdf, full, x + (full - 595) / 2, y, ms);
}

// New Attribute's fields by line, and the item's Product Attributes window (its lists show names in small letters).
const attrField = (page, name, n) => page.getByPlaceholder(name, { exact: true }).nth(n);
const attrBox = (page) => page.locator('div.fixed:visible').filter({ hasText: 'Configure attributes and their values' }).last();
// A rehearsal saves nothing: from here on the page is told that Size exists. Only this browser sees it.
async function pretendSize(page) {
  const json = (r, data) => r.fulfill({ contentType: 'application/json', body: JSON.stringify({ success: true, data }) });
  await page.route(/api\/backend\/attributes$/, (r) => json(r, [{ id: 901, attributename: 'size', inputtype: 'pills' }]));
  await page.route(/api\/backend\/attributes\/details\//, (r) => json(r, ['m', 'l', 'xl'].map((attrclass, i) => ({ id: 910 + i, attrclass }))));
}

// Settings > Email for G4. The real setup is saved beforehand, off camera, by the owner. In the take the page is told it
// isn't there yet; the recorded Save is answered here and never reaches the site. The real password never gets to the page.
async function emailNotYet(page) {
  let saved = false;
  await page.route(/\/api\/backend\/users\/\d+$/, async (route) => {
    const method = route.request().method();
    if (method === 'PATCH') {
      saved = true;
      return route.fulfill({ contentType: 'application/json', body: JSON.stringify({ success: true }) });
    }
    if (method !== 'GET') return route.abort();
    const response = await route.fetch();
    const body = await response.json();
    const u = body.result || body.data;
    if (!u || !u.xmailuser) throw new Error('email is not set up in this account');
    Object.assign(u, saved ? { xmailpass: 'x'.repeat(16) } : { xmailuser: '', xmailpass: '', xmailhost: '', xmailport: '' });
    return route.fulfill({ response, json: body });
  });
}
const mailField = (page, name) => page.locator(`input[name="${name}"]:visible`).last();

// The payment window's x. Its other button records the payment, so a button with words is never clicked.
async function closePayment(page) {
  if (!isLive(page)) return;
  const x = page.locator('div.fixed:visible').filter({ has: page.getByPlaceholder(/Enter amount/) }).last().locator('button').filter({ hasText: /^\s*$/ });
  if ((await x.count()) !== 1) throw new Error('the payment window should have one button without words, its x');
  await x.click();
}
const payBox = (page) => page.locator('div').filter({ has: page.getByText('Remaining Amount') }).filter({ has: page.getByPlaceholder(/Enter amount/) }).filter({ has: page.locator('button') }).last();

// Opens a link inside a menu group, opening the menu (phone) and the group only when they are shut.
async function menuTo(page, a, group, item, t) {
  const link = menuItem(page, item);
  const reach = async (l) => isLive(page) && (await l.isVisible()) && l.evaluate((el) => {
    const r = el.getBoundingClientRect();
    return el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
  });
  const burger = page.locator('button.lg\\:hidden:visible').first();
  if (!(await reach(menuItem(page, group))) && isLive(page) && (await burger.isVisible())) await openMenu(page, a, t - 2900, group);
  if (!(await reach(link))) await a.clickAt(menuItem(page, group), t - 1300);
  await a.clickAt(link, t);
}

// phone: the 9:16 take, where the menus sit behind a button.
module.exports = ({ phone } = {}) => ({
  A2: {
    start: '/',
    startAt: { 'A2-S06': '/login', 'A2-S07': '/login', 'A2-S08': '/dashboard' },
    login: false,
    ready: async (page) => {
      await headerRegister(page).waitFor();
    },
    scenes: {
      'A2-S01': async (page, a, cue) => {
        await a.scrollBy(700, 1100);
        await a.scrollBy(-700, 900);
        const t = cue('account', 'অ্যাকাউন্ট');
        if (phone) {
          await a.clickAt(page.getByRole('button', { name: 'Toggle menu' }), t);
          await a.moveTo(headerRegister(page));
        } else await a.pointAt(headerRegister(page), t);
      },
      'A2-S02': async (page, a, cue) => {
        await a.clickAt(headerRegister(page), cue('register'));
        await page.waitForURL(/register/);
        await page.waitForLoadState('load');
        await a.typeAt(page.locator('#name'), 'Rahim Ahmed', cue('name', 'নাম'));
        await a.typeAt(page.locator('#email'), EMAIL, cue('email', 'ইমেইল'));
        await a.typeAt(page.locator('#mobile'), MOBILE, cue('mobile', 'মোবাইল'));
      },
      'A2-S03': async (page, a, cue) => {
        await a.clickAt(page.locator('#password'), cue('password', 'পাসওয়ার্ড'));
        await a.pause('Recording is paused. Type the password, then press Tab.', async () => {
          while (!((await filled(page, '#password', 6)) && (await page.evaluate(() => document.activeElement?.id !== 'password')))) await page.waitForTimeout(300);
        });
        await a.typeAt(page.locator('#organization'), 'Shapla Traders', cue('organization'));
        await a.typeAt(page.locator('#address'), 'Dhaka, Bangladesh', cue('address', 'ঠিকানা'));
      },
      'A2-S04': async (page, a, cue) => {
        await a.pointAt(page.locator('#about_us'), cue('heard', 'শুনেছেন'));
        await page.locator('#about_us').selectOption({ label: 'Facebook' });
        await a.pointAt(page.getByText('Terms & Conditions').first(), cue('terms', 'শর্তগুলো'));
        await a.clickAt(page.locator('button:visible', { hasText: /^\s*Register\s*$/ }).first(), cue('register'));
      },
      // The owner reads the code in their own inbox, off camera, and types it here.
      'A2-S05': async (page, a, cue) => {
        await a.pause('Waiting for the code page.', async () => {
          await page.locator('#organization').waitFor({ state: 'hidden', timeout: 0 });
          await page.locator('input:visible').first().waitFor({ timeout: 0 });
        });
        const code = page.locator('input:visible').first();
        await a.pointAt(code, cue('code', 'কোড'));
        await a.clickAt(code, cue('enter', 'বসিয়ে'));
        await a.pause('Recording is paused. Type the code from your email. Do not click the button; it is clicked for you.', async () => {
          while (!(await filled(page, 'input:visible', 4).catch(() => true))) await page.waitForTimeout(300);
          await page.waitForTimeout(4000);
        });
        await a.until(cue('spam', 'স্প্যাম') + 1200);
        const submit = page.locator('button:visible', { hasText: 'Verify' }).first();
        await a.moveTo(submit);
        await page.mouse.down();
        await page.mouse.up();
      },
      'A2-S06': async (page, a, cue) => {
        await a.typeAt(page.locator('#email'), EMAIL, cue('email', 'ইমেইল'));
        await a.clickAt(page.locator('#password'), cue('password', 'পাসওয়ার্ড'));
        await a.pause('Recording is paused. Type the password, then press Tab.', async () => {
          while (!((await filled(page, '#password', 6)) && (await page.evaluate(() => document.activeElement?.id !== 'password')))) await page.waitForTimeout(300);
        });
        await a.clickAt(page.locator('button:visible', { hasText: /^\s*Login\s*$/ }).first(), cue('login'));
        await a.pause('Opening the dashboard.', async () => {
          await page.waitForURL(/dashboard/, { timeout: 0 });
          await page.waitForLoadState('networkidle').catch(() => {});
          await page.waitForTimeout(1500);
        });
      },
      // Taken on its own while logged out: --from A2-S07 --to A2-S07. Then --from A2-S06 --skip A2-S07.
      'A2-S07': async (page, a, cue) => {
        await a.pointAt(page.getByText('Forgot Password?').first(), cue('forgot'));
      },
      'A2-S08': async (page, a, cue) => {
        const t = cue('logo', 'লোগো');
        if (phone) await a.clickAt(page.locator('button.lg\\:hidden:visible').first(), 700);
        const settings = page.locator('a:visible, button:visible').filter({ hasText: /^\s*Settings\s*$/ }).first();
        // The phone menu slides in: aim only once it has stopped.
        for (let x = null; phone; ) {
          const now = (await settings.boundingBox())?.x;
          if (now >= 0 && now === x) break;
          x = now;
          await page.waitForTimeout(80);
        }
        if (await settings.count()) await a.pointAt(settings, t);
        else console.log('  ! no Settings item found; the cursor stays still');
      },
    },
  },
  A3: {
    start: '/dashboard',
    login: false, // the recording profile is already signed in to the demo account
    // Settings reopens on the tab used last, so leave it on Account.
    ready: async (page) => {
      await page.goto(new URL('/dashboard/settings', page.url()).href);
      await tab(page, 'Account').click();
      await page.waitForTimeout(1000);
      await page.goto(new URL('/dashboard', page.url()).href);
      await page.getByText('Collection').first().waitFor();
    },
    scenes: {
      'A3-S01': async (page, a, cue) => {
        const t = cue('settings');
        if (phone) {
          await a.clickAt(page.locator('button.lg\\:hidden:visible').first(), t - 1900);
          await page.waitForTimeout(500);
        }
        await a.clickAt(menuItem(page, 'Settings'), t);
      },
      'A3-S02': async (page, a, cue) => {
        await a.pointAt(page.getByText('ACCOUNT INFORMATION').first(), cue('account', 'অ্যাকাউন্টের'));
        await a.clickAt(button(page, 'Manage Account'), cue('manage'));
        await a.pointAt(button(page, 'Save Changes'), cue('save'));
      },
      'A3-S03': async (page, a, cue) => {
        await a.pointAt(input(page, 'org'), cue('organization'));
        await a.pointAt(input(page, 'phone'), cue('mobile', 'মোবাইল'));
        await replace(page, a, input(page, 'address1'), 'Shop 5, Market Road', cue('address', 'ঠিকানা'));
        await replace(page, a, input(page, 'city'), 'Dhaka', cue('city', 'শহর'));
        await replace(page, a, input(page, 'country'), 'Bangladesh', cue('country', 'দেশ'));
        await a.pointAt(input(page, 'email'), cue('email', 'ইমেইলটা'));
        await press(a, button(page, 'Save Changes'), cue('save'));
        await loginAgain(page, a);
      },
      'A3-S04': async (page, a, cue) => {
        await a.pointAt(page.getByText('Click to upload Logo'), cue('logo', 'লোগো'));
        await upload(page, a, 'Click to upload Logo', 'shapla-logo.png', cue('click', 'ক্লিক'), cue('upload'));
        const t = cue('signature', 'সিগনেচারটাও');
        await upload(page, a, 'Click to upload Signature', 'signature.png', t, t + 1800);
      },
      'A3-S05': async (page, a, cue) => {
        await a.clickAt(tab(page, 'Invoice'), cue('invoice'));
        await a.pointAt(input(page, '04'), cue('prefix'));
        await replace(page, a, input(page, '04'), 'INV', cue('write', 'ইনভয়েসের'));
        await replace(page, a, input(page, '06'), 'QT', cue('quotations', 'কোটেশনের'));
      },
      'A3-S06': async (page, a, cue) => {
        await a.pointAt(input(page, '01'), cue('tax'));
        await a.pointAt(input(page, 'currency'), cue('currency'));
        await input(page, 'currency').selectOption({ label: 'BDT' });
        await a.pointAt(input(page, 'unit'), cue('unit'));
        await input(page, 'unit').selectOption({ label: 'Pcs' });
        await a.pointAt(input(page, '01'), cue('zero', 'শূন্য'));
      },
      'A3-S07': async (page, a, cue) => {
        await a.pointAt(input(page, 'logostatus'), cue('logo'));
        await press(a, button(page, 'Save Settings'), cue('save'));
        await loginAgain(page, a);
      },
      'A3-S08': async (page, a, cue) => {
        await a.clickAt(tab(page, 'Document Template'), cue('document'));
        await a.until(cue('nine', 'নয়টা'));
        await a.scrollBy(500, 900);
        await a.clickAt(button(page, 'StyleTwo'), cue('click', 'ক্লিক'));
        const t = cue('select');
        await press(a, tab(page, 'Select'), t);
        if (REHEARSE) await tab(page, 'Cancel').click();
      },
      'A3-S09': async () => {},
    },
  },
  // Creates Karim Store, Cotton Panjabi and one invoice. The Clothing category must exist already. A rehearsal
  // saves nothing: it uses Test Customer, Test Item and INV1, which are on the wide demo account.
  A4: {
    start: '/dashboard',
    login: false,
    ready: async (page) => {
      await page.getByText('Collection').first().waitFor();
      await page.waitForTimeout(1500);
    },
    scenes: {
      'A4-S01': async (page, a, cue) => {
        await a.clickAt(menuItem(page, 'New Invoice'), cue('new'));
        await page.waitForURL(/new-invoice/);
        await shown(page, 'customerName').waitFor();
      },
      'A4-S02': async (page, a, cue) => {
        await a.clickAt(button(page, 'New Partner'), cue('new'));
        const save = button(page, 'Save Partner');
        await save.waitFor();
        await a.typeAt(shown(page, 'name'), 'Karim Store', cue('name', 'নাম'));
        await a.typeAt(shown(page, 'xemail'), 'karim@example.com', cue('email', 'ইমেইল'));
        await a.typeAt(shown(page, 'phone'), MOBILE, cue('phone', 'ফোন'));
        const t = cue('address', 'ঠিকানা');
        await reveal(a, shown(page, 'address1'));
        await a.typeAt(shown(page, 'address1'), 'Dhaka', t);
        await reveal(a, save);
        await press(a, save, cue('save'));
        if (REHEARSE) await tab(page, 'Cancel').click();
        await save.waitFor({ state: 'hidden' });
      },
      'A4-S03': async (page, a, cue) => {
        const [part, full] = REHEARSE ? ['Test', 'Test Customer'] : ['Karim', 'Karim Store'];
        await a.typeAt(shown(page, 'customerName'), part, cue('name', 'নামটা'));
        await a.clickAt(page.getByText(full, { exact: true }).last(), cue('choose', 'বেছে'));
        await a.pointAt(shown(page, 'customerEmail'), cue('email', 'ইমেইল'));
        await a.pointAt(shown(page, 'customerAddress'), cue('address', 'ঠিকানা'));
        await a.pointAt(shown(page, 'customerMobileNumber'), cue('mobile', 'মোবাইল'));
      },
      'A4-S04': async (page, a, cue) => {
        await a.clickAt(button(page, 'New Item'), cue('new'));
        const create = button(page, 'Create Item');
        await create.waitFor();
        await a.typeAt(shown(page, 'desc'), 'Cotton Panjabi', cue('name', 'নাম'));
        await a.pointAt(shown(page, 'xunitsale'), cue('unit'));
        await shown(page, 'xunitsale').selectOption({ label: 'Pcs' });
        await a.pointAt(shown(page, 'xtype'), cue('category'));
        await shown(page, 'xtype').selectOption({ label: 'Clothing' });
        const t = cue('price', 'দাম');
        await a.until(t - 1200);
        await reveal(a, shown(page, 'stdprice'));
        await setNumber(page, a, shown(page, 'stdprice'), '1200', t);
        await reveal(a, create);
        await press(a, create, cue('create'));
        if (REHEARSE) await tab(page, 'Cancel').click();
        await create.waitFor({ state: 'hidden' });
        // Wait by the item line: the next scene names it at once.
        await a.moveTo(shown(page, 'itemName-0'));
      },
      'A4-S05': async (page, a, cue) => {
        const [part, full] = REHEARSE ? ['Test', 'Test Item'] : ['Cotton', 'Cotton Panjabi'];
        await a.typeAt(shown(page, 'itemName-0'), part, cue('item', 'পণ্যটা'));
        await a.clickAt(page.getByText(full, { exact: true }).last(), cue('line', 'বেছে'));
        await setNumber(page, a, shown(page, 'itemxqty-0'), '2', cue('quantity'));
        await a.pointAt(shown(page, 'itemPrice-0'), cue('price', 'দামটা'));
        await a.pointAt(page.locator('button.rounded-full.border-violet-500:visible').first(), cue('plus', 'প্লাস'));
      },
      'A4-S06': async (page, a, cue) => {
        const total = page.getByText(/^Total:/).last();
        // Total goes to the bottom edge, so that on the wide page the customer's name stays in view too.
        await a.scrollBy(await total.evaluate((el) => el.getBoundingClientRect().bottom - innerHeight + 50), 900);
        const numbers = page.locator('input[type=number]:visible');
        await setNumber(page, a, numbers.nth(-2), '100', cue('discount'));
        await setNumber(page, a, numbers.nth(-1), '60', cue('shipping'));
        const t = cue('total', 'মোট');
        await a.pointAt(total, t);
        if (phone) {
          await a.until(t + 1700);
          await a.moveTo(shown(page, 'customerName'));
        }
      },
      'A4-S07': async (page, a, cue) => {
        await a.pointAt(shown(page, 'customerName'), cue('name', 'নাম'));
        await a.pointAt(page.getByText(/^Total:/).last(), cue('total', 'মোট'));
        await press(a, tab(page, 'Save'), cue('save'));
        if (REHEARSE) {
          await page.goto(new URL('/dashboard/invoice/update/INV1', page.url()).href);
          await button(page, 'Download PDF').waitFor();
        } else await page.getByText(/Invoice No/).first().waitFor({ timeout: 20000 });
        const t = cue('number', 'নিজস্ব');
        await a.until(t - 1500);
        await a.scrollBy(-(await page.evaluate(() => scrollY)), 700);
        await a.pointAt(page.getByText(/INV\d+/).first(), t);
        await a.until(t + 700);
        await a.moveTo(button(page, 'Download PDF'));
      },
      'A4-S08': async (page, a, cue) => {
        const live = page instanceof Object && typeof page.url() === 'string'; // false in --dry
        const saved = live && (await chromeDownload(page));
        await a.clickAt(button(page, 'Download PDF'), cue('download'));
        const pdf = live && (await openPdf(page, await saved()));
        await a.until(cue('email', 'ইমেইলে') + 2600);
        if (!live) return;
        await pdf.close();
        await page.bringToFront();
        await a.moveTo(button(page, 'Download PDF'), 1); // the tab switch moves the pointer
      },
      'A4-S09': async (page, a, cue) => {
        await a.pointAt(menuItem(page, 'Payment'), cue('payment'));
      },
    },
  },
  // Creates the Suppliers group and Dhaka Fabrics. Needs Karim Store, which A4 makes. A rehearsal saves nothing.
  B1: {
    start: '/dashboard',
    login: false,
    ready: async (page) => {
      await page.getByText('Collection').first().waitFor();
      await page.waitForTimeout(1500);
    },
    scenes: {
      'B1-S01': async (page, a, cue) => {
        const t = cue('master');
        if (phone) await openMenu(page, a, t - 1900, 'Master Data');
        await a.clickAt(menuItem(page, 'Master Data'), t);
        await a.clickAt(menuItem(page, 'Partners'), cue('partners'));
        await page.waitForURL(/customers/);
        await page.locator('#customer-search').waitFor();
      },
      'B1-S02': async (page, a, cue) => {
        const name = (row) => row.locator('td').nth(3);
        const rows = page.locator('table tbody tr');
        await a.pointAt(name(rows.first()), cue('business', 'ব্যবসা'));
        await a.pointAt(name(rows.nth(1)), cue('buy', 'কেনে'));
        await a.pointAt(name(rows.last()), cue('people', 'যাদের'));
      },
      'B1-S03': async (page, a, cue) => {
        await a.clickAt(tab(page, 'Add Partner'), cue('add'));
        await button(page, 'Create Partner').waitFor();
        await a.typeAt(shown(page, 'name'), process.env.PARTNER || 'Dhaka Fabrics', cue('name', 'নাম'));
        await a.typeAt(shown(page, 'phone'), MOBILE, cue('phone', 'ফোন'));
        await a.typeAt(shown(page, 'email'), process.env.PARTNER_EMAIL || 'fabrics@example.com', cue('email', 'ইমেইল'));
        await a.pointAt(page.getByText('*', { exact: true }).last().or(shown(page, 'name')).first(), cue('red', 'লাল'));
        await a.pointAt(shown(page, 'phone'), cue('phone', 'ফোন'));
        await a.pointAt(shown(page, 'email'), cue('email', 'ইমেইল'));
      },
      'B1-S04': async (page, a, cue) => {
        await a.clickAt(tab(page, '\\+?\\s*Add New'), cue('add'));
        const group = shown(page, 'grup');
        await a.typeAt(group, 'Suppliers', cue('suppliers'));
        const v = cue('vip');
        // GROUP_SAVED: the account has the group from an earlier take, so it isn't made twice.
        if (process.env.GROUP_SAVED) await a.pointAt(button(page, 'Save Group'), v + 900);
        else await press(a, button(page, 'Save Group'), v + 900);
        // The box stays open after saving; its x closes it.
        await a.clickAt(group.locator('xpath=ancestor::div[contains(@class,"fixed")][1]//button').first(), v + 2900);
        await group.waitFor({ state: 'hidden' });
        await a.pointAt(shown(page, 'xgroupid'), cue('sms'));
        await shown(page, 'xgroupid').selectOption({ label: REHEARSE ? 'Newsletter Subscribers' : 'Suppliers' }, { timeout: 3000 })
          .catch(() => console.log('  ! the new group is not in the list; the partner is saved without one'));
      },
      'B1-S05': async (page, a, cue) => {
        const address = cue('address', 'ঠিকানা');
        await reveal(a, shown(page, 'xadd1'));
        await a.typeAt(shown(page, 'xadd1'), 'Islampur, Dhaka', address);
        const t = cue('photo', 'ছবি');
        await reveal(a, page.getByText('Upload Image').last());
        await a.pointAt(page.getByText('Upload Image').last(), t);
        const create = button(page, 'Create Partner');
        await press(a, create, cue('create'));
        if (REHEARSE) await tab(page, 'Cancel').click();
        await create.waitFor({ state: 'hidden' });
        await a.pointAt(page.locator('table tbody tr').first().locator('td').nth(3), cue('list', 'তালিকায়'));
      },
      'B1-S06': async (page, a, cue) => {
        await a.typeAt(page.locator('#customer-search'), 'Karim', cue('name', 'নাম'));
        const t = cue('eye', 'চোখের');
        await a.until(t - 1700);
        await slideTable(page);
        await a.pointAt(page.getByTitle('View Details').first(), t);
        await a.clickAt(page.getByTitle('Update Info.').first(), cue('pencil', 'পেন্সিল'));
        await page.waitForURL(/customers\/up/);
        await shown(page, 'name').waitFor();
        await a.pointAt(shown(page, 'phone'), cue('number', 'নম্বর'));
      },
      'B1-S07': async (page, a, cue) => {
        const t = cue('next', 'এরপর');
        if (phone) {
          await openMenu(page, a, t - 300, 'Master Data');
          if (!(await menuItem(page, 'Items').isVisible())) await a.clickAt(menuItem(page, 'Master Data'), t + 700);
        }
        await a.pointAt(menuItem(page, 'Items'), t + (phone ? 1900 : 900));
      },
    },
  },
  // Creates Cotton Shirt. A rehearsal saves nothing and searches for Cotton Panjabi, which A4 makes.
  B2: {
    start: '/dashboard',
    login: false,
    ready: async (page) => {
      await page.getByText('Collection').first().waitFor();
      await page.waitForTimeout(1500);
    },
    scenes: {
      'B2-S01': async (page, a, cue) => {
        const t = cue('master');
        if (phone) await openMenu(page, a, t - 1900, 'Master Data');
        await a.clickAt(menuItem(page, 'Master Data'), t);
        await a.clickAt(menuItem(page, 'Items'), cue('items'));
        await page.waitForURL(/dashboard\/item/);
        await page.locator('#data-search').waitFor();
        await page.waitForTimeout(500);
        await a.moveTo(menuItem(page, 'New Item')); // the next scene clicks it at once
      },
      'B2-S02': async (page, a, cue) => {
        await a.clickAt(menuItem(page, 'New Item'), cue('new'));
        await page.waitForURL(/item\/add/);
        await shown(page, 'desc').waitFor();
        await a.typeAt(shown(page, 'desc'), 'Cotton Shirt', cue('name', 'নামটাই'));
        await a.typeAt(shown(page, 'xlongdesc'), 'Soft cotton, short sleeves', cue('description', 'বর্ণনা'));
      },
      'B2-S03': async (page, a, cue) => {
        const unit = shown(page, 'xunitsale');
        await aboveBar(a, unit);
        await a.pointAt(unit, cue('unit', 'একক'));
        await a.until(cue('piece', 'পিস'));
        await unit.selectOption({ label: 'Pcs' });
        await a.pointAt(page.getByText('Add New SKU').first(), cue('add'));
      },
      'B2-S04': async (page, a, cue) => {
        const type = shown(page, 'xtype');
        await aboveBar(a, shown(page, 'xcategory'));
        await a.pointAt(type, cue('item'));
        await a.until(cue('goods', 'পণ্য'));
        await type.selectOption({ label: 'goods' });
        const t = cue('service', 'সার্ভিস');
        await a.until(t);
        await type.selectOption({ label: 'service' });
        const c = cue('category');
        await a.until(Math.max(t + 900, c - 1500));
        await type.selectOption({ label: 'goods' });
        await a.pointAt(shown(page, 'xcategory'), c);
        await shown(page, 'xcategory').selectOption({ label: 'Clothing' });
      },
      'B2-S05': async (page, a, cue) => {
        await aboveBar(a, shown(page, 'stdprice'));
        await setNumber(page, a, shown(page, 'stdcost'), '800', cue('cost'));
        await setNumber(page, a, shown(page, 'xmrp'), '1300', cue('mrp'));
        await setNumber(page, a, shown(page, 'stdprice'), '1200', cue('item'));
        await a.pointAt(shown(page, 'stdcost'), cue('cost'));
      },
      'B2-S06': async (page, a, cue) => {
        const t = cue('photo', 'ছবি');
        await aboveBar(a, page.getByText('browse files').first());
        const chosen = page.waitForEvent('filechooser');
        await a.clickAt(page.getByText('browse files').first(), t);
        await (await chosen).setFiles(require('path').join(__dirname, 'assets', 'cotton-shirt.png'));
        const p = cue('preview');
        await a.until(p - 1400);
        await aboveBar(a, page.getByText('Sales Price').last());
        await a.pointAt(page.getByText('Product Preview').first(), p);
        await press(a, tab(page, 'Save'), cue('save'));
        const list = () => page.goto(new URL('/dashboard/item', page.url()).href);
        if (REHEARSE) await list();
        else {
          await page.getByText(/success|info\. added/i).first().waitFor({ timeout: 6000 }).catch(() => console.log('  ! no success message after Save'));
          await page.waitForURL(/dashboard\/item\/?$/, { timeout: 2500 }).catch(list);
        }
        await page.locator('#data-search').waitFor();
      },
      'B2-S07': async (page, a, cue) => {
        await a.typeAt(page.locator('#data-search'), REHEARSE ? 'Panjabi' : 'Shirt', cue('item', 'পণ্য'));
        const cell = (n) => page.locator('table tbody tr').first().locator('td').nth(n);
        await a.pointAt(cell(4), cue('code', 'কোড'));
        const t = cue('stock', 'স্টক');
        await a.until(t - 1500);
        await slideTable(page);
        await a.pointAt(cell(7), t);
        await a.clickAt(page.locator('table tbody a[href*="/item/update/"]').first(), cue('edit', 'এডিট'));
        await page.waitForURL(/item\/update/);
        const price = shown(page, 'stdprice');
        await price.waitFor();
        await aboveBar(a, price);
        await a.pointAt(price, cue('update', 'নতুন'));
      },
      'B2-S08': async (page, a, cue) => {
        const t = cue('invoice', 'ইনভয়েস');
        if (phone) await openMenu(page, a, t - 1500, 'Invoice');
        await a.pointAt(menuItem(page, 'Invoice'), t);
      },
    },
  },
  // Creates the job Eid Collection and one invoice in it. Needs Karim Store and Cotton Shirt (A4, B2).
  // A rehearsal saves nothing and uses Test Job.
  B3: {
    start: '/dashboard',
    login: false,
    ready: dashboardReady,
    scenes: {
      'B3-S01': async (page, a, cue) => {
        const t = cue('master');
        if (phone) await openMenu(page, a, t - 1900, 'Master Data');
        await a.clickAt(menuItem(page, 'Master Data'), t);
        await a.clickAt(menuItem(page, 'Job'), cue('job'));
        await tab(page, 'New Job').waitFor();
        await a.moveTo(tab(page, 'New Job')); // the next scene clicks it at once
      },
      'B3-S02': async (page, a, cue) => {
        await a.clickAt(tab(page, 'New Job'), cue('new'));
        await shown(page, 'name').waitFor();
        await a.typeAt(shown(page, 'name'), 'Eid Collection', cue('name', 'নাম'));
        await a.typeAt(shown(page, 'description'), 'Panjabi for Eid', cue('description', 'বর্ণনা'));
        await a.pointAt(page.getByText('browse files').last(), cue('picture', 'ছবি'));
      },
      'B3-S03': async (page, a, cue) => {
        await a.pointAt(page.getByText('Active', { exact: true }).last(), cue('active'));
        await press(a, tab(page, 'Create Job'), cue('create'));
        if (!REHEARSE) await a.wait(() => page.getByText('Eid Collection', { exact: true }).last().waitFor({ timeout: 15000 }));
        if (phone) await openMenu(page, a, 0, 'Invoice');
        else await a.moveTo(menuItem(page, 'Invoice'));
      },
      'B3-S04': async (page, a, cue) => {
        await menuTo(page, a, 'Invoice', 'Create Invoice', cue('invoice', 'ইনভয়েস'));
        await a.wait(() => shown(page, 'customerName').waitFor());
        const job = page.locator('select:visible').filter({ has: page.locator('option', { hasText: 'Select Job' }) }).first();
        const live = isLive(page);
        if (live) await job.locator('option').nth(1).waitFor({ state: 'attached' });
        await a.pointAt(job, cue('select'));
        await a.until(cue('choose', 'বেছে'));
        await job.selectOption({ label: REHEARSE ? 'Test Job' : 'Eid Collection' });
        const save = tab(page, 'Save');
        const t = cue('save', 'সেভ');
        // The narration skips the rest of the form, so the take does too: this stretch is cut out.
        if (live) {
          await a.until(t - 1500);
          await a.skip(async () => {
            await pick(page, 'customerName', 'Karim', 'Karim Store');
            await pick(page, 'itemName-0', 'Cotton', REHEARSE ? 'Cotton Panjabi' : 'Cotton Shirt');
            await save.scrollIntoViewIfNeeded();
            await page.waitForTimeout(500);
          });
        }
        await press(a, save, t + 300);
        if (!REHEARSE) await a.wait(() => page.getByText(/invoice created/i).first().waitFor({ timeout: 15000 }));
      },
      'B3-S05': async (page, a, cue) => {
        if (isLive(page)) await a.scrollBy(-(await page.evaluate(() => scrollY)), 700);
        await a.pointAt(tab(page, 'New Job'), cue('job') + 700);
        await a.clickAt(tab(page, 'New Job'), cue('new'));
        await page.getByText('Create New Job').first().waitFor();
      },
      'B3-S06': async (page, a, cue) => {
        const box = page.locator('div').filter({ has: page.getByText('Create New Job') }).filter({ has: page.locator('button') }).last();
        await a.clickAt(box.locator('button').first(), 0);
        await page.getByText('Create New Job').first().waitFor({ state: 'hidden' });
        const t = cue('reports');
        await menuTo(page, a, 'Reports', 'Job Reports', Math.max(cue('job'), t + 1300));
        const job = page.locator('select:visible').first();
        if (isLive(page)) await a.wait(() => job.locator('option').nth(1).waitFor({ state: 'attached' }));
        await a.pointAt(job, cue('choose', 'বেছে'));
        await job.selectOption({ label: REHEARSE ? 'Test Job' : 'Eid Collection' });
        await a.pointAt(page.locator('input:visible').nth(-2), cue('dates', 'তারিখ'));
        await a.pointAt(page.getByText(/invoice \/ credit note/i).first(), cue('invoices', 'ইনভয়েস'));
        await a.pointAt(page.getByText(/^expense$/i).last(), cue('expenses', 'খরচ'));
        await a.pointAt(page.getByText(/net profit/i).last(), cue('profit', 'লাভ'));
      },
      'B3-S07': async (page, a, cue) => {
        const t = cue('quotation', 'কোটেশন');
        if (phone) await openMenu(page, a, t - 4200, 'Quotation');
        else await a.until(t - 3200);
        await a.moveTo(menuItem(page, 'Job Reports')); // over the menu, to scroll it back up
        await a.scrollBy(-900, 700);
        await a.pointAt(menuItem(page, 'Quotation'), t);
      },
    },
  },
  // Creates one quotation for Karim Store and its invoice. A rehearsal saves nothing.
  C1: {
    start: '/dashboard',
    startAt: { 'C1-S07': '/dashboard/quotation' },
    readyAt: {
      'C1-S07': async (page) => {
        await page.getByText(/QT\d+/).first().waitFor();
        // C3 has since paid this invoice. Show its row as it was when C1 was made; nothing is saved.
        await page.evaluate(() => {
          const leaf = (td) => { let e = td; while (e.firstElementChild) e = e.firstElementChild; return e; };
          const fix = () => {
            const rows = [...document.querySelectorAll('table tbody tr')];
            const row = rows.find((r) => /INV\d+/.test(r.innerText) && /Karim Store/.test(r.innerText) && r.cells[8]?.innerText.trim() === '12000.00');
            const unpaid = rows.find((r) => r.cells[6]?.innerText.trim() === 'Unpaid');
            if (!row || !unpaid || row.cells[6].innerText.trim() !== 'Paid') return;
            const status = leaf(row.cells[6]);
            status.className = leaf(unpaid.cells[6]).className;
            status.textContent = 'Unpaid';
            leaf(row.cells[7]).textContent = '12000.00';
          };
          new MutationObserver(fix).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
        });
        await input(page, 'date-search-from').fill(new Date(Date.now() - 28 * 864e5).toISOString().slice(0, 10));
        await page.waitForTimeout(2500);
        await page.evaluate(() => document.activeElement?.blur());
        await page.mouse.move(800, 600);
        await page.mouse.wheel(0, 400);
        await page.waitForTimeout(400);
        await page.mouse.wheel(0, -31); // the take before stood this far from the bottom
        await page.waitForTimeout(400);
        const b = await menuItem(page, 'Invoice').boundingBox();
        const at = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
        await page.mouse.move(at.x, at.y);
        await page.waitForTimeout(300);
        return at;
      },
    },
    login: false,
    ready: dashboardReady,
    scenes: {
      'C1-S01': async (page, a, cue) => {
        await a.clickAt(menuItem(page, 'New Quotation'), cue('new'));
        await page.waitForURL(/new-quotation/);
        await shown(page, 'customerName').waitFor();
        await a.moveTo(shown(page, 'customerName')); // the next scene names it at once
      },
      'C1-S02': async (page, a, cue) => {
        await a.typeAt(shown(page, 'customerName'), 'Karim', cue('customer', 'কাস্টমার'));
        await a.clickAt(page.getByText('Karim Store', { exact: true }).last(), 0);
        await a.typeAt(shown(page, 'itemName-0'), 'Cotton', cue('item', 'পণ্য'));
        await a.clickAt(page.getByText('Cotton Panjabi', { exact: true }).last(), 0);
        await setNumber(page, a, shown(page, 'itemxqty-0'), '10', cue('quantity'));
        await a.pointAt(shown(page, 'itemPrice-0'), cue('price', 'দাম'));
      },
      'C1-S03': async (page, a, cue) => {
        const terms = page.locator('select:visible').filter({ has: page.locator('option', { hasText: 'Choose Terms' }) }).first();
        await a.pointAt(terms, cue('terms'));
        await a.until(cue('choose', 'বেছে'));
        await terms.selectOption({ label: 'Default Terms & Conditions' });
        await a.pointAt(page.getByText(/quotation is valid for/i).last(), cue('valid', 'কতদিন'));
        const t = cue('payment', 'টাকা');
        await a.pointAt(page.getByText(/payment terms/i).last(), t);
        await a.until(t + 2200);
        await a.moveTo(tab(page, 'Save')); // the next scene clicks it at once
      },
      'C1-S04': async (page, a, cue) => {
        await press(a, tab(page, 'Save'), cue('save'));
        if (REHEARSE) return;
        await a.wait(() => tab(page, 'Download PDF').waitFor({ timeout: 20000 }));
        await a.pointAt(tab(page, 'Download PDF'), cue('download'));
      },
      'C1-S05': async (page, a, cue) => {
        await menuTo(page, a, 'Quotation', 'Quotation List', cue('quotation'));
        const row = page.locator('table tbody tr').first();
        await a.wait(() => row.getByText(/QT\d+/).first().waitFor());
        await a.pointAt(row.getByText(/QT\d+/).first(), cue('quotation', 'কোটেশনটা'));
        await a.pointAt(input(page, 'date-search-from'), cue('yesterday', 'গতকাল'));
        await a.pointAt(input(page, 'date-search-to'), cue('today', 'আজকের'));
        const from = input(page, 'date-search-from');
        const t = cue('from');
        await a.pointAt(from, t);
        await a.until(t + 1000);
        await from.fill(new Date(Date.now() - 28 * 864e5).toISOString().slice(0, 10));
        await a.pointAt(row.getByText(/QT\d+/).first(), cue('older', 'পুরোনোগুলোও'));
      },
      'C1-S06': async (page, a, cue) => {
        const row = page.locator('table tbody tr').first();
        if (isLive(page) && !REHEARSE && !/Karim Store/.test(await row.innerText())) throw new Error('the first quotation is not the new one');
        await slideTable(page);
        await a.clickAt(row.locator('button').first(), cue('three', 'তিনটা'));
        await press(a, tab(page, 'Create Invoice'), cue('create'));
        const t = cue('items', 'পণ্য');
        if (!REHEARSE) await a.wait(() => page.getByText(/invoice created/i).first().waitFor({ timeout: 15000 }));
        await a.clickAt(row.locator('button').first(), t); // the open menu would swallow the next click on the page
        await a.until(cue('prices', 'সব'));
        if (phone) await openMenu(page, a, 0, 'Invoice');
        else await a.moveTo(menuItem(page, 'Invoice')); // the next scene opens it at once
      },
      'C1-S07': async (page, a, cue) => {
        await menuTo(page, a, 'Invoice', 'Invoice List', cue('invoice') + 1300);
        const row = page.locator('table tbody tr').first();
        await a.wait(() => row.getByText(/INV\d+/).first().waitFor());
        await a.pointAt(row.getByText(/INV\d+/).first(), cue('there', 'সেখানে'));
        const t = cue('payment', 'টাকা');
        await a.until(t - 1500);
        await slideTable(page);
        await a.pointAt(row.locator('td').nth(7), t);
      },
    },
  },
  // Duplicates Karim Store's 1200 invoice and puts a monthly schedule on the copy. A rehearsal saves neither.
  C2: {
    start: '/dashboard',
    startAt: { 'C2-S07': '/dashboard/invoice/update/INV7' }, // the wide test copy, for a rehearsal of the last scene
    readyAt: { 'C2-S07': async (page) => void (await menuItem(page, 'Duplicate').waitFor()) },
    login: false,
    ready: dashboardReady,
    scenes: {
      'C2-S01': async (page, a, cue) => {
        await a.pointAt(menuItem(page, 'New Invoice'), cue('typing', 'লিখছেন'));
        await menuTo(page, a, 'Invoice', 'Invoice List', cue('list') + 300);
        await a.wait(() => repeatRow(page).waitFor());
      },
      'C2-S02': async (page, a, cue) => {
        const row = repeatRow(page);
        if (isLive(page) && !/Unpaid 1200\.00 1200\.00/.test((await row.innerText()).replace(/\s+/g, ' '))) throw new Error('that is not the unpaid 1200 invoice');
        await a.pointAt(row.getByText(/INV\d+/).first(), cue('invoice', 'ইনভয়েসটা'));
        const t = cue('three', 'তিনটা');
        await a.until(t - 1500);
        await slideTable(page);
        await a.clickAt(row.locator('button').first(), t);
        await a.clickAt(tab(page, 'View Invoice'), cue('view'));
        await a.wait(async () => {
          await page.waitForURL(/invoice\/update\/INV\d+/);
          await menuItem(page, 'Duplicate').waitFor();
          await page.waitForFunction(() => [...document.querySelectorAll('#customerName')].some((e) => e.value === 'Karim Store'));
        });
      },
      'C2-S03': async (page, a, cue) => {
        const old = page.url();
        await press(a, menuItem(page, 'Duplicate'), cue('duplicate'));
        if (!REHEARSE) await a.wait(async () => {
          await page.waitForURL((u) => /invoice\/update\/INV\d+/.test(u) && String(u) !== old, { timeout: 15000 });
          await page.waitForFunction((n) => document.body.innerText.includes(`#${n}`) && [...document.querySelectorAll('#customerName')].some((e) => e.value === 'Karim Store'), page.url().match(/INV\d+/)[0]);
        });
        await a.pointAt(page.getByText(/Inv-No/).first(), cue('number', 'নম্বরসহ'));
        await a.pointAt(shown(page, 'customerName'), cue('customer', 'কাস্টমার'));
        await a.pointAt(shown(page, 'itemName-0'), cue('items', 'পণ্য'));
      },
      'C2-S04': async (page, a, cue) => {
        const open = tab(page, 'Recurring Invoice');
        await a.clickAt(open, cue('recurring'));
        const box = repeatBox(page);
        await box.waitFor();
        await a.clickAt(box.locator('input[type=checkbox]').first(), cue('enable'));
        await a.pointAt(box.locator('select').first(), cue('frequency'));
      },
      'C2-S05': async (page, a, cue) => {
        const box = repeatBox(page);
        await a.pointAt(box.locator('input[type=number]').first(), cue('interval'));
        const start = box.locator('input[type=date]').first();
        const t = cue('start');
        await a.pointAt(start, t);
        await a.until(t + 700);
        const d = new Date();
        const first = new Date(Date.UTC(d.getFullYear(), d.getMonth() + 1, 1)).toISOString().slice(0, 10);
        await start.fill(first);
        await a.pointAt(box.locator('input[type=date]').nth(1), cue('end'));
        if (isLive(page)) {
          const ticks = await box.locator('input[type=checkbox]').evaluateAll((els) => els.map((e) => e.checked).join());
          if (ticks !== 'true,false' || (await start.inputValue()) !== first) throw new Error(`the schedule is not as planned (${ticks}); Auto Send must stay off`);
        }
        await a.until(cue('empty', 'খালি') + 700);
        await a.moveTo(tab(page, 'Done')); // the next scene clicks it at once
      },
      'C2-S06': async (page, a, cue) => {
        await a.clickAt(tab(page, 'Done'), cue('done'));
        await press(a, menuItem(page, 'Update'), cue('update'));
        if (!REHEARSE) await a.wait(() => page.getByText(/successfully updated/i).first().waitFor({ timeout: 15000 }));
        await a.until(cue('schedule', 'সময়সূচিও') + 900);
        if (phone) await openMenu(page, a, 0, 'Invoice');
        else await a.moveTo(menuItem(page, 'Invoice'));
      },
      'C2-S07': async (page, a, cue) => {
        const made = isLive(page) && page.url().match(/INV\d+/)?.[0];
        await menuTo(page, a, 'Invoice', 'Recurring Invoices', cue('recurring') + 500);
        await a.wait(async () => {
          await page.waitForURL(/invoice\/recurring/);
          await page.getByText(/Every \d+ monthly|No recurring invoices/i).first().waitFor();
        });
        const rows = page.locator('table tbody tr');
        const row = REHEARSE || !made ? rows.first() : rows.filter({ hasText: new RegExp(`${made}(?!\\d)`) }).first();
        if (isLive(page) && (await rows.first().locator('td').count()) < 5) return a.pointAt(rows.first(), cue('next')); // a rehearsal with no schedule yet
        const next = cue('next');
        await a.until(next - 700);
        await row.locator('td').nth(3).evaluate((el) => {
          let p = el.parentElement;
          while (p && !(p.scrollWidth > p.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(p).overflowX))) p = p.parentElement;
          p?.scrollBy({ left: el.getBoundingClientRect().left - p.getBoundingClientRect().left - 20, behavior: 'smooth' });
        });
        await page.waitForTimeout(400);
        await a.pointAt(row.locator('td').nth(3), next);
        await a.pointAt(row.locator('td').nth(4), cue('status'));
      },
    },
  },
  // Records two payments on Karim Store's newest invoice, which C1 makes. A rehearsal records nothing.
  C3: {
    start: '/dashboard',
    login: false,
    ready: dashboardReady,
    scenes: {
      'C3-S01': async (page, a, cue) => {
        await a.pointAt(page.getByText('Outstanding receivables').first(), cue('half', 'অর্ধেক'));
        await menuTo(page, a, 'Invoice', 'Invoice List', cue('invoice') + 300);
        await a.wait(() => karimRow(page).waitFor());
      },
      'C3-S02': async (page, a, cue) => {
        const row = karimRow(page);
        if (isLive(page) && !REHEARSE && !/Unpaid 12000\.00 12000\.00/.test((await row.innerText()).replace(/\s+/g, ' '))) throw new Error("the first Karim Store invoice is not C1's");
        await a.pointAt(row.getByText(/INV\d+/).first(), cue('invoice', 'ইনভয়েসটা'));
        const t = cue('unpaid');
        await a.until(t - 1500);
        await slideTable(page);
        await a.pointAt(row.locator('td').nth(6), t);
        await a.pointAt(row.locator('td').nth(7), cue('due', 'বাকি'));
        await a.clickAt(row.locator('button').first(), cue('three', 'তিনটা'));
        await a.clickAt(tab(page, 'Payment'), cue('payment'));
        await page.getByText('Remaining Amount').waitFor();
      },
      'C3-S03': async (page, a, cue) => {
        await a.pointAt(page.getByText('Total Amount', { exact: true }).last(), cue('total', 'মোট'));
        await a.pointAt(page.getByText('Already Received').last(), cue('received', 'পেয়েছেন'));
        await a.pointAt(page.getByText('Remaining Amount').last(), cue('due', 'বাকি'));
      },
      'C3-S04': async (page, a, cue) => {
        const box = payBox(page);
        await a.pointAt(box.locator('input').first(), cue('date', 'তারিখটা'));
        const method = box.locator('select').first();
        await a.pointAt(method, cue('method'));
        await a.until(cue('cash'));
        await method.selectOption({ label: 'Cash' });
        await a.pointAt(page.getByText(/New Method/).last(), cue('new'));
      },
      'C3-S05': async (page, a, cue) => {
        const amount = page.getByPlaceholder(/Enter amount/);
        await a.pointAt(amount, cue('full', 'পুরো'));
        await setNumber(page, a, amount, REHEARSE ? '1000' : '5000', cue('change', 'যত'));
        await press(a, tab(page, 'Receive Payment'), cue('then', 'receive'));
        if (REHEARSE) await closePayment(page);
        await a.wait(() => page.getByText('Remaining Amount').waitFor({ state: 'hidden', timeout: 15000 }));
        // The row's menu is still open behind the window.
        if (isLive(page) && (await tab(page, 'Payment').isVisible())) await a.clickAt(karimRow(page).locator('button').first(), 0);
      },
      'C3-S06': async (page, a, cue) => {
        const row = karimRow(page);
        await slideTable(page);
        await a.pointAt(row.locator('td').nth(7), cue('due', 'পরিমাণ'));
        await a.clickAt(row.locator('button').first(), cue('rest', 'বাকি'));
        await a.clickAt(tab(page, 'Payment'), 0);
        await page.getByText('Remaining Amount').waitFor();
        const method = payBox(page).locator('select').first();
        await a.moveTo(method, 500);
        await method.selectOption({ label: 'Cash' });
        await press(a, tab(page, 'Receive Payment'), 0);
        if (REHEARSE) await closePayment(page);
        await a.wait(async () => {
          await page.getByText('Remaining Amount').waitFor({ state: 'hidden', timeout: 15000 });
          if (!REHEARSE) await row.getByText('Paid', { exact: true }).waitFor({ timeout: 8000 }).catch(() => console.log('  ! the row does not say Paid'));
        });
        if (isLive(page) && (await tab(page, 'Payment').isVisible())) await a.clickAt(row.locator('button').first(), 0); // as in S05
        await slideTable(page);
        await a.pointAt(row.locator('td').nth(7), cue('zero', 'শূন্য'));
        await a.pointAt(row.locator('td').nth(6), cue('paid'));
      },
      'C3-S07': async (page, a, cue) => {
        const t = cue('dashboard');
        if (phone) await openMenu(page, a, t - 1500, 'Dashboard');
        await a.clickAt(menuItem(page, 'Dashboard'), t);
        const view = page.locator('a:visible', { hasText: 'View Collections' }).first();
        await a.wait(() => view.waitFor());
        await a.clickAt(view, cue('view') + 700);
        await page.waitForURL(/collections/);
        const row = page.locator('table tbody tr').filter({ hasText: /COL\d+/ }).first();
        await a.wait(() => row.waitFor());
        await a.pointAt(row.getByText(/COL\d+/).first(), cue('payment', 'পেমেন্ট'));
        const total = cue('total', 'মোট');
        await a.until(total - 1400);
        await slideTable(page);
        await a.pointAt(page.locator('table tr').filter({ hasText: 'Total' }).last().getByText(/^\s*[\d,]+\.\d\d\s*$/).last(), total);
      },
    },
  },
  // Splits Karim Store's 1200 invoice into three installments and receives the first. A rehearsal saves nothing.
  C4: {
    start: '/dashboard',
    startAt: { 'C4-S07': '/dashboard/installment' },
    readyAt: {
      'C4-S07': async (page) => {
        const cell = planRow(page).locator('td').nth(4);
        await cell.waitFor();
        await page.waitForTimeout(1500);
        await page.mouse.move(200, 400);
        await page.mouse.wheel(0, Math.round((await page.evaluate(() => innerWidth)) * 0.1124)); // as far as the scene before leaves it
        await page.waitForTimeout(500);
        const b = await cell.boundingBox();
        const at = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
        await page.mouse.move(at.x, at.y);
        return at;
      },
    },
    login: false,
    ready: dashboardReady,
    scenes: {
      'C4-S01': async (page, a, cue) => {
        await a.pointAt(page.getByText('Outstanding receivables').first(), cue('pay', 'টাকা'));
        await menuTo(page, a, 'Invoice', 'Invoice List', cue('list') + 300);
        await a.wait(() => repeatRow(page).waitFor());
      },
      'C4-S02': async (page, a, cue) => {
        const row = repeatRow(page);
        if (isLive(page) && !/Unpaid 1200\.00 1200\.00/.test((await row.innerText()).replace(/\s+/g, ' '))) throw new Error('that is not the unpaid 1200 invoice');
        await a.pointAt(row.getByText(/INV\d+/).first(), cue('invoice', 'ইনভয়েসটা'));
        const t = cue('three', 'তিনটা');
        await a.until(t - 1200);
        await slideTable(page);
        await a.clickAt(row.locator('button').first(), t);
        await a.clickAt(tab(page, 'View Invoice'), cue('view'));
        const open = page.locator('button:visible').filter({ hasText: /^\s*Installment\s*$/ }).first();
        await a.wait(async () => {
          await page.waitForURL(/invoice\/update\/INV\d+/);
          await open.waitFor();
          await page.waitForFunction(() => [...document.querySelectorAll('#customerName')].some((e) => e.value === 'Karim Store'));
        });
        await a.clickAt(open, cue('installment'));
        const box = planBox(page);
        await a.wait(() => box.getByText('Karim Store').first().waitFor().then(() => page.waitForTimeout(500)));
        if (isLive(page) && !/Karim Store[\s\S]*PENDING\s*\( 0 \)/i.test(await box.innerText())) throw new Error(`this invoice already has installments: ${(await box.innerText()).replace(/\s+/g, ' ').slice(0, 400)}`);
      },
      'C4-S03': async (page, a, cue) => {
        await a.pointAt(page.locator('#date-picker'), cue('date', 'তারিখ'));
        await replace(page, a, page.locator('#installment-amount'), '400', cue('amount', 'পরিমাণ'));
        await addInstallment(page, a, cue('create'), 0, 1);
      },
      'C4-S04': async (page, a, cue) => {
        const date = page.locator('#date-picker'), amount = page.locator('#installment-amount');
        await a.clickAt(date, cue('next', 'পরের') + 900);
        await a.clickAt(page.locator('.react-datepicker__navigation--next'), 0);
        await a.clickAt(page.locator(`.react-datepicker__day--${String(monthsOn(1).getDate()).padStart(3, '0')}:not(.react-datepicker__day--outside-month)`).first(), 0);
        await replace(page, a, amount, '400', cue('amount', 'পরিমাণ'));
        await addInstallment(page, a, cue('create'), 1, 2);
        await a.clickAt(date, cue('last', 'শেষ'));
        await date.fill(dmy(monthsOn(2)));
        await page.keyboard.press('Tab');
        await replace(page, a, amount, '400', 0);
        await addInstallment(page, a, 0, 2, 3);
      },
      'C4-S05': async (page, a, cue) => {
        const box = planBox(page);
        const rows = box.locator('table tbody tr');
        if (isLive(page) && !REHEARSE && (await rows.count()) !== 3) throw new Error('there should be three installments');
        await reveal(a, rows.last());
        await a.pointAt(rows.first().locator('td').first(), cue('installment', 'কিস্তির'));
        if (!REHEARSE) await a.pointAt(rows.last().locator('td').nth(1), cue('date', 'তারিখ') + 500);
        await a.pointAt(box.getByText(/^\s*pending\s*$/i).first(), cue('pending'));
        await a.pointAt(box.getByText(/^\s*due amount\s*$/i).first(), cue('due', 'বাকি'));
        await a.until(cue('left', 'বাদ') + (phone ? -1300 : 200));
        // The x: the one button without words at the top. The others like it delete an installment.
        const x = box.locator('button').filter({ hasText: /^\s*$/ }).first();
        if (isLive(page)) {
          const b = await x.boundingBox(), t = await box.getByText('Create installment schedule').boundingBox();
          if (!(b.y < t.y)) throw new Error('that button is not the x');
        }
        await a.clickAt(x, 0);
        if (!phone) await a.moveTo(menuItem(page, 'Invoice'));
      },
      'C4-S06': async (page, a, cue) => {
        // The invoice page has buttons with the same word, so the menu's link is found by its address.
        const link = page.locator('a[href$="/dashboard/installment"]:visible').first();
        const t = cue('installment');
        if (phone) await openMenu(page, a, 0, 'Invoice');
        if (isLive(page) && !(await link.isVisible())) await a.clickAt(menuItem(page, 'Invoice'), t - 900);
        await a.clickAt(link, t);
        const rows = page.locator('table tbody tr');
        await a.wait(async () => {
          await page.waitForURL(/dashboard\/installment/);
          await page.getByText(/^\s*INV\d+\s*$|No data found/).first().waitFor();
        });
        await a.pointAt(input(page, 'installment-date-to'), cue('today', 'আজকের'));
        if (isLive(page) && REHEARSE && !(await rows.filter({ hasText: /INV\d+/ }).count())) return;
        const row = planRow(page);
        await a.pointAt(row.locator('td').nth(2), cue('who', 'কে'));
        await a.pointAt(row.locator('td').nth(4), cue('much', 'কত'));
      },
      'C4-S07': async (page, a, cue) => {
        const row = planRow(page);
        if (isLive(page) && REHEARSE && !(await row.count())) return;
        await slideTable(page);
        await page.waitForTimeout(400); // aim once it has stopped sliding
        await a.clickAt(row.locator('[title="Installment Schedule"]').first(), cue('eye', 'চোখের'));
        const box = planBox(page);
        await a.wait(() => box.waitFor());
        const today = box.locator('table tbody tr').filter({ hasText: dmy(new Date()) }).first();
        await a.wait(() => today.waitFor().then(() => page.waitForTimeout(300)));
        if (!REHEARSE && isLive(page) && !/Karim Store[\s\S]*PAID\s*\( 0 \)[\s\S]*PENDING\s*\( 3 \)/i.test(await box.innerText())) throw new Error('the plan is not three unpaid installments');
        await a.moveTo(box.getByText(/^\s*due amount\s*$/i).first(), 350); // the wheel scrolls the window only with the cursor over it
        await reveal(a, today);
        await slideTable(page, box);
        await page.waitForTimeout(350);
        const receive = today.getByText('Receive', { exact: true });
        if (isLive(page) && REHEARSE && !(await receive.count())) return; // the test installment is already received
        if (isLive(page) && !(await receive.evaluate((el) => {
          const r = el.getBoundingClientRect();
          return el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
        }))) throw new Error('Receive is not in view'); // a click beside the window closes it
        // The bin beside it deletes: aim only once the table has stopped, and click only with the cursor on Receive.
        for (let x = null, i = 0; isLive(page) && i < 30; i++) {
          const now = (await receive.boundingBox())?.x;
          if (now === x) break;
          x = now;
          await page.waitForTimeout(100);
        }
        await a.pointAt(receive, cue('receive'));
        if (isLive(page) && !(await receive.evaluate((el) => el.matches(':hover') || !!el.closest('button')?.matches(':hover')))) throw new Error('the cursor is not on Receive; not clicked');
        await press(a, receive, 0);
        if (!REHEARSE) await a.wait(() => page.waitForFunction(() => /PAID\s*\( 1 \)/i.test([...document.querySelectorAll('.fixed')].map((e) => e.innerText).join(' ')), null, { timeout: 15000 }));
        await a.pointAt(today.locator('td').nth(phone ? 4 : 2), cue('payment', 'পেমেন্ট')); // phone: Collected Date is out of view, the tick is not
        await a.pointAt(box.getByText(/^\s*due amount\s*$/i).first(), cue('due', 'বাকিও'));
      },
    },
  },
  // Saves one credit note: 2 pieces of Karim Store's paid 12000 invoice. The refund is shown, never sent.
  C5: {
    start: '/dashboard',
    startAt: { 'C5-S06': '/dashboard/invoice/return-credit' },
    login: false,
    ready: dashboardReady,
    scenes: {
      'C5-S01': async (page, a, cue) => {
        await a.pointAt(page.getByText('Total invoices issued').first(), cue('old', 'পুরোনো'));
        await menuTo(page, a, 'Invoice', 'Invoice List', cue('list') + 300);
        await a.wait(() => returnRow(page).waitFor());
      },
      'C5-S02': async (page, a, cue) => {
        const row = returnRow(page);
        if (isLive(page) && !/Paid 0\.00 12000\.00/.test((await row.innerText()).replace(/\s+/g, ' '))) throw new Error('that is not the paid 12000 invoice');
        await a.pointAt(row.getByText(/INV\d+/).first(), cue('invoice', 'ইনভয়েসটা'));
        const t = cue('three', 'তিনটা');
        await a.until(t - 1200);
        await slideTable(page);
        await a.clickAt(row.locator('button').first(), t);
        await a.clickAt(page.locator('button:visible, a:visible').filter({ hasText: /^\s*Credit Note\s*$/ }).last(), cue('credit'));
        await a.wait(async () => {
          await page.waitForURL(/return-credit\/invoice\?invnum=INV\d+/);
          await page.getByText('Cotton Panjabi').first().waitFor();
          await page.waitForTimeout(500);
        });
      },
      'C5-S03': async (page, a, cue) => {
        await a.pointAt(page.getByText('Karim Store', { exact: true }).first(), cue('customer', 'কাস্টমার'));
        await a.pointAt(page.getByText(/^\s*INV\d+\s*$/).first(), cue('invoice', 'ইনভয়েস'));
        await a.pointAt(page.getByText('Cotton Panjabi', { exact: true }).first(), cue('items', 'পণ্য'));
      },
      'C5-S04': async (page, a, cue) => {
        const qty = page.locator('#itemQty-0');
        if (isLive(page) && (await qty.inputValue()) !== '10') throw new Error('the quantity should start at 10');
        await a.pointAt(qty, cue('quantity'));
        await setNumber(page, a, qty, '2', cue('change', 'তাই'));
        await a.pointAt(page.getByText(/^\s*Max/).first(), cue('max'));
      },
      'C5-S05': async (page, a, cue) => {
        await a.pointAt(page.getByText('Total Refundable').first(), cue('total'));
        const text = isLive(page) ? (await page.evaluate(() => document.body.innerText)).replace(/\s+/g, ' ') : '';
        if (isLive(page) && !((await page.locator('#itemQty-0').inputValue()) === '2' && (await page.locator('[id^="itemQty-"]').count()) === 1 && /Karim Store/.test(text) && /Total Refundable 2400\.00/.test(text))) throw new Error('the credit note is not 2 pieces for 2400; not saved');
        await press(a, page.locator('button:visible').filter({ hasText: /^\s*Save\s*$/ }).last(), cue('save'));
        if (REHEARSE && isLive(page)) await page.goto(new URL('/dashboard/invoice/return-credit', page.url()).href);
        await a.wait(async () => {
          await page.waitForURL(/return-credit\/?$/, { timeout: 15000 });
          await page.getByText(/^\s*CN\d+\s*$|No data found/).first().waitFor();
          if (!REHEARSE) await noteRow(page).waitFor();
        });
      },
      'C5-S06': async (page, a, cue) => {
        const row = noteRow(page);
        if (isLive(page) && REHEARSE && !(await row.count())) return;
        await a.pointAt(row.locator('td').nth(3), cue('new', 'নতুনটাও'));
        const t = cue('refunded');
        await a.until(t - 1200);
        await slideTable(page);
        await page.waitForTimeout(400);
        await a.pointAt(row.locator('td').nth(7), t);
        await a.pointAt(row.locator('td').nth(8), cue('remaining'));
      },
      'C5-S07': async (page, a, cue) => {
        const row = noteRow(page);
        if (isLive(page) && REHEARSE && !(await row.count())) return;
        await a.clickAt(row.locator('button').first(), cue('three', 'তিনটা'));
        await a.clickAt(tab(page, 'Send Payment'), cue('send')); // the menu's; opens the window only
        const amount = page.getByPlaceholder(/Enter amount/);
        await a.wait(() => amount.waitFor());
        await a.pointAt(amount, cue('here', 'এখানে'));
        await a.pointAt(page.getByText('Remaining Refund').first(), cue('returned', 'ফেরত'));
      },
    },
  },
  // Saves one supplier bill: 20 Cotton Shirts from Dhaka Fabrics, 16000, unpaid.
  D1: {
    start: '/dashboard',
    startAt: { 'D1-S06': '/dashboard/billing/new-bill' },
    login: false,
    ready: dashboardReady,
    scenes: {
      'D1-S01': async (page, a, cue) => {
        await menuTo(page, a, 'Supplier Bill', 'Create Bill', cue('create') + 300);
        await a.wait(async () => {
          await page.waitForURL(/billing\/new-bill/);
          await shown(page, 'supplierName').waitFor();
          await page.waitForTimeout(500);
        });
      },
      'D1-S02': async (page, a, cue) => {
        await a.typeAt(shown(page, 'supplierName'), 'Dha', cue('first', 'প্রথম'));
        await a.clickAt(page.getByText('Dhaka Fabrics', { exact: true }).last(), cue('choose', 'বেছে'));
        await a.pointAt(shown(page, 'supplierEmail'), cue('email', 'ইমেইল'));
        await a.pointAt(shown(page, 'supplierAddress'), cue('address', 'ঠিকানা'));
        await a.pointAt(shown(page, 'supplierMobile'), cue('mobile', 'মোবাইল'));
        await a.pointAt(button(page, /^\s*New Supplier\s*$/), cue('new'));
      },
      'D1-S03': async (page, a, cue) => {
        await a.typeAt(shown(page, 'itemName-0'), 'Cotton', cue('name', 'নাম'));
        await a.clickAt(page.getByText('Cotton Shirt', { exact: true }).last(), cue('choose', 'বেছে'));
        await a.pointAt(shown(page, 'xstdcost-0'), cue('cost', 'কেনা'));
      },
      'D1-S04': async (page, a, cue) => {
        const qty = shown(page, 'itemxqty-0');
        await a.pointAt(qty, cue('quantity'));
        await setNumber(page, a, qty, '20', cue('twenty', 'বিশটা'));
        await a.pointAt(shown(page, 'xstdcost-0'), cue('unit'));
        await a.pointAt(shown(page, 'itemPrice-0'), cue('sell'));
      },
      'D1-S05': async (page, a, cue) => {
        await a.pointAt(page.getByText('Total', { exact: true }).last(), cue('total'));
        if (isLive(page)) {
          const is = async (id, v) => (await shown(page, id).inputValue()) === v;
          const text = (await page.evaluate(() => document.body.innerText)).replace(/\s+/g, ' ');
          if (!((await is('supplierName', 'Dhaka Fabrics')) && (await is('itemName-0', 'Cotton Shirt')) && (await is('itemxqty-0', '20')) && (await is('xstdcost-0', '800')) && !(await page.locator('[id="itemName-1"]').count()) && /Total ৳16000\.00/.test(text))) throw new Error('the bill is not 20 Cotton Shirts for 16000; not saved');
        }
        await press(a, page.locator('button:visible').filter({ hasText: /^\s*Save\s*$/ }).last(), cue('save'));
        if (!REHEARSE) await a.wait(() => page.getByText('Bill Created Successfully').first().waitFor({ timeout: 15000 }));
      },
      'D1-S06': async (page, a, cue) => {
        await menuTo(page, a, 'Supplier Bill', 'Bill List', cue('list') + 300);
        const row = billRow(page);
        await a.wait(async () => {
          await page.waitForURL(/dashboard\/billing\/?$/);
          await page.getByText(/^\s*BILL\d+\s*$|No data found/).first().waitFor();
        });
        if (isLive(page) && REHEARSE && !(await row.count())) return;
        await a.pointAt(row.getByText(/BILL\d+/).first(), cue('new', 'নতুন'));
        const t = cue('due');
        await a.until(t - 1300);
        await slideTable(page);
        await page.waitForTimeout(400);
        await a.pointAt(row.locator('td').nth(7), t);
      },
      'D1-S07': async (page, a, cue) => {
        await menuTo(page, a, 'Master Data', 'Items', cue('items') + 300);
        const row = page.locator('table tbody tr').filter({ hasText: 'Cotton Shirt' }).first();
        await a.wait(async () => {
          await page.waitForURL(/dashboard\/item\/?$/);
          await row.waitFor();
        });
        await a.pointAt(row.getByText('Cotton Shirt').first(), cue('shirts', 'শার্টগুলো'));
        const t = cue('stock');
        await a.until(t - 1100);
        await slideTable(page);
        await page.waitForTimeout(400);
        await a.pointAt(row.locator('td').nth(7), t);
      },
    },
  },
  // Records one cash payment: 10000 of D1's 16000 bill. A rehearsal records nothing.
  D2: {
    start: '/dashboard',
    startAt: { 'D2-S06': '/dashboard/billing', 'D2-S07': '/dashboard/billing' },
    login: false,
    ready: dashboardReady,
    scenes: {
      'D2-S01': async (page, a, cue) => {
        await menuTo(page, a, 'Supplier Bill', 'Bill List', cue('list') + 300);
        await a.wait(() => bigBill(page).waitFor());
      },
      'D2-S02': async (page, a, cue) => {
        const row = bigBill(page);
        if (isLive(page) && !/Unpaid 16000\.00 16000\.00/.test((await row.innerText()).replace(/\s+/g, ' '))) throw new Error('that is not the unpaid 16000 bill');
        await a.pointAt(row.getByText(/BILL\d+/).first(), cue('bill', 'বিলের'));
        const t = cue('unpaid');
        await a.until(t - 1300);
        await slideTable(page);
        await page.waitForTimeout(400);
        await a.pointAt(row.locator('td').nth(6), t);
        await a.clickAt(row.locator('button').first(), cue('three', 'তিনটা'));
        await a.clickAt(tab(page, 'Payment'), cue('payment'));
        await a.wait(() => page.getByText('Balance Due').last().waitFor());
      },
      'D2-S03': async (page, a, cue) => {
        await a.pointAt(page.getByText('Total Amount', { exact: true }).last(), cue('total', 'মোট'));
        await a.pointAt(page.getByText('Already Paid').last(), cue('already', 'এ'));
        await a.pointAt(page.getByText('Balance Due').last(), cue('balance'));
      },
      'D2-S04': async (page, a, cue) => {
        const box = billBox(page);
        await a.pointAt(box.locator('input').first(), cue('date', 'তারিখটা'));
        const method = box.locator('select').first();
        await a.pointAt(method, cue('method'));
        await a.until(cue('cash'));
        await method.selectOption({ label: 'Cash' });
      },
      'D2-S05': async (page, a, cue) => {
        const box = billBox(page), amount = page.getByPlaceholder(/Enter amount/);
        await a.pointAt(amount, cue('full', 'পুরো'));
        await setNumber(page, a, amount, '10000', cue('ten', 'দশ'));
        const send = cue('send');
        if (isLive(page)) {
          const text = (await box.innerText()).replace(/\s+/g, ' ');
          const method = await box.locator('select').first().evaluate((el) => el.selectedOptions[0].text);
          if (!(/Dhaka Fabrics/.test(text) && /Already Paid 0\.00/.test(text) && /Balance Due 16000\.00/.test(text) && method === 'Cash')) throw new Error('the window is not the unpaid 16000 bill in cash; not recorded');
        }
        await press(a, tab(page, 'Send Payment'), send);
        if (!REHEARSE) await a.wait(() => page.getByText('Payment processed successfully').first().waitFor({ timeout: 15000 }));
        // The window stays open, and a second click on its button would record the payment again: close it with the x.
        const x = box.locator('button').filter({ hasText: /^\s*$/ });
        if (isLive(page) && (await x.count()) !== 1) throw new Error('the payment window should have one button without words, its x');
        await a.clickAt(x.first(), cue('money', 'পাঠানো'));
        await a.wait(() => amount.waitFor({ state: 'hidden' }));
        if (isLive(page) && (await tab(page, 'Payment').isVisible())) await a.clickAt(bigBill(page).locator('button').first(), 0); // its menu is still open behind
      },
      'D2-S06': async (page, a, cue) => {
        const row = bigBill(page);
        if (isLive(page) && !REHEARSE && !/Unpaid 6000\.00 16000\.00/.test((await row.innerText()).replace(/\s+/g, ' '))) throw new Error('the bill does not show 6000 due');
        await slideTable(page);
        await a.pointAt(row.locator('td').nth(7), cue('due'));
        await a.pointAt(row.locator('button').first(), cue('rest', 'বাকি'));
        await a.pointAt(row.locator('td').nth(7), cue('zero', 'শূন্য'));
        await a.pointAt(row.locator('td').nth(6), cue('paid'));
      },
      'D2-S07': async (page, a, cue) => {
        await menuTo(page, a, 'Reports', 'Payment Reports', cue('payment') + 300);
        const out = page.getByText(/^\s*total outflow\s*$/i).first();
        await a.wait(async () => {
          await page.waitForURL(/dashboard\/payment-report\/?$/);
          await out.waitFor();
        });
        await a.pointAt(out, cue('outflow'));
        const row = page.locator('table tbody tr').filter({ hasText: 'Dhaka Fabrics' }).filter({ hasText: REHEARSE ? /PAY\d+/ : /10000\.00/ }).first();
        await a.pointAt(row.getByText(/PAY\d+/).first(), cue('payment', 'পেমেন্টটা'));
      },
    },
  },
  D4: {
    start: '/dashboard',
    startAt: { 'D4-S05': '/dashboard/expense', 'D4-S06': '/dashboard/expense', 'D4-S07': '/dashboard/expense' },
    readyAt: {
      // The scene before ends on the x of the closed form: find that spot, off camera. Nothing is saved.
      'D4-S05': async (page) => {
        await costRow(page).waitFor();
        await tab(page, 'New Expense').click();
        await page.locator('select#cat').waitFor();
        await page.waitForTimeout(600);
        const x = costBox(page).locator('button').filter({ hasText: /^\s*$/ }).first();
        const b = await x.boundingBox();
        await x.click();
        await page.locator('select#cat').waitFor({ state: 'hidden' });
        return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
      },
    },
    login: false,
    ready: dashboardReady,
    scenes: {
      'D4-S01': async (page, a, cue) => {
        const t = cue('expense') + 300;
        if (phone) await openMenu(page, a, t - 1600, 'Expense');
        await a.clickAt(menuItem(page, 'Expense'), t);
        await a.wait(async () => {
          await page.waitForURL(/dashboard\/expense\/?$/);
          await tab(page, 'New Expense').waitFor();
          await page.waitForTimeout(800);
        });
      },
      'D4-S02': async (page, a, cue) => {
        if (isLive(page) && !REHEARSE && (await page.locator('table tbody tr').filter({ hasText: 'Rent' }).count())) throw new Error('a Rent expense is already there; not recorded');
        await a.clickAt(tab(page, 'New Expense'), cue('new'));
        const cat = page.locator('select#cat');
        await a.wait(() => cat.waitFor());
        await a.pointAt(cat, cue('category'));
        await a.until(cue('rent'));
        await cat.selectOption({ label: 'Rent' });
      },
      'D4-S03': async (page, a, cue) => {
        await setNumber(page, a, page.locator('input#amount'), '5000', cue('amount'));
        await a.pointAt(page.locator('input#xdate'), cue('date'));
        const method = costBox(page).locator('select').filter({ has: page.locator('option', { hasText: 'Select Payment Type/Method' }) }).last();
        await a.pointAt(method, cue('how', 'কীভাবে'));
        await a.until(cue('cash'));
        await method.selectOption({ label: 'Cash' });
      },
      'D4-S04': async (page, a, cue) => {
        const box = costBox(page), note = page.locator('textarea#note');
        await a.typeAt(note, 'Shop rent, December', cue('note', 'নোট'));
        const submit = cue('submit');
        if (isLive(page)) {
          const chosen = await box.locator('select').evaluateAll((els) => els.map((el) => el.selectedOptions[0]?.text.trim()));
          const amount = await page.locator('input#amount').inputValue(), text = await note.inputValue();
          if (!(chosen[0] === 'Rent' && chosen.includes('Cash') && amount === '5000' && text === 'Shop rent, December')) throw new Error(`the form says ${chosen.join(', ')}, ${amount}, ${text}; not recorded`);
        }
        await press(a, box.locator('button').filter({ hasText: /^\s*Submit\s*$/ }).last(), submit);
        if (!REHEARSE) await a.wait(() => page.getByText('Expense created successfully').first().waitFor({ timeout: 15000 }));
        // The form empties but stays open: close it with the x.
        const x = box.locator('button').filter({ hasText: /^\s*$/ });
        if (isLive(page) && (await x.count()) !== 1) throw new Error('the expense form should have one button without words, its x');
        await a.clickAt(x.first(), submit + 1500);
        await a.wait(() => page.locator('select#cat').waitFor({ state: 'hidden' }));
      },
      'D4-S05': async (page, a, cue) => {
        await a.wait(() => costRow(page).waitFor());
        await a.pointAt(costRow(page).locator('td').nth(2), cue('list', 'তালিকায়'));
        await a.pointAt(page.locator('#date-search-from'), cue('from'));
        await a.pointAt(page.locator('#date-search-to'), cue('to'));
      },
      'D4-S06': async (page, a, cue) => {
        await a.clickAt(page.locator('select:visible').first().locator('xpath=following::button[1]'), cue('plus', 'প্লাস'));
        const box = page.locator('div.fixed:visible').filter({ hasText: 'New Category' }).last();
        await a.wait(() => box.waitFor());
        await a.pointAt(box.locator('input').first(), cue('name', 'নাম'));
        const save = cue('save', 'সেভ');
        await a.pointAt(box.locator('button').filter({ hasText: /^\s*Save\s*$/ }).last(), save);
        // Nothing is saved: only the x is clicked.
        const x = box.locator('button').filter({ hasText: /^\s*$/ });
        if (isLive(page) && (await x.count()) !== 1) throw new Error('the category window should have one button without words, its x');
        await a.clickAt(x.first(), save + 1300);
        await a.wait(() => box.waitFor({ state: 'hidden' }));
      },
      'D4-S07': async (page, a, cue) => {
        await a.clickAt(tab(page, 'Summary'), cue('summary'));
        await a.wait(() => page.getByText('Expense Summary').first().waitFor());
        await a.wait(() => costRow(page).waitFor());
        await a.pointAt(costRow(page).locator('td').nth(1), cue('category', 'খাতে'));
        await a.pointAt(costRow(page).locator('td').nth(2), cue('most', 'বেশি'));
      },
    },
  },
  // Looks only: nothing is saved, and the payment window is closed with its x.
  D5: {
    start: '/dashboard',
    login: false,
    ready: dashboardReady,
    scenes: {
      'D5-S01': async (page, a, cue) => {
        await menuTo(page, a, 'Supplier Bill', 'Bill List', cue('list') + 300);
        await a.wait(() => bigBill(page).waitFor());
      },
      'D5-S02': async (page, a, cue) => {
        const search = page.locator('#bill-search');
        await a.typeAt(search, 'Dhaka Fabrics', cue('dhaka') - 300);
        await a.wait(() => bigBill(page).waitFor());
        if (isLive(page) && (await search.inputValue()) !== 'Dhaka Fabrics') throw new Error('the search does not hold the supplier name');
      },
      'D5-S03': async (page, a, cue) => {
        await a.pointAt(page.locator('#date-to'), cue('month', 'মাসের'));
        await a.pointAt(page.locator('#date-from'), cue('from'));
      },
      'D5-S04': async (page, a, cue) => {
        const row = bigBill(page), t = cue('status');
        if (isLive(page) && !/Unpaid 6000\.00 16000\.00/.test((await row.innerText()).replace(/\s+/g, ' '))) throw new Error('the bill does not show 6000 due');
        await slideTable(page);
        await page.waitForTimeout(500);
        await a.pointAt(row.locator('td').nth(6), Math.max(t, 1300));
        await a.pointAt(row.locator('td').nth(7), cue('due'));
      },
      'D5-S05': async (page, a, cue) => {
        const rows = page.locator('table tbody tr').filter({ hasText: 'Dhaka Fabrics' });
        await a.pointAt(rows.first().locator('td').nth(7), cue('unpaid', 'বাকি'));
        await a.pointAt(rows.last().locator('td').nth(7), cue('due'));
      },
      'D5-S06': async (page, a, cue) => {
        const row = bigBill(page);
        await a.clickAt(row.locator('button').first(), cue('three', 'তিনটা'));
        await a.clickAt(tab(page, 'Payment'), cue('payment'));
        await a.wait(() => page.getByText('Balance Due').last().waitFor());
        await a.pointAt(page.getByText('Total Amount', { exact: true }).last(), cue('total', 'মোট'));
        await a.pointAt(page.getByText('Already Paid').last(), cue('already', 'এ'));
        await a.pointAt(page.getByText('Balance Due').last(), cue('balance'));
        const x = billBox(page).locator('button').filter({ hasText: /^\s*$/ });
        if (isLive(page) && (await x.count()) !== 1) throw new Error('the payment window should have one button without words, its x');
        await a.clickAt(x.first(), cue('close', 'বন্ধ'));
        await a.wait(() => page.getByPlaceholder(/Enter amount/).waitFor({ state: 'hidden' }));
        if (isLive(page) && (await tab(page, 'Payment').isVisible())) await a.clickAt(row.locator('button').first(), 0); // its menu is still open behind
      },
      'D5-S07': async (page, a, cue) => {
        await a.pointAt(bigBill(page).locator('td').nth(7), cue('match', 'মিলিয়ে'));
      },
    },
  },
  // Looks only: nothing is saved. The amounts differ between the two demo accounts.
  E1: {
    start: '/dashboard',
    login: false,
    ready: dashboardReady,
    scenes: {
      'E1-S01': async (page, a, cue) => {
        await menuTo(page, a, 'Reports', 'Due Reports', cue('due') + 300);
        await a.wait(async () => {
          await page.waitForURL(/dashboard\/customer-due-report\/?$/);
          await karimRow(page).waitFor();
        });
      },
      'E1-S02': async (page, a, cue) => {
        if (phone) await slideTable(page); // the last column is cut off a little
        await a.pointAt(karimRow(page).locator('td').nth(1), cue('name', 'নামের'));
        await a.pointAt(karimRow(page).locator('td').nth(3), cue('due'));
      },
      'E1-S03': async (page, a, cue) => {
        // Back again, or the first letters of the total are cut off.
        if (phone) await page.locator('table tbody tr').first().evaluate((el) => {
          for (let p = el.parentElement; p; p = p.parentElement) if (p.scrollLeft) p.scrollTo({ left: 0, behavior: 'smooth' });
        });
        await a.pointAt(page.getByText('Total Due Amount').last(), cue('total'));
      },
      'E1-S04': async (page, a, cue) => {
        const filter = page.getByPlaceholder('Search Partner...');
        await a.clickAt(filter, cue('filter'));
        const name = page.getByText('Karim Store', { exact: true }).first(); // the list under the filter comes before the table
        await a.wait(() => name.waitFor());
        await a.clickAt(name, cue('karim'));
        await a.wait(() => page.locator('table tbody tr').filter({ hasText: /INV\d+/ }).first().waitFor());
        if (isLive(page) && (await filter.inputValue()) !== 'Karim Store') throw new Error('the filter does not hold Karim Store');
      },
      'E1-S05': async (page, a, cue) => {
        const row = page.locator('table tbody tr').filter({ hasText: /INV\d+/ }).first();
        await a.pointAt(row.locator('td').nth(0), cue('invoice', 'ইনভয়েস'));
        await a.pointAt(row.locator('td').nth(1), cue('date', 'তারিখ'));
        await a.pointAt(row.locator('td').nth(2), cue('left', 'বাকি'));
        await a.pointAt(page.getByText('Total Due Amount').last(), cue('exactly', 'ঠিকঠাক'));
      },
      'E1-S06': async (page, a, cue) => {
        await a.clickAt(page.getByPlaceholder('Search Partner...').locator('xpath=following::button[1]'), cue('x', 'ক্রস') + 300);
        await a.wait(() => karimRow(page).waitFor());
      },
      'E1-S07': async (page, a, cue) => {
        await a.pointAt(karimRow(page).locator('td').nth(3), cue('due', 'বাকিটা'));
        await a.pointAt(karimRow(page).locator('td').nth(1), cue('name', 'নামটাও'));
      },
    },
  },
  // Looks only: nothing is saved. The stock differs between the two demo accounts.
  E2: {
    start: '/dashboard',
    login: false,
    ready: dashboardReady,
    scenes: {
      'E2-S01': async (page, a, cue) => {
        await menuTo(page, a, 'Reports', 'Stock Reports', cue('stock') + 300);
        await a.wait(async () => {
          await page.waitForURL(/dashboard\/stock-report\/?$/);
          await shirtRow(page).waitFor();
        });
      },
      'E2-S02': async (page, a, cue) => {
        await a.pointAt(shirtRow(page).locator('td').nth(1), cue('name', 'নামের'));
        await a.pointAt(shirtRow(page).locator('td').nth(3), cue('stock'));
      },
      'E2-S03': async (page, a, cue) => {
        const search = page.locator('#data-search');
        await a.typeAt(search, 'Cotton Shirt', cue('cotton') - 300);
        await a.wait(() => page.locator('table tbody tr').filter({ hasText: 'Cotton Panjabi' }).waitFor({ state: 'detached' }));
        if (isLive(page) && (await search.inputValue()) !== 'Cotton Shirt') throw new Error('the search does not hold the item name');
      },
      'E2-S04': async (page, a, cue) => {
        const t = cue('eye', 'চোখের');
        await a.until(t - 2600);
        await slideTable(page);
        await a.clickAt(shirtRow(page).locator('a').first(), t);
        await a.wait(async () => {
          await page.waitForURL(/stock-report\/view/);
          await moveRow(page, /\+20 In/).waitFor();
        });
      },
      'E2-S05': async (page, a, cue) => {
        const bill = moveRow(page, /\+20 In/), sale = moveRow(page, /-1 Out/);
        await a.pointAt(bill.locator('td').nth(3), cue('in'));
        await a.pointAt(bill.locator('td').nth(1), cue('supplier', 'সাপ্লায়ারের'));
        await a.pointAt(sale.locator('td').nth(3), cue('out'));
        await a.pointAt(sale.locator('td').nth(1), cue('invoice', 'ইনভয়েস'));
      },
      'E2-S06': async (page, a, cue) => {
        await a.pointAt(page.locator('#date-search-to'), cue('today', 'আজকের'));
        await a.pointAt(page.locator('#date-search-from'), cue('from'));
      },
      'E2-S07': async (page, a, cue) => {
        await a.pointAt(moveRow(page, /\+20 In/).locator('td').nth(3), cue('bill', 'বিল'));
        await a.pointAt(moveRow(page, /-1 Out/).locator('td').nth(3), cue('invoice', 'ইনভয়েস'));
      },
    },
  },
  // Looks only: nothing is saved. PAUSE_TEST blocks the search that fills the item list, so S05 can't be rehearsed with it.
  E3: {
    start: '/dashboard',
    login: false,
    ready: dashboardReady,
    scenes: {
      'E3-S01': async (page, a, cue) => {
        await menuTo(page, a, 'Reports', 'Sales Reports', cue('sales') + 300);
        await a.wait(async () => {
          await page.waitForURL(/dashboard\/item-reports\/?$/);
          await soldRow(page, 'Cotton Panjabi').waitFor();
        });
      },
      'E3-S02': async (page, a, cue) => {
        const row = soldRow(page, 'Cotton Panjabi');
        if (isLive(page) && (await row.locator('td').nth(3).innerText()).trim() !== '12') throw new Error('the report does not show 12 Cotton Panjabi, as the voice says');
        await a.pointAt(page.locator('table th', { hasText: 'Quantity' }).first(), cue('quantity'));
        await a.pointAt(row.locator('td').nth(1), cue('cotton'));
        await a.pointAt(row.locator('td').nth(3), cue('twelve', 'বারোটা'));
      },
      'E3-S03': async (page, a, cue) => {
        const rows = page.locator('table tbody tr').filter({ hasText: /ITEM\d+/ });
        await a.pointAt(rows.first().locator('td').nth(3), cue('sorted', 'সাজানো'));
        await a.pointAt(rows.last().locator('td').nth(3), cue('check', 'সব'));
      },
      'E3-S04': async (page, a, cue) => {
        await a.pointAt(page.locator('#toDate'), cue('month', 'মাসের'));
        await a.pointAt(page.locator('#fromDate'), cue('from'));
      },
      'E3-S05': async (page, a, cue) => {
        await a.clickAt(page.getByText('Select items...').first(), cue('select'));
        const name = page.getByText('Cotton Shirt', { exact: true }).first(); // the open list comes before the table
        await a.wait(() => page.getByPlaceholder('Search items...').waitFor());
        await a.clickAt(name, cue('cotton'));
        await a.clickAt(tab(page, 'Filter'), cue('filter'));
        await a.wait(() => page.locator('table tbody tr').filter({ hasText: 'Cotton Panjabi' }).waitFor({ state: 'detached' }));
      },
      'E3-S06': async (page, a, cue) => {
        const row = soldRow(page, 'Cotton Shirt');
        if (phone) await slideTable(page);
        await a.pointAt(row.locator('td').nth(4), cue('price'));
        await a.pointAt(row.locator('td').nth(5), cue('cost'));
        await a.pointAt(row.locator('td').nth(6), cue('profit'));
      },
      'E3-S07': async (page, a, cue) => {
        await a.pointAt(soldRow(page, 'Cotton Shirt').locator('td').nth(3), cue('look', 'দেখে'));
      },
    },
  },
  // Looks only: nothing is saved on the site. The sample PDF is downloaded to a temp folder.
  F1: {
    start: '/dashboard',
    login: false,
    ready: dashboardReady,
    scenes: {
      'F1-S01': async (page, a, cue) => {
        cue('master');
        await menuTo(page, a, 'Master Data', 'Cheque Print', cue('cheque') + 300);
        await a.wait(async () => {
          await page.waitForURL(/dashboard\/cheque-print/);
          await shown(page, 'payTo').waitFor();
        });
      },
      'F1-S02': async (page, a, cue) => {
        await a.pointAt(shown(page, 'payTo'), cue('pay'));
        await a.typeAt(shown(page, 'payTo'), 'Dhaka Fabrics', cue('dhaka'));
      },
      'F1-S03': async (page, a, cue) => {
        await a.pointAt(shown(page, 'date'), cue('date'));
        await a.pointAt(shown(page, 'amount'), cue('amount'));
        await a.typeAt(shown(page, 'amount'), '6000', cue('six', 'ছয়'));
      },
      'F1-S04': async (page, a, cue) => {
        await a.pointAt(page.getByText(/^\s*amount in words\s*$/i).first(), cue('words', 'কথায়'));
        await a.pointAt(page.getByText('Six Thousand Taka Only').first(), cue('olo'));
      },
      'F1-S05': async (page, a, cue) => {
        // The preview would swallow the mouse and draw a second cursor.
        if (isLive(page)) await page.addStyleTag({ content: 'iframe { pointer-events: none }' });
        await a.clickAt(button(page, 'Generate Cheque'), cue('generate'));
        await a.wait(async () => {
          await button(page, 'Download PDF/Print').waitFor();
          for (let i = 0; i < 12; i++) { // the preview's frames arrive one by one
            for (const f of page.frames().slice(1)) await hideCursor(f);
            await page.waitForTimeout(100);
          }
        });
        await a.pointAt(button(page, 'Download PDF/Print'), cue('download'));
      },
      'F1-S06': async (page, a, cue) => {
        await a.clickAt(tab(page, 'here'), cue('here'));
        const title = page.getByText('Cheque Printing Guide').first();
        await a.wait(() => title.waitFor());
        await a.moveTo(title);
        for (const [text, t] of [['Envelope DL', cue('paper', 'কাগজের') + 300], ['Fit to paper', cue('scale', 'স্কেলে') + 300]]) {
          const target = page.getByText(text).first();
          await a.until(t - 1450);
          if (isLive(page)) await slideInto(target);
          await a.pointAt(target, t);
        }
        await a.clickAt(tab(page, 'Close'), cue('close', 'বন্ধ') + 600);
      },
      'F1-S07': async (page, a, cue) => {
        const live = isLive(page);
        const saved = live && (await chromeDownload(page));
        await a.clickAt(button(page, 'Download PDF/Print'), cue('download'));
        const at = [cue('date', 'তারিখ'), cue('name', 'নাম'), cue('words', 'কথায়'), cue('numbers', 'অঙ্কে')];
        if (!live) return;
        // Chrome's "download finished" bubble covers the date for a few seconds: cut it out.
        await a.skip(async () => {
          page.chequePdf = await openPdf(page, await saved(), '&view=FitH');
          await page.waitForTimeout(6000);
          for (const f of page.chequePdf.frames()) if (!f.url().startsWith('chrome-extension:')) await hideCursor(f);
          await onPdf(page.chequePdf, 555, 277, 120, 50);
        });
        const spots = [[477, 48], [177, 78], [221, 101], [463, 114]]; // just under each text
        for (const [i, [x, y]] of spots.entries()) {
          await a.until(at[i] - 600);
          await onPdf(page.chequePdf, 555, x, y);
        }
      },
      // The PDF stays up until the real leaf goes in; the take has to end on the site's own tab.
      'F1-S08': async (page, a, cue) => {
        await a.until(cue('real', 'আসল') - 300);
        if (!isLive(page)) return;
        await page.chequePdf?.close();
        await page.bringToFront();
        await a.moveTo(button(page, 'Download PDF/Print'), 1); // the tab switch moves the pointer
      },
    },
  },
  // Saves one SMS template, "Friday closed", in each account. Never sends: the groups' numbers are invented,
  // so the send button is only pointed at, and its request is blocked as well. A rehearsal saves nothing.
  F3: {
    start: '/dashboard',
    login: false,
    ready: async (page) => {
      await page.route('**/dashboard/sms-campaign*', (route) => (/^(GET|HEAD|OPTIONS)$/.test(route.request().method()) ? route.fallback() : route.abort()));
      await dashboardReady(page);
    },
    scenes: {
      'F3-S01': async (page, a, cue) => {
        cue('campaign');
        await menuTo(page, a, 'Campaign', 'SMS Campaign', cue('sms') + 300);
        await a.wait(async () => {
          await page.waitForURL(/dashboard\/sms-campaign/);
          await groupRow(page).waitFor();
        });
      },
      'F3-S02': async (page, a, cue) => {
        await a.pointAt(groupRow(page).locator('td').nth(2), cue('suppliers'));
        await a.pointAt(groupRow(page).locator('td').nth(3), cue('total'));
      },
      'F3-S03': async (page, a, cue) => {
        await a.clickAt(tab(page, 'SMS Template'), cue('sms'));
        const add = tab(page, 'Add Template');
        await a.wait(async () => {
          await page.waitForURL(/settings/);
          await add.waitFor();
        });
        await a.clickAt(add, cue('add'));
        await a.wait(() => page.locator('#template-name').waitFor());
      },
      'F3-S04': async (page, a, cue) => {
        await a.typeAt(page.locator('#template-name'), 'Friday closed', cue('name', 'নাম'));
        await a.clickAt(page.locator('#language-toggle'), cue('english'));
        await a.typeAt(page.locator('#textarea'), 'Shapla Traders will be closed this Friday. Please deliver on Saturday. Thank you.', cue('then', 'তারপর') - 700);
      },
      'F3-S05': async (page, a, cue) => {
        await a.pointAt(page.getByText('Message(s)').last(), cue('count', 'হিসাবটা'));
        const save = tab(page, 'Save Template');
        await press(a, save, cue('save'));
        if (REHEARSE) {
          if (isLive(page)) await page.keyboard.press('Escape');
          return;
        }
        await a.wait(async () => { // the site checks the text first; the overrun is cut
          await page.locator('#template-name').waitFor({ state: 'detached', timeout: 60000 });
          await page.locator('table tbody tr').filter({ hasText: 'Friday closed' }).waitFor({ timeout: 30000 });
        });
      },
      'F3-S06': async (page, a, cue) => {
        const row = page.locator('table tbody tr').filter({ hasText: 'Friday closed' }).first();
        const head = page.locator('th, thead td').filter({ hasText: /^\s*Status\s*$/ }).first();
        await a.pointAt(REHEARSE ? page.getByText('BULK SMS Templates').first() : row.locator('td').nth(1), cue('list', 'তালিকায়'));
        await a.pointAt(REHEARSE ? head : row.locator('td').nth(4), cue('status'));
      },
      'F3-S07': async (page, a, cue) => {
        await menuTo(page, a, 'Campaign', 'SMS Campaign', Math.max(cue('sms') + 300, phone ? 4400 : 2300));
        await a.wait(async () => {
          await page.waitForURL(/dashboard\/sms-campaign/);
          await groupRow(page).waitFor();
        });
        await a.clickAt(groupRow(page).locator('button').last(), cue('icon', 'আইকনে'));
        const pick = page.getByPlaceholder('Search options...');
        await a.wait(() => pick.waitFor());
        await a.clickAt(pick, cue('select'));
        const option = page.getByText(REHEARSE ? 'Office closed' : 'Friday closed', { exact: true }).last();
        if (REHEARSE && phone) return; // nothing to choose there before the real take
        await a.clickAt(option, cue('choose', 'বেছে'));
        await a.pointAt(page.getByText(/^\s*Shapla Traders will be closed/).last(), cue('full', 'পুরো'));
      },
      'F3-S08': async (page, a, cue) => {
        await a.pointAt(page.getByText('Group Name').last(), cue('group', 'গ্রুপটা') + 500);
        await a.pointAt(page.locator('button:visible').filter({ hasText: 'Send Bulk SMS' }).last(), cue('send'));
      },
    },
  },
  // Looks only: nothing is saved. Needs C1 to C5, and December 2026 (the calendar opens on the current month).
  G1: {
    start: '/dashboard',
    login: false,
    ready: async (page) => {
      await page.addInitScript(blurMobiles);
      await page.evaluate(blurMobiles);
      await dashboardReady(page);
    },
    scenes: {
      'G1-S01': async (page, a, cue) => {
        await menuTo(page, a, 'Reports', 'Ledger Reports', cue('ledger') + 300);
        await a.wait(async () => {
          await page.waitForURL(/dashboard\/ledger-reports/);
          await page.getByPlaceholder('Search Partner...').waitFor();
        });
      },
      'G1-S02': async (page, a, cue) => {
        await a.clickAt(page.getByPlaceholder('Search Partner...'), cue('select') + 600);
        const karim = page.getByText('Karim Store', { exact: true }).last();
        await a.wait(() => karim.waitFor());
        await a.clickAt(karim, cue('karim'));
        await a.wait(() => ledger(page).waitFor());
      },
      'G1-S03': async (page, a, cue) => {
        await a.clickAt(page.getByText('From:').locator('xpath=following::input[1]'), cue('from'));
        const first = page.locator('.react-datepicker__day--001:not(.react-datepicker__day--outside-month)').first();
        await a.wait(() => first.waitFor());
        await a.clickAt(first, cue('choose', 'বেছে'));
        await a.wait(() => entry(page, 'Invoice').first().waitFor());
        await a.pointAt(entry(page, 'Invoice').first().locator('td').first(), cue('entries', 'হিসাব'));
      },
      'G1-S04': async (page, a, cue) => {
        await a.pointAt(entry(page, 'Invoice').first().locator('td').nth(1), cue('invoice'));
        await a.pointAt(entry(page, 'Collection').first().locator('td').nth(1), cue('collection'));
        await a.pointAt(entry(page, 'Credit Note').last().locator('td').nth(1), cue('credit'));
      },
      'G1-S05': async (page, a, cue) => {
        const t = cue('debited');
        if (phone && isLive(page)) await slideLedger(page, 9999);
        await a.pointAt(ledgerHead(page, 'Debited Amount'), t + (phone ? 1600 : 500));
        await a.pointAt(ledgerHead(page, 'Credited Amount'), cue('credited'));
      },
      'G1-S06': async (page, a, cue) => {
        await a.pointAt(ledgerHead(page, 'Balance'), cue('balance'));
        await a.pointAt(entry(page, 'Credit Note').last().locator('td').last(), cue('last', 'শেষ') + 600);
      },
      'G1-S07': async (page, a, cue) => {
        const t = cue('date', 'তারিখ');
        await a.until(t - 1500);
        if (phone && isLive(page)) await slideLedger(page, 0);
        const paid = entry(page, 'Collection').last();
        await a.pointAt(paid.locator('td').first(), t);
        await a.pointAt(paid.locator('td').nth(3), cue('number', 'নম্বর') + 300);
      },
    },
  },
  // Each real take saves StyleNine; put StyleTwo back afterwards. Only StyleOne, Eight and Nine print what their
  // pictures show. A rehearsal saves nothing: its second PDF gets StyleNine inside the browser only.
  G2: {
    start: '/dashboard',
    login: false,
    ready: async (page) => {
      await page.addInitScript(blurMobiles);
      await page.evaluate(blurMobiles);
      await page.evaluate(() => localStorage.removeItem('settingsActiveTab')); // Settings opens on its first tab
      await dashboardReady(page);
    },
    scenes: {
      'G2-S01': async (page, a, cue) => {
        await menuTo(page, a, 'Invoice', 'Invoice List', cue('look', 'চেহারাটা') + 200);
        await a.wait(() => lookRow(page).waitFor());
        const row = lookRow(page), t = cue('open', 'একটা');
        await a.until(t - 1500);
        if (isLive(page)) await slideTable(page);
        await a.clickAt(row.locator('button').last(), t);
        await a.clickAt(tab(page, 'View Invoice'), cue('invoices', 'খুলুন') + 300);
        await a.wait(async () => {
          await page.waitForURL(/invoice\/update\/INV\d+/);
          page.lookAt = isLive(page) && page.url();
          await button(page, 'Download PDF').waitFor();
          await page.waitForFunction(() => [...document.querySelectorAll('#customerName')].some((e) => e.value === 'Karim Store'));
        });
      },
      'G2-S02': async (page, a, cue) => {
        const saved = isLive(page) && (await chromeDownload(page));
        await a.clickAt(button(page, 'Download PDF'), cue('download') + 500);
        const t = cue('looks', 'দেখতে');
        if (!isLive(page)) return;
        await showPdf(page, a, saved);
        await a.until(t);
        await onPaper(page.look, 420, 75);
      },
      'G2-S03': async (page, a, cue) => {
        if (isLive(page)) {
          await page.look.close();
          await page.bringToFront();
          await a.moveTo(button(page, 'Download PDF'), 1); // the tab switch moves the pointer
        }
        const t = cue('settings') + 700;
        if (phone) await openMenu(page, a, t - 1900, 'Settings');
        await a.clickAt(menuItem(page, 'Settings'), t);
        await a.wait(() => tab(page, 'Document Template').waitFor());
        await a.clickAt(tab(page, 'Document Template'), cue('document') + 900);
        await a.skip(async () => { // always cut: the pictures come in blank
          await design(page, 'StyleTwo').locator('svg').waitFor();
          await page.waitForFunction(() => [...document.querySelectorAll('button img')].filter((e) => e.getBoundingClientRect().top < innerHeight).every((e) => e.complete && e.naturalWidth));
          await page.waitForTimeout(500);
        });
        await a.pointAt(design(page, 'StyleTwo').locator('svg').first(), cue('green', 'সবুজ') + 300);
      },
      'G2-S04': async (page, a, cue) => {
        await a.until(cue('scroll', 'নিচে') - 300);
        const click = cue('click', 'ক্লিক');
        if (isLive(page)) {
          const box = await design(page, 'StyleNine').boundingBox();
          const h = await page.evaluate(() => innerHeight);
          await a.scrollBy(box.y + box.height / 2 - h / 2 - 20, phone ? 3000 : 2200);
        }
        await a.clickAt(design(page, 'StyleNine'), click);
        await a.wait(() => tab(page, 'Select').waitFor());
        await a.pointAt(tab(page, 'Select'), cue('stylenine') + 900);
      },
      'G2-S05': async (page, a, cue) => {
        await press(a, tab(page, 'Select'), cue('select'));
        if (REHEARSE) await tab(page, 'Cancel').click();
        else await a.wait(() => design(page, 'StyleNine').locator('svg').waitFor({ timeout: 15000 }));
        await a.pointAt(REHEARSE ? design(page, 'StyleNine') : design(page, 'StyleNine').locator('svg').first(), cue('green', 'সবুজ') + 300);
      },
      'G2-S06': async (page, a, cue) => {
        const live = isLive(page);
        let saved;
        if (live) await a.skip(async () => {
          if (REHEARSE) await page.addInitScript(() => {
            const get = Storage.prototype.getItem, set = Storage.prototype.setItem;
            Storage.prototype.getItem = function (k) { const v = get.call(this, k); return k === 'auth' && v ? v.replace(/("xpdftheme":")Style\w+/, '$1StyleNine') : v; };
            Storage.prototype.setItem = function (k, v) { if (k !== 'auth') set.call(this, k, v); };
          });
          await page.goto(page.lookAt || new URL(`/dashboard/invoice/update/${phone ? 'INV1' : 'INV2'}`, page.url()).href);
          await button(page, 'Download PDF').waitFor();
          await page.waitForFunction(() => [...document.querySelectorAll('#customerName')].some((e) => e.value === 'Karim Store'));
          await page.waitForTimeout(1200);
          await a.moveTo(page.getByText(/Inv-No/).first(), 1);
          saved = await chromeDownload(page);
        });
        await a.clickAt(button(page, 'Download PDF'), cue('download'));
        const at = [cue('looks', 'দেখতে'), cue('items', 'প্রোডাক্ট'), cue('total', 'মোট')];
        if (!live) return;
        await showPdf(page, a, saved);
        for (const [i, [x, y]] of [[470, 65], [110, 325], [500, 480]].entries()) {
          await a.until(at[i] - 500);
          await onPaper(page.look, x, y);
        }
      },
      // The PDF stays up until "another design"; the take has to end on the site's own tab.
      'G2-S07': async (page, a, cue) => {
        await a.until(cue('another', 'যেকোনো') - 1300);
        if (!isLive(page)) return;
        await a.skip(async () => {
          await page.look.close();
          await page.bringToFront();
          await page.goto(new URL('/dashboard/settings#theme', page.url()).href);
          await tab(page, 'Document Template').click();
          await design(page, 'StyleOne').waitFor();
          await page.waitForTimeout(1500);
          await a.moveTo(design(page, 'StyleOne'), 1);
        });
        if (!phone) await a.moveTo(design(page, 'StyleThree'), 1200);
        else await a.scrollBy(700, 1000);
      },
    },
  },
  // Each real take saves the attribute Size and puts it on Cotton Shirt: it can't be repeated as it is.
  G3: {
    start: '/dashboard',
    login: false,
    ready: async (page) => {
      await page.evaluate(() => localStorage.removeItem('settingsActiveTab')); // Settings opens on its first tab
      await dashboardReady(page);
    },
    scenes: {
      'G3-S01': async (page, a, cue) => {
        const t = cue('settings');
        if (phone) await openMenu(page, a, t - 1900, 'Settings');
        await a.clickAt(menuItem(page, 'Settings'), t);
        const attribute = tab(page, 'Attribute');
        await a.wait(() => attribute.waitFor());
        if (isLive(page)) await attribute.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }));
        await page.waitForTimeout(600);
        await a.clickAt(attribute, cue('attribute') + 500);
        await a.wait(async () => {
          await button(page, 'New Attribute').waitFor();
          await page.waitForTimeout(500);
        });
        if (isLive(page) && (await page.locator('table tbody tr').filter({ hasText: /size/i }).count())) throw new Error('there is a Size attribute already');
      },
      'G3-S02': async (page, a, cue) => {
        await a.clickAt(button(page, 'New Attribute'), cue('new') + 500);
        await a.typeAt(attrField(page, 'Size, Color, etc.', 0), 'Size', cue('size'));
        const type = page.locator('select:visible').last(), t = cue('pills');
        await a.pointAt(type, t);
        await type.selectOption({ label: 'Pills' });
      },
      'G3-S03': async (page, a, cue) => {
        const line = async (n, text, t1, t2) => {
          if (n && isLive(page)) {
            await attrField(page, 'Value', n).waitFor();
            if (phone) await slideInto(attrField(page, 'Value', n), 350);
          }
          await a.typeAt(attrField(page, 'L, XL, Red', n), text, t1);
          await a.typeAt(attrField(page, 'Value', n), text, t2);
        };
        const more = async (t) => {
          const add = tab(page, 'Add');
          if (phone && isLive(page)) await slideInto(add, 350);
          await a.clickAt(add, t);
        };
        const label = cue('label');
        await a.pointAt(attrField(page, 'L, XL, Red', 0), label);
        await a.pointAt(attrField(page, 'Value', 0), cue('value') + 100);
        await line(0, 'M', label + 1900, label + 2800); // as "write M" is said
        const t = cue('add'), l = cue('l');
        const early = phone ? 900 : 0; // the phone's form also has to slide between the lines
        await more(t - early);
        await line(1, 'L', l - 100 - early, l + 800 - early);
        const x = cue('add', 'একইভাবে');
        await more(x);
        await line(2, 'XL', x + 900, x + 1700);
      },
      'G3-S04': async (page, a, cue) => {
        const t = cue('create') + 600;
        if (isLive(page)) { // exactly what the script says, or nothing is saved
          const got = await page.evaluate(() => [...document.querySelectorAll('input')].filter((e) => e.offsetWidth && /^(L, XL, Red|Value|0\.00|Size, Color, etc\.)$/.test(e.placeholder)).map((e) => e.value).join());
          if (got !== 'Size,M,M,0,L,L,0,XL,XL,0') throw new Error(`the form says ${got}`);
        }
        await press(a, tab(page, 'Create'), t);
        const row = page.locator('table tbody tr').filter({ hasText: /size/i }).first();
        if (REHEARSE && isLive(page)) await a.skip(async () => {
          await pretendSize(page);
          await page.reload();
          await tab(page, 'Attribute').click();
          await row.waitFor();
          await page.waitForTimeout(800);
        });
        else await a.wait(() => row.waitFor({ timeout: 15000 }));
        await a.pointAt(row.locator('td').first(), cue('list', 'তালিকায়') + 400);
      },
      'G3-S05': async (page, a, cue) => {
        await menuTo(page, a, 'Master Data', 'Items', cue('items') + 200);
        await a.wait(async () => {
          await page.waitForURL(/dashboard\/item\/?$/);
          await shirtRow(page).waitFor();
        });
        const t = cue('edit', 'এডিট');
        if (phone && isLive(page)) await slideTable(page);
        await a.clickAt(shirtRow(page).locator('a[href*="/item/update/"]').first(), t);
        const add = tab(page, 'Add Attribute');
        await a.wait(async () => {
          await page.waitForURL(/item\/update/);
          await add.waitFor();
          await page.waitForTimeout(700);
        });
        const low = cue('bottom', 'নিচে'), click = cue('add');
        await a.until(low - 300);
        if (isLive(page)) await a.scrollBy(await add.evaluate((el) => Math.max(0, el.getBoundingClientRect().bottom - innerHeight + 80)), 800);
        await a.clickAt(add, click + 600);
        await a.wait(() => attrBox(page).waitFor());
      },
      'G3-S06': async (page, a, cue) => {
        const box = attrBox(page);
        await a.clickAt(box.locator('button').filter({ hasText: 'Add New Attribute' }).first(), cue('add') + 500);
        const kind = box.locator('select').first();
        await a.pointAt(kind, cue('size'));
        if (isLive(page)) await kind.selectOption(await kind.evaluate((el) => [...el.options].find((o) => /^size$/i.test(o.text)).value));
        const values = box.getByText('Select attribute values').first(), t = cue('tick', 'টিক');
        await a.wait(() => values.waitFor());
        await a.clickAt(values, t - 2600);
        const head = box.getByText(/\d of 3 selected/).first();
        await a.wait(() => head.waitFor());
        if (isLive(page)) await slideInto(head, 400);
        for (const [i, x] of ['m', 'l', 'xl'].entries()) await a.clickAt(box.getByText(x, { exact: true }).last(), t - 800 + i * 550);
        await a.clickAt(box.locator('button').filter({ hasText: /Done/ }).last(), 0);
        const save = box.locator('button').filter({ hasText: /^\s*Save\s*$/ }).first(), s = cue('save');
        if (isLive(page)) {
          const chosen = (await box.innerText()).replace(/\s+/g, ' ');
          if (!/Select Product Attributes m l xl/.test(chosen)) throw new Error(`the window says ${chosen.slice(0, 200)}`);
          await slideInto(save, 350);
        }
        await press(a, save, s);
        if (!REHEARSE) await a.wait(() => page.getByText('Attributes updated successfully').first().waitFor({ timeout: 15000 }));
        await a.pointAt(box.locator('button').filter({ hasText: 'Add New Attribute' }).first(), cue('new', 'নতুন'));
      },
      'G3-S07': async (page, a, cue) => {
        const row = shirtRow(page);
        if (isLive(page)) await a.skip(async () => {
          await page.goto(new URL('/dashboard/item', page.url()).href);
          await row.waitFor();
          await page.waitForTimeout(1000);
          await a.moveTo(row.locator('td').nth(1), 1);
        });
        const t = cue('stock', 'স্টকের');
        await a.until(t - 1500);
        if (phone && isLive(page)) await slideTable(page);
        await a.pointAt(row.locator('td').nth(7), t + 200);
        const n = cue('like', 'যেমন');
        await a.until(n - 1500);
        if (phone && isLive(page)) await row.evaluate((el) => {
          let p = el.parentElement;
          while (p && !(p.scrollWidth > p.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(p).overflowX))) p = p.parentElement;
          p?.scrollTo({ left: 0, behavior: 'smooth' });
        });
        await a.pointAt(row.locator('td').nth(1), n + 200);
      },
    },
  },
  // The email setup is already saved in both accounts; see emailNotYet. Nothing is saved or sent, so it can be repeated.
  G4: {
    start: '/dashboard',
    login: false,
    ready: async (page) => {
      await emailNotYet(page);
      await page.addInitScript(blurMobiles);
      await page.evaluate(blurMobiles);
      await page.evaluate(() => localStorage.removeItem('settingsActiveTab')); // Settings opens on its first tab
      await dashboardReady(page);
    },
    scenes: {
      'G4-S01': async (page, a, cue) => {
        const t = cue('settings');
        if (phone) await openMenu(page, a, t - 1900, 'Settings');
        await a.clickAt(menuItem(page, 'Settings'), t);
        const email = tab(page, 'Email');
        await a.wait(() => email.waitFor());
        if (isLive(page)) await email.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }));
        await page.waitForTimeout(600);
        await a.clickAt(email, cue('email') + 500);
        await a.wait(() => button(page, 'Add Mail Service').waitFor());
      },
      'G4-S02': async (page, a, cue) => {
        const how = page.getByText('How to configure', { exact: true }).first();
        await a.clickAt(how.locator('xpath=following::*[local-name()="svg"][1]'), cue('how') + 700);
        await a.wait(() => page.getByText('How to Configure Email Service').first().waitFor());
        await a.pointAt(page.getByText('Gmail', { exact: true }).last(), cue('gmail'));
        for (const [name, t] of [['Outlook/Office 365', cue('outlook')], ['Yahoo Mail', cue('yahoo')], ['Zoho Mail', cue('zoho')]]) {
          if (!phone) await a.pointAt(page.getByText(name, { exact: true }).last(), t);
        }
        await a.pointAt(page.getByText('SMTP Server: smtp.gmail.com').last(), cue('gmail'));
      },
      'G4-S03': async (page, a, cue) => {
        const link = page.getByText('Generate Google App Password').last(), t = cue('app');
        await a.until(t - 1500);
        if (isLive(page)) await slideInto(link, 700);
        await a.pointAt(link, t);
        await a.pointAt(page.getByText(/^\s*Open\s*$/).last(), cue('link', 'লিংকে'));
        await a.pointAt(page.getByText(/For Gmail accounts with 2FA enabled/).last(), cue('verification'));
      },
      'G4-S04': async (page, a, cue) => {
        const done = tab(page, 'Got it');
        if (isLive(page)) await slideInto(done, 300);
        await a.clickAt(done, 0);
        await a.clickAt(button(page, 'Add Mail Service'), cue('add') + 900);
        await a.wait(() => mailField(page, 'email').waitFor());
        await a.typeAt(mailField(page, 'email'), EMAIL, cue('mail') + 600);
        await a.typeAt(mailField(page, 'password'), 'demo text only 123', cue('password') + 500); // shows as dots
      },
      'G4-S05': async (page, a, cue) => {
        await a.typeAt(mailField(page, 'host'), 'smtp.gmail.com', cue('host') + 500);
        await a.typeAt(mailField(page, 'port'), '587', cue('port') + 300);
      },
      'G4-S06': async (page, a, cue) => {
        await a.clickAt(tab(page, 'Save'), cue('save') + 500);
        await a.wait(() => page.getByText('Current Configuration').first().waitFor());
        const form = mailField(page, 'password');
        if (isLive(page) && (await form.count())) await page.keyboard.press('Escape');
        await a.pointAt(page.getByText(EMAIL, { exact: true }).last(), cue('email', 'ইমেইল') + 300);
        await a.pointAt(page.getByText('Active', { exact: true }).last(), cue('active'));
      },
      'G4-S07': async (page, a, cue) => {
        await a.pointAt(button(page, 'Test Email Service'), cue('test'));
        await a.pointAt(page.getByText(EMAIL, { exact: true }).last(), cue('inbox', 'ইনবক্স'));
        await a.pointAt(button(page, 'Test Email Service'), cue('failed', 'failed', 'লেখা'));
        await a.pointAt(page.getByText(EMAIL, { exact: true }).last(), cue('inbox', 'ইনবক্স'));
      },
      'G4-S08': async (page, a, cue) => {
        const t = cue('log', 'লগআউট');
        await a.clickAt(phone ? page.locator('button:visible').filter({ hasText: /^\s*$/ }).nth(2) : tab(page, 'Profile'), t - 100);
        const out = tab(page, 'Sign Out');
        await a.wait(() => out.waitFor());
        await a.pointAt(out, t + 800);
        const list = cue('open', 'তারপর');
        await a.until(list - 300);
        if (isLive(page)) await a.skip(async () => { // the new login, cut
          await page.goto(new URL('/dashboard', page.url()).href);
          await dashboardReady(page);
        });
        await menuTo(page, a, 'Invoice', 'Invoice List', cue('invoice') + 900);
        await a.wait(() => karimRow(page).waitFor());
        const dots = cue('dots', 'ডটে');
        await a.until(dots - 1500);
        if (isLive(page)) await slideTable(page);
        await a.clickAt(karimRow(page).locator('button').last(), dots);
        await a.pointAt(tab(page, 'Send Mail'), cue('send') + 300);
      },
    },
  },
  // Points only; nothing is saved. Take it after C1 and C3, so that the cards have numbers.
  A1: {
    start: '/dashboard',
    login: false,
    ready: dashboardReady,
    scenes: {
      'A1-S01': async (page, a, cue) => {
        await a.pointAt(page.getByText(/^Track invoices, collections/).first(), cue('puts', 'জায়গায়'));
      },
      'A1-S02': async (page, a, cue) => {
        await a.pointAt(page.getByText('Total invoices issued').first(), cue('invoiced'));
        await a.pointAt(page.getByText('Total received payments').first(), cue('collection'));
        await a.pointAt(page.getByText('Outstanding receivables').first(), cue('due'));
        await a.pointAt(page.getByText('Last 3 months').nth(2), cue('three', 'তিন'));
        await a.until(cue('months', 'দেখায়') - 700);
        if (isLive(page) && phone) await a.scrollBy(-(await page.evaluate(() => scrollY)), 900);
      },
      'A1-S03': async (page, a, cue) => {
        await a.pointAt(menuItem(page, 'Add Partner'), cue('add'));
        await a.pointAt(menuItem(page, 'New Invoice'), cue('new'));
        await a.pointAt(menuItem(page, 'New Quotation'), cue('new'));
        await a.pointAt(menuItem(page, 'Add Partner'), cue('partner'));
      },
      'A1-S04': async (page, a, cue) => {
        const menu = cue('menu', 'মেনু');
        if (phone) await openMenu(page, a, menu - 300, 'Master Data');
        await a.clickAt(menuItem(page, 'Master Data'), cue('master'));
        await a.pointAt(menuItem(page, 'Partners'), cue('partners'));
        await a.pointAt(menuItem(page, 'Items'), cue('items'));
        await a.pointAt(menuItem(page, 'Job'), cue('job'));
        await a.pointAt(menuItem(page, 'Cheque Print'), cue('cheque'));
        await a.until(cue('fills', 'চেক') + 1000);
        await a.clickAt(menuItem(page, 'Master Data'), 0); // folds it, so the next lists fit on the screen
      },
      'A1-S05': async (page, a, cue) => {
        await a.pointAt(menuItem(page, 'Quotation'), cue('quotation'));
        await a.clickAt(menuItem(page, 'Invoice'), cue('invoice'));
        await a.pointAt(menuItem(page, 'Recurring Invoices'), cue('recurring'));
        await a.pointAt(menuItem(page, 'Credit Note'), cue('credit'));
        const t = cue('installments', 'installment');
        await a.pointAt(menuItem(page, 'Installment'), t);
        await a.clickAt(menuItem(page, 'Invoice'), t + 1900); // folds it again
      },
      'A1-S06': async (page, a, cue) => {
        await a.pointAt(menuItem(page, 'Supplier Bill'), cue('supplier'));
        await a.pointAt(menuItem(page, 'Payments'), cue('payments'));
        await a.pointAt(menuItem(page, 'Expense'), cue('expense'));
        await a.until(cue('tea', 'চা'));
        await a.moveTo(menuItem(page, 'Reports')); // the next scene opens it at once
      },
      'A1-S07': async (page, a, cue) => {
        await a.clickAt(menuItem(page, 'Reports'), cue('reports'));
        await a.pointAt(menuItem(page, 'Due Reports'), cue('owes', 'টাকা'));
        await a.pointAt(menuItem(page, 'Stock Reports'), cue('stock', 'স্টকে'));
        await a.pointAt(menuItem(page, 'Profit/Loss Reports'), cue('profit', 'লাভ'));
      },
      'A1-S08': async (page, a, cue) => {
        if (phone) await a.clickAt(page.locator('button.rounded-lg.transition-colors:visible').first(), 0); // the menu's x
        else await a.pointAt(page.getByPlaceholder(/Search pages/).first(), cue('search', 'সার্চ'));
        await a.pointAt(page.locator('button.flex.gap-2.rounded-lg:visible').first(), cue('icon', 'আইকনে'));
      },
      'A1-S09': async (page, a, cue) => {
        await a.pointAt(menuItem(page, 'New Invoice'), cue('first', 'প্রথম'));
      },
    },
  },
  A5: {
    start: '/free-invoice', // take it signed out: CHROME_PROFILE=<new empty folder>, or an old draft comes back
    login: false,
    ready: async (page) => {
      await field(page, /^Business name/).waitFor();
    },
    scenes: {
      'A5-S01': async (page, a, cue) => {
        await a.pointAt(page.locator('h1').first(), cue('page', 'পেজে'));
      },
      'A5-S02': async (page, a, cue) => {
        await replace(page, a, field(page, /^Business name/), 'Shapla Traders', cue('name', 'নাম'));
        await a.pointAt(field(page, /^Email/), cue('email'));
        await a.pointAt(field(page, /^Phone/), cue('phone'));
        await a.pointAt(field(page, /^Address/), cue('address'));
        await a.until(cue('customer', 'কাস্টমার'));
        await field(page, /^Email/).fill('shapla@example.com');
        await field(page, /^Phone/).fill('01700-000000');
        await field(page, /^Address/).fill('Dhaka, Bangladesh');
      },
      'A5-S03': async (page, a, cue) => {
        await a.pointAt(field(page, /^Customer name/), cue('bill'));
        await replace(page, a, field(page, /^Customer name/), 'Karim Store', cue('customer', 'কাস্টমারের'));
        await a.pointAt(previewTitle(page), cue('preview'));
      },
      'A5-S04': async (page, a, cue) => {
        await a.pointAt(field(page, /^Invoice number/), cue('number'));
        await a.pointAt(field(page, /^Issue date/), cue('issue'));
        await a.pointAt(field(page, /^Due date/), cue('due'));
        await a.pointAt(field(page, /^Currency/), cue('currency'));
      },
      'A5-S05': async (page, a, cue) => {
        await replace(page, a, field(page, /^Item name/), 'Cotton Panjabi', cue('name'));
        await setNumber(page, a, field(page, /^Quantity/), '5', cue('quantity'));
        await setNumber(page, a, field(page, /^Unit price/), '1200', cue('price'));
        await a.pointAt(field(page, /^Tax/), cue('tax'));
        await a.pointAt(button(page, 'Add item'), cue('add'));
      },
      'A5-S06': async (page, a, cue) => {
        await setNumber(page, a, field(page, /^Discount/), '200', cue('discount'));
        await setNumber(page, a, field(page, /^Shipping/), '100', cue('shipping'));
        await a.pointAt(field(page, /^Notes/), cue('notes'));
        await a.pointAt(field(page, /^Terms/), cue('terms'));
        await a.pointAt(page.getByText('Total', { exact: true }).last(), cue('total', 'মোট'));
      },
      'A5-S07': async (page, a, cue) => {
        await a.clickAt(button(page, 'Classic'), cue('classic'));
        await a.clickAt(button(page, 'Minimal'), cue('minimal'));
        await a.clickAt(button(page, 'Modern'), cue('modern'));
        await a.clickAt(button(page, 'Warm'), cue('warm'));
        const t = cue('preview');
        await a.pointAt(previewTitle(page), t);
        // Wait by Download: the next line names it in its first half second.
        await a.until(t + 800);
        await a.moveTo(button(page, 'Download'));
      },
      'A5-S08': async (page, a, cue) => {
        await a.clickAt(button(page, 'Download'), cue('download'));
        await a.pointAt(page.getByText('Sign in to download'), cue('draft'));
        await a.pointAt(inBox(page, 'Register'), cue('register'));
        await a.pointAt(inBox(page, 'Log in'), cue('log'));
      },
      'A5-S09': async (page, a, cue) => {
        await a.pointAt(inBox(page, 'Register'), cue('account', 'অ্যাকাউন্ট'));
      },
    },
  },
});
