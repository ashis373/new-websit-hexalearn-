import React from 'react';

interface UiUxTestingHeroSvgProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * UiUxTestingHeroSvg
 * High-impact, enterprise-grade vector illustration for UI/UX Usability & Pixel Audits.
 * 100% transparent outer canvas, crisp geometry, rich HexaLearn dark brand palette.
 *
 * Architecture:
 * - Top Badge: "FIGMA TO CODE Â· DESIGN SYSTEM & UX AUDIT"
 * - Screen 1 (Left): Visual Design & Vector Precision (Figma 1:1 Hero Artwork + Bezier Curve & Pen Tool + Tap Pointer)
 * - Flow Transition 1: Floating "Sign in" Pill Button with warm amber glow
 * - Screen 2 (Center): Design System Tokens & Usability Heuristics (Form Inputs + User Avatar +
 *   Top Color Token Swatch Palette with Eyedropper + Bottom 2x2 Typography Specimen Matrix)
 * - Flow Transition 2: Streaming Cyan Journey Connector
 * - Screen 3 (Right): Interaction States & Responsive Dashboard (Story Avatars + Card Feed + Telemetry Sparkline + Touch Ripples)
 * - Animated haptic ripples, vector streaming dashes, and floating drift effects
 */
export const UiUxTestingHeroSvg: React.FC<UiUxTestingHeroSvgProps> = ({
  className = '',
  style
}) => {
  return (
    <div
      className={`ui-ux-testing-hero-svg-wrap ${className}`}
      style={{
        width: '100%',
        maxWidth: '850px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
        overflow: 'visible',
        ...style
      }}
      aria-label="UI/UX Usability and Pixel Audits diagram showing 3 synchronized mobile design screens with vector bezier curves, color token swatches, typography matrix, and user interaction flow"
      role="img"
    >
      <svg
        viewBox="0 0 980 540"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          userSelect: 'none'
        }}
        shapeRendering="geometricPrecision"
        textRendering="geometricPrecision"
      >
        <defs>
          <style>{`
            @keyframes uixDashStream {
              from { stroke-dashoffset: 48; }
              to { stroke-dashoffset: 0; }
            }
            @keyframes uixRipplePulse1 {
              0% { r: 6px; opacity: 0.9; stroke-width: 2.2; }
              100% { r: 28px; opacity: 0; stroke-width: 0.8; }
            }
            @keyframes uixRipplePulse2 {
              0% { r: 6px; opacity: 0.9; stroke-width: 2.2; }
              100% { r: 24px; opacity: 0; stroke-width: 0.8; }
            }
            @keyframes uixFloatSubtle1 {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-5px); }
            }
            @keyframes uixFloatSubtle2 {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(4px); }
            }
            @keyframes uixPenHover {
              0%, 100% { transform: translate(0px, 0px); }
              50% { transform: translate(4px, -4px); }
            }
            @keyframes uixLiveBeacon {
              0%, 100% { opacity: 1; transform: scale(1); }
              50% { opacity: 0.4; transform: scale(1.2); }
            }

            .uix-stream-cyan {
              stroke-dasharray: 6 6;
              animation: uixDashStream 1.8s linear infinite;
            }
            .uix-stream-green {
              stroke-dasharray: 6 6;
              animation: uixDashStream 1.6s linear infinite;
            }
            .uix-stream-amber {
              stroke-dasharray: 6 6;
              animation: uixDashStream 2s linear infinite;
            }
            .uix-ripple-1 {
              animation: uixRipplePulse1 2.2s cubic-bezier(0, 0.2, 0.8, 1) infinite;
            }
            .uix-ripple-2 {
              animation: uixRipplePulse2 2.5s cubic-bezier(0, 0.2, 0.8, 1) infinite 0.6s;
            }
            .uix-float-signin {
              animation: uixFloatSubtle1 4.5s ease-in-out infinite;
            }
            .uix-float-palette {
              animation: uixFloatSubtle2 5s ease-in-out infinite;
            }
            .uix-float-type {
              animation: uixFloatSubtle1 5.5s ease-in-out infinite;
            }
            .uix-pen-anim {
              animation: uixPenHover 4s ease-in-out infinite;
            }
            .uix-live-dot {
              animation: uixLiveBeacon 1.8s ease-in-out infinite;
            }
          `}</style>

          {/* Gradients */}
          <linearGradient id="uixPhoneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#041a38" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#010c22" stopOpacity="0.99" />
          </linearGradient>

          <linearGradient id="uixPhoneRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
          </linearGradient>

          <linearGradient id="uixCyanGreenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d2d4" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>

          <linearGradient id="uixAmberGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>

          {/* Mountain Art Gradients */}
          <linearGradient id="uixSkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1c2438" />
            <stop offset="60%" stopColor="#252f48" />
            <stop offset="100%" stopColor="#171e2e" />
          </linearGradient>
          <linearGradient id="uixSunGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
          <linearGradient id="uixPeakBack" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#051a33" />
          </linearGradient>
          <linearGradient id="uixPeakFront" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#042018" />
          </linearGradient>

          {/* Drop Shadows & Glows */}
          <filter id="uixCardShadow" x="-15%" y="-15%" width="130%" height="135%">
            <feDropShadow dx="0" dy="12" stdDeviation="14" floodColor="#000614" floodOpacity="0.92" />
          </filter>
          <filter id="uixGlowCyan" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#00d2d4" floodOpacity="0.75" />
          </filter>
          <filter id="uixGlowAmber" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#f59e0b" floodOpacity="0.8" />
          </filter>
          <filter id="uixPillGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#00d2d4" floodOpacity="0.65" />
          </filter>

          {/* Arrowhead Markers */}
          <marker id="uixArrowCyan" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#00d2d4" />
          </marker>
          <marker id="uixArrowGreen" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#10b981" />
          </marker>
          <marker id="uixArrowAmber" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#f59e0b" />
          </marker>
        </defs>

        {/* Ambient Corner Glows */}
        <circle cx="180" cy="270" r="180" fill="#00d2d4" opacity="0.08" />
        <circle cx="490" cy="270" r="180" fill="#0284c7" opacity="0.08" />
        <circle cx="800" cy="270" r="180" fill="#10b981" opacity="0.08" />

        

        {/* Background Radar Touch Target Rings */}
        <g opacity="0.35">
          <circle cx="65" cy="125" r="36" fill="none" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="65" cy="125" r="20" fill="#f59e0b" opacity="0.2" />
          <circle cx="915" cy="355" r="38" fill="none" stroke="#00d2d4" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="915" cy="355" r="22" fill="#00d2d4" opacity="0.2" />
        </g>

        {/* Entry Flow Arrow into Screen 1 */}
        <path d="M 12 195 L 62 195" stroke="#00d2d4" strokeWidth="1.8" className="uix-stream-cyan" markerEnd="url(#uixArrowCyan)" />

        {/* =========================================================================
            SCREEN 1 (LEFT): ONBOARDING SPLASH & VECTOR BEZIER FIDELITY AUDIT
        ========================================================================= */}
        <g transform="translate(65, 68)" filter="url(#uixCardShadow)">
          {/* Phone Frame */}
          <rect width="230" height="425" rx="26" fill="url(#uixPhoneGrad)" stroke="url(#uixPhoneRimGrad)" strokeWidth="2" />

          {/* Inner Display Canvas */}
          <rect x="8" y="9" width="214" height="407" rx="20" fill="#010a18" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

          {/* Dynamic Island at Top */}
          <rect x="85" y="16" width="60" height="13" rx="6.5" fill="#000000" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="0.8" />
          <circle cx="128" cy="22.5" r="2.5" fill="#0a2a50" />

          {/* Status Bar */}
          <g transform="translate(18, 25)" fill="#ffffff" fontSize="7.5" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
            <text x="0" y="0">9:41</text>
            <text x="178" y="0" textAnchor="end" fill="#00d2d4">100%</text>
          </g>

          {/* Hero Media Card: Beautiful Mountain Artwork (From Reference Graphic) */}
          <g transform="translate(16, 42)">
            <rect width="198" height="175" rx="10" fill="url(#uixSkyGrad)" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1.2" />
            {/* Glowing Sun */}
            <circle cx="50" cy="55" r="17" fill="url(#uixSunGrad)" />
            <circle cx="50" cy="55" r="24" fill="#f59e0b" opacity="0.2" />
            {/* Mountain Peaks */}
            <polygon points="20,175 80,85 140,175" fill="url(#uixPeakBack)" />
            <polygon points="80,85 95,102 80,112 65,102" fill="#38bdf8" opacity="0.85" />
            <polygon points="65,175 125,70 198,175" fill="url(#uixPeakFront)" />
            <polygon points="125,70 140,88 125,96 110,88" fill="#ffffff" opacity="0.9" />

            {/* Figma Token Badge */}
            <rect x="110" y="10" width="78" height="16" rx="4" fill="rgba(0, 12, 34, 0.88)" stroke="#00d2d4" strokeWidth="0.8" />
            <text x="149" y="21" fill="#38bdf8" fontSize="7.5" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              Figma 1:1 Asset
            </text>
          </g>

          {/* Text Content Lines */}
          <g transform="translate(20, 235)">
            <text x="0" y="0" fill="#ffffff" fontSize="12" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
              Design Systems Audit
            </text>
            <text x="0" y="14" fill="#94a3b8" fontSize="8" fontWeight="500" fontFamily="'Plus Jakarta Sans', sans-serif">
              Pixel fidelity &amp; component state verification
            </text>
            <line x1="0" y1="26" x2="190" y2="26" stroke="#1e3a5f" strokeWidth="1.2" />
          </g>

          {/* 3 Pagination Dots (...) */}
          <g transform="translate(100, 285)">
            <circle cx="0" cy="0" r="3" fill="#38bdf8" opacity="0.35" />
            <rect x="7" y="-3" width="14" height="6" rx="3" fill="#00d2d4" />
            <circle cx="28" cy="0" r="3" fill="#38bdf8" opacity="0.35" />
          </g>

          {/* Bottom Primary Button */}
          <g transform="translate(16, 310)">
            <rect width="198" height="42" rx="8" fill="#072a54" stroke="rgba(0, 210, 212, 0.5)" strokeWidth="1.2" />
            <text x="99" y="25" fill="#ffffff" fontSize="11" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              Explore Journey
            </text>
            {/* Active Target Dot */}
            <circle cx="178" cy="21" r="3.5" fill="#00d2d4" />
          </g>

          {/* Home Indicator */}
          <line x1="82" y1="395" x2="148" y2="395" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
        </g>

        {/* Hand Tap Pointer 1: Tapping Screen 1 Bottom Button (Positioned clear of Explore Journey text) */}
        <g transform="translate(245, 404)">
          {/* Haptic Expanding Ripples */}
          <circle cx="12" cy="10" r="14" fill="none" stroke="#00d2d4" className="uix-ripple-1" />
          <circle cx="12" cy="10" r="14" fill="none" stroke="#00d2d4" className="uix-ripple-2" />
          {/* Sleek Translucent Dark Glass Pointer Cursor */}
          <path
            d="M 10 10 L 10 0 C 10 -3, 15 -3, 15 0 L 15 16 L 22 16 C 26 16, 28 20, 26 24 L 21 34 C 20 37, 16 39, 12 39 L 5 39 C 2 39, 0 36, 0 33 L 0 20 C 0 16, 3 13, 7 13 Z"
            fill="#031a38"
            stroke="#00d2d4"
            strokeWidth="1.8"
          />
          <circle cx="12.5" cy="0" r="2" fill="#ffffff" />
        </g>

        {/* =========================================================================
            FLOW TRANSITION: Screen 1 ➔ Screen 2 (Continuous Unbroken Dotted Stream)
        ========================================================================= */}
        <path
          d="M 295 280 L 375 280"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2.5"
          className="uix-stream-amber"
          markerEnd="url(#uixArrowAmber)"
        />

        {/* =========================================================================
            SCREEN 2 (CENTER): FORM INTERACTION & ACCESSIBILITY AUDIT
        ========================================================================= */}
        <g transform="translate(375, 68)" filter="url(#uixCardShadow)">
          {/* Phone Frame */}
          <rect width="230" height="425" rx="26" fill="url(#uixPhoneGrad)" stroke="url(#uixPhoneRimGrad)" strokeWidth="2" />

          {/* Inner Display Canvas */}
          <rect x="8" y="9" width="214" height="407" rx="20" fill="#010a18" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

          {/* Dynamic Island */}
          <rect x="85" y="16" width="60" height="13" rx="6.5" fill="#000000" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="0.8" />
          <circle cx="128" cy="22.5" r="2.5" fill="#0a2a50" />

          {/* Status Bar */}
          <g transform="translate(18, 25)" fill="#ffffff" fontSize="7.5" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
            <text x="0" y="0">9:41</text>
            <text x="178" y="0" textAnchor="end" fill="#00d2d4">100%</text>
          </g>

          {/* User Profile Avatar with Dual Concentric Glow Rings */}
          <g transform="translate(100, 48)">
            <circle cx="15" cy="15" r="18" fill="none" stroke="#00d2d4" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="15" cy="15" r="15" fill="#072a54" stroke="#00d2d4" strokeWidth="1.2" />
            <circle cx="15" cy="11" r="5" fill="#38bdf8" />
            <path d="M 6 25 C 6 20, 10 18, 15 18 C 20 18, 24 20, 24 25 Z" fill="#38bdf8" />
          </g>

          {/* Form Input 1: Email (Audited Token State) */}
          <g transform="translate(16, 100)">
            <rect width="198" height="42" rx="8" fill="#041a38" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.2" />
            <text x="14" y="24" fill="#38bdf8" fontSize="8.5" fontWeight="600" fontFamily="monospace">
              alex.morgan@hexalearn.com
            </text>
            {/* Blinking Caret */}
            <line x1="162" y1="12" x2="162" y2="30" stroke="#00d2d4" strokeWidth="1.8" className="uix-live-dot" />
            {/* Target Dot on Right Edge */}
            <circle cx="184" cy="21" r="3.5" fill="#00d2d4" />
          </g>

          {/* Form Input 2: Password (Interactive Focus State) */}
          <g transform="translate(16, 155)">
            <rect width="198" height="42" rx="8" fill="#041a38" stroke="rgba(245, 158, 11, 0.75)" strokeWidth="1.4" />
            {/* Masked Password Dots */}
            {[0, 10, 20, 30, 40, 50, 60, 70].map((dx, i) => (
              <circle key={i} cx={20 + dx} cy="21" r="2.5" fill="#f59e0b" />
            ))}
            <text x="184" y="24" fill="#10b981" fontSize="8" fontWeight="800" textAnchor="end" fontFamily="monospace">
              SHOW
            </text>
          </g>

          {/* UI/UX Heuristic Checklist Box (Inside Screen 2) */}
          <g transform="translate(16, 215)">
            <rect width="198" height="92" rx="8" fill="#020f26" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
            <g transform="translate(12, 20)" fontSize="8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
              {/* Check 1 */}
              <circle cx="4" cy="0" r="3" fill="#10b981" />
              <text x="14" y="3" fill="#ffffff">48x48dp Touch Target:</text>
              <text x="135" y="3" fill="#10b981" fontWeight="800">PASS</text>

              {/* Check 2 */}
              <circle cx="4" cy="24" r="3" fill="#00d2d4" />
              <text x="14" y="27" fill="#ffffff">Contrast Ratio (AAA):</text>
              <text x="135" y="27" fill="#00d2d4" fontWeight="800">8.4 : 1</text>

              {/* Check 3 */}
              <circle cx="4" cy="48" r="3" fill="#f59e0b" />
              <text x="14" y="51" fill="#ffffff">Cognitive Friction:</text>
              <text x="135" y="51" fill="#f59e0b" fontWeight="800">LOW</text>
            </g>
          </g>

          {/* Secondary Action Button */}
          <g transform="translate(16, 320)">
            <rect width="198" height="38" rx="8" fill="#042247" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1" />
            <text x="99" y="23" fill="#00d2d4" fontSize="10" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              Continue with Single Sign-On
            </text>
          </g>

          {/* Home Indicator */}
          <line x1="82" y1="395" x2="148" y2="395" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
        </g>

        {/* Hand Tap Pointer 2: Tapping Screen 2 Password Field */}
        <g transform="translate(520, 240)">
          <circle cx="12" cy="10" r="14" fill="none" stroke="#f59e0b" className="uix-ripple-1" />
          <path
            d="M 10 10 L 10 0 C 10 -3, 15 -3, 15 0 L 15 16 L 22 16 C 26 16, 28 20, 26 24 L 21 34 C 20 37, 16 39, 12 39 L 5 39 C 2 39, 0 36, 0 33 L 0 20 C 0 16, 3 13, 7 13 Z"
            fill="#031a38"
            stroke="#f59e0b"
            strokeWidth="1.8"
          />
          <circle cx="12.5" cy="0" r="2" fill="#ffffff" />
        </g>

        {/* =========================================================================
            FLOW TRANSITION: Screen 2 ➔ Screen 3 (Continuous Unbroken Dotted Stream)
        ========================================================================= */}
        <path
          d="M 605 280 L 685 280"
          fill="none"
          stroke="#00d2d4"
          strokeWidth="2.5"
          className="uix-stream-cyan"
          markerEnd="url(#uixArrowCyan)"
        />

        {/* =========================================================================
            SCREEN 3 (RIGHT): DASHBOARD STORY AVATARS & CONTENT FEED
        ========================================================================= */}
        <g transform="translate(685, 68)" filter="url(#uixCardShadow)">
          {/* Phone Frame */}
          <rect width="230" height="425" rx="26" fill="url(#uixPhoneGrad)" stroke="url(#uixPhoneRimGrad)" strokeWidth="2" />

          {/* Inner Display Canvas */}
          <rect x="8" y="9" width="214" height="407" rx="20" fill="#010a18" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

          {/* Dynamic Island */}
          <rect x="85" y="16" width="60" height="13" rx="6.5" fill="#000000" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="0.8" />
          <circle cx="128" cy="22.5" r="2.5" fill="#0a2a50" />

          {/* Status Bar */}
          <g transform="translate(18, 25)" fill="#ffffff" fontSize="7.5" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
            <text x="0" y="0">9:41</text>
            <text x="178" y="0" textAnchor="end" fill="#00d2d4">100%</text>
          </g>

          {/* Story User Avatar Bubbles (4 Avatars with Status Rings) */}
          <g transform="translate(16, 42)">
            {[
              { offset: 0, color: '#00d2d4' },
              { offset: 50, color: '#10b981' },
              { offset: 100, color: '#38bdf8' },
              { offset: 150, color: '#f59e0b' }
            ].map((story, i) => (
              <g key={i} transform={`translate(${story.offset}, 0)`}>
                {/* Active Status Ring */}
                <circle cx="19" cy="19" r="19" fill="none" stroke={story.color} strokeWidth="1.4" />
                <circle cx="19" cy="19" r="16" fill="#062244" />
                <circle cx="19" cy="15" r="5" fill="#ffffff" />
                <path d="M 9 27 C 9 22, 13 20, 19 20 C 25 20, 29 22, 29 27 Z" fill="#ffffff" />
              </g>
            ))}
          </g>

          {/* Feed Card 1 */}
          <g transform="translate(16, 92)">
            <rect width="198" height="120" rx="10" fill="#041a38" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1.2" />
            {/* Card Header & Artwork */}
            <rect x="10" y="10" width="178" height="68" rx="6" fill="#020d20" />
            {/* Mountain Preview in Thumbnail */}
            <polygon points="25,78 60,35 95,78" fill="#0284c7" opacity="0.6" />
            <polygon points="50,78 85,25 125,78" fill="#10b981" opacity="0.7" />
            <circle cx="42" cy="30" r="8" fill="#f59e0b" opacity="0.75" />

            {/* Card Content Lines */}
            <line x1="12" y1="90" x2="140" y2="90" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="12" y1="102" x2="95" y2="102" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />

            {/* Verified Badge */}
            <rect x="135" y="86" width="52" height="18" rx="4" fill="#03261a" stroke="#10b981" strokeWidth="0.8" />
            <text x="161" y="98" fill="#10b981" fontSize="7.5" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              âœ“ Audited
            </text>
          </g>

          {/* Feed Card 2: Interactive Telemetry Card */}
          <g transform="translate(16, 222)">
            <rect width="198" height="142" rx="10" fill="#041a38" stroke="rgba(16, 185, 129, 0.45)" strokeWidth="1.2" />

            {/* Sparkline Usability Telemetry Curve */}
            <g transform="translate(12, 14)">
              <text x="0" y="10" fill="#ffffff" fontSize="9" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
                Usability Lift Telemetry
              </text>
              <text x="0" y="22" fill="#10b981" fontSize="8" fontWeight="800" fontFamily="monospace">
                +34% Conversion Gain
              </text>

              {/* Sparkline Path */}
              <path
                d="M 5 62 L 35 48 L 70 55 L 105 32 L 140 40 L 170 18"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="170" cy="18" r="4.5" fill="#10b981" className="uix-live-dot" />
              <circle cx="170" cy="18" r="1.5" fill="#ffffff" />
            </g>

            {/* Target Dot on Right Edge */}
            <circle cx="184" cy="71" r="3.5" fill="#10b981" />
          </g>

          {/* Home Indicator */}
          <line x1="82" y1="395" x2="148" y2="395" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
        </g>

        {/* Hand Tap Pointer 3: Tapping Screen 3 Bottom Card */}
        <g transform="translate(835, 380)">
          <circle cx="12" cy="10" r="14" fill="none" stroke="#10b981" className="uix-ripple-1" />
          <path
            d="M 10 10 L 10 0 C 10 -3, 15 -3, 15 0 L 15 16 L 22 16 C 26 16, 28 20, 26 24 L 21 34 C 20 37, 16 39, 12 39 L 5 39 C 2 39, 0 36, 0 33 L 0 20 C 0 16, 3 13, 7 13 Z"
            fill="#031a38"
            stroke="#10b981"
            strokeWidth="1.8"
          />
          <circle cx="12.5" cy="0" r="2" fill="#ffffff" />
        </g>

        {/* Exit Flow Vector exiting to the right */}
        <path d="M 869 355 L 965 355" stroke="#10b981" strokeWidth="1.8" className="uix-stream-green" markerEnd="url(#uixArrowGreen)" />
      </svg>
    </div>
  );
};

export default UiUxTestingHeroSvg;


