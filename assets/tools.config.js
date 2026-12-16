// Single source of truth for the dashboard.
// Add a new tool manually by adding an object here and dropping its HTML file in /tools/,
// or use the "+ Add Tool" button in the dashboard (requires the /api/add-tool serverless
// function to be deployed with GITHUB_TOKEN/GITHUB_OWNER/GITHUB_REPO/ADMIN_PASSWORD set).
//
// Keys/strings must stay double-quoted — the Add/Update/Delete/Reorder endpoints parse this
// array as JSON when they rewrite this file, so unquoted keys or trailing commas will break it.
//
// Recognized fields per tool: name, description, file, icon, updated (ISO date — drives the
// "New/Updated" badge), help (optional longer text shown in the info popover),
// tag (optional short label shown next to the name, e.g. "Beta").
const TOOLS = [
  {
    "name": "Background Studio",
    "description": "Overlay an auto-adapting Zuper logo on images and download",
    "file": "tools/background-studio.html",
    "icon": "🖼️",
    "updated": "2026-07-24",
    "help": "Runs entirely in your browser. Drop one or more images (PNG/JPG) and it overlays the Zuper logo, automatically choosing the most legible treatment for each scene — Auto (reads the area under the logo), White, Dark, Zuper orange, or Tint-to-scene. Pick the logo position from a 9-point grid or drag it on the preview to fine-tune, then download the current image or all of them as a .zip. No upload, no API key."
  },
  {
    "name": "Lat & Long Capture",
    "description": "Bulk-geocode an address spreadsheet to latitude/longitude",
    "file": "tools/latlong-capture.html",
    "icon": "📍",
    "updated": "2026-07-16",
    "help": "Runs entirely in your browser. Enter a Google Maps Geocoding API key (never stored or exported), upload an address spreadsheet (.xlsx/.xls/.csv), and it auto-detects Street/City/State/Zipcode/Country columns plus their Billing variants. Each row geocodes when it has Street + City or Street + Zipcode; billing coordinates copy the service address when identical or absent, otherwise geocode separately. Live progress with Stop, then download full / geocoded-only / failed-with-reason Excel files."
  },
  {
    "name": "Product Mapper",
    "description": "Bulk-map formulas, vendors, colors, or update product IDs & custom fields",
    "file": "tools/product-formula-mapper.html",
    "icon": "🧮",
    "updated": "2026-07-17",
    "help": "Connect with a Zuper API key (region auto-detected), then pick a mode. Formula: assign a CPQ formula per product. Vendor: add one or more vendors per product with SKU & cost. Color: merge color options into products. Product ID: fetch products (and their custom fields) and bulk-update the Product ID and any custom-field values — edit inline in the grid or import a Product UID / Product ID sheet with a column per custom field. Every mode reads each product fresh and sends PUT product/{uid} with the full flattened payload (like the update_product_ids.py script). Run a Dry Run, then Apply, then export a results CSV."
  },
  {
    "name": "Customer ↔ Property Mapper",
    "description": "Bulk-map customers to a property in a Zuper account",
    "file": "tools/customer-property-mapper.html",
    "icon": "🏠",
    "updated": "2026-07-20",
    "help": "Connect with a Zuper API key (region auto-detected), then fetch every property and customer in the account. Each row is a property showing its already-linked customers. Add one or more customers to a property inline, bulk-add one customer to many selected properties, auto-match by address, or import a sheet with Property UID + Customer UID(s) columns (put several comma-separated customer UIDs in one cell to add them all to that property). On apply, each property is read fresh and the staged customers are merged into its customer list (existing customers preserved) via PUT property/{uid}. Run a Dry Run first and validate on a test account."
  },
  {
    "name": "Product Catalog",
    "description": "Search the live SRS, ABC & QXO roofing catalogs",
    "file": "tools/product-catalog.html",
    "icon": "📚",
    "updated": "2026-07-21",
    "help": "Browse and search the shared roofing product catalog across all three sources — SRS (19.8k products), ABC Supply (34.9k), and QXO/Beacon (76.8k). Pick a source, then search by name/brand/category or filter by category, brand, tier (Good/Better/Best/Add-on), universal, priced, or has-image. Results show image, id, category, brand, tier and suggested price; click a row to see full details plus its colors/sizes (variants). Export the current result set to CSV. Runs entirely client-side against the catalog's read-only (RLS SELECT-only) Supabase API — no Zuper account or login needed."
  },
  {
    "name": "Zuper CPQ Importer",
    "description": "Push Acculynx CPQ templates/products into Zuper via API",
    "file": "tools/cpq-importer.html",
    "icon": "📋",
    "updated": "2026-07-06",
    "help": "Upload a CPQ spreadsheet (.xlsx or .csv), connect with your Zuper API key, and it creates the products, categories, and a proposal template in the account. Run a Dry Run first to preview what will be created vs reused."
  },
  {
    "name": "Zuper Dashboard Builder",
    "description": "Build and configure custom Zuper dashboards",
    "file": "tools/dashboard-builder.html",
    "icon": "📊",
    "updated": "2026-07-01",
    "help": "Connect with your Zuper API key to view live analytics across modules, build custom widget layouts, filter by date, and export CSV/PDF."
  },
  {
    "name": "Zuper Data Manager",
    "description": "Bulk data operations and cleanup for Zuper FSM",
    "file": "tools/data-manager.html",
    "icon": "🗂️",
    "updated": "2026-08-21",
    "help": "Bulk fetch, delete, dedupe, migrate, and import Zuper records across many modules — jobs, recurring jobs, products, CPQ, workflows and more. Service Tasks: fetch the task instances that sit on jobs (showing the job, work order number, status, due date, priority, assignee and inspection form) and delete them in bulk; tasks that belong to no job are listed as Standalone rather than hidden, and the status filter matches the Zuper web app, so completed and cancelled tasks are not listed. Custom Fields: pick the module (Job, Customer, Asset, Contact, Property, Purchase Order, Invoice, Quote) and delete field definitions in bulk — with a warning naming the fields first, because deleting a field also deletes the value stored in it on every record of that module and that data cannot be restored. Jobs → 🎯 Delete by UID List: paste or upload a spreadsheet of job UIDs and only those jobs are looked up, shown in the grid with their number/title/customer/status, and deleted — UIDs that don't exist are reported, never queued. Recurring Jobs: delete recurrence definitions with a delete-scope choice — keep the jobs they generated, delete only future ones, or delete every generated job including completed history. Dry Run is on by default for destructive actions. CPQ → 🏠 Roofing CPQ Import: upload one workbook (Measurement Tokens, Formulas, Packages, Bundles sheets) to bulk-create CPQ measurement categories/tokens, formulas (with a confirm-before-apply variable→token mapping grid), service packages, and product bundles — dry-run, dedupe, and rate-limited."
  },
  {
    "name": "CompanyCam → Zuper Sync",
    "description": "Map CompanyCam projects to Zuper properties and sync their documents",
    "file": "tools/companycam-sync.html",
    "icon": "📷",
    "updated": "2026-08-27",
    "help": "Paste a CompanyCam access token (from app.companycam.com/access_tokens — needs a Pro/Premium/Elite plan) and it pulls the ENTIRE account: every project, then one document call per project, relayed through this site's own /api/companycam function because CompanyCam sends no CORS headers. CompanyCam silently caps per_page below what you ask for, so the tool learns the server's real page size instead of assuming it — the reason an earlier build stopped at 50 projects. Fetching is paced under CompanyCam's documented 240 GET/minute budget with 429 backoff, shows a progress bar with a running ETA, and can be stopped at any point keeping whatever loaded. The preview lists projects with totals (projects, documents, with/without documents, total size), is searchable by project name, address or document name, and pages at 100/250/500/1000 rows; document names render only for rows you expand. Then connect a Zuper account with an API key (region auto-detected) and fetch its properties and customers. Each project is auto-matched to a property on project name, project address and property address — noise words like LLC/Roofing/Construction are stripped and an exact street + zip match scores 100% — via a token index so a large account maps in seconds rather than comparing every project to every property. The mapping table pages too, filters by will-sync/needs-review/skipped, and its property picker loads its options only when focused. Documents are attached to the customer linked to the matched property via POST customers/{customer_uid}/attachments; Zuper has no property-level attachment endpoint, so that is the real target, and a property with no linked customer is reported and skipped. Zuper stores the CompanyCam document URL rather than a copy of the file, so nothing is downloaded or re-uploaded — the tool flags any URL carrying a signature or expiry, because those attachments would stop resolving later. Dry run is on by default; projects and mapping and results all export to CSV. Re-runs are deduped only against a record kept in the local browser, since Zuper exposes no way to list a customer's existing attachments."
  },
  {
    "name": "Self-Onboarding",
    "description": "Customer intake (onboarding pack 1.3 / skill v5) that configures a base Zuper account and runs the go-live audit",
    "file": "tools/self-onboarding.html",
    "icon": "🚀",
    "tag": "Beta",
    "updated": "2026-12-16",
    "help": "Follows the Zuper onboarding knowledge pack 1.3 (Muse skill v5). Four tabs. Questionnaire: 16 steps in intake order (Groups A–M): company, goals (rank a top 3 of 10 outcomes, with baselines and the 7-day North Star), business & trades (service area, work mix, house conventions, product lines), people & teams (roles with price / approval rights, users, scheduling), job types, workflow stages, checklists (lead qualification + 31-question roof inspection; [A / B] dropdowns, * required) & appointment types, customers & lead sources, catalog & measurements (paste your own price list with cost, SRS / ABC / QXO picker, tokens), pricing (model, waste, margin vs markup worked example, Good / Better / Best packages, formulas, pricelists, tax, discounts, financing), proposals, invoicing & payments, customer messages & inboxes, AI agents (CSR agent, Sales Coach), production & migration, automations & go-live. Defaults are offered, never silently applied: each step has a Use these defaults bar. 'I don't know yet' records an open question instead of a guess. Validation follows the pack (below-cost lines, discount name vs value, tax never defaulted, secrets blocked, time zone vs address). Review: plain-language summary, items to confirm before configuring, open questions, unreviewed defaults. Download or load the schema 1.1 setup file the onboarding advisor reads (round-trips). Configure: pre-flight check (signed-in company, time zone, CPQ / packages / pricelist modules, test-data residue), then a plan in runbook order. Homeowner messages and below-cost items are held until the customer OKs them. Apply creates business units, job categories + statuses, checklists (settings/checklist/new), product categories, services, price-list and catalog items, custom fields, teams and customer messages; re-runs skip what exists. Handover: goals → setup → KPI table, 7-day tracker, to-dos grouped by owner (customer / Zuper team / specialist), and the go-live audit (automatic checks plus 12 tickable items)."
  },
  {
    "name": "Project Command Center",
    "description": "Every customer project from kick-off to go-live and adoption — health, ETAs, capacity",
    "file": "tools/project-command-center.html",
    "icon": "🛰️",
    "tag": "Beta",
    "updated": "2026-10-15",
    "help": "Leadership view of every onboarding project, synced from Zoho Projects (no exports). Overview: projects in onboarding, go-lives vs the monthly target, off-track count, ARR in flight, days to go-live, on-time %, plus a 'what changed this week' panel and a copy-to-Slack weekly digest. Projects: health (red/amber/green with the reasons), phase, P1–P4 pipeline progress, current stage, ETA vs first-seen baseline, and a forecast from each project's task pace; click any row for the full drawer (pipelines and stages, Gantt timeline, Zoho tasks, adoption, history). Pipelines: a Stage 1–5 heatmap across P1 Lead Intake → P4 Revenue and where projects get stuck. Tasks: overdue, due soon and unassigned Zoho tasks. Go-Lives: delivered vs target, ETA vs pace for the next six months. Team Load: weighted project load vs each person's capacity, plus an eight-week task heatmap. Adoption: add a customer's Zuper API key under Accounts and daily usage (jobs, active field users, quotes, invoices, last activity) turns into a health score with Day 7/30/60/90 milestones. My Dashboard: drag-and-drop widgets, like the Dashboard Builder. Sign in with the team password; 'Explore with demo data' on the sign-in screen shows sample projects."
  },
  {
    "name": "Pipeline Checklist Builder",
    "description": "Build, share and track a customer’s onboarding checklist — and send it to Project Command Center",
    "file": "tools/pipeline-checklist-builder.html",
    "icon": "✅",
    "updated": "2026-11-05",
    "help": "Step 1, Customer profile: answer 18 discovery questions, start from a preset (retail, insurance, full exterior, commercial) or fill them from a Self-Onboarding blueprint. 'Not sure' builds now and marks the items it adds as ASSUMED until confirmed. Step 2, Add-on checklists: the profile switches add-ons on (Commercial, Siding, Gutters, Insurance, Repair, Permits, Recurring, Multi-trade, Multi-structure, Safety); add or remove any by hand. Step 3, Team & timeline: name the PM and SA / BA, set kick-off and target go-live, and Fill due dates spreads open items across the pipelines on weekdays. Step 4, Checklist: Lead, Inspection, Production, Revenue and Go-Live & Handover. Every item can be ticked, marked N/A with a reason, given a note, proof link and its own owner, and shows who ticked it and when, plus links to the tool that does the work (CPQ Importer, Product Catalog, Data Manager…). Filter by open, overdue, due this week, mine, N/A, assumed or owner; search; keyboard shortcuts (press ?). Check Zuper account reads the customer's account with their API key and suggests items that look done (never ticks on its own; the key isn't saved). Keep many checklists (Checklists menu: switch, duplicate, archive, delete). Signed out they live in this browser; sign in with the Project Command Center team password and they're shared with the team, merge safely when two people edit, and Send to Command Center pushes the items as tasks onto a roofing project picked from the Zoho list (re-sending updates the same tasks; ticks made in the Command Center flow back). Edit items changes the checklist for the whole team as a numbered version; existing checklists keep theirs until someone updates. Export to Word (full or customer version), Excel, CSV or a checklist file; print; dark mode."
  }
];
