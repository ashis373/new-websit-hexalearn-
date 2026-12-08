import React from 'react';
import { 
  GraduationCap, 
  Bot, 
  Cpu, 
  Check, 
  ArrowRight, 
  ShieldCheck,
  Code2,
  Lock,
  Sparkles
} from 'lucide-react';
import { useBusinessFact } from '../../../services/businessFacts';

interface TechnologyAndInnovationProps {
  onOpenConsultation: (topic: string) => void;
}

export const TechnologyAndInnovation: React.FC<TechnologyAndInnovationProps> = ({ onOpenConsultation }) => {
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  return (
    <section id="technology-and-innovation" className="section section-dark" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Grid */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'radial-gradient(var(--border-accent) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
        opacity: 0.6,
        pointerEvents: 'none'
      }} />

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill dark">
            <Cpu size={14} color="var(--brand-cyan-300)" />
            <span>Proprietary frameworks & engineering depth</span>
          </div>
          <h2 className="section-title" style={{ color: '#ffffff' }}>
            We engineer the platforms behind modern learning
          </h2>
          <p className="section-description" style={{ color: 'var(--text-inverse-muted)' }}>
            HexaLearn doesn't simply author courseware. We develop scalable LMS architectures, authoring suites, and governed enterprise AI systems with flexible client ownership models.
          </p>
        </div>

        {/* 3 Core Technology Pillars Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: '2rem',
          marginBottom: '3rem'
        }} className="tech-innovation-grid">
          {/* Pillar 1: Moodle LMS & Enterprise Platforms */}
          <div className="card-dark card" style={{ padding: '2.25rem', borderRadius: 'var(--radius-xl)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{
                  padding: '0.25rem 0.65rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'var(--border-accent)',
                  color: 'var(--brand-cyan-300)',
                  fontSize: '0.75rem',
                  fontWeight: 700
                }}>Enterprise LMS platform</span>
                <GraduationCap size={20} color="var(--brand-cyan-300)" />
              </div>

              <h3 style={{ fontSize: '1.6rem', color: '#ffffff', marginBottom: '0.4rem' }}>Moodle LMS solutions</h3>
              <div style={{ fontSize: '0.85rem', color: 'var(--brand-cyan-300)', fontWeight: 600, marginBottom: '0.75rem' }}>
                What it solves: High-concurrency enterprise compliance & multi-tenant delivery.
              </div>
              <p style={{ color: 'var(--text-inverse-muted)', fontSize: '0.875rem', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                Enterprise-grade Moodle LMS deployments and custom architectures built for organizations requiring custom branding, role-based workflows, and automated compliance tracking without partner lock-in.
              </p>

              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <li style={{ color: '#ffffff', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Check size={14} color="var(--brand-cyan-300)" />
                  <span>SCORM 1.2/2004 & xAPI (Tin can) Engine</span>
                </li>
                <li style={{ color: '#ffffff', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Check size={14} color="var(--brand-cyan-300)" />
                  <span>Enterprise SSO (SAML/OAuth) & HR system sync</span>
                </li>
                <li style={{ color: '#ffffff', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Check size={14} color="var(--brand-cyan-300)" />
                  <span>Multi-tenant architecture on AWS cloud</span>
                </li>
              </ul>
            </div>

            <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <button
                onClick={() => onOpenConsultation('Moodle LMS Enterprise Architecture')}
                className="btn btn-cyan"
                style={{ width: '100%', padding: '0.75rem', fontSize: '0.85rem' }}
              >
                <span>Explore Moodle LMS</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Pillar 2: Hexa Studio */}
          <div className="card-dark card" style={{ padding: '2.25rem', borderRadius: 'var(--radius-xl)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{
                  padding: '0.25rem 0.65rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'rgba(0, 69, 147, 0.4)',
                  color: 'var(--brand-cyan-300)',
                  fontSize: '0.75rem',
                  fontWeight: 700
                }}>Authoring & modernization</span>
                <Code2 size={20} color="var(--brand-cyan-300)" />
              </div>

              <h3 style={{ fontSize: '1.6rem', color: '#ffffff', marginBottom: '0.4rem' }}>
                Hexa Studio
              </h3>
              <div style={{ fontSize: '0.85rem', color: 'var(--brand-cyan-300)', fontWeight: 600, marginBottom: '0.75rem' }}>
                What it solves: Legacy conversion bottlenecks & interactive simulation authoring.
              </div>
              <p style={{ color: 'var(--text-inverse-muted)', fontSize: '0.875rem', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                An interactive authoring and conversion suite enabling instructional designers to generate HTML5 widgets, branching scenarios, and 360° simulations rapidly.
              </p>

              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <li style={{ color: '#ffffff', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Check size={14} color="var(--brand-cyan-300)" />
                  <span>Responsive HTML5 widget builder</span>
                </li>
                <li style={{ color: '#ffffff', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Check size={14} color="var(--brand-cyan-300)" />
                  <span>Automated flash to responsive conversion</span>
                </li>
                <li style={{ color: '#ffffff', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Check size={14} color="var(--brand-cyan-300)" />
                  <span>Built-in WCAG, ADA, and 508 compliance validation</span>
                </li>
              </ul>
            </div>

            <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <button
                onClick={() => onOpenConsultation('Hexa Studio Authoring Tools')}
                className="btn btn-outline-white"
                style={{ width: '100%', padding: '0.75rem', fontSize: '0.85rem' }}
              >
                <span>Explore Hexa Studio</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Pillar 3: Practical Enterprise AI */}
          <div className="card-dark card" style={{ padding: '2.25rem', borderRadius: 'var(--radius-xl)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{
                  padding: '0.25rem 0.65rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'rgba(255, 205, 38, 0.18)',
                  color: 'var(--brand-gold-400)',
                  fontSize: '0.75rem',
                  fontWeight: 700
                }}>Governed applied AI</span>
                <Bot size={20} color="var(--brand-gold-400)" />
              </div>

              <h3 style={{ fontSize: '1.6rem', color: '#ffffff', marginBottom: '0.4rem' }}>Enterprise AI systems</h3>
              <div style={{ fontSize: '0.85rem', color: 'var(--brand-gold-300)', fontWeight: 600, marginBottom: '0.75rem' }}>
                What it solves: Content velocity without hallucination or compliance risk.
              </div>
              <p style={{ color: 'var(--text-inverse-muted)', fontSize: '0.875rem', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                Pragmatic, governed AI integrations focusing on corporate RAG knowledge assistants, curriculum drafting, multi-language localization, and automated regression testing.
              </p>

              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <li style={{ color: '#ffffff', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Check size={14} color="var(--brand-gold-400)" />
                  <span>RAG knowledge assistants & enterprise chatbots</span>
                </li>
                <li style={{ color: '#ffffff', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Check size={14} color="var(--brand-gold-400)" />
                  <span>AI curriculum drafting & scenario variations</span>
                </li>
                <li style={{ color: '#ffffff', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Check size={14} color="var(--brand-gold-400)" />
                  <span>Human-in-the-loop editorial & ISO governance</span>
                </li>
              </ul>
            </div>

            <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <button
                onClick={() => onOpenConsultation('Enterprise AI Capabilities')}
                className="btn btn-outline-white"
                style={{ width: '100%', padding: '0.75rem', fontSize: '0.85rem' }}
              >
                <span>Consult AI strategy</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Quality & Standards Strip */}
        <div style={{
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.5rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ShieldCheck size={22} color="var(--brand-cyan-300)" />
            <div>
              <div style={{ color: '#ffffff', fontWeight: 700, fontSize: '0.95rem' }}>Engineering discipline & certified quality governance</div>
              <div style={{ color: 'var(--text-inverse-muted)', fontSize: '0.8rem' }}>
                {iso9001Fact.display || 'ISO 9001:2015'} Process Control | {iso27001Fact.display || 'ISO/IEC 27001:2022'} Data Security | Automated Regression Testing Suites
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', color: '#ffffff', fontWeight: 600 }}>
            <span>SCORM & xAPI / cmi5</span>
            <span>|</span>
            <span>AWS cloud native</span>
            <span>|</span>
            <span>WCAG, ADA, and 508 compliance</span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .tech-innovation-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
