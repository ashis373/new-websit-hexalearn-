import React from 'react';
import { Clock, Users, CheckCircle, GraduationCap, ShieldCheck } from 'lucide-react';
import { VERIFIED_METRICS } from '../../../data/content';

export const CredibilityStrip: React.FC = () => {
  return (
    <section 
      style={{
        backgroundColor: 'var(--brand-navy-950)',
        color: '#ffffff',
        padding: '2.5rem 0',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        position: 'relative'
      }}
    >
      <div className="container-wide">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '2.25rem',
          alignItems: 'center'
        }} className="credibility-grid">
          {/* Verified Metric 1: 15+ Years */}
          <div style={{ borderRight: '1px solid rgba(255, 255, 255, 0.12)', paddingRight: '1.75rem' }} className="cred-item">
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', marginBottom: '0.35rem' }}>
              <span style={{ fontSize: 'clamp(2.2rem, 3.2vw, 3rem)', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
                15+
              </span>
              <span style={{ color: 'var(--brand-cyan-300)', fontWeight: 700, fontSize: '1.15rem' }}>Years</span>
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.01em' }}>15+ Years of Legacy</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted)', marginTop: '0.2rem' }}>Established since 2011</div>
          </div>

          {/* Verified Metric 2: 120+ Clients */}
          <div style={{ borderRight: '1px solid rgba(255, 255, 255, 0.12)', paddingRight: '1.75rem' }} className="cred-item">
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', marginBottom: '0.35rem' }}>
              <span style={{ fontSize: 'clamp(2.2rem, 3.2vw, 3rem)', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
                120+
              </span>
              <span style={{ color: 'var(--brand-cyan-300)', fontWeight: 700, fontSize: '1.15rem' }}>Clients</span>
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.01em' }}>Across Global Sectors</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted)', marginTop: '0.2rem' }}>Fortune 500 & institutions</div>
          </div>

          {/* Verified Metric 3: 7,290+ Projects */}
          <div style={{ borderRight: '1px solid rgba(255, 255, 255, 0.12)', paddingRight: '1.75rem' }} className="cred-item">
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', marginBottom: '0.35rem' }}>
              <span style={{ fontSize: 'clamp(2.2rem, 3.2vw, 3rem)', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
                7,290 +
              </span>
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.01em' }}>Projects Delivered</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted)', marginTop: '0.2rem' }}>100% on-time & in-scope</div>
          </div>

          {/* Verified Metric 4: 14,306+ Modules */}
          <div style={{ borderRight: '1px solid rgba(255, 255, 255, 0.12)', paddingRight: '1.75rem' }} className="cred-item">
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', marginBottom: '0.35rem' }}>
              <span style={{ fontSize: 'clamp(2.2rem, 3.2vw, 3rem)', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
                14,306 +
              </span>
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.01em' }}>eLearning Modules</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted)', marginTop: '0.2rem' }}>Custom interactive courses</div>
          </div>

          {/* ISO Certification & Security Pillar */}
          <div style={{ paddingLeft: '0.75rem' }} className="cred-item">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.35rem' }}>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ShieldCheck size={28} color="var(--brand-cyan-300)" />
                <span style={{ position: 'absolute', inset: -2, borderRadius: '50%', border: '1.5px solid var(--brand-accent)', opacity: 0.6 }} className="ring-pulsing" />
              </div>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand-cyan-300)', fontFamily: 'var(--font-heading)' }}>ISO Certified</span>
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.01em' }}>ISO 9001 & ISO/IEC 27001</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted)', marginTop: '0.2rem' }}>Quality & Information Security</div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .credibility-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 1.5rem !important; }
          .cred-item { border-right: none !important; border-bottom: 1px solid rgba(255, 255, 255, 0.1); padding-bottom: 1rem; }
        }
        @media (max-width: 640px) {
          .credibility-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
