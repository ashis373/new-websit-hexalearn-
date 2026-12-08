
import React from 'react';
import {
  Target,
  Award,
  Layout,
  FileText,
  FileSpreadsheet,
  Repeat,
  ArrowRight,
  Check,
  MoveUpRight
} from 'lucide-react';

interface ContentStrategyCapabilitiesProps {
  onStartProject?: () => void;
}

export const ContentStrategyCapabilities: React.FC<ContentStrategyCapabilitiesProps> = ({
  onStartProject
}) => {
  const capabilities = [
    {
      title: 'Content strategy & planning',
      description: 'Define content priorities, themes, audience segments, and publishing direction.',
      deliverables: [
        'Editorial calendar & publishing governance',
        'Audience persona & journey stage mapping',
        'Topical pillar & cluster taxonomy',
        'Content audit & gap identification'
      ],
      icon: Target,
      chip: 'Editorial Planning',
      accent: '#3E8F2A',
      number: '01'
    },
    {
      title: 'Thought leadership',
      description: 'Transform organizational expertise into valuable industry perspectives and insights.',
      deliverables: [
        'C-suite executive perspective pieces',
        'Original research & industry benchmark surveys',
        'Keynote & webinar companion papers',
        'Category-defining manifesto documentation'
      ],
      icon: Award,
      chip: 'Industry Authority',
      accent: '#00AEB5',
      number: '02'
    },
    {
      title: 'Website & landing page content',
      description: 'Develop clear, search-informed content that communicates your services and value.',
      deliverables: [
        'High-converting enterprise service copy',
        'Value proposition clarity & feature translation',
        'Search-intent optimized page blueprints',
        'Interactive solution walkthrough narratives'
      ],
      icon: Layout,
      chip: 'Web Copywriting',
      accent: '#3E8F2A',
      number: '03'
    },
    {
      title: 'Blogs & articles',
      description: 'Create informative content around relevant topics, industry challenges, and customer questions.',
      deliverables: [
        'Technical deep-dives & architecture explainers',
        'Regulatory & compliance advisory digests',
        'Search-informed instructional guides',
        'Executive interview Q&A features'
      ],
      icon: FileText,
      chip: 'Technical Editorial',
      accent: '#00AEB5',
      number: '04'
    },
    {
      title: 'Case studies & whitepapers',
      description: 'Present business outcomes, research, and expertise through structured content.',
      deliverables: [
        'Data-verified enterprise case study reports',
        'Gated PDF whitepapers with lead capture',
        'Methodology briefs & architectural diagrams',
        'Client quote synthesis & outcome metrics'
      ],
      icon: FileSpreadsheet,
      chip: 'Research Reports',
      accent: '#3E8F2A',
      number: '05'
    },
    {
      title: 'Content repurposing',
      description: 'Adapt existing material into multiple formats and distribution-ready assets.',
      deliverables: [
        'Long-form reports into LinkedIn carousels',
        'Webinars into serialized article digests',
        'Whitepaper executive summary infographics',
        'Email nurture sequences & quote cards'
      ],
      icon: Repeat,
      chip: 'Omnichannel Reuse',
      accent: '#00AEB5',
      number: '06'
    }
  ];

  const [activeIndex, setActiveIndex] = React.useState(0);

  const active = capabilities[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section
      id="section-capabilities"
      className="content-capabilities"
      style={{
        backgroundColor: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <style>{`
        .content-capabilities {
          --cap-navy: #001238;
          --cap-green: #3E8F2A;
          --cap-bright-green: #67C84A;
          --cap-cyan: #00D2D4;
          --cap-muted: #64748b;
          --cap-line: #e7edf2;
          isolation: isolate;
        }

        .content-capabilities::before {
          content: "";
          position: absolute;
          width: 460px;
          height: 460px;
          border-radius: 50%;
          top: 180px;
          right: -290px;
          background: radial-gradient(
            circle,
            rgba(103, 200, 74, .07),
            rgba(0, 210, 212, .025) 48%,
            transparent 72%
          );
          pointer-events: none;
          z-index: -1;
        }

        .cap-heading {
          text-align: center;
          max-width: 820px;
          margin: 0 auto clamp(2.5rem, 4vw, 3.5rem);
        }

        .cap-layout {
          display: grid;
          grid-template-columns: minmax(min(100%, 280px), .85fr) minmax(0, 1.65fr);
          gap: clamp(2rem, 5vw, 5rem);
          align-items: stretch;
          max-width: 1240px;
          margin: 0 auto;
        }

        .cap-navigation {
          position: relative;
          padding: 8px 0;
        }

        .cap-navigation::before {
          content: "";
          position: absolute;
          left: 27px;
          top: 34px;
          bottom: 34px;
          width: 1px;
          background: linear-gradient(
            to bottom,
            rgba(62,143,42,.35),
            #dce6e9 50%,
            rgba(0,210,212,.25)
          );
        }

        .cap-nav-item {
          position: relative;
          display: flex;
          align-items: center;
          gap: 17px;
          width: 100%;
          padding: 16px 16px 16px 0;
          border: 0;
          background: transparent;
          text-align: left;
          cursor: pointer;
          border-radius: 10px;
          transition: background .25s ease, transform .25s ease;
          color: inherit;
          font: inherit;
        }

        .cap-nav-item:hover {
          background: #f7faf8;
          transform: translateX(4px);
        }

        .cap-nav-item.active {
          background: linear-gradient(90deg, rgba(62,143,42,.075), transparent);
        }

        .cap-nav-number {
          width: 55px;
          height: 55px;
          flex: 0 0 55px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #fff;
          border: 1px solid #dce6e9;
          color: #94a3b8;
          font-size: .82rem;
          font-weight: 800;
          position: relative;
          z-index: 1;
          transition: all .25s ease;
        }

        .cap-nav-item.active .cap-nav-number {
          background: var(--cap-navy);
          color: #fff;
          border-color: var(--cap-navy);
          box-shadow: 0 0 0 5px rgba(62,143,42,.10);
        }

        .cap-nav-text {
          min-width: 0;
          flex: 1;
        }

        .cap-nav-title {
          display: block;
          font-size: 1rem;
          line-height: 1.4;
          font-weight: 700;
          color: var(--cap-navy);
        }

        .cap-nav-chip {
          display: block;
          font-size: .75rem;
          color: #94a3b8;
          margin-top: 4px;
          letter-spacing: .015em;
        }

        .cap-nav-arrow {
          opacity: 0;
          color: var(--cap-green);
          transform: translateX(-5px);
          transition: all .25s ease;
        }

        .cap-nav-item.active .cap-nav-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        .cap-detail {
          position: relative;
          min-width: 0;
          padding: clamp(1.8rem, 3vw, 3rem);
          border: 1px solid #e4ebef;
          border-radius: 18px;
          background:
            linear-gradient(145deg, rgba(247,250,248,.8), #fff 42%);
          box-shadow: 0 15px 45px rgba(0,18,56,.045);
          overflow: hidden;
          animation: cap-appear .35s ease both;
        }

        .cap-detail::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          height: 3px;
          width: 100%;
          background: linear-gradient(
            90deg,
            var(--cap-green),
            var(--cap-bright-green),
            var(--cap-cyan),
            transparent
          );
        }

        .cap-detail-decoration {
          position: absolute;
          top: -90px;
          right: -80px;
          width: 250px;
          height: 250px;
          border: 1px solid rgba(62,143,42,.09);
          border-radius: 50%;
          pointer-events: none;
        }

        .cap-detail-decoration::before,
        .cap-detail-decoration::after {
          content: "";
          position: absolute;
          border: 1px solid rgba(0,210,212,.10);
          border-radius: 50%;
          inset: 20px;
        }

        .cap-detail-decoration::after {
          inset: 45px;
          border-color: rgba(62,143,42,.12);
        }

        .cap-detail-header {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: flex-start;
          gap: 18px;
          margin-bottom: 1.25rem;
        }

        .cap-detail-icon {
          width: 58px;
          height: 58px;
          flex: 0 0 58px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 15px;
          background: #eef7ed;
          border: 1px solid #d6ebd1;
          color: var(--cap-green);
        }

        .cap-detail-meta {
          font-size: .72rem;
          font-weight: 800;
          letter-spacing: .09em;
          text-transform: uppercase;
          color: var(--cap-green);
          margin: 3px 0 8px;
        }

        .cap-detail-title {
          font-size: clamp(1.5rem, 2.4vw, 2rem);
          line-height: 1.25;
          font-weight: 800;
          letter-spacing: -.025em;
          color: var(--cap-navy);
          margin: 0;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
        }

        .cap-detail-description {
          position: relative;
          z-index: 1;
          font-size: .98rem;
          line-height: 1.75;
          color: #64748b;
          margin: 0 0 2rem;
          max-width: 620px;
          font-family: var(--font-sans, "Inter", sans-serif);
        }

        .cap-deliverable-heading {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #64748b;
          font-size: .72rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: .09em;
          margin-bottom: 1.2rem;
        }

        .cap-deliverable-heading::after {
          content: "";
          height: 1px;
          flex: 1;
          background: #e5ebef;
        }

        .cap-deliverables {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0 25px;
          position: relative;
          z-index: 1;
        }

        .cap-deliverable {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          padding: 13px 0;
          border-bottom: 1px solid #edf1f3;
          color: #334155;
          font-size: .88rem;
          line-height: 1.55;
          font-family: var(--font-sans, "Inter", sans-serif);
        }

        .cap-check {
          width: 19px;
          height: 19px;
          flex: 0 0 19px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 1px;
          border-radius: 50%;
          background: rgba(62,143,42,.10);
          color: var(--cap-green);
        }

        .cap-detail-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          margin-top: 2rem;
          padding-top: 1.25rem;
          border-top: 1px solid #e7edf0;
          position: relative;
          z-index: 1;
        }

        .cap-detail-index {
          color: #94a3b8;
          font-size: .76rem;
          font-weight: 700;
          letter-spacing: .08em;
        }

        .cap-progress {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .cap-progress span {
          display: block;
          height: 4px;
          width: 20px;
          border-radius: 10px;
          background: #dfe7e9;
          transition: all .3s ease;
        }

        .cap-progress span.active {
          width: 35px;
          background: var(--cap-green);
        }

        @keyframes cap-appear {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 900px) {
          .cap-layout {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .cap-navigation {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 8px;
            padding: 0;
          }

          .cap-navigation::before {
            display: none;
          }

          .cap-nav-item {
            padding: 12px;
            border: 1px solid #e7edf0;
            border-radius: 10px;
            gap: 10px;
          }

          .cap-nav-item:hover {
            transform: translateY(-2px);
          }

          .cap-nav-number {
            width: 38px;
            height: 38px;
            flex-basis: 38px;
            font-size: .72rem;
          }

          .cap-nav-title {
            font-size: .84rem;
          }

          .cap-nav-chip,
          .cap-nav-arrow {
            display: none;
          }
        }

        @media (max-width: 560px) {
          .cap-navigation {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
          }

          .cap-nav-item {
            padding: 10px 8px;
            gap: 8px;
          }

          .cap-nav-number {
            width: 33px;
            height: 33px;
            flex-basis: 33px;
          }

          .cap-nav-title {
            font-size: .78rem;
          }

          .cap-detail {
            padding: 1.5rem 1.2rem;
          }

          .cap-detail-header {
            gap: 13px;
          }

          .cap-detail-icon {
            width: 48px;
            height: 48px;
            flex-basis: 48px;
          }

          .cap-deliverables {
            grid-template-columns: 1fr;
          }

          .cap-detail-description {
            font-size: .92rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .content-capabilities *,
          .content-capabilities *::before,
          .content-capabilities *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          boxSizing: 'border-box'
        }}
      >
        {/* Section heading */}
        <div className="cap-heading">
          <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
            <FileText size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>CONTENT CAPABILITIES</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              color: '#001238',
              marginBottom: '1rem',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            Create content that educates, engages, and influences
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: '#475569',
              margin: '0 auto',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            Effective content connects the right message with the right audience at the right stage of their decision-making journey.
          </p>
        </div>

        {/* Editorial capability layout */}
        <div className="cap-layout">

          {/* Left capability navigation */}
          <div className="cap-navigation" role="tablist" aria-label="Content capabilities">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;
              const isActive = activeIndex === index;

              return (
                <button
                  key={capability.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="content-capability-detail"
                  className={`cap-nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="cap-nav-number">
                    {capability.number}
                  </span>

                  <span className="cap-nav-text">
                    <span className="cap-nav-title">
                      {capability.title}
                    </span>
                  </span>

                  <span className="cap-nav-arrow">
                    <ArrowRight size={16} />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right active capability detail */}
          <div
            className="cap-detail"
            id="content-capability-detail"
            role="tabpanel"
            key={active.number}
            style={{ '--active-accent': active.accent } as React.CSSProperties}
          >
            <div className="cap-detail-decoration" />

            <div className="cap-detail-header">
              <div className="cap-detail-icon">
                <ActiveIcon size={27} strokeWidth={1.8} />
              </div>

              <div>
                <h3 className="cap-detail-title">
                  {active.title}
                </h3>
              </div>
            </div>

            <p className="cap-detail-description">
              {active.description}
            </p>

            <div className="cap-deliverable-heading">
              Core deliverables
            </div>

            <div className="cap-deliverables">
              {active.deliverables.map((deliverable, index) => (
                <div className="cap-deliverable" key={index}>
                  <span className="cap-check">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>{deliverable}</span>
                </div>
              ))}
            </div>

            <div className="cap-detail-footer">
              <span className="cap-detail-index">
                CAPABILITY {active.number}/06
              </span>

              <div className="cap-progress" aria-hidden="true">
                {capabilities.map((capability, index) => (
                  <span
                    key={capability.number}
                    className={index === activeIndex ? 'active' : ''}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
