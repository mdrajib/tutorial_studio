# Odoo 20: accounting (Series C)

Scene format the engine reads: `## <VIDEO>. Title`, `### <VIDEO>-S01. Title (about N s)`,
then one `- **EN:** ...` line per language in project.json. Other lines are notes for you.

Facts are sourced in [../RESEARCH.md](../RESEARCH.md). A `**[check]**` note under a scene means that
sentence is not confirmed by a 20.0 documentation page; confirm it on the database or cut it, and the
scene still works without it.

Audience: the accountant or bookkeeper who will be posting in Odoo 20 on Monday. Procedural, careful,
and specific about the order of work — these are the changes where getting it wrong shows up in the
books rather than on the screen.

**Read this before recording.** The accounting release notes and the 20.0 accounting documentation
disagree in one place. The release notes say account groups have been replaced by parent accounts and
that account codes are now optional; the 20.0 chart-of-accounts page still documents account groups,
code prefixes and a required `Code` field. The release note is the statement of what changed, so C2 is
written from it — but every screen detail in C2 and C5 is marked `[check]` and must be filmed against
a real Odoo 20 database before it is narrated. Record C2 last in this series, or hold it.

Recording needs a database with: a bank journal with imported or synced transactions, posted customer
invoices and vendor bills with history behind them, at least one purchase order to match a bill
against, and one fixed asset. Two kinds of footage, as elsewhere: **Screen:** driven by `videos.js`,
**Capture:** hand-recorded.

## C1. Bank consistency: the rule that changes your month-end

**Goal:** the viewer stops trying to post bank entries by hand and knows the replacement routine.
**Length:** about 3:20. **Start state:** Accounting dashboard, a bank journal with unreconciled
transactions.

### C1-S01. Hook (about 14 s)
- **Screen:** The Accounting dashboard, still, bank journal card in view.
- **On-screen text:** One rule. It changes your month-end.
- **EN:** There's one change in Odoo 20 accounting that will change how you close your month. It isn't a feature you can ignore, and the first time you meet it, it looks like Odoo is refusing to let you work.
- **BN:** Odoo 20-এর accounting-এ একটা পরিবর্তন আছে, যা আপনার মাস-শেষের কাজের ধরন বদলে দেবে। এটা এমন কোনো ফিচার না যেটা এড়িয়ে যাওয়া যায়, আর প্রথমবার দেখলে মনে হবে Odoo আপনাকে কাজ করতেই দিচ্ছে না।

### C1-S02. The rule, in one sentence (about 24 s)
- **Screen:** Open the bank journal, show the transaction list.
- **On-screen text:** Bank entries start from a bank transaction
- **EN:** Here it is. Every journal entry that affects a bank account must now originate from a bank transaction. Not from you typing it. The transaction comes first — imported or synced from the bank — and the entry follows from it.
- **BN:** নিয়মটা এই। যে journal entry কোনো bank account-কে প্রভাবিত করে, সেটা এখন একটা bank transaction থেকেই আসতে হবে। আপনার টাইপ করা থেকে না। আগে transaction আসবে — ব্যাংক থেকে import বা sync হয়ে — আর তারপর সেটা থেকেই entry হবে।

### C1-S03. Why they did it (about 22 s)
- **Screen:** Point at a reconciled transaction and its entry.
- **On-screen text:** No more entries the bank never saw
- **EN:** The reason is simple: it prevents manual journal mismatches. Under the old way, you could post a payment the bank never saw, and nothing stopped you. It reconciled on paper and not in reality, and somebody found it months later. That gap is now closed by the software instead of by discipline.
- **BN:** কারণটা সরল: এটা manual journal-এর গরমিল আটকায়। আগের নিয়মে আপনি এমন একটা payment post করতে পারতেন যা ব্যাংক কখনও দেখেনি, আর কেউ আটকাত না। কাগজে মিলত, বাস্তবে মিলত না, আর কয়েক মাস পরে কেউ সেটা ধরত। এই ফাঁকটা এখন নিয়মানুবর্তিতার বদলে সফটওয়্যারই বন্ধ করে দিয়েছে।

### C1-S04. What this breaks in your routine (about 26 s)
- **Screen:** Try to create a journal entry on the bank account; show what Odoo does.
- **On-screen text:** The habit that stops working
- **EN:** So the habit that stops working is the quick manual entry straight onto the bank account — the one you'd post on the last day of the month to make a balance come out right. That route is gone. If your close depends on it, your close needs rewriting before your first month-end on 20, not during it.
- **BN:** তাই যে অভ্যাসটা আর কাজ করবে না, সেটা হলো bank account-এ সোজা দ্রুত একটা manual entry দেওয়া — মাসের শেষ দিনে যেটা দিয়ে আপনি ব্যালেন্সটা মিলিয়ে ফেলতেন। ওই পথটা বন্ধ। আপনার মাস-শেষের কাজ যদি এর উপর নির্ভর করে, তাহলে Odoo 20-এ প্রথম মাস-শেষের আগেই সেটা নতুন করে সাজাতে হবে, চলাকালীন না।

> **[check]** film what Odoo actually does here — a blocked save, a hidden journal, or a warning. The
> on-screen text and this scene's last two sentences should match what the screen shows.

### C1-S05. The order of work now (about 26 s)
- **Screen:** Import or sync a statement, then open the reconciliation view and match a line.
- **On-screen text:** Statement first, then match
- **EN:** The replacement routine is two steps, always in this order. Bring the statement in first, by sync or by import. Then work the transactions, matching each one to its invoice, bill or payment. The entry is created by that matching. You're not posting entries any more — you're explaining transactions.
- **BN:** বদলি রুটিনটা দুই ধাপের, আর সবসময় এই ক্রমেই। আগে statement নিয়ে আসুন, sync দিয়ে বা import করে। তারপর transaction-গুলো নিয়ে কাজ করুন, প্রতিটাকে তার invoice, bill বা payment-এর সাথে মেলান। ওই মেলানো থেকেই entry তৈরি হয়। আপনি আর entry post করছেন না — আপনি transaction-এর ব্যাখ্যা দিচ্ছেন।

### C1-S06. The entry that has no transaction yet (about 28 s)
- **Screen:** Post an entry to a clearing account instead, then show it waiting.
- **On-screen text:** Clearing account, then reconcile on arrival
- **EN:** But things do happen before the bank sees them. A cheque written today, cash handed over, a transfer that takes three days. The pattern for those is a clearing or transit account: post it there now, so your books are right, and reconcile it against the bank line when the line arrives. Agree on one clearing account per case and write the list down, or everybody invents their own.
- **BN:** তবে ব্যাংক দেখার আগেই তো অনেক কিছু ঘটে। আজ লেখা একটা চেক, হাতে হাতে দেওয়া নগদ, তিন দিন লাগা একটা transfer। এগুলোর জন্য উপায় হলো clearing বা transit account: এখনই সেখানে post করুন, যাতে আপনার হিসাব ঠিক থাকে, আর ব্যাংকের লাইনটা এলে তার সাথে reconcile করুন। প্রতিটা ক্ষেত্রে একটা clearing account ঠিক করে তালিকাটা লিখে রাখুন, নাহলে সবাই নিজের মতো বানিয়ে নেবে।

### C1-S07. When the balance doesn't agree (about 22 s)
- **Screen:** Validate a statement; show the validation feedback.
- **On-screen text:** Validation tells you where it went wrong
- **EN:** And when a balance doesn't come out right, the statement validation feedback has been sharpened to tell you where the inconsistency is instead of just that there is one. Read it before you go hunting by hand — it's usually pointing straight at the line you need.
- **BN:** আর ব্যালেন্স না মিললে, statement validation-এর বার্তাটা এখন আরও নির্দিষ্ট — শুধু "গরমিল আছে" না বলে কোথায় গরমিল সেটাও বলে। হাতে খোঁজা শুরু করার আগে ওটা পড়ুন — সাধারণত ঠিক যে লাইনটা দরকার সেটাই দেখিয়ে দেয়।

### C1-S08. What to tell your team (about 26 s)
- **Screen:** Hold on the reconciliation view.
- **On-screen text:** Sync daily · clearing accounts agreed · close rewritten
- **EN:** Three things to settle before go-live. Get the bank feed syncing daily, because the whole routine now waits on it. Agree your clearing accounts and publish the list. And walk through one practice close on a copy, with the person who actually does it, because that's where you'll find the one entry nobody can post any more.
- **BN:** চালু করার আগে তিনটা জিনিস ঠিক করে নিন। ব্যাংকের feed প্রতিদিন sync হওয়ার ব্যবস্থা করুন, কারণ পুরো রুটিনটাই এখন ওটার জন্য অপেক্ষা করে। আপনার clearing account-গুলো ঠিক করে তালিকাটা সবাইকে জানিয়ে দিন। আর যিনি আসলে কাজটা করেন তাঁকে নিয়ে একটা কপিতে একবার মহড়া দিয়ে মাস-শেষ করুন, কারণ ওখানেই পাবেন সেই entry-টা যেটা আর কেউ post করতে পারবে না।

### C1-S09. Wrap (about 12 s)
- **Screen:** Hold on the bank journal.
- **On-screen text:** Next: the chart of accounts
- **EN:** That's the bank rule. Next: what happened to your chart of accounts.
- **BN:** এই হলো ব্যাংকের নিয়মটা। পরের ভিডিওতে: আপনার chart of accounts-এর কী হলো।

---

## C2. Parent accounts replace account groups

**Goal:** the viewer can restructure a chart of accounts and knows what to check after the upgrade.
**Length:** about 2:55. **Start state:** Accounting, Configuration, Chart of Accounts.
**Record this one last, or hold it.** The 20.0 documentation still describes account groups, so every
screen detail here is unverified — see the note at the top of this file.

### C2-S01. Hook (about 14 s)
- **Screen:** The chart of accounts list, still.
- **On-screen text:** How the chart is structured changed
- **EN:** If you built your chart of accounts with account groups, the way that structure works has changed. This one is quiet — nothing breaks, your reports still run — which is exactly why it's worth ten minutes of your attention.
- **BN:** আপনি যদি account group দিয়ে আপনার chart of accounts সাজিয়ে থাকেন, সেই গঠনের কাজ করার ধরনটা বদলে গেছে। এই পরিবর্তনটা চুপচাপ — কিছু ভাঙে না, রিপোর্টও চলে — আর ঠিক এজন্যই এতে দশ মিনিট মনোযোগ দেওয়া দরকার।

### C2-S02. What changed (about 24 s)
- **Screen:** An account's form, pointing at where the structure is set.
- **On-screen text:** Groups → parent accounts
- **EN:** Account groups have been replaced by parent accounts as the way you structure a chart of accounts. Same idea — accounts rolling up into a bigger account for reporting — but expressed as a relationship between accounts rather than as a separate group object matched by code prefix.
- **BN:** Chart of accounts সাজানোর উপায় হিসেবে account group-এর জায়গা নিয়েছে parent account। ধারণাটা একই — রিপোর্টের জন্য ছোট account-গুলো বড় একটা account-এর নিচে জমা হবে — কিন্তু এখন সেটা account-গুলোর মধ্যে একটা সম্পর্ক হিসেবে, code prefix দিয়ে মেলানো আলাদা group object হিসেবে না।

> **[check]** find the parent field on the account form and name it exactly. The 20.0 docs still
> describe the old `Group` field under View, so do not read the field name off the documentation.

### C2-S03. Account codes are now optional (about 24 s)
- **Screen:** Create an account without a code.
- **On-screen text:** Code: optional
- **EN:** And account codes are now optional. If you've been inventing numbers for accounts nobody numbers, you can stop. Before you celebrate, though: if anything downstream of Odoo keys on account codes — a report, an export, your auditor's template — those still need codes. Optional means optional for Odoo, not for everyone.
- **BN:** আর account code এখন ঐচ্ছিক। যেসব account-এর নম্বর কেউ দেয় না, তার জন্য নম্বর বানানো বন্ধ করতে পারেন। তবে খুশি হওয়ার আগে: Odoo-র পরে কোনো কিছু যদি account code ধরে কাজ করে — কোনো রিপোর্ট, কোনো export, আপনার auditor-এর template — সেগুলোর জন্য code এখনও লাগবে। ঐচ্ছিক মানে Odoo-র জন্য ঐচ্ছিক, সবার জন্য না।

### C2-S04. Building the hierarchy (about 26 s)
- **Screen:** Set a parent on two or three accounts, then view the result.
- **On-screen text:** One relationship per account
- **EN:** Building it is per account: open the account, point it at its parent, done. No prefix ranges to keep in step, no From and to fields holding the same value. If you ever lost an account out of a report because its code fell outside a prefix range, that whole class of problem goes away.
- **BN:** কাজটা account ধরে ধরে: account খুলুন, তার parent দেখিয়ে দিন, শেষ। prefix-এর সীমা মিলিয়ে রাখার দরকার নেই, From আর to ঘরে একই মান বসানোর দরকার নেই। কোনো account-এর code prefix-এর সীমার বাইরে পড়ে যাওয়ায় যদি কখনও রিপোর্ট থেকে সেটা হারিয়ে থাকে, ওই পুরো ধরনের সমস্যাটাই আর থাকছে না।

> **[check]** every claim in this scene. Film it before you narrate it.

### C2-S05. What the reports show (about 24 s)
- **Screen:** Accounting, Reporting, Trial Balance. Options menu, Hierarchy and Subtotals.
- **On-screen text:** Reporting → Trial Balance → Hierarchy and Subtotals
- **EN:** To see the structure working, open the Trial Balance, then the Options menu, and switch on Hierarchy and Subtotals. Your accounts fold up under their parents with subtotals at each level. That's the test of whether you've built it correctly — not the chart of accounts list, this report.
- **BN:** গঠনটা কাজ করছে কি না দেখতে Trial Balance খুলুন, তারপর Options মেনু, আর Hierarchy and Subtotals চালু করুন। আপনার account-গুলো তাদের parent-এর নিচে ভাঁজ হয়ে যাবে, প্রতি স্তরে subtotal নিয়ে। ঠিকভাবে বানিয়েছেন কি না তার পরীক্ষা এটাই — chart of accounts-এর তালিকা না, এই রিপোর্টটা।

### C2-S06. Your existing groups, after the upgrade (about 26 s)
- **Screen:** The chart of accounts after an upgrade, compared with the Odoo 19 structure.
- **On-screen text:** Check the hierarchy, don't assume it
- **EN:** The question everybody asks: what happens to the groups I already have? Check it, don't assume it. Run the Trial Balance with hierarchy on, on the upgraded copy, and compare the subtotals against the same report from your old database. If a level is missing or an account has landed under the wrong parent, you want to find that before a statutory report does.
- **BN:** সবাই যে প্রশ্নটা করে: আমার আগের group-গুলোর কী হবে? ধরে নেবেন না, দেখে নিন। আপগ্রেড করা কপিতে hierarchy চালু করে Trial Balance চালান, আর subtotal-গুলো পুরনো ডেটাবেসের একই রিপোর্টের সাথে মিলিয়ে দেখুন। কোনো স্তর বাদ পড়লে বা কোনো account ভুল parent-এর নিচে গেলে, কোনো সরকারি রিপোর্ট ধরার আগেই আপনি সেটা জানতে চান।

> **[check]** no source describes the upgrade behaviour for existing account groups. This scene is
> written as "verify it yourself" on purpose; do not replace that with a claim.

### C2-S07. While you're in the reports: the CTA line (about 26 s)
- **Screen:** Balance Sheet, point at the Cumulative Translation Adjustment line.
- **On-screen text:** Cumulative Translation Adjustment
- **EN:** One more reporting change, for anyone running more than one currency. There's a new auditable line called Cumulative Translation Adjustment on the balance sheet, the trial balance and the general ledger. It automatically balances the discrepancies that come from using different exchange rate types — historical against closing — across account categories. If you used to square that by hand, go and look at this line.
- **BN:** রিপোর্টে আরেকটা পরিবর্তন, যাঁরা একাধিক মুদ্রা নিয়ে কাজ করেন তাঁদের জন্য। Balance sheet, trial balance আর general ledger-এ Cumulative Translation Adjustment নামে একটা নতুন auditable লাইন এসেছে। ভিন্ন ধরনের exchange rate — historical আর closing — ব্যবহারের কারণে account category-গুলোর মধ্যে যে গরমিল হয়, এটা নিজে থেকেই সেটা মিলিয়ে দেয়। আগে হাতে মেলাতে হলে এই লাইনটা একবার দেখে আসুন।

### C2-S08. Wrap (about 12 s)
- **Screen:** Hold on the balance sheet.
- **On-screen text:** Next: bills that fill themselves in
- **EN:** That's the chart. Next: the part of Odoo 20 that saves you the most typing.
- **BN:** এই হলো chart-টা। পরের ভিডিওতে: Odoo 20-এর যে অংশটা আপনার টাইপ করার কাজ সবচেয়ে বেশি কমায়।

---

## C3. Bills that fill themselves in

**Goal:** the viewer uses the prediction and matching, and still knows what to check before posting.
**Length:** about 3:40. **Start state:** a vendor with several posted bills behind them, plus an open
purchase order to match a new bill against.

### C3-S01. Hook (about 14 s)
- **Screen:** A new empty vendor bill.
- **On-screen text:** The typing goes away. The checking doesn't.
- **EN:** This is the nicest change in Odoo 20 accounting, and the one with the most obvious trap. Odoo will fill your bills in for you. It will also be confidently wrong sometimes, so let's do both halves.
- **BN:** Odoo 20-এর accounting-এ এটাই সবচেয়ে সুখের পরিবর্তন, আর এতেই ফাঁদটা সবচেয়ে স্পষ্ট। Odoo আপনার bill নিজেই পূরণ করে দেবে। মাঝে মাঝে আত্মবিশ্বাসের সাথে ভুলও করবে, তাই দুইটা দিকই দেখব।

### C3-S02. Line prediction (about 28 s)
- **Screen:** Type a label on a bill line; show the predicted values appear.
- **On-screen text:** Predicted from your bill history
- **EN:** Start typing a line on a bill, by hand or after an import, and Odoo suggests the rest from that vendor's bill history and from the label you typed. It pre-fills the product, the account, the tax, the analytic distribution and, if you run Fleet, the vehicle. That's the five fields that made bill entry slow, filled from what you did last time.
- **BN:** Bill-এ একটা লাইন টাইপ করতে শুরু করুন, হাতে হোক বা import-এর পরে, আর Odoo ওই vendor-এর bill history আর আপনার টাইপ করা label দেখে বাকিটা প্রস্তাব করবে। সে আগেই বসিয়ে দেয় product, account, tax, analytic distribution, আর Fleet ব্যবহার করলে vehicle-ও। Bill তোলার কাজ যে পাঁচটা ঘরের জন্য ধীর হতো, সেগুলোই গতবার আপনি যা করেছিলেন তা দেখে পূরণ হয়ে যায়।

### C3-S03. Your own edits survive (about 20 s)
- **Screen:** Change a predicted account by hand, then trigger another prediction.
- **On-screen text:** Manual values are preserved
- **EN:** And the thing you'd worry about doesn't happen: values you encoded by hand on existing lines are preserved. The prediction fills blanks, it doesn't overwrite your judgement. So correcting it once is safe.
- **BN:** আর যেটা নিয়ে চিন্তা করতেন সেটা হয় না: আগের লাইনে আপনি হাতে যা বসিয়েছেন তা অপরিবর্তিত থাকে। Prediction ফাঁকা ঘর পূরণ করে, আপনার সিদ্ধান্ত মুছে দেয় না। তাই একবার শুধরে দেওয়া নিরাপদ।

### C3-S04. Matching the purchase order (about 28 s)
- **Screen:** On a bill, use Auto-Complete to pull in a purchase order; show the matched lines.
- **On-screen text:** Auto-Complete, then read the summary
- **EN:** Next, purchase orders. The Auto-Complete option pulls the order onto the bill, and the matching got properly better: it checks for bill lines that already match before creating new ones, so you stop getting a bill with everything on it twice. Then it gives you a clear summary of what it matched.
- **BN:** এরপর purchase order। Auto-Complete অপশনটা order-কে bill-এ টেনে আনে, আর মেলানোর কাজটা সত্যিই ভালো হয়েছে: নতুন লাইন বানানোর আগে সে দেখে নেয় আগে থেকেই মিলে যাওয়া কোনো লাইন আছে কি না, তাই সবকিছু দুইবার বসে যাওয়া bill আর পাবেন না। তারপর সে পরিষ্কার করে জানায় কী কী মিলিয়েছে।

### C3-S05. The warning worth reading (about 26 s)
- **Screen:** Match a bill whose price or quantity differs; show the warning.
- **On-screen text:** Price or quantity differs from expected
- **EN:** And if the price or the quantity isn't what the order expected, you get a warning saying so. Read that one properly. A supplier quietly raising a unit price, or shipping nine of something you ordered ten of, is exactly the thing that used to slip through a fast approval. The software now points at it. Someone still has to decide.
- **BN:** আর দাম বা পরিমাণ order-এ যা আশা করা হয়েছিল তার সাথে না মিললে, একটা সতর্কবার্তা পাবেন। ওটা মন দিয়ে পড়ুন। কোনো supplier চুপচাপ একক দাম বাড়িয়ে দিলে, বা দশটার অর্ডারে নয়টা পাঠালে — দ্রুত approval-এ ঠিক এই জিনিসটাই আগে চোখ এড়িয়ে যেত। সফটওয়্যার এখন সেটা দেখিয়ে দেয়। সিদ্ধান্ত তবু একজন মানুষকেই নিতে হবে।

### C3-S06. Unmatching (about 20 s)
- **Screen:** Unmatch a vendor bill from its purchase order.
- **On-screen text:** You can undo a match
- **EN:** And you can unmatch a vendor bill from a purchase order, which you couldn't cleanly do before. If Auto-Complete grabs the wrong order, you're no longer deleting the bill and starting again.
- **BN:** আর কোনো vendor bill-কে তার purchase order থেকে আলাদা করে দিতে পারবেন, যেটা আগে পরিষ্কারভাবে করা যেত না। Auto-Complete ভুল order টেনে আনলে এখন আর bill মুছে নতুন করে শুরু করতে হবে না।

### C3-S07. Duplicate detection: red and yellow (about 28 s)
- **Screen:** Create a near-duplicate bill; show the yellow warning, then a true duplicate in red.
- **On-screen text:** Red: fix it · Yellow: look into it
- **EN:** Duplicate detection now has two levels, and the colours mean different things. Red means highly likely to be a duplicate, and should be corrected. Yellow means a possible duplicate that should be investigated before you post. That distinction is the whole value: a yellow is a question, a red is a mistake.
- **BN:** Duplicate ধরার কাজটা এখন দুই স্তরের, আর রং দুইটার মানে আলাদা। লাল মানে প্রায় নিশ্চিতভাবে duplicate, আর এটা শুধরে ফেলা উচিত। হলুদ মানে হতে পারে duplicate, post করার আগে খতিয়ে দেখা উচিত। এই পার্থক্যটাই আসল কাজের: হলুদ একটা প্রশ্ন, লাল একটা ভুল।

### C3-S08. After posting (about 20 s)
- **Screen:** Post the bill; show that the yellow warning is gone and a red one would remain.
- **On-screen text:** Only red survives posting
- **EN:** One detail about timing. After posting, only the red warnings remain — the yellows have done their job by then. So yellow is a question you answer before you post, and if you post through it, you won't be reminded.
- **BN:** সময় নিয়ে একটা খুঁটিনাটি। Post করার পরে শুধু লাল সতর্কবার্তাগুলো থাকে — হলুদগুলোর কাজ ততক্ষণে শেষ। তাই হলুদ হলো post করার আগে উত্তর দেওয়ার প্রশ্ন, আর উত্তর না দিয়ে post করে দিলে আপনাকে আর মনে করিয়ে দেওয়া হবে না।

### C3-S09. What to still check (about 26 s)
- **Screen:** Hold on a filled-in bill, cursor moving down the lines.
- **On-screen text:** Tax · analytic · the price warning
- **EN:** So what do you still check on a predicted bill? Three things. The tax, because a wrong tax copied from history is wrong on every bill after it. The analytic distribution, because that's what your project reports are built on. And any price or quantity warning. Everything else, let it fill in.
- **BN:** তাহলে prediction করা bill-এ কী কী এখনও দেখবেন? তিনটা জিনিস। Tax, কারণ history থেকে কপি হওয়া ভুল tax এরপরের প্রতিটা bill-এও ভুল থাকবে। Analytic distribution, কারণ আপনার project-এর রিপোর্ট এর উপরেই দাঁড়ানো। আর দাম বা পরিমাণের যেকোনো সতর্কবার্তা। বাকি সবকিছু ওকেই পূরণ করতে দিন।

### C3-S10. Wrap (about 12 s)
- **Screen:** Hold on the posted bill.
- **On-screen text:** Next: Paid, or Reconciled?
- **EN:** That's bills. Next: two words that changed meaning, and the reports that quietly depend on them.
- **BN:** এই হলো bill-এর কথা। পরের ভিডিওতে: দুইটা শব্দ যাদের মানে বদলে গেছে, আর যে রিপোর্টগুলো চুপচাপ ওদের উপর নির্ভর করে।

---

## C4. Paid, or Reconciled?

**Goal:** nobody misreads a payment status, and saved filters get re-checked.
**Length:** about 2:55. **Start state:** a posted customer invoice with a registered payment, plus an
Odoo 19 database for the side-by-side cut in S02.

### C4-S01. Hook (about 14 s)
- **Screen:** An invoice's payment status chip.
- **On-screen text:** The same word, a different meaning
- **EN:** Two words on your invoices changed meaning in Odoo 20. Nothing broke, which is why this one is dangerous: the word you've read for years is still there, and it now means something else.
- **BN:** Odoo 20-এ আপনার invoice-এর দুইটা শব্দের মানে বদলে গেছে। কিছু ভাঙেনি, আর এজন্যই এটা বিপজ্জনক: বছরের পর বছর যে শব্দটা পড়ে এসেছেন সেটা এখনও আছে, কিন্তু এখন তার মানে আলাদা।

### C4-S02. The rename (about 26 s)
- **Capture:** Odoo 19 and Odoo 20 side by side, the same invoice, status chips aligned.
- **On-screen text:** In Process → Paid · Paid → Reconciled
- **EN:** Here it is, side by side. What used to be called In Process is now called Paid. And what used to be called Paid is now called Reconciled. So Paid moved down a step. An invoice marked Paid in Odoo 20 is at the stage you used to call In Process — the money is recorded, but it hasn't been matched to a bank entry yet.
- **BN:** পাশাপাশি রেখে দেখুন। আগে যেটাকে In Process বলা হতো, এখন সেটার নাম Paid। আর আগে যেটাকে Paid বলা হতো, এখন সেটা Reconciled। মানে Paid এক ধাপ নিচে নেমে এসেছে। Odoo 20-এ Paid লেখা কোনো invoice ওই ধাপে আছে যেটাকে আপনি In Process বলতেন — টাকা হিসাবে উঠেছে, কিন্তু এখনও কোনো bank entry-র সাথে মেলানো হয়নি।

### C4-S03. Why it reads better (about 22 s)
- **Screen:** Walk an invoice through to Reconciled.
- **On-screen text:** Paid = money recorded · Reconciled = bank agrees
- **EN:** Once you've relearned it, it does read better. Paid means you've recorded the money. Reconciled means the bank agrees with you. Those genuinely are two different facts, and the old labels blurred them — which is the same problem the bank consistency rule in the first video exists to solve.
- **BN:** একবার শিখে নিলে পড়তেও ভালো লাগে। Paid মানে আপনি টাকাটা হিসাবে তুলেছেন। Reconciled মানে ব্যাংকও আপনার সাথে একমত। এই দুইটা সত্যিই আলাদা দুইটা তথ্য, আর পুরনো নামগুলো সেটা ঘোলা করে রাখত — প্রথম ভিডিওর bank consistency নিয়মটাও তো এই একই সমস্যার জন্যই।

### C4-S04. Where Mark as Reconciled went (about 26 s)
- **Screen:** Open the action menu on a payment and find Mark as Reconciled there.
- **On-screen text:** Now in the action menu
- **EN:** The manual Mark as Reconciled button has moved into the action menu. It's still there, it's just no longer one click from the main flow — deliberately, to push you towards linking payments to real bank entries through the bank matching menu instead. If your team's habit was to mark things reconciled by hand, that habit now takes an extra click, on purpose.
- **BN:** হাতে Mark as Reconciled করার বোতামটা action মেনুর ভেতরে চলে গেছে। এটা এখনও আছে, শুধু মূল কাজের পথে আর এক ক্লিকে নেই — আর এটা ইচ্ছাকৃত, যাতে আপনি বরং bank matching মেনু দিয়ে payment-গুলোকে আসল bank entry-র সাথে জোড়েন। আপনার টিমের অভ্যাস যদি হাতে reconciled করে দেওয়া হয়, সেই অভ্যাসে এখন ইচ্ছা করেই একটা বাড়তি ক্লিক লাগবে।

### C4-S05. Check your filters and your reports (about 28 s)
- **Screen:** A saved filter on payment status; then a report grouped by it.
- **On-screen text:** Every saved "Paid" filter changed meaning
- **EN:** Here's the homework nobody mentions. Every saved filter, every dashboard and every export of yours that keys on the word Paid now selects a different set of invoices than it did. The filter still works, so nothing warns you. Go through your saved filters once, with somebody who knows what each was for, and decide whether each one means Paid or Reconciled now.
- **BN:** এবার যে কাজটার কথা কেউ বলে না। আপনার যত সেভ করা filter, dashboard আর export "Paid" শব্দটা ধরে কাজ করে, সেগুলো এখন আগের চেয়ে আলাদা invoice বেছে আনবে। Filter কাজ করে, তাই কোনো সতর্কবার্তাও আসে না। যিনি জানেন কোনটা কী কাজের, তাঁকে নিয়ে একবার আপনার সেভ করা filter-গুলো দেখুন, আর ঠিক করুন প্রতিটার এখন Paid বোঝানো উচিত নাকি Reconciled।

### C4-S06. Customer invoice reminders (about 28 s)
- **Screen:** The invoice list, send a follow-up from the list view; then the Send button on a form.
- **On-screen text:** From the list, or the Send button
- **EN:** While we're on getting paid: invoice follow-ups got easier. You can send a reminder manually from the invoice list view, or from the Send button on the invoice itself. And automatic reminders can be switched on and managed in the Accounting settings, so the chasing stops being somebody's Friday afternoon.
- **BN:** টাকা আদায়ের কথাই যখন হচ্ছে: invoice-এর follow-up এখন সহজ হয়েছে। Invoice-এর list view থেকে হাতে একটা reminder পাঠাতে পারেন, বা invoice-এর উপরের Send বোতাম থেকেও। আর স্বয়ংক্রিয় reminder Accounting settings-এ চালু করে নিয়ন্ত্রণ করা যায়, তাই তাগাদা দেওয়াটা আর কারও শুক্রবার বিকেলের কাজ থাকে না।

### C4-S07. The reminder workflow (about 20 s)
- **Screen:** Accounting settings, the reminder configuration.
- **On-screen text:** Simpler, manual or automatic
- **EN:** The workflow behind both the manual and the automatic reminders has been simplified. If you gave up on Odoo's follow-ups in an older version because the setup was fiddly, it's worth one more look before you build a spreadsheet for it.
- **BN:** হাতে পাঠানো আর স্বয়ংক্রিয় — দুই ধরনের reminder-এর পেছনের কাজের ধারাটাই সরল করা হয়েছে। সেটআপ ঝামেলার লাগায় আপনি যদি আগের কোনো ভার্সনে Odoo-র follow-up ছেড়ে দিয়ে থাকেন, তাহলে এর জন্য spreadsheet বানানোর আগে আরেকবার দেখে নেওয়া ভালো।

### C4-S08. Wrap (about 12 s)
- **Screen:** Hold on the invoice list.
- **On-screen text:** Next: depreciation models
- **EN:** That's the statuses. Last in this series: what happened to your asset models.
- **BN:** এই হলো status-এর কথা। এই সিরিজের শেষ পর্বে: আপনার asset model-গুলোর কী হলো।

---

## C5. Depreciation models

**Goal:** the viewer can set up depreciation in the new shape and verify the migration of existing
assets. **Length:** about 2:55. **Start state:** Accounting with at least one fixed asset and an asset
account. **Every screen detail here is `[check]`** — no 20.0 documentation page covers this yet.

### C5-S01. Hook (about 14 s)
- **Screen:** The asset list, still.
- **On-screen text:** Asset models are gone
- **EN:** If you depreciate fixed assets in Odoo, the thing you used to configure doesn't exist any more. Asset models are gone. What replaced them is simpler, and the migration is the part to watch.
- **BN:** Odoo-তে আপনি যদি fixed asset-এর depreciation করেন, তাহলে যেটা কনফিগার করতেন সেটা আর নেই। Asset model উঠে গেছে। যা এসেছে তা বরং সরল, আর migration-টাই নজরে রাখার জায়গা।

### C5-S02. What replaced them (about 24 s)
- **Screen:** A depreciation model.
- **On-screen text:** Depreciation models: the calculation only
- **EN:** Asset models have been replaced by depreciation models, and the scope is narrower on purpose: a depreciation model is about the calculation logic of a fixed asset. How it depreciates, over what, on what basis. That's it. It doesn't carry everything else the old asset model carried.
- **BN:** Asset model-এর জায়গা নিয়েছে depreciation model, আর এর পরিধি ইচ্ছা করেই ছোট: depreciation model-এর কাজ হলো একটা fixed asset-এর হিসাবের নিয়ম। কীভাবে depreciate হবে, কত সময়ে, কোন ভিত্তিতে। এটুকুই। পুরনো asset model যা যা বহন করত, তার বাকিটা এটা করে না।

### C5-S03. The rest moved to the account (about 28 s)
- **Screen:** An asset account's form, pointing at the asset settings on it.
- **On-screen text:** Configuration lives on the asset account
- **EN:** So where did the rest go? Onto the asset accounts themselves. The essential information and the automated behaviours now sit on the account, which is the real shift here: you configure the account once, and assets booked to it inherit how they're handled. Fewer places to look, and one obvious place to look.
- **BN:** তাহলে বাকিটা কোথায় গেল? Asset account-গুলোর নিজের উপরেই। দরকারি তথ্য আর স্বয়ংক্রিয় আচরণগুলো এখন account-এর উপরে বসে, আর আসল পরিবর্তনটা এটাই: account একবার কনফিগার করবেন, আর ওই account-এ তোলা asset-গুলো সেই আচরণ পেয়ে যাবে। খোঁজার জায়গা কমল, আর একটা স্পষ্ট জায়গা পাওয়া গেল।

### C5-S04. Setting one up (about 26 s)
- **Screen:** Create a depreciation model, then set the asset behaviour on an asset account.
- **On-screen text:** Model for the maths, account for the behaviour
- **EN:** In practice it's two pieces. The depreciation model holds the maths, so you make one per calculation you actually use — not one per category of thing you own. Then the asset account says how assets posted there behave. Get that split right and your configuration stops duplicating itself.
- **BN:** কাজে এটা দুইটা অংশ। Depreciation model-এ থাকে হিসাব, তাই আপনি সত্যিই যত ধরনের হিসাব ব্যবহার করেন ততটা বানাবেন — আপনার যত ধরনের জিনিস আছে ততটা না। তারপর asset account বলে দেয় ওখানে post করা asset-গুলো কীভাবে চলবে। এই ভাগটা ঠিক করতে পারলে আপনার কনফিগারেশন আর নিজের পুনরাবৃত্তি করবে না।

> **[check]** the menu paths, the form's field names and the asset settings on the account. Nothing in
> this scene is confirmed by a 20.0 documentation page.

### C5-S05. Your existing assets (about 26 s)
- **Screen:** An asset migrated from the old structure, with its depreciation schedule.
- **On-screen text:** Compare the schedule, line by line
- **EN:** Now the part that matters more than the configuration. Take your upgraded copy and open the assets you already had. Compare each depreciation schedule, line by line, against the same asset in your old database. Same amounts, same dates, same remaining value. A depreciation schedule that shifted by a period is a real misstatement, and it won't announce itself.
- **BN:** এবার যে অংশটা কনফিগারেশনের চেয়েও বেশি গুরুত্বপূর্ণ। আপগ্রেড করা কপিটা নিয়ে আগের asset-গুলো খুলুন। প্রতিটা depreciation schedule লাইন ধরে ধরে পুরনো ডেটাবেসের একই asset-এর সাথে মিলিয়ে দেখুন। একই পরিমাণ, একই তারিখ, একই অবশিষ্ট মান। কোনো depreciation schedule এক period সরে গেলে সেটা হিসাবের আসল ভুল, আর সে নিজে থেকে কিছু জানাবে না।

### C5-S06. Before you trust the numbers (about 26 s)
- **Screen:** The asset register total beside the general ledger balance.
- **On-screen text:** Register total = ledger balance
- **EN:** One check that catches most of it: total your asset register and tie it to the ledger balance on the asset accounts, on the old database and the new one. If those two numbers agree in both places, your migration is probably fine. If they don't, stop and find out why before you post anything into the new database.
- **BN:** একটা পরীক্ষা দিয়েই বেশিরভাগ ধরা পড়ে: আপনার asset register-এর যোগফল বের করে asset account-গুলোর ledger balance-এর সাথে মিলিয়ে দেখুন — পুরনো ডেটাবেসে আর নতুনটাতে। দুই জায়গাতেই এই দুইটা সংখ্যা মিললে আপনার migration সম্ভবত ঠিক আছে। না মিললে থামুন, আর নতুন ডেটাবেসে কিছু post করার আগে কারণটা খুঁজে বের করুন।

### C5-S07. Wrap (about 14 s)
- **Screen:** Hold on the asset list.
- **On-screen text:** That's the accounting series
- **EN:** That's the accounting series: the bank rule, the chart of accounts, bills, the statuses and the assets. If you only act on one of them before your upgrade, make it the bank rule — it's the one that changes what people do every day.
- **BN:** এই হলো accounting সিরিজ: ব্যাংকের নিয়ম, chart of accounts, bill, status আর asset। আপগ্রেডের আগে যদি একটা জিনিসেই হাত দেন, তাহলে ব্যাংকের নিয়মটাই নিন — প্রতিদিনের কাজ এটাই সবচেয়ে বেশি বদলায়।

---
