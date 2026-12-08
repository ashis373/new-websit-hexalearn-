import React, { useEffect } from 'react';
import {
  MotionGraphicsHero,
  MotionGraphicsCapabilities,
  MotionGraphicsProcess,
  MotionGraphicsFaq,
  MotionGraphicsCta
} from '../components/motion-graphics';

interface MotionGraphicsPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const MotionGraphicsPage: React.FC<MotionGraphicsPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Motion Graphics & Visual FX | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Motion graphics & visual FX Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="motion-graphics-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 - HERO */}
      <MotionGraphicsHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 - CAPABILITIES */}
      <MotionGraphicsCapabilities onStartProject={handleStartProject} />

      {/* SECTION 03 - PROCESS */}
      <MotionGraphicsProcess />

      {/* SECTION 04 - FAQS */}
      <MotionGraphicsFaq />

      {/* SECTION 05 - CTA */}
      <MotionGraphicsCta onStartProject={handleStartProject} />
    </div>
  );
};
