# System Architecture — Megamp Battery Warranty Claims Dashboard

## 1. High-Level Overview
The Megamp Battery Warranty Claims Dashboard is a client-side single-page application (SPA) built for operations teams to review and process battery warranty claims across a strict lifecycle (`New → Inspection → Approved / Rejected`).

To satisfy both modern cloud hosting (Vercel) and offline zero-build browser opening (PRD compatibility requirement), the codebase separates **shared domain logic** from **UI presentation**:
1. **React + TypeScript + Vite SPA** (`index.html` → `src/main.tsx`) for production deployment.
2. **Standalone Zero-Build HTML** (`standalone/index.html`) that opens directly in any modern browser over `file://` without a dev server or bundler.
3. **Shared Domain Core** (`shared/claims-core.js`) consumed by both entry points so claim data, workflow transition rules, summary aggregation, and filtering never diverge.

```mermaid
flowchart TD
    Core["shared/claims-core.js\n(15 Sample Claims, Workflow Rules, Counts, Filter)"]
    Core --> ReactApp["React + TypeScript SPA\n(index.html + src/)"]
    Core --> Standalone["Standalone HTML\n(standalone/index.html)"]
    ReactApp --> Storage["Browser localStorage\n(megamp_warranty_claims_v1)"]
    Standalone --> Storage
    ReactApp --> Vercel["Vercel Static CDN\n(dist/ via vercel.json)"]
```

## 2. Module & Component Responsibilities

| Layer | File / Directory | Responsibility |
| :--- | :--- | :--- |
| **Shared Core** | `shared/claims-core.js`, `shared/claims-core.d.ts` | Canonical 15 Megamp claims, status constants, allowed transition matrix, dynamic count calculator, search/status filter function. |
| **Domain Types** | `src/types/claim.ts` | TypeScript interfaces (`Claim`, `ClaimStatus`, `ClaimSummaryCounts`, `FilterStatus`). |
| **Data & Workflow** | `src/data/claims.ts`, `src/utils/claimWorkflow.ts` | Typed exports wrapping `shared/claims-core.js` for React components and unit tests. |
| **Persistence** | `src/services/claimStorage.ts` | Safe `localStorage` read/write/reset with JSON parsing, schema validation, and graceful fallback. |
| **State Hook** | `src/hooks/useClaims.ts` | Manages `claims`, `searchQuery`, `statusFilter`, `selectedClaim`, `pendingTransition`, and persistence notices. |
| **Layout** | `src/components/layout/Sidebar.tsx`, `Header.tsx` | Industrial navy sidebar with navigation & workflow legend, top header with Demo badge and Reset action. |
| **Dashboard** | `src/components/dashboard/SummaryCards.tsx` | Five interactive KPI cards (`Total Claims`, `New`, `Inspection`, `Approved`, `Rejected`). |
| **Claims UI** | `src/components/claims/ClaimsFilterBar.tsx`, `ClaimsTable.tsx`, `TransitionConfirmModal.tsx`, `ClaimDetailsModal.tsx` | Search/filter controls, responsive table + mobile cards, status badges, workflow action buttons, and confirmation dialog. |
| **UI Primitives** | `src/components/ui/StatusBadge.tsx` | Reusable status pill with semantic colors and icons. |

## 3. Data Flow & State Management
1. **Initialization:** `useClaims` calls `loadClaims()` from `claimStorage.ts`. If `localStorage` is empty, unavailable, or corrupted, it falls back cleanly to the 15 sample claims from `claims.ts`.
2. **Derived State:** `useMemo` computes `summaryCounts` and `filteredClaims` directly from `claims`, `searchQuery`, and `statusFilter` — counts are never stored separately or hardcoded.
3. **User Interaction:**
   - Clicking a summary card sets `statusFilter` (or `'All'` when clicking `Total Claims`).
   - Typing in the search bar updates `searchQuery` and filters by `claimNo` or `serial` alongside `statusFilter`.
   - Clicking `Start Inspection` immediately transitions `New → Inspection`.
   - Clicking `Approve` or `Reject` opens `TransitionConfirmModal`; confirming executes `transitionClaimStatus()` and updates `claims`.
4. **Persistence Sync:** Every state mutation saves the updated array to `localStorage`. Clicking `Reset Demo Data` restores the original 15 claims and resets storage.

## 4. Claim Workflow State Machine
```mermaid
stateDiagram-v2
    [*] --> New
    New --> Inspection : Start Inspection
    Inspection --> Approved : Approve (requires confirmation)
    Inspection --> Rejected : Reject (requires confirmation)
    Approved --> [*] : Terminal (locked)
    Rejected --> [*] : Terminal (locked)
```

## 5. Persistence Strategy
- **Mechanism:** Browser `localStorage` under key `megamp_warranty_claims_v1`.
- **Role:** Client-side convenience enhancement only — explicitly **not** a backend database.
- **Resilience:** Reads are wrapped in `try/catch` and validated record-by-record (`claimNo`, `serial`, `model`, `city`, `date`, valid `status`). Invalid payloads trigger automatic fallback to the 15 sample claims plus a non-blocking banner notice.

## 6. Deployment Architecture (Vercel)
- `npm run build` runs TypeScript compilation check (`tsc --noEmit`) and Vite bundling (`vite build`), outputting static assets to `dist/`.
- `vercel.json` configures static Vite output with SPA fallback routing (`/(.*) → /index.html`) and zero serverless functions or secrets.
- `standalone/index.html` requires no build step and can be opened directly from disk (`file:///.../standalone/index.html`) using `shared/claims-core.js`.
