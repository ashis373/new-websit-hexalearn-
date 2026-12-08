import React, { useEffect } from 'react';
import {
  AuthoringHero,
  AuthoringCapabilities,
  AuthoringWorkflow,
  AuthoringFaq,
  AuthoringCta
} from '../components/authoring-tools';

interface AuthoringToolsPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const AuthoringToolsPage: React.FC<AuthoringToolsPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Course Authoring Tool Development — Hexa Studio | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Course Authoring Tool Development Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="authoring-tools-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001738',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — HERO */}
      <AuthoringHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — AUTHORING CAPABILITIES: WHAT WE BUILD */}
      <AuthoringCapabilities />

      {/* SECTION 03 — PUBLISHING & CONTENT WORKFLOW */}
      <AuthoringWorkflow />

      {/* SECTION 04 — FAQS */}
      <AuthoringFaq />

      {/* SECTION 05 — CTA */}
      <AuthoringCta onStartProject={handleStartProject} />
    </div>
  );
};
