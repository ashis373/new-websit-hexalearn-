import { describe, it, expect } from 'vitest';
import { 
  checkControlledTerminology, 
  detectMissingOxfordComma, 
  analyzeSentenceCase, 
  checkEmDash,
  checkHeadingTrailingPeriod
} from './utils/domHelpers';
import { ALL_WEBSITE_ROUTES } from './config/pageRegistry';

describe('Global Content Governance & Quality Rules Engine', () => {
  
  describe('Brand Name & Spelling Standards (AGENTS.md & Brand Standard)', () => {
    it('should strictly enforce exact CamelCase "HexaLearn"', () => {
      expect(checkControlledTerminology('Welcome to HexaLearn digital experiences').hasViolation).toBe(false);
      expect(checkControlledTerminology('Welcome to HEXALEARN digital experiences').hasViolation).toBe(false);
      
      const violation1 = checkControlledTerminology('Welcome to Hexalearn digital experiences');
      expect(violation1.hasViolation).toBe(true);
      expect(violation1.violations.some(v => v.ruleId === 'BRAND-NAME-001')).toBe(true);

      const violation2 = checkControlledTerminology('The HEXAlearn team delivers scale');
      expect(violation2.hasViolation).toBe(true);
    });

    it('should enforce exact "eLearning" spelling and ban hyphenated or mis-cased forms', () => {
      expect(checkControlledTerminology('Custom eLearning design and architecture').hasViolation).toBe(false);
      expect(checkControlledTerminology('Custom Elearning design').hasViolation).toBe(true);
      expect(checkControlledTerminology('High impact E-learning modules').hasViolation).toBe(true);
      expect(checkControlledTerminology('Enterprise elearning solutions').hasViolation).toBe(true);
    });

    it('should enforce solid word "Microlearning"', () => {
      expect(checkControlledTerminology('Interactive microlearning modules').hasViolation).toBe(false);
      expect(checkControlledTerminology('Interactive micro-learning modules').hasViolation).toBe(true);
      expect(checkControlledTerminology('Interactive micro learning nuggets').hasViolation).toBe(true);
    });
  });

  describe('Accessibility & HR Terminology Standards (AGENTS.md)', () => {
    it('should strictly enforce "WCAG, ADA, and 508 compliance" reference standard', () => {
      expect(checkControlledTerminology('Engineered for full WCAG, ADA, and 508 compliance across modules').hasViolation).toBe(false);
      
      const v = checkControlledTerminology('Adheres to WCAG 2.1 AA Testing standard');
      expect(v.hasViolation).toBe(true);
      expect(v.violations.some(item => item.ruleId === 'TERM-A11Y-STANDARD-001')).toBe(true);
    });

    it('should ban the "HRIS" acronym and require "HR system" / "HR systems"', () => {
      expect(checkControlledTerminology('Seamless integration with enterprise HR systems and LMS portals').hasViolation).toBe(false);
      
      const v = checkControlledTerminology('Synchronized user data from client HRIS platforms');
      expect(v.hasViolation).toBe(true);
      expect(v.violations.some(item => item.ruleId === 'TERM-HR-SYSTEM-001')).toBe(true);
    });
  });

  describe('Official 5 Service Categories Standard', () => {
    it('should enforce canonical "eLearning & LXD" and ban informal variants', () => {
      expect(checkControlledTerminology('We specialize in eLearning & LXD across corporate systems').hasViolation).toBe(false);
      expect(checkControlledTerminology('Cross-functional teams across eLearning & LXD and software engineering').hasViolation).toBe(false);
      
      const v1 = checkControlledTerminology('Services covering eLearning & experience design, software engineering');
      expect(v1.hasViolation).toBe(true);
      expect(v1.violations.some(item => item.ruleId === 'TERM-SERVICE-ELEARNING-LXD-001' || item.ruleId === 'CROSS-PAGE-SYN-ELEARNING_LXD')).toBe(true);

      const v2 = checkControlledTerminology('Integrated eLearning and experience design capabilities');
      expect(v2.hasViolation).toBe(true);
    });

    it('should enforce canonical "Digital Growth" over "Digital Marketing Services"', () => {
      expect(checkControlledTerminology('Our digital growth capabilities accelerate reach').hasViolation).toBe(false);
      expect(checkControlledTerminology('Capabilities include Digital Growth and SEO').hasViolation).toBe(false);

      const v = checkControlledTerminology('Delivering bespoke digital marketing services for enterprises');
      expect(v.hasViolation).toBe(true);
      expect(v.violations.some(item => item.ruleId === 'TERM-SERVICE-DIGITAL-GROWTH-001' || item.ruleId === 'CROSS-PAGE-SYN-DIGITAL_GROWTH')).toBe(true);
    });

    it('should enforce canonical "Quality Assurance" over "Quality Assurance/Testing"', () => {
      expect(checkControlledTerminology('Our quality assurance framework guarantees standards').hasViolation).toBe(false);
      expect(checkControlledTerminology('Capabilities include Quality Assurance and software engineering').hasViolation).toBe(false);

      const v1 = checkControlledTerminology('Delivered by our Quality Assurance/Testing practice');
      expect(v1.hasViolation).toBe(true);
      expect(v1.violations.some(item => item.ruleId === 'TERM-SERVICE-QA-001' || item.ruleId === 'CROSS-PAGE-SYN-QUALITY_ASSURANCE')).toBe(true);

      const v2 = checkControlledTerminology('Workflows across quality assurance & testing teams');
      expect(v2.hasViolation).toBe(true);
    });

    it('should enforce "Software Engineering" over "Software Engineering & Development"', () => {
      expect(checkControlledTerminology('Our software engineering teams build scalable architectures').hasViolation).toBe(false);

      const v = checkControlledTerminology('Partner with our Software Engineering & Development group');
      expect(v.hasViolation).toBe(true);
      expect(v.violations.some(item => item.ruleId === 'TERM-SERVICE-SOFTWARE-001' || item.ruleId === 'CROSS-PAGE-SYN-SOFTWARE_ENGINEERING')).toBe(true);
    });

    it('should retain capital "LXD" in body copy and sentence usage', () => {
      expect(checkControlledTerminology('We integrate digital growth with eLearning & LXD expertise').hasViolation).toBe(false);

      const v = checkControlledTerminology('We integrate digital growth with eLearning & Lxd expertise');
      expect(v.hasViolation).toBe(true);
      expect(v.violations.some(item => item.ruleId === 'TERM-SERVICE-LXD-CASING-001')).toBe(true);
    });
  });

  describe('Business Fact Drift Detection', () => {
    it('should flag hardcoded variations of canonical facts for governance review', () => {
      expect(checkControlledTerminology('With over 15 years of industry leadership').hasViolation).toBe(true);
      expect(checkControlledTerminology('With 16+ years of industry leadership').hasViolation).toBe(true);
      expect(checkControlledTerminology('Trusted by over 120 clients globally').hasViolation).toBe(true);
      expect(checkControlledTerminology('Trusted by 125+ clients globally').hasViolation).toBe(true);
      expect(checkControlledTerminology('Converted 14,000+ modules for enterprise customers').hasViolation).toBe(true);
      expect(checkControlledTerminology('Delivered 7,500+ projects worldwide').hasViolation).toBe(true);
      expect(checkControlledTerminology('Completed 7,500+ courses converted').hasViolation).toBe(true);
      expect(checkControlledTerminology('Serving enterprise clients across India, North America, EMEA, and APAC').hasViolation).toBe(true);
    });

    it('should accept approved canonical fact expressions', () => {
      expect(checkControlledTerminology('15+ Years of Experience').hasViolation).toBe(false);
      expect(checkControlledTerminology('120+ Enterprise Clients').hasViolation).toBe(false);
      expect(checkControlledTerminology('Global reach:').hasViolation).toBe(false);
    });

    it('should enforce "Global reach" over "Global reached"', () => {
      const v = checkControlledTerminology('Global reached: India → North America');
      expect(v.hasViolation).toBe(true);
      expect(v.violations.some(item => item.ruleId === 'TERM-GLOBAL-REACH-001')).toBe(true);
    });

    it('should not flag legitimate historical case evidence, version numbers, or technical specs', () => {
      // Historical case scope
      expect(checkControlledTerminology('Converted 300+ legacy modules for IKEA retail systems').hasViolation).toBe(false);
      // Technical standards
      expect(checkControlledTerminology('SCORM 1.2 and SCORM 2004 4th Edition compatibility').hasViolation).toBe(false);
      // Delivery architecture stage count
      expect(checkControlledTerminology('Structured 4-stage delivery process: Discover, Architect, Build, and Validate').hasViolation).toBe(false);
      // Calendar year references
      expect(checkControlledTerminology('Founded in 2011 with continuous operations through 2026').hasViolation).toBe(false);
    });
  });

  describe('Unsupported Claims & Superlative Claims Engine', () => {
    it('should flag unverified superiority claims', () => {
      expect(checkControlledTerminology('We are the number one provider of custom learning').hasViolation).toBe(true);
      expect(checkControlledTerminology('Delivering the industry\'s fastest LMS rollout').hasViolation).toBe(true);
      expect(checkControlledTerminology('100% bug-free guarantee on all deliverables').hasViolation).toBe(true);
    });

    it('should flag unverified headcount, datacenter, and certification claims', () => {
      expect(checkControlledTerminology('Backed by 1,000+ engineers worldwide').hasViolation).toBe(true);
      expect(checkControlledTerminology('Operating from 50+ global offices').hasViolation).toBe(true);
      expect(checkControlledTerminology('CMMI Level 5 certified engineering processes').hasViolation).toBe(true);
    });
  });

  describe('Punctuation, Em Dash & Style Governance', () => {
    it('should flag forbidden Em Dash (—)', () => {
      expect(checkEmDash('Enterprise learning solutions—built for scale')).toBe(true);
      expect(checkEmDash('Enterprise learning solutions – built for scale')).toBe(false);
    });

    it('should flag trailing period in headings and subheadings', () => {
      expect(checkHeadingTrailingPeriod('h1', '', 'Enterprise transformation.')).toBe(true);
      expect(checkHeadingTrailingPeriod('h2', 'section-title', 'What we deliver.')).toBe(true);
      expect(checkHeadingTrailingPeriod('h1', '', 'Enterprise transformation')).toBe(false);
      expect(checkHeadingTrailingPeriod('p', '', 'This is a valid body sentence.')).toBe(false);
    });

    it('should enforce Oxford comma in three or more item series', () => {
      expect(detectMissingOxfordComma('eLearning, software and multimedia').isMissing).toBe(true);
      expect(detectMissingOxfordComma('strategy, design, development or testing').isMissing).toBe(true);
      expect(detectMissingOxfordComma('eLearning, software, and multimedia').isMissing).toBe(false);
      expect(detectMissingOxfordComma('design and development').isMissing).toBe(false); // 2-item list passes
    });
  });

  describe('Page Governance Lifecycle Registry', () => {
    it('should have all 79 canonical routes configured with explicit lifecycle states', () => {
      expect(ALL_WEBSITE_ROUTES.length).toBe(79);
      
      const homeRoute = ALL_WEBSITE_ROUTES.find(r => r.path === '/');
      expect(homeRoute?.lifecycleStatus).toBe('APPROVED');

      const whyRoute = ALL_WEBSITE_ROUTES.find(r => r.path === '/why-hexalearn');
      expect(whyRoute?.lifecycleStatus).toBe('CONTENT_QA');

      // Ensure every single route has a valid lifecycleStatus assigned
      for (const route of ALL_WEBSITE_ROUTES) {
        expect(['DEVELOPER_COMPLETE', 'CONTENT_QA', 'DESIGN_QA', 'APPROVED']).toContain(route.lifecycleStatus);
        expect(route.ownerRole).toBeDefined();
      }
    });
  });

});
