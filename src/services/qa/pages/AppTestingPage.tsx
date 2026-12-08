import React, { useEffect } from 'react';
import {
  AppTestingHero,
  AppTestingCapabilities,
  AppTestingProcess,
  AppTestingFaq,
  AppTestingCta
} from '../components/app-testing';

interface AppTestingPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const AppTestingPage: React.FC<AppTestingPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Mobile & web application testing — QA & Quality Engineering | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Mobile & web application testing consultation');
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
      <AppTestingHero
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onNavigate={onNavigate}
      />
      <div id="section-capabilities">
        <AppTestingCapabilities onNavigate={onNavigate} />
      </div>
      <AppTestingProcess />
      <AppTestingFaq />
      <AppTestingCta onStartProject={handleStartProject} />
    </div>
  );
};

