# Series F: More tools

Format, demo data and the meaning of **[check]**: see the top of [a-get-started.md](a-get-started.md).

## F1. Print a cheque

**Goal:** fill in a cheque for Dhaka Fabrics, 6,000 taka, and get the PDF to print on a real cheque leaf. **Start:**
logged in, Dashboard open. Nothing is saved on the site in this video.

**Seen 30 Dec 2026:** the page shows a preview of the cheque on a computer but not at phone width, so the voice does not
mention it, and both videos open the downloaded PDF instead. The PDF holds only the date, name, words and amount: no
bank name, no lines, no signature. The date box starts on today's date. Pressing `Generate Cheque` with an empty box
opens a browser warning, so all boxes are filled first.

### F1-S01. Hook (about 11 s)
- **Screen:** Dashboard. Then `Master Data`, `Cheque Print`.
- **On-screen text:** Print it, don't write it
- **EN:** One small mistake while writing a cheque, and the whole leaf is wasted. Let's print it instead. Open Master Data, then Cheque Print.
- **BN:** হাতে চেক লিখতে গিয়ে ছোট্ট একটা ভুল, আর পুরো পাতাটাই নষ্ট। তার চেয়ে প্রিন্ট করে নিন। Master Data খুলে Cheque Print-এ যান।

### F1-S02. Who gets it (about 7 s)
- **Screen:** Type Dhaka Fabrics in `Pay To`.
- **On-screen text:** Pay To = who gets the money
- **EN:** In Pay To, write the name of the person or business you're paying. Here, Dhaka Fabrics.
- **BN:** Pay To-তে লিখুন যাকে টাকা দেবেন, তার বা তার প্রতিষ্ঠানের নাম। এখানে Dhaka Fabrics।

### F1-S03. Date and amount (about 9 s)
- **Screen:** Point at `Date`. Type 6000 in `Amount`.
- **On-screen text:** Date and amount
- **EN:** The Date is already today's. You can change it if you need to. Then write the Amount: six thousand taka.
- **BN:** Date-এ আজকের তারিখ দেওয়াই আছে। দরকার হলে বদলে নিন। তারপর Amount-এ টাকার পরিমাণ লিখুন, ছয় হাজার টাকা।

### F1-S04. The words (about 8 s)
- **Screen:** Point at `AMOUNT IN WORDS`, "Six Thousand Taka Only".
- **On-screen text:** The words write themselves
- **EN:** You don't have to write the amount in words. OLO Invoicer does it for you. Just read it once to check.
- **BN:** টাকার পরিমাণ কথায় আপনাকে লিখতে হবে না। OLO Invoicer নিজেই লিখে দেয়। শুধু একবার পড়ে মিলিয়ে নিন।

### F1-S05. Make the cheque (about 7 s)
- **Screen:** Click `Generate Cheque`. Point at `Download PDF/Print` when it appears.
- **On-screen text:** Generate Cheque
- **EN:** Now click Generate Cheque. Your cheque is ready, and the Download button appears.
- **BN:** এবার Generate Cheque-এ ক্লিক করুন। চেক তৈরি, আর Download বাটনটাও চলে এসেছে।

### F1-S06. Printer settings (about 13 s)
- **Screen:** Click `here`. In the guide, scroll to step 2 (paper size), then step 3 (scale). Close it with the x.
- **On-screen text:** Envelope DL · Fit to paper
- **EN:** Before you print, click here to see the printer settings. For paper size, choose Envelope DL. For scale, choose Fit to paper. Then close the guide.
- **BN:** প্রিন্ট করার আগে here-এ ক্লিক করে প্রিন্টারের সেটিং দেখে নিন। কাগজের সাইজ দিন Envelope DL। আর স্কেলে দিন Fit to paper। তারপর গাইডটা বন্ধ করুন।

### F1-S07. The PDF (about 12 s)
- **Screen:** Click `Download PDF/Print`. The PDF opens in a new tab and stays up. Point at the date, the name, the words, the amount.
- **On-screen text:** Only the writing is printed
- **EN:** Click Download and open the PDF. It has the date, the name, the amount in words and in numbers. The rest is blank, because it goes on your own bank's cheque leaf.
- **BN:** Download-এ ক্লিক করে পিডিএফটা খুলুন। এতে আছে তারিখ, নাম, কথায় আর অঙ্কে টাকার পরিমাণ। বাকিটা ফাঁকা, কারণ এটা ছাপা হবে আপনার নিজের ব্যাংকের চেকের পাতায়।

### F1-S08. Test first (about 11 s)
- **Screen:** The PDF stays open until "the real leaf", then back to the page, resting on `Download PDF/Print`.
- **On-screen text:** Plain paper first, then the cheque
- **EN:** Print it on plain paper first, and hold it against your cheque. If everything lines up, put in the real leaf, print, and sign it.
- **BN:** আগে সাদা কাগজে প্রিন্ট করে চেকের সাথে মিলিয়ে দেখুন। সব জায়গামতো বসলে আসল পাতাটা দিয়ে প্রিন্ট করুন, তারপর সই করুন।

## F2. Take orders online

**Goal:** make an order page for Cotton Shirt, see a customer order from it, and find that order in OLO Invoicer.
**Start:** logged in, Dashboard open. Recording makes a public page and one order in each account.

**Seen 30 Dec 2026, nothing saved:** in `Items`, each item without a page has a `Create Landing Page` button (an icon, no
words). It opens "Select a Landing Page Theme": two categories, BEAUTY (design "Beauty") and GADGET (design "Watch").
The button goes away once the item has a page, so each item can be used for one take only. `Invoice` > `Online Order` is
empty; its columns are Name, Amount, QTY, Mobile, and an eye that opens "Order Details" (read from the site's code).
The order form is known only from the design's picture: name, mobile, email, district, thana, postal code, street
address, a terms box that is already ticked, and `Place Order Now`.

**On hold, 30 Dec 2026:** the approved test page (Test Item, design "Watch", dotbddev) was refused by the site: "Domain
required. Please configure domain in settings." Nothing was made and no order was placed. No tab in Settings has a domain
field.

**[check]** with one test page and one test order: where the page's link is shown, whether the page shows the item's own
name, photo and price, what happens after ordering, and whether the order changes the stock or makes an invoice.

### F2-S01. Hook (about 12 s)
- **Screen:** Dashboard. Then `Master Data`, `Items`.
- **On-screen text:** One page, orders day and night
- **EN:** Taking orders in the inbox all day, writing down every address by hand? Give your product its own order page instead. Open Master Data, then Items.
- **BN:** সারাদিন ইনবক্সে অর্ডার নিচ্ছেন, আর একটা একটা করে ঠিকানা লিখছেন? তার চেয়ে আপনার পণ্যের একটা অর্ডার পেজ বানিয়ে নিন। Master Data খুলে Items-এ যান।

### F2-S02. The button (about 8 s)
- **Screen:** Point at Cotton Shirt, then click its `Create Landing Page` icon.
- **On-screen text:** Create Landing Page
- **EN:** Find the product you want to sell. Here, Cotton Shirt. At the end of its row, click this Landing Page button.
- **BN:** যে পণ্যটা বেচতে চান সেটা খুঁজে নিন। এখানে Cotton Shirt। ওই লাইনের শেষে এই Landing Page বাটনে ক্লিক করুন।

### F2-S03. Pick a design (about 9 s)
- **Screen:** Point at `Category`, choose one, click the design. **[check]** which design suits a shirt.
- **On-screen text:** Pick a design
- **EN:** Choose a Category, and the designs for it appear below. Click the design you like.
- **BN:** একটা Category বেছে নিন, নিচে তার ডিজাইনগুলো চলে আসবে। যে ডিজাইনটা ভালো লাগে সেটায় ক্লিক করুন।

### F2-S04. Create it (about 7 s)
- **Screen:** Click `Create Landing Page`. The "Success!" message shows.
- **On-screen text:** Your page is ready
- **EN:** Then click Create Landing Page. That's it, your order page is ready.
- **BN:** এরপর Create Landing Page-এ ক্লিক করুন। ব্যস, আপনার অর্ডার পেজ তৈরি।

### F2-S05. Share the link (about 9 s) **[check]**
- **Screen:** The page's link, wherever the app shows it. Open the page.
- **On-screen text:** Share the link
- **EN:** Now share the page's link on Facebook, or send it to your customers. This is what they'll see.
- **BN:** এবার পেজের লিংকটা ফেসবুকে শেয়ার করুন, বা কাস্টমারকে পাঠিয়ে দিন। তারা এই পেজটা দেখতে পাবে।

### F2-S06. The customer orders (about 11 s) **[check]**
- **Screen:** The order form, filled with invented details. Click `Place Order Now`.
- **On-screen text:** The customer fills in the address
- **EN:** The customer writes their own name, mobile number and address, then clicks Place Order. You don't have to write anything down.
- **BN:** কাস্টমার নিজেই তার নাম, মোবাইল নম্বর আর ঠিকানা লিখে Place Order-এ ক্লিক করবে। আপনাকে কিছুই লিখতে হবে না।

### F2-S07. Find the order (about 11 s) **[check]**
- **Screen:** `Invoice`, `Online Order`. Point at the order's name, amount and mobile.
- **On-screen text:** Invoice → Online Order
- **EN:** To see your orders, open Invoice, then Online Order. Here's the customer's name, the amount, and the mobile number, so you can call and confirm.
- **BN:** অর্ডার দেখতে Invoice খুলে Online Order-এ যান। এখানে কাস্টমারের নাম, টাকার পরিমাণ আর মোবাইল নম্বর আছে, তাই ফোন করে অর্ডারটা নিশ্চিত করতে পারবেন।

### F2-S08. The details (about 9 s) **[check]**
- **Screen:** Click the eye. Point at the shipping address, then the total.
- **On-screen text:** Address and total
- **EN:** Click the eye to open the order. The delivery address and the total are all here. Now pack it and send it.
- **BN:** চোখের আইকনে ক্লিক করলে পুরো অর্ডারটা খুলবে। ডেলিভারির ঠিকানা আর মোট টাকা, সব এখানে আছে। এবার প্যাক করে পাঠিয়ে দিন।

## F3. Send SMS to a group

**Goal:** write one message, then get it ready to send to every partner in the Suppliers group. **Start:** logged in,
Dashboard open, B1 done. Recording saves one message template in each account. No SMS is sent: the last scene points at
`Send Bulk SMS` and never clicks it, because the partners' numbers are invented and may belong to real people.

**Seen 30 Dec 2026, nothing saved or sent:** `Campaign` > `SMS Campaign` lists the partner groups with `Total Partner`
(Suppliers: 1 wide, 2 phone, so the voice names no number; partners without a group are under "Unknown"). `SMS Template`
opens `Settings` > `SMS`, which also shows `Current Balance` (0 tk. in both accounts). In "Add New Template" the box
writes Bangla unless `English` is ticked. The sample message is 81 characters, 1 message; a Bangla text of 84 was 2.
The paper-plane button opens "Campaign Details", which warns that a sent campaign can't be recalled.

Template name: Friday closed. Message: "Shapla Traders will be closed this Friday. Please deliver on Saturday. Thank you."

**Tested 30 Dec 2026** with one template, "Office closed", in dotbddev (it stays there): saving took more than 5 seconds
("Processing"; the site checks the text and can refuse it), then the list showed `Status` "accept" with nobody approving
it, and it could be chosen at once. Choosing it shows the full message and "This Template 1 Message count Per Partner".

### F3-S01. Hook (about 11 s)
- **Screen:** Dashboard. Then `Campaign`, `SMS Campaign`.
- **On-screen text:** One message, everyone gets it
- **EN:** Shop closed on Friday? Don't call everyone one by one. Send one SMS to the whole group. Open Campaign, then SMS Campaign.
- **BN:** শুক্রবার দোকান বন্ধ? একজন একজন করে সবাইকে ফোন করার দরকার নেই। পুরো গ্রুপকে একবারে এসএমএস পাঠান। Campaign খুলে SMS Campaign-এ যান।

### F3-S02. Your groups (about 9 s)
- **Screen:** Point at Suppliers, then its `Total Partner`.
- **On-screen text:** Your partner groups
- **EN:** Here are the groups you made for your partners, like Suppliers. Total Partner shows how many people are in each one.
- **BN:** পার্টনারদের জন্য যে গ্রুপগুলো বানিয়েছেন, সেগুলো এখানে আছে, যেমন Suppliers। কোন গ্রুপে কতজন আছে, তা দেখায় Total Partner।

### F3-S03. Start a message (about 7 s)
- **Screen:** Click `SMS Template`. On the SMS page, click `Add Template`.
- **On-screen text:** First, write the message
- **EN:** First, write the message. Click SMS Template, then Add Template.
- **BN:** আগে মেসেজটা লিখে নিন। SMS Template-এ ক্লিক করুন, তারপর Add Template-এ।

### F3-S04. Write it (about 12 s)
- **Screen:** Type the `Template Name`. Tick `English`. Type the message.
- **On-screen text:** Bangla or English
- **EN:** Give it a name, so you can find it later. You can write in Bangla. For English, tick this box. Then write your message.
- **BN:** একটা নাম দিন, যাতে পরে সহজে খুঁজে পান। বাংলায় লিখতে পারবেন। আর English-এ লিখতে চাইলে এই ঘরে টিক দিন। তারপর মেসেজটা লিখুন।

### F3-S05. Keep it short (about 10 s)
- **Screen:** Point at the count, "81 Characters 1 Message(s)". Click `Save Template`.
- **On-screen text:** Long text = more than one SMS
- **EN:** Look at the count below. If the text is long, it's counted as more than one message, so keep it short. Then click Save Template.
- **BN:** নিচের হিসাবটা দেখুন। লেখা বড় হলে একটার বেশি মেসেজ ধরা হয়, তাই ছোট রাখুন। তারপর Save Template-এ ক্লিক করুন।

### F3-S06. Ready to use (about 9 s)
- **Screen:** The template in the list (the wait is cut). Point at its `Status`, "accept".
- **On-screen text:** Status: accept = ready
- **EN:** OLO Invoicer takes a moment to check your message, then adds it to this list. When the Status says accept, it's ready to send.
- **BN:** OLO Invoicer একটু সময় নিয়ে মেসেজটা দেখে, তারপর এই তালিকায় যোগ করে। Status-এ accept লেখা থাকলে বুঝবেন, মেসেজটা পাঠানোর জন্য তৈরি।

### F3-S07. Pick group and message (about 12 s)
- **Screen:** `Campaign`, `SMS Campaign`. Click the paper plane beside Suppliers. In `Select Template`, choose Friday closed. The full message shows below.
- **On-screen text:** Pick the group, pick the message
- **EN:** Go back to SMS Campaign and click the send icon beside the group. Then, under Select Template, choose your message. The full text appears below, so you can read it again.
- **BN:** আবার SMS Campaign-এ গিয়ে গ্রুপের পাশে পাঠানোর আইকনে ক্লিক করুন। তারপর Select Template থেকে আপনার মেসেজটা বেছে নিন। পুরো লেখাটা নিচে চলে আসবে, আরেকবার পড়ে নিতে পারবেন।

### F3-S08. Check, then send (about 12 s)
- **Screen:** Point at the group's name, then rest on `Send Bulk SMS`. Never click it.
- **On-screen text:** A sent SMS can't be taken back
- **EN:** Check the group once more, because a sent SMS can't be taken back. If you have SMS balance, click Send Bulk SMS, and it goes to everyone in the group.
- **BN:** গ্রুপটা আরেকবার মিলিয়ে নিন, কারণ এসএমএস একবার গেলে আর ফেরানো যায় না। এসএমএস ব্যালেন্স থাকলে Send Bulk SMS-এ ক্লিক করুন, গ্রুপের সবার কাছে চলে যাবে।
