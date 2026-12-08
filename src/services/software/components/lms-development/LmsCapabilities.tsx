import React from 'react';
import { Layers } from 'lucide-react';

export const LmsCapabilities: React.FC = () => {
  const capabilities = [
    {
      title: 'Course and user management',
      description: 'Streamline catalog creation, cohort assignments, multi-tier user rosters, and automated course prerequisites through an intuitive administrative workbench.',
      deliverables: [
        'Bulk user import & automated roster synchronization',
        'Modular course authoring & curriculum bundling',
        'Enrollment rule engines & automatic waitlisting',
        'Multi-lingual course navigation & localized UI'
      ],
      iconBg: '#eff6ff',
      iconColor: '#0284c7'
    },
    {
      title: 'Assessments and certifications',
      description: 'Design rigorous evaluations, randomized question pools, time-limited tests, and automated verifiable certificates with unique cryptographic verification codes.',
      deliverables: [
        'Advanced question banks (multiple-choice, drag/drop, audio)',
        'Custom passing thresholds & retake cooling periods',
        'Automated branded PDF certificate generation',
        'Public verification URLs & LinkedIn badge sharing'
      ],
      iconBg: '#faf5ff',
      iconColor: '#7c3aed'
    },
    {
      title: 'Reporting and learner progress',
      description: 'Access real-time executive dashboards, granular lesson-level time-tracking, SCORM interaction telemetry, and scheduled automated compliance audit reports.',
      deliverables: [
        'Real-time completion & dropout rate analytics',
        'Granular xAPI learner interaction event streams',
        'Automated manager digests & overdue compliance alerts',
        'CSV, Excel, and automated API data warehouse export'
      ],
      iconBg: '#f0fdf4',
      iconColor: '#16a34a'
    },
    {
      title: 'Branded portals and organization-specific access',
      description: 'Launch customized, white-labeled client academies and partner training hubs with unique logos, brand color schemes, vanity URLs, and isolated catalogs.',
      deliverables: [
        'Custom domain mapping (e.g., academy.client.com) with SSL',
        'Organization-level theme & typography overrides',
        'Catalog permission gates by organization or role',
        'Self-service tenant administrative consoles'
      ],
      iconBg: '#fff7ed',
      iconColor: '#ea580c'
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
      <div className="container-wide" style={{ maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          boxSizing: 'border-box'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Layers size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>LMS CAPABILITIES</span>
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
            Manage learning at every level
          </h2>
          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: '#475569',
              maxWidth: '800px',
              margin: '0 auto'
            }}
          >
            HexaLearn builds robust LMS architectures that give enterprise administrators total control over users, curricula, certifications, and multi-organization branding.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '1.75rem'
          }}
        >
          {capabilities.map((cap, idx) => (
            <div
              key={idx}
              style={{
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                backgroundColor: '#ffffff',
                padding: '2rem',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    backgroundColor: cap.iconBg,
                    color: cap.iconColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    marginBottom: '1.25rem'
                  }}
                >
                  0{idx + 1}
                </div>
                <h3
                  style={{
                    fontSize: 'clamp(1.2rem, 1.8vw, 1.4rem)',
                    fontWeight: 700,
                    color: '#001738',
                    marginBottom: '0.75rem',
                    lineHeight: 1.3
                  }}
                >
                  {cap.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.95rem',
                    color: '#64748b',
                    lineHeight: 1.6,
                    marginBottom: '1.5rem'
                  }}
                >
                  {cap.description}
                </p>
              </div>

              <div>
                <div
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: '#94a3b8',
                    marginBottom: '0.75rem'
                  }}
                >
                  CORE DELIVERABLES:
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {cap.deliverables.map((deliv, dIdx) => (
                    <li
                      key={dIdx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.5rem',
                        fontSize: '0.88rem',
                        color: '#334155',
                        lineHeight: 1.5
                      }}
                    >
                      <span style={{ color: '#3E8F2A', fontWeight: 700, flexShrink: 0 }}>✓</span>
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
