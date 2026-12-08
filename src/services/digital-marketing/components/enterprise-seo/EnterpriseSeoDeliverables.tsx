
import React from 'react';
import {
  FileSearch,
  Gauge,
  Code2,
  Network,
  Globe2,
  Activity,
  Check,
  ArrowRight,
  ArrowUpRight,
  Search,
  Layers3,
  GitBranch,
  ShieldCheck,
  ChartNoAxesCombined,
  ClipboardCheck
} from 'lucide-react';

interface EnterpriseSeoDeliverablesProps {
  onStartProject?: () => void;
}

export const EnterpriseSeoDeliverables: React.FC<EnterpriseSeoDeliverablesProps> = ({
  onStartProject
}) => {
  const deliverables = [
    {
      num: '01',
      title: 'Full technical crawl & architecture diagnostic',
      desc: 'Complete audit of status codes, crawl depth, canonical integrity, robots.txt logic, and indexation efficiency across your entire URL inventory.',
      badge: 'Architecture Audit',
      icon: FileSearch,
      visual: 'crawl'
    },
    {
      num: '02',
      title: 'Core Web Vitals remediation roadmap',
      desc: 'Prioritized technical backlog addressing Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS).',
      badge: 'Performance',
      icon: Gauge,
      visual: 'performance'
    },
    {
      num: '03',
      title: 'Schema.org JSON-LD structured data framework',
      desc: 'Production-ready semantic markup for Organization, Services, Breadcrumbs, and FAQs to maximize rich snippet eligibility in search results.',
      badge: 'Structured Data',
      icon: Code2,
      visual: 'schema'
    },
    {
      num: '04',
      title: 'Internal link equity & cluster hierarchy plan',
      desc: 'Hub-and-spoke topic cluster topologies and contextual link automation to eliminate orphan pages and circulate ranking power to core assets.',
      badge: 'Link Equity',
      icon: Network,
      visual: 'network'
    },
    {
      num: '05',
      title: 'International hreflang & geo-routing architecture',
      desc: 'Rigorous multi-regional URL structures, language fallback protocols, and XML sitemaps to prevent cross-border keyword cannibalization.',
      badge: 'Global SEO',
      icon: Globe2,
      visual: 'global'
    },
    {
      num: '06',
      title: 'Search telemetry & performance governance',
      desc: 'Continuous Google Search Console verification, crawl budget monitoring, indexation alerting, and executive keyword growth dashboards.',
      badge: 'Search Telemetry',
      icon: Activity,
      visual: 'analytics'
    }
  ];

  const renderVisual = (type: string) => {
    switch (type) {
      case 'crawl':
        return (
          <div className="seo-visual-crawl">
            <div className="crawl-search">
              <Search size={14} />
              <span>Domain inspection</span>
              <Check size={13} />
            </div>
            <div className="crawl-lines">
              {[0, 1, 2, 3].map((n) => (
                <div className="crawl-line" key={n}>
                  <span className="crawl-dot" />
                  <span className={`crawl-bar crawl-bar-${n}`} />
                  <Check size={12} />
                </div>
              ))}
            </div>
          </div>
        );

      case 'performance':
        return (
          <div className="seo-visual-performance">
            <div className="performance-score">
              <div className="performance-ring">
                <span>92</span>
              </div>
              <div className="performance-info">
                <strong>Page performance</strong>
                <span>Optimization metrics</span>
              </div>
            </div>
            <div className="performance-bars">
              {[82, 96, 72].map((v, i) => (
                <div className="performance-bar-row" key={i}>
                  <span>{['LCP', 'INP', 'CLS'][i]}</span>
                  <div className="performance-track">
                    <div style={{ width: `${v}%` }} />
                  </div>
                  <Check size={12} />
                </div>
              ))}
            </div>
          </div>
        );

      case 'schema':
        return (
          <div className="seo-visual-schema">
            <div className="schema-top">
              <Code2 size={15} />
              <span>Structured data</span>
              <span className="schema-status">VALID</span>
            </div>
            <div className="schema-code">
              <div><i /> <span>Organization</span></div>
              <div className="schema-indent"><i /> <span>Service</span></div>
              <div className="schema-indent"><i /> <span>BreadcrumbList</span></div>
              <div className="schema-indent"><i /> <span>FAQPage</span></div>
            </div>
          </div>
        );

      case 'network':
        return (
          <div className="seo-visual-network">
            <svg viewBox="0 0 240 112" role="img" aria-label="Connected website page hierarchy">
              <g stroke="#9ab9a0" strokeWidth="1.5" fill="none">
                <path d="M120 20 L55 72 M120 20 L120 72 M120 20 L185 72" />
                <path d="M55 72 L25 100 M55 72 L82 100 M120 72 L120 100 M185 72 L158 100 M185 72 L215 100" />
              </g>
              <g fill="#ffffff" stroke="#49a429" strokeWidth="1.5">
                <rect x="101" y="5" width="38" height="28" rx="7" />
                <rect x="38" y="58" width="34" height="27" rx="6" />
                <rect x="103" y="58" width="34" height="27" rx="6" />
                <rect x="168" y="58" width="34" height="27" rx="6" />
                <rect x="12" y="88" width="26" height="20" rx="5" />
                <rect x="69" y="88" width="26" height="20" rx="5" />
                <rect x="107" y="88" width="26" height="20" rx="5" />
                <rect x="145" y="88" width="26" height="20" rx="5" />
                <rect x="202" y="88" width="26" height="20" rx="5" />
              </g>
              <circle cx="120" cy="19" r="4" fill="#49a429" />
              <g fill="#49a429">
                <circle cx="55" cy="71" r="3" />
                <circle cx="120" cy="71" r="3" />
                <circle cx="185" cy="71" r="3" />
              </g>
            </svg>
          </div>
        );

      case 'global':
        return (
          <div className="seo-visual-global">
            <div className="global-globe">
              <Globe2 size={53} strokeWidth={1.1} />
              <span className="global-point point-one" />
              <span className="global-point point-two" />
              <span className="global-point point-three" />
            </div>
            <div className="global-locales">
              <span><i /> EN</span>
              <span><i /> ES</span>
              <span><i /> DE</span>
              <span><i /> FR</span>
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div className="seo-visual-analytics">
            <div className="analytics-heading">
              <ChartNoAxesCombined size={15} />
              <span>Search visibility</span>
              <span className="analytics-live">LIVE</span>
            </div>
            <div className="analytics-chart">
              <div className="analytics-y">
                <span />
                <span />
                <span />
              </div>
              <svg viewBox="0 0 240 75" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="seoChartFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#49a429" stopOpacity=".22" />
                    <stop offset="100%" stopColor="#49a429" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 61 L35 48 L70 53 L105 32 L140 39 L175 17 L210 22 L240 5 L240 75 L0 75 Z"
                  fill="url(#seoChartFill)"
                />
                <path
                  d="M0 61 L35 48 L70 53 L105 32 L140 39 L175 17 L210 22 L240 5"
                  fill="none"
                  stroke="#49a429"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="240" cy="5" r="3.5" fill="#49a429" />
              </svg>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section id="section-deliverables" className="seo-delivery">
      <style>{`
        .seo-delivery {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: clamp(4rem, 6vw, 6rem) 0;
          background-color: #fff;
          background-image:
            radial-gradient(
              ellipse at 78% 8%,
              rgba(73,164,41,.09),
              transparent 52%
            ),
            linear-gradient(rgba(0,18,56,.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,18,56,.045) 1px, transparent 1px);
          background-size: 100% 100%, 48px 48px, 48px 48px;
          border-top: 1px solid #e7ecf2;
          font-family: var(--font-sans, "Inter", sans-serif);
          color: #001238;
        }

        .seo-delivery *,
        .seo-delivery *::before,
        .seo-delivery *::after {
          box-sizing: border-box;
        }

        .seo-delivery::before {
          content: "";
          position: absolute;
          z-index: -1;
          width: 500px;
          height: 500px;
          top: -260px;
          right: 8%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(73,164,41,.09), transparent 70%);
          filter: blur(18px);
          pointer-events: none;
        }

        .seo-delivery-container {
          width: 100%;
          max-width: 1320px;
          padding: 0 1.5rem;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        .seo-delivery-header {
          max-width: 850px;
          margin: 0 auto 3.5rem;
          text-align: center;
        }

        .seo-delivery-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 13px;
          border: 1px solid #dcebd8;
          border-radius: 30px;
          background: rgba(245,250,242,.9);
          color: #347d37;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .09em;
          text-transform: uppercase;
          margin-bottom: 18px;
        }

        .seo-delivery-header h2 {
          margin: 0 0 15px;
          color: #001238;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.8rem);
          font-weight: 800;
          letter-spacing: -.04em;
          line-height: 1.16;
        }

        .seo-delivery-header p {
          max-width: 720px;
          margin: 0 auto;
          color: #64748b;
          font-size: 1rem;
          line-height: 1.75;
        }

        /* Visual workflow */
        .seo-delivery-map {
          position: relative;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 52px 34px;
        }

        .seo-delivery-map::before {
          content: "";
          position: absolute;
          left: 16.5%;
          right: 16.5%;
          top: 35px;
          height: 1px;
          background: linear-gradient(90deg, #d9e6d5, #49a429, #d9e6d5);
          z-index: -1;
        }

        .seo-delivery-item {
          min-width: 0;
          position: relative;
        }

        .seo-delivery-node {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 17px;
        }

        .seo-delivery-node-number {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #fff;
          border: 1px solid #a9cba1;
          color: #347d37;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: 12px;
          font-weight: 800;
          box-shadow: 0 0 0 6px rgba(255,255,255,.92);
          flex-shrink: 0;
        }

        .seo-delivery-node-line {
          height: 1px;
          flex: 1;
          background: #dce5df;
        }

        .seo-delivery-visual {
          position: relative;
          height: 145px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 15px 20px;
          overflow: hidden;
          border: 1px solid #e2e9e4;
          border-radius: 12px;
          background: rgba(255,255,255,.88);
          margin-bottom: 18px;
        }

        .seo-delivery-visual::after {
          content: "";
          position: absolute;
          width: 150px;
          height: 150px;
          right: -85px;
          bottom: -100px;
          border-radius: 50%;
          background: rgba(73,164,41,.07);
          pointer-events: none;
        }

        /* Crawl visual */
        .seo-visual-crawl,
        .seo-visual-performance,
        .seo-visual-schema,
        .seo-visual-analytics {
          width: 100%;
          max-width: 290px;
        }

        .crawl-search {
          height: 30px;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 0 9px;
          border: 1px solid #e0e8e2;
          border-radius: 5px;
          color: #65758a;
          font-size: 9px;
          background: #fff;
        }

        .crawl-search svg:last-child {
          margin-left: auto;
          color: #49a429;
        }

        .crawl-lines {
          padding: 10px 7px 0;
        }

        .crawl-line {
          height: 15px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .crawl-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #49a429;
        }

        .crawl-bar {
          height: 5px;
          border-radius: 4px;
          background: #dce9d8;
          width: 75%;
        }

        .crawl-bar-1 { width: 55%; }
        .crawl-bar-2 { width: 88%; }
        .crawl-bar-3 { width: 65%; }

        .crawl-line svg {
          color: #49a429;
          margin-left: auto;
        }

        /* Performance visual */
        .performance-score {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-bottom: 13px;
        }

        .performance-ring {
          width: 55px;
          height: 55px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          border: 5px solid #dcebd8;
          border-top-color: #49a429;
          border-right-color: #49a429;
          color: #347d37;
          font-size: 16px;
          font-weight: 800;
        }

        .performance-info strong,
        .performance-info span {
          display: block;
        }

        .performance-info strong {
          font-size: 10px;
          color: #001238;
          margin-bottom: 4px;
        }

        .performance-info span {
          color: #8794a5;
          font-size: 9px;
        }

        .performance-bar-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 7px;
          color: #718096;
          font-size: 9px;
        }

        .performance-track {
          height: 5px;
          flex: 1;
          border-radius: 5px;
          background: #edf1f3;
          overflow: hidden;
        }

        .performance-track div {
          height: 100%;
          background: #49a429;
          border-radius: inherit;
        }

        .performance-bar-row svg {
          color: #49a429;
        }

        /* Schema visual */
        .schema-top,
        .analytics-heading {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 10px;
          color: #34445a;
          font-weight: 750;
        }

        .schema-top svg,
        .analytics-heading svg {
          color: #347d37;
        }

        .schema-status,
        .analytics-live {
          margin-left: auto;
          color: #347d37;
          font-size: 8px;
          letter-spacing: .08em;
        }

        .schema-code {
          margin-top: 12px;
          padding: 9px 12px;
          border-left: 2px solid #49a429;
          background: #f6f9f5;
          border-radius: 3px;
        }

        .schema-code div {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 6px 0;
          color: #526176;
          font-size: 9px;
        }

        .schema-code i {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #49a429;
        }

        .schema-code .schema-indent {
          padding-left: 16px;
        }

        /* Network visual */
        .seo-visual-network {
          width: 100%;
          max-width: 250px;
        }

        .seo-visual-network svg {
          display: block;
          width: 100%;
          height: 112px;
        }

        /* Global visual */
        .seo-visual-global {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-evenly;
        }

        .global-globe {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 85px;
          height: 85px;
          color: #347d37;
          border: 1px solid #dcebd8;
          border-radius: 50%;
          background: #f6faf4;
        }

        .global-point {
          position: absolute;
          width: 7px;
          height: 7px;
          background: #49a429;
          border: 1px solid #fff;
          border-radius: 50%;
        }

        .point-one { top: 17px; left: 25px; }
        .point-two { right: 13px; top: 35px; }
        .point-three { left: 36px; bottom: 12px; }

        .global-locales {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 9px;
        }

        .global-locales span {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 6px 9px;
          border: 1px solid #e2e9e4;
          border-radius: 5px;
          color: #526176;
          font-size: 9px;
          font-weight: 750;
          background: #fff;
        }

        .global-locales i {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #49a429;
        }

        /* Analytics visual */
        .analytics-chart {
          height: 70px;
          position: relative;
          margin-top: 10px;
          padding-left: 12px;
          background: repeating-linear-gradient(
            to bottom,
            transparent 0,
            transparent 22px,
            #edf1ee 23px
          );
        }

        .analytics-chart svg {
          width: 100%;
          height: 100%;
        }

        .analytics-y {
          position: absolute;
          left: 0;
          top: 4px;
          bottom: 4px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .analytics-y span {
          width: 5px;
          height: 2px;
          background: #b6c3b9;
        }

        /* Content */
        .seo-delivery-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #347d37;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .08em;
          text-transform: uppercase;
          margin-bottom: 9px;
        }

        .seo-delivery-badge::before {
          content: "";
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #49a429;
        }

        .seo-delivery-item h3 {
          margin: 0 0 9px;
          max-width: 360px;
          color: #001238;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(1.05rem, 1.45vw, 1.22rem);
          font-weight: 750;
          line-height: 1.4;
          letter-spacing: -.025em;
        }

        .seo-delivery-item p {
          max-width: 390px;
          margin: 0;
          color: #64748b;
          font-size: .87rem;
          line-height: 1.7;
        }

        .seo-delivery-item-footer {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-top: 13px;
          color: #347d37;
          font-size: 10px;
          font-weight: 750;
        }

        .seo-delivery-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-top: 55px;
          padding: 21px 25px;
          border: 1px solid #dfe8df;
          border-radius: 12px;
          background: rgba(255,255,255,.9);
        }

        .seo-delivery-bottom-copy {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .seo-delivery-bottom-icon {
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          border-radius: 10px;
          color: #347d37;
          background: #eff7ec;
        }

        .seo-delivery-bottom-copy strong {
          display: block;
          color: #001238;
          font-size: 13px;
          margin-bottom: 4px;
        }

        .seo-delivery-bottom-copy span {
          color: #718096;
          font-size: 11px;
        }

        .seo-delivery-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 12px 20px;
          border: 1px solid #001238;
          border-radius: 30px;
          background: #001238;
          color: white;
          font-family: inherit;
          font-size: 12px;
          font-weight: 750;
          cursor: pointer;
        }

        .seo-delivery-button:hover {
          box-shadow: 0 5px 16px rgba(0,18,56,.15);
        }

        .seo-delivery-button:focus-visible {
          outline: 3px solid rgba(73,164,41,.35);
          outline-offset: 3px;
        }

        @media (max-width: 900px) {
          .seo-delivery-map {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 40px 25px;
          }

          .seo-delivery-map::before {
            display: none;
          }
        }

        @media (max-width: 580px) {
          .seo-delivery-container {
            padding: 0 1.15rem;
          }

          .seo-delivery-header {
            margin-bottom: 2.5rem;
            text-align: left;
          }

          .seo-delivery-map {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .seo-delivery-node-line {
            display: none;
          }

          .seo-delivery-visual {
            height: 140px;
          }

          .seo-delivery-bottom {
            align-items: stretch;
            flex-direction: column;
            padding: 17px;
            margin-top: 38px;
          }

          .seo-delivery-button {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .seo-delivery * {
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      <div className="seo-delivery-container">

        <header className="seo-delivery-header">
          <div className="badge-pill" style={{ display: 'inline-flex', marginBottom: '1.25rem' }}>
            <ClipboardCheck size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>CORE DELIVERABLES</span>
          </div>

          <h2>
            What you get with our enterprise technical SEO services
          </h2>

          <p>
            Measurable deliverables, engineering-grade blueprints, and
            production-ready architectural solutions built for sustainable
            organic search dominance.
          </p>
        </header>

        <div className="seo-delivery-map">
          {deliverables.map((item, index) => {
            const Icon = item.icon;

            return (
              <article className="seo-delivery-item" key={item.num}>
                <div className="seo-delivery-node">
                  <span className="seo-delivery-node-number">
                    {item.num}
                  </span>
                  <span className="seo-delivery-node-line" />
                  <Icon size={17} color="#49a429" />
                </div>

                <div className="seo-delivery-visual">
                  {renderVisual(item.visual)}
                </div>

                <div className="seo-delivery-badge">
                  {item.badge}
                </div>

                <h3>{item.title}</h3>

                <p>{item.desc}</p>
              </article>
            );
          })}
        </div>

        {onStartProject && (
          <div className="seo-delivery-bottom">
            <div className="seo-delivery-bottom-copy">
              <div className="seo-delivery-bottom-icon">
                <ClipboardCheck size={21} />
              </div>

              <div>
                <strong>Planning an enterprise SEO project?</strong>
                <span>
                  Discuss the technical requirements and deliverables for your project.
                </span>
              </div>
            </div>

            <button
              type="button"
              className="seo-delivery-button"
              onClick={onStartProject}
            >
              Request deliverable breakdown
              <ArrowRight size={15} />
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
