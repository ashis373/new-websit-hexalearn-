# HexaLearn Enterprise Digital Experience OS — Architecture & Production Specification (Phase 3O)

## 1. Executive Architecture Overview

The HexaLearn Digital Experience Operating System unites public-facing brand positioning with an enterprise-grade internal governance platform:

```text
                     HEXALEARN DIGITAL EXPERIENCE OS
                                   │
                   ┌───────────────┴───────────────┐
                   │                               │
            PUBLIC EXPERIENCE              ADMIN CONTROL CENTER
                   │                               │
            Website / SEO / UX              Governance / Intelligence
            Services / Industries           Content / Assets
            Proof / Conversion              Leads / CRM
                   │                         Security / RBAC
                   │                         Release / Audit
                   └───────────────┬───────────────┘
                                   │
                            DOMAIN SERVICES
                                   │
                              ADAPTER LAYER
                                   │
                         PRODUCTION SYSTEMS
                                   │
                   GA4 / CRM / Database / Storage
                   Identity / CI-CD / Monitoring
```

---

## 2. Public Experience Architecture (Phases 3A – 3D) — PERMANENTLY FROZEN

- **Design Freeze**: Homepage Hero, Credibility Strip, Capability Visualizer, Undulating Sine Wave, Multi-Disciplinary Matrix, and 10 Structured Content Sections are permanently locked.
- **28 Canonical Service Pages**: Structured across 5 Practice Areas (`eLearning & LXD`, `Software Engineering`, `Multimedia & Creative`, `Digital Marketing & Growth`, `QA & Quality Engineering`).
- **10 Industry Verticals**: Tailored compliance, tech architectures, case studies, and business challenge maps.
- **Trust & Proof System**: ISO 9001:2015 & ISO 27001:2022 certifications, enterprise case studies, and multi-hub delivery network.

---

## 3. Admin Control Center Architecture (Phases 3E – 3N)

### A. Shell & Modular Domain Views
1. **Admin Shell (`AdminShell.tsx`)**: Centralizes the sidebar, domain grouping, live role simulator switcher, 3-state theme engine (`Light | Dark | Sys`), global search bar, and public site routing.
2. **Domain Views (`src/components/admin/views/`)**:
   - `DemandCommandView.tsx`: Visitor $\rightarrow$ Intent $\rightarrow$ Lead $\rightarrow$ Opportunity pipeline.
   - `LeadsRegistryView.tsx`: Chronological journey timeline, explainable scoring (`88/100`), and initiative scoping.
   - `UsersRBACView.tsx`: User directory, active sessions, MFA compliance, and administrative permission matrix.
   - `SecurityCenterView.tsx`: Privileged operation event logs (`LOGIN_SUCCESS`, `RELEASE_DEPLOYED`, `CONTENT_PUBLISHED`).
   - `ContentRegistryView.tsx`: Governed business facts, multi-page blast radius calculation, and version tree rollback manager.
   - `ReleaseValidationView.tsx`: 6-step automated pre-flight gates (`CONTENT`, `DEPENDENCY`, `SEO`, `WCAG`, `BUILD`, `VISUAL`).

---

## 4. Security, RBAC & Maker-Reviewer Separation

### A. Granular Role Definitions
- **`SUPER_ADMIN`**: Full administrative control across all domains, releases, and user roles.
- **`EXECUTIVE_ADMIN`**: Authorized to review, approve diffs, publish governed facts, and deploy releases.
- **`CONTENT_MANAGER`**: Can create drafts and submit changes for review; blocked from direct publishing.
- **`QA_RELEASE_MANAGER`**: Can trigger 6-gate validation and approve technical release readiness.
- **`AUDITOR_VIEWER`**: Read-only inspection of facts, telemetry, audit logs, and security events.

### B. Action-Level Permission Gating
```typescript
export const can = (role: AdminRole, action: AdminAction): boolean => {
  const permissions: Record<AdminRole, AdminAction[]> = {
    SUPER_ADMIN: ['CONTENT_VIEW', 'CONTENT_EDIT', 'CONTENT_PUBLISH', 'CONTENT_ROLLBACK', 'RELEASE_VALIDATE', 'RELEASE_DEPLOY', 'USER_MANAGE', 'AUDIT_VIEW', 'LEAD_VIEW', 'LEAD_EDIT'],
    EXECUTIVE_ADMIN: ['CONTENT_VIEW', 'CONTENT_EDIT', 'CONTENT_PUBLISH', 'CONTENT_ROLLBACK', 'RELEASE_VALIDATE', 'RELEASE_DEPLOY', 'AUDIT_VIEW', 'LEAD_VIEW'],
    CONTENT_MANAGER: ['CONTENT_VIEW', 'CONTENT_EDIT', 'AUDIT_VIEW'],
    QA_RELEASE_MANAGER: ['CONTENT_VIEW', 'RELEASE_VALIDATE', 'RELEASE_DEPLOY', 'AUDIT_VIEW'],
    AUDITOR_VIEWER: ['CONTENT_VIEW', 'AUDIT_VIEW', 'LEAD_VIEW']
  };
  return permissions[role]?.includes(action) ?? false;
};
```

---

## 5. Production Readiness & External Integration Matrix

| Capability | Current Architecture State | Production Integration Requirement |
| :--- | :--- | :--- |
| **Authentication** | Local role simulator & session model | Enterprise SSO (SAML 2.0 / OAuth2 / Okta / Azure AD) |
| **RBAC Enforcement** | Frontend permission matrix | Server-side API middleware & token scope validation |
| **Content Persistence** | In-memory registry with version history snapshots | PostgreSQL / MySQL with transactional version tables |
| **Asset Storage** | Governed local metadata registry | AWS S3 / Cloudflare R2 with signed presigned URLs |
| **Analytics Engine** | `GA4: CONNECTED` adapter | Real-time Google Analytics 4 Data API stream |
| **CRM Integration** | `CRM Adapter: MOCK/READY` with lead schema | HubSpot / Salesforce REST API webhook sync |
| **Audit Logging** | In-memory forensic audit trail | Immutable append-only write store (Elasticsearch/CloudWatch) |
| **Release Pipeline** | 6-Gate pre-flight validation UI | GitHub Actions / GitLab CI/CD automated deployment webhook |
| **Secret Management** | Zero client-side API keys | HashiCorp Vault / AWS Secrets Manager on backend |

---

## 6. End-to-End Governance Lifecycle Verified

```text
Governed Fact (v4) 
      ↓
Content Manager edits value 
      ↓
Multi-page blast radius calculated 
      ↓
Submitted to Approval Queue (PENDING) 
      ↓
Executive Admin inspects side-by-side diff in ChangeDiffViewer.tsx 
      ↓
Structured justification recorded 
      ↓
Approve & Publish triggered 
      ↓
6-Gate Validation confirms technical build & WCAG compliance 
      ↓
Deployed to Production (v5) 
      ↓
Audit Log records actor, role, IP, and before/after values 
      ↓
Instant rollback creates new auditable release event (v6)
```
