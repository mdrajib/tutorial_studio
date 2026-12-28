# Odoo 20 for admins and developers (Series E)

Scene format the engine reads: `## <VIDEO>. Title`, `### <VIDEO>-S01. Title (about N s)`,
then one `- **EN:** ...` line per language in project.json. Other lines are notes for you.

Facts are sourced in [../RESEARCH.md](../RESEARCH.md). A `**[check]**` note under a scene means that
sentence rests on a partner write-up rather than odoo.com; confirm it or cut it, and the scene still
works without it.

Audience: whoever owns the upgrade and the custom modules. Blunt, no hedging, no selling.
All identifiers, field names, file names and endpoints stay in English in both languages.

Two kinds of footage, because most of this series is not a browser:

- **Screen:** the Odoo web client, driven by `videos.js`.
- **Capture:** editor, terminal or a diff, recorded by hand and cut in. These scenes still need their
  audio slot, so they stay in the script; they just have no steps in `videos.js`.

Recording order within the series: E1, E2, E4 first (the ones people need mid-upgrade), then E3, E5, E6.

## E1. One security model: ir.access

**Goal:** the viewer can read any access right in Odoo 20 and predict who sees what.
**Length:** about 3:45. **Start state:** logged in as administrator with developer mode on, said out
loud in S08.

### E1-S01. Hook (about 14 s)
- **Screen:** Settings, Technical, the access rights list, still.
- **On-screen text:** Two layers became one
- **EN:** If you maintain an Odoo database, this is the change that will cost you the most time. Access rights and record rules are now one model. Here is how it works, before you try to port anything.
- **BN:** আপনি যদি কোনো Odoo ডেটাবেস মেনটেইন করেন, এই পরিবর্তনটাই আপনার সবচেয়ে বেশি সময় নেবে। Access right আর record rule এখন একটাই model। কিছু port করার আগে দেখে নিন এটা কীভাবে কাজ করে।

### E1-S02. What merged (about 24 s)
- **Capture:** a two-column diagram: old `ir.model.access` plus `ir.rule` on the left, `ir.access` on
  the right.
- **On-screen text:** ir.model.access + ir.rule → ir.access
- **EN:** Until Odoo 19 you had two layers. Access rights said which models a group could read or write. Record rules said which rows inside those models it could touch. In Odoo 20 there is one layer, `ir.access`, and the row filter is a field on it.
- **BN:** Odoo 19 পর্যন্ত দুইটা স্তর ছিল। Access right বলত কোন model-এ কোন group পড়তে বা লিখতে পারবে। আর record rule বলত সেই model-এর ভেতরে কোন row-গুলোতে হাত দিতে পারবে। Odoo 20-এ একটাই স্তর, `ir.access`, আর row ফিল্টারটা তার ভেতরেরই একটা field।

### E1-S03. The five fields (about 28 s)
- **Capture:** the five field names as a list, one revealed per phrase.
- **On-screen text:** name · model_id · group_id · operation · domain
- **EN:** An access right is a record with five fields that matter. `name`, which is just the role it describes. `model_id`, the model it applies to. `group_id`, the group that gets it. `operation`, which actions are allowed. And `domain`, which records those actions are allowed on. That's the whole model.
- **BN:** একটা access right হলো একটা record, যার পাঁচটা field গুরুত্বপূর্ণ। `name`, যেটা শুধু ভূমিকাটা বর্ণনা করে। `model_id`, কোন model-এ প্রযোজ্য। `group_id`, কোন group এটা পাচ্ছে। `operation`, কোন কাজগুলো অনুমোদিত। আর `domain`, কোন record-এ সেই কাজগুলো অনুমোদিত। পুরো model এটাই।

### E1-S04. operation is a string, not four booleans (about 22 s)
- **Capture:** `crud` on screen, then `r`, then `cd`, with the words beside them.
- **On-screen text:** operation: a subsequence of "crud"
- **EN:** `operation` replaces the four permission booleans you know. It's a subsequence of the string c-r-u-d: create, read, update, delete. So `r` is read only. `cd` is create and delete. `crud` is everything. Pick the letters you need, in that order.
- **BN:** `operation` আপনার চেনা চারটা permission boolean-এর জায়গা নিয়েছে। এটা c-r-u-d স্ট্রিংয়ের একটা subsequence: create, read, update, delete। তাহলে `r` মানে শুধু read। `cd` মানে create আর delete। `crud` মানে সবকিছু। যেগুলো দরকার, সেই অক্ষরগুলো ওই ক্রমেই লিখবেন।

### E1-S05. domain is a condition (about 24 s)
- **Capture:** an empty `domain` cell, then one holding a domain expression.
- **On-screen text:** No domain = all records
- **EN:** `domain` is a condition that has to hold for the operation to be allowed. Leave it empty and the access right covers every record of the model, exactly as if you had written an empty list. Inside it you can use `time`, `user`, `company_id` and `company_ids`.
- **BN:** `domain` হলো একটা শর্ত, যা সত্যি হলেই operation-টা অনুমোদিত হয়। ফাঁকা রাখলে access right ওই model-এর সব record-এ প্রযোজ্য হয়, ঠিক যেন আপনি একটা খালি list লিখেছেন। ভেতরে `time`, `user`, `company_id` আর `company_ids` ব্যবহার করতে পারবেন।

### E1-S06. Group, or no group (about 26 s)
- **Capture:** two rows side by side, one with a group, one without.
- **On-screen text:** Empty group_id = a restriction on everyone
- **EN:** Now the part that will bite you. If `group_id` is empty, the record is not an open permission for everybody. It's the opposite: a restriction that applies to every user in the database. A row with a group grants. A row without one restricts. Read that twice before you convert anything.
- **BN:** এবার যে জায়গাটা আপনাকে কষ্ট দেবে। `group_id` ফাঁকা থাকলে record-টা সবার জন্য খোলা অনুমতি নয়। বরং উল্টো: এটা একটা restriction, যা ডেটাবেসের প্রতিটা user-এর উপরে প্রযোজ্য। Group থাকা row অনুমতি দেয়। Group ছাড়া row সীমাবদ্ধ করে। কিছু convert করার আগে এই কথাটা দুইবার পড়ুন।

### E1-S07. How several rules combine (about 30 s)
- **Capture:** three rows on a model, then a record passing or failing, animated during the edit.
- **On-screen text:** Globals intersect · groups unify · the two intersect
- **EN:** With more than one rule on a model, three sentences tell you everything. Global rules intersect: if two apply, both have to pass. Group rules unify: if two apply, any one of them passing is enough. And the global set and the group set intersect, which means a global rule can block something a group rule would otherwise have allowed. That last one is where your mystery permission bugs will come from.
- **BN:** একটা model-এ একাধিক rule থাকলে, তিনটা বাক্যেই সব বোঝা যায়। Global rule-গুলো intersect করে: দুইটা প্রযোজ্য হলে দুইটাই পাস করতে হবে। Group rule-গুলো unify করে: দুইটা প্রযোজ্য হলে যেকোনো একটা পাস করলেই হবে। আর global সেট আর group সেট একসাথে intersect করে, মানে একটা global rule আটকে দিতে পারে যা group rule অনুমোদন করত। permission-এর রহস্যময় bug-গুলো এই শেষ কথাটা থেকেই আসবে।

### E1-S08. Reading it in the interface (about 22 s)
- **Screen:** Settings, Technical, Access Rights. Filter by one model. Open a row and show its domain.
- **On-screen text:** Settings → Technical → Access Rights
- **EN:** You don't have to read files to answer the question. Turn on developer mode, go to Settings, Technical, Access Rights, and filter by the model somebody is asking about. One list, every rule on that model, with its group, its letters and its domain in the row.
- **BN:** প্রশ্নের উত্তর দিতে ফাইল পড়ার দরকার নেই। Developer mode চালু করে Settings, Technical, Access Rights-এ যান, আর যে model নিয়ে প্রশ্ন সেটা দিয়ে filter করুন। একটাই list, ওই model-এর প্রতিটা rule, সাথে group, অক্ষর আর domain — সব এক row-তেই।

### E1-S09. Why this is an improvement (about 20 s)
- **Screen:** Hold on the filtered list.
- **On-screen text:** One list answers "who can see what"
- **EN:** It is genuinely better. Before, answering "who can see this record" meant reading a CSV and a pile of XML and holding both in your head. Now it's one filtered list. The cost of that is the port, and that's the next video.
- **BN:** এটা সত্যিই ভালো হয়েছে। আগে "এই record কে দেখতে পারে" জানতে একটা CSV আর গাদা গাদা XML পড়ে দুইটাই মাথায় রাখতে হতো। এখন একটা filter করা list-ই যথেষ্ট। এর দাম হলো port করার খাটনি, আর সেটাই পরের ভিডিও।

### E1-S10. Wrap (about 12 s)
- **Screen:** Hold on the access rights list.
- **On-screen text:** Next: porting your security files
- **EN:** That's the model. Next: converting the security files you already have.
- **BN:** এই হলো model-টা। পরের ভিডিওতে: আপনার হাতে যে security ফাইলগুলো আছে, সেগুলো convert করা।

---

## E2. Porting your security files

**Goal:** the viewer can convert a module's ACLs and record rules and prove the result.
**Length:** about 4:35. **Start state:** a small custom module open in the editor, with an
`ir.model.access.csv` and a security XML file holding at least one record rule.

### E2-S01. Hook (about 14 s)
- **Capture:** the module tree in the editor, `security/` folder expanded.
- **On-screen text:** Two files in. One file out.
- **EN:** One module, one security folder, two files that no longer work. Let's convert them properly, including the two traps that silently change who sees what.
- **BN:** একটা module, একটা security ফোল্ডার, আর দুইটা ফাইল যেগুলো আর কাজ করে না। চলুন ঠিকভাবে convert করি, সেই দুইটা ফাঁদসহ যেগুলো চুপচাপ বদলে দেয় কে কী দেখবে।

### E2-S02. What you are starting from (about 24 s)
- **Capture:** `ir.model.access.csv` on the left, the record-rule XML on the right.
- **On-screen text:** ir.model.access.csv + an ir.rule record
- **EN:** Here's the usual pair. A CSV with the `perm_read`, `perm_write`, `perm_create` and `perm_unlink` columns, and an XML record of type `ir.rule` with a `domain_force` and a list of groups. Both of these go away. The CSV becomes a new CSV, and the record rule becomes a row in it.
- **BN:** সাধারণ জোড়াটা এই। একটা CSV, যাতে `perm_read`, `perm_write`, `perm_create` আর `perm_unlink` কলাম আছে, আর একটা `ir.rule` টাইপের XML record, যাতে `domain_force` আর group-এর তালিকা আছে। দুইটাই বাদ যাচ্ছে। CSV হবে নতুন একটা CSV, আর record rule হবে তার ভেতরের একটা row।

> **[check]** whether `ir.rule` raises on create in 20.0 or is merely unused. The 20.0 security
> reference and tutorial do not mention it at all. Do not narrate an error message you have not seen.

### E2-S03. The new file (about 28 s)
- **Capture:** create `security/ir.access.csv`, type the header, then the example row.
- **On-screen text:** security/ir.access.csv
- **EN:** The new file is called `ir.access.csv`. Its header is: id, name, model underscore id, group underscore id slash id, operation, domain. Six columns instead of eight. And note the model column takes the model's own name, not a reference to a model record, which is one less thing to get wrong.
- **BN:** নতুন ফাইলটার নাম `ir.access.csv`। এর header হলো: id, name, model underscore id, group underscore id slash id, operation, domain। আটটার জায়গায় ছয়টা কলাম। আর খেয়াল করুন, model কলামে model-এর নিজের নামই বসে, কোনো model record-এর reference না — একটা ভুলের সুযোগ কমলো।

### E2-S04. Converting an access right (about 26 s)
- **Capture:** one old CSV row above, the new row being typed below it.
- **On-screen text:** 1,1,1,1 → crud
- **EN:** Take an old row. Four ones at the end becomes `crud`. Read and write only, with no create or delete, becomes `ru`. Read only becomes `r`. Then leave the domain column empty, because an old access right applied to every record of the model, and an empty domain means exactly that.
- **BN:** একটা পুরনো row নিন। শেষে চারটা এক থাকলে সেটা হবে `crud`। শুধু read আর write, create বা delete ছাড়া, হবে `ru`। শুধু read হবে `r`। তারপর domain কলামটা ফাঁকা রাখুন, কারণ পুরনো access right model-এর সব record-এ প্রযোজ্য হতো, আর ফাঁকা domain ঠিক সেটাই বোঝায়।

### E2-S05. Converting a record rule (about 30 s)
- **Capture:** the `ir.rule` XML, then the row that replaces it, field by field.
- **On-screen text:** domain_force → domain
- **EN:** Now the record rule. `model_id` carries over. The expression in `domain_force` moves into `domain`, unchanged. The groups on the old rule become `group_id` — and if the old rule listed three groups, you write three rows, one per group. Then set `operation` to the letters that rule was meant to cover, because the old rule applied to whichever operations it was configured for, and now you say so explicitly.
- **BN:** এবার record rule। `model_id` যেমন আছে তেমনই যাবে। `domain_force`-এর expression-টা অপরিবর্তিত অবস্থায় `domain`-এ যাবে। পুরনো rule-এর group-গুলো হবে `group_id` — আর পুরনো rule-এ তিনটা group থাকলে তিনটা row লিখবেন, প্রতি group-এ একটা। তারপর `operation`-এ সেই অক্ষরগুলো দিন যেগুলো ওই rule-এর আওতায় ছিল, কারণ আগে rule যেসব operation-এর জন্য কনফিগার করা ছিল সেগুলোতেই চলত, আর এখন আপনি সেটা স্পষ্ট করে লিখছেন।

### E2-S06. Trap one: the global rule (about 24 s)
- **Capture:** two rows, one converted correctly, one converted wrongly, side by side.
- **On-screen text:** Blank group ≠ "everyone allowed"
- **EN:** Trap one, and it's the dangerous one. An old record rule with no groups was global, and it converts to a row with an empty `group_id` — still a restriction on everyone, which is right. But an old access right with no group was never a restriction. If you copy a groupless access right straight across, you've just restricted your whole database. Give it the group it was actually for.
- **BN:** এক নম্বর ফাঁদ, আর এটাই বিপজ্জনকটা। পুরনো record rule-এ কোনো group না থাকলে সেটা global ছিল, আর সেটা রূপ নেয় ফাঁকা `group_id`-র একটা row-তে — এখনও সবার উপরে restriction, এটাই ঠিক। কিন্তু পুরনো access right-এ group না থাকা মানে কখনোই restriction ছিল না। group ছাড়া access right সোজা কপি করে বসালে আপনি আসলে পুরো ডেটাবেসটাই সীমাবদ্ধ করে ফেললেন। যে group-এর জন্য ছিল, সেটাই দিন।

### E2-S07. Trap two: multi-company (about 24 s)
- **Capture:** a domain using `company_ids`.
- **On-screen text:** company_ids is yours to write
- **EN:** Trap two. Multi-company separation does not appear by itself. If users must not see another company's records, that condition has to be in your domain, using `company_id` or `company_ids`. Check this on every model your module adds, not just the obvious ones.
- **BN:** দুই নম্বর ফাঁদ। Multi-company আলাদা করা নিজে নিজে আসে না। এক company-র user অন্য company-র record দেখতে না পারলে, সেই শর্তটা আপনার domain-এই লিখতে হবে, `company_id` বা `company_ids` দিয়ে। আপনার module যে প্রতিটা model যোগ করে, সবগুলোতেই দেখুন — শুধু চোখে পড়াগুলোতে না।

### E2-S08. The manifest (about 20 s)
- **Capture:** `__manifest__.py`, the `data` list, with the old filename replaced.
- **On-screen text:** Groups load before access
- **EN:** Update the manifest: the new filename in the `data` list, the old one out. Keep the file that defines your groups loading before the access file, or the group references won't resolve. Same rule as before, same failure if you forget.
- **BN:** Manifest আপডেট করুন: `data` list-এ নতুন ফাইলের নাম, পুরনোটা বাদ। আপনার group যে ফাইলে ডিফাইন করা, সেটা access ফাইলের আগেই load হতে দিন, নাহলে group-এর reference মিলবে না। নিয়ম আগের মতোই, আর ভুলে গেলে সমস্যাও আগের মতোই।

### E2-S09. Test as a real user (about 26 s)
- **Screen:** Log out, log in as a plain internal user, open the module's menu, try to edit a record
  the rule should block.
- **On-screen text:** Admin proves nothing
- **EN:** Now test it, and not as the administrator. Administrators bypass these checks, so a clean run as admin tells you nothing at all. Log in as an ordinary user in the group, open the records, and try the thing that is supposed to fail. If it succeeds, your domain isn't doing what you think.
- **BN:** এবার টেস্ট করুন, আর administrator হিসেবে না। Administrator এই check-গুলো এড়িয়ে যায়, তাই admin দিয়ে সব ঠিক দেখা মানে আসলে কিছুই জানা হলো না। যে group-এ আছে এমন সাধারণ user দিয়ে লগ-ইন করুন, record খুলুন, আর যেটা আটকানোর কথা সেটা করতে চেষ্টা করুন। হয়ে গেলে বুঝবেন, আপনার domain যা ভাবছেন তা করছে না।

### E2-S10. The audit before go-live (about 26 s)
- **Capture:** a spreadsheet with model, group, operation, domain, before and after.
- **On-screen text:** Every model. Before and after.
- **EN:** Before this goes anywhere near production, write the audit down. One line per model your module touches: which group, which letters, which domain, on 19 and on 20. It's boring and it's the only thing that catches a rule you dropped. The two failures here are leaking data and locking people out, and both get discovered by users.
- **BN:** Production-এর কাছাকাছি যাওয়ার আগে audit-টা লিখে ফেলুন। আপনার module যে প্রতিটা model স্পর্শ করে, তার এক লাইন: কোন group, কোন অক্ষর, কোন domain — 19-এ আর 20-এ। কাজটা বিরক্তিকর, আর বাদ পড়ে যাওয়া rule ধরার এটাই একমাত্র উপায়। এখানে ভুল হলে দুইটা ফল: হয় ডেটা বেরিয়ে যাবে, নয় মানুষ ঢুকতে পারবে না — আর দুইটাই ধরা পড়ে user-দের হাতে।

### E2-S11. Wrap (about 12 s)
- **Capture:** the finished `ir.access.csv`.
- **On-screen text:** Next: the rest of what breaks
- **EN:** Security is the big one, but it isn't the only one. Next: everything else in your module that Odoo 20 broke.
- **BN:** Security-টাই সবচেয়ে বড়, কিন্তু একমাত্র না। পরের ভিডিওতে: আপনার module-এ Odoo 20 আর যা যা ভেঙেছে।

---

## E3. What breaks in your custom modules

**Goal:** the viewer can plan the port instead of discovering it one traceback at a time.
**Length:** about 3:35. **Start state:** a custom module installed on an Odoo 20 test database, with
the server log visible in a terminal.

### E3-S01. Hook (about 14 s)
- **Capture:** the server log scrolling during an upgrade of the module.
- **On-screen text:** Find them on purpose, not one at a time
- **EN:** You can discover what broke one traceback at a time, over a long weekend. Or you can know the list up front. Here's the list.
- **BN:** কী কী ভেঙেছে, সেটা আপনি একটা একটা traceback ধরে পুরো একটা লম্বা উইকেন্ডে আবিষ্কার করতে পারেন। অথবা আগেই পুরো তালিকাটা জেনে নিতে পারেন। তালিকাটা এই।

### E3-S02. Security, which you already know (about 18 s)
- **Capture:** the `security/` folder.
- **On-screen text:** See E1 and E2
- **EN:** Number one is security, and it has two videos of its own in this series, so I won't repeat it. Just know it's the longest job on this list, and start there.
- **BN:** এক নম্বর হলো security, আর এটা নিয়ে এই সিরিজে আলাদা দুইটা ভিডিও আছে, তাই আবার বলছি না। শুধু জেনে রাখুন, এই তালিকার সবচেয়ে বড় কাজটা এটাই, আর শুরুও করবেন এখান থেকেই।

### E3-S03. Tracking values are gone (about 28 s)
- **Screen:** A record's chatter, showing the generated tracking messages.
- **On-screen text:** Generated on read, not stored
- **EN:** Second: tracking values. Odoo used to store a row for every tracked field change. Now it generates those chatter messages on the fly instead, and the stored values are gone. Good for your database size. Bad if any of your code reads that history, because there's nothing to read. There's a module that brings the stored values back if you genuinely need them.
- **BN:** দুই নম্বর: tracking value। আগে Odoo প্রতিটা tracked field পরিবর্তনের জন্য একটা row জমা রাখত। এখন ওই chatter message-গুলো সাথে সাথে তৈরি করে, আর জমানো value-গুলো নেই। ডেটাবেসের আকারের জন্য ভালো। কিন্তু আপনার কোড যদি ওই history পড়ে, তাহলে খারাপ — কারণ পড়ার মতো কিছু নেই। সত্যিই দরকার হলে জমানো value ফিরিয়ে আনার জন্য একটা module আছে।

### E3-S04. The reports that depended on it (about 22 s)
- **Screen:** A project burndown chart.
- **On-screen text:** Burndown · phase duration
- **EN:** Odoo had to rewrite its own features that read that history: the burndown chart and anything measuring how long a record sat in a stage. If you wrote a report like that, yours needs the same rewrite. Go looking for it on purpose, because it won't crash — it'll just return nothing.
- **BN:** ওই history যেসব ফিচার পড়ত, Odoo নিজেরই সেগুলো নতুন করে লিখতে হয়েছে: burndown chart, আর কোনো record কতদিন একটা stage-এ ছিল সেটা মাপে এমন সব কিছু। আপনি এরকম রিপোর্ট লিখে থাকলে আপনারও একইভাবে লিখতে হবে। খুঁজে বের করুন নিজে থেকেই, কারণ এটা crash করবে না — শুধু কিছুই ফেরত দেবে না।

### E3-S05. Every icon name changed (about 24 s)
- **Capture:** grep for `fa-` across the module, showing the hit count.
- **On-screen text:** grep -r "fa-" .
- **EN:** Third: icons. Font Awesome is out, Material Symbols is in. So every `fa-` class in your QWeb templates, your views and your PDF reports now renders nothing. Grep your module for `fa-` dash and count the hits — that number is your afternoon. It's mechanical work, and it's completely silent until somebody looks at the screen.
- **BN:** তিন নম্বর: আইকন। Font Awesome বাদ, Material Symbols এসেছে। তাই আপনার QWeb template, view আর PDF report-এ থাকা প্রতিটা `fa-` class এখন কিছুই দেখাবে না। Module-এ `fa-` খুঁজে hit-গুলো গুনে নিন — ওই সংখ্যাটাই আপনার বিকেলটা। কাজটা যান্ত্রিক, আর কেউ স্ক্রিনে না তাকানো পর্যন্ত পুরোপুরি চুপচাপ।

### E3-S06. Many2one behaviour (about 22 s)
- **Capture:** a form view with a many2one on a large model.
- **On-screen text:** Many2one syncs with the backend
- **EN:** Fourth: many2one fields sync with the backend now, and adding or removing values behaves differently on large lists. If you wrote a widget or an onchange around the old behaviour, test it on a model with a lot of records, not on your three demo rows.
- **BN:** চার নম্বর: many2one field এখন backend-এর সাথে sync করে, আর বড় list-এ value যোগ বা বাদ দেওয়ার আচরণ আলাদা। পুরনো আচরণ ধরে কোনো widget বা onchange লিখে থাকলে, অনেক record আছে এমন model-এ টেস্ট করুন — আপনার তিনটা demo row-তে না।

### E3-S07. Mail and notifications (about 24 s)
- **Capture:** the `mail.mail` model in the technical menu.
- **On-screen text:** In-body tracking · source on mail.mail · push off Firebase
- **EN:** Fifth: mail. Tracking is now written into the message body, `mail.mail` records carry where their content came from, and user group changes get logged to the chatter and the console. Push notifications moved off Firebase to Odoo's own service, so if you configured Firebase keys for mobile push, that configuration is dead.
- **BN:** পাঁচ নম্বর: mail। Tracking এখন message-এর body-র ভেতরেই লেখা হয়, `mail.mail` record বলে দেয় তার content কোথা থেকে এসেছে, আর user group-এর পরিবর্তন chatter আর console-এ log হয়। Push notification Firebase ছেড়ে Odoo-র নিজের সার্ভিসে গেছে, তাই mobile push-এর জন্য Firebase key কনফিগার করে থাকলে সেই কনফিগারেশন আর কাজের না।

### E3-S08. Studio and reports (about 20 s)
- **Screen:** Studio, the report editor.
- **On-screen text:** New report editor · translations · readable technical names
- **EN:** Sixth, and this one's in your favour. Studio got a proper report editor, report translations, and technical names you can actually read. Some of what you wrote by hand in a module can come back out of it, which is worth checking before you port a report.
- **BN:** ছয় নম্বর, আর এটা আপনার পক্ষে। Studio-তে এসেছে ঠিকঠাক একটা report editor, report-এর translation, আর পড়ার মতো technical name। Module-এ হাতে লেখা কিছু জিনিস এখন Studio দিয়েই হতে পারে, তাই report port করার আগে একবার দেখে নেওয়া ভালো।

### E3-S09. The order to do it in (about 28 s)
- **Capture:** the five steps as a numbered list.
- **On-screen text:** Install → log → security → views → JS
- **EN:** Here's the order that wastes the least time. Install the module on a clean Odoo 20 and read the whole log before fixing anything. Do security first, because nothing else can be tested until users can log in and see records. Then views and reports, where the icons live. Then your JavaScript. Then the reports that return nothing instead of failing, which is the step everybody forgets.
- **BN:** সবচেয়ে কম সময় নষ্ট হয় এই ক্রমে। পরিষ্কার একটা Odoo 20-এ module ইনস্টল করুন, আর কিছু ঠিক করার আগে পুরো log-টা পড়ুন। আগে security, কারণ user লগ-ইন করে record দেখতে না পারলে আর কিছুই টেস্ট করা যায় না। তারপর view আর report, যেখানে আইকনগুলো আছে। তারপর আপনার JavaScript। আর শেষে সেই report-গুলো, যেগুলো ব্যর্থ না হয়ে শুধু ফাঁকা ফেরত দেয় — এই ধাপটাই সবাই ভুলে যায়।

### E3-S10. Wrap (about 12 s)
- **Capture:** a clean server log.
- **On-screen text:** Next: the JSON-2 API
- **EN:** That's your module. Next: the integrations outside it, because the old API endpoints are on their way out.
- **BN:** এই হলো আপনার module। পরের ভিডিওতে: এর বাইরের integration-গুলো, কারণ পুরনো API endpoint-গুলো বিদায় নিচ্ছে।

---

## E4. The JSON-2 API

**Goal:** the viewer knows what is deprecated, by when, and can write one working call.
**Length:** about 3:45. **Start state:** a terminal and an editor; an Odoo 20 database the viewer can
make an API key on.

### E4-S01. Hook (about 14 s)
- **Capture:** a terminal, cursor blinking.
- **On-screen text:** Your integrations have a deadline
- **EN:** If anything talks to your Odoo from outside — a script, a shop, a middleware, that one Python file nobody owns — this video is the one with a deadline in it.
- **BN:** বাইরে থেকে কোনো কিছু যদি আপনার Odoo-র সাথে কথা বলে — কোনো script, কোনো দোকান, কোনো middleware, বা সেই একটা Python ফাইল যার কোনো মালিক নেই — তাহলে এই ভিডিওতেই আপনার সময়সীমাটা আছে।

### E4-S02. What is deprecated, and when (about 26 s)
- **Capture:** the three endpoint paths listed, with their status beside each.
- **On-screen text:** /xmlrpc · /xmlrpc/2 · /jsonrpc — deprecated
- **EN:** The XML-RPC and JSON-RPC APIs are deprecated: slash xmlrpc, slash xmlrpc slash two, and slash jsonrpc. The database service is already removed in Odoo 20, so anything that created or dropped databases over RPC is broken today. The common and object services still work, and they're scheduled for removal in Odoo 22. That's your window: two versions, not forever.
- **BN:** XML-RPC আর JSON-RPC API deprecated: slash xmlrpc, slash xmlrpc slash two, আর slash jsonrpc। Database service Odoo 20-এ এখনই সরিয়ে দেওয়া হয়েছে, তাই RPC দিয়ে যা database তৈরি বা মুছত, সেটা আজই ভাঙা। Common আর object service এখনও চলে, আর সেগুলো Odoo 22-এ সরানোর কথা আছে। এটাই আপনার সময়: দুইটা ভার্সন, অনন্তকাল না।

### E4-S03. The new endpoint (about 24 s)
- **Capture:** type the URL shape, then a concrete one.
- **On-screen text:** POST /json/2/<model>/<method>
- **EN:** The replacement is JSON-2, and the shape is simple: post a JSON object to slash json slash two slash model slash method. The model and the method are in the URL now, not in the body. So reading partners is a post to json slash two slash res dot partner slash search read.
- **BN:** বদলি হিসেবে এসেছে JSON-2, আর গড়নটা সরল: slash json slash two slash model slash method-এ একটা JSON object post করুন। Model আর method এখন URL-এ, body-তে না। তাই partner পড়তে হলে post করবেন json slash two slash res dot partner slash search read-এ।

### E4-S04. What goes in the body (about 26 s)
- **Capture:** a JSON body with `ids`, `context` and named parameters.
- **On-screen text:** ids · context · named arguments
- **EN:** The body holds `ids`, the records you're acting on — empty or left out for a model-level method — an optional `context`, and the method's parameters as named fields. And that's the real change for your code: positional arguments are gone. Every argument has a name. Your old call with a list of untitled values in a particular order has to be rewritten, not adapted.
- **BN:** Body-তে থাকে `ids`, মানে যে record-গুলোতে কাজ করছেন — model-পর্যায়ের method-এ ফাঁকা বা একেবারেই বাদ — একটা optional `context`, আর method-এর parameter-গুলো নাম ধরে ধরে। আর আপনার কোডের জন্য আসল পরিবর্তন এটাই: positional argument আর নেই। প্রতিটা argument-এর নাম আছে। নির্দিষ্ট ক্রমে নামহীন value-র list দিয়ে লেখা পুরনো call-টা মানিয়ে নেওয়া যাবে না, নতুন করে লিখতে হবে।

### E4-S05. Authentication (about 28 s)
- **Screen:** Preferences, Account Security, New API Key. Create one and copy it.
- **On-screen text:** Authorization: bearer <key>
- **EN:** Logins and passwords are out; it's an API key. Generate one under Preferences, Account Security, New API Key, and send it in the Authorization header as a bearer token. Content type is application JSON. The database header is optional. And note the limit: a key can't last more than three months, so key rotation is now part of your integration, not an afterthought.
- **BN:** Login আর password বাদ; এখন API key। Preferences, Account Security, New API Key থেকে একটা তৈরি করুন, আর Authorization header-এ bearer token হিসেবে পাঠান। Content type হবে application JSON। Database header optional। আর সীমাটা খেয়াল করুন: একটা key তিন মাসের বেশি টেকে না, তাই key rotation এখন আপনার integration-এরই অংশ, পরে দেখা যাবে এমন কিছু না।

### E4-S06. A call that works (about 26 s)
- **Capture:** run a search then a read in the terminal, then the same thing as one `search_read`.
- **On-screen text:** Two calls = two transactions
- **EN:** Here's a real one: search partners, then read them. It works, but notice something — those are two calls, so they're two separate transactions, and the data can move between them. When you want one consistent answer, use `search_read` and get it in a single transaction. The docs say this plainly, and it's the kind of thing that bites quietly.
- **BN:** একটা আসল উদাহরণ: partner search করুন, তারপর read করুন। কাজ করবে, কিন্তু একটা জিনিস খেয়াল করুন — এগুলো দুইটা call, মানে দুইটা আলাদা transaction, আর এর মাঝে ডেটা বদলে যেতে পারে। একটাই সঙ্গতিপূর্ণ উত্তর চাইলে `search_read` ব্যবহার করুন, এক transaction-এই পেয়ে যাবেন। Documentation-এ এটা স্পষ্ট লেখা, আর এই ধরনের জিনিসই চুপচাপ কষ্ট দেয়।

### E4-S07. Rotating keys from code (about 22 s)
- **Capture:** `res.users.apikeys.generate()` and `.revoke()` in a shell.
- **On-screen text:** generate() · revoke()
- **EN:** Because keys expire, do the rotation in code. There are methods for generating and revoking keys on the API keys model, so a scheduled job can issue the next key and revoke the old one without anybody clicking anything. Build that once and the three-month limit stops being a problem.
- **BN:** Key যেহেতু শেষ হয়ে যায়, rotation-টা কোডেই করুন। API key-র model-এ key তৈরি আর বাতিল করার method আছে, তাই একটা scheduled job পরের key দিয়ে পুরনোটা বাতিল করে দিতে পারে, কারও কোনো ক্লিক ছাড়াই। একবার বানিয়ে রাখলে তিন মাসের সীমা আর সমস্যা না।

### E4-S08. What to do this week (about 24 s)
- **Capture:** grep across an integrations folder for `jsonrpc` and `xmlrpc`.
- **On-screen text:** Find every caller first
- **EN:** Start with the inventory, not the rewrite. Grep every repository, script and server you own for jsonrpc and xmlrpc, and write down what you find and who owns it. Half the work on this job is discovering the integration nobody remembered. Then port them one at a time, oldest and least loved first.
- **BN:** শুরু করুন তালিকা দিয়ে, নতুন করে লেখা দিয়ে না। আপনার সব repository, script আর সার্ভারে jsonrpc আর xmlrpc খুঁজুন, আর যা পান তা কার দায়িত্ব সেটা লিখে রাখুন। এই কাজের অর্ধেকটাই হলো সেই integration খুঁজে বের করা, যেটা কারও মনে ছিল না। তারপর একটা একটা করে port করুন, সবচেয়ে পুরনো আর সবচেয়ে অবহেলিতটা দিয়ে শুরু।

### E4-S09. Wrap (about 12 s)
- **Capture:** the working call's output.
- **On-screen text:** Next: what Odoo 20 costs
- **EN:** That's the API. Next: the part of Odoo 20 that shows up on an invoice.
- **BN:** এই হলো API। পরের ভিডিওতে: Odoo 20-এর যে অংশটা invoice-এ এসে হাজির হয়।

---

## E5. Light Users and IAP credits: what to budget

**Goal:** the viewer can build a realistic yearly number and knows which figures to look up.
**Length:** about 3:00. **Start state:** the Users list open as administrator.
**No price is said out loud and none is burned in.** Sources disagree by almost a factor of two; the
scenes point at the pricing page instead.

### E5-S01. Hook (about 14 s)
- **Screen:** Settings, Users list.
- **On-screen text:** Two new lines on your bill
- **EN:** Odoo 20 adds two things to your bill that didn't exist before: a new user type, and credits for AI. Neither is complicated. Both are easy to get wrong by a lot.
- **BN:** Odoo 20 আপনার বিলে দুইটা নতুন জিনিস যোগ করে, যা আগে ছিল না: একটা নতুন user type, আর AI-এর জন্য credit। দুইটাই জটিল না। কিন্তু দুইটাতেই বড় রকমের ভুল হওয়া সহজ।

### E5-S02. The Light User (about 24 s)
- **Screen:** Open a user, point at the user type field.
- **On-screen text:** A cheaper seat, with a fixed scope
- **EN:** First, the Light User: a cheaper seat for people who only need a small slice of Odoo. The important word is fixed. What a Light User can reach is a defined set, not a list you choose from. You don't configure your way into it.
- **BN:** প্রথমে Light User: যাঁরা Odoo-র ছোট একটা অংশই ব্যবহার করেন, তাঁদের জন্য সস্তা একটা seat। গুরুত্বপূর্ণ শব্দটা হলো নির্দিষ্ট। একজন Light User কী কী ব্যবহার করতে পারবে, সেটা নির্ধারিত — আপনার বেছে নেওয়ার তালিকা না। কনফিগার করে এর ভেতরে ঢোকা যায় না।

### E5-S03. What it does not cover (about 24 s)
- **Screen:** Open Accounting, then Purchase, then Settings, briefly.
- **On-screen text:** Accounting · purchasing · configuration = full user
- **EN:** So before you move anybody onto it, check what their day actually involves. Accounting, purchasing and configuring the system all need a full user. One person who touches a bill once a week is a full user, and no amount of arguing changes that. Go and read the current scope on the pricing page, because this is where the money is.
- **BN:** তাই কাউকে এতে সরানোর আগে দেখুন তাঁর দিনটা আসলে কী কী নিয়ে। Accounting, purchasing আর সিস্টেম কনফিগার করা — সবগুলোর জন্যই পুরো user লাগে। সপ্তাহে একবার bill-এ হাত দেন এমন একজনও পুরো user, আর যুক্তি দিয়ে সেটা বদলায় না। pricing page-এ গিয়ে এখনকার scope-টা পড়ুন, কারণ টাকাটা এখানেই।

### E5-S04. The employee-record warning (about 22 s)
- **Screen:** Employees app, the employee list, point at an archived employee.
- **On-screen text:** Archive the people who left
- **EN:** One warning I want you to verify rather than take from me. There are reports that an active employee record counts as a Light User even when that person has no login at all. If that's right, every leaver you never archived is on your bill. Check it against your own invoice, then tidy up your employee list either way.
- **BN:** একটা সতর্কতা, যেটা আমার কথায় না ধরে নিজে যাচাই করবেন। শোনা যাচ্ছে, কোনো employee record active থাকলে সেটা Light User হিসেবে গোনা হয়, এমনকি ওই ব্যক্তির কোনো login না থাকলেও। কথাটা ঠিক হলে, যাঁরা চলে গেছেন কিন্তু archive করেননি, তাঁরা সবাই আপনার বিলে আছেন। নিজের invoice মিলিয়ে দেখুন, আর যাই হোক, employee তালিকাটা গুছিয়ে ফেলুন।

> **[check]** this is a single LinkedIn claim, not documentation. Either confirm it on a real invoice
> before recording, or cut the scene and keep the tidy-up advice in E6.

### E5-S05. AI runs on credits (about 26 s)
- **Screen:** Open an AI feature, then the credits indicator.
- **On-screen text:** No plan includes AI credits
- **EN:** Second line on the bill: every AI feature in Odoo 20 spends In-App Purchase credits, and no subscription plan includes any. You buy them separately, they're consumed per use, and when they run out the features stop. That's not a trap, but it is a surprise if you demoed the AI to your board without reading this part.
- **BN:** বিলের দুই নম্বর লাইন: Odoo 20-এর প্রতিটা AI ফিচার In-App Purchase credit খরচ করে, আর কোনো প্ল্যানেই এই credit দেওয়া থাকে না। আলাদা করে কিনবেন, ব্যবহারের সাথে সাথে খরচ হবে, আর শেষ হয়ে গেলে ফিচারগুলো বন্ধ। এটা কোনো ফাঁদ না, কিন্তু এই অংশটা না পড়ে বোর্ডকে AI দেখিয়ে ফেললে চমকে যাবেন।

### E5-S06. Where you watch it (about 22 s)
- **Screen:** User menu, My Subscription. Point at the IAP services section.
- **On-screen text:** My Subscription
- **EN:** Watch it from one page. Under your user menu, My Subscription shows your plan, your IAP services and your database controls together. Make somebody responsible for opening that page on a schedule, because nobody notices credits draining until a feature goes quiet.
- **BN:** একটা পেজ থেকেই নজর রাখুন। User menu-র নিচে My Subscription-এ আপনার plan, IAP service আর ডেটাবেসের নিয়ন্ত্রণ একসাথে দেখায়। নির্দিষ্ট সময় পরপর এই পেজটা খোলার দায়িত্ব কাউকে দিন, কারণ কোনো ফিচার চুপ হয়ে যাওয়ার আগে credit শেষ হচ্ছে সেটা কেউ খেয়াল করে না।

### E5-S07. Building the number (about 28 s)
- **Capture:** a four-row spreadsheet: full users, light users, AI credits, upgrade work.
- **On-screen text:** Count seats · cap credits · price the port
- **EN:** So build the year on four lines. How many full users you genuinely need, after the honest scope check. How many Light Users, counting employee records if that claim holds. A capped amount for AI credits, chosen as an experiment you can afford, not a forecast. And the upgrade work itself, which for a database with custom modules is the biggest of the four and the one people leave out.
- **BN:** তাহলে বছরটা চারটা লাইনে হিসাব করুন। সৎভাবে scope দেখার পরে আপনার সত্যিই কত পুরো user দরকার। কত Light User, আর ওই দাবিটা সত্যি হলে employee record গুনে। AI credit-এর জন্য একটা সীমা বাঁধা পরিমাণ — যেটা পূর্বাভাস না, বরং আপনি যতটা খরচ করতে পারবেন এমন একটা পরীক্ষা। আর আপগ্রেডের কাজটা নিজেই, যেটা custom module আছে এমন ডেটাবেসের জন্য চারটার মধ্যে সবচেয়ে বড়, আর যেটাই মানুষ বাদ দিয়ে যায়।

### E5-S08. Wrap (about 12 s)
- **Screen:** Hold on My Subscription.
- **On-screen text:** Next: the upgrade checklist
- **EN:** That's the cost. Last in the series: the order to actually do the upgrade in.
- **BN:** এই হলো খরচ। সিরিজের শেষ পর্বে: আপগ্রেডটা আসলে কোন ক্রমে করবেন।

---

## E6. Upgrade checklist: 19 to 20

**Goal:** the viewer leaves with a plan they could start on Monday. **Length:** about 4:10.
**Start state:** no particular screen; this one is mostly a checklist cut over b-roll of the earlier
videos' footage.

### E6-S01. Hook (about 14 s)
- **Capture:** the checklist, blank, one line appearing per section through the video.
- **On-screen text:** Nine steps, in this order
- **EN:** Everything in this series, in the order you should actually do it. Nine steps. If you only take one thing from this video, take the order.
- **BN:** এই সিরিজের সবকিছু, যে ক্রমে আসলে করা উচিত সেই ক্রমে। নয়টা ধাপ। এই ভিডিও থেকে একটাই জিনিস নিলে, ক্রমটাই নিন।

### E6-S02. One: a test database, always (about 22 s)
- **Screen:** The database manager or My Subscription, showing a duplicate.
- **On-screen text:** Never the live one
- **EN:** One. Take a copy and upgrade the copy. Not the database your business is running on, not "just to see", not on a Friday. Everything else on this list assumes you have somewhere to break things.
- **BN:** এক। একটা কপি নিন, আর কপিটাই আপগ্রেড করুন। যে ডেটাবেসে ব্যবসা চলছে সেটা না, "শুধু দেখার জন্য" বলেও না, আর শুক্রবারেও না। এই তালিকার বাকি সব কিছু ধরে নিচ্ছে যে ভাঙার জন্য আপনার একটা জায়গা আছে।

### E6-S03. Two: write down what you've customised (about 26 s)
- **Capture:** a list of module names with owners beside them.
- **On-screen text:** Modules · studio changes · integrations · reports
- **EN:** Two. Inventory what isn't standard: your own modules, third-party apps, anything built in Studio, every report somebody asked for, and every integration that talks in from outside. Put a name beside each one. The items with no name beside them are your real risk, every time.
- **BN:** দুই। যা standard না, তার তালিকা করুন: আপনার নিজের module, third-party app, Studio-তে বানানো সব কিছু, কারও অনুরোধে বানানো প্রতিটা report, আর বাইরে থেকে কথা বলে এমন প্রতিটা integration। প্রত্যেকটার পাশে একটা নাম লিখুন। যেগুলোর পাশে কোনো নাম নেই, প্রতিবারই সেগুলোই আপনার আসল ঝুঁকি।

### E6-S04. Three: the security port (about 26 s)
- **Capture:** the `ir.access.csv` from E2.
- **On-screen text:** The longest job. Start it first.
- **EN:** Three. Port the security, model by model, with the before-and-after audit written down. This is the longest job on the list and nothing else can be tested until it's done, because until users can log in and see records you're only testing as an administrator, which proves nothing. Two videos in this series are about just this.
- **BN:** তিন। Security port করুন, model ধরে ধরে, আর আগে-পরের audit লিখে রাখুন। এটাই তালিকার সবচেয়ে লম্বা কাজ, আর এটা শেষ না হওয়া পর্যন্ত আর কিছুই টেস্ট করা যায় না — কারণ user লগ-ইন করে record দেখতে না পারলে আপনি শুধু administrator হিসেবেই টেস্ট করছেন, যা দিয়ে কিছুই প্রমাণ হয় না। এই সিরিজের দুইটা ভিডিও শুধু এটা নিয়েই।

### E6-S05. Four: the integrations with a deadline (about 24 s)
- **Capture:** grep results for `jsonrpc` and `xmlrpc`.
- **On-screen text:** db service gone now · the rest by Odoo 22
- **EN:** Four. Find every caller of the old RPC endpoints. The database service is gone already, so anything using it fails today. The rest keeps working until Odoo 22, which means you can plan this properly instead of panicking — as long as you know the full list now.
- **BN:** চার। পুরনো RPC endpoint ব্যবহার করে এমন প্রতিটা caller খুঁজে বের করুন। Database service এখনই নেই, তাই যা সেটা ব্যবহার করে আজই ব্যর্থ হবে। বাকিগুলো Odoo 22 পর্যন্ত চলবে, মানে আপনি আতঙ্কিত না হয়ে ঠিকভাবে পরিকল্পনা করতে পারবেন — শর্ত হলো পুরো তালিকাটা এখনই জানা।

### E6-S06. Five: the icon and view sweep (about 20 s)
- **Capture:** the `fa-` grep from E3.
- **On-screen text:** Silent until somebody looks
- **EN:** Five. Sweep the views and reports for the old icon classes, and open every custom screen with your eyes. This step fails silently — nothing crashes, things are just missing — so it needs a person looking, not a test suite.
- **BN:** পাঁচ। View আর report-এ পুরনো icon class খুঁজে বদলান, আর প্রতিটা custom স্ক্রিন নিজের চোখে খুলে দেখুন। এই ধাপটা চুপচাপ ব্যর্থ হয় — কিছুই crash করে না, শুধু জিনিসগুলো থাকে না — তাই এখানে test suite না, একজন মানুষের তাকানো দরকার।

### E6-S07. Six: the processes that change for people (about 30 s)
- **Screen:** Quick cuts: a bank journal, an invoice's payment status, Planning, the chart of accounts.
- **On-screen text:** Retraining, not debugging
- **EN:** Six, and this one isn't code at all. Several things change for the people who use Odoo, not for you. Bank entries must now start from a bank transaction. Payment statuses mean different words. Field Service is inside Planning. Account groups became parent accounts, and asset models became depreciation models. None of that breaks. All of it confuses somebody on the first Monday, so write the note before, not after.
- **BN:** ছয়, আর এটা কোড নিয়ে একদমই না। কয়েকটা জিনিস বদলায় যাঁরা Odoo ব্যবহার করেন তাঁদের জন্য, আপনার জন্য না। Bank entry এখন bank transaction থেকেই শুরু হতে হবে। Payment status-এর শব্দগুলোর মানে আলাদা। Field Service এখন Planning-এর ভেতরে। Account group হয়েছে parent account, আর asset model হয়েছে depreciation model। এর কোনোটাই ভাঙে না। কিন্তু প্রথম সোমবারে সবগুলোই কাউকে বিভ্রান্ত করে, তাই নোটটা আগেই লিখুন, পরে না।

### E6-S08. Seven and eight: AI, and the bill (about 22 s)
- **Screen:** My Subscription.
- **On-screen text:** Decide AI separately from the upgrade
- **EN:** Seven: decide about AI separately. It's a new budget line with its own credits, and bolting that decision onto an upgrade is how both go badly. Eight: recount your seats against the pricing page, including the Light User question, before the renewal rather than after it.
- **BN:** সাত: AI নিয়ে সিদ্ধান্তটা আলাদাভাবে নিন। এটা নিজের credit নিয়ে একটা নতুন বাজেট লাইন, আর সেই সিদ্ধান্তটা আপগ্রেডের সাথে জুড়ে দিলে দুইটাই খারাপভাবে হয়। আট: pricing page মিলিয়ে আপনার seat আবার গুনুন, Light User-এর প্রশ্নটাসহ — রিনিউয়ালের পরে না, আগে।

### E6-S09. Nine: when to go (about 26 s)
- **Capture:** the finished checklist, all nine lines visible.
- **On-screen text:** Close to standard? Go. Heavily customised? Plan.
- **EN:** Nine. If you run close to standard Odoo, go — the accounting and inventory tools in this release are worth the move, and waiting buys you nothing. If you're heavily customised, do steps two to five on a copy first and let that tell you the date. The one thing nobody should do is upgrade production because a release note looked good.
- **BN:** নয়। আপনি যদি প্রায় standard Odoo চালান, এগিয়ে যান — এই রিলিজের accounting আর inventory টুলগুলোর জন্য আপগ্রেড করা লাভজনক, আর অপেক্ষা করে কিছুই পাবেন না। আর যদি অনেক customise করা থাকে, আগে একটা কপিতে দুই থেকে পাঁচ নম্বর ধাপ করুন, তারিখটা ওটাই আপনাকে বলে দেবে। একটা কাজ কারোরই করা উচিত না: রিলিজ নোট ভালো লেগেছে বলে production আপগ্রেড করা।

### E6-S10. Wrap (about 14 s)
- **Capture:** the checklist, held still.
- **On-screen text:** That's the series
- **EN:** That's the series. The security videos are the ones to rewatch with your own module open, and the checklist is yours to copy. Good luck with the upgrade.
- **BN:** এই হলো পুরো সিরিজ। Security-র ভিডিওগুলো নিজের module খুলে আবার দেখবেন, আর checklist-টা কপি করে নিয়ে যান। আপগ্রেড ভালো হোক।

---
