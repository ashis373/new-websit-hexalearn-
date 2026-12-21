Final Approved Implementation Specification
HexaLearn – SEO Management Studio
Create a dedicated SEO Management Studio inside the existing HexaLearn admin panel. This module must be accessible exclusively to authorized users assigned the SEO Team role.
The SEO Team will independently manage all website SEO settings through one centralized dashboard.
1. Google Index Management
•	Individual ON/OFF indexing toggle for every website page.
•	ON = index, follow.
•	OFF = Apply the selected noindex directive.
•	Display current indexing status.
•	Save and apply changes to actual website page metadata.
2. BreadcrumbList Management
•	Add, edit and update BreadcrumbList schema.
•	Configure breadcrumbs individually for each page.
•	Automatically generate valid JSON-LD.
•	Manage breadcrumb hierarchy, labels and URLs.
3. LocalBusiness Schema Management
•	Add, edit and update LocalBusiness structured data.
•	Manage business name, type, address, contact details and other relevant properties.
•	Automatically generate valid JSON-LD.
•	Support page-level configuration where required.
4. Page-Level SEO Metadata Management
Every existing HexaLearn website page must have its own editable SEO configuration.
SEO Field	Permission
Meta Title	Add / Edit / Update
Meta Description	Add / Edit / Update
Logical Canonical Route	Add / Edit / Update
Active Dev Canonical	Add / Edit / Update
Future Production Canonical	Add / Edit / Update
Indexability Directive	Select / Edit / Update
Additional requirements
•	Meta Title: Recommended 50–60 characters with a live character counter.
•	Meta Description: Recommended 140–160 characters with a live character counter.
•	Logical Canonical Route: Editable.
•	Active Dev Canonical: Editable.
•	Future Production Canonical: Editable.
Indexability options
•	Index, Follow
•	Noindex, Follow
•	Noindex, Nofollow
All fields must be individually editable for every page.
Include validation, saving and updating functionality.
Display the latest saved values.
Both development and production canonical URLs must remain editable, not read-only.
5. SEO Team Access Control (RBAC)
Create a dedicated SEO Team role/login.
•	Only authorized SEO Team members can access SEO Management Studio.
•	Enforce permissions through backend APIs.
•	Prevent unauthorized access through direct URLs or API requests.
•	Maintain an audit history of SEO changes, including the user and timestamp.
6. SEO Team Dashboard – Menu Visibility
Final menu configuration
Dashboard Menu	SEO Team Access
SEO Management Studio	Full Access
All other dashboard menus	Hidden
Expected login behaviour
•	Display the existing HexaLearn Control Center design.
•	Show only the SEO Management Studio sidebar menu.
•	Hide every other menu, dashboard module and navigation item.
•	Provide full access to all SEO Management Studio features.
•	Enforce the same restrictions through backend RBAC.
•	Keep all existing roles, permissions, dashboard layouts and module functionality unchanged.
7. Final Expected Outcome
The SEO Team must be able to independently manage:
•	Google indexing and page indexability.
•	Meta titles and descriptions.
•	Development and production canonical URLs.
•	Dynamic BreadcrumbList schema.
•	LocalBusiness structured data.
•	Individual page-level SEO configurations.
•	SEO change history.
8. Dynamic Website Integration – HexaLearn
Strict implementation scope
•	All SEO settings must be dynamically managed for the existing HexaLearn website pages.
•	Do not hardcode SEO metadata or schema values into individual pages.
•	SEO Team updates must automatically reflect on the corresponding website pages.
Dynamically update the existing HTML <head> section with:
•	Meta title.
•	Meta description.
•	Canonical URL.
•	Robots directives.
•	BreadcrumbList JSON-LD.
•	LocalBusiness JSON-LD.
Use the SEO Management Studio configuration as the central source of SEO data.
Preserve all existing website URLs and routing.
Strictly prohibited changes
•	Do not modify the website's visible header UI.
•	Do not modify navigation or footer.
•	Do not modify page content or layout.
•	Do not modify CSS or existing JavaScript functionality.
•	Do not redesign or replace existing website components.
•	Do not change any other website functionality or existing design.
Only dynamic SEO integration through the HTML <head> is permitted. No other HexaLearn website changes.
9. Final Implementation Acceptance Criteria
Area	Expected Result
SEO Management Studio	Dedicated admin module
SEO Team Login	Restricted role
Sidebar	Only SEO Management Studio visible
Page SEO	Individually editable
Google Indexing	Dynamic ON/OFF
BreadcrumbList	Dynamic JSON-LD
LocalBusiness	Dynamic JSON-LD
Canonical URLs	Fully editable
Backend RBAC	Enforced
Audit History	User and timestamp recorded
Website Integration	Existing HTML <head> only
Existing Website UI	No changes
Existing Functionality	No changes
Existing Roles	Unchanged
Final instruction
Implement the complete SEO Management Studio within the existing HexaLearn admin architecture. Preserve the existing admin design and all existing website functionality. The only permitted website-side modification is dynamic SEO metadata and structured data integration within the HTML <head> section.
 EO Configuration History & Restore Protection
- Maintain a complete history of all SEO configuration changes.
- Before updating or deleting any SEO setting, automatically preserve the previous saved configuration.
- Never permanently delete previous SEO metadata or schema configurations through normal dashboard operations.
- Maintain version history for Meta Title, Meta Description, Canonical URLs, Robots Directives, BreadcrumbList and LocalBusiness JSON-LD.
- Allow authorized SEO Team members to view previous versions.
- Provide a Restore option to recover any previously saved configuration.
- Record the user, date, time and type of change for every update, deletion and restoration.
- Restoring an older version must automatically update the corresponding website's HTML <head> section.
- Support soft deletion instead of permanent deletion.
- Keep the latest active SEO configuration separate from historical versions.
Expected behaviour
Action	Expected result
Add new meta tag	Save new version
Edit existing meta tag	Preserve previous version
Delete meta tag	Soft delete; retain history
Accidentally change SEO settings	Restore previous version
Restore old configuration	Apply restored values to website
View history	Show all previous versions
Unauthorized deletion	Block through backend RBAC
Important implementation rule
No SEO configuration should be permanently lost because of an edit or delete operation. Previous versions must remain recoverable even after multiple updates. 
Correct. No changes whatsoever should be made to the existing HexaLearn website frontend, design or structure.

Add this clarification to your final specification:
11. Strict Frontend & Website Protection
- Do not modify existing website frontend code, components or architecture.
- Do not change the website's visual design, colors, fonts, spacing or styling.
- Do not modify headers, navigation, footers, page layouts or visible content.
- Do not change existing routes, URLs or page structures.
- Do not modify existing CSS, JavaScript functionality or frontend components.
- Do not replace, redesign or rebuild any existing website elements.
- SEO Management Studio must operate independently through the existing admin architecture.
- Website-side integration is permitted only for dynamically updating SEO metadata and JSON-LD inside the HTML <head>.
Important: SEO configuration changes, including updates and restoration of previous versions, must never affect the visible website frontend.

Final requirement
 Existing website appearance and functionality must remain 100% unchanged. Only SEO-related <head> metadata and structured data may change.