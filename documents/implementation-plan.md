# Implementation Plan — Megamp Battery Warranty Claims Dashboard

## 1. Project Objectives
Build a complete, interview-ready **Megamp – Battery Warranty Claims Dashboard** that satisfies all Product Requirements Document (PRD) specifications:
- **Part 1 (Frontend Deliverable):** A single-page warranty claims operations dashboard using React, TypeScript, Vite, Tailwind CSS, and Lucide React, plus a zero-build standalone HTML version (`standalone/index.html`) that opens directly in a browser without a server or backend.
- **Part 2 (Backend Proposal Deliverable):** A concise, technically sound one-page backend architecture proposal (`documents/proposal.pdf` and `documents/backend-proposal.md`) targeting PostgreSQL and Azure.
- **Readiness:** Clean, readable, modular code with local persistence (`localStorage`), full documentation, automated/manual verification, local Git commits, and Vercel deployment configuration.

## 2. PRD Analysis & Requirements Summary
### Evaluation Weights
- **Dashboard functionality:** 40%
- **Clean and readable code:** 20%
- **Design and usability:** 15%
- **Backend proposal:** 25%

### Functional Requirements
1. **Sample Dataset (15 claims):**
   - Exact schema: `{ claimNo, serial, model, city, date, status }`.
   - Unique `claimNo` (`WC-1001` through `WC-1015`) and unique `serial` numbers.
   - Realistic Megamp battery models (referenced from `https://megamp.in/`: e.g., `MB-12V-100Ah`, `MV12100TT`, `MV12120TT`, `MV12180TT`, `MV12200TT`, `MV12250TT`, `MS12100TT`, `MS12150TT`, `MS12200TT`, `MVAT100`) and regional cities (Mysuru, Bengaluru, Chamarajanagar, Hosur, Kolar, Mandya, etc.).
   - Distributed across all 4 statuses (`New`, `Inspection`, `Approved`, `Rejected`) and clearly labeled as demonstration data.
2. **Dynamic Summary Cards:**
   - Five interactive cards: `Total Claims`, `New`, `Inspection`, `Approved`, `Rejected`.
   - Dynamically computed from state; clicking a status card filters the table; clicking `Total Claims` resets the status filter.
3. **Claims Table & Filtering:**
   - Displays Claim Number, Battery Serial Number, Battery Model, City, Claim Date, Status, and Actions.
   - Search by `claimNo` or `serial` combined with status filtering.
   - Empty state with Clear Search / Clear Filters actions; responsive across desktop, tablet, and mobile.
4. **Strict Claim Workflow:**
   - `New → Inspection → Approved / Rejected`.
   - `New` can only transition to `Inspection`.
   - `Inspection` can transition to `Approved` or `Rejected` (requires user confirmation modal before finalizing).
   - `Approved` and `Rejected` are terminal states with no transition actions.
5. **Local Persistence:**
   - `localStorage` initializes from the 15 sample claims on first visit and persists updates across reloads.
   - Graceful handling of invalid, corrupted, or unavailable `localStorage`.
   - `Reset Demo Data` control restores the original 15 claims.
6. **Compatibility (Standalone + React/Vite):**
   - Root `index.html` powers the React + TypeScript + Vite app for Vercel deployment.
   - `standalone/index.html` provides a zero-build browser-openable version sharing the exact claim dataset and workflow rules from `shared/claims-core.js`.
7. **Backend Architecture Proposal:**
   - One-page PDF (`documents/proposal.pdf`) covering Azure hosting & PostgreSQL, schema (`Users`, `Claims`, `ClaimStatusHistory`), RBAC (`Viewer`, `Inspector`, `Administrator`), architecture diagram (`Browser → REST API → PostgreSQL`), and explicit distinction from the current frontend-only implementation.

## 3. Technical Decisions
- **Shared Core (`shared/claims-core.js` + `shared/claims-core.d.ts`):** Placing the canonical 15 sample claims, allowed transition map, summary calculation, and search/filter logic in a single UMD-style JS module allows both the Vite/TypeScript app and the `file://`-compatible `standalone/index.html` to share one source of truth without duplicating business logic.
- **No Unnecessary Dependencies:** Stick strictly to React, TypeScript, Vite, Tailwind CSS, Lucide React, and standard dev tooling (Vitest for unit verification of workflow/filter logic).
- **Industrial SaaS Visual Language:** Deep navy primary (`#0B1F3A`), slate surfaces (`#F8FAFC`), crisp card borders (`#E2E8F0`), and Megamp orange accent (`#F97316`), with accessible contrast and restrained transitions.
- **Notes on Repository Inspection:** The repository was initialized on `main` with remote `origin` (`https://github.com/smithas0110/megamp-dashboard.git`) and no prior commits or local PRD PDF file; requirements were taken directly from the provided PRD specification and Megamp product details at `https://megamp.in/`.

## 4. Architecture Overview
- `shared/claims-core.js` — Single source of truth for the 15 demo claims, workflow transition rules, summary aggregation, and filtering.
- `src/types/claim.ts` — TypeScript domain types (`Claim`, `ClaimStatus`, `ClaimSummaryCounts`, `FilterStatus`).
- `src/data/claims.ts` & `src/utils/claimWorkflow.ts` — Typed wrappers around the shared core.
- `src/services/claimStorage.ts` — Safe `localStorage` read/write/reset with schema validation.
- `src/hooks/useClaims.ts` — React state hook managing claims, search, status filter, transitions, persistence, and reset.
- `src/components/` — Modular UI grouped into `layout/`, `dashboard/`, `claims/`, and `ui/`.
- `standalone/index.html` — Zero-build standalone HTML dashboard consuming `../shared/claims-core.js`.

## 5. Implementation Phases
1. **Phase 1 (Setup & Planning):** Inspect repo, create `.gitignore`, `implementation-plan.md`, `task-breakdown.md`, `architecture.md`, and initialize Vite + React + TS + Tailwind.
2. **Phase 2 (Core Data & Workflow):** Build `shared/claims-core.js`, TypeScript types, `claimStorage.ts`, and `useClaims.ts` with unit tests.
3. **Phase 3 (Dashboard UI):** Build Sidebar, Header, Demo Banner, Summary Cards, Filter Bar, Claims Table (desktop + mobile cards), Claim Details Modal, and Confirmation Modal.
4. **Phase 4 (Standalone HTML):** Build `standalone/index.html` with feature parity using `shared/claims-core.js`.
5. **Phase 5 (Backend Proposal & Docs):** Author `backend-proposal.md`, generate exact 1-page `proposal.pdf`, and complete `interview-preparation.md`, `testing-report.md`, `notes.txt`, `README.md`, and `vercel.json`.
6. **Phase 6 (Verification & Git):** Run TypeScript checks, unit tests, production build, live browser verification (both Vite preview and standalone `index.html`), and stage clean local Git commits.

## 6. Risks & Mitigations
- **Risk:** `public/index.html` would collide with Vite's `dist/index.html` during `vite build`.
  - **Mitigation:** Place the standalone HTML at `standalone/index.html` and keep root `index.html` for Vite; document both entry points clearly.
- **Risk:** `<script type="module">` fails over `file://` in browsers due to CORS.
  - **Mitigation:** Use a classic non-module UMD script (`shared/claims-core.js`) loaded via standard `<script src="../shared/claims-core.js">` in `standalone/index.html`.
- **Risk:** `proposal.pdf` spilling onto 2 pages.
  - **Mitigation:** Generate via controlled HTML/CSS print or ReportLab layout and verify page count programmatically (`= 1 page`).

## 7. Acceptance Criteria
- All 15 unique claims render and distribute across `New`, `Inspection`, `Approved`, `Rejected`.
- Summary cards reflect live counts and filter the table on click (`Total Claims` clears filter).
- Search (`claimNo` / `serial`) and status filters combine properly with clear buttons and empty states.
- Transitions strictly follow `New → Inspection → Approved / Rejected` with confirmation before `Approved` / `Rejected` and locked terminal states.
- `localStorage` persists changes across reload; `Reset Demo Data` restores initial 15 claims; corrupted storage recovers cleanly.
- `tsc --noEmit`, unit tests, and `vite build` pass with zero errors.
- `standalone/index.html` works directly in a browser without a server.
- `documents/proposal.pdf` is exactly 1 page and covers hosting, database schema, and RBAC.
