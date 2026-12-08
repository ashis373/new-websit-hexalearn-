import React, { useEffect } from 'react';
import {
  PerformanceTestingHero,
  PerformanceTestingCapabilities,
  PerformanceTestingProcess,
  PerformanceTestingFaq,
  PerformanceTestingCta
} from '../components/performance-testing';

interface PerformanceTestingPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const PerformanceTestingPage: React.FC<PerformanceTestingPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Performance & High-Load Testing — QA & Quality Engineering | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Performance & High-Load Testing Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="qa-subservice-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001738',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      <PerformanceTestingHero
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onNavigate={onNavigate}
      />
      <div id="section-capabilities">
        <PerformanceTestingCapabilities />
      </div>
      <PerformanceTestingProcess />
      <PerformanceTestingFaq />
      <PerformanceTestingCta onStartProject={handleStartProject} />
    </div>
  );
};

