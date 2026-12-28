# Odoo 20: AI and agents (Series B)

Scene format the engine reads: `## <VIDEO>. Title`, `### <VIDEO>-S01. Title (about N s)`,
then one `- **EN:** ...` line per language in project.json. Other lines are notes for you.

Facts are sourced in [../RESEARCH.md](../RESEARCH.md). A `**[check]**` note under a scene means that
sentence rests on a partner write-up or on a doc page that is still thin; confirm it or cut it, and
the scene still works without it.

Audience: the admin or power user who has to decide whether to switch AI on, and then make it safe.
The series is deliberately cost-first: B1 is about the bill, because every feature in B2 to B4 spends
credits, and a viewer who meets that fact in video four has already been misled.

Two kinds of footage:

- **Screen:** the Odoo web client, driven by `videos.js`.
- **Capture:** a terminal, a config file or a diagram, recorded by hand and cut in. B4 is mostly this.

Recording needs a database with IAP credits on it. Without them the AI features refuse, so there is
nothing to film — budget the credits before booking the recording day.

## B1. AI in Odoo 20: credits before features

**Goal:** the viewer can decide whether to switch AI on, with the cost understood first.
**Length:** about 3:10. **Start state:** administrator, AI app installed, some credits on the database.

### B1-S01. Hook (about 14 s)
- **Screen:** The AI app, still.
- **On-screen text:** The feature is easy. The bill is the part to understand.
- **EN:** Odoo 20's AI is the headline of the release, and switching it on takes about a minute. I'm going to spend this whole video on what it costs instead, because that's the part that surprises people.
- **BN:** Odoo 20-এর AI এই রিলিজের সবচেয়ে বড় খবর, আর চালু করতে লাগে মিনিটখানেক। তবু পুরো ভিডিওটা খরচ নিয়েই বলব, কারণ এই জায়গাটাতেই মানুষ অবাক হয়।

### B1-S02. What the AI can now do (about 26 s)
- **Screen:** Open an agent, hover its skills list. Do not run anything yet.
- **On-screen text:** It writes to your database
- **EN:** First, what you're buying. In older versions the AI answered questions. In Odoo 20 it acts: an agent can create records, update records, generate images, search the web and send files. That's a real difference in kind, and it's why the rest of this series is careful.
- **BN:** প্রথমে, আপনি কী কিনছেন। আগের ভার্সনে AI প্রশ্নের উত্তর দিত। Odoo 20-এ এটা কাজ করে: একটা agent রেকর্ড তৈরি করতে পারে, রেকর্ড আপডেট করতে পারে, ছবি বানাতে পারে, ওয়েবে খুঁজতে পারে, আর ফাইল পাঠাতে পারে। এটা ধরনেই আলাদা, আর এজন্যই এই সিরিজের বাকি অংশটা সাবধানে এগোয়।

### B1-S03. Every bit of it spends credits (about 24 s)
- **Screen:** Point at the credits indicator, then at an AI feature.
- **On-screen text:** No plan includes AI credits
- **EN:** Now the cost. Odoo's AI sends its requests through In-App Purchase, so every AI feature spends IAP credits, and no subscription plan includes any. Not Standard, not Custom. Credits are a separate purchase, they're consumed per use, and they run down.
- **BN:** এবার খরচ। Odoo-র AI তার অনুরোধগুলো In-App Purchase দিয়ে পাঠায়, তাই প্রতিটা AI ফিচার IAP credit খরচ করে, আর কোনো প্ল্যানেই এই credit দেওয়া থাকে না। Standard-এও না, Custom-এও না। Credit আলাদা কিনতে হয়, ব্যবহারের সাথে খরচ হয়, আর কমতে থাকে।

### B1-S04. Installing the AI app can change your plan (about 20 s)
- **Screen:** The Apps list, the AI app's card.
- **On-screen text:** Standard plan → upsell to Custom
- **EN:** One thing to know before you click Install. On the Standard pricing plan, installing the AI app triggers an upsell to the Custom plan. So this isn't only a credits decision, it can be a subscription decision. Find out which plan you're on first.
- **BN:** Install-এ ক্লিক করার আগে একটা জিনিস জেনে রাখুন। Standard pricing plan-এ AI app ইনস্টল করলে Custom plan-এ upsell চলে আসে। তাই এটা শুধু credit-এর সিদ্ধান্ত না, এটা সাবস্ক্রিপশনের সিদ্ধান্তও হতে পারে। আগে জেনে নিন আপনি কোন প্ল্যানে আছেন।

### B1-S05. The one page to watch (about 22 s)
- **Screen:** User menu, My Subscription. Point at the IAP services section.
- **On-screen text:** My Subscription → IAP services
- **EN:** Watch it from one place. Under your user menu, My Subscription shows your plan, your IAP services and your database controls together. Give somebody the job of opening this page on a schedule, because nobody notices credits draining until a feature goes quiet.
- **BN:** একটা জায়গা থেকেই নজর রাখুন। User menu-র নিচে My Subscription-এ আপনার plan, IAP service আর ডেটাবেসের নিয়ন্ত্রণ একসাথে দেখায়। নির্দিষ্ট সময় পরপর এই পেজটা খোলার দায়িত্ব কাউকে দিন, কারণ কোনো ফিচার চুপ হয়ে যাওয়ার আগে credit কমছে সেটা কেউ খেয়াল করে না।

### B1-S06. What happens at zero (about 20 s)
- **Screen:** Hold on the IAP services section.
- **On-screen text:** The feature stops. Your data is fine.
- **EN:** When the credits run out, the AI features stop working. Nothing breaks and nothing is lost — your records are your records. But an agent somebody built into a daily routine simply stops doing its job, quietly, which is worth knowing before you build a routine around one.
- **BN:** Credit শেষ হয়ে গেলে AI ফিচারগুলো কাজ করা বন্ধ করে দেয়। কিছু ভাঙে না, কিছু হারায় না — আপনার রেকর্ড আপনারই থাকে। কিন্তু কেউ যদি কোনো agent-কে প্রতিদিনের কাজে বসিয়ে রাখে, সেটা চুপচাপ কাজ বন্ধ করে দেবে। কোনো রুটিন বানানোর আগে এটা জানা দরকার।

> **[check]** confirm what the interface actually shows at zero credits before narrating "quietly".

### B1-S07. Keeping the spend predictable (about 28 s)
- **Screen:** Back on an agent, point at its skills.
- **On-screen text:** One agent · read-only skills · a capped top-up
- **EN:** Four rules that keep this sane. Start with one agent for one job, not a department of them. Give it read-only skills until it has earned the right to write. Buy a capped amount of credits as an experiment you can afford, not as a forecast. And write down what it cost you after two weeks, because that number is the only honest basis for the next decision.
- **BN:** চারটা নিয়ম মানলে এটা নিয়ন্ত্রণে থাকে। একটা কাজের জন্য একটা agent দিয়ে শুরু করুন, একগাদা না। লেখার অধিকার অর্জন করার আগে পর্যন্ত শুধু read-only skill দিন। পূর্বাভাস হিসেবে না, বরং যতটা খরচ করতে পারবেন ততটুকু credit কিনুন। আর দুই সপ্তাহ পরে খরচটা লিখে রাখুন, কারণ পরের সিদ্ধান্তের একমাত্র সৎ ভিত্তি ওই সংখ্যাটাই।

### B1-S08. Where the conversations go (about 24 s)
- **Screen:** An AI conversation window; click its header and choose Open in Discuss.
- **On-screen text:** Kept 30 days · opens in Discuss
- **EN:** One more thing your policy people will ask. AI conversations are stored for up to thirty days after the last message, and you can open any of them in the Discuss app from the conversation header. So these chats are records in your database, not something that disappears when the window closes. Decide now who may read them.
- **BN:** আপনার policy-র লোকেরা আরেকটা জিনিস জিজ্ঞেস করবে। AI-এর কথাবার্তা শেষ message-এর পর ত্রিশ দিন পর্যন্ত জমা থাকে, আর conversation-এর header থেকে যেকোনোটা Discuss app-এ খুলতে পারবেন। মানে এই চ্যাটগুলো আপনার ডেটাবেসের রেকর্ড, উইন্ডো বন্ধ করলেই মিলিয়ে যায় না। কে এগুলো পড়তে পারবে, সেটা এখনই ঠিক করুন।

### B1-S09. Wrap (about 12 s)
- **Screen:** Hold on the AI app.
- **On-screen text:** Next: build one
- **EN:** That's the bill. Next video: building an agent that does one useful job.
- **BN:** এই হলো খরচের হিসাব। পরের ভিডিওতে: একটা কাজের agent বানানো।

---

## B2. Your first AI agent

**Goal:** the viewer can build, source and test an agent without giving it write access by accident.
**Length:** about 4:25. **Start state:** AI app installed, credits available, a PDF or a Knowledge
article ready to use as a source.

### B2-S01. Hook (about 14 s)
- **Screen:** The AI app's agent list.
- **On-screen text:** One job, one agent
- **EN:** We're going to build one agent, for one job, and keep it read-only. Everything here is a field on a form — there's no code in this video.
- **BN:** আমরা একটা agent বানাব, একটা কাজের জন্য, আর সেটা read-only রাখব। এখানে সব কিছুই একটা form-এর field — এই ভিডিওতে কোনো কোড নেই।

### B2-S02. Agents versus the chat you already had (about 24 s)
- **Screen:** Open a plain AI chat, then the agent list beside it.
- **On-screen text:** A chat answers. An agent is configured.
- **EN:** First, the difference. The chat answers whatever you ask, every time, from scratch. An agent is a saved configuration: a prompt that says what it's for, skills that say what it may do, and sources that say what it's allowed to know. You build it once and your colleagues use it.
- **BN:** প্রথমে পার্থক্যটা। Chat যা জিজ্ঞেস করবেন তারই উত্তর দেয়, প্রতিবার একেবারে শুরু থেকে। আর agent হলো সেভ করা একটা কনফিগারেশন: একটা prompt বলে এটা কী কাজের, skill বলে এটা কী করতে পারবে, আর source বলে এটা কী জানার অনুমতি পেয়েছে। একবার বানাবেন, আপনার সহকর্মীরা ব্যবহার করবে।

### B2-S03. Open the AI app and click New (about 20 s)
- **Screen:** The AI app, click New, land on the empty agent form.
- **On-screen text:** AI app → New
- **EN:** It's where you'd expect. Go to the AI app and click New. That's the whole path — agents aren't buried in Settings or behind developer mode, which tells you something about who Odoo expects to build them.
- **BN:** যেখানে আশা করবেন, সেখানেই আছে। AI app-এ যান আর New-তে ক্লিক করুন। এটাই পুরো পথ — agent কোনো Settings-এর নিচে বা developer mode-এর পেছনে লুকানো না, আর এতেই বোঝা যায় Odoo কাদের দিয়ে এগুলো বানানোর কথা ভাবছে।

### B2-S04. Name it and tell it what it is (about 28 s)
- **Screen:** Fill Agent Name and Description, then write a short System Prompt.
- **On-screen text:** System Prompt = the job description
- **EN:** Give it an Agent Name and a short Description so your colleagues know which one to pick. Then the System Prompt, which is the important field: this is the agent's job description, its role and its responsibilities. Be specific and be narrow. "Answer questions about our delivery policy from the handbook" beats "be a helpful assistant" every single time.
- **BN:** একটা Agent Name আর ছোট একটা Description দিন, যাতে সহকর্মীরা বুঝতে পারে কোনটা বেছে নিতে হবে। তারপর System Prompt, আর এই field-টাই গুরুত্বপূর্ণ: এটা agent-এর কাজের বর্ণনা, তার ভূমিকা আর দায়িত্ব। নির্দিষ্ট করে লিখুন, আর সীমা টেনে দিন। "handbook দেখে আমাদের delivery policy-র প্রশ্নের উত্তর দাও" — এটা "একজন সহায়ক সহকারী হও"-এর চেয়ে প্রতিবারই ভালো।

### B2-S05. Response Style (about 22 s)
- **Screen:** Open the Response Style dropdown and show the four choices.
- **On-screen text:** Standard · Nuanced · Snappy & Creative · Slow & Rigorous
- **EN:** Response Style has four settings: Standard, Nuanced, Snappy and Creative, or Slow and Rigorous. Pick by the job, not by taste. Anything that touches policy, money or a customer promise wants Slow and Rigorous, and you'll feel the difference in the answers.
- **BN:** Response Style-এ চারটা সেটিং: Standard, Nuanced, Snappy and Creative, আর Slow and Rigorous। পছন্দ দেখে না, কাজ দেখে বাছুন। যেখানে policy, টাকা বা ক্রেতাকে দেওয়া কথা জড়িত, সেখানে Slow and Rigorous চাইবেন, আর উত্তরে পার্থক্যটা টের পাবেন।

### B2-S06. Skills are what let it act (about 30 s)
- **Screen:** Open the Skills field and show the list. Add Information retrieval only.
- **On-screen text:** No skills = it can only talk
- **EN:** Skills are the part that matters for safety. A skill is a bundle of instructions and tools — the things the agent can actually do in Odoo. The preconfigured ones are View Builder, Information retrieval, Update Records, Create Records, Generate Images, Web Search, Website Builder, and with CRM installed, Create Leads. Pick Information retrieval and nothing else, and your agent can answer but cannot change a thing. An agent with no skills at all can only provide information. That is the safe place to start.
- **BN:** নিরাপত্তার দিক থেকে Skills-ই আসল জায়গা। একটা skill হলো instruction আর tool-এর একটা গুচ্ছ — Odoo-তে agent আসলে যা যা করতে পারবে। আগে থেকে বানানো skill হলো View Builder, Information retrieval, Update Records, Create Records, Generate Images, Web Search, Website Builder, আর CRM ইনস্টল থাকলে Create Leads। শুধু Information retrieval বেছে নিন, আর কিছু না — তাহলে আপনার agent উত্তর দিতে পারবে কিন্তু কিছু বদলাতে পারবে না। আর কোনো skill না দিলে agent শুধু তথ্য দিতে পারে। শুরু করার নিরাপদ জায়গা এটাই।

### B2-S07. Sources: what it is allowed to know (about 30 s)
- **Screen:** Sources tab, Add a source, Upload a File. Show Status going Processing then Indexed,
  then slide Active on.
- **On-screen text:** Processing → Indexed → Active
- **EN:** Now the Sources tab, which is where your agent gets its facts. Click Add a source and you can upload a file, add links one URL per line, or pull from the Documents app or a Knowledge article. PDFs work. Watch the Status field: it goes from Processing to Indexed, and until it says Indexed the content isn't available. Then slide Active on. A source that's indexed but not active does nothing, and that's an easy five minutes to lose.
- **BN:** এবার Sources tab, যেখান থেকে আপনার agent তার তথ্য পায়। Add a source-এ ক্লিক করে ফাইল আপলোড করতে পারেন, প্রতি লাইনে একটা করে link দিতে পারেন, বা Documents app বা Knowledge-এর article থেকে নিতে পারেন। PDF চলে। Status field-এ নজর রাখুন: এটা Processing থেকে Indexed-এ যায়, আর Indexed না দেখানো পর্যন্ত content পাওয়া যায় না। তারপর Active টগলটা চালু করুন। Indexed কিন্তু active না — এমন source কিছুই করে না, আর এভাবে সহজেই পাঁচ মিনিট নষ্ট হয়।

### B2-S08. Restrict to Sources (about 22 s)
- **Screen:** Tick Restrict to Sources on the agent form.
- **On-screen text:** Answer from the handbook, or not at all
- **EN:** One checkbox makes this agent trustworthy: Restrict to Sources. Tick it and the agent only responds based on the resources you gave it. For anything where a confident wrong answer is worse than no answer — policy, pricing, safety, anything a customer will quote back at you — tick this.
- **BN:** একটা checkbox এই agent-কে ভরসার যোগ্য করে তোলে: Restrict to Sources। টিক দিলে agent শুধু আপনার দেওয়া resource থেকেই উত্তর দেয়। যেখানে আত্মবিশ্বাসের সাথে ভুল উত্তর দেওয়ার চেয়ে উত্তর না দেওয়াই ভালো — policy, দাম, নিরাপত্তা, বা ক্রেতা যা পরে উদ্ধৃত করবে — সেখানে এটা টিক দিন।

### B2-S09. Test it before anybody else sees it (about 24 s)
- **Screen:** Click Test, ask a question the source answers, then one it doesn't.
- **On-screen text:** Ask it something it should refuse
- **EN:** There's a Test button that opens a conversation window right on the form. Ask it something your source genuinely answers. Then — and this is the part people skip — ask it something your source doesn't cover, and check that it says so instead of inventing. That second question is your actual test.
- **BN:** Form-এর উপরেই একটা Test বোতাম আছে, যেটা একটা conversation উইন্ডো খুলে দেয়। আপনার source-এ সত্যিই যার উত্তর আছে, সেটা জিজ্ঞেস করুন। তারপর — আর এই অংশটাই মানুষ বাদ দেয় — এমন কিছু জিজ্ঞেস করুন যা আপনার source-এ নেই, আর দেখুন সে বানিয়ে বলছে নাকি "জানি না" বলছে। আসল পরীক্ষা ওই দ্বিতীয় প্রশ্নটাই।

### B2-S10. When the source changes (about 18 s)
- **Screen:** Sources tab, click Reprocess on a source.
- **On-screen text:** Reprocess after every edit
- **EN:** Last thing. When you update that handbook, the agent doesn't notice. Go back to the Sources tab and hit Reprocess, or it will keep answering from the old version indefinitely. Put that in whatever process owns the document.
- **BN:** শেষ কথা। আপনি যখন ওই handbook আপডেট করবেন, agent সেটা টের পায় না। Sources tab-এ ফিরে গিয়ে Reprocess চাপুন, নাহলে সে অনির্দিষ্টকাল পুরনো ভার্সন থেকেই উত্তর দিয়ে যাবে। যে প্রক্রিয়ায় ডকুমেন্টটা দেখা হয়, সেখানেই এটা লিখে রাখুন।

### B2-S11. Wrap (about 14 s)
- **Screen:** The finished agent form.
- **On-screen text:** Next: letting it write
- **EN:** That's a working, read-only agent. Next video is the one where we let an agent change records, and that needs more care.
- **BN:** এই হলো একটা কাজ করা, read-only agent। পরের ভিডিওতে agent-কে রেকর্ড বদলানোর অনুমতি দেব, আর সেখানে আরও সাবধান হতে হবে।

---

## B3. Agents that run themselves

**Goal:** the viewer understands who actually performs a write, and does not switch on an unattended
agent without guard rails. **Length:** about 3:45. **Start state:** developer mode on, an agent from
B2, and Settings > Technical > Server Actions reachable.

### B3-S01. Hook (about 14 s)
- **Screen:** A record changing on screen with no cursor on it.
- **On-screen text:** Nobody clicked that
- **EN:** This is the video where the agent changes your data, and does it when nobody's watching. It works. The question is what stops it when it's wrong.
- **BN:** এই ভিডিওতে agent আপনার ডেটা বদলাবে, আর সেটা করবে যখন কেউ দেখছে না। কাজটা হয়। প্রশ্ন হলো, ভুল করলে তাকে থামাবে কী।

### B3-S02. From asked to scheduled (about 24 s)
- **Screen:** The agent form, then a scheduled action record.
- **On-screen text:** Triggered by a scheduled action
- **EN:** Two things are new in Odoo 20. Agents can be triggered by scheduled actions, so they run on a timetable instead of waiting to be asked. And agents can update themselves. Put those together and you have software that acts on your database overnight, which is either very useful or the thing you'll be explaining on Monday.
- **BN:** Odoo 20-এ দুইটা জিনিস নতুন। Agent-কে scheduled action দিয়ে চালু করা যায়, তাই কেউ জিজ্ঞেস করার অপেক্ষায় না থেকে সে সময়মতো নিজেই চলে। আর agent নিজেকে আপডেট করতে পারে। দুইটা একসাথে করলে পাবেন এমন একটা সফটওয়্যার, যা রাতের বেলা আপনার ডেটাবেসে কাজ করে — এটা হয় খুব কাজের, নয়তো সোমবার সকালে আপনাকে যা নিয়ে কথা বলতে হবে।

> **[check]** the release notes say agents can self-update and be triggered by scheduled actions, but
> the 20.0 AI docs do not cover either. Film the real trigger setup before narrating the specifics.

### B3-S03. Who actually writes (about 30 s)
- **Capture:** a two-box diagram: AI server action on the left, tool on the right, arrow labelled
  "chooses".
- **On-screen text:** The AI picks. The tool writes.
- **EN:** Here's the model, and it's worth getting straight. There are two pieces. The AI server action is the manager: it reads the record and the context, interprets your prompt, and chooses a tool and the arguments to call it with. It doesn't apply any business rules and it doesn't change records itself. The tool is the worker: it holds the logic and it does the writing. So the AI decides, and your Python executes.
- **BN:** এবার গঠনটা, আর এটা পরিষ্কার করে বোঝা দরকার। দুইটা অংশ আছে। AI server action হলো manager: সে record আর context পড়ে, আপনার prompt বোঝে, আর কোন tool কোন argument দিয়ে ডাকবে সেটা বেছে নেয়। সে কোনো business rule মেনে চলে না, নিজে record বদলায়ও না। আর tool হলো worker: logic তার কাছে, আর লেখার কাজটা সে-ই করে। মানে AI সিদ্ধান্ত নেয়, আর আপনার Python কাজটা করে।

### B3-S04. A tool is a server action (about 30 s)
- **Screen:** Settings, Technical, Server Actions. Open one, show the Usage tab, Use in AI, and the
  AI Schema rows.
- **On-screen text:** Usage tab → Use in AI → AI Schema
- **EN:** A tool isn't a new kind of object. It's a standard server action on the model, with Use in AI turned on in its Usage tab — usually an Execute Code action, so the body is plain Python. Then in the Usage tab you declare each argument under AI Schema, and the Name column there has to match the variable name in your Python exactly. The AI can only pass arguments you've declared, so that schema is also a limit on what it can reach.
- **BN:** Tool কোনো নতুন ধরনের জিনিস না। এটা ওই model-এর একটা সাধারণ server action, যার Usage tab-এ Use in AI চালু করা — সাধারণত একটা Execute Code action, তাই ভেতরে সাধারণ Python-ই থাকে। তারপর Usage tab-এ AI Schema-র নিচে প্রতিটা argument ঘোষণা করবেন, আর ওখানকার Name কলামটা আপনার Python-এর variable-এর নামের সাথে হুবহু মিলতে হবে। AI শুধু আপনার ঘোষণা করা argument-ই পাঠাতে পারে, তাই ওই schema-টাও তার সীমা বেঁধে দেয়।

### B3-S05. The warning that actually matters (about 28 s)
- **Screen:** Hold on the tool's Python code.
- **On-screen text:** The tool runs unconditionally
- **EN:** Now the sentence to take away from this whole series. Once the AI has selected a tool, that tool runs — unconditionally — unless its own code stops it. The manager checks nothing. So every rule you care about has to be written in the tool's Python: the limits, the states it refuses, the fields it won't touch. A condition you didn't implement is a condition that isn't applied.
- **BN:** এবার পুরো সিরিজ থেকে যে বাক্যটা মনে রাখবেন। AI একবার কোনো tool বেছে নিলে, সেই tool চলে — কোনো শর্ত ছাড়াই — যদি না তার নিজের কোড তাকে থামায়। Manager কিছুই যাচাই করে না। তাই আপনার যে নিয়মগুলো দরকার, সব tool-এর Python-এ লিখতে হবে: সীমা, কোন অবস্থায় সে কাজ করবে না, কোন field-এ হাত দেবে না। আপনি যে শর্ত লেখেননি, সেই শর্ত প্রয়োগও হবে না।

### B3-S06. Write the refusal first (about 28 s)
- **Capture:** the tool's code, with a guard clause at the top highlighted.
- **On-screen text:** Guard clause before logic
- **EN:** So write tools backwards. Start with what it must refuse — wrong state, missing values, amounts over a threshold, records belonging to somebody else — and return early. Then write the useful part underneath. A tool whose first ten lines are refusals is a tool you can leave running overnight. One that starts with a write is not.
- **BN:** তাই tool উল্টো দিক থেকে লিখুন। শুরু করুন কী কী সে করবে না তা দিয়ে — ভুল state, না-থাকা মান, সীমার বেশি পরিমাণ, অন্য কারও রেকর্ড — আর সাথে সাথেই ফিরে আসুন। তারপর নিচে কাজের অংশটা লিখুন। যে tool-এর প্রথম দশ লাইন "না" বলার জন্য, সেটাকে সারারাত চালিয়ে রাখা যায়। আর যেটা শুরুতেই লিখতে বসে, সেটাকে যায় না।

### B3-S07. The tool-call limit (about 22 s)
- **Screen:** An agent conversation reaching a confirmation prompt.
- **On-screen text:** It stops and asks
- **EN:** There's a backstop. When an agent reaches its limit on tool calls in one run, it stops and asks you to confirm before going further. That's a loop-breaker, not a safety feature — it catches an agent that's thrashing, not an agent that's confidently doing the wrong thing once.
- **BN:** একটা শেষ রক্ষা আছে। এক দফায় tool call-এর সীমায় পৌঁছে গেলে agent থেমে যায়, আর এগোনোর আগে আপনার অনুমতি চায়। এটা loop ভাঙার ব্যবস্থা, নিরাপত্তার ব্যবস্থা না — এটা ঘুরপাক খাওয়া agent-কে ধরে, কিন্তু আত্মবিশ্বাসের সাথে একবার ভুল কাজ করা agent-কে ধরে না।

> **[check]** the release notes mention a confirmation at the tool-call limit; a partner guide names a
> setting with a default of 20. Verify the setting and the number, or say neither.

### B3-S08. Before you switch it on (about 28 s)
- **Screen:** The scheduled action record, inactive.
- **On-screen text:** Narrow model · guard clauses · a reversible job · a reviewer
- **EN:** Four things before an unattended agent touches production. One model, not your whole database. Guard clauses in every tool. A job whose mistakes you can undo — drafting beats posting, suggesting beats sending, every time. And a person who reads what it did each morning for the first fortnight. If you can't staff that fortnight, you aren't ready to schedule it.
- **BN:** কোনো তদারকিহীন agent production-এ হাত দেওয়ার আগে চারটা জিনিস। একটা model, পুরো ডেটাবেস না। প্রতিটা tool-এ guard clause। এমন একটা কাজ যার ভুল আপনি ফিরিয়ে আনতে পারবেন — draft করা post করার চেয়ে ভালো, প্রস্তাব দেওয়া পাঠিয়ে দেওয়ার চেয়ে ভালো, প্রতিবারই। আর প্রথম দুই সপ্তাহ প্রতিদিন সকালে সে কী করেছে তা পড়বে এমন একজন মানুষ। ওই দুই সপ্তাহের জন্য লোক দিতে না পারলে, আপনি এটা schedule করার জন্য প্রস্তুত না।

### B3-S09. Where to see what it did (about 20 s)
- **Screen:** A record's chatter showing the agent's change, then the scheduled action's log.
- **On-screen text:** The chatter is your audit trail
- **EN:** And you can see what it did. The agent's writes land in the record's chatter like anybody else's, so the audit trail you already read is the audit trail for this. That's the thing that makes the morning review a five-minute job instead of a project.
- **BN:** আর সে কী করেছে, সেটা আপনি দেখতে পাবেন। Agent-এর লেখাগুলো আর সবার মতোই record-এর chatter-এ জমা হয়, তাই আপনি যে audit trail এমনিতেই পড়েন, এটার জন্যও সেটাই। এজন্যই সকালের পর্যালোচনাটা একটা প্রজেক্ট না হয়ে পাঁচ মিনিটের কাজ থাকে।

### B3-S10. Wrap (about 12 s)
- **Screen:** Hold on the chatter.
- **On-screen text:** Next: your own AI, on your database
- **EN:** That's an agent that works on its own. Next: pointing your own AI tools at this database.
- **BN:** এই হলো নিজে নিজে কাজ করা agent। পরের ভিডিওতে: আপনার নিজের AI টুলকে এই ডেটাবেসের দিকে তাক করা।

---

## B4. Connect Odoo to Claude with MCP

**Goal:** the viewer can connect an MCP client, knows what it can reach, and can revoke it.
**Length:** about 4:10. **Start state:** administrator on a database you may connect to, an MCP client
installed, and a terminal. Mostly **Capture**, so this one is largely hand-recorded.

### B4-S01. Hook (about 14 s)
- **Capture:** a terminal beside the Odoo window.
- **On-screen text:** Your AI, your database, your permissions
- **EN:** The last one is my favourite. Instead of using Odoo's AI, you point your own AI tool at the database and ask it questions directly. Odoo 20 ships the server for that.
- **BN:** শেষটা আমার সবচেয়ে পছন্দের। Odoo-র AI ব্যবহার না করে, আপনি নিজের AI টুলকে ডেটাবেসের দিকে তাক করে সরাসরি প্রশ্ন করবেন। Odoo 20 সেই সার্ভারটাই সাথে দেয়।

### B4-S02. What MCP gives you (about 24 s)
- **Capture:** a diagram: client, MCP endpoint, Odoo, with the user's permissions on the arrow.
- **On-screen text:** It connects as you
- **EN:** MCP is the Model Context Protocol — a standard way for an AI client to use a system's own tools. Odoo 20 exposes your database at a slash-m-c-p endpoint. The part that matters: the client connects as a user, so it sees exactly what that user is allowed to see. Your access rights are still the boundary.
- **BN:** MCP মানে Model Context Protocol — কোনো AI ক্লায়েন্ট যাতে একটা সিস্টেমের নিজের tool ব্যবহার করতে পারে, তার একটা আদর্শ উপায়। Odoo 20 আপনার ডেটাবেসকে slash-m-c-p endpoint-এ খুলে দেয়। যে জায়গাটা গুরুত্বপূর্ণ: ক্লায়েন্ট একজন user হিসেবেই যুক্ত হয়, তাই ওই user যা দেখার অনুমতি পায়, ঠিক ততটুকুই দেখে। আপনার access right-ই এখনও সীমানা।

### B4-S03. Two ways in (about 22 s)
- **Capture:** the two routes side by side.
- **On-screen text:** OAuth (recommended) · API key
- **EN:** There are two ways to authenticate, and Odoo recommends the first. OAuth, which is for internal users and needs no key copied anywhere. Or an API key, which needs Node.js on your machine because the client talks through a helper. I'll do OAuth first, because it's the one you should reach for.
- **BN:** যুক্ত হওয়ার দুইটা উপায় আছে, আর Odoo প্রথমটাই পরামর্শ দেয়। OAuth, যেটা internal user-দের জন্য, আর যাতে কোথাও কোনো key কপি করতে হয় না। নয়তো API key, যার জন্য আপনার মেশিনে Node.js লাগবে, কারণ ক্লায়েন্ট একটা helper-এর মাধ্যমে কথা বলে। আমি আগে OAuth দেখাব, কারণ এটাই আপনার বেছে নেওয়া উচিত।

### B4-S04. OAuth: approve the client (about 28 s)
- **Screen:** Settings, Integrations section, MCP OAuth. Paste a client metadata URL on a new line,
  Save. Point at the Dynamic Client Registration checkbox without ticking it.
- **On-screen text:** Settings → Integrations → MCP OAuth
- **EN:** In Odoo, go to Settings, the Integrations section, MCP OAuth. Add your client's metadata URL on a new line and save. There's also a checkbox to allow Dynamic Client Registration, for clients that can't provide one — read the warning beside it, because it lets any application register as a client. Leave it off unless you have a specific reason.
- **BN:** Odoo-তে যান Settings, Integrations অংশ, MCP OAuth। আপনার ক্লায়েন্টের metadata URL নতুন একটা লাইনে যোগ করে save করুন। সাথে Dynamic Client Registration অনুমোদনের একটা checkbox-ও আছে, যেসব ক্লায়েন্ট metadata URL দিতে পারে না তাদের জন্য — পাশের সতর্কবার্তাটা পড়ুন, কারণ এটা যেকোনো অ্যাপ্লিকেশনকে ক্লায়েন্ট হিসেবে নিবন্ধন করতে দেয়। নির্দিষ্ট কারণ না থাকলে বন্ধই রাখুন।

### B4-S05. Add the server in your client (about 26 s)
- **Capture:** the terminal: `claude mcp add --transport http <name> <database_url>/mcp`, then
  `claude mcp list`.
- **On-screen text:** claude mcp add --transport http <name> <db_url>/mcp
- **EN:** Then on your side, one command. For Claude Code it's: claude mcp add, dash dash transport http, a name for the server, and your database URL with slash m-c-p on the end. With OAuth that's all it takes — no key in the command. Then claude mcp list to check the connection came up.
- **BN:** তারপর আপনার দিকে একটা কমান্ড। Claude Code-এর জন্য: claude mcp add, dash dash transport http, সার্ভারের একটা নাম, আর শেষে slash m-c-p দিয়ে আপনার ডেটাবেসের URL। OAuth-এ এটুকুই লাগে — কমান্ডে কোনো key নেই। তারপর claude mcp list দিয়ে দেখে নিন সংযোগটা হয়েছে কি না।

### B4-S06. Sign in and allow (about 20 s)
- **Screen:** The browser opens on the Odoo sign-in, choose a duration, click Allow.
- **On-screen text:** You choose how long
- **EN:** A browser window opens. Sign in to Odoo, choose how long the access should last, and click Allow. Pick a short duration the first time. You can always approve it again, and a connection you have to renew is a connection you'll remember you made.
- **BN:** একটা ব্রাউজার উইন্ডো খুলবে। Odoo-তে sign in করুন, অনুমতি কতদিন থাকবে বেছে নিন, আর Allow চাপুন। প্রথমবার অল্প সময় বাছুন। আবার অনুমতি দেওয়া তো যাবেই, আর যে সংযোগ নবায়ন করতে হয়, সেই সংযোগের কথা মনে থাকে।

### B4-S07. The API key route (about 28 s)
- **Screen:** User icon, My Preferences, Security tab, Create API Key. Confirm the password, name it,
  set the scope to MCP, pick an expiry.
- **On-screen text:** Scope: MCP · shown once
- **EN:** If your client can't do OAuth, use a key. User icon, My Preferences, the Security tab, Create API Key — it'll ask for your database password first. Name it, set the scope to MCP, choose an expiry. Then copy it somewhere safe, because the key is shown once and hidden after that. The client command changes to the stdio transport through npx mcp-remote, with the key in an Authorization bearer header.
- **BN:** আপনার ক্লায়েন্ট OAuth না পারলে key ব্যবহার করুন। User icon, My Preferences, Security tab, Create API Key — প্রথমে ডেটাবেসের পাসওয়ার্ড চাইবে। নাম দিন, scope-এ MCP দিন, একটা expiry বাছুন। তারপর নিরাপদ জায়গায় কপি করে রাখুন, কারণ key একবারই দেখানো হয়, এরপর আর দেখা যায় না। ক্লায়েন্টের কমান্ডটা তখন npx mcp-remote-এর মাধ্যমে stdio transport-এ বদলে যায়, আর key যায় Authorization bearer header-এ।

### B4-S08. What the client can actually touch (about 30 s)
- **Screen:** Developer mode on. Settings, Technical, Server Actions. Open a tool, Usage tab, point at
  Available in MCP and the Readonly Tool checkbox.
- **On-screen text:** Five tools by default
- **EN:** This is the scene to watch twice. By default the client gets five read-only tools: Get Fields, Get Models, Retrieve initial context, Search, and Read group. Everything else stays hidden until you expose it: developer mode, Settings, Technical, Server Actions, open the tool, Usage tab, tick Available in MCP. And note what the Readonly Tool checkbox does — it only tells the client a tool is safe to run without asking. It does not hide the tool and it does not make it read-only. Read that box's label carefully before you trust it.
- **BN:** এই দৃশ্যটা দুইবার দেখার মতো। ডিফল্টে ক্লায়েন্ট পাঁচটা read-only tool পায়: Get Fields, Get Models, Retrieve initial context, Search, আর Read group। বাকি সব লুকানো থাকে যতক্ষণ আপনি না খুলে দেন: developer mode, Settings, Technical, Server Actions, tool-টা খুলুন, Usage tab, Available in MCP-তে টিক দিন। আর Readonly Tool checkbox কী করে সেটা খেয়াল করুন — এটা শুধু ক্লায়েন্টকে জানায় যে tool-টা জিজ্ঞেস না করেই চালানো নিরাপদ। এটা tool লুকায় না, tool-কে read-only-ও বানায় না। ভরসা করার আগে ওই বাক্সের লেখাটা মন দিয়ে পড়ুন।

### B4-S09. Ask it something real (about 24 s)
- **Capture:** the client answering a question that needs two or three queries.
- **On-screen text:** Questions, not clicks
- **EN:** Now the payoff. Ask a question you'd normally build a pivot table for — which customers ordered last quarter but not this one, say. The client searches, reads and groups through those tools and answers in one go. This is the bit that makes people stop treating Odoo as screens to click through.
- **BN:** এবার লাভের অংশ। সাধারণত যে প্রশ্নের জন্য আপনি pivot table বানাতেন, সেটাই জিজ্ঞেস করুন — যেমন, কোন ক্রেতারা গত quarter-এ অর্ডার করেছিল কিন্তু এই quarter-এ করেনি। ক্লায়েন্ট ওই tool-গুলো দিয়ে search করে, পড়ে, group করে, আর একবারেই উত্তর দেয়। এই জিনিসটাই মানুষকে Odoo-কে শুধু ক্লিক করার স্ক্রিন ভাবা বন্ধ করায়।

### B4-S10. Cutting a client off (about 20 s)
- **Screen:** My Preferences, Security tab. Show the connection as a key, delete it.
- **On-screen text:** Every connection is a key you can delete
- **EN:** Know how to undo it before you do it. Every connection, OAuth or API key, shows up as a key under My Preferences, Security. Delete the key and that client is disconnected. Go and look at that list now — it's also where you'd notice a connection you don't recognise.
- **BN:** করার আগে কীভাবে বাতিল করবেন সেটা জেনে নিন। প্রতিটা সংযোগ, OAuth হোক বা API key, My Preferences-এর Security-তে একটা key হিসেবে দেখা যায়। Key মুছে দিলে ওই ক্লায়েন্ট বিচ্ছিন্ন হয়ে যায়। তালিকাটা এখনই একবার দেখে আসুন — অচেনা কোনো সংযোগ থাকলে সেটাও এখানেই চোখে পড়বে।

### B4-S11. Wrap (about 14 s)
- **Capture:** the client's answer, held still.
- **On-screen text:** That's the AI series
- **EN:** That's the AI series: what it costs, how to build one, how to let it write, and how to point your own tools at it. The developer series is where the upgrade work lives, if that's next for you.
- **BN:** এই হলো AI সিরিজ: খরচ কত, কীভাবে বানাবেন, কীভাবে লেখার অনুমতি দেবেন, আর কীভাবে নিজের টুল এর দিকে তাক করবেন। আপগ্রেডের কাজ যদি আপনার পরের ধাপ হয়, সেটা আছে ডেভেলপার সিরিজে।

---
