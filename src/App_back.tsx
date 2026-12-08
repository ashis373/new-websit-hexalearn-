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

// P0.1 Optimization: Lazy-load secondary pages and heavy administrative tooling
const AdminControlCenter = lazy(() => import('./components/admin/AdminControlCenter').then(m => ({ default: m.AdminControlCenter })));
const ExperimentalHomepage = lazy(() => import('./components/ExperimentalHomepage').then(m => ({ default: m.ExperimentalHomepage })));
const ServicePageTemplate = lazy(() => import('./components/templates/ServicePageTemplate').then(m => ({ default: m.ServicePageTemplate })));
const CaseStudyPageTemplate = lazy(() => import('./components/templates/CaseStudyPageTemplate').then(m => ({ default: m.CaseStudyPageTemplate })));
const IndustryPageTemplate = lazy(() => import('./components/templates/IndustryPageTemplate').then(m => ({ default: m.IndustryPageTemplate })));

// Lazy-load secondary subpages
const InsightsPage = lazy(() => import('./pages/resources/Insights').then(m => ({ default: m.InsightsPage })));
const GlossaryPage = lazy(() => import('./pages/resources/Glossary').then(m => ({ default: m.GlossaryPage })));
const CaseStudiesListing = lazy(() => import('./pages/resources/CaseStudies').then(m => ({ default: m.CaseStudiesListing })));

const IndustriesListing = lazy(() => import('./pages/industries/Industries').then(m => ({ default: m.IndustriesListing })));
const WhyHexaLearnPage = lazy(() => import('./pages/why-hexalearn/WhyHexaLearn').then(m => ({ default: m.WhyHexaLearnPage })));
const QualitySecurityPage = lazy(() => import('./services/qa/pages/QualitySecurity').then(m => ({ default: m.QualitySecurityPage })));
const GlobalPresencePage = lazy(() => import('./pages/company/GlobalPresence').then(m => ({ default: m.GlobalPresencePage })));
const HowWeWorkPage = lazy(() => import('./pages/company/HowWeWork').then(m => ({ default: m.HowWeWorkPage })));
const CareersPage = lazy(() => import('./pages/company/Careers').then(m => ({ default: m.CareersPage })));
const JobDetailPage = lazy(() => import('./pages/company/JobDetail').then(m => ({ default: m.JobDetailPage })));
const AboutHexaLearnPage = lazy(() => import('./pages/company/AboutHexaLearn').then(m => ({ default: m.AboutHexaLearnPage })));
const ExpertisePage = lazy(() => import('./pages/expertise/Expertise').then(m => ({ default: m.ExpertisePage })));
const ContactPage = lazy(() => import('./pages/contact/Contact').then(m => ({ default: m.ContactPage })));
const ElearningLandingPage = lazy(() => import('./services/elearning/pages/ElearningLandingPage').then(m => ({ default: m.ElearningLandingPage })));
const SoftwareLandingPage = lazy(() => import('./services/software/pages/SoftwareLandingPage').then(m => ({ default: m.SoftwareLandingPage })));
const ElearningDemosPage = lazy(() => import('./services/elearning/pages/ElearningDemosPage').then(m => ({ default: m.ElearningDemosPage })));
const LegalPageTemplate = lazy(() => import('./components/templates/LegalPageTemplate').then(m => ({ default: m.LegalPageTemplate })));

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
  const isLiveSubdirectory = window.location.pathname.startsWith('/dev/website-transformation');
  const basePath = isLiveSubdirectory ? '/dev/website-transformation' : '';
  const normalizedPath = isLiveSubdirectory && currentPath.startsWith(basePath) 
    ? currentPath.slice(basePath.length) || '/' 
    : currentPath;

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
      window.location.href = 'https://blog.hexalearn.com';
    }
  }, [normalizedPath, basePath]);

  // Central Route-Aware Enterprise SEO Engine Hook
  useRouteSEO(normalizedPath);

  // Check if viewing Admin Control Center or QA Quality Control Dashboard
  const searchParams = new URLSearchParams(window.location.search);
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

  // Route Parsing based on normalized path
  const pathParts = normalizedPath.split('/').filter(Boolean);

  // 1. Service Pages (/services/...)
  let serviceSlug: string | null = null;
  if (pathParts.length >= 2 && pathParts[0] === 'services') {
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
  }
  const currentIndustryData = industrySlug ? INDUSTRIES_DATA[industrySlug] : null;

  // 4. Job Vacancy Pages (/company/careers/...)
  let jobSlug: string | null = null;
  if (pathParts.length >= 3 && pathParts[0] === 'company' && pathParts[1] === 'careers') {
    jobSlug = pathParts[2];
  } else if (pathParts.length >= 2 && pathParts[0] === 'careers') {
    jobSlug = pathParts[1];
  }
  const currentJobData = jobSlug ? JOB_OPENINGS_DATA[jobSlug] : null;

  // 5. Static Route Checks
  const isInsights = normalizedPath === '/resources/insights' || normalizedPath === '/insights';
  const isGlossary = normalizedPath === '/resources/glossary' || normalizedPath === '/glossary';
  const isIndustriesListing = normalizedPath === '/industries' || (pathParts.length === 1 && pathParts[0] === 'industries');
  const isCaseStudiesListing = normalizedPath === '/case-studies' || (pathParts.length === 1 && pathParts[0] === 'case-studies');
  const isElearningLanding = normalizedPath === '/services/elearning' || (pathParts.length === 2 && pathParts[0] === 'services' && pathParts[1] === 'elearning');
  const isSoftwareLanding = normalizedPath === '/services/software' || normalizedPath === '/services/software-engineering' || (pathParts.length === 2 && pathParts[0] === 'services' && (pathParts[1] === 'software' || pathParts[1] === 'software-engineering'));
  const isElearningDemos = normalizedPath === '/elearning/demos' || (pathParts.length === 2 && pathParts[0] === 'elearning' && pathParts[1] === 'demos') || normalizedPath.startsWith('/elearning/demos');
  const isAboutHexaLearn = normalizedPath === '/about-hexalearn' || normalizedPath === '/company/about' || normalizedPath.includes('about-hexalearn') || normalizedPath.includes('company/about');
  const isWhyHexaLearn = normalizedPath === '/why-hexalearn' || normalizedPath.includes('why-hexalearn');
  const isQualitySecurity = normalizedPath === '/quality-security-compliance' || normalizedPath === '/company/quality-security' || normalizedPath.includes('quality-security');
  const isGlobalPresence = normalizedPath === '/global-reach' || normalizedPath === '/global-presence' || normalizedPath === '/company/global-presence' || normalizedPath.includes('global-reach') || normalizedPath.includes('global-presence');
  const isHowWeWork = normalizedPath === '/how-we-work' || normalizedPath === '/company/how-we-work' || normalizedPath.includes('how-we-work');
  const isCareers = (normalizedPath === '/careers' || normalizedPath === '/company/careers' || normalizedPath.includes('careers')) && !currentJobData;
  const isExpertise = normalizedPath === '/our-expertise' || normalizedPath === '/expertise' || normalizedPath.includes('our-expertise');
  const isContact = normalizedPath === '/contact';
  const isPrivacyPolicy = normalizedPath === '/privacy-policy' || normalizedPath.startsWith('/privacy');
  const isTerms = normalizedPath === '/terms' || normalizedPath.startsWith('/terms');
  const isDisclaimer = normalizedPath === '/disclaimer' || normalizedPath.startsWith('/disclaimer');
  const isSitemap = normalizedPath === '/sitemap' || normalizedPath === '/site-map' || normalizedPath.startsWith('/sitemap') || normalizedPath.startsWith('/site-map');

  return (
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
      ) : isElearningDemos ? (
        <main>
          <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
            <ElearningDemosPage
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
      ) : isSoftwareLanding ? (
        <main>
          <Suspense fallback={<div style={{ minHeight: '80vh' }} />}>
            <SoftwareLandingPage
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
      ) : (
        <main>
          {/* 01. Who is HexaLearn?: Hero & Strategic Differentiator */}
          <Hero
            onOpenConsultation={() => handleOpenConsultation('Hero Executive Consultation')}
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
      )}

      {/* 11. Enterprise Footer */}
      <Footer 
        onOpenConsultation={() => handleOpenConsultation('Footer Inquiry')} 
        onNavigate={handleNavigate}
      />

      {/* Floating Free Consultation Quick Action Trigger */}
      <button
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
          caseStudyId={currentCaseStudyData?.id || undefined}
          onSuccess={() => setIsConsultationModalOpen(false)}
          isModal={true}
        />
      </Modal>

      {/* Official HexaLearn AI Chatbot Widget */}
      <ChatbotWidget />
    </div>
  );
};
