# PortPulse — Weekly Demand Grid

An interactive planning dashboard for the Terra Insight Frontend Intern Evaluation Test.

## Setup

```bash
npm install
```

## Run

```bash
npm start
```

Opens at `http://localhost:3000`

---

## Features

- **Interactive Grid** — 10 items with colour-coded weekly demand cells (green/amber/red vs target)
- **Status Badges** — Active, Paused, Discontinued with distinct styling
- **Summary Row** — Dynamic column totals that update with filters
- **Category Filter** — Dropdown to filter by product category
- **Status Filter** — Checkboxes for active/paused/discontinued
- **Column Sorting** — Click any W1–W8 header to sort ascending/descending
- **Detail Panel** — Click any row to open a side panel with stats + bar chart
- **Add Item** — Modal form with full inline validation
- **Keyboard Shortcuts** — Escape closes panels/modals, Enter submits form
- **Reset Filters** — One-click reset of all filters and sorting
- **localStorage Persistence** — Newly added items survive page refresh

## Tech Stack

- React 18
- Recharts (bar chart in detail panel)
- CSS custom properties (no external UI framework)
