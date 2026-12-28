// OLO Invoicer click steps, keyed by the ids in scripts/*.md. The scripts folder is a junction to
// Documents\oloinvoicer_tutorial\scripts, so there is one copy of the narration.
// Live site: nothing here types a password. All names typed are invented demo data.

const field = (page, label, nth = 0) => page.getByLabel(label).nth(nth);
const button = (page, text) => page.locator('button:visible', { hasText: text }).first();
// The sign-in box sits last in the page, after the header links with the same words.
const inBox = (page, text) => page.locator('button:visible, a:visible').filter({ hasText: new RegExp(`^\\s*${text}\\s*$`, 'i') }).last();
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

module.exports = () => ({
  A2: {
    start: '/',
    startAt: { 'A2-S06': '/login', 'A2-S07': '/login' },
    login: false,
    ready: async (page) => {
      await headerRegister(page).waitFor();
    },
    scenes: {
      'A2-S01': async (page, a, cue) => {
        await a.scrollBy(700, 1100);
        await a.scrollBy(-700, 900);
        await a.pointAt(headerRegister(page), cue('account', 'অ্যাকাউন্ট'));
      },
      'A2-S02': async (page, a, cue) => {
        await a.clickAt(headerRegister(page), cue('register'));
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
        const settings = page.locator('a:visible, button:visible').filter({ hasText: /^\s*Settings\s*$/ }).first();
        if (await settings.count()) await a.pointAt(settings, t);
        else console.log('  ! no Settings item found; the cursor stays still');
      },
    },
  },
  A5: {
    start: '/free-invoice',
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
        await replace(page, a, field(page, /^Quantity/), '5', cue('quantity'));
        await replace(page, a, field(page, /^Unit price/), '1200', cue('price'));
        await a.pointAt(field(page, /^Tax/), cue('tax'));
        await a.pointAt(button(page, 'Add item'), cue('add'));
      },
      'A5-S06': async (page, a, cue) => {
        await replace(page, a, field(page, /^Discount/), '200', cue('discount'));
        await replace(page, a, field(page, /^Shipping/), '100', cue('shipping'));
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
