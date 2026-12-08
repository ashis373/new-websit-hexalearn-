import React, { useEffect } from 'react';
import {
  GraphicDesignHero,
  GraphicDesignCapabilities,
  GraphicDesignProcess,
  GraphicDesignFaq,
  GraphicDesignCta
} from '../components/graphic-design';

interface GraphicDesignPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const GraphicDesignPage: React.FC<GraphicDesignPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Graphic Design & Visual Identity | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Graphic design & visual identity Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="graphic-design-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 - HERO */}
      <GraphicDesignHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 - CAPABILITIES */}
      <GraphicDesignCapabilities onStartProject={handleStartProject} />

      {/* SECTION 03 - PROCESS */}
      <GraphicDesignProcess />

      {/* SECTION 04 - FAQS */}
      <GraphicDesignFaq />

      {/* SECTION 05 - CTA */}
      <GraphicDesignCta onStartProject={handleStartProject} />
    </div>
  );
};
