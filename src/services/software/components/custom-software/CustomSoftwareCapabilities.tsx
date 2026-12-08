import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const CustomSoftwareCapabilities: React.FC = () => {
  return (
    <section
      id="section-capabilities"
      style={{
        padding: '5.5rem 1.5rem',
        backgroundColor: '#FAFBFD',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid #E2E8F0'
      }}
    >
      {/* Top Left & Bottom Left Subtle Grid Wave Background Graphics (Exact Match with Reference Image) */}
      <svg
        viewBox="0 0 1440 300"
        style={{
          position: 'absolute',
          top: '-20px',
          left: '-40px',
          width: '600px',
          height: '240px',
          pointerEvents: 'none',
          opacity: 0.65,
          zIndex: 1
        }}
      >
        <path d="M -50,20 Q 200,160 550,50" fill="none" stroke="#22c55e" strokeWidth="1.2" opacity="0.4" strokeDasharray="4 4" />
        <path d="M -50,60 Q 250,190 600,90" fill="none" stroke="#67C84A" strokeWidth="1" opacity="0.3" />
        <path d="M -50,100 Q 180,240 500,130" fill="none" stroke="#22c55e" strokeWidth="0.8" opacity="0.25" />
        <circle cx="180" cy="115" r="3.5" fill="#22c55e" opacity="0.7" />
        <circle cx="420" cy="85" r="3" fill="#67C84A" opacity="0.6" />
      </svg>

      <svg
        viewBox="0 0 1440 300"
        style={{
          position: 'absolute',
          bottom: '-30px',
          left: '-40px',
          width: '700px',
          height: '260px',
          pointerEvents: 'none',
          opacity: 0.65,
          zIndex: 1
        }}
      >
        <path d="M -50,200 Q 300,100 650,220" fill="none" stroke="#22c55e" strokeWidth="1.2" opacity="0.4" strokeDasharray="4 4" />
        <path d="M -50,240 Q 250,150 600,260" fill="none" stroke="#67C84A" strokeWidth="1" opacity="0.3" />
        <circle cx="280" cy="155" r="4" fill="#22c55e" opacity="0.7" />
        <circle cx="580" cy="235" r="3" fill="#67C84A" opacity="0.6" />
      </svg>

      <div className="container-wide" style={{
        maxWidth: 'var(--container-wide, 1440px)',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2
      }}
      >
        <div className="our-solutions-container">
          <style>{`
            .our-solutions-container {
              display: grid;
              grid-template-columns: 1fr;
              gap: 2.5rem;
              align-items: start;
            }
            .our-solutions-left {
              width: 100%;
              min-width: 0;
            }
            .our-solutions-right {
              width: 100%;
              min-width: 0;
            }
            @media (min-width: 1024px) {
              .our-solutions-container {
                grid-template-columns: 390px minmax(0, 1fr);
                gap: 2.25rem;
              }
              .our-solutions-left {
                position: sticky;
                top: 100px;
              }
            }
            @media (min-width: 1240px) {
              .our-solutions-container {
                grid-template-columns: 440px minmax(0, 1fr);
                gap: 2.75rem;
              }
            }
            @media (min-width: 1440px) {
              .our-solutions-container {
                grid-template-columns: 460px minmax(0, 1fr);
                gap: 3rem;
              }
            }
            .cards-grid {
              display: grid;
              grid-template-columns: 1fr;
              gap: 1.25rem;
            }
            @media (min-width: 640px) {
              .cards-grid {
                grid-template-columns: repeat(2, 1fr);
              }
            }
            @media (min-width: 1240px) {
              .cards-grid {
                grid-template-columns: repeat(3, 1fr);
              }
            }
            .solution-card {
              transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .solution-card:hover {
              transform: translateY(-4px);
              box-shadow: 0 16px 32px rgba(0, 18, 56, 0.08) !important;
            }
            .solution-card-dark:hover {
              transform: translateY(-4px);
              box-shadow: 0 20px 40px rgba(0, 18, 56, 0.35) !important;
            }
            @media (max-width: 991px) {
              .our-solutions-left {
                text-align: center;
                display: flex;
                flex-direction: column;
                align-items: center;
                margin: 0 auto;
                width: 100%;
              }
              .our-solutions-left .badge-pill {
                margin: 0 auto 0.85rem auto !important;
              }
              .our-solutions-left h2 {
                text-align: center !important;
                margin-left: auto !important;
                margin-right: auto !important;
                max-width: 680px;
              }
              .our-solutions-left p {
                text-align: center !important;
                margin-left: auto !important;
                margin-right: auto !important;
                max-width: 580px !important;
              }
              .solutions-pillars-wrapper {
                width: 100%;
                max-width: 680px;
                margin: 0 auto;
              }
            }
            @media (max-width: 640px) {
              .solutions-pillars-grid {
                grid-template-columns: 1fr !important;
                gap: 1rem !important;
                justify-items: center;
              }
              .solution-pillar-item {
                display: flex;
                flex-direction: column;
                align-items: center;
                text-align: center;
                max-width: 280px;
                width: 100%;
              }
              .solution-pillar-icon-wrap {
                justify-content: center !important;
              }
              .solutions-desktop-line {
                display: none !important;
              }
              .pillar-mobile-connector {
                display: flex !important;
              }
              .solutions-impact-banner {
                flex-direction: column !important;
                align-items: flex-start !important;
              }
            }
            @media (min-width: 641px) {
              .pillar-mobile-connector {
                display: none !important;
              }
              .solutions-desktop-line {
                display: block;
              }
            }
          `}</style>

          {/* LEFT COLUMN: Sticky Intro + 3 Pillars */}
          <div className="our-solutions-left">
            {/* Eyebrow */}
            <div className="badge-pill" style={{ marginBottom: '0.85rem' }}>
              <ShieldCheck size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>OUR SOLUTIONS</span>
            </div>

            {/* Headline with Card 01 Matching Green Blur Gradient Highlight */}
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.2vw, 2.75rem)',
                fontWeight: 800,
                color: 'var(--brand-navy-950, #000c22)',
                lineHeight: 1.18,
                marginBottom: '1.25rem',
                letterSpacing: '-0.025em',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              Custom software solutions designed for{' '}

              high performance

            </h2>

            {/* Description Paragraph */}
            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-secondary, #334155)',
                lineHeight: 1.65,
                marginBottom: '2.25rem',
                maxWidth: '420px',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Whether you are building a new SaaS product from scratch or scaling an internal enterprise portal, our full-stack engineers deliver resilient code built to last.
            </p>

            {/* 3 Feature Pillars with Interconnecting Tech Line Graphics */}
            <div
              className="solutions-pillars-wrapper"
              style={{
                position: 'relative',
                marginBottom: 0,
                paddingTop: '1.25rem',
                paddingBottom: '1.25rem',
                borderTop: '1px solid #E2E8F0',
                borderBottom: '1px solid #E2E8F0'
              }}
            >
              {/* Connected Technology Line Graphics SVG in Background (Desktop & Tablet) */}
              <svg
                className="solutions-desktop-line"
                viewBox="0 0 360 40"
                style={{
                  position: 'absolute',
                  top: '26px',
                  left: 0,
                  width: '100%',
                  height: '24px',
                  pointerEvents: 'none',
                  zIndex: 1
                }}
              >
                {/* Horizontal Dashed Connecting Line between 3 Nodes */}
                <line x1="30" y1="12" x2="330" y2="12" stroke="#22C55E" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.4" />
                {/* Animated Data Pulses */}
                <circle cx="105" cy="12" r="3" fill="#22C55E" opacity="0.7" />
                <circle cx="225" cy="12" r="3" fill="#67C84A" opacity="0.7" />
              </svg>

              <div
                className="solutions-pillars-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '0.85rem',
                  position: 'relative',
                  zIndex: 2
                }}
              >
                {/* Pillar 1: Modern Technologies */}
                <div className="solution-pillar-item">
                  <div className="solution-pillar-icon-wrap" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #001A36 0%, #063C2D 100%)',
                        border: '1.5px solid #22C55E',
                        boxShadow: '0 4px 14px rgba(34, 197, 94, 0.25)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#22C55E',
                        flexShrink: 0
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                  </div>
                  <div style={{ fontSize: '13px', fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)', fontWeight: 800, color: '#000000', letterSpacing: '0.08em', marginBottom: '0.2rem' }}>
                    01/TECH
                  </div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0F172A', lineHeight: 1.25, fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)' }}>
                    Modern Technologies
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#64748B', marginTop: '0.25rem', lineHeight: 1.35, fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                    Built for today &amp; tomorrow
                  </div>
                </div>

                {/* Mobile Connector 1 -> 2 */}
                <div
                  className="pillar-mobile-connector"
                  style={{
                    display: 'none',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '3px',
                    margin: '0.15rem auto'
                  }}
                  aria-hidden="true"
                >
                  <span style={{ width: '2px', height: '6px', backgroundColor: '#22C55E', opacity: 0.5, borderRadius: '1px' }} />
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#22C55E' }} />
                  <span style={{ width: '2px', height: '6px', backgroundColor: '#22C55E', opacity: 0.5, borderRadius: '1px' }} />
                </div>

                {/* Pillar 2: Agile Delivery */}
                <div className="solution-pillar-item">
                  <div className="solution-pillar-icon-wrap" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #001A36 0%, #063C2D 100%)',
                        border: '1.5px solid #22C55E',
                        boxShadow: '0 4px 14px rgba(34, 197, 94, 0.25)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#22C55E',
                        flexShrink: 0
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                      </svg>
                    </div>
                  </div>
                  <div style={{ fontSize: '13px', fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)', fontWeight: 800, color: '#000000', letterSpacing: '0.08em', marginBottom: '0.2rem' }}>
                    02/AGILE
                  </div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0F172A', lineHeight: 1.25, fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)' }}>
                    Agile Delivery
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#64748B', marginTop: '0.25rem', lineHeight: 1.35, fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                    Faster time to market
                  </div>
                </div>

                {/* Mobile Connector 2 -> 3 */}
                <div
                  className="pillar-mobile-connector"
                  style={{
                    display: 'none',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '3px',
                    margin: '0.15rem auto'
                  }}
                  aria-hidden="true"
                >
                  <span style={{ width: '2px', height: '6px', backgroundColor: '#22C55E', opacity: 0.5, borderRadius: '1px' }} />
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#22C55E' }} />
                  <span style={{ width: '2px', height: '6px', backgroundColor: '#22C55E', opacity: 0.5, borderRadius: '1px' }} />
                </div>

                {/* Pillar 3: Dedicated Engineering Teams */}
                <div className="solution-pillar-item">
                  <div className="solution-pillar-icon-wrap" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #001A36 0%, #063C2D 100%)',
                        border: '1.5px solid #22C55E',
                        boxShadow: '0 4px 14px rgba(34, 197, 94, 0.25)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#22C55E',
                        flexShrink: 0
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                      </svg>
                    </div>
                  </div>
                  <div style={{ fontSize: '13px', fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)', fontWeight: 800, color: '#000000', letterSpacing: '0.08em', marginBottom: '0.2rem' }}>
                    03/TEAMS
                  </div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0F172A', lineHeight: 1.25, fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)' }}>
                    Dedicated Engineering Teams
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#64748B', marginTop: '0.25rem', lineHeight: 1.35, fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                    Skilled &amp; collaborative
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: 6 CARDS IN 3x2 GRID + IMPACT BANNER */}
          <div className="our-solutions-right">
            <div className="cards-grid">
              {/* ================= CARD 01: DARK HERO CARD ================= */}
              <div
                className="solution-card solution-card-dark"
                style={{
                  backgroundColor: '#00142A',
                  backgroundImage: 'radial-gradient(circle at 85% 85%, rgba(34, 197, 94, 0.22), transparent 65%)',
                  borderRadius: '16px',
                  padding: '1.5rem 1.35rem',
                  color: '#ffffff',
                  border: '1px solid rgba(34, 197, 94, 0.25)',
                  boxShadow: '0 10px 25px rgba(0, 18, 42, 0.22)',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '300px'
                }}
              >
                <div style={{ position: 'relative', zIndex: 2 }}>
                  {/* Top Bar: Icon + Number Badge */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        flexShrink: 0,
                        backgroundColor: 'rgba(34, 197, 94, 0.15)',
                        border: '1px solid rgba(34, 197, 94, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#67C84A'
                      }}
                    >
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.5 19C19.9853 19 22 16.9853 22 14.5C22 12.1564 20.206 10.2315 17.9175 10.0244C17.4339 6.59253 14.4828 4 10.9 4C7.034 4 3.9 7.13401 3.9 11C3.9 11.2334 3.91147 11.464 3.93386 11.6913C2.25732 12.2355 1 13.7895 1 15.65C1 18.0524 2.94756 20 5.35 20" />
                      </svg>
                    </div>
                    <span style={{ fontSize: '0.875rem', fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)', fontWeight: 800, color: '#67C84A' }}>
                      01
                    </span>
                  </div>

                  {/* Title (No Arrow) */}
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.5rem', lineHeight: 1.35, fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)' }}>
                    Cloud-native web applications
                  </h3>

                  {/* Description (Comma before and) */}
                  <p style={{ fontSize: '0.885rem', color: '#94A3B8', lineHeight: 1.6, marginBottom: '1.15rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                    Modern, responsive web apps built for speed, scalability, and seamless user experiences.
                  </p>

                  {/* Key Benefits */}
                  <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#67C84A', marginBottom: '0.35rem', letterSpacing: '0.02em', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                      Key benefits
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      <li style={{ fontSize: '0.85rem', color: '#CBD5E1', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                        <span style={{ color: '#67C84A', fontWeight: 800 }}>✓</span> Modern UI/UX
                      </li>
                      <li style={{ fontSize: '0.85rem', color: '#CBD5E1', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                        <span style={{ color: '#67C84A', fontWeight: 800 }}>✓</span> Scalable architecture
                      </li>
                      <li style={{ fontSize: '0.85rem', color: '#CBD5E1', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                        <span style={{ color: '#67C84A', fontWeight: 800 }}>✓</span> High performance
                      </li>
                    </ul>
                  </div>
                </div>

                {/* 3D Isometric Laptop & Orbital Matrix SVG Graphic directly anchored bottom right */}
                <svg
                  viewBox="0 0 180 130"
                  style={{
                    position: 'absolute',
                    right: '-12px',
                    bottom: '-12px',
                    width: '145px',
                    height: '105px',
                    pointerEvents: 'none'
                  }}
                >
                  <defs>
                    <linearGradient id="card1LaptopScreen" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#002447" />
                      <stop offset="100%" stopColor="#001228" />
                    </linearGradient>
                  </defs>

                  {/* Concentric Green Radial Ellipses */}
                  <ellipse cx="105" cy="95" rx="65" ry="25" fill="none" stroke="#22c55e" strokeWidth="1" opacity="0.35" strokeDasharray="3 3" />
                  <ellipse cx="105" cy="95" rx="45" ry="17" fill="none" stroke="#00d2d4" strokeWidth="1" opacity="0.45" />
                  <ellipse cx="105" cy="95" rx="25" ry="9" fill="none" stroke="#22c55e" strokeWidth="1.2" opacity="0.6" />

                  {/* Laptop Base */}
                  <polygon points="105,75 155,95 105,115 55,95" fill="#001A36" stroke="#00d2d4" strokeWidth="1.2" />
                  <polygon points="55,95 105,115 105,119 55,99" fill="#000F21" />
                  <polygon points="105,115 155,95 155,99 105,119" fill="#00142D" />

                  {/* Keyboard Trackpad */}
                  <polygon points="105,98 115,102 105,106 95,102" fill="#003159" opacity="0.8" />

                  {/* Laptop Screen */}
                  <polygon points="55,95 105,75 105,25 55,45" fill="url(#card1LaptopScreen)" stroke="#22c55e" strokeWidth="1.5" />
                  <polygon points="59,92 101,75 101,31 59,48" fill="#001024" />

                  {/* Code Lines on Screen */}
                  <line x1="65" y1="56" x2="82" y2="49" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />
                  <line x1="65" y1="64" x2="95" y2="52" stroke="#00d2d4" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="65" y1="72" x2="88" y2="63" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="65" y1="80" x2="92" y2="70" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" />

                  {/* Glowing Accent Orbs */}
                  <circle cx="140" cy="85" r="3" fill="#22c55e" />
                  <circle cx="70" cy="102" r="2" fill="#00d2d4" />
                </svg>
              </div>

              {/* ================= CARD 02: LIGHT CARD ================= */}
              <div
                className="solution-card"
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  padding: '1.5rem 1.35rem',
                  border: '1px solid #E2E8F0',
                  boxShadow: '0 4px 16px rgba(0, 18, 56, 0.03)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '300px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        flexShrink: 0,
                        backgroundColor: '#f0fdf4',
                        border: '1px solid #bbf7d0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#16a34a'
                      }}
                    >
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polygon points="12 2 2 7 12 12 22 7 12 2" />
                        <polyline points="2 17 12 22 22 17" />
                        <polyline points="2 12 12 17 22 12" />
                      </svg>
                    </div>
                    <span style={{ fontSize: '0.875rem', fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)', fontWeight: 800, color: '#166534' }}>
                      02
                    </span>
                  </div>

                  {/* Title (No Arrow) */}
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem', lineHeight: 1.35, fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)' }}>
                    Bespoke SaaS platform engineering
                  </h3>

                  <p style={{ fontSize: '0.885rem', color: '#64748B', lineHeight: 1.6, marginBottom: '1.15rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                    Scalable multi-tenant SaaS platforms with advanced business logic and automation.
                  </p>

                  <div>
                    {/* Key Benefits (High contrast, easy on the eyes) */}
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#166534', marginBottom: '0.35rem', letterSpacing: '0.02em', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                      Key benefits
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      <li style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                        <span style={{ color: '#16a34a', fontWeight: 800 }}>✓</span> Tenant management
                      </li>
                      <li style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                        <span style={{ color: '#16a34a', fontWeight: 800 }}>✓</span> Subscription & billing
                      </li>
                      <li style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                        <span style={{ color: '#16a34a', fontWeight: 800 }}>✓</span> Flexible feature set
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* ================= CARD 03: LIGHT CARD ================= */}
              <div
                className="solution-card"
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  padding: '1.5rem 1.35rem',
                  border: '1px solid #E2E8F0',
                  boxShadow: '0 4px 16px rgba(0, 18, 56, 0.03)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '300px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        flexShrink: 0,
                        backgroundColor: '#f0fdf4',
                        border: '1px solid #bbf7d0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#16a34a'
                      }}
                    >
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="18" cy="5" r="3" />
                        <circle cx="6" cy="12" r="3" />
                        <circle cx="18" cy="19" r="3" />
                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                      </svg>
                    </div>
                    <span style={{ fontSize: '0.875rem', fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)', fontWeight: 800, color: '#166534' }}>
                      03
                    </span>
                  </div>

                  {/* Title (No Arrow) */}
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem', lineHeight: 1.35, fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)' }}>
                    APIs & enterprise integration
                  </h3>

                  {/* Description (Comma before and) */}
                  <p style={{ fontSize: '0.885rem', color: '#64748B', lineHeight: 1.6, marginBottom: '1.15rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                    Secure, high-throughput APIs connecting your systems, ERPs, CRMs, and third-party tools.
                  </p>

                  <div>
                    {/* Key Benefits (High contrast, easy on the eyes) */}
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#166534', marginBottom: '0.35rem', letterSpacing: '0.02em', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                      Key benefits
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      <li style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                        <span style={{ color: '#16a34a', fontWeight: 800 }}>✓</span> REST/GraphQL APIs
                      </li>
                      <li style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                        <span style={{ color: '#16a34a', fontWeight: 800 }}>✓</span> Real-time data sync
                      </li>
                      <li style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                        <span style={{ color: '#16a34a', fontWeight: 800 }}>✓</span> Reduced manual work
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* ================= CARD 04: LIGHT CARD ================= */}
              <div
                className="solution-card"
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  padding: '1.5rem 1.35rem',
                  border: '1px solid #E2E8F0',
                  boxShadow: '0 4px 16px rgba(0, 18, 56, 0.03)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '300px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        flexShrink: 0,
                        backgroundColor: '#f0fdf4',
                        border: '1px solid #bbf7d0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#16a34a'
                      }}
                    >
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="5" y="2" width="14" height="20" rx="3" />
                        <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3" />
                      </svg>
                    </div>
                    <span style={{ fontSize: '0.875rem', fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)', fontWeight: 800, color: '#166534' }}>
                      04
                    </span>
                  </div>

                  {/* Title (No Arrow) */}
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem', lineHeight: 1.35, fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)' }}>
                    Cross-platform mobile applications
                  </h3>

                  <p style={{ fontSize: '0.885rem', color: '#64748B', lineHeight: 1.6, marginBottom: '1.15rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                    Native-feel apps for iOS and Android with a consistent and seamless experience.
                  </p>

                  <div>
                    {/* Key Benefits (High contrast, easy on the eyes) */}
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#166534', marginBottom: '0.35rem', letterSpacing: '0.02em', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                      Key benefits
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      <li style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                        <span style={{ color: '#16a34a', fontWeight: 800 }}>✓</span> iOS & Android
                      </li>
                      <li style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                        <span style={{ color: '#16a34a', fontWeight: 800 }}>✓</span> Offline capabilities
                      </li>
                      <li style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                        <span style={{ color: '#16a34a', fontWeight: 800 }}>✓</span> App store deployment
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* ================= CARD 05: LIGHT CARD ================= */}
              <div
                className="solution-card"
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  padding: '1.5rem 1.35rem',
                  border: '1px solid #E2E8F0',
                  boxShadow: '0 4px 16px rgba(0, 18, 56, 0.03)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '300px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        flexShrink: 0,
                        backgroundColor: '#f0fdf4',
                        border: '1px solid #bbf7d0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#16a34a'
                      }}
                    >
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="3" />
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                      </svg>
                    </div>
                    <span style={{ fontSize: '0.875rem', fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)', fontWeight: 800, color: '#166534' }}>
                      05
                    </span>
                  </div>

                  {/* Title (No Arrow) */}
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem', lineHeight: 1.35, fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)' }}>
                    Microservices & event-driven backends
                  </h3>

                  <p style={{ fontSize: '0.885rem', color: '#64748B', lineHeight: 1.6, marginBottom: '1.15rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                    Decoupled, event-driven architectures that scale dynamically and handle high-traffic systems.
                  </p>

                  <div>
                    {/* Key Benefits (High contrast, easy on the eyes) */}
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#166534', marginBottom: '0.35rem', letterSpacing: '0.02em', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                      Key benefits
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      <li style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                        <span style={{ color: '#16a34a', fontWeight: 800 }}>✓</span> Event bus (Kafka/RabbitMQ/SQS)
                      </li>
                      <li style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                        <span style={{ color: '#16a34a', fontWeight: 800 }}>✓</span> Auto-scaling
                      </li>
                      <li style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                        <span style={{ color: '#16a34a', fontWeight: 800 }}>✓</span> Distributed logging & tracing
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* ================= CARD 06: DARK HERO CARD ================= */}
              <div
                className="solution-card solution-card-dark"
                style={{
                  backgroundColor: '#00142A',
                  backgroundImage: 'radial-gradient(circle at 85% 85%, rgba(34, 197, 94, 0.22), transparent 65%)',
                  borderRadius: '16px',
                  padding: '1.5rem 1.35rem',
                  color: '#ffffff',
                  border: '1px solid rgba(34, 197, 94, 0.25)',
                  boxShadow: '0 10px 25px rgba(0, 18, 42, 0.22)',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '300px'
                }}
              >
                <div style={{ position: 'relative', zIndex: 2 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        flexShrink: 0,
                        backgroundColor: 'rgba(34, 197, 94, 0.15)',
                        border: '1px solid rgba(34, 197, 94, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#67C84A'
                      }}
                    >
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <ellipse cx="12" cy="5" rx="9" ry="3" />
                        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
                        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                      </svg>
                    </div>
                    <span style={{ fontSize: '0.875rem', fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)', fontWeight: 800, color: '#67C84A' }}>
                      06
                    </span>
                  </div>

                  {/* Title (No Arrow) */}
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.5rem', lineHeight: 1.35, fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)' }}>
                    Legacy software modernization
                  </h3>

                  <p style={{ fontSize: '0.885rem', color: '#94A3B8', lineHeight: 1.6, marginBottom: '1.15rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                    Re-architect and modernize your existing systems for better performance and flexibility.
                  </p>

                  <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#67C84A', marginBottom: '0.35rem', letterSpacing: '0.02em', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                      Key benefits
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      <li style={{ fontSize: '0.85rem', color: '#CBD5E1', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                        <span style={{ color: '#67C84A', fontWeight: 800 }}>✓</span> Strangler migration strategy
                      </li>
                      <li style={{ fontSize: '0.85rem', color: '#CBD5E1', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                        <span style={{ color: '#67C84A', fontWeight: 800 }}>✓</span> Database & schema upgrades
                      </li>
                      <li style={{ fontSize: '0.85rem', color: '#CBD5E1', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                        <span style={{ color: '#67C84A', fontWeight: 800 }}>✓</span> Security vulnerability remediation
                      </li>
                    </ul>
                  </div>
                </div>

                {/* 3D Isometric Database Stack SVG Graphic anchored cleanly in bottom right corner without overlapping text */}
                <svg
                  viewBox="0 0 160 120"
                  style={{
                    position: 'absolute',
                    right: '-4px',
                    bottom: '-4px',
                    width: '105px',
                    height: '80px',
                    pointerEvents: 'none',
                    opacity: 0.38,
                    zIndex: 1
                  }}
                >
                  <defs>
                    <linearGradient id="card6DbGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#004D32" />
                      <stop offset="100%" stopColor="#001811" />
                    </linearGradient>
                  </defs>

                  {/* Base Radar Ellipses */}
                  <ellipse cx="110" cy="95" rx="45" ry="18" fill="none" stroke="#22c55e" strokeWidth="1" opacity="0.35" strokeDasharray="3 3" />
                  <ellipse cx="110" cy="95" rx="30" ry="12" fill="none" stroke="#00d2d4" strokeWidth="1" opacity="0.45" />

                  {/* Bottom Database Cylinder */}
                  <path d="M 90,75 L 90,92 A 20 7 0 0 0 130,92 L 130,75" fill="url(#card6DbGrad)" stroke="#22c55e" strokeWidth="1.2" />
                  <ellipse cx="110" cy="75" rx="20" ry="7" fill="#00291A" stroke="#22c55e" strokeWidth="1.2" />

                  {/* Middle Database Cylinder */}
                  <path d="M 90,58 L 90,73 A 20 7 0 0 0 130,73 L 130,58" fill="url(#card6DbGrad)" stroke="#00d2d4" strokeWidth="1.2" />
                  <ellipse cx="110" cy="58" rx="20" ry="7" fill="#003322" stroke="#00d2d4" strokeWidth="1.2" />

                  {/* Top Database Cylinder */}
                  <path d="M 90,41 L 90,56 A 20 7 0 0 0 130,56 L 130,41" fill="url(#card6DbGrad)" stroke="#22c55e" strokeWidth="1.2" />
                  <ellipse cx="110" cy="41" rx="20" ry="7" fill="#004A2E" stroke="#22c55e" strokeWidth="1.4" />

                  {/* LED Lights */}
                  <circle cx="102" cy="82" r="1.8" fill="#22c55e" />
                  <circle cx="102" cy="65" r="1.8" fill="#00d2d4" />
                  <circle cx="102" cy="48" r="1.8" fill="#22c55e" />
                </svg>
              </div>
            </div>

            {/* Bottom Callout Banner: From Idea to Impact */}
            <div
              className="solutions-impact-banner"
              style={{
                marginTop: '1.35rem',
                backgroundColor: '#00142A',
                backgroundImage: 'radial-gradient(circle at 85% 50%, rgba(34, 197, 94, 0.22), transparent 70%), linear-gradient(135deg, rgba(2, 26, 66, 0.7) 0%, rgba(0, 18, 42, 0.95) 100%)',
                border: '1px solid rgba(34, 197, 94, 0.25)',
                borderRadius: '16px',
                padding: '1.25rem 1.65rem',
                display: 'flex',
                gap: '1.25rem',
                alignItems: 'center',
                boxShadow: '0 10px 25px rgba(0, 18, 42, 0.22)',
                color: '#ffffff',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  backgroundColor: 'rgba(34, 197, 94, 0.15)',
                  border: '1px solid rgba(34, 197, 94, 0.3)',
                  borderRadius: '10px',
                  width: '42px',
                  height: '42px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#22C55E',
                  fontSize: '1.3rem',
                  fontWeight: 800,
                  flexShrink: 0
                }}
              >
                ↗
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: '#ffffff', margin: '0 0 0.25rem' }}>
                  From idea to impact
                </h4>
                <p style={{ fontSize: '0.885rem', color: '#94A3B8', margin: 0, lineHeight: 1.45 }}>
                  We build software that adapts to your goals,{' '}
                  <span
                    style={{
                      background: 'linear-gradient(135deg, #67C84A 0%, #22C55E 40%, #38BDF8 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      fontWeight: 700,
                      display: 'inline-block'
                    }}
                  >
                    not the other way around.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
