import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Header } from './components/layout/Header';
import { Hero } from './components/sections/home/Hero';
import { CredibilityStrip } from './components/sections/home/CredibilityStrip';
import { EnterpriseProblems } from './components/sections/home/EnterpriseProblems';
import { CapabilityEcosystem } from './components/sections/home/CapabilityEcosystem';
import { HowWeWork } from './components/sections/home/HowWeWork';
import { LayeredTechnologyArchitecture } from './components/sections/home/LayeredTechnologyArchitecture';
import { CaseStudies } from './components/sections/home/CaseStudies';
import { GlobalIntelligenceField } from './components/sections/home/GlobalIntelligenceField';
import { TestimonialsLedgerProof } from './components/sections/home/TestimonialsLedgerProof';
import { EnterpriseCTA } from './components/sections/home/EnterpriseCTA';
import { Footer } from './components/layout/Footer';
import { Modal } from './components/ui/Modal';
import { ConsultationForm } from './components/forms/ConsultationForm';
import { ChatbotWidget } from './components/ui/ChatbotWidget';
import { PRIORITY_SERVICES_DATA } from './data/priorityServices';
import { CASE_STUDIES_EXTENDED_DATA } from './data/caseStudies';
import { INDUSTRIES_DATA } from './data/industries';
import { JOB_OPENINGS_DATA } from './data/careersData';
import { Telemetry } from './services/telemetry';
import { ContentMode } from './data/homepageContent';
import { useRouteSEO } from './services/seo';
import { BusinessFactsProvider, useBusinessFacts } from './services/businessFacts';

const RouteSeoSynchronizer: React.FC<{ route: string }> = ({ route }) => {
  const { facts } = useBusinessFacts();
  useRouteSEO(route, facts);
  return null;
};

// P0.1 Optimization: Lazy-load secondary pages and heavy administrative tooling
const AdminControlCenter = lazy(() => import('./components/admin/AdminControlCenter').then(m => ({ default: m.AdminControlCenter })));
const CoCrafLandingPage = lazy(() => import('./pages/cocraf/CoCrafLandingPage').then(m => ({ default: m.CoCrafLandingPage })));
const ExperimentalHomepage = lazy(() => import('./components/ExperimentalHomepage').then(m => ({ default: m.ExperimentalHomepage })));
const ServicePageTemplate = lazy(() => import('./components/templates/ServicePageTemplate').then(m => ({ default: m.ServicePageTemplate })));
const CaseStudyPageTemplate = lazy(() => import('./components/templates/CaseStudyPageTemplate').then(m => ({ default: m.CaseStudyPageTemplate })));
const IndustryPageTemplate = lazy(() => import('./components/templates/IndustryPageTemplate').then(m => ({ default: m.IndustryPageTemplate })));

// Lazy-load secondary subpages
const BrochuresPage = lazy(() => import('./pages/resources/Brochures').then(m => ({ default: m.BrochuresPage })));
const InsightsPage = lazy(() => import('./pages/resources/Insights').then(m => ({ default: m.InsightsPage })));
const GlossaryPage = lazy(() => import('./pages/resources/Glossary').then(m => ({ default: m.GlossaryPage })));
const CaseStudiesListing = lazy(() => import('./pages/resources/CaseStudies').then(m => ({ default: m.CaseStudiesListing })));

const IndustriesListing = lazy(() => import('./pages/industries/Industries').then(m => ({ default: m.IndustriesListing })));
const WhyHexaLearnPage = lazy(() => import('./pages/why-hexalearn/WhyHexaLearn').then(m => ({ default: m.WhyHexaLearnPage })));
const QualitySecurityPage = lazy(() => import('./services/qa/pages/QualitySecurity').then(m => ({ default: m.QualitySecurityPage })));
const GlobalPresencePage = lazy(() => import('./pages/company/GlobalPresence').then(m => ({ default: m.GlobalPresencePage })));
const HowWeWorkPage = lazy(() => import('./pages/company/HowWeWork').then(m => ({ default: m.HowWeWorkPage })));
const CareersPage = lazy(() => import('./pages/company/Careers').then(m => ({ default: m.CareersPage })));
const LifeAtHexaLearnPage = lazy(() => import('./pages/company/life-at-hexalearn').then(m => ({ default: m.LifeAtHexaLearnPage })));
const JobDetailPage = lazy(() => import('./pages/company/JobDetail').then(m => ({ default: m.JobDetailPage })));
const AboutHexaLearnPage = lazy(() => import('./pages/company/AboutHexaLearn').then(m => ({ default: m.AboutHexaLearnPage })));
const LeadershipPage = lazy(() => import('./pages/company/LeadershipPage').then(m => ({ default: m.LeadershipPage })));
const ExpertisePage = lazy(() => import('./pages/expertise/Expertise').then(m => ({ default: m.ExpertisePage })));
const ContactPage = lazy(() => import('./pages/contact/Contact').then(m => ({ default: m.ContactPage })));
const ElearningLandingPage = lazy(() => import('./services/elearning/pages/ElearningLandingPage').then(m => ({ default: m.ElearningLandingPage })));
const SoftwareLandingPage = lazy(() => import('./services/software/pages/SoftwareLandingPage').then(m => ({ default: m.SoftwareLandingPage })));
const CustomSoftwarePage = lazy(() => import('./services/software/pages/CustomSoftwarePage').then(m => ({ default: m.CustomSoftwarePage })));
const WebApplicationPage = lazy(() => import('./services/software/pages/WebApplicationPage').then(m => ({ default: m.WebApplicationPage })));
const WebsiteDesignDevelopmentPage = lazy(() => import('./services/software/pages/WebsiteDesignDevelopmentPage').then(m => ({ default: m.WebsiteDesignDevelopmentPage })));
const EnterpriseApplicationsPage = lazy(() => import('./services/software/pages/EnterpriseApplicationsPage').then(m => ({ default: m.EnterpriseApplicationsPage })));
const SaasDevelopmentPage = lazy(() => import('./services/software/pages/SaasDevelopmentPage').then(m => ({ default: m.SaasDevelopmentPage })));
const LearningTechnologyPage = lazy(() => import('./services/software/pages/LearningTechnologyPage').then(m => ({ default: m.LearningTechnologyPage })));
const LmsDevelopmentPage = lazy(() => import('./services/software/pages/LmsDevelopmentPage').then(m => ({ default: m.LmsDevelopmentPage })));
const MoodlePage = lazy(() => import('./services/software/pages/MoodlePage').then(m => ({ default: m.MoodlePage })));
const AuthoringToolsPage = lazy(() => import('./services/software/pages/AuthoringToolsPage').then(m => ({ default: m.AuthoringToolsPage })));
const AiApplicationsPage = lazy(() => import('./services/software/pages/AiApplicationsPage').then(m => ({ default: m.AiApplicationsPage })));
const MobileAppsPage = lazy(() => import('./services/software/pages/MobileAppsPage').then(m => ({ default: m.MobileAppsPage })));
const ApisPage = lazy(() => import('./services/software/pages/ApisPage').then(m => ({ default: m.ApisPage })));
const AwsCloudPage = lazy(() => import('./services/software/pages/AwsCloudPage').then(m => ({ default: m.AwsCloudPage })));
const ModernizationPage = lazy(() => import('./services/software/pages/ModernizationPage').then(m => ({ default: m.ModernizationPage })));
const ElearningDemosPage = lazy(() => import('./services/elearning/pages/ElearningDemosPage').then(m => ({ default: m.ElearningDemosPage })));
const SoftwareDemosPage = lazy(() => import('./services/software/pages/SoftwareDemosPage').then(m => ({ default: m.SoftwareDemosPage })));
const MultimediaDemosPage = lazy(() => import('./services/multimedia/pages/MultimediaDemosPage').then(m => ({ default: m.MultimediaDemosPage })));
const DigitalMarketingDemosPage = lazy(() => import('./services/digital-marketing/pages/DigitalMarketingDemosPage').then(m => ({ default: m.DigitalMarketingDemosPage })));
const QaDemosPage = lazy(() => import('./services/qa/pages/QaDemosPage').then(m => ({ default: m.QaDemosPage })));
const VideoDemoPlayerPage = lazy(() => import('./components/video/VideoDemoPlayerPage').then(m => ({ default: m.VideoDemoPlayerPage })));
const EnterpriseSeoPage = lazy(() => import('./services/digital-marketing/pages/EnterpriseSeoPage').then(m => ({ default: m.EnterpriseSeoPage })));
const AiSearchGeoPage = lazy(() => import('./services/digital-marketing/pages/AiSearchGeoPage').then(m => ({ default: m.AiSearchGeoPage })));
const ContentStrategyPage = lazy(() => import('./services/digital-marketing/pages/ContentStrategyPage').then(m => ({ default: m.ContentStrategyPage })));
const PaidSearchPage = lazy(() => import('./services/digital-marketing/pages/PaidSearchPage').then(m => ({ default: m.PaidSearchPage })));
const SocialMarketingPage = lazy(() => import('./services/digital-marketing/pages/SocialMarketingPage').then(m => ({ default: m.SocialMarketingPage })));
const MarketingAutomationPage = lazy(() => import('./services/digital-marketing/pages/MarketingAutomationPage').then(m => ({ default: m.MarketingAutomationPage })));
const CroPage = lazy(() => import('./services/digital-marketing/pages/CroPage').then(m => ({ default: m.CroPage })));
const DigitalMarketingLandingPage = lazy(() => import('./services/digital-marketing/pages/DigitalMarketingLandingPage').then(m => ({ default: m.DigitalMarketingLandingPage })));
const MultimediaLandingPage = lazy(() => import('./services/multimedia/pages/MultimediaLandingPage').then(m => ({ default: m.MultimediaLandingPage })));
const GraphicDesignPage = lazy(() => import('./services/multimedia/pages/GraphicDesignPage').then(m => ({ default: m.GraphicDesignPage })));
const BrandIdentityPage = lazy(() => import('./services/multimedia/pages/BrandIdentityPage').then(m => ({ default: m.BrandIdentityPage })));
const UiUxDesignPage = lazy(() => import('./services/multimedia/pages/UiUxDesignPage').then(m => ({ default: m.UiUxDesignPage })));
const ElearningMediaPage = lazy(() => import('./services/multimedia/pages/ElearningMediaPage').then(m => ({ default: m.ElearningMediaPage })));
const MotionGraphicsPage = lazy(() => import('./services/multimedia/pages/MotionGraphicsPage').then(m => ({ default: m.MotionGraphicsPage })));
const ExplainerVideosPage = lazy(() => import('./services/multimedia/pages/ExplainerVideosPage').then(m => ({ default: m.ExplainerVideosPage })));
const TwoDAnimationPage = lazy(() => import('./services/multimedia/pages/TwoDAnimationPage').then(m => ({ default: m.TwoDAnimationPage })));
const ThreeDAnimationPage = lazy(() => import('./services/multimedia/pages/ThreeDAnimationPage').then(m => ({ default: m.ThreeDAnimationPage })));
const CorporateVideoPage = lazy(() => import('./services/multimedia/pages/CorporateVideoPage').then(m => ({ default: m.CorporateVideoPage })));
const AiVideoPage = lazy(() => import('./services/multimedia/pages/AiVideoPage').then(m => ({ default: m.AiVideoPage })));
const PostProductionPage = lazy(() => import('./services/multimedia/pages/PostProductionPage').then(m => ({ default: m.PostProductionPage })));
const QaLandingPage = lazy(() => import('./services/qa/pages/QaLandingPage').then(m => ({ default: m.QaLandingPage })));
const TestAutomationPage = lazy(() => import('./services/qa/pages/TestAutomationPage').then(m => ({ default: m.TestAutomationPage })));
const FunctionalTestingPage = lazy(() => import('./services/qa/pages/FunctionalTestingPage').then(m => ({ default: m.FunctionalTestingPage })));
const AppTestingPage = lazy(() => import('./services/qa/pages/AppTestingPage').then(m => ({ default: m.AppTestingPage })));
const AiTestingPage = lazy(() => import('./services/qa/pages/AiTestingPage').then(m => ({ default: m.AiTestingPage })));
const PerformanceTestingPage = lazy(() => import('./services/qa/pages/PerformanceTestingPage').then(m => ({ default: m.PerformanceTestingPage })));
const UiUxTestingPage = lazy(() => import('./services/qa/pages/UiUxTestingPage').then(m => ({ default: m.UiUxTestingPage })));
const AccessibilityTestingPage = lazy(() => import('./services/qa/pages/AccessibilityTestingPage').then(m => ({ default: m.AccessibilityTestingPage })));
const UatGovernancePage = lazy(() => import('./services/qa/pages/UatGovernancePage').then(m => ({ default: m.UatGovernancePage })));
const LegalPageTemplate = lazy(() => import('./components/templates/LegalPageTemplate').then(m => ({ default: m.LegalPageTemplate })));
const TrackerDashboard = lazy(() => import('./tracker/TrackerDashboard').then(m => ({ default: m.TrackerDashboard })));
const NotFoundPage = lazy(() => import('./components/ui/NotFoundPage').then(m => ({ default: m.NotFoundPage })));

export const App: React.FC = () => {
  const [isExperimental, setIsExperimental] = useState(false);
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [consultationTopic, setConsultationTopic] = useState('Enterprise Consultation');
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [contentMode, setContentMode] = useState<ContentMode>('balanced');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('exp') === '1' || window.location.hash.includes('experimental')) {
      setIsExperimental(true);
    }

    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Invisible First-Party Telemetry Track on Route Change
  useEffect(() => {
    if (!currentPath.startsWith('/admin')) {
      Telemetry.trackPageView(currentPath);

      if (currentPath.startsWith('/industries/')) {
        const ind = currentPath.replace('/industries/', '');
        Telemetry.trackIndustryView(ind, ind);
      } else if (currentPath.startsWith('/services/')) {
        const srv = currentPath.split('/').pop() || '';
        Telemetry.trackServiceView(srv, 'Enterprise Practice');
      }
    }
  }, [currentPath]);

  if (isExperimental) {
    return <ExperimentalHomepage />;
  }

  // Subdirectory normalization for live server deployment
  const isLiveSubdirectory =
    window.location.pathname.startsWith('/dev/website-transformation') ||
    window.location.pathname.startsWith('/website-transformation');
  const basePath = window.location.pathname.startsWith('/dev/website-transformation')
    ? '/dev/website-transformation'
    : window.location.pathname.startsWith('/website-transformation')
      ? '/website-transformation'
      : '';

  // Clean path: strip query strings, hashes, and trailing slashes
  const cleanPathWithoutQueryOrHash = currentPath.split('#')[0].split('?')[0];
  const rawNormalized = isLiveSubdirectory && cleanPathWithoutQueryOrHash.startsWith(basePath)
    ? cleanPathWithoutQueryOrHash.slice(basePath.length) || '/'
    : cleanPathWithoutQueryOrHash;
  const normalizedPath = rawNormalized.length > 1 ? rawNormalized.replace(/\/+$/, '') : rawNormalized;

  // Canonical Redirects:
  // 1. /company/contact -> /contact
  // 2. /insights -> /resources/insights
  // 3. /glossary -> /resources/glossary
  // 4. /resources/blog or /blog -> https://blog.hexalearn.com
  useEffect(() => {
    if (normalizedPath === '/company/contact' || normalizedPath.startsWith('/company/contact/')) {
      const search = window.location.search || '';
      const canonicalTarget = `${basePath}/contact${search}`;
      window.history.replaceState({}, '', canonicalTarget);
      setCurrentPath(canonicalTarget);
    } else if (normalizedPath === '/brochure' || normalizedPath === '/brochure/' || normalizedPath === '/brochures' || normalizedPath === '/brochures/' || normalizedPath === '/resources/brochure' || normalizedPath === '/resources/brochure/') {
      const search = window.location.search || '';
      const canonicalTarget = `${basePath}/resources/brochures${search}`;
      window.history.replaceState({}, '', canonicalTarget);
      setCurrentPath(canonicalTarget);
    } else if (normalizedPath === '/insights' || normalizedPath === '/insights/') {
      const search = window.location.search || '';
      const canonicalTarget = `${basePath}/resources/insights${search}`;
      window.history.replaceState({}, '', canonicalTarget);
      setCurrentPath(canonicalTarget);
    } else if (normalizedPath === '/glossary' || normalizedPath === '/glossary/') {
      const search = window.location.search || '';
      const canonicalTarget = `${basePath}/resources/glossary${search}`;
      window.history.replaceState({}, '', canonicalTarget);
      setCurrentPath(canonicalTarget);
    } else if (normalizedPath === '/resources/blog' || normalizedPath === '/resources/blog/' || normalizedPath === '/blog' || normalizedPath === '/blog/') {
      window.location.href = 'https://hexalearn.com/blog/';
    } else if (normalizedPath.startsWith('/case-studies/')) {
      const slugPart = normalizedPath.replace('/case-studies/', '');
      const legacyCaseStudyMap: Record<string, string> = {
        'amazon-systems-training-atrops': 'systems-training-employee-onboarding',
        'amazon-atrops': 'systems-training-employee-onboarding',
        'ikea-300-course-conversion': '300-course-conversion-retail',
        'usc-responsive-learning-dominknow': 'responsive-courses-dominknow-one',
        'usc-responsive-learning': 'responsive-courses-dominknow-one',
        'vaasa-exed-lms-customization-optimization': 'executive-education-lms-customization',
        'vaasa-exed-lms-customization': 'executive-education-lms-customization',
        'upliftk12-elementary-math-gamified-learning': 'elementary-math-gamified-learning',
        'upliftk12-math-gamified-learning': 'elementary-math-gamified-learning',
        'greatminds-k12-question-transformation-edulastic': 'k12-assessment-question-transformation',
        'greatminds-edulastic-transformation': 'k12-assessment-question-transformation',
        'committee-for-children-out-of-school-activities-contentful': 'out-of-school-activities-contentful-migration',
        'committee-for-children-contentful-migration': 'out-of-school-activities-contentful-migration',
        'hcl-unstructured-training-modernization-elearning': 'unstructured-training-modernization-elearning',
        'hcl-training-modernization-elearning': 'unstructured-training-modernization-elearning',
        'navala-travel-health': 'travel-healthcare-coordination-platform'
      };
      if (legacyCaseStudyMap[slugPart]) {
        const search = window.location.search || '';
        const canonicalTarget = `${basePath}/case-studies/${legacyCaseStudyMap[slugPart]}${search}`;
        window.history.replaceState({}, '', canonicalTarget);
        setCurrentPath(canonicalTarget);
      }
    }
  }, [normalizedPath, basePath]);

  // Central Route-Aware Enterprise SEO Engine Hook
  useRouteSEO(normalizedPath);

  // Check if viewing Website Development Tracker
  const searchParams = new URLSearchParams(window.location.search);
  const isTrackerRoute =
    normalizedPath === '/tracker' ||
    normalizedPath.startsWith('/tracker/') ||
    normalizedPath === '/status-tracker' ||
    currentPath.includes('/tracker') ||
    searchParams.get('tracker') === '1';

  if (isTrackerRoute) {
    return (
      <Suspense fallback={<div style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }} />}>
        <TrackerDashboard />
      </Suspense>
    );
  }

  // Check if viewing Admin Control Center or QA Quality Control Dashboard
  const isAdminRoute =
    normalizedPath === '/admin' ||
    normalizedPath.startsWith('/admin/') ||
    normalizedPath === '/qa' ||
    normalizedPath === '/quality-control' ||
    currentPath.includes('/admin') ||
    searchParams.get('admin') === '1' ||
    searchParams.get('qa') === '1';

  if (isAdminRoute) {
    return (
      <Suspense fallback={<div style={{ minHeight: '100vh', backgroundColor: '#000c22' }} />}>
        <AdminControlCenter onNavigatePublic={(route) => handleNavigate(route)} />
      </Suspense>
    );
  }

  const handleOpenConsultation = (topic: string = 'Enterprise Consultation') => {
    setConsultationTopic(topic);
    setIsConsultationModalOpen(true);
  };

  const handleNavigate = (route: string) => {
    const fullRoute = isLiveSubdirectory && route.startsWith('/') && !route.startsWith(basePath)
      ? `${basePath}${route}`
      : route;
    window.history.pushState({}, '', fullRoute);
    setCurrentPath(fullRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSection = (sectionId: string) => {
    if (normalizedPath !== '/') {
      const fullRoute = `${basePath}/#${sectionId}`;
      window.history.pushState({}, '', fullRoute);
      setCurrentPath(fullRoute);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // CoCraf product landing page (direct URL only — uses global Header/Footer + RouteSeoSynchronizer, not in nav menu)
  if (normalizedPath === '/cocraf' || normalizedPath.startsWith('/cocraf/')) {
    return (
      <BusinessFactsProvider>
        <RouteSeoSynchronizer route={normalizedPath} />
        <div className="hexalearn-app-root">
          <Header
            currentPath={currentPath}
            onOpenConsultation={() => handleOpenConsultation('CoCraf Inquiry')}
            onNavigateSection={handleNavigateSection}
            onNavigate={handleNavigate}
          />
          <Suspense fallback={<div style={{ minHeight: '100vh', backgroundColor: '#000c22' }} />}>
            <CoCrafLandingPage />
          </Suspense>
          <Footer
            onOpenConsultation={() => handleOpenConsultation('CoCraf Footer Inquiry')}
            onNavigate={handleNavigate}
          />
          <Modal
            isOpen={isConsultationModalOpen}
            onClose={() => setIsConsultationModalOpen(false)}
          >
            <ConsultationForm
              initialDepartment={consultationTopic}
              sourceRoute={normalizedPath}
              sourceSection={consultationTopic}
            />
          </Modal>
        </div>
      </BusinessFactsProvider>
    );
  }

  // Route Parsing based on normalized path
  const pathParts = normalizedPath.split('/').filter(Boolean);

  // 1. Service Pages (/services/... or /elearning/... etc.)
  let serviceSlug: string | null = null;
  if (pathParts.length >= 2 && (pathParts[0] === 'services' || pathParts[0] === 'elearning' || pathParts[0] === 'software' || pathParts[0] === 'qa' || pathParts[0] === 'multimedia' || pathParts[0] === 'digital-marketing' || pathParts[0] === 'marketing')) {
    serviceSlug = pathParts[pathParts.length - 1];
  }
  const currentServiceData = serviceSlug ? PRIORITY_SERVICES_DATA[serviceSlug] : null;

  // 2. Case Study Pages (/case-studies/...)
  let caseStudySlug: string | null = null;
  if (pathParts.length >= 2 && pathParts[0] === 'case-studies') {
    caseStudySlug = pathParts[1];
  }
  const currentCaseStudyData = caseStudySlug
    ? CASE_STUDIES_EXTENDED_DATA.find(cs => cs.slug === caseStudySlug || cs.id === caseStudySlug)
    : null;

  // 3. Industry Pages (/industries/...)
  let industrySlug: string | null = null;
  if (pathParts.length >= 2 && pathParts[0] === 'industries') {
    industrySlug = pathParts[1];
    const industryAliasMap: Record<string, string> = {
      'financial-services': 'bfsi',
      'banking': 'bfsi',
      'healthcare-pharma': 'healthcare-life-sciences',
      'healthcare': 'healthcare-life-sciences',
      'technology-saas': 'technology-software',
      'technology': 'technology-software',
      'manufacturing-automotive': 'automotive-manufacturing',
      'manufacturing': 'automotive-manufacturing',
      'retail-ecommerce': 'retail-consumer',
      'retail': 'retail-consumer',
      'education-publishing': 'education-edtech',
      'education': 'education-edtech',
      'energy': 'energy-utilities'
    };
    if (industrySlug && industryAliasMap[industrySlug]) {
      industrySlug = industryAliasMap[industrySlug];
    }
  }
  const currentIndustryData = industrySlug ? INDUSTRIES_DATA[industrySlug] : null;

  // 4. Job Vacancy Pages (/company/careers/...)
  let jobSlug: string | null = null;
  if (pathParts.length >= 3 && pathParts[0] === 'company' && pathParts[1] === 'careers') {
    jobSlug = pathParts[2];
  } else if (pathParts.length >= 2 && pathParts[0] === 'careers') {
    jobSlug = pathParts[1];
  }
  const currentJobData = jobSlug
    ? JOB_OPENINGS_DATA[jobSlug] || {
      id: jobSlug,
      slug: jobSlug,
      title: jobSlug.replace(/-/g, ' '),
      department: 'Enterprise Practice',
      location: 'Bhubaneswar',
      type: 'Full-Time',
      experience: '',
      summary: '',
      aboutRole: '',
      responsibilities: [],
      requiredSkills: [],
      preferredSkills: [],
      whatWeOffer: [],
      status: 'ACTIVE' as const
    }
    : null;

  // 5. Static Route Checks
  const isHome = normalizedPath === '/' || normalizedPath === '';
  const isBrochures = normalizedPath === '/resources/brochures' || normalizedPath === '/brochures' || normalizedPath === '/resources/brochure' || normalizedPath === '/brochure';
  const isInsights = normalizedPath === '/resources/insights' || normalizedPath === '/insights';
  const isGlossary = normalizedPath === '/resources/glossary' || normalizedPath === '/glossary';
  const isIndustriesListing = normalizedPath === '/industries' || (pathParts.length === 1 && pathParts[0] === 'industries');
  const isCaseStudiesListing = normalizedPath === '/case-studies' || (pathParts.length === 1 && pathParts[0] === 'case-studies');
  const isElearningLanding = normalizedPath === '/services/elearning' || (pathParts.length === 2 && pathParts[0] === 'services' && pathParts[1] === 'elearning');
  const isCustomSoftware = normalizedPath === '/services/software/custom-software' || normalizedPath === '/services/software/custom-software-development' || normalizedPath === '/custom-software' || serviceSlug === 'custom-software';
  const isWebApplication = normalizedPath === '/services/software/web-applications' || normalizedPath === '/services/software/web-application-development' || normalizedPath === '/services/software/web-apps' || normalizedPath === '/services/software/custom-web-apps' || normalizedPath === '/web-mobile' || normalizedPath === '/services/software/web-mobile' || serviceSlug === 'web-applications' || serviceSlug === 'web-apps';
  const isWebsiteDesignDev = normalizedPath === '/services/software/website-design-development' || normalizedPath === '/services/software/website-design' || normalizedPath === '/services/software/web-design-development' || serviceSlug === 'website-design-development';
  const isEnterpriseApps = normalizedPath === '/services/software/enterprise-applications' || normalizedPath === '/services/software/enterprise-portal-development' || normalizedPath === '/enterprise-platforms' || normalizedPath === '/services/software/enterprise-platforms' || serviceSlug === 'enterprise-applications';
  const isSaasDevelopment = normalizedPath === '/services/software/saas-development' || serviceSlug === 'saas-development';
  const isLearningTechnology = normalizedPath === '/services/software/learning-technology' || normalizedPath === '/services/elearning/lms-integration-tracking' || serviceSlug === 'learning-technology';
  const isLmsDevelopment = normalizedPath === '/services/software/lms-development' || serviceSlug === 'lms-development';
  const isMoodle = normalizedPath === '/services/software/moodle' || serviceSlug === 'moodle';
  const isAuthoringTools = normalizedPath === '/services/software/authoring-tools' || serviceSlug === 'authoring-tools';
  const isAiApplications = normalizedPath === '/services/software/ai-applications' || normalizedPath === '/data-services' || normalizedPath === '/services/software/data-services' || serviceSlug === 'ai-applications';
  const isMobileApps = normalizedPath === '/services/software/mobile-apps' || serviceSlug === 'mobile-apps';
  const isApis = normalizedPath === '/services/software/apis' || normalizedPath === '/services/software/api-integration' || normalizedPath === '/services/software/cloud-api-integration' || normalizedPath === '/api-integrations' || normalizedPath === '/services/software/api-integrations' || serviceSlug === 'apis' || serviceSlug === 'api-integration';
  const isAwsCloud = normalizedPath === '/services/software/aws-cloud' || normalizedPath === '/services/software/cloud-architecture' || normalizedPath === '/cloud-devops' || normalizedPath === '/services/software/cloud-devops' || serviceSlug === 'aws-cloud' || serviceSlug === 'cloud-architecture';
  const isModernization = normalizedPath === '/services/software/modernization' || normalizedPath === '/services/software/legacy-modernization' || serviceSlug === 'modernization' || serviceSlug === 'legacy-modernization';
  const isSoftwareLanding = normalizedPath === '/services/software' || normalizedPath === '/services/software-engineering' || (pathParts.length === 2 && pathParts[0] === 'services' && (pathParts[1] === 'software' || pathParts[1] === 'software-engineering'));
  const isEnterpriseSeo = normalizedPath === '/services/marketing/enterprise-seo' || normalizedPath === '/services/digital-marketing/enterprise-seo' || normalizedPath === '/services/marketing/seo' || serviceSlug === 'enterprise-seo';
  const isAiSearchGeo = normalizedPath === '/services/marketing/ai-search-geo' || normalizedPath === '/services/digital-marketing/ai-search-geo' || normalizedPath === '/services/marketing/geo' || serviceSlug === 'ai-search-geo';
  const isContentStrategy = normalizedPath === '/services/marketing/content-strategy' || normalizedPath === '/services/digital-marketing/content-strategy' || normalizedPath === '/services/marketing/content' || serviceSlug === 'content-strategy';
  const isPaidSearch = normalizedPath === '/services/marketing/paid-search' || normalizedPath === '/services/digital-marketing/paid-search' || normalizedPath === '/services/marketing/ppc' || serviceSlug === 'paid-search';
  const isSocialMarketing = normalizedPath === '/services/marketing/social-marketing' || normalizedPath === '/services/digital-marketing/social-marketing' || normalizedPath === '/services/marketing/social' || serviceSlug === 'social-marketing';
  const isMarketingAutomation = normalizedPath === '/services/marketing/automation' || normalizedPath === '/services/digital-marketing/automation' || normalizedPath === '/services/marketing/marketing-automation' || serviceSlug === 'automation' || serviceSlug === 'marketing-automation';
  const isCro = normalizedPath === '/services/marketing/cro' || normalizedPath === '/services/digital-marketing/cro' || normalizedPath === '/services/marketing/conversion-rate-optimization' || serviceSlug === 'cro';
  const isDigitalMarketingLanding = normalizedPath === '/services/digital-marketing' || normalizedPath === '/services/marketing' || normalizedPath === '/digital-marketing' || normalizedPath === '/marketing' || (pathParts.length === 2 && pathParts[0] === 'services' && (pathParts[1] === 'digital-marketing' || pathParts[1] === 'marketing')) || (pathParts.length === 1 && (pathParts[0] === 'digital-marketing' || pathParts[0] === 'marketing'));
  const isMultimediaLanding = normalizedPath === '/services/multimedia-creative' || normalizedPath === '/services/multimedia' || normalizedPath === '/multimedia' || (pathParts.length === 2 && pathParts[0] === 'services' && (pathParts[1] === 'multimedia' || pathParts[1] === 'multimedia-creative')) || (pathParts.length === 1 && (pathParts[0] === 'multimedia' || pathParts[0] === 'multimedia-creative'));
  const isGraphicDesign = normalizedPath === '/services/multimedia/graphic-design' || serviceSlug === 'graphic-design';
  const isBrandIdentity = normalizedPath === '/services/multimedia/brand-identity' || serviceSlug === 'brand-identity';
  const isUiUxDesign = normalizedPath === '/services/multimedia/ui-ux' || serviceSlug === 'ui-ux';
  const isElearningMedia = normalizedPath === '/services/multimedia/elearning-media' || serviceSlug === 'elearning-media';
  const isMotionGraphics = normalizedPath === '/services/multimedia/motion-graphics' || serviceSlug === 'motion-graphics';
  const isExplainerVideos = normalizedPath === '/services/multimedia/explainer-videos' || serviceSlug === 'explainer-videos';
  const isTwoDAnimation = normalizedPath === '/services/multimedia/2d-animation' || serviceSlug === '2d-animation';
  const isThreeDAnimation = normalizedPath === '/services/multimedia/3d-animation' || serviceSlug === '3d-animation';
  const isCorporateVideo = normalizedPath === '/services/multimedia/corporate-video' || serviceSlug === 'corporate-video';
  const isAiVideo = normalizedPath === '/services/multimedia/ai-video' || serviceSlug === 'ai-video';
  const isPostProduction = normalizedPath === '/services/multimedia/post-production' || serviceSlug === 'post-production';
  const isTestAutomation = normalizedPath === '/services/qa/test-automation' || serviceSlug === 'test-automation';
  const isFunctionalTesting = normalizedPath === '/services/qa/functional-testing' || serviceSlug === 'functional-testing';
  const isAppTesting = normalizedPath === '/services/qa/app-testing' || serviceSlug === 'app-testing';
  const isAiTesting = normalizedPath === '/services/qa/ai-testing' || serviceSlug === 'ai-testing';
  const isPerformanceTesting = normalizedPath === '/services/qa/performance-testing' || serviceSlug === 'performance-testing';
  const isUiUxTesting = normalizedPath === '/services/qa/ui-ux-testing' || serviceSlug === 'ui-ux-testing';
  const isAccessibilityTesting = normalizedPath === '/services/qa/accessibility-testing' || serviceSlug === 'accessibility-testing';
  const isUatGovernance = normalizedPath === '/services/qa/uat-governance' || serviceSlug === 'uat-governance';
  const isQaLanding = normalizedPath === '/services/qa-quality-engineering' || normalizedPath === '/services/qa' || normalizedPath === '/services/qa-engineering' || (pathParts.length === 2 && pathParts[0] === 'services' && (pathParts[1] === 'qa' || pathParts[1] === 'qa-quality-engineering' || pathParts[1] === 'qa-engineering'));
  const isElearningDemos = normalizedPath === '/elearning/demos' || normalizedPath === '/services/elearning/demos' || (pathParts.length === 2 && pathParts[0] === 'elearning' && pathParts[1] === 'demos') || (pathParts.length === 3 && pathParts[0] === 'services' && pathParts[1] === 'elearning' && pathParts[2] === 'demos') || normalizedPath.startsWith('/elearning/demos');
  const isSoftwareDemos = normalizedPath === '/software/demos' || normalizedPath === '/services/software/demos' || (pathParts.length === 2 && pathParts[0] === 'software' && pathParts[1] === 'demos') || (pathParts.length === 3 && pathParts[0] === 'services' && pathParts[1] === 'software' && pathParts[2] === 'demos') || normalizedPath.startsWith('/software/demos');
  const isMultimediaDemos = normalizedPath === '/multimedia/demos' || normalizedPath === '/services/multimedia/demos' || (pathParts.length === 2 && pathParts[0] === 'multimedia' && pathParts[1] === 'demos') || (pathParts.length === 3 && pathParts[0] === 'services' && pathParts[1] === 'multimedia' && pathParts[2] === 'demos') || normalizedPath.startsWith('/multimedia/demos') || normalizedPath.includes('multimedia/demos');
  const isDigitalMarketingDemos = normalizedPath === '/digital-marketing/demos' || normalizedPath === '/services/digital-marketing/demos' || normalizedPath === '/digital-growth/demos' || normalizedPath === '/services/digital-growth/demos' || (pathParts.length === 2 && (pathParts[0] === 'digital-marketing' || pathParts[0] === 'digital-growth') && pathParts[1] === 'demos') || (pathParts.length === 3 && pathParts[0] === 'services' && (pathParts[1] === 'digital-marketing' || pathParts[1] === 'digital-growth') && pathParts[2] === 'demos') || normalizedPath.startsWith('/digital-marketing/demos') || normalizedPath.startsWith('/digital-growth/demos');
  const isQaDemos = normalizedPath === '/qa/demos' || normalizedPath === '/services/qa/demos' || (pathParts.length === 2 && pathParts[0] === 'qa' && pathParts[1] === 'demos') || (pathParts.length === 3 && pathParts[0] === 'services' && pathParts[1] === 'qa' && pathParts[2] === 'demos') || normalizedPath.startsWith('/qa/demos');
  const isVideoPlayer =
    normalizedPath === '/demos/video-player' ||
    normalizedPath === '/demo-player' ||
    normalizedPath === '/demos/player' ||
    (pathParts.length >= 2 && pathParts[0] === 'demos' && (pathParts[1] === 'video-player' || pathParts[1] === 'player')) ||
    normalizedPath.startsWith('/demos/video-player') ||
    normalizedPath.startsWith('/demo-player');
  const isAboutHexaLearn = normalizedPath === '/about-hexalearn' || normalizedPath === '/company/about' || normalizedPath.includes('about-hexalearn') || normalizedPath.includes('company/about');
  const isLeadership = normalizedPath === '/leadership' || normalizedPath === '/company/leadership' || normalizedPath.includes('company/leadership') || normalizedPath.includes('/leadership');
  const isWhyHexaLearn = normalizedPath === '/why-hexalearn' || normalizedPath.includes('why-hexalearn');
  const isQualitySecurity = normalizedPath === '/quality-security' || normalizedPath === '/quality-security-compliance' || normalizedPath === '/company/quality-security' || normalizedPath.includes('company/quality-security');
  const isGlobalPresence = normalizedPath === '/global-reach' || normalizedPath === '/global-presence' || normalizedPath === '/global-client-reach' || normalizedPath === '/company/global-presence' || normalizedPath === '/company/global-reach' || normalizedPath === '/company/global-client-reach' || normalizedPath.includes('global-reach') || normalizedPath.includes('global-presence') || normalizedPath.includes('global-client-reach');
  const isHowWeWork = normalizedPath === '/how-we-work' || normalizedPath === '/company/how-we-work' || normalizedPath.includes('how-we-work');
  const isCareers = (normalizedPath === '/careers' || normalizedPath === '/company/careers' || normalizedPath.includes('careers')) && !currentJobData;
  const isLifeAtHexaLearn = normalizedPath === '/life-at-hexalearn' || normalizedPath === '/company/life-at-hexalearn' || normalizedPath.includes('life-at-hexalearn');
  const isExpertise = normalizedPath === '/our-expertise' || normalizedPath === '/expertise' || normalizedPath === '/services' || normalizedPath.includes('our-expertise');
  const isContact = normalizedPath === '/contact';
  const isPrivacyPolicy =
    normalizedPath === '/privacy-policy' ||
    normalizedPath.startsWith('/privacy') ||
    normalizedPath.includes('privacy-policy');
  const isTerms =
    normalizedPath === '/terms' ||
    normalizedPath.startsWith('/terms') ||
    normalizedPath.includes('terms-of-service') ||
    normalizedPath.includes('terms-and-conditions');
  const isDisclaimer =
    normalizedPath === '/disclaimer' ||
    normalizedPath.startsWith('/disclaimer') ||
    normalizedPath.includes('disclaimer');
  const isSitemap =
    normalizedPath === '/sitemap' ||
    normalizedPath === '/site-map' ||
    normalizedPath.startsWith('/sitemap') ||
    normalizedPath.startsWith('/site-map') ||
    normalizedPath.includes('sitemap') ||
    normalizedPath.includes('site-map');

  return (
    <BusinessFactsProvider>
      <RouteSeoSynchronizer route={normalizedPath} />
      <div className="hexalearn-app-root">
        {/* 01. Enterprise Navigation Header */}
        <Header
          currentPath={currentPath}
          onOpenConsultation={() => handleOpenConsultation('Header Action')}
          onNavigateSection={handleNavigateSection}
          onNavigate={handleNavigate}
        />

        {/* Main Content: Dynamic Enterprise Route Rendering or Frozen Homepage */}
        {isContact ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <ContactPage
                onOpenConsultation={handleOpenConsultation}
                onNavigate={handleNavigate}
              />
            </Suspense>
          </main>
        ) : isPrivacyPolicy ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <LegalPageTemplate
                type="privacy-policy"
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isTerms ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <LegalPageTemplate
                type="terms"
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isDisclaimer ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <LegalPageTemplate
                type="disclaimer"
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isSitemap ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <LegalPageTemplate
                type="sitemap"
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isExpertise ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <ExpertisePage
                onOpenConsultation={handleOpenConsultation}
                onNavigate={handleNavigate}
              />
            </Suspense>
          </main>
        ) : currentIndustryData ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <IndustryPageTemplate
                data={currentIndustryData}
                onOpenConsultation={handleOpenConsultation}
                onNavigate={handleNavigate}
              />
            </Suspense>
          </main>
        ) : isIndustriesListing ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <IndustriesListing
                onSelectIndustry={(slug) => handleNavigate(`/industries/${slug}`)}
                onOpenConsultation={handleOpenConsultation}
                onNavigate={handleNavigate}
              />
            </Suspense>
          </main>
        ) : currentCaseStudyData ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <CaseStudyPageTemplate
                data={currentCaseStudyData}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isBrochures ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <BrochuresPage
                onOpenConsultation={handleOpenConsultation}
                onNavigate={handleNavigate}
              />
            </Suspense>
          </main>
        ) : isInsights ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <InsightsPage
                onOpenConsultation={handleOpenConsultation}
                onNavigate={handleNavigate}
              />
            </Suspense>
          </main>
        ) : isGlossary ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <GlossaryPage
                onOpenConsultation={handleOpenConsultation}
                onNavigate={handleNavigate}
              />
            </Suspense>
          </main>
        ) : isCaseStudiesListing ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <CaseStudiesListing
                onSelectCaseStudy={(slug) => handleNavigate(`/case-studies/${slug}`)}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isAboutHexaLearn ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <AboutHexaLearnPage
                onOpenConsultation={handleOpenConsultation}
                onNavigate={handleNavigate}
              />
            </Suspense>
          </main>
        ) : isLeadership ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <LeadershipPage
                onOpenConsultation={handleOpenConsultation}
                onNavigate={handleNavigate}
              />
            </Suspense>
          </main>
        ) : isWhyHexaLearn ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <WhyHexaLearnPage
                onOpenConsultation={handleOpenConsultation}
                onNavigate={handleNavigate}
              />
            </Suspense>
          </main>
        ) : isQualitySecurity ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <QualitySecurityPage
                onOpenConsultation={handleOpenConsultation}
                onNavigate={handleNavigate}
              />
            </Suspense>
          </main>
        ) : isGlobalPresence ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <GlobalPresencePage
                onOpenConsultation={handleOpenConsultation}
                onNavigate={handleNavigate}
              />
            </Suspense>
          </main>
        ) : isHowWeWork ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <HowWeWorkPage
                onOpenConsultation={handleOpenConsultation}
                onNavigate={handleNavigate}
              />
            </Suspense>
          </main>
        ) : currentJobData ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <JobDetailPage
                job={currentJobData}
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isCareers ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <CareersPage
                onOpenConsultation={handleOpenConsultation}
                onNavigate={handleNavigate}
              />
            </Suspense>
          </main>
        ) : isLifeAtHexaLearn ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <LifeAtHexaLearnPage
                onOpenConsultation={handleOpenConsultation}
                onNavigate={handleNavigate}
              />
            </Suspense>
          </main>
        ) : isElearningDemos ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <ElearningDemosPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isSoftwareDemos ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <SoftwareDemosPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isVideoPlayer ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh', backgroundColor: '#030a1a' }} />}>
              <VideoDemoPlayerPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isMultimediaDemos ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <MultimediaDemosPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isDigitalMarketingDemos ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <DigitalMarketingDemosPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isQaDemos ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <QaDemosPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isElearningLanding ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <ElearningLandingPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isCustomSoftware ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <CustomSoftwarePage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isWebsiteDesignDev ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <WebsiteDesignDevelopmentPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isWebApplication ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <WebApplicationPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isEnterpriseApps ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <EnterpriseApplicationsPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isSaasDevelopment ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <SaasDevelopmentPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isLearningTechnology ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <LearningTechnologyPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isLmsDevelopment ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <LmsDevelopmentPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isMoodle ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <MoodlePage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isAuthoringTools ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <AuthoringToolsPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isAiApplications ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <AiApplicationsPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isMobileApps ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <MobileAppsPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isApis ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <ApisPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isAwsCloud ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <AwsCloudPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isModernization ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <ModernizationPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isSoftwareLanding ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <SoftwareLandingPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isEnterpriseSeo ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <EnterpriseSeoPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isAiSearchGeo ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <AiSearchGeoPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isContentStrategy ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <ContentStrategyPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isPaidSearch ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <PaidSearchPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isSocialMarketing ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <SocialMarketingPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isMarketingAutomation ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <MarketingAutomationPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isCro ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <CroPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isDigitalMarketingLanding ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <DigitalMarketingLandingPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isMultimediaLanding ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <MultimediaLandingPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isGraphicDesign ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <GraphicDesignPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isBrandIdentity ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <BrandIdentityPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isUiUxDesign ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <UiUxDesignPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isElearningMedia ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <ElearningMediaPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isMotionGraphics ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <MotionGraphicsPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isExplainerVideos ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <ExplainerVideosPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isTwoDAnimation ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <TwoDAnimationPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isThreeDAnimation ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <ThreeDAnimationPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isCorporateVideo ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <CorporateVideoPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isAiVideo ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <AiVideoPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isPostProduction ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <PostProductionPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isQaLanding ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <QaLandingPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isTestAutomation ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <TestAutomationPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isFunctionalTesting ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <FunctionalTestingPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isAppTesting ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <AppTestingPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isAiTesting ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <AiTestingPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isPerformanceTesting ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <PerformanceTestingPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isUiUxTesting ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <UiUxTestingPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isAccessibilityTesting ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <AccessibilityTestingPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : isUatGovernance ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <UatGovernancePage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            </Suspense>
          </main>
        ) : currentServiceData ? (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <ServicePageTemplate
                data={currentServiceData}
                onOpenConsultation={handleOpenConsultation}
                onNavigate={handleNavigate}
              />
            </Suspense>
          </main>
        ) : isHome ? (
          <main>
            {/* 01. Who is HexaLearn?: Hero & Strategic Differentiator */}
            <Hero
              onOpenConsultation={() => handleOpenConsultation('Header Action')}
              onNavigate={handleNavigate}
              contentMode={contentMode}
            />

            {/* 02. Why should I trust HexaLearn?: Enterprise Credibility & ISO Strip */}
            <CredibilityStrip />

            {/* 03. What enterprise problems can HexaLearn solve?: Enterprise Problems We Solve */}
            <EnterpriseProblems
              onOpenConsultation={handleOpenConsultation}
              contentMode={contentMode}
            />

            {/* 04. Why can HexaLearn solve them?: Integrated Capability Ecosystem */}
            <CapabilityEcosystem
              onOpenConsultation={handleOpenConsultation}
              onExploreDepartment={(deptId) => handleNavigateSection(deptId)}
              onNavigate={handleNavigate}
              contentMode={contentMode}
            />

            {/* 05. How does HexaLearn deliver & how do clients engage?: How We Work & Flexible Engagement */}
            <HowWeWork
              onOpenConsultation={handleOpenConsultation}
              contentMode={contentMode}
            />

            {/* 06. What technology & innovation differentiates HexaLearn?: Monolithic Layered Technology Stack (Phase 2P) */}
            <LayeredTechnologyArchitecture
              onOpenConsultation={handleOpenConsultation}
              onNavigate={handleNavigate}
              contentMode={contentMode}
            />

            {/* 07. What has HexaLearn actually delivered?: Proven Enterprise Delivery & Case Studies */}
            <CaseStudies
              onOpenConsultation={handleOpenConsultation}
              onNavigate={handleNavigate}
              contentMode={contentMode}
            />

            {/* 08. Proof, Not Promises: Enterprise Audit Ledger & Quantified Testimonial Bento */}
            <TestimonialsLedgerProof onOpenConsultation={handleOpenConsultation} />

            {/* 09. Where does HexaLearn operate?: Cross-Sector Depth & Global Delivery */}
            <GlobalIntelligenceField
              onOpenConsultation={handleOpenConsultation}
              onNavigate={handleNavigate}
              contentMode={contentMode}
            />

            {/* 10. What should the enterprise do next?: Consultative Enterprise CTA */}
            <EnterpriseCTA
              onOpenConsultation={() => handleOpenConsultation('Enterprise Challenge Form')}
              onNavigate={handleNavigate}
              contentMode={contentMode}
            />
          </main>
        ) : (
          <main>
            <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
              <NotFoundPage onNavigate={handleNavigate} />
            </Suspense>
          </main>
        )}

        {/* 11. Enterprise Footer */}
        <Footer
          onOpenConsultation={() => handleOpenConsultation('Footer Inquiry')}
          onNavigate={handleNavigate}
        />

        {/* Floating Free Consultation Quick Action Trigger */}
        <button
          className="floating-consultation-btn"
          onClick={() => handleOpenConsultation('Quick Floating Consultation')}
          style={{
            position: 'fixed',
            right: '0',
            top: '50%',
            transform: 'translateY(-50%) rotate(-90deg)',
            transformOrigin: 'bottom right',
            zIndex: 99,
            background: 'linear-gradient(135deg, var(--brand-navy-950, #000c22) 0%, var(--brand-blue-600, #004593) 100%)',
            color: '#ffffff',
            padding: '10px 22px',
            border: '1.5px solid var(--border-accent)',
            borderBottom: 'none',
            borderRadius: '8px 8px 0 0',
            fontSize: '13px',
            fontWeight: 800,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            boxShadow: '-4px 0 20px rgba(0, 18, 56, 0.35)',
            transition: 'all 0.25s ease',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'linear-gradient(135deg, var(--brand-navy-950, #000c22) 0%, var(--brand-blue-700, #003370) 100%)';
            e.currentTarget.style.color = '#ffffff';
            e.currentTarget.style.borderColor = 'var(--brand-accent-vibrant, #67C84A)';
            e.currentTarget.style.boxShadow = '-6px 0 25px rgba(103, 200, 74, 0.35)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'linear-gradient(135deg, var(--brand-navy-950, #000c22) 0%, var(--brand-blue-600, #004593) 100%)';
            e.currentTarget.style.color = '#ffffff';
            e.currentTarget.style.borderColor = 'var(--border-accent)';
            e.currentTarget.style.boxShadow = '-4px 0 20px rgba(0, 18, 56, 0.35)';
          }}
        >
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--brand-accent-vibrant, #67C84A)', boxShadow: '0 0 8px #67C84A', flexShrink: 0 }} />
          <span>Talk to an Expert</span>
        </button>

        {/* Interactive Consultation Modal */}
        <Modal
          isOpen={isConsultationModalOpen}
          onClose={() => setIsConsultationModalOpen(false)}
        >
          <ConsultationForm
            initialDepartment={consultationTopic}
            sourceRoute={normalizedPath}
            sourceSection={consultationTopic}
            serviceContext={currentServiceData?.title || undefined}
            industryContext={currentIndustryData?.name || undefined}
            caseStudyId={currentCaseStudyData?.slug || undefined}
            onSuccess={() => setIsConsultationModalOpen(false)}
            isModal={true}
          />
        </Modal>

        {/* Official HexaLearn AI Chatbot Widget (Removed per user issue sheet request) */}
        {/* <ChatbotWidget /> */}
      </div>
    </BusinessFactsProvider>
  );
};
