import React, { useEffect } from 'react';
import {
  AccessibilityTestingHero,
  AccessibilityTestingCapabilities,
  AccessibilityTestingProcess,
  AccessibilityTestingFaq,
  AccessibilityTestingCta
} from '../components/accessibility-testing';

interface AccessibilityTestingPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const AccessibilityTestingPage: React.FC<AccessibilityTestingPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Accessibility & WCAG Auditing — QA & Quality Engineering | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Accessibility & WCAG Auditing Consultation');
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
      <AccessibilityTestingHero
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onNavigate={onNavigate}
      />
      <div id="section-capabilities">
        <AccessibilityTestingCapabilities />
      </div>
      <AccessibilityTestingProcess />
      <AccessibilityTestingFaq />
      <AccessibilityTestingCta onStartProject={handleStartProject} />
    </div>
  );
};

