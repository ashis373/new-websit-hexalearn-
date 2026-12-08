import React from 'react';

export interface DemoSmallSvgProps {
  categorySlug: string;
  category?: string;
  demoId?: string;
  accentColor?: string;
  className?: string;
  isHovered?: boolean;
}

/**
 * DemoSmallSvg
 * High-end, decent vector artwork representing interactive learning experiences.
 * - Pure graphic & visual compositions (NO fake wireframe text lines or dummy blocks)
 * - Layered glassmorphic depth, 3D isometric motifs, and ambient neon lighting
 * - Clean top clearance so floating badges never clash
 * - Aligned with the HexaLearn Studio Workbench & modern product showcase aesthetics
 */
export const DemoSmallSvg: React.FC<DemoSmallSvgProps> = ({
  categorySlug,
  category = '',
  demoId = '',
  accentColor = '#004593',
  className = '',
  isHovered = false
}) => {
  const slug = (categorySlug || '').toLowerCase();
  const cat = (category || '').toLowerCase();
  const id = (demoId || '').toLowerCase();

  const isSim = slug.includes('sim') || cat.includes('sim') || id.includes('sim') || id.includes('pos');
  const isScenario = slug.includes('scenario') || cat.includes('scenario') || id.includes('triage') || id.includes('branch');
  const isGamified = slug.includes('game') || slug.includes('quest') || cat.includes('gam') || id.includes('hunter') || id.includes('quest');
  const isMicro = slug.includes('micro') || cat.includes('micro') || id.includes('burst') || id.includes('primer');
  const isSpatial = slug.includes('spatial') || slug.includes('360') || cat.includes('360') || id.includes('walkthrough') || id.includes('cockpit');
  const isCompliance = slug.includes('compliance') || cat.includes('compliance') || id.includes('aml') || id.includes('risk') || id.includes('hipaa');

  const safeId = (demoId || categorySlug || 'demo').replace(/[^a-zA-Z0-9_-]/g, '-');

  // Shared Master Definitions (Gradients & Filters)
  const sharedDefs = (
    <defs>
      {/* Background radial spotlights */}
      <radialGradient id={`spot-cyan-${safeId}`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#00D2D4" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#001238" stopOpacity="0" />
      </radialGradient>

      <radialGradient id={`spot-green-${safeId}`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#67C84A" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#001238" stopOpacity="0" />
      </radialGradient>

      <radialGradient id={`spot-gold-${safeId}`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.24" />
        <stop offset="100%" stopColor="#001238" stopOpacity="0" />
      </radialGradient>

      <radialGradient id={`spot-purple-${safeId}`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#C084FC" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#001238" stopOpacity="0" />
      </radialGradient>

      {/* Glass card background */}
      <linearGradient id={`glass-bg-${safeId}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#051c44" stopOpacity="0.88" />
        <stop offset="100%" stopColor="#020d24" stopOpacity="0.94" />
      </linearGradient>

      {/* Gold metallic shield gradients */}
      <linearGradient id={`gold-shield-grad-${safeId}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF3B0" />
        <stop offset="35%" stopColor="#F59E0B" />
        <stop offset="70%" stopColor="#D97706" />
        <stop offset="100%" stopColor="#78350F" />
      </linearGradient>

      <linearGradient id={`gold-inner-grad-${safeId}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FCD34D" />
        <stop offset="50%" stopColor="#B45309" />
        <stop offset="100%" stopColor="#451A03" />
      </linearGradient>

      {/* Sunset mountain artwork gradient */}
      <linearGradient id={`sunset-sky-${safeId}`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#A855F7" />
        <stop offset="45%" stopColor="#F43F5E" />
        <stop offset="80%" stopColor="#FB923C" />
        <stop offset="100%" stopColor="#0A1128" />
      </linearGradient>

      <radialGradient id={`sun-glow-${safeId}`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFFBEB" />
        <stop offset="40%" stopColor="#FDE047" />
        <stop offset="80%" stopColor="#EA580C" />
        <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
      </radialGradient>

      {/* Laser beam gradients */}
      <linearGradient id={`laser-beam-${safeId}`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#EF4444" stopOpacity="0.9" />
        <stop offset="60%" stopColor="#F43F5E" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#00D2D4" stopOpacity="0.9" />
      </linearGradient>

      <linearGradient id={`laser-glow-cone-${safeId}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#EF4444" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#00D2D4" stopOpacity="0.05" />
      </linearGradient>

      {/* Neon telemetry chart & waveform gradients */}
      <linearGradient id={`cyan-green-grad-${safeId}`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#00D2D4" />
        <stop offset="100%" stopColor="#67C84A" />
      </linearGradient>

      <linearGradient id={`chart-fill-grad-${safeId}`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#00D2D4" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#00D2D4" stopOpacity="0" />
      </linearGradient>

      <linearGradient id={`ecg-line-grad-${safeId}`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#00D2D4" />
        <stop offset="50%" stopColor="#67C84A" />
        <stop offset="100%" stopColor="#00D2D4" />
      </linearGradient>

      {/* XP Progression Arc Gradient */}
      <linearGradient id={`xp-meter-grad-${safeId}`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#00D2D4" />
        <stop offset="50%" stopColor="#67C84A" />
        <stop offset="100%" stopColor="#F59E0B" />
      </linearGradient>

      {/* Filters */}
      <filter id={`neon-glow-${safeId}`} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="3.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      <filter id={`drop-shadow-${safeId}`} x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#000000" floodOpacity="0.65" />
      </filter>

      {/* Dot Grid Pattern */}
      <pattern id={`tech-grid-${safeId}`} width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="10" cy="10" r="0.8" fill="rgba(255,255,255,0.08)" />
      </pattern>
    </defs>
  );

  // =========================================================================
  // 1. SOFTWARE & IT SIMULATION (WORKBENCH CONSOLE & ISOMETRIC SCANNER)
  // =========================================================================
  if (isSim) {
    return (
      <svg
        viewBox="0 0 360 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        style={{ width: '100%', height: '100%', display: 'block' }}
        aria-hidden="true"
      >
        {sharedDefs}

        {/* Ambient Dark Tech Background & Grid */}
        <rect width="360" height="210" fill="#010c22" />
        <rect width="360" height="210" fill={`url(#tech-grid-${safeId})`} />
        <ellipse cx="180" cy="120" rx="150" ry="75" fill={`url(#spot-cyan-${safeId})`} />

        {/* Main Workbench Screen Console Frame (Clearance at y >= 36) */}
        <g filter={`url(#drop-shadow-${safeId})`} transform="translate(20, 38)">
          <rect
            width="320"
            height="154"
            rx="12"
            fill={`url(#glass-bg-${safeId})`}
            stroke="rgba(0, 210, 212, 0.35)"
            strokeWidth="1.2"
          />

          {/* Console Header Bar */}
          <path d="M0 12C0 5.37 5.37 0 12 0H308C314.63 0 320 5.37 320 12V22H0V12Z" fill="#000818" />
          <line x1="0" y1="22" x2="320" y2="22" stroke="rgba(255,255,255,0.06)" />
          {/* Subtle Activity Pips */}
          <circle cx="16" cy="11" r="3" fill="#00D2D4" opacity="0.8" />
          <circle cx="26" cy="11" r="3" fill="#67C84A" opacity="0.8" />
          <circle cx="36" cy="11" r="3" fill="#C084FC" opacity="0.8" />
          {/* Pulse Telemetry Dot */}
          <circle cx="304" cy="11" r="3" fill="#67C84A" filter={`url(#neon-glow-${safeId})`} />

          {/* LEFT: 3D Isometric Cargo / Data Chip with Laser Scan Emitter */}
          <g transform="translate(18, 30)">
            {/* Holographic Concentric RFID Pulse Rings on the floor */}
            <ellipse cx="65" cy="85" rx="48" ry="20" stroke="rgba(0,210,212,0.25)" strokeWidth="1" strokeDasharray="4 3" />
            <ellipse cx="65" cy="85" rx="32" ry="13" stroke="rgba(0,210,212,0.4)" strokeWidth="1" />

            {/* 3D Isometric Cube Package / Data Unit */}
            <g transform="translate(25, 42)">
              {/* Top Face */}
              <polygon points="40,0 80,18 40,36 0,18" fill="#022754" stroke="#00D2D4" strokeWidth="1.2" />
              {/* Left Face */}
              <polygon points="0,18 40,36 40,78 0,60" fill="#011838" stroke="#00D2D4" strokeWidth="1.2" />
              {/* Right Face with Holographic Barcode */}
              <polygon points="40,36 80,18 80,60 40,78" fill="#021c42" stroke="#00D2D4" strokeWidth="1.2" />

              {/* Barcode lines on right face */}
              <g stroke="#ffffff" strokeWidth="1.2" opacity="0.85">
                <line x1="48" y1="36" x2="48" y2="68" strokeWidth="1.8" />
                <line x1="53" y1="34" x2="53" y2="66" strokeWidth="1" />
                <line x1="57" y1="32" x2="57" y2="64" strokeWidth="2.5" />
                <line x1="63" y1="30" x2="63" y2="62" strokeWidth="1" />
                <line x1="67" y1="28" x2="67" y2="60" strokeWidth="1.8" />
                <line x1="72" y1="26" x2="72" y2="58" strokeWidth="2.2" />
              </g>

              {/* Glowing Laser Scan Beam striking the barcode */}
              <line x1="42" y1="52" x2="78" y2="44" stroke="#EF4444" strokeWidth="2" filter={`url(#neon-glow-${safeId})`} />
            </g>

            {/* Overhead Laser Scanner Emitter Gun */}
            <path d="M60 4 L70 4 L68 18 L62 18 Z" fill="#002b66" stroke="#38BDF8" strokeWidth="1" />
            <polygon points="56,18 105,92 25,92" fill={`url(#laser-glow-cone-${safeId})`} />
          </g>

          {/* RIGHT: Live Transaction Flow Chart & Studio Token Palette */}
          <g transform="translate(156, 30)">
            {/* Top Stat Area Chart */}
            <rect width="146" height="54" rx="8" fill="#000e26" stroke="rgba(255,255,255,0.08)" />
            {/* Grid Guideline */}
            <line x1="12" y1="36" x2="134" y2="36" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
            {/* Flow Curve Area Fill */}
            <path
              d="M12 40 C30 32 45 44 65 24 C85 14 105 30 134 16 L134 46 L12 46 Z"
              fill={`url(#chart-fill-grad-${safeId})`}
            />
            {/* Flow Curve Stroke */}
            <path
              d="M12 40 C30 32 45 44 65 24 C85 14 105 30 134 16"
              fill="none"
              stroke="#00D2D4"
              strokeWidth="2"
              filter={`url(#neon-glow-${safeId})`}
            />
            {/* Peak Success Beacon */}
            <circle cx="65" cy="24" r="3.5" fill="#67C84A" stroke="#ffffff" strokeWidth="1.5" />

            {/* Studio Swatch Palette & Equalizer Rail (Inspired by reference Workbench!) */}
            <g transform="translate(0, 62)">
              <rect width="146" height="48" rx="8" fill="#000e26" stroke="rgba(255,255,255,0.08)" />
              {/* 4 Vibrant Color Swatches */}
              <circle cx="22" cy="24" r="7.5" fill="#00D2D4" stroke="#ffffff" strokeWidth="1.2" />
              <circle cx="44" cy="24" r="7.5" fill="#67C84A" />
              <circle cx="66" cy="24" r="7.5" fill="#C084FC" />
              <circle cx="88" cy="24" r="7.5" fill="#F59E0B" />

              {/* 5-bar Telemetry Visualizer at right */}
              <rect x="108" y="20" width="3.5" height="12" rx="1.5" fill="#67C84A" />
              <rect x="114" y="14" width="3.5" height="18" rx="1.5" fill="#67C84A" />
              <rect x="120" y="8" width="3.5" height="24" rx="1.5" fill="#00D2D4" />
              <rect x="126" y="17" width="3.5" height="15" rx="1.5" fill="#00D2D4" />
              <rect x="132" y="23" width="3.5" height="9" rx="1.5" fill="#67C84A" />
            </g>

            {/* Precision Vector White Cursor hovering near chart peak */}
            <g transform="translate(68, 26)">
              <path
                d="M0 0 L10 18 L5.5 18 L9 26 L5.5 27.5 L2 19.5 L-3 24 Z"
                fill="#ffffff"
                stroke="#001238"
                strokeWidth="1.2"
                filter={`url(#drop-shadow-${safeId})`}
              />
            </g>
          </g>
        </g>
      </svg>
    );
  }

  // =========================================================================
  // 2. SCENARIO-BASED LEARNING (CLINICAL & SITUATIONAL BRANCHING TREE)
  // =========================================================================
  if (isScenario) {
    return (
      <svg
        viewBox="0 0 360 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        style={{ width: '100%', height: '100%', display: 'block' }}
        aria-hidden="true"
      >
        {sharedDefs}

        <rect width="360" height="210" fill="#010e20" />
        <rect width="360" height="210" fill={`url(#tech-grid-${safeId})`} />
        <ellipse cx="180" cy="120" rx="150" ry="75" fill={`url(#spot-green-${safeId})`} />

        {/* Main Stage Window Frame */}
        <g filter={`url(#drop-shadow-${safeId})`} transform="translate(20, 38)">
          <rect
            width="320"
            height="154"
            rx="12"
            fill={`url(#glass-bg-${safeId})`}
            stroke="rgba(0, 210, 212, 0.35)"
            strokeWidth="1.2"
          />

          {/* Window Chrome Header Bar */}
          <path d="M0 12C0 5.37 5.37 0 12 0H308C314.63 0 320 5.37 320 12V22H0V12Z" fill="#000818" />
          <line x1="0" y1="22" x2="320" y2="22" stroke="rgba(255,255,255,0.06)" />
          <circle cx="16" cy="11" r="3" fill="#00D2D4" opacity="0.8" />
          <circle cx="26" cy="11" r="3" fill="#67C84A" opacity="0.8" />
          <circle cx="36" cy="11" r="3" fill="#EF4444" opacity="0.8" />
          <circle cx="304" cy="11" r="3" fill="#00D2D4" filter={`url(#neon-glow-${safeId})`} />

          {/* TOP: Real-Time Clinical ECG Heartbeat Monitor Display */}
          <g transform="translate(16, 28)">
            <rect width="288" height="42" rx="8" fill="#000918" stroke="rgba(0,210,212,0.2)" />
            {/* Background Oscilloscope Grid Lines */}
            <line x1="12" y1="21" x2="276" y2="21" stroke="rgba(0,210,212,0.1)" strokeDasharray="4 4" />
            <line x1="72" y1="0" x2="72" y2="42" stroke="rgba(0,210,212,0.08)" />
            <line x1="144" y1="0" x2="144" y2="42" stroke="rgba(0,210,212,0.08)" />
            <line x1="216" y1="0" x2="216" y2="42" stroke="rgba(0,210,212,0.08)" />

            {/* Glowing Biometric ECG Wave across monitor */}
            <path
              d="M12 21 L56 21 L64 12 L72 30 L80 6 L88 34 L96 16 L104 21 L168 21 L176 12 L184 30 L192 6 L200 34 L208 16 L216 21 L276 21"
              fill="none"
              stroke={`url(#ecg-line-grad-${safeId})`}
              strokeWidth="2"
              filter={`url(#neon-glow-${safeId})`}
            />

            {/* Doctor / Medical Cross Holographic Badge at left */}
            <circle cx="32" cy="21" r="12" fill="#00244d" stroke="#00D2D4" strokeWidth="1" />
            <path d="M28 21 H36 M32 17 V25" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" />
            {/* Vitals pulse peak */}
            <circle cx="80" cy="6" r="3" fill="#67C84A" filter={`url(#neon-glow-${safeId})`} />
          </g>

          {/* Branching Connecting Conduit Nodes */}
          <path d="M160 70 V82 H85 V90" stroke="#67C84A" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M160 82 H235 V90" stroke="rgba(192,132,252,0.6)" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="160" cy="82" r="4" fill="#00D2D4" stroke="#ffffff" strokeWidth="1.2" />

          {/* BOTTOM LEFT: Optimal Branch Decision Card A (Glowing Emerald) */}
          <g transform="translate(16, 90)">
            <rect
              width="136"
              height="50"
              rx="8"
              fill="#011b30"
              stroke="#67C84A"
              strokeWidth="1.4"
              filter={`url(#neon-glow-${safeId})`}
            />
            {/* Green Checkmark Badge */}
            <circle cx="28" cy="25" r="12" fill="rgba(103,200,74,0.25)" stroke="#67C84A" strokeWidth="1.2" />
            <path d="M22 25 L26 29 L34 20" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

            {/* Achievement Stars */}
            <g transform="translate(50, 16)">
              <polygon points="8,0 10,5 15,6 11,9 12,14 8,11 4,14 5,9 1,6 6,5" fill="#FFE066" />
              <polygon points="26,0 28,5 33,6 29,9 30,14 26,11 22,14 23,9 19,6 24,5" fill="#FFE066" />
              <polygon points="44,0 46,5 51,6 47,9 48,14 44,11 40,14 41,9 37,6 42,5" fill="#FFE066" />
            </g>

            {/* Telemetry Stability Level Bars at Right */}
            <rect x="110" y="24" width="3" height="12" rx="1.5" fill="#67C84A" />
            <rect x="115" y="18" width="3" height="18" rx="1.5" fill="#67C84A" />
            <rect x="120" y="12" width="3" height="24" rx="1.5" fill="#67C84A" />
          </g>

          {/* BOTTOM RIGHT: Alternative Branch Decision Card B (Violet Route) */}
          <g transform="translate(168, 90)">
            <rect
              width="136"
              height="50"
              rx="8"
              fill="#080d28"
              stroke="rgba(192, 132, 252, 0.4)"
              strokeWidth="1"
            />
            {/* Route Diversion Arrows Icon */}
            <circle cx="28" cy="25" r="12" fill="rgba(192,132,252,0.15)" stroke="#C084FC" strokeWidth="1" />
            <path d="M22 25 H34 M29 20 L34 25 L29 30" stroke="#C084FC" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

            {/* Secondary Route Glyphs */}
            <g transform="translate(50, 18)">
              <circle cx="10" cy="7" r="4.5" fill="#C084FC" opacity="0.6" />
              <circle cx="26" cy="7" r="4.5" fill="#C084FC" opacity="0.4" />
              <circle cx="42" cy="7" r="4.5" fill="#C084FC" opacity="0.2" />
            </g>

            {/* Route Stability Bars */}
            <rect x="110" y="22" width="3" height="14" rx="1.5" fill="#C084FC" />
            <rect x="115" y="26" width="3" height="10" rx="1.5" fill="#C084FC" />
            <rect x="120" y="20" width="3" height="16" rx="1.5" fill="#C084FC" />
          </g>

          {/* Precision Decision Cursor */}
          <g transform="translate(142, 82)">
            <path
              d="M0 0 L10 18 L5.5 18 L9 26 L5.5 27.5 L2 19.5 L-3 24 Z"
              fill="#ffffff"
              stroke="#001238"
              strokeWidth="1.2"
              filter={`url(#drop-shadow-${safeId})`}
            />
          </g>
        </g>
      </svg>
    );
  }

  // =========================================================================
  // 3. GAMIFIED LEARNING (GOLD CREST & MULTI-TIER ACHIEVEMENT QUEST)
  // =========================================================================
  if (isGamified) {
    return (
      <svg
        viewBox="0 0 360 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        style={{ width: '100%', height: '100%', display: 'block' }}
        aria-hidden="true"
      >
        {sharedDefs}

        <rect width="360" height="210" fill="#01091e" />
        <rect width="360" height="210" fill={`url(#tech-grid-${safeId})`} />
        <ellipse cx="180" cy="110" rx="150" ry="75" fill={`url(#spot-gold-${safeId})`} />

        {/* Sparkle background nodes */}
        <circle cx="70" cy="50" r="1.5" fill="#FFE066" opacity="0.8" />
        <circle cx="290" cy="50" r="1.5" fill="#FFE066" opacity="0.8" />
        <circle cx="45" cy="140" r="1" fill="#FFE066" opacity="0.6" />
        <circle cx="315" cy="140" r="1" fill="#FFE066" opacity="0.6" />

        {/* LEFT: 3D Faceted Emerald Level Gem */}
        <g filter={`url(#drop-shadow-${safeId})`} transform="translate(32, 60)">
          <rect width="78" height="88" rx="12" fill="#011824" stroke="rgba(103,200,74,0.4)" strokeWidth="1.2" />
          {/* Faceted Crystal Gem */}
          <g transform="translate(19, 16)">
            {/* Top Facet */}
            <polygon points="20,0 38,12 20,24 2,12" fill="#67C84A" />
            {/* Left Lower Facet */}
            <polygon points="2,12 20,24 20,44 2,28" fill="#1B5E20" />
            {/* Right Lower Facet */}
            <polygon points="38,12 20,24 20,44 38,28" fill="#2E7D32" />
            {/* Center High-light Ridge */}
            <line x1="20" y1="24" x2="20" y2="44" stroke="#A7F3D0" strokeWidth="1.2" />
          </g>
          {/* 3 Level Nodes below */}
          <circle cx="26" cy="72" r="4" fill="#67C84A" />
          <circle cx="39" cy="72" r="4" fill="#67C84A" />
          <circle cx="52" cy="72" r="4" fill="#67C84A" />
        </g>

        {/* CENTER: 3D Dimensional Gold Shield Crest with Embossed Star */}
        <g filter={`url(#drop-shadow-${safeId})`} transform="translate(138, 40)">
          {/* Outer Radiating Aura Ring */}
          <circle cx="42" cy="48" r="46" fill="none" stroke="#F59E0B" strokeWidth="1" opacity="0.35" strokeDasharray="4 4" />

          {/* Outer Shield Plate */}
          <path
            d="M42 4 L82 20 C82 62 42 88 42 88 C42 88 2 62 2 20 Z"
            fill={`url(#gold-shield-grad-${safeId})`}
            stroke="#FFFBEB"
            strokeWidth="1.8"
          />

          {/* Inner Inset Shield Plate */}
          <path
            d="M42 12 L74 24 C74 58 42 78 42 78 C42 78 10 58 10 24 Z"
            fill={`url(#gold-inner-grad-${safeId})`}
          />

          {/* 3D Embossed Center Star */}
          <g transform="translate(42, 38)">
            <polygon
              points="0,-16 4.5,-4 16,-3 7,5 10,16 0,9 -10,16 -7,5 -16,-3 -4.5,-4"
              fill="#FFFFFF"
              filter={`url(#neon-glow-${safeId})`}
            />
          </g>
        </g>

        {/* RIGHT: Cyber Defense Trophy & Laurel Medal */}
        <g filter={`url(#drop-shadow-${safeId})`} transform="translate(250, 60)">
          <rect width="78" height="88" rx="12" fill="#140d28" stroke="rgba(245,158,11,0.4)" strokeWidth="1.2" />
          {/* Trophy Cup */}
          <g transform="translate(21, 14)">
            {/* Trophy Pedestal */}
            <rect x="8" y="40" width="20" height="5" rx="1.5" fill="#D97706" />
            <rect x="12" y="32" width="12" height="8" fill="#F59E0B" />
            {/* Trophy Bowl */}
            <path d="M4 6 H32 V20 C32 28 22 32 18 32 C14 32 4 28 4 20 Z" fill="#FFE066" stroke="#D97706" strokeWidth="1" />
            {/* Left Handle */}
            <path d="M4 10 C-3 10 -3 22 4 22" fill="none" stroke="#FFE066" strokeWidth="2" strokeLinecap="round" />
            {/* Right Handle */}
            <path d="M32 10 C39 10 39 22 32 22" fill="none" stroke="#FFE066" strokeWidth="2" strokeLinecap="round" />
            {/* Star on Trophy */}
            <circle cx="18" cy="18" r="3.5" fill="#B45309" />
          </g>
          {/* 3 Reward Tokens below */}
          <circle cx="26" cy="72" r="4" fill="#F59E0B" />
          <circle cx="39" cy="72" r="4" fill="#F59E0B" />
          <circle cx="52" cy="72" r="4" fill="#F59E0B" />
        </g>

        {/* BOTTOM: Electric XP Progression Meter */}
        <g transform="translate(40, 164)">
          <rect width="280" height="18" rx="9" fill="#000714" stroke="rgba(255,255,255,0.14)" />
          {/* Filled Progress Arc (85% filled) */}
          <rect
            x="3"
            y="3"
            width="236"
            height="12"
            rx="6"
            fill={`url(#xp-meter-grad-${safeId})`}
            filter={`url(#neon-glow-${safeId})`}
          />

          {/* Milestone Diamond Pins along track */}
          <polygon points="70,9 74,5 78,9 74,13" fill="#ffffff" />
          <polygon points="140,9 144,5 148,9 144,13" fill="#ffffff" />
          <polygon points="210,9 214,5 218,9 214,13" fill="#ffffff" />

          {/* Level 3 Multiplier Badge at right */}
          <rect x="246" y="2" width="30" height="14" rx="7" fill="#F59E0B" />
          <polygon points="256,6 258,9 261,9 259,11 260,14 256,12 252,14 253,11 251,9 254,9" fill="#001238" />
        </g>
      </svg>
    );
  }

  // =========================================================================
  // 4. MICROLEARNING & BITE-SIZED (MOBILE FRAME WITH 4K SUNSET ARTWORK)
  // =========================================================================
  if (isMicro) {
    return (
      <svg
        viewBox="0 0 360 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        style={{ width: '100%', height: '100%', display: 'block' }}
        aria-hidden="true"
      >
        {sharedDefs}

        <rect width="360" height="210" fill="#02091f" />
        <rect width="360" height="210" fill={`url(#tech-grid-${safeId})`} />
        <ellipse cx="180" cy="115" rx="150" ry="75" fill={`url(#spot-purple-${safeId})`} />

        {/* LEFT: Rapid 3-Min Lightning Timer Widget */}
        <g filter={`url(#drop-shadow-${safeId})`} transform="translate(28, 62)">
          <rect width="76" height="88" rx="12" fill="#021430" stroke="rgba(0,210,212,0.35)" strokeWidth="1.2" />
          {/* Circular Countdown Arc */}
          <circle cx="38" cy="38" r="24" fill="none" stroke="rgba(0,210,212,0.2)" strokeWidth="3" />
          <circle
            cx="38"
            cy="38"
            r="24"
            fill="none"
            stroke="#00D2D4"
            strokeWidth="3"
            strokeDasharray="150"
            strokeDashoffset="38"
            strokeLinecap="round"
          />
          {/* Lightning Bolt Speed Core */}
          <polygon points="40,24 32,38 39,38 36,52 46,36 39,36" fill="#FFE066" filter={`url(#neon-glow-${safeId})`} />
          {/* 3 Active Pace Dots */}
          <circle cx="26" cy="74" r="3.5" fill="#00D2D4" />
          <circle cx="38" cy="74" r="3.5" fill="#00D2D4" />
          <circle cx="50" cy="74" r="3.5" fill="#00D2D4" />
        </g>

        {/* CENTER: Modern Smartphone Chassis with Signature 4K Sunset Artwork */}
        <g filter={`url(#drop-shadow-${safeId})`} transform="translate(118, 38)">
          {/* Phone Body */}
          <rect
            width="124"
            height="156"
            rx="18"
            fill="#010616"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.5"
          />
          {/* Inner Edge Bevel */}
          <rect
            x="2"
            y="2"
            width="120"
            height="152"
            rx="16"
            fill="none"
            stroke="rgba(192,132,252,0.3)"
            strokeWidth="0.8"
          />
          {/* Dynamic Island Notch */}
          <rect x="47" y="6" width="30" height="5.5" rx="2.75" fill="#000000" />

          {/* 4K Sunset Mountain Artwork Screen (Direct Reference Aesthetic!) */}
          <g transform="translate(8, 18)">
            <rect width="108" height="72" rx="10" fill={`url(#sunset-sky-${safeId})`} />

            {/* Glowing Golden Rising Sun */}
            <circle cx="54" cy="46" r="15" fill={`url(#sun-glow-${safeId})`} />

            {/* Geometric Mountain Peaks */}
            <polygon points="0,72 32,32 64,72" fill="#130b2c" opacity="0.85" />
            <polygon points="38,72 74,24 108,72" fill="#080e22" />
            {/* Mountain Ridge Glacier Accent in Neon Cyan */}
            <polygon points="62,72 74,24 88,72" fill="#00D2D4" opacity="0.5" />

            {/* Center Floating Glass Play Button */}
            <circle cx="54" cy="46" r="13" fill="rgba(0,18,56,0.8)" stroke="#67C84A" strokeWidth="1.4" filter={`url(#neon-glow-${safeId})`} />
            <polygon points="51,41 60,46 51,51" fill="#67C84A" />
          </g>

          {/* Dancing Audio / Media Equalizer Waveform Bars (14-bars) */}
          <g transform="translate(12, 104)">
            {[
              8, 14, 22, 12, 28, 18, 32, 26, 16, 24, 14, 20
            ].map((h, i) => (
              <rect
                key={i}
                x={i * 8}
                y={34 - h}
                width="4"
                height={h}
                rx="2"
                fill={`url(#cyan-green-grad-${safeId})`}
              />
            ))}
          </g>
        </g>

        {/* RIGHT: Daily Streak Flame Widget */}
        <g filter={`url(#drop-shadow-${safeId})`} transform="translate(256, 62)">
          <rect width="76" height="88" rx="12" fill="#14092a" stroke="rgba(192,132,252,0.35)" strokeWidth="1.2" />
          {/* Flame Core */}
          <g transform="translate(22, 14)">
            <circle cx="16" cy="24" r="18" fill="rgba(244,63,94,0.15)" />
            {/* Stylized Flame */}
            <path
              d="M16 4 C18 10 24 14 24 22 C24 28 20 32 16 32 C12 32 8 28 8 22 C8 17 12 11 16 4 Z"
              fill="#F43F5E"
            />
            <path
              d="M16 14 C17 17 20 19 20 23 C20 26 18 28 16 28 C14 28 12 26 12 23 C12 20 14 17 16 14 Z"
              fill="#FDE047"
            />
          </g>
          {/* 5 Weekly Checkmark Dots */}
          <circle cx="18" cy="74" r="3" fill="#67C84A" />
          <circle cx="28" cy="74" r="3" fill="#67C84A" />
          <circle cx="38" cy="74" r="3" fill="#67C84A" />
          <circle cx="48" cy="74" r="3" fill="#67C84A" />
          <circle cx="58" cy="74" r="3" fill="#67C84A" />
        </g>
      </svg>
    );
  }

  // =========================================================================
  // 5. 360° INTERACTIVE & SPATIAL (3D SPHERICAL WIREFRAME & HUD COMPASS)
  // =========================================================================
  if (isSpatial) {
    return (
      <svg
        viewBox="0 0 360 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        style={{ width: '100%', height: '100%', display: 'block' }}
        aria-hidden="true"
      >
        {sharedDefs}

        <rect width="360" height="210" fill="#010a1c" />
        <rect width="360" height="210" fill={`url(#tech-grid-${safeId})`} />
        <ellipse cx="180" cy="115" rx="150" ry="75" fill={`url(#spot-cyan-${safeId})`} />

        {/* LEFT: 3D Spatial Coordinate Gimbal Widget */}
        <g filter={`url(#drop-shadow-${safeId})`} transform="translate(24, 62)">
          <rect width="78" height="88" rx="12" fill="#02122c" stroke="rgba(0,210,212,0.3)" strokeWidth="1.2" />
          {/* 3D Coordinate Axes (X, Y, Z) */}
          <g transform="translate(39, 44)">
            {/* Y axis (Cyan) */}
            <line x1="0" y1="0" x2="0" y2="-24" stroke="#00D2D4" strokeWidth="2" strokeLinecap="round" />
            <polygon points="-3,-22 0,-28 3,-22" fill="#00D2D4" />
            {/* X axis (Magenta) */}
            <line x1="0" y1="0" x2="22" y2="10" stroke="#C084FC" strokeWidth="2" strokeLinecap="round" />
            <polygon points="18,5 26,12 18,14" fill="#C084FC" />
            {/* Z axis (Lime) */}
            <line x1="0" y1="0" x2="-20" y2="10" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" />
            <polygon points="-16,14 -24,12 -16,5" fill="#67C84A" />
            {/* Origin Node */}
            <circle cx="0" cy="0" r="3.5" fill="#ffffff" />
          </g>
          {/* 3 Axis Status Dots */}
          <circle cx="26" cy="74" r="3.5" fill="#00D2D4" />
          <circle cx="39" cy="74" r="3.5" fill="#C084FC" />
          <circle cx="52" cy="74" r="3.5" fill="#67C84A" />
        </g>

        {/* CENTER: 3D Perspective Spherical Wireframe Grid with Hotspot Beacons */}
        <g transform="translate(180, 115)">
          {/* Outer Compass HUD Ring */}
          <circle cx="0" cy="0" r="68" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" strokeDasharray="3 6" />

          {/* Cardinal HUD Tick Marks */}
          <line x1="0" y1="-72" x2="0" y2="-64" stroke="#00D2D4" strokeWidth="1.5" />
          <line x1="0" y1="64" x2="0" y2="72" stroke="#00D2D4" strokeWidth="1.5" />
          <line x1="-72" y1="0" x2="-64" y2="0" stroke="#00D2D4" strokeWidth="1.5" />
          <line x1="64" y1="0" x2="72" y2="0" stroke="#00D2D4" strokeWidth="1.5" />

          {/* Wireframe Sphere Base */}
          <circle cx="0" cy="0" r="56" fill="#011538" stroke="rgba(0,210,212,0.4)" strokeWidth="1.5" />

          {/* Latitude Curved Ellipses */}
          <ellipse cx="0" cy="0" rx="56" ry="18" fill="none" stroke="#00D2D4" strokeWidth="1.2" strokeDasharray="4 3" />
          <ellipse cx="0" cy="-22" rx="48" ry="10" fill="none" stroke="rgba(0,210,212,0.4)" strokeWidth="0.8" strokeDasharray="3 3" />
          <ellipse cx="0" cy="22" rx="48" ry="10" fill="none" stroke="rgba(0,210,212,0.4)" strokeWidth="0.8" strokeDasharray="3 3" />

          {/* Longitude Meridian Ellipses */}
          <ellipse cx="0" cy="0" rx="22" ry="56" fill="none" stroke="rgba(192,132,252,0.6)" strokeWidth="1.2" />
          <ellipse cx="0" cy="0" rx="42" ry="56" fill="none" stroke="rgba(192,132,252,0.3)" strokeWidth="0.8" />

          {/* Interactive Spatial Hotspot Beacons with Concentric Ripple Waves */}
          {/* Beacon 1 (Primary - Emerald) */}
          <g transform="translate(-18, -12)">
            <circle cx="0" cy="0" r="12" fill="none" stroke="#67C84A" strokeWidth="1" strokeDasharray="3 2" />
            <circle cx="0" cy="0" r="5" fill="#67C84A" filter={`url(#neon-glow-${safeId})`} />
            <circle cx="0" cy="0" r="2" fill="#ffffff" />
          </g>

          {/* Beacon 2 (Cyan) */}
          <g transform="translate(24, 14)">
            <circle cx="0" cy="0" r="9" fill="none" stroke="#00D2D4" strokeWidth="1" />
            <circle cx="0" cy="0" r="4" fill="#00D2D4" />
          </g>

          {/* Beacon 3 (Magenta) */}
          <g transform="translate(4, 32)">
            <circle cx="0" cy="0" r="8" fill="none" stroke="#C084FC" strokeWidth="1" />
            <circle cx="0" cy="0" r="3.5" fill="#C084FC" />
          </g>
        </g>

        {/* RIGHT: Radar FOV & Spatial Telemetry Widget */}
        <g filter={`url(#drop-shadow-${safeId})`} transform="translate(258, 62)">
          <rect width="78" height="88" rx="12" fill="#02122c" stroke="rgba(0,210,212,0.3)" strokeWidth="1.2" />
          {/* Radar Sweep Arc */}
          <g transform="translate(39, 42)">
            <circle cx="0" cy="0" r="22" fill="none" stroke="rgba(0,210,212,0.2)" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="12" fill="none" stroke="rgba(0,210,212,0.3)" strokeWidth="1" />
            {/* Radar Sweep Wedge */}
            <path d="M0 0 L15 -15 A22 22 0 0 1 22 0 Z" fill="rgba(103,200,74,0.3)" />
            <line x1="0" y1="0" x2="15" y2="-15" stroke="#67C84A" strokeWidth="1.5" />
          </g>
          {/* 3 Sweep Status Dots */}
          <circle cx="26" cy="74" r="3.5" fill="#67C84A" />
          <circle cx="39" cy="74" r="3.5" fill="#67C84A" />
          <circle cx="52" cy="74" r="3.5" fill="#67C84A" />
        </g>
      </svg>
    );
  }

  // =========================================================================
  // 6. COMPLIANCE, AML & RISK GATING (CYBER VAULT SHIELD & AUDIT SEALS)
  // =========================================================================
  if (isCompliance) {
    return (
      <svg
        viewBox="0 0 360 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        style={{ width: '100%', height: '100%', display: 'block' }}
        aria-hidden="true"
      >
        {sharedDefs}

        <rect width="360" height="210" fill="#010c20" />
        <rect width="360" height="210" fill={`url(#tech-grid-${safeId})`} />
        <ellipse cx="180" cy="115" rx="150" ry="75" fill={`url(#spot-green-${safeId})`} />

        {/* LEFT: Verified Audit Pass Token */}
        <g filter={`url(#drop-shadow-${safeId})`} transform="translate(28, 62)">
          <rect width="78" height="88" rx="12" fill="#011b2a" stroke="rgba(103,200,74,0.4)" strokeWidth="1.2" />
          {/* Double Checkmark Rosette Seal */}
          <g transform="translate(39, 38)">
            <circle cx="0" cy="0" r="22" fill="rgba(103,200,74,0.18)" stroke="#67C84A" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="16" fill="none" stroke="#67C84A" strokeWidth="1" strokeDasharray="3 2" />
            <path d="M-7 0 L-2 5 L8 -5" stroke="#67C84A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* 3 Pass Check Dots */}
          <circle cx="26" cy="74" r="3.5" fill="#67C84A" />
          <circle cx="39" cy="74" r="3.5" fill="#67C84A" />
          <circle cx="52" cy="74" r="3.5" fill="#67C84A" />
        </g>

        {/* CENTER: Metallic Cyber Fortress Vault Shield with Biometric Core */}
        <g filter={`url(#drop-shadow-${safeId})`} transform="translate(136, 40)">
          {/* Outer Safety Defense Beam Line */}
          <line x1="-30" y1="48" x2="118" y2="48" stroke="#67C84A" strokeWidth="1.2" opacity="0.6" strokeDasharray="4 3" />

          {/* Heavy Metallic Shield Plate */}
          <path
            d="M44 4 L86 20 C86 64 44 90 44 90 C44 90 2 64 2 20 Z"
            fill="#011838"
            stroke="#38BDF8"
            strokeWidth="1.8"
          />

          {/* Biometric Scanner Circular Core */}
          <circle cx="44" cy="46" r="24" fill="#000918" stroke="#00D2D4" strokeWidth="1.5" />
          <circle cx="44" cy="46" r="18" fill="none" stroke="#00D2D4" strokeWidth="1" strokeDasharray="4 3" />

          {/* Heavy Cryptographic Padlock Icon inside */}
          <g transform="translate(44, 46)">
            {/* Padlock Shackle */}
            <path d="M-6 -2 V-8 C-6 -12 6 -12 6 -8 V-2" fill="none" stroke="#FFE066" strokeWidth="2" strokeLinecap="round" />
            {/* Padlock Body */}
            <rect x="-9" y="-2" width="18" height="15" rx="3" fill="#F59E0B" stroke="#D97706" strokeWidth="1" />
            {/* Keyhole */}
            <circle cx="0" cy="4" r="2" fill="#001238" />
            <line x1="0" y1="5" x2="0" y2="9" stroke="#001238" strokeWidth="1.5" />
          </g>
        </g>

        {/* RIGHT: AML Sanctions Investigation Chip */}
        <g filter={`url(#drop-shadow-${safeId})`} transform="translate(254, 62)">
          <rect width="78" height="88" rx="12" fill="#06122e" stroke="rgba(56,189,248,0.4)" strokeWidth="1.2" />
          {/* Cyber Microchip Emblem */}
          <g transform="translate(39, 38)">
            <rect x="-14" y="-14" width="28" height="28" rx="4" fill="#00224d" stroke="#38BDF8" strokeWidth="1.5" />
            {/* Circuit Traces */}
            <line x1="-14" y1="-6" x2="-20" y2="-6" stroke="#38BDF8" strokeWidth="1.5" />
            <line x1="-14" y1="6" x2="-20" y2="6" stroke="#38BDF8" strokeWidth="1.5" />
            <line x1="14" y1="-6" x2="20" y2="-6" stroke="#38BDF8" strokeWidth="1.5" />
            <line x1="14" y1="6" x2="20" y2="6" stroke="#38BDF8" strokeWidth="1.5" />
            {/* Core Verification Star */}
            <polygon points="0,-7 2,-2 7,-2 3,2 5,7 0,4 -5,7 -3,2 -7,-2 -2,-2" fill="#FFE066" />
          </g>
          {/* 3 Status Nodes */}
          <circle cx="26" cy="74" r="3.5" fill="#38BDF8" />
          <circle cx="39" cy="74" r="3.5" fill="#38BDF8" />
          <circle cx="52" cy="74" r="3.5" fill="#38BDF8" />
        </g>

        {/* BOTTOM: Full Compliance Verification Rail */}
        <g transform="translate(40, 164)">
          <rect width="280" height="18" rx="9" fill="#000714" stroke="rgba(103,200,74,0.3)" />
          {/* Green 100% Passed Bar */}
          <rect x="3" y="3" width="274" height="12" rx="6" fill={`url(#cyan-green-grad-${safeId})`} />
          {/* 3 Checkmark Emblems along bar */}
          <circle cx="80" cy="9" r="4.5" fill="#ffffff" />
          <circle cx="140" cy="9" r="4.5" fill="#ffffff" />
          <circle cx="200" cy="9" r="4.5" fill="#ffffff" />
        </g>
      </svg>
    );
  }

  // =========================================================================
  // 7. CONTENT MODERNIZATION & FLASH CONVERSION (PORTAL & RESPONSIVE SCREENS)
  // =========================================================================
  return (
    <svg
      viewBox="0 0 360 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ width: '100%', height: '100%', display: 'block' }}
      aria-hidden="true"
    >
      {sharedDefs}

      <rect width="360" height="210" fill="#01091e" />
      <rect width="360" height="210" fill={`url(#tech-grid-${safeId})`} />
      <ellipse cx="180" cy="115" rx="150" ry="75" fill={`url(#spot-purple-${safeId})`} />

      {/* LEFT: Legacy Window Frame (Flash Architecture Blueprint) */}
      <g filter={`url(#drop-shadow-${safeId})`} transform="translate(24, 52)">
        <rect
          width="84"
          height="100"
          rx="8"
          fill="#060914"
          stroke="rgba(239,68,68,0.4)"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        {/* Legacy FL Red Emblem */}
        <rect x="22" y="22" width="40" height="40" rx="8" fill="#DC2626" />
        {/* Stylized 'FL' letters in white */}
        <path d="M33 32 H47 M33 42 H43 M33 32 V52" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        {/* Pixelated conversion particles dissolving */}
        <rect x="68" y="30" width="5" height="5" fill="#DC2626" opacity="0.8" />
        <rect x="76" y="38" width="4" height="4" fill="#DC2626" opacity="0.6" />
        <rect x="72" y="48" width="5" height="5" fill="#DC2626" opacity="0.4" />
      </g>

      {/* CENTER: Quantum Transformation Laser Vortex */}
      <g transform="translate(112, 60)">
        <polygon
          points="0,35 60,10 75,20 60,75 0,55"
          fill={`url(#laser-beam-${safeId})`}
          opacity="0.5"
          filter={`url(#neon-glow-${safeId})`}
        />
        {/* Energetic Conversion Arrows */}
        <path d="M15 44 H45 M35 34 L45 44 L35 54" stroke="#00D2D4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="48" cy="44" r="3" fill="#ffffff" filter={`url(#neon-glow-${safeId})`} />
      </g>

      {/* RIGHT: Modern Responsive Multi-Screen Ecosystem */}
      <g filter={`url(#drop-shadow-${safeId})`} transform="translate(194, 46)">
        {/* Modern Desktop Display */}
        <rect
          width="134"
          height="82"
          rx="10"
          fill="#021a3e"
          stroke="#00D2D4"
          strokeWidth="1.5"
        />
        {/* Desktop Screen Visuals: HTML5 Orange Shield */}
        <g transform="translate(16, 16)">
          {/* Stylized HTML5 Badge */}
          <polygon points="14,0 38,0 34,36 26,40 18,36" fill="#EA580C" />
          <polygon points="26,4 34,4 31,33 26,36" fill="#F97316" />
        </g>
        {/* Multi-column responsive layout cards */}
        <g transform="translate(62, 16)">
          <rect width="56" height="18" rx="4" fill="#00D2D4" opacity="0.6" />
          <rect y="24" width="56" height="18" rx="4" fill="#67C84A" opacity="0.6" />
        </g>
        <line x1="0" y1="68" x2="134" y2="68" stroke="rgba(255,255,255,0.08)" />

        {/* Foreground Overlapping Mobile Device */}
        <g filter={`url(#drop-shadow-${safeId})`} transform="translate(68, 48)">
          <rect width="66" height="58" rx="10" fill="#001026" stroke="#67C84A" strokeWidth="1.4" />
          <rect x="6" y="8" width="54" height="42" rx="6" fill={`url(#cyan-green-grad-${safeId})`} opacity="0.4" />
          <circle cx="33" cy="29" r="6" fill="#ffffff" />
        </g>
      </g>

      {/* BOTTOM: Modernization Pipeline Status Bar */}
      <g transform="translate(40, 168)">
        <rect width="280" height="16" rx="8" fill="#000714" stroke="rgba(0,210,212,0.3)" />
        {/* 100% Converted Green Bar */}
        <rect x="3" y="3" width="274" height="10" rx="5" fill={`url(#cyan-green-grad-${safeId})`} />
        {/* Milestone Dots */}
        <circle cx="70" cy="8" r="3.5" fill="#ffffff" />
        <circle cx="140" cy="8" r="3.5" fill="#ffffff" />
        <circle cx="210" cy="8" r="3.5" fill="#ffffff" />
      </g>
    </svg>
  );
};
