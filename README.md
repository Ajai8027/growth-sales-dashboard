# Growth Commerce — Sales Overview

Responsive single-page sales dashboard built with React 18 and Vite 5 for internal ecommerce administrators. It shows four supplied summary metrics and all 48 November 2026 transactions in INR.

**Live site:** https://growth-sales-dashboard-one.vercel.app

## Run locally

Requirements: Node.js 22 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. The dev server opens `/app.html`, which is the Vite source entry. The project-root `index.html` is the standalone offline file and does not use hot reload. To check the production build:

```bash
npm run build
npm run preview
```

Other scripts:

```bash
npm run verify:data    # checks record count, IDs, status totals, paid sum, and metrics.json
npm run build:offline  # regenerates the self-contained root index.html
```

## Offline version

The project-root `index.html` is the self-contained offline app. It is the only file named `index.html` in the deliverable. Double-click it or open it directly from the file system. It needs no server, internet connection, fonts, CDN, or adjacent files. The HTML contains the bundled React app, CSS, data, and a data-URI copy of the Growth mark.

`app.html` is the Vite development and production entry. It is not part of the offline deliverable.

To rebuild the root file after source changes:

```bash
npm run build:offline
```

This runs a separate IIFE Vite build from `app.html` and inlines the generated CSS, JavaScript, and logo into the root `index.html`. The normal `npm run build` and the Vercel deployment are unchanged.

## Deployment

The production build is hosted on Vercel:

https://growth-sales-dashboard-one.vercel.app

Vercel detects the Vite preset, runs `npm run build`, and serves `dist`. The build uses `app.html` as the Vite entry and the finalize script writes `dist/index.html` for production. The project is connected to the `main` branch of the GitHub repository, so pushes to `main` trigger a new production deployment.

## Dependencies

- `react` 18.3.1 and `react-dom` 18.3.1 — UI runtime.
- `vite` 5.4.21 — development server and production build.
- `@vitejs/plugin-react` is not used. JSX is compiled by Vite's esbuild transform, so components import `React` explicitly.
- No UI, CSS, table, or icon libraries. The only image asset is the supplied `public/growth-mark.svg`.

## Component structure

```text
src/
  App.jsx                       imports the JSON data and renders DashboardLayout
  main.jsx                      React root
  metrics.json                  four supplied summary values
  transactions.json             48 supplied transaction records
  components/
    DashboardLayout.jsx         page shell, header/navigation, main, metric and table sections
    DashboardLayout.css
    MetricCard.jsx              one metric card (dt/dd inside the metrics description list)
    MetricCard.css
    TransactionTable.jsx        six-column table, status badges, scrollable region
    TransactionTable.css
  utils/
    formatCurrency.js           shared Intl.NumberFormat("en-IN", INR) formatter
scripts/
  build-offline.mjs             inlines the offline build into the root index.html
  finalize-build.mjs            turns dist/app.html into dist/index.html
  verify-data.mjs               data-integrity checks used by npm run verify:data
app.html                        Vite development and production entry
index.html                      self-contained offline app (generated)
vite.config.js                  Vite config; offline mode produces the single-file build
```

`DashboardLayout` receives `metrics` and `transactions` from `App`. It renders `MetricCard` once per supplied metric and passes the transaction array to `TransactionTable`. Each table row uses `transaction.id` as its React key. Amounts are formatted with one shared `Intl.NumberFormat` instance using `en-IN` and `INR`, so cards and table use the same currency style. The summary values come from `metrics.json` and are not recalculated in the browser.

`TransactionTable` uses `useId` to create unique IDs for the table caption and its long description, then links both to the scrollable region with `aria-labelledby` and `aria-describedby`.

## Responsive implementation

Layout uses a 12-column CSS grid with `minmax(0, 1fr)` columns, so content can shrink without forcing page overflow. Breakpoints are 641px and 1024px.

| Width | Navigation | Content | Metric cards | Table |
| --- | --- | --- | --- | --- |
| 1440px | Fixed 220px left sidebar | 32px padding, 20px gaps | 4 across, 3 columns each | Spans 12 columns, fits without scrolling |
| 1024px | Fixed 220px left sidebar | 32px padding, 20px gaps | 4 across, 3 columns each | Spans 12 columns, fits without scrolling |
| 768px | Fixed 200px left sidebar | 24px padding, 20px gaps | 2 × 2, 6 columns each | Spans 12 columns, scrolls inside its region |
| 390px | Compact 64px top bar | 16px side padding, 12px gaps | 2 × 2, 6 columns each | Scrolls inside its region, touch hint shown |
| 320px | Compact 64px top bar | 16px side padding, 12px gaps | 2 × 2, 6 columns each | Scrolls inside its region, touch hint shown |

At 320px the tagline under the wordmark is hidden to keep the top bar on one line. The table has a `min-width` of 680px and sits inside `.table-scroll` with `overflow-x: auto`, so only the table scrolls horizontally. The scroll container is keyboard focusable and responds to arrow keys.

## Accessibility

- Semantic `header`, `nav`, `main`, `section`, `table`, `thead`, `tbody`, and `th` elements. Column headers use `scope="col"`; the transaction ID cell in each row uses `scope="row"`.
- Skip link to `#main-content`, visible on keyboard focus.
- Visible 3px focus outline on all interactive elements and on the table scroll region.
- Table caption and instructions are visually hidden but linked to the scroll region; the mobile swipe hint is presentational and hidden from screen readers.
- Status is shown as text inside a colored badge, so color is not the only indicator.
- Motion respects `prefers-reduced-motion`.

## Verification results

These are actual results from the implementation, not estimates.

Data (`npm run verify:data`):

- 48 transactions with 48 unique IDs, ordered latest first.
- Status totals: 29 Paid, 10 Pending, 9 Refunded.
- Paid-only total: ₹55,073, matching the supplied Net sales metric.
- Date range: 2026-11-07 to 2026-11-30.
- `metrics.json` matches the transaction-derived totals.

Build: `npm run build` completed successfully with Vite 5.4.21.

Browser checks in Microsoft Edge via agent-browser, against the production preview:

| Check | 1440×920 | 1024×900 | 768×1024 | 390×1180 | 320×800 |
| --- | --- | --- | --- | --- | --- |
| Page scroll width equals viewport | Yes (1440) | Yes (1024) | Yes (768) | Yes (390) | Yes (320) |
| Sidebar width | 220px | 220px | 200px | Top bar, full width | Top bar, full width |
| Content padding | 32px | 32px | 24px | 16px sides | 16px sides |
| Grid gap | 20px | 20px | 20px | 12px | 12px |
| Metric card rows | 1 (4 across) | 1 (4 across) | 2 (2 across) | 2 (2 across) | 2 (2 across) |
| Metric card text overflow | None | None | None | None | None |
| Table scrolls inside region | Not needed | Not needed | Yes (478px view / 680px table) | Yes (324px view / 680px table) | Yes (258px view / 680px table) |

Other checks:

- All six columns render with the exact labels: Transaction ID, Date, Product, Quantity, Amount (INR), Status.
- All 48 rows render; every amount is formatted as INR (for example `₹55,073`).
- Keyboard test: Tab reaches the skip link, Overview link, and table region with a visible outline. Enter on the skip link moves focus to `main`. ArrowRight scrolls the focused table region (390px viewport: `scrollLeft` 64 of a 356px maximum).
- axe-core 4.12.1 (WCAG 2.0/2.1 A and AA tags): 0 violations at 1440px (42 passes). At 390px: 0 violations, 43 passes, 1 incomplete color-contrast check caused by the scroll container partially obscuring table cells, which axe cannot evaluate. No user-facing issue was reported.
- Browser console and page error logs were empty after reloading the production build.

Deployed build checks on Vercel:

- Production URL returned HTTP 200 without authentication.
- At 1440×920: 220px sidebar, 32px content padding, four cards in one row, 48 unique transaction rows, page width 1440/1440.
- At 390×1180: 64px top bar, 2 × 2 cards, page width 390/390, table scrolls inside its region (324px view / 680px table).
- Logo loaded from `/growth-mark.svg` at 150×150 and rendered at 40×40 on desktop.
- axe-core on the deployed mobile view: 0 violations; the same single incomplete color-contrast check described above.
- Browser console and page error logs: empty.

Offline build checks:

- Copied the root `index.html` alone into an empty temporary folder and opened it with `file://` in Edge with networking disabled.
- `navigator.onLine` was `false`; `performance.getEntriesByType("resource")` returned zero requests.
- Four metrics, all 48 rows, and the logo rendered; `naturalWidth` for the mark was 150.
- At 1440×920: 220px sidebar, 32px padding, four cards in one row, page width 1440/1440.
- At 390×1180: 64px top bar, 2 × 2 cards, page width 390/390, table scroll region 324px over a 680px table.
- At 320×800: 2 × 2 cards, page width 320/320, table scroll region 258px over a 680px table.
- The single file is about 155 kB and contains no external `src` or `href` references.
- axe-core: 0 violations, 43 passes, the same single incomplete color-contrast check.
- Browser console and page error logs: empty.

## Screenshots

Captured from the running production build at the required widths:

- `desktop_1440.png` — 1440×920
- `tablet_768.png` — 768×1024
- `mobile_390.png` — 390×1180
- `mobile_320.png` — 320×800 (extra evidence for the narrowest required width)

## Limitations

- The project-root `index.html` is the generated offline app. `app.html` is the Vite source entry used by `npm run dev` and `npm run build`.
- The offline file is generated from source; rerun `npm run build:offline` after changing components, styles, or data.
- The data is static mock data. There is no sorting, filtering, pagination, navigation beyond Overview, or backend.
- `npm audit` reports a moderate advisory for `esbuild` used by the Vite 5 development server, plus the parent Vite advisory. These affect local development tooling, not the built static dashboard. The suggested fix is a breaking major upgrade to Vite 8, so the supplied Vite 5 setup was kept.
- Screenshot review was done through layout measurements in a real browser, not by a human visual pass.
