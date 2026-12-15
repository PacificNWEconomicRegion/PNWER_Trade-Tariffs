# Cross-Border Trade & Tariff Explorer: website

The website for PNWER's trade and tariff dashboard. On it, a visitor:
- picks a sector or business and one of PNWER's 10 jurisdictions;
- sees how cross-border trade, tariffs and USMCA affect it;
- downloads a 2-page fact sheet.

**Where the numbers come from:**
- Every figure comes from official public data, written by the Python pipeline in `../pipeline/` and refreshed daily by GitHub Actions.
- `src/data/mock.json` is a fallback used only if a real data file is ever missing. The page then marks those sections "Sample".

The project overview is in the [main README](../README.md). The team guide, [docs/WEBSITE_GUIDE.md](../docs/WEBSITE_GUIDE.md), covers every page, every number and common tasks.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

Other commands:

| Command | What it does |
|---|---|
| `npm run build` | Type-check and build the static site into `dist/` |
| `npm run preview` | Serve the built site at http://localhost:4173 |
| `npm run lint` | Lint |
| `npm run test:data` | Check the published data, the downloads, and that no em dashes appear anywhere |
| `npm run mock` | Regenerate the fallback `src/data/mock.json` (same output every time) |
| `scripts/check-factsheets.sh` | With `preview` running: confirms fact sheets print as exactly 2 pages with nothing cut off |

## What's in it

- **Dashboard (`/`):**
  - sector tabs, a business picker and a jurisdiction picker (also on the map);
  - a switch between today's tariffs and "if USMCA ends";
  - one headline number for each of PNWER's four lenses;
  - a businesses table, the tariff and policy timeline, and the latest updates.
- **Fact sheet (`/factsheet/:jurisdiction/:scope`):** a 2-page Letter document.
  - The scope is `all`, a sector id (for example `ag`) or a business id (for example `dairy`).
  - "Download PDF" opens the print dialog; choose "Save as PDF".
- **Corridor fact sheet (`/corridor/:province/:state`):** trade between one province or territory and one state since 1990.
- **Data & verification (`/data`):** the detailed datasets, with downloads.
- **Trade & tariff updates (`/news`)** and **What the terms mean (`/glossary`)**.

## How the code is organised

```
src/
  config.ts              site title, credits, PNWER logo, tariff-list date
  data/
    types.ts             the data contract (the pipeline must produce this shape)
    index.ts             the only place the dashboard and fact sheets read data from
    real.json            trade, economy, affordability and scenario data (pipeline/build.py)
    tariff-events.json   the curated tariff timeline (edited by hand, with official sources)
    sectors.json         sectors, businesses and their product codes (shared with the pipeline)
    news.json            the updates feed (pipeline/fetch_news.py)
    mock.json            fallback sample data, used only if a real file is missing
  components/            map, charts, tables, PNG export
  pages/                 one file per page
  lib/                   number and date formatting, colours
public/
  data/                  versioned datasets for the Data page and corridor sheets
  pnwer-logo.png         the PNWER logo in the header and on fact sheets
scripts/
  check-factsheets.sh    2-page fit check
```

## Deploying

It's a static site with no server, so any static host works:
- **Build command:** `npm run build`.
- **Output folder:** `dist`.
- **Page addresses:** `vercel.json` makes addresses like `/factsheet/WA/ag` work on Vercel. Cloudflare Pages does the same automatically.

The data keys (`CENSUS_API_KEY`, `EIA_API_KEY`) are only for the pipeline:
- **Locally:** they live in `.env.local`, which is never committed.
- **In GitHub Actions:** they are repository secrets.
- **Never** prefix them with `VITE_`, or they would be bundled into the public website.
