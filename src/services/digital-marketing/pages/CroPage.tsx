import React, { useEffect } from 'react';
import {
  CroHero,
  CroCapabilities,
  CroProcess,
  CroFaq,
  CroCta
} from '../components/cro';

interface CroPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const CroPage: React.FC<CroPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Conversion & growth optimization — Digital Marketing & Growth | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Conversion & Growth Optimization Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="cro-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — HERO */}
      <CroHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — CAPABILITIES */}
      <CroCapabilities onStartProject={handleStartProject} />

      {/* SECTION 03 — PROCESS */}
      <CroProcess />

      {/* SECTION 04 — FAQS */}
      <CroFaq />

      {/* SECTION 05 — CTA */}
      <CroCta onStartProject={handleStartProject} />
    </div>
  );
};

