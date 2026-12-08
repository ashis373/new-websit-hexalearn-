-- ==============================================================================
-- HexaLearn Enterprise Telemetry & Digital Experience Intelligence Schema
-- Phase 3V: Real First-Party Telemetry & Attribution Pipeline
-- ==============================================================================

-- 1. Anonymous Analytics Sessions Table
CREATE TABLE IF NOT EXISTS `analytics_sessions` (
    `session_id` VARCHAR(64) PRIMARY KEY,
    `anonymous_visitor_id` VARCHAR(64) NOT NULL,
    `entry_route` VARCHAR(255) NOT NULL,
    `referrer` VARCHAR(255) NULL,
    `device_category` VARCHAR(32) DEFAULT 'desktop',
    `started_at` DATETIME NOT NULL,
    `last_activity_at` DATETIME NOT NULL,
    `page_views_count` INT UNSIGNED DEFAULT 1,
    `events_count` INT UNSIGNED DEFAULT 1,
    `has_converted` TINYINT(1) DEFAULT 0,
    `primary_industry` VARCHAR(128) NULL,
    `primary_service` VARCHAR(128) NULL,
    INDEX `idx_visitor` (`anonymous_visitor_id`),
    INDEX `idx_started` (`started_at`),
    INDEX `idx_converted` (`has_converted`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Granular Telemetry Events Table
CREATE TABLE IF NOT EXISTS `analytics_events` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `session_id` VARCHAR(64) NOT NULL,
    `anonymous_visitor_id` VARCHAR(64) NOT NULL,
    `event_name` VARCHAR(64) NOT NULL,
    `event_category` VARCHAR(64) NOT NULL,
    `route` VARCHAR(255) NOT NULL,
    `entity_type` VARCHAR(64) NULL,
    `entity_id` VARCHAR(128) NULL,
    `metadata_json` TEXT NULL,
    `created_at` DATETIME NOT NULL,
    INDEX `idx_session_events` (`session_id`),
    INDEX `idx_event_name` (`event_name`),
    INDEX `idx_created_at` (`created_at`),
    INDEX `idx_entity` (`entity_type`, `entity_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
