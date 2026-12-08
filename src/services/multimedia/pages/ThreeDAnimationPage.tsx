import React, { useEffect } from 'react';
import {
  ThreeDAnimationHero,
  ThreeDAnimationCapabilities,
  ThreeDAnimationProcess,
  ThreeDAnimationFaq,
  ThreeDAnimationCta
} from '../components/3d-animation';

interface ThreeDAnimationPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const ThreeDAnimationPage: React.FC<ThreeDAnimationPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "3D Product & Industrial Animation | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('3D product & industrial animation Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="3d-animation-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 - HERO */}
      <ThreeDAnimationHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 - CAPABILITIES */}
      <ThreeDAnimationCapabilities onStartProject={handleStartProject} />

      {/* SECTION 03 - PROCESS */}
      <ThreeDAnimationProcess />

      {/* SECTION 04 - FAQS */}
      <ThreeDAnimationFaq />

      {/* SECTION 05 - CTA */}
      <ThreeDAnimationCta onStartProject={handleStartProject} />
    </div>
  );
};
