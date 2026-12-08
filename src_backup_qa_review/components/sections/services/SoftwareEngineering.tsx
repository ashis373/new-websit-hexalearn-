import React from 'react';
import { 
  Code2, 
  Cloud, 
  Database, 
  Server, 
  Lock, 
  RefreshCw, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Boxes 
} from 'lucide-react';

interface SoftwareEngineeringProps {
  onOpenConsultation: (service: string) => void;
}

export const SoftwareEngineering: React.FC<SoftwareEngineeringProps> = ({ onOpenConsultation }) => {
  const softwareServices = [
    {
      title: 'Custom Enterprise Software',
      icon: 'Boxes',
      desc: 'Scalable web and enterprise applications designed to streamline core operations and workflow orchestration.'
    },
    {
      title: 'SaaS Platform Development',
      icon: 'Cloud',
      desc: 'Multi-tenant cloud architectures with granular subscription billing, role permissions, and API interfaces.'
    },
    {
      title: 'AWS Cloud Migration & DevOps',
      icon: 'Server',
      desc: 'Cloud-native infrastructure, microservices, containerization, automated CI/CD pipelines, and high availability.'
    },
    {
      title: 'API & Systems Integration',
      icon: 'RefreshCw',
      desc: 'Connecting enterprise LMS, CRM, ERP, payment gateways, and data warehouses with secure RESTful/GraphQL APIs.'
    },
    {
      title: 'Legacy Software Modernization',
      icon: 'Database',
      desc: 'Refactoring monolithic systems into modern decoupled microservices with zero downtime and strict data integrity.'
    },
    {
      title: 'Dedicated Engineering Teams',
      icon: 'Code2',
      desc: 'Augmenting internal teams with senior software engineers, architects, and QA professionals across time zones.'
    }
  ];

  return (
    <section id="software-showcase" className="section" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
      <div className="container-wide">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill">
            <Code2 size={14} color="var(--brand-blue-600)" />
            <span>Software Engineering & Cloud</span>
          </div>
          <h2 className="section-title">
            From ideas to enterprise-ready software
          </h2>
          <p className="section-description">
            We engineer robust, secure, and maintainable software platforms built on modern web standards, cloud-native scalability, and stringent ISO quality benchmarks.
          </p>
        </div>

        {/* 6 Core Software Capability Areas */}
        <div className="grid-3" style={{ gap: '1.25rem', marginBottom: '2rem' }}>
          {softwareServices.map((srv, idx) => (
            <div
              key={idx}
              className="card"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.25s ease'
              }}
            >
              <div>
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(14, 105, 219, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1rem'
                }}>
                  <Code2 size={20} color="var(--brand-blue-600)" />
                </div>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--brand-navy-950)', marginBottom: '0.35rem' }}>
                  {srv.title}
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  {srv.desc}
                </p>
              </div>

              <div style={{ marginTop: '1.25rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-light)' }}>
                <button
                  onClick={() => onOpenConsultation(srv.title)}
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: 'var(--brand-blue-600)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  <span>Explore Engineering Details</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Enterprise Stack & Delivery Discipline Bar */}
        <div style={{
          backgroundColor: 'var(--brand-navy-950)',
          borderRadius: 'var(--radius-xl)',
          padding: '1.75rem 2rem',
          color: '#ffffff',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '2rem',
          alignItems: 'center'
        }} className="stack-grid">
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--brand-cyan-300)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              <Sparkles size={14} /> Enterprise Stack & Standards
            </div>
            <h3 style={{ color: '#ffffff', fontSize: '1.75rem', marginBottom: '0.75rem' }}>
              Modern, Maintainable & Secure Architectures
            </h3>
            <p style={{ color: 'var(--text-inverse-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Whether developing customized React/TypeScript web apps, high-throughput PHP/Node API engines, Moodle environments, or AWS microservices, our code conforms to clean architecture, automated testing, and OWASP security standards.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1rem'
          }}>
            {[
              'React & TypeScript',
              'PHP API Architecture',
              'AWS Cloud Infrastructure',
              'Docker & CI/CD Pipelines',
              'PostgreSQL & MySQL',
              'ISO 27001 Security Controls'
            ].map((tech, i) => (
              <div key={i} style={{
                padding: '0.75rem 1rem',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <CheckCircle2 size={16} color="var(--brand-cyan-300)" />
                <span>{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .stack-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
