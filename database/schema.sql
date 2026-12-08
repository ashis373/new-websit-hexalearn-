-- ==============================================================================
-- HexaLearn Enterprise Digital Experience OS — Core Normalized Database Schema
-- Phase 3R: MySQL / MariaDB Persistence Foundation
-- ==============================================================================

-- 1. Identity & RBAC Domain
CREATE TABLE IF NOT EXISTS `admin_roles` (
    `id` VARCHAR(64) PRIMARY KEY,
    `name` VARCHAR(128) NOT NULL,
    `description` TEXT,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `admin_permissions` (
    `id` VARCHAR(64) PRIMARY KEY,
    `module` VARCHAR(64) NOT NULL,
    `action` VARCHAR(64) NOT NULL,
    `description` TEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `admin_role_permissions` (
    `role_id` VARCHAR(64) NOT NULL,
    `permission_id` VARCHAR(64) NOT NULL,
    PRIMARY KEY (`role_id`, `permission_id`),
    FOREIGN KEY (`role_id`) REFERENCES `admin_roles`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`permission_id`) REFERENCES `admin_permissions`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `admin_users` (
    `id` VARCHAR(64) PRIMARY KEY,
    `name` VARCHAR(128) NOT NULL,
    `email` VARCHAR(128) UNIQUE NOT NULL,
    `password_hash` VARCHAR(255) NOT NULL,
    `role_id` VARCHAR(64) NOT NULL,
    `mfa_status` ENUM('ENFORCED', 'OPTIONAL', 'DISABLED') DEFAULT 'ENFORCED',
    `status` ENUM('ACTIVE', 'SUSPENDED', 'PENDING') DEFAULT 'ACTIVE',
    `last_login` DATETIME NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`role_id`) REFERENCES `admin_roles`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Governed Content Registry & Version Snapshots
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
    `modified_by` VARCHAR(128)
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
    INDEX `idx_content_version` (`content_item_id`, `version_number`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `content_dependencies` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `content_item_id` VARCHAR(64) NOT NULL,
    `page_route` VARCHAR(255) NOT NULL,
    `component_name` VARCHAR(128) NOT NULL,
    `section_name` VARCHAR(128),
    FOREIGN KEY (`content_item_id`) REFERENCES `content_items`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Lead Registry & Journey Timeline
CREATE TABLE IF NOT EXISTS `enterprise_leads` (
    `id` VARCHAR(64) PRIMARY KEY,
    `created_at` DATETIME NOT NULL,
    `contact_name` VARCHAR(128) NOT NULL,
    `contact_email` VARCHAR(128) NOT NULL,
    `company` VARCHAR(128) NOT NULL,
    `job_title` VARCHAR(128),
    `country` VARCHAR(64),
    `industry` VARCHAR(128),
    `company_size` VARCHAR(64),
    `practice_intent` VARCHAR(128),
    `service_intent` VARCHAR(255),
    `initiative` TEXT,
    `source_channel` VARCHAR(128),
    `landing_page` VARCHAR(255),
    `qualification_score` INT DEFAULT 0,
    `priority` ENUM('LOW', 'MEDIUM', 'HIGH', 'PRIORITY') DEFAULT 'MEDIUM',
    `status` ENUM('NEW', 'CONTACTED', 'QUALIFIED', 'OPPORTUNITY', 'PROPOSAL', 'WON', 'LOST') DEFAULT 'NEW',
    `assigned_to` VARCHAR(128),
    `assigned_at` DATETIME
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `lead_journey_events` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `lead_id` VARCHAR(64) NOT NULL,
    `timestamp_label` VARCHAR(64) NOT NULL,
    `event_name` VARCHAR(128) NOT NULL,
    `details` TEXT NOT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`lead_id`) REFERENCES `enterprise_leads`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. Immutable Audit Trail & Security Events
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
    `status` ENUM('SUCCESS', 'WARNING', 'FAILURE') DEFAULT 'SUCCESS'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. Seed Core Seed Facts (Phase 3R Seed Population)
INSERT INTO `admin_roles` (`id`, `name`, `description`) VALUES
('SUPER_ADMIN', 'Super Administrator', 'Complete control across all governance and production release gates.'),
('EXECUTIVE_ADMIN', 'Executive Administrator', 'Authorized to approve change diffs and deploy releases.'),
('CONTENT_MANAGER', 'Content Manager', 'Permitted to create drafts and submit changes for review.'),
('QA_RELEASE_MANAGER', 'QA & Release Manager', 'Authorizes pre-flight validation gates.'),
('AUDITOR_VIEWER', 'Auditor / Viewer', 'Strict read-only audit visibility.')
ON DUPLICATE KEY UPDATE `name`=VALUES(`name`);

INSERT INTO `content_items` (`id`, `key`, `title`, `description`, `category`, `display_value`, `status`, `risk_level`, `version`, `published_version`, `owner`, `verification_source`, `last_verified`, `last_modified`, `modified_by`) VALUES
('fact-001', 'company.experience_years', 'Years of Heritage & Transformation Experience', 'Years of market leadership and learning solution engineering.', 'CORPORATE_FACT', '15+', 'PUBLISHED', 'HIGH', 4, 4, 'Executive Leadership Board', 'PENDING_BUSINESS_VERIFICATION (Corporate Heritage Documentation)', '2026-08-01', '2026-08-20 12:00:00', 'Executive Leadership Board'),
('fact-002', 'company.enterprise_clients', 'Global Enterprise Clients Served', 'Enterprise organizations actively served globally.', 'CORPORATE_FACT', '120+', 'PUBLISHED', 'HIGH', 4, 4, 'Global Business Development Lead', 'PENDING_BUSINESS_VERIFICATION (Commercial Client Registry)', '2026-08-15', '2026-08-20 14:30:00', 'Global Business Development Lead')
ON DUPLICATE KEY UPDATE `display_value`=VALUES(`display_value`);
