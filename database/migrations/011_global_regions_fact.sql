-- ==============================================================================
-- HexaLearn Corporate Geographic Reach Fact — Migration 011
-- Safe, Non-Destructive, and Genuinely Idempotent
-- Registers company.global_regions into content_items & content_versions
-- ==============================================================================

-- 1. Insert or update canonical fact company.global_regions
INSERT INTO `content_items` (
    `id`, `key`, `title`, `description`, `category`, `display_value`, `data_type`, `raw_numeric`, `prefix`, `qualifier`, `suffix`, `unit`, `display_override`, `status`, `risk_level`, `version`, `published_version`, `owner`, `verification_source`, `last_verified`, `last_modified`, `modified_by`
) VALUES (
    'fact-021',
    'company.global_regions',
    'Corporate Geographic Reach & Market Coverage',
    'Management-approved geographic regions in which HexaLearn has an established commercial delivery presence and market reach.',
    'CORPORATE_FACT',
    'India, North America, EMEA, and APAC',
    'STRING',
    NULL,
    '',
    '',
    '',
    'Regions',
    NULL,
    'PUBLISHED',
    'HIGH',
    1,
    1,
    'Executive Operations',
    'VERIFIED_CODEBASE (Executive Geographic Delivery Architecture: India, North America, EMEA, APAC)',
    '2026-08-25',
    NOW(),
    'Executive Operations'
)
ON DUPLICATE KEY UPDATE
    `title` = VALUES(`title`),
    `description` = VALUES(`description`),
    `category` = VALUES(`category`),
    `display_value` = VALUES(`display_value`),
    `data_type` = VALUES(`data_type`),
    `unit` = VALUES(`unit`),
    `status` = VALUES(`status`),
    `risk_level` = VALUES(`risk_level`),
    `owner` = VALUES(`owner`),
    `verification_source` = VALUES(`verification_source`),
    `last_verified` = VALUES(`last_verified`),
    `last_modified` = NOW(),
    `modified_by` = VALUES(`modified_by`);

-- 2. Idempotent Version Snapshot Insertion for company.global_regions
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
    'Corporate geographic reach canonical baseline registration', 
    ci.modified_by, 
    'APPROVED', 
    ci.owner
FROM `content_items` ci
WHERE ci.key = 'company.global_regions'
  AND NOT EXISTS (
    SELECT 1 FROM `content_versions` cv 
    WHERE cv.content_item_id = ci.id AND cv.version_number = ci.published_version
);
