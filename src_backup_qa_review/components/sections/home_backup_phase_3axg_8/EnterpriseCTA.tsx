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

interface EnterpriseCTAProps {
  onOpenConsultation: () => void;
}

export const EnterpriseCTA: React.FC<EnterpriseCTAProps> = ({ onOpenConsultation }) => {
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
        <div style={{ maxWidth: '780px', marginBottom: '3rem' }}>
          <div className="badge-pill dark" style={{ marginBottom: '1.25rem' }}>
            <Sparkles size={14} color="var(--brand-cyan-300)" />
            <span>Direct Enterprise Consultation</span>
          </div>

          <h2 style={{ color: '#ffffff', fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)', lineHeight: 1.15, marginBottom: '1.25rem', fontWeight: 800 }}>
            Have a learning, technology or digital challenge?
          </h2>

          <p style={{ color: 'var(--text-inverse-muted)', fontSize: '1.1rem', lineHeight: 1.6, margin: 0 }}>
            Tell us what you are trying to achieve. We will bring the right combination of domain expertise, software engineering, and delivery capability to the conversation.
          </p>
        </div>

        {/* Full-width Form Container with Generous Spacing & High-Contrast Presentation */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          padding: 'clamp(1.75rem, 3.5vw, 3rem)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.45)',
          color: 'var(--text-primary, #001738)'
        }}>
          <ConsultationForm />
        </div>
      </div>
    </section>
  );
};
