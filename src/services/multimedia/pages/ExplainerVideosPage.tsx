import React, { useEffect } from 'react';
import {
  ExplainerVideosHero,
  ExplainerVideosCapabilities,
  ExplainerVideosProcess,
  ExplainerVideosFaq,
  ExplainerVideosCta
} from '../components/explainer-videos';

interface ExplainerVideosPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const ExplainerVideosPage: React.FC<ExplainerVideosPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Animated Explainer Videos | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Animated explainer videos Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="explainer-videos-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 - HERO */}
      <ExplainerVideosHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 - CAPABILITIES */}
      <ExplainerVideosCapabilities onStartProject={handleStartProject} />

      {/* SECTION 03 - PROCESS */}
      <ExplainerVideosProcess />

      {/* SECTION 04 - FAQS */}
      <ExplainerVideosFaq />

      {/* SECTION 05 - CTA */}
      <ExplainerVideosCta onStartProject={handleStartProject} />
    </div>
  );
};
