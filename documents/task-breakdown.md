# Task Breakdown — Megamp Battery Warranty Claims Dashboard

Legend: `[P0]` Mandatory · `[P1]` Important · `[P2]` Polish

## 1. Repository Inspection `[P0]`
- [x] Inspect workspace directory, `.git` state, branch (`main`), and remote (`origin`). *(No dependencies)*
- [x] Verify available local runtimes (Node.js v25.8.1, npm 11.11.1, Python 3.13.12). *(No dependencies)*
- [x] Research Megamp product lines & regional presence via `https://megamp.in/`. *(No dependencies)*
- [x] Document initial plan, task breakdown, and architecture. *(Depends on inspection)*

## 2. Project Setup `[P0]`
- [x] Create `.gitignore`, `package.json`, `tsconfig.json`, `vite.config.ts`, `tailwind.config.js`, `postcss.config.js`, and root `index.html`. *(Depends on Section 1)*
- [x] Install React, React DOM, Lucide React, TypeScript, Vite, Tailwind CSS, and Vitest. *(Depends on `package.json`)*

## 3. Data Modeling & Workflow Core `[P0]`
- [x] Create `shared/claims-core.js` and `shared/claims-core.d.ts` with 15 unique Megamp claims, status constants, workflow transition map, count aggregator, and filter helper. *(Depends on Section 2)*
- [x] Create `src/types/claim.ts`, `src/data/claims.ts`, and `src/utils/claimWorkflow.ts`. *(Depends on `shared/claims-core.js`)*
- [x] Create `src/services/claimStorage.ts` with `localStorage` load/save/reset and schema validation. *(Depends on `src/types/claim.ts`)*
- [x] Create `src/hooks/useClaims.ts` uniting state, filters, workflow transitions, and persistence. *(Depends on `claimStorage.ts` and `claimWorkflow.ts`)*

## 4. Dashboard Implementation `[P0]` / `[P1]`
- [x] Build `src/components/layout/Sidebar.tsx` and `Header.tsx` (industrial navy + orange styling, demo badge, Reset Demo Data action, zero dead links). `[P0]` *(Depends on Section 2)*
- [x] Build `src/components/dashboard/SummaryCards.tsx` (Total, New, Inspection, Approved, Rejected — dynamic counts & click-to-filter). `[P0]` *(Depends on `useClaims.ts`)*
- [x] Build `src/components/claims/ClaimsFilterBar.tsx` (search input with clear button, status pills, Clear Filters). `[P0]` *(Depends on `useClaims.ts`)*
- [x] Build `src/components/claims/ClaimsTable.tsx` (responsive table + mobile card list, empty state, status badges, workflow actions). `[P0]` *(Depends on `claimWorkflow.ts`)*
- [x] Build `src/components/claims/TransitionConfirmModal.tsx` and `ClaimDetailsModal.tsx` (confirmation before Approve/Reject, detailed inspection view). `[P0]` / `[P2]` *(Depends on `ClaimsTable.tsx`)*

## 5. Standalone Direct-Open HTML `[P0]`
- [x] Build `standalone/index.html` consuming `../shared/claims-core.js` with full feature parity (summary cards, search, filters, workflow transitions, confirmation modal, `localStorage`, reset). *(Depends on `shared/claims-core.js`)*

## 6. Persistence & Edge Cases `[P1]`
- [x] Verify first-visit initialization, reload persistence, Reset Demo Data, and graceful fallback on corrupted or unavailable `localStorage`. *(Depends on Sections 3 & 4)*

## 7. Backend Proposal & Documentation `[P0]` / `[P1]`
- [x] Write `documents/architecture.md` with Mermaid diagrams. `[P1]`
- [x] Write `documents/backend-proposal.md` covering Azure hosting, PostgreSQL schema, and RBAC. `[P0]`
- [x] Generate one-page `documents/proposal.pdf` and verify exact 1-page layout. `[P0]`
- [x] Write `documents/interview-preparation.md`, `documents/notes.txt`, and `README.md`. `[P1]`

## 8. Deployment Configuration `[P0]`
- [x] Create `vercel.json` for Vite static output and SPA fallback without secrets or unnecessary serverless functions. *(Depends on Section 2)*

## 9. Testing & Final Verification `[P0]`
- [x] Write and run automated unit tests for data integrity, summary counts, search/filtering, workflow transitions, and storage fallback.
- [x] Run `npx tsc --noEmit` and `npm run build`.
- [x] Test live React app and `standalone/index.html` in a real browser (all transitions, persistence, reset, mobile/tablet/desktop viewports).
- [x] Document all actual test results in `documents/testing-report.md`.
- [x] Review `git status` / `git diff` and commit logical stages locally without pushing.
