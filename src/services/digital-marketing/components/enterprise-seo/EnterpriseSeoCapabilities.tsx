
import React from 'react';
import {
  Search,
  Network,
  FileCode2,
  Gauge,
  Database,
  Globe2,
  ArrowRight,
  ArrowUpRight,
  Check,
  Activity,
  Layers3
} from 'lucide-react';

interface EnterpriseSeoCapabilitiesProps {
  onStartProject?: () => void;
}

export const EnterpriseSeoCapabilities: React.FC<EnterpriseSeoCapabilitiesProps> = ({
  onStartProject
}) => {
  const capabilities = [
    {
      title: 'Technical SEO audits',
      description: 'Identify crawlability, indexation, site architecture, and technical performance issues.',
      deliverables: [
        'Crawl depth & status code remediation',
        'Indexation bloat & canonical tag audits',
        'Robots.txt & XML sitemap orchestration',
        'Server-side rendering & JS crawl checks'
      ],
      icon: Search,
      chip: 'Architecture audit',
      color: '#49A429'
    },
    {
      title: 'Site architecture & internal linking',
      description: 'Improve content organization and connections between important pages.',
      deliverables: [
        'Topic cluster & hub-and-spoke topologies',
        'Automated contextual internal linking protocols',
        'Orphan page detection & link equity distribution',
        'Faceted navigation & parameter control'
      ],
      icon: Network,
      chip: 'Link hierarchy',
      color: '#B78A20'
    },
    {
      title: 'On-page SEO',
      description: 'Optimize page titles, headings, metadata, URLs, and content structure.',
      deliverables: [
        'Title tag & meta description precision testing',
        'Heading tag hierarchy (H1-H4) semantic review',
        'Clean slug & URL taxonomy standardization',
        'Targeted search intent and content mapping'
      ],
      icon: FileCode2,
      chip: 'Semantic optimization',
      color: '#49A429'
    },
    {
      title: 'Core Web Vitals & performance',
      description: 'Identify opportunities to improve loading speed, responsiveness, and visual stability.',
      deliverables: [
        'Largest Contentful Paint (LCP) reduction',
        'Interaction to Next Paint (INP) responsiveness tuning',
        'Cumulative Layout Shift (CLS) stabilization',
        'Image compression, modern formats, & caching'
      ],
      icon: Gauge,
      chip: 'Performance',
      color: '#B78A20'
    },
    {
      title: 'Structured data & schema',
      description: 'Implement suitable structured data to help search engines interpret website content.',
      deliverables: [
        'Schema.org JSON-LD structured markup',
        'Organization, Service, Article & Breadcrumb schema',
        'Rich snippet validation in Google Search Console',
        'Entity disambiguation for knowledge graphs'
      ],
      icon: Database,
      chip: 'Structured data',
      color: '#49A429'
    },
    {
      title: 'International & multi-region SEO',
      description: 'Support search optimization across languages, regions, and target markets.',
      deliverables: [
        'hreflang tag implementation & validation',
        'Regional ccTLD, subdomain & subfolder routing',
        'Localized search engine crawling optimization',
        'Currency, geo-targeting & language alignment'
      ],
      icon: Globe2,
      chip: 'Global visibility',
      color: '#B78A20'
    }
  ];

  return (
    <section id="section-capabilities" className="seo-framework">
      <div className="container-wide">

        {/* Section heading */}
        <div className="seo-heading">
          <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
            <Layers3 size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>CORE CAPABILITIES</span>
          </div>

          <h2>
            Search architecture capabilities
            for complex websites
          </h2>

          <p>
            Search visibility starts with a website that search engines can
            efficiently discover, understand, and index. We combine technical
            analysis with structured optimization to improve your website's
            search readiness.
          </p>
        </div>

        {/* Main framework */}
        <div className="seo-framework-layout">

          {/* Left: Framework introduction */}
          <aside className="seo-framework-intro">
            <div className="seo-intro-top">
              <span className="seo-intro-kicker">
                THE SEO FRAMEWORK
              </span>

              <div className="seo-intro-graphic">
                <div className="seo-graphic-ring seo-ring-one" />
                <div className="seo-graphic-ring seo-ring-two" />
                <div className="seo-graphic-ring seo-ring-three" />

                <div className="seo-graphic-core">
                  <Search size={30} />
                </div>

                <span className="seo-graphic-point point-one" />
                <span className="seo-graphic-point point-two" />
                <span className="seo-graphic-point point-three" />
                <span className="seo-graphic-point point-four" />
              </div>

              <h3>
                Build a search-ready digital foundation.
              </h3>

              <p>
                A connected approach to technical structure, content
                relevance, website performance, and global search visibility.
              </p>
            </div>

            <div className="seo-intro-bottom">
              <div className="seo-intro-stat">
                <strong>06</strong>
                <span>Technical capability areas</span>
              </div>

              <div className="seo-intro-stat">
                <strong>24</strong>
                <span>Core optimization activities</span>
              </div>
            </div>

            {onStartProject && (
              <button
                type="button"
                className="seo-intro-cta"
                onClick={onStartProject}
              >
                <span>Discuss your SEO requirements</span>
                <ArrowRight size={17} />
              </button>
            )}

            <div className="seo-intro-decoration">
              <Activity size={17} />
              <span>Technical precision. Sustainable visibility.</span>
            </div>
          </aside>

          {/* Right: Capability framework */}
          <div className="seo-capability-list">

            <div className="seo-list-heading">
              <div>
                <span className="seo-list-kicker">WHAT WE OPTIMIZE</span>
                <h3>Six areas of technical SEO excellence</h3>
              </div>
            </div>

            <div className="seo-capability-grid">
              {capabilities.map((item, index) => {
                const Icon = item.icon;

                return (
                  <article className="seo-capability" key={item.title}>
                    <div className="seo-capability-top">
                      <span className="seo-capability-number">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <div
                        className="seo-capability-icon"
                        style={{
                          color: item.color,
                          backgroundColor:
                            item.color === '#B78A20'
                              ? 'rgba(183, 138, 32, 0.09)'
                              : 'rgba(73, 164, 41, 0.09)'
                        }}
                      >
                        <Icon size={20} />
                      </div>

                      <span className="seo-capability-chip">
                        {item.chip}
                      </span>
                    </div>

                    <h4>{item.title}</h4>

                    <p className="seo-capability-description">
                      {item.description}
                    </p>

                    <div className="seo-deliverables">
                      <span className="seo-deliverables-label">
                        KEY DELIVERABLES
                      </span>

                      <ul>
                        {item.deliverables.map((deliverable, deliverableIndex) => (
                          <li key={deliverableIndex}>
                            <Check
                              size={13}
                              strokeWidth={2.5}
                              style={{ color: '#49A429', flexShrink: 0 }}
                            />
                            <span>{deliverable}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      <style>{`
        .seo-framework {
          position: relative;
          padding: clamp(4rem, 5.5vw, 5.5rem) 0;
          background: #ffffff;
          overflow: hidden;
        }

        .seo-framework .container-wide {
          max-width: var(--container-wide, 1440px);
          margin: 0 auto;
          padding: 0 1.5rem;
          box-sizing: border-box;
        }

        /* Heading */

        .seo-heading {
          max-width: 850px;
          margin: 0 auto clamp(2.75rem, 4.5vw, 4rem);
          text-align: center;
        }

        .seo-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.38rem 0.9rem;
          margin-bottom: 1.2rem;
          border-radius: 9999px;
          background: rgba(73, 164, 41, 0.08);
          border: 1px solid rgba(73, 164, 41, 0.2);
          color: #367f25;
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.07em;
        }

        .seo-heading h2 {
          margin: 0 0 1.1rem;
          color: #000c22;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -0.035em;
        }

        .seo-heading h2 span {
          color: #49A429;
        }

        .seo-heading > p {
          max-width: 790px;
          margin: 0 auto;
          color: #526071;
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.75;
        }

        /* Main layout */

        .seo-framework-layout {
          display: grid;
          grid-template-columns: minmax(min(100%, 260px), 0.7fr) minmax(0, 1.7fr);
          gap: clamp(2rem, 3.5vw, 3.5rem);
          align-items: stretch;
        }

        /* Dark introduction panel */

        .seo-framework-intro {
          position: relative;
          display: flex;
          flex-direction: column;
          min-height: 100%;
          padding: clamp(1.75rem, 3vw, 2.5rem);
          border-radius: 14px;
          background: #000c22;
          color: #ffffff;
          overflow: hidden;
        }

        .seo-framework-intro::before {
          content: '';
          position: absolute;
          width: 260px;
          height: 260px;
          top: -130px;
          right: -130px;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 50%;
          box-shadow:
            0 0 0 25px rgba(255,255,255,0.025),
            0 0 0 50px rgba(255,255,255,0.02);
          pointer-events: none;
        }

        .seo-intro-top,
        .seo-intro-bottom,
        .seo-intro-cta,
        .seo-intro-decoration {
          position: relative;
          z-index: 1;
        }

        .seo-intro-kicker {
          color: #91cf77;
          font-size: 0.7rem;
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-weight: 800;
          letter-spacing: 0.13em;
        }

        /* Network illustration */

        .seo-intro-graphic {
          position: relative;
          width: 190px;
          height: 190px;
          margin: 2rem auto 1.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .seo-graphic-ring {
          position: absolute;
          border: 1px solid rgba(125, 194, 94, 0.3);
          border-radius: 50%;
        }

        .seo-ring-one {
          width: 78px;
          height: 78px;
        }

        .seo-ring-two {
          width: 128px;
          height: 128px;
          border-style: dashed;
          border-color: rgba(255,255,255,0.2);
        }

        .seo-ring-three {
          width: 178px;
          height: 178px;
          border-color: rgba(255,255,255,0.1);
        }

        .seo-graphic-core {
          width: 58px;
          height: 58px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          color: #a2df84;
          background: rgba(73, 164, 41, 0.17);
          border: 1px solid rgba(125, 194, 94, 0.4);
          z-index: 1;
        }

        .seo-graphic-point {
          position: absolute;
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #77c957;
          box-shadow: 0 0 0 5px rgba(73,164,41,0.12);
        }

        .seo-graphic-point.point-one {
          top: 8px;
          left: 91px;
        }

        .seo-graphic-point.point-two {
          right: 13px;
          top: 88px;
          background: #d2aa4d;
        }

        .seo-graphic-point.point-three {
          bottom: 10px;
          left: 91px;
        }

        .seo-graphic-point.point-four {
          left: 12px;
          top: 88px;
        }

        .seo-intro-top h3 {
          max-width: 330px;
          margin: 0 0 0.9rem;
          color: #ffffff;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(1.5rem, 2.2vw, 1.9rem);
          font-weight: 800;
          line-height: 1.3;
          letter-spacing: -0.025em;
        }

        .seo-intro-top > p {
          margin: 0;
          color: #bdc9d9;
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-size: 0.92rem;
          line-height: 1.75;
        }

        /* Statistics */

        .seo-intro-bottom {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-top: auto;
          padding-top: 2rem;
          border-top: 1px solid rgba(255,255,255,0.13);
          margin-bottom: 1.5rem;
        }

        .seo-intro-stat {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .seo-intro-stat strong {
          color: #a4dc86;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 2rem;
          font-weight: 800;
          line-height: 1;
        }

        .seo-intro-stat span {
          color: #c0ccdb;
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-size: 0.75rem;
          line-height: 1.5;
        }

        .seo-intro-cta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          width: 100%;
          padding: 0.9rem 1rem;
          border: 1px solid rgba(255,255,255,0.22);
          border-radius: 7px;
          background: rgba(255,255,255,0.06);
          color: #ffffff;
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
        }

        .seo-intro-decoration {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin-top: 1.5rem;
          color: #a8b8c9;
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-size: 0.73rem;
        }

        .seo-intro-decoration svg {
          color: #91cf77;
          flex-shrink: 0;
        }

        /* Capability area */

        .seo-capability-list {
          min-width: 0;
        }

        .seo-list-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 1rem;
          padding-bottom: 1.2rem;
          border-bottom: 1px solid #e5eaf0;
        }

        .seo-list-kicker {
          display: block;
          margin-bottom: 0.4rem;
          color: #49A429;
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.11em;
        }

        .seo-list-heading h3 {
          margin: 0;
          color: #000c22;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(1.2rem, 1.8vw, 1.45rem);
          font-weight: 800;
          line-height: 1.35;
        }

        .seo-list-count {
          color: #8995a5;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 0.72rem;
          font-weight: 800;
          white-space: nowrap;
        }

        .seo-capability-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          column-gap: 2rem;
        }

        .seo-capability {
          min-width: 0;
          padding: 1.5rem 0 1.65rem;
          border-bottom: 1px solid #e8edf2;
        }

        .seo-capability-top {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          margin-bottom: 1rem;
        }

        .seo-capability-number {
          color: #98a4b2;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 0.72rem;
          font-weight: 800;
        }

        .seo-capability-icon {
          width: 39px;
          height: 39px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          flex-shrink: 0;
        }

        .seo-capability-chip {
          margin-left: auto;
          padding: 0.3rem 0.55rem;
          border: 1px solid #e8edf2;
          border-radius: 4px;
          background: #f8fafc;
          color: #596779;
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-size: 0.64rem;
          font-weight: 700;
          text-align: right;
        }

        .seo-capability h4 {
          margin: 0 0 0.5rem;
          color: #001738;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(1.05rem, 1.5vw, 1.2rem);
          font-weight: 800;
          line-height: 1.35;
          letter-spacing: -0.015em;
        }

        .seo-capability-description {
          min-height: 3.1rem;
          margin: 0 0 1.1rem;
          color: #596779;
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-size: 0.84rem;
          line-height: 1.65;
        }

        .seo-deliverables {
          padding-top: 0.9rem;
          border-top: 1px solid #edf0f4;
        }

        .seo-deliverables-label {
          display: block;
          margin-bottom: 0.75rem;
          color: #8995a5;
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 0.09em;
        }

        .seo-deliverables ul {
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
          padding: 0;
          margin: 0;
          list-style: none;
        }

        .seo-deliverables li {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          color: #435165;
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-size: 0.78rem;
          line-height: 1.5;
        }

        .seo-deliverables li svg {
          margin-top: 2px;
        }

        /* Responsive */

        @media (max-width: 1050px) {
          .seo-framework-layout {
            grid-template-columns: minmax(min(100%, 230px), 0.65fr) minmax(0, 1.35fr);
            gap: 2rem;
          }

          .seo-capability-grid {
            column-gap: 1.35rem;
          }
        }

        @media (max-width: 800px) {
          .seo-framework-layout {
            grid-template-columns: 1fr;
          }

          .seo-framework-intro {
            min-height: auto;
          }

          .seo-intro-graphic {
            margin: 1.5rem auto;
          }

          .seo-intro-top h3 {
            max-width: 600px;
          }

          .seo-intro-bottom {
            margin-top: 2rem;
          }
        }

        @media (max-width: 560px) {
          .seo-framework {
            padding: 3.5rem 0;
          }

          .seo-framework .container-wide {
            padding: 0 1rem;
          }

          .seo-heading h2 {
            font-size: clamp(1.85rem, 7.5vw, 2.3rem);
          }

          .seo-framework-intro {
            padding: 1.5rem;
          }

          .seo-intro-graphic {
            width: 170px;
            height: 170px;
          }

          .seo-ring-three {
            width: 160px;
            height: 160px;
          }

          .seo-ring-two {
            width: 116px;
            height: 116px;
          }

          .seo-graphic-point.point-one {
            left: 81px;
          }

          .seo-graphic-point.point-three {
            left: 81px;
          }

          .seo-graphic-point.point-two {
            right: 8px;
          }

          .seo-graphic-point.point-four {
            left: 8px;
          }

          .seo-capability-grid {
            grid-template-columns: 1fr;
          }

          .seo-capability {
            padding: 1.35rem 0;
          }

          .seo-capability-description {
            min-height: auto;
          }

          .seo-list-heading {
            align-items: flex-start;
          }

          .seo-list-heading h3 {
            font-size: 1.15rem;
          }
        }
      `}</style>
    </section>
  );
};
