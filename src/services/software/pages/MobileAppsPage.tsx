import React, { useEffect } from 'react';
import {
  MobileHero,
  MobileSolutions,
  MobileEngineering,
  MobileFaq,
  MobileCta
} from '../components/mobile-apps';

interface MobileAppsPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const MobileAppsPage: React.FC<MobileAppsPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Mobile App Development — iOS & Android | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Mobile App Development Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="mobile-apps-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001738',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — HERO */}
      <MobileHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — MOBILE SOLUTIONS: WHAT WE BUILD */}
      <MobileSolutions />

      {/* SECTION 03 — ENGINEERING & RELEASE */}
      <MobileEngineering />

      {/* SECTION 04 — FAQS */}
      <MobileFaq />

      {/* SECTION 05 — CTA */}
      <MobileCta onStartProject={handleStartProject} />
    </div>
  );
};
