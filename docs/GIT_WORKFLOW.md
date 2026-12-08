# HexaLearn Git Multi-Developer Workflow

*Target Audience: All team members contributing to the website transformation project.*

---

## 1. Branch Strategy

The repository follows a clean, single-source-of-truth trunk-based model:

```
main (Protected — Production/Staging Ready)
  │
  ├── dev/software (Developer 1)
  │     └── Pull Request ──(Arup Review & Build Check)──> Merge to main
  │
  ├── dev/elearning (Developer 2)
  │     └── Pull Request ──(Arup Review & Build Check)──> Merge to main
  │
  ├── dev/multimedia (Developer 3)
  │     └── Pull Request ──(Arup Review & Build Check)──> Merge to main
  │
  ├── dev/digital-marketing (Developer 4)
  │     └── Pull Request ──(Arup Review & Build Check)──> Merge to main
  │
  └── dev/qa (Developer 5)
        └── Pull Request ──(Arup Review & Build Check)──> Merge to main
```

---

## 2. Standard Branch Naming

All developers must create feature branches from `main` using standard domain prefixes:

| Role | Branch Name |
| :--- | :--- |
| **Software Developer** | `dev/software` or `dev/software-<feature>` |
| **eLearning Developer** | `dev/elearning` or `dev/elearning-<feature>` |
| **Multimedia Developer** | `dev/multimedia` or `dev/multimedia-<feature>` |
| **Digital Marketing Developer** | `dev/digital-marketing` or `dev/marketing-<feature>` |
| **QA Developer** | `dev/qa` or `dev/qa-<feature>` |

---

## 3. Developer Workflow Steps

### Step 1: Sync with Main
Before starting any task, pull the latest changes from `main`:
```bash
git checkout main
git pull origin main
git checkout -b dev/your-assigned-service
```

### Step 2: Implement Changes Inside Your Boundary
- Edit **only** files permitted within your domain (see [docs/DEVELOPER_BOUNDARIES.md](file:///e:/xampp/htdocs/internal/website-transformation/docs/DEVELOPER_BOUNDARIES.md)).
- Do not touch protected files (`App.tsx`, `Header.tsx`, `Footer.tsx`, `main.css`, `design-tokens.css`).

### Step 3: Local Build Validation (Mandatory)
Before committing, you **MUST** verify that TypeScript compiles with zero errors:
```bash
npm run build
```
*(If `npm run build` outputs any error, fix the issue locally before pushing).*

### Step 4: Commit & Push
```bash
git add .
git commit -m "feat(service-name): describe update concisely"
git push origin dev/your-assigned-service
```

### Step 5: Open Pull Request
- Create a Pull Request targeting the `main` branch.
- Assign **Arup** as the primary reviewer.
- **Do NOT merge directly to `main`.**

### Step 6: Review & Merge (Arup)
- Arup verifies:
  1. No protected files were modified unexpectedly.
  2. No global CSS class name collisions or overrides.
  3. `npm run build` passes with 0 errors.
  4. SEO registry and routing integration are verified.
- Arup approves and merges the Pull Request into `main`.
