import React, { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { useBusinessFact } from '../../../../services/businessFacts';

interface EnterpriseCapabilitiesProps {
  onStartProject?: () => void;
}

export const EnterpriseCapabilities: React.FC<EnterpriseCapabilitiesProps> = ({ onStartProject }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const iso27001Fact = useBusinessFact('compliance.iso_27001');

  const capabilities = [
    {
      index: '01',
      category: 'PROCESS & AUTOMATION',
      title: 'Business process automation',
      description: 'Transform manual and fragmented workflows into structured digital processes that reduce operational overhead and improve execution speed.',
      deliverables: [
        'Complex business rules and approval workflows',
        'Internal operations and management applications',
        'Employee, partner, and customer portals',
        'Workflow tracking and operational reporting'
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
          <line x1="8" y1="21" x2="16" y2="21"/>
          <line x1="12" y1="17" x2="12" y2="21"/>
        </svg>
      )
    },
    {
      index: '02',
      category: 'SYSTEM CONNECTIVITY',
      title: 'Enterprise application integration',
      description: 'Connect business applications and disparate data sources to support consistent, reliable information flow across departments.',
      deliverables: [
        'API development and secure integration gateways',
        'Legacy database and application connectivity',
        'Third-party platform integration (ERP, CRM, HR systems)',
        'Data synchronization and validation workflows'
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3"/>
          <circle cx="6" cy="12" r="3"/>
          <circle cx="18" cy="19" r="3"/>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
        </svg>
      )
    },
    {
      index: '03',
      category: 'PLATFORM ARCHITECTURE',
      title: 'Scalable application architecture',
      description: 'Build robust software foundations that adapt to changing business requirements, growing user bases, and evolving operational workloads.',
      deliverables: [
        'Modular application architecture and domain separation',
        'Frontend, backend, and database engineering',
        'Performance and capacity planning considerations',
        'Maintainability and future enhancement roadmaps'
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2"/>
          <polyline points="2 17 12 22 22 17"/>
          <polyline points="2 12 12 17 22 12"/>
        </svg>
      )
    },
    {
      index: '04',
      category: 'SECURITY & GOVERNANCE',
      title: 'Security and access management',
      description: 'Design access controls, encryption, and data boundaries tailored to the governance requirements of your enterprise application.',
      deliverables: [
        'Role-Based Access Control (RBAC) and fine-grained permissions',
        'Authentication and enterprise SSO authorization',
        'Audit logging and compliance activity tracking',
        `Secure integration and ${iso27001Fact.display || 'ISO/IEC 27001:2022'} data handling`
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      )
    },
    {
      index: '05',
      category: 'LEGACY TRANSFORMATION',
      title: 'Legacy application modernization',
      description: 'Improve existing enterprise software while carefully accounting for operational dependencies, data fidelity, and migration risks.',
      deliverables: [
        'Legacy application architecture assessment',
        'Code refactoring and incremental decoupling',
        'Database modernization and schema optimization',
        'Phased migration and zero-downtime integration'
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 4 23 10 17 10"/>
          <polyline points="1 20 1 14 7 14"/>
          <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
        </svg>
      )
    },
    {
      index: '06',
      category: 'ENTERPRISE PORTALS',
      title: 'Enterprise portals and business platforms',
      description: 'Develop centralized digital platforms that help distributed teams access information, complete complex tasks, and coordinate activities.',
      deliverables: [
        'Employee and partner self-service portals',
        'Administrative control dashboards and telemetry',
        'Business operations management platforms',
        'Reporting and workflow management analytics'
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
          <line x1="3" y1="9" x2="21" y2="9"/>
          <line x1="9" y1="21" x2="9" y2="9"/>
        </svg>
      )
    }
  ];

  return (
    <section
      id="section-capabilities"
      style={{
        backgroundColor: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative'
      }}
    >
      <style>{`
        .ent-cap-btn {
          font-size: 15.2px;
          font-weight: 700;
          border-radius: 9999px;
          padding: 0.9rem 2.25rem;
          background-color: #3E8F2A;
          color: #ffffff;
          border: none;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          box-shadow: 0 4px 16px rgba(62, 143, 42, 0.35);
          transition: all 0.22s ease;
        }
        .ent-cap-btn:hover {
          background-color: #347823;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(62, 143, 42, 0.45);
        }
      `}</style>
      <div className="container-wide" style={{ maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          boxSizing: 'border-box'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Layers size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>ENTERPRISE CHALLENGES &amp; CAPABILITIES</span>
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              color: '#001738',
              letterSpacing: '-0.02em',
              marginBottom: '1rem'
            }}
          >
            Enterprise software designed around your business
          </h2>
          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: '#475569',
              maxWidth: '820px',
              margin: '0 auto'
            }}
          >
            As organizations grow, disconnected applications, manual workflows, legacy infrastructure, and inconsistent data can make operations harder to manage. Enterprise software should address these challenges while supporting business continuity and future development.
          </p>
        </div>

        {/* Cohesive, Premium Enterprise Card Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '1.75rem'
          }}
        >
          {capabilities.map((cap, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  borderRadius: '16px',
                  border: isHovered ? '1px solid #3E8F2A' : '1px solid #e2e8f0',
                  backgroundColor: '#ffffff',
                  padding: '2.25rem 2rem',
                  boxShadow: isHovered
                    ? '0 16px 36px rgba(0, 23, 56, 0.09)'
                    : '0 4px 16px rgba(0, 0, 0, 0.03)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.25s ease',
                  transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Top Subtle Brand Bar on Hover */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    backgroundColor: '#3E8F2A',
                    opacity: isHovered ? 1 : 0,
                    transition: 'opacity 0.25s ease'
                  }}
                />

                <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                  {/* Card Header: Icon + Category Badge (Removed number as per Issue 6) */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1.5rem'
                    }}
                  >
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '12px',
                        backgroundColor: isHovered ? '#3E8F2A' : '#f0fdf4',
                        color: isHovered ? '#ffffff' : '#3E8F2A',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.25s ease',
                        border: '1px solid rgba(62, 143, 42, 0.25)'
                      }}
                    >
                      {cap.icon}
                    </div>

                    <div>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          letterSpacing: '0.06em',
                          color: '#64748b',
                          backgroundColor: '#f8fafc',
                          padding: '0.28rem 0.65rem',
                          borderRadius: '6px',
                          border: '1px solid #e2e8f0'
                        }}
                      >
                        {cap.category}
                      </span>
                    </div>
                  </div>

                  {/* Aligned Card Title (Issue 7) */}
                  <h3
                    style={{
                      fontSize: 'clamp(1.2rem, 1.8vw, 1.35rem)',
                      fontWeight: 700,
                      color: '#001738',
                      marginBottom: '0.75rem',
                      lineHeight: 1.35,
                      minHeight: '2.85rem',
                      display: 'flex',
                      alignItems: 'flex-start'
                    }}
                  >
                    {cap.title}
                  </h3>

                  {/* Aligned Description Box (Issue 7) */}
                  <p
                    style={{
                      fontSize: '0.94rem',
                      color: '#475569',
                      lineHeight: 1.6,
                      marginBottom: '1.75rem',
                      minHeight: '4.85rem'
                    }}
                  >
                    {cap.description}
                  </p>
                </div>

                {/* Structured Deliverables Container */}
                <div
                  style={{
                    backgroundColor: '#f8fafc',
                    borderRadius: '12px',
                    padding: '1.25rem',
                    border: '1px solid #edf2f7'
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      color: '#001738',
                      marginBottom: '0.75rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem'
                    }}
                  >
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#3E8F2A' }} />
                    KEY DELIVERABLES:
                  </div>

                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                    {cap.deliverables.map((item, dIdx) => (
                      <li
                        key={dIdx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.55rem',
                          fontSize: '0.86rem',
                          color: '#334155',
                          lineHeight: 1.45
                        }}
                      >
                        <span style={{ color: '#3E8F2A', fontWeight: 700, flexShrink: 0, fontSize: '0.9rem' }}>✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Section Action Button */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <button
            onClick={onStartProject}
            className="ent-cap-btn"
          >
            Discuss your enterprise requirements
            <ArrowRight size={16} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </section>
  );
};
