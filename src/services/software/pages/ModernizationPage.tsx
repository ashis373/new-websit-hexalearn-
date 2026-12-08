import React, { useEffect } from 'react';
import {
  ModernizationHero,
  ModernizationStrategies,
  ModernizationRoadmap,
  ModernizationFaq,
  ModernizationCta
} from '../components/modernization';

interface ModernizationPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const ModernizationPage: React.FC<ModernizationPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Legacy Software Modernization | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Legacy Software Modernization Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="modernization-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001738',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — HERO */}
      <ModernizationHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — MODERNIZATION STRATEGIES: WHAT WE BUILD */}
      <ModernizationStrategies />

      {/* SECTION 03 — MODERNIZATION ROADMAP */}
      <ModernizationRoadmap />

      {/* SECTION 04 — FAQS */}
      <ModernizationFaq />

      {/* SECTION 05 — CTA */}
      <ModernizationCta onStartProject={handleStartProject} />
    </div>
  );
};
