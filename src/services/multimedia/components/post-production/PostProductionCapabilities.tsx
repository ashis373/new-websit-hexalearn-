import React from 'react';
import { Layers, CheckCircle2, ArrowUpRight } from 'lucide-react';

interface PostProductionCapabilitiesProps {
  onStartProject?: () => void;
}

export const PostProductionCapabilities: React.FC<PostProductionCapabilitiesProps> = () => {
  const offerings = [
    {
      title: 'Video editing',
      desc: 'Organize raw footage, trim redundant sequences, refine pacing, and build a tight, coherent corporate narrative.',
      deliverables: [
        'Assembly and fine-cut edits',
        'Multi-camera angle switching',
        'Pacing and narrative optimization',
      ],
      milestone: 'Editorial picture lock sign-off',
    },
    {
      title: 'Audio cleanup & mixing',
      desc: 'Eliminate background hum, clarify voice frequencies, master sound levels, and blend music beds seamlessly.',
      deliverables: [
        'Dialogue isolation & de-noise mastering',
        'Bespoke music & sound effects mixing',
        'EBU R128 broadcast audio master',
      ],
      milestone: 'Audio mix & master sign-off',
    },
    {
      title: 'Color correction & grading',
      desc: 'Establish visual consistency across cameras, balance skin tones, and apply cinematic color grade profiles.',
      deliverables: [
        'ACES color-managed grading',
        'Shot-to-shot exposure matching',
        'Custom corporate color LUTs',
      ],
      milestone: 'Color grading pass approval',
    },
    {
      title: 'Titles & motion graphics',
      desc: 'Add branded lower-thirds, animated chapter headers, kinetic title cards, transitions, and on-screen graphics.',
      deliverables: [
        'Branded lower-third templates',
        'Animated chart & callout overlays',
        'Closing title and credits sequence',
      ],
      milestone: 'Graphic integration sign-off',
    },
    {
      title: 'Final formatting & delivery',
      desc: 'Prepare approved master files for their intended broadcast, web, LMS, social media, and internal hosting platforms.',
      deliverables: [
        '4K ProRes 422 HQ archive master',
        'Web-optimized MP4/WebM encodings',
        'CEA-608 and VTT closed captions',
      ],
      milestone: 'Master file technical validation',
    },
  ];

  return (
    <section id="section-capabilities" className="ppc-section">
      <style>{`
        .ppc-section {
          padding: clamp(3.5rem, 5.5vw, 5rem) 1.5rem;
          background: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
        }

        .ppc-container {
          max-width: var(--container-wide, 1440px);
          margin: 0 auto;
        }

        .ppc-header {
          max-width: 820px;
          margin: 0 auto 3rem;
          text-align: center;
        }

        .ppc-heading {
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          color: var(--brand-navy-950, #001238);
          line-height: 1.18;
          letter-spacing: -0.025em;
          margin: 0 auto 0.85rem;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
        }

        .ppc-intro {
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          color: var(--text-secondary, #334155);
          line-height: 1.65;
          margin: 0 auto;
          max-width: 780px;
          font-family: var(--font-sans, "Inter", sans-serif);
        }

        /* Asymmetric capability composition */
        .ppc-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          grid-template-rows: repeat(2, minmax(min(100%, 250px), auto));
          gap: 1.25rem;
        }

        .ppc-card {
          position: relative;
          min-width: 0;
          padding: 1.65rem 1.7rem;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          transition: transform 0.25s ease, box-shadow 0.25s ease,
            border-color 0.25s ease;
        }

        .ppc-card:hover {
          border-color: #004593;
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(0, 18, 56, 0.08);
        }

        /* Featured first capability */
        .ppc-card:first-child {
          grid-column: 1;
          grid-row: 1 / span 2;
          padding: 2rem;
        }

        .ppc-card:first-child .ppc-card-number {
          font-size: 3.5rem;
          margin-bottom: 2rem;
        }

        .ppc-card:first-child .ppc-card-title {
          font-size: clamp(1.45rem, 2vw, 1.75rem);
        }

        .ppc-card:first-child .ppc-card-description {
          font-size: 0.95rem;
        }

        .ppc-card-top {
          position: relative;
          z-index: 1;
        }

        .ppc-card-number {
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: 2rem;
          font-weight: 800;
          line-height: 1;
          color: rgba(0, 69, 147, 0.22);
          margin-bottom: 1.1rem;
          letter-spacing: -0.04em;
        }

        .ppc-milestone {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 700;
          padding: 0.25rem 0.65rem;
          border-radius: 9999px;
          background: rgba(0, 69, 147, 0.08);
          color: #004593;
          margin-bottom: 1rem;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          line-height: 1.5;
        }

        .ppc-card-title {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--brand-navy-950, #001238);
          margin: 0 0 0.75rem;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          line-height: 1.3;
        }

        .ppc-card-description {
          font-size: 0.925rem;
          color: #475569;
          line-height: 1.6;
          margin: 0 0 1.4rem;
          font-family: var(--font-sans, "Inter", sans-serif);
        }

        .ppc-deliverables {
          border-top: 1px solid #f1f5f9;
          padding-top: 1.1rem;
          position: relative;
          z-index: 1;
        }

        .ppc-deliverables-heading {
          font-size: 0.75rem;
          font-weight: 800;
          color: #64748b;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-bottom: 0.75rem;
        }

        .ppc-deliverables-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .ppc-deliverable {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: #334155;
          line-height: 1.5;
          font-family: var(--font-sans, "Inter", sans-serif);
        }

        .ppc-deliverable svg {
          flex-shrink: 0;
          margin-top: 2px;
        }

        .ppc-card-arrow {
          position: absolute;
          right: 1.5rem;
          top: 1.5rem;
          color: #94a3b8;
          opacity: 0;
          transform: translate(-4px, 4px);
          transition: opacity 0.2s ease, transform 0.2s ease;
        }

        .ppc-card:hover .ppc-card-arrow {
          opacity: 1;
          transform: translate(0, 0);
        }

        @media (max-width: 1050px) {
          .ppc-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-template-rows: auto;
          }

          .ppc-card:first-child {
            grid-column: 1 / -1;
            grid-row: auto;
          }

          .ppc-card:first-child .ppc-card-number {
            font-size: 2rem;
            margin-bottom: 1.1rem;
          }

          .ppc-card:first-child .ppc-card-title {
            font-size: 1.45rem;
          }
        }

        @media (max-width: 640px) {
          .ppc-section {
            padding: 3.5rem 1.1rem;
          }

          .ppc-header {
            margin-bottom: 2.25rem;
          }

          .ppc-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .ppc-card,
          .ppc-card:first-child {
            grid-column: auto;
            grid-row: auto;
            padding: 1.45rem;
          }

          .ppc-card:first-child .ppc-card-number {
            font-size: 2rem;
            margin-bottom: 1.1rem;
          }

          .ppc-card:first-child .ppc-card-title {
            font-size: 1.35rem;
          }

          .ppc-card-title {
            font-size: 1.2rem;
          }

          .ppc-card-arrow {
            opacity: 0.5;
            transform: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ppc-card,
          .ppc-card-arrow {
            transition: none;
          }
        }
      `}</style>

      <div className="ppc-container">
        <div className="ppc-header">
          <div className="badge-pill" style={{ margin: '0 auto 0.85rem' }}>
            <Layers size={14} color="var(--brand-blue-600, #004593)" />
            <span>PRACTICE CAPABILITIES</span>
          </div>

          <h2 className="ppc-heading">Refine every element</h2>

          <p className="ppc-intro">
            Post-production shapes the final viewer experience by improving
            narrative flow, strengthening dialogue clarity, and creating visual
            consistency.
          </p>
        </div>

        <div className="ppc-grid">
          {offerings.map((offering, idx) => (
            <article className="ppc-card" key={offering.title}>
              <ArrowUpRight className="ppc-card-arrow" size={19} />

              <div className="ppc-card-top">
                <div className="ppc-card-number">
                  {String(idx + 1).padStart(2, '0')}
                </div>

                {offering.milestone && (
                  <span className="ppc-milestone">
                    {offering.milestone}
                  </span>
                )}

                <h3 className="ppc-card-title">{offering.title}</h3>

                <p className="ppc-card-description">{offering.desc}</p>
              </div>

              <div className="ppc-deliverables">
                <div className="ppc-deliverables-heading">
                  Key Deliverables:
                </div>

                <ul className="ppc-deliverables-list">
                  {offering.deliverables.map((item) => (
                    <li className="ppc-deliverable" key={item}>
                      <CheckCircle2 size={14} color="#3E8F2A" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};