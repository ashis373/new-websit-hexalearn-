import React, { useEffect } from 'react';
import {
  EnterpriseHero,
  EnterpriseCapabilities,
  EnterpriseArchitecture,
  EnterpriseFaq,
  EnterpriseCta
} from '../components/enterprise-applications';

interface EnterpriseApplicationsPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const EnterpriseApplicationsPage: React.FC<EnterpriseApplicationsPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Enterprise Application Development | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Enterprise Application Development Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="enterprise-applications-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001738',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — HERO */}
      <EnterpriseHero
        onStartProject={handleStartProject}
        onNavigate={onNavigate}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — ENTERPRISE SOLUTIONS: WHAT WE BUILD */}
      <EnterpriseCapabilities onStartProject={handleStartProject} />

      {/* SECTION 03 — ARCHITECTURE & GOVERNANCE */}
      <EnterpriseArchitecture onPlanArchitecture={handleStartProject} />

      {/* SECTION 04 — FAQS */}
      <EnterpriseFaq />

      {/* SECTION 05 — CTA */}
      <EnterpriseCta onStartProject={handleStartProject} />
    </div>
  );
};
