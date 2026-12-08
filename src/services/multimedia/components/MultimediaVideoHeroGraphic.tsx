import React from 'react';

interface MultimediaVideoHeroGraphicProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * MultimediaVideoHeroGraphic
 * High-precision 3D Cinematic Video Production & NLE Studio Console:
 * - 660x420 standard canvas with zero content clipping or text overflow
 * - 3D Cinema Camera Viewport: Centered isometric 3D camera body with multi-ring cine prime lens,
 *   turntable alignment grid, optical ray cone, and real-time recording HUD (REC 00:04:18:12)
 * - DaVinci Resolve ACES Color Suite: Lift, Gamma, Gain calibrated color wheels with responsive scopes
 * - AI Video Neural Engine: Neural frame generation status indicator (4K 60fps)
 * - Multi-Track Cinematic NLE Timeline: V2 Titles & FX, V1 4K Cinema Camera, A1 Master Dialogue,
 *   A2 Music & Foley with audio waveform bars and scrubbing playhead
 * - Enterprise Delivery Format Bar: Apple ProRes 422 HQ, ACES Rec.709, EBU R128, CEA-608
 */
export const MultimediaVideoHeroGraphic: React.FC<MultimediaVideoHeroGraphicProps> = ({
  className = '',
  style
}) => {
  return (
    <div
      className={`multimedia-video-hero-graphic ${className}`}
      style={{
        width: '100%',
        maxWidth: '660px',
        height: '420px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        ...style
      }}
      aria-label="HexaLearn 3D Cinematic Video Production Studio Visualizer"
      role="img"
    >
      <svg
        viewBox="0 0 660 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: '100%',
          maxWidth: '660px',
          maxHeight: '420px',
          display: 'block',
          overflow: 'visible'
        }}
      >
        <defs>
          {/* Main Background Gradient */}
          <linearGradient id="mvhg-main-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#031126" />
            <stop offset="55%" stopColor="#020B1A" />
            <stop offset="100%" stopColor="#010612" />
          </linearGradient>

          {/* Viewport Dark Background */}
          <linearGradient id="mvhg-viewport-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#020916" />
            <stop offset="100%" stopColor="#01050F" />
          </linearGradient>

          {/* Card Glass Gradient */}
          <linearGradient id="mvhg-card-glass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.05)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.015)" />
          </linearGradient>

          {/* Camera Metal Gradients */}
          <linearGradient id="mvhg-cam-top" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0E335E" />
            <stop offset="100%" stopColor="#061B36" />
          </linearGradient>
          <linearGradient id="mvhg-cam-side-left" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#082245" />
            <stop offset="100%" stopColor="#031024" />
          </linearGradient>
          <linearGradient id="mvhg-cam-side-right" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0A2952" />
            <stop offset="100%" stopColor="#04152E" />
          </linearGradient>

          {/* Optical Lens Coating Gradient */}
          <linearGradient id="mvhg-lens-coating" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#67C84A" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.8" />
          </linearGradient>

          {/* Optical Projection Ray Cone */}
          <linearGradient id="mvhg-ray-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#67C84A" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
          </linearGradient>

          {/* Color Wheel Gradients */}
          <linearGradient id="mvhg-wheel-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          <linearGradient id="mvhg-wheel-green" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A3E635" />
            <stop offset="100%" stopColor="#3E8F2A" />
          </linearGradient>
          <linearGradient id="mvhg-wheel-amber" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>

          {/* Grid pattern */}
          <pattern id="mvhg-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0, 229, 255, 0.04)" strokeWidth="0.8" />
          </pattern>
        </defs>

        <style>{`
          @keyframes mvhgCamFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-5px); }
          }
          @keyframes mvhgRecPulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.25; transform: scale(0.92); }
          }
          @keyframes mvhgPlayheadPulse {
            0%, 100% { opacity: 0.85; }
            50% { opacity: 1; filter: drop-shadow(0 0 4px #EF4444); }
          }
          @keyframes mvhgDashFlow {
            to { stroke-dashoffset: -24; }
          }
          @keyframes mvhgAudioWave {
            0%, 100% { transform: scaleY(0.7); }
            50% { transform: scaleY(1.25); }
          }
          .mvhg-cam-float {
            animation: mvhgCamFloat 4s ease-in-out infinite;
          }
          .mvhg-rec-dot {
            transform-origin: 295px 78px;
            animation: mvhgRecPulse 1.4s ease-in-out infinite;
          }
          .mvhg-playhead {
            animation: mvhgPlayheadPulse 2s ease-in-out infinite;
          }
          .mvhg-dash-flow {
            stroke-dasharray: 4 4;
            animation: mvhgDashFlow 2s linear infinite;
          }
          .mvhg-wave-1 { transform-origin: bottom; animation: mvhgAudioWave 1.2s ease-in-out infinite; }
          .mvhg-wave-2 { transform-origin: bottom; animation: mvhgAudioWave 1.4s ease-in-out infinite 0.3s; }
          .mvhg-wave-3 { transform-origin: bottom; animation: mvhgAudioWave 1.1s ease-in-out infinite 0.6s; }
        `}</style>

        {/* ----------------------------------------------------------------- */}
        {/* 01. MAIN CONSOLE CHASSIS                                          */}
        {/* ----------------------------------------------------------------- */}
        <rect
          x="10"
          y="10"
          width="640"
          height="400"
          rx="18"
          fill="url(#mvhg-main-bg)"
          stroke="rgba(0, 229, 255, 0.22)"
          strokeWidth="1.5"
        />

        {/* Studio Grid Background */}
        <rect x="10" y="10" width="640" height="400" rx="18" fill="url(#mvhg-grid)" />

        {/* Console Header Bar */}
        <rect x="10" y="10" width="640" height="38" rx="18" fill="rgba(255, 255, 255, 0.035)" />
        <path d="M 10 32 L 10 48 L 650 48 L 650 32" fill="rgba(255, 255, 255, 0.035)" />
        <line x1="10" y1="48" x2="650" y2="48" stroke="rgba(0, 229, 255, 0.15)" strokeWidth="1" />

        {/* Mac OS Window Controls */}
        <circle cx="32" cy="29" r="4.5" fill="#EF4444" opacity="0.85" />
        <circle cx="47" cy="29" r="4.5" fill="#F59E0B" opacity="0.85" />
        <circle cx="62" cy="29" r="4.5" fill="#10B981" opacity="0.85" />

        {/* Console Title Telemetry */}
        <text
          x="82"
          y="33"
          fill="#94A3B8"
          fontSize="11"
          fontFamily="var(--font-sans, 'Inter', monospace)"
          fontWeight="600"
          letterSpacing="0.04em"
        >
          HEXALEARN VIDEO STUDIO // 4K PRORES · DAVINCI ACES
        </text>

        {/* Header Right Status Chip */}
        <rect
          x="485"
          y="20"
          width="150"
          height="19"
          rx="9.5"
          fill="rgba(103, 200, 74, 0.12)"
          stroke="rgba(103, 200, 74, 0.35)"
        />
        <circle cx="497" cy="29.5" r="3.5" fill="#67C84A" />
        <text
          x="507"
          y="33"
          fill="#67C84A"
          fontSize="9.5"
          fontFamily="var(--font-sans, 'Inter', sans-serif)"
          fontWeight="700"
          letterSpacing="0.06em"
        >
          ACES CC · REC.709
        </text>

        {/* ----------------------------------------------------------------- */}
        {/* 02. LEFT COLUMN: 3D CINEMA CAMERA VIEWPORT (CENTERED RIG)          */}
        {/* ----------------------------------------------------------------- */}
        <g id="mvhg-3d-viewport">
          {/* Viewport Frame */}
          <rect
            x="26"
            y="58"
            width="352"
            height="195"
            rx="12"
            fill="url(#mvhg-viewport-bg)"
            stroke="rgba(0, 229, 255, 0.28)"
            strokeWidth="1.2"
          />

          {/* Viewport Header */}
          <rect x="26" y="58" width="352" height="26" rx="12" fill="rgba(255, 255, 255, 0.04)" />
          <path d="M 26 72 L 26 84 L 378 84 L 378 72" fill="rgba(255, 255, 255, 0.04)" />

          <text
            x="40"
            y="75"
            fill="#38BDF8"
            fontSize="9.5"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
            fontWeight="700"
            letterSpacing="0.08em"
          >
            3D CAMERA RIG // 35MM SENSOR
          </text>

          {/* REC Blinking Status Indicator */}
          <circle cx="295" cy="71" r="4" fill="#EF4444" className="mvhg-rec-dot" />
          <text
            x="305"
            y="75"
            fill="#EF4444"
            fontSize="9"
            fontFamily="monospace"
            fontWeight="800"
            letterSpacing="0.04em"
          >
            REC 00:04:18
          </text>

          {/* Rule of Thirds Cinematic Framing Crosshairs */}
          <g stroke="rgba(0, 229, 255, 0.12)" strokeWidth="0.8" strokeDasharray="3 3">
            <line x1="143" y1="84" x2="143" y2="253" />
            <line x1="261" y1="84" x2="261" y2="253" />
            <line x1="26" y1="140" x2="378" y2="140" />
            <line x1="26" y1="197" x2="378" y2="197" />
          </g>

          {/* Center Turntable Platform (Ground Disc in Perspective) */}
          <g transform="translate(202, 185)">
            <ellipse cx="0" cy="0" rx="95" ry="34" fill="rgba(0, 229, 255, 0.04)" stroke="rgba(0, 229, 255, 0.22)" strokeWidth="1" />
            <ellipse cx="0" cy="0" rx="72" ry="25" fill="none" stroke="rgba(103, 200, 74, 0.35)" strokeWidth="1.2" className="mvhg-dash-flow" />
            <ellipse cx="0" cy="0" rx="36" ry="13" fill="none" stroke="rgba(0, 229, 255, 0.4)" strokeWidth="1" />
            {/* Axis markers */}
            <line x1="-95" y1="0" x2="-80" y2="0" stroke="#00E5FF" strokeWidth="1.5" />
            <line x1="80" y1="0" x2="95" y2="0" stroke="#00E5FF" strokeWidth="1.5" />
            <line x1="0" y1="-34" x2="0" y2="-24" stroke="#00E5FF" strokeWidth="1.5" />
            <line x1="0" y1="24" x2="0" y2="34" stroke="#00E5FF" strokeWidth="1.5" />
          </g>

          {/* ------------------------------------------------------------- */}
          {/* CENTERED 3D ISOMETRIC CAMERA RIG WITH FLOATING ANIMATION      */}
          {/* ------------------------------------------------------------- */}
          <g transform="translate(195, 150)">
            <g className="mvhg-cam-float">
              {/* Holographic Projection Ray Cone (Forward from Front Lens) */}
              <polygon
                points="52,-8 135,-38 145,28 52,18"
                fill="url(#mvhg-ray-grad)"
              />
              <line x1="52" y1="-8" x2="135" y2="-38" stroke="rgba(0, 229, 255, 0.5)" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="52" y1="18" x2="145" y2="28" stroke="rgba(103, 200, 74, 0.45)" strokeWidth="1" strokeDasharray="3 3" />

              {/* Camera Base Mounting Plate */}
              <polygon points="-48,22 10,42 42,28 -16,8" fill="#020914" stroke="rgba(0, 229, 255, 0.4)" strokeWidth="1" />

              {/* Main Camera Body (Isometric Cube) */}
              {/* Top Face */}
              <polygon points="-40,-25 12,-4 0,16 -52,-5" fill="url(#mvhg-cam-top)" stroke="#00E5FF" strokeWidth="1.4" />
              {/* Left Back Face */}
              <polygon points="-52,-5 0,16 0,42 -52,21" fill="url(#mvhg-cam-side-left)" stroke="#00E5FF" strokeWidth="1.4" />
              {/* Right Front Face (Lens Mount Side) */}
              <polygon points="0,16 12,-4 12,22 0,42" fill="url(#mvhg-cam-side-right)" stroke="#00E5FF" strokeWidth="1.4" />

              {/* Camera Top Handle */}
              <path
                d="M -35 -27 L -18 -35 L 5 -24"
                fill="none"
                stroke="#67C84A"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <line x1="-35" y1="-27" x2="-35" y2="-21" stroke="#67C84A" strokeWidth="2.5" />
              <line x1="5" y1="-24" x2="5" y2="-18" stroke="#67C84A" strokeWidth="2.5" />

              {/* Top Director's Monitor / EVF */}
              <polygon points="-30,-48 -10,-40 -12,-32 -32,-40" fill="#041B38" stroke="#00E5FF" strokeWidth="1.2" />
              <polygon points="-30,-48 -32,-40 -32,-28 -30,-36" fill="#020D1C" stroke="#00E5FF" strokeWidth="1.2" />
              <polygon points="-10,-40 -12,-32 -12,-20 -10,-28" fill="#0A3366" stroke="#00E5FF" strokeWidth="1.2" />
              {/* Live EVF Waveform Screen */}
              <line x1="-28" y1="-38" x2="-14" y2="-32" stroke="#67C84A" strokeWidth="1.5" />
              <circle cx="-25" cy="-37" r="1.5" fill="#EF4444" />

              {/* V-Mount Battery Pack (Rear Left) */}
              <polygon points="-58,-2 -46,3 -46,24 -58,19" fill="#0B1A2C" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1" />
              <circle cx="-52" cy="4" r="1.5" fill="#67C84A" />
              <circle cx="-52" cy="9" r="1.5" fill="#67C84A" />
              <circle cx="-52" cy="14" r="1.5" fill="#67C84A" />

              {/* Coaxial Cine Prime Lens Barrel (Extending Front Right) */}
              {/* Lens Barrel Segment 1 */}
              <polygon points="6,3 28,-7 28,14 6,24" fill="#061F3D" stroke="#00E5FF" strokeWidth="1.2" />
              <ellipse cx="17" cy="8" rx="8" ry="14" fill="#031224" stroke="#67C84A" strokeWidth="1.2" />

              {/* Focus Ring Ribs */}
              <line x1="14" y1="1" x2="20" y2="4" stroke="#67C84A" strokeWidth="1.2" />
              <line x1="14" y1="7" x2="20" y2="10" stroke="#67C84A" strokeWidth="1.2" />
              <line x1="14" y1="13" x2="20" y2="16" stroke="#67C84A" strokeWidth="1.2" />

              {/* Lens Barrel Segment 2 (Front Element) */}
              <polygon points="28,-7 48,-16 48,5 28,14" fill="#0A2C54" stroke="#00E5FF" strokeWidth="1.4" />
              {/* Front Glass Optical Element with Cyan/Green Multi-Coating */}
              <ellipse cx="48" cy="-5" rx="7" ry="15" fill="url(#mvhg-lens-coating)" stroke="#00E5FF" strokeWidth="1.5" />
              <ellipse cx="48" cy="-5" rx="4" ry="9" fill="#001830" stroke="rgba(255, 255, 255, 0.7)" strokeWidth="1" />
              <circle cx="49" cy="-7" r="1.8" fill="#FFFFFF" opacity="0.9" />

              {/* Holographic Dimension Reticle Ring */}
              <ellipse cx="10" cy="10" rx="64" ry="28" fill="none" stroke="rgba(0, 229, 255, 0.45)" strokeWidth="1.2" strokeDasharray="5 3" />
              <circle cx="74" cy="10" r="2.5" fill="#00E5FF" />
              <circle cx="-54" cy="10" r="2.5" fill="#67C84A" />
            </g>
          </g>

          {/* Bottom Telemetry Chip inside Viewport */}
          <rect
            x="36"
            y="222"
            width="210"
            height="22"
            rx="5"
            fill="rgba(0, 8, 20, 0.88)"
            stroke="rgba(0, 229, 255, 0.35)"
          />
          <circle cx="46" cy="233" r="2.5" fill="#00E5FF" />
          <text
            x="54"
            y="236.5"
            fill="#CBD5E1"
            fontSize="9"
            fontFamily="monospace"
            fontWeight="600"
          >
            ISO 800 · 24 FPS · 180° SHUTTER · 5600K
          </text>
        </g>

        {/* ----------------------------------------------------------------- */}
        {/* 03. RIGHT TOP: DAVINCI RESOLVE ACES COLOR SUITE (FITS CLEANLY)    */}
        {/* ----------------------------------------------------------------- */}
        <g id="mvhg-color-suite">
          {/* Color Suite Container */}
          <rect
            x="388"
            y="58"
            width="246"
            height="122"
            rx="12"
            fill="url(#mvhg-card-glass)"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth="1.2"
          />

          {/* Color Suite Header */}
          <rect x="388" y="58" width="246" height="26" rx="12" fill="rgba(255, 255, 255, 0.04)" />
          <path d="M 388 72 L 388 84 L 634 84 L 634 72" fill="rgba(255, 255, 255, 0.04)" />

          <text
            x="402"
            y="75"
            fill="#38BDF8"
            fontSize="9.5"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
            fontWeight="700"
            letterSpacing="0.08em"
          >
            COLOR SUITE // ACES CC
          </text>

          <text
            x="620"
            y="75"
            textAnchor="end"
            fill="#67C84A"
            fontSize="9"
            fontFamily="monospace"
            fontWeight="700"
          >
            32-BIT
          </text>

          {/* 3 Circular Color Grading Wheels (Lift, Gamma, Gain) */}
          {/* Wheel 1: LIFT (Shadows / Cyan) */}
          <g transform="translate(426, 122)">
            <circle cx="0" cy="0" r="22" fill="#020914" stroke="rgba(0, 229, 255, 0.45)" strokeWidth="1.4" />
            <circle cx="0" cy="0" r="16" fill="none" stroke="rgba(0, 229, 255, 0.18)" strokeWidth="0.8" />
            {/* Color Crosshair Node */}
            <circle cx="-5" cy="4" r="3.5" fill="url(#mvhg-wheel-cyan)" stroke="#FFFFFF" strokeWidth="1" />
            <line x1="-5" y1="-8" x2="-5" y2="8" stroke="rgba(0, 229, 255, 0.5)" strokeWidth="0.8" />
            <line x1="-12" y1="4" x2="2" y2="4" stroke="rgba(0, 229, 255, 0.5)" strokeWidth="0.8" />
            <text x="0" y="34" textAnchor="middle" fill="#94A3B8" fontSize="8" fontWeight="800" fontFamily="sans-serif">
              LIFT
            </text>
          </g>

          {/* Wheel 2: GAMMA (Midtones / Brand Green) */}
          <g transform="translate(511, 122)">
            <circle cx="0" cy="0" r="22" fill="#020914" stroke="rgba(103, 200, 74, 0.5)" strokeWidth="1.4" />
            <circle cx="0" cy="0" r="16" fill="none" stroke="rgba(103, 200, 74, 0.2)" strokeWidth="0.8" />
            {/* Color Crosshair Node */}
            <circle cx="3" cy="-4" r="3.5" fill="url(#mvhg-wheel-green)" stroke="#FFFFFF" strokeWidth="1" />
            <line x1="3" y1="-12" x2="3" y2="4" stroke="rgba(103, 200, 74, 0.5)" strokeWidth="0.8" />
            <line x1="-5" y1="-4" x2="11" y2="-4" stroke="rgba(103, 200, 74, 0.5)" strokeWidth="0.8" />
            <text x="0" y="34" textAnchor="middle" fill="#94A3B8" fontSize="8" fontWeight="800" fontFamily="sans-serif">
              GAMMA
            </text>
          </g>

          {/* Wheel 3: GAIN (Highlights / Amber Warm) */}
          <g transform="translate(596, 122)">
            <circle cx="0" cy="0" r="22" fill="#020914" stroke="rgba(245, 158, 11, 0.5)" strokeWidth="1.4" />
            <circle cx="0" cy="0" r="16" fill="none" stroke="rgba(245, 158, 11, 0.2)" strokeWidth="0.8" />
            {/* Color Crosshair Node */}
            <circle cx="4" cy="5" r="3.5" fill="url(#mvhg-wheel-amber)" stroke="#FFFFFF" strokeWidth="1" />
            <line x1="4" y1="-3" x2="4" y2="13" stroke="rgba(245, 158, 11, 0.5)" strokeWidth="0.8" />
            <line x1="-4" y1="5" x2="12" y2="5" stroke="rgba(245, 158, 11, 0.5)" strokeWidth="0.8" />
            <text x="0" y="34" textAnchor="middle" fill="#94A3B8" fontSize="8" fontWeight="800" fontFamily="sans-serif">
              GAIN
            </text>
          </g>
        </g>

        {/* ----------------------------------------------------------------- */}
        {/* 04. RIGHT MIDDLE: AI NEURAL FRAME ENGINE (NO OVERFLOW)            */}
        {/* ----------------------------------------------------------------- */}
        <g id="mvhg-ai-engine">
          <rect
            x="388"
            y="188"
            width="246"
            height="65"
            rx="12"
            fill="url(#mvhg-card-glass)"
            stroke="rgba(0, 229, 255, 0.25)"
            strokeWidth="1.2"
          />

          <text
            x="402"
            y="205"
            fill="#00E5FF"
            fontSize="9.5"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
            fontWeight="800"
            letterSpacing="0.08em"
          >
            AI NEURAL PROCESSING
          </text>

          {/* Inner Status Capsule (Padded, No Overflow) */}
          <rect
            x="402"
            y="215"
            width="218"
            height="27"
            rx="6"
            fill="rgba(2, 9, 22, 0.85)"
            stroke="rgba(255, 255, 255, 0.09)"
          />
          <circle cx="416" cy="228.5" r="3.5" fill="#67C84A" />
          <text
            x="426"
            y="232"
            fill="#FFFFFF"
            fontSize="9"
            fontFamily="var(--font-sans, 'Inter', sans-serif)"
            fontWeight="600"
          >
            Neural Frame Gen: 4K 60fps
          </text>
          <text
            x="608"
            y="232"
            textAnchor="end"
            fill="#67C84A"
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="700"
          >
            ACTIVE
          </text>
        </g>

        {/* ----------------------------------------------------------------- */}
        {/* 05. LOWER PANEL: MULTI-TRACK CINEMATIC NLE TIMELINE               */}
        {/* ----------------------------------------------------------------- */}
        <g id="mvhg-nle-timeline">
          {/* Timeline Shell */}
          <rect
            x="26"
            y="262"
            width="608"
            height="98"
            rx="12"
            fill="#000917"
            stroke="rgba(0, 229, 255, 0.24)"
            strokeWidth="1.2"
          />

          {/* Left Track Names Sidebar */}
          <rect x="26" y="262" width="125" height="98" rx="12" fill="rgba(255, 255, 255, 0.03)" />
          <path d="M 151 262 L 151 360" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

          {/* Track Labels */}
          <text x="36" y="280" fill="#38BDF8" fontSize="8.5" fontWeight="700" fontFamily="sans-serif">
            V2: TITLES &amp; FX
          </text>
          <text x="36" y="303" fill="#00D2D4" fontSize="8.5" fontWeight="700" fontFamily="sans-serif">
            V1: 4K CINEMA A-ROLL
          </text>
          <text x="36" y="326" fill="#67C84A" fontSize="8.5" fontWeight="700" fontFamily="sans-serif">
            A1: DIALOGUE MASTER
          </text>
          <text x="36" y="348" fill="#F59E0B" fontSize="8.5" fontWeight="700" fontFamily="sans-serif">
            A2: MUSIC &amp; FOLEY
          </text>

          {/* Clip Strips on Tracks */}
          {/* V2 Clip: Titles & Overlays */}
          <rect x="180" y="271" width="180" height="13" rx="3.5" fill="rgba(56, 189, 248, 0.22)" stroke="#38BDF8" strokeWidth="0.9" />
          <text x="188" y="281" fill="#BAE6FD" fontSize="7.5" fontWeight="600" fontFamily="sans-serif">Lower-Third Key</text>

          <rect x="420" y="271" width="150" height="13" rx="3.5" fill="rgba(56, 189, 248, 0.22)" stroke="#38BDF8" strokeWidth="0.9" />
          <text x="428" y="281" fill="#BAE6FD" fontSize="7.5" fontWeight="600" fontFamily="sans-serif">Logo Resolve</text>

          {/* V1 Clip: Main 4K A-Roll Video */}
          <rect x="160" y="294" width="460" height="13" rx="3.5" fill="rgba(0, 210, 212, 0.2)" stroke="#00D2D4" strokeWidth="0.9" />
          {/* Cut points on V1 */}
          <line x1="290" y1="294" x2="290" y2="307" stroke="#000917" strokeWidth="2" />
          <line x1="440" y1="294" x2="440" y2="307" stroke="#000917" strokeWidth="2" />

          {/* A1 Clip: Dialogue Master with Animated Waveforms */}
          <rect x="160" y="317" width="460" height="13" rx="3.5" fill="rgba(103, 200, 74, 0.16)" stroke="#67C84A" strokeWidth="0.9" />
          {/* Mini Waveform Bars inside A1 Clip */}
          <g stroke="#67C84A" strokeWidth="1" strokeLinecap="round" opacity="0.8">
            <line x1="175" y1="321" x2="175" y2="326" className="mvhg-wave-1" />
            <line x1="185" y1="319" x2="185" y2="328" className="mvhg-wave-2" />
            <line x1="195" y1="322" x2="195" y2="325" className="mvhg-wave-3" />
            <line x1="205" y1="319" x2="205" y2="328" className="mvhg-wave-1" />
            <line x1="215" y1="320" x2="215" y2="327" className="mvhg-wave-2" />
            <line x1="225" y1="322" x2="225" y2="325" className="mvhg-wave-3" />
            <line x1="235" y1="319" x2="235" y2="328" className="mvhg-wave-1" />
            <line x1="245" y1="321" x2="245" y2="326" className="mvhg-wave-2" />
            <line x1="330" y1="320" x2="330" y2="327" className="mvhg-wave-1" />
            <line x1="340" y1="319" x2="340" y2="328" className="mvhg-wave-2" />
            <line x1="350" y1="322" x2="350" y2="325" className="mvhg-wave-3" />
            <line x1="480" y1="319" x2="480" y2="328" className="mvhg-wave-1" />
            <line x1="490" y1="320" x2="490" y2="327" className="mvhg-wave-2" />
            <line x1="500" y1="322" x2="500" y2="325" className="mvhg-wave-3" />
          </g>

          {/* A2 Clip: Music Bed & Foley */}
          <rect x="195" y="340" width="395" height="13" rx="3.5" fill="rgba(245, 158, 11, 0.16)" stroke="#F59E0B" strokeWidth="0.9" />

          {/* Scrubbing Red Playhead */}
          <g className="mvhg-playhead" transform="translate(345, 0)">
            <line x1="0" y1="264" x2="0" y2="358" stroke="#EF4444" strokeWidth="1.8" />
            <polygon points="-5,264 5,264 0,272" fill="#EF4444" />
          </g>
        </g>

        {/* ----------------------------------------------------------------- */}
        {/* 06. BOTTOM SPEC STRIP (ACCURATELY SIZED, ZERO OVERFLOW)            */}
        {/* ----------------------------------------------------------------- */}
        <g id="mvhg-bottom-specs">
          <rect
            x="26"
            y="369"
            width="608"
            height="29"
            rx="8"
            fill="rgba(255, 255, 255, 0.035)"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="1"
          />
          <circle cx="42" cy="383.5" r="3.5" fill="#67C84A" />
          <text
            x="54"
            y="387"
            fill="#94A3B8"
            fontSize="9.5"
            fontFamily="var(--font-sans, 'Inter', sans-serif)"
            fontWeight="600"
            letterSpacing="0.02em"
          >
            Enterprise delivery: Apple ProRes 422 HQ · ACES Rec.709 · EBU R128 Audio · CEA-608 Captions
          </text>
        </g>
      </svg>
    </div>
  );
};
