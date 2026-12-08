import React, { useState } from 'react';
import { Header } from './layout/Header';
import { Hero } from './sections/home/Hero';
import { CredibilityStrip } from './sections/home/CredibilityStrip';
import { EnterpriseProblems } from './sections/home/EnterpriseProblems';
import { CapabilityEcosystem } from './sections/home/CapabilityEcosystem';
import { BrandCapabilityEcosystem } from './sections/brand/BrandCapabilityEcosystem';
import { IntegratedSolutions } from './sections/home/IntegratedSolutions';
import { IntegratedSolutionsSynthesis } from './sections/home/IntegratedSolutionsSynthesis';
import { BrandIntegratedSolutionsSynthesis } from './sections/brand/BrandIntegratedSolutionsSynthesis';
import { TechnologyAndInnovation } from './sections/home/TechnologyAndInnovation';
import { ProprietaryPlatformEngine } from './sections/services/ProprietaryPlatformEngine';
import { LayeredTechnologyArchitecture } from './sections/home/LayeredTechnologyArchitecture';
import { BrandLayeredTechnologyArchitecture } from './sections/brand/BrandLayeredTechnologyArchitecture';
import { CaseStudies } from './sections/home/CaseStudies';
import { IndustriesAndGlobalDelivery } from './sections/home/IndustriesAndGlobalDelivery';
import { GlobalIntelligenceField } from './sections/home/GlobalIntelligenceField';
import { BrandGlobalIntelligenceField } from './sections/brand/BrandGlobalIntelligenceField';
import { TestimonialsAndInsights } from './sections/home/TestimonialsAndInsights';
import { EnterpriseCTA } from './sections/home/EnterpriseCTA';
import { Footer } from './layout/Footer';
import { Modal } from './ui/Modal';
import { ConsultationForm } from './forms/ConsultationForm';
import { ChatbotWidget } from './ui/ChatbotWidget';
import { EnterpriseSignalThread } from './ui/EnterpriseSignalThread';

export type SignalVariation = 'vertical' | 'curved' | 'interrupted' | 'none';
export type TechSectionMode = 'phase2p-stack' | 'phase2o-console' | 'baseline-cards';
export type SolutionsSectionMode = 'phase2q-synthesis' | 'baseline-tabs';
export type IndustriesSectionMode = 'phase2r-field' | 'baseline-split';
export type BrandColorMode = 'phase2w-brand' | 'phase2-cyan';

export const ExperimentalHomepage: React.FC = () => {
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [consultationTopic, setConsultationTopic] = useState('Enterprise Consultation');
  const [signalVariation, setSignalVariation] = useState<SignalVariation>('none');
  const [techMode, setTechMode] = useState<TechSectionMode>('phase2p-stack');
  const [solutionsMode, setSolutionsMode] = useState<SolutionsSectionMode>('phase2q-synthesis');
  const [industriesMode, setIndustriesMode] = useState<IndustriesSectionMode>('phase2r-field');
  const [brandColorMode, setBrandColorMode] = useState<BrandColorMode>('phase2w-brand');

  const handleOpenConsultation = (topic: string = 'Enterprise Consultation') => {
    setConsultationTopic(topic);
    setIsConsultationModalOpen(true);
  };

  const handleNavigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="hexalearn-app-root experimental-version" style={{ position: 'relative' }}>
      {/* Experimental Concept Control Toolbar */}
      <div 
        style={{
          position: 'fixed',
          bottom: '20px',
          left: '20px',
          zIndex: 9999,
          backgroundColor: '#00122e',
          border: '1.5px solid #49A429',
          borderRadius: '12px',
          padding: '12px 18px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.65)',
          backdropFilter: 'blur(12px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          color: '#ffffff',
          fontSize: '12px',
          fontFamily: 'var(--font-sans)',
          maxWidth: '90vw'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#49A429', display: 'inline-block' }}></span>
            <strong style={{ color: '#ffffff', letterSpacing: '0.05em' }}>HEXALEARN BRAND PALETTE LAB (?exp=1):</strong>
          </div>
          <a 
            href="/" 
            style={{ 
              color: '#49A429', 
              textDecoration: 'underline', 
              fontSize: '11px',
              fontWeight: 700
            }}
          >
            Exit to Production Baseline
          </a>
        </div>

        {/* Brand Color Mode Switcher (Phase 2W) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.85)', fontWeight: 700 }}>Brand Palette:</span>
          {[
            { id: 'phase2w-brand', label: 'Phase 2W: HexaLearn Blue (#174092) & Green (#49A429)' },
            { id: 'phase2-cyan', label: 'Phase 2 Legacy Cyan (#00D2D4)' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setBrandColorMode(item.id as BrandColorMode)}
              style={{
                backgroundColor: brandColorMode === item.id ? '#49A429' : 'rgba(255, 255, 255, 0.08)',
                color: brandColorMode === item.id ? '#ffffff' : '#ffffff',
                border: 'none',
                borderRadius: '6px',
                padding: '4px 10px',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 01. Enterprise Navigation Header */}
      <Header
        onOpenConsultation={() => handleOpenConsultation('Header Action')}
        onNavigateSection={handleNavigateSection}
      />

      <main style={{ position: 'relative' }}>
        {/* 01. Who is HexaLearn? — Hero & Strategic Differentiator */}
        <Hero
          onOpenConsultation={() => handleOpenConsultation('Hero Executive Consultation')}
          onExploreSolutions={() => handleNavigateSection('problems-we-solve')}
        />

        {/* 02. Why should I trust HexaLearn? — Enterprise Credibility & ISO Strip */}
        <CredibilityStrip />

        {/* 03. What enterprise problems can HexaLearn solve? — Enterprise Problems We Solve */}
        <EnterpriseProblems onOpenConsultation={handleOpenConsultation} />

        {/* 04. Why can HexaLearn solve them? — Integrated Capability Ecosystem */}
        {brandColorMode === 'phase2w-brand' ? (
          <BrandCapabilityEcosystem 
            onOpenConsultation={handleOpenConsultation}
            onExploreDepartment={(deptId) => handleNavigateSection(deptId)}
          />
        ) : (
          <CapabilityEcosystem 
            onOpenConsultation={handleOpenConsultation}
            onExploreDepartment={(deptId) => handleNavigateSection(deptId)}
          />
        )}

        {/* 05. How do we solve them? — Dynamic Solutions Section Mount (Phase 2Q/2U) */}
        {brandColorMode === 'phase2w-brand' ? (
          <BrandIntegratedSolutionsSynthesis onOpenConsultation={handleOpenConsultation} />
        ) : (
          <IntegratedSolutionsSynthesis onOpenConsultation={handleOpenConsultation} />
        )}

        {/* 06. Dynamic Technology Section Mount (Phase 2P) */}
        {brandColorMode === 'phase2w-brand' ? (
          <BrandLayeredTechnologyArchitecture onOpenConsultation={handleOpenConsultation} />
        ) : (
          <LayeredTechnologyArchitecture onOpenConsultation={handleOpenConsultation} />
        )}

        {/* 07. What proof validates HexaLearn? — Proven Enterprise Delivery */}
        <CaseStudies onOpenConsultation={handleOpenConsultation} />

        {/* 08. What industries & locations do we serve? — Dynamic Industries & Global Delivery (Phase 2R-A) */}
        {brandColorMode === 'phase2w-brand' ? (
          <BrandGlobalIntelligenceField onOpenConsultation={handleOpenConsultation} />
        ) : (
          <GlobalIntelligenceField onOpenConsultation={handleOpenConsultation} />
        )}

        {/* 09. What do customers and market leaders say? — Verified Testimonials + Strategic Insights */}
        <TestimonialsAndInsights onOpenConsultation={handleOpenConsultation} />

        {/* 10. What should the enterprise do next? — Consultative Enterprise CTA */}
        <EnterpriseCTA onOpenConsultation={() => handleOpenConsultation('Enterprise Challenge Form')} />
      </main>

      {/* 11. Enterprise Footer */}
      <Footer onOpenConsultation={() => handleOpenConsultation('Footer Inquiry')} />

      {/* Floating Free Consultation Quick Action Trigger */}
      <button
        onClick={() => handleOpenConsultation('Quick Floating Consultation')}
        style={{
          position: 'fixed',
          right: '-74px',
          top: '50%',
          transform: 'translateY(-50%) rotate(-90deg)',
          zIndex: 99,
          backgroundColor: 'var(--brand-blue-600)',
          color: '#ffffff',
          padding: '12px 24px',
          border: 'none',
          borderRadius: '8px 8px 0 0',
          fontSize: '14px',
          fontWeight: 700,
          cursor: 'pointer',
          whiteSpace: 'nowrap',
          boxShadow: '0 4px 15px rgba(0, 69, 147, 0.4)',
          transition: 'all 0.2s'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'var(--brand-cyan-300)';
          e.currentTarget.style.color = 'var(--brand-navy-950)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'var(--brand-blue-600)';
          e.currentTarget.style.color = '#ffffff';
        }}
      >
        Talk to an Expert
      </button>

      {/* Interactive Consultation Modal */}
      <Modal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
      >
        <ConsultationForm
          initialDepartment={consultationTopic}
          onSuccess={() => setIsConsultationModalOpen(false)}
        />
      </Modal>

      {/* Official HexaLearn AI Chatbot Widget */}
      <ChatbotWidget />
    </div>
  );
};
