# Interview Preparation Guide — Megamp Battery Warranty Claims Dashboard

## 1. Why React and TypeScript?
- **React:** Component-based architecture maps cleanly to the dashboard structure (`SummaryCards`, `ClaimsFilterBar`, `ClaimsTable`, modals). Unidirectional data flow ensures updating one claim immediately re-computes summary counts and filtered views without manual DOM synchronization.
- **TypeScript:** Enforces the exact `Claim` schema (`claimNo`, `serial`, `model`, `city`, `date`, `status`) and restricts `ClaimStatus` to `'New' | 'Inspection' | 'Approved' | 'Rejected'` at compile time, preventing typos or invalid status strings from reaching the UI.

## 2. Why Vite?
- **Fast local DX & lean production builds:** Vite provides instant HMR during development using native ESM and bundles cleanly with Rollup (`dist/index.html` + hashed JS/CSS assets) for zero-config Vercel static deployment.
- **Built-in Vitest integration:** Shares `vite.config.ts` so domain workflow and storage tests run in milliseconds without separate Babel/Jest setup.

## 3. Why `localStorage` (and how is it different from a backend)?
- `localStorage` is an optional **client-side browser persistence enhancement** so reviewer edits survive page reloads during the demo.
- **It is NOT a backend database:** Data lives only in one browser on one device, has no multi-user synchronization, no authentication, and no server-side audit enforcement.
- **Failure handling:** `src/services/claimStorage.ts` wraps reads/writes in `try/catch` and validates every stored record with `validateClaimsArray()` before hydrating state, falling back safely to the 15 sample claims if storage is corrupted or unavailable.

## 4. How are status transitions enforced?
- Defined declaratively in `shared/claims-core.js` via `WORKFLOW_TRANSITIONS`:
  - `New` → `['Inspection']`
  - `Inspection` → `['Approved', 'Rejected']`
  - `Approved` → `[]` (terminal)
  - `Rejected` → `[]` (terminal)
- Both UI rendering (`getAllowedNextStatuses`) and state mutation (`transitionClaimStatus` checking `canTransitionStatus`) enforce this state machine.
- Terminal states render a `Locked` indicator with no action buttons.
- Finalizing transitions (`Approved` / `Rejected`) require user confirmation via `TransitionConfirmModal` (`requiresConfirmation`).

## 5. How are summary cards calculated?
- `calculateClaimCounts(claims)` iterates over the current `claims` array inside `useMemo` and tallies `total`, `New`, `Inspection`, `Approved`, and `Rejected`.
- Counts are **never stored as separate state or hardcoded** — they derive directly from `claims`, so any workflow transition or `Reset Demo Data` updates all 5 cards immediately.

## 6. How does search and filtering work?
- `filterClaims(claims, searchQuery, statusFilter)` applies both filters together in a single pass:
  1. Checks `statusFilter === 'All' || claim.status === statusFilter`.
  2. Checks normalized case-insensitive substring match against `claim.claimNo` OR `claim.serial`.
- Clicking a summary card sets `statusFilter` (and clicking `Total Claims` sets `'All'`), keeping summary cards, sidebar queues, and filter pills synchronized.

## 7. How would the frontend communicate with a REST API in production?
- Replace `claimStorage.ts` calls inside `useClaims.ts` with an API client service (`src/services/claimsApi.ts`) using `fetch` with a Bearer JWT token from Microsoft Entra ID:
  - `GET /api/claims?status=...&q=...`
  - `PATCH /api/claims/:claimNo/status` with `{ nextStatus, remarks }`
- Keep optimistic/loading/error states in `useClaims.ts` while relying on the backend to return authoritative state and HTTP `409 Conflict` if a transition violates workflow rules.

## 8. Why PostgreSQL?
- Warranty claims are structured relational records with strict uniqueness (`claim_no`, `serial`), foreign keys (`ClaimStatusHistory.claim_id → Claims.id`), and ACID transaction guarantees.
- PostgreSQL ensures a claim cannot be double-approved concurrently (`SELECT ... FOR UPDATE` or optimistic version check) and preserves an immutable audit trail.

## 9. How would Role-Based Access Control (RBAC) work?
- Users sign in via **Microsoft Entra ID** (OIDC/OAuth 2.0), receiving a signed JWT with role claims (`Viewer`, `Inspector`, `Administrator`).
- Every API route validates the JWT signature and checks role permissions before touching PostgreSQL:
  - `Viewer`: Read-only `GET` endpoints.
  - `Inspector`: `GET` + `PATCH` status transitions (`New → Inspection → Approved / Rejected`).
  - `Administrator`: User/role management + authorized claim administration.
- The frontend hides unauthorized buttons for usability, while the backend enforces true security.

## 10. How would the system scale and change for production?
- **Database indexing:** B-tree indexes on `status`, `claim_date`, `claim_no`, `serial` (plus trigram GIN index if partial serial search grows large).
- **API & Frontend:** Stateless Azure App Service instances behind HTTPS auto-scale horizontally; Vercel serves the static SPA from global edge CDN.
- **Server-side pagination:** Replace client-side array filtering with paginated API queries (`limit`/`cursor` or `page`/`pageSize`) once claims grow into thousands.
- **Observability & Security:** Secrets moved to Azure Key Vault; structured request/error telemetry sent to Application Insights; CORS restricted to the production frontend origin.
