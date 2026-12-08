import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
  Layers,
  Globe2,
  CheckCheck,
  Compass,
  Boxes,
  GitBranch,
  FileQuestion,
  Rocket,
  FileText,
  MonitorPlay,
  CheckSquare,
  PlaySquare,
  Activity,
  Eye,
  Terminal,
  Palette,
  Target,
  HelpCircle,
  RefreshCw,
  Database,
  Sparkles,
  GraduationCap,
  Workflow,
  BarChart3,
  Accessibility
} from 'lucide-react';
import { useBusinessFact, useFactFormatter } from '../../services/businessFacts';
import { getAppUrl } from '../../services/urlHelper';

import { CustomElearningHeroGraphic } from '../../services/elearning/components/CustomElearningHeroGraphic';
import { ScenarioBasedHeroGraphic } from '../../services/elearning/components/ScenarioBasedHeroGraphic';
import { LxdHeroGraphic } from '../../services/elearning/components/LxdHeroGraphic';
import { BlendedLearningHeroGraphic } from '../../services/elearning/components/BlendedLearningHeroGraphic';
import { MicrolearningHeroGraphic } from '../../services/elearning/components/MicrolearningHeroGraphic';
import { GamifiedLearningHeroGraphic } from '../../services/elearning/components/GamifiedLearningHeroGraphic';
import { ThreeSixtyHeroGraphic } from '../../services/elearning/components/ThreeSixtyHeroGraphic';
import { ScormXapiHeroGraphic } from '../../services/elearning/components/ScormXapiHeroGraphic';
import { AiAssistedHeroGraphic } from '../../services/elearning/components/AiAssistedHeroGraphic';
import { CourseRebrandingHeroGraphic } from '../../services/elearning/components/CourseRebrandingHeroGraphic';
import { LocalizationHeroGraphic } from '../../services/elearning/components/LocalizationHeroGraphic';
import { LmsIntegrationHeroGraphic } from '../../services/elearning/components/LmsIntegrationHeroGraphic';
import { AccessibilityHeroGraphic } from '../../services/elearning/components/AccessibilityHeroGraphic';
import { ContentModernizationHeroGraphic } from '../../services/elearning/components/ContentModernizationHeroGraphic';
import { BlendedLearningLifecycleSection } from '../../services/elearning/components/BlendedLearningLifecycleSection';
import { LxdExperienceDesignSection } from '../../services/elearning/components/LxdExperienceDesignSection';
import { MicrolearningSection } from '../../services/elearning/components/MicrolearningSection';
import { ContentModernizationPipelineSection } from '../../services/elearning/components/ContentModernizationPipelineSection';
import { SoftwareHeroArchitecture } from '../../services/software/components/SoftwareHeroArchitecture';
import { SoftwareHeroEcosystem } from '../../services/software/components/SoftwareHeroEcosystem';
import { SoftwarePipelineVisualizer } from '../../services/software/components/SoftwarePipelineVisualizer';
import {
  MultimediaDesignHeroGraphic,
  MultimediaMotionHeroGraphic,
  MultimediaVideoHeroGraphic
} from '../../services/multimedia/components';
import { EnterpriseSeoHeroGraphic } from '../../services/digital-marketing/components/enterprise-seo/EnterpriseSeoHeroGraphic';
import { AiSearchGeoHeroGraphic } from '../../services/digital-marketing/components/ai-search-geo/AiSearchGeoHeroGraphic';
import { ContentStrategyHeroGraphic } from '../../services/digital-marketing/components/content-strategy/ContentStrategyHeroGraphic';
import { PaidSearchHeroGraphic } from '../../services/digital-marketing/components/paid-search/PaidSearchHeroGraphic';
import { SocialMarketingHeroGraphic } from '../../services/digital-marketing/components/social-marketing/SocialMarketingHeroGraphic';
import { MarketingAutomationHeroGraphic } from '../../services/digital-marketing/components/automation/MarketingAutomationHeroGraphic';
import { CroHeroGraphic } from '../../services/digital-marketing/components/cro/CroHeroGraphic';

export interface ServicePageData {
  slug?: string;
  title: string;
  heroHeading?: string;
  heroSubheading?: string;
  heroSubheadingStyle?: React.CSSProperties;
  faqHeading?: string;
  faqDescription?: string;
  faqBadge?: string;
  hideFaqReadyToScope?: boolean;
  category: string;
  tagline: string;
  heroDescription: string;
  heroVisual?: React.ReactNode;
  heroVariant?: 'authority' | 'light';
  businessProblem: {
    heading: string;
    description: string;
    painPoints: string[];
  };
  whatWeProvide: {
    heading: string;
    description: string;
    offerings: {
      title: string;
      desc: string;
      deliverables: string[];
      milestone?: string;
      milestoneChip?: string;
    }[];
  };
  processSteps: {
    step: string;
    title: string;
    description: string;
    deliverable?: string;
  }[];
  standardsAndTech: {
    standards: string[];
    platforms: string[];
  };
  useCases: {
    sector: string;
    scenario: string;
    impact: string;
  }[];
  relatedServices: {
    name: string;
    slug: string;
    category: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

interface ServicePageTemplateProps {
  data: ServicePageData;
  onOpenConsultation: (topic: string) => void;
  onNavigate?: (route: string) => void;
  heroVisual?: React.ReactNode;
  heroVariant?: 'authority' | 'light';
}

const PILOT_HERO_VISUALS: Record<string, React.ReactNode> = {
  // eLearning Practice Visuals (Custom eLearning with 4-card metric stack)
  'custom-elearning': <CustomElearningHeroGraphic key="custom-elearning-hero" />,
  'scenario-based': <ScenarioBasedHeroGraphic />,
  'learning-experience-design': <LxdHeroGraphic />,
  'blended-learning': <BlendedLearningHeroGraphic />,
  'microlearning': <MicrolearningHeroGraphic />,
  'gamified-learning': <GamifiedLearningHeroGraphic />,
  '360-degree': <ThreeSixtyHeroGraphic />,
  'scorm-xapi': <ScormXapiHeroGraphic />,
  'ai-assisted': <AiAssistedHeroGraphic />,
  'course-rebranding': <CourseRebrandingHeroGraphic />,
  'localization': <LocalizationHeroGraphic />,
  'lms-integration': <LmsIntegrationHeroGraphic />,
  'accessibility': <AccessibilityHeroGraphic />,
  'content-conversion': <ContentModernizationHeroGraphic />,

  // Software Engineering Practice Visuals
  'enterprise-applications': <SoftwareHeroArchitecture />,
  'saas-development': <SoftwareHeroEcosystem />,
  'learning-technology': <SoftwareHeroArchitecture />,
  'lms-development': <SoftwareHeroEcosystem />,
  'moodle': <SoftwareHeroArchitecture />,
  'authoring-tools': <SoftwareHeroEcosystem />,
  'ai-applications': <SoftwareHeroArchitecture />,
  'mobile-apps': <SoftwareHeroEcosystem />,
  'apis': <SoftwareHeroArchitecture />,
  'aws-cloud': <SoftwareHeroEcosystem />,
  'modernization': <SoftwarePipelineVisualizer />,

  // Multimedia & Creative Practice Visuals
  'graphic-design': <MultimediaDesignHeroGraphic />,
  'brand-identity': <MultimediaDesignHeroGraphic />,
  'ui-ux': <MultimediaDesignHeroGraphic />,
  'elearning-media': <MultimediaMotionHeroGraphic />,
  'motion-graphics': <MultimediaMotionHeroGraphic />,
  'explainer-videos': <MultimediaMotionHeroGraphic />,
  '2d-animation': <MultimediaMotionHeroGraphic />,
  '3d-animation': <MultimediaVideoHeroGraphic />,
  'corporate-video': <MultimediaVideoHeroGraphic />,
  'ai-video': <MultimediaVideoHeroGraphic />,
  'post-production': <MultimediaVideoHeroGraphic />,

  // Digital Marketing & Growth Practice Visuals
  'enterprise-seo': <EnterpriseSeoHeroGraphic />,
  'ai-search-geo': <AiSearchGeoHeroGraphic />,
  'content-strategy': <ContentStrategyHeroGraphic />,
  'paid-search': <PaidSearchHeroGraphic />,
  'social-marketing': <SocialMarketingHeroGraphic />,
  'automation': <MarketingAutomationHeroGraphic />,
  'cro': <CroHeroGraphic />
};

const getRelatedServiceIcon = (name: string) => {
  const lower = name.toLowerCase();
  if (lower.includes('lxd') || lower.includes('experience design') || lower.includes('instructional')) {
    return <GraduationCap size={18} color="var(--brand-blue-600)" />;
  }
  if (lower.includes('scenario') || lower.includes('simulation')) {
    return <Workflow size={18} color="var(--brand-blue-600)" />;
  }
  if (lower.includes('gamifi')) {
    return <Target size={18} color="var(--brand-blue-600)" />;
  }
  if (lower.includes('blended')) {
    return <GitBranch size={18} color="var(--brand-blue-600)" />;
  }
  if (lower.includes('microlearning') || lower.includes('bite-sized')) {
    return <Rocket size={18} color="var(--brand-blue-600)" />;
  }
  if (lower.includes('custom') || lower.includes('courseware') || lower.includes('course')) {
    return <Boxes size={18} color="var(--brand-blue-600)" />;
  }
  if (lower.includes('ai') || lower.includes('bot') || lower.includes('authoring')) {
    return <Target size={18} color="var(--brand-blue-600)" />;
  }
  if (lower.includes('rebrand') || lower.includes('restyl') || lower.includes('moderniz') || lower.includes('conversion') || lower.includes('flash')) {
    return <RefreshCw size={18} color="var(--brand-blue-600)" />;
  }
  if (lower.includes('lms')) {
    return <Database size={18} color="var(--brand-blue-600)" />;
  }
  if (lower.includes('scorm') || lower.includes('xapi') || lower.includes('telemetry') || lower.includes('analytics')) {
    return <BarChart3 size={18} color="var(--brand-blue-600)" />;
  }
  if (lower.includes('access') || lower.includes('wcag') || lower.includes('508') || lower.includes('compliance')) {
    return <Activity size={18} color="var(--brand-blue-600)" />;
  }
  if (lower.includes('software') || lower.includes('app') || lower.includes('cloud') || lower.includes('api')) {
    return <Terminal size={18} color="var(--brand-blue-600)" />;
  }
  if (lower.includes('qa') || lower.includes('test') || lower.includes('quality')) {
    return <CheckCheck size={18} color="var(--brand-blue-600)" />;
  }
  if (lower.includes('creative') || lower.includes('video') || lower.includes('motion') || lower.includes('media')) {
    return <Palette size={18} color="var(--brand-blue-600)" />;
  }
  if (lower.includes('localiz') || lower.includes('translat')) {
    return <Globe2 size={18} color="var(--brand-blue-600)" />;
  }
  return <Layers size={18} color="var(--brand-blue-600)" />;
};

const getOfferingIcon = (idx: number) => {
  switch (idx % 3) {
    case 0:
      return <FileText size={18} color="var(--brand-blue-600)" />;
    case 1:
      return <MonitorPlay size={18} color="#009799" />;
    case 2:
      return <CheckSquare size={18} color="#2e7d32" />;
    default:
      return <Layers size={18} color="var(--brand-blue-600)" />;
  }
};

const LIFECYCLE_PHASE_CONFIGS = [
  {
    gradient: 'linear-gradient(90deg, #004593, #0284c7)',
    iconColor: '#004593',
    iconBg: 'rgba(0, 69, 147, 0.08)',
    iconBorder: 'rgba(0, 69, 147, 0.18)',
    badgeBg: 'rgba(0, 69, 147, 0.08)',
    badgeColor: '#004593',
    stageLabel: 'Discovery & design',
    checkColor: '#004593',
    checkBg: 'rgba(0, 69, 147, 0.1)',
    milestone: 'Instructional blueprint sign-off'
  },
  {
    gradient: 'linear-gradient(90deg, #00D2D4, #004593)',
    iconColor: '#009799',
    iconBg: 'rgba(0, 210, 212, 0.1)',
    iconBorder: 'rgba(0, 210, 212, 0.3)',
    badgeBg: 'rgba(0, 210, 212, 0.12)',
    badgeColor: '#007577',
    stageLabel: 'Interactive engineering',
    checkColor: '#009799',
    checkBg: 'rgba(0, 210, 212, 0.15)',
    milestone: 'Responsive HTML5 & media sign-off'
  },
  {
    gradient: 'linear-gradient(90deg, #67C84A, #10b981)',
    iconColor: '#2e7d32',
    iconBg: 'rgba(103, 200, 74, 0.1)',
    iconBorder: 'rgba(103, 200, 74, 0.3)',
    badgeBg: 'rgba(103, 200, 74, 0.12)',
    badgeColor: '#2e7d32',
    stageLabel: 'Validation & packaging',
    checkColor: '#2e7d32',
    checkBg: 'rgba(103, 200, 74, 0.15)',
    milestone: 'SCORM/xAPI/WCAG sandbox verified'
  }
];

const SOFTWARE_LIFECYCLE_CONFIGS = [
  {
    gradient: 'linear-gradient(90deg, #004593, #0284c7)',
    iconColor: '#004593',
    iconBg: 'rgba(0, 69, 147, 0.08)',
    iconBorder: 'rgba(0, 69, 147, 0.18)',
    badgeBg: 'rgba(0, 69, 147, 0.08)',
    badgeColor: '#004593',
    stageLabel: 'Architecture & RFC',
    checkColor: '#004593',
    checkBg: 'rgba(0, 69, 147, 0.1)',
    milestone: 'Architecture & API contract sign-off'
  },
  {
    gradient: 'linear-gradient(90deg, #00D2D4, #004593)',
    iconColor: '#009799',
    iconBg: 'rgba(0, 210, 212, 0.1)',
    iconBorder: 'rgba(0, 210, 212, 0.3)',
    badgeBg: 'rgba(0, 210, 212, 0.12)',
    badgeColor: '#007577',
    stageLabel: 'Agile pod engineering',
    checkColor: '#009799',
    checkBg: 'rgba(0, 210, 212, 0.15)',
    milestone: 'Type-safe build & CI/CD deployment'
  },
  {
    gradient: 'linear-gradient(90deg, #67C84A, #10b981)',
    iconColor: '#2e7d32',
    iconBg: 'rgba(103, 200, 74, 0.1)',
    iconBorder: 'rgba(103, 200, 74, 0.3)',
    badgeBg: 'rgba(103, 200, 74, 0.12)',
    badgeColor: '#2e7d32',
    stageLabel: 'Cloud QA & ISO verification',
    checkColor: '#2e7d32',
    checkBg: 'rgba(103, 200, 74, 0.15)',
    milestone: 'OWASP & ISO/IEC 27001:2022 verified'
  }
];

/**
 * Normalizes service titles for inline narrative prose while strictly preserving acronyms and brand casing.
 */
const formatInlineServiceTitle = (title: string): string => {
  if (!title) return 'our core services';
  let formatted = title.toLowerCase();
  formatted = formatted
    .replace(/\b(learning experience design)\b/gi, 'Learning Experience Design')
    .replace(/\b(lxd)\b/gi, 'LXD')
    .replace(/\b(elearning)\b/gi, 'eLearning')
    .replace(/\b(lms)\b/gi, 'LMS')
    .replace(/\b(crm)\b/gi, 'CRM')
    .replace(/\b(apis?)\b/gi, (m) => m.toUpperCase())
    .replace(/\b(qa)\b/gi, 'QA')
    .replace(/\b(saas)\b/gi, 'SaaS')
    .replace(/\b(ai)\b/gi, 'AI')
    .replace(/\b(flash)\b/gi, 'Flash')
    .replace(/\b(html5?)\b/gi, (m) => m.toUpperCase())
    .replace(/\b(css3?)\b/gi, (m) => m.toUpperCase())
    .replace(/\b(es6\+?)\b/gi, (m) => m.toUpperCase())
    .replace(/\b(iso)\b/gi, 'ISO')
    .replace(/\b(scorm)\b/gi, 'SCORM')
    .replace(/\b(xapi)\b/gi, 'xAPI')
    .replace(/\b(wcag)\b/gi, 'WCAG')
    .replace(/\b(ada)\b/gi, 'ADA')
    .replace(/\b(vpat)\b/gi, 'VPAT')
    .replace(/\b(localization and translation)\b/gi, 'localization, translation')
    .replace(/\b(hexalearn)\b/gi, 'HexaLearn');
  return formatted;
};

/**
 * ServicePageTemplate — Standard Enterprise Service Template Architecture
 * Follows the 10-step enterprise service page structure specified in Phase 3A:
 * 1. Breadcrumb & Hero
 * 2. Business Problem/Context
 * 3. What We Provide/Capabilities
 * 4. Process/Approach
 * 5. Technology & ISO Standards
 * 6. Industry Use Cases
 * 7. Related Services & Internal Links
 * 8. FAQ Accordion
 * 9. Proof & Evidence
 * 10. Consultative CTA
 */
export const ServicePageTemplate: React.FC<ServicePageTemplateProps> = ({
  data,
  onOpenConsultation,
  onNavigate,
  heroVisual,
  heroVariant
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    setOpenFaq(0);
  }, [data.slug, data.title]);
  const yearsFact = useBusinessFact('company.experience_years');
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const formatFacts = useFactFormatter();

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const currentPathSlug = typeof window !== 'undefined' ? (window.location.pathname.split('/').filter(Boolean).pop() || '') : '';
  const lookupSlug = data.slug || (PILOT_HERO_VISUALS[currentPathSlug] ? currentPathSlug : undefined);
  const activeHeroVisual = heroVisual || data.heroVisual || (lookupSlug ? PILOT_HERO_VISUALS[lookupSlug] : undefined);
  const isTwoColumn = Boolean(activeHeroVisual);

  const getCategoryRoute = (category: string) => {
    const cat = (category || '').toLowerCase();
    if (cat.includes('elearning') || cat.includes('lxd')) return '/services/elearning';
    if (cat.includes('software')) return '/services/software';
    if (cat.includes('multimedia')) return '/services/multimedia';
    if (cat.includes('digital') || cat.includes('marketing')) return '/services/digital-marketing';
    if (cat.includes('qa') || cat.includes('quality')) return '/services/qa';
    return '/services';
  };

  const breadcrumbItems = [
    { label: 'Home', route: '/' },
    { label: 'Services', route: '/services' },
    { label: data.category, route: getCategoryRoute(data.category) },
    { label: data.title }
  ];

  return (
    <div className="service-page-template" style={{ width: '100%', maxWidth: '100vw', overflowX: 'hidden' }}>
      {/* 01. BREADCRUMB & HERO */}
      {isTwoColumn ? (
        <section
          style={{
            paddingTop: 'calc(118px + clamp(1.25rem, 2.5vw, 2.5rem))',
            paddingBottom: 'clamp(3.5rem, 5vw, 4.5rem)',
            background: 'linear-gradient(180deg, var(--brand-navy-950, #000c22) 0%, var(--brand-navy-900, #001738) 100%)',
            color: '#ffffff',
            borderBottom: '1px solid rgba(0, 210, 212, 0.2)',
            position: 'relative',
            overflow: 'hidden'
          }}
          className="service-hero-authority"
        >
          {/* Subtle Ambient Radial Deep Space Aura */}
          <div
            style={{
              position: 'absolute',
              top: '-15%',
              right: '-5%',
              width: '620px',
              height: '620px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(0, 69, 147, 0.35) 0%, rgba(103, 200, 74, 0.1) 45%, transparent 70%)',
              opacity: 0.35,
              filter: 'blur(75px)',
              pointerEvents: 'none',
              zIndex: 0
            }}
            aria-hidden="true"
          />

          {/* Decorative Grid Backdrop */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'linear-gradient(to right, rgba(0, 210, 212, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 210, 212, 0.04) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              pointerEvents: 'none',
              zIndex: 0
            }}
            aria-hidden="true"
          />

          <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
            {/* Standard Authority Breadcrumb Navigation (Exact Pattern Matching IndustryHero) */}
            <nav
              aria-label="Breadcrumb"
              style={{
                marginBottom: '2.5rem',
                position: 'relative',
                zIndex: 5
              }}
            >
              <ol
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  gap: '0.7rem',
                  fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif)",
                  fontSize: '0.78rem',
                  lineHeight: 1.45
                }}
              >
                {breadcrumbItems.map((b, i) => {
                  const isLast = i === breadcrumbItems.length - 1;
                  const isHome = i === 0;

                  return (
                    <React.Fragment key={i}>
                      {i > 0 && <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)', flexShrink: 0 }} />}
                      {isLast ? (
                        <li
                          aria-current="page"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'flex-start',
                            gap: '0.5rem',
                            color: '#ffffff',
                            fontWeight: 700,
                            letterSpacing: '0.02em',
                            textDecoration: 'none',
                            maxWidth: '100%'
                          }}
                        >
                          <span
                            aria-hidden="true"
                            style={{
                              width: '5px',
                              height: '5px',
                              flexShrink: 0,
                              marginTop: '0.45em',
                              borderRadius: '50%',
                              background: '#67C84A',
                              display: 'inline-block',
                              boxShadow: '0 0 0 4px rgba(103,200,74,0.08)'
                            }}
                          />
                          <span>{b.label}</span>
                        </li>
                      ) : (
                        <li>
                          <a
                            href={getAppUrl(b.route || '#')}
                            onClick={(e) => {
                              e.preventDefault();
                              if (b.route) {
                                if (onNavigate) onNavigate(b.route);
                                else window.location.href = getAppUrl(b.route);
                              }
                            }}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.45rem',
                              color: 'rgba(255, 255, 255, 0.72)',
                              textDecoration: 'none',
                              fontWeight: 600,
                              letterSpacing: '0.02em',
                              transition: 'color 0.2s ease',
                              cursor: b.route ? 'pointer' : 'default'
                            }}
                            onMouseEnter={(e) => {
                              if (b.route) e.currentTarget.style.color = '#67C84A';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                            }}
                          >
                            {isHome && (
                              <svg
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                              >
                                <path
                                  d="M3 10.5L12 3L21 10.5"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path
                                  d="M5.5 9.5V20H18.5V9.5"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path
                                  d="M9.5 20V14H14.5V20"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                            <span>{b.label}</span>
                          </a>
                        </li>
                      )}
                    </React.Fragment>
                  );
                })}
              </ol>
            </nav>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.05fr 0.95fr',
                gap: 'clamp(2rem, 4vw, 3.5rem)',
                alignItems: 'center'
              }}
              className="service-hero-grid"
            >
              {/* Left Column: Narrative & Actions */}
              <div>
                <h1 style={{ fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)', color: '#ffffff', marginBottom: '1.25rem', lineHeight: 1.18, letterSpacing: '-0.025em', fontWeight: 800 }}>
                  {(() => {
                    if (data.heroHeading && data.heroSubheading) {
                      const isCustomElearning = data.slug === 'custom-elearning' || data.heroSubheading.toLowerCase().includes('turns knowledge into impact');
                      const isGradientSubheading = data.heroSubheading.toLowerCase().includes('practice decisions');
                      const appliedStyle: React.CSSProperties = data.heroSubheadingStyle ? {
                        display: 'block',
                        marginTop: '0.25rem',
                        ...data.heroSubheadingStyle
                      } : isCustomElearning ? {
                        display: 'block',
                        background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        marginTop: '0.25rem'
                      } : isGradientSubheading ? {
                        display: 'block',
                        background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        marginTop: '0.25rem'
                      } : {
                        display: 'block',
                        color: '#ffffff',
                        marginTop: '0.25rem'
                      };

                      return (
                        <>
                          {data.heroHeading}
                          <span style={appliedStyle}>
                            {data.heroSubheading}
                          </span>
                        </>
                      );
                    }
                    if (data.heroHeading) return data.heroHeading;
                    const title = data.title || '';
                    const lower = title.toLowerCase();
                    if (data.slug === 'custom-elearning' || lower.includes('custom learning') || lower.includes('custom elearning')) {
                      return (
                        <>
                          Custom learning development
                          <span
                            style={{
                              display: 'block',
                              background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                              WebkitBackgroundClip: 'text',
                              WebkitTextFillColor: 'transparent',
                              marginTop: '0.25rem'
                            }}
                          >
                            That turns knowledge into impact
                          </span>
                        </>
                      );
                    }
                    if (data.slug === 'scenario-based' || lower.includes('scenario-based')) {
                      return (
                        <>
                          Realistic workplace scenarios
                          <span
                            style={{
                              display: 'block',
                              background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                              WebkitBackgroundClip: 'text',
                              WebkitTextFillColor: 'transparent',
                              marginTop: '0.25rem'
                            }}
                          >
                            Practice decisions, build confidence
                          </span>
                        </>
                      );
                    }
                    if (lower.includes('course integration')) {
                      const parts = title.split(/(course integration)/i);
                      return (
                        <>
                          {parts[0]}
                          <span
                            style={{
                              display: 'block',
                              color: '#ffffff',
                              marginTop: '0.25rem'
                            }}
                          >
                            {parts[1]}
                          </span>
                        </>
                      );
                    }
                    return title;
                  })()}
                </h1>

                <p style={{ fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)', color: 'rgba(255, 255, 255, 0.82)', lineHeight: 1.62, marginBottom: '2rem', maxWidth: '640px' }}>
                  {data.heroDescription}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                  <button
                    onClick={() => onOpenConsultation(`${data.title} Engagement`)}
                    className="btn btn-primary"
                    style={{ padding: '0.85rem 1.85rem', fontSize: '15.2px', fontWeight: 700 }}
                  >
                    <span>Consult with practice lead</span>
                    <ArrowRight size={16} />
                  </button>

                  <button
                    onClick={() => {
                      document.getElementById('service-capabilities')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="btn btn-secondary"
                    style={{
                      padding: '0.85rem 1.65rem',
                      fontSize: '15.2px',
                      fontWeight: 700,
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      borderColor: 'rgba(255, 255, 255, 0.25)',
                      color: '#ffffff'
                    }}
                  >
                    <span>Explore capabilities</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Visual */}
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', minWidth: 0 }}>
                {activeHeroVisual}
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section style={{
          paddingTop: '8.5rem',
          paddingBottom: '4.5rem',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid var(--border-light)',
          position: 'relative'
        }}>
          <div className="container-wide">
            {/* Standard Authority Breadcrumb Navigation (Exact Pattern Matching IndustryHero) */}
            <nav
              aria-label="Breadcrumb"
              style={{
                marginBottom: '2.5rem',
                position: 'relative',
                zIndex: 5
              }}
            >
              <ol
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  gap: '0.7rem',
                  fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif)",
                  fontSize: '0.78rem',
                  lineHeight: 1.45
                }}
              >
                {breadcrumbItems.map((b, i) => {
                  const isLast = i === breadcrumbItems.length - 1;
                  const isHome = i === 0;

                  return (
                    <React.Fragment key={i}>
                      {i > 0 && <ChevronRight size={13} style={{ color: 'rgba(0, 23, 56, 0.35)', flexShrink: 0 }} />}
                      {isLast ? (
                        <li
                          aria-current="page"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'flex-start',
                            gap: '0.5rem',
                            color: 'var(--brand-navy-950, #000c22)',
                            fontWeight: 700,
                            letterSpacing: '0.02em',
                            textDecoration: 'none',
                            maxWidth: '100%'
                          }}
                        >
                          <span
                            aria-hidden="true"
                            style={{
                              width: '5px',
                              height: '5px',
                              flexShrink: 0,
                              marginTop: '0.45em',
                              borderRadius: '50%',
                              background: '#67C84A',
                              display: 'inline-block',
                              boxShadow: '0 0 0 4px rgba(103,200,74,0.08)'
                            }}
                          />
                          <span>{b.label}</span>
                        </li>
                      ) : (
                        <li>
                          <a
                            href={getAppUrl(b.route || '#')}
                            onClick={(e) => {
                              e.preventDefault();
                              if (b.route) {
                                if (onNavigate) onNavigate(b.route);
                                else window.location.href = getAppUrl(b.route);
                              }
                            }}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.45rem',
                              color: 'var(--text-secondary, #475569)',
                              textDecoration: 'none',
                              fontWeight: 600,
                              letterSpacing: '0.02em',
                              transition: 'color 0.2s ease',
                              cursor: b.route ? 'pointer' : 'default'
                            }}
                            onMouseEnter={(e) => {
                              if (b.route) e.currentTarget.style.color = '#67C84A';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.color = 'var(--text-secondary, #475569)';
                            }}
                          >
                            {isHome && (
                              <svg
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                              >
                                <path
                                  d="M3 10.5L12 3L21 10.5"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path
                                  d="M5.5 9.5V20H18.5V9.5"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path
                                  d="M9.5 20V14H14.5V20"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                            <span>{b.label}</span>
                          </a>
                        </li>
                      )}
                    </React.Fragment>
                  );
                })}
              </ol>
            </nav>

            <div style={{ maxWidth: '880px' }}>
              <h1 style={{ fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)', color: 'var(--brand-navy-950)', marginBottom: '1.25rem', lineHeight: 1.18, letterSpacing: '-0.02em', fontWeight: 800 }}>
                {data.heroHeading && data.heroSubheading ? (
                  <>
                    {data.heroHeading}
                    <span
                      style={
                        data.heroSubheadingStyle
                          ? { display: 'block', marginTop: '0.25rem', ...data.heroSubheadingStyle }
                          : (data.slug === 'custom-elearning' || data.heroSubheading.toLowerCase().includes('turns knowledge into impact'))
                            ? {
                              display: 'block',
                              background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                              WebkitBackgroundClip: 'text',
                              WebkitTextFillColor: 'transparent',
                              marginTop: '0.25rem'
                            }
                            : { display: 'block', marginTop: '0.25rem' }
                      }
                    >
                      {data.heroSubheading}
                    </span>
                  </>
                ) : (
                  data.heroHeading || data.title
                )}
              </h1>

              <p style={{ fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2rem', maxWidth: '640px' }}>
                {data.heroDescription}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                <button
                  onClick={() => onOpenConsultation(`${data.title} Engagement`)}
                  className="btn btn-primary"
                  style={{ padding: '0.85rem 1.85rem', fontSize: '15.2px', fontWeight: 700 }}
                >
                  <span>Consult with practice lead</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  onClick={() => {
                    document.getElementById('service-capabilities')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn btn-secondary"
                  style={{ padding: '0.85rem 1.65rem', fontSize: '15.2px', fontWeight: 700 }}
                >
                  <span>Explore capabilities</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 02. BUSINESS PROBLEM & ENTERPRISE CONTEXT */}
      <section className="section section-subtle" style={{ position: 'relative' }}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '3.5rem', alignItems: 'center' }} className="service-problem-grid">
            <div>
              <div className="badge-pill" style={{ marginBottom: '1rem', textAlign: 'left' }}>
                <Target size={14} color="var(--brand-blue-600)" style={{ flexShrink: 0 }} />
                <span>THE ENTERPRISE CHALLENGE</span>
              </div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1rem' }}>
                {data.businessProblem.heading}
              </h2>
              <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                {data.businessProblem.description}
              </p>
            </div>

            <div style={{
              position: 'relative',
              overflow: 'hidden',
              backgroundColor: '#01091b',
              backgroundImage: `
                radial-gradient(ellipse 65% 85% at 100% 50%, rgba(34, 197, 94, 0.22) 0%, rgba(0, 210, 212, 0.12) 42%, transparent 75%),
                linear-gradient(rgba(0, 210, 212, 0.12) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0, 210, 212, 0.12) 1px, transparent 1px)
              `,
              backgroundSize: '100% 100%, 32px 32px, 32px 32px',
              borderRadius: '20px',
              padding: '2.25rem 2rem',
              border: '1px solid rgba(0, 210, 212, 0.25)',
              boxShadow: '0 20px 45px rgba(1, 9, 27, 0.65), 0 0 35px rgba(0, 210, 212, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.08)'
            }}>
              {/* Corner Telemetry Accent (matching reference screenshot) */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  right: '-40px',
                  bottom: '-40px',
                  width: '140px',
                  height: '140px',
                  borderRadius: '50%',
                  border: '1.5px solid rgba(0, 210, 212, 0.28)',
                  boxShadow: '0 0 25px rgba(0, 210, 212, 0.12)',
                  pointerEvents: 'none'
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: '20px',
                    left: '20px',
                    right: '20px',
                    bottom: '20px',
                    borderRadius: '50%',
                    border: '1px dashed rgba(34, 197, 94, 0.28)'
                  }}
                />
              </div>

              {/* Title Header */}
              <div style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                fontSize: '0.82rem',
                fontWeight: 800,
                color: '#00D2D4',
                textTransform: 'uppercase',
                marginBottom: '1.25rem',
                letterSpacing: '0.08em',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}>
                Typical operational pain points we eliminate
              </div>

              {/* Pain points list */}
              <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
                {data.businessProblem.painPoints.map((point, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.92rem', color: '#e2e8f0', lineHeight: 1.55 }}>
                    <div style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      backgroundColor: '#00D2D4',
                      boxShadow: '0 0 8px rgba(0, 210, 212, 0.9)',
                      marginTop: '8px',
                      flexShrink: 0
                    }} />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. WHAT WE PROVIDE/CAPABILITIES */}
      {(data.slug === 'blended-learning' || data.title?.toLowerCase().includes('blended')) ? (
        <BlendedLearningLifecycleSection
          whatWeProvide={data.whatWeProvide}
          onOpenConsultation={onOpenConsultation}
        />
      ) : (data.slug === 'learning-experience-design' || data.title?.toLowerCase().includes('learning experience design')) ? (
        <LxdExperienceDesignSection
          whatWeProvide={data.whatWeProvide}
          onOpenConsultation={onOpenConsultation}
        />
      ) : (data.slug === 'microlearning' || data.title?.toLowerCase().includes('microlearning') || data.title?.toLowerCase().includes('bite-sized')) ? (
        <MicrolearningSection
          whatWeProvide={data.whatWeProvide}
          onOpenConsultation={onOpenConsultation}
        />
      ) : (data.slug === 'content-conversion' || currentPathSlug === 'content-conversion' || data.title?.toLowerCase().includes('flash') || data.title?.toLowerCase().includes('modernization')) ? (
        <ContentModernizationPipelineSection
          whatWeProvide={data.whatWeProvide}
          onOpenConsultation={onOpenConsultation}
        />
      ) : (
        <section id="service-capabilities" className="section" style={{ backgroundColor: 'var(--bg-secondary)', paddingTop: '4.75rem', paddingBottom: '4.75rem' }}>
          <div className="container-wide">
            <div className="section-header" style={{ marginBottom: '2.5rem' }}>
              <div className="badge-pill" style={{ textAlign: 'left' }}>
                <Boxes size={14} color="var(--brand-blue-600)" style={{ flexShrink: 0 }} />
                <span>FULL-LIFECYCLE DELIVERY</span>
              </div>
              <h2 className="section-title">
                {data.whatWeProvide.heading}
              </h2>
              <p className="section-description">
                {data.whatWeProvide.description}
              </p>
            </div>

            {/* Sequential Lifecycle Pipeline Rail (Exclusively for Custom eLearning Delivery Model) */}
            {data.slug === 'custom-elearning' && (
              <div
                className="lifecycle-pipeline-track"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  gap: 'clamp(0.4rem, 1.5vw, 1rem)',
                  margin: '0 auto 3rem',
                  maxWidth: '840px',
                  padding: '0.65rem 1.25rem',
                  backgroundColor: '#ffffff',
                  borderRadius: '999px',
                  border: '1px solid rgba(0, 45, 120, 0.08)',
                  boxShadow: '0 4px 16px rgba(0, 45, 120, 0.04)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', fontWeight: 800, color: '#004593' }}>
                  <span style={{ width: '8px', height: '8px', flexShrink: 0, borderRadius: '50%', backgroundColor: '#004593', boxShadow: '0 0 6px rgba(0, 69, 147, 0.5)' }} />
                  <span>{data.category?.toLowerCase().includes('software') ? '01. Architecture & RFC' : '01. Discovery & blueprint'}</span>
                </div>
                <div style={{ width: '28px', height: '1.5px', backgroundColor: 'rgba(0, 45, 120, 0.15)' }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', fontWeight: 800, color: '#009799' }}>
                  <span style={{ width: '8px', height: '8px', flexShrink: 0, borderRadius: '50%', backgroundColor: '#00D2D4', boxShadow: '0 0 6px rgba(0, 210, 212, 0.6)' }} />
                  <span>{data.category?.toLowerCase().includes('software') ? '02. Agile pod engineering' : '02. Interactive build'}</span>
                </div>
                <div style={{ width: '28px', height: '1.5px', backgroundColor: 'rgba(0, 45, 120, 0.15)' }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', fontWeight: 800, color: '#2e7d32' }}>
                  <span style={{ width: '8px', height: '8px', flexShrink: 0, borderRadius: '50%', backgroundColor: '#67C84A', boxShadow: '0 0 6px rgba(103, 200, 74, 0.6)' }} />
                  <span>{data.category?.toLowerCase().includes('software') ? '03. Cloud QA & ISO verification' : '03. LMS packaging & QA'}</span>
                </div>
              </div>
            )}

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '1.75rem'
            }}>
              {data.whatWeProvide.offerings.map((offering, idx) => {
                const isSoftware = data.category?.toLowerCase().includes('software');
                const activeConfigs = isSoftware ? SOFTWARE_LIFECYCLE_CONFIGS : LIFECYCLE_PHASE_CONFIGS;
                const cfg = activeConfigs[idx % activeConfigs.length];
                return (
                  <div
                    key={idx}
                    className="lifecycle-offering-card"
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '20px',
                      padding: '2.25rem 2rem 2rem',
                      border: '1px solid rgba(0, 45, 120, 0.09)',
                      boxShadow: '0 8px 25px -5px rgba(0, 45, 120, 0.05), 0 1px 3px rgba(0, 0, 0, 0.02)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                      position: 'relative',
                      overflow: 'hidden'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(0, 45, 120, 0.12)';
                      e.currentTarget.style.borderColor = 'rgba(0, 69, 147, 0.25)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'none';
                      e.currentTarget.style.boxShadow = '0 8px 25px -5px rgba(0, 45, 120, 0.05), 0 1px 3px rgba(0, 0, 0, 0.02)';
                      e.currentTarget.style.borderColor = 'rgba(0, 45, 120, 0.09)';
                    }}
                  >
                    {/* Top Phase Accent Line */}
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '4px',
                      background: cfg.gradient
                    }} />

                    <div>
                      {/* Header Row: Stage Icon + Phase Badge */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.35rem' }}>
                        <div style={{
                          width: '46px',
                          height: '46px',
                          flexShrink: 0,
                          borderRadius: '12px',
                          backgroundColor: cfg.iconBg,
                          border: `1px solid ${cfg.iconBorder}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          {getOfferingIcon(idx)}
                        </div>
                        <div style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          padding: '0.3rem 0.75rem',
                          borderRadius: '999px',
                          backgroundColor: cfg.badgeBg,
                          color: cfg.badgeColor,
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase'
                        }}>
                          <span>STAGE 0{idx + 1}</span>
                        </div>
                      </div>

                      <h3 style={{
                        fontSize: '1.25rem',
                        color: 'var(--brand-navy-950)',
                        fontWeight: 800,
                        lineHeight: 1.3,
                        marginBottom: '0.75rem',
                        letterSpacing: '-0.01em'
                      }}>
                        {offering.title}
                      </h3>
                      <p style={{
                        fontSize: '0.89rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.6,
                        marginBottom: '1.75rem'
                      }}>
                        {offering.desc}
                      </p>
                    </div>

                    <div>
                      {/* Key Deliverables Panel */}
                      <div style={{
                        padding: '1.15rem 1.15rem',
                        borderRadius: '14px',
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid rgba(0, 45, 120, 0.06)',
                        marginBottom: '1.15rem'
                      }}>
                        <div style={{
                          fontSize: '0.69rem',
                          fontWeight: 800,
                          color: 'var(--text-muted)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                          marginBottom: '0.75rem'
                        }}>
                          CORE DELIVERABLES:
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                          {offering.deliverables.map((d, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.825rem', color: 'var(--brand-navy-950)', fontWeight: 600, lineHeight: 1.4 }}>
                              <div style={{
                                width: '16px',
                                height: '16px',
                                borderRadius: '50%',
                                backgroundColor: cfg.checkBg,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                                marginTop: '2px'
                              }}>
                                <CheckCheck size={10} color={cfg.checkColor} />
                              </div>
                              <span>{formatFacts(d)}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Stage Assurance Chip */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        color: cfg.badgeColor,
                        padding: '0.45rem 0.75rem',
                        borderRadius: '8px',
                        backgroundColor: cfg.iconBg
                      }}>
                        <span style={{ fontSize: '0.85rem' }}>✓</span>
                        <span>{formatFacts((offering.milestone || cfg.milestone).replace(/\s*\/\s*/g, '/'))}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 04. PROCESS/APPROACH STEPS */}
      <section className="section section-dark" style={{ backgroundColor: 'var(--brand-navy-950)', color: '#ffffff' }}>
        <div className="container-wide">
          <div className="section-header">
            <div className="badge-pill dark" style={{ textAlign: 'left' }}>
              <GitBranch size={14} color="var(--brand-cyan-300)" style={{ flexShrink: 0 }} />
              <span style={{ color: '#ffffff' }}>EXECUTION RIGOR</span>
            </div>
            <h2 className="section-title" style={{ color: '#ffffff' }}>
              How our synchronized squads deliver
            </h2>
            <p className="section-description" style={{ color: 'var(--text-inverse-muted)' }}>
              From rapid discovery to sprint execution, ISO regression gates, and final enterprise deployment.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${data.processSteps.length}, minmax(0, 1fr))`,
            gap: '1.5rem'
          }} className="service-process-grid">
            {data.processSteps.map((step, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.75rem',
                  position: 'relative'
                }}
              >
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-cyan-300)', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
                  STEP 0{idx + 1}
                </div>
                <h3 style={{ fontSize: '1.1rem', color: '#ffffff', marginBottom: '0.5rem' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.825rem', color: 'var(--text-inverse-muted)', lineHeight: 1.5, margin: 0 }}>
                  {formatFacts(step.description)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05. TECHNICAL STANDARDS & ISO GOVERNANCE */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)', paddingTop: '4rem', paddingBottom: '4rem' }}>
        <div className="container-wide">
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '20px',
            padding: 'clamp(2.5rem, 4vw, 3.25rem)',
            border: '1px solid rgba(0, 45, 120, 0.1)',
            boxShadow: '0 12px 35px -8px rgba(0, 45, 120, 0.07), 0 2px 6px rgba(0, 0, 0, 0.02)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Top Subtle Brand Gradient Accent Bar */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '3px',
              background: 'linear-gradient(90deg, #00D2D4 0%, #004593 50%, #67C84A 100%)'
            }} />

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1.15fr 0.85fr',
              gap: '2.75rem',
              alignItems: 'center'
            }} className="governance-card-grid">
              {/* Left Column: Heading, Badge, Description */}
              <div>
                <div
                  className="badge-pill"
                  style={{
                    marginBottom: '1rem',
                    fontWeight: 800,
                    letterSpacing: '0.06em',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    textAlign: 'left'
                  }}
                >
                  <ShieldCheck size={14} color="var(--brand-blue-600, #004593)" style={{ flexShrink: 0 }} />
                  <span>ENTERPRISE SECURITY & QUALITY FRAMEWORK</span>
                </div>

                <h2
                  className="section-title"
                  style={{
                    fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                    color: 'var(--brand-navy-950, #000c22)',
                    fontWeight: 800,
                    lineHeight: 1.18,
                    marginBottom: '1rem',
                    letterSpacing: '-0.025em',
                    textAlign: 'left'
                  }}
                >
                  Engineered to enterprise standards & ISO governance
                </h2>

                <p
                  className="section-description"
                  style={{
                    fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                    color: 'var(--text-secondary, #475569)',
                    lineHeight: 1.65,
                    margin: 0,
                    maxWidth: '680px',
                    textAlign: 'left'
                  }}
                >
                  Full compliance with {iso9001Fact.display || 'ISO 9001:2015'} quality processes, {iso27001Fact.display || 'ISO/IEC 27001:2022'} security policies, WCAG, ADA, and 508 compliance, and industry-specific regulations.
                </p>
              </div>

              {/* Right Column: Premium Compliance Verification Badges */}
              <div
                className="compliance-badges-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '0.85rem'
                }}
              >
                {data.standardsAndTech.standards.map((std, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      padding: '0.85rem 1rem',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(248, 250, 252, 0.9)',
                      border: '1px solid rgba(226, 232, 240, 0.95)',
                      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.02)',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '7px',
                      backgroundColor: 'rgba(0, 69, 147, 0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <CheckCheck size={14} color="var(--brand-blue-600, #004593)" />
                    </div>
                    <span style={{
                      fontSize: '0.825rem',
                      fontWeight: 700,
                      color: 'var(--brand-navy-950, #000c22)',
                      lineHeight: 1.35
                    }}>
                      {formatFacts(std)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06. RELATED SERVICES & INTERNAL LINKING FRAMEWORK */}
      <section className="section" style={{ backgroundColor: '#ffffff', paddingTop: '4.75rem', paddingBottom: '4.75rem' }}>
        <div className="container-wide">
          <div className="section-header" style={{ marginBottom: '2.75rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div
              className="badge-pill"
              style={{
                marginBottom: '1rem',
                fontWeight: 800,
                letterSpacing: '0.06em',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                textAlign: 'left'
              }}
            >
              <Compass size={14} color="var(--brand-blue-600)" style={{ flexShrink: 0 }} />
              <span>INTEGRATED CAPABILITY CROSS-LINKS</span>
            </div>
            <h2
              className="section-title"
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                color: 'var(--brand-navy-950)',
                fontWeight: 800,
                lineHeight: 1.18,
                letterSpacing: '-0.025em',
                margin: 0,
                textAlign: 'center'
              }}
            >
              Frequently combined services
            </h2>
            <p
              className="section-description"
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-secondary)',
                margin: '1rem auto 0 auto',
                maxWidth: '800px',
                lineHeight: 1.65,
                textAlign: 'center'
              }}
            >
              Synchronized multidisciplinary practices deployed alongside {formatInlineServiceTitle(data.title)} to deliver end-to-end digital impact.
            </p>
          </div>

          <div
            className="related-services-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: '1.25rem'
            }}
          >
            {data.relatedServices.map((rel, i) => (
              <a
                key={i}
                href={getAppUrl(rel.slug)}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate(rel.slug);
                  }
                }}
                className="combined-service-card"
                style={{
                  padding: '1.5rem',
                  borderRadius: '16px',
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid rgba(0, 45, 120, 0.08)',
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '160px',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0, 69, 147, 0.3)';
                  e.currentTarget.style.backgroundColor = '#ffffff';
                  e.currentTarget.style.boxShadow = '0 12px 30px -8px rgba(0, 45, 120, 0.12)';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  const arrow = e.currentTarget.querySelector('.card-arrow') as HTMLElement;
                  if (arrow) arrow.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0, 45, 120, 0.08)';
                  e.currentTarget.style.backgroundColor = 'var(--bg-secondary)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'none';
                  const arrow = e.currentTarget.querySelector('.card-arrow') as HTMLElement;
                  if (arrow) arrow.style.transform = 'translateX(0)';
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <span style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: 'var(--brand-blue-700)',
                      backgroundColor: 'rgba(0, 69, 147, 0.06)',
                      padding: '0.25rem 0.6rem',
                      borderRadius: '6px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      {rel.category || 'eLearning & LXD'}
                    </span>
                    <div style={{
                      width: '34px',
                      height: '34px',
                      flexShrink: 0,
                      borderRadius: '8px',
                      backgroundColor: '#ffffff',
                      border: '1px solid rgba(0, 45, 120, 0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 2px 5px rgba(0, 0, 0, 0.02)'
                    }}>
                      {getRelatedServiceIcon(rel.name)}
                    </div>
                  </div>

                  <div style={{ fontSize: 'clamp(1.15rem, 1.5vw, 1.25rem)', fontWeight: 800, color: 'var(--brand-navy-950)', lineHeight: 1.35 }}>
                    {rel.name.toLowerCase().includes('experience design')
                      ? 'Learning Experience Design (LXD)'
                      : rel.name}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', marginTop: '1rem', borderTop: '1px solid rgba(0, 45, 120, 0.06)' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    Explore capability
                  </span>
                  <div
                    className="card-arrow"
                    style={{
                      width: '26px',
                      height: '26px',
                      flexShrink: 0,
                      borderRadius: '50%',
                      backgroundColor: 'rgba(0, 69, 147, 0.06)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'transform 0.2s ease'
                    }}
                  >
                    <ArrowRight size={13} color="var(--brand-blue-600)" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 07. SERVICE FAQs */}
      {data.faqs.length > 0 && (
        <section
          style={{
            position: 'relative',
            overflow: 'hidden',
            background: '#ffffff',
            padding: 'clamp(3.5rem, 5.5vw, 5rem) 24px',
            borderTop: '1px solid #edf1f5'
          }}
        >
          {/* Subtle background grid */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              opacity: 0.35,
              backgroundImage:
                'linear-gradient(rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.035) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              maskImage: 'linear-gradient(to bottom, black, transparent 85%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 85%)'
            }}
          />

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              maxWidth: 'var(--container-wide, 1440px)',
              margin: '0 auto'
            }}
          >
            {/* HEADER */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '0.75fr 1.25fr',
                gap: '70px',
                alignItems: 'end',
                marginBottom: '48px'
              }}
              className="faq-header"
            >
              {/* LEFT TITLE */}
              <div>
                <div
                  className="badge-pill"
                  style={{
                    marginBottom: '15px',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: '#3E8F2A',
                    textAlign: 'left'
                  }}
                >
                  <HelpCircle size={14} color="#3E8F2A" style={{ flexShrink: 0 }} />
                  <span>FREQUENTLY ASKED QUESTIONS</span>
                </div>

                <h2
                  className="section-title"
                  style={{
                    margin: 0,
                    fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                    lineHeight: 1.18,
                    letterSpacing: '-0.025em',
                    fontWeight: 800,
                    color: 'var(--brand-navy-950, #000c22)',
                    fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)',
                    textAlign: 'left'
                  }}
                >
                  {data.faqHeading || `${data.title} questions`}
                </h2>
              </div>

              {/* RIGHT INTRO */}
              <div
                style={{
                  maxWidth: '570px',
                  paddingBottom: '4px'
                }}
              >
                <p
                  className="section-description"
                  style={{
                    margin: 0,
                    color: 'var(--text-secondary, #334155)',
                    fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                    lineHeight: 1.65,
                    fontWeight: 400,
                    fontFamily: 'var(--font-sans, "Inter", sans-serif)',
                    textAlign: 'left'
                  }}
                >
                  {data.faqDescription || `Essential answers about ${formatInlineServiceTitle(data.title)} scoping, instructional design, compliance standards, and enterprise delivery governance.`}
                </p>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginTop: '18px'
                  }}
                >
                  <span
                    style={{
                      width: '7px',
                      height: '7px',
                      flexShrink: 0,
                      borderRadius: '50%',
                      background: '#22c55e',
                      boxShadow: '0 0 0 5px rgba(34,197,94,0.10)'
                    }}
                  />

                  <span
                    style={{
                      fontSize: '13px',
                      fontWeight: 800,
                      letterSpacing: '0.12em',
                      color: '#000000',
                      textTransform: 'uppercase',
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                    }}
                  >
                    {data.faqBadge || `${(data.category || 'eLearning & LXD').toUpperCase()} GOVERNANCE`}
                  </span>
                </div>
              </div>
            </div>

            {/* FAQ LIST */}
            <div
              style={{
                borderTop: '1px solid #dfe6ec'
              }}
            >
              {data.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;

                return (
                  <div
                    key={idx}
                    className={`faq-row ${isOpen ? 'faq-row-active' : ''}`}
                    style={{
                      position: 'relative',
                      borderBottom: '1px solid #dfe6ec',
                      transition: 'background 0.25s ease'
                    }}
                  >
                    {/* ACTIVE LEFT INDICATOR */}
                    {isOpen && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: '14px',
                          bottom: '14px',
                          width: '3px',
                          borderRadius: '0 4px 4px 0',
                          background: 'linear-gradient(to bottom, #22c55e, #15803d)',
                          boxShadow: '0 0 12px rgba(34,197,94,0.22)'
                        }}
                      />
                    )}

                    <button
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                      style={{
                        width: '100%',
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer',
                        display: 'grid',
                        gridTemplateColumns: '48px 1fr 42px',
                        alignItems: 'center',
                        textAlign: 'left',
                        padding: '20px 8px 20px 20px',
                        gap: '16px'
                      }}
                    >
                      {/* NUMBER */}
                      <span
                        style={{
                          fontSize: '12.5px',
                          fontWeight: 800,
                          color: isOpen ? '#16a34a' : '#94a3b8',
                          letterSpacing: '0.08em'
                        }}
                      >
                        {idx < 9 ? `0${idx + 1}` : idx + 1}
                      </span>

                      {/* QUESTION */}
                      <span
                        style={{
                          fontSize: '15.5px',
                          lineHeight: 1.45,
                          fontWeight: 700,
                          color: isOpen ? '#071426' : '#1e293b',
                          paddingRight: '10px',
                          fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                        }}
                      >
                        {faq.question}
                      </span>

                      {/* PLUS / MINUS */}
                      <span
                        style={{
                          width: '30px',
                          height: '30px',
                          borderRadius: '50%',
                          border: isOpen ? '1px solid #22c55e' : '1px solid #d5dee7',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: isOpen ? '#15803d' : '#64748b',
                          fontSize: '17px',
                          fontWeight: 400,
                          background: isOpen ? 'rgba(34,197,94,0.06)' : '#ffffff',
                          transition: 'all 0.25s ease'
                        }}
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    {/* ANSWER */}
                    {isOpen && (
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '48px 1fr 42px',
                          gap: '16px',
                          padding: '0 50px 22px 20px'
                        }}
                        className="faq-answer"
                      >
                        {/* Empty number column */}
                        <div />

                        <div
                          style={{
                            borderLeft: '1px solid #dce5df',
                            paddingLeft: '20px',
                            width: '100%'
                          }}
                        >
                          <div
                            style={{
                              width: '28px',
                              height: '2px',
                              background: '#22c55e',
                              marginBottom: '11px'
                            }}
                          />

                          <p
                            style={{
                              margin: 0,
                              fontSize: '0.925rem',
                              lineHeight: 1.7,
                              fontWeight: 400,
                              color: 'var(--text-secondary, #475569)',
                              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                            }}
                          >
                            {formatFacts(faq.answer)}
                          </p>
                        </div>

                        <div />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* BOTTOM SIGNAL */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '28px',
                paddingTop: '4px'
              }}
              className="faq-bottom"
            >
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: 800,
                  color: '#000000',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                CLEAR ANSWERS. BETTER DECISIONS.
              </span>

              {!(data.hideFaqReadyToScope || data.slug === 'custom-elearning') && (
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '7px',
                    fontSize: '13px',
                    fontWeight: 800,
                    color: '#000000',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                  }}
                >
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      flexShrink: 0,
                      borderRadius: '50%',
                      background: '#22c55e'
                    }}
                  />
                  BUILD WHAT’S NEXT
                </span>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 08. FINAL CONSULTATIVE SERVICE CTA */}
      <section
        style={{
          padding: 'clamp(3.5rem, 5.5vw, 5rem) 1.5rem',
          backgroundColor: '#000c22',
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(103, 200, 74, 0.15) 0%, transparent 70%)',
          color: '#ffffff',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{ maxWidth: '820px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div
            className="badge-pill dark"
            style={{
              margin: '0 auto 1.5rem',
              display: 'inline-flex',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              padding: '0.4rem 1rem',
              borderRadius: '999px',
              gap: '0.5rem',
              alignItems: 'center',
              fontWeight: 800,
              letterSpacing: '0.06em',
              textAlign: 'left'
            }}
          >
            <Rocket size={14} color="#67C84A" style={{ flexShrink: 0 }} />
            <span
              style={{
                color: '#ffffff',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                fontWeight: 800
              }}
            >
              ACCELERATE YOUR INITIATIVE
            </span>
          </div>

          <h2
            className="section-title"
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)',
              textWrap: 'balance',
              textAlign: 'center'
            }}
          >
            Ready to scope your {data.title.replace(/-/g, '\u2011')} initiative
          </h2>

          <p
            className="section-description"
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: '#94a3b8',
              margin: '1.25rem auto 0 auto',
              lineHeight: 1.65,
              fontFamily: 'var(--font-sans, "Inter", sans-serif)',
              textAlign: 'center',
              maxWidth: '680px'
            }}
          >
            Schedule an executive scoping consultation with our practice leads. Guaranteed 24-hour response and no-obligation technical assessment.
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
              marginTop: '2.5rem',
              flexWrap: 'wrap'
            }}
          >
            <button
              onClick={() => onOpenConsultation(`${data.title} Strategic Consultation`)}
              className="btn btn-primary"
              style={{
                fontSize: '15.2px',
                fontWeight: 700,
                padding: '0.85rem 2.25rem',
                borderRadius: '9999px',
                color: '#ffffff',
                border: 'none',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.65rem',
                boxShadow: '0 4px 20px rgba(73, 164, 41, 0.45)',
                transition: 'all 0.25s ease',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              <span style={{ color: '#ffffff', fontWeight: 700 }}>Talk to an expert</span>
              <ArrowRight size={16} color="#ffffff" strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 1024px) {
          .service-hero-authority {
            padding-top: 6.25rem !important;
          }
        }
        @media (max-width: 991px) {
          .service-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
        @media (max-width: 900px) {
          .service-problem-grid, .service-process-grid, .governance-card-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 800px) {
          .faq-header {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
            margin-bottom: 38px !important;
          }
        }
        @media (max-width: 640px) {
          .service-hero-authority {
            padding-top: 5.5rem !important;
            padding-bottom: 3.5rem !important;
          }
          .lifecycle-pipeline-rail,
          .lifecycle-pipeline-track {
            border-radius: 16px !important;
            padding: 0.85rem !important;
            gap: 0.75rem !important;
          }
        }
        @media (max-width: 560px) {
          .compliance-badges-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 520px) {
          .related-services-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .faq-header h2 {
            font-size: clamp(1.75rem, 6vw, 2.25rem) !important;
          }
          .faq-row button {
            grid-template-columns: 32px 1fr 34px !important;
            gap: 10px !important;
            padding: 18px 4px 18px 16px !important;
          }
          .faq-answer {
            grid-template-columns: 32px 1fr !important;
            gap: 10px !important;
            padding: 0 20px 20px 16px !important;
          }
          /* Fixed: preserved answer on mobile/tablet */
          .faq-answer > div:nth-child(2) {
            padding-left: 15px !important;
          }
          .faq-row button > span:nth-child(2) {
            font-size: 14px !important;
          }
          .faq-bottom {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 12px !important;
          }
        }
      `}</style>
    </div>
  );
};
