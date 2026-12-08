
import React from 'react';
import {
  Layers,
  CheckCircle2,
  Palette,
  Type,
  BookOpen,
  Monitor,
  Megaphone
} from 'lucide-react';

interface BrandIdentityCapabilitiesProps {
  onStartProject?: () => void;
}

const offerings = [
  {
    title: 'Logo & identity design',
    desc: 'Create or refine the core visual elements of your brand, establishing strong recognition and modern relevance.',
    deliverables: [
      'Primary & secondary logo marks',
      'Monochrome & responsive logo lockups',
      'Favicons & app icons'
    ],
    milestone: 'Core identity symbol & wordmark approval',
    icon: Palette
  },
  {
    title: 'Color & typography systems',
    desc: 'Establish consistent, accessible visual rules for communication across digital and physical mediums.',
    deliverables: [
      'Color palettes with WCAG, ADA, and 508 compliance',
      'Web & desktop typography pairings',
      'CSS design token sheets'
    ],
    milestone: 'Color hierarchy & accessibility verification',
    icon: Palette
  },
  {
    title: 'Brand guidelines',
    desc: 'Document practical standards and usage rules for brand application across global teams.',
    deliverables: [
      'Comprehensive brand guidelines PDF',
      'Interactive online design manual',
      'Do-and-don\'t usage matrices'
    ],
    milestone: 'Brand standards documentation sign-off',
    icon: BookOpen
  },
  {
    title: 'Digital brand assets',
    desc: 'Develop graphics for websites, marketing campaigns, leadership presentations, and social media channels.',
    deliverables: [
      'Social media branding kit',
      'Email newsletter templates',
      'Digital banner system'
    ],
    milestone: 'Digital asset suite validation',
    icon: Monitor
  },
  {
    title: 'Campaign creative',
    desc: 'Extend your identity into multi-format marketing initiatives, business communications, and recruitment drives.',
    deliverables: [
      'Campaign concept boards',
      'Event & exhibition visuals',
      'Recruitment branding collateral'
    ],
    milestone: 'Campaign launch readiness sign-off',
    icon: Megaphone
  }
];

const BrandIdentityArtwork: React.FC = () => (
  <div className="bi-artwork">
    <div className="bi-artwork-top" style={{ justifyContent: 'flex-end' }}>
      <span className="bi-artwork-status">
        <span /> DESIGN PREVIEW
      </span>
    </div>

    <div className="bi-artwork-canvas">
      <div className="bi-artwork-grid" />

      <div className="bi-brand-sheet">
        <div className="bi-sheet-header">
          <span>PRIMARY IDENTITY</span>
          <span>01 / 04</span>
        </div>

        <div className="bi-logo-stage">
          <svg viewBox="0 0 280 170" role="img" aria-label="Abstract brand identity mark illustration">
            <defs>
              <linearGradient id="bi-mark-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#67C84A" />
                <stop offset="100%" stopColor="#00D2D4" />
              </linearGradient>
            </defs>
            <path
              d="M140 18 L218 62 L218 110 L140 154 L62 110 L62 62 Z"
              fill="none"
              stroke="#dbe5ee"
              strokeWidth="1.5"
            />
            <path
              d="M140 35 L201 70 L201 105 L140 140 L79 105 L79 70 Z"
              fill="none"
              stroke="#e7edf2"
              strokeWidth="1"
            />
            <path
              d="M140 48 L184 73 L184 98 L140 123 L96 98 L96 73 Z"
              fill="url(#bi-mark-gradient)"
            />
            <path
              d="M140 63 L168 79 L168 94 L140 110 L112 94 L112 79 Z"
              fill="#001238"
            />
            <path
              d="M140 70 L156 79 L156 92 L140 101 L124 92 L124 79 Z"
              fill="#ffffff"
            />
            <circle cx="140" cy="85" r="5" fill="#67C84A" />
          </svg>

          <div className="bi-brand-name">
            <strong>YOUR BRAND</strong>
            <span>IDENTITY IN EVERY DETAIL</span>
          </div>
        </div>

        <div className="bi-sheet-footer">
          <span>MARK CONSTRUCTION</span>
          <span>VECTOR / RGB</span>
        </div>
      </div>

      <div className="bi-floating-palette">
        <span className="bi-floating-title">COLOR LANGUAGE</span>
        <div className="bi-swatches">
          <i style={{ background: '#001238' }} />
          <i style={{ background: '#67C84A' }} />
          <i style={{ background: '#00D2D4' }} />
          <i style={{ background: '#E8EEF3' }} />
        </div>
        <span className="bi-palette-caption">Core brand palette</span>
      </div>

      <div className="bi-floating-type">
        <span className="bi-floating-title">TYPOGRAPHY</span>
        <strong>Aa</strong>
        <span>Heading / Body / UI</span>
      </div>

      <div className="bi-orbit bi-orbit-one" />
      <div className="bi-orbit bi-orbit-two" />
      <div className="bi-artwork-glow" />
    </div>

    <div className="bi-artwork-bottom">
      <div>
        <span className="bi-bottom-kicker">THE BRAND FOUNDATION</span>
        <strong>One identity. Every touchpoint.</strong>
      </div>
      <div className="bi-bottom-mark">
        <Layers size={19} />
      </div>
    </div>
  </div>
);

export const BrandIdentityCapabilities: React.FC<BrandIdentityCapabilitiesProps> = ({
  onStartProject
}) => {
  const featured = offerings[0];
  const remaining = offerings.slice(1);

  return (
    <section id="section-capabilities" className="bi-section">
      <style>{`
        .bi-section {
          padding: clamp(3.5rem, 5.5vw, 5rem) 1.5rem;
          background: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
          overflow: hidden;
          font-family: var(--font-sans, 'Inter', sans-serif);
        }

        .bi-container {
          max-width: var(--container-wide, 1440px);
          margin: 0 auto;
        }

        .bi-header {
          max-width: 820px;
          margin: 0 auto clamp(2.5rem, 3.5vw, 3.25rem);
          text-align: center;
        }

        .bi-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.5rem 0.85rem;
          margin-bottom: 1rem;
          border: 1px solid rgba(62, 143, 42, 0.18);
          border-radius: 999px;
          background: rgba(103, 200, 74, 0.09);
          color: #3e8f2a;
          font-size: 0.8rem;
          line-height: 1.2;
          font-weight: 800;
          letter-spacing: 0.06em;
        }

        .bi-header h2 {
          margin: 0 auto 0.85rem;
          color: var(--brand-navy-950, #000c22);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          line-height: 1.18;
          font-weight: 800;
          letter-spacing: -0.025em;
        }

        .bi-header p {
          max-width: 780px;
          margin: 0 auto;
          color: var(--text-secondary, #334155);
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
          font-weight: 400;
        }

        .bi-layout {
          display: grid;
          grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
          gap: clamp(2rem, 4vw, 3.5rem);
          align-items: stretch;
        }

        /* Featured identity panel */
        .bi-featured {
          position: relative;
          display: flex;
          flex-direction: column;
          min-width: 0;
          padding: clamp(1.5rem, 2.6vw, 2.35rem);
          overflow: hidden;
          border-radius: 20px;
          background: #001238;
          color: #fff;
          isolation: isolate;
        }

        .bi-featured::before {
          position: absolute;
          z-index: -1;
          top: -160px;
          right: -140px;
          width: 360px;
          height: 360px;
          border: 1px solid rgba(103, 200, 74, 0.22);
          border-radius: 50%;
          box-shadow:
            0 0 0 35px rgba(103, 200, 74, 0.035),
            0 0 0 75px rgba(0, 210, 212, 0.025);
          content: '';
        }

        .bi-featured-index {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          margin-bottom: 2.1rem;
        }

        .bi-featured-index span:first-child {
          color: #8fa6c2;
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.1em;
        }

        .bi-featured-index span:last-child {
          color: #67C84A;
          font-family: var(--font-display, 'Outfit', sans-serif);
          font-size: 0.9rem;
          font-weight: 700;
        }

        .bi-featured h3 {
          max-width: 460px;
          margin: 0 0 0.8rem;
          color: #fff;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(1.5rem, 2.2vw, 1.9rem);
          font-weight: 800;
          line-height: 1.25;
          letter-spacing: -0.02em;
        }

        .bi-featured-desc {
          max-width: 490px;
          margin: 0 0 1.35rem;
          color: #b8c6d8;
          font-size: 0.95rem;
          line-height: 1.7;
        }

        .bi-featured-milestone {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          padding: 0.8rem 0.9rem;
          border: 1px solid rgba(103, 200, 74, 0.23);
          border-radius: 10px;
          background: rgba(103, 200, 74, 0.09);
          color: #d7f5cc;
          font-size: 0.76rem;
          line-height: 1.45;
          font-weight: 700;
        }

        .bi-featured-milestone svg {
          flex: 0 0 auto;
          margin-top: 1px;
          color: #67C84A;
        }

        .bi-artwork {
          position: relative;
          display: flex;
          flex: 1;
          flex-direction: column;
          min-height: 350px;
          margin-top: 1.7rem;
          padding: 1rem;
          overflow: hidden;
          border: 1px solid rgba(148, 163, 184, 0.2);
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.045);
        }

        .bi-artwork-top,
        .bi-artwork-bottom {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }

        .bi-artwork-label,
        .bi-artwork-status,
        .bi-bottom-kicker {
          font-size: 0.63rem;
          font-weight: 800;
          letter-spacing: 0.09em;
        }

        .bi-artwork-label {
          color: #9fb2c9;
        }

        .bi-artwork-status {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          color: #b9dcae;
        }

        .bi-artwork-status span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #67C84A;
          box-shadow: 0 0 10px rgba(103, 200, 74, 0.7);
        }

        .bi-artwork-canvas {
          position: relative;
          display: flex;
          flex: 1;
          align-items: center;
          justify-content: center;
          min-height: 295px;
          margin: 0.7rem 0;
        }

        .bi-artwork-grid {
          position: absolute;
          inset: 0;
          opacity: 0.35;
          background-image:
            linear-gradient(rgba(148, 163, 184, 0.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.12) 1px, transparent 1px);
          background-size: 24px 24px;
          mask-image: radial-gradient(ellipse at center, #000 20%, transparent 76%);
        }

        .bi-brand-sheet {
          position: relative;
          z-index: 2;
          width: min(65%, 225px);
          padding: 0.7rem;
          border: 1px solid #e1e8ee;
          border-radius: 8px;
          background: #fff;
          box-shadow: 0 14px 40px rgba(0, 0, 0, 0.2);
          transform: rotate(-1deg);
          animation: bi-sheet-float 6s ease-in-out infinite;
        }

        .bi-sheet-header,
        .bi-sheet-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          color: #64748b;
          font-size: 0.52rem;
          font-weight: 800;
          letter-spacing: 0.07em;
        }

        .bi-logo-stage {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 0.25rem 0 0.45rem;
        }

        .bi-logo-stage svg {
          width: 100%;
          max-width: 165px;
          height: 100px;
        }

        .bi-brand-name {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
          color: #001238;
        }

        .bi-brand-name strong {
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 0.95rem;
          font-weight: 800;
          letter-spacing: 0.08em;
        }

        .bi-brand-name span {
          color: #64748b;
          font-size: 0.48rem;
          font-weight: 700;
          letter-spacing: 0.14em;
        }

        .bi-sheet-footer {
          padding-top: 0.5rem;
          border-top: 1px solid #e8edf2;
        }

        .bi-floating-palette,
        .bi-floating-type {
          position: absolute;
          z-index: 3;
          padding: 0.55rem 0.65rem;
          border: 1px solid rgba(255, 255, 255, 0.72);
          border-radius: 9px;
          background: rgba(255, 255, 255, 0.96);
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.15);
          animation: bi-float 5s ease-in-out infinite;
        }

        .bi-floating-palette {
          right: 8px;
          bottom: 6%;
        }

        .bi-floating-type {
          top: 6%;
          left: 8px;
          animation-delay: -2s;
        }

        .bi-floating-title {
          display: block;
          margin-bottom: 0.45rem;
          color: #64748b;
          font-size: 0.48rem;
          font-weight: 800;
          letter-spacing: 0.08em;
        }

        .bi-swatches {
          display: flex;
          gap: 0.25rem;
        }

        .bi-swatches i {
          width: 19px;
          height: 19px;
          border-radius: 4px;
        }

        .bi-palette-caption,
        .bi-floating-type > span:last-child {
          display: block;
          margin-top: 0.35rem;
          color: #64748b;
          font-size: 0.53rem;
        }

        .bi-floating-type strong {
          color: #001238;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 1.65rem;
          line-height: 1;
        }

        .bi-orbit {
          position: absolute;
          z-index: 1;
          top: 50%;
          left: 50%;
          width: 270px;
          height: 150px;
          border: 1px solid rgba(0, 210, 212, 0.18);
          border-radius: 50%;
          transform: translate(-50%, -50%) rotate(-28deg);
          pointer-events: none;
        }

        .bi-orbit-two {
          width: 330px;
          height: 190px;
          border-color: rgba(103, 200, 74, 0.15);
          transform: translate(-50%, -50%) rotate(35deg);
        }

        .bi-artwork-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 180px;
          height: 180px;
          border-radius: 50%;
          background: rgba(0, 210, 212, 0.12);
          filter: blur(55px);
          transform: translate(-50%, -50%);
        }

        .bi-artwork-bottom {
          padding-top: 0.9rem;
          border-top: 1px solid rgba(148, 163, 184, 0.2);
        }

        .bi-artwork-bottom > div:first-child {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }

        .bi-bottom-kicker {
          color: #8fa6c2;
        }

        .bi-artwork-bottom strong {
          color: #fff;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 0.87rem;
          font-weight: 700;
        }

        .bi-bottom-mark {
          display: grid;
          width: 36px;
          height: 36px;
          flex: 0 0 auto;
          place-items: center;
          border: 1px solid rgba(103, 200, 74, 0.3);
          border-radius: 9px;
          color: #67C84A;
          background: rgba(103, 200, 74, 0.09);
        }

        /* Editorial capability list */
        .bi-list {
          display: flex;
          flex-direction: column;
          min-width: 0;
          border-top: 1px solid #dbe4ed;
        }

        .bi-item {
          display: grid;
          grid-template-columns: 48px minmax(0, 1fr);
          gap: 1rem;
          padding: 1.45rem 0;
          border-bottom: 1px solid #dbe4ed;
          transition: padding 0.25s ease, background 0.25s ease;
        }

        .bi-item:hover {
          padding-right: 0.75rem;
          padding-left: 0.75rem;
          background: rgba(255, 255, 255, 0.72);
        }

        .bi-item-index {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.65rem;
          padding-top: 0.15rem;
        }

        .bi-item-index > span {
          color: #3e8f2a;
          font-family: var(--font-display, 'Outfit', sans-serif);
          font-size: 0.86rem;
          font-weight: 700;
        }

        .bi-item-icon {
          display: grid;
          width: 34px;
          height: 34px;
          place-items: center;
          border: 1px solid #dce8d7;
          border-radius: 9px;
          background: #f0f8ed;
          color: #3e8f2a;
          transition: color 0.2s ease, background 0.2s ease;
        }

        .bi-item:hover .bi-item-icon {
          color: #fff;
          background: #3e8f2a;
        }

        .bi-item-content {
          min-width: 0;
        }

        .bi-item-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          margin-bottom: 0.4rem;
        }

        .bi-item h3 {
          margin: 0;
          color: #000c22;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(1.25rem, 1.7vw, 1.5rem);
          font-weight: 800;
          line-height: 1.3;
          letter-spacing: -0.01em;
        }

        .bi-item-arrow {
          flex: 0 0 auto;
          color: #94a3b8;
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .bi-item:hover .bi-item-arrow {
          color: #3e8f2a;
          transform: translate(3px, -3px);
        }

        .bi-item-desc {
          margin: 0 0 0.85rem;
          color: #475569;
          font-size: 0.9rem;
          line-height: 1.65;
        }

        .bi-deliverables-label {
          margin-bottom: 0.55rem;
          color: #64748b;
          font-size: 0.69rem;
          line-height: 1;
          font-weight: 800;
          letter-spacing: 0.08em;
        }

        .bi-deliverables {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem 1rem;
          margin: 0 0 0.9rem;
          padding: 0;
          list-style: none;
        }

        .bi-deliverables li {
          display: flex;
          align-items: flex-start;
          gap: 0.4rem;
          color: #334155;
          font-size: 0.825rem;
          line-height: 1.4;
          font-weight: 600;
        }

        .bi-deliverables li svg {
          flex: 0 0 auto;
          margin-top: 1px;
          color: #3e8f2a;
        }

        .bi-milestone {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.42rem 0.65rem;
          border-radius: 6px;
          background: #edf6e9;
          color: #286d22;
          font-size: 0.76rem;
          line-height: 1.3;
          font-weight: 700;
        }

        .bi-milestone svg {
          flex: 0 0 auto;
        }

        .bi-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          margin-top: 2.5rem;
          padding-top: 1.4rem;
          border-top: 1px solid #dbe4ed;
        }

        .bi-footer-copy {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          color: #475569;
          font-size: 0.87rem;
          line-height: 1.5;
        }

        .bi-footer-copy svg {
          flex: 0 0 auto;
          color: #3e8f2a;
        }

        .bi-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          min-height: 46px;
          padding: 0.75rem 1.25rem;
          border: 1px solid #3e8f2a;
          border-radius: 9999px;
          background: #3e8f2a;
          color: #fff;
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-size: 15.2px;
          font-weight: 700;
          letter-spacing: 0.01em;
          cursor: pointer;
          transition: background 0.2s ease, transform 0.2s ease;
        }

        .bi-cta:hover {
          background: #286d22;
          transform: translateY(-2px);
        }

        @keyframes bi-sheet-float {
          0%, 100% { transform: rotate(-4deg) translateY(0); }
          50% { transform: rotate(-2deg) translateY(-7px); }
        }

        @keyframes bi-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }

        @media (max-width: 1000px) {
          .bi-layout {
            grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
            gap: 1.75rem;
          }

          .bi-featured {
            padding: 1.5rem;
          }

          .bi-artwork {
            min-height: 320px;
          }

          .bi-floating-palette {
            right: -0.25rem;
          }

          .bi-item {
            grid-template-columns: 40px minmax(0, 1fr);
            gap: 0.75rem;
          }
        }

        @media (max-width: 760px) {
          .bi-section {
            padding-right: 1.1rem;
            padding-left: 1.1rem;
          }

          .bi-header {
            margin-bottom: 2.25rem;
          }

          .bi-layout {
            grid-template-columns: 1fr;
          }

          .bi-featured {
            min-height: auto;
          }

          .bi-artwork {
            min-height: 340px;
          }

          .bi-item {
            padding: 1.35rem 0;
          }

          .bi-item:hover {
            padding-right: 0;
            padding-left: 0;
            background: transparent;
          }

          .bi-footer {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (max-width: 480px) {
          .bi-featured {
            padding: 1.25rem;
          }

          .bi-artwork {
            min-height: 300px;
            padding: 0.7rem;
          }

          .bi-brand-sheet {
            width: 76%;
          }

          .bi-floating-type {
            top: 8%;
            left: -0.2rem;
          }

          .bi-floating-palette {
            right: -0.2rem;
            bottom: 8%;
          }

          .bi-item {
            grid-template-columns: 34px minmax(0, 1fr);
            gap: 0.65rem;
          }

          .bi-item-heading {
            align-items: flex-start;
          }

          .bi-item h3 {
            font-size: 1.2rem;
          }

          .bi-deliverables {
            flex-direction: column;
            gap: 0.45rem;
          }

          .bi-milestone {
            align-items: flex-start;
            font-size: 0.72rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .bi-section *,
          .bi-section *::before,
          .bi-section *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <div className="bi-container">
        <header className="bi-header">
          <div className="bi-eyebrow">
            <Layers size={14} />
            <span>PRACTICE CAPABILITIES</span>
          </div>

          <h2>Brand identity & creative development</h2>

          <p>
            A coordinated visual language that shapes how your organization is
            recognized, respected, and remembered.
          </p>
        </header>

        <div className="bi-layout">
          <article className="bi-featured">
            <div className="bi-featured-index">
              <span>FEATURED CAPABILITY</span>
              <span>01 / 05</span>
            </div>

            <h3>{featured.title}</h3>
            <p className="bi-featured-desc">{featured.desc}</p>

            <div className="bi-featured-milestone">
              <CheckCircle2 size={15} />
              <span>{featured.milestone}</span>
            </div>

            <BrandIdentityArtwork />
          </article>

          <div className="bi-list">
            {remaining.map((offering, index) => {
              const Icon = offering.icon;

              return (
                <article className="bi-item" key={offering.title}>
                  <div className="bi-item-index">
                    <span>0{index + 2}</span>
                    <div className="bi-item-icon">
                      <Icon size={17} strokeWidth={1.8} />
                    </div>
                  </div>

                  <div className="bi-item-content">
                    <div className="bi-item-heading">
                      <h3>{offering.title}</h3>
                    </div>

                    <p className="bi-item-desc">{offering.desc}</p>

                    <div className="bi-deliverables-label">
                      CORE DELIVERABLES
                    </div>

                    <ul className="bi-deliverables">
                      {offering.deliverables.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={13} />
                          <span>{item}</span>
                        </li>
                      ))}
                      <li key={offering.milestone}>
                        <CheckCircle2 size={13} />
                        <span>{offering.milestone}</span>
                      </li>
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="bi-footer">
          <div className="bi-footer-copy">
            <CheckCircle2 size={17} />
            <span>One consistent brand system across every customer touchpoint.</span>
          </div>

          {onStartProject && (
            <button className="bi-cta" onClick={onStartProject}>
              Start a conversation
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
