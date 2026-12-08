import React, { useEffect } from 'react';
import {
  FunctionalTestingHero,
  FunctionalTestingCapabilities,
  FunctionalTestingProcess,
  FunctionalTestingFaq,
  FunctionalTestingCta
} from '../components/functional-testing';

interface FunctionalTestingPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const FunctionalTestingPage: React.FC<FunctionalTestingPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Functional & exploratory testing — QA & Quality Engineering | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Functional & exploratory testing consultation');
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
      <FunctionalTestingHero
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onNavigate={onNavigate}
      />
      <div id="section-capabilities">
        <FunctionalTestingCapabilities />
      </div>
      <FunctionalTestingProcess />
      <FunctionalTestingFaq />
      <FunctionalTestingCta onStartProject={handleStartProject} />
    </div>
  );
};

