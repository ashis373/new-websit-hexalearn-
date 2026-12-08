import React, { useEffect } from 'react';
import {
  LmsHero,
  LmsCapabilities,
  LmsArchitecture,
  LmsFaq,
  LmsCta
} from '../components/lms-development';

interface LmsDevelopmentPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const LmsDevelopmentPage: React.FC<LmsDevelopmentPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "LMS Development & Multi-Tenant Portals | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('LMS Development Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="lms-development-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001738',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — HERO */}
      <LmsHero
        onStartProject={handleStartProject}
        onNavigate={onNavigate}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — LMS CAPABILITIES: WHAT WE BUILD */}
      <LmsCapabilities />

      {/* SECTION 03 — MULTI-TENANT ARCHITECTURE */}
      <LmsArchitecture />

      {/* SECTION 04 — FAQS */}
      <LmsFaq />

      {/* SECTION 05 — CTA */}
      <LmsCta onStartProject={handleStartProject} />
    </div>
  );
};
