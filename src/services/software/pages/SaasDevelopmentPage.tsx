import React, { useEffect } from 'react';
import {
  SaasHero,
  SaasFoundations,
  SaasArchitecture,
  SaasFaq,
  SaasCta
} from '../components/saas-development';

interface SaasDevelopmentPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const SaasDevelopmentPage: React.FC<SaasDevelopmentPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "SaaS Architecture Development & Multi-Tenant Systems | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('SaaS Architecture Development Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="saas-development-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001738',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — HERO */}
      <SaasHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — SAAS PLATFORM FOUNDATIONS */}
      <SaasFoundations onStartProject={handleStartProject} />

      {/* SECTION 03 — PLATFORM ARCHITECTURE */}
      <SaasArchitecture onPlanArchitecture={handleStartProject} />

      {/* SECTION 04 — FAQS */}
      <SaasFaq />

      {/* SECTION 05 — CTA */}
      <SaasCta onStartProject={handleStartProject} />
    </div>
  );
};
