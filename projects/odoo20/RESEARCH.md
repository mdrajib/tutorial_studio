# Odoo 20: researched changes

Researched 2026-10-27 from the official release notes, the official 20.0 developer and app
documentation, and partner write-ups. Odoo 20 was announced at Odoo Experience in Brussels on
24 September 2026.

Every claim below is tagged:

- **[official]** stated on odoo.com (release notes or 20.0 documentation)
- **[partner]** only in partner/blog write-ups, several of which tested pre-release builds
- **[check]** must be confirmed on the live database before it is narrated

Nothing here is narrated from memory: Odoo 20 shipped after the model's training cutoff, so the
scripts are written against this file, and this file is the thing to re-verify before recording.

## Sources

- [Odoo 20 release notes](https://www.odoo.com/odoo-20-release-notes) (official)
- [External JSON-2 API, 20.0 docs](https://www.odoo.com/documentation/20.0/developer/reference/external_api.html) (official)
- [Security in Odoo, 20.0 reference](https://www.odoo.com/documentation/20.0/developer/reference/backend/security.html) (official)
- [Security, a brief introduction, 20.0 tutorial ch.4](https://www.odoo.com/documentation/20.0/developer/tutorials/server_framework_101/04_securityintro.html) (official)
- [AI MCP server docs](https://www.odoo.com/documentation/20.0/applications/productivity/ai/mcp_server.html) (official)
- [AI, 20.0 docs](https://www.odoo.com/documentation/20.0/applications/productivity/ai.html) (official)
- [AI agents, 20.0 docs](https://www.odoo.com/documentation/20.0/applications/productivity/ai/agents.html) (official)
- [AI server actions, 20.0 docs](https://www.odoo.com/documentation/20.0/applications/productivity/ai/server-actions.html) (official)
- [braintec: Odoo 20 release notes, all the new features](https://braintec.com/en/news/insights/269/odoo-20-release-notes-all-the-new-features)
- [Silverdale: Odoo 20 is here, practical changes](https://www.silverdale.us/blog/odoo-20-22/odoo-20-is-here-4520)
- [Octura: Frost redesign and dark mode](https://octurasolutions.com/resources/odoo-20-frost-redesign-and-dark-mode)
- [Cybrosys: the new ir.access model](https://www.cybrosys.com/blog/how-new-iraccess-model-replacing-acls-and-record-rules-in-odoo-20)
- [Cybrosys: what is an Odoo Light User](https://www.cybrosys.com/blog/what-is-an-odoo-light-user-and-how-does-it-work)
- [Zenithonsoft: deprecated record rules and the upgrade](https://zenithonsoft.com/blog/odoo-20-record-rules-access-rights-upgrade-impact/)
- [Odiware: custom module breaking changes](https://www.odiware.com/blog/odoo-20-custom-modules-breaking-changes)

## 1. Platform and interface

| Change | Detail | Tag |
|---|---|---|
| Offline mode | Create, edit, archive and delete records, and rerun earlier searches, with no connection | [official] |
| Frost redesign | New back-office look across form, list, kanban, graph, pivot, calendar and Gantt, the control panel, tags, badges, ribbons, empty states and the app switcher | [partner] |
| Dark mode | User preference with three options: System, Light, Dark; stored as `color_scheme` on the user | [partner] [check] |
| Relative date filters | Date filters offer relative periods instead of two typed dates | [partner] [check] |
| Administrator notice | A notice shown above the app icons on the home menu | [partner] [check] |
| Shared filters | Filtered views can be shared with other users; dashboards get favourite filters and a fiscal-year filter | [partner] / [official] |
| Icons | Font Awesome replaced by Material Symbols | [official] |
| Lists and Kanban | Multi-record drag and drop, ALT+click to expand groups, bulk Reset to Draft | [official] |
| Chatter | Pinned messages, a chatter filter, CC email recipients, improved activity scheduling | [official] |
| Tracking values | Tracking messages generated on the fly; stored tracking values removed; a separate module restores them | [official] |
| Calendar | Multiple calendars in one place, linked records, sync of several Google calendars | [official] |
| Gantt | Buffers, row and column selection, drag-and-drop planning | [official] |
| Tax display | Switch prices between tax included and excluded on sales orders, purchase orders and invoices | [official] |
| Small wins | Flexible decimal separator, incremental duration edits (`+=2`), Odoo offers archiving when a record cannot be deleted | [official] |
| My Subscription | New user-menu page for the plan, IAP services and database management | [official] |
| Mobile | Secure mobile login screen, command palette by swipe-down, bottom-sheet date pickers | [official] |
| Translation | Translation Mode module with a Weblate interface, plus a translation assistant for text and HTML fields | [official] |
| Push notifications | Odoo's own push tools instead of Firebase | [official] |
| Field Service | Discontinued as a standalone app and merged into Planning / Personnel Planning | [official] |

## 2. AI and agents

| Change | Detail | Tag |
|---|---|---|
| IAP credits required | Every AI feature consumes IAP credits; no subscription plan includes them | [official] |
| Agents act on data | Agents create records, update records, send files and generate images | [official] |
| Agentic automation | Agents can update themselves and be triggered by scheduled actions | [official] |
| MCP | Connect the database to an MCP client at `<database_url>/mcp` | [official] |
| MCP auth | OAuth (recommended, internal users only), approved in Settings > Integrations > MCP OAuth by adding a client metadata URL; or an API key from My Preferences > Security, which needs Node.js | [official] |
| MCP client command | `claude mcp add --transport http <server_name> <database_url>/mcp`, then `claude mcp list` | [official] |
| Model selection | Odoo picks a suitable model for the chosen provider automatically | [official] |
| Chat | Send files, ask questions about a file, dictate by voice, answer agent prompts with buttons, live "current action" feedback | [official] |
| Conversations | Stored for up to 30 days after the last message | [official] |
| Naming | "Topics" renamed "Skills" | [official] |
| Per-app AI | AI-assisted product editing (eCommerce), AI website assistant, similar-ticket detection (Helpdesk), file renaming with AI (Documents), emission factors (ESG), campaign creation (Marketing Automation) | [official] |
| AI credit prices | Not published in any source found; do not state a number on screen | [check] |
| Installing the AI app | On the Standard pricing plan it triggers an upsell to the Custom plan | [official] |
| Where agents live | The AI app, then New — not under Settings and not behind developer mode | [official] |
| Agent form | `Agent Name`, `Description`, `Response Style`, `Restrict to Sources`, `Skills`, `System Prompt`, a `Sources` tab, and a `Test` button that opens a conversation on the form | [official] |
| Response Style | Standard, Nuanced, Snappy & Creative, Slow & Rigorous | [official] |
| Restrict to Sources | Limits the agent to responding only from the sources given to it | [official] |
| Skills | "A collection of instructions and tools that define how an agent behaves within a specific context"; each holds Instructions and one or more AI Tools. An agent with no skills can only provide information, not change the database | [official] |
| Preconfigured skills | View Builder, Information retrieval, Update Records, Create Records, Generate Images, Web Search, Website Builder, and Create Leads (only with CRM installed) | [official] |
| Sources | PDFs, weblinks, Documents app files and Knowledge articles, added with `Add a source` → Upload a File / Add a Link (one URL per line) / Add from Documents / Add from Knowledge | [official] |
| Source lifecycle | `Status` goes Processing → Indexed, then the `Active` toggle must be switched on; `Reprocess` on the Sources tab picks up a changed source | [official] |
| Conversation storage | Kept up to 30 days after the last message; a conversation opens in Discuss from its window header | [official] |
| Manager and worker | The AI server action reads the record and context, interprets the prompt and chooses a tool and its arguments; it applies no business rules and changes no records. The tool holds the logic and does the writing | [official] |
| Making a tool | A standard server action on the model with `Use in AI` enabled in its `Usage` tab, usually an Execute Code action | [official] |
| `AI Schema` | Declares each argument in the Usage tab; the `Name` column must match the Python variable name exactly, and the AI can only pass arguments declared there | [official] |
| Unconditional execution | Once the AI selects a tool it runs unless the tool's own code stops it; rules must be enforced in the tool's Python | [official] |
| Tool-call limit | The release notes mention a confirmation step at the limit; a partner guide names `ai.max_tool_calls_per_call` with a default of 20 | [official] / [partner] [check] |
| Scheduled agents | The release notes say agents can be triggered by scheduled actions and can update themselves; the 20.0 AI docs cover neither | [official] / [check] |
| MCP, OAuth | Approve the client in Settings → Integrations → MCP OAuth by adding its client metadata URL (CIMD) on a new line and saving; an "Allow Dynamic Client Registration (DCR)" checkbox exists for clients without one, and the page warns it lets any application register | [official] |
| MCP, client command | `claude mcp add --transport http <server_name> <database_url>/mcp`, then `claude mcp list`; the browser then asks you to sign in, choose how long access lasts, and click Allow | [official] |
| MCP, API key | My Preferences → Security tab → Create API Key (confirm the database password), set the scope to `MCP` and an expiry; the key is shown only once. Needs Node.js, since the client connects through `npx -y mcp-remote` on the stdio transport with an `Authorization: Bearer` header | [official] |
| MCP, default tools | Five are exposed by default: AI Tool: Get Fields, Get Models, MCP Retrieve initial context, Search, and Read group | [official] |
| MCP, exposing more | Developer mode, then Settings → Technical → Server Actions, open the tool, Usage tab, tick `Available in MCP` | [official] |
| `Readonly Tool` | Only advises the client that a tool is safe to run without approval. It does not hide the tool and does not make it read-only | [official] |
| MCP, revoking | Every connection, OAuth or API key, appears as a key under My Preferences → Security; delete it to disconnect that client | [official] |
| Bring your own key | The 20.0 `ai/apikeys.html` page is still marked "under construction", so provider and model configuration is undocumented | [official] |

## 3. Accounting

| Change | Detail | Tag |
|---|---|---|
| Bank consistency | "All journal entries impacting bank accounts must now originate from bank transactions, preventing manual journal mismatches." Statement validation feedback is refined to identify and fix balance inconsistencies | [official] |
| Parent accounts | "Account groups have been replaced by parent accounts as the method of structuring charts of accounts." "Account codes are now optional." | [official] |
| Depreciation models | "Asset models have been replaced by depreciation models, focusing specifically on the calculation logic of fixed assets." Asset configuration and tracking are consolidated, with the essential information and automated behaviours on the asset accounts themselves | [official] |
| Payment statuses | Renamed "from 'In Process' to 'Paid' and from 'Paid' to 'Reconciled' to clarify the flow". The manual Mark as Reconciled button moved to the action menu, to encourage linking payments with real bank entries via the bank matching menu | [official] |
| Bill line prediction | On manual entry or import, Odoo suggests line elements from the bill history and the label, pre-encoding the product, account, tax, analytic distribution and the vehicle. "Manually encoded values on existing lines are still preserved." | [official] |
| Duplicate detection | Two warning levels: red for invoices highly likely to be duplicates that should be corrected, yellow for potential duplicates to investigate before posting. After posting only red warnings remain | [official] |
| PO matching | Improved vendor-bill-to-purchase-order matching: an "Auto-Complete" option, a check for matching bill lines before creating new ones, a summary of what matched, a warning when price or quantity differ from expected, and the option to unmatch | [official] |
| Pay bills from Odoo | Payment through a PISP interface | [official] |
| Reporting | An auditable "Cumulative Translation Adjustment (CTA)" line on the balance sheet, trial balance and general ledger, which automatically balances discrepancies caused by different exchange rate types (historical versus closing) across account categories; annual reports use the company layout | [official] |
| Reminders | Customer invoice follow-ups sent manually from the invoice list view or the Send button on the invoice form; automatic reminders enabled and managed in the Accounting settings. The workflow for both is simplified | [official] |

### The one place the sources contradict each other

The release notes say account groups are replaced by parent accounts and that account codes are now
optional. The 20.0 [chart of accounts
page](https://www.odoo.com/documentation/20.0/applications/finance/accounting/get_started/chart_of_accounts.html)
still documents account groups — created under Accounting → Configuration → Account Groups in
developer mode, matched by code prefix with the same value in the `From` and `to` fields, linked to an
account through a `Group` field under View — and still lists `Code` among the required fields when
creating an account.

The release note is the statement of what changed, so C2 is written from it, but the documentation
page has not caught up. Treat every screen detail in C2 as unverified: find the parent field on the
account form and read its real name off the database, rather than off either source. The same applies
to C5, where no 20.0 page covers depreciation models at all.
| Valuation without Inventory | Inventory valuation without the Inventory app | [official] |
| Employee Expenses menu | Removed in favour of expense invoice drafts | [official] |

## 4. Operations

**Inventory / Warehouse** [official]: inventory at a past date (exact timestamp), stock aging report,
allocation report, suggested stock levels for reordering rules, intercompany flows, location-specific
push routes, simplified returns, landed costs for specific products, traceability report,
variant-specific HS codes and packagings, ShipStation connector, Sendcloud pickup points, ZPL location
barcodes, vendor purchase reference.

**Manufacturing** [official]: continuous production, a single Produce button, draft versus confirmed
manufacturing orders, MO Kanban and work-order Gantt views, work centre overview, split MOs, reset MO to
draft, flexible consumption, component replacement, backorder planning, lots and serials generated when
closing an MO, MO cost (provisional during work, actual after completion).

**Sales** [official]: tax included/excluded switching, quotation sections and templates,
description-only order lines, editable variant price and margins, sales order line numbering, sales
order portal page, single-use discount codes, payment-based and manager commissions, Lazada and TikTok
connectors, ship orders without Inventory.

**Purchase** [official]: alternatives comparison, vendor quality rate, expected arrival date and its
recompute, default Incoterm per vendor, purchase agreement structure.

**Point of Sale** [official]: self-ordering, employee access levels, printer management and label
printing, multiple currencies, order search, service fees, combo conversion from order lines, snooze
products, expired product notification, GoFood / GrabFood / UrbanPiper integrations, static QR code
payment, simplified receipts and simplified inventory management.

**Project / Timesheets / Planning** [official]: project roles, tasks assigned to portal users,
collaborators separated from followers, profitability report, projects from opportunities; ActivityWatch
integration and a timesheet assistant; Field Service features now inside Planning (auto plan, live map,
travel fees, worksheets, customer equipment and ratings).

**CRM** [official]: pipeline switcher, lead distribution rules (always in rotation, in rotation with a
limit, out of rotation), Dun & Bradstreet replaces Clearbit for lead generation, hidden address info,
upsells from lead.

## 5. Developers and admins

| Change | Detail | Tag |
|---|---|---|
| One security model | Record rules removed; a domain is set directly on the access right | [official] |
| `ir.access` | Access rights are records of `ir.access`, with fields `name`, `model_id`, `group_id`, `operation` and `domain` | [official] |
| Extra `ir.access` fields | `kind` (Permission / Restriction), `active`, `is_standard`, `note` — in a partner write-up only, not in the 20.0 reference | [partner] [check] |
| `operation` | A subsequence of the string `crud`, so `r` is read and `cd` is create plus delete | [official] |
| `domain` | A condition that must hold for the operation to be allowed; unset means all records, as if it were `[]`; can use `time`, `user`, `company_id`, `company_ids` | [official] |
| Groupless rows | An empty `group_id` makes the access a **restriction** applied to every user | [official] |
| How they combine | Global rules intersect (both must pass); group rules unify (any may pass); the global and group rulesets intersect, so a global rule can block what a group rule would allow | [official] |
| CSV format | `security/ir.access.csv`, header `id,name,model_id,group_id/id,operation,domain`; the 20.0 tutorial's example row is `access_test_model,access_test_model,test_model,base.group_user,crud,` — note `model_id` takes the model name, and an empty trailing `domain` | [official] |
| `ir.rule` | Neither the 20.0 security reference nor the tutorial mentions it. A partner write-up says it is left out from 19.4 onwards and that creating one raises a `KeyError` | [partner] [check] |
| JSON-2 API | `POST /json/2/<model>/<method>`; body carries `ids`, `context` and named parameters | [official] |
| JSON-2 auth | `Authorization: bearer <API_KEY>`, `Content-Type: application/json`, optional `X-Odoo-Database` | [official] |
| API keys | Preferences > Account Security > New API Key; maximum duration three months; `res.users.apikeys.generate()` and `.revoke()` for automation | [official] |
| Deprecations | `/xmlrpc`, `/xmlrpc/2` and `/jsonrpc` deprecated; the db service is removed in Odoo 20; common and object services are scheduled for removal in Odoo 22 | [official] |
| No positional args | All JSON-2 arguments are named; model and method move into the URL | [official] |
| Other breakages | Font Awesome classes, stored tracking values, burndown charts and phase duration | [official] |
| Mail | In-body tracking, source of postings tracked on `mail.mail`, user group changes logged in chatter and console | [official] |
| Many2one | Fields sync with the backend; better add and remove behaviour on large lists | [official] |
| Partner identifiers | Multi-ID identifiers such as DUNS, added by type and validated | [official] |
| Studio | Report editor and report translations, form view customisation, Kanban stage customisation, list column width, Many2many in PDF reports, user-friendly technical names, automation rules with activity plans | [official] |

## 6. Licensing and cost

| Item | Detail | Tag |
|---|---|---|
| Light User | A cheaper user type with a fixed, non-negotiable set of uses; accounting, purchasing and configuration need a full user | [partner] |
| Light User price | Sources disagree: $5.90, $8.90 and EUR 7.90 per user per month appear in different write-ups | [partner] [check] |
| Employee records | One write-up claims an active Employee record is billed as a Light User even with no login | [partner] [check] |
| IAP credits | Bought separately; no plan includes them; per-credit price not published in any source found | [official] / [check] |

Do not put any price on screen. The scripts say "check the pricing page", and the on-screen text
points at it instead of quoting a figure.

## 7. Open questions before recording

1. Is Frost the shipped name of the redesign in the final 20.0 build, and are the dark-mode options
   labelled System / Light / Dark?
2. Settled by the 20.0 docs: the model, its five documented fields, the `operation` letters, the
   groupless-restriction rule, how rulesets combine, and the `ir.access.csv` header. Still worth a
   look at `odoo/addons/base/security/` for the `kind` / `is_standard` / `note` fields, which only a
   partner write-up mentions.
3. Confirm whether `ir.rule` raises on create in 20.0, or is merely undocumented and unused. This is
   the one claim E1 and E2 lean on that no official page supports.
4. Confirm the Light User price and the exact apps it covers on odoo.com/pricing.
5. Confirm what offline mode does on first sync, and what it shows when a write conflicts.
6. Settled by the 20.0 docs: the agent form and its fields, the preconfigured skills, the source
   lifecycle, the manager/worker split, and the whole MCP setup. Still open:
   - How an agent is actually attached to a scheduled action, which no official page covers.
   - The tool-call limit's setting name and default, named only in a partner guide.
   - What the interface shows when IAP credits reach zero.
   - Whether a trial database carries enough credits to film Series B at all.
