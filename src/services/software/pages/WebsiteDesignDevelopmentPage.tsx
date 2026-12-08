import React, { useEffect } from 'react';
import {
  WebsiteDesignHero,
  WebsiteSolutionsSection,
  WebsiteCreationJourney,
  WebsiteCapabilitiesSection,
  WebsiteTechStackSection,
  WebsiteProcessAndAdvantage,
  WebsiteDesignCta
} from '../components/website-design-development';

interface WebsiteDesignDevelopmentPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const WebsiteDesignDevelopmentPage: React.FC<WebsiteDesignDevelopmentPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = 'Website Design & Development | Software Engineering | HexaLearn';
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Website Design & Development Inquiry');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  const handleExploreCapabilities = () => {
    const el = document.getElementById('section-capabilities');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="website-design-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        width: '100%',
        maxWidth: '100vw',
        overflowX: 'hidden',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — HERO */}
      <WebsiteDesignHero
        onStartProject={handleStartProject}
        onExploreCapabilities={handleExploreCapabilities}
        onNavigate={onNavigate}
      />

      {/* SECTION 02 — COMPLETE WEBSITE SOLUTIONS */}
      <WebsiteSolutionsSection />

      {/* SECTION 03 — FROM DESIGN TO DEVELOPMENT */}
      <WebsiteCreationJourney />

      {/* SECTION 04 — WEBSITE DESIGN & DEVELOPMENT CAPABILITIES */}
      <WebsiteCapabilitiesSection />

      {/* SECTION 05 — TECHNOLOGY STACK */}
      <WebsiteTechStackSection />

      {/* SECTIONS 06 & 07 — DEVELOPMENT PROCESS & WHY CHOOSE HEXALEARN */}
      <WebsiteProcessAndAdvantage />

      {/* SECTION 08 — FINAL CTA */}
      <WebsiteDesignCta onStartProject={handleStartProject} />
    </div>
  );
};

export default WebsiteDesignDevelopmentPage;
