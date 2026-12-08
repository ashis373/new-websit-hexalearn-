# HexaLearn Enterprise RBAC & Privilege Specification (Phase 3P)

## 1. Granular Role Matrix

| Action | `SUPER_ADMIN` | `EXECUTIVE_ADMIN` | `CONTENT_MANAGER` | `QA_RELEASE_MANAGER` | `AUDITOR_VIEWER` |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `CONTENT_VIEW` | ALLOW | ALLOW | ALLOW | ALLOW | ALLOW |
| `CONTENT_EDIT` | ALLOW | ALLOW | ALLOW | DENY | DENY |
| `CONTENT_PUBLISH` | ALLOW | ALLOW | DENY (Requires Review) | DENY | DENY |
| `CONTENT_ROLLBACK`| ALLOW | ALLOW | DENY | DENY | DENY |
| `RELEASE_VALIDATE`| ALLOW | ALLOW | DENY | ALLOW | DENY |
| `RELEASE_DEPLOY`  | ALLOW | ALLOW | DENY | ALLOW | DENY |
| `USER_MANAGE`     | ALLOW | DENY | DENY | DENY | DENY |
| `LEAD_VIEW`       | ALLOW | ALLOW | DENY | DENY | ALLOW |
| `AUDIT_VIEW`      | ALLOW | ALLOW | ALLOW | ALLOW | ALLOW |

---

## 2. Maker-Reviewer Separation of Duties

- **Makers** (`CONTENT_MANAGER`) can propose and draft changes to business facts and marketing assets.
- Changes automatically create `PENDING` queue items with computed blast radiuses.
- **Reviewers** (`SUPER_ADMIN` or `EXECUTIVE_ADMIN`) must inspect the side-by-side diff in `ChangeDiffViewer.tsx` and provide a recorded justification before triggering `Approve & Publish`.
