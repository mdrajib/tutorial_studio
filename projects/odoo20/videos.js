// Odoo 20 click steps, keyed by the ids in scripts/*.md.
// Video: { start, ready(page), login?: false, slots?: {sceneId: ms}, scenes: { 'A2-S01': (page, a, cue) => ... } }
//
// STATUS: drafted against the Odoo web client's long-stable class names, NOT yet replayed on a live
// Odoo 20 database. The Frost redesign touched the control panel, the app switcher, tags, badges and
// empty states, so some of these will have moved. Run `node engine/record.js odoo20 A2 en --dry`
// against the database first and fix what it reports before recording anything.
//
// Conventions: one entry per video, every movement waits for the narration word that names it, and
// the rest of the slot is held still. `node engine/check-cues.js odoo20` proves every cue below
// still matches a word in the script, in order, in both languages.

// The top bar: app switcher on the left, then the current app's own menus.
const appsMenu = (page) => page.locator('.o_navbar_apps_menu > button, .o_menu_toggle').first();
const appMenu = (page, name) => page.locator('.o_menu_sections').getByRole('button', { name, exact: true });
const menuItem = (page, name) => page.locator('.o-dropdown--menu').getByRole('menuitem', { name, exact: true });
const userMenu = (page) => page.locator('.o_user_menu, .o_user_menu_toggle').first();
// The search panel above a list or kanban; renamed in places by Frost, so this takes either.
const controlPanel = (page) => page.locator('.o_control_panel, .o_cp_searchview').first();

module.exports = () => ({
  // A2. The new look, and dark mode
  A2: {
    start: '/odoo/sales',
    ready: async (page) => {
      // Guard against recording the wrong version: every claim in this video is 20.0-only.
      const v = await page.evaluate(() => fetch('/web/webclient/version_info', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jsonrpc: '2.0', method: 'call', params: {} }),
      }).then((r) => r.json()).then((j) => j.result?.server_serie).catch(() => null));
      if (v && !String(v).startsWith('20')) throw new Error(`database reports Odoo ${v}; A2 needs 20.0`);
      await page.locator('.o_list_view, .o_kanban_view').first().waitFor();
    },
    scenes: {
      'A2-S01': async (page, a, cue) => {
        await a.pointAt(controlPanel(page), cue('screen', 'স্ক্রিনটা'));
      },
      'A2-S02': async (page, a, cue) => {
        await a.clickAt(appsMenu(page), cue('switcher', 'অ্যাপ'));
        await a.moveTo('.o_app, .o_apps', 1200);
      },
      'A2-S03': async (page, a, cue) => {
        await page.keyboard.press('Escape');
        await a.pointAt(controlPanel(page), cue('search', 'সার্চ'));
        await a.pointAt('.o_searchview_facet, .o_facet_values', cue('filter'));
      },
      // TODO(live): confirm the multi-select handle Frost uses before timing the drag.
      'A2-S04': async (page, a, cue) => {
        await a.pointAt('.o_list_record_selector input', cue('select', 'সিলেক্ট'));
        await a.pointAt('.o_list_view', cue('drag', 'টেনে'));
      },
      'A2-S05': async (page, a, cue) => {
        await a.pointAt(controlPanel(page), cue('date', 'তারিখ'));
      },
      'A2-S06': async (page, a, cue) => {
        await a.clickAt(userMenu(page), cue('open', 'খুলুন'));
        await a.clickAt(menuItem(page, 'My Preferences'), cue('preferences'));
        // TODO(live): the colour-scheme control is reported as `color_scheme`; confirm the label.
        await a.pointAt('[name=color_scheme]', cue('dark', 'ডার্ক'));
      },
      'A2-S07': async (page, a, cue) => {
        await a.pointAt('.o_main_navbar', cue('icons', 'আইকন'));
      },
      'A2-S08': async (page, a, cue) => {
        await a.moveTo('.o_action_manager', 1500);
      },
      'A2-S09': async (page, a, cue) => {
        await a.moveTo('.o_main_navbar', 1200);
      },
    },
  },

  // A3. Offline mode — the connection is cut from the script, not the UI, so this video drives
  // Playwright's own offline switch. Keep the wait slots generous; the reconnect is not instant.
  A3: {
    start: '/odoo/contacts',
    ready: async (page) => {
      await page.locator('.o_kanban_view, .o_list_view').first().waitFor();
    },
    scenes: {
      'A3-S01': async (page, a, cue) => {
        await a.moveTo('.o_control_panel', 1200);
      },
      'A3-S02': async (page, a, cue) => {
        await a.pointAt('.o_cp_buttons, .o_list_button_add', cue('create', 'তৈরি'));
      },
      'A3-S03': async (page, a, cue) => {
        await page.context().setOffline(true);
        await a.moveTo('.o_main_navbar', cue('offline', 'অফলাইন'));
      },
      'A3-S04': async (page, a, cue) => {
        await a.clickAt('.o_list_button_add, .o-kanban-button-new', cue('new', 'নতুন'));
        await a.typeAt('[name=name] input, [name=name] textarea', 'Offline test contact', cue('contact'));
        // TODO(live): confirm what Save shows offline; the scene's on-screen text depends on it.
        await a.clickAt('.o_form_button_save', cue('save', 'সেভ'));
      },
      'A3-S05': async (page, a, cue) => {
        await page.context().setOffline(false);
        await a.moveTo('.o_main_navbar', cue('back', 'ফিরে'));
      },
      'A3-S06': async (page, a, cue) => {
        await a.moveTo('.o_form_view', 1200);
      },
      'A3-S07': async (page, a, cue) => {
        await a.moveTo('.o_main_navbar', 1200);
      },
    },
  },

  // A4. The changes you will notice on day one — one app per scene, so a retake is cheap.
  // Needs a database where a sales order and an invoice already exist with chatter history.
  A4: {
    start: '/odoo/sales',
    ready: async (page) => {
      await page.locator('.o_list_view').waitFor();
      if (!(await page.locator('.o_data_row').count())) throw new Error('A4 needs at least one sales order');
    },
    scenes: {
      'A4-S01': async (page, a, cue) => {
        await a.clickAt('.o_data_row:first-child .o_data_cell:first-child', cue('day', 'দিনেই'));
        await page.locator('.o_form_view').waitFor();
      },
      'A4-S02': async (page, a, cue) => {
        await a.smoothScrollTo('.o-mail-Chatter');
        await a.pointAt('.o-mail-Message:first-child', cue('pin', 'পিন'));
      },
      'A4-S03': async (page, a, cue) => {
        await a.clickAt('button:has-text("Send message")', cue('email', 'ইমেইল'));
        // TODO(live): confirm the CC control's selector in the full composer.
        await a.pointAt('.o-mail-Composer', cue('cc'));
      },
      'A4-S04': async (page, a, cue) => {
        await a.pointAt('.o-mail-Thread', cue('history'));
      },
      'A4-S05': async (page, a, cue) => {
        await a.pointAt('.o_ChatterTopbar, .o-mail-Chatter-topbar', cue('calendar', 'ক্যালেন্ডার'));
      },
      'A4-S06': async (page, a, cue) => {
        await a.moveTo('.o_form_view', 1200);
      },
      'A4-S07': async (page, a, cue) => {
        await a.smoothScrollTo('.o_list_renderer, .o_field_x2many');
        // TODO(live): confirm where the tax included/excluded switch sits on the order form.
        await a.pointAt('.o_list_renderer', cue('tax', 'ট্যাক্স'));
      },
      'A4-S08': async (page, a, cue) => {
        await a.moveTo('.o_form_view', 1500);
      },
      'A4-S09': async (page, a, cue) => {
        await a.clickAt(userMenu(page), cue('menu'));
        await a.pointAt(menuItem(page, 'My Subscription'), cue('subscription'));
      },
      'A4-S10': async (page, a, cue) => {
        await page.keyboard.press('Escape');
        await a.moveTo('.o_main_navbar', 1200);
      },
    },
  },

  // E1. One security model: ir.access — only four of its ten scenes are browser footage; S02 to S07
  // are diagrams cut in during the edit, and engine/record.js skips any scene missing from here.
  E1: {
    start: '/odoo/settings',
    ready: async (page) => {
      await page.locator('.o_form_view, .o_setting_container').first().waitFor();
    },
    scenes: {
      'E1-S01': async (page, a, cue) => {
        await a.moveTo('.o_main_navbar', 1200);
      },
      // TODO(live): find the stable way into this list. The menu walk below depends on developer mode
      // being on; if 20.0 exposes an action xmlid for ir.access, start the video there instead.
      'E1-S08': async (page, a, cue) => {
        await a.clickAt(appMenu(page, 'Technical'), cue('developer', 'developer'));
        await a.clickAt(menuItem(page, 'Access Rights'), cue('Access', 'Access'));
        await page.locator('.o_list_view').waitFor();
        await a.pointAt(controlPanel(page), cue('filter', 'filter'));
        await a.pointAt('.o_data_row:first-child', cue('domain', 'domain'));
      },
      'E1-S09': async (page, a, cue) => {
        await a.moveTo('.o_list_view', 1500);
      },
      'E1-S10': async (page, a, cue) => {
        await a.moveTo('.o_list_view', 1200);
      },
    },
  },

  // E5. Light Users and IAP credits — browser throughout except S07, which is a spreadsheet.
  // Needs a database with a few users and at least one archived employee.
  E5: {
    start: '/odoo/action-base.action_res_users',
    ready: async (page) => {
      await page.locator('.o_list_view').waitFor();
      if (!(await page.locator('.o_data_row').count())) throw new Error('E5 needs at least one user');
    },
    scenes: {
      'E5-S01': async (page, a, cue) => {
        await a.moveTo('.o_list_view', 1200);
      },
      'E5-S02': async (page, a, cue) => {
        await a.clickAt('.o_data_row:first-child .o_data_cell:first-child', cue('seat', 'seat'));
        await page.locator('.o_form_view').waitFor();
        // TODO(live): confirm the user-type field's name on the Users form in 20.0.
        await a.pointAt('[name=share], .o_field_radio', cue('fixed', 'নির্দিষ্ট'));
      },
      'E5-S03': async (page, a, cue) => {
        await a.clickAt(appsMenu(page), cue('day', 'দিনটা'));
        await a.moveTo('.o_app, .o_apps', 1500);
        await page.keyboard.press('Escape');
      },
      'E5-S04': async (page, a, cue) => {
        await page.goto('/odoo/employees');
        await page.locator('.o_kanban_view, .o_list_view').first().waitFor();
        await a.pointAt(controlPanel(page), cue('archive', 'archive'));
      },
      'E5-S05': async (page, a, cue) => {
        // TODO(live): pick an AI entry point that exists on the recording database, and check it has
        // credits. With none, the feature refuses and the scene shows the wrong thing.
        await a.moveTo('.o_main_navbar', 1500);
      },
      'E5-S06': async (page, a, cue) => {
        await a.clickAt(userMenu(page), cue('menu', 'menu'));
        await a.clickAt(menuItem(page, 'My Subscription'), cue('Subscription', 'Subscription'));
        await a.moveTo('main', 1200);
      },
      'E5-S08': async (page, a, cue) => {
        await a.moveTo('main', 1200);
      },
    },
  },

  // A1 is the trailer and is recorded last, once A2 to A4 and the other series have shipped and the
  // click paths below them are known good. Its steps are added then.
  //
  // Series C is browser footage almost throughout, so it is the series most worth drafting steps for
  // next — but it needs a worked database first (bank journal with synced transactions, bills with
  // history, an open purchase order, one fixed asset), because most of its scenes point at data
  // rather than at chrome. Two exceptions: C4-S02 is a hand-cut Odoo 19/20 side-by-side, and C2 and
  // C5 should not be filmed at all until the live forms are confirmed (see PLAN.md).
  //
  // Series B needs no steps yet for a different reason: the AI app is new in 20.0 and none of its
  // selectors are known here, so they get read off the live database rather than guessed. B1 and B2
  // are browser throughout (the agent form, Skills, the Sources tab, Test), B3 mixes the Server
  // Actions list and a record's chatter with code captures, and B4 is mostly terminal footage with
  // four browser scenes: B4-S04 (Settings > Integrations > MCP OAuth), B4-S06 (the OAuth allow
  // screen), B4-S07 (Create API Key) and B4-S08 (Server Actions > Usage > Available in MCP).
  //
  // E2, E3, E4 and E6 are mostly editor, terminal and diagram footage, captured by hand and cut in.
  // The scenes that do need the browser, and so need steps here before those videos are recorded:
  //   E2-S09  log in as a plain internal user and fail an action the domain should block
  //           (needs a second account; record.js logs in once, so this may be a separate take)
  //   E3-S03  a record's chatter, showing generated tracking messages
  //   E3-S04  a project burndown chart
  //   E3-S07  the mail.mail list in the Technical menu
  //   E3-S08  Studio's report editor
  //   E4-S05  Preferences > Account Security > New API Key
  //   E6-S02  the database manager or My Subscription, duplicating a database
  //   E6-S07  quick cuts: bank journal, invoice payment status, Planning, chart of accounts
  //   E6-S08  My Subscription
});
