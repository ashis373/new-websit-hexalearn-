import React, { useEffect } from 'react';
import {
  AiVideoHero,
  AiVideoCapabilities,
  AiVideoProcess,
  AiVideoFaq,
  AiVideoCta
} from '../components/ai-video';

interface AiVideoPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const AiVideoPage: React.FC<AiVideoPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "AI-Powered Video Production | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('AI-powered video production Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="ai-video-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 - HERO */}
      <AiVideoHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 - CAPABILITIES */}
      <AiVideoCapabilities onStartProject={handleStartProject} />

      {/* SECTION 03 - PROCESS */}
      <AiVideoProcess />

      {/* SECTION 04 - FAQS */}
      <AiVideoFaq />

      {/* SECTION 05 - CTA */}
      <AiVideoCta onStartProject={handleStartProject} />
    </div>
  );
};
