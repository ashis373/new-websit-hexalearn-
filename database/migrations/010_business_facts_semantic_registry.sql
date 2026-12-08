-- ==============================================================================
-- HexaLearn Enterprise Business Facts Semantic Registry — Migration 010
-- Safe, Non-Destructive, and Genuinely Idempotent
-- Extends Existing content_items & content_versions with Semantic State
-- ==============================================================================

-- 1. Ensure content_items table exists with baseline columns
CREATE TABLE IF NOT EXISTS `content_items` (
    `id` VARCHAR(64) PRIMARY KEY,
    `key` VARCHAR(128) UNIQUE NOT NULL,
    `title` VARCHAR(255) NOT NULL,
    `description` TEXT,
    `category` VARCHAR(64) NOT NULL,
    `display_value` TEXT NOT NULL,
    `data_type` ENUM('STRING', 'NUMBER', 'BOOLEAN', 'JSON') DEFAULT 'STRING',
    `raw_numeric` DECIMAL(12,2) NULL,
    `prefix` VARCHAR(32) NULL DEFAULT '',
    `qualifier` VARCHAR(16) NULL DEFAULT '',
    `suffix` VARCHAR(32) NULL DEFAULT '',
    `unit` VARCHAR(64) NULL DEFAULT '',
    `display_override` TEXT NULL,
    `status` ENUM('PUBLISHED', 'IN_REVIEW', 'DRAFT', 'ARCHIVED') DEFAULT 'PUBLISHED',
    `risk_level` ENUM('LOW', 'MEDIUM', 'HIGH', 'CRITICAL') DEFAULT 'LOW',
    `version` INT UNSIGNED DEFAULT 1,
    `published_version` INT UNSIGNED DEFAULT 1,
    `owner` VARCHAR(128) NOT NULL,
    `verification_source` VARCHAR(255),
    `last_verified` DATE,
    `last_modified` DATETIME,
    `modified_by` VARCHAR(128),
    INDEX `idx_content_key` (`key`),
    INDEX `idx_content_status` (`status`),
    INDEX `idx_content_category` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Upsert Authoritative Semantic Records
-- Preserves existing record id, version, published_version while updating semantic fields
INSERT INTO `content_items` (
    `id`, `key`, `title`, `description`, `category`, `display_value`, `data_type`, `raw_numeric`, `prefix`, `qualifier`, `suffix`, `unit`, `display_override`, `status`, `risk_level`, `version`, `published_version`, `owner`, `verification_source`, `last_verified`, `last_modified`, `modified_by`
) VALUES
-- 1. Experience Years
('fact-001', 'company.experience_years', 'Years of Continuous Enterprise Heritage', 'Continuous operational history delivering enterprise learning and technology solutions.', 'CORPORATE_FACT', '15+', 'NUMBER', 15.00, '', '', '+', 'Years', NULL, 'PUBLISHED', 'HIGH', 4, 4, 'Executive Operations', 'NEEDS_VERIFICATION (Founding year audit needed for calculated age)', '2026-08-01', NOW(), 'Executive Leadership Board'),

-- 2. Enterprise Clients
('fact-002', 'company.enterprise_clients', 'Global Enterprise Clients Served', 'Active and past commercial enterprise clients across North America, Europe, UAE, and Asia.', 'CORPORATE_FACT', '120+', 'NUMBER', 120.00, '', '', '+', 'Clients', NULL, 'PUBLISHED', 'HIGH', 4, 4, 'VP Client Success', 'NEEDS_VERIFICATION (Master client registry reconciliation)', '2026-08-15', NOW(), 'VP Client Success'),

-- 3. Completed Projects
('fact-003', 'company.projects_delivered', 'Completed Deliverables & Projects', 'Enterprise projects delivered on-time and within SLA governance across all 5 practices.', 'SCALE_METRICS', '7,290+', 'NUMBER', 7290.00, '', '', '+', 'Projects', NULL, 'PUBLISHED', 'MEDIUM', 3, 3, 'VP Global Delivery', 'NEEDS_VERIFICATION (PMO delivery tracking ledger)', '2026-08-10', NOW(), 'VP Global Delivery'),

-- 4. Interactive Learning Modules
('fact-004', 'learning.modules_created', 'Interactive Digital Learning Modules Authored', 'High-impact interactive digital learning modules engineered for universal LMS deployment.', 'SCALE_METRICS', '14,306+', 'NUMBER', 14306.00, '', '', '+', 'eLearning Modules', NULL, 'PUBLISHED', 'MEDIUM', 3, 3, 'Head of Learning Engineering', 'NEEDS_VERIFICATION (Learning design repository ledger)', '2026-08-12', NOW(), 'Head of Learning Engineering'),

-- 5. Legacy Courseware Modernized
('fact-005', 'learning.modules_converted', 'Legacy & Flash Courseware Modernized', 'Flash and legacy courseware modules converted to responsive HTML5 with zero logic loss.', 'SCALE_METRICS', '7,400+', 'NUMBER', 7400.00, '', '', '+', 'Modules', NULL, 'PUBLISHED', 'MEDIUM', 2, 2, 'Head of Learning Engineering', 'NEEDS_VERIFICATION (Legacy transformation project logs)', '2026-07-20', NOW(), 'Head of Learning Engineering'),

-- 6. Interactive HTML5 Widgets
('fact-006', 'software.widgets_built', 'Interactive HTML5 Simulation Engines & Widgets', 'Custom interactive simulation engines, WebGL tools, and interactive learning widgets.', 'SCALE_METRICS', '1,544', 'NUMBER', 1544.00, '', '', '', 'HTML5 Widgets', NULL, 'PUBLISHED', 'LOW', 2, 2, 'Software Engineering Lead', 'NEEDS_VERIFICATION (Component repository inventory)', '2026-07-15', NOW(), 'Software Engineering Lead'),

-- 7. Digital Assets & Visuals
('fact-007', 'creative.assets_produced', '2D & 3D Visuals, Animations and Storyboards', 'High-precision 2D/3D digital visual assets, medical diagrams, and animations.', 'SCALE_METRICS', '8,590', 'NUMBER', 8590.00, '', '', '', 'Assets', NULL, 'PUBLISHED', 'LOW', 2, 2, 'Creative Production Lead', 'NEEDS_VERIFICATION (Creative DAM library index)', '2026-07-10', NOW(), 'Creative Production Lead'),

-- 8. Global Translations
('fact-008', 'growth.translations_delivered', 'Multilingual Localizations & Translations', 'Multilingual course localizations, cultural adaptations, and voiceover tracks.', 'SCALE_METRICS', '9,923', 'NUMBER', 9923.00, '', '', '', 'Deliverables', NULL, 'PUBLISHED', 'LOW', 2, 2, 'Localization Lead', 'NEEDS_VERIFICATION (Translation memory management audit)', '2026-07-05', NOW(), 'Localization Lead'),

-- 9. Client Satisfaction
('fact-009', 'quality.satisfaction_score', 'Enterprise Client Quality & Satisfaction Score', 'Quality delivery score reflected across enterprise client feedback surveys.', 'QUALITY_METRICS', '98%', 'NUMBER', 98.00, '', '', '%', 'Percent', NULL, 'PUBLISHED', 'HIGH', 2, 2, 'Director of QA & Compliance', 'NEEDS_VERIFICATION (Client satisfaction survey database)', '2026-08-01', NOW(), 'Director of QA & Compliance'),

-- 10. ISO 9001 Certification
('fact-010', 'compliance.iso_9001', 'ISO 9001:2015 Quality Management Certification', 'Certified enterprise quality management procedures across all delivery phases.', 'CERTIFICATION', 'ISO 9001:2015', 'STRING', NULL, '', '', '', '', NULL, 'PUBLISHED', 'CRITICAL', 2, 2, 'Director of QA & Compliance', 'NEEDS_VERIFICATION (Certificate copy validation required)', '2026-05-10', NOW(), 'Director of QA & Compliance'),

-- 11. ISO 27001 Certification
('fact-011', 'compliance.iso_27001', 'ISO/IEC 27001:2022 Information Security Certification', 'Certified Information Security Management System covering data isolation and secure development.', 'CERTIFICATION', 'ISO 27001:2022', 'STRING', NULL, '', '', '', '', NULL, 'PUBLISHED', 'CRITICAL', 2, 2, 'Chief Information Security Officer', 'NEEDS_VERIFICATION (Certificate copy validation required)', '2026-05-10', NOW(), 'Chief Information Security Officer'),

-- 12. Master Positioning Statement
('fact-012', 'brand.positioning_statement', 'Master Enterprise Positioning Statement', 'Single authorized corporate categorization for HexaLearn across touchpoints.', 'BRAND_STANDARD', 'Global Enterprise Learning Technology & Digital Solutions Partner', 'STRING', NULL, '', '', '', '', NULL, 'PUBLISHED', 'CRITICAL', 5, 5, 'VP Marketing & Brand', 'VERIFIED_CODEBASE (src/data/homepageContent.ts hero header)', '2026-08-01', NOW(), 'VP Marketing & Brand'),

-- 13. Client IP Ownership (Exact Approved Terms)
('fact-013', 'legal.client_ip_ownership', 'Standard Commercial Terms on Client IP Ownership', 'Standard commercial terms providing 100% client IP ownership of delivered custom software and assets.', 'LEGAL_STANDARD', '100% Client IP Ownership', 'STRING', 100.00, '', '', '%', 'Ownership', NULL, 'PUBLISHED', 'CRITICAL', 1, 1, 'General Counsel', 'VERIFIED_CODEBASE (WhyHexaLearn.tsx & QualitySecurity.tsx commercial terms)', '2026-08-01', NOW(), 'General Counsel'),

-- 14. Client Retention Rate (New Reconciled Fact)
('fact-014', 'business.client_retention_rate', 'Enterprise Client Contract Retention Rate', 'Multi-year recurring relationship and retention rate across enterprise accounts.', 'QUALITY_METRICS', '99.2%', 'NUMBER', 99.20, '', '', '%', 'Percent', NULL, 'PUBLISHED', 'HIGH', 1, 1, 'VP Client Success', 'NEEDS_VERIFICATION (Finance & contract renewal records)', '2026-08-01', NOW(), 'VP Client Success'),

-- 15. On-Time SLA (New Reconciled Fact)
('fact-015', 'delivery.on_time_sla', 'Enterprise Milestone On-Time SLA Commitment', 'Delivery milestones met on-schedule across enterprise agile sprints.', 'QUALITY_METRICS', '99.8%', 'NUMBER', 99.80, '', '', '%', 'Percent', NULL, 'PUBLISHED', 'MEDIUM', 1, 1, 'VP Global Delivery', 'NEEDS_VERIFICATION (PMO milestone delivery audits)', '2026-08-01', NOW(), 'VP Global Delivery'),

-- 16. Languages Supported (New Reconciled Fact)
('fact-016', 'global.languages_supported', 'Global Localization Languages Supported', 'Languages and regional dialects supported across localization pipelines.', 'SCALE_METRICS', '35+', 'NUMBER', 35.00, '', '', '+', 'Languages', NULL, 'PUBLISHED', 'LOW', 1, 1, 'Localization Lead', 'NEEDS_VERIFICATION (Localization linguistic roster)', '2026-08-01', NOW(), 'Localization Lead'),

-- 17. Industry Sectors Delivered (New Reconciled Fact)
('fact-017', 'company.industry_sectors', 'Cumulative Industry Sectors Delivered', 'Distinct industry domains and specialized sector verticals served.', 'CORPORATE_FACT', '56+', 'NUMBER', 56.00, '', '', '+', 'Sectors', NULL, 'PUBLISHED', 'MEDIUM', 1, 1, 'Executive Operations', 'NEEDS_VERIFICATION (Commercial industry taxonomy classification)', '2026-08-01', NOW(), 'Executive Operations'),

-- 18. Logistics Personnel Trained (Case-Study Specific)
('fact-018', 'proof.personnel_trained', 'Field Logistics Personnel Trained in Global Deployment', 'Personnel trained across automated field logistics simulation rollout.', 'CASE_STUDY_METRIC', '10,000+', 'NUMBER', 10000.00, '', '', '+', 'Personnel', NULL, 'PUBLISHED', 'LOW', 1, 1, 'Practice Lead - Learning Engineering', 'VERIFIED_CODEBASE (src/data/caseStudies.ts - Logistics Hub Case Study)', '2026-08-01', NOW(), 'Practice Lead - Learning Engineering'),

-- 19. Cloud Uptime SLA (Practice/Hosting Specific)
('fact-019', 'quality.cloud_uptime_sla', 'Cloud LMS & Infrastructure Target Availability SLA', 'Infrastructure availability target for HexaLearn-hosted learning platforms.', 'QUALITY_METRICS', '99.9%', 'NUMBER', 99.90, '', '', '%', 'Percent', NULL, 'PUBLISHED', 'HIGH', 1, 1, 'Cloud Operations Lead', 'NEEDS_VERIFICATION (Platform hosting SLA policy)', '2026-08-01', NOW(), 'Cloud Operations Lead'),

-- 20. Test Suite Stability (Reclassified as INTERNAL ONLY / DRAFT)
('fact-020', 'quality.test_stability', 'Automated QA Test Suite Stability Benchmark', 'Internal test pass stability rate across continuous integration test suites.', 'INTERNAL_METRICS', '99.4%', 'NUMBER', 99.40, '', '', '%', 'Percent', NULL, 'DRAFT', 'LOW', 1, 1, 'Lead QA Architect', 'VERIFIED_CODEBASE (QualitySecurity.tsx internal QA framework)', '2026-08-01', NOW(), 'Lead QA Architect')

ON DUPLICATE KEY UPDATE 
    `title`=VALUES(`title`),
    `description`=VALUES(`description`),
    `category`=VALUES(`category`),
    `display_value`=VALUES(`display_value`),
    `data_type`=VALUES(`data_type`),
    `raw_numeric`=VALUES(`raw_numeric`),
    `prefix`=VALUES(`prefix`),
    `qualifier`=VALUES(`qualifier`),
    `suffix`=VALUES(`suffix`),
    `unit`=VALUES(`unit`),
    `display_override`=VALUES(`display_override`),
    `status`=VALUES(`status`),
    `risk_level`=VALUES(`risk_level`),
    `owner`=VALUES(`owner`),
    `verification_source`=VALUES(`verification_source`),
    `last_modified`=NOW();

-- 3. Backfill semantic columns in existing content_versions snapshots where null
UPDATE `content_versions` cv
JOIN `content_items` ci ON cv.content_item_id = ci.id
SET 
    cv.raw_numeric = IFNULL(cv.raw_numeric, ci.raw_numeric),
    cv.prefix = IFNULL(cv.prefix, ci.prefix),
    cv.qualifier = IFNULL(cv.qualifier, ci.qualifier),
    cv.suffix = IFNULL(cv.suffix, ci.suffix),
    cv.unit = IFNULL(cv.unit, ci.unit),
    cv.display_override = IFNULL(cv.display_override, ci.display_override),
    cv.data_type = IFNULL(cv.data_type, ci.data_type)
WHERE cv.raw_numeric IS NULL AND ci.raw_numeric IS NOT NULL;

-- 4. Idempotent Version Snapshot Insertion for newly seeded items
-- Inserts initial snapshot only if a version snapshot for (content_item_id, published_version) does NOT already exist
INSERT INTO `content_versions` (
    `content_item_id`, `version_number`, `value_snapshot`, `raw_numeric`, `prefix`, `qualifier`, `suffix`, `unit`, `display_override`, `data_type`, `change_summary`, `modified_by`, `approval_status`, `approved_by`
)
SELECT 
    ci.id, 
    ci.published_version, 
    ci.display_value, 
    ci.raw_numeric, 
    ci.prefix, 
    ci.qualifier, 
    ci.suffix, 
    ci.unit, 
    ci.display_override, 
    ci.data_type, 
    'Canonical semantic baseline initialization', 
    ci.modified_by, 
    'APPROVED', 
    ci.owner
FROM `content_items` ci
WHERE NOT EXISTS (
    SELECT 1 FROM `content_versions` cv 
    WHERE cv.content_item_id = ci.id AND cv.version_number = ci.published_version
);
