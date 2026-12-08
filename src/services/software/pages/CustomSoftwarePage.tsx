import React, { useEffect } from 'react';
import {
  CustomSoftwareHero,
  CustomSoftwareCapabilities,
  CustomSoftwareArchitecture,
  CustomSoftwareLifecycle,
  CustomSoftwareUseCases,
  CustomSoftwareSecurity,
  CustomSoftwareFaq,
  CustomSoftwareCta
} from '../components/custom-software';

interface CustomSoftwarePageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const CustomSoftwarePage: React.FC<CustomSoftwarePageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Custom Software Development Hero CTA');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="custom-software-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001738',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — BESPOKE HERO SECTION */}
      <CustomSoftwareHero
        onStartProject={handleStartProject}
        onNavigate={onNavigate}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — CORE ENGINEERING CAPABILITIES */}
      <CustomSoftwareCapabilities />

      {/* SECTION 03 — ARCHITECTURE DIAGRAM & TOPOLOGY */}
      <CustomSoftwareArchitecture />

      {/* SECTION 04 — AGILE DEVELOPMENT LIFECYCLE */}
      {/* <CustomSoftwareLifecycle /> */}

      {/* SECTION 05 — PROVEN INDUSTRY USE CASES */}
      {/* <CustomSoftwareUseCases /> */}

      {/* SECTION 06 — ISO SECURITY & ZERO TRUST */}
      {/* <CustomSoftwareSecurity /> */}

      {/* SECTION 07 — FREQUENTLY ASKED QUESTIONS */}
      <CustomSoftwareFaq />

      {/* SECTION 08 — HIGH-CONVERSION CTA BANNER */}
      <CustomSoftwareCta onStartProject={handleStartProject} />
    </div>
  );
};
