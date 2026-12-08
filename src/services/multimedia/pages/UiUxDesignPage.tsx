import React, { useEffect } from 'react';
import {
  UiUxDesignHero,
  UiUxDesignCapabilities,
  UiUxDesignProcess,
  UiUxDesignFaq,
  UiUxDesignCta
} from '../components/ui-ux';

interface UiUxDesignPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const UiUxDesignPage: React.FC<UiUxDesignPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "UI/UX Design & Rapid Prototyping | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('UI/UX design & rapid prototyping Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="ui-ux-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 - HERO */}
      <UiUxDesignHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 - CAPABILITIES */}
      <UiUxDesignCapabilities onStartProject={handleStartProject} />

      {/* SECTION 03 - PROCESS */}
      <UiUxDesignProcess />

      {/* SECTION 04 - FAQS */}
      <UiUxDesignFaq />

      {/* SECTION 05 - CTA */}
      <UiUxDesignCta onStartProject={handleStartProject} />
    </div>
  );
};
