import React, { useEffect } from 'react';
import {
  WebAppHero,
  WebAppArchitectureJourney,
  WebAppCapabilities,
  WebAppPerformanceStrip,
  WebAppProcess,
  WebAppStandards,
  WebAppRelatedCapabilities,
  WebAppFaq,
  WebAppCta
} from '../components/web-application-development';

interface WebApplicationPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const WebApplicationPage: React.FC<WebApplicationPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Web Application Development & Cloud Systems | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Web Application Development Hero CTA');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="web-application-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — BESPOKE HERO SECTION WITH 3D ISOMETRIC ECOSYSTEM */}
      <WebAppHero
        onStartProject={handleStartProject}
        onNavigate={onNavigate}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — THE ARCHITECTURE JOURNEY (PROCESS PIPELINE) */}
      <WebAppArchitectureJourney />

      {/* SECTION 03 — CORE CAPABILITIES (INTERFACE TO INFRASTRUCTURE) */}
      <WebAppCapabilities />

      {/* SECTION 04 — PERFORMANCE, SCALE & SECURITY STRIP */}
      <WebAppPerformanceStrip />

      {/* SECTION 05 — THE 6-STEP DELIVERY PROCESS */}
      <WebAppProcess />

      {/* SECTION 06 — ENGINEERING STANDARDS & COMPLIANCE BADGES */}
      <WebAppStandards />

      {/* SECTION 07 — RELATED CAPABILITIES (COMPLEMENTARY SERVICES) */}
      <WebAppRelatedCapabilities onNavigate={onNavigate} />

      {/* SECTION 08 — FREQUENTLY ASKED QUESTIONS */}
      <WebAppFaq />

      {/* SECTION 09 — PRE-FOOTER CONVERSION CTA */}
      <WebAppCta onStartProject={handleStartProject} />
    </div>
  );
};
