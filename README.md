# FinFlow — Finance Dashboard (demo)

A small **React + TypeScript + Vite** dashboard that visualizes mock personal finance data. It is **frontend-only** (no backend): roles and persistence are simulated for evaluation.

## Quick start

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (usually `http://localhost:5173`).

```bash
npm run build   # production build
npm run preview # preview production build locally
```

## What you’ll see

- **Overview** — Summary cards for total balance (opening + income − expenses), total income, and total expenses.
- **Charts** — Balance trend (area chart, last 6 months) and spending breakdown by category (donut).
- **Insights** — Highest spending category, month-over-month expense change, and estimated savings rate for the current month.
- **Transactions** — Searchable, filterable, sortable table with date, description, category, type, and amount.
- **Roles** — Use the header **Viewer / Admin** selector:
  - **Viewer** — Read-only; no add/edit/delete or export/reset.
  - **Admin** — Add and edit transactions (modal), delete rows, export **CSV** / **JSON**, and **Reset demo** data.
- **Dark mode** — Toggle in the header; preference is stored in `localStorage` with the rest of the app state.

## State management

- **Zustand** (`src/store/useFinanceStore.ts`) holds transactions, filters, sort, role, and dark mode.
- **Persist** (`zustand/middleware`) saves transactions and UI preferences to `localStorage` under the key `finflow-state`.
- Derived lists use **memoized selectors** (`src/hooks/useFilteredTransactions.ts`, `src/hooks/useInsights.ts`).

## Project layout

```
src/
  components/     # UI sections (header, charts, table, modal, insights)
  data/mock.ts    # Seed transactions and categories
  hooks/          # Filtered transactions + insights
  lib/finance.ts  # Formatting and aggregation helpers
  store/          # Zustand store
  types.ts        # Shared TypeScript types
```

## Assumptions

- Currency is **USD**; dates are **ISO strings** (`YYYY-MM-DD`).
- “Total balance” is **opening balance** (see `OPENING_BALANCE` in `src/data/mock.ts`) plus net of all transactions.

## Recording a demo (screenshots / video)

1. Run `npm run dev` and use **full browser width** (or resize for responsive shots).
2. Show **Viewer** → scroll overview, charts, insights, transactions.
3. Switch to **Admin** → add a transaction → filter/search → export CSV.
4. Toggle **dark mode** for a second visual pass.
5. Use macOS **Screenshot** or **QuickTime Screen Recording** for a short walkthrough.

---

Built for a frontend take-home / portfolio piece: **clear UI, responsive layout, explicit state, and role-based UI behavior** without a backend.
