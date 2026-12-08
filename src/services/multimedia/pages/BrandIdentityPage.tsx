import React, { useEffect } from 'react';
import {
  BrandIdentityHero,
  BrandIdentityCapabilities,
  BrandIdentityProcess,
  BrandIdentityFaq,
  BrandIdentityCta
} from '../components/brand-identity';

interface BrandIdentityPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const BrandIdentityPage: React.FC<BrandIdentityPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Brand Creative & Digital Assets | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('Brand creative & digital assets Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="brand-identity-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001238',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 - HERO */}
      <BrandIdentityHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 - CAPABILITIES */}
      <BrandIdentityCapabilities onStartProject={handleStartProject} />

      {/* SECTION 03 - PROCESS */}
      <BrandIdentityProcess />

      {/* SECTION 04 - FAQS */}
      <BrandIdentityFaq />

      {/* SECTION 05 - CTA */}
      <BrandIdentityCta onStartProject={handleStartProject} />
    </div>
  );
};
