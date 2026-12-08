import React, { useEffect } from 'react';
import {
  LearningTechHero,
  LearningTechSolutions,
  LearningTechIntegration,
  LearningTechFaq,
  LearningTechCta
} from '../components/learning-technology';

interface LearningTechnologyPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const LearningTechnologyPage: React.FC<LearningTechnologyPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Learning Technology Development & EdTech Engineering | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Learning Technology Development Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="learning-technology-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001738',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — HERO */}
      <LearningTechHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — LEARNING SOLUTIONS: WHAT WE BUILD */}
      <LearningTechSolutions onStartProject={handleStartProject} />

      {/* SECTION 03 — ECOSYSTEM INTEGRATION */}
      <LearningTechIntegration />

      {/* SECTION 04 — FAQS */}
      <LearningTechFaq />

      {/* SECTION 05 — CTA */}
      <LearningTechCta onStartProject={handleStartProject} />
    </div>
  );
};
