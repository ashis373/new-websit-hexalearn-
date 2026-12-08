import React from 'react';
import { RefreshCw } from 'lucide-react';

export const MoodleIntegration: React.FC = () => {
  const pillars = [
    {
      step: '01',
      title: 'SSO and user provisioning',
      subtitle: 'Zero-friction access control',
      description: 'Integrate Moodle with Okta, Microsoft Azure AD/Entra ID, Google Workspace, and SAML 2.0/OAuth 2.0 with automated user account creation, profile sync, and department mapping.',
      specs: ['SAML 2.0/OpenID Connect (OIDC)', 'Automated just-in-time (JIT) provisioning', 'Multi-factor authentication (MFA) enforcement']
    },
    {
      step: '02',
      title: 'External system integrations',
      subtitle: 'Bi-directional enterprise sync',
      description: 'Connect Moodle via REST web services and webhooks to corporate HR systems (Workday, BambooHR), ERP platforms (SAP, Oracle), CRM databases (Salesforce), and webinar tools (Zoom, MS Teams).',
      specs: ['Moodle REST API web service endpoints', 'Automated course completion webhooks', 'HR systems employee sync cron workers']
    },
    {
      step: '03',
      title: 'Version upgrades and compatibility',
      subtitle: 'Seamless modernization path',
      description: 'Upgrade aging Moodle instances (from Moodle 3.x or earlier) to the latest Moodle 4.x LTS releases with zero data loss, database schema migration, and comprehensive custom plugin refactoring.',
      specs: ['Zero-downtime database migration', 'Deprecated API refactoring & code audits', 'Staging validation & user acceptance testing']
    },
    {
      step: '04',
      title: 'Performance, security, and ongoing support',
      subtitle: 'Enterprise SLA & hardening',
      description: 'Optimize PHP-FPM, MySQL/PostgreSQL indexing, Redis caching, and AWS hosting for high-concurrency exam spikes while providing continuous security patch updates and 24/7 SLA support.',
      specs: ['Redis session & MUC application caching', 'Automated nightly backups & multi-AZ failover', '24/7 incident response & security patch SLA']
    }
  ];

  return (
    <section
      style={{
        backgroundColor: '#f8fafc',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative',
        borderTop: '1px solid #e2e8f0',
        borderBottom: '1px solid #e2e8f0'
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
            <RefreshCw size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>INTEGRATION &amp; MAINTENANCE</span>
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
            A more connected Moodle ecosystem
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
            Ensure your Moodle instance operates seamlessly within your enterprise IT infrastructure with robust identity management, external API bridges, and high-performance cloud hosting.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: '1.5rem'
          }}
        >
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                padding: '2rem 1.5rem',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.03)'
              }}
            >
              <div style={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.25rem'
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      color: '#3E8F2A',
                      backgroundColor: 'rgba(62, 143, 42, 0.08)',
                      padding: '0.25rem 0.65rem',
                      borderRadius: '6px'
                    }}
                  >
                    PHASE {pillar.step}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600 }}>
                    {pillar.subtitle}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    color: '#001738',
                    marginBottom: '0.75rem',
                    lineHeight: 1.3,
                    minHeight: '3.1rem'
                  }}
                >
                  {pillar.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.92rem',
                    color: '#64748b',
                    lineHeight: 1.6,
                    marginBottom: '1.5rem',
                    flex: '1 1 auto'
                  }}
                >
                  {pillar.description}
                </p>
              </div>

              <div
                style={{
                  borderTop: '1px solid #f1f5f9',
                  paddingTop: '1rem',
                  marginTop: 'auto'
                }}
              >
                {pillar.specs.map((spec, sIdx) => (
                  <div
                    key={sIdx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      fontSize: '0.82rem',
                      color: '#475569',
                      marginBottom: '0.45rem'
                    }}
                  >
                    <span
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        backgroundColor: '#3E8F2A',
                        flexShrink: 0
                      }}
                    />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
