# Odoo 20: what changed (Series A)

Scene format the engine reads: `## <VIDEO>. Title`, `### <VIDEO>-S01. Title (about N s)`,
then one `- **EN:** ...` line per language in project.json. Other lines are notes for you.

Facts are sourced in [../RESEARCH.md](../RESEARCH.md). Lines marked **[check]** in a note below a
scene rest on partner write-ups, not on odoo.com — confirm them on the live database, or cut that
sentence; each is written so the scene still works without it.

Audience: people who already used Odoo 18 or 19 and have just been moved to 20.
Recording order: A2, A3, A4 first; A1 last, because it is the trailer for the whole series.

## A1. What changed in Odoo 20: the 5-minute tour

**Goal:** the viewer can name every change that affects them and knows which video to watch next.
**Length:** about 4:45. **Start state:** logged in as administrator on an Odoo 20 database with demo
data, a few sales orders, posted invoices and a bank journal. **Record last.**

### A1-S01. Hook (about 14 s)
- **Screen:** Odoo 20 home screen, still. Slow cursor drift across the app tiles.
- **On-screen text:** What moved, and what it means for you
- **EN:** Odoo 20 is out. If you already use Odoo, you don't need a new course. You need to know what moved. In the next five minutes, here is everything that changed, and what it means for your work.
- **BN:** Odoo 20 এসে গেছে। আপনি যদি আগে থেকেই Odoo ব্যবহার করেন, নতুন কোর্সের দরকার নেই। দরকার শুধু জানা, কী কী বদলে গেছে। পরের পাঁচ মিনিটে দেখাবো কী কী বদলেছে, আর আপনার কাজে এর মানে কী।

### A1-S02. A new back office (about 22 s)
- **Screen:** Open Sales, then switch the same list to Kanban, then to Calendar. Do not linger.
- **On-screen text:** New look, same places
- **EN:** The first thing you'll notice is the look. Lighter screens, softer borders, new icons, new app tiles. Lists, Kanban, Calendar and Gantt have all been redrawn. Almost nothing moved to a new place, but everything looks different. There's a whole video on it next.
- **BN:** প্রথমেই চোখে পড়বে নতুন চেহারাটা। হালকা স্ক্রিন, নরম বর্ডার, নতুন আইকন, নতুন app tile। List, Kanban, Calendar আর Gantt — সবগুলোই নতুন করে আঁকা হয়েছে। জায়গা প্রায় কিছুই বদলায়নি, কিন্তু দেখতে সব আলাদা। এটা নিয়ে পরের ভিডিওতেই পুরো আলোচনা আছে।

### A1-S03. Dark mode (about 18 s)
- **Screen:** User menu, My Preferences, point at the colour scheme setting. Do not switch it yet.
- **On-screen text:** Dark mode follows the user, not the browser
- **EN:** There's a real dark mode now, and it's a setting on you, not on your browser. Pick system, light or dark once, and it follows you to any computer you log in from.
- **BN:** এখন সত্যিকারের dark mode আছে, আর সেটিংটা থাকে আপনার নিজের উপরে, ব্রাউজারের উপরে না। একবার system, light বা dark বেছে নিলে, যেখান থেকেই লগ-ইন করুন, সেটাই চলবে।

> **[check]** the three option labels and that the field is `color_scheme`.

### A1-S04. AI that acts on your data (about 28 s)
- **Screen:** Open the AI panel, then the agent list. Hover one agent's skills.
- **On-screen text:** Agents don't answer. They do.
- **EN:** The biggest change is AI. In older versions, the AI answered questions. In Odoo 20 it acts. An agent can create a record, update a record, send a file, and run on a schedule with nobody watching. You give it a skill, you give it permission, and it works on your real data.
- **BN:** সবচেয়ে বড় পরিবর্তন হলো AI। আগের ভার্সনে AI শুধু প্রশ্নের উত্তর দিত। Odoo 20-এ এটা কাজ করে। একটা agent রেকর্ড তৈরি করতে পারে, রেকর্ড আপডেট করতে পারে, ফাইল পাঠাতে পারে, আর কেউ না দেখলেও নিজের সময়মতো চলতে পারে। আপনি একটা skill দেবেন, অনুমতি দেবেন, তারপর সে আপনার আসল ডেটা নিয়েই কাজ করবে।

### A1-S05. AI costs credits (about 22 s)
- **Screen:** User menu, My Subscription, point at the IAP services section.
- **On-screen text:** No plan includes AI credits
- **EN:** Before you turn that on, know what it costs. Every AI feature spends In-App Purchase credits, and no subscription plan includes them. You buy them separately, and they run out. Check the pricing page before you promise anything to your team.
- **BN:** চালু করার আগে খরচটা জেনে নিন। AI-এর প্রতিটা ফিচার In-App Purchase credit খরচ করে, আর কোনো প্ল্যানেই এই credit দেওয়া থাকে না। আলাদা করে কিনতে হয়, আর শেষও হয়ে যায়। টিমকে কিছু বলার আগে pricing page একবার দেখে নিন।

### A1-S06. Works without a connection (about 24 s)
- **Screen:** Contacts list. Cut the connection from the script, create a contact, point at the state.
- **On-screen text:** Create, edit, archive, delete — offline
- **EN:** Odoo now works without a connection. You can create, edit, archive and delete records offline, and run your earlier searches again. For a delivery van, a far corner of a warehouse, or a site with bad Wi-Fi, this is the change your team will actually feel.
- **BN:** Odoo এখন ইন্টারনেট ছাড়াও কাজ করে। অফলাইনে রেকর্ড তৈরি, এডিট, archive আর ডিলিট করতে পারবেন, আগের search আবার চালাতেও পারবেন। ডেলিভারি ভ্যানে, গুদামের কোণায়, বা দুর্বল Wi-Fi-র সাইটে — এই পরিবর্তনটাই আপনার টিম সবচেয়ে বেশি টের পাবে।

### A1-S07. One security model (about 26 s)
- **Screen:** Settings, Technical, open the access rights list. Point at a row's domain column.
- **On-screen text:** Record rules are gone
- **EN:** For whoever administers your database, this one matters. Record rules are gone. Access rights and record rules are now one thing, with the domain set straight on the access right. It's simpler to read — but every custom module that shipped a record rule has to be rewritten before you upgrade.
- **BN:** যিনি ডেটাবেস দেখাশোনা করেন, তাঁর জন্য এটা গুরুত্বপূর্ণ। Record rule আর নেই। Access right আর record rule এখন একটাই জিনিস, আর domain সোজা access right-এর উপরেই বসে। পড়তে সহজ — কিন্তু যেসব custom module-এ record rule ছিল, আপগ্রেডের আগে সেগুলো নতুন করে লিখতে হবে।

### A1-S08. Accounting: bank consistency (about 26 s)
- **Screen:** Accounting dashboard, open a bank journal, then a posted customer invoice; point at the
  payment status chip.
- **On-screen text:** Bank entries start from a bank transaction
- **EN:** Accounting has one rule that will change your month-end. An entry that touches a bank account now has to come from a bank transaction. Import or sync the statement first, then post. Payment statuses were renamed too: Paid now means paid, and Reconciled means matched to the bank.
- **BN:** Accounting-এ একটা নিয়ম আছে যা আপনার মাস-শেষের কাজ বদলে দেবে। যে entry কোনো bank account স্পর্শ করে, সেটা এখন একটা bank transaction থেকেই আসতে হবে। আগে statement import বা sync করুন, তারপর post করুন। Payment status-এর নামও বদলেছে: Paid মানে এখন টাকা পেয়েছেন, আর Reconciled মানে ব্যাংকের সাথে মিলেছে।

### A1-S09. Inventory and Manufacturing (about 26 s)
- **Screen:** Inventory reporting, the past-date stock view, then the stock aging report. Then
  Manufacturing, the work order Gantt.
- **On-screen text:** Stock as it was. Orders as they run.
- **EN:** Inventory can now show you stock exactly as it stood at a past date and time, with a stock aging report beside it, and reordering rules that suggest their own minimum and maximum. Manufacturing gets continuous production, one Produce button, and a Gantt for work orders.
- **BN:** Inventory এখন দেখাতে পারে অতীতের নির্দিষ্ট দিন-সময়ে স্টক ঠিক কত ছিল, পাশে stock aging report, আর reordering rule নিজেই minimum-maximum পরামর্শ দেয়। Manufacturing-এ এসেছে continuous production, একটামাত্র Produce বোতাম, আর work order-এর জন্য Gantt।

### A1-S10. One app disappeared (about 16 s)
- **Screen:** App switcher: show that Field Service is absent, then open Planning.
- **On-screen text:** Field Service lives inside Planning now
- **EN:** One app is gone. Field Service is no longer its own app. Its features live inside Planning now, all of them. Nothing was taken away, but your team's menu changed, so retrain them on where to click.
- **BN:** একটা app উঠে গেছে। Field Service আর আলাদা app না। এর সব ফিচার এখন Planning-এর ভেতরে। কিছুই বাদ যায়নি, কিন্তু টিমের মেনু বদলে গেছে, তাই কোথায় ক্লিক করবে সেটা আবার শিখিয়ে দিন।

### A1-S11. A cheaper user type (about 20 s)
- **Screen:** Settings, Users list, point at the user type field.
- **On-screen text:** Light User: check the pricing page
- **EN:** There's a new, cheaper user type called Light User, for people who only need a small part of Odoo. Accounting, purchasing and configuration still need a full user. Count your seats against the pricing page before you renew.
- **BN:** নতুন একটা সস্তা user type এসেছে, নাম Light User, যাঁরা Odoo-র ছোট একটা অংশই ব্যবহার করেন তাঁদের জন্য। Accounting, purchasing আর configuration-এর জন্য এখনও পুরো user লাগবে। রিনিউ করার আগে pricing page মিলিয়ে আপনার seat গুনে নিন।

> **[check]** what Light User covers, and the claim that an active Employee record is billed as one.
> Say no price out loud; the on-screen text points at the pricing page instead.

### A1-S12. Should you upgrade now (about 24 s)
- **Screen:** Still on the Users list, slow drift. No clicks.
- **On-screen text:** Test database first. Always.
- **EN:** So, now or later? If you run Odoo close to standard, the new accounting and inventory tools are worth the move. If you have custom modules, budget for the security rewrite first, and do the whole upgrade on a test copy, never on the database your business is running on.
- **BN:** তাহলে এখন করবেন, নাকি পরে? আপনি যদি প্রায় standard Odoo চালান, নতুন accounting আর inventory টুলগুলোর জন্য আপগ্রেড করা লাভজনক। আর যদি custom module থাকে, আগে security নতুন করে লেখার সময় আর খরচ ধরে রাখুন, এবং পুরো আপগ্রেডটা একটা test কপিতে করুন — যে ডেটাবেসে ব্যবসা চলছে সেটায় কখনও না।

### A1-S13. Where to go next (about 16 s)
- **Screen:** Back to the home screen. Hold still.
- **On-screen text:** Pick the one that hits your week
- **EN:** Every change in this video has its own episode: the new look, offline mode, AI agents, the accounting changes, and the upgrade checklist for developers. Start with whichever one is about to land on your week.
- **BN:** এই ভিডিওর প্রতিটা পরিবর্তন নিয়ে আলাদা ভিডিও আছে: নতুন চেহারা, offline mode, AI agent, accounting-এর পরিবর্তন, আর ডেভেলপারদের জন্য আপগ্রেড চেকলিস্ট। এই সপ্তাহে যেটা আপনার ঘাড়ে পড়তে যাচ্ছে, সেটা দিয়েই শুরু করুন।

---

## A2. The new look, and dark mode

**Goal:** nobody loses a button. **Length:** about 3:30. **Start state:** logged in as any internal
user, Sales list open, dark mode still off.

### A2-S01. Hook (about 14 s)
- **Screen:** Sales list view, still.
- **On-screen text:** Nothing was taken away
- **EN:** Everything looks different and nothing was taken away. Let's go through the new screen one piece at a time, so you don't spend your first week hunting for buttons you already know.
- **BN:** সব দেখতে আলাদা, কিন্তু কিছুই সরিয়ে ফেলা হয়নি। চলুন নতুন স্ক্রিনটা এক এক করে দেখে নিই, যাতে পরিচিত বোতাম খুঁজতে আপনার প্রথম সপ্তাহটা নষ্ট না হয়।

### A2-S02. The app switcher (about 25 s)
- **Screen:** Click the app switcher, hold on the tiles, then close it with Escape.
- **On-screen text:** Same apps, new tiles
- **EN:** Start with the app switcher. The tiles are new: rounded, white, one bold shape per app. The apps themselves are the same apps in the same order, so your muscle memory still works. If your administrator has left you a notice, it appears above the tiles here.
- **BN:** শুরু করি app switcher দিয়ে। Tile-গুলো নতুন: গোল কোনা, সাদা, প্রতি app-এ একটা মোটা আকৃতি। App-গুলো কিন্তু সেই একই, একই ক্রমে, তাই হাতের অভ্যাস নষ্ট হবে না। আপনার administrator কোনো নোটিশ রাখলে সেটা এখানে tile-গুলোর উপরে দেখাবে।

### A2-S03. The bar above your list (about 22 s)
- **Screen:** Point at the search row, then open a filter and point at the facet.
- **On-screen text:** Search, filter, group — one row
- **EN:** Above every list sits the control panel, and this is the part that changed most. Search, filters, grouping and the view buttons now share one clean row. Your saved filters are still saved, and they still land in the same place when you pick them.
- **BN:** প্রতিটা list-এর উপরে থাকে control panel, আর সবচেয়ে বেশি বদলেছে এই অংশটাই। Search, filter, grouping আর view বোতামগুলো এখন একটাই পরিষ্কার লাইনে। আপনার সেভ করা filter সেভই আছে, আর বেছে নিলে আগের জায়গাতেই বসে।

### A2-S04. Move many records at once (about 24 s)
- **Screen:** Tick two or three rows, drag them together. Then switch to Kanban and ALT+click a group.
- **On-screen text:** Drag many. ALT+click to expand.
- **EN:** Two real time savers. Select several records and drag them all at once, in a list or on a Kanban board — one drag instead of five. And hold ALT while you click a Kanban group to expand it. Bulk actions got a Reset to Draft as well.
- **BN:** দুটো সত্যিকারের সময়-বাঁচানো সুবিধা। কয়েকটা রেকর্ড একসাথে সিলেক্ট করে একবারেই টেনে নিতে পারবেন, list-এ বা Kanban board-এ — পাঁচবারের জায়গায় একবার। আর Kanban-এ কোনো group খুলতে ALT চেপে ক্লিক করুন। Bulk action-এ Reset to Draft-ও যোগ হয়েছে।

### A2-S05. Date filters (about 16 s)
- **Screen:** Open the filter dropdown, point at the relative date options.
- **On-screen text:** Last week, this quarter — no typing
- **EN:** Date filters understand relative time now. Last week, this month, this quarter — pick it instead of typing two dates. Dashboards take a fiscal year filter too.
- **BN:** Date filter এখন আপেক্ষিক সময় বোঝে। গত সপ্তাহ, এই মাস, এই quarter — দুটো তারিখ টাইপ না করে শুধু বেছে নিন। Dashboard-এ fiscal year filter-ও আছে।

### A2-S06. Turn on dark mode (about 26 s)
- **Screen:** User menu, My Preferences, switch the colour scheme to Dark, save, and let the whole
  screen repaint. Hold on it.
- **On-screen text:** My Preferences → colour scheme
- **EN:** Now the one everybody asks for. Open your user menu, My Preferences, and set the colour scheme. There are three choices: follow your system, always light, or always dark. It's stored on your user, so it follows you to any computer you log in from, not just this browser.
- **BN:** এবার সবাই যেটা চায়। নিজের user menu খুলুন, My Preferences, আর colour scheme সেট করুন। তিনটা অপশন: system যা বলে, সবসময় light, বা সবসময় dark। এটা আপনার user-এর সাথে সেভ হয়, তাই শুধু এই ব্রাউজারে না — যেখান থেকেই লগ-ইন করুন, আপনার সাথেই যাবে।

> **[check]** the labels and that it is a user field, not a browser preference.

### A2-S07. The icons changed (about 20 s)
- **Screen:** Hover a few toolbar icons, then the navbar.
- **On-screen text:** Material Symbols, not Font Awesome
- **EN:** The icons are a different set now. Odoo dropped Font Awesome and moved to Material Symbols. As a user you'll just think they look cleaner. If somebody built custom screens or reports for you, tell them — their old icon names stopped existing.
- **BN:** আইকনগুলো এখন সম্পূর্ণ আলাদা সেটের। Odoo, Font Awesome বাদ দিয়ে Material Symbols-এ গেছে। ব্যবহারকারী হিসেবে আপনার কাছে শুধু পরিষ্কার লাগবে। কিন্তু কেউ যদি আপনার জন্য custom স্ক্রিন বা রিপোর্ট বানিয়ে থাকে, তাঁকে জানিয়ে দিন — পুরনো আইকনের নামগুলো আর নেই।

### A2-S08. On your phone (about 20 s)
- **Screen:** Hold on the desktop view; the phone footage is cut in during the edit.
- **On-screen text:** Swipe down for the command palette
- **EN:** The mobile app got the same treatment, and a new login screen. Swipe down to open the command palette, dates open as a sheet from the bottom, and forms are easier to hit with a thumb. Tablets get the bottom sheets too.
- **BN:** মোবাইল app-ও একইভাবে নতুন হয়েছে, সাথে নতুন login স্ক্রিন। নিচের দিকে swipe করলে command palette খোলে, তারিখ নিচ থেকে sheet হয়ে ওঠে, আর form-এ আঙুল দিয়ে কাজ করা সহজ। Tablet-এও এই bottom sheet পাবেন।

### A2-S09. Wrap (about 12 s)
- **Screen:** Back to the Sales list, now in dark mode. Hold still.
- **On-screen text:** Next: working offline
- **EN:** That's the new look. Nothing lost, a few things faster. Next video: what happens when your connection drops.
- **BN:** এই হলো নতুন চেহারা। কিছু হারায়নি, কয়েকটা কাজ বরং দ্রুত হয়েছে। পরের ভিডিওতে: ইন্টারনেট চলে গেলে কী হয়।

---

## A3. Offline mode

**Goal:** the viewer knows what works offline, what doesn't, and what to tell field staff.
**Length:** about 2:45. **Start state:** Contacts open, connection live. The connection is cut from
the recording script, not by unplugging anything.

### A3-S01. Hook (about 14 s)
- **Screen:** Contacts kanban, still.
- **On-screen text:** Odoo keeps working when the Wi-Fi doesn't
- **EN:** Your driver is in a basement car park. Your stock counter is in the back of the warehouse. In Odoo 20, they can keep working, and that is new.
- **BN:** আপনার ড্রাইভার বেসমেন্ট পার্কিংয়ে। স্টক গোনার লোক গুদামের পেছনের দিকে। Odoo 20-এ তাঁরা কাজ চালিয়ে যেতে পারবেন, আর এটাই নতুন।

### A3-S02. What works offline (about 24 s)
- **Screen:** Point at the Create button, then at a record, then at the search box.
- **On-screen text:** Create · edit · archive · delete · search again
- **EN:** Here's exactly what you get with no connection. You can create records, edit them, archive them and delete them. And you can run a search you already ran before, because the result is still with you. That's the list. Nothing beyond it.
- **BN:** ইন্টারনেট ছাড়া ঠিক কী কী পাবেন, শুনুন। রেকর্ড তৈরি করতে পারবেন, এডিট করতে পারবেন, archive করতে পারবেন, ডিলিটও করতে পারবেন। আর আগে একবার চালানো search আবার চালাতে পারবেন, কারণ ফলাফলটা আপনার কাছেই আছে। এটাই পুরো তালিকা। এর বাইরে কিছু না।

### A3-S03. Cutting the connection (about 18 s)
- **Screen:** The script sets the browser offline. Hold on the navbar so the indicator is visible.
- **On-screen text:** Offline
- **EN:** Watch what happens when I take the connection away. Odoo doesn't throw you out and it doesn't lose the screen you were on. It tells you it's offline and carries on.
- **BN:** এবার দেখুন, ইন্টারনেট সরিয়ে নিলে কী হয়। Odoo আপনাকে বের করে দেয় না, আর যে স্ক্রিনে ছিলেন সেটাও হারায় না। শুধু জানিয়ে দেয় যে offline, তারপর কাজ চালিয়ে যায়।

> **[check]** what the offline indicator actually looks like, and write the on-screen text to match.

### A3-S04. Create a record offline (about 24 s)
- **Screen:** New contact, type a name, save. Point at whatever state the record shows.
- **On-screen text:** Saved on the device
- **EN:** Still offline, I'll make a new contact and save it. It saves — on this device, for now. The record is yours, you can keep editing it, and nobody else can see it yet, because it hasn't reached the server.
- **BN:** এখনও offline, তবুও একটা নতুন contact বানিয়ে সেভ করছি। সেভ হয়ে গেল — আপাতত এই ডিভাইসেই। রেকর্ডটা আপনার, এডিটও করতে পারবেন, কিন্তু আর কেউ এখনও দেখতে পাবে না, কারণ এটা সার্ভারে পৌঁছায়নি।

### A3-S05. Coming back (about 20 s)
- **Screen:** The script restores the connection. Hold while the record settles.
- **On-screen text:** Reconnect, then check
- **EN:** Connection back. The work you did goes up to the server. Don't walk away at this moment — stay on the screen until it has caught up, and then look at the record once. If two people edited the same thing, this is where you'd find out.
- **BN:** ইন্টারনেট ফিরে এলো। আপনার করা কাজ সার্ভারে চলে যাচ্ছে। এই মুহূর্তে উঠে যাবেন না — যতক্ষণ না সব আপলোড হয়, স্ক্রিনেই থাকুন, তারপর রেকর্ডটা একবার দেখে নিন। দুজন মিলে একই জিনিস এডিট করে থাকলে, সেটা এখানেই ধরা পড়বে।

> **[check]** the first-sync behaviour and what a write conflict looks like before narrating this scene.

### A3-S06. What to tell your team (about 24 s)
- **Screen:** Back on the Contacts list, slow drift. No clicks.
- **On-screen text:** Offline is for finishing work, not starting it
- **EN:** Three things worth saying to field staff. Open the screens you'll need while you still have signal. Don't expect reports, printing or payments to work offline. And come back into coverage before the end of the shift, so the day's work actually lands.
- **BN:** মাঠের কর্মীদের তিনটা কথা বলে দেওয়া দরকার। যতক্ষণ নেটওয়ার্ক আছে, দরকারি স্ক্রিনগুলো খুলে রাখুন। Report, প্রিন্ট বা পেমেন্ট offline-এ চলবে, এটা আশা করবেন না। আর শিফট শেষ হওয়ার আগে নেটওয়ার্কের মধ্যে ফিরে আসুন, যাতে দিনের কাজটা সত্যিই জমা হয়।

> **[check]** this scene is advice, not a documented limit. Confirm on the database that reports,
> printing and payments really are unavailable offline before narrating the middle sentence.

### A3-S07. Wrap (about 12 s)
- **Screen:** Hold on the Contacts list.
- **On-screen text:** Next: the small changes you'll hit on day one
- **EN:** That's offline mode. Next video: the small changes you'll walk into on your very first day.
- **BN:** এই হলো offline mode। পরের ভিডিওতে: একেবারে প্রথম দিনেই যেসব ছোট পরিবর্তনে ধাক্কা খাবেন।

---

## A4. The changes you will notice on day one

**Goal:** no surprises in the first week. **Length:** about 3:45. **Start state:** a sales order with
some chatter history open, and a posted invoice available.

### A4-S01. Hook (about 14 s)
- **Screen:** Sales list, click the first order, let the form load.
- **On-screen text:** Ten small things, in one place
- **EN:** The headline features get the attention, but these are the changes you'll actually trip over on day one. Ten small things, all on one screen.
- **BN:** বড় বড় ফিচার নিয়েই সবাই কথা বলে, কিন্তু প্রথম দিনেই আপনি হোঁচট খাবেন এই ছোট পরিবর্তনগুলোতে। দশটা ছোট জিনিস, একটাই স্ক্রিনে।

### A4-S02. Pin a chatter message (about 22 s)
- **Screen:** Scroll to the chatter, pin the top message, then show the pinned view.
- **On-screen text:** Pin the message everyone asks about
- **EN:** Start with the chatter. You can pin a message now. The delivery address everyone keeps asking for, the one approval that matters — pin it, and it stays at the top instead of sinking under forty log notes. There's a filter as well, so you can show messages only, or activity only.
- **BN:** শুরু করি chatter দিয়ে। এখন যেকোনো message pin করা যায়। যে delivery address নিয়ে সবাই বারবার জিজ্ঞেস করে, বা যে একটা approval আসল — pin করে দিন, চল্লিশটা log note-এর নিচে হারিয়ে না গিয়ে সেটা উপরেই থাকবে। সাথে একটা filter-ও আছে, চাইলে শুধু message বা শুধু activity দেখতে পারবেন।

> **[check]** pinned messages and the chatter filter are official; the filter's exact options are not.
> Confirm them, or end the narration at "instead of sinking under forty log notes".

### A4-S03. CC on the emails you send (about 18 s)
- **Screen:** Open Send message, expand to the full composer, point at the recipient fields.
- **On-screen text:** CC, from inside Odoo
- **EN:** When you send an email from a record, you can put people in CC. Small thing, but it ends the habit of sending from Odoo and then forwarding from Outlook so your colleague is in the loop.
- **BN:** কোনো রেকর্ড থেকে ইমেইল পাঠানোর সময় এখন CC-তে মানুষ যোগ করতে পারবেন। ছোট জিনিস, কিন্তু এতে সেই অভ্যাসটা শেষ হবে — Odoo থেকে পাঠিয়ে আবার Outlook থেকে forward করা, যাতে সহকর্মী জানতে পারে।

### A4-S04. The history is written as you read it (about 24 s)
- **Screen:** Scroll the chatter's tracking messages. No clicks.
- **On-screen text:** Tracking is generated, not stored
- **EN:** Those "stage changed" lines in the history work differently now. Odoo writes them when you open the record instead of keeping a stored copy of every change. You see the same thing, and the database gets much lighter. If a report of yours depended on that stored history, your administrator has to install a module to bring it back.
- **BN:** History-তে ওই "stage changed" লাইনগুলো এখন অন্যভাবে কাজ করে। প্রতিটা পরিবর্তনের কপি জমিয়ে না রেখে, আপনি রেকর্ড খুললেই Odoo সেগুলো তৈরি করে। আপনি একই জিনিস দেখবেন, আর ডেটাবেস অনেক হালকা হবে। তবে আপনার কোনো রিপোর্ট ওই জমানো history-র উপরে নির্ভর করলে, administrator-কে একটা module ইনস্টল করে সেটা ফিরিয়ে আনতে হবে।

### A4-S05. Calendar, joined up (about 22 s)
- **Screen:** Open Calendar. Show two calendars side by side, then a linked record on an event.
- **On-screen text:** One calendar, with the record attached
- **EN:** Calendar holds several calendars in one place now, and an event can point at the Odoo record it's about, so the quotation is one click from the meeting. It also syncs more than one Google calendar, both ways.
- **BN:** Calendar এখন একই জায়গায় কয়েকটা calendar রাখতে পারে, আর কোনো event সরাসরি সেই Odoo রেকর্ডকে দেখাতে পারে যেটা নিয়ে মিটিং — তাই quotation মিটিং থেকে এক ক্লিকেই। একাধিক Google calendar-ও দুই দিকেই sync হয়।

### A4-S06. Gantt planning (about 18 s)
- **Screen:** Open a Gantt view, drag a bar, then select a row.
- **On-screen text:** Drag to plan, with buffers
- **EN:** Any Gantt view plans by dragging now, with buffers between blocks, and you can select whole rows or columns at a time. Project, Planning, Manufacturing and Maintenance all get it.
- **BN:** যেকোনো Gantt view এখন টেনেই plan করা যায়, block-গুলোর মাঝে buffer রেখে, আর পুরো row বা column একসাথে সিলেক্ট করা যায়। Project, Planning, Manufacturing আর Maintenance — সবগুলোতেই আছে।

### A4-S07. Tax included, or tax excluded (about 24 s)
- **Screen:** Back on the sales order, switch the price display, show the lines change.
- **On-screen text:** Switch per document
- **EN:** This one settles an old argument. On a sales order, a purchase order or an invoice, you can switch between prices with tax and prices without tax, on that document. Retail customers see the price they'll pay; business customers see the price they quote. Same order, one switch.
- **BN:** এটা একটা পুরনো তর্ক মিটিয়ে দেয়। যেকোনো sales order, purchase order বা invoice-এ ট্যাক্স-সহ আর ট্যাক্স-ছাড়া দামের মধ্যে switch করতে পারবেন, ওই ডকুমেন্টেই। খুচরা ক্রেতা যে দাম দেবে সেটাই দেখবে; আর ব্যবসায়ী ক্রেতা যে দাম হিসাব করে সেটা দেখবে। একই order, একটাই switch।

### A4-S08. Five things that stop annoying you (about 26 s)
- **Screen:** Hold on the order form; the five bits are cut in as close-ups during the edit.
- **On-screen text:** The little ones
- **EN:** Five small ones, quickly. The decimal separator is flexible, so a comma won't break a number. In a duration field you can type plus-equals two to add two hours instead of doing the sum. When a record can't be deleted, Odoo offers to archive it instead of just refusing. Bulk actions include Reset to Draft. And your saved filters can be shared with the people who need them.
- **BN:** পাঁচটা ছোট জিনিস, দ্রুত বলি। Decimal separator এখন নমনীয়, কমা দিলে সংখ্যা নষ্ট হবে না। Duration ঘরে যোগ করার হিসাব না করে শুধু plus-equals দুই লিখলেই দুই ঘণ্টা যোগ হবে। কোনো রেকর্ড ডিলিট না হলে Odoo শুধু "না" বলে না, archive করার প্রস্তাব দেয়। Bulk action-এ Reset to Draft আছে। আর সেভ করা filter যাঁদের দরকার তাঁদের সাথে শেয়ার করা যায়।

### A4-S09. My Subscription (about 20 s)
- **Screen:** User menu, point at My Subscription, open it.
- **On-screen text:** Plan, credits and database in one page
- **EN:** Last one, and it's worth knowing where it is. Under your user menu there's a page called My Subscription. Your plan, your In-App Purchase credits and your database controls are all on it. When somebody says the AI stopped working, this is the page you open first.
- **BN:** শেষটা, আর এটা কোথায় আছে জেনে রাখা দরকার। আপনার user menu-র নিচে My Subscription নামের একটা পেজ আছে। আপনার plan, In-App Purchase credit আর ডেটাবেসের নিয়ন্ত্রণ — সবই ওখানে। কেউ যখন বলবে AI কাজ করছে না, সবার আগে এই পেজটাই খুলবেন।

### A4-S10. Wrap (about 12 s)
- **Screen:** Back to the home screen. Hold still.
- **On-screen text:** Next: AI, and what it costs
- **EN:** That's your first day. Next in the series: the AI features, and the credits they spend.
- **BN:** এই হলো আপনার প্রথম দিন। সিরিজের পরের পর্বে: AI-এর ফিচারগুলো, আর সেগুলো যে credit খরচ করে।

---
