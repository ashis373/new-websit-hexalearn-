import React, { useEffect } from 'react';
import {
  EnterpriseSeoHero,
  EnterpriseSeoCapabilities,
  EnterpriseSeoProcess,
  EnterpriseSeoChallenges,
  EnterpriseSeoDeliverables,
  EnterpriseSeoFaq,
  EnterpriseSeoCta
} from '../components/enterprise-seo';

interface EnterpriseSeoPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const EnterpriseSeoPage: React.FC<EnterpriseSeoPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Enterprise technical SEO — Digital Marketing & Growth | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Enterprise Technical SEO Strategy Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="enterprise-seo-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — HERO */}
      <EnterpriseSeoHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — CAPABILITIES */}
      <EnterpriseSeoCapabilities onStartProject={handleStartProject} />

      {/* SECTION 03 — PROCESS */}
      <EnterpriseSeoProcess />

      {/* SECTION 04 — ENTERPRISE CHALLENGES */}
      <EnterpriseSeoChallenges />

      {/* SECTION 05 — DELIVERABLES */}
      <EnterpriseSeoDeliverables onStartProject={handleStartProject} />

      {/* SECTION 06 — FAQS */}
      <EnterpriseSeoFaq />

      {/* SECTION 07 — CTA */}
      <EnterpriseSeoCta onStartProject={handleStartProject} />
    </div>
  );
};


