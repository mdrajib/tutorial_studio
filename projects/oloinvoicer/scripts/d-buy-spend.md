# Series D: Buy and spend

Format, demo data and the meaning of **[check]**: see the top of [a-get-started.md](a-get-started.md).

## D1. Buy stock with a supplier bill

**Goal:** 20 Cotton Shirts bought from Dhaka Fabrics, saved as a bill. **Start:** logged in, Dashboard
open. Dhaka Fabrics (B1) and Cotton Shirt with its cost of 800 (B2) already saved.

### D1-S01. Hook (about 12 s)
- **Screen:** Dashboard. Then open `Supplier Bill`, `Create Bill`.
- **On-screen text:** New stock? Write a bill
- **EN:** New stock has come from your supplier. Write it down as a bill, and you'll always know what you bought and how much you owe. Open Supplier Bill, then Create Bill.
- **BN:** সাপ্লায়ারের কাছ থেকে নতুন মাল এসেছে। সেটা একটা বিলে লিখে রাখুন। কী কিনেছেন আর কত টাকা বাকি, সবসময় জানা থাকবে। Supplier Bill খুলে Create Bill-এ যান।

### D1-S02. The supplier (about 12 s)
- **Screen:** Type `Dha` in `Name`, choose Dhaka Fabrics. Point at the filled fields, then at `New Supplier`.
- **On-screen text:** Type, then choose
- **Seen 29 Dec 2026:** email, address and mobile fill in on both accounts.
- **EN:** Type the first letters of the supplier's name, and choose it from the list. The email, address and mobile fill in by themselves. Not saved yet? Click New Supplier.
- **BN:** সাপ্লায়ারের নামের প্রথম কয়েকটা অক্ষর লিখে তালিকা থেকে বেছে নিন। ইমেইল, ঠিকানা আর মোবাইল নিজে থেকেই বসে যাবে। আগে সেভ করা না থাকলে New Supplier-এ ক্লিক করুন।

### D1-S03. The item (about 9 s)
- **Screen:** Type `Cotton` in the item's `Name`, choose Cotton Shirt. Point at `Unit Cost`, now 800.
- **On-screen text:** The saved cost comes with it
- **Seen 29 Dec 2026:** Unit Cost 800 and Sell Price 1200 fill in.
- **EN:** Now the item. Type its name and choose it. The cost you saved with the item comes in too.
- **BN:** এবার পণ্য। নাম লিখে বেছে নিন। পণ্যের সাথে সেভ করা কেনা দামটাও চলে আসবে।

### D1-S04. How many, and at what cost (about 13 s)
- **Screen:** Type 20 in `Quantity`. Point at `Unit Cost`, then `Sell Price`.
- **On-screen text:** Unit Cost = what you pay for one
- **EN:** In Quantity, write how many pieces came. Here, twenty. Then check the Unit Cost. That's what one piece costs you. Sell Price is what you sell it for.
- **BN:** Quantity-তে লিখুন কয়টা এসেছে। এখানে বিশটা। তারপর Unit Cost মিলিয়ে নিন। এটা একটা পণ্যের কেনা দাম। আর Sell Price হলো আপনার বিক্রির দাম।

### D1-S05. Check the total, then save (about 9 s)
- **Screen:** Point at `Total`, now 16000. Click `Save`.
- **On-screen text:** Same as the supplier's paper? Save
- **Seen 29 Dec 2026:** "Bill Created Successfully"; the page stays open, with `Payment` and `Create Debit Note` under the total.
- **EN:** Look at the Total. If it matches the supplier's paper bill, click Save.
- **BN:** এবার Total দেখুন। সাপ্লায়ারের কাগজের বিলের সাথে মিলে গেলে Save-এ ক্লিক করুন।

### D1-S06. The Bill List (about 10 s)
- **Screen:** Open `Bill List`. Point at the new bill, then `Due Amount`.
- **On-screen text:** What you still owe
- **Seen 29 Dec 2026:** the test bill is in the list as Unpaid, with its full total in Due Amount.
- **EN:** Open the Bill List, and your new bill is there. Due Amount shows how much you still have to pay the supplier.
- **BN:** Bill List খুলুন, নতুন বিলটা সেখানেই পাবেন। সাপ্লায়ারকে আর কত টাকা দিতে হবে, সেটা Due Amount-এ দেখা যায়।

### D1-S07. The stock (about 11 s)
- **Screen:** Open `Master Data`, `Items`. Point at Cotton Shirt's `Stock`.
- **On-screen text:** Bought, saved, in stock
- **Seen 29 Dec 2026:** the test bill for 5 pieces raised that item's stock by 5.
- **EN:** Now open Items. The new shirts are already in your Stock. Write one bill, and you know what you have and what you owe.
- **BN:** এবার Items খুলুন। নতুন শার্টগুলো Stock-এ যোগ হয়ে গেছে। একটা বিল লিখলেই জানা যায়, কত মাল আছে আর কত টাকা বাকি।

## D2. Pay a supplier

**Goal:** 10000 of D1's 16000 bill paid in cash and written down. **Start:** logged in, Dashboard open,
Dhaka Fabrics' 16000 bill unpaid.

### D2-S01. Hook (about 12 s)
- **Screen:** Dashboard. Then open `Supplier Bill`, `Bill List`.
- **On-screen text:** Paid a supplier? Write it down
- **EN:** You paid your supplier, but did you write it down? If not, you may end up paying for the same goods twice. Open Supplier Bill, then Bill List.
- **BN:** সাপ্লায়ারকে টাকা দিয়েছেন, কিন্তু লিখে রেখেছেন তো? না লিখলে একই মালের টাকা দুইবার দেওয়া হয়ে যেতে পারে। Supplier Bill খুলে Bill List-এ যান।

### D2-S02. Open the payment window (about 10 s)
- **Screen:** Point at the 16000 bill, then `Unpaid`. Click its three dots, then `Payment`.
- **On-screen text:** Three dots → Payment
- **EN:** Find the bill you paid. It still says Unpaid. Click the three dots, then Payment.
- **BN:** যে বিলের টাকা দিয়েছেন, সেটা খুঁজে বের করুন। এখনো Unpaid লেখা আছে। তিনটা ডটে ক্লিক করে Payment বেছে নিন।

### D2-S03. Read the summary (about 9 s)
- **Screen:** Point at `Total Amount`, `Already Paid`, then `Balance Due`.
- **On-screen text:** Total · Already Paid · Balance Due
- **EN:** At the top you see the bill's total, how much you've already paid, and the Balance Due, which is what's left.
- **BN:** উপরে দেখতে পাচ্ছেন বিলের মোট টাকা, এ পর্যন্ত কত দিয়েছেন, আর Balance Due, মানে কত দেওয়া বাকি।

### D2-S04. Date and method (about 9 s)
- **Screen:** Point at `Date`. Open `Method` and choose Cash.
- **On-screen text:** How did you pay?
- **EN:** Check the date. Then choose the Method, meaning how you paid. Here, Cash.
- **BN:** তারিখটা দেখে নিন। তারপর Method বেছে নিন, মানে টাকাটা কীভাবে দিয়েছেন। এখানে Cash।

### D2-S05. The amount, then save (about 14 s)
- **Screen:** Point at `Paying Amount`, now 16000. Change it to 10000. Click `Send Payment`.
- **On-screen text:** It writes the payment down. It doesn't send money.
- **Seen 29 Dec 2026:** the full due is filled in; more than the due is refused.
- **Seen 29 Dec 2026:** "Payment processed successfully!" The window stays open with the old figures, so close it with the x. A second click on Send Payment could record it again.
- **EN:** The full amount is already filled in. If you paid only a part, change it. Here, ten thousand. Then click Send Payment. This only keeps the record. It doesn't send any money.
- **BN:** পুরো টাকাটা আগে থেকেই লেখা আছে। কিছু টাকা দিয়ে থাকলে সেটা বদলে নিন। এখানে দশ হাজার। তারপর Send Payment-এ ক্লিক করুন। এতে শুধু হিসাব লেখা হয়, কোনো টাকা পাঠানো হয় না।

### D2-S06. What is left (about 11 s)
- **Screen:** Back in the list, point at the smaller `Due Amount`, then the status.
- **On-screen text:** 16,000 − 10,000 = 6,000 left
- **Seen 29 Dec 2026:** the list updates by itself; a part-paid bill stays Unpaid, and it becomes Paid at zero.
- **EN:** The Due Amount is smaller now. When you pay the rest, do the same again. At zero, the bill turns to Paid.
- **BN:** এখন Due Amount কমে গেছে। বাকি টাকা দিলে আবার একই কাজ করুন। বাকি শূন্য হলে বিলটা Paid হয়ে যাবে।

### D2-S07. Money in, money out (about 12 s)
- **Screen:** Open `Reports`, `Payment Reports`. Point at `Total Outflow`, then the payment in the list.
- **On-screen text:** Reports → Payment Reports
- **Seen 29 Dec 2026:** listed as `Payment Send (SUPPLIER BILL)`, newest first, and counted in Total Outflow. The menu `Payments` has another `Payment Reports`; that is a different page.
- **EN:** To see it all, open Reports, then Payment Reports. Total Outflow is the money that went out, and your payment is in the list below.
- **BN:** সব একসাথে দেখতে Reports খুলে Payment Reports-এ যান। Total Outflow মানে মোট কত টাকা বেরিয়েছে, আর আপনার পেমেন্টটা নিচের তালিকায় আছে।

## D3. Send goods back to a supplier

**Goal:** 3 of D1's 20 Cotton Shirts sent back to Dhaka Fabrics, with a debit note. **Start:** logged in,
Dashboard open. Record after D2.

**Blocked, seen 29 Dec 2026:** a debit note made from a bill uses the item's selling price (1200), not the
bill's cost (800), and the price is locked: 3 shirts show 3600, not 2400. Record only once the site shows 2400.

### D3-S01. Hook (about 12 s)
- **Screen:** Dashboard. Then open `Supplier Bill`, `Bill List`.
- **On-screen text:** Bad goods? Send them back, on paper too
- **EN:** Three of the new shirts are damaged, and you're sending them back. Make a Debit Note, so the supplier can't forget what they owe you. Open Supplier Bill, then Bill List.
- **BN:** নতুন শার্টের তিনটা নষ্ট, তাই ফেরত পাঠাচ্ছেন। একটা Debit Note বানিয়ে রাখুন, তাহলে সাপ্লায়ার পাওনা টাকার কথা ভুলতে পারবে না। Supplier Bill খুলে Bill List-এ যান।

### D3-S02. Start from the bill (about 9 s)
- **Screen:** Point at the 16000 bill. Click its three dots, then `Debit Note`.
- **On-screen text:** Three dots → Debit Note
- **EN:** Find the bill those goods came on. Click the three dots, then Debit Note.
- **BN:** যে বিলে ওই পণ্যগুলো এসেছিল, সেটা খুঁজে বের করুন। তিনটা ডটে ক্লিক করে Debit Note বেছে নিন।

### D3-S03. What is filled in (about 8 s)
- **Screen:** Point at the supplier's name, the bill number, then the item.
- **On-screen text:** Already filled in
- **EN:** The supplier, the bill number and the items are already here.
- **BN:** সাপ্লায়ার, বিল নম্বর আর পণ্য, সব আগে থেকেই বসানো আছে।

### D3-S04. How many go back (about 11 s)
- **Screen:** Point at the empty `Return Quantity`. Type 3. Point at `Max: 20`.
- **On-screen text:** Only what you send back
- **Seen 29 Dec 2026:** the field starts empty; a number above `Max` is changed back to it.
- **EN:** In Return Quantity, write how many you're sending back. Here, three. It won't take more than the Max, which is what you bought.
- **BN:** Return Quantity-তে লিখুন কয়টা ফেরত পাঠাচ্ছেন। এখানে তিনটা। Max মানে যতগুলো কিনেছেন, তার বেশি দেওয়া যাবে না।

### D3-S05. The refund, then save (about 10 s)
- **Screen:** Point at `Refund Total`, which must say 2400. Click `Save Debit Note`.
- **On-screen text:** What the supplier owes you
- **Seen 29 Dec 2026:** "Debit Note recorded successfully", then the Debit Note list opens by itself. The wrong price is saved too: DN1, 1 Test Item bought for 100, was saved as 1200.
- **EN:** Refund Total is what the supplier should give you back. If it's right, click Save Debit Note.
- **BN:** সাপ্লায়ারের কাছ থেকে কত টাকা ফেরত পাবেন, সেটা Refund Total-এ দেখা যায়। ঠিক থাকলে Save Debit Note-এ ক্লিক করুন।

### D3-S06. The Debit Note list (about 11 s)
- **Screen:** The Debit Note list. Point at the new row, then `Already Refunded`, then `Remaining`.
- **On-screen text:** Already Refunded and Remaining
- **Seen 29 Dec 2026:** a new debit note has Already Refunded 0.00 and the full total in Remaining.
- **EN:** Your Debit Note is now in the list. Already Refunded shows what the supplier has paid back, and Remaining shows what you're still waiting for.
- **BN:** আপনার Debit Note এখন তালিকায় আছে। সাপ্লায়ার কত ফেরত দিয়েছে, সেটা Already Refunded-এ, আর কত পাওয়া বাকি, সেটা Remaining-এ দেখা যায়।

### D3-S07. The stock (about 10 s)
- **Screen:** Open `Master Data`, `Items`. Point at Cotton Shirt's `Stock`.
- **On-screen text:** Sent back, out of stock
- **Seen 29 Dec 2026:** the test debit note for 1 piece lowered that item's stock by 1.
- **EN:** Now open Items. The three shirts are gone from your Stock too, so you won't sell what you don't have.
- **BN:** এবার Items খুলুন। ওই তিনটা শার্ট Stock থেকেও বাদ গেছে। তাই যেটা হাতে নেই, সেটা ভুল করে বিক্রি হবে না।

## D4. Write down your expenses

**Goal:** one expense saved, December's shop rent of 5000 in cash, and seen in the summary. **Start:** logged in,
Dashboard open, no Rent expense yet.

### D4-S01. Hook (about 11 s)
- **Screen:** Dashboard. Then click `Expense` in the menu.
- **On-screen text:** Where does the money go?
- **EN:** Shop rent, electricity, tea for the staff. Small costs are easy to forget, and then you wonder where the money went. Open Expense from the menu.
- **BN:** দোকান ভাড়া, বিদ্যুৎ বিল, স্টাফদের চা। ছোট ছোট খরচ মনে থাকে না, পরে মনে হয় টাকাটা গেল কোথায়! মেনু থেকে Expense খুলুন।

### D4-S02. The category (about 9 s)
- **Screen:** Click `New Expense`. In `Select Category`, choose Rent.
- **On-screen text:** What was it for?
- **EN:** Click New Expense. First choose the Category, meaning what the money was for. Here, Rent.
- **BN:** New Expense-এ ক্লিক করুন। প্রথমে Category বেছে নিন, মানে খরচটা কীসের। এখানে Rent।

### D4-S03. How much, when and how (about 11 s)
- **Screen:** Type 5000 in `Amount`. Point at `Date`. In `Payment Type/Method`, choose Cash.
- **On-screen text:** Amount · Date · Method
- **Seen 29 Dec 2026:** today's date is already filled in.
- **EN:** Write the Amount. The Date is already today's, so change it if you paid earlier. Then choose how you paid. Here, Cash.
- **BN:** Amount-এ টাকার পরিমাণ লিখুন। Date-এ আজকের তারিখ বসানো আছে, আগে দিয়ে থাকলে বদলে নিন। তারপর কীভাবে দিয়েছেন, সেটা বেছে নিন। এখানে Cash।

### D4-S04. The note, then save (about 9 s)
- **Screen:** Type "Shop rent, December" in `Write Note`. Click `Submit`.
- **On-screen text:** A short note helps later
- **Seen 29 Dec 2026:** "Expense created successfully" shows. The form stays open and empties itself, so the cursor closes it with the x.
- **EN:** Add a short note, so you'll know later what this was. Then click Submit.
- **BN:** একটা ছোট নোট লিখে রাখুন, পরে দেখলেই বুঝবেন খরচটা কীসের ছিল। তারপর Submit-এ ক্লিক করুন।

### D4-S05. In the list (about 9 s)
- **Screen:** Point at the new row, then `From` and `To`.
- **On-screen text:** Change the dates to see older ones
- **Seen 29 Dec 2026:** the new expense shows in the list by itself, with a total under it.
- **EN:** Your expense is now in the list. It shows only today's at first. To see older ones, change From and To.
- **BN:** আপনার খরচটা এখন তালিকায় আছে। শুরুতে শুধু আজকের খরচ দেখা যায়। আগেরগুলো দেখতে From আর To বদলে নিন।

### D4-S06. Your own category (about 10 s)
- **Screen:** Click the plus beside the category filter. Point at `Name` in the window. Close it without saving.
- **On-screen text:** + makes a new category
- **EN:** Can't find the right category? Click the plus, write a name, like Transport, and save it.
- **BN:** দরকারি Category-টা নেই? প্লাস চিহ্নে ক্লিক করুন, একটা নাম লিখুন, যেমন Transport, তারপর সেভ করুন।

### D4-S07. The summary (about 11 s)
- **Screen:** Click `Summary`. Point at Rent, then its `Total Amount`.
- **On-screen text:** Total for each category
- **Seen 29 Dec 2026:** one line for each category, with a total under them.
- **EN:** Now click Summary. You see the total for each category, so you know at once where most of your money goes.
- **BN:** এবার Summary-তে ক্লিক করুন। কোন খাতে মোট কত খরচ হয়েছে, দেখতে পাবেন। বেশি টাকা কোথায় যাচ্ছে, এক নজরেই বোঝা যাবে।

## D5. See what you owe each supplier

**Goal:** find how much is still owed to Dhaka Fabrics: 6000. **Start:** logged in, Dashboard open, D1 and D2 done.
Nothing is saved in this video.

**Seen 29 Dec 2026:** Ledger Reports and Due Reports offer only customers who owe money, no suppliers, so this uses the
Bill List. The list has no total.

### D5-S01. Hook (about 11 s)
- **Screen:** Dashboard. Then `Supplier Bill`, `Bill List`.
- **On-screen text:** How much do you still owe?
- **EN:** Your supplier says you still owe money. But how much? You don't have to guess. Open Supplier Bill, then Bill List.
- **BN:** সাপ্লায়ার বলছেন, আপনার কাছে টাকা পাওনা আছে। কিন্তু কত? আন্দাজ করতে হবে না। Supplier Bill খুলে Bill List-এ যান।

### D5-S02. Find the supplier (about 9 s)
- **Screen:** Type "Dhaka Fabrics" in `Search`.
- **On-screen text:** Search by supplier name
- **Seen 29 Dec 2026:** the list filters by itself while typing.
- **EN:** In Search, write the supplier's name. Here, Dhaka Fabrics. Now you see only their bills.
- **BN:** Search-এ সাপ্লায়ারের নাম লিখুন। এখানে Dhaka Fabrics। এখন শুধু তাদের বিলগুলোই দেখা যাচ্ছে।

### D5-S03. Older bills (about 9 s)
- **Screen:** Point at `From`, then `To`.
- **On-screen text:** Older bill? Change From
- **Seen 29 Dec 2026:** the dates start at one month back until today.
- **EN:** The list shows only the last month at first. If you have older bills, set From to an earlier date.
- **BN:** শুরুতে শুধু গত এক মাসের বিল দেখা যায়। আরও পুরোনো বিল থাকলে From-এ আগের একটা তারিখ দিন।

### D5-S04. What is left (about 12 s)
- **Screen:** Point at `Status` on the 16000 bill, then its `Due Amount`.
- **On-screen text:** Due Amount = what you still owe
- **EN:** Look at the Status. Unpaid means there's still money to pay, even if you've paid a part. The Due Amount is what's left. Here, six thousand.
- **BN:** Status দেখুন। Unpaid মানে এখনো টাকা বাকি, কিছুটা দিয়ে থাকলেও। আর Due Amount মানে কত বাকি আছে। এখানে ছয় হাজার।

### D5-S05. More than one bill (about 8 s)
- **Screen:** Move down the `Due Amount` column.
- **On-screen text:** Several bills? Add them up
- **EN:** If a supplier has several unpaid bills, add up the Due Amounts. That's everything you owe them.
- **BN:** একই সাপ্লায়ারের কয়েকটা বিল বাকি থাকলে Due Amount-গুলো যোগ করুন। সেটাই তাদের মোট পাওনা।

### D5-S06. Check one bill (about 12 s)
- **Screen:** Three dots on the 16000 bill, `Payment`. Point at `Total Amount`, `Already Paid`, `Balance Due`. Close with the x; nothing is sent.
- **On-screen text:** Total · Paid · Left
- **EN:** To check one bill, click the three dots, then Payment. You see the total, how much you've already paid, and the Balance Due. If you only came to look, close it.
- **BN:** একটা বিল মিলিয়ে দেখতে তিনটা ডটে ক্লিক করে Payment বেছে নিন। মোট কত, এ পর্যন্ত কত দিয়েছেন, আর Balance Due, সব দেখতে পাবেন। শুধু দেখতে এলে বন্ধ করে দিন।

### D5-S07. Before you pay (about 9 s)
- **Screen:** The list again. Rest on the `Due Amount` of the 16000 bill.
- **On-screen text:** Check first, then pay
- **EN:** Before you pay, match this with your supplier's own book. Then neither of you will have any doubt.
- **BN:** টাকা দেওয়ার আগে সাপ্লায়ারের খাতার সাথে একবার মিলিয়ে নিন। তাহলে কারও মনে কোনো সন্দেহ থাকবে না।
