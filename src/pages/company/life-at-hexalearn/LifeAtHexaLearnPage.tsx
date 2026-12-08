import React, { useEffect } from 'react';
import { LifeAtHexaLearnHero } from './LifeAtHexaLearnHero';
import { LifeAtHexaLearnMoments } from './LifeAtHexaLearnMoments';
import { LifeAtHexaLearnThrive } from './LifeAtHexaLearnThrive';
import { LifeAtHexaLearnLeadership } from './LifeAtHexaLearnLeadership';
import { LifeAtHexaLearnBenefits } from './LifeAtHexaLearnBenefits';
import { LifeAtHexaLearnCollaboration } from './LifeAtHexaLearnCollaboration';
import { LifeAtHexaLearnCta } from './LifeAtHexaLearnCta';

interface LifeAtHexaLearnPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (topic: string) => void;
}

export const LifeAtHexaLearnPage: React.FC<LifeAtHexaLearnPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    document.title = 'Life at HexaLearn | Culture, Growth & Community';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="life-at-hexalearn-page">
      {/* 01. Hero Section with Integrated Fullscreen Scroll Odyssey */}
      <LifeAtHexaLearnHero
        onNavigate={onNavigate}
        onOpenConsultation={onOpenConsultation}
      />

      {/* 02. Culture & Celebrations: Moments That Bring Us Together */}
      <LifeAtHexaLearnMoments />

      {/* 03. Why Professionals Thrive at HexaLearn (6 Pillars) */}
      <LifeAtHexaLearnThrive />

      {/* 04. Experience That Guides, Leadership That Inspires */}
      <LifeAtHexaLearnLeadership />

      {/* 05. Comprehensive Benefits That Truly Matter */}
      <LifeAtHexaLearnBenefits />

      {/* 06. Collaboration Across 5 Core Enterprise Practices */}
      <LifeAtHexaLearnCollaboration />

      {/* 07. Ready to Experience Life at HexaLearn CTA */}
      <LifeAtHexaLearnCta
        onNavigate={onNavigate}
        onOpenConsultation={onOpenConsultation}
      />
    </div>
  );
};
