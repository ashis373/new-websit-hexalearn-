import React, { useEffect } from 'react';
import {
  ContentStrategyHero,
  ContentStrategyCapabilities,
  ContentStrategyProcess,
  ContentStrategyFaq,
  ContentStrategyCta
} from '../components/content-strategy';

interface ContentStrategyPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const ContentStrategyPage: React.FC<ContentStrategyPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Content & thought leadership — Digital Marketing & Growth | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Content Strategy & Thought Leadership Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="content-strategy-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — HERO */}
      <ContentStrategyHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — CAPABILITIES */}
      <ContentStrategyCapabilities onStartProject={handleStartProject} />

      {/* SECTION 03 — PROCESS */}
      <ContentStrategyProcess />

      {/* SECTION 04 — FAQS */}
      <ContentStrategyFaq />

      {/* SECTION 05 — CTA */}
      <ContentStrategyCta onStartProject={handleStartProject} />
    </div>
  );
};

