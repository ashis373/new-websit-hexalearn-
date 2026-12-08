import React, { useEffect } from 'react';
import {
  SocialMarketingHero,
  SocialMarketingCapabilities,
  SocialMarketingProcess,
  SocialMarketingFaq,
  SocialMarketingCta
} from '../components/social-marketing';

interface SocialMarketingPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const SocialMarketingPage: React.FC<SocialMarketingPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Social & digital engagement — Digital Marketing & Growth | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Social Media & Digital Engagement Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="social-marketing-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — HERO */}
      <SocialMarketingHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — CAPABILITIES */}
      <SocialMarketingCapabilities onStartProject={handleStartProject} />

      {/* SECTION 03 — PROCESS */}
      <SocialMarketingProcess />

      {/* SECTION 04 — FAQS */}
      <SocialMarketingFaq />

      {/* SECTION 05 — CTA */}
      <SocialMarketingCta onStartProject={handleStartProject} />
    </div>
  );
};

