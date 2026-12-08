import React, { useEffect } from 'react';
import {
  AiHero,
  AiCapabilities,
  AiArchitecture,
  AiFaq,
  AiCta
} from '../components/ai-applications';

interface AiApplicationsPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const AiApplicationsPage: React.FC<AiApplicationsPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "AI Application & RAG Development — Applied AI | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('AI Application & RAG Development Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="ai-applications-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001738',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — HERO */}
      <AiHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — APPLIED AI CAPABILITIES */}
      <AiCapabilities />

      {/* SECTION 03 — AI ARCHITECTURE & GOVERNANCE */}
      <AiArchitecture />

      {/* SECTION 04 — FAQS */}
      <AiFaq />

      {/* SECTION 05 — CTA */}
      <AiCta onStartProject={handleStartProject} />
    </div>
  );
};
