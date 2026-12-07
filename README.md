# Megamp — Battery Warranty Claims Dashboard

An enterprise-grade, frontend-only **Battery Warranty Claims Dashboard** built for **Megamp** warranty operations, paired with a one-page **Azure + PostgreSQL Backend Architecture Proposal**.

> **Demonstration Notice:** This application runs entirely on **15 fictional demonstration claims** stored in-memory with optional browser `localStorage` persistence. It does not connect to a live backend or database.

---

## Features

- **Dynamic Summary Cards:** Live counts for **Total Claims**, **New**, **Inspection**, **Approved**, and **Rejected** — clicking any status card filters the table, and clicking **Total Claims** resets the filter.
- **Combined Search & Filtering:** Real-time search by **Claim Number** (e.g., `WC-1001`) or **Battery Serial Number** (e.g., `MB12-240518-0042`), combined with status filtering, clear buttons, and empty states.
- **Strict Claim Workflow:** Enforces `New → Inspection → Approved / Rejected`:
  - `New` → **Start Inspection** (`Inspection`)
  - `Inspection` → **Approve** (`Approved`) or **Reject** (`Rejected`) with a mandatory confirmation modal
  - `Approved` & `Rejected` are terminal and locked against further edits
- **Persistence & Reset:** Saves updates to `localStorage` (`megamp_warranty_claims_v1`), gracefully recovers from invalid/unavailable storage, and provides a **Reset Demo Data** action.
- **Light / Dark Theme Toggle:** Defaults to dark mode and switches cleanly between dark and light industrial surfaces, persisting explicit choices in `localStorage` (`megamp_theme_v2`).
- **Responsive Industrial UI:** Navy (`#0B1F3A`) and orange (`#F97316`) operational theme designed for desktop, tablet, and mobile viewports.
- **Dual Compatibility:**
  1. **React + TypeScript + Vite SPA** (root `index.html`) for hosted Vercel deployment.
  2. **Standalone Zero-Build HTML** (`standalone/index.html`) that opens directly in a browser over `file://` without a server, sharing core data and workflow rules via `shared/claims-core.js`.

---

## Project Structure

```text
megamp-dashboard/
├── index.html                        # Vite React SPA entry point
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── vercel.json                       # Vercel static Vite + SPA fallback config
├── shared/
│   ├── claims-core.js                # Shared 15 sample claims, workflow, counts & filter logic
│   └── claims-core.d.ts              # TypeScript declarations for shared core
├── standalone/
│   ├── index.html                    # Direct browser-openable standalone dashboard
│   └── styles.css                    # Extracted standalone stylesheet (light & dark themes)
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── types/claim.ts
│   ├── data/claims.ts
│   ├── services/claimStorage.ts
│   ├── hooks/
│   │   ├── useClaims.ts
│   │   └── useTheme.ts
│   ├── utils/
│   │   ├── claimWorkflow.ts
│   │   └── claimWorkflow.test.ts     # Vitest unit tests
│   └── components/
│       ├── layout/{Header.tsx,Sidebar.tsx}
│       ├── dashboard/SummaryCards.tsx
│       ├── claims/{ClaimsFilterBar.tsx,ClaimsTable.tsx,ClaimDetailsModal.tsx,TransitionConfirmModal.tsx}
│       └── ui/StatusBadge.tsx
└── documents/
    ├── implementation-plan.md
    ├── task-breakdown.md
    ├── architecture.md
    ├── backend-proposal.md
    ├── proposal.pdf                  # One-page backend architecture proposal
    ├── interview-preparation.md
    ├── testing-report.md
    └── notes.txt
```

---

## Running Locally

### Option 1: React + Vite Development Server
```bash
npm install
npm run dev
```

### Option 2: Direct Browser Open (No Server / Build)
Open `standalone/index.html` directly in Chrome, Edge, or Firefox (`file:///.../standalone/index.html`).

### Quality Checks & Production Build
```bash
npm run typecheck   # TypeScript check (tsc --noEmit)
npm test            # Vitest unit tests
npm run build       # Production bundle -> dist/
npm run preview     # Preview production build locally
```

---

## Deploying to Vercel

This repository includes `vercel.json` configured for Vite static builds (`dist/`) and SPA rewrites:

1. Push the repository to GitHub (or connect it directly in the Vercel dashboard).
2. Import the project in **Vercel** (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. No environment variables or secrets are required.
4. Deploy — Vercel automatically serves the static bundle over CDN with SPA fallback routing.
