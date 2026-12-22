# HexaLearn Live Server Deployment Package Guide

## Target Destination:
- **Server Path**: `/domains/hexalearn.com/public_html/dev/website-transformation/`
- **Live URL**: `https://hexalearn.com/dev/website-transformation/`

---

## 1. Files to Upload to Live Server

Upload the contents to `/domains/hexalearn.com/public_html/dev/website-transformation/`:

### A. Frontend Production Build (from `dist/`):
- `index.html` (Generated with base path `/dev/website-transformation/`)
- `assets/` (Contains compiled JS `index-4OcydX7J.js` and CSS `index-mPjIacoX.css`)
- `.htaccess` (Configured with `RewriteBase /dev/website-transformation/` for SPA routing)

### B. Backend PHP API (from `backend/`):
- `backend/db.php`
- `backend/index.php`
- `backend/api/contact.php`
- `backend/api/newsletter.php`
- `backend/api/system.php`
- `backend/api/content.php`
- `backend/api/leads.php`
- `backend/api/telemetry.php`
- `backend/api/intelligence.php`
- `backend/api/actions.php`

### C. Database Migration & Schema (from `database/`):
- Import `database/schema.sql` and `database/migrations/*.sql` into your live MySQL database.

---

## 2. Server Database Credentials (`backend/db.php`)
Ensure environment variables or default constants in `backend/db.php` match your live server database:
- `DB_HOST`: Host (usually `localhost` or `127.0.0.1`)
- `DB_NAME`: Live Database Name (e.g. `hexalearn_dev_db`)
- `DB_USER`: Live Database User
- `DB_PASSWORD`: Live Database Password

---

## 3. Build Status:
- `npm run build`: Succeeded with **0 errors**.
- Target Base Path: `https://hexalearn.com/dev/website-transformation/`
