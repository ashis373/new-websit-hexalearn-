import React, { useState } from 'react';
import {
  Palette,
  ShoppingBag,
  Code2,
  Database,
  Gauge,
  CheckCircle2,
  Layers
} from 'lucide-react';

interface SolutionArea {
  id: string;
  step: string;
  tabTitle: string;
  title: string;
  badge: string;
  summary: string;
  deliverables: string[];
  outcome: string;
  icon: React.FC<{ size?: number; color?: string }>;
  accent: string;
}

const SOLUTION_AREAS: SolutionArea[] = [
  {
    id: 'ui-ux',
    step: '01',
    tabTitle: 'UI/UX & creative design',
    title: 'UI/UX & creative website design',
    badge: 'EXPERIENCE ARCHITECTURE',
    summary:
      'Human-centered information architecture, wireframe blueprinting, and modular design systems built to clarify enterprise messaging and drive conversion.',
    deliverables: [
      'Website UI/UX design',
      'Website wireframing',
      'Interactive prototyping',
      'Responsive web design',
      'Landing page design',
      'Corporate website design',
      'Visual identity & web graphics',
      'Design systems'
    ],
    outcome: 'Consistent component libraries tokenized directly for frontend engineering.',
    icon: Palette,
    accent: '#00D2D4'
  },
  {
    id: 'ecommerce',
    step: '02',
    tabTitle: 'Shopify & eCommerce',
    title: 'Shopify & eCommerce development',
    badge: 'DIGITAL COMMERCE',
    summary:
      'Conversion-engineered digital storefronts on Shopify and WooCommerce with custom Liquid/React themes, catalog integrations, and friction-free checkouts.',
    deliverables: [
      'Shopify store development',
      'Custom Shopify themes',
      'WooCommerce development',
      'eCommerce UI/UX design',
      'Payment gateway integration',
      'Product catalogue management',
      'Shopping cart & checkout optimization'
    ],
    outcome: 'Streamlined multi-currency checkout pipelines synchronized with ERP and inventory systems.',
    icon: ShoppingBag,
    accent: '#38BDF8'
  },
  {
    id: 'custom-dev',
    step: '03',
    tabTitle: 'Custom web development',
    title: 'Custom website development',
    badge: 'FULL-STACK ENGINEERING',
    summary:
      'Bespoke web applications and high-traffic digital platforms crafted in React, Next.js, TypeScript, and PHP with secure REST API and database architectures.',
    deliverables: [
      'Custom business websites',
      'React website development',
      'Next.js development',
      'PHP website development',
      'Custom frontend & backend',
      'REST API integration',
      'Database development',
      'Third-party integrations'
    ],
    outcome: 'Full source-code ownership engineered for maintainability, speed, and zero platform lock-in.',
    icon: Code2,
    accent: '#004593'
  },
  {
    id: 'cms',
    step: '04',
    tabTitle: 'CMS development',
    title: 'CMS development & headless delivery',
    badge: 'CONTENT ARCHITECTURE',
    summary:
      'Structured editorial publishing and custom themes across WordPress, Webflow, Drupal, Joomla, Strapi, and Contentful with multi-stage approval workflows.',
    deliverables: [
      'WordPress CMS & custom themes',
      'Webflow',
      'Drupal',
      'Joomla',
      'Strapi',
      'Headless CMS',
      'Custom CMS & plugin development',
      'Content workflow & migration'
    ],
    outcome: 'Omnichannel content publishing that decouples editorial agility from frontend performance.',
    icon: Database,
    accent: '#67C84A'
  },
  {
    id: 'optimization',
    step: '05',
    tabTitle: 'Optimization & support',
    title: 'Website optimization & maintenance',
    badge: 'CONTINUOUS RELIABILITY',
    summary:
      'Proactive Core Web Vitals tuning, technical SEO structuring, WCAG, ADA, and 508 compliance audits, security patching, and cross-browser validation.',
    deliverables: [
      'Technical SEO',
      'Website speed optimization',
      'Core Web Vitals',
      'Website security',
      'Cross-browser compatibility',
      'WCAG, ADA, and 508 compliance',
      'Website maintenance',
      'Performance monitoring'
    ],
    outcome: 'Sustained Lighthouse performance scores, search crawlability, and audited uptime posture.',
    icon: Gauge,
    accent: '#00D2D4'
  }
];

export const WebsiteSolutionsSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(SOLUTION_AREAS[0].id);
  const active = SOLUTION_AREAS.find((item) => item.id === activeId) || SOLUTION_AREAS[0];
  const ActiveIcon = active.icon;

  return (
    <section
      id="section-solutions"
      style={{
        backgroundColor: '#ffffff',
        paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
        paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
        borderBottom: '1px solid #edf1f5',
        position: 'relative'
      }}
    >
      <style>{`
        .wd-solutions-layout {
          display: grid;
          grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.35fr);
          gap: 2rem;
          align-items: stretch;
        }
        .wd-deliverables-cols {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.75rem 1.25rem;
        }
        @media (max-width: 991px) {
          .wd-solutions-layout {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
        }
        @media (max-width: 640px) {
          .wd-deliverables-cols {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <div style={{ maxWidth: 'var(--container-max, 1280px)', margin: '0 auto', padding: '0 1.5rem' }}>
        {/* Section Header */}
        <div style={{ maxWidth: '800px', marginBottom: 'clamp(2rem, 3.5vw, 3.25rem)' }}>
          <div
            className="badge-pill"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontWeight: 800,
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-full, 9999px)',
              backgroundColor: 'rgba(0, 69, 147, 0.08)',
              color: 'var(--brand-primary, #3E8F2A)',
              border: '1px solid rgba(0, 69, 147, 0.18)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '0.85rem',
              textAlign: 'left'
            }}
          >
            <Layers size={14} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0 }} />
            <span>COMPLETE WEBSITE SOLUTIONS</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              color: 'var(--brand-navy-950, #001238)',
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              margin: '0 0 1rem 0',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            Five integrated web disciplines under one engineering roof
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: 'var(--text-secondary, #475569)',
              lineHeight: 1.65,
              maxWidth: '800px',
              margin: 0,
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            From initial strategy and Figma prototypes to custom React and Next.js codebases,
            CMS platforms, eCommerce storefronts, and ongoing technical maintenance, select a
            discipline below to inspect deliverables.
          </p>
        </div>

        {/* Interactive Master-Detail Solutions Architecture */}
        <div className="wd-solutions-layout">
          {/* Left Navigation List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }} role="tablist" aria-label="Website solutions categories">
            {SOLUTION_AREAS.map((area) => {
              const IconComp = area.icon;
              const isActive = area.id === active.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(area.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    width: '100%',
                    textAlign: 'left',
                    padding: '1rem 1.15rem',
                    borderRadius: '14px',
                    border: isActive
                      ? '1.5px solid #001238'
                      : '1px solid #e2e8f0',
                    backgroundColor: isActive ? '#001238' : '#f8fafc',
                    color: isActive ? '#ffffff' : '#001238',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    boxShadow: isActive ? '0 14px 28px -8px rgba(0, 18, 56, 0.25)' : 'none'
                  }}
                >
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      flexShrink: 0,
                      borderRadius: '10px',
                      backgroundColor: isActive ? 'rgba(255, 255, 255, 0.1)' : '#ffffff',
                      border: isActive ? '1px solid rgba(255, 255, 255, 0.18)' : '1px solid #e2e8f0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <IconComp size={18} color={isActive ? '#67C84A' : '#004593'} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    
                    <div
                      style={{
                        fontSize: '0.98rem',
                        fontWeight: 700,
                        color: isActive ? '#ffffff' : '#001238',
                        lineHeight: 1.3
                      }}
                    >
                      {area.tabTitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Detailed Specification Panel */}
          <div
            role="tabpanel"
            style={{
              backgroundColor: '#f8fafc',
              borderRadius: '20px',
              border: '1.5px solid #e2e8f0',
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  marginBottom: '1.25rem'
                }}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      flexShrink: 0,
                      borderRadius: '12px',
                      backgroundColor: '#001238',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <ActiveIcon size={20} color="#67C84A" />
                  </div>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: '#3E8F2A',
                      backgroundColor: 'rgba(103, 200, 74, 0.14)',
                      border: '1px solid rgba(73, 164, 41, 0.25)',
                      borderRadius: '9999px',
                      padding: '0.3rem 0.8rem',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase'
                    }}
                  >
                    {active.badge}
                  </span>
                </div>

                <span
                  style={{
                    fontFamily: 'var(--font-display, "Outfit", sans-serif)',
                    fontSize: '1.5rem',
                    fontWeight: 800,
                    color: '#cbd5e1'
                  }}
                >
                  {active.step}
                </span>
              </div>

              <h3
                style={{
                  fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
                  fontWeight: 800,
                  color: '#001238',
                  lineHeight: 1.3,
                  letterSpacing: '-0.015em',
                  margin: '0 0 0.75rem 0',
                  fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                }}
              >
                {active.title}
              </h3>

              <p
                style={{
                  fontSize: '0.96rem',
                  color: '#475569',
                  lineHeight: 1.65,
                  margin: '0 0 1.75rem 0',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                {active.summary}
              </p>

              <div
                style={{
                  fontSize: '0.69rem',
                  fontWeight: 800,
                  color: '#64748b',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: '0.85rem'
                }}
              >
                CORE DELIVERABLES:
              </div>

              <div className="wd-deliverables-cols" style={{ marginBottom: '1.75rem' }}>
                {active.deliverables.map((item) => (
                  <div
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.55rem',
                      backgroundColor: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '10px',
                      padding: '0.65rem 0.85rem'
                    }}
                  >
                    <CheckCircle2 size={15} color="#3E8F2A" style={{ flexShrink: 0 }} />
                    <span
                      style={{
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: '#001238',
                        lineHeight: 1.35
                      }}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Outcome Strip */}
            <div
              style={{
                backgroundColor: '#001238',
                color: '#ffffff',
                borderRadius: '12px',
                padding: '0.9rem 1.15rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem'
              }}
            >
              <span
                style={{
                  width: '7px',
                  height: '7px',
                  flexShrink: 0,
                  borderRadius: '50%',
                  backgroundColor: '#67C84A'
                }}
              />
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#e2e8f0', lineHeight: 1.4 }}>
                {active.outcome}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
