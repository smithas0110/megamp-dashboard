# Backend Architecture Proposal — Megamp Battery Warranty Claims Dashboard

> **Scope Distinction:** The current application is a **frontend-only demonstration dashboard** operating on 15 local sample claims with optional browser `localStorage` persistence. The architecture below describes the **proposed production backend** required for multi-user dealer, inspector, and administrator operations across Megamp service centers.

## 1. Architecture Overview

```
+---------------------------+        HTTPS / REST (JSON + JWT)        +---------------------------------+
|   Browser / React SPA     | --------------------------------------> |  REST API (Azure App Service)   |
| (Vercel Static Hosting)   | <-------------------------------------- |  Node.js / Express or .NET API  |
+---------------------------+                                         +---------------------------------+
             |                                                                   |               |
             | OIDC / OAuth 2.0                                       Secrets    |               | TLS + Parameterized SQL
             v                                                       (Managed ID)|               v
+---------------------------+                                         +----------------+   +------------------------------+
|    Microsoft Entra ID     |                                         | Azure Key Vault|   | Azure Database for PostgreSQL|
| (AuthN + Role Claims)     |                                         +----------------+   | (Flexible Server, Managed)   |
+---------------------------+                                                    |         +------------------------------+
                                                                                 v
                                                                      +-----------------------+
                                                                      | Application Insights  |
                                                                      | (Logs & Telemetry)    |
                                                                      +-----------------------+
```

## 2. Database & Hosting Decisions (Azure + PostgreSQL)
- **API Hosting — Azure App Service (Linux):** Managed PaaS hosting for a stateless REST API (Node.js/TypeScript or ASP.NET Core) with built-in TLS, auto-scaling, deployment slots, and zero VM patching overhead. *(Azure Container Apps is a direct alternative if container orchestration is preferred.)*
- **Database — Azure Database for PostgreSQL (Flexible Server):** Relational ACID guarantees are ideal for structured warranty claims, strict workflow state enforcement, unique serial/claim constraints, and immutable audit trails (`ClaimStatusHistory`).
- **Authentication — Microsoft Entra ID:** Enterprise SSO using OIDC/OAuth 2.0 issuing signed JWT access tokens containing user identity and role claims (`Viewer`, `Inspector`, `Administrator`).
- **Secrets & Observability:** **Azure Key Vault** stores database connection strings and signing configuration via Managed Identity (no secrets in code/env); **Application Insights** captures API latency, failed transitions, and database health.

## 3. Data Model (PostgreSQL Schema)

| Table | Key Columns | Constraints & Indexes |
| :--- | :--- | :--- |
| **Users** | `id` (UUID PK), `name` (VARCHAR), `email` (VARCHAR), `role` (ENUM: `Viewer` \| `Inspector` \| `Administrator`), `created_at` (TIMESTAMPTZ) | `UNIQUE (email)`, `CHECK (role IN (...))`, Index on `role` |
| **Claims** | `id` (UUID PK), `claim_no` (VARCHAR), `serial` (VARCHAR), `model` (VARCHAR), `city` (VARCHAR), `claim_date` (DATE), `status` (ENUM: `New` \| `Inspection` \| `Approved` \| `Rejected`), `created_at` (TIMESTAMPTZ), `updated_at` (TIMESTAMPTZ) | `UNIQUE (claim_no)`, `UNIQUE (serial)`, Index on `status`, Index on `claim_date DESC`, Trigram/B-tree index on `claim_no`, `serial` |
| **ClaimStatusHistory** | `id` (UUID PK), `claim_id` (UUID FK → `Claims.id`), `previous_status` (VARCHAR), `new_status` (VARCHAR), `changed_by` (UUID FK → `Users.id`), `changed_at` (TIMESTAMPTZ), `remarks` (TEXT) | `FK claim_id ON DELETE RESTRICT`, `FK changed_by`, Composite index on `(claim_id, changed_at DESC)` |

*Workflow Integrity:* The REST API validates every transition (`New → Inspection → Approved / Rejected`) inside a database transaction, rejects transitions from terminal states (`Approved` / `Rejected`) with HTTP `409 Conflict`, and writes an immutable row to `ClaimStatusHistory`.

## 4. Access Control & Roles (RBAC)
Only authenticated Megamp staff and authorized service-center personnel provisioned in **Microsoft Entra ID** and mapped in `Users` can log in. Every API endpoint enforces JWT verification and role authorization:

| Role | Who | Allowed Operations |
| :--- | :--- | :--- |
| **Viewer** | Support staff, regional managers, dealers | Read-only access: view dashboard metrics, search by claim/serial number, filter by status, and view claim history (`GET /api/claims`). Cannot modify claim statuses. |
| **Inspector** | Service engineers & QA technicians | All `Viewer` permissions, plus moving `New → Inspection` (`PATCH /api/claims/:id/status`) and submitting inspection outcomes (`Inspection → Approved / Rejected`) with mandatory inspection remarks. |
| **Administrator** | Operations leads & system admins | User provisioning/role management (`POST/PATCH /api/users`), audit log review, and authorized claim operations enforced by workflow rules. |
