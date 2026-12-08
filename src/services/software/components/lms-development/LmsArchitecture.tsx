import React from 'react';
import { Network } from 'lucide-react';
import { useBusinessFact } from '../../../../services/businessFacts';

export const LmsArchitecture: React.FC = () => {
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const pillars = [
    {
      step: '01',
      title: 'Tenant and organization management',
      subtitle: 'Dynamic multi-tenant lifecycle',
      description: 'Provision self-contained tenant workspaces in minutes with automated URL routing, custom subdomain SSL, and isolated user directories supporting both B2B clients and corporate divisions.',
      specs: ['Automated subdomain & custom CNAME routing', 'Tenant quota & resource management', 'Unified billing & subscription tiers']
    },
    {
      step: '02',
      title: 'Branding and configurable settings',
      subtitle: 'White-label presentation layer',
      description: 'Enable each organization to configure its own logo, hero banners, primary color palette, localized navigation, and custom email notification templates without touching source code.',
      specs: ['Dynamic CSS variable theme injection', 'Custom favicon & email HTML templates', 'Tenant-specific legal disclaimers & terms']
    },
    {
      step: '03',
      title: 'Role-based permissions and data isolation',
      subtitle: 'Zero data leakage guarantee',
      description: 'Isolate learner transcripts, scores, and PII using strict database security policies while providing flexible admin roles: Super Admin, Tenant Admin, Instructor, and Learner.',
      specs: ['PostgreSQL Row-Level Security (RLS)', 'Hierarchical department access gates', `${iso27001Fact.display || 'ISO/IEC 27001:2022'} compliant encryption`]
    },
    {
      step: '04',
      title: 'Integrations and centralized administration',
      subtitle: 'Enterprise connectivity',
      description: 'Maintain global control through a central super-admin console while providing bi-directional sync to corporate HR systems, CRM portals (Salesforce/HubSpot), and external payment gateways.',
      specs: ['HR systems & SSO directory sync', 'Stripe & B2B purchase order billing', 'Global usage metrics & health probes']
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
            <Network size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>MULTI-TENANT ARCHITECTURE</span>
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
            One platform, separate learning environments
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
            Scale client academies, partner certifications, and employee training from a single, maintainable software core without compromising security or tenant independence.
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
                      gap: '0.5rem',
                      fontSize: '0.82rem',
                      color: '#475569',
                      marginBottom: '0.4rem'
                    }}
                  >
                    <span style={{ width: '5px', height: '5px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#3E8F2A' }} />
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
