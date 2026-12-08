import React, { useEffect } from 'react';
import {
  PostProductionHero,
  PostProductionCapabilities,
  PostProductionProcess,
  PostProductionFaq,
  PostProductionCta
} from '../components/post-production';

interface PostProductionPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const PostProductionPage: React.FC<PostProductionPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Audio & Video Post-Production | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Audio/video post-production Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="post-production-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 - HERO */}
      <PostProductionHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 - CAPABILITIES */}
      <PostProductionCapabilities onStartProject={handleStartProject} />

      {/* SECTION 03 - PROCESS */}
      <PostProductionProcess />

      {/* SECTION 04 - FAQS */}
      <PostProductionFaq />

      {/* SECTION 05 - CTA */}
      <PostProductionCta onStartProject={handleStartProject} />
    </div>
  );
};
