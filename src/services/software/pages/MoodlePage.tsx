import React, { useEffect } from 'react';
import {
  MoodleHero,
  MoodleServices,
  MoodleIntegration,
  MoodleFaq,
  MoodleCta
} from '../components/moodle';

interface MoodlePageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const MoodlePage: React.FC<MoodlePageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Moodle LMS Customization & Plugins | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Moodle LMS Customization Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="moodle-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001738',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — HERO */}
      <MoodleHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — MOODLE DEVELOPMENT SERVICES: WHAT WE BUILD */}
      <MoodleServices />

      {/* SECTION 03 — INTEGRATION & MAINTENANCE */}
      <MoodleIntegration />

      {/* SECTION 04 — FAQS */}
      <MoodleFaq />

      {/* SECTION 05 — CTA */}
      <MoodleCta onStartProject={handleStartProject} />
    </div>
  );
};
