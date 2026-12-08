import React, { useEffect } from 'react';
import {
  AiSearchGeoHero,
  AiSearchGeoCapabilities,
  AiSearchGeoProcess,
  AiSearchGeoFaq,
  AiSearchGeoCta
} from '../components/ai-search-geo';

interface AiSearchGeoPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const AiSearchGeoPage: React.FC<AiSearchGeoPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "AI search & GEO optimization — Digital Marketing & Growth | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('AI Search & GEO Optimization Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="ai-search-geo-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — HERO */}
      <AiSearchGeoHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — CAPABILITIES */}
      <AiSearchGeoCapabilities onStartProject={handleStartProject} />

      {/* SECTION 03 — PROCESS */}
      <AiSearchGeoProcess />

      {/* SECTION 04 — FAQS */}
      <AiSearchGeoFaq />

      {/* SECTION 05 — CTA */}
      <AiSearchGeoCta onStartProject={handleStartProject} />
    </div>
  );
};

