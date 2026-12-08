import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  Search,
  Target,
  Zap,
  ScanSearch,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  ChevronDown,
  HelpCircle,
  BarChart3,
  Layers,
  Compass,
  Cpu,
  Workflow,
  ShieldCheck,
  Award,
  Users,
  Lightbulb,
  FileText,
  Share2,
  Landmark,
  Activity,
  GraduationCap,
  Factory,
  Briefcase
} from 'lucide-react';
import { DigitalMarketingMainHeroGraphic } from '../components/DigitalMarketingMainHeroGraphic';
import { useBusinessFact } from '../../../services/businessFacts';

interface DigitalMarketingLandingPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation: (topic: string) => void;
}

export const DigitalMarketingLandingPage: React.FC<DigitalMarketingLandingPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const iso27001Fact = useBusinessFact('compliance.iso_27001');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Digital Marketing & Growth Services | HexaLearn";
  }, []);

  // Section 3: 3 Major Capability Clusters with 7 Canonical Child Services
  const capabilityClusters = [
    {
      id: 'search-ai-discovery',
      badge: 'ORGANIC & AI SEARCH',
      title: 'Search & AI discovery',
      desc: 'Improve how your organization is discovered across traditional search engines and emerging AI-powered search experiences.',
      color: '#004593',
      accentColor: '#04d1d6',
      icon: Search,
      primaryActionSlug: '/services/digital-marketing/enterprise-seo',
      actionLabel: 'Explore search & AI discovery',
      items: [
        {
          name: 'Enterprise technical SEO',
          desc: 'Strengthen website architecture, technical health, indexation, and organic search visibility.',
          slug: '/services/digital-marketing/enterprise-seo'
        },
        {
          name: 'AI search & GEO optimization',
          desc: 'Improve content discoverability and brand presence across generative AI search experiences.',
          slug: '/services/digital-marketing/ai-search-geo'
        },
        {
          name: 'Content & thought leadership',
          desc: 'Turn industry knowledge into valuable content that builds credibility and audience trust.',
          slug: '/services/digital-marketing/content-strategy'
        }
      ]
    },
    {
      id: 'paid-performance',
      badge: 'PERFORMANCE & SOCIAL',
      title: 'Paid performance & channels',
      desc: 'Reach relevant audiences, generate demand, and improve campaign performance across digital advertising and social platforms.',
      color: '#ffcd26',
      accentColor: '#e5b800',
      icon: Target,
      primaryActionSlug: '/services/digital-marketing/paid-search',
      actionLabel: 'Explore paid performance & channels',
      items: [
        {
          name: 'Paid search & B2B/B2C performance',
          desc: 'Develop targeted advertising campaigns focused on leads, acquisition, and measurable outcomes.',
          slug: '/services/digital-marketing/paid-search'
        },
        {
          name: 'Social & digital engagement',
          desc: 'Build brand presence, publish engaging content, and strengthen audience relationships across digital channels.',
          slug: '/services/digital-marketing/social-marketing'
        }
      ]
    },
    {
      id: 'automation-conversion',
      badge: 'LIFECYCLE & EXPERIMENTATION',
      title: 'Automation & conversion',
      desc: 'Create connected customer journeys, improve marketing efficiency, and convert more digital interactions into business opportunities.',
      color: '#3E8F2A',
      accentColor: '#67C84A',
      icon: Zap,
      primaryActionSlug: '/services/digital-marketing/automation',
      actionLabel: 'Explore automation & conversion',
      items: [
        {
          name: 'Lifecycle & marketing automation',
          desc: 'Automate customer communication, lead nurturing, onboarding, retention, and re-engagement workflows.',
          slug: '/services/digital-marketing/automation'
        },
        {
          name: 'Conversion & growth optimization',
          desc: 'Improve landing pages, user journeys, conversion funnels, and digital experiences through data-informed optimization.',
          slug: '/services/digital-marketing/cro'
        }
      ]
    }
  ];

  // Section 4: 5-Step Governed Growth Framework
  const processSteps = [
    {
      step: '01',
      title: 'Discover & analyze',
      desc: 'Understand your market, audience, competitors, digital presence, and existing marketing performance.',
      deliverables: ['Competitor benchmark audit', 'Audience search intent map', 'Technical site health audit']
    },
    {
      step: '02',
      title: 'Strategize & plan',
      desc: 'Define channel priorities, audience segments, messaging, content direction, and measurable objectives.',
      deliverables: ['Omnichannel allocation roadmap', 'B2B/B2C buyer journey map', 'KPI & attribution framework']
    },
    {
      step: '03',
      title: 'Attract & engage',
      desc: 'Build visibility through search, content, AI discovery, paid campaigns, and social engagement.',
      deliverables: ['Enterprise SEO & GEO rollout', 'High-intent thought leadership', 'Targeted ad campaign activation']
    },
    {
      step: '04',
      title: 'Nurture & convert',
      desc: 'Develop relevant customer journeys, marketing automation, and optimized conversion experiences.',
      deliverables: ['Behavioral drip workflows', 'High-converting landing pages', 'Continuous A/B testing sprints']
    },
    {
      step: '05',
      title: 'Measure & improve',
      desc: 'Evaluate performance, identify opportunities, and continuously refine marketing activities based on results.',
      deliverables: ['Executive revenue dashboards', 'Multi-touch attribution reports', 'Continuous optimization roadmap']
    }
  ];

  // Section 5: Performance-Driven Results & Measurable Metrics
  const resultMetrics = [
    {
      value: '+248%',
      label: 'Organic reach & visibility',
      description: 'Average increase in high-intent organic search impressions and non-branded search visibility.',
      color: '#004593'
    },
    {
      value: '-38%',
      label: 'Cost Per Acquisition (CPA)',
      description: 'Average reduction in blended acquisition costs through keyword pruning and landing page alignment.',
      color: '#3E8F2A'
    },
    {
      value: '99.4%',
      label: 'Core Web Vitals compliance',
      description: 'Search crawl efficiency and mobile experience scores achieved across enterprise web architectures.',
      color: '#ffcd26'
    },
    {
      value: '3.4x',
      label: 'Pipeline opportunity rate',
      description: 'Acceleration in qualified lead-to-opportunity conversions via integrated lifecycle automation.',
      color: '#04d1d6'
    }
  ];

  // Section 6: Frequently Asked Questions
  const faqs = [
    {
      q: 'How do your digital marketing services integrate together?',
      a: 'Our services operate as a connected growth engine. Enterprise technical SEO and GEO build sustained organic discoverability, authoritative content educates and engages high-intent prospects, targeted paid media drives immediate demand, and lifecycle automation nurtures leads systematically through the pipeline to conversion.'
    },
    {
      q: 'What is the difference between traditional SEO and Generative Engine Optimization (GEO)?',
      a: 'Traditional SEO focuses on crawlability, indexation, and rankings within standard search engine result pages. GEO optimizes content architecture, semantic clarity, and entity citations so that generative AI platforms like ChatGPT, Google AI Overviews, and Perplexity understand and cite your brand in conversational answers.'
    },
    {
      q: 'How do you measure and report marketing performance?',
      a: 'We establish transparent telemetry dashboards tracking organic keyword visibility, qualified leads, Customer Acquisition Costs (CAC), conversion rates, and Return On Ad Spend (ROAS). Regular executive reviews ensure complete visibility into business pipeline impact.'
    },
    {
      q: 'Can HexaLearn collaborate with our in-house marketing squad?',
      a: 'Yes. We operate both as a turnkey growth delivery team and as specialized force multipliers for internal marketing groups, integrating into your existing project tools, analytics platforms, and content workflows.'
    },
    {
      q: 'What timeline should we expect to see measurable results?',
      a: 'Paid campaigns and technical website audits deliver actionable data and initial conversions within the first 30 days. Organic search, thought leadership authority, and automation workflows typically show compounded, compounding revenue impact within 60 to 90 days.'
    }
  ];

  // Section 8: Sector Matrix
  const industryApplications = [
    {
      name: 'BFSI',
      domainBadge: 'FINANCIAL SERVICES',
      desc: 'Build digital visibility, support qualified lead generation, and communicate financial offerings with high trust.',
      slug: '/industries/bfsi',
      icon: Landmark
    },
    {
      name: 'Healthcare & life sciences',
      domainBadge: 'HEALTHCARE & PHARMA',
      desc: 'Improve service discoverability, develop patient-centric educational content, and engage relevant audiences.',
      slug: '/industries/healthcare-life-sciences',
      icon: Activity
    },
    {
      name: 'Technology & software',
      domainBadge: 'ENTERPRISE TECH',
      desc: 'Generate B2B pipeline, communicate complex product value, and support scalable SaaS customer acquisition.',
      slug: '/industries/technology-software',
      icon: Cpu
    },
    {
      name: 'Education & EdTech',
      domainBadge: 'HIGHER ED & EDTECH',
      desc: 'Improve course discoverability, generate qualified learner enquiries, and support multi-channel enrollment campaigns.',
      slug: '/industries/education-edtech',
      icon: GraduationCap
    },
    {
      name: 'Automotive & manufacturing',
      domainBadge: 'INDUSTRIAL & AUTO',
      desc: 'Reach enterprise procurement buyers, promote industrial capabilities, and drive high-intent B2B marketing.',
      slug: '/industries/automotive-manufacturing',
      icon: Factory
    },
    {
      name: 'Professional & enterprise services',
      domainBadge: 'B2B SERVICES',
      desc: 'Strengthen firm authority, attract qualified decision-makers, and improve consultative enquiry conversion.',
      slug: '/industries/professional-services',
      icon: Briefcase
    }
  ];

  return (
    <div className="digital-marketing-landing-page-root" style={{ backgroundColor: '#ffffff', color: 'var(--text-primary, #001738)' }}>
      {/* ========================================================================= */}
      {/* SECTION 1 — HERO (DARK AUTHORITY #000c22)                                 */}
      {/* ========================================================================= */}
      <section
        id="section-hero"
        style={{
          paddingTop: 'calc(var(--header-height) + 3.5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          backgroundColor: '#000c22',
          backgroundImage:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0, 69, 147, 0.45), transparent 70%), radial-gradient(ellipse 40% 40% at 85% 60%, rgba(255, 205, 38, 0.12), transparent 60%)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            opacity: 0.85,
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        <style>{`
          @media (max-width: 1024px) {
            .digital-marketing-hero-grid {
              grid-template-columns: 1fr !important;
              gap: 2.5rem !important;
            }
            .digital-marketing-hero-grid > div:last-child {
              width: 100% !important;
              display: flex !important;
              justify-content: center !important;
            }
            .digital-marketing-main-hero-graphic {
              max-width: 560px !important;
              width: 100% !important;
              margin: 0 auto !important;
            }
          }
          @media (max-width: 640px) {
            .digital-marketing-hero-grid {
              gap: 2rem !important;
            }
            .digital-marketing-main-hero-graphic {
              max-width: 100% !important;
              border-radius: 16px !important;
            }
          }
        `}</style>

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '2.5rem',
              position: 'relative',
              zIndex: 5
            }}
          >
            <ol
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                listStyle: 'none',
                padding: 0,
                margin: 0,
                gap: '0.5rem 0.7rem',
                fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif)",
                fontSize: '0.78rem',
                lineHeight: 1.45
              }}
            >
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('/');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'rgba(255, 255, 255, 0.72)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#ffcd26';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M3 10.5L12 3L21 10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M5.5 9.5V20H18.5V9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M9.5 20V14H14.5V20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>Home</span>
                </a>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)', flexShrink: 0 }} />

              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('/services');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'rgba(255, 255, 255, 0.72)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#ffcd26';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  <span>Services</span>
                </a>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)', flexShrink: 0 }} />

              <li
                aria-current="page"
                style={{
                  display: 'inline-flex',
                  alignItems: 'flex-start',
                  gap: '0.5rem',
                  color: '#ffffff',
                  fontWeight: 700,
                  letterSpacing: '0.02em',
                  textDecoration: 'none'
                ,
                  maxWidth: '100%'
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '5px',
                    height: '5px',
                    flexShrink: 0,
                    marginTop: '0.45em',
                    borderRadius: '50%',
                    background: '#ffcd26',
                    display: 'inline-block',
                    boxShadow: '0 0 0 4px rgba(255, 205, 38, 0.15)'
                  }}
                />
                <span>Digital Growth</span>
              </li>
            </ol>
          </nav>

          {/* Two-Column Authority Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.15fr 0.85fr',
              gap: '3rem',
              alignItems: 'center'
            }}
            className="digital-marketing-hero-grid"
          >
            <div>


              <h1
                style={{
                  fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                  fontWeight: 800,
                  lineHeight: 1.18,
                  letterSpacing: '-0.02em',
                  color: '#ffffff',
                  marginBottom: '1.25rem'
                }}
              >
                Digital marketing services that
                <span
                  style={{
                    display: 'block',
                    background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginTop: '0.25rem'
                  }}
                >
                  Drive business growth
                </span>
              </h1>

              <p
                style={{
                  fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                  color: 'rgba(255, 255, 255, 0.82)',
                  lineHeight: 1.65,
                  marginBottom: '2rem',
                  maxWidth: '60ch'
                }}
              >
                Strengthen your online presence, attract qualified prospects, and generate measurable business results with integrated digital marketing strategies. HexaLearn combines search optimization, AI-powered discovery, strategic content, performance marketing, and marketing automation to help organizations attract relevant audiences, generate qualified leads, and improve conversions.
              </p>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  onClick={() => onOpenConsultation('Digital Growth Strategy')}
                  className="btn btn-primary"
                  style={{
                    padding: '0.85rem 2.25rem',
                    gap: '0.65rem',
                    display: 'inline-flex',
                    alignItems: 'center'
                  }}
                >
                  <span>Discuss your growth strategy</span>
                  <ArrowRight size={16} color="#ffffff" />
                </button>

                <button
                  onClick={() => {
                    const el = document.getElementById('section-capabilities');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn btn-secondary"
                  style={{
                    padding: '0.85rem 1.65rem',
                    fontSize: '15.2px',
                    fontWeight: 700,
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    borderColor: 'rgba(255, 255, 255, 0.25)',
                    color: '#ffffff',
                    borderRadius: '50px',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.2s ease',
                    fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif)"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.12)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.45)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.06)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                  }}
                >
                  <span>Explore capabilities</span>
                </button>
              </div>
            </div>

            {/* Interactive Hero Graphic Console */}
            <div>
              <DigitalMarketingMainHeroGraphic />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2 — INTRODUCTION                                                  */}
      {/* ========================================================================= */}
      <section
        id="section-intro"
        className="growth-approach"
      >
        <div className="container-wide">
          <div className="growth-layout">

            {/* LEFT: Strategic introduction */}
            <div className="growth-intro">

              <div className="growth-eyebrow">
                <Lightbulb size={14} />
                <span>STRATEGIC GROWTH APPROACH</span>
              </div>

              <h2>
                A strategic digital marketing approach to
                sustainable business growth
              </h2>

              <div className="growth-description">
                <p>
                  Digital growth requires more than individual marketing
                  campaigns. It requires a connected strategy that brings
                  together audience research, search visibility, performance
                  marketing, and customer engagement.
                </p>

                <p>
                  HexaLearn combines data-driven insights, targeted marketing
                  strategies, and continuous optimization to help businesses
                  attract the right audiences, generate qualified leads, and
                  improve marketing performance.
                </p>
              </div>

              <div className="growth-bottom-line">
                <span className="growth-bottom-icon">
                  <CheckCircle2 size={17} />
                </span>
                <span>One connected strategy. Three growth drivers.</span>
              </div>
            </div>

            {/* RIGHT: Connected strategic pillars */}
            <div className="growth-pillars">

              {/* Pillar 01 */}
              <div className="growth-pillar">
                <div className="growth-pillar-rail">
                  <div className="growth-pillar-number">01</div>
                  <div className="growth-pillar-line" />
                </div>

                <div className="growth-pillar-content">
                  <div className="growth-pillar-heading">
                    <div className="growth-pillar-icon discovery">
                      <Search size={21} />
                    </div>
                    <div>
                      <span className="growth-pillar-label">
                        DISCOVER & ATTRACT
                      </span>
                      <h3>High-intent audience discovery</h3>
                    </div>
                  </div>

                  <p>
                    Connecting enterprise technical SEO, Generative Engine
                    Optimization (GEO), and authoritative thought leadership
                    to capture high-intent commercial searches.
                  </p>

                  <div className="growth-pillar-tags">
                    <span>Technical SEO</span>
                    <span>GEO</span>
                    <span>Thought leadership</span>
                  </div>
                </div>
              </div>

              {/* Pillar 02 */}
              <div className="growth-pillar">
                <div className="growth-pillar-rail">
                  <div className="growth-pillar-number">02</div>
                  <div className="growth-pillar-line" />
                </div>

                <div className="growth-pillar-content">
                  <div className="growth-pillar-heading">
                    <div className="growth-pillar-icon performance">
                      <Target size={21} />
                    </div>
                    <div>
                      <span className="growth-pillar-label">
                        ENGAGE & CONVERT
                      </span>
                      <h3>Data-informed performance</h3>
                    </div>
                  </div>

                  <p>
                    Targeted advertising and social engagement campaigns
                    designed to reach qualified decision-makers, generate
                    demand, and improve return on ad spend.
                  </p>

                  <div className="growth-pillar-tags">
                    <span>Paid campaigns</span>
                    <span>Social engagement</span>
                    <span>Performance analytics</span>
                  </div>
                </div>
              </div>

              {/* Pillar 03 */}
              <div className="growth-pillar">
                <div className="growth-pillar-rail">
                  <div className="growth-pillar-number">03</div>
                </div>

                <div className="growth-pillar-content">
                  <div className="growth-pillar-heading">
                    <div className="growth-pillar-icon automation">
                      <Zap size={21} />
                    </div>
                    <div>
                      <span className="growth-pillar-label">
                        NURTURE & OPTIMIZE
                      </span>
                      <h3>Lifecycle automation & CRO</h3>
                    </div>
                  </div>

                  <p>
                    Connected customer journeys, automated nurturing workflows,
                    and data-driven conversion improvements that turn digital
                    interactions into measurable business opportunities.
                  </p>

                  <div className="growth-pillar-tags">
                    <span>Marketing automation</span>
                    <span>Customer journeys</span>
                    <span>Conversion optimization</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        <style>{`
    .growth-approach {
      position: relative;
      padding: clamp(4rem, 6vw, 6rem) 0;
      background: #ffffff;
      border-bottom: 1px solid #eef2f6;
      overflow: hidden;
    }

    .growth-layout {
      display: grid;
      grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
      gap: clamp(3rem, 6vw, 6.5rem);
      align-items: center;
    }

    /* Introduction */

    .growth-intro {
      max-width: 560px;
    }

    .growth-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.4rem 0.9rem;
      border-radius: 9999px;
      background: rgba(0, 69, 147, 0.07);
      border: 1px solid rgba(0, 69, 147, 0.13);
      color: #3E8F2A;
      font-size: 0.75rem;
      font-weight: 800;
      letter-spacing: 0.07em;
      margin-bottom: 1.5rem;
    }

    .growth-eyebrow svg {
      color: #3E8F2A;
      flex-shrink: 0;
    }

    .growth-intro h2 {
      margin: 0 0 1.5rem;
      color: #000c22;
      font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
      font-size: clamp(2rem, 3.3vw, 2.85rem);
      font-weight: 800;
      line-height: 1.17;
      letter-spacing: -0.035em;
    }

    .growth-intro h2 span {
      color: #3E8F2A;
    }

    .growth-description {
      border-left: 2px solid #dcebd6;
      padding-left: 1.25rem;
    }

    .growth-description p {
      margin: 0 0 1rem;
      color: #526071;
      font-size: 1rem;
      line-height: 1.8;
    }

    .growth-description p:last-child {
      margin-bottom: 0;
    }

    .growth-bottom-line {
      display: flex;
      align-items: center;
      gap: 0.7rem;
      margin-top: 2rem;
      color: #001738;
      font-size: 0.9rem;
      font-weight: 700;
    }

    .growth-bottom-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 29px;
      height: 29px;
      border-radius: 50%;
      background: #edf7e9;
      color: #3E8F2A;
      flex-shrink: 0;
    }

    /* Strategic pillars */

    .growth-pillars {
      position: relative;
      display: flex;
      flex-direction: column;
    }

    .growth-pillar {
      display: grid;
      grid-template-columns: 48px minmax(0, 1fr);
      gap: 1.25rem;
      position: relative;
    }

    .growth-pillar:not(:last-child) {
      padding-bottom: 2.5rem;
    }

    .growth-pillar-rail {
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
    }

    .growth-pillar-number {
      width: 43px;
      height: 43px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid #dce4ed;
      border-radius: 50%;
      background: #ffffff;
      color: #001738;
      font-size: 0.78rem;
      font-weight: 800;
      letter-spacing: 0.02em;
      z-index: 1;
    }

    .growth-pillar-line {
      position: absolute;
      top: 44px;
      bottom: -2.5rem;
      width: 1px;
      background: #dce4ed;
    }

    .growth-pillar-content {
      padding: 0 0 1.75rem;
      border-bottom: 1px solid #e9edf2;
    }

    .growth-pillar:last-child .growth-pillar-content {
      border-bottom: none;
      padding-bottom: 0;
    }

    .growth-pillar-heading {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 0.85rem;
    }

    .growth-pillar-icon {
      width: 47px;
      height: 47px;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 12px;
    }

    .growth-pillar-icon.discovery {
      background: #eaf2fc;
      color: #004593;
    }

    .growth-pillar-icon.performance {
      background: #fff6df;
      color: #b38600;
    }

    .growth-pillar-icon.automation {
      background: #edf7e9;
      color: #3E8F2A;
    }

    .growth-pillar-label {
      display: block;
      color: #748195;
      font-size: 0.68rem;
      font-weight: 800;
      letter-spacing: 0.1em;
      margin-bottom: 0.3rem;
    }

    .growth-pillar-heading h3 {
      margin: 0;
      color: #001738;
      font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
      font-size: clamp(1.1rem, 1.7vw, 1.3rem);
      font-weight: 800;
      line-height: 1.35;
    }

    .growth-pillar-content > p {
      margin: 0 0 1rem;
      color: #596779;
      font-size: 0.94rem;
      line-height: 1.7;
    }

    .growth-pillar-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .growth-pillar-tags span {
      display: inline-flex;
      align-items: center;
      padding: 0.35rem 0.7rem;
      border: 1px solid #e6ebf0;
      border-radius: 5px;
      background: #f8fafc;
      color: #475467;
      font-size: 0.73rem;
      font-weight: 600;
      line-height: 1.4;
    }

    /* Responsive */

    @media (max-width: 900px) {
      .growth-layout {
        grid-template-columns: 1fr;
        gap: 3.5rem;
      }

      .growth-intro {
        max-width: 760px;
      }

      .growth-intro h2 {
        max-width: 680px;
      }
    }

    @media (max-width: 560px) {
      .growth-approach {
        padding: 3.5rem 0;
      }

      .growth-layout {
        gap: 2.75rem;
      }

      .growth-intro h2 {
        font-size: clamp(1.9rem, 8vw, 2.35rem);
      }

      .growth-description {
        padding-left: 1rem;
      }

      .growth-pillar {
        grid-template-columns: 37px minmax(0, 1fr);
        gap: 0.85rem;
      }

      .growth-pillar-number {
        width: 36px;
        height: 36px;
        font-size: 0.7rem;
      }

      .growth-pillar-line {
        top: 37px;
      }

      .growth-pillar-heading {
        align-items: flex-start;
        gap: 0.75rem;
      }

      .growth-pillar-icon {
        width: 40px;
        height: 40px;
        border-radius: 10px;
      }

      .growth-pillar-heading h3 {
        font-size: 1.08rem;
      }

      .growth-pillar-content > p {
        font-size: 0.9rem;
      }

      .growth-pillar:not(:last-child) {
        padding-bottom: 2rem;
      }

      .growth-pillar-line {
        bottom: -2rem;
      }
    }
  `}</style>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3 — OUR DIGITAL GROWTH CAPABILITIES (7 CANONICAL SERVICES)        */}
      {/* ========================================================================= */}

      <section id="section-capabilities" className="dm-capabilities">
        <div className="container-wide">

          {/* Section heading */}
          <div className="dm-cap-heading">
            <div className="dm-cap-eyebrow">
              <Layers size={14} />
              <span>OUR CAPABILITIES</span>
            </div>

            <h2>
              Integrated digital marketing services to attract,
              engage, and convert customers
            </h2>

            <p>
              From improving search visibility to generating qualified leads
              and nurturing prospects, our integrated digital marketing
              services help businesses build a stronger online presence
              and create measurable growth opportunities.
            </p>
          </div>

          {/* Service groups */}
          <div className="dm-cap-groups">
            {capabilityClusters.map((cluster, index) => {
              const IconComp = cluster.icon;

              return (
                <article className="dm-cap-group" key={cluster.id}>

                  {/* Group identity */}
                  <div className="dm-cap-group-intro">
                    <div className="dm-cap-group-number">
                      {String(index + 1).padStart(2, '0')}
                    </div>

                    <div className="dm-cap-group-icon">
                      <IconComp size={23} />
                    </div>

                    <div className="dm-cap-group-title">
                      <span className="dm-cap-group-label">
                        {cluster.badge}
                      </span>

                      <h3>{cluster.title}</h3>

                      <p>{cluster.desc}</p>

                      {/* <button
                        type="button"
                        className="dm-cap-primary-link"
                        onClick={() => onNavigate?.(cluster.primaryActionSlug)}
                      >
                        <span>{cluster.actionLabel}</span>
                        <ArrowRight size={15} />
                      </button> */}
                    </div>
                  </div>

                  {/* Capability links */}
                  <div className="dm-cap-services">
                    <div className="dm-cap-services-heading">
                      <span>EXPLORE SERVICES</span>
                      <span className="dm-cap-service-count">
                        {String(cluster.items.length).padStart(2, '0')} SERVICES
                      </span>
                    </div>

                    <div className="dm-cap-service-list">
                      {cluster.items.map((item, itemIndex) => (
                        <button
                          type="button"
                          className="dm-cap-service"
                          key={item.slug || itemIndex}
                          onClick={() => onNavigate?.(item.slug)}
                        >
                          <span className="dm-cap-service-index">
                            {String(itemIndex + 1).padStart(2, '0')}
                          </span>

                          <span className="dm-cap-service-content">
                            <span className="dm-cap-service-name">
                              {item.name}
                            </span>
                            <span className="dm-cap-service-description">
                              {item.desc}
                            </span>
                          </span>

                          <span className="dm-cap-service-arrow">
                            <ArrowUpRight size={17} />
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                </article>
              );
            })}
          </div>

          {/* Closing statement */}
          <div className="dm-cap-footer">
            <div className="dm-cap-footer-mark">
              <CheckCircle2 size={19} />
            </div>

            <p>
              A connected digital marketing ecosystem built around
              <strong> visibility, engagement, and conversion.</strong>
            </p>
          </div>

        </div>

        <style>{`
    .dm-capabilities {
      position: relative;
      padding: clamp(4rem, 5.5vw, 5.5rem) 0;
      background: #f7f9fc;
      border-bottom: 1px solid #e7edf3;
      overflow: hidden;
    }

    /* Section heading */

    .dm-cap-heading {
      max-width: 850px;
      margin: 0 auto clamp(3rem, 4.5vw, 4rem);
      text-align: center;
    }

    .dm-cap-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.38rem 0.9rem;
      margin-bottom: 1.25rem;
      border-radius: 9999px;
      background: rgba(73, 164, 41, 0.08);
      border: 1px solid rgba(73, 164, 41, 0.2);
      color: #367f25;
      font-family: var(--font-sans, 'Inter', sans-serif);
      font-size: 0.75rem;
      font-weight: 800;
      letter-spacing: 0.07em;
    }

    .dm-cap-eyebrow svg {
      color: #49A429;
    }

    .dm-cap-heading h2 {
      margin: 0 0 1.15rem;
      color: #000c22;
      font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
      font-size: clamp(2rem, 3.5vw, 2.75rem);
      font-weight: 800;
      line-height: 1.18;
      letter-spacing: -0.035em;
    }

    .dm-cap-heading h2 span {
      color: #49A429;
    }

    .dm-cap-heading > p {
      max-width: 760px;
      margin: 0 auto;
      color: #526071;
      font-family: var(--font-sans, 'Inter', sans-serif);
      font-size: clamp(1rem, 1.2vw, 1.125rem);
      line-height: 1.75;
    }

    /* Groups */

    .dm-cap-groups {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .dm-cap-group {
      display: grid;
      grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
      gap: clamp(2rem, 4vw, 4rem);
      padding: clamp(1.75rem, 3vw, 2.5rem);
      background: #ffffff;
      border: 1px solid #e5eaf0;
      border-radius: 14px;
    }

    /* Left group introduction */

    .dm-cap-group-intro {
      display: grid;
      grid-template-columns: 38px 48px minmax(0, 1fr);
      align-content: start;
      gap: 0.85rem;
    }

    .dm-cap-group-number {
      padding-top: 0.65rem;
      color: #49A429;
      font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
      font-size: 0.9rem;
      font-weight: 800;
      letter-spacing: 0.04em;
    }

    .dm-cap-group-icon {
      width: 46px;
      height: 46px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 11px;
      background: #edf6e9;
      color: #367f25;
    }

    .dm-cap-group-title {
      min-width: 0;
    }

    .dm-cap-group-label {
      display: block;
      margin: 0.2rem 0 0.55rem;
      color: #49A429;
      font-family: var(--font-sans, 'Inter', sans-serif);
      font-size: 0.7rem;
      font-weight: 800;
      letter-spacing: 0.09em;
      text-transform: uppercase;
    }

    .dm-cap-group-title h3 {
      margin: 0 0 0.75rem;
      color: #000c22;
      font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
      font-size: clamp(1.25rem, 1.8vw, 1.55rem);
      font-weight: 800;
      line-height: 1.3;
      letter-spacing: -0.02em;
    }

    .dm-cap-group-title > p {
      margin: 0;
      color: #596779;
      font-family: var(--font-sans, 'Inter', sans-serif);
      font-size: 0.91rem;
      line-height: 1.75;
    }

    .dm-cap-primary-link {
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      margin-top: 1.25rem;
      padding: 0;
      border: 0;
      background: transparent;
      color: #367f25;
      font-family: var(--font-sans, 'Inter', sans-serif);
      font-size: 0.88rem;
      font-weight: 800;
      cursor: pointer;
    }

    /* Right service directory */

    .dm-cap-services {
      min-width: 0;
      padding-left: clamp(1.5rem, 3vw, 2.5rem);
      border-left: 1px solid #e8edf2;
    }

    .dm-cap-services-heading {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      padding-bottom: 0.85rem;
      border-bottom: 1px solid #e8edf2;
      color: #697789;
      font-family: var(--font-sans, 'Inter', sans-serif);
      font-size: 0.68rem;
      font-weight: 800;
      letter-spacing: 0.09em;
    }

    .dm-cap-service-count {
      color: #49A429;
      white-space: nowrap;
    }

    .dm-cap-service-list {
      display: flex;
      flex-direction: column;
    }

    .dm-cap-service {
      width: 100%;
      display: grid;
      grid-template-columns: 27px minmax(0, 1fr) 30px;
      align-items: center;
      gap: 0.8rem;
      padding: 1rem 0.25rem;
      text-align: left;
      border: 0;
      border-bottom: 1px solid #edf0f4;
      background: transparent;
      cursor: pointer;
      font-family: var(--font-sans, 'Inter', sans-serif);
    }

    .dm-cap-service:last-child {
      border-bottom: 0;
      padding-bottom: 0;
    }

    .dm-cap-service-index {
      color: #98a3b2;
      font-size: 0.7rem;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }

    .dm-cap-service-content {
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
      min-width: 0;
    }

    .dm-cap-service-name {
      color: #001738;
      font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
      font-size: 0.94rem;
      font-weight: 750;
      line-height: 1.4;
    }

    .dm-cap-service-description {
      color: #667386;
      font-size: 0.82rem;
      line-height: 1.55;
    }

    .dm-cap-service-arrow {
      width: 30px;
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid #e2e9df;
      border-radius: 50%;
      color: #367f25;
      background: #f5f9f2;
    }

    /* Footer */

    .dm-cap-footer {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.8rem;
      margin-top: 2.5rem;
      padding: 1.25rem 1.5rem;
      background: #001738;
      border-radius: 10px;
    }

    .dm-cap-footer-mark {
      display: flex;
      align-items: center;
      justify-content: center;
      color: #76c957;
      flex-shrink: 0;
    }

    .dm-cap-footer p {
      margin: 0;
      color: #e9eff7;
      font-family: var(--font-sans, 'Inter', sans-serif);
      font-size: 0.9rem;
      line-height: 1.6;
      text-align: center;
    }

    .dm-cap-footer strong {
      color: #ffffff;
      font-weight: 800;
    }

    /* Responsive */

    @media (max-width: 900px) {
      .dm-cap-group {
        grid-template-columns: 1fr;
        gap: 1.75rem;
      }

      .dm-cap-services {
        padding-left: 0;
        padding-top: 1.5rem;
        border-left: 0;
        border-top: 1px solid #e8edf2;
      }
    }

    @media (max-width: 560px) {
      .dm-capabilities {
        padding: 3.5rem 0;
      }

      .dm-cap-heading {
        margin-bottom: 2.5rem;
      }

      .dm-cap-heading h2 {
        font-size: clamp(1.85rem, 7.5vw, 2.3rem);
      }

      .dm-cap-group {
        padding: 1.25rem;
        gap: 1.5rem;
        border-radius: 11px;
      }

      .dm-cap-group-intro {
        grid-template-columns: 29px 40px minmax(0, 1fr);
        gap: 0.6rem;
      }

      .dm-cap-group-icon {
        width: 39px;
        height: 39px;
      }

      .dm-cap-group-title h3 {
        font-size: 1.2rem;
      }

      .dm-cap-service {
        grid-template-columns: 22px minmax(0, 1fr) 28px;
        gap: 0.5rem;
        padding: 0.9rem 0;
      }

      .dm-cap-service-name {
        font-size: 0.88rem;
      }

      .dm-cap-service-description {
        font-size: 0.78rem;
      }

      .dm-cap-footer {
        padding: 1rem;
      }

      .dm-cap-footer p {
        font-size: 0.82rem;
      }
    }
  `}</style>
      </section>


      {/* ========================================================================= */}
      {/* SECTION 4 — OUR DIGITAL MARKETING PROCESS                                 */}
      {/* ========================================================================= */}
      <section
        id="section-framework"
        style={{
          padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e2e8f0'
        }}
      >
        <div className="container-wide">
          <div style={{ maxWidth: '820px', margin: '0 auto clamp(2rem, 3.5vw, 3.25rem)', textAlign: 'center' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.35rem 0.9rem',
                borderRadius: '9999px',
                backgroundColor: 'rgba(0, 69, 147, 0.08)',
                border: '1px solid rgba(0, 69, 147, 0.15)',
                color: '#3E8F2A',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '1rem'
              }}
            >
              <Workflow size={14} color="#3E8F2A" />
              <span>OUR DIGITAL MARKETING PROCESS</span>
            </div>

            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.2,
                color: 'var(--text-primary, #001738)',
                marginBottom: '1rem'
              }}
            >
              Our digital marketing process: from audience research to lead conversion
            </h2>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-secondary, #475467)',
                lineHeight: 1.65,
                margin: '0 auto',
                maxWidth: '800px'
              }}
            >
              We connect marketing activities through a structured approach that supports the complete customer journey.
            </p>
          </div>

          {/* 5-Step Pipeline Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))',
              gap: '1.25rem'
            }}
          >
            {processSteps.map((step, idx) => (
              <div
                key={idx}
                style={{
                  padding: '1.75rem 1.4rem',
                  borderRadius: '16px',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #eef2f6',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative'
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: 'monospace',
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      color: '#004593',
                      marginBottom: '0.75rem'
                    }}
                  >
                    {step.step}
                  </div>
                  <h3
                    style={{
                      fontSize: '1.1rem',
                      fontWeight: 700,
                      color: 'var(--text-primary, #001738)',
                      marginBottom: '0.65rem',
                      lineHeight: 1.3
                    }}
                  >
                    {step.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.88rem',
                      color: 'var(--text-secondary, #475467)',
                      lineHeight: 1.55,
                      marginBottom: '1.25rem'
                    }}
                  >
                    {step.desc}
                  </p>
                </div>

                <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1rem' }}>
                  <div
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      color: '#64748b',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      marginBottom: '0.5rem'
                    }}
                  >
                    CORE DELIVERABLES:
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    {step.deliverables.map((del, dIdx) => (
                      <li
                        key={dIdx}
                        style={{
                          fontSize: '0.78rem',
                          color: '#334155',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.35rem',
                          lineHeight: 1.4
                        }}
                      >
                        <span style={{ color: '#67C84A', fontWeight: 800 }}>•</span>
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5 — PERFORMANCE-DRIVEN RESULTS (MEASURABLE METRICS)               */}
      {/* ========================================================================= */}
      <section
        id="section-results"
        style={{
          padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
          backgroundColor: '#000c22',
          backgroundImage:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(0, 69, 147, 0.35), transparent 70%)',
          color: '#ffffff',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '820px', margin: '0 auto clamp(2.5rem, 4vw, 3.5rem)', textAlign: 'center' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.35rem 0.9rem',
                borderRadius: '9999px',
                backgroundColor: 'rgba(103, 200, 74, 0.12)',
                border: '1px solid rgba(103, 200, 74, 0.35)',
                color: '#67C84A',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '1rem'
              }}
            >
              <BarChart3 size={14} color="#67C84A" />
              <span>MEASURABLE OUTCOMES</span>
            </div>

            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.2,
                color: '#ffffff',
                marginBottom: '1rem'
              }}
            >
              Performance-driven digital marketing focused on measurable results
            </h2>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'rgba(255, 255, 255, 0.8)',
                lineHeight: 1.65,
                margin: '0 auto'
              }}
            >
              Every campaign, optimization, and marketing workflow is engineered around key performance indicators that demonstrate real business value.
            </p>
          </div>

          {/* Metric Cards Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: '1.5rem'
            }}
          >
            {resultMetrics.map((metric, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  borderRadius: '16px',
                  padding: '2rem 1.75rem',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.25s ease, border-color 0.25s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.28)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                }}
              >
                {/* <div
                  style={{
                    fontSize: 'clamp(2.25rem, 3.2vw, 3rem)',
                    fontWeight: 800,
                    color: metric.color,
                    lineHeight: 1.1,
                    marginBottom: '0.65rem',
                    fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                  }}
                >
                  {metric.value}
                </div> */}
                <h3
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    color: '#ffffff',
                    marginBottom: '0.65rem'
                  }}
                >
                  {metric.label}
                </h3>
                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'rgba(255, 255, 255, 0.72)',
                    lineHeight: 1.55,
                    margin: 0
                  }}
                >
                  {metric.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 6 — INDUSTRIES & GROWTH APPLICATIONS                              */}
      {/* ========================================================================= */}
      <section
        id="section-industries"
        style={{
          padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e2e8f0'
        }}
      >
        <div className="container-wide">
          <div style={{ maxWidth: '820px', margin: '0 auto clamp(2rem, 3.5vw, 3.25rem)', textAlign: 'center' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.35rem 0.9rem',
                borderRadius: '9999px',
                backgroundColor: 'rgba(0, 69, 147, 0.08)',
                border: '1px solid rgba(0, 69, 147, 0.15)',
                color: '#3E8F2A',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '1rem'
              }}
            >
              <Compass size={14} color="#3E8F2A" />
              <span>INDUSTRIES & APPLICATIONS</span>
            </div>

            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.2,
                color: 'var(--text-primary, #001738)',
                marginBottom: '1rem'
              }}
            >
              Digital marketing solutions for diverse industries
            </h2>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-secondary, #475467)',
                lineHeight: 1.65,
                margin: '0 auto',
                maxWidth: '800px'
              }}
            >
              Our digital marketing capabilities support organizations with different audiences, buying journeys, and business models.
            </p>
          </div>

          {/* 6 Industry Cards Matrix matching Industries Page Design */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '2.5rem'
            }}
          >
            {industryApplications.map((ind, idx) => {
              const IconComp = ind.icon;
              return (
                <div
                  key={idx}
                  className="industry-dir-card"
                  onClick={() => onNavigate?.(ind.slug)}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '14px',
                    padding: '1.75rem 1.5rem',
                    border: '1.5px solid var(--border-light, #e2e8f0)',
                    borderTop: '4px solid #3E8F2A',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                    boxShadow: '0 4px 16px rgba(0, 18, 56, 0.03)',
                    position: 'relative',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#3E8F2A';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 12px 28px rgba(0, 18, 56, 0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                    e.currentTarget.style.borderTopColor = '#3E8F2A';
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 18, 56, 0.03)';
                  }}
                >
                  <div>
                    {/* Header: Icon & Domain Badge */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <div
                        style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '10px',
                          backgroundColor: 'rgba(62, 143, 42, 0.08)',
                          border: '1px solid rgba(62, 143, 42, 0.2)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#3E8F2A',
                          flexShrink: 0
                        }}
                      >
                        <IconComp size={20} />
                      </div>

                      <span
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 800,
                          color: 'var(--brand-navy-950, #000c22)',
                          backgroundColor: '#f8fafc',
                          padding: '0.25rem 0.6rem',
                          borderRadius: '4px',
                          border: '1px solid #e2e8f0',
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase'
                        }}
                      >
                        {ind.domainBadge}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontSize: 'clamp(1.15rem, 1.8vw, 1.25rem)',
                        color: 'var(--brand-navy-950, #000c22)',
                        fontWeight: 800,
                        marginBottom: '0.65rem',
                        lineHeight: 1.3
                      }}
                    >
                      {ind.name}
                    </h3>

                    <p
                      style={{
                        fontSize: '0.9rem',
                        color: 'var(--text-secondary, #475467)',
                        lineHeight: 1.6,
                        marginBottom: '1.5rem'
                      }}
                    >
                      {ind.desc}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      color: '#004593',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      borderTop: '1px solid #edf2f7',
                      paddingTop: '1rem',
                      transition: 'color 0.2s ease'
                    }}
                  >
                    <span>Explore industry practice</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 7 — WHY HEXALEARN                                                 */}
      {/* ========================================================================= */}
      <section
        id="section-why-hexalearn"
        style={{
          padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
          backgroundColor: '#f8fafc',
          borderBottom: '1px solid #e2e8f0'
        }}
      >
        <div className="container-wide">
          <div style={{ maxWidth: '820px', margin: '0 auto clamp(2rem, 3.5vw, 3.25rem)', textAlign: 'center' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.35rem 0.9rem',
                borderRadius: '9999px',
                backgroundColor: 'rgba(0, 69, 147, 0.08)',
                border: '1px solid rgba(0, 69, 147, 0.15)',
                color: '#3E8F2A',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '1rem'
              }}
            >
              <Award size={14} color="#3E8F2A" />
              <span>WHY HEXALEARN</span>
            </div>

            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.2,
                color: 'var(--text-primary, #001738)',
                marginBottom: '1rem'
              }}
            >
              Why choose HexaLearn for your digital marketing needs?
            </h2>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-secondary, #475467)',
                lineHeight: 1.65,
                margin: '0 auto',
                maxWidth: '800px'
              }}
            >
              We bring strategy, technology, content, and performance analysis together to help organizations build a stronger and more sustainable digital presence.
            </p>
          </div>

          <style>{`
            .dm-why-grid {
              display: grid;
              grid-template-columns: repeat(12, 1fr);
              gap: 1.5rem;
            }
            .dm-why-item-7 {
              grid-column: span 7;
            }
            .dm-why-item-5 {
              grid-column: span 5;
            }
            .dm-why-item-4 {
              grid-column: span 4;
            }
            @media (max-width: 1024px) {
              .dm-why-grid {
                grid-template-columns: 1fr 1fr !important;
                gap: 1.25rem !important;
              }
              .dm-why-item-7 {
                grid-column: span 2 !important;
              }
              .dm-why-item-5 {
                grid-column: span 2 !important;
              }
              .dm-why-item-4 {
                grid-column: span 1 !important;
              }
            }
            @media (max-width: 680px) {
              .dm-why-grid {
                grid-template-columns: 1fr !important;
                gap: 1rem !important;
              }
              .dm-why-item-7,
              .dm-why-item-5,
              .dm-why-item-4 {
                grid-column: span 1 !important;
              }
            }
          `}</style>

          {/* 5 Value Bento Architecture */}
          <div className="dm-why-grid">
            {/* Card 1: Featured Anchor (Span 7) */}
            <div
              className="dm-why-item-7"
              style={{
                background: 'linear-gradient(135deg, #00122e 0%, #000a1c 100%)',
                color: '#ffffff',
                borderRadius: '18px',
                padding: '2.25rem 2rem',
                border: '1.5px solid rgba(103, 200, 74, 0.35)',
                boxShadow: '0 15px 35px rgba(0, 8, 24, 0.18)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '-20%',
                  right: '-10%',
                  width: '280px',
                  height: '280px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(103, 200, 74, 0.15) 0%, transparent 70%)',
                  filter: 'blur(40px)',
                  pointerEvents: 'none'
                }}
                aria-hidden="true"
              />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(103, 200, 74, 0.15)',
                      border: '1px solid rgba(103, 200, 74, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#67C84A',
                      flexShrink: 0
                    }}
                  >
                    <Layers size={22} />
                  </div>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: 'var(--brand-cyan-300, #00d2d4)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      backgroundColor: 'rgba(0, 210, 212, 0.1)',
                      border: '1px solid rgba(0, 210, 212, 0.25)',
                      padding: '0.3rem 0.75rem',
                      borderRadius: '9999px',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    CORE PRACTICE ADVANTAGE
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: 'clamp(1.25rem, 2vw, 1.45rem)',
                    fontWeight: 800,
                    color: '#ffffff',
                    marginBottom: '0.85rem',
                    lineHeight: 1.3
                  }}
                >
                  Connected growth across every customer touchpoint
                </h3>

                <p
                  style={{
                    fontSize: '0.94rem',
                    color: '#94a3b8',
                    lineHeight: 1.65,
                    margin: 0,
                    maxWidth: '75ch'
                  }}
                >
                  Rather than managing fragmented vendors for SEO, paid campaigns, content production, and marketing tech, HexaLearn provides one unified squad. We align organic discovery, targeted performance, and conversion architecture under single-source accountability.
                </p>
              </div>

              <div
                style={{
                  marginTop: '1.75rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#67C84A', fontSize: '0.76rem', fontWeight: 700 }}>
                  <CheckCircle2 size={15} />
                  <span>Cross-channel orchestration</span>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#67C84A', fontSize: '0.76rem', fontWeight: 700 }}>
                  <CheckCircle2 size={15} />
                  <span>Full-funnel attribution</span>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#67C84A', fontSize: '0.76rem', fontWeight: 700 }}>
                  <CheckCircle2 size={15} />
                  <span>Sustainable pipeline growth</span>
                </div>
              </div>
            </div>

            {/* Card 2: Performance & ROI (Span 5) */}
            <div
              className="dm-why-item-5"
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '18px',
                padding: '2.25rem 2rem',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                borderTop: '4px solid #004593',
                boxShadow: '0 4px 20px rgba(0, 18, 56, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.25s ease'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(0, 69, 147, 0.08)',
                      border: '1px solid rgba(0, 69, 147, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#004593',
                      flexShrink: 0
                    }}
                  >
                    <BarChart3 size={22} />
                  </div>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: '#004593',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      padding: '0.3rem 0.75rem',
                      borderRadius: '9999px',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    MEASURABLE ROI
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: 'clamp(1.2rem, 1.8vw, 1.35rem)',
                    fontWeight: 800,
                    color: 'var(--brand-navy-950, #000c22)',
                    marginBottom: '0.85rem',
                    lineHeight: 1.3
                  }}
                >
                  Data-informed decisions & accountability
                </h3>

                <p
                  style={{
                    fontSize: '0.94rem',
                    color: 'var(--text-secondary, #475467)',
                    lineHeight: 1.65,
                    margin: 0
                  }}
                >
                  Every campaign is engineered around verifiable KPIs. Continuous analytics, pipeline telemetry, and conversion tracking ensure marketing investments deliver clear, commercial return.
                </p>
              </div>

              <div
                style={{
                  marginTop: '1.75rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid #edf2f7',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#004593', fontSize: '0.76rem', fontWeight: 700 }}>
                  <CheckCircle2 size={15} />
                  <span>Multi-touch analytics</span>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#004593', fontSize: '0.76rem', fontWeight: 700 }}>
                  <CheckCircle2 size={15} />
                  <span>Lower CAC & higher LTV</span>
                </div>
              </div>
            </div>

            {/* Card 3: AI & GEO Readiness (Span 4) */}
            <div
              className="dm-why-item-4"
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: '2rem 1.75rem',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                borderTop: '4px solid #7c3aed',
                boxShadow: '0 4px 16px rgba(0, 18, 56, 0.03)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '10px',
                      backgroundColor: 'rgba(124, 58, 237, 0.08)',
                      border: '1px solid rgba(124, 58, 237, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#7c3aed',
                      flexShrink: 0
                    }}
                  >
                    <ScanSearch size={20} />
                  </div>
                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      color: '#7c3aed',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      padding: '0.25rem 0.6rem',
                      borderRadius: '9999px'
                    }}
                  >
                    FUTURE-READY
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: 'clamp(1.15rem, 1.6vw, 1.25rem)',
                    fontWeight: 800,
                    color: 'var(--brand-navy-950, #000c22)',
                    marginBottom: '0.65rem',
                    lineHeight: 1.3
                  }}
                >
                  Engineered for AI search & GEO
                </h3>

                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary, #475467)',
                    lineHeight: 1.6,
                    margin: 0
                  }}
                >
                  We optimize beyond traditional search engines to ensure brand discoverability across AI assistants, answer engines, and generative knowledge graphs.
                </p>
              </div>

              <div
                style={{
                  marginTop: '1.5rem',
                  paddingTop: '0.85rem',
                  borderTop: '1px solid #edf2f7',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#7c3aed', fontSize: '0.76rem', fontWeight: 700 }}>
                  <CheckCircle2 size={14} />
                  <span>Knowledge graph visibility</span>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#7c3aed', fontSize: '0.76rem', fontWeight: 700 }}>
                  <CheckCircle2 size={14} />
                  <span>Structured schema architecture</span>
                </div>
              </div>
            </div>

            {/* Card 4: Technical & Compliance Foundation (Span 4) */}
            <div
              className="dm-why-item-4"
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: '2rem 1.75rem',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                borderTop: '4px solid #3E8F2A',
                boxShadow: '0 4px 16px rgba(0, 18, 56, 0.03)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '10px',
                      backgroundColor: 'rgba(62, 143, 42, 0.08)',
                      border: '1px solid rgba(62, 143, 42, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#3E8F2A',
                      flexShrink: 0
                    }}
                  >
                    <ShieldCheck size={20} />
                  </div>
                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      color: '#3E8F2A',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      padding: '0.25rem 0.6rem',
                      borderRadius: '9999px'
                    }}
                  >
                    ENGINEERING RIGOR
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: 'clamp(1.15rem, 1.6vw, 1.25rem)',
                    fontWeight: 800,
                    color: 'var(--brand-navy-950, #000c22)',
                    marginBottom: '0.65rem',
                    lineHeight: 1.3
                  }}
                >
                  Technical foundation & compliance
                </h3>

                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary, #475467)',
                    lineHeight: 1.6,
                    margin: 0
                  }}
                >
                  Robust engineering covering Core Web Vitals, enterprise security, and accessibility compliance to protect brand equity and deliver flawless user journeys.
                </p>
              </div>

              <div
                style={{
                  marginTop: '1.5rem',
                  paddingTop: '0.85rem',
                  borderTop: '1px solid #edf2f7',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#3E8F2A', fontSize: '0.76rem', fontWeight: 700 }}>
                  <CheckCircle2 size={14} />
                  <span>WCAG, ADA, and 508 compliance</span>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#3E8F2A', fontSize: '0.76rem', fontWeight: 700 }}>
                  <CheckCircle2 size={14} />
                  <span>{iso27001Fact.display || 'ISO/IEC 27001:2022'} security</span>
                </div>
              </div>
            </div>

            {/* Card 5: Agile Governance & Oversight (Span 4) */}
            <div
              className="dm-why-item-4"
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: '2rem 1.75rem',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                borderTop: '4px solid #004593',
                boxShadow: '0 4px 16px rgba(0, 18, 56, 0.03)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '10px',
                      backgroundColor: 'rgba(0, 69, 147, 0.08)',
                      border: '1px solid rgba(0, 69, 147, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#004593',
                      flexShrink: 0
                    }}
                  >
                    <Workflow size={20} />
                  </div>
                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      color: '#004593',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      padding: '0.25rem 0.6rem',
                      borderRadius: '9999px'
                    }}
                  >
                    AGILE GOVERNANCE
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: 'clamp(1.15rem, 1.6vw, 1.25rem)',
                    fontWeight: 800,
                    color: 'var(--brand-navy-950, #000c22)',
                    marginBottom: '0.65rem',
                    lineHeight: 1.3
                  }}
                >
                  Continuous iteration & senior oversight
                </h3>

                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary, #475467)',
                    lineHeight: 1.6,
                    margin: 0
                  }}
                >
                  Sprint-based iteration, transparent reporting, and senior practice director oversight ensure every initiative stays aligned with strategic priorities.
                </p>
              </div>

              <div
                style={{
                  marginTop: '1.5rem',
                  paddingTop: '0.85rem',
                  borderTop: '1px solid #edf2f7',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#004593', fontSize: '0.76rem', fontWeight: 700 }}>
                  <CheckCircle2 size={14} />
                  <span>Dedicated practice leads</span>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#004593', fontSize: '0.76rem', fontWeight: 700 }}>
                  <CheckCircle2 size={14} />
                  <span>Transparent sprint roadmaps</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 8 — FREQUENTLY ASKED QUESTIONS                                    */}
      {/* ========================================================================= */}
      <section
        id="section-faqs"
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: '#ffffff',
          padding: '75px 24px 80px',
          borderTop: '1px solid #edf1f5'
        }}
      >
        {/* Subtle background grid */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            opacity: 0.35,
            backgroundImage:
              'linear-gradient(rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.035) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'linear-gradient(to bottom, black, transparent 85%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 85%)'
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            maxWidth: 'var(--container-wide, 1440px)',
            margin: '0 auto'
          }}
        >
          {/* HEADER */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '0.75fr 1.25fr',
              gap: '70px',
              alignItems: 'end',
              marginBottom: '48px'
            }}
            className="faq-header"
          >
            {/* LEFT TITLE */}
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.25rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'rgba(62, 143, 42, 0.08)',
                  color: '#3E8F2A',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  marginBottom: '15px'
                }}
              >
                <HelpCircle size={14} color="#3E8F2A" />
                <span>FREQUENTLY ASKED QUESTIONS</span>
              </div>

              <h2
                style={{
                  margin: 0,
                  fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                  lineHeight: 1.18,
                  letterSpacing: '-0.025em',
                  fontWeight: 800,
                  color: 'var(--brand-navy-950, #000c22)',
                  fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                }}
              >
                Frequently asked questions about digital marketing services
              </h2>
            </div>

            {/* RIGHT INTRO */}
            <div
              style={{
                maxWidth: '570px',
                paddingBottom: '4px'
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: 'var(--text-secondary, #334155)',
                  fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                  lineHeight: 1.65,
                  fontWeight: 400,
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                Clear answers about our digital marketing approach, cross-channel integration, performance telemetry, and client collaboration.
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginTop: '18px'
                }}
              >
                <span
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                        flexShrink: 0,
                    background: '#22c55e',
                    boxShadow: '0 0 0 5px rgba(34,197,94,0.10)'
                  }}
                />

                <span
                  style={{
                    fontSize: '13px',
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    color: '#000000',
                    textTransform: 'uppercase',
                    fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                  }}
                >
                  DIGITAL MARKETING & GROWTH PRACTICE
                </span>
              </div>
            </div>
          </div>

          {/* FAQ LIST */}
          <div
            style={{
              borderTop: '1px solid #dfe6ec'
            }}
          >
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;

              return (
                <div
                  key={idx}
                  className={`faq-row ${isOpen ? 'faq-row-active' : ''}`}
                  style={{
                    position: 'relative',
                    borderBottom: '1px solid #dfe6ec',
                    transition: 'background 0.25s ease'
                  }}
                >
                  {/* ACTIVE LEFT INDICATOR */}
                  {isOpen && (
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: '14px',
                        bottom: '14px',
                        width: '3px',
                        borderRadius: '0 4px 4px 0',
                        background: 'linear-gradient(to bottom, #22c55e, #15803d)',
                        boxShadow: '0 0 12px rgba(34,197,94,0.22)'
                      }}
                    />
                  )}

                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    style={{
                      width: '100%',
                      border: 'none',
                      background: 'transparent',
                      cursor: 'pointer',
                      display: 'grid',
                      gridTemplateColumns: '48px 1fr',
                      alignItems: 'center',
                      textAlign: 'left',
                      padding: '20px 8px 20px 20px',
                      gap: '16px',
                      gridAutoFlow: 'column'
                    }}
                  >
                    {/* NUMBER */}
                    <span
                      style={{
                        fontSize: '12.5px',
                        fontWeight: 800,
                        color: isOpen ? '#16a34a' : '#94a3b8',
                        letterSpacing: '0.08em'
                      }}
                    >
                      0{idx + 1}
                    </span>

                    {/* QUESTION */}
                    <span
                      style={{
                        fontSize: '15.5px',
                        lineHeight: 1.45,
                        fontWeight: 700,
                        color: isOpen ? '#071426' : '#1e293b',
                        paddingRight: '10px',
                        fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                      }}
                    >
                      {faq.q}
                    </span>

                    {/* PLUS / MINUS */}
                    <span
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        border: isOpen ? '1px solid #22c55e' : '1px solid #d5dee7',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: isOpen ? '#15803d' : '#64748b',
                        fontSize: '17px',
                        fontWeight: 400,
                        background: isOpen ? 'rgba(34,197,94,0.06)' : '#ffffff',
                        transition: 'all 0.25s ease'
                      }}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {/* ANSWER */}
                  {isOpen && (
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '48px 1fr',
                        gap: '16px',
                        padding: '0 20px 22px 20px'
                      }}
                      className="faq-answer"
                    >
                      {/* Empty number column */}
                      <div />

                      <div
                        style={{
                          borderLeft: '1px solid #dce5df',
                          paddingLeft: '20px',
                          width: '100%',
                          maxWidth: '100%'
                        }}
                      >
                        <div
                          style={{
                            width: '28px',
                            height: '2px',
                            background: '#22c55e',
                            marginBottom: '11px'
                          }}
                        />

                        <p
                          style={{
                            margin: 0,
                            fontSize: '0.925rem',
                            lineHeight: 1.7,
                            fontWeight: 400,
                            color: 'var(--text-secondary, #475569)',
                            fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                          }}
                        >
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* BOTTOM SIGNAL */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '28px',
              paddingTop: '4px'
            }}
            className="faq-bottom"
          >
            <span
              style={{
                fontSize: '13px',
                fontWeight: 800,
                color: '#000000',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              CLEAR ANSWERS. BETTER DECISIONS.
            </span>

            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                fontSize: '13px',
                fontWeight: 800,
                color: '#000000',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                        flexShrink: 0,
                  background: '#22c55e'
                }}
              />
              READY TO SCALE
            </span>
          </div>
        </div>

        {/* RESPONSIVE */}
        <style>
          {`
            @media (max-width: 800px) {
              .faq-header {
                grid-template-columns: 1fr !important;
                gap: 28px !important;
                margin-bottom: 38px !important;
              }
            }

            @media (max-width: 600px) {
              .faq-header h2 {
                font-size: clamp(1.75rem, 6vw, 2.25rem) !important;
              }

              .faq-row button {
                grid-template-columns: 32px 1fr 34px !important;
                gap: 10px !important;
                padding: 18px 4px 18px 16px !important;
              }

              .faq-answer {
                grid-template-columns: 32px 1fr !important;
                gap: 10px !important;
                padding: 0 20px 20px 16px !important;
              }

              /* Fixed: preserved answer on mobile/tablet */

              .faq-answer > div:nth-child(2) {
                padding-left: 15px !important;
              }

              .faq-row button > span:nth-child(2) {
                font-size: 14px !important;
              }

              .faq-bottom {
                flex-direction: column !important;
                align-items: flex-start !important;
                gap: 12px !important;
              }
            }
          `}
        </style>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 9 — CTA (HIGH IMPACT DARK AURA)                                   */}
      {/* ========================================================================= */}
      <section
        id="section-cta"
        style={{
          padding: '5rem 1.5rem',
          backgroundColor: '#000c22',
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(103, 200, 74, 0.15) 0%, transparent 70%)',
          color: '#ffffff',
          textAlign: 'center',
          position: 'relative'
        }}
      >
        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div className="badge-pill dark" style={{ display: 'inline-flex', marginBottom: '1.25rem' }}>
            <ShieldCheck size={14} color="var(--brand-accent, #49A429)" />
            <span>DIRECT PRACTICE ALIGNMENT</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            Ready to turn digital marketing into business growth?
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: '#94a3b8',
              marginTop: '1.25rem',
              lineHeight: 1.65,
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            Build a connected marketing strategy that strengthens visibility, attracts the right audiences, and creates more opportunities for your organization. Let's identify the right channels, opportunities, and growth priorities for your business.
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
              marginTop: '2.5rem',
              flexWrap: 'wrap'
            }}
          >
            <button
              onClick={() => onOpenConsultation('Digital Growth Strategy')}
              className="btn btn-primary"
              style={{
                padding: '0.85rem 2.25rem',
                gap: '0.65rem',
                display: 'inline-flex',
                alignItems: 'center'
              }}
            >
              <span>Discuss your growth strategy</span>
              <ArrowRight size={16} color="#ffffff" />
            </button>

            <button
              onClick={() => onNavigate?.('/contact')}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '15.2px',
                padding: '0.85rem 2.25rem',
                borderRadius: '9999px',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.12)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.45)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.06)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <span>Contact our team</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

