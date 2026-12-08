import React, { useEffect } from 'react';
import {
  PaidSearchHero,
  PaidSearchCapabilities,
  PaidSearchProcess,
  PaidSearchFaq,
  PaidSearchCta
} from '../components/paid-search';

interface PaidSearchPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const PaidSearchPage: React.FC<PaidSearchPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Paid search & B2B/B2C performance — Digital Marketing & Growth | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Paid Search & Performance Marketing Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="paid-search-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — HERO */}
      <PaidSearchHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — CAPABILITIES */}
      <PaidSearchCapabilities onStartProject={handleStartProject} />

      {/* SECTION 03 — PROCESS */}
      <PaidSearchProcess />

      {/* SECTION 04 — FAQS */}
      <PaidSearchFaq />

      {/* SECTION 05 — CTA */}
      <PaidSearchCta onStartProject={handleStartProject} />
    </div>
  );
};

