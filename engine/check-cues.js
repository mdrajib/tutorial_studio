// Every cue('word') in projects/<name>/videos.js checked against the narration in scripts/*.md, per
// language. record.js throws when a cue matches no word in the clip, which kills a take mid-record;
// this finds those before any audio exists, so it runs before engine/audio.js and after every script
// edit. Cues must match in order, the same way record.js consumes them, so it also catches steps
// written against an earlier wording.
//   node engine/check-cues.js odoo20            (every video that has steps)
//   node engine/check-cues.js odoo20 A2 E5      (only these)
// Exits non-zero when anything is unmatched. Scenes are run against a stub browser, the same trick
// record.js --dry uses, so a computed cue (cue(name.split(' ')[0])) is checked with the value it
// actually produces rather than skipped.
const path = require('path');
const { project, scripts, cueNorm } = require('./lib');

const [name, ...ids] = process.argv.slice(2);
const p = project(name);
const videos = require(path.join(p.dir, 'videos.js'))();

// Absorbs any chain a step makes of the page (page.locator(x).getByRole(y)) and awaits to itself:
// no 'then' so await resolves it, a number when something coerces it.
const stub = new Proxy(() => stub, {
  get: (_, k) => (k === 'then' ? undefined : k === Symbol.toPrimitive ? () => 0 : stub),
  apply: () => stub,
});
const noop = async () => {};
const cursor = { pause: noop, wait: noop, skip: noop, until: noop, moveTo: noop, smoothScrollTo: noop, scrollBy: noop, pointAt: noop, clickAt: noop, typeAt: noop };

const all = scripts(p);
// A typo'd id would otherwise check nothing and report all clear, same reason audio.js refuses one.
for (const id of ids) if (!all.some((v) => v.id === id)) throw new Error(`no video ${id} in projects/${p.name}/scripts`);

(async () => {
  let checked = 0;
  const problems = [];
  for (const v of all.filter((v) => !ids.length || ids.includes(v.id))) {
    const video = videos[v.id];
    if (!video) continue; // steps not written yet, or the whole video is hand-captured
    for (const s of v.scenes) {
      const run = video.scenes?.[s.id];
      if (!run) continue; // this scene is hand-captured; record.js skips it too

      // Collect the alternatives each cue was called with, in call order.
      const calls = [];
      try {
        await run(stub, cursor, (...alts) => (calls.push(alts), 0));
      } catch (e) {
        problems.push(`${s.id}: step could not be run against the stub (${e.message})`);
        continue;
      }
      if (!calls.length) continue; // a hold-still scene

      for (const lang of p.languages) {
        const words = (s.text[lang] || '').split(/\s+/).map(cueNorm).filter(Boolean);
        if (!words.length) {
          problems.push(`${s.id} ${lang}: no narration line, but the step has ${calls.length} cue(s)`);
          continue;
        }
        // cuer's own walk: each cue takes the first match after the previous one.
        let from = 0;
        calls.forEach((alts, i) => {
          checked++;
          const at = words.findIndex((w, j) => j >= from && alts.some((a) => w.startsWith(a.toLowerCase())));
          if (at < 0)
            problems.push(
              `${s.id} ${lang}: cue ${i + 1} of ${calls.length}, ${alts.join('/')}, matches no word` +
                (from ? ` after "${words[from - 1]}"` : ''),
            );
          else from = at + 1;
        });
      }
    }
  }
  for (const line of problems) console.warn(line);
  console.log(`${checked} cue/language pairs checked, ${problems.length} to fix`);
  process.exitCode = problems.length ? 1 : 0;
})();
