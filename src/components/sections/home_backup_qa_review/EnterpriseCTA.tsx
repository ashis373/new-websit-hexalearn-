import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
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
        <div style={{ maxWidth: '780px', marginBottom: '1.75rem' }}>
          <div className="badge-pill dark" style={{ marginBottom: '0.75rem' }}>
            <Sparkles size={14} color="var(--brand-cyan-300)" />
            <span>{ctaContent.badge}</span>
          </div>

          <h2 style={{ color: '#ffffff', fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', lineHeight: 1.15, marginBottom: '0.85rem', fontWeight: 800 }}>
            {ctaContent.title}
          </h2>

          <p style={{ color: 'var(--text-inverse-muted)', fontSize: '1.02rem', lineHeight: 1.55, margin: 0 }}>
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

        {/* Dedicated Standalone Contact Portal Link */}
        {onNavigate && (
          <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
            <span style={{ fontSize: '0.86rem', color: 'var(--text-inverse-muted, #94a3b8)', marginRight: '0.5rem' }}>
              Looking for direct regional delivery centers or partnership channels?
            </span>
            <button
              onClick={() => onNavigate('/contact')}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'var(--brand-cyan-300, #00d2d4)',
                fontSize: '0.86rem',
                fontWeight: 700,
                cursor: 'pointer',
                textDecoration: 'underline',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem'
              }}
            >
              <span>Visit our dedicated contact us page</span>
              <ArrowRight size={13} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
