
import React from 'react';
import {
  Search,
  Briefcase,
  ShoppingBag,
  Users2,
  LayoutTemplate,
  Sliders,
  Target,
  ArrowUpRight,
  Check
} from 'lucide-react';

interface PaidSearchCapabilitiesProps {
  onStartProject?: () => void;
}

export const PaidSearchCapabilities: React.FC<PaidSearchCapabilitiesProps> = ({
  onStartProject
}) => {
  const capabilities = [
    {
      title: 'Paid search campaigns',
      description: 'Build campaigns around relevant search intent and business offerings.',
      deliverables: [
        'High-intent commercial keyword structure',
        'Single-keyword ad groups (SKAGs) & thematic tiers',
        'Negative keyword lists to prevent spend wastage',
        'Dynamic search ads & responsive search ads'
      ],
      iconBg: '#eff6ff',
      iconColor: '#0284c7',
      iconBorder: '#bfdbfe',
      icon: Search,
      chip: 'Google & Bing Ads'
    },
    {
      title: 'B2B lead generation',
      description: 'Reach decision-makers and business audiences with focused campaign strategies.',
      deliverables: [
        'LinkedIn sponsored content & message ads',
        'Account-based marketing (ABM) audience lists',
        'Job title, company size, & seniority targeting',
        'Lead gen forms with CRM routing integration'
      ],
      iconBg: '#f0fdf4',
      iconColor: '#3E8F2A',
      iconBorder: '#bbf7d0',
      icon: Briefcase,
      chip: 'B2B Acquisition'
    },
    {
      title: 'B2C acquisition campaigns',
      description: 'Support customer acquisition through targeted promotional campaigns.',
      deliverables: [
        'Multi-channel social advertising (Meta, YouTube, & Display)',
        'Shopping feed optimization & catalog ads',
        'Lookalike & in-market interest targeting',
        'Seasonal promotional campaigns & flash sale workflows'
      ],
      iconBg: '#fef3c7',
      iconColor: '#d97706',
      iconBorder: '#fde68a',
      icon: ShoppingBag,
      chip: 'Customer Acquisition'
    },
    {
      title: 'Campaign & audience strategy',
      description: 'Define audience segments, targeting approaches, and campaign objectives.',
      deliverables: [
        'Full-funnel audience tiering (Top/Mid/Bottom)',
        'First-party customer match list segmentation',
        'Competitor conquesting search campaigns',
        'Multi-touch conversion attribution models'
      ],
      iconBg: '#eff6ff',
      iconColor: '#0284c7',
      iconBorder: '#bfdbfe',
      icon: Users2,
      chip: 'Audience Targeting'
    },
    {
      title: 'Landing page alignment',
      description: 'Connect advertising messages with relevant landing page experiences.',
      deliverables: [
        '1:1 ad-to-landing-page copy continuity testing',
        'Message match & quality score optimization',
        'Lightweight landing page variant creation',
        'Frictionless lead form UX and tracking tags'
      ],
      iconBg: '#f0fdf4',
      iconColor: '#3E8F2A',
      iconBorder: '#bbf7d0',
      icon: LayoutTemplate,
      chip: 'Quality Score'
    },
    {
      title: 'Budget & bid optimization',
      description: 'Evaluate campaign performance and optimize spend based on agreed goals.',
      deliverables: [
        'Smart bidding (target CPA, target ROAS, max conversions)',
        'Dayparting, device, & geographical bid adjustments',
        'Real-time pacing monitors to prevent budget exhaustion',
        'Weekly search query reports & budget reallocation'
      ],
      iconBg: '#fef3c7',
      iconColor: '#d97706',
      iconBorder: '#fde68a',
      icon: Sliders,
      chip: 'ROAS Management'
    }
  ];

  return (
    <section id="section-capabilities" className="paid-capabilities">
      <style>{`
        .paid-capabilities {
          background: #ffffff;
          padding: clamp(3.5rem, 5.5vw, 5rem) 0;
          position: relative;
          overflow: hidden;
        }

        .paid-capabilities *,
        .paid-capabilities *::before,
        .paid-capabilities *::after {
          box-sizing: border-box;
        }

        .paid-capabilities .pc-container {
          width: 100%;
          max-width: var(--container-wide, 1440px);
          margin: 0 auto;
          padding: 0 1.5rem;
        }

        /* Heading */

        .paid-capabilities .pc-heading {
          max-width: 820px;
          margin: 0 auto clamp(3rem, 5vw, 4rem);
          text-align: center;
        }

        .paid-capabilities .pc-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: .45rem;
          padding: .35rem .9rem;
          border-radius: 9999px;
          background: rgba(0, 69, 147, .08);
          border: 1px solid rgba(0, 69, 147, .15);
          color: #3E8F2A;
          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: .75rem;
          font-weight: 700;
          letter-spacing: .06em;
          text-transform: uppercase;
          margin-bottom: 1rem;
        }

        .paid-capabilities .pc-heading h2 {
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -.025em;
          color: #001238;
          margin: 0 0 1rem;
        }

        .paid-capabilities .pc-heading p {
          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
          color: #475569;
          margin: 0;
        }

        /* Editorial layout */

        .paid-capabilities .pc-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          column-gap: clamp(2rem, 5vw, 5rem);
          row-gap: 0;
        }

        .paid-capabilities .pc-item {
          position: relative;
          min-width: 0;
          padding: 2rem 0 2.1rem;
          border-top: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          transition: border-color .3s ease;
        }

        .paid-capabilities .pc-item:nth-last-child(-n+2) {
          border-bottom: 1px solid #e2e8f0;
        }

        .paid-capabilities .pc-item::before {
          content: "";
          position: absolute;
          top: -1px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #3E8F2A, #67C84A);
          transition: width .35s ease;
        }

        .paid-capabilities .pc-item:hover::before {
          width: 100%;
        }

        .paid-capabilities .pc-item-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          margin-bottom: 1.3rem;
        }

        .paid-capabilities .pc-item-index {
          color: #cbd5e1;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: .85rem;
          font-weight: 800;
          letter-spacing: .04em;
          transition: color .3s ease;
        }

        .paid-capabilities .pc-item:hover .pc-item-index {
          color: #3E8F2A;
        }

        .paid-capabilities .pc-icon {
          width: 46px;
          height: 46px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          transition: transform .3s ease;
        }

        .paid-capabilities .pc-item:hover .pc-icon {
          transform: translateY(-3px);
        }

        .paid-capabilities .pc-title-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          margin-bottom: .65rem;
        }

        .paid-capabilities .pc-title-row h3 {
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(1.25rem, 2vw, 1.5rem);
          font-weight: 700;
          color: #001238;
          line-height: 1.3;
          margin: 0;
        }

        .paid-capabilities .pc-chip {
          flex-shrink: 0;
          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: .68rem;
          font-weight: 700;
          color: #0f172a;
          background: #f1f5f9;
          padding: .3rem .7rem;
          border-radius: 9999px;
          letter-spacing: .035em;
          white-space: nowrap;
        }

        .paid-capabilities .pc-description {
          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: .95rem;
          color: #64748b;
          line-height: 1.6;
          margin: 0 0 1.5rem;
        }

        /* Deliverables */

        .paid-capabilities .pc-deliverables {
          padding-top: 1.1rem;
          border-top: 1px solid #f1f5f9;
          margin-top: auto;
        }

        .paid-capabilities .pc-deliverable-label {
          display: flex;
          align-items: center;
          gap: .5rem;
          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: .72rem;
          font-weight: 800;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: .08em;
          margin-bottom: .9rem;
        }

        .paid-capabilities .pc-deliverable-label::after {
          content: "";
          height: 1px;
          flex: 1;
          background: #f1f5f9;
        }

        .paid-capabilities .pc-deliverable-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          column-gap: 1.25rem;
          row-gap: .75rem;
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .paid-capabilities .pc-deliverable-list li {
          display: flex;
          align-items: flex-start;
          gap: .5rem;
          min-width: 0;
          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: .84rem;
          color: #334155;
          line-height: 1.5;
        }

        .paid-capabilities .pc-check {
          width: 17px;
          height: 17px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 1px;
          border-radius: 50%;
          color: #3E8F2A;
          background: #f0fdf4;
        }

        .paid-capabilities .pc-item:hover .pc-check {
          background: #e8f7e3;
        }

        /* Bottom visual detail */

        .paid-capabilities .pc-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: .7rem;
          margin-top: 2.5rem;
          color: #64748b;
          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: .72rem;
          font-weight: 700;
          letter-spacing: .1em;
          text-transform: uppercase;
        }

        .paid-capabilities .pc-footer-line {
          width: 35px;
          height: 1px;
          background: linear-gradient(90deg, transparent, #67C84A);
        }

        .paid-capabilities .pc-footer-line:last-child {
          transform: rotate(180deg);
        }

        .paid-capabilities .pc-footer svg {
          color: #3E8F2A;
        }

        /* Tablet */

        @media (max-width: 900px) {
          .paid-capabilities .pc-grid {
            column-gap: 2rem;
          }

          .paid-capabilities .pc-title-row {
            align-items: flex-start;
            flex-direction: column;
            gap: .6rem;
          }

          .paid-capabilities .pc-deliverable-list {
            grid-template-columns: 1fr;
            row-gap: .65rem;
          }
        }

        /* Mobile */

        @media (max-width: 640px) {
          .paid-capabilities {
            padding: 3.5rem 0;
          }

          .paid-capabilities .pc-container {
            padding: 0 1.25rem;
          }

          .paid-capabilities .pc-heading {
            text-align: left;
            margin-bottom: 2.5rem;
          }

          .paid-capabilities .pc-grid {
            grid-template-columns: 1fr;
          }

          .paid-capabilities .pc-item,
          .paid-capabilities .pc-item:nth-last-child(-n+2) {
            padding: 1.7rem 0;
            border-bottom: 1px solid #e2e8f0;
          }

          .paid-capabilities .pc-item:last-child {
            border-bottom: 0;
          }

          .paid-capabilities .pc-title-row {
            flex-direction: row;
            align-items: center;
            flex-wrap: wrap;
          }

          .paid-capabilities .pc-title-row h3 {
            font-size: 1.3rem;
          }

          .paid-capabilities .pc-deliverable-list {
            grid-template-columns: 1fr;
          }

          .paid-capabilities .pc-footer {
            margin-top: 1.5rem;
            font-size: .65rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .paid-capabilities *,
          .paid-capabilities *::before,
          .paid-capabilities *::after {
            transition: none !important;
            animation: none !important;
          }
        }
      `}</style>

      <div className="pc-container">

        {/* Section heading */}
        <div className="pc-heading">
          <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
            <Target size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>PAID MEDIA CAPABILITIES</span>
          </div>

          <h2>
            Connect with high-intent buyers via paid search precision
          </h2>

          <p>
            Successful paid campaigns combine audience understanding,
            relevant messaging, effective targeting, and continuous
            performance analysis.
          </p>
        </div>

        {/* Capability editorial grid */}
        <div className="pc-grid">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon;

            return (
              <article className="pc-item" key={capability.title}>

                <div className="pc-item-top">
                  <span className="pc-item-index">
                    0{index + 1}/06
                  </span>

                  <div
                    className="pc-icon"
                    style={{
                      backgroundColor: capability.iconBg,
                      border: `1px solid ${capability.iconBorder}`
                    }}
                  >
                    <Icon
                      size={23}
                      color={capability.iconColor}
                      strokeWidth={1.8}
                    />
                  </div>
                </div>

                <div className="pc-title-row">
                  <h3>{capability.title}</h3>
                  <span className="pc-chip">{capability.chip}</span>
                </div>

                <p className="pc-description">
                  {capability.description}
                </p>

                <div className="pc-deliverables">
                  <div className="pc-deliverable-label">
                    CORE DELIVERABLES
                  </div>

                  <ul className="pc-deliverable-list">
                    {capability.deliverables.map((deliverable, itemIndex) => (
                      <li key={itemIndex}>
                        <span className="pc-check">
                          <Check size={11} strokeWidth={2.5} />
                        </span>
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </article>
            );
          })}
        </div>

        <div className="pc-footer">
          <span className="pc-footer-line" />
          <ArrowUpRight size={14} />
          <span>From audience targeting to measurable results</span>
          <span className="pc-footer-line" />
        </div>

      </div>
    </section>
  );
};
