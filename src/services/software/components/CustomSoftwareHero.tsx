import React from 'react';

interface CustomSoftwareHeroProps {
  onStartProject?: () => void;
  onExploreCapabilities?: () => void;
}

export const CustomSoftwareHero: React.FC<CustomSoftwareHeroProps> = ({
  onStartProject,
  onExploreCapabilities
}) => {
  const handleScrollToCapabilities = () => {
    if (onExploreCapabilities) {
      onExploreCapabilities();
    } else {
      const el = document.getElementById('section-capabilities');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="custom-software-hero"
      style={{
        backgroundColor: '#001238',
        backgroundImage: `
          radial-gradient(ellipse 75% 65% at 75% 45%, rgba(103, 200, 74, 0.16), transparent 70%),
          radial-gradient(ellipse 55% 55% at 15% 20%, rgba(0, 210, 212, 0.08), transparent 70%),
          radial-gradient(ellipse 40% 40% at 50% 90%, rgba(5, 40, 85, 0.7), transparent 85%)
        `,
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 'calc(var(--header-height, 80px) + 3.5rem)',
        paddingBottom: '4.5rem',
        color: '#ffffff',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
      }}
    >
      {/* Precision Background Grid Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.025) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.025) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          opacity: 0.5,
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      />

      <div
        className="container-wide hero-inner-container"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          position: 'relative',
          zIndex: 2,
          boxSizing: 'border-box',
          width: '100%'
        }}
      >
        <div className="hero-main-grid">
          {/* LEFT COLUMN: Hero Copy & Actions */}
          <div className="hero-left-col">
            <style>{`
              .hero-main-grid {
                display: grid;
                grid-template-columns: 1fr;
                row-gap: 2.5rem;
                column-gap: 0;
                align-items: center;
                width: 100%;
                box-sizing: border-box;
              }
              .hero-left-col {
                grid-column: 1 / -1;
                display: flex;
                flex-direction: column;
                justify-content: center;
                min-width: 0;
                width: 100%;
                box-sizing: border-box;
              }
              .hero-right-col {
                grid-column: 1 / -1;
                position: relative;
                display: flex;
                justify-content: center;
                align-items: center;
                min-width: 0;
                width: 100%;
                box-sizing: border-box;
              }
              .hero-inner-container {
                padding: 0 1.5rem;
              }

              @media (min-width: 992px) {
                .hero-main-grid {
                  grid-template-columns: repeat(12, 1fr) !important;
                  column-gap: 2.5rem !important;
                  row-gap: 0 !important;
                }
                .hero-left-col {
                  grid-column: span 6 !important;
                }
                .hero-right-col {
                  grid-column: span 6 !important;
                }
              }

              .pulse-green-glow {
                animation: greenPulse 4s infinite ease-in-out;
              }
              @keyframes greenPulse {
                0%, 100% { opacity: 0.55; transform: scale(1); }
                50% { opacity: 0.9; transform: scale(1.03); }
              }
              .float-iso-item {
                animation: floatIsoItem 6s infinite ease-in-out;
              }
              .float-iso-item-delayed {
                animation: floatIsoItem 6s infinite ease-in-out 3s;
              }
              @keyframes floatIsoItem {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-6px); }
              }
              .dash-flow-line {
                stroke-dasharray: 8 12;
                animation: dashFlow 16s linear infinite;
              }
              @keyframes dashFlow {
                to { stroke-dashoffset: -320; }
              }

              .hero-iso-container {
                position: relative;
                width: 100%;
                max-width: 580px;
                aspect-ratio: 1.12 / 1;
                margin: 0 auto;
                box-sizing: border-box;
              }
              .hero-callout-badge {
                position: absolute;
                background-color: rgba(0, 18, 56, 0.94);
                backdrop-filter: blur(14px);
                border-radius: 10px;
                padding: 0.55rem 1rem;
                box-shadow: 0 8px 28px rgba(0, 0, 0, 0.55);
                z-index: 10;
                box-sizing: border-box;
                max-width: 46%;
              }
              .hero-callout-tl { top: 4%; left: 1%; border: 1px solid rgba(0, 210, 212, 0.65); box-shadow: 0 8px 28px rgba(0, 0, 0, 0.55), 0 0 12px rgba(0, 210, 212, 0.15); }
              .hero-callout-tr { top: 4%; right: 1%; border: 1px solid rgba(56, 189, 248, 0.65); box-shadow: 0 8px 28px rgba(0, 0, 0, 0.55), 0 0 12px rgba(56, 189, 248, 0.15); }
              .hero-callout-bl { bottom: 4%; left: 1%; border: 1px solid rgba(56, 189, 248, 0.65); box-shadow: 0 8px 28px rgba(0, 0, 0, 0.55), 0 0 12px rgba(56, 189, 248, 0.15); }
              .hero-callout-br { bottom: 4%; right: 1%; border: 1px solid rgba(103, 200, 74, 0.65); box-shadow: 0 8px 28px rgba(0, 0, 0, 0.55), 0 0 12px rgba(103, 200, 74, 0.15); }

              @media (max-width: 640px) {
                .hero-inner-container {
                  padding: 0 1rem !important;
                }
                .hero-desktop-br {
                  display: none !important;
                }
                .hero-headline {
                  font-size: clamp(1.65rem, 6.2vw, 2.25rem) !important;
                  line-height: 1.22 !important;
                }
                .hero-subtitle {
                  font-size: 0.95rem !important;
                  line-height: 1.55 !important;
                  margin-bottom: 1.75rem !important;
                }
                .hero-right-col {
                  padding: 0 !important;
                  width: 100% !important;
                }
                .hero-iso-container {
                  max-width: 100% !important;
                }
                .hero-callout-badge {
                  padding: 0.35rem 0.55rem !important;
                  border-radius: 8px !important;
                  max-width: 48% !important;
                }
                .hero-callout-tl { top: 2% !important; left: 0 !important; }
                .hero-callout-tr { top: 2% !important; right: 0 !important; }
                .hero-callout-bl { bottom: 2% !important; left: 0 !important; }
                .hero-callout-br { bottom: 2% !important; right: 0 !important; }
                .hero-callout-title { font-size: 0.68rem !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
                .hero-callout-sub { font-size: 0.58rem !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
                .hero-metrics-bar {
                  gap: 0.5rem !important;
                  padding-top: 1.25rem !important;
                }
                .hero-metric-item {
                  padding-right: 0.35rem !important;
                }
                .hero-metric-value {
                  font-size: 1.4rem !important;
                }
                .hero-metric-label {
                  font-size: 0.72rem !important;
                  line-height: 1.25 !important;
                }
              }
              @media (max-width: 480px) {
                .hero-buttons-wrap {
                  flex-direction: column !important;
                  align-items: stretch !important;
                  gap: 0.75rem !important;
                  margin-bottom: 2rem !important;
                }
                .hero-btn-primary, .hero-btn-secondary {
                  width: 100% !important;
                  justify-content: center !important;
                  text-align: center !important;
                  padding: 0.85rem 1.5rem !important;
                }
              }
              @media (max-width: 380px) {
                .hero-callout-badge {
                  padding: 0.25rem 0.4rem !important;
                  max-width: 48% !important;
                }
                .hero-callout-title { font-size: 0.62rem !important; }
                .hero-callout-sub { font-size: 0.54rem !important; }
                .hero-metrics-bar {
                  gap: 0.35rem !important;
                }
                .hero-metric-item {
                  padding-right: 0.25rem !important;
                }
                .hero-metric-value {
                  font-size: 1.2rem !important;
                }
                .hero-metric-label {
                  font-size: 0.65rem !important;
                }
              }
            `}</style>


            {/* Headline */}
            <h1
              className="hero-headline"
              style={{
                fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                marginBottom: '1.25rem',
                color: '#ffffff',
                wordBreak: 'normal',
                overflowWrap: 'break-word'
              }}
            >
              Software built around<br className="hero-desktop-br" />
              {' '}your business<br className="hero-desktop-br" />
              {' '}
              <span
                style={{
                  color: '#67C84A',
                  display: 'inline'
                }}
              >
                not the other way around
              </span>
            </h1>

            {/* Subtitle Paragraph */}
            <p
              className="hero-subtitle"
              style={{
                fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                lineHeight: 1.65,
                color: '#94a3b8',
                marginBottom: '2.25rem',
                maxWidth: '540px',
                wordBreak: 'normal',
                overflowWrap: 'break-word'
              }}
            >
              HexaLearn designs and develops robust, scalable, and secure custom software systems from microservices architectures and high-concurrency portals to bespoke SaaS platforms on modern cloud infrastructure
            </p>

            {/* Buttons */}
            <div
              className="hero-buttons-wrap"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                alignItems: 'center',
                marginBottom: '3.5rem'
              }}
            >
              <button
                className="hero-btn-primary"
                onClick={onStartProject}
                style={{
                  backgroundColor: '#67C84A',
                  color: '#001238',
                  fontWeight: 700,
                  fontSize: '15.2px',
                  padding: '0.85rem 1.85rem',
                  borderRadius: '9999px',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  boxShadow: '0 0 25px rgba(103, 200, 74, 0.4)',
                  transition: 'all 0.25s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#58b23e';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 0 35px rgba(103, 200, 74, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#67C84A';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 0 25px rgba(103, 200, 74, 0.4)';
                }}
              >
                Start a Project →
              </button>

              <button
                className="btn btn-secondary hero-btn-secondary"
                onClick={handleScrollToCapabilities}
                style={{
                  padding: '0.85rem 1.65rem',
                  fontSize: '15.2px',
                  fontWeight: 700,
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  borderColor: 'rgba(255, 255, 255, 0.25)',
                  color: '#ffffff',
                  borderRadius: '50px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.2s ease'
                }}
              >
                <span>Explore Capabilities</span>
              </button>
            </div>

            {/* Metrics Bar */}
            <div
              className="hero-metrics-bar"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '1.5rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                paddingTop: '1.75rem',
                maxWidth: '540px',
                boxSizing: 'border-box',
                width: '100%'
              }}
            >
              <div className="hero-metric-item" style={{ borderRight: '1px solid rgba(255, 255, 255, 0.1)', paddingRight: '1rem' }}>
                <div className="hero-metric-value" style={{ fontSize: '1.75rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.1 }}>
                  500+
                </div>
                <div className="hero-metric-label" style={{ fontSize: '0.825rem', color: '#94a3b8', marginTop: '0.25rem' }}>
                  Projects Delivered
                </div>
              </div>

              <div className="hero-metric-item" style={{ borderRight: '1px solid rgba(255, 255, 255, 0.1)', paddingRight: '1rem' }}>
                <div className="hero-metric-value" style={{ fontSize: '1.75rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.1 }}>
                  99.9%
                </div>
                <div className="hero-metric-label" style={{ fontSize: '0.825rem', color: '#94a3b8', marginTop: '0.25rem' }}>
                  Uptime & Reliability
                </div>
              </div>

              <div className="hero-metric-item">
                <div className="hero-metric-value" style={{ fontSize: '1.75rem', fontWeight: 800, color: '#67C84A', lineHeight: 1.1 }}>
                  ISO
                </div>
                <div className="hero-metric-label" style={{ fontSize: '0.825rem', color: '#94a3b8', marginTop: '0.25rem' }}>
                  Security Aligned
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: 3D ISOMETRIC VECTOR ARCHITECTURE SVG GRAPHIC */}
          <div className="hero-right-col">
            <div className="hero-iso-container">
              {/* Radial Glow */}
              <div
                className="pulse-green-glow"
                style={{
                  position: 'absolute',
                  top: '25%',
                  left: '25%',
                  width: '50%',
                  height: '50%',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(103, 200, 74, 0.3) 0%, rgba(0, 210, 212, 0.1) 55%, transparent 75%)',
                  filter: 'blur(30px)',
                  pointerEvents: 'none'
                }}
              />

              {/* Pure High-Precision 3D Isometric SVG Drawing with Green Multi-Tone Colors */}
              <svg
                viewBox="-15 0 735 600"
                style={{ width: '100%', height: '100%', overflow: 'hidden' }}
                aria-label="3D Isometric Software Ecosystem Graphic"
              >
                <defs>
                  {/* Linear Gradients for 3D Faces */}
                  <linearGradient id="isoTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0d5945" />
                    <stop offset="60%" stopColor="#063327" />
                    <stop offset="100%" stopColor="#021c15" />
                  </linearGradient>

                  <linearGradient id="isoSideLeftGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#0b6149" />
                    <stop offset="100%" stopColor="#02261b" />
                  </linearGradient>

                  <linearGradient id="isoSideRightGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#084735" />
                    <stop offset="100%" stopColor="#011811" />
                  </linearGradient>

                  <linearGradient id="beamGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="rgba(103, 200, 74, 0.95)" />
                    <stop offset="70%" stopColor="rgba(103, 200, 74, 0.35)" />
                    <stop offset="100%" stopColor="rgba(103, 200, 74, 0.05)" />
                  </linearGradient>
                </defs>

                {/* 1. GROUND ISOMETRIC WIREFRAME GRID */}
                <g stroke="rgba(103, 200, 74, 0.22)" strokeWidth="1" opacity="0.8">
                  <line x1="50" y1="210" x2="650" y2="510" />
                  <line x1="110" y1="180" x2="710" y2="480" />
                  <line x1="-10" y1="240" x2="590" y2="540" />

                  <line x1="650" y1="210" x2="50" y2="510" />
                  <line x1="590" y1="180" x2="-10" y2="480" />
                  <line x1="710" y1="240" x2="110" y2="540" />

                  <ellipse cx="350" cy="360" rx="300" ry="150" fill="none" stroke="rgba(103, 200, 74, 0.16)" strokeWidth="1.2" strokeDasharray="6 6" />
                  <ellipse cx="350" cy="360" rx="200" ry="100" fill="none" stroke="rgba(0, 210, 212, 0.2)" strokeWidth="1.2" />
                </g>

                {/* 2. NEON CONNECTING CIRCUIT LINES */}
                <path d="M 350,300 L 230,230 L 130,195" fill="none" stroke="#67C84A" strokeWidth="2.5" className="dash-flow-line" />
                <path d="M 350,300 L 470,230 L 570,195" fill="none" stroke="#67C84A" strokeWidth="2.5" className="dash-flow-line" />
                <path d="M 350,380 L 240,435 L 140,475" fill="none" stroke="#00d2d4" strokeWidth="2.5" className="dash-flow-line" />
                <path d="M 350,380 L 460,435 L 560,475" fill="none" stroke="#67C84A" strokeWidth="2.5" className="dash-flow-line" />

                {/* Circuit Nodes */}
                <circle cx="230" cy="230" r="4.5" fill="#67C84A" />
                <circle cx="470" cy="230" r="4.5" fill="#67C84A" />
                <circle cx="240" cy="435" r="4.5" fill="#00d2d4" />
                <circle cx="460" cy="435" r="4.5" fill="#67C84A" />

                {/* 3. CENTRAL STACKED 3D ISOMETRIC PLATFORM */}
                {/* Tier 1 Base Slab */}
                <polygon points="350,290 500,345 350,400 200,345" fill="url(#isoTopGrad)" stroke="#67C84A" strokeWidth="2.5" />
                <polygon points="500,345 500,370 350,425 350,400" fill="url(#isoSideRightGrad)" stroke="#67C84A" strokeWidth="1.5" />
                <polygon points="200,345 200,370 350,425 350,400" fill="url(#isoSideLeftGrad)" stroke="#67C84A" strokeWidth="1.5" />

                {/* Tier 2 Middle Slab */}
                <polygon points="350,260 470,305 350,350 230,305" fill="url(#isoTopGrad)" stroke="#67C84A" strokeWidth="2.5" />
                <polygon points="470,305 470,325 350,370 350,350" fill="url(#isoSideRightGrad)" stroke="#67C84A" strokeWidth="1.5" />
                <polygon points="230,305 230,325 350,370 350,350" fill="url(#isoSideLeftGrad)" stroke="#67C84A" strokeWidth="1.5" />

                {/* Tier 3 Top Core Processor Chip Slab */}
                <polygon points="350,230 435,270 350,310 265,270" fill="#0b4d3a" stroke="#67C84A" strokeWidth="2.5" />
                <polygon points="435,270 435,285 350,325 350,310" fill="url(#isoSideRightGrad)" stroke="#67C84A" strokeWidth="1.5" />
                <polygon points="265,270 265,285 350,325 350,310" fill="url(#isoSideLeftGrad)" stroke="#67C84A" strokeWidth="1.5" />

                {/* Central Processor Chip Core */}
                <polygon points="350,245 400,268 350,290 300,268" fill="#67C84A" opacity="0.95" />
                <ellipse cx="350" cy="268" rx="16" ry="8" fill="#ffffff" />

                {/* 4. VERTICAL ENERGY BEAM TO CLOUD */}
                <polygon points="325,230 375,230 385,95 315,95" fill="url(#beamGradient)" opacity="0.85" />
                <line x1="350" y1="230" x2="350" y2="85" stroke="#67C84A" strokeWidth="4" />

                {/* 5. HOVERING 3D CLOUD ICON (TOP CENTER AT 350, 85) */}
                <g transform="translate(0, 0)" className="float-iso-item">
                  <ellipse cx="350" cy="85" rx="85" ry="30" fill="none" stroke="#67C84A" strokeWidth="2" strokeDasharray="8 5" />
                  <ellipse cx="350" cy="85" rx="100" ry="36" fill="none" stroke="#00d2d4" strokeWidth="1" opacity="0.4" />

                  {/* Volumetric Cloud Body */}
                  <path
                    d="M 320,92 C 303,92 293,80 297,62 C 300,46 317,38 328,45 C 338,29 368,29 380,45 C 392,38 410,48 406,65 C 414,77 402,92 386,92 Z"
                    fill="rgba(8, 48, 38, 0.95)"
                    stroke="#67C84A"
                    strokeWidth="3.5"
                  />
                  <path
                    d="M 320,92 C 303,92 293,80 297,62 C 300,46 317,38 328,45 C 338,29 368,29 380,45 C 392,38 410,48 406,65 C 414,77 402,92 386,92 Z"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1.2"
                    opacity="0.9"
                  />
                </g>

                {/* 6. TOP LEFT 3D NODE: ISOMETRIC PLATFORM & LAPTOP (130, 195) */}
                <g transform="translate(0, 0)" className="float-iso-item">
                  {/* Elevated 3D Platform Base */}
                  <polygon points="130,175 190,195 130,215 70,195" fill="url(#isoTopGrad)" stroke="#00d2d4" strokeWidth="2" />
                  <polygon points="70,195 70,210 130,230 130,215" fill="url(#isoSideLeftGrad)" stroke="#00d2d4" strokeWidth="1.5" />
                  <polygon points="190,195 190,210 130,230 130,215" fill="url(#isoSideRightGrad)" stroke="#00d2d4" strokeWidth="1.5" />

                  {/* 3D Laptop Body */}
                  <polygon points="130,165 170,178 130,190 90,178" fill="#041a2e" stroke="#00d2d4" strokeWidth="2" />
                  <polygon points="90,178 170,178 170,118 90,118" fill="#021020" stroke="#00d2d4" strokeWidth="2.5" />
                  <rect x="98" y="124" width="64" height="46" fill="#062545" rx="3" />

                  <circle cx="104" cy="130" r="1.5" fill="#ef4444" />
                  <circle cx="109" cy="130" r="1.5" fill="#eab308" />
                  <circle cx="114" cy="130" r="1.5" fill="#22c55e" />

                  {/* Display Screen Code Lines */}
                  <line x1="104" y1="140" x2="122" y2="140" stroke="#67C84A" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="104" y1="148" x2="148" y2="148" stroke="#00d2d4" strokeWidth="2" strokeLinecap="round" />
                  <line x1="104" y1="156" x2="132" y2="156" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
                </g>

                {/* 7. TOP RIGHT 3D NODE: ISOMETRIC PLATFORM & CODE SCREEN (570, 195) */}
                <g transform="translate(0, 0)" className="float-iso-item-delayed">
                  {/* Elevated 3D Platform Base */}
                  <polygon points="570,175 630,195 570,215 510,195" fill="url(#isoTopGrad)" stroke="#67C84A" strokeWidth="2" />
                  <polygon points="510,195 510,210 570,230 570,215" fill="url(#isoSideLeftGrad)" stroke="#67C84A" strokeWidth="1.5" />
                  <polygon points="630,195 630,210 570,230 570,215" fill="url(#isoSideRightGrad)" stroke="#67C84A" strokeWidth="1.5" />

                  {/* 3D Code Display Screen */}
                  <polygon points="535,178 605,178 605,118 535,118" fill="#04221a" stroke="#67C84A" strokeWidth="2.5" />
                  <rect x="542" y="124" width="56" height="46" fill="#02140f" rx="3" />

                  <circle cx="548" cy="130" r="1.5" fill="#ef4444" />
                  <circle cx="553" cy="130" r="1.5" fill="#eab308" />
                  <circle cx="558" cy="130" r="1.5" fill="#22c55e" />

                  {/* Code Symbol </ > */}
                  <text x="570" y="153" fill="#67C84A" fontSize="24" fontWeight="900" textAnchor="middle" fontFamily="monospace">
                    &lt;/&gt;
                  </text>
                </g>

                {/* 8. BOTTOM LEFT 3D NODE: ISOMETRIC PLATFORM & SMARTPHONE (140, 475) */}
                <g transform="translate(0, 0)" className="float-iso-item-delayed">
                  {/* Elevated 3D Platform Base */}
                  <polygon points="140,455 195,475 140,495 85,475" fill="url(#isoTopGrad)" stroke="#00d2d4" strokeWidth="2" />
                  <polygon points="85,475 85,490 140,510 140,495" fill="url(#isoSideLeftGrad)" stroke="#00d2d4" strokeWidth="1.5" />
                  <polygon points="195,475 195,490 140,510 140,495" fill="url(#isoSideRightGrad)" stroke="#00d2d4" strokeWidth="1.5" />

                  {/* 3D Smartphone Device Upright */}
                  <rect x="120" y="405" width="40" height="68" rx="8" fill="#021428" stroke="#00d2d4" strokeWidth="2.5" />
                  <polygon points="160,413 166,410 166,470 160,473" fill="#010a14" stroke="#00d2d4" strokeWidth="1" />
                  <rect x="125" y="413" width="30" height="52" rx="4" fill="#072b4c" />
                  <circle cx="140" cy="439" r="9" fill="rgba(103, 200, 74, 0.35)" stroke="#67C84A" strokeWidth="2" />
                </g>

                {/* 9. BOTTOM RIGHT 3D NODE: ISOMETRIC PLATFORM & DATABASE CYLINDERS (560, 475) */}
                <g transform="translate(0, 0)" className="float-iso-item">
                  {/* Elevated 3D Platform Base */}
                  <polygon points="560,455 615,475 560,495 505,475" fill="url(#isoTopGrad)" stroke="#67C84A" strokeWidth="2" />
                  <polygon points="505,475 505,490 560,510 560,495" fill="url(#isoSideLeftGrad)" stroke="#67C84A" strokeWidth="1.5" />
                  <polygon points="615,475 615,490 560,510 560,495" fill="url(#isoSideRightGrad)" stroke="#67C84A" strokeWidth="1.5" />

                  {/* 3D Stacked Database Cylinders */}
                  <ellipse cx="560" cy="410" rx="34" ry="12" fill="#093d30" stroke="#67C84A" strokeWidth="2" />
                  <path d="M 526,410 L 526,435 A 34 12 0 0 0 594,435 L 594,410" fill="#04221a" stroke="#67C84A" strokeWidth="2" />

                  <path d="M 526,440 L 526,465 A 34 12 0 0 0 594,465 L 594,440" fill="#021712" stroke="#67C84A" strokeWidth="2" />
                  <ellipse cx="560" cy="465" rx="34" ry="12" fill="#073328" stroke="#67C84A" strokeWidth="2" />
                  <circle cx="560" cy="435" r="4" fill="#00d2d4" />
                  <circle cx="560" cy="465" r="4" fill="#67C84A" />
                </g>
              </svg>

              {/* LIGHTWEIGHT CALLOUT BADGES */}

              {/* Top Left Callout: Web Applications */}
              <div className="float-iso-item hero-callout-badge hero-callout-tl">
                <div className="hero-callout-title" style={{ fontWeight: 700, color: '#00d2d4', letterSpacing: '0.04em' }}>
                  — Web Applications
                </div>
                <div className="hero-callout-sub" style={{ color: '#cbd5e1', fontFamily: 'monospace', marginTop: '0.1rem' }}>
                  React / Next.js
                </div>
              </div>

              {/* Top Right Callout: APIs & Integrations */}
              <div className="float-iso-item-delayed hero-callout-badge hero-callout-tr">
                <div className="hero-callout-title" style={{ fontWeight: 700, color: '#67C84A', letterSpacing: '0.04em' }}>
                  APIs & Integrations
                </div>
                <div className="hero-callout-sub" style={{ color: '#cbd5e1', fontFamily: 'monospace', marginTop: '0.1rem' }}>
                  REST / GraphQL
                </div>
              </div>

              {/* Bottom Left Callout: Mobile Apps */}
              <div className="float-iso-item-delayed hero-callout-badge hero-callout-bl">
                <div className="hero-callout-title" style={{ fontWeight: 700, color: '#00d2d4', letterSpacing: '0.04em' }}>
                  Mobile Apps
                </div>
                <div className="hero-callout-sub" style={{ color: '#cbd5e1', fontFamily: 'monospace', marginTop: '0.1rem' }}>
                  React Native
                </div>
              </div>

              {/* Bottom Right Callout: Database */}
              <div className="float-iso-item hero-callout-badge hero-callout-br">
                <div className="hero-callout-title" style={{ fontWeight: 700, color: '#67C84A', letterSpacing: '0.04em' }}>
                  Database
                </div>
                <div className="hero-callout-sub" style={{ color: '#cbd5e1', fontFamily: 'monospace', marginTop: '0.1rem' }}>
                  PostgreSQL / MySQL
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
