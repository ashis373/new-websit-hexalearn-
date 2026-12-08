import React, { useState } from 'react';
import { Header } from '../../components/layout/Header';
import { Hero } from '../../components/sections/home/Hero';
import { CredibilityStrip } from '../../components/sections/home/CredibilityStrip';
import { FiveDepartments } from '../../components/sections/home/FiveDepartments';
import { IntegratedSolutions } from '../../components/sections/home/IntegratedSolutions';
import { LearningTechShowcase } from '../../components/sections/services/LearningTechShowcase';
import { SoftwareEngineering } from '../../components/sections/services/SoftwareEngineering';
import { MultimediaProduction } from '../../components/sections/services/MultimediaProduction';
import { PracticalAI } from '../../components/sections/services/PracticalAI';
import { GlobalPresence } from '../../components/sections/home/GlobalPresence';
import { IndustryVerticals } from '../../components/sections/home/IndustryVerticals';
import { CaseStudies } from '../../components/sections/home/CaseStudies';
import { QualityAssurance } from '../../components/sections/home/QualityAssurance';
import { DeliveryScaleMetrics } from '../../components/sections/home/DeliveryScaleMetrics';
import { TestimonialsCarousel } from '../../components/sections/home/TestimonialsCarousel';
import { InsightsSection } from '../../components/sections/home/InsightsSection';
import { EnterpriseCTA } from '../../components/sections/home/EnterpriseCTA';
import { Footer } from '../../components/layout/Footer';
import { Modal } from '../../components/ui/Modal';
import { ConsultationForm } from '../../components/forms/ConsultationForm';

interface HomePageProps {
  onNavigate?: (route: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [consultationTopic, setConsultationTopic] = useState('Enterprise Consultation');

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

  const handleNavigate = (route: string) => {
    if (onNavigate) {
      onNavigate(route);
    } else {
      window.history.pushState({}, '', route);
      window.dispatchEvent(new PopStateEvent('popstate'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="hexalearn-app-root">
      {/* 01. Enterprise Navigation Header */}
      <Header
        onOpenConsultation={handleOpenConsultation}
        onNavigateSection={handleNavigateSection}
        onNavigate={handleNavigate}
      />

      <main>
        {/* 02. Who is HexaLearn? Enterprise Hero */}
        <Hero
          onOpenConsultation={() => handleOpenConsultation('Header Action')}
          onExploreCapabilities={() => handleNavigateSection('five-departments')}
        />

        {/* 03. Why should I trust HexaLearn? Credibility & Metrics Band */}
        <CredibilityStrip />

        {/* 04. What can HexaLearn do? Five Integrated Departments */}
        <FiveDepartments onOpenConsultation={handleOpenConsultation} />

        {/* 05. What business problems can HexaLearn solve? Integrated Solutions */}
        <IntegratedSolutions onOpenConsultation={handleOpenConsultation} />

        {/* 06. Learning Technology Showcase: Moodle LMS & Hexa Studio */}
        <LearningTechShowcase onOpenConsultation={handleOpenConsultation} />

        {/* 07. What makes HexaLearn technically different? Software Engineering */}
        <SoftwareEngineering onOpenConsultation={handleOpenConsultation} />

        {/* 08. Creative & Multimedia Capability Showcase */}
        <MultimediaProduction onOpenConsultation={handleOpenConsultation} />

        {/* 09. Pragmatic Enterprise AI Solutions */}
        <PracticalAI onOpenConsultation={handleOpenConsultation} />

        {/* 10. Where does HexaLearn operate? Global Delivery Network */}
        <GlobalPresence onOpenConsultation={() => handleOpenConsultation('Global Delivery Network')} />

        {/* 11. Cross-Sector Industry Verticals Experience */}
        <IndustryVerticals onOpenConsultation={handleOpenConsultation} />

        {/* 12. Has HexaLearn delivered? Proven Case Studies */}
        <CaseStudies onOpenConsultation={handleOpenConsultation} onNavigate={handleNavigate} />

        {/* 13. Can HexaLearn deliver quality? ISO & Quality Engineering */}
        <QualityAssurance onOpenConsultation={() => handleOpenConsultation('ISO & QA Assurance')} />

        {/* 14. Tangible Delivery Scale Proof */}
        <DeliveryScaleMetrics />

        {/* 15. Authentic Client Testimonials Carousel */}
        <TestimonialsCarousel />

        {/* 16. Ideas, Insights and Thought Leadership */}
        <InsightsSection onOpenConsultation={handleOpenConsultation} />

        {/* 17. Final Consultative Enterprise CTA */}
        <EnterpriseCTA onOpenConsultation={() => handleOpenConsultation('Enterprise Challenge')} />
      </main>

      {/* 18. Enterprise Footer */}
      <Footer onOpenConsultation={() => handleOpenConsultation('Footer Inquiry')} />

      {/* Floating Free Consultation Quick Action Trigger */}
      <button
        onClick={() => handleOpenConsultation('Quick Floating Consultation')}
        className="floating-expert-btn"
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
      >Talk to an expert</button>

      <style>{`
        @media (max-width: 640px) {
          .floating-expert-btn {
            display: none !important;
          }
        }
      `}</style>

      {/* Interactive Consultation Modal */}
      <Modal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
      >
        <ConsultationForm
          initialDepartment={consultationTopic}
          onSuccess={() => setIsConsultationModalOpen(false)}
          isModal={true}
        />
      </Modal>
    </div>
  );
};
