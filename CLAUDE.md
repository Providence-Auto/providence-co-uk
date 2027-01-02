# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

**Before writing or editing any customer-facing copy** — marketing pages, campaign pages, car pages, blog posts, news articles, sales-profile content, or any claim about what Providence Auto does, where it operates, or what it delivers — read these four at the repo root first:

- `page-types.md` — **settle this one first.** Is the page *informational* (how something works in the world, for the reader's benefit — `/blog`, `/latest-news`), a *landing page* (what something is in the context of Providence Auto, selling one service into the funnel — most of the rest), or a *tool* (it computes an answer from the reader's own input — `/ireland-cost-calculator`)? The answer changes where the facts must come from and what may be written without asking. An informational page is fact-checked like journalism; a landing page carries **no section that was not asked for**; a tool answers to both — sourced rates with the working shown, and an ask-first conversion path.
- `business-context.md` — the central source of truth for the business itself (identity, the presence/source/destination geography split, the customs-clearance and CNF-delivery boundaries, values, offers). It also indexes every other standing doc.
- `brand-position.md` — the position: Providence gives you **direct access** to the world's auctions plus the tools, documentation and people to use it. **You import the car; we make it possible.** Not a concierge, not "we handle everything".
- `writing-angle.md` — how to phrase it: the customer is the subject of the sentence. Bans "so you don't have to", "we handle everything", "hassle-free", blanket "door-to-door". **The customer imports and we export** (§10, decided 2026-10-09): never *buy*/*sell* for those two acts, and *source* as a verb becomes *import* (the reader) or *export* (us); the noun stays.

These are about *what the site should say*; this file is about *how the site is built*.

**Read all four every time — not "when in doubt".** The August 2026 repositioning had to be done twice because the first pass swept seven files and left the retired vocabulary standing on `/b2c`, `/b2b`, `/request` and the gallery.

**Never change a source-of-truth document on your own authority.** That means these four plus `news-editorial-playbook.md`, `sourcing-analyzer-methodology.md`, `seo-aeo-optimization-guide.md` and `sales-profile-spec.md`. When work shows one of them is wrong, incomplete or self-contradictory, raise it as a numbered question with a recommendation, log it in `brand-position.md` §11.3, and **keep re-raising it until answered** — a pending documented-truth change is carried into the next session, never quietly closed. This is narrow: ordinary suggestions about the site are raised once and dropped if not taken up. Full rule: `brand-position.md` §11.2.

## Commands

```bash
npm run dev        # Start development server (port 3000)
npm run build      # Production build
npm run lint       # Biome linter check
npm run format     # Biome auto-format (writes changes)
npx tsc --noEmit  # Type-check without emitting

# Database (Drizzle + PostgreSQL)
npx drizzle-kit generate   # Generate a SQL migration from src/db/schema.ts into drizzle/
npx drizzle-kit migrate    # Apply pending migrations
npx drizzle-kit studio     # Open Drizzle Studio to browse data
```

`DATABASE_URL` (Railway-hosted Postgres) must be set for the app, migrations, and the build.

## Environment Variables

Copy `.env.example` to `.env.local` for local dev, and set the same keys on **each Railway service** (dev / staging / production) via the Railway dashboard → service → Variables (or `railway variables --set KEY=value`). A key that is present locally but missing on a Railway service is the usual cause of "works on my machine, broken on the live site".

Required:
- `DATABASE_URL` (+ `DATABASE_URL_STAGING`, `DATABASE_URL_PRODUCTION`) — Postgres connection strings.
- `BETTER_AUTH_SECRET`, `NEXT_PUBLIC_BASE_URL` — auth.
- `GEMINI_API_KEY` — **Sourcing & Profit Analyzer** (admin): Gemini auction-sheet extraction + buy/avoid verdict. Missing → the tool reports "GEMINI_API_KEY is not configured".
- `APIFY_TOKEN` — **Sourcing & Profit Analyzer** (admin): AutoTrader + PistonHeads market data. Missing → "APIFY_TOKEN is not configured".

Optional: `GEMINI_TOKEN_BUDGET` (the AI token allowance the sourcing tool's usage meter measures against — Google exposes no usage API for a key, so the total must be declared; unset just hides the bar. Apify's monthly spend and cap are read live from `/v2/users/me/limits`, so they need no equivalent), `RESEND_API_KEY` (email), `R2_*` (file storage), social-provider client IDs/secrets, and the Meta/Google ad-conversion keys (dealer stages use their own `GOOGLE_DEALER_QUALIFIED_ACTION_ID` / `GOOGLE_DEALER_ONBOARDED_ACTION_ID`). See `.env.example` for the full list.

**Lead tracking** — how both forms reach GTM, Meta and Google Ads, and the manual GTM/Meta/Ads steps the code relies on — is in `tracking-setup.md`. Both forms push `generate_lead` (with `lead_type`) through `src/lib/lead-events.ts` only after the server has stored the lead; never add a second Lead from the server or a click trigger.

## Architecture Overview

**Providence Auto** is a B2B/B2C automotive import sourcing platform built on Next.js App Router with React Server Components.

### Tech Stack

- **Framework:** Next.js 16 (App Router, RSC, Server Actions)
- **Database:** PostgreSQL (Railway hosted) via Drizzle ORM. Schema at `src/db/schema.ts`, connection/`db` export at `src/db/index.ts`, migrations in `drizzle/`, config in `drizzle.config.ts`. (Migrated from MongoDB/Mongoose in PR #61.)
- **Auth:** Better-Auth with the Drizzle adapter (`@better-auth/drizzle-adapter`, `provider: "pg"`) — server config at `src/utils/auth.ts`, client at `src/lib/auth-client.ts`, API at `/api/v1/auth/[...all]`. Better-Auth's singular table names are mapped explicitly to the plural Drizzle schema exports (`user`→`users`, etc.).
- **Styling:** Tailwind CSS v4 + shadcn/ui (new-york style, slate base)
- **Linting/Formatting:** Biome (replaces ESLint + Prettier)
- **Email:** Resend with React Email templates in `src/emails/`
- **File Storage:** AWS S3 (uploads) + Cloudflare R2 (static assets/logos)
- **PDF Generation:** `@react-pdf/renderer` via server actions

### Path Aliases

`@/*` maps to `./src/*`. All imports use this alias.

### Data Layer

Drizzle tables are defined in `src/db/schema.ts`. Import the `db` client and tables from `@/db` and query with drizzle-orm operators (`eq`, `and`, `desc`, `inArray`, …). Application tables:
- **requests** — Car purchase requests from customers (lead tracking, assignment, shipping, docs, payments, UTM/click attribution). `isUpcomingVehicle` flags a pre-order lead; `exteriorColor`/`interiorColor` hold the customer's colour choice as a display label; `vehicleType` (`car` | `motorcycle`) says what the lead is for — resolved by `leadVehicleType` (`src/lib/vehicle-type.ts`), never stored raw.
- **specDossiers** — Vehicle inventory with multi-country `pricing` matrix and media (JSONB/array columns). Also carries the `exteriorColors`/`interiorColors` palettes and the upcoming-car fields (`isUpcoming`, `expectedAvailability`, `newsSlug`), `vehicleType` (`car` | `motorcycle`) and the landing-page `tags`.
- **socialPosts** — Instagram embed posts per page (home/b2c/b2b), ordered via a `page_order_idx`
- **salesProfiles** — Per-agent public sales landing-page profiles
- **sourcingAnalyses** — Saved landed-cost / market analyses from the sourcing tool
- **dealerInquiries** (`dealerinquiry`) — Sourcing requests from `/b2b-inquiry`: the market the dealer checked, the dealership, the contact (WhatsApp stored as E.164), a preferred source market and up to five cars (`cars` jsonb, shape in `src/lib/dealer-inquiry.ts`). Its own status vocabulary (`DEALER_INQUIRY_STATUSES`), never the B2C lead statuses. It drives its own conversion ledger (`*SentAt` columns): **Qualified** uploads `QualifiedDealerLead` and **Onboarded** uploads `DealerOnboarded` (business instruction 2026-11-01), mapped in `src/lib/dealerConversion.ts`. **Deleting is soft** (`deletedAt`, business instruction 2026-11-01): anyone on the panel can delete, a deleted inquiry is never sent to a non-admin and cannot be edited by one, and only admins see the Deleted tab and can restore. Not the same thing as `dealerProfiles`, which is an account on the dealer *platform*.
- **stockCars** (`stockcar`) + **stockCarHistory** (`stockcarhistory`) — the sales team's stock list (business request 2026-11-16): eight fields per car (make, model, year, colour, engine, LHD/RHD, FOB as amount + `fobCurrency`, shipping port) plus `memberCode`, the uploader's code — the part of their company email before the @, upper-cased (`memberCodeFor`, the same name as their `?rep=` link). Each salesperson keeps their own rows at `/admin/stock`; admins see and edit every row and read `/admin/stock/history`. `/available-cars` is every live row from every member, read on each request, so there is no second copy to keep in sync — and it is **indexable** (business instruction 2026-11-16: a fixed, rankable address, not a secret), in the sitemap with the newest car's date as `lastmod`, with an `ItemList` of `Car` + FOB `Offer` (T-43 allows the price: real, current, shown). The team-member code is internal: the admin list shows it, `/available-cars` does not (business instruction 2026-11-23), and `getPublicStock` never sends it to the browser. The page is a type of its own — a stock list, not a landing page (`page-types.md` §8, 2026-11-17) — and its copy (no "wholesale") lives in `src/lib/stock.ts`. Removing is soft (`isRemoved`), and every add, edit, removal and restore writes a history row with each field's before/after, in the same transaction. Rules and the diff live in `src/lib/stock.ts`; mutations in `src/actions/stock-actions.ts`. A car is **not** a spec dossier and never becomes a car page. **Import** (business request 2026-11-19, decided 2026-11-22): a CSV or `.xlsx` file is a one-off import that only ever **adds** — it skips rows already on the list and never changes or removes a car. A **Google Sheet is linked and kept in sync** (`stocksheet`, `src/lib/stock-sync.ts`): its cars carry `sheetId`, and each sync adds, updates (a new price keeps the car's id) and removes them to match the sheet — on Link, on *Sync now*, and automatically when `/admin/stock` or `/available-cars` is loaded and the sheet's last attempt is over 15 minutes old (`after(syncStaleSheets)`; there is no scheduler, and an atomic claim on `syncStartedAt` keeps page loads from syncing one sheet twice). A sync only ever touches cars with its own `sheetId` (a car added by hand that the sheet lists identically is adopted, not doubled); it changes **nothing** when the sheet can't be read, is un-shared, or has no valid car; and while the sheet has rows with problems it **removes nothing**. A linked car can't be edited or removed on the page ("In the sheet"); unlinking keeps the cars as ordinary cars. Two identical rows in a linked sheet are two cars. The sheet must be shared "Anyone with the link"; the fetch address is always rebuilt from the stored link by `googleSheetCsvUrl`, so the server only ever fetches docs.google.com. **Admins choose whose list** an import or a linked sheet fills, themselves included (`resolveOwner`, checked on the server); everyone else works on their own. Parsing is in `src/lib/stock-import.ts`, the sync plan (pure) in `src/lib/stock-sync-plan.ts` (ExcelJS only in the server-side `stock-import-xlsx.ts`). A sheet row whose colour, engine, port or hand was edited keeps its car (matched on make, model and year), so the id, the history and the car page survive. **Car page** (business request 2026-11-25): `stockcar.dossierId` links a car to a specdossier — picked from a list or created as a draft (`setStockCarPage`, `createStockCarPage`), on sheet cars too. It is **not** one of the eight fields, and is never in `stockFields`/`stockKey`. The page's hero (else its first photo) is the thumbnail, resized by next/image from `public/` or the R2 hosts in `THUMBNAIL_HOSTS` (keep `next.config.ts` in step); the public list shows it, and links the page (the dealer one where there is one), **only while the page is live**. **Colours** stay the stored text ("Red, Blue, White"); `src/lib/stock-colors.ts` turns it into swatches at render, with the name always beside the colour, and never guesses an unknown name. Comma, semicolon, `|`, "and"/"or"/`&` separate colours; `White / Black` is one two-tone. A dealer picks colours per car (`stockColors`), checked on the server against that car's own, and they become the inquiry's `exteriorColor`. **Search and filters** (`src/lib/stock-filters.ts`, `StockFilterBar`) are the same on the public and admin lists, run in the browser over the full served list, and never compare prices across currencies.
- **kycSubmissions** (`kycsubmission`) + **kycRequests** (`kycrequest`) + **leadSales** (`leadsale`) — the client KYC at `/kyc` and Sales Confirmed (business instruction 2026-11-23). The form is the full KYC Form (v1) for **individuals and companies**, one step at a time (`src/components/kyc/KycForm.tsx`); its questions, rules and stored shape live in `src/lib/kyc-application.ts` — answers with no column of their own go in the `profile` jsonb, files beyond the ID's two sides in `documents` (keys, never URLs, read only through `/admin/kyc/<id>/document/<side|d<n>>`). Files upload one at a time ahead of the answers (`uploadKycFile`), under `kyc/<draftId>/`. Records from the short form (before 2026-11-23) have no `profile` and still render. **Sales Confirmed** is a sales status (`SALES_CONFIRMED_STATUS`, outcome *qualified*): moving a lead there uploads `Purchase` to Meta (`metaPurchaseSentAt`) and Google (`GOOGLE_PURCHASE_ACTION_ID`, `leadsale.googlePurchaseSentAt`) once, and emails the customer a personal link `/kyc?t=<token>` (only its SHA-256 is stored, 30 days, newest link replaces older ones). It can also be pressed on a KYC record — one with no lead asks to find and link one, or to go without — and on the Client KYC list. A link sent for an existing record reopens it pre-filled and the customer's answers update it in place. Server logic is `src/lib/kyc-request.ts`; the confetti is `src/lib/confetti.ts` (skipped under reduced motion).

  **Dealers inquire from the list** (`src/components/stock/AvailableCarsClient.tsx`): they tick cars (up to `MAX_STOCK_CARS`, 20) and send one inquiry with their contact and dealership details. It goes through `submitDealerInquiry` with `stockCarIds`, so it is a normal dealer inquiry — same validators, same rate limit, same routing and emails, same `generate_lead` (`form_name: "stock_list"`) — and lands in `/admin/dealer-inquiries`. Only the ids come from the browser: the server reads each car from the list, refuses one that has been removed, and copies it onto the inquiry as a `DealerCar` with `condition: "Stock"` and a `stock` ref (FOB, port, holder's code), so later edits to the list never rewrite what the dealer asked about. **One market exception** (business instruction 2026-11-16): a country that drives on the right may send a stock inquiry when every car picked is LHD — decided on the server from the rows it read, never from a browser flag; `/b2b-inquiry` (no stock cars) refuses right-traffic countries as before. Such an inquiry is stored with `marketStatus` "destination" or "unlisted" (`isListedDestination`), so the admin badge and the alert's "confirm we can ship" warning work unchanged; its WhatsApp number is checked against `phoneIsoForCountry` (name → ISO with an override table, never guessed from the dial code; `dealer-inquiry-iso.test.ts` runs every `COUNTRIES` entry). The member code is the name customers know the person by — a `REP_LINK_ALIASES` alias where there is one (Abdallah's cars read **SHIRAZ**).

Plus the Better-Auth tables (`users`, `sessions`, `accounts`, `verifications`). JSON-shaped fields (`pricing`, `statusHistory`, `documents`, testimonials, etc.) use `jsonb`; list fields use Postgres text arrays.

**Legacy:** `src/lib/mongoose.ts` is now a thin compatibility shim whose `connectToDatabase()` just returns the Drizzle `db` (old call sites still work but no MongoDB connection happens). The Mongoose schemas in `src/models/` are retained only for the one-off `scripts/migrate-mongo-to-pg.js` data migration — do **not** use them for new code.

### Migration scripts

- `scripts/migrate-mongo-to-pg.js` — one-off backfill copying documents from the old MongoDB into Postgres.
- `scripts/migrate.mjs` — runs the generated `drizzle/` SQL migrations against `DATABASE_URL` (SSL configured for the Railway pool).
- `scripts/create-car-page.mjs` — upserts a spec dossier (a public car page) from a JSON brief, uploading any local images to R2. Supports `--dry-run`, `--publish` and `--env dev|staging|production`; upserts by slug so re-running an edited brief updates the same page. Driven by the `car-landing-page` skill (`/car-landing-page`). Briefs for pages that are meant to exist in every environment are kept in `scripts/briefs/` so the same page can be recreated on staging and production — **a car page is a database row, so a code deploy never carries one between environments; re-run the brief with `--env` against each.**
- `scripts/optimize-car-images.mjs` — re-encodes a folder of car photographs to WebP at a display width. Car images under `public/` are served as plain `<img>` tags, so nothing resizes them at request time; run this before committing manufacturer JPEGs.
- `scripts/blur-plate.mjs` — pixelates and blurs one or more `x,y,w,h` rectangles of a car photo in place (WebP or JPEG), for removing a number plate that does not match the page's country. See `car-imagery-checklist.md`.
- `scripts/apply-grade-columns.mjs` — adds the grade/steering columns (`drizzle/0004_grade_columns.sql`) to one environment. Read-only until `--apply`.
- `scripts/apply-destination-column.mjs` — adds `specdossier.destinations` (`drizzle/0006_destination_column.sql`) to one environment. Read-only until `--apply`. Like every column change here, it has to be run against dev, staging and production separately.
- `scripts/apply-lead-attribution-columns.mjs` — adds `request.landingUrl`, `pageUrl`, `referrer` and `repCode` (`drizzle/0008_lead_attribution_columns.sql`) to one environment. Read-only until `--apply`. **Run it before the deploy** — the build names these columns in every lead select and insert, so without them no lead can be read or written.
- `scripts/apply-dealer-inquiry-table.mjs` — creates the `dealerinquiry` table from `drizzle/0007_dealer_inquiry_table.sql` in one environment (it reads that file, so the SQL has one source). Read-only until `--apply`, idempotent, and checks every column, index and the foreign key. **Run it against an environment before deploying the dealer page there** — the form's submit fails without the table.
- `scripts/apply-vehicle-type-tags-columns.mjs` — adds `specdossier.vehicleType` and `specdossier.tags` (`drizzle/0011_vehicle_type_and_tags.sql`) to one environment. Read-only until `--apply`. **Run it before the deploy** — every dossier query names both columns. Applied to dev and staging on 2026-11-03.
- `scripts/apply-request-vehicle-type-column.mjs` — adds `request.vehicleType` (`drizzle/0016_request_vehicle_type.sql`) to one environment and marks the leads already sent from a bike page as motorcycle leads. Read-only until `--apply`, idempotent. **Run it before the deploy** — every lead select and insert names the column. Applied to dev and staging on 2026-11-14.
- `scripts/apply-dealer-conversion-columns.mjs` — adds the dealer-inquiry conversion ledger (`drizzle/0009_dealer_conversion_ledger.sql`) to one environment. Read-only until `--apply`. **Run it before the deploy** — every dealer-inquiry query names these columns.
- `scripts/apply-stock-car-page.mjs` — adds `stockcar.dossierId` (`drizzle/0019_stock_car_page.sql`), after the two scripts below. Read-only until `--apply`, idempotent. **Run it before the deploy** — every stockcar query names `dossierId`. Applied to dev on 2026-11-25.
- `scripts/apply-stock-sheet-sync.mjs` — adds Google Sheet linking: the `stocksheet` table and `stockcar.sheetId` (`drizzle/0017_stock_sheet_sync.sql`), after `apply-stock-list-tables.mjs`. Read-only until `--apply`, idempotent. **Run it before the deploy** — every stockcar query names `sheetId`, so `/admin/stock` and `/available-cars` fail without it. Applied to dev on 2026-11-22.
- `scripts/apply-stock-list-tables.mjs` — creates `stockcar` and `stockcarhistory` from `drizzle/0014_stock_list_tables.sql` in one environment. Read-only until `--apply`, idempotent, checks every column, index and foreign key. **Run it before the deploy** — `/admin/stock` and `/available-cars` fail without the tables. Applied to dev on 2026-11-16.
- `scripts/apply-dealer-inquiry-delete-columns.mjs` — adds `dealerinquiry.deletedAt` / `deletedByName` (`drizzle/0010_dealer_inquiry_soft_delete.sql`) to one environment. Read-only until `--apply`. **Run it before the deploy** — every dealer-inquiry query names these columns.
- `scripts/apply-dossier-audience-column.mjs` — adds `specdossier.audience` (`drizzle/0015_dossier_audience.sql`) to one environment. Read-only until `--apply`. **Run it before the deploy** — every full dossier query names the column. Applied to dev and staging on 2026-11-19.
- `scripts/apply-built-in-weight-columns.mjs` — adds `specdossier.builtIn` and `specdossier.grossWeightKg` (`drizzle/0021_built_in_and_gross_weight.sql`) to one environment. Read-only until `--apply`. **Run it before the deploy** — every dossier query names both columns.
- `scripts/apply-auction-column.mjs` — adds `specdossier.auction` (`drizzle/0020_auction_listing.sql`) to one environment. Read-only until `--apply`. **Run it before the deploy** — every dossier query names the column. Applied to dev on 2026-11-25.
- `scripts/create-auction-listing.mjs` — creates or updates one auction listing from a brief in `scripts/briefs/auction-*.json`, in one environment. Read-only until `--apply`, upserts by slug, refuses an environment without `specdossier.auction`. Briefs are public, so they never carry the lot number; their images must be under `public/` or on R2.
- `scripts/backfill-dossier-destinations.mjs` — offers every existing car page into the core five markets (Ireland, UK, Kenya, Tanzania, Sri Lanka). Read-only until `--apply`, idempotent, and **merges** rather than replacing, so a car that already has destinations keeps its ranking. Skips the markets flagged `rhdOnly` for a dossier that can only be sourced LHD, and says so rather than silently listing a car the buyer could not register. `--empty-only` fills only the car pages with no markets at all and leaves every curated list — a market removed on purpose included — untouched; use it to catch up car pages created before the admin defaulted the markets.
- `scripts/apply-kyc-application.mjs` — applies `drizzle/0018_kyc_application.sql` to one environment: the full KYC application's columns on `kycsubmission` (`customerType`, `profile`, `documents`; `dateOfBirth`/`idDocumentType`/`idFrontKey`/`idFrontType` made nullable for companies), `kycrequest` (personal KYC links) and `leadsale` (confirmed sales and the Google Purchase ledger). Read-only until `--apply`, idempotent. **Run it before the deploy** — every KYC query names the new columns. No query on the leads table does, so an environment that lags breaks only KYC and Sales Confirmed. Applied to dev on 2026-11-23.
- `scripts/publish-sales-profile.mjs` — shows salespeople's `/team/<slug>` profiles in one environment and, with `--apply`, fills their missing name, headline, tagline and WhatsApp number from a JSON brief, sets their photo and publishes them. Read-only until `--apply`; never overwrites text a person typed in `/admin/my-profile`; holds anyone without a photo or a sales position. Team photos are 1200×1500 (4:5) files in `public/team/`: the member page shows the whole frame, the `/team` card only the middle 1200×900, so the head must start at least 350 px from the top. Deploy the photos to an environment before running its brief there.
- `scripts/repair-followup-timer-resets.mjs` — restores sales statuses the follow-up timer wrongly reset to "Action required" before the 2026-11-13 fix (`followUpExpiryOutcome` in `src/lib/followUpTimer.ts`: an expiring timer now keeps a decided status, or one set after the timer started). Read-only until `--apply`, idempotent, `--skip=<id>,…` to leave named leads alone. It cannot tell a reminder set by hand after the status (whose reset was intended), so review the list before applying.

### Sourcing & Profit Analyzer

The admin tool at `/admin/sourcing-calculator`: landed cost → live UK market comparables → margin and buy/avoid verdict.

**Before changing any rate, filter or formula, read `sourcing-analyzer-methodology.md` at the repo root.** It documents the whole pipeline — the CIF/duty/post-border maths, the reverse solver for the maximum auction bid, how listings are scraped, cleaned, deduped, matched and ranked, how the statistics are trimmed, and every standing assumption.

The rules that most often trip people up:

- **Numbers are computed, prose is generated.** Every figure comes from a pure function (`src/lib/uk-landed-cost.ts`, `src/lib/market-stats.ts`); Gemini only narrates finished numbers. Never let a model produce a price, rate or margin.
- **Duty defaults to 10% MFN**; the only 0% route is Japan-built with a CEPA statement of origin, which is why the statement-of-origin question appears for Japan alone.
- **Import VAT is excluded** from the analyzer's landed cost (the importer reclaims it), via `includeVat: false`. The VAT machinery stays in the engine for consumer-facing surfaces like `LandedCostBar`, which default to including it.
- **30% ROI on landed cost** (`TARGET_MARGIN_PCT`) is the desk minimum and the default, editable per run from the *Minimum ROI* field. Whatever it is set to is enforced in code after the model answers — a car below target can never come back as "source".
- **Resale is compared net of VAT.** Scraped listings are VAT-inclusive; the landed cost is not. The market median is divided by 1.2 (`resaleExVat`) before any profit, ROI or ceiling-bid figure is derived. Never subtract a landed cost from a raw median.

### Vehicles: grades, steering, colours, destinations and upcoming models

Car pages are **database rows, not files** — they can't be added by committing code. Create them in `/admin/specs` or via `scripts/create-car-page.mjs`.

- **Colours** — `exteriorColors` / `interiorColors` on a dossier are arrays of `{ name, hex, hex2?, isDualTone?, secondaryName? }`. Shared helpers live in `src/lib/vehicle-colors.ts` (`parseColors`, `colorLabel`, `swatchStyle`); use them rather than reading the jsonb directly. A dossier's palette becomes the colour picker on that car's inquiry form, and the customer's choice is written onto the lead as a display label ("Emotional Red / Black roof"). No palette → the form falls back to a free-text colour field.
- **Upcoming cars** — `isUpcoming` on a dossier is orthogonal to `status`: the car is still Active with a real public page, it just sells a pre-order. It adds a Coming Soon badge, reframes the inquiry section, lists the car in the upcoming rail on `/latest-news`, and flags every lead off the page with `isUpcomingVehicle` (shown as an *Upcoming Car* badge in the admin leads table).
- **Grades** — `grades` on a dossier is the model's ladder (Ti, Ti+, Ti-L, Ti-L Reserve) rather than four near-duplicate pages competing for one keyword. **A grade stores only what it changes**: every spec field is optional and blank means "inherit from the dossier", so authoring a ladder is four short lists of differences. Helpers live in `src/lib/vehicle-grades.ts` (`parseGrades`, `gradeSpec`, `gradeFeatures`, `gradePricing`, `cleanGradesForSave`) — use them rather than reading the jsonb. Selecting a grade on the car page re-resolves the spec table, feature list, pricing and gallery photo, prefills the inquiry form's Grade field, and writes the grade onto the lead beside the make and model. The admin editor is `src/components/GradeEditor.tsx`.
- **Steering** — `steeringOptions` on a dossier lists every hand the model can be sourced in; the legacy single `steering` column stays as the primary and as the fallback for every dossier written before the list existed. Always read it through `parseSteeringOptions` (`src/lib/vehicle.ts`), which never returns an empty list. Offering both puts a Steering selector on the car page and an RHD/LHD field on the inquiry form, and the choice lands on the lead — where it now drives the admin table's LHD badge and the dashboard's LHD filter in preference to inferring the hand from the landing page the lead arrived through.
- **Built in vs exported from** — `countryOfOrigin` is the country we **export** the car from, and it drives the duty copy and the guides. `builtIn` is the factory's country and is set only when it differs (the Patrol Y63: built in Japan, exported from Australia). When set, the spec table shows both and the structured data names the factory's country; origin-specific duty copy is used only when the two agree (`dutyOrigin` in `src/config/destinations.ts`), because a Japan-built car exported from Australia, or a German one exported from Japan, does not get Japan's preference by default. Blank leaves the single *Origin* row.
- **Rated weight** — `grossWeightKg` is the car's maximum authorised mass. Above 3,500 kg (4,250 kg zero-emission) the UK option on the car page carries a licence note, from `ukLicenceNote` in `src/lib/uk-licence.ts`. It is per car, so it never goes in the destination registry.
- **Destinations** — `destinations` on a dossier is an **ordered** list of destination slugs from `src/config/destinations.ts`: the markets that car may be imported to. The order is the ranking — the first five eligible entries render as buttons on the car page and the rest as small text links — so never sort it. Read it through `parseDestinations` / `parseDestinationSlugs` (`src/lib/vehicle-destinations.ts`), save it through `cleanDestinationsForSave`. Empty means no country selector at all, and **every car page should carry one** (business instruction 2026-10-13): a new listing in the admin starts on `DEFAULT_DESTINATION_SLUGS` (the core five, minus the `rhdOnly` markets for an LHD-only car, via `defaultDestinationSlugs`), an existing listing saved with none is prefilled with them when opened in the editor, and a `create-car-page.mjs` brief with no `destinations` key gets them too (an explicit `[]` is respected). The page itself never defaults — it reads only what was saved. The admin editor is `src/components/DestinationEditor.tsx`. Selecting a destination opens its copy (`DestinationBrief`) inside the hero's choices card, directly under the buttons, and never scrolls the page.

  Selecting a destination rewrites the URL to `/b2c/gallery/<car>/import-to-<destination>`, a real route (`src/app/(static)/b2c/gallery/[id]/[destination]/page.tsx`) that opens on that market with the inquiry form's country pre-set. **Three rules govern that registry, and all three are load-bearing:**
  - **`formCountry` must be the exact `n` string from `COUNTRIES` in `src/lib/countries.ts`.** The form matches on `===`; a near miss still passes validation, selects nothing in the dropdown and resolves no currency. `src/config/__tests__/destinations.test.ts` fails the build on a mismatch.
  - **No invented figures.** Every tax, duty, age-limit and levy claim in the registry is one that is already live and reviewed on `/import-japanese-cars` or `/indian-manufactured-cars`. A market we hold no reviewed claim for is `depth: "listed"` — its page still exists and still prefills the form, but it makes no market-specific claim.

  **Every `/import-to-<destination>` page, `full` or `listed`, canonicalises to its car page and stays out of the sitemap** (business decision 2026-10-27). The pages exist for sharing, ads and rep links, not to rank. When they were self-canonical and in the sitemap, Search Console left 99 of them, and 8 of the car pages they copy, "Discovered – currently not indexed": each one is the car page plus a market block that reads the same on every car. Do not add them back to the index without per-car, per-market content that actually differs.
  - **Origin changes the rule.** A duty that applies to a Japan-built car does not necessarily apply to an India-built one, so origin-specific claims live in `byOrigin`, keyed on the dossier's `countryOfOrigin`, and are merged over the base copy by `destinationCopy`.

  The registry also carries **`rhdOnly`** — true only where we publish a right-hand-drive requirement, traceable to the live campaign-page copy. It is not an adjudication of LHD legality worldwide: false means "we state no blanket requirement", which is why Ireland, the UK and New Zealand are false and the `listed` markets make no hand claim at all. A car that can only be sourced in one hand must not be offered into a market that cannot register it.

  The registry also carries `focusList`. `false` means the market ranks and links normally but never takes one of the five button slots — `splitDestinations` enforces it in code so the rule holds for a page built by `scripts/create-car-page.mjs` too. It is a channel-policy decision (`business-context.md` §14.2) and **never appears in public copy**.

- **Auction cars** (business request 2026-11-25) — "Listing for → Auction" in `/admin/specs` (`audience: "auction"`, cars only) is one unit coming up at a Japanese auction: listed on `/import-cars-from/japan/auction-cars` (the page for "Japanese auction cars") until the end of its auction day in Japan, with its own page at `/import-cars-from/japan/auction-cars/<slug>`, indexed and in the sitemap until its auction day and `noindex` after it (business decision 2026-11-26). Its title and description say "Japanese auction car" first (`auctionCarMeta`) so a search result can't be mistaken for the model's car page. `auction` is neither retail nor dealer, so `onRetail`/`onDealer` and the `*_AUDIENCES` lists keep it out of both galleries, the strips, the tag pages and the sitemap: **add a new public dossier query through those, or a lot leaks into it.** The date, starting price, grades and translated sheet are the `auction` jsonb; read it through `parseAuctionListing`, and on a page through `publicAuction` (`src/lib/auction-listing.ts`), which drops the lot number and anything unchecked. `translateAuctionSheet` reads the sheet with Gemini into an editable draft: **the starting price is always typed by staff, and the translation is public only once someone ticks that they checked it** (on a real sheet Gemini invented a sunroof and misplaced diagram marks). Going live needs the date, the starting price, a grade of 4.0 or above and that tick (`auctionLiveProblem`, enforced on the server). A USS or Cartoru 360° link (`view360Url`, hosts allow-listed in `VIEW_360_HOSTS` because the page frames it) shows the interior in place on the car page and as a link in its PDF. The PDF (`src/lib/spec-sheet.tsx`) prints an auction version of the spec sheet: starting price, auction day and grade tiles, the translated sheet, and a set-your-maximum CTA; its route is `<car page>/spec-sheet`.
- **Motorcycles** — a dossier with `vehicleType: "motorcycle"` is a bike: its page is `/import-bikes/<slug>` (the "import <make> <model>" URL), it is listed on `/import-bikes`, and it is kept out of the car gallery, the preview strips, the upcoming-cars rail and the destination selector (the destination registry's rules are written for cars). The old `/b2c/gallery/<slug>` URL 308s to it. It renders through the same `GalleryDetailClient`, which drops steering, destinations, the spec-sheet PDF and the car FAQ for a bike and gives the inquiry form `vehicleType="motorcycle"`. Always build a vehicle's URL with `vehiclePath` (`src/lib/vehicle-type.ts`), never a literal `/b2c/gallery/`. Set it in `/admin/specs` (Vehicle type) or with `"vehicleType": "motorcycle"` in a `create-car-page.mjs` brief. **Bike routes** (2026-11-21, `src/config/bike-routes.ts`): `/import-bikes`, `/import-bikes-to/<country>` and `/import-bikes-from/<country>` render one body, `BikesLanding.tsx`, with the Japan page's country chips, panel, photo cards and form in one client tree (`BikeImportClient.tsx`). A bike is offered into every market on the destination registry (a motorcycle has no hand rule) — **an assumption pending the business's answer**, not a decided list — but none of the registry's copy is reused — it is all car rules — so every `-to-` page says only what `/import-bikes` says and canonicalises to it. `BIKE_SOURCE_SLUGS` is **empty** until the business names the countries we export motorcycles from (`brand-position.md` §11.3), so every `-from-` URL 404s. `ToolDemos vehicle="motorcycle"` drops the inspection card and the "Inspected" pip: no inspection standard is published for a bike.
- **Vehicle type on leads** (T-96, 2026-11-14) — `RequestForm` takes `vehicleType`: `"car"` (the default, every car page), `"motorcycle"` (a bike page, a motorcycle tag page) or `"choose"`, which shows a Car | Motorcycle choice on `/request`, `/embed/request`, a `/team` profile and a mixed tag page. It picks the make list (`makesFor`), the model lookup (`fetchModelsForMake(make, type)` asks vPIC for motorcycle models only) and hides the interior colour for a bike, and lands on `request.vehicleType`. Each car on the dealer form carries its own `vehicleType` in the `cars` jsonb (absent = car). The admin shows a Motorcycle badge and a vehicle filter. Trucks and sub-classes are not in yet.
- **Listing audience (B2C / B2B / Both)** — `audience` on a dossier (`b2c` default, `b2b`, `both`), set with *Listing for* in `/admin/specs`; read it through `parseListingAudience` / `onRetail` / `onDealer` (`src/lib/listing-audience.ts`). **B2C** is the retail page and every retail list; **B2B** is a dealer page at `/b2b/gallery/<slug>` and `/b2b/gallery` only — off the retail gallery, tag pages, strips, the upcoming rail and news cards, and its `/b2c/gallery/<slug>` URL 307s to it (as instructed 2026-11-20); **Both** is two pages, with the retail one canonical. Every retail query filters on `RETAIL_AUDIENCES`; `vehiclePath` / `carPath` give a dealer-only car its dealer URL. The dealer page is `GalleryDetailClient` with `side="b2b"`: no destination selector, no landed estimates, no retail FAQ, and the dealer inquiry form (`DealerInquiryForm`, B2B routing) opened on the cars step with this car named. On a car that can be exported LHD, a dealer in a market that drives on the right may send that inquiry for this one car (as instructed 2026-11-21, the stock list rule of 2026-11-16 extended) — `submitDealerInquiry` reads the listing by `dossierId` to decide it, never the browser, names the car from the listing and marks it LHD. Bikes are retail only. The side decides the PDF: a B2B sheet drops the markets list and the landed-quote box and ends with a plain contact strip; each car page downloads its own side's sheet (`src/lib/spec-sheet-route.ts`), and the editor's *Export PDF* follows the switch (for Both it asks which sheet) and asks whose contact details go on it — the exporter's own (resolved on the server from the session in `src/lib/spec-sheet-contact-server.ts`, never sent by the browser; team accounts only) or the general channels. **The page link prints only once the listing is live** — a sheet from a draft would point at a page that bounces to `/`. Every sheet carries up to eight photographs.
- **Slugs** (as instructed 2026-11-20) — every dossier is saved with a slug: the one typed, else built from the make and model (`autoSlug` in `src/lib/dossier-slug.ts`, which the editor also shows live while the listing is not live). A slug another dossier owns gets a short code from this dossier's own id (`ferrari-430-scuderia-5268`), never a counter and never a failed save.
- **Landing-page tags** — `tags` on a dossier are slugs, each a landing page at `/import/<tag>` ("Import Luxury Cars") listing every live vehicle carrying it, so a tag added in the admin is a new page with no code change. Separate from `searchTags`, the free-form gallery filters (`pt5654`, `graphite-black`), which would make junk pages. `src/config/vehicle-tags.ts` is the registry: a label, the vehicle type a tag is limited to, the older `searchTags` aliases that also count (so the existing dossiers populate the pages), and the `footer` flag for the footer's Import column. A tag page with no live vehicle is `noindex` and out of the sitemap; a free tag with none 404s. Its copy is the shared proposition with the label named in it (`tagIntro`) — no per-tag claim is written.
- **Car ↔ news linking** is two-way and either side can author it: a dossier's `newsSlug`, or an article's `linkedVehicleSlugs` in `src/config/news.ts`. `getCarsForNewsArticle` unions both and only returns Active dossiers, so unresolved slugs are skipped rather than breaking the article.

### CI/CD

`.github/workflows/ci.yml` enforces a `dev → staging → production` branch pipeline on PRs and runs lint (non-blocking), `tsc --noEmit`, and a dry `next build` (with mock env vars) as required checks.

### Editorial: blog vs news

Both are **informational** pages under `page-types.md` §1.1 — the subject is how something works in the world, not what Providence sells. Everything in §2 of that document applies to both: verified primary sources only for any tax, duty or government claim, a second independent source for anything load-bearing, and no pitching in the body. Two separate content systems, deliberately not merged:

- **`/blog`** — evergreen how-to guides in keyword clusters. Registry `src/config/blog.ts`, bodies `src/content/blog/`, schema `BlogPosting`. Gets updated, does not age.
- **`/latest-news`** — dated automotive reporting: new-model releases, industry moves, auction results, market data, and the tax/policy changes that move landed cost. Registry `src/config/news.ts`, bodies `src/content/news/`, schema `NewsArticle`. Ages, and is fed to Google News.

Adding a news article touches **three** files — `src/config/news.ts`, `src/content/news/<slug>.tsx`, and the `NEWS_BODIES` map in `src/content/news/index.ts`. Missing the third 404s the page.

News-only prose components (`PullQuote`, `Timeline`, `ProfileCard`, `ConfirmedLedger`) live in `src/components/news/newsProse.tsx`; the shared kit stays in `src/components/blog/prose.tsx`.

Feeds and discovery, all automatic: `/news-sitemap.xml` (Google News, 48-hour window), `/latest-news/rss.xml`, and `/latest-news/category/[category]` archives generated from `NEWS_CATEGORIES` (categories with no articles 404 by design).

**Before writing any news article, read `news-editorial-playbook.md` at the repo root.** It defines the target market (all RHD destinations, plus LHD for luxury, sports and hyper cars from Japan), the two reader segments, the relevance gate, the seven landed-cost lenses, the "Landed Desk" voice, the SEO/AEO spec and the mandatory fact-checking protocol. The repeatable weekly run — 20 publish-ready stories — is the `news-desk` skill (`/news-desk`).

**Every article carries three brand touchpoints** (`brand-position.md` §12, decided 2026-10-07): a publisher note under the byline, at most one contextual sentence-link in the body, and the closing CTA — all pointing at the one landing page that matches the article. They are wired through `src/config/article-ctas.ts`: a blog post sets its CTA with `blogCtaFields(ARTICLE_CTAS.<preset>)`, a news article with its `cta` field; `ArticleShell` and `NewsShell` render the publisher note and CTA from it. `src/config/__tests__/japan-uk.test.ts` fails any article whose CTA points outside `ARTICLE_CTA_ROUTES`.

**Japan → UK cluster.** Research base `japanese-car-import-uk-research.md` (every rule sourced and dated); guides in `src/config/blog-japan-uk.ts`; landing-page copy in `src/config/japan-uk.ts`. The landing pages state **no duty rate** (business decision 2026-10-07).

**Sri Lanka import rules cluster** (2027-01-01). Pillar `/blog/sri-lanka-vehicle-import-rules`, with the personal-import, dealer and taxes guides in `src/config/blog-sri-lanka-rules.ts`, 25 news stories in `src/config/news-sri-lanka.ts` and six calculators. Every rate lives once, in `src/lib/sri-lanka-import-tax.ts` (tested); every citation once, in `src/config/sri-lanka-sources.ts`. The calculators are registered in `src/config/sri-lanka-tools.ts`, each with its own page under `src/app/(marketing)/`, and go into an article with `<ToolEmbed id="tax" />`. When a gazette changes a rate, change the engine and its test, then the prose that quotes a worked figure. A new Sri Lanka story goes in `SRI_LANKA_NEWS_GROUPS` (`ClusterLinks.tsx`) so the pillar links to it; a test fails if it does not. The figure cards come from `scripts/make-fact-cards.mjs` and `scripts/briefs/sri-lanka-fact-cards.json`.

Three standing editorial rules: **never invent a tax, duty or registration-tax figure** — cite the revenue authority, date the check and add `<Disclaimer />`; **never forecast a currency** — name the pair, date the level, and say which side of the trade it lands on (a weak *source* currency makes the car cheaper; a weak *destination* currency makes everything dearer); and **a missing number is not a failure, a wrong number is.**

### Heading language: one heading says the whole thing

Section headings carry their own label. Do **not** stack a small eyebrow label
above a heading that then restates the same idea — fold the label into the
heading so one sentence does both jobs.

| Don't | Do |
| --- | --- |
| `Who we are` + `Not a marketplace. Not a broker network.` | `We are not a marketplace, and not a broker network.` |
| `The problem` + `Buying a car still means settling.` | `The problem is, buying a car still means settling.` |
| `How it works` + `Request it. We source it. It ships.` | `Here's how it works — you request it, we source it, it ships.` |
| `Our network` + `Eight offices. Forty-plus markets.` | `Our network is eight offices and forty-plus markets.` |

The rules:

- **One heading per section.** The label ("the problem", "our network", "the
  difference", "who we serve") becomes the subject of the sentence rather than a
  separate line above it.
- **Write it as a natural sentence**, not `Label: the thing`. A colon that just
  re-splits the two halves is the same mistake with different punctuation.
- **Keep it short enough to set at `text-5xl`** — one line of thought, usually
  under twelve words.
- **Replace the eyebrow's visual job with a rule, not with more text.**
  `SectionRule` is a 48 px metal line with a red tip, used above
  each H2 to keep the visual step down from one section to the next.
- **The one exception is an AEO direct-answer block**, where the eyebrow is the
  *question* a reader or an LLM would ask ("What is Providence Auto?") and the
  body is the 40–50 word answer. That question/answer pair is the whole point of
  the pattern — leave it alone.

This governs every marketing page, campaign page, car page, blog post and news
article written from now on, not just the page where it was introduced.

**A two-tone heading is allowed** (decided 2026-10-09): one heading, one
sentence, the second clause set in muted ink (`zinc-400` on white) —
"You choose the exact car, *and see the landed figure first.*" It is still
one heading with no eyebrow, so every rule above applies to it. Never on the
`/import-cars-from` keyword H1s. See `landing-page-playbook.md` recipe R1.

### Finishes: lacquer, silver, one blue accent, and one thin red

The site is painted like a car (business decision 2027-01-02). The finishes are
classes in `globals.css` — use them, never a hand-written gradient:

- **`.pa-gloss`** — the primary button on a light section. **`.pa-chrome`** —
  the primary button on a black one. **`.pa-lacquer`** — a black section or
  block. **`.pa-silver`** — a light panel. They are paint only: padding, radius
  and `transition-feedback` stay on the element. Each is one even satin tone with
  a lit top edge: no reflection stripe or metal gradient (round 3, 2027-01-02).
- **Red (`racing`) is one line or light per screen.** Never a button, a form, a
  price or a background: red already means "error" in the forms.
- **Blue (`sapphire`) is the one accent** (business instruction 2027-01-02): what is
  chosen, done or moving — the selected tab, ticks, progress bars, a finished
  stamp, link hovers, focus rings. `sapphire` on light, `sapphire-light` on
  black, `sapphire-mid` only for a ring that must show on both. Not a button or a
  section background. On the homepage, never `sky-` or `violet-` beside it.
- **Homepage sections fit in one screen on a laptop.** `--pa-screen` in
  `globals.css` is the height left under the fixed header; cap the picture with
  `lg:max-h-[calc(var(--pa-screen)-…)]` plus `w-full` (without it the cap narrows
  the picture). Check 1536×730 and 1366×650.
- **Silver is never text on white.** It is too faint to read.
- **The black hero is the homepage's alone.** Other pages stay mostly light.
- **Nothing is laid over a photo in `src/components/home/`** (business feedback 2027-01-02): no
  label, button, gradient or second picture on the car. Words go beside or under
  it. The six tiles share one size, one scale and one wheel line, and no car
  appears twice. Sources and licences are listed in `src/config/home.ts`.
- **The homepage has one motion idea: the showroom lights come on.** A photo
  brightens against the black behind it (`.pa-lights-now`, `.pa-lights`), a group
  dims around the item you rest on (`.pa-spotlight`), and the Export yard goes
  dark around one car (`.pa-yard`). Dim the picture itself, never lay a layer
  over it. New homepage motion extends this idea; it is not another fade-up.
- **The Request step's paints** are one photo recoloured in the file
  (`REQUEST_PAINTS` in `src/config/home.ts`). Resting on a country turns the
  globe to it through `DotGlobe`'s `focus` prop.
- **A replaced picture gets a new filename.** Cloudflare and browsers keep
  everything in `public/` for 30 days, so an overwritten file shows the old photo.
  A name used in the past and since deleted counts too: `git log --all -- <file>`
  must be empty. Reusing `tile-*` put round 1's rejected photos back on screen
  (2027-01-02).
- **Scroll-linked motion** is the `.pa-scroll-*` classes. Every clipping ancestor
  must use `.pa-clip`, never `overflow-hidden`: that makes a scroll container,
  the timeline attaches to it, and the animation silently stands still. Only
  `-approach` and `-sweep` are exempt, because they follow the page's own scroll
  (`scroll(root)`) — which is why `GradientMesh` can keep `overflow-hidden`.

The homepage is `src/app/page.tsx` plus `src/components/home/`, with its logos,
tiles and globe colours in `src/config/home.ts`. The destination list and the four
headline figures are in `src/config/destination-markets.ts`, shared with
`/about-us`. `src/components/home/__tests__/home.test.tsx` holds the content the
page must never lose.

### Secondary CTAs: one style, and always below the primary

A page has **one primary CTA** — the thing it exists to drive. On editorial
and campaign pages that is the black block (`BlogCTA` and its per-page
equivalents) or the inquiry form. Everything else that asks the reader to act
— the Google preferred-source opt-in, RSS, a newsletter, "browse the guides"
— is a **secondary CTA**, and there is exactly one treatment for it.

**Use `<SecondaryCTA>`** (`src/components/SecondaryCTA.tsx`), which applies the
`.pa-cta-secondary` surface defined in `globals.css`: a silver wash, a
sapphire hairline and a soft lift shadow. Do not hand-roll another bordered
`bg-zinc-50` panel — that is what the surrounding prose cards already look
like, so a secondary CTA built that way reads as body content and is skipped.
That is the exact failure this style was introduced to fix.

The rules:

- **Never place a secondary CTA above the primary one.** Nothing competes with
  the main CTA. In practice that means after `<BlogCTA />`, after the inquiry
  section, at the foot of the page — not between the article and the CTA, and
  not immediately above a form.
- **One secondary CTA per page.** Two of them is a menu, and a menu converts
  worse than either option alone.
- **It stays light.** The primary CTA owns black. A secondary CTA that also
  went dark would compete with it, which defeats the point.
- **The heading rule above still applies** — `title` is one full sentence, no
  eyebrow label above it, and `body` (optional) carries a real fact rather
  than restating the heading.

### SEO & AEO: standing requirement for every new page

**Before creating or publishing any new page** — marketing/campaign page, car page (spec dossier), blog post, or news article — read `seo-aeo-optimization-guide.md` at the repo root. It is the canonical SEO/AEO playbook: user-intent identification, keyword/entity research, on-page copywriting (title tags, meta descriptions, header hierarchy), the technical SEO checklist, JSON-LD structured-data selection, and AEO/LLM optimization (featured-snippet answers, tables/lists, E-E-A-T). Run every new page through its Phase 1–5 process and the final pre-publishing checklist before treating the page as done.

**Before auditing the site, or planning or building any public page, read `seo-page-rules.md` at the repo root.** It maps every search for what we offer — source, destination, vehicle class (cars, motorcycles, trucks), make, model, audience (direct buyers, dealerships, vehicle brokers) and service — to the one page type that owns it, and gives each page type its agreed structure (elements, H1, H2s), its technical rules (metadata, served HTML, schema, links, sitemap, indexing minimum) and its tests. Its section sets are the agreed structure under `page-types.md` §3 (2026-11-03): they fix structure, not wording, so a landing-page plan is still agreed before copy. The term pool behind it is `search-query-map.md`.

Every new page ships with all of the following by default — a page missing any of these is incomplete, not "SEO to follow up later":

- **Title tag** — under 60 characters, primary keyword near the front, unique per page. Set via `export const metadata: Metadata`, following the existing pattern in `src/app/(marketing)/*/page.tsx`.
- **Meta description** — under 155 characters, includes a call to action.
- **Open Graph + Twitter Card, with a visible preview image** — `openGraph.images` must include explicit `width`/`height` (1200×630) on a real, reachable image URL. A missing/404 image or one without declared dimensions will fail to render in link previews on Slack/LinkedIn/X/iMessage. Verify with `curl -o /dev/null -w "%{http_code} %{content_type}"` on the exact image URL before shipping.
- **Canonical URL** — `alternates: { canonical: PATH }`.
- **Structured data (JSON-LD)** — match the schema to the page's core entity per the guide's Phase 4 (Product/Service, Article/NewsArticle, FAQPage, LocalBusiness, ItemList, etc.) — see existing examples in `src/app/(marketing)/indian-manufactured-cars/page.tsx` and `src/content/news/`.
- **One H1, hierarchical H2/H3s**, BLUF-style copy (answer the primary question in the first ~100 words), and at least one direct 40–50 word answer to a likely AI/voice query, for AEO.
- **`robots` metadata set explicitly** (`index: true, follow: true`) unless the page is intentionally noindexed.

This is additive to, not a replacement for, the per-content-type rules above — `sourcing-analyzer-methodology.md` still governs the sourcing tool's numbers, and `news-editorial-playbook.md` still governs news articles' voice and fact-checking.

### Landing pages: one keyword, one simple template

**First, the process gate — `page-types.md` §3.** Nothing goes on a landing page by default. When a landing page is requested: research the SEO for the exact phrase first, come back with **the content sections needed to rank for it**, and ask your questions **before** writing any claim or any passage of prose. General copy about what Providence offers or handles is allowed on a landing page **only when the business asks for it on that page** — never reached for to fill a section. The section list below is the *agreed outcome* of that process for the `/import-cars-from` country pages, not a default to apply to the next page.

**When proposing sections, draw them from `landing-page-playbook.md`** — the pattern library (hero diagram, audience tabs, the tools demonstrated, the landed-quote structure, the five steps, the form), the copy constructions, the motion tokens and the build recipes, from a teardown of surge.cloud. It ranks below every source-of-truth document and is never a default section list.

Every landing page is built for **the phrase a buyer types**, and nothing
else. The keyword goes in the URL slug, the title tag, the H1, the first
sentence and the H2s, verbatim — `/import-cars-from/australia`, "Import Cars
from Australia", "How to import a car from Australia in five steps". An
internal name for the thing ("source", "network", "hub") never reaches the URL
or a heading if buyers do not search for it. The `/source-cars-from` pages were
renamed to `/import-cars-from` on 2026-09-24 for exactly this reason.

**Split the intent: the guide informs, the landing page converts.** Every
country has two pages that sound alike and must not compete:

| Page | Intent | Owns the query | Ends with |
| --- | --- | --- | --- |
| `/blog/how-to-import-a-car-from-<country>` (+ the cost, documents and best-cars posts) | Informational — researching | "how to import a car from Australia", "cost to import a car from Australia" | A `BlogCTA` whose button is the transactional keyword ("Import a car from Australia") and goes to the landing page's form |
| `/import-cars-from/<country>` | Transactional — ready to import now | "import cars from Australia" | The inquiry form |

So the landing page's title says "Get a Quote", its headings speak to someone
acting ("Import your car from Australia in five steps", "Your landed quote
covers five costs"), and its FAQ is pre-purchase only — quote, payment,
timing, delivery. It never uses "How to …" or "How much does it cost to …?" as
a heading and never lists the cost keyword; it links to the guides that own
those phrases instead ("Researching first? Read our guide…"). The guides, in
turn, never target "import cars from X". The CTA wiring lives in `post()` in
`src/config/blog-countries.ts`.

**A landing page is our process for one service — not a general guide, and not
a feature about the place.** It states the facts a buyer needs in order to act
and links the guide that owns the explanation; it does not teach the mechanism
(`page-types.md` §3.7). The ten sections below are the list agreed for the
country pages. Write those, and stop:

1. **H1 = the keyword.** Directly under it, a **40–55 word direct answer**
   starting "You can …" that names our own team, the inspection before payment
   and the one landed price. It is the BLUF paragraph and the AI-answer extract.
2. **The facts, as a `<table>`** — drive side, where we buy, the history check,
   ports, transit, where we ship. Plain values, no adjectives.
3. **The steps, as an `<ol>`** — "Import your car from X in N steps" — with a
   link to the how-to guide for readers still researching.
4. **What the quote covers** — the cost *components*, never an invented
   figure — linking to the cost guide for the full breakdown.
5. **The documents**, as a list.
6. **The cars people commonly import**, as text, not a photo grid (each photo
   is one more thing that can fail `car-imagery-checklist.md`).
7. **Our office**: address, phone, email, hours and what the team does.
8. **The inquiry form** — the primary CTA.
9. **The FAQ, pre-purchase questions only, rendered as plain `<h3>` + `<p>`**,
   not an accordion: a collapsed accordion keeps its answers out of the served
   HTML. The FAQPage JSON-LD must read the same list the page renders (see
   `countryFaqs()`).
10. Related guides, the other countries, then the one secondary CTA.

What does **not** go on it: a manifesto, a "why this country is special"
feature block, a stats strip of claims nobody searches for, a country's
industrial history, or any line whose only job is atmosphere — "built for the
worst roads on earth" is a headline for an ad, not a landing page. If a fact
is specific and useful (the PPSR check in Australia, the auction sheet in
Japan), it goes in the facts table, a step or one FAQ answer — one line, not a
section.

The country pages live in `src/config/countries.ts` and render through
`src/app/(marketing)/import-cars-from/[country]/CountryLanding.tsx`; the
standard FAQ and the test that enforces title length, description length,
answer length and "only Japan bids at auction" sit beside them. Add a country
by adding an entry — never by forking the template.

**Destination pages ("Import a car to <country>")** share one template,
`src/app/(marketing)/import-cars-to/[destination]/DestinationLanding.tsx`. A
country is one entry in `DESTINATION_PAGES`; how to add it is at the top of
`src/config/destination-page.ts`. A fact read from an authority names its
`source`, and a page with fewer than five of those, or no source route with a
sourced rule, is `noindex` and out of the sitemap until it has them.

### Car imagery: the car must exist, match, and carry the right plate

**Before adding or replacing any photograph of a car** — on a car page, a
country page, a campaign page, a blog post, a news article or an OG image —
run it through `car-imagery-checklist.md` at the repo root. The short version:

- **The make and model must exist**, confirmed on the manufacturer's site or a
  named motoring publication — never a render, a forum or a guess.
- **The photo must show the make and model the copy names** (and the
  generation, if named). Check badges and lights; alt text describes what is
  actually in the frame.
- **A visible number plate must match the page's country, or be removed** —
  dealer placards, trade plates and background cars included. Remove one with
  `scripts/blur-plate.mjs`, on every size of the image.

### The look: one accent, one opening, sections that fit a laptop

Agreed on the homepage and applied to the whole public site on 2027-01-02:

- **One accent: sapphire** (`--color-sapphire`, `-deep` for its hover,
  `-light` on black). Selected states, links and icons use it; primary buttons
  stay black (`.pa-gloss`), or `.pa-chrome` on a black section. No purple,
  sky blue or amber as decoration, no gradient text, no glow blobs, no glass.
- **A landing page opens with `<PageHero>`** (words left, one clean photo right;
  `compact` when the opening also holds a country picker). **Nothing is laid
  over a photograph** — no wash, text or colour. Its alt text and focal point
  live in `src/config/hero-photos.ts`.
- **A heading and its content fit one laptop screen (1536×730)** wherever the
  content allows: lists of equal items go in one or two rows of columns, never a
  tall single column. `cardColumns()` (`src/lib/card-columns.ts`) picks the
  columns so no card is left alone on the last row; `<ValueProps>` is the
  reasons-to-import block.
- **Text is at least 12 px and 4.5:1**: `zinc-500` or darker on white,
  `zinc-400` or lighter on black. Labels are sentence case, not spaced capitals.

### Motion and interaction: read the rule book first

**Before adding, changing or reviewing any animation or interaction on any
page** — a reveal, hover or press state, accordion, step change, drawer,
carousel, drag, counter, canvas loop or scroll effect — read
`motion-interaction-rulebook.md` at the repo root. Every time, not "when in
doubt". It is the web translation of the Fluid Motion spec (2026-10-27), and
for anything that moves it outranks `landing-page-playbook.md` §4.9/§10.3.

The short version:

- **Name the kind of motion first** (rule book §2: appearance, feedback, state
  change, enter/exit, direct manipulation, scroll-linked, ambient) — the kind
  picks the mechanism. Appearance is still `<Reveal>`.
- **Anything a person causes moves on a spring token** from
  `src/lib/fluid.ts` — `springTransition()` for framer-motion, the
  `--pa-spring-*` pairs in `globals.css` for CSS. Never an ad-hoc
  `duration`/`ease`. Default `smooth`; `throw` only after a flick.
- **Feedback on press, everything interruptible, input never locked, exits
  mirror entries, never hijack the page scroll.**
- **Custom draggables** track 1:1 after 10 px, rubber-band past their bounds,
  project the flick to a snap point and hand the release velocity to the
  spring — the loop in rule book §6, built on `fluid.ts`.
- **Only `transform` and `opacity` per frame; reduced motion shows the
  finished state.**
- The CSS spring tokens are generated by `cssSpring()`; `fluid.test.ts` fails
  if they are hand-edited out of step.

### Route Structure

```
/                          Public marketing home
/(static)/b2b|b2c|saas    Marketing landing pages
/(static)/b2c/gallery      Vehicle gallery + [id] detail
/(static)/b2c/gallery/[id]/import-to-[destination]
                           One car, into one market — shareable per-country URL
/campaigns/[slug]          Dynamic campaign pages
/auth/*                    Sign-in, sign-up, password reset
/request                   Customer car request form
/team                      Owns "car import consultant" (free consultation, by destination, source country and car type; copy in src/config/team-page.ts)
/team/[slug]               One consultant's page
/track/[id]                Request tracking by ID
/dealer-dashboard          Dealer interface
/ireland-cost-calculator   Landed cost calculator tool
/blog, /blog/[slug]        Evergreen import guides
/import-bikes              Motorcycles landing page ("import bikes")
/import-bikes/[slug]       One motorcycle — "import <make> <model>"
/import-bikes-to/[destination] "Import bikes to <country>" — canonical to /import-bikes
/import-bikes-from/[source]  "Import bikes from <country>" — 404s until sources are named
/import/[tag]              One page per landing-page tag ("Import Luxury Cars")
/latest-news               Automotive news index
/latest-news/[slug]        News article
/latest-news/category/*    News category archives
/latest-news/rss.xml       RSS feed
/news-sitemap.xml          Google News sitemap
/import-japanese-cars/uk   Japanese cars into the UK (main landing page)
/import-japanese-cars/uk/personal-buyer   B2C: one car, for yourself
/import-japanese-cars/dealership          B2B: UK dealerships buying Japanese stock
/import-cars-from          Import-from hub (was /source-cars-from, which 301s)
/import-cars-from/[country] One page per country we buy in
/import-cars-to/[destination] One page per country we ship to, once written
/import-cars-to-ireland    Ireland's page: same template, older address
/import-cars-from/japan/auction-cars        Upcoming Japanese auction cars
/import-cars-from/japan/auction-cars/[slug] One auction car (indexed until its auction day)
/b2b-inquiry               B2B inquiry landing page: market check + 3-step dealer form (contact first, dealership optional)
/b2b/gallery               The listings set to B2B or Both in /admin/specs
/b2b/gallery/[id]          A car's dealer page — dealer form, dealer PDF
/admin/dealer-inquiries    The dealer inquiries it produces
/available-cars            The stock list: every team member's cars, indexable; dealers select cars and send one inquiry
/admin/stock               Each salesperson's stock list (admins: every list)
/admin/stock/history       Every change to the stock list (admins only)
/admin/*                   Protected admin dashboard
/api/v1/*                  REST API routes
```

### Server Actions

All mutations go through server actions in `src/actions/`, not API routes. Key actions:
- `submitCarRequest` — creates Request, assigns agent (profile-page pin to that person whatever their position, then a rep link, else round-robin across **B2C Sales** and **Sales**), sends email alerts. B2C leads are shared between **Kisal and Chathuranga** (business instruction 2026-11-25), by role: those two are to hold B2C Sales. A turn belongs to whoever the rotation gave the lead to, read back from the first `Reassigned` history entry's `previousOwnerId` (`rotationTurnOwner`), so reassigning a lead by hand, or creating one from a KYC, never uses or frees a turn

**Hard rule — one account takes every lead** (`ALL_LEADS_OWNER_EMAIL` in `src/lib/lead-routing.ts`): while set, every B2C lead *and* every dealer inquiry goes to that account ahead of everything below except a page owner, recorded as `assignmentMethod: "hard-rule"`. **Off (`null`) since 2026-11-12** — it held Amy for one day (2026-11-11); she now takes only her page and her rep link (below). The machinery stays for the next time it is asked for.

**Page owners — ahead of everything** (business instruction 2026-11-12): `PAGE_LEAD_OWNERS` in `src/lib/lead-routing.ts` maps a page's pathname to one account, and every inquiry sent from that page goes to it first, rep links included — **`/import-japanese-cars/dealership` → Ishak** (dealer form) and **`/japanese-luxury-cars-lhd` → Amy** (B2C lead form). The dealer form sends `pagePath` (`window.location.pathname`); the B2C form sends the full `pageUrl`, read through `pagePathFromUrl` — never `source`, which a `?ref=` can replace. Recorded as `assignmentMethod: "page-owner"`; an account that is missing or banned falls through to the rest, with a warning in the server log.

**Except where the page shows the rep** (business instruction 2026-11-19): on a page in `REP_LINK_BEATS_PAGE_OWNER` — today only `/import-japanese-cars/dealership` — a valid rep link from **any** sales position (B2C Sales, B2B Sales or Sales) beats the page owner, because the page shows that person's own name and photo (`src/components/RepConsultant.tsx`, looked up by `getRepConsultant`: published sales profile first, then the account; an alias shows its own name, `?rep=shiraz` → "Shiraz"). The served HTML stays the page owner's, and the swap reads `currentRepCode()`, the same precedence the form uses at submit. A rep code that matches no one in a sales position leaves the page, and the lead, with the owner. Copy that names the consultant uses `consultant.name` and no pronoun for them (`src/lib/__tests__/rep-consultant.test.ts`).

**Held out of every rotation** (`ROTATION_EXCLUDED`, business instruction 2026-11-12): **Amy** takes only leads routed to her by name — her page, `?rep=amy`, her own profile page — and never a B2C or dealer rotation turn, whatever her position. Strict: if she were the only one left, the lead goes unassigned rather than to her.

**Page rotations** (`PAGE_ROTATIONS` in `src/lib/lead-routing.ts`, business instruction 2026-12-02): a page whose B2C leads are shared across **everyone in any sales position** (B2B Sales included) in weighted cycles, recorded as `assignmentMethod: "page-rotation"` and kept out of the B2C rotation's history. A rotation covers its path and everything under it. **`/b2c/gallery/toyota-hilux-2026-india`** (and its `/import-to-*` pages): **Kisal and Chathuranga take two leads a cycle, everyone else one** (`pickNextInWeightedCycle`, a sliding window one cycle long, so a newcomer slots in once rather than catching up). It sits below a profile-page pin and a **rep link, which keeps its customer** (business answer 2026-12-02), and above a country owner and the B2C rotation. `ROTATION_EXCLUDED` (Amy) stays out. Weights are keyed on email; a weighted email with no active sales account is logged and skipped.

**Rep links** (`src/lib/rep-link.ts`, business instruction 2026-10-16): any page with an inquiry form takes `?rep=<name>` (or the bare `?<name>`), where the name is the part of a salesperson's company email before the @ — `?rep=shaq` → `shaq@providenceauto.uk.com` — or a customer-facing name listed in `REP_LINK_ALIASES` (**`shiraz` → Abdallah**). Every inquiry sent on that visit, B2C or dealer, goes to that person, **ahead of a country owner** and the rotation, recorded as `assignmentMethod: "rep-link"` (kept out of the rotation's history). Any sales position qualifies, whichever kind of lead it is, and `DEALER_ROTATION_EXCLUDED` does not apply: a dealer who came through Chathuranga's own link is his. Anyone else, or a departed name, falls back to normal routing. `<RepLinkCapture />` in the root layout remembers the name for **`REP_LINK_DAYS` (7) days** in localStorage (Meta's click window), because Meta-ad visitors come back later in a new tab or their own browser; a newer rep link replaces it. The car page's destination picker keeps `?rep=` when it rewrites the URL (`repSearch`), so "Open in browser" from an in-app browser still carries it, and a `?rep=` value with URL debris after it (`shiraz?utm_source=fb`) still reads as the name. Only a `/team/[slug]` profile-page pin beats it.

**Lead origin** (`src/lib/lead-attribution.ts`): every B2C lead stores the full `landingUrl` (first URL of the tab, query string and all), the `pageUrl` it was sent from, the landing page's `referrer`, and the `repCode` the browser sent **whether or not it matched** — shown under *Lead Origin* in the lead's details. `source` stays the bare pathname the dashboards group by. Use these to answer "why did this lead go to that person?" before changing routing.
- `dealer-inquiry-actions.ts` — `submitDealerInquiry` (public, from `/b2b-inquiry`) and the `/admin/dealer-inquiries` actions. See "B2B inquiry page" below.

### B2B inquiry page (`/b2b-inquiry`)

A landing page built around one action — a dealership sending a sourcing inquiry — built on 2026-09-29 to the sections the business asked for: the market check, the shared value proposition *without* the dealer platform, and each source market's speed (ports and sea transit, read from `COUNTRY_PAGES` so they never drift from the `/import-cars-from` pages). The rules that matter:

- **The market check never prints the destination list.** It answers from `DESTINATIONS` (`src/lib/dealer-markets.ts`, server-side): a destination whose traffic keeps left (every one but Germany — `drives` on each registry entry) → "yes"; a left-traffic country we don't list (`LEFT_TRAFFIC_COUNTRIES` in `src/config/dealer-sourcing.ts`) → let through, flagged "not on list" for the consultant to confirm; right-traffic → pointed at `/japanese-luxury-cars-lhd`. The copy says "drive on the left", never "RHD market" — see the note above `listed()` in `src/config/destinations.ts`.
- **One set of rules on both sides.** `src/lib/dealer-inquiry.ts` holds every validator; the form runs them for inline errors and `submitDealerInquiry` runs them again before storing anything. The WhatsApp number is checked with libphonenumber's *max* metadata against the dealer's own country (the default metadata only checks length); the form loads it lazily.
- **Assignment** (`src/lib/lead-routing.ts`): a country owner first (`DEALER_COUNTRY_LEAD_OWNERS`), then a least-recently-assigned rotation across **B2B Sales** and **Sales** — its own rotation, separate from B2C leads — under a transaction-scoped advisory lock, stamped with the database clock once the lock is held, so two submissions can't land on the same person. **`DEALER_ROTATION_EXCLUDED` keeps Chathuranga out of it** — keyed on his account email (`chathuranga@providenceauto.uk.com`, business instruction 2026-09-30), never on the name, which is common enough to catch someone else. An exclusion never falls back to the excluded person: the inquiry goes unassigned and the alert goes to the general inbox. **Every Malta and Cyprus dealer inquiry goes to Shaq** (country owner; Cyprus since 2026-09-30, Malta since 2026-10-14). B2C leads have no country owners: every one goes to B2C Sales (2026-10-14).
- **Abuse limits** (`src/lib/rate-limit.ts`, in memory): 5 complete requests an hour per client address and at most 2 receipts a day per inbox; a failed insert gives its hit back, and loopback addresses (a local server) are never limited. The receipt's subject carries only our reference, never dealer-typed text.
- **It is framed on the inquiry, not on "dealer car sourcing"** (business instruction 2026-09-30): `/b2b` keeps that phrase, and a test fails if this page's title, H1 or description reaches for it.
- **The per-car vocabulary is shared** with the B2C form through `src/lib/vehicle-inquiry.ts` (makes, year presets, mileage, timelines, the NHTSA model lookup) and `src/components/DualRangeSlider.tsx`, so the two forms can't drift apart.
- `admin-actions.ts` — user/request management for admin
- `pdf-actions.tsx` — PDF generation for dossiers
- `spec-actions.ts` — SpecDossier CRUD
- `tracking-actions.ts` — shipping status updates

### Auth & Roles

Better-Auth custom fields on users: `role` (user/Staff/Admin, or a sales position), `isBanned`, `badges`, `whatsappNumber`.

**Sales positions** (business instruction 2026-10-14) are roles set on `/admin/users`: **B2C Sales** takes every lead except dealer inquiries, **B2B Sales** takes dealer inquiries, **Sales** takes both. The lists and the `takesB2cLeads` / `takesDealerLeads` / `isSalesRole` helpers live in `src/lib/lead-routing.ts` — compare roles through them, never against the literal `"sales"`, which would leave the two new positions out. Roles are stored with inconsistent capitalisation across environments, so the helpers normalise. Social providers: Google, Facebook, Discord. No `middleware.ts` — route protection is handled at the component/action level.

### shadcn Components

Run `npx shadcn@latest add <component>` to add UI components. They land in `src/app/components/ui/` (per `components.json` alias config). Import from `@/app/components/ui/<component>`.

### Server Actions Body Size

`next.config.ts` raises the server action body limit to 32 MB to support large image/PDF uploads.
