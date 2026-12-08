import React, { useEffect } from 'react';
import {
  CorporateVideoHero,
  CorporateVideoCapabilities,
  CorporateVideoProcess,
  CorporateVideoFaq,
  CorporateVideoCta
} from '../components/corporate-video';

interface CorporateVideoPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const CorporateVideoPage: React.FC<CorporateVideoPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Corporate Video Production | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Corporate video production Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="corporate-video-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 - HERO */}
      <CorporateVideoHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 - CAPABILITIES */}
      <CorporateVideoCapabilities onStartProject={handleStartProject} />

      {/* SECTION 03 - PROCESS */}
      <CorporateVideoProcess />

      {/* SECTION 04 - FAQS */}
      <CorporateVideoFaq />

      {/* SECTION 05 - CTA */}
      <CorporateVideoCta onStartProject={handleStartProject} />
    </div>
  );
};
