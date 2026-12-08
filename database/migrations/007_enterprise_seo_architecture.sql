-- ==============================================================================
-- HexaLearn Enterprise Governed SEO & Content Bindings Schema — Migration 007
-- Phase 3AY: Centralized Enterprise Admin-Managed SEO Architecture & Full Route Inventory
-- ==============================================================================

CREATE TABLE IF NOT EXISTS `seo_metadata` (
    `id` VARCHAR(64) PRIMARY KEY,
    `page_route` VARCHAR(255) UNIQUE NOT NULL,
    `page_name` VARCHAR(255) NOT NULL,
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

-- Seed Critical Core Routes
INSERT INTO `seo_metadata` (
    `id`, `page_route`, `page_name`, `category`, `meta_title`, `meta_description`, `canonical_url`,
    `robots_directive`, `googlebot_directive`, `og_title`, `og_description`, `og_url`, `og_image_url`,
    `twitter_card`, `twitter_title`, `twitter_description`, `schema_type`, `is_indexable`, `status`, `version`, `modified_by`
) VALUES
-- 1. Homepage
(
    'seo-home', '/', 'Enterprise Homepage', 'CORE',
    'HexaLearn | Learning Technology, Software & Digital Solutions',
    'HexaLearn delivers enterprise learning technology, custom software development, multimedia, and QA solutions for global organizations with 15+ years experience.',
    'https://hexalearn.com/',
    'index, follow', 'index, follow',
    'HexaLearn | Learning Technology, Software & Digital Solutions',
    'Global learning technology and enterprise digital solutions partner. 15+ years of delivering high-consequence digital learning, software engineering, and certified quality.',
    'https://hexalearn.com/',
    'https://hexalearn.com/wp-content/uploads/2022/05/socia_poster.jpg',
    'summary_large_image',
    'HexaLearn | Learning Technology, Software & Digital Solutions',
    'Global learning technology and enterprise digital solutions partner with verified delivery across US, Europe, and Asia.',
    'WebSite', 1, 'PUBLISHED', 1, 'SEO Architect'
),
-- 2. About HexaLearn
(
    'seo-about', '/about-hexalearn', 'About HexaLearn', 'COMPANY',
    'About HexaLearn | Learning, Technology & Digital Solutions',
    'Discover HexaLearn\'s experience, capabilities and approach to delivering learning, technology and digital solutions for organizations worldwide.',
    'https://hexalearn.com/about-hexalearn',
    'index, follow', 'index, follow',
    'About HexaLearn | Learning, Technology & Digital Solutions',
    'Discover HexaLearn\'s experience, capabilities and approach to delivering learning, technology and digital solutions for organizations worldwide.',
    'https://hexalearn.com/about-hexalearn',
    'https://hexalearn.com/wp-content/uploads/2022/05/socia_poster.jpg',
    'summary_large_image',
    'About HexaLearn | Learning, Technology & Digital Solutions',
    'Discover HexaLearn\'s experience, capabilities and approach to delivering learning, technology and digital solutions for organizations worldwide.',
    'WebPage', 1, 'PUBLISHED', 1, 'SEO Architect'
),
-- 3. Why HexaLearn
(
    'seo-why', '/why-hexalearn', 'Why HexaLearn', 'COMPANY',
    'Why HexaLearn | Connected Enterprise Learning & Technology Partner',
    'Discover why Fortune 500 enterprises partner with HexaLearn for zero-friction multi-disciplinary learning design, software platforms, and certified quality.',
    'https://hexalearn.com/why-hexalearn',
    'index, follow', 'index, follow',
    'Why HexaLearn | Connected Enterprise Learning & Technology Partner',
    'Discover why Fortune 500 enterprises partner with HexaLearn for zero-friction multi-disciplinary learning design, software platforms, and certified quality.',
    'https://hexalearn.com/why-hexalearn',
    'https://hexalearn.com/wp-content/uploads/2022/05/socia_poster.jpg',
    'summary_large_image',
    'Why HexaLearn | Connected Enterprise Learning & Technology Partner',
    'Discover why Fortune 500 enterprises partner with HexaLearn.',
    'WebPage', 1, 'PUBLISHED', 1, 'SEO Architect'
),
-- 4. How We Work
(
    'seo-hww', '/company/how-we-work', 'How We Work (Delivery Pods)', 'COMPANY',
    'How We Work | Agile Delivery Squads & Governance | HexaLearn',
    'Explore HexaLearn\'s transparent squad delivery model, combining dedicated instructional architects, full-stack engineers, and ISO quality gates.',
    'https://hexalearn.com/company/how-we-work',
    'index, follow', 'index, follow',
    'How We Work | Agile Delivery Squads & Governance | HexaLearn',
    'Explore HexaLearn\'s transparent squad delivery model, combining dedicated instructional architects, full-stack engineers, and ISO quality gates.',
    'https://hexalearn.com/company/how-we-work',
    'https://hexalearn.com/wp-content/uploads/2022/05/socia_poster.jpg',
    'summary_large_image',
    'How We Work | Agile Delivery Squads & Governance | HexaLearn',
    'Explore HexaLearn\'s transparent squad delivery model.',
    'WebPage', 1, 'PUBLISHED', 1, 'SEO Architect'
),
-- 5. Quality & Security
(
    'seo-qs', '/company/quality-security', 'Quality, Security & Compliance', 'COMPANY',
    'Quality & Security Governance | ISO 9001 & ISO 27001 Certified | HexaLearn',
    'Enterprise data protection, ISO 9001:2015 process excellence, ISO 27001:2022 information security, and WCAG 2.1 AA accessibility governance.',
    'https://hexalearn.com/company/quality-security',
    'index, follow', 'index, follow',
    'Quality & Security Governance | ISO 9001 & ISO 27001 Certified | HexaLearn',
    'Enterprise data protection, ISO 9001:2015 process excellence, ISO 27001:2022 information security, and WCAG 2.1 AA accessibility governance.',
    'https://hexalearn.com/company/quality-security',
    'https://hexalearn.com/wp-content/uploads/2022/05/socia_poster.jpg',
    'summary_large_image',
    'Quality & Security Governance | ISO 9001 & ISO 27001 Certified | HexaLearn',
    'Enterprise data protection, ISO 9001:2015 process excellence, ISO 27001:2022 information security.',
    'WebPage', 1, 'PUBLISHED', 1, 'SEO Architect'
),
-- 6. Global Presence
(
    'seo-gp', '/global-presence', 'Global Client Reach', 'COMPANY',
    'Global Client Reach & Delivery Locations | HexaLearn',
    'Discover HexaLearn\'s global client reach and coordinated delivery pods supporting enterprise partners across North America, Europe, UAE, and APAC.',
    'https://hexalearn.com/global-presence',
    'index, follow', 'index, follow',
    'Global Client Reach & Delivery Locations | HexaLearn',
    'Discover HexaLearn\'s global client reach and coordinated delivery pods supporting enterprise partners across North America, Europe, UAE, and APAC.',
    'https://hexalearn.com/global-presence',
    'https://hexalearn.com/wp-content/uploads/2022/05/socia_poster.jpg',
    'summary_large_image',
    'Global Client Reach & Delivery Locations | HexaLearn',
    'Discover HexaLearn\'s global client reach and coordinated delivery pods.',
    'WebPage', 1, 'PUBLISHED', 1, 'SEO Architect'
),
-- 7. Careers
(
    'seo-careers', '/company/careers', 'Careers & Culture', 'CAREER',
    'Careers at HexaLearn | Join Global Learning & Technology Leaders',
    'Explore career opportunities in instructional design, software engineering, 3D animation, and QA at HexaLearn. Work with Fortune 500 clients.',
    'https://hexalearn.com/company/careers',
    'index, follow', 'index, follow',
    'Careers at HexaLearn | Join Global Learning & Technology Leaders',
    'Explore career opportunities in instructional design, software engineering, 3D animation, and QA at HexaLearn.',
    'https://hexalearn.com/company/careers',
    'https://hexalearn.com/wp-content/uploads/2022/05/socia_poster.jpg',
    'summary_large_image',
    'Careers at HexaLearn | Join Global Learning & Technology Leaders',
    'Explore career opportunities in instructional design, software engineering, 3D animation, and QA at HexaLearn.',
    'WebPage', 1, 'PUBLISHED', 1, 'SEO Architect'
),
-- 8. Case Studies Hub
(
    'seo-cs-hub', '/case-studies', 'Enterprise Case Studies', 'RESOURCE',
    'Enterprise Case Studies & Verified Client Transformations | HexaLearn',
    'Explore verified enterprise case studies detailing measurable ROI, custom LMS architectures, 3D simulations, and workforce capability outcomes.',
    'https://hexalearn.com/case-studies',
    'index, follow', 'index, follow',
    'Enterprise Case Studies & Verified Client Transformations | HexaLearn',
    'Explore verified enterprise case studies detailing measurable ROI, custom LMS architectures, 3D simulations, and workforce capability outcomes.',
    'https://hexalearn.com/case-studies',
    'https://hexalearn.com/wp-content/uploads/2022/05/socia_poster.jpg',
    'summary_large_image',
    'Enterprise Case Studies & Verified Client Transformations | HexaLearn',
    'Explore verified enterprise case studies detailing measurable ROI.',
    'WebPage', 1, 'PUBLISHED', 1, 'SEO Architect'
)
ON DUPLICATE KEY UPDATE 
    `meta_title`=VALUES(`meta_title`),
    `meta_description`=VALUES(`meta_description`),
    `canonical_url`=VALUES(`canonical_url`),
    `og_title`=VALUES(`og_title`),
    `og_description`=VALUES(`og_description`),
    `twitter_title`=VALUES(`twitter_title`),
    `twitter_description`=VALUES(`twitter_description`),
    `status`='PUBLISHED',
    `version`=`version`+1;
