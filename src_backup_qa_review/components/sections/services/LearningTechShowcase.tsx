import React, { useState } from 'react';
import { 
  GraduationCap, 
  Layers, 
  Cpu, 
  Sparkles, 
  ArrowRight, 
  Play, 
  ExternalLink, 
  Check, 
  FileCode2, 
  Workflow, 
  MonitorSmartphone 
} from 'lucide-react';

interface LearningTechShowcaseProps {
  onOpenConsultation: (topic: string) => void;
}

export const LearningTechShowcase: React.FC<LearningTechShowcaseProps> = ({ onOpenConsultation }) => {
  const [activeTab, setActiveTab] = useState<'lms' | 'studio' | 'standards'>('lms');

  return (
    <section id="learning-tech-showcase" className="section section-dark" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Accent Grid */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'radial-gradient(rgba(0, 210, 212, 0.12) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
        opacity: 0.6,
        pointerEvents: 'none'
      }} />

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill dark">
            <GraduationCap size={14} color="var(--brand-cyan-300)" />
            <span>Learning Technology Engineering</span>
          </div>
          <h2 className="section-title" style={{ color: '#ffffff' }}>
            Technology built for modern learning
          </h2>
          <p className="section-description" style={{ color: 'var(--text-inverse-muted)' }}>
            eLearning is in our DNA. We combine instructional design with software engineering to build scalable learning management architectures, custom authoring suites, and standard-compliant delivery engines.
          </p>
        </div>

        {/* Feature Showcase Grid with Enterprise Platforms (Moodle LMS & Hexa Studio) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1.75rem',
          marginBottom: '2rem'
        }} className="tech-showcase-grid">
          {/* Platform 1: Moodle LMS */}
          <div className="card-dark card" style={{ padding: '1.75rem', borderRadius: 'var(--radius-xl)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div style={{
                padding: '0.3rem 0.75rem',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'rgba(0, 210, 212, 0.15)',
                color: 'var(--brand-cyan-300)',
                fontSize: '0.75rem',
                fontWeight: 700
              }}>
                Enterprise Learning Architecture
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-inverse-muted)' }}>Customizable Enterprise LMS</span>
            </div>

            <h3 style={{ fontSize: '1.5rem', color: '#ffffff', marginBottom: '0.35rem' }}>
              Moodle LMS Solutions
            </h3>
            <p style={{ color: 'var(--text-inverse-muted)', lineHeight: 1.5, marginBottom: '1.25rem', fontSize: '0.9rem' }}>
              Enterprise-grade Moodle LMS deployments, multi-tenant sub-portals, and custom architectures engineered for high-concurrency compliance training, corporate onboarding, and deep learning analytics.
            </p>

            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.35rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ffffff', fontSize: '0.85rem' }}>
                <Check size={15} color="var(--brand-cyan-300)" />
                <span>SCORM 1.2, SCORM 2004 & xAPI (Tin Can) Native Engine</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ffffff', fontSize: '0.85rem' }}>
                <Check size={15} color="var(--brand-cyan-300)" />
                <span>Single Sign-On (SSO / SAML / OAuth), HRIS & CRM Integrations</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ffffff', fontSize: '0.85rem' }}>
                <Check size={15} color="var(--brand-cyan-300)" />
                <span>Automated Certification Pipelines & Role-Based Access Control</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ffffff', fontSize: '0.85rem' }}>
                <Check size={15} color="var(--brand-cyan-300)" />
                <span>Multi-Tenant Architecture & Cloud-Native AWS Scalability</span>
              </li>
            </ul>

            <button
              onClick={() => onOpenConsultation('Moodle LMS Platform')}
              className="btn btn-cyan"
              style={{ width: '100%', padding: '0.75rem' }}
            >
              <span>Explore Moodle LMS Solutions</span>
              <ArrowRight size={15} />
            </button>
          </div>

          {/* Platform 2: Hexa Studio */}
          <div className="card-dark card" style={{ padding: '1.75rem', borderRadius: 'var(--radius-xl)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div style={{
                padding: '0.3rem 0.75rem',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'rgba(14, 105, 219, 0.25)',
                color: '#60a5fa',
                fontSize: '0.75rem',
                fontWeight: 700
              }}>
                Authoring & Simulation Suite
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-inverse-muted)' }}>Rapid Content Creation</span>
            </div>

            <h3 style={{ fontSize: '1.5rem', color: '#ffffff', marginBottom: '0.35rem' }}>
              Hexa Studio
            </h3>
            <p style={{ color: 'var(--text-inverse-muted)', lineHeight: 1.5, marginBottom: '1.25rem', fontSize: '0.9rem' }}>
              An interactive authoring and conversion ecosystem enabling instructional designers and developers to construct interactive HTML5 simulations, branching scenarios, and microlearning widgets.
            </p>

            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.35rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ffffff', fontSize: '0.85rem' }}>
                <Check size={15} color="#60a5fa" />
                <span>Responsive HTML5 Widget Builder & Drag-and-Drop Authoring</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ffffff', fontSize: '0.85rem' }}>
                <Check size={15} color="#60a5fa" />
                <span>Legacy Flash to Modern Responsive Conversion Engine</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ffffff', fontSize: '0.85rem' }}>
                <Check size={15} color="#60a5fa" />
                <span>360° Interactive Media, VR-Ready Scenarios & Simulations</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ffffff', fontSize: '0.85rem' }}>
                <Check size={15} color="#60a5fa" />
                <span>Automated WCAG 2.1 AA Screen Reader Accessibility Checkers</span>
              </li>
            </ul>

            <button
              onClick={() => onOpenConsultation('Hexa Studio & Authoring Tools')}
              className="btn btn-outline-white"
              style={{ width: '100%', padding: '0.75rem' }}
            >
              <span>Explore Hexa Studio</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* Learning Standards Matrix Strip */}
        <div style={{
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.35rem 1.5rem',
          border: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--brand-cyan-300)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Standard Compliance & Interoperability
            </span>
            <h4 style={{ color: '#ffffff', fontSize: '1.1rem', marginTop: '0.2rem' }}>
              Built for Universal LMS Compatibility
            </h4>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1rem',
            textAlign: 'center'
          }}>
            {[
              { title: 'SCORM 1.2 & 2004', desc: 'Seamless LMS tracking' },
              { title: 'xAPI / Tin Can', desc: 'Granular telemetry & LRS' },
              { title: 'cmi5 Interoperability', desc: 'Modern LMS runtime spec' },
              { title: 'WCAG 2.1 AA / ADA', desc: 'Universal accessibility' },
              { title: 'Moodle / Totara', desc: 'Custom core architecture' },
              { title: 'LTI Integration', desc: 'Cross-platform federation' }
            ].map((std, i) => (
              <div key={i} style={{ padding: '1rem', borderRadius: 'var(--radius-md)', backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ color: '#ffffff', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>{std.title}</div>
                <div style={{ color: 'var(--text-inverse-muted)', fontSize: '0.775rem' }}>{std.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .tech-showcase-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
