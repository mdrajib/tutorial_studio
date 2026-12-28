# Odoo 20: what changed — tutorial series plan

A series for people who already use Odoo (16 to 19) and now have to deal with Odoo 20. Not a
"learn Odoo" course: every video answers "what is different, and what do I do about it".

Facts come from [RESEARCH.md](RESEARCH.md), which is tagged per claim. Anything tagged **[check]**
there must be confirmed on the live database before it is narrated, because Odoo 20 shipped after the
model's training cutoff and several details exist only in partner write-ups.

## Audiences

| Series | Audience | Tone |
|---|---|---|
| A. What changed | Every existing user, day one on Odoo 20 | Calm, orienting |
| B. AI and agents | Admins and power users who decide whether to turn AI on | Honest about cost |
| C. Accounting | Accountants and bookkeepers | Careful, procedural |
| D. Operations | Inventory, manufacturing, sales, POS staff | Hands-on |
| E. Admins and developers | Whoever owns the upgrade and the custom modules | Technical, blunt |

## Recording setup

- **Database:** one Odoo 20 Enterprise database with demo data. A free odoo.com trial is the simplest
  source; a local build works for Series E, where the source tree is needed anyway.
- `project.json` points at `http://localhost:8069` by default. Change `url` to the trial URL to record
  against the cloud, and re-check every selector in `videos.js` afterwards.
- **Two user accounts:** an administrator (Settings, Studio, AI agents) and a plain internal user
  (for the Light User and access-rights scenes).
- **Comparison shots:** keep an Odoo 19 database running too. A1, C4 and E1 are much clearer with a
  before/after cut, and those are the only places the old version appears.
- Developer mode on only where a scene needs it, and said out loud when it is.

## Length and language

Every video is 3 to 7 minutes. English and Bengali, as in `project.json`. Bengali is written directly
in Bengali, not translated word by word; Odoo's own labels, menu names and field names stay in English
in both languages, because that is what is on the screen.

## Series A. What changed (scripted: [scripts/a-whats-new.md](scripts/a-whats-new.md))

| Id | Title | Length | Status |
|---|---|---|---|
| A1 | What changed in Odoo 20: the 5-minute tour | ~5:00 | scripted |
| A2 | The new look, and dark mode | ~4:00 | scripted |
| A3 | Offline mode | ~3:00 | scripted |
| A4 | The changes you will notice on day one | ~4:30 | scripted |

A1 is the entry point for the whole series and is recorded last, after the others have proved the
click paths. It names each later video, so its final scene is re-recorded if the series changes.

## Series B. AI and agents (scripted: [scripts/b-ai-agents.md](scripts/b-ai-agents.md))

| Id | Title | Length | Status |
|---|---|---|---|
| B1 | AI in Odoo 20: credits before features | ~3:10 | scripted |
| B2 | Your first AI agent | ~4:25 | scripted |
| B3 | Agents that run themselves | ~3:45 | scripted |
| B4 | Connect Odoo to Claude with MCP | ~4:10 | scripted |

Deliberately cost-first: B1 is entirely about the bill, because every feature in B2 to B4 spends IAP
credits and a viewer who only learns that in video four has been misled. B2 builds a read-only agent
on purpose and B3 is where write access is earned, so the order is the safety argument.

**Series B cannot be recorded without IAP credits on the database.** With none, the AI features refuse
and there is nothing to film — buy the credits before booking a recording day, and check first whether
a trial database carries any. B4 also needs an MCP client installed and is mostly hand-captured
terminal footage.

## Series C. Accounting (scripted: [scripts/c-accounting.md](scripts/c-accounting.md))

| Id | Title | Length | Status |
|---|---|---|---|
| C1 | Bank consistency: the rule that changes your month-end | ~3:20 | scripted |
| C2 | Parent accounts replace account groups | ~2:55 | scripted, **verify before recording** |
| C3 | Bills that fill themselves in | ~3:40 | scripted |
| C4 | Paid, or Reconciled? | ~2:55 | scripted |
| C5 | Depreciation models | ~2:55 | scripted, **verify before recording** |

C1 leads the series because it changes what people do every day, and C4 is the sleeper: the payment
statuses were renamed, so every saved filter and export keyed on the word "Paid" now selects a
different set of invoices with no warning. That scene is the most useful thirty seconds in the series.

**C2 and C5 are the two videos where the sources run out.** The release notes say account groups are
replaced by parent accounts and that codes are optional, but the 20.0 chart-of-accounts page still
documents groups, code prefixes and a required `Code`; no 20.0 page covers depreciation models at all.
Both scripts are written from the release notes with every screen detail marked `[check]`, and both
end on "verify the migration against your old database" rather than on a claim. Record them last in
the series, after the live database has settled what the forms actually look like.

Recording needs a database with a bank journal carrying imported or synced transactions, posted
invoices and bills with history behind them, an open purchase order, and at least one fixed asset.
C4-S02 also needs the Odoo 19 database for the side-by-side cut.

## Series D. Operations (to script)

| Id | Title | Length | Scenes |
|---|---|---|---|
| D1 | Tax included or excluded, per order | ~3:00 | Hook; the switch on a sales order; the same on a purchase order and an invoice; what prints; when not to use it; wrap |
| D2 | Stock as it was last Tuesday | ~4:30 | Hook; inventory at a past date with an exact timestamp; the stock aging report; the allocation report; using them in a stock-take argument; wrap |
| D3 | Reordering that suggests its own numbers | ~4:00 | Hook; suggested stock levels on reordering rules; where the suggestion comes from; accepting and overriding; product replenishment; wrap |
| D4 | Manufacturing: continuous production and the Produce button | ~5:30 | Hook; one Produce button; draft versus confirmed MOs; continuous production; work-order Gantt and Kanban; work centre overview; provisional versus actual MO cost; wrap |
| D5 | Point of Sale in Odoo 20 | ~5:00 | Hook; self-ordering; employee access levels; printer management and label printing; multiple currencies and order search; service fees and combos; snooze and expiry notices; wrap |
| D6 | Field Service is now Planning | ~4:00 | Hook; the app is gone, the features are not; where each one moved; auto plan and the live map; travel fees and worksheets; what to retrain; wrap |

## Series E. Admins and developers (scripted: [scripts/e-admin-dev.md](scripts/e-admin-dev.md))

| Id | Title | Length | Status |
|---|---|---|---|
| E1 | One security model: `ir.access` | ~3:45 | scripted |
| E2 | Porting your security files | ~4:35 | scripted |
| E3 | What breaks in your custom modules | ~3:35 | scripted |
| E4 | The JSON-2 API | ~3:45 | scripted |
| E5 | Light Users and IAP credits: what to budget | ~3:00 | scripted |
| E6 | Upgrade checklist: 19 to 20 | ~4:10 | scripted |

Series E is mostly not a browser. Its scripts mark each scene **Screen:** (the web client, driven by
`videos.js`) or **Capture:** (editor, terminal or diagram, recorded by hand and cut in). The engine
only drives scenes listed in `videos.js`, so a partial scene map per video is correct here, and
`videos.js` lists which of the hand-captured videos' scenes still need steps.

E5 says no price out loud and burns none in: the sources disagree by nearly a factor of two, so the
scenes point at the pricing page instead.

## Build order

1. **A2, A3, A4** — straight demos, no comparison database needed. Proves the click paths and the
   Odoo selectors in `videos.js`.
2. **E1, E2, E4** — the videos with the shortest shelf life for anyone mid-upgrade. The 20.0 docs
   have since settled the `ir.access` model, its `operation` letters, the groupless-restriction rule
   and the `ir.access.csv` header, so the only **[check]** left in E1 and E2 is whether `ir.rule`
   raises on create. E3, E5 and E6 follow.
3. **C1 to C5** — needs a database with posted invoices, bills and a bank journal, so it comes after
   the demo data has been worked.
4. **B1 to B4** — needs IAP credits on the database. B4 also needs an MCP client installed.
5. **D1 to D6** — longest tail, least urgent.
6. **A1 last** — it is the trailer for everything above.

## Per-scene conventions

- `## <Id>. Title`, then `### <Id>-S01. Title (about N s)`, then a `- **EN:**` and a `- **BN:**` line.
  Anything else in the scene is a note for the recordist and is ignored by the engine.
- **Screen:** names the exact clicks and hovers, in order. These become the `videos.js` steps.
- **On-screen text:** one short line, burned in during the edit.
- Each scene is one idea, 10 to 35 seconds. Scenes longer than that get split, because a retake
  costs one scene.
- Version numbers are said once per video at most. "Odoo 20" in the hook, not in every scene.
- Where a fact is **[check]** in RESEARCH.md, the narration is written so it can be cut without
  breaking the scene around it.

## Open decisions

- Whether to publish A1 as a standalone "Odoo 20 in 5 minutes" video outside the series.
- "Valuation without Inventory" has no home yet. It is an accounting feature about valuing stock
  without the Inventory app, so it reads oddly in C5 beside depreciation; D2 or D3 is probably where
  it belongs, as a closing scene.
- Series E keeps Bengali, with every identifier, field name, file name and endpoint in English in both
  languages. Worth a listen-back on E2 and E4 before the rest of the series is voiced: if the Bengali
  track is mostly English terms strung together, drop `bn` for Series E only.
- Whether to re-cut A1's last scene per series as they ship, or to leave it generic.
