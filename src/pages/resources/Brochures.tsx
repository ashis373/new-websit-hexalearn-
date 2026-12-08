import React from 'react';
import {
  Download,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Check
} from 'lucide-react';
import { BROCHURES_DATA } from '../../data/brochuresData';
import { getAssetUrl } from '../../services/urlHelper';
import { useFactFormatter } from '../../services/businessFacts';

interface BrochuresPageProps {
  onOpenConsultation: (topic: string) => void;
  onNavigate?: (slug: string) => void;
}

export const BrochuresPage: React.FC<BrochuresPageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const formatFacts = useFactFormatter();
  return (
    <div className="brochures-page-wrapper" style={{ width: '100%', maxWidth: '100%', overflowX: 'hidden', boxSizing: 'border-box' }}>
      {/* ========================================================================= */}
      {/* SECTION 01 — HERO HEADER                                                  */}
      {/* ========================================================================= */}
      <section
        style={{
          paddingTop: 'calc(var(--header-height) + 4.5rem)',
          paddingBottom: '5rem',
          backgroundColor: '#001238',
          backgroundImage:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0, 69, 147, 0.45), transparent 70%), radial-gradient(ellipse 40% 40% at 85% 60%, rgba(73, 164, 41, 0.15), transparent 60%)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Subtle Background Circuit Grid Effect */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            opacity: 0.85,
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '1rem',
              position: 'relative',
              zIndex: 5
            }}
          >
            <ol
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                listStyle: 'none',
                padding: 0,
                margin: 0,
                gap: '0.7rem',
                fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif)",
                fontSize: '0.78rem',
                lineHeight: 1
              }}
            >
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('/');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'rgba(255,255,255,0.72)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#67C84A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.72)';
                  }}
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10.5L12 3L21 10.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M5.5 9.5V20H18.5V9.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.5 20V14H14.5V20"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Home</span>
                </a>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)' }} />

              <li>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    color: 'rgba(255, 255, 255, 0.72)',
                    fontWeight: 600,
                    letterSpacing: '0.02em'
                  }}
                >
                  Resources
                </span>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)' }} />

              <li
                aria-current="page"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: '#ffffff',
                  fontWeight: 700,
                  letterSpacing: '0.02em'
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '5px',
                    height: '5px',
                    borderRadius: '50%',
                    background: '#67C84A',
                    display: 'inline-block',
                    boxShadow: '0 0 0 4px rgba(103,200,74,0.08)'
                  }}
                />
                <span>Brochures</span>
              </li>
            </ol>
          </nav>

          {/* Hero Content Grid: Left Narrative + Right Architectural Collateral Graphic */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.05fr 0.95fr',
              gap: 'clamp(2rem, 4vw, 3.5rem)',
              alignItems: 'center'
            }}
            className="brochure-hero-grid"
          >
            {/* Left Narrative Column */}
            <div>
              <h1
                className="hero-title"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.15rem, 3.5vw, 42.4px)',
                  lineHeight: 1.18,
                  letterSpacing: '-0.035em',
                  color: '#ffffff',
                  marginBottom: '1.25rem',
                  fontWeight: 800
                }}
              >
                <span style={{ display: 'block', marginBottom: '0.2rem' }}>
                  Transparent practice capabilities
                </span>
                <span
                  style={{
                    display: 'block',
                    background:
                      'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  Documented for decision makers
                </span>
              </h1>

              <p
                className="section-description"
                style={{
                  fontSize: 'clamp(1.05rem, 1.5vw, 19.2px)',
                  lineHeight: 1.65,
                  color: 'var(--text-inverse-muted, #94a3b8)',
                  marginBottom: '2.25rem',
                  maxWidth: '58ch'
                }}
              >
                Explore detailed capability documents, engineering frameworks, tech stacks, and delivery models across all of HexaLearn core disciplines. Download PDFs directly, with full transparency and no registration required.
              </p>

              {/* Action Buttons */}
              <div
                className="brochure-hero-actions"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  flexWrap: 'wrap'
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('brochures-grid');
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="btn btn-primary"
                  style={{
                    padding: '0.85rem 1.85rem',
                    fontSize: '15.2px',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <span>Browse all brochures</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOpenConsultation('Custom Capability Deck / RFP Inquiry')
                  }
                  className="btn btn-secondary"
                  style={{
                    padding: '0.85rem 1.65rem',
                    fontSize: '15.2px',
                    fontWeight: 700,
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    borderColor: 'rgba(255, 255, 255, 0.25)',
                    color: '#ffffff'
                  }}
                >
                  <span>Request custom proposal</span>
                </button>
              </div>
            </div>

            {/* Right Architectural Collateral Graphic (Height 420px Exact Premium Fit) */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', minWidth: 0 }}>
              <div
                className="brochure-hero-graphic-container"
                style={{
                  width: '100%',
                  maxWidth: '640px',
                  height: '420px',
                  maxHeight: '420px',
                  margin: '0 auto',
                  backgroundColor: '#020b1e',
                  backgroundImage: `
                    radial-gradient(circle at 50% 35%, rgba(2, 132, 199, 0.22) 0%, transparent 60%),
                    radial-gradient(circle at 10% 90%, rgba(0, 210, 212, 0.16) 0%, transparent 50%),
                    radial-gradient(circle at 90% 90%, rgba(16, 185, 129, 0.14) 0%, transparent 50%)
                  `,
                  borderRadius: '24px',
                  border: '1px solid rgba(0, 210, 212, 0.28)',
                  boxShadow: '0 25px 70px rgba(0, 4, 16, 0.85), 0 0 35px rgba(2, 132, 199, 0.14)',
                  position: 'relative',
                  overflow: 'hidden',
                  padding: '0.85rem 0.85rem',
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <style>{`
                  @keyframes brochureDashFlow {
                    from { stroke-dashoffset: 28; }
                    to { stroke-dashoffset: 0; }
                  }
                  @keyframes hubPulseGlow {
                    0%, 100% { filter: drop-shadow(0 0 10px rgba(0, 210, 212, 0.5)) drop-shadow(0 0 20px rgba(16, 185, 129, 0.35)); }
                    50% { filter: drop-shadow(0 0 18px rgba(0, 229, 255, 0.85)) drop-shadow(0 0 28px rgba(16, 185, 129, 0.65)); }
                  }
                  .collateral-dash-line {
                    stroke-dasharray: 5 4;
                    animation: brochureDashFlow 1.8s linear infinite;
                  }
                  .collateral-hub-glow {
                    animation: hubPulseGlow 3.5s ease-in-out infinite;
                  }
                `}</style>

                {/* Main Vector Diagram */}
                <svg
                  viewBox="0 0 720 360"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ width: '100%', height: '100%', maxHeight: '100%', display: 'block', overflow: 'visible' }}
                  aria-label="HexaLearn Collateral Hub Architecture"
                  role="img"
                >
                  <defs>
                    <filter id="premCardShadow" x="-10%" y="-10%" width="120%" height="130%">
                      <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.32" />
                      <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#0284c7" floodOpacity="0.14" />
                    </filter>

                    <linearGradient id="premHubRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00D2D4" />
                      <stop offset="50%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>

                    <linearGradient id="premStreamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#00D2D4" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>

                    <filter id="nodeGlow" x="-50%" y="-50%" width="200%" height="200%">
                      <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#10b981" floodOpacity="0.95" />
                    </filter>
                  </defs>

                  {/* Corner Ambient Vector Waves */}
                  <path d="M -15 275 C 35 295, 65 335, 80 375" stroke="#0284c7" strokeWidth="2.8" opacity="0.65" fill="none" />
                  <path d="M -5 297 C 45 317, 70 350, 90 375" stroke="#10b981" strokeWidth="2.4" opacity="0.55" fill="none" />
                  <circle cx="34" cy="311" r="3.2" fill="#10b981" filter="url(#nodeGlow)" />

                  <path d="M 735 275 C 685 295, 655 335, 640 375" stroke="#10b981" strokeWidth="2.8" opacity="0.65" fill="none" />
                  <path d="M 725 297 C 675 317, 650 350, 630 375" stroke="#00D2D4" strokeWidth="2.4" opacity="0.55" fill="none" />
                  <circle cx="686" cy="311" r="3.2" fill="#10b981" filter="url(#nodeGlow)" />

                  {/* ======================================================== */}
                  {/* CONNECTING DOTTED CIRCUIT STREAMS & NODES                 */}
                  {/* ======================================================== */}
                  {/* Left 1 (Corporate Overview) -> Hub */}
                  <path
                    d="M 212 67 H 236 C 250 67, 256 105, 266 105"
                    stroke="#10b981"
                    strokeWidth="2.8"
                    fill="none"
                    className="collateral-dash-line"
                  />
                  <circle cx="236" cy="67" r="4.5" fill="#10b981" filter="url(#nodeGlow)" />
                  <circle cx="236" cy="67" r="1.8" fill="#ffffff" />

                  {/* Left 2 (5 Core Disciplines) -> Hub */}
                  <path
                    d="M 212 180 L 250 180"
                    stroke="#10b981"
                    strokeWidth="2.8"
                    strokeDasharray="5 4"
                    fill="none"
                    className="collateral-dash-line"
                  />
                  <circle cx="231" cy="180" r="4.5" fill="#10b981" filter="url(#nodeGlow)" />
                  <circle cx="231" cy="180" r="1.8" fill="#ffffff" />
                  <circle cx="250" cy="180" r="5" fill="#10b981" filter="url(#nodeGlow)" />
                  <circle cx="250" cy="180" r="2" fill="#ffffff" />

                  {/* Left 3 (Specialized Solutions) -> Hub */}
                  <path
                    d="M 212 293 H 236 C 250 293, 256 255, 266 255"
                    stroke="#10b981"
                    strokeWidth="2.8"
                    fill="none"
                    className="collateral-dash-line"
                  />
                  <circle cx="236" cy="293" r="4.5" fill="#10b981" filter="url(#nodeGlow)" />
                  <circle cx="236" cy="293" r="1.8" fill="#ffffff" />

                  {/* Connection Node Dots on Hub Left Rim */}
                  <circle cx="266" cy="105" r="5" fill="#10b981" filter="url(#nodeGlow)" />
                  <circle cx="266" cy="105" r="2" fill="#ffffff" />

                  <circle cx="266" cy="255" r="5" fill="#10b981" filter="url(#nodeGlow)" />
                  <circle cx="266" cy="255" r="2" fill="#ffffff" />

                  {/* Hub Right Rim -> Right 1 (Direct PDF Access) */}
                  <path
                    d="M 454 105 C 464 105, 472 115, 486 115 H 508"
                    stroke="#10b981"
                    strokeWidth="2.8"
                    fill="none"
                    className="collateral-dash-line"
                  />
                  <circle cx="486" cy="115" r="4.5" fill="#10b981" filter="url(#nodeGlow)" />
                  <circle cx="486" cy="115" r="1.8" fill="#ffffff" />

                  {/* Hub Right Rim -> Right 2 (Custom RFP Ready) */}
                  <path
                    d="M 454 255 C 464 255, 472 245, 486 245 H 508"
                    stroke="#10b981"
                    strokeWidth="2.8"
                    fill="none"
                    className="collateral-dash-line"
                  />
                  <circle cx="486" cy="245" r="4.5" fill="#10b981" filter="url(#nodeGlow)" />
                  <circle cx="486" cy="245" r="1.8" fill="#ffffff" />

                  {/* Connection Node Dots on Hub Right Rim */}
                  <circle cx="454" cy="105" r="5" fill="#10b981" filter="url(#nodeGlow)" />
                  <circle cx="454" cy="105" r="2" fill="#ffffff" />

                  <circle cx="454" cy="255" r="5" fill="#10b981" filter="url(#nodeGlow)" />
                  <circle cx="454" cy="255" r="2" fill="#ffffff" />

                  {/* ======================================================== */}
                  {/* LEFT SIDE: 3 WHITE PILLAR CARDS (Height 86px)             */}
                  {/* ======================================================== */}
                  {/* Card 1: Corporate Overview */}
                  <g filter="url(#premCardShadow)">
                    <rect x="16" y="24" width="196" height="86" rx="18" fill="#ffffff" />
                    {/* Circle Icon Badge (Building) */}
                    <circle cx="46" cy="67" r="19" fill="#e0f2fe" />
                    <g transform="translate(36, 57)">
                      <rect x="3" y="3" width="14" height="14" rx="2" fill="none" stroke="#0284c7" strokeWidth="1.8" />
                      <line x1="7" y1="7" x2="8" y2="7" stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" />
                      <line x1="12" y1="7" x2="13" y2="7" stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" />
                      <line x1="7" y1="11" x2="8" y2="11" stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" />
                      <line x1="12" y1="11" x2="13" y2="11" stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M 8 17 V 14 H 12 V 17" stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" />
                    </g>
                    <text x="74" y="61" fill="#0a192f" fontSize="12.5" fontWeight="800" fontFamily="'Inter', -apple-system, sans-serif">Corporate Overview</text>
                    <text x="74" y="79" fill="#64748b" fontSize="11.5" fontWeight="600" fontFamily="'Inter', -apple-system, sans-serif">ISO &amp; Governance</text>
                  </g>

                  {/* Card 2: 5 Core Disciplines */}
                  <g filter="url(#premCardShadow)">
                    <rect x="16" y="137" width="196" height="86" rx="18" fill="#ffffff" />
                    {/* Circle Icon Badge (Target / Bullseye) */}
                    <circle cx="46" cy="180" r="19" fill="#dcfce7" />
                    <g transform="translate(36, 170)">
                      <circle cx="10" cy="10" r="8" fill="none" stroke="#10b981" strokeWidth="1.8" />
                      <circle cx="10" cy="10" r="4.5" fill="none" stroke="#10b981" strokeWidth="1.8" />
                      <circle cx="10" cy="10" r="1.8" fill="#10b981" />
                    </g>
                    <text x="74" y="174" fill="#0a192f" fontSize="12.5" fontWeight="800" fontFamily="'Inter', -apple-system, sans-serif">5 Core Disciplines</text>
                    <text x="74" y="192" fill="#64748b" fontSize="11.5" fontWeight="600" fontFamily="'Inter', -apple-system, sans-serif">eLearning · Dev · QA</text>
                  </g>

                  {/* Card 3: Specialized Solutions */}
                  <g filter="url(#premCardShadow)">
                    <rect x="16" y="250" width="196" height="86" rx="18" fill="#ffffff" />
                    {/* Circle Icon Badge (Video / Play) */}
                    <circle cx="46" cy="293" r="19" fill="#ede9fe" />
                    <g transform="translate(36, 283)">
                      <rect x="2" y="3" width="16" height="14" rx="2.5" fill="none" stroke="#7c3aed" strokeWidth="1.8" />
                      <polygon points="8,7 13.5,10 8,13" fill="#7c3aed" />
                    </g>
                    <text x="74" y="287" fill="#0a192f" fontSize="12" fontWeight="800" fontFamily="'Inter', -apple-system, sans-serif">Specialized Solutions</text>
                    <text x="74" y="305" fill="#64748b" fontSize="11.5" fontWeight="600" fontFamily="'Inter', -apple-system, sans-serif">Video &amp; Localization</text>
                  </g>

                  {/* ======================================================== */}
                  {/* CENTER: RADIANT CIRCULAR COLLATERAL HUB                   */}
                  {/* ======================================================== */}
                  <g className="collateral-hub-glow" transform="translate(360, 180)">
                    {/* Outer Glowing Split Ring */}
                    <circle cx="0" cy="0" r="122" fill="none" stroke="#00D2D4" strokeWidth="3.2" opacity="0.95" strokeDasharray="383.3" strokeDashoffset="191.6" />
                    <circle cx="0" cy="0" r="122" fill="none" stroke="#10b981" strokeWidth="3.2" opacity="0.95" strokeDasharray="383.3" strokeDashoffset="0" />

                    {/* Concentric Thin Cyan Inner Glow Outline */}
                    <circle cx="0" cy="0" r="110" fill="none" stroke="#0284c7" strokeWidth="2" opacity="0.85" />

                    {/* Pure White Circular Hub Body */}
                    <circle cx="0" cy="0" r="98" fill="#ffffff" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="2" />

                    {/* Cloud with Document Icon */}
                    <g transform="translate(0, -35) scale(1.15)">
                      {/* Cloud Outline */}
                      <path
                        d="M -21 8 C -21 1, -13 -5, -5 -5 C -2 -13, 9 -14, 15 -7 C 22 -7, 27 -2, 26 5 C 30 7.5, 29 14, 23 16.5 C 22 16.5, -16 16.5, -21 8 Z"
                        fill="none"
                        stroke="#0284c7"
                        strokeWidth="2.4"
                        strokeLinejoin="round"
                      />
                      {/* Document inside Cloud */}
                      <rect x="-7" y="-2" width="15" height="19" rx="2" fill="#ffffff" stroke="#0284c7" strokeWidth="1.8" />
                      <line x1="-3.5" y1="3" x2="4.5" y2="3" stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" />
                      <line x1="-3.5" y1="7.5" x2="4.5" y2="7.5" stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" />
                      <line x1="-3.5" y1="12" x2="2" y2="12" stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" />
                    </g>

                    {/* Typography: COLLATERAL / HUB */}
                    <text
                      x="0"
                      y="22"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#0a192f"
                      fontSize="19"
                      fontWeight="900"
                      fontFamily="'Inter', -apple-system, sans-serif"
                      letterSpacing="0.04em"
                    >
                      COLLATERAL
                    </text>
                    <text
                      x="0"
                      y="49"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#10b981"
                      fontSize="18"
                      fontWeight="900"
                      fontFamily="'Inter', -apple-system, sans-serif"
                      letterSpacing="0.04em"
                    >
                      HUB
                    </text>
                  </g>

                  {/* ======================================================== */}
                  {/* RIGHT SIDE: 2 WHITE DELIVERABLE CARDS (Height 94px)       */}
                  {/* ======================================================== */}
                  {/* Card 4: Direct PDF Access */}
                  <g filter="url(#premCardShadow)">
                    <rect x="508" y="68" width="196" height="94" rx="18" fill="#ffffff" />
                    {/* Circle Icon Badge (Document / PDF) */}
                    <circle cx="538" cy="115" r="19" fill="#e0f2fe" />
                    <g transform="translate(528, 105)">
                      <path d="M 4 2 L 11 2 L 16 7 L 16 17 C 16 17.5 15.5 18 15 18 L 4 18 C 3.5 18 3 17.5 3 17 L 3 3 C 3 2.5 3.5 2 4 2 Z" fill="none" stroke="#0284c7" strokeWidth="1.8" />
                      <polyline points="11,2 11,7 16,7" fill="none" stroke="#0284c7" strokeWidth="1.5" />
                      <line x1="6.5" y1="10.5" x2="12.5" y2="10.5" stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" />
                      <line x1="6.5" y1="14" x2="10" y2="14" stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" />
                    </g>
                    <text x="566" y="109" fill="#0a192f" fontSize="12.5" fontWeight="800" fontFamily="'Inter', -apple-system, sans-serif">Direct PDF Access</text>
                    <text x="566" y="127" fill="#64748b" fontSize="11.5" fontWeight="600" fontFamily="'Inter', -apple-system, sans-serif">Instant Download</text>
                  </g>

                  {/* Card 5: Custom Proposals */}
                  <g filter="url(#premCardShadow)">
                    <rect x="508" y="198" width="196" height="94" rx="18" fill="#ffffff" />
                    {/* Circle Icon Badge (Shield Check) */}
                    <circle cx="538" cy="245" r="19" fill="#dcfce7" />
                    <g transform="translate(528, 235)">
                      <path d="M 10 2 L 17 5 C 17 11.5 13.5 15.5 10 17.5 C 6.5 15.5 3 11.5 3 5 L 10 2 Z" fill="none" stroke="#10b981" strokeWidth="1.8" strokeLinejoin="round" />
                      <path d="M 7 9.5 L 9.2 11.8 L 13.5 7.2" fill="none" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                    <text x="566" y="239" fill="#0a192f" fontSize="12.5" fontWeight="800" fontFamily="'Inter', -apple-system, sans-serif">Custom Proposals</text>
                    <text x="566" y="257" fill="#64748b" fontSize="11" fontWeight="600" fontFamily="'Inter', -apple-system, sans-serif">Built around your needs</text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* BROCHURE CARDS GRID                                                       */}
      {/* ========================================================================= */}
      <section
        id="brochures-grid"
        style={{
          backgroundColor: '#ffffff',
          paddingTop: '3.5rem',
          paddingBottom: '5rem'
        }}
      >
        <div className="container-wide">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '2rem'
            }}
            className="brochures-cards-grid"
          >
            {BROCHURES_DATA.map((item) => (
              <div
                key={item.id}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: 'var(--radius-xl)',
                  border: '1.5px solid var(--border-light)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 8px 24px rgba(0, 18, 56, 0.04)',
                  transition: 'all 0.22s ease',
                  overflow: 'hidden',
                  position: 'relative'
                }}
                className="brochure-card"
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.borderColor = 'var(--brand-primary, #3E8F2A)';
                  e.currentTarget.style.boxShadow =
                    '0 18px 36px rgba(0, 18, 56, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.borderColor = 'var(--border-light)';
                  e.currentTarget.style.boxShadow =
                    '0 8px 24px rgba(0, 18, 56, 0.04)';
                }}
              >
                {/* Top Image Preview Header with overlay */}
                <div
                  style={{
                    height: '210px',
                    position: 'relative',
                    backgroundColor: '#001238',
                    backgroundImage: `url(${getAssetUrl(item.imageUrl)}), linear-gradient(135deg, #001238 0%, #004593 100%)`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'top center'
                  }}
                >
                  {/* Subtle gradient overlay for contrast */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundImage:
                        'linear-gradient(to top, rgba(0, 18, 56, 0.35) 0%, rgba(0, 18, 56, 0.08) 100%)'
                    }}
                  />
                </div>

                {/* Body Content */}
                <div
                  style={{
                    padding: '1.5rem 1.5rem 1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    flexGrow: 1
                  }}
                >
                  <h3
                    style={{
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      color: 'var(--brand-navy-950)',
                      lineHeight: 1.3,
                      margin: '0 0 1rem 0'
                    }}
                  >
                    {item.title}
                  </h3>

                  {/* Highlights bullet checklist */}
                  <div style={{ marginBottom: '1.25rem' }}>
                    <ul
                      style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.45rem'
                      }}
                    >
                      {item.highlights.map((h, hIdx) => (
                        <li
                          key={hIdx}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.5rem',
                            fontSize: '0.82rem',
                            color: 'var(--text-secondary)',
                            lineHeight: 1.4
                          }}
                        >
                          <Check
                            size={14}
                            color="var(--brand-primary, #3E8F2A)"
                            style={{ flexShrink: 0, marginTop: '2px' }}
                          />
                          <span>{formatFacts(h, { years: true })}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Metadata strip */}
                  <div
                    style={{
                      marginTop: 'auto',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.65rem 0.85rem',
                      backgroundColor: 'var(--bg-secondary)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.75rem',
                      color: 'var(--text-muted)',
                      marginBottom: '1.25rem',
                      border: '1px solid var(--border-light)'
                    }}
                  >
                    <span>
                      Format: <strong>PDF Document</strong>
                    </span>
                    <span>
                      Size: <strong>{item.fileSize}</strong>
                    </span>
                  </div>

                  {/* Download & Actions Row */}
                  <div style={{ display: 'flex', gap: '0.65rem' }}>
                    <a
                      href={item.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      style={{
                        flex: 1,
                        padding: '0.65rem 1rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.45rem',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        textDecoration: 'none'
                      }}
                    >
                      <Download size={15} />
                      <span>Download</span>
                    </a>

                    <button
                      onClick={() => {
                        const deptMap: Record<string, string> = {
                          'OVERVIEW': 'Corporate Overview & Strategy',
                          'ELEARNING': 'eLearning & LXD',
                          'SOFTWARE': 'Software & Digital Engineering',
                          'QA': 'Quality Assurance & Testing',
                          'MULTIMEDIA': 'Multimedia & Creative',
                          'MARKETING': 'Digital Marketing & Growth'
                        };
                        const dept = deptMap[item.category] || item.title;
                        onOpenConsultation(`Brochure Inquiry: ${dept} — ${item.title}`);
                      }}
                      title="Request customized deck or consultation"
                      className="btn btn-secondary"
                      style={{
                        padding: '0.65rem 0.85rem',
                        fontSize: '0.825rem',
                        fontWeight: 700
                      }}
                    >
                      <span>Consult</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 05 — CUSTOM DECK & RFP INQUIRY BANNER                             */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#001238',
          paddingTop: '4.5rem',
          paddingBottom: '4.5rem',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '24px',
              padding: '3rem 2.5rem',
              display: 'grid',
              gridTemplateColumns: '1.35fr 1fr',
              gap: '2.5rem',
              alignItems: 'center'
            }}
            className="brochure-cta-grid"
          >
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  color: '#67C84A',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  marginBottom: '0.85rem'
                }}
              >
                <ShieldCheck size={14} color="#67C84A" />
                <span>ENTERPRISE PROCUREMENT &amp; RFPs</span>
              </div>
              <h2
                style={{
                  fontSize: 'clamp(1.75rem, 2.8vw, 2.25rem)',
                  color: '#ffffff',
                  marginBottom: '0.85rem',
                  fontWeight: 800,
                  lineHeight: 1.25
                }}
              >
                Need a tailored capability deck or RFP response?
              </h2>
              <p
                style={{
                  fontSize: '1rem',
                  color: 'rgba(255, 255, 255, 0.8)',
                  lineHeight: 1.6,
                  margin: 0
                }}
              >
                If your procurement team needs vendor documentation, customized case studies, security questionnaires, or a proposal outlining our team and delivery capabilities, our team is ready to assist.
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                justifyContent: 'center'
              }}
            >
              <button
                onClick={() =>
                  onOpenConsultation('Custom Capability Deck / RFP Inquiry')
                }
                className="btn btn-primary"
                style={{
                  padding: '0.9rem 1.75rem',
                  fontSize: '1rem',
                  fontWeight: 800,
                  width: '100%',
                  justifyContent: 'center'
                }}
              >
                <span>Request custom proposal</span>
                <ArrowRight size={16} />
              </button>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  gap: '0.65rem 1.25rem',
                  fontSize: '0.78rem',
                  color: 'rgba(255, 255, 255, 0.65)'
                }}
                className="brochure-cta-meta"
              >
                <span>✓ NDA protected</span>
                <span>✓ Full IP ownership</span>
                <span>✓ 24h response</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scoped Responsive Styles for Mobile & Tablet */}
      <style>{`
        .brochures-page-wrapper {
          width: 100% !important;
          max-width: 100vw !important;
          overflow-x: hidden !important;
          box-sizing: border-box !important;
        }
        .brochures-page-wrapper * {
          box-sizing: border-box;
        }
        /* Safe right clearance & button row layout for 720px - 1024px devices */
        @media (min-width: 720px) and (max-width: 1024px) {
          .brochures-page-wrapper .container-wide {
            padding-right: 3.75rem !important;
            padding-left: clamp(1.25rem, 2.5vw, 2rem) !important;
            box-sizing: border-box !important;
          }
          .brochure-hero-actions {
            flex-direction: row !important;
            align-items: center !important;
            width: auto !important;
            gap: 1rem !important;
            flex-wrap: wrap !important;
          }
          .brochure-hero-actions .btn {
            width: auto !important;
            display: inline-flex !important;
          }
          .brochure-hero-grid .section-description {
            margin-bottom: 1.5rem !important;
          }
        }

        @media (max-width: 1024px) {
          .brochure-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.25rem !important;
          }
          .brochure-hero-graphic-container {
            width: 100% !important;
            max-width: 640px !important;
            margin: 0 auto !important;
            height: auto !important;
            aspect-ratio: 720 / 360 !important;
            min-height: unset !important;
            max-height: none !important;
            padding: 0.5rem !important;
            border-radius: 18px !important;
          }
          .brochure-cta-grid {
            grid-template-columns: 1fr !important;
            padding: 2.25rem 1.5rem !important;
            gap: 1.75rem !important;
            text-align: left !important;
          }
        }
        @media (max-width: 768px) {
          .brochures-page-wrapper section {
            overflow-x: hidden !important;
          }
          .brochure-hero-grid {
            gap: 1.75rem !important;
          }
        }
        @media (max-width: 520px) {
          .brochure-hero-actions {
            flex-direction: column !important;
            align-items: stretch !important;
            width: 100% !important;
            gap: 0.75rem !important;
          }
          .brochure-hero-actions .btn {
            width: 100% !important;
            justify-content: center !important;
          }
          .brochure-cta-grid {
            padding: 1.75rem 1.25rem !important;
          }
        }
        @media (max-width: 640px) {
          .brochures-cards-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          .brochure-card {
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
          }
        }
      `}</style>
    </div>
  );
};
