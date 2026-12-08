-- ==============================================================================
-- HexaLearn Enterprise Digital Experience OS — Migration 009: Testimonials Foundation
-- Stage 1: Governed Testimonials Persistence, Metrics & Service/Industry Mapping
-- Safe, Idempotent, and Non-Destructive
-- ==============================================================================

-- 1. Create testimonials table
CREATE TABLE IF NOT EXISTS `testimonials` (
    `id` VARCHAR(64) PRIMARY KEY,
    `client_name` VARCHAR(128) NOT NULL,
    `role_title` VARCHAR(128) NULL,
    `company_name` VARCHAR(128) NULL,
    `company_industry` VARCHAR(128) NOT NULL,
    `country` VARCHAR(64) NULL,
    `quote_text` TEXT NOT NULL,
    `display_order` INT NOT NULL DEFAULT 0,
    `status` ENUM('PUBLISHED', 'IN_REVIEW', 'DRAFT', 'ARCHIVED') NOT NULL DEFAULT 'PUBLISHED',
    `results_json` JSON NOT NULL,
    `version` INT UNSIGNED NOT NULL DEFAULT 1,
    `published_version` INT UNSIGNED NOT NULL DEFAULT 1,
    `modified_by` VARCHAR(128) NOT NULL DEFAULT 'System Seed',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_testimonial_status` (`status`),
    INDEX `idx_testimonial_order` (`display_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Create service & industry relationship mapping tables for cross-domain reuse
CREATE TABLE IF NOT EXISTS `testimonial_service_mappings` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `testimonial_id` VARCHAR(64) NOT NULL,
    `service_id` VARCHAR(64) NOT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`testimonial_id`) REFERENCES `testimonials`(`id`) ON DELETE CASCADE,
    UNIQUE KEY `uk_test_service` (`testimonial_id`, `service_id`),
    INDEX `idx_mapping_service` (`service_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `testimonial_industry_mappings` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `testimonial_id` VARCHAR(64) NOT NULL,
    `industry_id` VARCHAR(64) NOT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`testimonial_id`) REFERENCES `testimonials`(`id`) ON DELETE CASCADE,
    UNIQUE KEY `uk_test_industry` (`testimonial_id`, `industry_id`),
    INDEX `idx_mapping_industry` (`industry_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Seed the exact six canonical testimonials from src/data/content.ts (Idempotent)
INSERT INTO `testimonials` (
    `id`, 
    `client_name`, 
    `role_title`, 
    `company_name`, 
    `company_industry`, 
    `country`, 
    `quote_text`, 
    `display_order`, 
    `status`, 
    `results_json`, 
    `version`, 
    `published_version`, 
    `modified_by`
) VALUES
(
    'test-01-partner',
    'Client Partner',
    'Learning & Development Manager',
    'Global Training Solutions',
    'Global Training Solutions',
    'United States',
    'I am very happy with the work you all have done! Thank you from the bottom of my heart. You''ve all been incredibly supportive and understanding during our time of need. Rest assured, we have more modules planned, and we''ll definitely return to you for those.',
    1,
    'PUBLISHED',
    JSON_ARRAY(
        JSON_OBJECT('metric', '10+', 'metricLabel', 'MODULES DELIVERED', 'desc', 'They helped us complete key modules during a challenging phase.'),
        JSON_OBJECT('metric', '100%', 'metricLabel', 'ON-TIME DELIVERY', 'desc', 'Despite constraints, timelines were never missed.'),
        JSON_OBJECT('metric', '5,000+', 'metricLabel', 'LEARNERS IMPACTED', 'desc', 'The programs delivered have positively impacted over 5,000 learners.'),
        JSON_OBJECT('metric', 'Ongoing', 'metricLabel', 'PARTNERSHIP', 'desc', 'We''re already planning the next phase with them.')
    ),
    1,
    1,
    'System Seed'
),
(
    'test-02-business-owner',
    'Business Owner',
    'Founder & CEO',
    'Technology Solutions Company',
    'Technology Solutions Company',
    'United States',
    'HexaLearn is a unique company that can provide a complete solution from creative design to software technology. It has certainly made a difference for my company and I would recommend this partnership to everyone.',
    2,
    'PUBLISHED',
    JSON_ARRAY(
        JSON_OBJECT('metric', '20+', 'metricLabel', 'DIGITAL SOLUTIONS DELIVERED', 'desc', 'Delivered 20+ web and learning solutions across diverse industries.'),
        JSON_OBJECT('metric', 'End-to-End', 'metricLabel', 'DESIGN → TECH DELIVERY', 'desc', 'From UI/UX to development, everything was handled seamlessly.'),
        JSON_OBJECT('metric', '2x', 'metricLabel', 'FASTER GO-LIVE', 'desc', 'Integrated delivery approach helped us go live twice as fast.'),
        JSON_OBJECT('metric', '100%', 'metricLabel', 'CLIENT SATISFACTION', 'desc', 'Consistent quality and experience have earned complete trust.')
    ),
    1,
    1,
    'System Seed'
),
(
    'test-03-program-manager',
    'Program Manager',
    'eLearning & Development',
    'Corporate Training Firm',
    'Corporate Training Firm',
    'United States',
    'HexaLearn delivers! Even for small projects, they put processes in place so that schedules are on time, budgets are in check, and quality is assured. I''ve worked with the CEO of HexaLearn and other members of his team for many years, and they consistently provide innovative eLearning solutions with great skill and professionalism.',
    3,
    'PUBLISHED',
    JSON_ARRAY(
        JSON_OBJECT('metric', '95%', 'metricLabel', 'ON-TIME DELIVERY', 'desc', 'Their processes ensure schedules are always met.'),
        JSON_OBJECT('metric', 'Zero', 'metricLabel', 'BUDGET OVERRUNS', 'desc', 'They maintain transparency and keep projects within scope.'),
        JSON_OBJECT('metric', '15+', 'metricLabel', 'PROJECTS DELIVERED', 'desc', 'Successfully delivered 15+ projects together over the years.'),
        JSON_OBJECT('metric', '98%', 'metricLabel', 'QUALITY SCORE', 'desc', 'High quality delivery reflected in client and learner feedback.')
    ),
    1,
    1,
    'System Seed'
),
(
    'test-04-head-strategy',
    'Head of Strategy',
    'Strategy & Innovation',
    'Enterprise Company',
    'Enterprise Company',
    'United States',
    'In today''s marketplace where the term ''conversation'' can and does mean a better match of customers'' needs and wants with companies'' products and services, emerging technologies are helping humanise the point of contact and harnessing the force of the collective. Tools need to be grounded to yield desired result. HexaLearn takes a consultative approach and when working with their team, we felt as part of our team working collectively on the needs. We endure this relationship and recommend HexaLearn''s team to anyone.',
    4,
    'PUBLISHED',
    JSON_ARRAY(
        JSON_OBJECT('metric', 'Embedded', 'metricLabel', 'TEAM MODEL', 'desc', 'Working with them feels like working with our internal team.'),
        JSON_OBJECT('metric', '30%', 'metricLabel', 'FASTER DECISION CYCLES', 'desc', 'Their consultative approach reduced back-and-forth significantly.'),
        JSON_OBJECT('metric', 'Improved', 'metricLabel', 'SOLUTION FIT', 'desc', 'They focus on outcomes, not just deliverables.'),
        JSON_OBJECT('metric', 'Long-Term', 'metricLabel', 'RELATIONSHIP', 'desc', 'A relationship built on trust, alignment, and shared success.')
    ),
    1,
    1,
    'System Seed'
),
(
    'test-05-founder-dms',
    'Founder',
    'Auto Dealer Management',
    'Startup Company',
    'Startup Company',
    'United States',
    'As a new company, we relied heavily on HexaLearn to develop our new corporate website and to create the user interface designs that became the basis for our new auto dealer management software (DMS). Their team was creative, reliable, and cost-effective - all of the things that we needed. I definitely recommend that any company with similar requirements consider working with HexaLearn.',
    5,
    'PUBLISHED',
    JSON_ARRAY(
        JSON_OBJECT('metric', 'Website + DMS UI', 'metricLabel', 'DELIVERED', 'desc', 'Complete website and product UI delivered from scratch.'),
        JSON_OBJECT('metric', '40%', 'metricLabel', 'FASTER TIME-TO-MARKET', 'desc', 'We launched 40% faster than our original estimate.'),
        JSON_OBJECT('metric', '20–30%', 'metricLabel', 'COST SAVINGS', 'desc', 'Cost-effective execution saved 20–30% compared to other alternatives.'),
        JSON_OBJECT('metric', 'Scalable', 'metricLabel', 'FOUNDATION', 'desc', 'The digital foundation is scalable and future-ready.')
    ),
    1,
    1,
    'System Seed'
),
(
    'test-06-operations-head',
    'Operations Head',
    'Education & Training',
    'Institute',
    'Institute',
    'United States',
    'Hexalearn delivers. Period. They''ve got the expertise, they''re transparent about costs, and they meet their deadlines. When our site and LMS needed fixes, they handled it. No fluff, no hassle. I''d recommend them without a second thought.',
    6,
    'PUBLISHED',
    JSON_ARRAY(
        JSON_OBJECT('metric', '< 24 hrs', 'metricLabel', 'ISSUE RESOLUTION', 'desc', 'Critical issues were resolved within 24 hours on average.'),
        JSON_OBJECT('metric', '100%', 'metricLabel', 'DEADLINE ADHERENCE', 'desc', 'They consistently meet deadlines without follow-ups.'),
        JSON_OBJECT('metric', 'Full', 'metricLabel', 'COST TRANSPARENCY', 'desc', 'Clear estimates, no hidden costs, complete visibility.'),
        JSON_OBJECT('metric', 'Reliable', 'metricLabel', 'SUPPORT', 'desc', 'Quick, responsive, and dependable support when it matters most.')
    ),
    1,
    1,
    'System Seed'
)
ON DUPLICATE KEY UPDATE
    `quote_text` = VALUES(`quote_text`),
    `client_name` = VALUES(`client_name`),
    `role_title` = VALUES(`role_title`),
    `company_industry` = VALUES(`company_industry`),
    `results_json` = VALUES(`results_json`),
    `display_order` = VALUES(`display_order`);

-- 4. Initial service and industry relationships for cross-linking
INSERT INTO `testimonial_service_mappings` (`testimonial_id`, `service_id`) VALUES
('test-01-partner', 'elearning'),
('test-02-business-owner', 'software'),
('test-02-business-owner', 'multimedia'),
('test-03-program-manager', 'elearning'),
('test-03-program-manager', 'qa-testing'),
('test-04-head-strategy', 'software'),
('test-04-head-strategy', 'elearning'),
('test-05-founder-dms', 'software'),
('test-05-founder-dms', 'multimedia'),
('test-06-operations-head', 'software'),
('test-06-operations-head', 'elearning')
ON DUPLICATE KEY UPDATE `service_id` = VALUES(`service_id`);

INSERT INTO `testimonial_industry_mappings` (`testimonial_id`, `industry_id`) VALUES
('test-01-partner', 'publishing-edtech'),
('test-02-business-owner', 'information-technology'),
('test-03-program-manager', 'publishing-edtech'),
('test-04-head-strategy', 'information-technology'),
('test-05-founder-dms', 'automotive-manufacturing'),
('test-06-operations-head', 'publishing-edtech')
ON DUPLICATE KEY UPDATE `industry_id` = VALUES(`industry_id`);
