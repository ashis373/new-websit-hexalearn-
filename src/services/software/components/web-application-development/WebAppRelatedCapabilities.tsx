import React from 'react';
import { Code2, Cloud, Link2, ArrowRight, Layers } from 'lucide-react';

interface WebAppRelatedCapabilitiesProps {
  onNavigate?: (route: string) => void;
}

export const WebAppRelatedCapabilities: React.FC<WebAppRelatedCapabilitiesProps> = ({
  onNavigate
}) => {
  const capabilities = [
    {
      id: 'custom-software',
      title: 'Custom Software Development',
      subtitle: 'Bespoke solutions for complex business needs.',
      slug: '/services/software/custom-software',
      icon: Code2
    },
    {
      id: 'saas-development',
      title: 'SaaS Architecture Development',
      subtitle: 'Scalable, multi-tenant platforms built for growth.',
      slug: '/services/software/saas-development',
      icon: Cloud
    },
    {
      id: 'apis',
      title: 'API Development & System Integration',
      subtitle: 'Connect your systems. Extend your capabilities.',
      slug: '/services/software/apis',
      icon: Link2
    }
  ];

  const handleCardClick = (slug: string) => {
    if (onNavigate) {
      onNavigate(slug);
    } else {
      window.location.href = slug;
    }
  };

  return (
    <section
      style={{
        backgroundColor: '#001238',
        padding: '5.5rem 1.5rem',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        color: '#ffffff',
        position: 'relative'
      }}
    >
      <div className="container-wide" style={{
        maxWidth: 'var(--container-wide, 1440px)',
        margin: '0 auto',
        boxSizing: 'border-box'
      }}
      >
        <div className="related-cap-grid">
          <style>{`
            .related-cap-grid {
              display: grid;
              grid-template-columns: 1fr 1.3fr;
              gap: 4rem;
              align-items: center;
            }
            .related-cap-card {
              display: flex;
              align-items: center;
              justify-content: space-between;
              padding: 1.5rem 1.75rem;
              background: rgba(255, 255, 255, 0.03);
              border: 1px solid rgba(255, 255, 255, 0.12);
              border-radius: 12px;
              margin-bottom: 1.25rem;
              cursor: pointer;
              transition: all 0.25s ease;
              text-decoration: none;
            }
            .related-cap-card:hover {
              background: rgba(103, 200, 74, 0.06);
              border-color: #67C84A;
              transform: translateX(4px);
              box-shadow: 0 10px 25px rgba(0, 0, 0, 0.35);
            }
            .related-cap-card:hover .related-arrow-icon {
              color: #67C84A;
              transform: translateX(4px);
            }
            .related-arrow-icon {
              color: #94a3b8;
              transition: all 0.25s ease;
            }

            @media (max-width: 992px) {
              .related-cap-grid {
                grid-template-columns: 1fr;
                gap: 2.5rem;
              }
            }
          `}</style>

          {/* Left Column: Heading */}
          <div>
            <div className="badge-pill dark" style={{ marginBottom: '1rem' }}>
              <Layers size={14} color="var(--brand-accent, #49A429)" />
              <span>RELATED CAPABILITIES</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.18,
                letterSpacing: '-0.025em',
                color: '#ffffff',
                marginBottom: '1rem',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              More ways we build your digital future
            </h2>
            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                lineHeight: 1.65,
                color: '#94a3b8',
                margin: 0,
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Explore complementary services that work together to create complete, scalable digital ecosystems.
            </p>
          </div>

          {/* Right Column: 3 Clickable Action Cards */}
          <div>
            {capabilities.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="related-cap-card"
                  onClick={() => handleCardClick(item.slug)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardClick(item.slug);
                    }
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    <div
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(103, 200, 74, 0.12)',
                        border: '1.5px solid rgba(103, 200, 74, 0.4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#67C84A',
                        flexShrink: 0
                      }}
                    >
                      <Icon size={22} />
                    </div>

                    <div>
                      <div
                        style={{
                          fontSize: '1.15rem',
                          fontWeight: 700,
                          color: '#ffffff',
                          marginBottom: '0.25rem'
                        }}
                      >
                        {item.title}
                      </div>
                      <div
                        style={{
                          fontSize: '0.875rem',
                          color: '#94a3b8'
                        }}
                      >
                        {item.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="related-arrow-icon" aria-hidden="true">
                    <ArrowRight size={20} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
