-- ==============================================================================
-- HexaLearn Enterprise Governed SEO & Content Bindings Schema
-- Phase 3AA: Content, SEO & Publishing Architecture
-- ==============================================================================

CREATE TABLE IF NOT EXISTS `seo_metadata` (
    `id` VARCHAR(64) PRIMARY KEY,
    `page_route` VARCHAR(255) UNIQUE NOT NULL,
    `page_name` VARCHAR(255) NOT NULL DEFAULT 'Enterprise Page',
    `category` VARCHAR(64) DEFAULT 'CORE',
    `meta_title` VARCHAR(255) NOT NULL,
    `meta_description` TEXT NOT NULL,
    `canonical_url` VARCHAR(255) NOT NULL,
    `robots_directive` VARCHAR(64) DEFAULT 'index, follow',
    `googlebot_directive` VARCHAR(64) DEFAULT 'index, follow',
    `og_title` VARCHAR(255) NULL,
    `og_description` TEXT NULL,
    `og_url` VARCHAR(255) NULL,
    `og_image_url` VARCHAR(255) DEFAULT 'https://hexalearn.com/wp-content/uploads/2022/05/socia_poster.jpg',
    `og_image_alt` VARCHAR(255) DEFAULT 'HexaLearn Enterprise Learning Technology & Digital Solutions',
    `twitter_card` VARCHAR(64) DEFAULT 'summary_large_image',
    `twitter_title` VARCHAR(255) NULL,
    `twitter_description` TEXT NULL,
    `twitter_image_url` VARCHAR(255) DEFAULT 'https://hexalearn.com/wp-content/uploads/2022/05/socia_poster.jpg',
    `twitter_image_alt` VARCHAR(255) DEFAULT 'HexaLearn Enterprise Learning Technology',
    `schema_type` VARCHAR(64) DEFAULT 'WebPage',
    `schema_json` LONGTEXT NULL,
    `is_indexable` TINYINT(1) DEFAULT 1,
    `seo_health_score` INT DEFAULT 100,
    `status` ENUM('PUBLISHED', 'IN_REVIEW', 'DRAFT') DEFAULT 'PUBLISHED',
    `version` INT UNSIGNED DEFAULT 1,
    `last_modified` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `modified_by` VARCHAR(128) DEFAULT 'System Seed',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `page_content_bindings` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `page_route` VARCHAR(255) NOT NULL,
    `content_item_id` VARCHAR(64) NOT NULL,
    `binding_key` VARCHAR(128) NOT NULL,
    FOREIGN KEY (`content_item_id`) REFERENCES `content_items`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed Healthcare SEO Metadata
INSERT INTO `seo_metadata` (`id`, `page_route`, `meta_title`, `meta_description`, `canonical_url`, `seo_health_score`, `status`, `version`, `last_modified`, `modified_by`) VALUES
('seo-hc-01', '/industries/healthcare-life-sciences', 'Healthcare & Life Sciences Learning Technology | HexaLearn', 'Accelerate medical compliance, clinical onboarding, and WCAG 2.1 AA accessible healthcare digital learning architectures.', 'https://hexalearn.com/industries/healthcare-life-sciences', 96, 'PUBLISHED', 4, NOW(), 'SEO Manager')
ON DUPLICATE KEY UPDATE `meta_title`=VALUES(`meta_title`);
