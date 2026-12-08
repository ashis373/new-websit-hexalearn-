import React, { useEffect } from 'react';
import {
  ApisHero,
  ApisCapabilities,
  ApisDataExchange,
  ApisFaq,
  ApisCta
} from '../components/apis';

interface ApisPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const ApisPage: React.FC<ApisPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "API Development & HR System Integration | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('API Development & HR System Integration Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="apis-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001738',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — HERO */}
      <ApisHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — INTEGRATION CAPABILITIES: WHAT WE BUILD */}
      <ApisCapabilities />

      {/* SECTION 03 — RELIABLE DATA EXCHANGE */}
      <ApisDataExchange />

      {/* SECTION 04 — FAQS */}
      <ApisFaq />

      {/* SECTION 05 — CTA */}
      <ApisCta onStartProject={handleStartProject} />
    </div>
  );
};
