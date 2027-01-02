# Providence Auto — Business Context

This is the central source of truth for **what Providence Auto is and how it
operates**, as distinct from `CLAUDE.md`, which documents the codebase. Read
this before writing or editing anything customer-facing — marketing copy, a
campaign page, a blog post, a news article, sales-profile content — and before
answering a question about the business itself.

It was assembled from the codebase (the copy that is actually live, the
`config/` registries that drive it, and the standing docs below) and from the
precision corrections made across this account's working sessions — several of
which exist specifically because a claim on the site had drifted ahead of
what the business actually does. Section 11 logs those corrections and their
reasoning so the same drift doesn't happen twice.

This doc is **prose and facts**, not a copy-paste source. Don't lift sentences
from here directly into a page; write the page in that page's own voice
(§7) and cite this document for the facts, not the wording.

---

## 1. What Providence Auto is

**Providence Auto** is the trading name of **Providence Trading Limited**, a
vehicle sourcing and export group with 15+ years of trading history. It is
not a marketplace and not a broker network: it buys, inspects and ships cars
itself, through its own people, rather than subcontracting to exporters it
never speaks to.

Registered head office: 468 Church Lane, Kingsbury, London NW9 8UA, UK.

**What it exports:** **cars, motorcycles and trucks**, of any make (recorded
2026-11-03). The grade and inspection rules in §2 are stated for cars. No
grade or inspection standard is published for motorcycles or trucks, and no
page states one.

**Scale:** 15+ years trading, our own teams in seven countries, and **200+
dealership clients globally** (figure supplied by the business on
2026-09-23; it replaced the "40+ retail sourcing markets" tile on
`/about-us`). **There is no "40+" or "100+" sourcing-markets figure:** the
business withdrew it on 2026-11-03 — we export from the seven countries in
§3 (and South Africa for dealers), not from 40+ markets. Never write it.

**The position, in one sentence:** Providence Auto gives you direct access to
the world's car auctions and dealer networks — plus the tools, documentation
and people on the ground to use that access with confidence. **You import the
car; we make it possible.** (The customer imports and Providence exports —
never *buy* and *sell*; `writing-angle.md` §10, decided 2026-10-09.)

This is a deliberate move away from the concierge framing the site used until
August 2026 ("we buy your car and deliver it to your door"), for two reasons:
that framing promised more than the operation delivers (§4), and it made
Providence the hero of a transaction that belongs to the customer. The full
reasoning, the four pillars and the competitive frame are in
**`brand-position.md`**; the sentence-level rules for writing it are in
**`writing-angle.md`**. Read both before writing customer-facing copy.

## 2. How the business actually operates

The five-step pipeline, consistent across every source country:

1. **Find it** — the local team searches for the exact model, grade, colour and
   spec requested. **In Japan, most private-buyer (B2C) cars are bought from
   dealers across the country**, and the team also bids at the graded
   auctions up to the buyer's approved maximum — so Japan copy says "dealers
   and auctions across Japan", never the auction alone. **Auction bidding
   happens in Japan only.** In the other six countries we buy from dealers and
   fleet disposals (and, in the UK, from specialist retailers and private
   sellers) — never "at auction", so no page may claim bidding or auction
   buying outside Japan.
2. **Inspect it** — a multi-point physical inspection (engine, transmission,
   underbody, electronics, panel gaps, interior), photographed. **We only
   source Japanese cars graded 4.0 and above** on the auction scale (never
   3.5). If the car doesn't match its grade, it doesn't ship, and the customer
   isn't charged.
3. **Clear it for export** — deregistration, the export certificate with
   certified mileage, any pre-shipment inspection the destination requires
   (JEVIC, QISJ, KEBS and similar), biosecurity cleaning where needed. This is
   real: Providence's own local office is the exporter of record in every
   source country. **This is export-side clearance in the source country —
   see §4 for the separate, much narrower, import-side claim.**
4. **Load and ship it** — RoRo or container, under marine insurance, with
   milestone tracking.
5. **Land it** — the full landed price worked out up front and itemised in
   two parts: the CNF price paid to Providence (the car, freight and marine
   cover to the destination port), and the duty and local VAT/GST paid by the
   buyer to their own customs authority on arrival. Quote the figure as one
   complete number, but never as one payment — see §4.2.

**Payment protection:** funds are held securely and released only once the
vehicle is confirmed, inspected and cleared for shipment — the customer sees
the inspection before Providence spends their money.

**One named consultant** owns each import from first message through to
arrival, rather than a shared inbox or round-robin handoffs.

## 3. The geography — three different lists, not one

This is the single most-corrected category of mistake on the site, because
three genuinely different claims share vocabulary ("seven countries", "we
buy", "offices"). They must not be used interchangeably — even now that
presence and source name the same seven (since 2026-09-23), because a
presence-only country could be added again.

| List | Count | What it actually means | Canonical source |
|---|---|---|---|
| **Presence** | 7 | Countries where Providence has its own people/operations teams. Since 2026-09-23 this is the same seven as the source list — Sri Lanka is no longer claimed as an office, a presence or an operations hub. | `OFFICE_COUNTRY_NAMES`, `OFFICE_COUNTRIES_SENTENCE` in `src/config/countries.ts` — kept as separate names from the source list so a presence-only country could be added later without touching every call site. |
| **Source** | 7 | Countries Providence actually **buys cars in**. Identical to presence today. Dealers are also offered **South Africa** as a dealer-channel source market (below) — it is not one of the seven. | `SOURCE_COUNTRIES_SENTENCE`, `COUNTRY_PAGES` / `SOURCE_COUNTRY_PAGES` in `src/config/countries.ts` |
| **Destination** | 34 (as of 2026-09-24) | Markets Providence ships **to**. Includes Sri Lanka, which is a destination market only. A country can be in more than one of these lists (Australia, New Zealand, Thailand, India and the UK are sources and destinations; South Africa is a destination and a dealer-channel source). | `DESTINATION_REGIONS` in `/about-us` (`src/app/(marketing)/about-us/page.tsx`) |

**Left-driving countries that are not on the destination list** (decided
2026-11-03): `LEFT_TRAFFIC_COUNTRIES` (`src/config/dealer-sourcing.ts`) holds
73 countries that drive on the left, and 40 of them are not destinations. They
stay off the list for now: no page claims them, no page is built for them, and
no count includes them. The `/b2b-inquiry` market check still lets a dealer from
one of them through, flagged for the consultant to confirm the route.

**Left-hand-drive markets** (decided 2026-11-03): into a country that drives on
the right we export **luxury, sports and hyper cars from Japan** — the US and
Canada included — and nothing else. Germany is the one LHD country on the
destination list; the proposition itself is `/japanese-luxury-cars-lhd`. Every
LHD page states that market's hand and age rule from its primary source, or
says nothing about it.

**Sri Lanka specifically:** we ship into the market and support buyers through
its (notoriously complex) import process — but Sri Lanka is not a
vehicle-manufacturing country, Providence does not buy cars there, and since
2026-09-23 the site claims no office, team or operations hub there either. It
belongs in the **destination** list only. Added to `DESTINATION_REGIONS` on
2026-08-25, taking the count to 29.

> **Sri Lanka has a market-specific channel policy — see §14.** Read it before
> planning any campaign, ad targeting, focus list or outreach that involves
> Sri Lanka. It is a decision input and never becomes public copy.

**South Africa specifically (since 2026-10-26):** a destination market, and a
**dealer-channel source market only**. Dealers can name it as a market to
import from on `/b2b-inquiry`, and that page counts it ("eight markets"). It
is not a presence or office country, it has no `/import-cars-from` page, and
it is not offered for B2C sourcing — so it never joins the seven in
`SOURCE_COUNTRIES_SENTENCE`, `COUNTRY_PAGES` or any consumer copy. No ports
or sea-transit figure is published for it until one is reviewed. Canonical:
`DEALER_SOURCE_MARKETS` / `DEALER_ONLY_SOURCE_MARKETS` in
`src/config/dealer-sourcing.ts`.

**"Office" language is a presence claim, not a real-estate claim.** The site
does not have a walk-in office the public can visit in all seven presence
countries — only **London** is a registered, visitable head office. Public
copy should say "our own people/teams", not "our offices", except for the UK.
See §5.1.

**Destination-market count is a moving number.** 34 is the count on
`/about-us` as of 2026-09-24, when Grenada, Zambia, South Africa, India and
Fiji were added (29 → 34). The `/b2c` hero stat is typed by hand — a Next page
file cannot export the list — so update it in the same change. It is a literal
count of `DESTINATION_REGIONS` — the page derives its own headline and stat
tile from `.length`, so they can't silently disagree with each other again.
Two other lists have **not** been reconciled to that count and are known
stale — see §9.

## 4. What Providence does *not* do — the over-claim boundary

Three service claims have been walked back this cycle because they promised
more than the business actually delivers. This is the standing rule now:

### 4.1 Customs clearance: supported, never performed

**Providence does not clear customs on the import side in any country —
Ireland included.** Until 2026-09-18 Ireland was carved out as "the one market
where we take it the whole way"; the business retired that claim on
2026-09-18, and the documents followed on 2026-09-23. Ireland is CNF to an Irish
port like every other destination. We support the clearance in full — the
declarations prepared, the VRT calculated, the NCTS pack assembled — but the
clearance itself, and anything past the port, is not ours to take
responsibility for. And per §4.2, the duty, VAT and VRT are the buyer's to pay.

Everywhere, the correct claim is **clearance support**, not direct
execution: "clearance support at Mombasa", "we support your car's clearance
through Dar es Salaam" — never "cleared through X for you" or "we clear at
X". This was wrong on the Japan and India campaign pages for nine
destinations (Kenya, Tanzania, Uganda, Mauritius, Seychelles, Trinidad &
Tobago, Jamaica, Grenada, Sri Lanka) plus a blanket "fully cleared" in each
page's empty state, all corrected 2026-08-25.

**Source-side export clearance is a different, accurate claim and is not
affected by this rule** — Providence's own office genuinely does clear cars
for *export* in Japan, the UK, Australia, India and Thailand (§2, step 3).
The distinction is direction: export clearance in the country we buy from is
real; import clearance in the country we ship to is supported, never performed.

### 4.2 Registration taxes are the owner's to pay

**Providence does not pay a customer's registration or import taxes.** VRT,
VAT and duty are charged to the *registered owner*, so the payment is made in
the customer's name — Revenue and its equivalents bill the person the car is
registered to, not the agent.

What we actually do, and what the copy may say: calculate the figure before
the customer commits, prepare and file the declarations, book the NCTS (or
equivalent) appointment, and hand over a completed, checked document pack.

Corrected across the Ireland pages on 2026-08-25, where the copy had said "we
calculate, declare and pay all three on your behalf", "VRT payment. You do
nothing", "Zero forms for you — not one" and "VRT paid".

### 4.3 Delivery: CNF, not door-to-door

Providence quotes and delivers **CNF (Cost and Freight) — to the destination
port**, not door-to-door, **in every market, with no exceptions** (since
2026-09-23). The last-mile handover, customs clearance and registration in the
buyer's own country are the buyer's responsibility everywhere. What we do at
that end is documentation and support: we prepare the declarations and the
registration paperwork — Ireland's NCTS pack, the UK's NOVA and DVLA forms —
explain each step, and stay on the file with the buyer. Name those as prepared
documents, never as registration or delivery done for the buyer.

Correct language: "shipped to your port, with clearance support and the full
document pack", "marine cover on the voyage… to the port of arrival", "At
destination port → Handover" (not "Delivered"). Never "door-to-door", "delivered
to your door" or "end-to-end delivery".

**The one exception: UK dealerships** (business answer 2026-11-12, Q13). For a
UK dealership importing with us, Providence **arranges** the UK side once the
car has landed: the road-legality conversion (speedometer and rear fog light),
the MOT and the DVLA registration — in the dealership's name. Write it as
*arranged*, naming the three, never as "included", "end-to-end" or "we handle
it". Unchanged by it: we ship CNF to a UK port; the import entry, duty and VAT
are still the dealership's, through its own customs agent (§4.1, §4.2); and
the costs of the conversion, MOT and registration sit on the dealership's side
of the landed figure. It applies to UK dealerships only — a private buyer in
the UK, and every other market, stays on the paperwork-prepared rule above.

### 4.4 Presence vs. visitable office

Don't say "you're welcome to visit any of our offices." Say Providence has its
own people/teams in seven countries, and that **London** specifically is
visitable. See §5.1 for the corrected FAQ wording.

## 5. Values

Six values, stated on `/about-us`, each with a one-line gloss written to be
concrete rather than aspirational — carry these lines exactly if quoting:

| Value | Line |
|---|---|
| **Trust** | "We earn it before we ask for anything in return. Every conversation, every car." |
| **Reliability** | "When we say we'll call, we call. When we say it's ready, it's ready." |
| **Transparency** | "No hidden fees, no small print. You see the price, the process and the people." |
| **Commitment** | "It doesn't end at handover. We're in it for every mile after the sale." |
| **Honesty** | "What the car needs, and what we'd choose ourselves. Advice over a quick sale." |
| **Relationship** | "We remember your name and what matters to you. Not a transaction — a beginning." |

### 5.1 The FAQ answer to "can I speak to someone in person?"

Current, correct wording (`src/components/faqSection.tsx`):

> "Absolutely. Our head office is in London and you're welcome to arrange a
> visit, and we have our own teams in Japan, the UAE, India, Thailand,
> Australia and New Zealand — with more markets added as our volumes grow. Wherever your car is coming from, we can jump on a video
> call so you can put a face to the name. We're real people, not a faceless
> website."

## 6. What Providence sells — the offers

**B2B and B2C open on the same proposition.** Both audiences are told, first:
*you can import cars directly from the market they come from and ship them to
your own country, and we give you the access, tools and documentation support
to do it.* Only the second line differs — B2C adds the price advantage of
cutting the dealership out (you import at the price a dealer pays at source); B2B adds
stock you don't have to floor-plan. Never open B2C with relief or B2B with
outsourcing. Full treatment in `brand-position.md` §5.


| Offer | Route | Who it's for |
|---|---|---|
| **Direct import (B2C)** | `/b2c`, `/request` | A private buyer sourcing one car for themselves. |
| **Dealer sourcing (B2B)** | `/b2b`, `/b2b-inquiry` | A dealership — or a vehicle broker (since 2026-11-03, §7) — sourcing inventory it doesn't hold, on request. |
| **Dealer platform (SaaS)** | `/saas`, `/b2b` | A dealer embeds Providence stock on their own site; Providence sources and ships, the dealer keeps the commission. **Access is by application and internal approval, not self-serve** — see below. |
| **Source-country campaigns** | `/import-japanese-cars`, `/indian-manufactured-cars`, `/japanese-luxury-cars-lhd` | Destination-picker landing pages, one per major source proposition, config in `src/config/landing-pages.ts`. |
| **Japan → UK route** | `/import-japanese-cars/uk` (main), `/import-japanese-cars/uk/personal-buyer` (B2C), `/import-japanese-cars/dealership` (B2B, UK dealerships only) | Japanese cars imported into the UK — the corridor most UK volume comes from. CNF to a UK port, with the NOVA and DVLA paperwork prepared; the duty, VAT and registration are the buyer's (§4). **The landing pages make no duty-rate claim** (decided 2026-10-07): the Japan preference is 0% only on an evidenced origin claim, which the guides explain. Pillar guide: `/blog/import-japanese-cars-to-uk`. |
| **Ireland-specific route** | `/import-cars-to-ireland`, `/import-japanese-cars-to-ireland`, `/ireland-cost-calculator` | Ireland gets dedicated pages because of its live VRT calculator and the depth of its registration process (VRT, NCTS). It is CNF to an Irish port with clearance support, like every other market — see §4.1. |
| **Chinese-brand cars in right-hand drive** | `/import-chinese-rhd-cars` | Private buyers and dealers importing a new BYD, Chery, Geely, Jaecoo, Omoda, Xpeng or Zeekr in factory right-hand drive (recorded 2026-12-31). **No landing page or car page names the country we export them from, or China as a source** — see §14.4. |
| **Motorcycles** | `/import-bikes`, `/import-bikes/[slug]` | Private buyers and dealers importing a motorcycle (recorded 2026-11-03). **Which source countries we export bikes from is not yet stated** (`brand-position.md` §11.3), so no page names a source country for a bike, and none states an inspection standard or a grade — the 4.0 rule in §2 is a car rule. |
| **Free consultation** | `/team` | Anyone who wants automotive advice before choosing a car, help finding a collectable, or advice on having a luxury car exported to them (recorded 2026-12-31). See §6.3. |
| **Collectable and classic cars** | `/team` | Private buyers and collectors looking for one particular model, year and specification (recorded 2026-12-31). Inspection terms in §6.3. |
| **Sales-profile pages** | `/team`, `/team/[slug]` | The **sales team** (renamed from "sourcing team" on 2026-09-23); each page is a named sales consultant's personal landing page; leads assigned directly to them, bypassing round-robin. Spec: `sales-profile-spec.md`. |
| **Sourcing & Profit Analyzer** | `/admin/sourcing-calculator` | Internal tool, not customer-facing: landed cost → UK market comparables → buy/avoid verdict, used by the desk to price auction bids. Methodology: `sourcing-analyzer-methodology.md`. |

### 6.1 How the dealer platform is sold

Decided 2026-09-09, and the reason the `/saas` row above says "not self-serve".
Full design: `dealer-portal-spec.md`.

- **The platform itself is free.** There is no subscription and no access fee.
- **The price on each vehicle is agreed offline, case by case**, rather than
  from a published rate card or a fixed commission percentage. The
  `commissionRate` field in the code is a starting point for that conversation,
  not a figure anything is calculated from.
- **A dealer applies and waits for approval.** Trading identity is verified
  before trade access is granted, and approval names the destination markets
  that dealer is cleared for — it is not global.
- **Copy consequence:** "free" is accurate and may be said. What may *not* be
  said is that a dealer can sign up and start immediately — that is the claim
  currently on `/saas` ("Sign up now — Free Forever") and it will be wrong the
  day the approval gate ships. The honest form is *apply, free to join, price
  agreed per car.*

### 6.2 The services are parts of an import, not products of their own

Decided 2026-11-03. Providence's services are **sourcing, documentation, quality
checks and shipping**, and each is sold **only as part of an import with us**.
We do not ship a car the customer already owns, inspect a car they found
elsewhere, or prepare the documents for a car they bought from someone else.

- **Copy consequence:** a page about any one of the four describes it as a step
  in importing a car with Providence, and its CTA is the import inquiry. It never
  offers the service on its own, and never targets a search for one on its own
  ("ship my car from Japan", "inspect a car I found").
- This is consistent with `brand-position.md` §7: freight is a step in the
  process, not the product.

### 6.3 Free consultations, and collectable cars

Decided 2026-12-31.

- **Talking to a consultant is free, and commits the customer to nothing.**
  "Free" describes the consultation only, never the import, the inspection or
  any other part of the service.
- **A consultation leads to an import with us.** It is not a paid advisory
  product, and it does not extend §6.2: "exporting a luxury car" means a car we
  find and export to the customer, never one they already own.
- **Collectable and classic cars are in scope, from any source country.** They
  get the same physical inspection, photographed, before the customer pays (§2
  step 2). The 4.0 auction-grade minimum for Japanese cars applies to them too,
  with no exception for age.
- **We show the history and the paperwork; we do not vouch for them.** No page
  may say we certify that a car is original, confirm matching numbers, or value
  it. An independent specialist does that.

## 7. Who Providence sells to — and writes for

Two buyer/reader segments, used consistently in both marketing and editorial
copy (`news-editorial-playbook.md` §1.2):

- **The private importer / enthusiast.** Buying one car — often the most
  expensive purchase they'll make this year after property. Financially
  cautious, has read contradictory forum threads. Their real fear isn't
  "will I overpay by 5%", it's **"will this car arrive and turn out to be
  illegal, undrivable, or hit by a tax bill I didn't know existed."**
- **The dealer / dealership owner.** Buying units, thinking in margin,
  floor-plan and days-to-turn. Their fear is committing capital to stock that
  arrives into a changed rule, duty rate, or collapsed residual.

Write so both readers find their answer; if a piece only serves one, say
which in the standfirst.

**Vehicle brokers** (recorded 2026-11-03) are a third audience for marketing:
someone who imports cars for their own clients. They are served as part of the
B2B segment — the shared proposition first, the dealer's second line second
(`brand-position.md` §5) — and **every broker inquiry goes to the B2B sales
team**, through the dealer inquiry route (`/b2b-inquiry`, routed by
`src/lib/lead-routing.ts`). How a broker transaction is structured — who the
client of record is, where the broker's commission sits, in whose name the car
ships — is not documented, so a page asks before saying anything about it. For
editorial, the two reader segments above stand; a broker reads as reader B.

**Market scope:** every right-hand-drive country on earth, plus left-hand-drive
markets *for luxury, sports and hyper cars exported from Japan* — the US and
Canada included (widened from luxury only on 2026-11-03; §3,
`/japanese-luxury-cars-lhd`). An LHD story about a mainstream hatchback is out
of scope; an LHD story about a Lexus LX or G-Class allocation, or a Japanese
sports car reaching US import age, is in scope.

## 8. Voice and language rules

These apply to every page, not just the one where a rule was introduced.

- **One heading per section** (`CLAUDE.md`, "Heading language"). The label
  becomes the subject of the sentence rather than a separate eyebrow line
  above it — no `Label:` colon-split either.
- **No filler copy.** Don't add a sub-line that restates the heading,
  describes the design, or editorialises about the company ("Six words the
  whole company is held to."). A line earns its place only if it states a
  fact a reader can act on — a price, a market count, a promise. When in
  doubt, ship the heading alone.
- **Precision over confidence.** Every claim about scale, service or
  geography should be checked against §3 and §4 before publishing — this is
  the exact category of error that has needed repeated correction.
- **News voice — "The Landed Desk"** (`news-editorial-playbook.md` §4).
  Institutional byline (Providence Auto), never a fabricated journalist.
  Numerate, anti-hype, comfortable saying "we don't know," on the reader's
  side of the table. British English, second person for the reader, first
  person plural for Providence, never first-person singular. Banned words:
  *game-changer, revolutionary, stunning, insane, jaw-dropping, epic, unlock,
  leverage, seamless, elevate*, and rhetorical-question openers. No selling
  inside article body copy — the commercial ask lives in one `Callout` at the
  end.
- **Never invent a tax, duty or registration-tax figure** — cite the revenue
  authority, date the check, add `<Disclaimer />`.
- **Never forecast a currency** — name the pair, date the level, state which
  side of the trade it favours.
- **A missing number is not a failure; a wrong number is.**

## 9. Content operations — blog, news, SEO/AEO

**Every public page is one of three types, and the type is settled before a word
is written — `page-types.md`.** An **informational** page explains how something
works in the world, at the angle our audience needs; `/blog` and `/latest-news`
are the informational surfaces, and both are fact-checked like journalism
(verified primary sources only for tax, duty and government claims; a second
independent source for anything load-bearing; no pitching in the body). A
**landing page** expresses what something is in the context of Providence Auto
and sells one service into the funnel; it carries **no section that was not
asked for**, and a landing page request begins with SEO research and a proposed
section list, not with copy. A **tool** computes an answer from the reader's own
input — `/ireland-cost-calculator` — and answers to both standards: every rate
sourced, dated and shown with its working, and an ask-first conversion path. It
is the one page allowed to teach the mechanism it computes. `page-types.md` §8
holds the register of which live page is which, including the two that are
currently mixed.

Below, the two informational systems, which are deliberately separate
(`CLAUDE.md`, "Editorial: blog vs news"):

- **`/blog`** — evergreen how-to guides in keyword clusters (`src/config/blog.ts`,
  `src/config/blog-countries.ts`, `src/config/blog-japan-uk.ts`,
  `src/config/blog-dealer-sourcing.ts`, `src/config/blog-chinese-rhd.ts`). Country clusters currently live:
  Australia, India, Japan, New Zealand, Sri Lanka, Thailand, UAE, United
  Kingdom. Also live: **Japan to UK**, and **Dealer Sourcing** — sourcing and
  importing cars from overseas, written for the dealer reader (§7), with a
  destination selector on every guide (`src/config/import-market-guides.ts`,
  each rule citing its official source) and every post's CTA on
  `/b2b-inquiry`; and **Chinese RHD Cars** — importing Chinese-brand cars in
  right-hand drive, posts written from 2026-12-31 naming no source country in their own text. Gets updated, does not age.
- **`/latest-news`** — dated reporting: new-model releases, industry moves,
  auction results, market data, tax/policy changes. Categories: Releases,
  Industry, Auctions, Market, Policy & Tax, Providence. Ages, feeds Google
  News. Full spec, voice, relevance gate and fact-checking protocol:
  `news-editorial-playbook.md`. Journalistic instincts live in that doc's §2
  (the relevance gate — a story publishes only if it changes price,
  permission, tax or availability *and* changes reader behaviour) and §6 (the
  fact-checking protocol: source tiers, checks in order, uncertainty
  published rather than hidden, corrections).
- **Every new page** — marketing, campaign, car, blog or news — runs through
  the Phase 1–5 process and pre-publish checklist in
  `seo-aeo-optimization-guide.md`: user intent → keyword/entity research →
  on-page copywriting → technical SEO/structured-data → AEO/LLM
  optimisation. `CLAUDE.md`'s "SEO & AEO" section lists the non-negotiable
  minimum (title tag, meta description, OG image with real dimensions,
  canonical, JSON-LD, one H1, a 40–50 word AEO direct-answer block, explicit
  `robots` metadata).

## 10. The Sourcing & Profit Analyzer — business logic summary

Internal admin tool, not public copy, but the numbers it produces should never
be quoted publicly without the caveats below. Full methodology:
`sourcing-analyzer-methodology.md`.

- **Duty defaults to 10% MFN**; 0% only for Japan-built cars with a CEPA
  statement of origin.
- **Import VAT is excluded** from the landed cost the tool optimises against
  — the importer reclaims it — but resale is scraped **VAT-inclusive**, so
  the market median is divided by 1.2 before any profit or ROI figure is
  derived. Never compare a raw median against the landed cost.
- **The median can be set by hand.** The scraped median is the default, but the
  operator may override it with the retail figure they expect to achieve; it is
  entered VAT-inclusive like the listings, it moves every downstream number, and
  it is labelled as manual on screen, in the PDF and in the verdict prompt. An
  overridden run is one person's judgement about resale, not a market reading —
  which matters if a figure from it is ever quoted.
- **30% ROI on landed cost is the desk minimum and default** (`TARGET_MARGIN_PCT`),
  editable per run, enforced in code after the AI model answers — a car below
  target can never come back as "source".
- **Verdict vocabulary:** `source` (clears 30% with reasonable comparable
  confidence), `marginal` (short of 30% but close, or thin supply/low
  confidence), `avoid` (far short, or negative once reconditioning and
  selling costs are allowed for).
- The AI narrates finished numbers; it never computes a price, rate or
  margin — that's always a pure function in `src/lib/uk-landed-cost.ts` /
  `src/lib/market-stats.ts`.

## 11. Business decisions and their reasoning (a running log)

Kept here because "why" is easy to lose once the code is fixed. Add to this,
don't just fix the copy silently.

| Date | Decision | Why |
|---|---|---|
| 2026-08-23 | Sri Lanka and the Maldives removed from the "Where we deliver" Asia-Pacific group; region lists gained Pakistan, Bangladesh, Nepal, Singapore, Tanzania, Mauritius, Seychelles | Sri Lanka is a presence country, not a destination-region entry, and the destination lists were incomplete against what the business actually ships to. |
| 2026-08-24 | "Offices in eight countries" language replaced with "presence" across ~33 files; global FAQ stopped inviting a visit to "any of our eight offices" | Only London is a visitable, registered office. Inviting a visit to all eight overstated a real-estate footprint the business doesn't have. |
| 2026-08-24 | `/about-us` voyage rail changed from "Customs cleared → Delivered" to "At destination port → Handover"; "door-to-door marine insurance" changed to "marine cover… to the port of arrival" | Providence ships CNF, not door-to-door; the last leg past the destination port isn't Providence's to promise. |
| 2026-08-24 | Sri Lanka removed from the `/source-cars-from` sourcing hub, its structured data, and every "we buy in eight countries" sentence; corrected to seven | Sri Lanka is a destination/operations market, not somewhere Providence buys cars. The exclusion had been hand-written per call site and was missing from the hub itself — now centralised as `SOURCE_COUNTRY_PAGES` in `src/config/countries.ts`. |
| 2026-08-25 | Botswana and Germany added to the destinations list; destination count moved 26 → 28 | Both markets are already quoted (request-form dialling codes, admin destination list); the public list was behind reality. |
| 2026-08-25 | Nine destinations on the Japan and India campaign pages, plus each page's empty-state headline, changed from "cleared through X for you" / "fully cleared" to "clearance support at X" | Providence clears customs directly in Ireland only. Elsewhere the business supports the local clearance process; it doesn't execute it. |
| 2026-08-25 | Repositioned from concierge to direct access; `brand-position.md` and `writing-angle.md` created | "We handle everything" kept generating over-claims because the frame requires them. "You buy, we enable" makes the CNF and Ireland-only boundaries features rather than footnotes. |
| 2026-08-25 | Every "we pay your VRT / VRT payment / zero forms / nothing more to do" claim removed from the Ireland pages | VRT and import charges are levied on the **registered owner**, so they are paid in the customer's name. Providence calculates them up front, prepares and files the declarations and books the NCTS appointment — but cannot pay them on the customer's behalf. |
| 2026-08-25 | Second, wider repositioning sweep: /b2c ("White-Glove Logistics", "Mastery of Tax Law"), /b2b ("We Handle the Hard Stuff"), /request ("our concierge will handle"), the gallery ("Our team handles all … customs clearances", "True white-glove service") and the home page ("It arrives cleared") | The first pass swept seven files and missed the rest, so the repositioning did not visibly land. This is why `brand-position.md` §11.1 now says to read the docs every time rather than when in doubt. |
| 2026-08-25 | B2B and B2C fixed to open on one shared value proposition, with the audience-specific advantage second | Splitting the message at the top produced two different brands on one site. |
| 2026-08-25 | /b2c headline changed to "Buy Your Dream Car from Any Market" and given the globe, process rail and odometer counters | The page asserted global reach in prose but showed none of it; the animated elements are the proof, and the headline generalises the Japan page's unlock to every source market. |
| 2026-08-25 | `news-editorial-playbook.md` §1.1 reconciled: 21 → 28 destinations, source markets restated as seven with presence stated separately as eight, and the "eight countries" claims in §3 and §4.1 corrected to seven | It is a source of truth for the news desk and was still carrying the pre-correction geography. The destination table now names `DESTINATION_REGIONS` as canonical so the two cannot drift apart silently. |
| 2026-08-25 | Sri Lanka added to `DESTINATION_REGIONS` (28 → 29 destinations) | It is demonstrably a market we ship into — its own country page calls it "primarily a destination market for us", and both the Japan and India campaign pickers route there. `ca58b48` had removed it on the reasoning that it is a presence country, but presence and destination are not mutually exclusive. Resolves the contradiction logged in `brand-position.md` §11.3. |
| 2026-08-25 | Sri Lanka's channel policy recorded here in §14, not in a separate untracked file | "Not public" means it never becomes landing-page copy, an ad or a chat reply — not that it is withheld from the team. Keeping it in the one source-of-truth document is what makes it usable when a targeting decision comes up. Note the repo is public (`github.com/seyone22/providence`), so this section is readable on GitHub. |
| 2026-08-25 | The persist-until-answered rule narrowed to **source-of-truth documents only** | As first written it covered any recommendation, which is not what was asked and would have turned every passing suggestion into a standing obligation. Ordinary suggestions are raised once and dropped if not taken up; only a pending change to a documented truth persists. |
| 2026-09-09 | §14.2's focus-list rule scoped explicitly to **consumer-facing** surfaces; dealer-facing and trade surfaces follow §14.1 | As written, the rule removed Sri Lanka from every limited country list without distinguishing consumer surfaces from trade ones — while §14.1 states plainly that paid B2B acquisition there is *yes*. Building the dealer portal surfaced the contradiction: the portal is precisely the B2B channel §14.1 endorses, so its own country lists were hitting a rule written to protect that channel. Raised as a question rather than edited unilaterally, per `brand-position.md` §11.2, and answered "update it". |
| 2026-09-09 | The dealer platform recorded as **free, application-gated, with per-vehicle pricing agreed offline**; new §6.1 | §6 described the offer as immediate self-serve with the dealer keeping a commission, which was about to become wrong in two ways at once: an approval gate is being built, and there is no fixed commission — price is agreed per car. `/saas` still carries "Sign up now — Free Forever". The *free* half is accurate and stays; the *sign up now* half is the claim that breaks. Recorded here so the page copy is fixed against a documented fact rather than a recollection. |
| 2026-09-23 | Sri Lanka withdrawn as an office, presence and operations hub; the presence claim goes from eight countries to **seven**, the same seven we buy in | Business instruction. Sri Lanka stays a destination market (in `DESTINATION_REGIONS`, 29) and §14's channel policy is unchanged. The site, §3, §5.1, §14.1, `brand-position.md`, `news-editorial-playbook.md` and `sales-profile-spec.md` were all updated the same day. |
| 2026-09-23 | **200+ dealership clients globally** added as a public figure; it replaces the "40+ retail sourcing markets" tile on `/about-us` | Business instruction. Recorded in §1 and the `brand-position.md` §9 proof line so the number has a documented basis. |
| 2026-09-23 | The sourcing team renamed the **sales team**; consultants are **Sales Consultants** | Business instruction. Applied to `/team`, every profile page and `sales-profile-spec.md`. The profile meta titles lose the "car sourcing consultant" keyword, which was accepted. |
| 2026-09-23 | The Ireland customs carve-out retired: CNF to port with clearance support in **every** market, and the UK's NOVA/DVLA handling restated as prepared paperwork rather than a done-for-you service | The business stated on 2026-09-18 that Ireland is CNF like everywhere else and that Providence takes no responsibility for the clearance itself or for delivery from the port; on 2026-09-23 it asked for the documents and every page to follow, and for the site to say we assist with clearance and provide documentation rather than delivering door to door. Treating the UK the same way is the consistent reading of that instruction. |
| 2026-09-24 | Five destinations added: **Grenada, Zambia, South Africa, India and Fiji** (29 → 34) | Business instruction. Grenada closes the gap raised on 2026-09-21: the India page had sold into it since launch while the canonical list left it out. India is now a destination as well as a source — we ship cars into India too. The four new markets enter the car-page registry (`src/config/destinations.ts`) as `listed`: no tax, duty, age or drive-side claim is made for them until one is reviewed, and `news-editorial-playbook.md` §1.1 and its research map were updated the same day. |
| 2026-09-24 | The `/about-us` globe (`src/config/globe.ts`) reconciled to the 34 destinations; the Maldives removed from it; the home flag strip deliberately left as it is | Business instruction. South Africa and India stay destination-only: no import/export guides or market-specific rules are written for them. **Superseded for South Africa on 2026-10-26 — see the dealer-channel source row below.** |
| 2026-09-24 | **Auction bidding is Japan only**, recorded in §2 step 1 | Business instruction. The site had claimed trade-auction buying in the UK, Australia, New Zealand, the UAE and Thailand, and two news callouts said we bid in UK, UAE and Australian auctions. All corrected; a test now fails any non-Japan country page that mentions bidding or auctions. |
| 2026-09-24 | The `/source-cars-from` pages renamed `/import-cars-from` (old URLs 301) and rewritten onto one simple template: a general import guide plus our office details, no country-feature copy | Business instruction: rank for the phrase buyers search ("import cars from Australia") and give them only what they need to act. The template and its rules are in CLAUDE.md ("Landing pages: one keyword, one simple template"). |
| 2026-09-24 | Search intent split: the blog "how to import / cost to import" guides are the **informational** pages, the `/import-cars-from` pages the **transactional** ones | Business instruction. The landing pages dropped "how to" and "how much does it cost" headings and research FAQs in favour of pre-purchase ones; every source-country guide now ends with a CTA to its country's landing page, labelled with the transactional keyword, instead of the Japan→Ireland form it used to default to. |
| 2026-09-24 | Car imagery rules introduced: the model named must exist, the photo must show it, and a number plate must match the page's country or be removed — `car-imagery-checklist.md` | Business instruction. Four country heroes carried a foreign plate or dealer placard (a Colombian plate on the UAE page among them); all were blurred with `scripts/blur-plate.mjs`, and the UK hero was replaced with a right-hand-drive car on a London street. |
| 2026-09-25 | Japan sourcing restated as **dealers and auctions across Japan**, with most B2C cars bought from dealers; the minimum grade we source is **4.0** (the site had said 3.5) — §2 steps 1–2 | Business instruction, prompted by a review of `/import-japanese-cars-to-ireland`. The site led Japan copy on the auction floor alone and promised 3.5-and-above; both overstated or misstated what the desk actually buys. Every page that said "we source 3.5 and above" now says 4.0. |
| 2026-09-25 | For Irish buyers, Japan copy leads on **the quality of the car and a clear process**, with the price of buying direct kept as a supporting point; copy never says importing is *not* cheaper — `brand-position.md` §5 | Business instruction. After VAT and VRT on OMSP the landed total can sit close to an Irish forecourt price, but a like-for-like price comparison doesn't hold (an older, lower-mileage, graded car is not the same purchase as a newer, higher-mileage one), so the page neither denies the saving nor leads on it. |
| 2026-09-25 | Trustpilot review sections removed from every page (the three campaign landing pages, `/campaigns/[slug]` and the gallery) | Business instruction, "for now". The review data stays in `src/config/landing-pages.ts` so the section can be restored. **Superseded later the same day — see the `reviews` deletion row below.** |
| 2026-09-25 | The `reviews` and `featuredReview` blocks deleted from `LandingPageConfig` and from all three campaign configs | Nothing in `src` rendered either field once the Trustpilot sections came out: every consumer — the three landing components, `/campaigns/[slug]` and `faqSection` — reads only `slug`, `meta`, `hero`, `intro`, `valueProps` and `faqs`. Roughly 110 lines of testimonial copy were being maintained as though they could reach a page. Deleted on business instruction. **This overrides the "review data stays so the section can be restored" note in the row above**: the copy is now recoverable from git (the parent of `6190d4d`) rather than from the working tree, so restoring the section means restoring the data too, not just the component. |
| 2026-09-25 | `business-context.md` §2 step 5 reworded from "one landed price … **covering** … duty, and local VAT/GST" to the CNF-plus-taxes split | The old wording contradicted §4.2 in the same document, which states that duty and registration taxes are charged to the registered owner and paid in their name. A price that "covers" a tax reads as a price that pays it — and that is not a hypothetical: `/import-japanese-cars`, `/indian-manufactured-cars` and `/japanese-luxury-cars-lhd` had each independently been written from step 5 and each carried the same over-claim ("all-in landed cost … duty and VAT", "the price we quote is the price you pay on arrival", "taxes included"), all corrected on 2026-09-25. Fixing the pages without fixing the source would have let it drift back. "One landed figure, itemised" is untouched — it is `brand-position.md` §4 pillar 2 and §8, and it was never the problem; the verb was. |
| 2026-09-01 | The sourcing analyzer's market median can be overridden by the operator; `sourcing-analyzer-methodology.md` §4 documents it | The desk was already moving the median by adding and removing comparables until the number looked right. That edits the evidence to reach a conclusion and leaves no record of it. An explicit override is the same judgement made visible: the comparable set stays as crawled, and every surface says the median is a desk figure. It is an operator input, so "numbers are computed, prose is generated" is untouched — no model produces it. |
| 2026-09-28 | Informational and landing pages separated site-wide as two named page types with their own rules; `page-types.md` created and added to the read-before-you-write set | Business instruction. The split existed only for `/import-cars-from` vs the blog guides (the 2026-09-24 row above) and had never been generalised, so an agent writing any other page had no rule telling it whether it was explaining the world or selling a service — which is how `/import-cars-to-ireland` became a sectioned Irish tax explainer sitting at a transactional URL. **Informational** pages (`/blog`, `/latest-news`) are written from the internal docs and fact-checked like journalism: verified primary sources only for tax, duty and government claims, a second independent source for anything load-bearing, no pitching in the body. **Landing pages** carry no section that was not asked for. **Extended 2026-09-29 — a third type, the tool, was added; see the row below.** |
| 2026-09-28 | Landing pages made a **process gate** rather than a content template: SEO research first, then a proposed section list, then questions — and only then copy | Business instruction, and the reason the rule is a process and not a ban: general copy about what Providence offers or handles *is* allowed on a landing page, but only when the business asks for it on that page. The failure mode being closed is a writer reaching for generic offer copy to fill a section it invented. This retires the sentence "a landing page is a general guide plus our details" from `CLAUDE.md` — the ten-section country-page list is now recorded there as the agreed outcome of this process for one family of pages, not as a default for the next page. |
| 2026-09-29 | A **tool** added as a third page type, and `/ireland-cost-calculator` filed as one | Business instruction, answering the question raised on 2026-09-28. The two-type model could not file the calculator without distorting a definition: it converts like a landing page and teaches like a guide. A tool is the one page that is genuinely both, so it is held to the stricter half of each — every rate sourced, named and dated as an informational page must, and an ask-first conversion path as a landing page must. Filing it as either one alone licenses the wrong failure: as an informational page nothing disciplines what it claims about us, and as a landing page it could state a tax rate nobody verified. It is also **the one page permitted to teach the mechanism it computes**, because a figure the reader cannot follow is a figure they cannot act on — a deliberate exception to the rule that world-mechanism content belongs on a guide. Two rules follow that are new: a tool must show its working (inputs, rates, order applied), and a missing rate is shown as missing rather than filled with a guess, because a guess sitting beside sourced figures is indistinguishable from them. |
| 2026-09-29 | A **B2B inquiry page for dealerships** built at `/b2b-inquiry`: a market check first (the 33 destinations that drive on the left answer yes; a left-driving country not on our list is let through for the consultant to confirm the route; a right-driving one is pointed to `/japanese-luxury-cars-lhd`), then the dealership, the contact and the cars — a preferred source market and/or up to five cars. It carries the shared value proposition without the dealer platform, and each source market's ports and sea transit. Its inquiries are stored and worked on their own, at `/admin/dealer-inquiries`. | Business instruction. Dealers had no route of their own: `/b2b`'s button sent them to the single-car B2C form. The page is framed on the inquiry rather than on "dealer car sourcing" (decided 2026-09-30), so it does not compete with `/b2b` for that phrase, and `/b2b` itself is unchanged. The destination list is never printed on the page; the check answers per country. |
| 2026-09-30 | Dealer inquiries: every **Cyprus** inquiry goes to its owner (Shaq); everything else rotates across Sales in a rotation of its own, separate from B2C leads; **Chathuranga (`chathuranga@providenceauto.uk.com`) is excluded from that rotation**, and an inquiry that cannot go to anyone else goes unassigned to the general inbox rather than to him. | Business instruction. The exclusion is keyed on his account email rather than his name, which is common enough to catch someone else. The Cyprus rule is the same country-owner rule B2C leads already follow. |
| 2026-09-30 | §14.2 names the `/b2b-inquiry` market check among the dealer-facing surfaces that may list Sri Lanka | Answer to the question logged in `brand-position.md` §11.3. The check is a trade surface under §14.1, so Sri Lanka belongs in it; the channel policy itself is unchanged. |
| 2026-10-03 | The sourcing analyzer takes an **estimated sale price without a crawl**, and `sourcing-analyzer-methodology.md` §4 records it. With no comparables the figure drives net resale, profit, ROI and the ceiling bid. The written verdict, the PDF and the saved run still need crawled comparables. | Business instruction: the desk wanted to price a car on its own retail figure without spending scraper credits, and the override had only been reachable after a crawl returned at least one comparable. The honesty rules of the existing override carry over unchanged (an operator input, VAT-inclusive ÷ 1.2, cleared by a new crawl, labelled wherever it appears). The verdict stays crawl-only because its prompt describes a listing distribution an estimate does not have. |
| 2026-10-07 | A **Japan → UK cluster**: three landing pages — `/import-japanese-cars/uk` (the main page for Japanese cars imported to the UK, linked from `/import-japanese-cars`), `/import-japanese-cars/uk/personal-buyer` (B2C) and `/import-japanese-cars/dealership` (B2B, UK dealerships only) — a pillar guide at `/blog/import-japanese-cars-to-uk`, supporting guides (duty and VAT, which years to buy, road tax, shipping time, payment, insurance, parts, condition, dealers) and Japan–UK news. Research base: `japanese-car-import-uk-research.md`. | Business instruction. The section lists for the two audience pages were proposed after SEO research and approved before any copy was written (`page-types.md` §3). **The landing pages say nothing about duty rates**: the Japan preference reached 0% on 1 February 2026, but Japan Customs warns that a *used* car qualifies only if its exporter can prove it was Japanese-originating when built, and manufacturers need not supply that proof — so a rate on a landing page would read as a promise the operation cannot always keep. The guides explain the rule in full. |
| 2026-10-07 | **Three brand touchpoints on every blog and news article** (`brand-position.md` §12): a publisher note under the byline, at most one contextual sentence-link in the body, and the closing CTA — all to the landing page matching the article. | Business instruction: a reader of a single article should know who published it and where to act. Bounded deliberately because `page-types.md` §2.6 keeps offer copy out of explainers; the business chose the three-touchpoint limit over a mid-article callout. News articles had all ended on the Japan→Ireland form by default; each now names its own landing page through a `cta` field, with a market-neutral default. |
| 2026-10-09 | **`landing-page-playbook.md` made a standing document**, listed in §13 and pointed to from CLAUDE.md's "Landing pages" section. It is a pattern library and a set of build recipes for landing-page sections, copy and motion, drawn from a teardown of surge.cloud (2026-10-08), and it ranks below every source-of-truth document. Its seven questions were answered the same day: the repeated line is **"Import your dream car anywhere in the world."** (not the position line the playbook proposed); two-tone headings are allowed (one heading, one sentence, no eyebrow); the tools micro-demos are approved for `/b2c` and `/import-japanese-cars`; the import-plan builder is to be scoped once those ship; a dark hero is not a site-wide change and may only be tried as an A/B test on `/b2b-inquiry`; and leads record which on-page button led to the form. | Business instruction, answering the questions raised on 2026-10-08 (`brand-position.md` §11.3). Kept out of the source-of-truth set on purpose, so it can be revised without the §11.2 process; where it disagrees with a source of truth, the source of truth wins. |
| 2026-10-09 | **The customer imports and Providence exports.** *Buy* and *sell* are no longer used for the two acts in a Providence transaction, and *source* as a verb becomes *import* (the reader) or *export* (us); the noun stays. Applied to `writing-angle.md` (new §10), `brand-position.md` §1, §3, §4, §5, §9 and §10, this document, and every public page. The home tagline became "Import Any Car. From Any Country. To Any Port.", with *Import*, *From* and *To* in the accent colour. | Business instruction. *Import* is what the customer actually does — the import entry is made in their name (§4) — and it is the phrase they search; *export* is what our own offices do as exporter of record (§2 step 3). Providence is never written as the importer, for the same §4 reason. Other people's purchases, domestic purchases, nouns and URL slugs are left alone, because changing them would make sentences false or break links. |
| 2026-10-26 | **South Africa is a dealer-channel source market only**: offered on `/b2b-inquiry` (the form's source markets and a card on the page, which says "eight markets"), with no office or presence claim, no `/import-cars-from` page and no B2C sourcing. Recorded in §3. | Business instruction. It changes the 2026-09-24 decision that South Africa stays destination-only, for dealers alone. Its card shows the drive side and nothing else, because no ports or sea-transit figure for it has been reviewed. Answers the question logged in `brand-position.md` §11.3 the same day. |
| 2026-10-27 | **A dealer-sourcing blog cluster**: the pillar `/blog/how-to-source-cars-overseas`, 25 supporting guides and seven "importing cars from <country> for dealers" guides (`src/config/blog-dealer-sourcing.ts`, 33 posts including the rewritten India dealer guide, slug unchanged). Every guide carries an "Importing to" selector over 12 destinations, backed by `src/config/import-market-guides.ts`, and every post's three touchpoints point at `/b2b-inquiry`. Recorded in §9 and in `page-types.md` §8. | Business instruction: position Providence as the reference on sourcing a car overseas for dealers, from tax law to choosing a vessel, as informational pages that make no claim about Providence's services. The country data publishes conflicts between official sources (Kenya's duty, Mauritius's excise bands, Trinidad's age limit) rather than choosing one, and prints no rate it could not confirm, per §8's "a missing number is not a failure; a wrong number is". Answers the question logged in `brand-position.md` §11.3 the same day. |
| 2026-11-03 | **A question quoted in the reader's own voice may use *buy***, and only the question: its answer, and every other heading, title, line of body copy and CTA, stays on *import*/*export*. Recorded in `writing-angle.md` §10. | Business answer to the question raised on 2026-11-02 from the search research in `search-query-map.md`: buyers search *buy* phrasings as well as *import* ones, and an AEO question heading ranks best when it matches the question as asked. Limiting the exception to the quoted question keeps the 2026-10-09 rule intact for everything Providence says in its own voice. |
| 2026-11-03 | **Providence exports cars, motorcycles and trucks**, of any make. No grade or inspection standard is published for motorcycles or trucks. Recorded in §1. | Business statement of the offer, made while defining the SEO coverage rules (`seo-page-rules.md`); answers Q6 in `brand-position.md` §11.3. The business chose not to state a standard for the two new classes, so the 4.0 grade and the inspection checklist stay car rules and no page attaches them to a motorcycle or a truck. |
| 2026-11-03 | **Vehicle brokers are a B2B audience**, and every broker inquiry goes to the **B2B sales team**. Recorded in §6 and §7. | Business statement; answers Q7. The routing already exists: a broker sending the dealer inquiry on `/b2b-inquiry` lands in the B2B rotation. How a broker transaction is structured was not stated, so pages ask before describing it. |
| 2026-11-03 | **Into left-hand-drive markets: luxury, sports and hyper cars from Japan, the US and Canada included** (was: luxury only). Recorded in §3 and §7, and in `news-editorial-playbook.md` §1.1. | Business answer to Q8. `/japanese-luxury-cars-lhd` already spoke of "the Americas"; the documents now match it. Each LHD market's hand and age rule comes from its primary source, because many LHD countries restrict right-hand-drive registration. |
| 2026-11-03 | **The 40 left-driving countries not on the destination list stay off it for now.** Recorded in §3. | The business first stated that we ship to any country that drives on the left, then answered Q9: keep the 40 out for now. The list stays at 34; nothing claims or targets the 40, and the `/b2b-inquiry` market check keeps flagging them for the consultant. |
| 2026-11-03 | **The "40+ sourcing markets" (and "100+ dealer markets") figure is withdrawn** — removed from §1, `brand-position.md` §4 and §9, `news-editorial-playbook.md` §1.1, `landing-page-playbook.md`, and the site's metadata and copy. | Business answer to Q10: "we don't source from 40+ countries, remove that." We export from the seven countries in §3, plus South Africa for dealers. The figure had survived the 2026-09-23 About-page change because the proof line kept it. |
| 2026-11-03 | **Sourcing, documentation, quality checks and shipping are sold only as part of an import with us.** Recorded in §6.2. | Business answer to Q11. It keeps `brand-position.md` §7 ("not a shipping company") true and rules out pages that target a standalone service. |
| 2026-11-03 | **`seo-page-rules.md` section sets are the agreed structural defaults** for their page families — which elements a page carries and what its H1 and H2s say — not wording. Recorded in `page-types.md` §3, `seo-aeo-optimization-guide.md` and `CLAUDE.md`. | Business answer to Q12: "these rules are more structural on what elements and H1, H2's should have, not the specific rule." A plan that follows them doesn't ask for each section again; the plan is still agreed before copy, and an undocumented claim is still asked first. |
| 2026-11-03 | **`motion-interaction-rulebook.md` listed in §13**, ranked beside CLAUDE.md and above `landing-page-playbook.md` for anything that moves; kept out of the source-of-truth set. | Business answer to the question raised on 2026-10-27. The rule book supersedes the playbook's §10.3 motion tokens for anything a person causes, and nothing said so. |
| 2026-11-03 | **SEO audit decisions** (`seo-audit-plan-2026-11-03.md` §6, all accepted as recommended): `/import-cars-from/japan` owns "import cars from Japan" and `/import-japanese-cars` is re-aimed at "Japanese import cars" as the Japan routes hub; `/b2b` takes technical fixes, the dealer FAQ and a button to `/b2b-inquiry`; the home H1 becomes "Import Any Car. From Any Country. To Any Port."; class pages take the P-11 sections and stay `noindex` below eight models; trucks are a vehicle type, with buses and vans as sections of one trucks page; duplicate car dossiers are merged into one page per model; the two remaining `/campaigns/*` URLs 308 to their pages and every other campaign URL 404s; `/request` is `noindex`; new destination pages live at `/import-cars-to/<country>` and routes at `/import-cars-from/<source>/<destination>`, Ireland keeping `/import-cars-to-ireland`; the Ireland explainer moves to the blog; sample auction sheets, inspection reports and document packs may be published with personal data removed; the calculator's FAQ is shown only once its figures are re-verified against Revenue. | Business answers to the 2026-11-03 SEO audit. Recorded so the reasoning survives the edits: each one closes a rule failure in `seo-page-rules.md` (L-2, T-11, T-13, T-43, L-4) rather than being a copy preference. Broker transaction structure and motorcycle source countries remain unanswered, so no page states either. |
| 2026-11-12 | **For UK dealerships, Providence arranges the UK conversion (speedometer, rear fog light), the MOT and the DVLA registration** once the car lands, in the dealership's name. Recorded as the one exception in §4.3; `/import-japanese-cars/dealership` says so. Every inquiry from that page goes to Ishak (`PAGE_LEAD_OWNERS`, ahead of the all-leads rule). | Business answer to Q13, raised from Ishak's dealer video, which says we manage "conversion … MOT and registration" while §4.3 said registration is always the buyer's. The UK desk already arranges these for its own stock (the analyzer's cost base carries each line), so the claim is real; it is bounded to UK dealerships, and to *arranged*, because the import entry, duty and VAT stay in the dealership's name and the CNF rule is otherwise unchanged. Flexible payment terms (Q14) remain unanswered, so the page quotes no figure for them. |
| 2026-12-31 | **Chinese-brand cars in right-hand drive recorded as an offer** (§6), the Chinese RHD Cars blog cluster added to §9, and the landing page added to `page-types.md` §8. The rule that public pages name no source country for these cars is recorded in §14.4. | Business answers to Q20 and Q21. On Q19 (are these cars exported registered or unregistered?) the instruction is to leave what Providence does out: guides explain each country's own test for a new car, and no page or document states our practice. |
| 2026-12-31 | **Free consultations and collectable cars recorded as offers** (§6, §6.3): the first conversation with a consultant is free; a collectable gets the same inspection as any car, before payment; the 4.0 grade minimum keeps no exception for age; and we never certify or value one. "Exporting a luxury car" is a car we find and export. | Business answers to Q24 (`brand-position.md` §11.3). The business approved recording both and left the inspection terms to be decided here; the strictest reading of the existing rules was taken, so nothing new is promised. |
| 2026-11-26 | **Japanese auction cars**: a car coming up at a Japanese auction can be listed from `/admin/specs` ("Listing for → Auction") and is shown on `/import-cars-from/japan/auction-cars` until its auction day, with the auction date, its grade, its **starting price — the bid the auction opens at** — and its auction sheet translated into English. Only cars graded 4.0 and above go live. The auction house is shown; the lot number is not; the original sheet is shown only when staff choose to. Each car's page is indexed until its auction day, titled as an auction car. Recorded in `page-types.md` §8. | Business request 2026-11-25 and answers 2026-11-26. The translation is drafted by Gemini and published only once staff tick that they checked it against the sheet: on a real sheet the model listed equipment that was not circled. The starting price is never read from the sheet. Indexing the car pages was the business's call over the proposed `noindex`, on condition that the title and description make an auction car distinguishable from the model's own page in search results. |
| 2027-01-02 | **The homepage was redesigned in black, silver, the existing blue and violet, and a thin red.** The black hero is for the homepage only; other pages stay mostly light and take the same finishes (buttons, header, footer, section lines, metal shape) with no wording change. Red is a line or a light, never a button, form, price or background. New on the homepage: the seven-country links, the tool demos, six vehicle-class tiles, the four proof figures and one line on CNF, duty and clearance. The gallery strip leads with luxury cars. The three steps stay. | The business wanted the site to look like a premium car's paintwork and to show the service rather than describe it. This reverses "no site-wide dark hero" (2026-10-09) for the homepage. Red stays rare because it already means "error" in the forms. |

## 12. Known documentation to reconcile

Flagged, not silently rewritten — these are lower-stakes internal docs (not
live site copy) and each needs its own review pass rather than a blind
find-and-replace:

- **`news-editorial-playbook.md` §1.1** still states "21 destinations" and
  lists source markets as the eight-country *presence* set (including Sri
  Lanka) rather than the seven-country *source* set. Both are now stale
  against §3 of this document.
- ~~**`src/config/globe.ts`** had its own, older destination list.~~
  **Reconciled 2026-09-24:** the globe now carries all 34 destinations
  (dual-role countries under their source/hub marker), and the Maldives —
  never on the destination list — came off it. The home page flag strip is
  still a separate, incomplete list (it shows the Maldives and lacks several
  destinations); left as it is by business decision on 2026-09-24.

## 13. Document map — where everything else lives

| Doc | Covers |
|---|---|
| `CLAUDE.md` | Codebase architecture, commands, route structure, data layer — read this for *how the site is built*. |
| **`business-context.md`** (this file) | What the business is, does, and claims — read this for *what the site should say*. |
| `brand-position.md` | The position itself: access-plus-capability, the four pillars, what we are not, the competitive frame, boilerplate. Read for *what we stand for*. |
| `writing-angle.md` | The sentence-level rules that carry the position: the subject test, banned concierge phrasing, rewrite patterns, the pre-publish check. Read for *how to phrase it*. |
| `page-types.md` | Informational vs landing pages: the definitions, the one-line test, the journalistic sourcing standard for informational pages, the ask-first process gate for landing pages, and the register of which live page is which. Read for *which kind of page am I writing* — it is the first question, and it decides which of the rules above apply. |
| `sourcing-analyzer-methodology.md` | The admin Sourcing & Profit Analyzer: landed-cost formula, market-comparable pipeline, margin/verdict logic. |
| `news-editorial-playbook.md` | `/latest-news` — market/reader definitions, the relevance gate, the seven landed-cost lenses, "The Landed Desk" voice, SEO/AEO spec, fact-checking protocol, the weekly 20-story slate. |
| `seo-aeo-optimization-guide.md` | The SEO/AEO process every new page runs through, Phase 1–5, plus the pre-publish checklist. |
| `sales-profile-spec.md` | `/team/[slug]` sales-profile pages — data model, lead assignment, admin editor. |
| `car-imagery-checklist.md` | Every car photo on the site: the model must exist, the photo must show it, and a number plate must match the page's country or be removed. Read before adding or replacing any car image. |
| `indian-manufactured-cars-content-pack.md` | The `/indian-manufactured-cars` campaign page and its companion blog post, as a worked content-pack example. |
| `landing-page-playbook.md` | The pattern library and build recipes for landing pages, from a teardown of surge.cloud: copy constructions, the section patterns proposed at step 3 of the `page-types.md` §3 process, the motion tokens and recipes, and the checklists. Not a source of truth — it ranks below every document above, and is never a default section list. |
| `motion-interaction-rulebook.md` | How anything on the site moves: the spring tokens (`src/lib/fluid.ts`), gesture physics, reduced motion and the pre-ship checklist. Read before adding or changing any animation or interaction. Ranks beside `CLAUDE.md`, and above `landing-page-playbook.md` on motion; not a source of truth. |
| `seo-page-rules.md` | The SEO coverage map and page rules: which page type owns each search a buyer, dealer or broker makes for what we offer, and the structure (elements, H1, H2s), technical rules and schema each type must have to rank. Its section sets are the agreed structural defaults under `page-types.md` §3 (2026-11-03). Read it before auditing the site or planning a page. |
| `search-query-map.md` | The term pool behind `seo-page-rules.md`: buyer, dealer and broker searches for SEO, answer engines and AI assistants, by vehicle class, make, source and destination. Research, not a source of truth. |
| `japanese-car-import-uk-research.md` | Importing Japanese cars into the UK: the process, the HMRC/DVSA/DVLA rules, the legal routes that lower the cost, myths and rejected claims, with a dated fact-check log. The research base for the Japan → UK pages. |
| `~/.claude/.../memory/*.md` (this account's persistent memory) | Narrower, dated operational lessons — deploy verification gotchas, formula sources, feedback on how this user likes to work. Several are linked inline above where directly relevant; browse the index (`MEMORY.md`) for the rest. |

---

## 14. Channel policy — internal, and never public copy

**"Internal" here means it never becomes a sentence on the website, in an ad,
in an email or in a chat reply.** It does not mean hidden from the team — this
is a decision input, and it lives in this document precisely so decisions get
made against it.

### 14.1 Sri Lanka is a dealer-channel market

**Public, and already on the site:** we ship into Sri Lanka and we do not
source vehicles there. Since 2026-09-23 the site claims no office, team or
operations hub there.

**Internal:**

- **Sri Lanka is served through the dealer channel. We do not run B2C
  acquisition into it.** We hold strong B2B relationships with Sri Lankan
  dealers, and selling direct to consumers there would compete with the
  customers who already buy volume from us.
- **Do not put this on a page.** Not as "dealer enquiries only", not as a note
  on the country page, not in a chat reply. Simply don't target; say nothing.
- **But we rank for Sri Lanka deliberately.** Japan-built and India-built cars
  ship there in volume, and a meaningful share of Sri Lankan buyers are one-
  or two-person dealer operations who search like consumers. The country page,
  the blog cluster and the campaign destination panels all stay, and stay
  optimised. Organic is the acquisition route.

| Decision | Sri Lanka |
|---|---|
| Paid B2C acquisition (consumer campaigns) | **No.** Do not target. |
| Paid B2B / dealer acquisition | Yes. |
| Organic SEO — country page, blog cluster, news | **Yes, actively maintain.** |
| A *limited* or *focus* country list | **No** — see §14.2. |
| A *complete* list (all destinations, globe, flag strip) | Yes. It is a real destination. |
| Inbound Sri Lankan leads | Handle normally; many will be small dealers. |

### 14.2 The focus-list rule

**This rule governs consumer-facing surfaces.** Clarified 2026-09-09; see §11.

**When a consumer-facing surface can only carry a limited number of countries** —
a hero list, a "top markets" strip, a campaign's featured destinations, a
consumer ad's targeting set, a deck slide — **Sri Lanka does not take one of the
slots.** Those slots belong to markets we are actively acquiring in.

**Dealer-facing and trade surfaces follow §14.1 instead**, where Sri Lanka is an
active B2B market. So a country list on `/b2b`, in the market check on
`/b2b-inquiry`, on the dealer application form, on a dealer landing page, or in
dealer-channel outreach may include Sri Lanka —
because paid B2B acquisition there is something we do. The exclusion is about
consumer demand generation, which is the thing that would compete with the
dealers who already buy volume from us.

The distinction is the whole point of §14.1: **no B2C acquisition, yes B2B
acquisition.** A focus-list rule that removed Sri Lanka from trade surfaces too
would contradict the policy it was written to serve.

This is about emphasis, not erasure: Sri Lanka stays in complete lists and
keeps its SEO.

**Checked 2026-08-25, all compliant, no change needed:** the `/import-japanese-cars`
picker (7 entries, absent), the `/indian-manufactured-cars` picker (12 entries,
present and correct — India-built cars are exactly what ships there), the home
flag strip and the `/about-us` destination grid (both complete lists).

### 14.3 The test before writing anything

**Would a Sri Lankan dealer, or a competitor, learn something from this
sentence that we would not say to their face?** If yes, it stays in this
section and off the website.

### 14.4 Chinese-brand cars: the source country stays internal

Business instruction 2026-12-22, recorded here 2026-12-31. Public landing pages
and car pages for Chinese-brand cars in right-hand drive say that we export them
new, and do not say from where. They never name China as a source either: we do
not import from China. Guides may cite a manufacturer's national website as the
source of a specification, which is a fact about the car and not about our
supply.

---

**Maintaining this document.** Update §3 and §11 whenever a geography or
service claim changes — those are the two sections that have drifted before.
When CLAUDE.md gains a new "before you do X, read Y" rule for a business
(not code) reason, add a pointer here too, in §13.
