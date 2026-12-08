
import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  ShieldAlert,
  Network,
  Globe
} from 'lucide-react';

export const EnterpriseSeoChallenges: React.FC = () => {
  const challenges = [
    {
      number: '01',
      title: 'Crawl budget waste & indexation bloat',
      icon: Cpu,
      category: 'Crawl efficiency',
      problem:
        'Faceted navigation, filters, and dynamic parameters generate millions of duplicate URLs, exhausting crawler capacity before key commercial pages are indexed.',
      solution:
        'Parametric URL governance, canonical enforcement, robots.txt orchestration, and XML sitemap prioritization to ensure bots crawl only high-value pages.'
    },
    {
      number: '02',
      title: 'Core Web Vitals & JavaScript rendering latency',
      icon: ShieldAlert,
      category: 'Technical performance',
      problem:
        "Complex Single Page Applications (SPAs) and heavy client-side scripts cause delayed HTML rendering, failing Google's INP, LCP, and CLS performance benchmarks.",
      solution:
        'Server-Side Rendering (SSR), automated critical CSS extraction, interaction responsiveness tuning, and modern next-gen asset compression pipelines.'
    },
    {
      number: '03',
      title: 'Orphan pages & diluted link equity',
      icon: Network,
      category: 'Site architecture',
      problem:
        'Enterprise websites with thousands of pages often isolate high-value content at extreme crawl depths (>4 clicks), starving them of internal link authority.',
      solution:
        'Hub-and-spoke topic cluster topologies, contextual internal linking systems, and automated breadcrumb schema hierarchy to evenly distribute pagerank.'
    },
    {
      number: '04',
      title: 'International targeting & hreflang conflicts',
      icon: Globe,
      category: 'Multi-region SEO',
      problem:
        'Cross-border enterprise domains with multiple languages frequently encounter reciprocal hreflang errors, regional canonical mismatch, and wrong-locale indexing.',
      solution:
        'Rigorous multi-region hreflang architecture, localized XML sitemaps, geo-routing header configuration, and locale-specific entity disambiguation.'
    }
  ];

  return (
    <section id="section-challenges" className="seo-challenges">
      <style>{`
        .seo-challenges {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          background-color: #ffffff;

          /* Technical grid and ambient green glow */
          background-image:
            radial-gradient(
              ellipse at 25% 8%,
              rgba(73, 164, 41, 0.09) 0%,
              rgba(73, 164, 41, 0.035) 30%,
              transparent 65%
            ),
            linear-gradient(
              rgba(0, 18, 56, 0.045) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(0, 18, 56, 0.045) 1px,
              transparent 1px
            );

          background-size:
            100% 100%,
            48px 48px,
            48px 48px;

          background-position:
            center,
            center,
            center;

          padding: clamp(3.5rem, 5.5vw, 5.25rem) 0;
          border-top: 1px solid #e7ecf2;
          font-family: var(--font-sans, "Inter", sans-serif);
          color: #001238;
        }

        .seo-challenges *,
        .seo-challenges *::before,
        .seo-challenges *::after {
          box-sizing: border-box;
        }

        /* Additional soft green ambient light */
        .seo-challenges::before {
          content: "";
          position: absolute;
          width: 520px;
          height: 520px;
          top: -260px;
          left: 10%;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(73, 164, 41, 0.075) 0%,
            rgba(73, 164, 41, 0.025) 42%,
            transparent 72%
          );
          filter: blur(20px);
          pointer-events: none;
          z-index: -1;
        }

        .seo-challenges-container {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: var(--container-wide, 1440px);
          margin: 0 auto;
          padding: 0 1.5rem;
        }

        .seo-challenges-header {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(min(100%, 260px), 0.65fr);
          align-items: end;
          gap: 2rem;
          margin-bottom: 3rem;
        }

        .seo-challenges-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.4rem 0.85rem;
          border: 1px solid #f3d9a7;
          border-radius: 999px;
          background: rgba(255, 249, 237, 0.9);
          color: #a66a12;
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.075em;
          text-transform: uppercase;
          margin-bottom: 1rem;
        }

        .seo-challenges-heading {
          max-width: 790px;
          margin: 0;
          color: #001238;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -0.035em;
        }

        .seo-challenges-intro {
          max-width: 450px;
          margin: 0 0 0.25rem auto;
          color: #526176;
          font-size: 1rem;
          line-height: 1.75;
        }

        .seo-challenge-list {
          border-top: 1px solid #dce3ec;
        }

        .seo-challenge-row {
          display: grid;
          grid-template-columns: 76px minmax(min(100%, 220px), 0.9fr) minmax(min(100%, 250px), 1.05fr) minmax(min(100%, 280px), 1.15fr);
          gap: 1.5rem;
          align-items: stretch;
          padding: 2rem 0;
          border-bottom: 1px solid #dce3ec;
        }

        .seo-challenge-number {
          color: #9aabc0;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: 2rem;
          font-weight: 800;
          line-height: 1;
          letter-spacing: -0.06em;
          padding-top: 0.2rem;
        }

        .seo-challenge-title {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.9rem;
        }

        .seo-challenge-icon {
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 11px;
          background: #eaf0f8;
          color: #174b83;
        }

        .seo-challenge-category {
          color: #718096;
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.075em;
          text-transform: uppercase;
        }

        .seo-challenge-title h3 {
          margin: 0;
          color: #001238;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(1.12rem, 1.6vw, 1.3rem);
          font-weight: 750;
          line-height: 1.4;
          letter-spacing: -0.025em;
        }

        .seo-challenge-detail {
          padding-left: 1.35rem;
          border-left: 2px solid #e3e8ef;
        }

        .seo-challenge-problem {
          padding-top: 1.15rem;
          padding-bottom: 1.15rem;
        }

        .seo-challenge-detail-label {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          margin-bottom: 0.65rem;
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          min-height: 20px;
        }

        .seo-challenge-detail-label.problem {
          color: #b4534b;
        }

        .seo-challenge-detail-label.solution {
          color: #347d37;
        }

        .seo-challenge-detail p {
          margin: 0;
          color: #58677b;
          font-size: 0.91rem;
          line-height: 1.75;
        }

        .seo-challenge-solution {
          padding: 1.15rem 1.25rem;
          background: rgba(239, 247, 237, 0.88);
          border: 1px solid #dcebd8;
          border-radius: 12px;
        }

        .seo-challenge-solution .seo-challenge-detail-label {
          margin-bottom: 0.65rem;
        }

        .seo-challenge-solution p {
          color: #354d3b;
        }

        .seo-challenges-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          margin-top: 2rem;
          padding: 1.2rem 1.5rem;
          border: 1px solid #e0e7ed;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.88);
        }

        .seo-challenges-footer-main {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          color: #001238;
          font-size: 0.93rem;
          font-weight: 650;
          line-height: 1.5;
        }

        .seo-challenges-footer-main svg {
          flex-shrink: 0;
          color: #49a429;
        }

        .seo-challenges-footer-note {
          color: #718096;
          font-size: 0.76rem;
          font-weight: 750;
          letter-spacing: 0.06em;
          white-space: nowrap;
        }

        @media (max-width: 1100px) {
          .seo-challenge-row {
            grid-template-columns: 55px minmax(min(100%, 180px), 0.8fr) minmax(min(100%, 220px), 1fr) minmax(min(100%, 240px), 1fr);
            gap: 1rem;
          }

          .seo-challenge-detail {
            padding-left: 1rem;
          }
        }

        @media (max-width: 850px) {
          .seo-challenges-header {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .seo-challenges-intro {
            margin: 0;
            max-width: 680px;
          }

          .seo-challenge-row {
            grid-template-columns: 55px 1fr 1fr;
            gap: 1.25rem;
          }

          .seo-challenge-title {
            grid-column: 2 / 4;
            display: grid;
            grid-template-columns: 42px 1fr;
            align-items: center;
            gap: 0.5rem 0.85rem;
          }

          .seo-challenge-title .seo-challenge-category {
            grid-column: 2;
            grid-row: 1;
            align-self: end;
          }

          .seo-challenge-title h3 {
            grid-column: 2;
            grid-row: 2;
          }

          .seo-challenge-icon {
            grid-column: 1;
            grid-row: 1 / 3;
          }

          .seo-challenge-number {
            grid-row: 1;
          }

          .seo-challenge-problem {
            grid-column: 2;
          }

          .seo-challenge-solution {
            grid-column: 3;
          }
        }

        @media (max-width: 600px) {
          .seo-challenges-container {
            padding: 0 1.1rem;
          }

          .seo-challenges-header {
            margin-bottom: 2rem;
          }

          .seo-challenge-row {
            grid-template-columns: 42px 1fr;
            gap: 1rem;
            padding: 1.5rem 0;
          }

          .seo-challenge-number {
            font-size: 1.55rem;
            padding-top: 0.35rem;
          }

          .seo-challenge-title {
            grid-column: 2;
          }

          .seo-challenge-problem,
          .seo-challenge-solution {
            grid-column: 2;
          }

          .seo-challenge-detail {
            padding-left: 0.9rem;
          }

          .seo-challenge-solution {
            padding: 1rem;
          }

          .seo-challenges-footer {
            align-items: flex-start;
            flex-direction: column;
            gap: 0.6rem;
            padding: 1.1rem;
          }

          .seo-challenges-footer-note {
            white-space: normal;
            padding-left: 1.65rem;
          }
        }
      `}</style>

      <div className="seo-challenges-container">
        <header className="seo-challenges-header">
          <div>
            <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
              <AlertTriangle size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>ENTERPRISE CHALLENGES</span>
            </div>

            <h2 className="seo-challenges-heading">
              Solving complex technical SEO challenges for enterprise websites
            </h2>
          </div>

          <p className="seo-challenges-intro">
            Large-scale web platforms face unique architectural hurdles that
            limit crawler efficiency, suppress search visibility, and impact
            organic growth.
          </p>
        </header>

        <div className="seo-challenge-list">
          {challenges.map((item) => {
            const IconComp = item.icon;

            return (
              <article className="seo-challenge-row" key={item.number}>
                <div className="seo-challenge-number">
                  {item.number}
                </div>

                <div className="seo-challenge-title">
                  <div className="seo-challenge-icon">
                    <IconComp size={21} strokeWidth={1.8} />
                  </div>

                  <span className="seo-challenge-category">
                    {item.category}
                  </span>

                  <h3>{item.title}</h3>
                </div>

                <div className="seo-challenge-detail seo-challenge-problem">
                  <div className="seo-challenge-detail-label problem">
                    <AlertTriangle size={14} />
                    <span>The bottleneck</span>
                  </div>

                  <p>{item.problem}</p>
                </div>

                <div className="seo-challenge-detail seo-challenge-solution">
                  <div className="seo-challenge-detail-label solution">
                    <CheckCircle2 size={14} />
                    <span>HexaLearn remediation</span>
                  </div>

                  <p>{item.solution}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="seo-challenges-footer">
          <div className="seo-challenges-footer-main">
            <CheckCircle2 size={19} />
            <span>
              Technical SEO challenges addressed through structured,
              architecture-led remediation.
            </span>
          </div>

          <span className="seo-challenges-footer-note">
            AUDIT · OPTIMIZE · IMPROVE
          </span>
        </div>
      </div>
    </section>
  );
};
