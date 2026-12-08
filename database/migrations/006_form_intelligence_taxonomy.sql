-- ==============================================================================
-- HexaLearn Enterprise Digital Experience OS — Migration 006
-- Phase 3AN: Multi-Form Taxonomy, Lead Intelligence & Smart Context Registry
-- ==============================================================================

-- 1. Governed Form Definitions Table
CREATE TABLE IF NOT EXISTS `form_definitions` (
    `id` VARCHAR(64) PRIMARY KEY,
    `form_key` VARCHAR(64) UNIQUE NOT NULL,
    `name` VARCHAR(128) NOT NULL,
    `category` VARCHAR(64) NOT NULL,
    `purpose` TEXT NOT NULL,
    `target_persona` VARCHAR(128) NOT NULL,
    `default_cta` VARCHAR(128) NOT NULL,
    `applicable_routes` TEXT NOT NULL,
    `lead_classification` VARCHAR(64) NOT NULL,
    `status` ENUM('ACTIVE', 'INACTIVE', 'DRAFT') DEFAULT 'ACTIVE',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Populate Canonical 8 Enterprise Form Types
INSERT INTO `form_definitions` (`id`, `form_key`, `name`, `category`, `purpose`, `target_persona`, `default_cta`, `applicable_routes`, `lead_classification`, `status`) VALUES
('form-01', 'GENERAL_INQUIRY', 'General Enterprise Inquiry', 'Engagement', 'For general enterprise visitors exploring HexaLearn without a defined service scope.', 'Cross-Functional Enterprise Lead', 'Start a Conversation', '["/", "/contact", "/company/about", "/about-hexalearn"]', 'INBOUND_GENERAL', 'ACTIVE'),
('form-02', 'STRATEGIC_CONSULTATION', 'Enterprise Strategic Consultation', 'Executive', 'For senior decision-makers evaluating long-term partnership or platform transformation.', 'C-Suite, VP, Director', 'Request an Enterprise Consultation', '["/why-hexalearn", "/about-hexalearn", "/company/about"]', 'ENTERPRISE_STRATEGIC', 'ACTIVE'),
('form-03', 'ELEARNING_INQUIRY', 'eLearning & Learning Technology', 'Practice Specific', 'For organizations evaluating custom courseware, LMS modernizations, or WCAG compliance.', 'Chief Learning Officer, VP of L&D, Training Director', 'Discuss Your Learning Program', '["/services/elearning/*"]', 'PRACTICE_ELEARNING', 'ACTIVE'),
('form-04', 'SOFTWARE_INQUIRY', 'Software & Digital Engineering', 'Practice Specific', 'For custom LMS development, Web applications, API integrations, and cloud architectures.', 'CTO, VP of Engineering, IT Director', 'Scope Your Software Initiative', '["/services/software/*"]', 'PRACTICE_SOFTWARE', 'ACTIVE'),
('form-05', 'SERVICE_SPECIFIC', 'Contextual Service Inquiry', 'Contextual', 'Auto-associates source service context without asking redundant questions.', 'Practice-Specific Buyer', 'Discuss This Capability', '["/services/*"]', 'SERVICE_QUALIFIED', 'ACTIVE'),
('form-06', 'CASE_STUDY_DISCUSSION', 'Case Study & Capability Scoping', 'Proof Based', 'For visitors consuming client case studies seeking similar architectural outcomes.', 'Business & Practice Lead', 'Discuss a Similar Challenge', '["/case-studies/*"]', 'CASE_STUDY_INFLUENCED', 'ACTIVE'),
('form-07', 'PARTNERSHIP_INQUIRY', 'Strategic Partnership & Channel', 'Alliances', 'For technology, OEM, system integrator, or delivery partner inquiries.', 'Alliance Executive, Channel Lead', 'Explore Partnership Opportunities', '["/company/*", "/why-hexalearn"]', 'PARTNERSHIP_ALLIANCE', 'ACTIVE'),
('form-08', 'CAREERS_INQUIRY', 'Talent & Careers Application', 'Recruitment', 'Direct routing for global technical and instructional talent.', 'Job Applicant, Candidate', 'Submit Career Profile', '["/careers", "/company/careers"]', 'CAREER_APPLICATION', 'ACTIVE')
ON DUPLICATE KEY UPDATE `name`=VALUES(`name`), `purpose`=VALUES(`purpose`), `default_cta`=VALUES(`default_cta`);

-- 3. Extend enterprise_leads table to support multi-form taxonomy and smart context
ALTER TABLE `enterprise_leads`
ADD COLUMN IF NOT EXISTS `form_key` VARCHAR(64) NULL AFTER `landing_page`,
ADD COLUMN IF NOT EXISTS `source_route` VARCHAR(255) NULL AFTER `form_key`,
ADD COLUMN IF NOT EXISTS `source_section` VARCHAR(128) NULL AFTER `source_route`,
ADD COLUMN IF NOT EXISTS `case_study_id` VARCHAR(128) NULL AFTER `source_section`,
ADD COLUMN IF NOT EXISTS `lead_type` VARCHAR(64) DEFAULT 'ENTERPRISE_SALES' AFTER `service_intent`,
ADD COLUMN IF NOT EXISTS `session_id` VARCHAR(64) NULL AFTER `case_study_id`,
ADD COLUMN IF NOT EXISTS `anonymous_visitor_id` VARCHAR(64) NULL AFTER `session_id`;
