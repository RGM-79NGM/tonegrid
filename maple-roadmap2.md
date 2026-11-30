<div align="center">

# 🍁 Maple v1.0

### Web & Desktop Launch Roadmap

**222 Visual Habit & Metric Heatmap Tracker**

![Launch](https://img.shields.io/badge/Launch-Dec%207%2C%202026-orange?style=for-the-badge)
![Sprint](https://img.shields.io/badge/Sprint-12%20days-blue?style=for-the-badge)
![Web](https://img.shields.io/badge/Web-React%2019%20%2B%20Vite%208-61dafb?style=for-the-badge&logo=react&logoColor=white)
![Desktop](https://img.shields.io/badge/Desktop-Tauri%20v2%20%2B%20Rust-ffc131?style=for-the-badge&logo=tauri&logoColor=white)

</div>

---

## 📌 Overview

| | |
| :--- | :--- |
| **Product** | Maple (`MAPLe`) — Visual Habit & Metric Heatmap Tracker |
| **Web** | 🌐 SPA — React 19 · Vite 8 · Tailwind CSS v4 |
| **Desktop** | 🖥️ Tauri v2 + Rust |
| **Kickoff** | November 25, 2026 |
| **Launch** | **December 7, 2026** |

---

## 📊 Current State (as of Nov 25, 2026)

Audit of `plan.raw`, `todo.todo`, `src/` and `src-tauri/`.

| Area | Status | Reference |
| :--- | :---: | :--- |
| App Shell & Routing | ✅ Done | `App.tsx`, `RootLayout.tsx`, `Header.tsx`, `Footer.tsx`, `NotFound.tsx` |
| Color Themes (8 palettes) | 🟢 95% | `src/constants/themes.ts` |
| Tracker Creation (Binary & Amount) | ✅ Done | `CreateTracker.tsx`, `generateHabitDays.ts` (371-cell / 53×7 grid + `localStorage`) |
| Heatmap Grid & Tooltips | 🟢 90% | `HeatMap.tsx`, `Square.tsx`, `ToolTip.tsx` |
| Entry Modal | 🟡 In progress | `AddEntryModal.tsx` — needs binary toggle, entry deletion, `amount = 0` reset |
| Live Stats & Counters | 🟡 Stubbed | `HeatMap.tsx` — hardcoded stats; header reads `'habits'` not `'trackers'` |
| Search, Filter & Settings | 🔴 Placeholder | `Header.tsx` search is static; `Settings.tsx` is a stub |
| Tauri Desktop & Sticky Widget | 🟡 Scaffolded | `tauri.conf.json`, `StickWindow.ts` exist; Pin button + runtime check unwired |

<details>
<summary><b>Palettes</b></summary>

Plateau Indigo · Emperor Rose · Terminal · Orange · Violet · Puffy Pink · Crystal Cyan · Dragon Blue

</details>

---

## 🗺️ Timeline

```mermaid
flowchart LR
    M1["🎯 M1<br/>Core Logic & Metrics<br/>Nov 25 – 28"]
    M2["✨ M2<br/>Search, Settings & Polish<br/>Nov 29 – Dec 1"]
    M3["🖥️ M3<br/>Tauri & Sticky Widget<br/>Dec 2 – 4"]
    M4["🚀 M4<br/>Build, QA & Launch<br/>Dec 5 – 7"]
    M1 --> M2 --> M3 --> M4
```

| # | Milestone | Dates | Focus | Target |
| :---: | :--- | :--- | :--- | :--- |
| **M1** | Core Logic & Live Metrics | Nov 25 – 28 | Entry editing flows, binary toggling, real streak/metric math | `src/components/`, `src/calculations/` |
| **M2** | Search, Settings & UX Polish | Nov 29 – Dec 1 | Header search/filters, Settings backup/restore, legacy cleanup | `src/pages/` |
| **M3** | Tauri Desktop & Sticky Widget | Dec 2 – 4 | Web vs Tauri detection, "Pin to desktop" widget, offline assets | `src-tauri/`, `StickWindow.ts` |
| **M4** | Packaging, QA & Launch | Dec 5 – 7 | Strict TS build, Web deploy, native installers, release | Web hosting + Tauri bundles |

---

## 🎯 M1 — Core Logic, Entry Flows & Live Metrics

> **📅 Nov 25 – 28 (Days 1–4)**
> **Goal:** Creating, editing, removing and analyzing entries works for both **Checkbox** and **Amount** trackers.

### Entry flows

| | Task | File | What to do |
| :---: | :--- | :--- | :--- |
| ☐ | Binary check / uncheck / delete (`plan.raw` #25) | `AddEntryModal.tsx` | Binary (`type === 0`) sets `checked = true` on save. If already checked, show **Remove / Uncheck Entry** → `checked: false`, clear `notes`. |
| ☐ | Amount edit, zero-reset, delete (`plan.raw` #26, #27) | `AddEntryModal.tsx` (`handleSave`) | Editing replaces the day's value (no duplicate in `daysWithAmount`). Amount `0` or **Remove Entry** (when `amount > 0`) deletes the entry, resets `blockColor` to `var(--color-bg)`, recalculates `level1`–`level4` and `average`. |
| ☐ | Wire "Log Today" | `HeatMap.tsx` (l. 158) | Find day where `dayLabel === dayjs().format('YYYY-MM-DD')` and open `AddEntryModal` for it. |

### Live metrics

| Type | Metrics to compute | Replaces hardcoded |
| :--- | :--- | :--- |
| ☑️ Checkbox (`type === 0`) | Current Streak · Longest Streak · Total Entries (from `days.filter(d => d.checked)`) | `3 / 20 / 10 days` |
| 💰 Amount (`type === 1`) | Today (formatted with `tracker.metric`) · Average · Current Streak · Total sum | `$10.00 / $21.00 / 5 / $3,231,000.000` |

### Bug fixes

| ☐ | File | Fix |
| :---: | :--- | :--- |
| ☐ | `Header.tsx` (l. 7) | Read `localStorage.getItem('trackers')` instead of `'habits'` |
| ☐ | `HeatMap.tsx` (l. 47) | Show active logged days from `tracker.days`, not `tracker?.entries?.length` |
| ☐ | `themes.ts` (l. 183) | `returnColorIntensity` `case 3:` → `theme.block3` (not `block4`) |
| ☐ | `HeatMap.tsx` | Fix malformed class `w-[clamp(200px,90vw,1200px)]` |
| ☐ | `AddEntryModal.tsx` | Fix malformed classes `-translate-y-5 rounded-md` |

> ✅ **Exit criteria:** Every card logs, edits and deletes entries accurately, recalculates quartile colors, and shows live streaks, totals and averages.

---

## ✨ M2 — Search, Filtering, Settings & UX Polish

> **📅 Nov 29 – Dec 1 (Days 5–7)**
> **Goal:** Turn static header, selector and settings UI into working features.

| ☐ | Task | File | What to do |
| :---: | :--- | :--- | :--- |
| ☐ | Live search & type filter | `Header.tsx` → `Home.tsx` | Lift search + type state (`All` / `Checkbox` / `Amount`); filter in real time. Empty state for zero matches; **"Create your first tracker"** CTA when none exist. |
| ☐ | Sorting | `Home.tsx` | Sort by `createAt`, alphabetical, or most active streak. |
| ☐ | Date range view | `heat-map/Select.tsx` | Connect `2026` vs `12M` rolling view to the grid. |
| ☐ | Settings page | `Settings.tsx` | See table below. |
| ☐ | Favicon fix | `index.html` | Use `/logo-2.svg` (not broken `/logo2.svg`). |
| ☐ | Footer links | `Footer.tsx` | Make `/about` and `/contact` a modal/page or external link — no 404s. |
| ☐ | Remove legacy code | — | See list below. |

**Settings panels**

| Panel | Feature |
| :--- | :--- |
| 👤 Profile | Editable username in `localStorage` (replaces hardcoded `yvy` in `Header.tsx`) |
| 📦 Data portability | Export / Import trackers as JSON (Web ↔ Desktop migration) |
| ⚠️ Danger zone | "Reset / Delete All Trackers" with confirmation modal |

**Legacy code to delete**

- `src/pages/Prototype.tsx` and the `/proto-type` route
- `src/components/heat-map/HeatMapBinary.tsx` (empty)
- `src/components/heat-map-old/`
- `src/calculations/calculate_pallet.ts` (unused)

> ✅ **Exit criteria:** All navigation, search/filter inputs and settings actions work end-to-end with zero dead links or placeholders.

---

## 🖥️ M3 — Tauri v2 Desktop & Sticky Widget

> **📅 Dec 2 – 4 (Days 8–10)**
> **Goal:** Separate Web and Desktop runtimes and ship the signature feature: pin a heatmap as an always-on-top widget.

### Runtime detection & widget

| ☐ | Task | File | What to do |
| :---: | :--- | :--- | :--- |
| ☐ | Platform detection (`plan.raw` #28) | `src/utils/platform.ts` | Check `'__TAURI_INTERNALS__' in window` (or `isTauri()` from `@tauri-apps/api/core`). |
| ☐ | Conditional Pin button | `HeatMap.tsx` (l. 148) | Render `akar-icons:pin` **only** inside Tauri; hidden on Web. |
| ☐ | Sticky window | `StickWindow.ts` | `createStickyWindow(trackerId)` opens `/map/:trackerId` — frameless (`decorations: false`), `alwaysOnTop: true`, label `maple-pin-${trackerId}` (prevents duplicates). |
| ☐ | Widget route | `App.tsx` | Add `/map/:trackerId` **outside** `RootLayout` (no Header/Footer): draggable mini heatmap with "Log Today" and unpin/close. |
| ☐ | Cross-window sync | — | Listen to `storage` events so pinned-widget entries sync to the main window. |

### Capabilities, fonts & metadata

| ☐ | Task | File | What to do |
| :---: | :--- | :--- | :--- |
| ☐ | Window permissions | `capabilities/default.json` | Add `core:window:allow-start-dragging`, `allow-close`, `allow-set-always-on-top` for `"main"` and `"maple-pin-*"`. |
| ☐ | Offline fonts | `public/fonts/`, `styles.css` | Bundle **Anton**, **Nunito**, **Roboto Mono** locally; remove the Google Fonts `@import`. |
| ☐ | Bundle identifier & version | `tauri.conf.json` | `identifier`: `com.tauri.dev` → `com.maple.app`; `version`: `1.0.0`. |
| ☐ | Window size | `tauri.conf.json` | `800×600` → `1240×820`, `minWidth: 640`, `minHeight: 480`. |
| ☐ | Cargo metadata | `Cargo.toml` | Update name, authors, description; version `1.0.0`. |

> ✅ **Exit criteria:** Native Tauri v2 app with working pinned widgets, full offline fonts, and graceful degradation on Web.

---

## 🚀 M4 — Packaging, QA & v1.0 Launch

> **📅 Dec 5 – 7 (Days 11–13) · Launch Day: Dec 7**
> **Goal:** Pass strict type/lint gates, deploy the Web app, build installers for all three OSes, ship v1.0.

### 🔒 Quality gate — Dec 5

| ☐ | Task | Details |
| :---: | :--- | :--- |
| ☐ | TypeScript interfaces | Add `Tracker`, `HabitDay`, `ThemeKey` across `Home.tsx`, `HeatMap.tsx`, `Square.tsx`, `ToolTip.tsx`, `AddEntryModal.tsx`. |
| ☐ | Strict flags | In `tsconfig.app.json` enable `noImplicitAny`, `strictNullChecks`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`. |
| ☐ | Zero-error gates | `pnpm check` (Biome) and `pnpm build` (`tsc -b && vite build`) both pass. |

### 🌐 Web deploy — Dec 6

| ☐ | Task | Details |
| :---: | :--- | :--- |
| ☐ | SEO & OpenGraph | In `index.html`: `description`, `og:title`, `og:image`, theme color `#191a1b`. |
| ☐ | SPA fallback | `vercel.json` / `netlify.toml` / `_redirects` so `/create-habit`, `/settings` resolve to `index.html`. |
| ☐ | Deploy `dist/` | Pick a domain from `domain.log` (`huegrids.com`, `lumagrids.com`, `tonalgrid.com`, …); verify mobile, tablet, desktop. |

### 🖥️ Desktop installers — Dec 6

| OS | Bundles |
| :--- | :--- |
| 🐧 Linux | `.deb`, `.AppImage` |
| 🪟 Windows | `.msi`, NSIS `.exe` |
| 🍎 macOS | `.dmg`, `.app` |

Build with `pnpm tauri build`, then smoke-test: installer launch · `localStorage` persistence across restarts · sticky widget pinning.

### 🎉 Launch day — Dec 7

| ☐ | Task | Details |
| :---: | :--- | :--- |
| ☐ | README | Overview, live Web URL, download links, features, fresh `screenshots/`. |
| ☐ | GitHub Release | Tag and publish `v1.0.0` with installers and release notes. |

> ✅ **Exit criteria:** Maple v1.0 is live on the Web and downloadable as a native desktop app on **Dec 7, 2026**.

---

## 🏁 Definition of Done

| # | Criterion | Description |
| :---: | :--- | :--- |
| 1 | **Zero data bugs** | Checkbox and Amount trackers create, edit, zero-out, delete and persist 371-day heatmaps with live streaks and averages. |
| 2 | **Feature-complete UI** | Search, type filter, sorting, date range and Settings JSON import/export work — no stubs. |
| 3 | **Dual-platform parity** | One codebase builds a responsive Web SPA (desktop-only features hidden) and a native Tauri v2 app with pinnable always-on-top widgets. |
**✅ Milestone 4 Exit Criteria:** Maple v1.0 is live on the Web and available for download as a native Tauri desktop app on **December 7, 2026**.

---

## 🏁 Definition of Done for v1.0 (December 7, 2026)

1. **Zero Data Bugs:** Both Checkbox and Amount trackers accurately create, edit, zero-out, delete, and persist 371-day heatmaps with live streak and average calculations.
2. **Feature Complete UI:** Search bar, type filter, sorting, date range selector, and Settings JSON import/export all work without placeholder stubs.
3. **Dual-Platform Parity:** Single codebase compiles cleanly to both a responsive **Web SPA** (desktop-only features automatically hidden) and a native **Tauri v2 Desktop App** with pinnable always-on-top habit widgets.
