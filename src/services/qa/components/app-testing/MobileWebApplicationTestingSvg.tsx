import React from 'react';

interface MobileWebApplicationTestingSvgProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * MobileWebApplicationTestingSvg
 * Pixel-perfect, high-impact SVG architecture diagram for Mobile & Web Application Testing.
 * Zero rasterization blur, fully framed within standard container box, fully responsive.
 *
 * Canvas: 960 x 540
 * Features:
 * - Outer Box: Rounded 24px container with elegant dark backdrop canvas
 * - Center: Responsive Web Laptop (Split DOM/Code view + Live Web Portal with Mountain & Sun hero artwork)
 * - Left: Android Mobile Phone (Android 15 test suite + scaled Mountain & Sun mobile card)
 * - Right: Apple iPhone (XCUITest suite + scaled Mountain & Sun iOS native card)
 * - Static background mechanical gears (Satya sir instruction: zero automated animations)
 * - Clean unobstructed connecting arrows between Android -> Laptop -> iPhone
 * - Fully standardized to Sentence case typography
 * - Zero traffic dots
 */
export const MobileWebApplicationTestingSvg: React.FC<MobileWebApplicationTestingSvgProps> = ({
  className = '',
  style
}) => {
  return (
    <div
      className={`mobile-web-application-testing-svg-wrap ${className}`}
      style={{
        width: '100%',
        maxWidth: '820px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
        boxSizing: 'border-box',
        ...style
      }}
      aria-label="Mobile and Web Application Testing diagram showing synchronized responsive layout across web portal laptop, Android phone, and iOS device with real-time test telemetry"
      role="img"
    >
      <svg
        viewBox="0 0 960 540"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(0, 8, 24, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.08)',
          userSelect: 'none'
        }}
        shapeRendering="geometricPrecision"
        textRendering="geometricPrecision"
      >
        <defs>
          {/* Main Background Gradient Canvas */}
          <linearGradient id="matOuterBg" x1="0" y1="0" x2="960" y2="540" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#030A1C" />
            <stop offset="50%" stopColor="#05122B" />
            <stop offset="100%" stopColor="#020715" />
          </linearGradient>

          {/* Crisp Shadow Filter */}
          <filter id="matCardDropShadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#000614" floodOpacity="0.85" />
          </filter>

          <filter id="matPillGlow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#00d2d4" floodOpacity="0.65" />
          </filter>

          {/* Gradients */}
          <linearGradient id="matCardBgDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#031b3b" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#010e24" stopOpacity="0.98" />
          </linearGradient>

          <linearGradient id="matHeaderBarGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0a2a50" />
            <stop offset="50%" stopColor="#0f3d75" />
            <stop offset="100%" stopColor="#0a2a50" />
          </linearGradient>

          <linearGradient id="matCyanGreenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d2d4" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>

          <linearGradient id="matLaptopBaseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e3a5f" />
            <stop offset="40%" stopColor="#11253d" />
            <stop offset="100%" stopColor="#071220" />
          </linearGradient>

          {/* Mountain & Sun Artwork Gradients */}
          <linearGradient id="matMountainSkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1c2438" />
            <stop offset="50%" stopColor="#252f48" />
            <stop offset="100%" stopColor="#1a2030" />
          </linearGradient>

          <linearGradient id="matSunGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>

          <linearGradient id="matMountainPeakGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#061a33" />
          </linearGradient>

          <linearGradient id="matMountainFrontGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#042018" />
          </linearGradient>

          {/* Subtle Ambient Lighting */}
          <radialGradient id="matAmbientCyan" cx="20%" cy="30%" r="40%">
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="matAmbientGreen" cx="80%" cy="30%" r="40%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
          </radialGradient>

          {/* Arrow markers */}
          <marker id="matArrowCyan" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <polygon points="0,1 8,4 0,7" fill="#00d2d4" />
          </marker>
          <marker id="matArrowGreen" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <polygon points="0,1 8,4 0,7" fill="#10b981" />
          </marker>
        </defs>

        {/* Outer Box Background Canvas */}
        <rect width="960" height="540" rx="24" fill="url(#matOuterBg)" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

        {/* Ambient Corner Glows */}
        <circle cx="160" cy="180" r="180" fill="url(#matAmbientCyan)" />
        <circle cx="800" cy="180" r="180" fill="url(#matAmbientGreen)" />

        {/* Subtle Background Technical Grid Lines */}
        <g opacity="0.12">
          <line x1="40" y1="60" x2="920" y2="60" stroke="#00d2d4" strokeWidth="0.8" strokeDasharray="4 4" />
          <line x1="40" y1="240" x2="920" y2="240" stroke="#00d2d4" strokeWidth="0.8" strokeDasharray="4 4" />
          <line x1="40" y1="420" x2="920" y2="420" stroke="#00d2d4" strokeWidth="0.8" strokeDasharray="4 4" />
          <line x1="240" y1="40" x2="240" y2="500" stroke="#00d2d4" strokeWidth="0.8" strokeDasharray="4 4" />
          <line x1="720" y1="40" x2="720" y2="500" stroke="#10b981" strokeWidth="0.8" strokeDasharray="4 4" />
        </g>

        {/* =========================================================================
            BACKGROUND STATIC MECHANICAL GEARS (Satya sir instruction: no animation)
        ========================================================================= */}
        {/* 1. Large Central Gear behind Laptop Top */}
        <g opacity="0.32">
          <circle cx="480" cy="135" r="62" fill="none" stroke="#f59e0b" strokeWidth="3.5" />
          <circle cx="480" cy="135" r="38" fill="none" stroke="#f59e0b" strokeWidth="2" />
          <circle cx="480" cy="135" r="16" fill="#f59e0b" opacity="0.25" />
          {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg, i) => (
            <rect
              key={i}
              x="474"
              y="63"
              width="12"
              height="15"
              rx="2.5"
              fill="#f59e0b"
              transform={`rotate(${deg} 480 135)`}
            />
          ))}
        </g>

        {/* 2. Left Side Accent Gear */}
        <g opacity="0.25">
          <circle cx="95" cy="240" r="28" fill="none" stroke="#00d2d4" strokeWidth="2.5" />
          <circle cx="95" cy="240" r="9" fill="#00d2d4" opacity="0.35" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
            <rect
              key={i}
              x="91.5"
              y="206"
              width="7"
              height="8"
              rx="1.5"
              fill="#00d2d4"
              transform={`rotate(${deg} 95 240)`}
            />
          ))}
        </g>

        {/* 3. Right Side Accent Gear */}
        <g opacity="0.25">
          <circle cx="865" cy="260" r="32" fill="none" stroke="#10b981" strokeWidth="2.5" />
          <circle cx="865" cy="260" r="10" fill="#10b981" opacity="0.35" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
            <rect
              key={i}
              x="861"
              y="222"
              width="8"
              height="9"
              rx="1.5"
              fill="#10b981"
              transform={`rotate(${deg} 865 260)`}
            />
          ))}
        </g>

        {/* =========================================================================
            TOP CENTER BADGE: RESPONSIVE & CROSS-DEVICE TESTING LAB
        ========================================================================= */}
        <g transform="translate(480, 28)">
          <rect
            x="-155"
            y="0"
            width="310"
            height="28"
            rx="14"
            fill="#011838"
            stroke="url(#matCyanGreenGrad)"
            strokeWidth="1.2"
            filter="url(#matPillGlow)"
          />
          <circle cx="-132" cy="14" r="3.5" fill="#10b981" />
          <text
            x="-120"
            y="18"
            fill="#ffffff"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            letterSpacing="0.06em"
          >
            RESPONSIVE & CROSS-DEVICE LAB · VERIFIED
          </text>
        </g>

        {/* =========================================================================
            STATIC DATA CONNECTING ARROWS (Android -> Laptop -> iPhone)
            Clear of obstruction, arrowheads visibly pointing to targets
        ========================================================================= */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Android -> Laptop: line from x=220 to x=248 with visible green arrowhead */}
          <path d="M 220 270 L 248 270" stroke="#10b981" strokeWidth="2" markerEnd="url(#matArrowGreen)" />
          {/* Laptop -> iPhone: line from x=705 to x=733 with visible cyan arrowhead */}
          <path d="M 705 270 L 733 270" stroke="#00d2d4" strokeWidth="2" markerEnd="url(#matArrowCyan)" />
        </g>

        {/* =========================================================================
            CENTER: MODERN RESPONSIVE WEB LAPTOP (Web App Testing)
        ========================================================================= */}
        <g transform="translate(255, 105)" filter="url(#matCardDropShadow)">
          {/* Laptop Lid Screen Frame */}
          <rect width="450" height="260" rx="14" fill="url(#matCardBgDark)" stroke="rgba(0, 210, 212, 0.65)" strokeWidth="1.8" />

          {/* Window Header */}
          <rect width="450" height="34" rx="14" fill="url(#matHeaderBarGrad)" />
          <line x1="0" y1="34" x2="450" y2="34" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />

          {/* Window Header Title (Sentence case, no traffic dots) */}
          <text
            x="225"
            y="22"
            fill="#ffffff"
            fontSize="13"
            fontWeight="800"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            letterSpacing="0.02em"
          >
            Web portal · Responsive viewport (1920x1080)
          </text>

          {/* Inner Display Canvas */}
          <rect x="12" y="44" width="426" height="204" rx="8" fill="#010a18" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />

          {/* Left Screen Pane: DOM & CSS Breakpoint Code */}
          <g transform="translate(20, 52)">
            <rect width="194" height="188" rx="6" fill="#020914" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />

            <g transform="translate(10, 20)" fontFamily="monospace" fontSize="8.5" fontWeight="600">
              <text x="0" y="0" fill="#38bdf8">01</text>
              <text x="18" y="0" fill="#64748b">/* Responsive matrix */</text>

              <text x="0" y="15" fill="#38bdf8">02</text>
              <text x="18" y="15" fill="#f59e0b">@media (min-width: 1024px)</text>

              <text x="0" y="30" fill="#38bdf8">03</text>
              <text x="18" y="30" fill="#94a3b8">  .hero-canvas &#123;</text>

              <text x="0" y="45" fill="#38bdf8">04</text>
              <text x="18" y="45" fill="#10b981">    display: grid-2col;</text>

              <text x="0" y="60" fill="#38bdf8">05</text>
              <text x="18" y="60" fill="#10b981">    touch-target: 48px;</text>

              <text x="0" y="75" fill="#38bdf8">06</text>
              <text x="18" y="75" fill="#00d2d4">    overflow-x: hidden;</text>

              <text x="0" y="90" fill="#38bdf8">07</text>
              <text x="18" y="90" fill="#94a3b8">  &#125;</text>

              <text x="0" y="105" fill="#38bdf8">08</text>
              <text x="18" y="105" fill="#10b981">assert(CLS === 0.00);</text>

              <text x="0" y="120" fill="#38bdf8">09</text>
              <text x="18" y="120" fill="#38bdf8">viewport.sync(active);</text>
            </g>

            {/* Sub-status (Sentence case) */}
            <line x1="8" y1="156" x2="186" y2="156" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="0.8" />
            <text x="10" y="172" fill="#10b981" fontSize="8.5" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
              ✓ 0 viewport overflows
            </text>
          </g>

          {/* Central Split Divider */}
          <line x1="225" y1="48" x2="225" y2="244" stroke="#00d2d4" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.6" />

          {/* Right Screen Pane: Live Web UI Preview */}
          <g transform="translate(236, 52)">
            <rect width="194" height="188" rx="6" fill="#03162d" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1" />

            {/* Web Header Nav */}
            <rect x="8" y="8" width="178" height="20" rx="4" fill="#062244" />
            <circle cx="18" cy="18" r="3.5" fill="#00d2d4" />
            <line x1="28" y1="18" x2="68" y2="18" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="78" y1="18" x2="100" y2="18" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="108" y1="18" x2="130" y2="18" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="142" y="11" width="38" height="14" rx="3" fill="#0284c7" />
            <text x="161" y="21.5" fill="#ffffff" fontSize="7" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              Sign in
            </text>

            {/* Web Hero Artwork Card: Mountain & Rising Sun */}
            <g transform="translate(8, 34)">
              <rect width="178" height="90" rx="6" fill="url(#matMountainSkyGrad)" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="1.2" />

              {/* Glowing Rising Sun */}
              <circle cx="45" cy="32" r="15" fill="url(#matSunGrad)" />
              <circle cx="45" cy="32" r="20" fill="#f59e0b" opacity="0.18" />

              {/* Background Mountain Peaks */}
              <polygon points="20,90 75,40 130,90" fill="url(#matMountainPeakGrad)" />
              <polygon points="75,40 88,50 75,56 62,50" fill="#38bdf8" opacity="0.85" />

              {/* Foreground Mountain Peaks */}
              <polygon points="60,90 115,30 178,90" fill="url(#matMountainFrontGrad)" />
              <polygon points="115,30 128,40 115,45 102,40" fill="#ffffff" opacity="0.9" />

              {/* Floating UI Tag inside Image Card (Sentence case) */}
              <rect x="105" y="8" width="65" height="14" rx="3" fill="rgba(0, 12, 34, 0.85)" stroke="#00d2d4" strokeWidth="0.8" />
              <text x="137.5" y="18" fill="#38bdf8" fontSize="7.5" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
                Web asset · 2x
              </text>
            </g>

            {/* Web Action Row (Sentence case) */}
            <g transform="translate(8, 132)">
              <text x="0" y="10" fill="#ffffff" fontSize="9.5" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
                Enterprise cloud app
              </text>
              <text x="0" y="21" fill="#94a3b8" fontSize="7.5" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
                100% fluid layout parity
              </text>

              <rect x="0" y="28" width="76" height="19" rx="4" fill="#10b981" />
              <text x="38" y="40.5" fill="#ffffff" fontSize="8" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
                Explore app
              </text>

              <rect x="84" y="28" width="94" height="19" rx="4" fill="#041e3d" stroke="#00d2d4" strokeWidth="0.8" />
              <text x="131" y="40.5" fill="#00d2d4" fontSize="8" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
                Verify viewport
              </text>
            </g>
          </g>

          {/* Laptop Base Keyboard Chassis */}
          <g transform="translate(0, 260)">
            <polygon points="-30,30 480,30 450,0 0,0" fill="url(#matLaptopBaseGrad)" stroke="rgba(0, 210, 212, 0.5)" strokeWidth="1.5" />
            {/* Trackpad */}
            <rect x="185" y="7" width="80" height="15" rx="3" fill="#041224" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="0.8" />
            {/* Front Bevel Highlight */}
            <line x1="-30" y1="30" x2="480" y2="30" stroke="#00d2d4" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>

        {/* =========================================================================
            LEFT: ANDROID MOBILE PHONE (Android App Testing)
        ========================================================================= */}
        <g transform="translate(65, 120)" filter="url(#matCardDropShadow)">
          {/* Phone Frame */}
          <rect width="155" height="315" rx="22" fill="url(#matCardBgDark)" stroke="rgba(16, 185, 129, 0.65)" strokeWidth="2" />

          {/* Screen Inner Display */}
          <rect x="8" y="10" width="139" height="295" rx="16" fill="#010a18" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />

          {/* Top Speaker Ear slit */}
          <rect x="58" y="14" width="38" height="3" rx="1.5" fill="#1e3a5f" />

          {/* Android Punch-Hole Camera at Top-Left */}
          <circle cx="26" cy="24" r="3.5" fill="#000000" stroke="#10b981" strokeWidth="1" />
          <circle cx="26" cy="24" r="1.5" fill="#042a20" />

          {/* Status Bar */}
          <g transform="translate(38, 26)" fill="#94a3b8" fontSize="7.5" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
            <text x="0" y="0">10:42</text>
            <text x="92" y="0" textAnchor="end" fill="#10b981">5G 98%</text>
          </g>

          {/* Upper Half: Android Instrumentation Suite (Sentence case) */}
          <g transform="translate(12, 36)">
            <rect width="131" height="116" rx="7" fill="#020914" stroke="rgba(16, 185, 129, 0.35)" strokeWidth="1" />

            <g transform="translate(8, 16)" fontFamily="monospace" fontSize="7.5" fontWeight="600">
              <text x="0" y="0" fill="#10b981">// Android suite</text>
              <text x="0" y="13" fill="#38bdf8">Pixel 8 · OS 15</text>
              <text x="0" y="26" fill="#94a3b8">viewport: 412x915</text>
              <text x="0" y="39" fill="#f59e0b">dpi: 420 xxhdpi</text>
              <text x="0" y="52" fill="#10b981">touch_target: 48dp</text>
              <text x="0" y="65" fill="#ffffff">gesture.sync(OK)</text>
              <text x="0" y="78" fill="#10b981">result: 100% pass</text>
            </g>

            {/* Android Device Tag (Sentence case) */}
            <rect x="8" y="96" width="115" height="13" rx="3" fill="#03261a" stroke="#10b981" strokeWidth="0.8" />
            <text x="65.5" y="105.5" fill="#10b981" fontSize="7" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              Android 15 native ready
            </text>
          </g>

          {/* Lower Half: Mobile Application UI (Sentence case) */}
          <g transform="translate(12, 160)">
            <rect width="131" height="135" rx="7" fill="#03162d" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />

            {/* Mini Mountain & Sun Hero Card */}
            <g transform="translate(6, 6)">
              <rect width="119" height="60" rx="4" fill="url(#matMountainSkyGrad)" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="1" />
              <circle cx="28" cy="22" r="10" fill="url(#matSunGrad)" />
              <polygon points="10,60 48,28 86,60" fill="url(#matMountainPeakGrad)" />
              <polygon points="42,60 80,20 119,60" fill="url(#matMountainFrontGrad)" />
            </g>

            {/* Content text (Sentence case) */}
            <text x="8" y="80" fill="#ffffff" fontSize="8.5" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
              Mobile portal
            </text>
            <text x="8" y="91" fill="#94a3b8" fontSize="7" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
              Touch-optimized controls
            </text>

            {/* Button (Sentence case) */}
            <rect x="8" y="100" width="115" height="17" rx="3.5" fill="#10b981" />
            <text x="65.5" y="111.5" fill="#ffffff" fontSize="7.5" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              Tap to continue
            </text>
          </g>

          {/* Android Navigation Gesture Bar */}
          <line x1="53" y1="300" x2="102" y2="300" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        </g>

        {/* =========================================================================
            RIGHT: APPLE iPHONE SMARTPHONE (iOS App Testing)
        ========================================================================= */}
        <g transform="translate(740, 120)" filter="url(#matCardDropShadow)">
          {/* Phone Frame */}
          <rect width="155" height="315" rx="22" fill="url(#matCardBgDark)" stroke="rgba(0, 210, 212, 0.65)" strokeWidth="2" />

          {/* Screen Inner Display */}
          <rect x="8" y="10" width="139" height="295" rx="16" fill="#010a18" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />

          {/* Dynamic Island at Top Center */}
          <rect x="48" y="15" width="58" height="13" rx="6.5" fill="#000000" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="0.8" />
          <circle cx="92" cy="21.5" r="2.5" fill="#0a2a50" />

          {/* Status Bar */}
          <g transform="translate(16, 25)" fill="#ffffff" fontSize="7.5" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
            <text x="0" y="0">9:41</text>
            <text x="122" y="0" textAnchor="end" fill="#00d2d4">5G 100%</text>
          </g>

          {/* Upper Half: iOS Code & XCUITest Telemetry (Sentence case) */}
          <g transform="translate(12, 36)">
            <rect width="131" height="116" rx="7" fill="#020914" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1" />

            <g transform="translate(8, 16)" fontFamily="monospace" fontSize="7.5" fontWeight="600">
              <text x="0" y="0" fill="#00d2d4">// XCUITest suite</text>
              <text x="0" y="13" fill="#38bdf8">iPhone 16 Pro · iOS 18</text>
              <text x="0" y="26" fill="#94a3b8">viewport: 393x852 @3x</text>
              <text x="0" y="39" fill="#f59e0b">safeArea: insets OK</text>
              <text x="0" y="52" fill="#10b981">faceID: stubbed valid</text>
              <text x="0" y="65" fill="#ffffff">app.launch() == OK</text>
              <text x="0" y="78" fill="#10b981">result: verified</text>
            </g>

            {/* iOS Device Tag (Sentence case) */}
            <rect x="8" y="96" width="115" height="13" rx="3" fill="#061c35" stroke="#00d2d4" strokeWidth="0.8" />
            <text x="65.5" y="105.5" fill="#38bdf8" fontSize="7" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              iOS 18 WebKit parity
            </text>
          </g>

          {/* Lower Half: iOS Application UI (Sentence case) */}
          <g transform="translate(12, 160)">
            <rect width="131" height="135" rx="7" fill="#03162d" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />

            {/* Mini Mountain & Sun Hero Card */}
            <g transform="translate(6, 6)">
              <rect width="119" height="60" rx="4" fill="url(#matMountainSkyGrad)" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="1" />
              <circle cx="28" cy="22" r="10" fill="url(#matSunGrad)" />
              <polygon points="10,60 48,28 86,60" fill="url(#matMountainPeakGrad)" />
              <polygon points="42,60 80,20 119,60" fill="url(#matMountainFrontGrad)" />
            </g>

            {/* Content text (Sentence case) */}
            <text x="8" y="80" fill="#ffffff" fontSize="8.5" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
              iOS native app
            </text>
            <text x="8" y="91" fill="#94a3b8" fontSize="7" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
              Dynamic island integrated
            </text>

            {/* Button (Sentence case) */}
            <rect x="8" y="100" width="115" height="17" rx="3.5" fill="#0284c7" />
            <text x="65.5" y="111.5" fill="#ffffff" fontSize="7.5" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              Authenticate touch
            </text>
          </g>

          {/* iOS Home Indicator Bar */}
          <line x1="48" y1="300" x2="108" y2="300" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
        </g>

        {/* =========================================================================
            FLOATING OVERLAY CARDS — ZERO COLLISION / PROPORTIONAL POSITIONING
            (Note: Floating card 1 removed to eliminate mobile overlap and abrupt crop)
        ========================================================================= */}

        {/* Floating Card 2: Bottom-Center Component Grid Parity Card (no traffic dots, sentence case) */}
        <g transform="translate(370, 375)" filter="url(#matCardDropShadow)">
          <rect width="220" height="118" rx="10" fill="#041b3a" stroke="rgba(0, 210, 212, 0.6)" strokeWidth="1.4" />

          {/* Header */}
          <rect width="220" height="22" rx="10" fill="#072a54" />
          <text x="16" y="15" fill="#ffffff" fontSize="9" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
            Component grid parity
          </text>

          {/* 4 Miniature Component Badges */}
          <g transform="translate(10, 28)">
            {/* 1. Notification Card */}
            <rect x="0" y="0" width="94" height="28" rx="4" fill="#072242" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="0.8" />
            <circle cx="10" cy="14" r="5" fill="#f59e0b" />
            <line x1="20" y1="10" x2="82" y2="10" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="20" y1="18" x2="68" y2="18" stroke="#94a3b8" strokeWidth="1.3" strokeLinecap="round" />

            {/* 2. Media Play Card */}
            <rect x="104" y="0" width="96" height="28" rx="4" fill="#042a20" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="0.8" />
            <polygon points="115,8 123,14 115,20" fill="#10b981" />
            <line x1="129" y1="10" x2="188" y2="10" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="129" y1="18" x2="174" y2="18" stroke="#94a3b8" strokeWidth="1.3" strokeLinecap="round" />

            {/* 3. Message Pill */}
            <rect x="0" y="34" width="94" height="25" rx="4" fill="#061c38" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="0.8" />
            <line x1="8" y1="42" x2="82" y2="42" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="8" y1="50" x2="60" y2="50" stroke="#94a3b8" strokeWidth="1.3" strokeLinecap="round" />

            {/* 4. Mini Telemetry Chart */}
            <rect x="104" y="34" width="96" height="25" rx="4" fill="#010c1c" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="0.8" />
            <path d="M 110 52 L 124 42 L 140 48 L 162 38 L 188 46" fill="none" stroke="#10b981" strokeWidth="1.6" strokeLinecap="round" />
          </g>

          {/* Footer Status (Sentence case) */}
          <text x="110" y="108" fill="#10b981" fontSize="8" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
            ✓ 100% cross-device pass rate
          </text>
        </g>

        {/* Floating Card 3: Lower-Right Sensor / Viewport Card (Sentence case) */}
        <g transform="translate(650, 350)" filter="url(#matCardDropShadow)">
          <rect width="130" height="66" rx="8" fill="#031b3b" stroke="rgba(0, 210, 212, 0.55)" strokeWidth="1.2" />

          {/* Toggle Component */}
          <g transform="translate(10, 12)">
            <text x="0" y="9" fill="#ffffff" fontSize="8.5" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
              Device sensors
            </text>
            {/* Toggle Switch */}
            <rect x="72" y="0" width="30" height="14" rx="7" fill="#10b981" />
            <circle cx="94" cy="7" r="5" fill="#ffffff" />
          </g>

          <g transform="translate(10, 36)">
            <rect width="110" height="20" rx="3.5" fill="#021226" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="0.8" />
            <circle cx="10" cy="10" r="2.5" fill="#10b981" />
            <text x="18" y="13" fill="#38bdf8" fontSize="7.5" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
              Orientation: auto-sync
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};

export default MobileWebApplicationTestingSvg;
