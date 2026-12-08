-- ==============================================================================
-- HexaLearn Enterprise Decision Actions & Recommendation Lifecycle Schema
-- Phase 3Z: Executive Decision Workflow & Outcome Measurement
-- ==============================================================================

CREATE TABLE IF NOT EXISTS `executive_action_decisions` (
    `id` VARCHAR(64) PRIMARY KEY,
    `opportunity_id` VARCHAR(64) NOT NULL,
    `title` VARCHAR(255) NOT NULL,
    `industry_slug` VARCHAR(128) NOT NULL,
    `evidence_summary` TEXT NOT NULL,
    `recommended_action` TEXT NOT NULL,
    `decision_status` ENUM('NEW', 'ACCEPTED', 'ASSIGNED', 'IN_PROGRESS', 'COMPLETED', 'DISMISSED') DEFAULT 'NEW',
    `assigned_owner` VARCHAR(128) NULL,
    `assigned_role` VARCHAR(64) NULL,
    `outcome_metric_before` VARCHAR(64) NULL,
    `outcome_metric_after` VARCHAR(64) NULL,
    `outcome_measurement` TEXT NULL,
    `decided_by` VARCHAR(128) NULL,
    `decided_at` DATETIME NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_action_status` (`decision_status`),
    INDEX `idx_action_industry` (`industry_slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed canonical recommendation action for Healthcare
INSERT INTO `executive_action_decisions` (`id`, `opportunity_id`, `title`, `industry_slug`, `evidence_summary`, `recommended_action`, `decision_status`, `assigned_owner`, `assigned_role`, `outcome_metric_before`) VALUES
('act-001', 'opp-hc-01', 'Strengthen Healthcare Accessibility & WCAG Compliance Journey', 'healthcare-life-sciences', '184 Healthcare sessions showed 37 service continuations (+18.0% growth) with 6 qualifying inquiries.', 'Add targeted WCAG 2.1 AA healthcare compliance profile and expand medical device software case studies.', 'ACCEPTED', 'eLearning Practice Lead', 'Practice Director', '3.26% Conversion')
ON DUPLICATE KEY UPDATE `title`=VALUES(`title`);
