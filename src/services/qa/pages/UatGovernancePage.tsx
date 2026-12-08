import React, { useEffect } from 'react';
import {
  UatGovernanceHero,
  UatGovernanceCapabilities,
  UatGovernanceProcess,
  UatGovernanceFaq,
  UatGovernanceCta
} from '../components/uat-governance';

interface UatGovernancePageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const UatGovernancePage: React.FC<UatGovernancePageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "UAT & ISO Release Governance — QA & Quality Engineering | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('UAT & ISO Release Governance Consultation');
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
      <UatGovernanceHero
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onNavigate={onNavigate}
      />
      <div id="section-capabilities">
        <UatGovernanceCapabilities
          onNavigate={onNavigate}
          onOpenConsultation={onOpenConsultation}
        />
      </div>
      <UatGovernanceProcess />
      <UatGovernanceFaq />
      <UatGovernanceCta onStartProject={handleStartProject} />
    </div>
  );
};

