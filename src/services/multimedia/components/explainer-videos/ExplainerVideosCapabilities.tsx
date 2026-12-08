import React from 'react';
import {
  Layers,
  CheckCircle2,
  ArrowUpRight,
  Clapperboard,
  PackageCheck,
  Workflow,
  GraduationCap,
  Building2,
  Play,
} from 'lucide-react';

interface ExplainerVideosCapabilitiesProps {
  onStartProject?: () => void;
}

export const ExplainerVideosCapabilities: React.FC<
  ExplainerVideosCapabilitiesProps
> = ({ onStartProject }) => {
  const offerings = [
    {
      number: '01',
      title: 'Product explainers',
      desc: 'Communicate product features, operational benefits, and practical use cases with punchy storytelling.',
      deliverables: [
        'Two-column production script',
        'Illustrated visual storyboard',
        'Broadcast-quality 4K/1080p video',
      ],
      milestone: 'Product narrative & script approval',
      icon: PackageCheck,
      accent: '#67C84A',
      type: 'PRODUCT STORY',
    },
    {
      number: '02',
      title: 'Service explainers',
      desc: 'Show how your enterprise services work and illustrate the concrete business value they deliver.',
      deliverables: [
        'Service workflow animations',
        'Customer value journey cuts',
        'Social media teaser clips',
      ],
      milestone: 'Service workflow storyboard sign-off',
      icon: Workflow,
      accent: '#00AFC0',
      type: 'SERVICE STORY',
    },
    {
      number: '03',
      title: 'Process & workflow videos',
      desc: 'Break down complex corporate steps, SOPs, and system integrations into understandable visual sequences.',
      deliverables: [
        'Step-by-step process animations',
        'Software walkthrough sequences',
        'Job-aid companion video cuts',
      ],
      milestone: 'Process accuracy verification',
      icon: Clapperboard,
      accent: '#3E8F2A',
      type: 'PROCESS STORY',
    },
    {
      number: '04',
      title: 'Learning explainers',
      desc: 'Reinforce educational concepts, compliance principles, and workplace skills through memorable animated stories.',
      deliverables: [
        'Curriculum-aligned explainers',
        'Interactive LMS video modules',
        'Multi-language subtitle tracks',
      ],
      milestone: 'Pedagogical alignment approval',
      icon: GraduationCap,
      accent: '#38BDF8',
      type: 'LEARNING STORY',
    },
    {
      number: '05',
      title: 'Corporate & brand stories',
      desc: 'Communicate strategic organizational vision, annual milestones, and culture through engaging visual narratives.',
      deliverables: [
        'Brand vision animated films',
        'Investor & stakeholder summaries',
        'Internal launch announcement videos',
      ],
      milestone: 'Executive narrative sign-off',
      icon: Building2,
      accent: '#67C84A',
      type: 'BRAND STORY',
    },
  ];

  return (
    <section className="evc-section" id="section-capabilities">
      <style>{`
        .evc-section {
          position: relative;
          padding: clamp(3.5rem, 5.5vw, 5rem) 1.5rem;
          background: #ffffff;
          overflow: hidden;
          border-bottom: 1px solid #e5ebf1;
          font-family: var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
        }

        .evc-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
        }

        /* Section heading */

        .evc-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: clamp(2rem, 4vw, 3.5rem);
          margin: 0 auto clamp(2rem, 3.5vw, 3.25rem);
        }

        .evc-header-content {
          min-width: 0;
          max-width: 840px;
        }

        .evc-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.35rem 0.85rem;
          border: 1px solid rgba(62, 143, 42, 0.18);
          border-radius: 9999px;
          background: rgba(103, 200, 74, 0.09);
          margin-bottom: 1rem;
          color: #3E8F2A;
          font-size: 0.8rem;
          line-height: 1.2;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .evc-heading {
          margin: 0 0 0.85rem;
          color: var(--brand-navy-950, #000c22);
          font-family: var(--font-heading, 'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -0.025em;
        }

        .evc-intro {
          max-width: 710px;
          margin: 0;
          color: var(--text-secondary, #526176);
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          font-weight: 400;
          line-height: 1.65;
        }

        /* Header visual */

        .evc-header-visual {
          position: relative;
          flex: 0 0 215px;
          height: 108px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          isolation: isolate;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          background:
            radial-gradient(circle at 75% 20%, rgba(0, 210, 212, 0.2), transparent 45%),
            linear-gradient(135deg, #001238, #09284a);
        }

        .evc-header-visual::before {
          content: "";
          position: absolute;
          z-index: -1;
          width: 125px;
          height: 125px;
          border: 1px solid rgba(255, 255, 255, 0.13);
          border-radius: 50%;
        }

        .evc-header-visual::after {
          content: "";
          position: absolute;
          z-index: -1;
          width: 88px;
          height: 88px;
          border: 1px dashed rgba(103, 200, 74, 0.5);
          border-radius: 50%;
          animation: evc-orbit 22s linear infinite;
        }

        .evc-header-play {
          position: relative;
          z-index: 1;
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255, 255, 255, 0.28);
          border-radius: 50%;
          color: #ffffff;
          background: rgba(103, 200, 74, 0.2);
          box-shadow: 0 0 25px rgba(103, 200, 74, 0.22);
          animation: evc-play 3s ease-in-out infinite;
        }

        .evc-header-visual-label {
          position: absolute;
          bottom: 13px;
          left: 15px;
          color: #c4d6e9;
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 0.1em;
        }

        .evc-visual-duration {
          position: absolute;
          top: 13px;
          right: 14px;
          color: #9cb8d2;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.04em;
        }

        @keyframes evc-orbit {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes evc-play {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.08);
          }
        }

        /* Storyboard column headings */

        .evc-list-heading {
          display: grid;
          grid-template-columns: 80px minmax(0, 1.05fr) minmax(0, 1fr);
          gap: 1.5rem;
          padding: 0 1.5rem 1rem;
          border-bottom: 1px solid #dfe7ef;
          color: var(--text-muted, #718096);
          font-size: 0.69rem;
          font-weight: 800;
          line-height: 1;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        /* Editorial rows */

        .evc-row {
          position: relative;
          display: grid;
          grid-template-columns: 80px minmax(0, 1.05fr) minmax(0, 1fr);
          gap: 1.5rem;
          padding: 1.65rem 1.5rem;
          border-bottom: 1px solid #e8edf2;
          transition: background 0.25s ease, padding 0.25s ease;
        }

        .evc-row::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 3px;
          height: 0;
          background: var(--evc-accent);
          transition: height 0.3s ease;
        }

        .evc-row:hover {
          background: #f8fafc;
          padding-left: 1.8rem;
        }

        .evc-row:hover::before {
          height: 100%;
        }

        .evc-number-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
        }

        .evc-number {
          color: #dce5ed;
          font-family: var(--font-display, 'Outfit', 'Plus Jakarta Sans', sans-serif);
          font-size: 2.45rem;
          font-weight: 800;
          line-height: 1;
          letter-spacing: -0.07em;
          transition: color 0.25s ease;
        }

        .evc-row:hover .evc-number {
          color: var(--evc-accent);
        }

        .evc-icon {
          width: 37px;
          height: 37px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(0, 18, 56, 0.07);
          border-radius: 10px;
          color: var(--evc-accent);
          background: rgba(0, 18, 56, 0.035);
        }

        .evc-story-content {
          min-width: 0;
        }

        .evc-type {
          display: block;
          margin-bottom: 0.55rem;
          color: #8796a8;
          font-size: 0.72rem;
          font-weight: 800;
          line-height: 1;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .evc-title {
          margin: 0 0 0.65rem;
          color: var(--brand-navy-950, #000c22);
          font-family: var(--font-heading, 'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif);
          font-size: clamp(1.25rem, 2vw, 1.5rem);
          font-weight: 700;
          line-height: 1.3;
          letter-spacing: -0.01em;
        }

        .evc-description {
          max-width: 460px;
          margin: 0;
          color: var(--text-secondary, #526176);
          font-size: 0.93rem;
          font-weight: 400;
          line-height: 1.7;
        }

        /* Deliverables */

        .evc-deliverables {
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-width: 0;
        }

        .evc-deliverables-heading {
          margin-bottom: 0.8rem;
          color: var(--text-muted, #718096);
          font-size: 0.69rem;
          font-weight: 800;
          line-height: 1;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .evc-deliverable-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.65rem 1.1rem;
          padding: 0;
          margin: 0;
          list-style: none;
        }

        .evc-deliverable {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          min-width: 0;
          color: var(--brand-navy-950, #001238);
          font-size: 0.825rem;
          font-weight: 600;
          line-height: 1.4;
        }

        .evc-deliverable svg {
          flex-shrink: 0;
          margin-top: 2px;
          color: #3E8F2A;
        }

        /* Milestone */

        .evc-milestone {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          width: fit-content;
          max-width: 100%;
          margin-top: 1rem;
          padding: 0.42rem 0.7rem;
          border: 1px solid rgba(103, 200, 74, 0.2);
          border-radius: 5px;
          color: #315f29;
          background: #f0f8ec;
          font-size: 0.76rem;
          font-weight: 700;
          line-height: 1.2;
        }

        .evc-milestone-dot {
          width: 6px;
          height: 6px;
          flex: 0 0 6px;
          border-radius: 50%;
          background: var(--evc-accent);
        }

        /* Footer CTA */

        .evc-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          margin-top: 2rem;
          padding: 1.5rem 1.6rem;
          border-radius: 12px;
          background: #001238;
          color: #ffffff;
        }

        .evc-footer-copy {
          display: flex;
          align-items: center;
          gap: 13px;
          min-width: 0;
        }

        .evc-footer-mark {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          flex: 0 0 38px;
          border-radius: 10px;
          background: rgba(103, 200, 74, 0.15);
          color: #83db67;
        }

        .evc-footer-title {
          margin: 0 0 3px;
          color: #ffffff;
          font-family: var(--font-heading, 'Plus Jakarta Sans', 'Inter', sans-serif);
          font-size: 0.95rem;
          font-weight: 700;
          line-height: 1.3;
        }

        .evc-footer-text {
          margin: 0;
          color: #afc0d5;
          font-size: 0.82rem;
          line-height: 1.5;
        }

        .evc-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          flex-shrink: 0;
          min-height: 44px;
          padding: 0 1.5rem;
          border: 0;
          border-radius: 9999px;
          background: var(--brand-primary, #3E8F2A);
          color: #ffffff;
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-size: 15.2px;
          font-weight: 700;
          line-height: 1;
          letter-spacing: 0.01em;
          cursor: pointer;
          transition: background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
          box-shadow: 0 4px 14px rgba(62, 143, 42, 0.35);
        }

        .evc-cta:hover {
          background: var(--brand-accent, #49A429);
          color: #ffffff;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(62, 143, 42, 0.45);
        }

        .evc-cta:focus-visible {
          outline: 3px solid #00D2D4;
          outline-offset: 4px;
        }

        /* Tablet */

        @media (max-width: 1024px) {
          .evc-list-heading {
            grid-template-columns: 64px minmax(0, 1fr) minmax(0, 1fr);
            gap: 1.1rem;
          }

          .evc-row {
            grid-template-columns: 64px minmax(0, 1fr) minmax(0, 1fr);
            gap: 1.1rem;
            padding: 1.5rem 1rem;
          }

          .evc-row:hover {
            padding-left: 1.3rem;
          }

          .evc-deliverable-list {
            grid-template-columns: 1fr;
            gap: 0.55rem;
          }
        }

        @media (max-width: 820px) {
          .evc-header-visual {
            flex-basis: 170px;
          }

          .evc-list-heading {
            grid-template-columns: 55px minmax(0, 1fr) minmax(0, 1fr);
            gap: 0.9rem;
            padding-right: 0.75rem;
            padding-left: 0.75rem;
          }

          .evc-row {
            grid-template-columns: 55px minmax(0, 1fr) minmax(0, 1fr);
            gap: 0.9rem;
            padding-right: 0.75rem;
            padding-left: 0.75rem;
          }

          .evc-row:hover {
            padding-left: 1rem;
          }

          .evc-number {
            font-size: 2rem;
          }
        }

        /* Mobile */

        @media (max-width: 700px) {
          .evc-section {
            padding-right: 1.1rem;
            padding-left: 1.1rem;
          }

          .evc-header {
            align-items: flex-start;
            margin-bottom: 2.3rem;
          }

          .evc-header-visual {
            flex-basis: 120px;
            height: 100px;
          }

          .evc-list-heading {
            display: none;
          }

          .evc-row {
            grid-template-columns: 52px minmax(0, 1fr);
            gap: 0.9rem;
            padding: 1.5rem 0.5rem;
          }

          .evc-row:hover {
            padding-left: 0.75rem;
          }

          .evc-number {
            font-size: 2rem;
          }

          .evc-icon {
            width: 34px;
            height: 34px;
          }

          .evc-deliverables {
            grid-column: 2;
            padding-top: 0.3rem;
          }

          .evc-deliverable-list {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .evc-footer {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (max-width: 480px) {
          .evc-header {
            flex-direction: column;
            gap: 1.3rem;
          }

          .evc-header-visual {
            width: 100%;
            height: 90px;
            flex-basis: auto;
          }

          .evc-deliverable-list {
            grid-template-columns: 1fr;
          }

          .evc-title {
            font-size: 1.25rem;
          }

          .evc-description {
            font-size: 0.89rem;
          }

          .evc-milestone {
            align-items: flex-start;
          }

          .evc-footer {
            padding: 1.2rem;
          }

          .evc-cta {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .evc-section *,
          .evc-section *::before,
          .evc-section *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div className="evc-container">
        {/* Section heading */}

        <div className="evc-header">
          <div className="evc-header-content">
            <div className="evc-eyebrow">
              <Layers size={14} aria-hidden="true" />
              <span>PRACTICE CAPABILITIES</span>
            </div>

            <h2 className="evc-heading">
              Explainer videos for every message
            </h2>

            <p className="evc-intro">
              The right story helps audiences understand what matters, why it
              matters, and what to do next.
            </p>
          </div>

          {/* Decorative motion visual */}

          <div className="evc-header-visual" aria-hidden="true">
            <div className="evc-header-play">
              <Play size={17} fill="currentColor" />
            </div>

            <span className="evc-header-visual-label">
              STORY IN MOTION
            </span>
          </div>
        </div>

        {/* Editorial storyboard column headings */}

        <div className="evc-list-heading" aria-hidden="true">
          <span>Sequence</span>
          <span>Video format</span>
          <span>Production deliverables</span>
        </div>

        {/* Capability rows */}

        <div className="evc-offerings">
          {offerings.map((offering) => {
            const Icon = offering.icon;

            return (
              <article
                className="evc-row"
                key={offering.number}
                style={
                  {
                    '--evc-accent': offering.accent,
                  } as React.CSSProperties
                }
              >
                <div className="evc-number-column" aria-hidden="true">
                  <span className="evc-number">
                    {offering.number}
                  </span>

                  <span className="evc-icon">
                    <Icon size={19} strokeWidth={1.8} />
                  </span>
                </div>

                <div className="evc-story-content">
                  <span className="evc-type">
                    {offering.type}
                  </span>

                  <h3 className="evc-title">
                    {offering.title}
                  </h3>

                  <p className="evc-description">
                    {offering.desc}
                  </p>

                  <div className="evc-milestone">
                    <span className="evc-milestone-dot" aria-hidden="true" />
                    <span>{offering.milestone}</span>
                  </div>
                </div>

                <div className="evc-deliverables">
                  <div className="evc-deliverables-heading">
                    Key deliverables
                  </div>

                  <ul className="evc-deliverable-list">
                    {offering.deliverables.map((item) => (
                      <li className="evc-deliverable" key={item}>
                        <CheckCircle2
                          size={15}
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Optional project CTA */}

        {onStartProject && (
          <div className="evc-footer">
            <div className="evc-footer-copy">
              <div className="evc-footer-mark" aria-hidden="true">
                <Clapperboard size={20} />
              </div>

              <div>
                <h3 className="evc-footer-title">
                  Have a story worth explaining?
                </h3>

                <p className="evc-footer-text">
                  Let's turn complex ideas into clear visual experiences.
                </p>
              </div>
            </div>

            <button
              type="button"
              className="evc-cta"
              onClick={onStartProject}
            >
              Start a project
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ExplainerVideosCapabilities;