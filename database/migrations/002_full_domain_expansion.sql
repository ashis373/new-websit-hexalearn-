-- ==============================================================================
-- HexaLearn Enterprise Full Domain Persistence Schema Expansion
-- Phase 3U: Full Domain Coverage & Transactional Maturity
-- ==============================================================================

-- 1. Governed Assets Domain
CREATE TABLE IF NOT EXISTS `assets` (
    `id` VARCHAR(64) PRIMARY KEY,
    `name` VARCHAR(255) NOT NULL,
    `category` VARCHAR(64) NOT NULL,
    `file_path` VARCHAR(255) NOT NULL,
    `mime_type` VARCHAR(128) NOT NULL,
    `file_size_bytes` BIGINT NOT NULL,
    `version` INT UNSIGNED DEFAULT 1,
    `status` ENUM('VERIFIED', 'IN_REVIEW', 'EXPIRED', 'ARCHIVED') DEFAULT 'VERIFIED',
    `owner` VARCHAR(128) NOT NULL,
    `last_verified` DATE,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `asset_dependencies` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `asset_id` VARCHAR(64) NOT NULL,
    `page_route` VARCHAR(255) NOT NULL,
    `component_name` VARCHAR(128) NOT NULL,
    FOREIGN KEY (`asset_id`) REFERENCES `assets`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Operations & Review Calendar Domain
CREATE TABLE IF NOT EXISTS `review_schedules` (
    `id` VARCHAR(64) PRIMARY KEY,
    `entity_name` VARCHAR(255) NOT NULL,
    `entity_type` VARCHAR(64) NOT NULL,
    `owner` VARCHAR(128) NOT NULL,
    `due_date` DATE NOT NULL,
    `action_required` TEXT NOT NULL,
    `priority` ENUM('LOW', 'MEDIUM', 'HIGH', 'CRITICAL') DEFAULT 'MEDIUM',
    `status` ENUM('CURRENT', 'DUE_SOON', 'OVERDUE', 'COMPLETED') DEFAULT 'CURRENT',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Commercial Opportunities Domain
CREATE TABLE IF NOT EXISTS `enterprise_opportunities` (
    `id` VARCHAR(64) PRIMARY KEY,
    `name` VARCHAR(255) NOT NULL,
    `account_name` VARCHAR(255) NOT NULL,
    `practice` VARCHAR(128) NOT NULL,
    `industry` VARCHAR(128) NOT NULL,
    `stage` ENUM('QUALIFIED', 'DISCOVERY', 'SOLUTION_DESIGN', 'PROPOSAL', 'NEGOTIATION', 'WON', 'LOST') DEFAULT 'QUALIFIED',
    `estimated_value` VARCHAR(64) NOT NULL,
    `probability` INT DEFAULT 50,
    `expected_close` DATE,
    `owner` VARCHAR(128) NOT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. Release Validation Candidate Records
CREATE TABLE IF NOT EXISTS `release_candidates` (
    `id` VARCHAR(64) PRIMARY KEY,
    `release_tag` VARCHAR(64) NOT NULL,
    `target_environment` ENUM('PRODUCTION', 'STAGING', 'DEVELOPMENT') DEFAULT 'PRODUCTION',
    `created_by` VARCHAR(128) NOT NULL,
    `approval_status` ENUM('APPROVED', 'PENDING', 'REJECTED') DEFAULT 'PENDING',
    `approved_by` VARCHAR(128),
    `validation_score` INT DEFAULT 100,
    `status` ENUM('DEPLOYED', 'READY', 'BLOCKED') DEFAULT 'READY',
    `summary` TEXT,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `release_gate_results` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `release_id` VARCHAR(64) NOT NULL,
    `gate_name` VARCHAR(128) NOT NULL,
    `status` ENUM('PASSED', 'FAILED', 'WARNING') DEFAULT 'PASSED',
    `metrics` VARCHAR(255),
    `details_json` TEXT,
    `checked_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`release_id`) REFERENCES `release_candidates`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
