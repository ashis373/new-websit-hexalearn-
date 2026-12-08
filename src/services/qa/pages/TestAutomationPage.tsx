import React, { useEffect } from 'react';
import {
  TestAutomationHero,
  TestAutomationCapabilities,
  TestAutomationProcess,
  TestAutomationFaq,
  TestAutomationCta
} from '../components/test-automation';

interface TestAutomationPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const TestAutomationPage: React.FC<TestAutomationPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Automated regression testing — QA & Quality Engineering | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Automated regression testing consultation');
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
      <TestAutomationHero
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onNavigate={onNavigate}
      />
      <div id="section-capabilities">
        <TestAutomationCapabilities />
      </div>
      <TestAutomationProcess />
      <TestAutomationFaq />
      <TestAutomationCta onStartProject={handleStartProject} />
    </div>
  );
};

