import React from 'react';
import { 
  ShieldCheck, 
  Mail, 
  Phone, 
  Calendar, 
  CheckCircle2 
} from 'lucide-react';
import { ConsultationForm } from '../../forms/ConsultationForm';
import { CTAConvergenceGraphic } from '../../ui/CTAConvergenceGraphic';
import { ContentMode, HOMEPAGE_CONTENT_MODES } from '../../../data/homepageContent';

interface EnterpriseCTAProps {
  onOpenConsultation: () => void;
  onNavigate?: (route: string) => void;
  contentMode?: ContentMode;
}

export const EnterpriseCTA: React.FC<EnterpriseCTAProps> = ({ 
  onOpenConsultation,
  onNavigate,
  contentMode = 'balanced'
}) => {
  const ctaContent = HOMEPAGE_CONTENT_MODES[contentMode].cta;

  return (
    <section id="contact" className="section section-dark" style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#000c22' }}>
      {/* Subtle Gradient Ambient Flare */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '-10%',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, var(--brand-accent) 0%, transparent 70%)',
        opacity: 0.15,
        filter: 'blur(60px)',
        pointerEvents: 'none'
      }} />

      {/* Enterprise Signal: Converging Journey Motif */}
      <CTAConvergenceGraphic />

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <div style={{ maxWidth: '800px', marginBottom: '1.75rem' }}>
          <div className="badge-pill dark">
            <ShieldCheck size={14} color="var(--brand-accent, #49A429)" />
            <span>{ctaContent.badge}</span>
          </div>

          <h2 className="section-title" style={{ color: '#ffffff', textAlign: 'left' }}>
            {ctaContent.title}
          </h2>

          <p className="section-description" style={{ color: 'var(--text-inverse-muted)', margin: 0, textAlign: 'left' }}>
            {ctaContent.description}
          </p>
        </div>

        {/* Full-width Form Container with Generous Spacing & High-Contrast Presentation */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '12px',
          padding: 'clamp(1.25rem, 2.5vw, 2.25rem)',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.35)',
          color: 'var(--text-primary, #001738)'
        }}>
          <ConsultationForm />
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          #contact .section-title,
          #contact .section-description {
            text-align: center !important;
          }
          #contact .badge-pill {
            margin-left: auto !important;
            margin-right: auto !important;
          }
          #contact .container-wide > div:first-child {
            text-align: center !important;
          }
        }
      `}</style>
    </section>
  );
};
