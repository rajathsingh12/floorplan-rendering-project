# Rooftop Sanctuary — Model Handoff & Project Checkpoint

> **Purpose:** Self-contained project state, architectural decisions, design system, financial/ROI model, codebase map, live deployment architecture, and prioritized pending roadmap so any AI coding model or new session can resume work immediately without re-discovering context or workspace guardrails.
>
> **Last Updated:** 2026-12-07  
> **Workspace Root:** `/Users/rajaths/experiments/floorplan-rendering-project`  
> **Canonical Web Application:** `website-v2/` (*"A Monograph in Elevation — Dark Obsidian Edition"*; `web/` v1 retired by user decision)  
> **Live Production URL (GitHub Pages):** `https://rajathsingh12.github.io/floorplan-rendering-project/` (**LIVE · HTTP 200** — auto-deploys on push to `main` via `.github/workflows/deploy-pages.yml`; supports instant `PAGES_OFFLINE` repo-variable toggle)  
> **Current Status:**
> - **Renders 1–4 Approved & Live on Web (`website-v2/public/renders/`):** `masterplan-approved.png`, `isometric-approved.png`, `north-deck-render.png`, `south-fitness-render.png` (+ `map-view.png`).
> - **Render 5 Generated in `docs/image/output/` (Pending Web Wiring) & Prompt 6 Pending Generation:** `docs/image/output/bali-cafe-render.png` (`5504×3072`, 16:9, + `drafts/bali-cafe-v1..v3.png`) is generated and committed in `docs/image/output/`, awaiting downscale/copy to `website-v2/public/renders/` and wiring into `CrownSection.tsx` once **Prompt 6** (`atelier-salon-render.png` in `VISUAL_PLAN_PROMPTS.md`) is also generated/approved.
> - **60-Second Teaser Production Plan Added:** `TEASER_BLENDER_PRODUCTION_PLAN.md` documents a 4-act, 12-shot Blender MCP camera-preview + hosted reference-to-video pipeline starting with a 6-second North Deck pilot.
> - **Full ₹5.23 Cr BOQ + Per-Segment & Overall 60/40 ROI Model Live (`docs/estimates-updated-1.xlsx`):** Chapter 09 (`CaseSection.tsx` + `financials.ts`) and `Hero.tsx` are synced cell-for-cell with `docs/estimates-updated-1.xlsx` (**64 BOQ items totaling `₹5,23,35,000` / `₹5.23 Cr`**: `₹3.23 Cr` across all 5 revenue departments + `₹2.00 Cr` for `Overall civil, wood, glass and exterior work` at `A64:C65`), surfacing **Investor (60%)** and **Owner (40%)** payouts, **per-segment ROIs**, and **All-In Sanctuary ROI (`26.9%–56.3%` Investor ROI · `44.8%–93.8%` Project ROI)**.
> - **Chapter 05 Spec Strip Cleaned Up:** Removed the `2700K Warm LED / No harsh neon lighting` badge card from `SweatSection.tsx`, rebalancing the remaining 3 badges (`400–500 Member Cap`, `Acoustic Glazing`, `Frameless Balustrade`) into a clean 3-column strip.

---

## 1. Project Idea, Vision & Architectural Ground Truth

### 1.1 Business & Narrative Idea
We are building an investor pitch experience for a **~20,000+ sq. ft. Modern-Bali Rooftop Wellness Sanctuary** (**`₹5.23 Cr` itemized all-in BOQ** within a **~₹5–6 Crore** master architectural envelope).
- **The "One Continuous Space" Thesis:** Rather than pitching disconnected businesses (a gym, a salon, and a café), the website walks investors through **one unified architectural ritual** anchored strictly to the **real building silhouette** captured from satellite imagery (`docs/image/map-view.png`) and the zoning blueprint (`docs/image/map-view-straightened.png`).
- **16-Hour Utilization Engine:** Standalone fitness clubs sit under-utilized from 10:00 AM to 5:00 PM. By uniting a 3-bay fitness pavilion and perimeter running track (morning/evening peaks) with a botanical Bali café (midday corporate lunches & post-workout dwell), contrast recovery (sauna + cold plunge + red-light + swimming pool), clinical sports physio, a northwest luxury salon, and a semicircular vanishing-edge infinity pool, the roof generates compounding high-margin revenue (`₹42.50 L–₹63.75 L/mo` gross) from dawn (`06:30`) to twilight (`19:30+`).

### 1.2 Spatial Zones (8 Active Zones + 1 Excluded Utility Core)

| Area | Pin / Code | Zone | Architectural Spec & Locked Decisions |
| :--- | :--- | :--- | :--- |
| **North Crown** | `01` / `P` | **Semicircular Infinity Pool** | Travertine-coped lap basin extended northward **strictly inside** the north semicircular dome with a **flush vanishing rim** merging into the emerald tree canopy (no tall parapet wall blocking the horizon). |
| **North Stepped Wings** | `02` / `C` | **Wrap-Around Bali Café** | Symmetrical left & right stepped Burmese teak pergola wings framing the pool, monolithic travertine espresso/protein bar, and warm 2700K woven rattan pendants. |
| **Northwest Wing** | `03` / `S` | **The Atelier Luxury Salon** | Enclosed frameless glass-and-teak northwest pavilion with overhead skylight strips, warm backlit brushed-brass arched mirrors, and serene Bali spa acoustics. |
| **Northeast Corridor** | `04` / `R` | **Contrast Recovery & Physio Suite** | Infrared sauna, chilled cold plunge, red-light therapy panels, and clinical sports physiotherapy bay positioned at the threshold between the East Promenade and North Pool deck. |
| **East Spine** | `05` / `EAST` | **East Promenade & Curved Balcony** | Open-air teak and limestone stepping-stone boardwalk flanked by tropical palms, opening onto the building’s true **single** curved projecting eastern balcony lounge (never double-stacked). |
| **South Perimeter** | `06` / `TRACK` | **Perimeter Sky Running Track** | Continuous 2-lane cushioned **terracotta EPDM** running loop encircling the entire South Rectangular Slab, bordered by frameless safety glass balustrades and 2700K bronze bollards. |
| **South Pavilion (West)** | `07` / `G.CLASS` | **Group Classes Studio** | Sunlit western glass bay with sprung Burmese teak hardwood flooring and sliding glass walls for yoga, mobility, breathwork, and HIIT. |
| **South Pavilion (Center)** | `08` / `PILATES` | **Reformer Pilates Studio** | Daylight-washed center glass bay under a louvered translucent skylight roof housing twin rows of handcrafted oak reformer beds, acoustically isolated from the gym. |
| **South Pavilion (East)** | `09` / `GYM` | **Strength & Conditioning Gym** | Obsidian-and-teak eastern glass bay with commercial cardio machines, selectorized & plate-loaded strength machines, cable crossovers, free weights, charcoal acoustic rubber flooring, and recessed linear lighting (sized for a **400–500 active member cap**). |
| **Central-Left Core** | `MEP` / `UTILITY` | **Screened Mechanical Core** | Red box + yellow `X` on markup. **Strictly non-usable utility footprint** — zero guest amenities inside; existing chillers and twin cooling towers remain 100% untouched and serviceable behind tall dark-teak vertical louvers and hydroponic tropical living walls. |

---

## 2. Decision Log & Design Evolution

1. **Adoption of `website-v2/` as Canonical & Retirement of `web/` (v1):**
   - `website-v2/` (*"A Monograph in Elevation — Dark Obsidian Edition"*) is the **single canonical web codebase** in the repository (`web/` v1 was retired and removed).
   - Built with a **Full Dark Obsidian & Brushed Brass Monograph Theme**, **`Instrument Serif` + `DM Sans` + `JetBrains Mono`** typography, and punchy executive copy across **11 chapters (`00`–`10`)**.

2. **Dark Monograph Visual Design System (`website-v2/src/index.css`):**
   - **Primary Canvas (`--color-obsidian`):** `#0E0D0B` (Deep Volcanic Basalt)
   - **Alternating Chapter Surface (`--color-basalt`):** `#151411` (Warm Basalt Stone)
   - **Elevated Card Surface (`--color-charcoal`):** `#1D1B17` (Roasted Teak Charcoal)
   - **Primary Ink (`--color-travertine`):** `#F5F1EB` (Sun-Warmed Limestone)
   - **Secondary Muted Ink (`--color-stone`):** `#9E9689` (Weathered Concrete)
   - **Luxury Highlight & Active CTAs (`--color-brass`):** `#C8A264` (Brushed Architectural Brass)
   - **Spatial Accents:** Botanical Sage `--color-palm: #78A889`, Sky Track `--color-terracotta: #C86849`, Infinity Pool `--color-lagoon: #3E8E94`
   - **Typography:**
     - Display / Editorial Headings: **`Instrument Serif`** (Regular & Italic `400`, tight tracking `-0.018em`, line-height `0.96`)
     - Body / UI Copy: **`DM Sans`** (`300`/`400`/`500`)
     - Architectural Specs & Coordinates: **`JetBrains Mono`** (uppercase, tracking `0.18em`, `11px`)

3. **Promotion of Interactive 3D Maquette to Standalone Chapter `04` (`#maquette`):**
   - Full-bleed chapter (**Ch. 04 — `MaquetteSection.tsx` + `OrbitMaquette.tsx`**) with an expansive stage (`max-w-[1720px]`, `h-[clamp(640px,82vh,920px)]` + `100vw×100vh` Fullscreen mode).
   - Zero-dependency procedural 2.5D/3D engine extruding exact SVG coordinates from `siteplan.ts` with outward-wound backface-culled 3D solids, fractional layer sorting, 6 camera presets, `2700K Twilight` / `Golden Hour` lighting toggle, `Roof X-Ray` cutaway toggle, `Turntable` auto-orbit, 8 oak Pilates reformers, twin cooling towers, and 3D Gym machines inside Bay `09 · GYM`.

4. **Full 5-Department + ₹2.00 Cr Shell BOQ & 60/40 Stakeholder ROI Engine (`docs/estimates-updated-1.xlsx` → `financials.ts` + `CaseSection.tsx`):**
   - Progressed across three spreadsheet iterations:
     - `docs/estimates.xlsx`: Initial 4-column partial BOQ (56 items, `₹2.89 Cr`).
     - `docs/estimates-updated.xlsx` (commit `2c61919`): Expanded to all **5 operating departments** (63 items, `₹3,23,35,000` / `₹3.23 Cr`) including the newly added **Recovery & Swimming Pool (`₹24.00 L`)** column, full unit-revenue formulas, monthly OpEx rows, and **60% Investor / 40% Owner** profit-distribution tables (`Lower Side` & `Higher Side`).
     - `docs/estimates-updated-1.xlsx` (commit `6087cac`): Added **`Overall civil, wood, glass and exterior work = ₹2.00 Cr`** (`Sheet1` cells `A64:C65`), bringing total itemized all-in setup CapEx to **`₹5,23,35,000` (`₹5.23 Cr`, 64 items — 95% of the `₹5.50 Cr` master target midpoint)**.
   - **Audited Financial Summary (`docs/estimates-updated-1.xlsx`):**
     - **01 · Gym, PT & Pilates (`₹2,46,80,000` / `₹2.47 Cr`, 14 items, 47.2% of CapEx):** Gross Rev `₹31.00 L → ₹46.00 L/mo` (`40–60 × ₹40k` memberships, `₹10–15 L` PT, `25–35 × ₹20k` Pilates); Fixed OpEx `₹8.00 L/mo` (incl. `₹4.00 L` rent) + `₹8.00 L/mo` PT/coach incentives & reserve → Distributable Pool `₹15.00 L → ₹30.00 L/mo`. **Investor (60%):** `₹9.00 L → ₹18.00 L/mo` (`43.8%–87.5%` segment ROI, `13.7–27.4 mos` payback). **Owner (40%):** `₹6.00 L → ₹12.00 L/mo` (`29.2%–58.3%` CapEx-eq.). **Overall Segment ROI:** `72.9%–145.9%` p.a.
     - **02 · Atelier Luxury Salon & Spa (`₹33,95,000` / `₹33.95 L`, 24 items, 6.5%):** Gross Rev `₹6.00 L → ₹9.00 L/mo` (`200–300 × ₹3,000`); Fixed OpEx `₹4.50 L/mo` (incl. `₹1.50 L` rent) → Pool `₹1.50 L → ₹4.50 L/mo`. **Investor (60%):** `₹90k → ₹2.70 L/mo` (`31.8%–95.4%` segment ROI, `12.6–37.7 mos`). **Owner (40%):** `₹60k → ₹1.80 L/mo` (`21.2%–63.6%` eq.). **Overall Segment ROI:** `53.0%–159.1%` p.a.
     - **03 · Contrast Recovery & Swimming Pool (`₹24,00,000` / `₹24.00 L`, 6 items, 4.6%):** Swimming pool `₹10 L`, cold plunge `₹5 L`, infrared sauna `₹4 L`, red-light therapy `₹3.5 L`, civil `₹1 L`, plumbing `₹50k`. Gross Rev `₹1.50 L → ₹2.50 L/mo` (`150–250 × ₹1,000`); OpEx `₹30k/mo` (`₹20k` net at scale) → Pool `₹1.20 L → ₹2.30 L/mo`. **Investor (60%):** `₹72k → ₹1.38 L/mo` (`36.0%–69.0%` segment ROI, `17.4–33.3 mos`). **Owner (40%):** `₹48k → ₹92k/mo` (`24.0%–46.0%` eq.). **Overall Segment ROI:** `60.0%–115.0%` p.a.
     - **04 · Wrap-Around Bali Café & Bar (`₹14,85,000` / `₹14.85 L`, 12 items, 2.8%):** Gross Rev `₹2.50 L → ₹4.00 L/mo` (`500–800 × ₹500`); OpEx `₹1.20 L/mo` → Pool `₹1.30 L → ₹2.80 L/mo`. **Investor (60%):** `₹78k → ₹1.68 L/mo` (`63.0%–135.8%` segment ROI, `8.8–19.0 mos`). **Owner (40%):** `₹52k → ₹1.12 L/mo` (`42.0%–90.5%` eq.). **Overall Segment ROI:** `105.1%–226.3%` p.a.
     - **05 · Sports Physio & Clinical Rehab (`₹3,75,000` / `₹3.75 L`, 7 items, 0.7%):** Gross Rev `₹1.50 L → ₹2.25 L/mo` (`100–150 × ₹1,500`); OpEx `₹95k/mo` → Pool `₹55k → ₹1.30 L/mo`. **Investor (60%):** `₹33k → ₹78k/mo` (`105.6%–249.6%` segment ROI, `4.8–11.4 mos`). **Owner (40%):** `₹22k → ₹52k/mo` (`70.4%–166.4%` eq.). **Overall Segment ROI:** `176.0%–416.0%` p.a.
     - **06 · Overall Civil, Wood, Glass & Exterior Work (`₹2,00,00,000` / `₹2.00 Cr`, Sheet `A64:C65`, 38.2%):** Sanctuary-wide structural civil works, waterproof membrane, Balinese teak pergolas & millwork, 3-bay fitness & salon architectural glazing, frameless balustrades, and dark-teak mechanical core screening.
     - **`Σ` Overall All-In Sanctuary Rollup (`₹5,23,35,000` / `₹5.23 Cr`):**
       - Gross Revenue: `₹42.50 L → ₹63.75 L/mo` (`₹5.10 Cr → ₹7.65 Cr/yr`); Fixed OpEx: `₹14.95 L/mo` (incl. `₹5.50 L/mo` = `₹66 L/yr` building rent).
       - **Investor Overall Return (60%):** `₹11.73 L → ₹24.54 L/mo` (`₹1.41 Cr → ₹2.94 Cr/yr`) · **`26.9% → 56.3%` All-In ROI p.a.** · **`21.3 → 44.6 mos` (`1.8 → 3.7 yrs`) payback** · **`₹4.22 Cr` (`0.81×`) → `₹8.83 Cr` (`1.69×`)** over 36 months. *(5-dept `₹3.23 Cr` fit-out subtotal alone: `43.5%–91.1%` Inv. ROI.)*
       - **Owner Overall Return (40%):** `₹7.82 L → ₹16.36 L/mo` (`₹93.84 L → ₹1.96 Cr/yr`) · **`17.9% → 37.5%` All-In CapEx-eq. yield** (`₹0` equipment CapEx outlay; plus `₹5.50 L/mo` building rent if landlord).
       - **Overall Project Return (100% Pool):** `₹19.55 L → ₹40.90 L/mo` (`₹2.35 Cr → ₹4.91 Cr/yr`) · **`44.8% → 93.8%` All-In Project ROI p.a.** (`12.8 → 26.8 mos` payback; `25.6%–53.5%` Inv. ROI even at `₹5.50 Cr`).

5. **Chapter 05 UI Cleanup (`SweatSection.tsx`, commit `6087cac`):**
   - Removed the `2700K Warm LED / No harsh neon lighting` badge card from the bottom spec strip of Chapter 05 per user screenshot feedback (`docs/this-needs-to-be-removed.jpeg`), converting the remaining 3 badges (`400–500 Member Cap`, `Acoustic Glazing`, `Frameless Balustrade`) into a clean `sm:grid-cols-3` layout.

6. **GitHub Pages Live Deployment & `PAGES_OFFLINE` Kill-Switch (`.github/workflows/deploy-pages.yml`, commit `d3cd054`):**
   - Auto-deploys `website-v2/` to **`https://rajathsingh12.github.io/floorplan-rendering-project/`** on every push to `main` using subpath-safe `VITE_BASE_PATH=/floorplan-rendering-project/` (`RENDERS` in `Crop.tsx`).
   - Added repository variable **`PAGES_OFFLINE`** (`true` / `false`) + `workflow_dispatch` `site_state` (`auto` | `live` | `offline`) input:
     - **Take site temporarily offline (`HTTP 404`, zero git commits required):**
       `gh variable set PAGES_OFFLINE --body "true" && gh workflow run deploy-pages.yml`
     - **Restore site live at exact same URL (`HTTP 200`, zero git commits required):**
       `gh variable set PAGES_OFFLINE --body "false" && gh workflow run deploy-pages.yml`
   - Current live status: **`PAGES_OFFLINE=false` (LIVE, serving commit `6087cac`)**.

---

## 3. Completed Work Inventory

### 3.1 Architectural Render Suite (`docs/image/output/` + `website-v2/public/renders/`)

| Step | Asset Path | Aspect / Size | Status | Chained Reference Inputs |
| :--- | :--- | :--- | :--- | :--- |
| **Source 1** | `docs/image/map-view.png` *(READ-ONLY)* | `848×1920` | **Locked Source (Copied to `public/renders/`)** | Raw satellite footprint |
| **Source 2** | `docs/image/map-view-straightened.png` *(READ-ONLY)* | `2302×5211` | **Locked Source** | Annotated zoning blueprint |
| **Prompt 1** | `docs/image/output/masterplan-approved.png` | 9:16 (`768×1376`) | **Approved & Live** (`drafts/masterplan-v3.png`) | `map-view.png` + `map-view-straightened.png` |
| **Prompt 2** | `docs/image/output/isometric-approved.png` | 16:9 (`1376×768`) | **Approved & Live** (`drafts/isometric-v4.png`) | `map-view.png` + `masterplan-approved.png` |
| **Prompt 3** | `docs/image/output/north-deck-render.png` | 16:9 (`1376×768`) | **Approved & Live** (`drafts/north-deck-v2.png`) | `isometric-approved.png` (golden-hour North Deck) |
| **Prompt 4** | `docs/image/output/south-fitness-render.png` | 16:9 (`1376×768`) | **Approved & Live** (`drafts/south-fitness-v1.png`) | `isometric-approved.png` (twilight South 3-bay pavilion + track) |
| **Prompt 5** | `docs/image/output/bali-cafe-render.png` | 16:9 (`5504×3072`) | **Generated in `docs/image/output/` — Pending Web Wiring** (`drafts/bali-cafe-v1..v3.png`) | `north-deck-render.png` (+ `isometric-approved.png`) |
| **Prompt 6** | `docs/image/output/atelier-salon-render.png` *(target)* | 16:9 (`1376×768`+) | **Prompt Ready — Pending Generation** | `north-deck-render.png` (+ `isometric-approved.png`) |

### 3.2 Canonical Pitch Website (`website-v2/`) — 11-Chapter Architecture (`00`–`10`)

- **Commands:**
  ```bash
  cd website-v2
  npm run dev      # (or pnpm dev) Local dev server (http://localhost:5173 — add ?instant=1 to skip preloader)
  npm run build    # (or pnpm build) Type-check + production bundle (tsc -b && vite build)
  npm run preview  # (or pnpm preview) Serve production dist/ locally (http://localhost:4174)
  ```

| File | Responsibility |
| :--- | :--- |
| `src/index.css` | Dark Obsidian theme tokens, `Instrument Serif` + `DM Sans` + `JetBrains Mono` utilities, dark blueprint grid, subtle screen-blended film grain, and `@media print` styles. |
| `src/App.tsx` | Root orchestrator mounting Lenis smooth scroll, `useChapterSpy()`, `Preloader`, `Nav`, `SiteRail`, and Chapters `00`–`10` (11 chapters total). |
| `src/vite-env.d.ts` | Vite client TypeScript declarations (`import.meta.env.BASE_URL`). |
| `src/lib/scroll.ts` | Lenis smooth-scroll singleton (`initLenis`, `scrollToId`, `scrollToY`, `lockScroll`) with `prefers-reduced-motion` compliance. |
| `src/lib/hud.ts` | External store (`useSyncExternalStore`) syncing active chapter, focused zone IDs, and index drawer state between scroll sections and the persistent HUD. |
| `src/data/siteplan.ts` | Pixel-accurate (`768×1376`) SVG vector geometry (`SILHOUETTE`, `ZONE_PATHS`, `MEP_CROSS`, `ZONE_ANCHORS`, `WALK_ORDER`) matching `masterplan-approved.png`. |
| `src/data/chapters.ts` | Metadata for all 11 chapters (`00 Arrival` → `10 Close`, Ch. 09 kicker `ROI · Investor & Owner returns · BOQ`), zone-to-chapter routing, and dark-mode zone highlight colors (`ZONE_TINT`). |
| `src/data/zones.ts` | Concise executive copy, coordinates (`isoCoords`, `planCoords`), highlights, and materials for all 10 spatial zones + 4 `SOUTH_FITNESS_MODULES`. |
| `src/data/financials.ts` | Complete financial & BOQ single source of truth synced with `docs/estimates-updated-1.xlsx`: all 5 operating schedules (`ESTIMATE_SCHEDULES`, 63 items = `₹3,23,35,000`), `OVERALL_CIVIL_EXTERIOR_WORK` (`A64:C65` = `₹2,00,00,000`), `SHEET_TOTALS` (`₹5,23,35,000` / 64 items), `SEGMENT_ROI_MAP`, `DEPARTMENTAL_SUBTOTAL_ROI`, `OVERALL_ROI` (60% Investor / 40% Owner Lower & Higher scenarios), `OPTION_SUMMARIES` (Option A `₹5.23 Cr` Sheet Turnkey vs. Option B `~₹5.5–6.0 Cr` Master Envelope), `COST_COMPARISON_ROWS`, `SYNERGY_LOOP`, and `NEXT_MILESTONES`. |
| `src/components/Preloader.tsx` | Animated SVG silhouette draw-in with 000→100 counter (auto-skips on click, `?instant=1`, or reduced motion). |
| `src/components/Nav.tsx` | Fixed frosted-obsidian top bar with live chapter ticker, brushed-brass scroll progress line, `ROI & BOQ` quick-jump button (`#case`), `Deck PDF` print action, and full-screen 11-chapter Index drawer. |
| `src/components/SiteRail.tsx` | Persistent bottom-right frosted-obsidian SVG mini-map showing exact viewer location in real time (auto-hides on `#maquette`). |
| `src/components/Crop.tsx` | Subpath-safe `RENDERS` registry (`${import.meta.env.BASE_URL}renders/...`) + responsive optical camera component (`ResizeObserver` + Framer Motion). |
| `src/components/Hero.tsx` | **Ch. 00 (`#arrival`):** Arched Balinese portal framing `north-deck-render.png` expanding on scroll, with `₹5.23 Cr BOQ · 26.9%–56.3% Inv. ROI` chrome callout. |
| `src/components/Manifesto.tsx` | **Ch. 01A (`#site`):** Scroll-illuminated 18-word manifesto + 3 architectural pillars (*I. Sweat · II. Recover · III. Restore*). |
| `src/components/SiteTransformation.tsx` | **Ch. 01B (`#site`):** Sticky 3-stage transformation (`FIG. 01 Satellite As Found` → `FIG. 02 True Silhouette Vector Trace` → `FIG. 03 Masterplan Wipe` with brass laser scanline). |
| `src/components/PlanWalk.tsx` | **Ch. 02 (`#plan`):** Sticky north-to-south walkthrough across all 10 stops (`01` → `09` + `MEP`) with an SVG spotlight mask over `masterplan-approved.png`. |
| `src/components/CutawaySection.tsx` | **Ch. 03 (`#cutaway`):** Interactive 16:9 isometric cutaway (`isometric-approved.png`) with 10 pulsing brass pins, `2.15×` Zone Zoom mode, `Interactive 3D Stage ↘` jump button, and 10-zone selector grid. |
| `src/components/MaquetteSection.tsx` | **Ch. 04 (`#maquette`):** Full-width (`max-w-[1720px]`) interactive 3D maquette chapter housing `OrbitMaquette.tsx`, floating zone HUD overlay, Fullscreen toggle (`100vw×100vh`), and 10-zone selector grid. |
| `src/components/OrbitMaquette.tsx` | Self-contained 3D architectural massing engine extruding the true building silhouette (`768×1376`) with 6 camera presets, `2700K Twilight` / `Golden Hour` lighting, `Roof X-Ray` cutaway, `Turntable` orbit, animated pool water + waterfall weir, pergola rafters, backlit salon arches, twin cooling towers, 8 oak Pilates reformers, and 3D Gym machines. |
| `src/components/SweatSection.tsx` | **Ch. 05 (`#sweat`):** Full-bleed twilight `south-fitness-render.png` with camera focus toggle, 4-module switcher (`Terracotta Sky Track`, `Strength Gym`, `Reformer Pilates`, `Group Studio`), and 3-badge spec strip (`400–500 Member Cap`, `Acoustic Glazing`, `Frameless Balustrade`). |
| `src/components/BridgeSection.tsx` | **Ch. 06 (`#bridge`):** High-zoom optical crops (`2.0×`–`2.35×`) of `Palm Promenade & Curved Eastern Balcony`, `Contrast Recovery Suite`, and `Screened Mechanical Core`. |
| `src/components/CrownSection.tsx` | **Ch. 07 (`#crown`):** Golden-hour `north-deck-render.png` with zoom inspection and 3-column monograph showcase (`Semicircular Infinity Pool`, `Wrap-Around Bali Café`, `Atelier Luxury Salon`). |
| `src/components/RitualSection.tsx` | **Ch. 08 (`#ritual`):** Circadian 16-hour utilization timeline (`06:30 Dawn` → `19:30 Twilight`) synced live to the true-silhouette footprint map. |
| `src/components/CaseSection.tsx` | **Ch. 09 (`#case`):** 4 executive KPI cards, interactive `Range / Lower Side / Higher Side` × `Monthly / Annual (×12)` toggles, side-by-side **Investor (60%)** & **Owner (40%)** Return Architecture panels, clickable **Per-Segment ROI → Row `06` Civil/Exterior Shell → `Σ` `₹5.23 Cr` Overall Sanctuary ROI** matrix, 95%-filled stacked CapEx bar + `06` Sanctuary Shell package banner + 5-department unit-economics/OpEx/BOQ explorer, Option A (`₹5.23 Cr`) vs. Option B (`~₹5.5–6.0 Cr`) toggle, Master Work-Package Rollup table, 4-step Synergy Flywheel, and 3-phase execution roadmap. |
| `src/components/CloseSection.tsx` | **Ch. 10 (`#close`):** Investor colophon with `[ Schedule Site Survey ]` interactive checklist modal, `[ Download Concept Deck ]` PDF trigger, and true-silhouette seal. |

---

## 4. What Is Pending & Prioritized Next Steps (Pick One Task Per Turn)

### Priority 1 — Generate Atelier Salon Render (Prompt 6) & Wire Both Bali Café + Atelier Salon Renders into `CrownSection.tsx`
- **Current state:**
  - `docs/image/output/bali-cafe-render.png` (**Prompt 5**) is already generated (`5504×3072`, `21.1 MB`, with `drafts/bali-cafe-v1..v3.png`) in `docs/image/output/`, not yet optimized/copied into `website-v2/public/renders/`.
  - `docs/image/output/atelier-salon-render.png` (**Prompt 6** in `VISUAL_PLAN_PROMPTS.md`) is still pending generation.
- **Next steps:**
  1. Generate/approve `docs/image/output/atelier-salon-render.png` using **Prompt 6** in `VISUAL_PLAN_PROMPTS.md` (anchored to `north-deck-render.png` + `isometric-approved.png`).
  2. Optimize/copy web-ready `bali-cafe-render.png` and `atelier-salon-render.png` into `website-v2/public/renders/` (keeping originals in `docs/image/output/` untouched).
  3. Register `cafe` and `salon` in `RENDERS` (`website-v2/src/components/Crop.tsx`) and update `website-v2/src/components/CrownSection.tsx` so clicking **Semicircular Infinity Pool**, **Wrap-Around Bali Café**, or **The Atelier Luxury Salon** crossfades the main `16:9` viewport between `RENDERS.north`, `RENDERS.cafe`, and `RENDERS.salon`.

### Priority 2 — Mobile Viewport (`390×844`) & Print-to-PDF (`Deck PDF`) Visual QA
- **What is pending:** Desktop and GitHub Pages builds are verified and live, but a dedicated mobile (`390×844`) and print (`@media print` via navbar `Deck PDF` / `Download Concept Deck`) pass across all 11 chapters (`00`–`10`) should verify pagination and layout for the expanded Chapter `09` (`₹5.23 Cr` ROI matrix + 64-item BOQ explorer) and Chapter `04` (`OrbitMaquette.tsx`).
- **Next steps:**
  1. Audit all 11 chapters at `390×844`, checking table horizontal scroll affordances in `CaseSection.tsx`, touch controls on `OrbitMaquette.tsx`, and spacing on the updated 3-badge strip in `SweatSection.tsx`.
  2. Refine `@media print` rules in `website-v2/src/index.css` so printing produces clean page breaks across the Stakeholder Return cards and Segment ROI ledger.

### Priority 3 (Optional) — 60-Second Rooftop Teaser Pilot (`TEASER_BLENDER_PRODUCTION_PLAN.md`)
- **What is pending:** `TEASER_BLENDER_PRODUCTION_PLAN.md` outlines a 4-act, 12-shot 60-second video teaser workflow (`Blender MCP blockout & camera preview → hosted reference-to-video generation`), starting with a **6-second North Deck pilot** before commissioning full footage.

### Priority 4 (Optional) — Repo Housekeeping (`AGENTS.md` Sync & Temporary Screenshot Cleanup)
- **What is pending:**
  - `AGENTS.md` still references the older `docs/estimates.xlsx` (`56 items / ₹2.89 Cr`) and `bali-cafe-render.png — PENDING` in its repo tree, plus the retired `context-mode index ...` v1 CLI snippet. If desired, update `AGENTS.md` to reflect `docs/estimates-updated-1.xlsx` (`64 items / ₹5.23 Cr`) and `bali-cafe-render.png` generated.
  - Optional removal of temporary annotation screenshots (`docs/this-needs-to-be-removed.jpeg`, `docs/this-needs-to-be-added-and-updated.jpeg`) if the user prefers not to keep them in `docs/` (requires explicit user confirmation before `rm`).

---

## 5. Standing Workspace Rules (`AGENTS.md` Summary — Mandatory)

1. **NEVER Run Write/Destructive Git Commands:** The user manages all Git writes manually in a separate Ghostty terminal window. Never run `git add`, `git commit`, `git push`, `git reset`, `git rebase`, or `git checkout`.
2. **One Task Per Turn:** Execute one discrete task at a time, then **stop and wait** for user review, commit, and approval.
3. **Mandatory End-of-Task Block:** Always end every completed task with the exact `### Git Checkpoint` block (note that `git push` automatically triggers `.github/workflows/deploy-pages.yml` to update `https://rajathsingh12.github.io/floorplan-rendering-project/` when `PAGES_OFFLINE=false`).
4. **Protect Source Assets:** Never modify, move, or delete `docs/image/map-view.png`, `docs/image/map-view-straightened.png`, spreadsheets in `docs/*.xlsx`, or originals in `docs/image/output/`. Always copy web renders into `website-v2/public/renders/`.
5. **Subpath-Safe Asset URLs:** Never hardcode `/renders/...` with a leading slash in `website-v2/src/`; always route through `RENDERS` in `website-v2/src/components/Crop.tsx` (`${import.meta.env.BASE_URL}renders/...`).
6. **Ask Before Heavy/Destructive Actions:** Confirm before running `rm`, overwriting an approved render, or installing heavy 3D dependencies.
7. **`context-mode` Index Hygiene (`v2.2.0` Note):** Keep the workspace and active `.xlsx` extracts indexed in `context-mode`. Note that `context-mode` `v2.2.0` moved indexing from the old `context-mode index` CLI subcommand to its MCP server tool `ctx_index` (`context-mode server --agent gemini` → `ctx_index({ path: "." })`).

---

## 6. Starter Prompt for Resuming in Any New Session

```text
Read AGENTS.md and CHECKPOINT_HANDOFF.md first to restore full project context.
Note that website-v2/ ("A Monograph in Elevation — Dark Obsidian Edition", 11 chapters 00–10) is our single canonical web application, live at https://rajathsingh12.github.io/floorplan-rendering-project/ and synced with docs/estimates-updated-1.xlsx (64 BOQ items / ₹5.23 Cr all-in CapEx, 60% Investor / 40% Owner ROI model).
Follow all AGENTS.md rules strictly (never run git write commands, one task per turn, protect docs/image/* and docs/*.xlsx originals, use subpath-safe RENDERS paths, and end with the Git Checkpoint block).
Check Section 4 of CHECKPOINT_HANDOFF.md ("What Is Pending & Prioritized Next Steps") and wait for my instruction on which task to execute next:
1. Priority 1: Generating Prompt 6 (atelier-salon-render.png) & wiring bali-cafe-render.png + atelier-salon-render.png into CrownSection.tsx
2. Priority 2: Mobile (390x844) & Print-to-PDF (Deck PDF) visual QA across Chapters 00–10
3. Priority 3: 60-second Rooftop Teaser 6-second North Deck Blender pilot (TEASER_BLENDER_PRODUCTION_PLAN.md)
```
