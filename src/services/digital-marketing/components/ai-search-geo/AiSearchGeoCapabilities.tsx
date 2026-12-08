
import React from 'react';
import {
  Compass,
  HelpCircle,
  Building2,
  Code2,
  LineChart,
  Award,
  Network,
  Check,
  Search,
  SearchCheckIcon
} from 'lucide-react';

interface AiSearchGeoCapabilitiesProps {
  onStartProject?: () => void;
}

export const AiSearchGeoCapabilities: React.FC<AiSearchGeoCapabilitiesProps> = ({
  onStartProject
}) => {
  const capabilities = [
    {
      title: 'GEO strategy',
      description:
        'Develop a Generative Engine Optimization approach aligned with your brand and audience.',
      deliverables: [
        'Multi-model LLM citation footprint audit',
        'Topical authority boundary definition',
        'Competitive AI visibility benchmarking',
        'Quarterly generative search roadmap'
      ],
      iconBg: '#EAF5E6',
      iconColor: '#3E8F2A',
      iconBorder: '#D6EACD',
      icon: Compass,
      chip: 'GEO framework'
    },
    {
      title: 'Content structure & clarity',
      description:
        'Organize information around clear questions, topics, and authoritative explanations.',
      deliverables: [
        'Q&A conversational content architecture',
        'Direct answer synthesis formatting',
        'Digestible executive definitions & takeaways',
        'Semantic paragraph tagging for retrieval models'
      ],
      iconBg: '#E8F4F8',
      iconColor: '#087E9D',
      iconBorder: '#D0E8EF',
      icon: HelpCircle,
      chip: 'Information design'
    },
    {
      title: 'Entity & brand consistency',
      description:
        'Strengthen consistency across company information, services, products, and digital references.',
      deliverables: [
        'Wikidata & Google Knowledge Graph alignment',
        'Canonical entity naming standardization',
        'Third-party directory & corporate registry sync',
        'Executive bio & leadership attribution modeling'
      ],
      iconBg: '#EAF5E6',
      iconColor: '#3E8F2A',
      iconBorder: '#D6EACD',
      icon: Building2,
      chip: 'Knowledge graph'
    },
    {
      title: 'Structured content',
      description:
        'Improve the organization of important information through suitable semantic and structured markup.',
      deliverables: [
        'Nested JSON-LD knowledge schemas',
        'Dataset, TechArticle, & HowTo markup',
        'Table and list semantic HTML parsing optimization',
        'Robots metadata for LLM ingestion controls'
      ],
      iconBg: '#FFF5E5',
      iconColor: '#B7791F',
      iconBorder: '#F4E4C4',
      icon: Code2,
      chip: 'Semantic markup'
    },
    {
      title: 'AI search visibility analysis',
      description:
        'Assess how your brand and content appear across selected AI search experiences.',
      deliverables: [
        'Prompt monitoring across ChatGPT, Perplexity, & Gemini',
        'Citation share & primary source attribution rates',
        'Brand sentiment & accuracy tracking in AI answers',
        'Competitive recommendation gap reports'
      ],
      iconBg: '#E8F4F8',
      iconColor: '#087E9D',
      iconBorder: '#D0E8EF',
      icon: LineChart,
      chip: 'Prompt analytics'
    },
    {
      title: 'Authority & content signals',
      description:
        'Strengthen supporting content and credible references that communicate subject expertise.',
      deliverables: [
        'Original research & proprietary data citations',
        'Peer-reviewed case evidence & telemetry proofs',
        'Academic & industry body co-citation references',
        'E-E-A-T (Experience, Expertise, Authority, Trust) signals'
      ],
      iconBg: '#EAF5E6',
      iconColor: '#3E8F2A',
      iconBorder: '#D6EACD',
      icon: Award,
      chip: 'Domain authority'
    }
  ];

  return (
    <section id="section-capabilities" className="geo-capabilities">
      <div className="geo-cap-container">

        {/* SECTION INTRO */}
        <div className="geo-cap-intro">

          <div className="geo-cap-intro-main">

            {/* APPLIED AI CAPABILITIES LABEL */}
            <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
              <SearchCheckIcon
                size={14}
                color="var(--brand-primary, #3E8F2A)"
              />
              <span>APPLIED AI CAPABILITIES</span>
            </div>

            <h2>
              Prepare your content for the next generation of search
            </h2>

            <p>
              Search behavior is expanding beyond traditional search results.
              We help organizations structure their digital information so that
              search engines and AI-powered discovery systems can better
              interpret their expertise and offerings.
            </p>
          </div>

          {/* ABSTRACT NETWORK VISUAL */}
          <div className="geo-cap-intro-side">
            <div className="geo-cap-side-graphic">

              <div className="geo-cap-side-orbit geo-cap-side-orbit-one" />
              <div className="geo-cap-side-orbit geo-cap-side-orbit-two" />

              <div className="geo-cap-side-node geo-node-top">
                <Code2 size={17} />
              </div>

              <div className="geo-cap-side-node geo-node-left">
                <Building2 size={17} />
              </div>

              <div className="geo-cap-side-node geo-node-right">
                <LineChart size={17} />
              </div>

              <div className="geo-cap-side-center">
                <Network size={30} strokeWidth={1.7} />
              </div>

              <div className="geo-cap-side-node geo-node-bottom">
                <Award size={17} />
              </div>
            </div>

            <div className="geo-cap-side-caption">
              <strong>Connected search signals</strong>
              <span>Content · Context · Authority</span>
            </div>
          </div>
        </div>

        {/* CAPABILITIES GRID */}
        <div className="geo-cap-grid">
          {capabilities.map((c, i) => {
            const Icon = c.icon;

            return (
              <article className="geo-cap-item" key={c.title}>

                <div className="geo-cap-item-top">
                  <div
                    className="geo-cap-icon"
                    style={{
                      backgroundColor: c.iconBg,
                      borderColor: c.iconBorder,
                      color: c.iconColor
                    }}
                  >
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  <span className="geo-cap-number">
                    0{i + 1}
                  </span>
                </div>

                <div className="geo-cap-chip">
                  <span className="geo-cap-chip-dot" />
                  {c.chip}
                </div>

                <h3>{c.title}</h3>

                <p className="geo-cap-description">
                  {c.description}
                </p>

                {/* DELIVERABLES */}
                <div className="geo-cap-deliverables">

                  <div className="geo-cap-deliverables-heading">
                    <span>CORE DELIVERABLES</span>
                    <span className="geo-cap-heading-line" />
                  </div>

                  <ul>
                    {c.deliverables.map((d, di) => (
                      <li key={di}>
                        <span className="geo-cap-check">
                          <Check size={12} strokeWidth={2.7} />
                        </span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>

                </div>

                <div className="geo-cap-bottom-line" />
              </article>
            );
          })}
        </div>

      </div>

      <style>{`

        /* SECTION */

        .geo-capabilities {
          position: relative;
          overflow: hidden;
          background: #ffffff;
          padding: clamp(3.5rem, 5.5vw, 5rem) 0;
          isolation: isolate;
        }

        .geo-cap-container {
          max-width: var(--container-wide, 1440px);
          margin: 0 auto;
          padding: 0 1.5rem;
          box-sizing: border-box;
          width: 100%;
        }

        /* SECTION INTRO */

        .geo-cap-intro {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 270px;
          align-items: center;
          gap: 3rem;
          margin-bottom: clamp(2.5rem, 4.5vw, 3.5rem);
        }

        .geo-cap-intro-main {
          max-width: 850px;
          min-width: 0;
        }

        /* APPLIED AI CAPABILITIES EYEBROW */

        .geo-cap-eyebrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          max-width: 100%;
          width: fit-content;
          padding: 0.35rem 0.9rem;
          border-radius: 9999px;
          background-color: rgba(0, 69, 147, 0.08);
          color: #3E8F2A;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          margin-bottom: 1rem;
          border: 1px solid rgba(0, 69, 147, 0.15);
          box-sizing: border-box;
          line-height: 1.4;
        }

        .geo-cap-eyebrow svg {
          flex-shrink: 0;
          display: block;
        }

        /* HEADING */

        .geo-cap-intro h2 {
          max-width: 800px;
          margin: 0 0 1.15rem;
          color: #001238;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          line-height: 1.18;
          font-weight: 800;
          letter-spacing: -0.025em;
        }

        .geo-cap-intro h2 span {
          color: #438F36;
        }

        .geo-cap-intro-main > p {
          max-width: 800px;
          margin: 0;
          color: var(--text-secondary, #475467);
          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
        }

        /* ABSTRACT NETWORK VISUAL */

        .geo-cap-intro-side {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 235px;
          border-left: 1px solid #E6EDF1;
          padding-left: 2rem;
        }

        .geo-cap-side-graphic {
          width: 180px;
          height: 165px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .geo-cap-side-orbit {
          position: absolute;
          border: 1px dashed #C9DCC6;
          border-radius: 50%;
        }

        .geo-cap-side-orbit-one {
          width: 145px;
          height: 95px;
          transform: rotate(-32deg);
        }

        .geo-cap-side-orbit-two {
          width: 145px;
          height: 95px;
          transform: rotate(32deg);
        }

        .geo-cap-side-center {
          width: 62px;
          height: 62px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 19px;
          color: #ffffff;
          background: #001C3B;
          box-shadow: 0 9px 22px rgba(0, 18, 56, 0.18);
          z-index: 2;
          animation: geoCapCenter 4s ease-in-out infinite;
        }

        .geo-cap-side-node {
          position: absolute;
          z-index: 3;
          width: 35px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 11px;
          background: #ffffff;
          border: 1px solid #DCE7EC;
          box-shadow: 0 4px 12px rgba(0, 18, 56, 0.08);
        }

        .geo-node-top {
          top: 1px;
          left: 73px;
          color: #398C30;
        }

        .geo-node-left {
          top: 60px;
          left: 2px;
          color: #087E9D;
        }

        .geo-node-right {
          top: 60px;
          right: 2px;
          color: #398C30;
        }

        .geo-node-bottom {
          bottom: 0;
          left: 73px;
          color: #087E9D;
        }

        .geo-cap-side-caption {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.35rem;
          text-align: center;
          margin-top: 0.35rem;
        }

        .geo-cap-side-caption strong {
          color: #17324B;
          font-size: 0.84rem;
          font-weight: 800;
        }

        .geo-cap-side-caption span {
          color: #718294;
          font-size: 0.72rem;
          font-weight: 500;
        }

        /* CAPABILITY GRID */

        .geo-cap-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.25rem;
        }

        .geo-cap-item {
          position: relative;
          display: flex;
          flex-direction: column;
          min-width: 0;
          padding: 1.8rem 1.75rem 1.65rem;
          background: #ffffff;
          border: 1px solid #E3EAF0;
          border-radius: 13px;
          overflow: hidden;
          transition:
            transform 0.28s ease,
            box-shadow 0.28s ease,
            border-color 0.28s ease;
        }

        .geo-cap-item:hover {
          transform: translateY(-5px);
          border-color: #C7DDC0;
          box-shadow: 0 16px 36px rgba(0, 18, 56, 0.075);
        }

        .geo-cap-item-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.4rem;
        }

        .geo-cap-icon {
          width: 54px;
          height: 54px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid;
          border-radius: 14px;
          flex-shrink: 0;
        }

        .geo-cap-number {
          color: #D5E0E8;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: 2rem;
          line-height: 1;
          font-weight: 800;
          letter-spacing: -0.06em;
        }

        .geo-cap-chip {
          display: inline-flex;
          align-items: center;
          align-self: flex-start;
          gap: 0.45rem;
          margin-bottom: 0.85rem;
          padding: 0.36rem 0.65rem;
          border-radius: 5px;
          background: #F3F7F4;
          color: #456A4B;
          font-size: 0.69rem;
          font-weight: 750;
          letter-spacing: 0.035em;
        }

        .geo-cap-chip-dot {
          width: 6px;
          height: 6px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #49A429;
        }

        .geo-cap-item h3 {
          color: #001238;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(1.25rem, 2vw, 1.5rem);
          line-height: 1.35;
          font-weight: 750;
          letter-spacing: -0.025em;
          margin: 0 0 0.7rem;
        }

        .geo-cap-description {
          min-height: 76px;
          color: #596B7D;
          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: 0.9rem;
          line-height: 1.7;
          margin: 0 0 1.4rem;
        }

        /* CORE DELIVERABLES */

        .geo-cap-deliverables {
          margin-top: auto;
          padding-top: 1.2rem;
          border-top: 1px solid #E9EEF2;
        }

        .geo-cap-deliverables-heading {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }

        .geo-cap-deliverables-heading > span:first-child {
          flex-shrink: 0;
          color: #647789;
          font-size: 0.67rem;
          font-weight: 800;
          letter-spacing: 0.085em;
        }

        .geo-cap-heading-line {
          flex: 1;
          height: 1px;
          background: #E8EEF2;
        }

        .geo-cap-deliverables ul {
          display: flex;
          flex-direction: column;
          gap: 0.78rem;
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .geo-cap-deliverables li {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          color: #34485B;
          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: 0.82rem;
          line-height: 1.55;
          font-weight: 500;
        }

        .geo-cap-check {
          width: 17px;
          height: 17px;
          flex: 0 0 17px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 1px;
          color: #398C30;
          background: #EAF5E6;
          border-radius: 50%;
        }

        /* CARD HOVER ACCENT */

        .geo-cap-bottom-line {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 3px;
          background: #49A429;
          transition: width 0.35s ease;
        }

        .geo-cap-item:hover .geo-cap-bottom-line {
          width: 100%;
        }

        /* ANIMATION */

        @keyframes geoCapCenter {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-4px);
          }
        }

        /* TABLET */

        @media (max-width: 1100px) {
          .geo-cap-intro {
            grid-template-columns: minmax(0, 1fr) 220px;
            gap: 1.5rem;
          }

          .geo-cap-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .geo-cap-item {
            padding: 1.6rem;
          }
        }

        /* MOBILE */

        @media (max-width: 700px) {
          .geo-capabilities {
            padding: 3.5rem 0;
          }

          .geo-cap-container {
            padding: 0 1.1rem;
          }

          .geo-cap-intro {
            display: block;
            margin-bottom: 2.5rem;
          }

          .geo-cap-eyebrow {
            font-size: 0.7rem;
            padding: 0.38rem 0.75rem;
            gap: 0.4rem;
            letter-spacing: 0.065em;
          }

          .geo-cap-intro h2 {
            font-size: clamp(1.9rem, 7vw, 2.5rem);
          }

          .geo-cap-intro-main > p {
            font-size: 0.95rem;
            line-height: 1.75;
          }

          .geo-cap-intro-side {
            display: none;
          }

          .geo-cap-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .geo-cap-item {
            padding: 1.5rem;
          }

          .geo-cap-description {
            min-height: 0;
          }
        }

        /* SMALL MOBILE */

        @media (max-width: 380px) {
          .geo-cap-container {
            padding: 0 0.9rem;
          }

          .geo-cap-eyebrow {
            font-size: 0.65rem;
            padding: 0.35rem 0.65rem;
            letter-spacing: 0.055em;
          }

          .geo-cap-item {
            padding: 1.25rem;
          }

          .geo-cap-item h3 {
            font-size: 1.15rem;
          }

          .geo-cap-deliverables li {
            font-size: 0.8rem;
          }
        }

        /* REDUCED MOTION */

        @media (prefers-reduced-motion: reduce) {
          .geo-capabilities *,
          .geo-capabilities *::before,
          .geo-capabilities *::after {
            animation: none !important;
            transition: none !important;
          }
        }

      `}</style>
    </section>
  );
};
