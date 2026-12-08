import React, { useEffect } from 'react';
import {
  ElearningMediaHero,
  ElearningMediaCapabilities,
  ElearningMediaProcess,
  ElearningMediaFaq,
  ElearningMediaCta
} from '../components/elearning-media';

interface ElearningMediaPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const ElearningMediaPage: React.FC<ElearningMediaPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "eLearning Media Production | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('eLearning media production Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="elearning-media-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 - HERO */}
      <ElearningMediaHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 - CAPABILITIES */}
      <ElearningMediaCapabilities onStartProject={handleStartProject} />

      {/* SECTION 03 - PROCESS */}
      <ElearningMediaProcess />

      {/* SECTION 04 - FAQS */}
      <ElearningMediaFaq />

      {/* SECTION 05 - CTA */}
      <ElearningMediaCta onStartProject={handleStartProject} />
    </div>
  );
};
