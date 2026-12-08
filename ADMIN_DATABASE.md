# HexaLearn Enterprise Database Persistence & Schema Guide (Phase 3R)

## 1. Database Architecture & Technology Stack

- **RDBMS Engine**: MySQL 8.0 / MariaDB 10.5+ (`InnoDB`, `utf8mb4_unicode_ci`).
- **Connection Architecture**: [backend/db.php](file:///e:/xampp/htdocs/internal/website-transformation/backend/db.php) utilizing PDO with prepared statements, strict error modes, and environment-driven credentials.
- **Migration Source**: [database/schema.sql](file:///e:/xampp/htdocs/internal/website-transformation/database/schema.sql).

---

## 2. Core Normalized Entity Schemas

1. **Identity & RBAC Domain**:
   - `admin_roles`: Defines roles (`SUPER_ADMIN`, `EXECUTIVE_ADMIN`, `CONTENT_MANAGER`, `QA_RELEASE_MANAGER`, `AUDITOR_VIEWER`).
   - `admin_permissions`: Action-level privilege descriptors (`content.edit`, `content.publish`, `release.deploy`).
   - `admin_role_permissions`: Granular role-to-permission mapping table.
   - `admin_users`: User credentials (hashed via `password_hash()`), MFA status, and last activity timestamps.

2. **Governed Content Registry Domain**:
   - `content_items`: Governed single-source-of-truth facts (`YEARS_EXPERIENCE = 15+`, `CLIENT_COUNT = 120+`) with lifecycle states (`PUBLISHED`, `IN_REVIEW`, `DRAFT`).
   - `content_versions`: Immutable, append-only snapshot records preserving historical versions (`v1`, `v2`, `v3`, `v4`, etc.).
   - `content_dependencies`: Live mapping of affected public routes, section containers, and components for automated blast radius calculation.

3. **Enterprise Inbound Demand Domain**:
   - `enterprise_leads`: Sanitized inbound contact briefs with corporate domain verification, company size, and practice intent.
   - `lead_journey_events`: Chronological website journey timeline (arrival $\rightarrow$ exploration $\rightarrow$ proof verification $\rightarrow$ consultation form submission).

4. **Forensic Audit Domain**:
   - `audit_events`: Append-only, immutable administrative event logs recording timestamp, actor, role, IP address, and before/after mutation snapshots.
