import React, { useEffect } from 'react';
import {
  TwoDAnimationHero,
  TwoDAnimationCapabilities,
  TwoDAnimationProcess,
  TwoDAnimationFaq,
  TwoDAnimationCta
} from '../components/2d-animation';

interface TwoDAnimationPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const TwoDAnimationPage: React.FC<TwoDAnimationPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "2D Character Animation & Storytelling | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('2D character animation Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="2d-animation-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 - HERO */}
      <TwoDAnimationHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 - CAPABILITIES */}
      <TwoDAnimationCapabilities onStartProject={handleStartProject} />

      {/* SECTION 03 - PROCESS */}
      <TwoDAnimationProcess />

      {/* SECTION 04 - FAQS */}
      <TwoDAnimationFaq />

      {/* SECTION 05 - CTA */}
      <TwoDAnimationCta onStartProject={handleStartProject} />
    </div>
  );
};
