import React, { useEffect } from 'react';
import {
  MarketingAutomationHero,
  MarketingAutomationCapabilities,
  MarketingAutomationProcess,
  MarketingAutomationFaq,
  MarketingAutomationCta
} from '../components/automation';

interface MarketingAutomationPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const MarketingAutomationPage: React.FC<MarketingAutomationPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Lifecycle & marketing automation — Digital Marketing & Growth | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Lifecycle & Marketing Automation Strategy Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="marketing-automation-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — HERO */}
      <MarketingAutomationHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — CAPABILITIES */}
      <MarketingAutomationCapabilities onStartProject={handleStartProject} />

      {/* SECTION 03 — PROCESS */}
      <MarketingAutomationProcess />

      {/* SECTION 04 — FAQS */}
      <MarketingAutomationFaq />

      {/* SECTION 05 — CTA */}
      <MarketingAutomationCta onStartProject={handleStartProject} />
    </div>
  );
};

