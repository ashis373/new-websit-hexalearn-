import React, { useEffect } from 'react';
import {
  UiUxTestingHero,
  UiUxTestingCapabilities,
  UiUxTestingProcess,
  UiUxTestingFaq,
  UiUxTestingCta
} from '../components/ui-ux-testing';

interface UiUxTestingPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const UiUxTestingPage: React.FC<UiUxTestingPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "UI/UX Usability & Pixel Audits — QA & Quality Engineering | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('UI/UX Usability & Pixel Audits Consultation');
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
      <UiUxTestingHero
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onNavigate={onNavigate}
      />
      <div id="section-capabilities">
        <UiUxTestingCapabilities
          onNavigate={onNavigate}
          onOpenConsultation={onOpenConsultation}
        />
      </div>
      <UiUxTestingProcess />
      <UiUxTestingFaq />
      <UiUxTestingCta onStartProject={handleStartProject} />
    </div>
  );
};

