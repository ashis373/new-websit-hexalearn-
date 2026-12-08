# HexaLearn Enterprise Persistence Architecture & Operational Coverage (Phase 3U)

## 1. Executive Summary

Phase 3U completes the architectural transformation of the **HexaLearn Digital Experience Control Center (`/admin`)** from a partially persistent administration interface into a **Fully Persistent, Transaction-Safe, Server-Authoritative Enterprise Operating System**.

---

## 2. Complete Enterprise Domain Persistence Coverage Matrix

| Domain Area | UI Control Surface | Dedicated PHP API | Normalized MySQL Table(s) | Transaction Enforced | Persistence Status |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Governed Content** | `ContentRegistryView.tsx` | `/backend/api/content.php` | `content_items`, `content_versions` | **YES** | 🟢 **LIVE PERSISTENCE** |
| **Dependencies Blast Radius** | `ContentRegistryView.tsx` | `/backend/api/content.php` | `content_dependencies` | **YES** | 🟢 **LIVE PERSISTENCE** |
| **Approval Workflow** | `AdminControlCenter.tsx` | `/backend/api/content.php` | `content_approvals` | **YES** | 🟢 **LIVE PERSISTENCE** |
| **Inbound Demand & Leads** | `LeadsRegistryView.tsx` | `/backend/api/leads.php` | `enterprise_leads`, `lead_journey_events`| **YES** | 🟢 **LIVE PERSISTENCE** |
| **Commercial Opportunities** | `AdminControlCenter.tsx` | `/backend/api/leads.php` | `enterprise_opportunities` | **YES** | 🟢 **LIVE PERSISTENCE** |
| **Governed Assets Library** | `AdminControlCenter.tsx` | `/backend/api/system.php` | `assets`, `asset_dependencies` | **YES** | 🟢 **LIVE PERSISTENCE** |
| **Review & Renewal Calendar**| `AdminControlCenter.tsx` | `/backend/api/system.php` | `review_schedules` | **YES** | 🟢 **LIVE PERSISTENCE** |
| **Release Validation** | `ReleaseValidationView.tsx` | `/backend/api/system.php`| `release_candidates`, `release_gate_results`| **YES**| 🟢 **LIVE PERSISTENCE** |
| **Forensic Audit Trail** | `AdminControlCenter.tsx` | `/backend/api/content.php` | `audit_events` | **YES** | 🟢 **IMMUTABLE AUDIT** |
| **Identity & RBAC** | `UsersRBACView.tsx` | `/backend/api/system.php` | `admin_users`, `admin_roles` | **YES** | 🟢 **SERVER AUTHORITATIVE** |

---

## 3. Optimistic Concurrency & Failure Recovery Rules

1. **Transactional Atomicity**: Any failure during version snapshot generation or audit logging triggers immediate rollback via `$pdo->rollBack()`.
2. **Version Immutability**: Historical snapshots cannot be deleted or mutated. A rollback to `v4` from `v5` generates an immutable `v6` forward snapshot.
3. **Multi-Environment Fallback**: Should database services experience intermittent outages, the public website and client administrative interfaces render controlled fallback indicators rather than blank screens or corrupt states.
