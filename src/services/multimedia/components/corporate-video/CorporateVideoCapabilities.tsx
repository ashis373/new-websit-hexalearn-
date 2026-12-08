
import React from 'react';
import { Layers, CheckCircle2 } from 'lucide-react';

interface CorporateVideoCapabilitiesProps {
  onStartProject?: () => void;
}

export const CorporateVideoCapabilities: React.FC<CorporateVideoCapabilitiesProps> = () => {
  const offerings = [
    {
      title: "Corporate profile videos",
      desc: "Cinematic company overview videos presenting your mission, global scale, capabilities, and values.",
      deliverables: [
        "Main corporate brand film",
        "Website hero video loops",
        "Shortened investor summary cuts"
      ],
      milestone: "Corporate narrative & storyboard approval"
    },
    {
      title: "Leadership & executive videos",
      desc: "Executive keynotes, strategic town hall messages, and CEO communications filmed with multi-camera authority.",
      deliverables: [
        "4K executive interviews",
        "Teleprompter-assisted speeches",
        "B-roll workplace footage integration"
      ],
      milestone: "Executive filming & message approval"
    },
    {
      title: "Product & service videos",
      desc: "Demonstrate physical products, digital software, and service solutions with compelling real-world customer stories.",
      deliverables: [
        "Client testimonial case studies",
        "Product capability walkthroughs",
        "Sales enablement video assets"
      ],
      milestone: "Customer testimonial edit sign-off"
    },
    {
      title: "Employee communication videos",
      desc: "Support corporate announcements, company restructuring, HR policies, and new employee onboarding programs.",
      deliverables: [
        "Onboarding welcome videos",
        "Internal transformation briefings",
        "Company policy visual summaries"
      ],
      milestone: "Internal communications review sign-off"
    },
    {
      title: "Event & culture videos",
      desc: "Capture international business conferences, corporate culture milestones, awards, and employee celebrations.",
      deliverables: [
        "Event highlight sizzle reels",
        "Recruitment culture films",
        "Social media recap videos"
      ],
      milestone: "Event recap delivery approval"
    }
  ];

  return (
    <section className="corporate-capabilities" id="section-capabilities">
      <style>{`
        .corporate-capabilities {
          padding: clamp(3.5rem, 5.5vw, 5rem) 1.5rem;
          background: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
          font-family: var(--font-sans, 'Inter', sans-serif);
        }

        .corporate-capabilities *,
        .corporate-capabilities *::before,
        .corporate-capabilities *::after {
          box-sizing: border-box;
        }

        .corporate-capabilities__container {
          max-width: var(--container-wide, 1440px);
          margin: 0 auto;
        }

        .corporate-capabilities__header {
          max-width: 820px;
          margin: 0 auto 3rem;
          text-align: center;
        }

        .corporate-capabilities__badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          margin: 0 auto .85rem;
        }

        .corporate-capabilities__header h2 {
          margin: 0 auto .85rem;
          color: var(--brand-navy-950, #001238);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -.025em;
        }

        .corporate-capabilities__header p {
          max-width: 780px;
          margin: 0 auto;
          color: var(--text-secondary, #334155);
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
        }

        .corporate-capabilities__list {
          border-top: 1px solid #dbe3ec;
        }

        .corporate-capability {
          position: relative;
          display: grid;
          grid-template-columns: 90px minmax(min(100%, 220px), 1.05fr) minmax(min(100%, 280px), 1fr);
          gap: clamp(1.5rem, 3vw, 3.5rem);
          padding: 2rem 1.25rem;
          border-bottom: 1px solid #dbe3ec;
          transition: background .25s ease, padding .25s ease;
        }

        .corporate-capability:hover {
          padding-left: 1.6rem;
          padding-right: 1.6rem;
          background: #fff;
        }

        .corporate-capability__index {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: .7rem;
          padding-top: .15rem;
        }

        .corporate-capability__number {
          color: #3E8F2A;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 2rem;
          font-weight: 800;
          line-height: 1;
          letter-spacing: -.06em;
        }

        .corporate-capability__index-line {
          width: 34px;
          height: 2px;
          background: linear-gradient(90deg, #67C84A, #00D2D4);
        }

        .corporate-capability__main h3 {
          margin: 0 0 .65rem;
          color: var(--brand-navy-950, #001238);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(1.25rem, 2vw, 1.5rem);
          font-weight: 800;
          line-height: 1.3;
          letter-spacing: -.01em;
        }

        .corporate-capability__main p {
          margin: 0;
          color: #475569;
          font-size: .95rem;
          line-height: 1.7;
        }

        .corporate-capability__deliverables {
          min-width: 0;
          padding-left: clamp(1rem, 2vw, 2rem);
          border-left: 1px solid #e2e8f0;
        }

        .corporate-capability__deliverables-heading {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: .9rem;
          color: #64748b;
          font-size: .69rem;
          font-weight: 800;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .corporate-capability__deliverables-heading::before {
          width: 7px;
          height: 7px;
          border-radius: 2px;
          background: #67C84A;
          content: "";
        }

        .corporate-capability__deliverables ul {
          display: flex;
          flex-direction: column;
          gap: .65rem;
          padding: 0;
          margin: 0;
          list-style: none;
        }

        .corporate-capability__deliverables li {
          display: flex;
          align-items: flex-start;
          gap: .5rem;
          color: #334155;
          font-size: .825rem;
          font-weight: 600;
          line-height: 1.5;
        }

        .corporate-capability__deliverables li svg {
          flex: 0 0 14px;
          margin-top: 2px;
          color: #3E8F2A;
        }

        .corporate-capability__milestone {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 7px;
          margin-top: 1.1rem;
          padding-top: .85rem;
          border-top: 1px dashed #dbe3ec;
          color: #64748b;
          font-size: .76rem;
          font-weight: 700;
          line-height: 1.5;
        }

        .corporate-capability__milestone svg {
          flex-shrink: 0;
          color: #3E8F2A;
        }

        @media (min-width: 1100px) {
          .corporate-capability__main {
            max-width: 410px;
          }
        }

        @media (max-width: 900px) {
          .corporate-capability {
            grid-template-columns: 65px minmax(0, 1fr);
            gap: 1.25rem;
          }

          .corporate-capability__deliverables {
            grid-column: 2;
            padding-left: 0;
            border-left: 0;
            padding-top: 1.15rem;
            border-top: 1px solid #e2e8f0;
          }
        }

        @media (max-width: 560px) {
          .corporate-capabilities {
            padding: 3.5rem 1rem;
          }

          .corporate-capabilities__header {
            margin-bottom: 2.2rem;
            text-align: left;
          }

          .corporate-capabilities__badge {
            margin-left: 0;
          }

          .corporate-capabilities__header h2,
          .corporate-capabilities__header p {
            margin-left: 0;
          }

          .corporate-capability {
            grid-template-columns: 42px minmax(0, 1fr);
            gap: .85rem;
            padding: 1.6rem .35rem;
          }

          .corporate-capability:hover {
            padding-left: .6rem;
            padding-right: .6rem;
          }

          .corporate-capability__number {
            font-size: 1.55rem;
          }

          .corporate-capability__index-line {
            width: 25px;
          }

          .corporate-capability__main h3 {
            font-size: 1.2rem;
          }

          .corporate-capability__main p {
            font-size: .9rem;
          }

          .corporate-capability__deliverables ul {
            grid-template-columns: 1fr;
            gap: .65rem;
          }

          .corporate-capability__deliverables {
            grid-column: 2;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .corporate-capability {
            transition: none;
          }
        }
      `}</style>

      <div className="corporate-capabilities__container">
        <header className="corporate-capabilities__header">
          <div className="badge-pill corporate-capabilities__badge">
            <Layers size={14} color="var(--brand-blue-600, #004593)" />
            <span>PRACTICE CAPABILITIES</span>
          </div>

          <h2>Video content for business communication</h2>

          <p>
            Corporate video makes business messages more personal, accessible, and engaging across internal and external communication channels.
          </p>
        </header>

        <div className="corporate-capabilities__list">
          {offerings.map((offering, idx) => (
            <article className="corporate-capability" key={offering.title}>
              <div className="corporate-capability__index">
                <span className="corporate-capability__number">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="corporate-capability__index-line" />
              </div>

              <div className="corporate-capability__main">
                <h3>{offering.title}</h3>
                <p>{offering.desc}</p>
              </div>

              <div className="corporate-capability__deliverables">
                <div className="corporate-capability__deliverables-heading">
                  CORE DELIVERABLES:
                </div>

                <ul>
                  {offering.deliverables.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={14} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="corporate-capability__milestone">
                  <CheckCircle2 size={14} />
                  <span>{offering.milestone}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
