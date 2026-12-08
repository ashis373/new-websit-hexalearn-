import React, { useEffect } from 'react';
import {
  AiTestingHero,
  AiTestingCapabilities,
  AiTestingProcess,
  AiTestingFaq,
  AiTestingCta
} from '../components/ai-testing';

interface AiTestingPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const AiTestingPage: React.FC<AiTestingPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "AI model & RAG output testing — QA & Quality Engineering | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('AI Model & RAG Output Testing Consultation');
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
      <AiTestingHero
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onNavigate={onNavigate}
      />
      <div id="section-capabilities">
        <AiTestingCapabilities />
      </div>
      <AiTestingProcess />
      <AiTestingFaq />
      <AiTestingCta onStartProject={handleStartProject} />
    </div>
  );
};

