import React from 'react';

interface PerformanceHighLoadTestingSvgProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * PerformanceHighLoadTestingSvg
 * High-tech animated vector illustration for Performance & High-Load Testing.
 * 100% transparent background, crisp geometry, zero rasterization blur.
 *
 * Canvas: 920 x 550
 * Features based on reference image:
 * - Center: Large glowing Tachometer / Speedometer Gauge with dynamic needle sweep, tick marks,
 *   high-performance segmented arc, and internal ascending load ramp bar chart.
 * - 5 Surrounding Orbital Satellite Nodes:
 *     1. Top-Right: LOAD TEST window with sine stress wave curve and endpoint pulse
 *     2. Top-Left: CONCURRENCY node (virtual users icon + 50,000+ VUs)
 *     3. Bottom-Left: RESPONSE TIME node (stopwatch icon + p99 < 120ms)
 *     4. Middle-Right: THROUGHPUT node (rising trend bars + 18.5k req/sec)
 *     5. Bottom-Right: SCALABILITY node (verified checkmark + zero crash gate)
 * - Bottom-Center: Distributed Server Rack Stack + Cloud Edge Injector Node
 * - Concentric radar waves and streaming animated data connectors
 */
export const PerformanceHighLoadTestingSvg: React.FC<PerformanceHighLoadTestingSvgProps> = ({
  className = '',
  style
}) => {
  return (
    <div
      className={`performance-high-load-testing-svg-wrap ${className}`}
      style={{
        width: '100%',
        maxWidth: '820px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
        overflow: 'visible',
        ...style
      }}
      aria-label="Performance and High-Load Testing architecture diagram showing central high-speed tachometer gauge, load test wave telemetry, concurrency, response time, throughput, and cloud scalability"
      role="img"
    >
      <svg
        viewBox="0 0 920 550"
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
            @keyframes phtNeedleSweep {
              0% { transform: rotate(0deg); }
              35% { transform: rotate(8deg); }
              55% { transform: rotate(3deg); }
              80% { transform: rotate(10deg); }
              100% { transform: rotate(0deg); }
            }
            @keyframes phtDashStream {
              from { stroke-dashoffset: 40; }
              to { stroke-dashoffset: 0; }
            }
            @keyframes phtRadarExpand {
              0% { r: 120px; opacity: 0.45; }
              100% { r: 165px; opacity: 0; }
            }
            @keyframes phtWaveBeacon {
              0%, 100% { transform: scale(1); opacity: 0.85; }
              50% { transform: scale(1.4); opacity: 1; }
            }
            @keyframes phtBlinkLed1 {
              0%, 100% { fill: #10b981; opacity: 1; }
              50% { fill: #00d2d4; opacity: 0.4; }
            }
            @keyframes phtBlinkLed2 {
              0%, 100% { fill: #00d2d4; opacity: 0.4; }
              50% { fill: #10b981; opacity: 1; }
            }
            @keyframes phtBarPulse {
              0%, 100% { opacity: 0.9; transform: scaleY(1); }
              50% { opacity: 1; transform: scaleY(1.08); }
            }

            .pht-needle-active {
              transform-origin: 460px 245px;
              animation: phtNeedleSweep 4.5s ease-in-out infinite;
            }
            .pht-stream-cyan {
              stroke-dasharray: 6 6;
              animation: phtDashStream 1.6s linear infinite;
            }
            .pht-stream-green {
              stroke-dasharray: 6 6;
              animation: phtDashStream 1.8s linear infinite;
            }
            .pht-radar-pulse {
              animation: phtRadarExpand 3s ease-out infinite;
            }
            .pht-beacon-pulse {
              animation: phtWaveBeacon 2s ease-in-out infinite;
            }
            .pht-led-1 {
              animation: phtBlinkLed1 1.8s ease-in-out infinite;
            }
            .pht-led-2 {
              animation: phtBlinkLed2 2.2s ease-in-out infinite;
            }
            .pht-bar-peak {
              transform-origin: 495px 315px;
              animation: phtBarPulse 2s ease-in-out infinite;
            }
          `}</style>

          {/* Gradients */}
          <linearGradient id="phtCardBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#031b3b" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#010e24" stopOpacity="0.98" />
          </linearGradient>

          <linearGradient id="phtGaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d2d4" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>

          <linearGradient id="phtHighPerfArcGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#00d2d4" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>

          <linearGradient id="phtNeedleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d2d4" />
            <stop offset="70%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>

          {/* Drop Shadows & Glows */}
          <filter id="phtCardShadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#000614" floodOpacity="0.85" />
          </filter>

          <filter id="phtGaugeGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="#00d2d4" floodOpacity="0.65" />
          </filter>

          <filter id="phtNeedleGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#00d2d4" floodOpacity="0.8" />
          </filter>

          {/* Marker Arrows */}
          <marker id="phtArrowCyan" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#00d2d4" />
          </marker>
          <marker id="phtArrowGreen" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#10b981" />
          </marker>
        </defs>

        {/* =========================================================================
            BACKGROUND AMBIENT LIGHTING & CIRCUIT TRACES
        ========================================================================= */}
        <circle cx="460" cy="245" r="230" fill="#00d2d4" opacity="0.07" />
        <circle cx="630" cy="110" r="160" fill="#0284c7" opacity="0.08" />
        <circle cx="200" cy="350" r="140" fill="#10b981" opacity="0.06" />

        {/* Subtle Background Circuit Traces (From Reference Image) */}
        <g stroke="rgba(0, 210, 212, 0.22)" strokeWidth="1" fill="none">
          <path d="M 830 80 L 880 80 L 895 95 L 895 160" />
          <circle cx="895" cy="160" r="2.5" fill="#00d2d4" />
          <path d="M 845 120 L 870 120 L 880 130 L 910 130" />
          <circle cx="910" cy="130" r="2.5" fill="#10b981" />
          <path d="M 850 290 L 885 290 L 900 305 L 900 370" />
          <circle cx="900" cy="370" r="2.5" fill="#00d2d4" />
          {/* Top Left PCB Dots Grid */}
          <g opacity="0.25">
            {[0, 14, 28, 42].map((gx, i) =>
              [0, 14, 28].map((gy, j) => (
                <circle key={`${i}-${j}`} cx={140 + gx} cy={50 + gy} r="1.5" fill="#38bdf8" />
              ))
            )}
          </g>
        </g>

        {/* =========================================================================
            RADAR EXPANDING WAVE (Center Tachometer Background)
        ========================================================================= */}
        <circle cx="460" cy="245" r="120" fill="none" stroke="#00d2d4" strokeWidth="1" className="pht-radar-pulse" opacity="0.4" />
        <circle cx="460" cy="245" r="145" fill="none" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="0.8" strokeDasharray="4 4" />
        <circle cx="460" cy="245" r="170" fill="none" stroke="rgba(0, 210, 212, 0.15)" strokeWidth="0.8" strokeDasharray="3 5" />

        {/* =========================================================================
            STREAMING CONNECTOR TRACES (Between Satellite Nodes & Tachometer Dial)
        ========================================================================= */}
        <g fill="none" strokeWidth="1.6" strokeLinecap="round">
          {/* Concurrency Card -> Dial */}
          <path d="M 210 182 C 265 182, 310 200, 360 215" stroke="#00d2d4" className="pht-stream-cyan" markerEnd="url(#phtArrowCyan)" />
          {/* Response Time Card -> Dial */}
          <path d="M 210 342 C 265 342, 310 320, 368 295" stroke="#00d2d4" className="pht-stream-cyan" markerEnd="url(#phtArrowCyan)" />
          {/* Load Test Window -> Dial Top */}
          <path d="M 565 160 C 565 185, 545 200, 525 210" stroke="#00d2d4" className="pht-stream-cyan" markerEnd="url(#phtArrowCyan)" />
          {/* Throughput Card -> Dial */}
          <path d="M 720 232 C 670 232, 630 235, 580 235" stroke="#00d2d4" className="pht-stream-cyan" markerEnd="url(#phtArrowCyan)" />
          {/* Scalability Card -> Dial */}
          <path d="M 685 392 C 635 392, 595 350, 552 310" stroke="#10b981" className="pht-stream-green" markerEnd="url(#phtArrowGreen)" />
          {/* Server/Cloud Card -> Dial Base */}
          <path d="M 460 415 L 460 375" stroke="#00d2d4" strokeDasharray="4 4" className="pht-stream-cyan" />
        </g>

        {/* =========================================================================
            CENTER: HIGH-TECH TACHOMETER / SPEEDOMETER GAUGE
        ========================================================================= */}
        <g id="center-tachometer-dial">
          {/* Outer Glowing Arc Rim (From 140Â° around to 40Â°) */}
          <path
            d="M 368.1 322.1 A 120 120 0 1 1 551.9 322.1"
            fill="none"
            stroke="url(#phtGaugeGrad)"
            strokeWidth="3.5"
            filter="url(#phtGaugeGlow)"
          />

          {/* Secondary Outer Concentric Bevel */}
          <path
            d="M 360 330 A 132 132 0 1 1 560 330"
            fill="none"
            stroke="rgba(0, 210, 212, 0.35)"
            strokeWidth="1.2"
          />

          {/* Dial Inner Track Background Arc */}
          <path
            d="M 376 314 A 108 108 0 1 1 544 314"
            fill="none"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="8"
          />

          {/* HIGH-PERFORMANCE STEPPED SEGMENTED ARC (Top Right Quadrant: 10Â° to 70Â°) */}
          <g filter="url(#phtGaugeGlow)">
            {/* 6 Stepped Arc Bars along the redline zone */}
            {[
              { d: 'M 530 188 A 108 108 0 0 1 545 208', color: '#00d2d4' },
              { d: 'M 548 214 A 108 108 0 0 1 556 236', color: '#38bdf8' },
              { d: 'M 557 242 A 108 108 0 0 1 558 266', color: '#10b981' },
              { d: 'M 556 272 A 108 108 0 0 1 550 294', color: '#10b981' }
            ].map((arc, i) => (
              <path key={i} d={arc.d} fill="none" stroke={arc.color} strokeWidth="8" strokeLinecap="round" />
            ))}
          </g>

          {/* Dial Radial Tick Marks */}
          <g stroke="#ffffff" opacity="0.6">
            {/* 21 radial tick marks generated mathematically around 460, 245 with r=98 to r=105 */}
            {[-130, -117, -104, -91, -78, -65, -52, -39, -26, -13, 0, 13, 26, 39, 52, 65, 78, 91, 104, 117, 130].map(
              (deg, idx) => {
                const isMajor = idx % 2 === 0;
                const r1 = isMajor ? 96 : 100;
                const r2 = 106;
                const rad = ((deg - 90) * Math.PI) / 180;
                const x1 = 460 + r1 * Math.cos(rad);
                const y1 = 245 + r1 * Math.sin(rad);
                const x2 = 460 + r2 * Math.cos(rad);
                const y2 = 245 + r2 * Math.sin(rad);
                return (
                  <line
                    key={idx}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={deg > 45 ? '#10b981' : isMajor ? '#00d2d4' : 'rgba(255, 255, 255, 0.4)'}
                    strokeWidth={isMajor ? 2 : 1}
                  />
                );
              }
            )}
          </g>

          {/* =====================================================================
              ASCENDING LOAD RAMP BAR CHART (Inside Lower Half of Dial)
          ===================================================================== */}
          <g id="dial-ascending-bars">
            {/* Bar 1 (20% Load) */}
            <rect x="412" y="295" width="14" height="20" rx="3" fill="#0284c7" />
            {/* Bar 2 (40% Load) */}
            <rect x="432" y="280" width="14" height="35" rx="3" fill="#00d2d4" />
            {/* Bar 3 (60% Load) */}
            <rect x="452" y="265" width="14" height="50" rx="3" fill="#38bdf8" />
            {/* Bar 4 (80% Load) */}
            <rect x="472" y="248" width="14" height="67" rx="3" fill="#10b981" />
            {/* Bar 5 (100% Load - Peak with Animated Pulse) */}
            <rect x="492" y="230" width="14" height="85" rx="3" fill="#10b981" className="pht-bar-peak" />
          </g>

          {/* =====================================================================
              SPEEDOMETER NEEDLE WITH DYNAMIC ROTATION
          ===================================================================== */}
          <g className="pht-needle-active" filter="url(#phtNeedleGlow)">
            {/* Needle Blade Pointing Up-Right at ~40Â° (High Load Zone) */}
            <polygon
              points="456,242 464,248 535,182 538,178 456,242"
              fill="url(#phtNeedleGrad)"
            />
            {/* Needle Glowing Center Accent Line */}
            <line x1="460" y1="245" x2="536" y2="179" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
            {/* Central Pivot Hub */}
            <circle cx="460" cy="245" r="16" fill="#031b3b" stroke="#00d2d4" strokeWidth="2.5" />
            <circle cx="460" cy="245" r="8" fill="#0284c7" />
            <circle cx="460" cy="245" r="3.5" fill="#ffffff" />
          </g>
        </g>

        {/* =========================================================================
            SATELLITE 1: TOP-RIGHT "LOAD TEST" WINDOW (Telemetry Wave Chart)
        ========================================================================= */}
        <g transform="translate(525, 40)" filter="url(#phtCardShadow)">
          {/* Card Frame */}
          <rect width="225" height="125" rx="12" fill="url(#phtCardBg)" stroke="rgba(0, 210, 212, 0.65)" strokeWidth="1.5" />

          {/* Window Header */}
          <rect width="225" height="26" rx="12" fill="#072a54" />
          <circle cx="14" cy="13" r="3.5" fill="#ff5f56" />
          <circle cx="23" cy="13" r="3.5" fill="#ffbd2e" />
          <circle cx="32" cy="13" r="3.5" fill="#27c93f" />

          <text x="44" y="17" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
            LOAD TEST
          </text>

          {/* Sine-Wave Stress Curve with High-Contrast Path */}
          <g transform="translate(14, 40)">
            {/* Background Grid Lines */}
            <line x1="0" y1="18" x2="195" y2="18" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.8" strokeDasharray="3 3" />
            <line x1="0" y1="36" x2="195" y2="36" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.8" strokeDasharray="3 3" />

            {/* Glowing Telemetry Wave */}
            <path
              d="M 5 44 C 25 15, 50 50, 75 22 C 100 48, 125 10, 150 26 C 165 34, 178 16, 188 12"
              fill="none"
              stroke="#00d2d4"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            {/* Endpoint Beacon on Wave */}
            <circle cx="188" cy="12" r="5" fill="#10b981" className="pht-beacon-pulse" style={{ transformOrigin: '202px 52px' }} />
            <circle cx="188" cy="12" r="2" fill="#ffffff" />

            {/* Sub-label */}
            <text x="4" y="62" fill="#cbd5e1" fontSize="10.5" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
              Stress & Soak Curve • Sustained Load
            </text>
            {/* <text x="195" y="62" textAnchor="end" fill="#10b981" fontSize="11" fontWeight="800" fontFamily="monospace">
              99.98%
            </text> */}
          </g>
        </g>

        {/* =========================================================================
            SATELLITE 2: TOP-LEFT "CONCURRENCY" CARD
        ========================================================================= */}
        <g transform="translate(75, 125)" filter="url(#phtCardShadow)">
          <rect width="140" height="104" rx="12" fill="url(#phtCardBg)" stroke="rgba(0, 210, 212, 0.55)" strokeWidth="1.4" />

          {/* User Group Icon */}
          <g transform="translate(24, 16)">
            {/* Center Person */}
            <circle cx="46" cy="14" r="8" fill="#00d2d4" />
            <path d="M 30 36 C 30 28, 37 24, 46 24 C 55 24, 62 28, 62 36 Z" fill="#00d2d4" />
            {/* Left Person */}
            <circle cx="26" cy="18" r="6" fill="#38bdf8" opacity="0.8" />
            <path d="M 14 36 C 14 30, 20 26, 26 26 C 30 26, 34 28, 36 32" fill="#38bdf8" opacity="0.8" />
            {/* Right Person */}
            <circle cx="66" cy="18" r="6" fill="#38bdf8" opacity="0.8" />
            <path d="M 78 36 C 78 30, 72 26, 66 26 C 62 26, 58 28, 56 32" fill="#38bdf8" opacity="0.8" />
          </g>

          <text x="70" y="70" fill="#ffffff" fontSize="11.5" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.04em">
            CONCURRENCY
          </text>
          <text x="70" y="88" fill="#10b981" fontSize="11.5" fontWeight="800" textAnchor="middle" fontFamily="monospace">
            50,000+ VUs
          </text>
        </g>

        {/* =========================================================================
            SATELLITE 3: BOTTOM-LEFT "RESPONSE TIME" CARD
        ========================================================================= */}
        <g transform="translate(70, 285)" filter="url(#phtCardShadow)">
          <rect width="145" height="104" rx="12" fill="url(#phtCardBg)" stroke="rgba(0, 210, 212, 0.55)" strokeWidth="1.4" />

          {/* Stopwatch / Clock Icon */}
          <g transform="translate(52, 14)">
            <circle cx="20" cy="20" r="16" fill="none" stroke="#00d2d4" strokeWidth="2.5" />
            {/* Clock Hands pointing at 10:10 */}
            <line x1="20" y1="20" x2="20" y2="10" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
            <line x1="20" y1="20" x2="28" y2="20" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
            <circle cx="20" cy="20" r="2.5" fill="#ffffff" />
          </g>

          <text x="72.5" y="70" fill="#ffffff" fontSize="11.5" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.04em">
            RESPONSE TIME
          </text>
          <text x="72.5" y="88" fill="#10b981" fontSize="11.5" fontWeight="800" textAnchor="middle" fontFamily="monospace">
            p99 &lt; 120ms
          </text>
        </g>

        {/* =========================================================================
            SATELLITE 4: MIDDLE-RIGHT "THROUGHPUT" CARD
        ========================================================================= */}
        <g transform="translate(710, 180)" filter="url(#phtCardShadow)">
          <rect width="140" height="104" rx="12" fill="url(#phtCardBg)" stroke="rgba(0, 210, 212, 0.55)" strokeWidth="1.4" />

          {/* Rising Bar Chart + Ascending Diagonal Arrow */}
          <g transform="translate(44, 14)">
            {/* 3 Step Bars */}
            <rect x="0" y="22" width="12" height="16" rx="2" fill="#0284c7" />
            <rect x="17" y="14" width="12" height="24" rx="2" fill="#00d2d4" />
            <rect x="34" y="6" width="12" height="32" rx="2" fill="#10b981" />
            {/* Diagonal Rising Arrow */}
            <path d="M 0 16 L 42 4" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
            <polyline points="36,4 43,4 43,11" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>

          <text x="70" y="70" fill="#ffffff" fontSize="11.5" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.04em">
            THROUGHPUT
          </text>
          <text x="70" y="88" fill="#10b981" fontSize="11.5" fontWeight="800" textAnchor="middle" fontFamily="monospace">
            18.5k req/sec
          </text>
        </g>

        {/* =========================================================================
            SATELLITE 5: BOTTOM-RIGHT "SCALABILITY" CARD
        ========================================================================= */}
        <g transform="translate(685, 335)" filter="url(#phtCardShadow)">
          <rect width="140" height="104" rx="12" fill="url(#phtCardBg)" stroke="rgba(16, 185, 129, 0.55)" strokeWidth="1.4" />

          {/* Circular Badge with Verified Checkmark */}
          <g transform="translate(50, 14)">
            <circle cx="20" cy="20" r="16" fill="#042a20" stroke="#10b981" strokeWidth="2.5" />
            <polyline points="13,20 18,25 28,14" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          <text x="70" y="70" fill="#ffffff" fontSize="11.5" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.04em">
            SCALABILITY
          </text>
          <text x="70" y="88" fill="#10b981" fontSize="11.5" fontWeight="800" textAnchor="middle" fontFamily="monospace">
            Zero Crash Gate
          </text>
        </g>

        {/* =========================================================================
            BOTTOM-CENTER: SERVER RACK & CLOUD INFRASTRUCTURE NODE
        ========================================================================= */}
        <g transform="translate(325, 415)" filter="url(#phtCardShadow)">
          <rect width="270" height="116" rx="12" fill="url(#phtCardBg)" stroke="rgba(0, 210, 212, 0.55)" strokeWidth="1.4" />

          {/* Left: 3-Blade Server Rack Stack */}
          <g transform="translate(20, 16)">
            {/* Blade 1 */}
            <rect x="0" y="0" width="115" height="19" rx="3.5" fill="#062244" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="0.8" />
            <line x1="10" y1="9.5" x2="35" y2="9.5" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
            <circle cx="100" cy="9.5" r="2.5" className="pht-led-1" />

            {/* Blade 2 */}
            <rect x="0" y="25" width="115" height="19" rx="3.5" fill="#062244" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="0.8" />
            <line x1="10" y1="34.5" x2="45" y2="34.5" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
            <circle cx="100" cy="34.5" r="2.5" className="pht-led-2" />

            {/* Blade 3 */}
            <rect x="0" y="50" width="115" height="19" rx="3.5" fill="#062244" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="0.8" />
            <line x1="10" y1="59.5" x2="30" y2="59.5" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
            <circle cx="100" cy="59.5" r="2.5" className="pht-led-1" />
          </g>

          {/* Right: Cloud Edge Injector Node */}
          <g transform="translate(162, 22)">
            {/* Cloud Shape */}
            <path
              d="M 28 36 L 68 36 C 75 36, 80 30, 78 24 C 76 18, 70 16, 65 17 C 62 10, 52 8, 46 12 C 42 7, 32 9, 30 15 C 24 16, 20 21, 22 27 C 22 32, 25 36, 28 36 Z"
              fill="url(#phtGaugeGrad)"
              opacity="0.88"
            />
            {/* Beacon Antenna */}
            <circle cx="50" cy="5" r="3" fill="#10b981" className="pht-beacon-pulse" style={{ transformOrigin: '212px 27px' }} />
            <line x1="50" y1="8" x2="50" y2="12" stroke="#10b981" strokeWidth="1.5" />
          </g>

          {/* Label */}
          <text x="135" y="103" fill="#cbd5e1" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
            Distributed Load Cluster • 12 Global Edge Injectors
          </text>
        </g>
      </svg>
    </div>
  );
};

export default PerformanceHighLoadTestingSvg;


