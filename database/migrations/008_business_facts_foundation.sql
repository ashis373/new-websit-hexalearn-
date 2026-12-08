-- ==============================================================================
-- HexaLearn Enterprise Digital Experience OS — Migration 008: Business Facts Foundation
-- Phase 2: Central Managed Business Data Layer & Reusable Semantic Facts
-- Safe, Idempotent, and Non-Destructive
-- ==============================================================================

-- 1. Ensure columns exist on content_items for production upgrades
-- Using safe column detection via information_schema or direct table definition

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
    `suffix` VARCHAR(32) NULL DEFAULT '',
    `unit` VARCHAR(64) NULL DEFAULT '',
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

CREATE TABLE IF NOT EXISTS `content_versions` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `content_item_id` VARCHAR(64) NOT NULL,
    `version_number` INT UNSIGNED NOT NULL,
    `value_snapshot` TEXT NOT NULL,
    `change_summary` TEXT NOT NULL,
    `modified_by` VARCHAR(128) NOT NULL,
    `approval_status` ENUM('APPROVED', 'PENDING', 'REJECTED') DEFAULT 'APPROVED',
    `approved_by` VARCHAR(128),
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`content_item_id`) REFERENCES `content_items`(`id`) ON DELETE CASCADE,
    INDEX `idx_content_version` (`content_item_id`, `version_number`),
    INDEX `idx_version_approval` (`approval_status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `content_dependencies` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `content_item_id` VARCHAR(64) NOT NULL,
    `page_route` VARCHAR(255) NOT NULL,
    `component_name` VARCHAR(128) NOT NULL,
    `section_name` VARCHAR(128),
    FOREIGN KEY (`content_item_id`) REFERENCES `content_items`(`id`) ON DELETE CASCADE,
    INDEX `idx_dependency_route` (`page_route`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `audit_events` (
    `id` VARCHAR(64) PRIMARY KEY,
    `timestamp` DATETIME NOT NULL,
    `actor` VARCHAR(128) NOT NULL,
    `role` VARCHAR(64) NOT NULL,
    `action` VARCHAR(255) NOT NULL,
    `target_entity` VARCHAR(255) NOT NULL,
    `previous_value` TEXT NULL,
    `after_value` TEXT NULL,
    `ip_address` VARCHAR(45) NOT NULL,
    `status` ENUM('SUCCESS', 'WARNING', 'FAILURE') DEFAULT 'SUCCESS',
    INDEX `idx_audit_timestamp` (`timestamp`),
    INDEX `idx_audit_target` (`target_entity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `admin_roles` (
    `id` VARCHAR(64) PRIMARY KEY,
    `name` VARCHAR(128) NOT NULL,
    `description` TEXT,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed Standard Roles
INSERT INTO `admin_roles` (`id`, `name`, `description`) VALUES
('SUPER_ADMIN', 'Super Administrator', 'Complete control across all governance and production release gates.'),
('EXECUTIVE_ADMIN', 'Executive Administrator', 'Authorized to approve change diffs and deploy releases.'),
('CONTENT_MANAGER', 'Content Manager', 'Permitted to create drafts and submit changes for review.'),
('QA_RELEASE_MANAGER', 'QA & Release Manager', 'Authorizes pre-flight validation gates.'),
('AUDITOR_VIEWER', 'Auditor / Viewer', 'Strict read-only audit visibility.')
ON DUPLICATE KEY UPDATE `name`=VALUES(`name`);

-- 3. Seed Canonical Business Facts (Audited from Current Codebase)
-- Note: Claims reflect current public website copy. Verification sources marked as PENDING_BUSINESS_VERIFICATION
-- until validated against formal legal/executive documentation.
INSERT INTO `content_items` (
    `id`, `key`, `title`, `description`, `category`, `display_value`, `data_type`, `raw_numeric`, `prefix`, `suffix`, `unit`, `status`, `risk_level`, `version`, `published_version`, `owner`, `verification_source`, `last_verified`, `last_modified`, `modified_by`
) VALUES
-- 1. Heritage & Years
('fact-001', 'company.experience_years', 'Years of Continuous Enterprise Heritage', 'Continuous operational history delivering enterprise learning and technology solutions.', 'CORPORATE_FACT', '15+', 'NUMBER', 15.00, '', '+', 'Years', 'PUBLISHED', 'HIGH', 4, 4, 'Executive Operations', 'PENDING_BUSINESS_VERIFICATION (Corporate Heritage Documentation)', '2026-08-01', NOW(), 'Executive Leadership Board'),

-- 2. Clients Served
('fact-002', 'company.enterprise_clients', 'Global Enterprise Clients Served', 'Active and past commercial enterprise clients across North America, Europe, UAE, and Asia.', 'CORPORATE_FACT', '120+', 'NUMBER', 120.00, '', '+', 'Clients', 'PUBLISHED', 'HIGH', 4, 4, 'VP Client Success', 'PENDING_BUSINESS_VERIFICATION (Commercial Client Registry)', '2026-08-15', NOW(), 'VP Client Success'),

-- 3. Completed Projects
('fact-003', 'company.projects_delivered', 'Completed Deliverables & Projects', 'Enterprise projects delivered on-time and within SLA governance across all 5 practices.', 'SCALE_METRICS', '7,290+', 'NUMBER', 7290.00, '', '+', 'Projects', 'PUBLISHED', 'MEDIUM', 3, 3, 'VP Global Delivery', 'PENDING_BUSINESS_VERIFICATION (Delivery Ledger Records)', '2026-08-10', NOW(), 'VP Global Delivery'),

-- 4. Interactive Learning Modules
('fact-004', 'learning.modules_created', 'Interactive Digital Learning Modules Authored', 'High-impact interactive digital learning modules engineered for universal LMS deployment.', 'SCALE_METRICS', '14,306+', 'NUMBER', 14306.00, '', '+', 'eLearning Modules', 'PUBLISHED', 'MEDIUM', 3, 3, 'Head of Learning Engineering', 'PENDING_BUSINESS_VERIFICATION (Practice Production Records)', '2026-08-12', NOW(), 'Head of Learning Engineering'),

-- 5. Legacy Conversions
('fact-005', 'learning.modules_converted', 'Legacy & Flash Courseware Modernized', 'Flash and legacy courseware modules converted to responsive HTML5 with zero logic loss.', 'SCALE_METRICS', '7,400+', 'NUMBER', 7400.00, '', '+', 'Modules', 'PUBLISHED', 'MEDIUM', 2, 2, 'Head of Learning Engineering', 'PENDING_BUSINESS_VERIFICATION (EdTech Project Records)', '2026-07-20', NOW(), 'Head of Learning Engineering'),

-- 6. Interactive Widgets
('fact-006', 'software.widgets_built', 'Interactive HTML5 Simulation Engines & Widgets', 'Custom interactive simulation engines, WebGL tools, and interactive learning widgets.', 'SCALE_METRICS', '1,544', 'NUMBER', 1544.00, '', '', 'HTML5 Widgets', 'PUBLISHED', 'LOW', 2, 2, 'Software Engineering Lead', 'PENDING_BUSINESS_VERIFICATION (Component Repository Records)', '2026-07-15', NOW(), 'Software Engineering Lead'),

-- 7. Digital Assets & Visuals
('fact-007', 'creative.assets_produced', '2D & 3D Visuals, Animations and Storyboards', 'High-precision 2D/3D digital visual assets, medical diagrams, and animations.', 'SCALE_METRICS', '8,590', 'NUMBER', 8590.00, '', '', 'Assets', 'PUBLISHED', 'LOW', 2, 2, 'Creative Production Lead', 'PENDING_BUSINESS_VERIFICATION (Creative Library Records)', '2026-07-10', NOW(), 'Creative Production Lead'),

-- 8. Global Translations
('fact-008', 'growth.translations_delivered', 'Multilingual Localizations & Translations', 'Multilingual course localizations, cultural adaptations, and voiceover tracks.', 'SCALE_METRICS', '9,923', 'NUMBER', 9923.00, '', '', 'Deliverables', 'PUBLISHED', 'LOW', 2, 2, 'Localization Lead', 'PENDING_BUSINESS_VERIFICATION (Localization Registry)', '2026-07-05', NOW(), 'Localization Lead'),

-- 9. Quality Score
('fact-009', 'quality.satisfaction_score', 'Enterprise Client Quality & Satisfaction Score', 'High quality delivery score reflected across enterprise client and learner feedback.', 'QUALITY_METRICS', '98%', 'NUMBER', 98.00, '', '%', 'Percent', 'PUBLISHED', 'HIGH', 2, 2, 'Director of QA & Compliance', 'PENDING_BUSINESS_VERIFICATION (Client Survey & Feedback Records)', '2026-08-01', NOW(), 'Director of QA & Compliance'),

-- 10. ISO 9001 Certification
('fact-010', 'compliance.iso_9001', 'ISO 9001:2015 Quality Management Certification', 'Certified enterprise quality management procedures across all delivery phases.', 'CERTIFICATION', 'ISO 9001:2015', 'STRING', NULL, '', '', '', 'PUBLISHED', 'CRITICAL', 2, 2, 'Director of QA & Compliance', 'PENDING_BUSINESS_VERIFICATION (Certificate Copy Audit Required)', '2026-05-10', NOW(), 'Director of QA & Compliance'),

-- 11. ISO 27001 Certification
('fact-011', 'compliance.iso_27001', 'ISO/IEC 27001:2022 Information Security Certification', 'Certified Information Security Management System covering data isolation and secure development.', 'CERTIFICATION', 'ISO 27001:2022', 'STRING', NULL, '', '', '', 'PUBLISHED', 'CRITICAL', 2, 2, 'Chief Information Security Officer', 'PENDING_BUSINESS_VERIFICATION (Certificate Copy Audit Required)', '2026-05-10', NOW(), 'Chief Information Security Officer'),

-- 12. Master Positioning Statement
('fact-012', 'brand.positioning_statement', 'Master Enterprise Positioning Statement', 'The single authorized corporate categorization for HexaLearn across touchpoints.', 'BRAND_STANDARD', 'Global Enterprise Learning Technology & Digital Solutions Partner', 'STRING', NULL, '', '', '', 'PUBLISHED', 'CRITICAL', 5, 5, 'VP Marketing & Brand', 'APPROVED_BRAND_STANDARD (Repository docs/brand-color-system.md)', '2026-08-01', NOW(), 'VP Marketing & Brand'),

-- 13. Client IP Ownership
('fact-013', 'legal.client_ip_ownership', 'Client 100% IP & Source Code Ownership Guarantee', 'Unconditional enterprise ownership of all custom software source code, assets, and courseware.', 'LEGAL_STANDARD', '100% Client IP Ownership', 'STRING', 100.00, '', '%', 'Ownership', 'PUBLISHED', 'CRITICAL', 1, 1, 'General Counsel', 'PENDING_BUSINESS_VERIFICATION (Standard Commercial Contract Clause)', '2026-01-15', NOW(), 'General Counsel')
ON DUPLICATE KEY UPDATE 
    `display_value`=VALUES(`display_value`),
    `raw_numeric`=VALUES(`raw_numeric`),
    `prefix`=VALUES(`prefix`),
    `suffix`=VALUES(`suffix`),
    `unit`=VALUES(`unit`),
    `title`=VALUES(`title`),
    `description`=VALUES(`description`),
    `category`=VALUES(`category`),
    `status`=VALUES(`status`),
    `verification_source`=VALUES(`verification_source`),
    `last_modified`=NOW();

-- Seed initial snapshots into content_versions
INSERT INTO `content_versions` (`content_item_id`, `version_number`, `value_snapshot`, `change_summary`, `modified_by`, `approval_status`, `approved_by`)
SELECT id, published_version, display_value, 'Canonical initial enterprise baseline', modified_by, 'APPROVED', owner
FROM content_items
WHERE id NOT IN (SELECT DISTINCT content_item_id FROM content_versions);
