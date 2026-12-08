import React from 'react';

interface AutomatedRegressionTestingSvgProps {
  className?: string;
  style?: React.CSSProperties;
}

export const AutomatedRegressionTestingSvg: React.FC<AutomatedRegressionTestingSvgProps> = ({
  className = '',
  style
}) => {
  return (
    <div
      className={`automated-regression-testing-svg-wrap ${className}`}
      style={{
        width: '100%',
        maxWidth: '680px',
        margin: '0 auto',
        borderRadius: '20px',
        boxShadow: '0 30px 70px -15px rgba(0, 0, 0, 0.7), 0 0 50px rgba(0, 210, 212, 0.15)',
        border: '1.5px solid rgba(0, 210, 212, 0.35)',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse 90% 80% at 50% 20%, rgba(6, 26, 56, 0.95) 0%, rgba(2, 12, 28, 0.98) 100%)',
        backdropFilter: 'blur(16px)',
        position: 'relative',
        ...style
      }}
    >
      <style>{`
        @keyframes artSpinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes artFlowDash {
          to { stroke-dashoffset: -20; }
        }
        @keyframes artPulseNode {
          0%, 100% { transform: scale(1); opacity: 0.85; }
          50% { transform: scale(1.35); opacity: 1; }
        }
        @keyframes artGlowPulse {
          0%, 100% { opacity: 0.35; }
          50% { opacity: 0.75; }
        }
        .art-gear-spin {
          transform-origin: 68px 330px;
        }
        .art-sync-spin {
          transform-origin: 27px 26px;
        }
        .art-flow-wire {
          stroke-dasharray: 6 4;
        }
        .art-pulse-dot {
        }
        .art-glow-aura {
        }
      `}</style>

      <svg
        viewBox="0 0 1000 580"
        width="100%"
        height="100%"
        style={{ display: 'block', height: 'auto', userSelect: 'none' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Card Neon Drop Shadow */}
          <filter id="artDarkCardShadow" x="-20%" y="-20%" width="140%" height="145%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#000000" floodOpacity="0.55" />
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#00d2d4" floodOpacity="0.16" />
          </filter>

          {/* Center Card Shadow */}
          <filter id="artCenterGlow" x="-20%" y="-20%" width="140%" height="145%">
            <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#000000" floodOpacity="0.75" />
            <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="#00d2d4" floodOpacity="0.25" />
          </filter>

          {/* Lens Glass Neon Glow */}
          <filter id="artLensGlow" x="-35%" y="-35%" width="170%" height="170%">
            <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="#00d2d4" floodOpacity="0.8" />
          </filter>

          {/* Gradients */}
          <linearGradient id="artMainHeaderGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0b2c52" />
            <stop offset="50%" stopColor="#0c3c72" />
            <stop offset="100%" stopColor="#0b2c52" />
          </linearGradient>

          <linearGradient id="artRunBtnGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0ea5e9" />
          </linearGradient>

          <linearGradient id="artProgressBarGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="60%" stopColor="#00d2d4" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>

          <linearGradient id="artPerfAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#00d2d4" stopOpacity="0.0" />
          </linearGradient>

          <radialGradient id="artLensReflect" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
            <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#002b4d" stopOpacity="0.65" />
          </radialGradient>

          {/* Arrowhead marker in Glowing Cyan */}
          <marker
            id="artFlowArrow"
            markerWidth="10"
            markerHeight="10"
            refX="7"
            refY="3.5"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <path d="M0,0 L0,7 L8,3.5 z" fill="#00d2d4" />
          </marker>
        </defs>

        {/* Blueprint Circuit Grid in Deep Navy */}
        <g opacity="0.35">
          <pattern id="artGridPattern" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#0ea5e9" strokeWidth="0.6" strokeOpacity="0.4" />
          </pattern>
          <rect width="1000" height="580" fill="url(#artGridPattern)" />
        </g>

        {/* Ambient Glowing Aura behind Center Engine */}
        <ellipse cx="492" cy="170" rx="220" ry="140" fill="radial-gradient(circle, rgba(0, 210, 212, 0.15) 0%, transparent 70%)" className="art-glow-aura" />

        {/* =========================================================================
            CONNECTING FLOW ARROWS (Animated Streaming Traces)
        ========================================================================= */}
        <g stroke="#00d2d4" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" className="art-flow-wire">
          {/* 1. Test Suite -> Regression Testing */}
          <path d="M 235 120 L 285 120" markerEnd="url(#artFlowArrow)" />

          {/* 2. Automated Testing -> Regression Testing */}
          <path d="M 265 315 L 305 315" markerEnd="url(#artFlowArrow)" />

          {/* 3. Automated Testing -> Continuous Integration */}
          <path d="M 140 375 L 140 395 L 345 395" markerEnd="url(#artFlowArrow)" />

          {/* 4. Continuous Integration -> Regression Testing */}
          <path d="M 490 380 L 490 330" markerEnd="url(#artFlowArrow)" strokeWidth="3" />

          {/* 5. Regression Testing -> Bug Report */}
          <path d="M 695 85 L 735 85" markerEnd="url(#artFlowArrow)" />

          {/* 6. Regression Testing -> Pass/Fail */}
          <path d="M 695 240 L 715 240" markerEnd="url(#artFlowArrow)" />

          {/* 7. Pass/Fail -> Test Reports */}
          <path d="M 850 300 L 850 340" markerEnd="url(#artFlowArrow)" />
        </g>

        {/* Glowing Junction Dots */}
        <g>
          <circle cx="235" cy="120" r="4.5" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" className="art-pulse-dot" style={{ transformOrigin: '235px 120px' }} />
          <circle cx="265" cy="315" r="4.5" fill="#00d2d4" stroke="#ffffff" strokeWidth="1.5" className="art-pulse-dot" style={{ transformOrigin: '265px 315px' }} />
          <circle cx="490" cy="380" r="5" fill="#00d2d4" stroke="#ffffff" strokeWidth="1.5" className="art-pulse-dot" style={{ transformOrigin: '490px 380px' }} />
          <circle cx="695" cy="85" r="4.5" fill="#ef4444" stroke="#ffffff" strokeWidth="1.5" className="art-pulse-dot" style={{ transformOrigin: '695px 85px' }} />
          <circle cx="695" cy="240" r="4.5" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" className="art-pulse-dot" style={{ transformOrigin: '695px 240px' }} />
          <circle cx="850" cy="300" r="4.5" fill="#00d2d4" stroke="#ffffff" strokeWidth="1.5" className="art-pulse-dot" style={{ transformOrigin: '850px 300px' }} />
        </g>

        {/* =========================================================================
            CARD 1: TOP-LEFT "TEST SUITE" (Dark Glass)
        ========================================================================= */}
        <g filter="url(#artDarkCardShadow)">
          <rect x="25" y="25" width="210" height="205" rx="16" fill="#06162d" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.5" />

          {/* Card Title */}
          <text x="45" y="55" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="sans-serif">
            Test suite
          </text>

          {/* Test Item 01 */}
          <g transform="translate(45, 72)">
            <circle cx="8" cy="8" r="8" fill="#10b981" />
            <path d="M 5 8 L 7.5 10.5 L 11.5 5.5" stroke="#ffffff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x="24" y="12" fill="#e2e8f0" fontSize="13" fontWeight="600" fontFamily="sans-serif">Test 01</text>
            <path d="M 145 4 L 150 11 L 160 2" stroke="#10b981" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Test Item 02 */}
          <g transform="translate(45, 102)">
            <circle cx="8" cy="8" r="8" fill="#10b981" />
            <path d="M 5 8 L 7.5 10.5 L 11.5 5.5" stroke="#ffffff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x="24" y="12" fill="#e2e8f0" fontSize="13" fontWeight="600" fontFamily="sans-serif">Test 02</text>
            <path d="M 145 4 L 150 11 L 160 2" stroke="#f59e0b" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Test Item 03 */}
          <g transform="translate(45, 132)">
            <circle cx="8" cy="8" r="8" fill="#10b981" />
            <path d="M 5 8 L 7.5 10.5 L 11.5 5.5" stroke="#ffffff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x="24" y="12" fill="#e2e8f0" fontSize="13" fontWeight="600" fontFamily="sans-serif">Test 03</text>
            <path d="M 145 4 L 150 11 L 160 2" stroke="#10b981" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Test Item 04 */}
          <g transform="translate(45, 162)">
            <circle cx="8" cy="8" r="8" fill="#10b981" />
            <path d="M 5 8 L 7.5 10.5 L 11.5 5.5" stroke="#ffffff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x="24" y="12" fill="#e2e8f0" fontSize="13" fontWeight="600" fontFamily="sans-serif">Test 04</text>
            {/* Red Cross */}
            <path d="M 148 5 L 158 13 M 158 5 L 148 13" stroke="#ef4444" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          </g>

          {/* "Run Tests" Pill Button */}
          <g transform="translate(65, 192)" style={{ cursor: 'pointer' }}>
            <rect width="130" height="28" rx="8" fill="url(#artRunBtnGrad)" />
            <text x="65" y="18" fill="#ffffff" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">
              Run tests
            </text>
          </g>
        </g>

        {/* =========================================================================
            CARD 2: MIDDLE-LEFT "AUTOMATED TESTING" (Animated Spinning Gear)
        ========================================================================= */}
        <g filter="url(#artDarkCardShadow)">
          <rect x="20" y="255" width="245" height="120" rx="16" fill="#06162d" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.5" />

          <text x="42" y="283" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="sans-serif">
            Automated testing
          </text>

          {/* Animated Spinning Gear */}
          <g className="art-gear-spin">
            <circle cx="68" cy="330" r="16" fill="#00d2d4" opacity="0.25" />
            <circle cx="68" cy="330" r="14" fill="#0284c7" />
            <circle cx="68" cy="330" r="6" fill="#06162d" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => (
              <rect
                key={idx}
                x="64.5"
                y="309"
                width="7"
                height="7"
                rx="1.5"
                fill="#00d2d4"
                transform={`rotate(${angle} 68 330)`}
              />
            ))}
            <circle cx="68" cy="330" r="10" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.8" />
          </g>

          {/* Running Tests label */}
          <text x="105" y="322" fill="#cbd5e1" fontSize="13" fontWeight="600" fontFamily="sans-serif">
            Running tests...
          </text>

          {/* Progress Bar Container */}
          <g transform="translate(105, 332)">
            {/* Dark track */}
            <rect width="145" height="17" rx="8.5" fill="#030b17" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="1" />
            {/* Gradient progress fill */}
            <rect width="102" height="17" rx="8.5" fill="url(#artProgressBarGrad)" />
            {/* Shimmer line */}
            <rect x="3" y="2" width="96" height="5" rx="2.5" fill="#ffffff" opacity="0.4" />
          </g>
        </g>

        {/* =========================================================================
            CARD 3: BOTTOM-LEFT "PERFORMANCE METRICS"
        ========================================================================= */}
        <g filter="url(#artDarkCardShadow)">
          <rect x="20" y="398" width="310" height="152" rx="16" fill="#06162d" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.5" />

          <text x="42" y="425" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="sans-serif">
            Performance metrics
          </text>

          {/* Chart Grid Lines */}
          <g stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1">
            <line x1="50" y1="442" x2="305" y2="442" />
            <line x1="50" y1="465" x2="305" y2="465" />
            <line x1="50" y1="488" x2="305" y2="488" />
            <line x1="50" y1="512" x2="305" y2="512" />
            {/* Vertical lines */}
            <line x1="85" y1="440" x2="85" y2="515" />
            <line x1="120" y1="440" x2="120" y2="515" />
            <line x1="155" y1="440" x2="155" y2="515" />
            <line x1="190" y1="440" x2="190" y2="515" />
            <line x1="225" y1="440" x2="225" y2="515" />
            <line x1="260" y1="440" x2="260" y2="515" />
            <line x1="295" y1="440" x2="295" y2="515" />
          </g>

          {/* Area Fill */}
          <path
            d="M 50 500 Q 80 472 115 480 T 175 450 T 235 465 T 275 442 T 305 450 L 305 515 L 50 515 Z"
            fill="url(#artPerfAreaGrad)"
          />

          {/* Line Chart Path in Glowing Cyan */}
          <path
            d="M 50 500 Q 80 472 115 480 T 175 450 T 235 465 T 275 442 T 305 450"
            fill="none"
            stroke="#00d2d4"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Nodes */}
          {[
            { cx: 50, cy: 500 },
            { cx: 115, cy: 480 },
            { cx: 175, cy: 450 },
            { cx: 235, cy: 465 },
            { cx: 275, cy: 442 },
            { cx: 305, cy: 450 }
          ].map((pt, i) => (
            <g key={i}>
              <circle cx={pt.cx} cy={pt.cy} r="4.5" fill="#ffffff" stroke="#00d2d4" strokeWidth="2.4" />
            </g>
          ))}

          {/* X Axis Numbers */}
          <g fill="#94a3b8" fontSize="9" fontWeight="600" textAnchor="middle" fontFamily="sans-serif">
            <text x="50" y="528">0</text>
            <text x="85" y="528">1</text>
            <text x="120" y="528">2</text>
            <text x="155" y="528">3</text>
            <text x="190" y="528">4</text>
            <text x="225" y="528">5</text>
            <text x="260" y="528">6</text>
            <text x="295" y="528">7</text>
          </g>
        </g>

        {/* =========================================================================
            CARD 4: CENTER MAIN "REGRESSION TESTING" (Glowing Dark Architecture)
        ========================================================================= */}
        <g filter="url(#artCenterGlow)">
          {/* Main Card Body */}
          <rect x="290" y="25" width="405" height="290" rx="16" fill="#041224" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.8" />

          {/* Header Bar */}
          <g>
            <path
              d="M 290 41 C 290 32.16 297.16 25 306 25 L 679 25 C 687.84 25 695 32.16 695 41 L 695 72 L 290 72 Z"
              fill="url(#artMainHeaderGrad)"
            />

            {/* Left Decorative Line & Dot */}
            <line x1="318" y1="48" x2="348" y2="48" stroke="#00d2d4" strokeWidth="2" strokeLinecap="round" />
            <circle cx="355" cy="48" r="2.5" fill="#00d2d4" />

            {/* Header Title */}
            <text
              x="492"
              y="54"
              fill="#ffffff"
              fontSize="20"
              fontWeight="800"
              textAnchor="middle"
              fontFamily="sans-serif"
              letterSpacing="0.02em"
            >
              Regression testing
            </text>

            {/* Right Decorative Dot & Line */}
            <circle cx="630" cy="48" r="2.5" fill="#00d2d4" />
            <line x1="637" y1="48" x2="667" y2="48" stroke="#00d2d4" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* "Before" Tab & Screen */}
          <g transform="translate(310, 82)">
            <rect width="175" height="25" rx="5" fill="#0b2444" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />
            <text x="87" y="17" fill="#ffffff" fontSize="13" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">
              Before
            </text>

            {/* Editor Screen (Dark) */}
            <rect y="30" width="175" height="135" rx="7" fill="#020814" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />

            {/* Terminal Window Dots */}
            <circle cx="12" cy="40" r="2.5" fill="#ef4444" />
            <circle cx="20" cy="40" r="2.5" fill="#eab308" />
            <circle cx="28" cy="40" r="2.5" fill="#10b981" />

            {/* Mock Code Lines */}
            <g strokeLinecap="round" opacity="0.9">
              <line x1="12" y1="52" x2="70" y2="52" stroke="#38bdf8" strokeWidth="3" />
              <line x1="75" y1="52" x2="110" y2="52" stroke="#94a3b8" strokeWidth="3" />

              <line x1="18" y1="64" x2="55" y2="64" stroke="#10b981" strokeWidth="3" />
              <line x1="60" y1="64" x2="135" y2="64" stroke="#e2e8f0" strokeWidth="3" />

              <line x1="18" y1="76" x2="85" y2="76" stroke="#f59e0b" strokeWidth="3" />
              <line x1="90" y1="76" x2="145" y2="76" stroke="#94a3b8" strokeWidth="3" />

              {/* Bug/error code region */}
              <line x1="18" y1="88" x2="105" y2="88" stroke="#10b981" strokeWidth="3" />
              <line x1="18" y1="100" x2="65" y2="100" stroke="#38bdf8" strokeWidth="3" />
              <line x1="70" y1="100" x2="120" y2="100" stroke="#ef4444" strokeWidth="3" />

              <line x1="12" y1="112" x2="50" y2="112" stroke="#38bdf8" strokeWidth="3" />
              <line x1="55" y1="112" x2="90" y2="112" stroke="#94a3b8" strokeWidth="3" />

              <line x1="18" y1="124" x2="80" y2="124" stroke="#10b981" strokeWidth="3" />
              <line x1="85" y1="124" x2="130" y2="124" stroke="#38bdf8" strokeWidth="3" />

              <line x1="12" y1="136" x2="40" y2="136" stroke="#94a3b8" strokeWidth="3" />
            </g>
          </g>

          {/* "After" Tab & Screen */}
          <g transform="translate(500, 82)">
            <rect width="175" height="25" rx="5" fill="#0b2444" stroke="rgba(16, 185, 129, 0.35)" strokeWidth="1" />
            <text x="87" y="17" fill="#ffffff" fontSize="13" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">
              After
            </text>

            {/* Editor Screen (Dark) */}
            <rect y="30" width="175" height="135" rx="7" fill="#020814" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />

            {/* Terminal Window Dots */}
            <circle cx="12" cy="40" r="2.5" fill="#ef4444" />
            <circle cx="20" cy="40" r="2.5" fill="#eab308" />
            <circle cx="28" cy="40" r="2.5" fill="#10b981" />

            {/* Mock Code Lines */}
            <g strokeLinecap="round" opacity="0.9">
              <line x1="12" y1="52" x2="70" y2="52" stroke="#38bdf8" strokeWidth="3" />
              <line x1="75" y1="52" x2="110" y2="52" stroke="#94a3b8" strokeWidth="3" />

              <line x1="18" y1="64" x2="55" y2="64" stroke="#10b981" strokeWidth="3" />
              <line x1="60" y1="64" x2="140" y2="64" stroke="#e2e8f0" strokeWidth="3" />

              <line x1="18" y1="76" x2="95" y2="76" stroke="#10b981" strokeWidth="3" />
              <line x1="100" y1="76" x2="150" y2="76" stroke="#38bdf8" strokeWidth="3" />

              {/* Resolved code region (Green) */}
              <line x1="18" y1="88" x2="115" y2="88" stroke="#10b981" strokeWidth="3" />
              <line x1="18" y1="100" x2="75" y2="100" stroke="#38bdf8" strokeWidth="3" />
              <line x1="80" y1="100" x2="135" y2="100" stroke="#10b981" strokeWidth="3" />

              <line x1="12" y1="112" x2="50" y2="112" stroke="#38bdf8" strokeWidth="3" />
              <line x1="55" y1="112" x2="95" y2="112" stroke="#94a3b8" strokeWidth="3" />

              <line x1="18" y1="124" x2="90" y2="124" stroke="#10b981" strokeWidth="3" />
              <line x1="95" y1="124" x2="145" y2="124" stroke="#38bdf8" strokeWidth="3" />

              <line x1="12" y1="136" x2="40" y2="136" stroke="#94a3b8" strokeWidth="3" />
            </g>
          </g>

          {/* ==========================================
              OVERLAPPING MAGNIFYING GLASS & BUG
          ========================================== */}
          <g transform="translate(492, 178)" filter="url(#artLensGlow)">
            {/* Handle angled at 45 deg down-right */}
            <path
              d="M 32 32 L 64 68 C 66 70 70 70 72 68 L 76 64 C 78 62 78 58 76 56 L 44 20 Z"
              fill="#06162d"
              stroke="#00d2d4"
              strokeWidth="2"
            />
            {/* Grip stripes */}
            <line x1="56" y1="58" x2="68" y2="46" stroke="#00d2d4" strokeWidth="2" opacity="0.8" />
            <line x1="62" y1="64" x2="74" y2="52" stroke="#00d2d4" strokeWidth="2" opacity="0.8" />

            {/* Lens Outer Bezel in Deep Dark Blue */}
            <circle cx="0" cy="0" r="48" fill="#040e1e" stroke="#00d2d4" strokeWidth="6" />
            {/* Lens Inner Ring Highlight */}
            <circle cx="0" cy="0" r="44" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.8" />

            {/* Glass Lens (Translucent Dark Blue Reflection) */}
            <circle cx="0" cy="0" r="42" fill="url(#artLensReflect)" />

            {/* Crosshair Reticle Lines inside lens */}
            <line x1="-38" y1="0" x2="-22" y2="0" stroke="#00d2d4" strokeWidth="1.8" />
            <line x1="22" y1="0" x2="38" y2="0" stroke="#00d2d4" strokeWidth="1.8" />
            <line x1="0" y1="-38" x2="0" y2="-22" stroke="#00d2d4" strokeWidth="1.8" />
            <line x1="0" y1="22" x2="0" y2="38" stroke="#00d2d4" strokeWidth="1.8" />

            {/* Detailed Bug / Defect Icon with Glowing Features */}
            <g transform="translate(0, 0)">
              {/* Antennae */}
              <path d="M -5 -16 Q -10 -24 -15 -21" stroke="#38bdf8" strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M 5 -16 Q 10 -24 15 -21" stroke="#38bdf8" strokeWidth="2" fill="none" strokeLinecap="round" />
              <circle cx="-15" cy="-21" r="2" fill="#ef4444" />
              <circle cx="15" cy="-21" r="2" fill="#ef4444" />

              {/* Bug Legs */}
              <path d="M -12 -8 L -24 -12 L -28 -7" stroke="#38bdf8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M -15 0 L -27 0 L -31 6" stroke="#38bdf8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M -12 8 L -24 12 L -27 19" stroke="#38bdf8" strokeWidth="2.5" fill="none" strokeLinecap="round" />

              <path d="M 12 -8 L 24 -12 L 28 -7" stroke="#38bdf8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M 15 0 L 27 0 L 31 6" stroke="#38bdf8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M 12 8 L 24 12 L 27 19" stroke="#38bdf8" strokeWidth="2.5" fill="none" strokeLinecap="round" />

              {/* Bug Head */}
              <ellipse cx="0" cy="-14" rx="8" ry="6" fill="#082244" stroke="#00d2d4" strokeWidth="1.5" />
              {/* Glowing Eyes */}
              <circle cx="-4" cy="-15" r="2" fill="#ef4444" />
              <circle cx="4" cy="-15" r="2" fill="#ef4444" />

              {/* Bug Main Body */}
              <ellipse cx="0" cy="2" rx="14" ry="17" fill="#061c38" stroke="#00d2d4" strokeWidth="2" />

              {/* Shell division lines */}
              <line x1="0" y1="-8" x2="0" y2="18" stroke="#00d2d4" strokeWidth="2" />
              <path d="M -13 0 Q 0 4 13 0" stroke="#00d2d4" strokeWidth="1.5" fill="none" />
              <path d="M -12 8 Q 0 12 12 8" stroke="#00d2d4" strokeWidth="1.5" fill="none" />
            </g>
          </g>

          {/* Bottom "Compare Results" Bar with Glowing Arrows */}
          <g transform="translate(492, 280)">
            <polygon points="-95,0 -78,-7 -78,7" fill="#00d2d4" />
            <text x="0" y="5" fill="#38bdf8" fontSize="15" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
              Compare results
            </text>
            <polygon points="95,0 78,-7 78,7" fill="#00d2d4" />
          </g>
        </g>

        {/* =========================================================================
            CARD 5: TOP-RIGHT "BUG REPORT"
        ========================================================================= */}
        <g filter="url(#artDarkCardShadow)">
          <rect x="740" y="25" width="235" height="135" rx="16" fill="#06162d" stroke="rgba(239, 68, 68, 0.35)" strokeWidth="1.5" />

          {/* Red Bug Report Badge */}
          <g transform="translate(760, 48)">
            <rect x="-1" y="-12" width="24" height="24" rx="6" fill="#dc2626" />
            <circle cx="11" cy="-4" r="2" fill="#ffffff" />
            <path d="M 11 -1 L 11 6" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
            <text x="32" y="5" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="sans-serif">
              Bug report
            </text>
          </g>

          {/* Issues Found */}
          <text x="760" y="86" fill="#cbd5e1" fontSize="13.5" fontWeight="700" fontFamily="sans-serif">
            Issues found:
          </text>

          {/* Item 1: UI Error */}
          <g transform="translate(765, 107)">
            <circle cx="6" cy="-4" r="3.5" fill="none" stroke="#00d2d4" strokeWidth="2" />
            <text x="18" y="0" fill="#38bdf8" fontSize="13" fontWeight="600" fontFamily="sans-serif">
              UI error
            </text>
          </g>

          {/* Item 2: Logic Failure */}
          <g transform="translate(765, 131)">
            <circle cx="6" cy="-4" r="3.5" fill="none" stroke="#00d2d4" strokeWidth="2" />
            <text x="18" y="0" fill="#38bdf8" fontSize="13" fontWeight="600" fontFamily="sans-serif">
              Logic failure
            </text>
          </g>
        </g>

        {/* =========================================================================
            CARD 6: MIDDLE-RIGHT "PASS / FAIL"
        ========================================================================= */}
        <g filter="url(#artDarkCardShadow)">
          <rect x="725" y="180" width="250" height="115" rx="16" fill="#06162d" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.5" />

          {/* PASS SIDE */}
          <g transform="translate(740, 195)">
            <rect width="105" height="28" rx="7" fill="#10b981" />
            <text x="42" y="19" fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
              Pass
            </text>
            <circle cx="78" cy="14" r="7" fill="#ffffff" />
            <path d="M 75 14 L 77.5 16.5 L 81.5 11.5" stroke="#10b981" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />

            <text x="52" y="62" fill="#22c55e" fontSize="30" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
              85%
            </text>
            <line x1="5" y1="72" x2="100" y2="72" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* FAIL SIDE */}
          <g transform="translate(855, 195)">
            <rect width="105" height="28" rx="7" fill="#0f2445" stroke="rgba(239, 68, 68, 0.4)" strokeWidth="1" />
            <text x="52" y="19" fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
              Fail
            </text>

            <text x="52" y="62" fill="#ef4444" fontSize="30" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
              15%
            </text>
            <line x1="5" y1="72" x2="100" y2="72" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>

        {/* =========================================================================
            CARD 7: BOTTOM-CENTER "CONTINUOUS INTEGRATION" (Animated Sync)
        ========================================================================= */}
        <g filter="url(#artDarkCardShadow)">
          <rect x="360" y="380" width="265" height="175" rx="16" fill="#06162d" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.5" />

          {/* Top Icons Capsule Strip */}
          <g transform="translate(378, 395)">
            <rect width="228" height="42" rx="10" fill="#030c18" stroke="rgba(0, 210, 212, 0.2)" strokeWidth="1" />

            {/* Cloud */}
            <g transform="translate(32, 21)">
              <path
                d="M -14 3 C -17 3 -19 0.5 -19 -2 C -19 -5 -16.5 -7.5 -13.5 -7.5 C -13 -12 -8 -15 -3 -15 C 3 -15 7 -11.5 7.5 -7 C 11 -7 14 -4 14 -0.5 C 14 3 11 3 8 3 Z"
                fill="#00d2d4"
              />
              <path d="M -3 -4 L -3 6 M -6 3 L -3 6 L 0 3" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </g>

            {/* Sync */}
            <g transform="translate(114, 21)">
              <circle cx="0" cy="0" r="14" fill="#0284c7" />
              <path
                d="M -6 -4 A 8 8 0 0 1 6 -4 L 6 -1 M 6 -4 L 2 -4"
                stroke="#ffffff"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 6 4 A 8 8 0 0 1 -6 4 L -6 1 M -6 4 L -2 4"
                stroke="#ffffff"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Browser */}
            <g transform="translate(186, 21)">
              <rect x="-16" y="-10" width="32" height="20" rx="3" fill="#0e2a4a" stroke="#00d2d4" strokeWidth="1.2" />
              <rect x="-14" y="-8" width="28" height="4" fill="#00d2d4" opacity="0.6" />
              <rect x="-12" y="-1" width="16" height="3" fill="#ffffff" opacity="0.9" />
              <rect x="-12" y="4" width="24" height="2.5" fill="#ffffff" opacity="0.6" />
            </g>
          </g>

          {/* Continuous Integration Label */}
          <text x="492" y="458" fill="#ffffff" fontSize="15" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
            Continuous integration
          </text>

          {/* Step Flow Pipeline */}
          <g transform="translate(385, 475)">
            {/* Step 1: Code */}
            <rect width="54" height="52" rx="7" fill="#081e3a" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />
            <line x1="12" y1="18" x2="38" y2="18" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="12" y1="26" x2="42" y2="26" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="12" y1="34" x2="32" y2="34" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />

            {/* Arrow 1 */}
            <path d="M 60 26 L 73 26" stroke="#00d2d4" strokeWidth="2" markerEnd="url(#artFlowArrow)" />

            {/* Step 2: Build / Sync Engine (Animated!) */}
            <g transform="translate(80, 0)">
              <rect width="54" height="52" rx="7" fill="#0284c7" stroke="#00d2d4" strokeWidth="1.2" />
              <g className="art-sync-spin">
                <circle cx="27" cy="26" r="14" fill="#ffffff" />
                <circle cx="27" cy="26" r="6" fill="#0284c7" />
                <circle cx="27" cy="16" r="2.5" fill="#10b981" />
              </g>
            </g>

            {/* Arrow 2 */}
            <path d="M 140 26 L 153 26" stroke="#00d2d4" strokeWidth="2" markerEnd="url(#artFlowArrow)" />

            {/* Step 3: Artifacts */}
            <g transform="translate(160, 0)">
              <rect width="54" height="52" rx="7" fill="#081e3a" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="1" />
              <line x1="12" y1="18" x2="36" y2="18" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="12" y1="26" x2="42" y2="26" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="12" y1="34" x2="38" y2="34" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </g>
        </g>

        {/* =========================================================================
            CARD 8: BOTTOM-RIGHT "TEST REPORTS"
        ========================================================================= */}
        <g filter="url(#artDarkCardShadow)">
          <rect x="650" y="335" width="325" height="220" rx="16" fill="#06162d" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.5" />

          <text x="675" y="365" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="sans-serif">
            Test reports
          </text>

          {/* Donut Chart */}
          <g transform="translate(735, 445)">
            <path d="M 0 0 L 0 -45 A 45 45 0 0 1 42 -14 Z" fill="#10b981" />
            <path d="M 0 0 L 42 -14 A 45 45 0 0 1 20 40 Z" fill="#00d2d4" />
            <path d="M 0 0 L 20 40 A 45 45 0 0 1 -28 35 Z" fill="#ef4444" />
            <path d="M 0 0 L -28 35 A 45 45 0 0 1 -44 -10 Z" fill="#38bdf8" />
            <path d="M 0 0 L -44 -10 A 45 45 0 0 1 0 -45 Z" fill="#0b2444" />
            <circle cx="0" cy="0" r="16" fill="#06162d" />
          </g>

          {/* Vertical Bar Chart */}
          <g transform="translate(798, 410)">
            <line x1="0" y1="65" x2="52" y2="65" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1.5" />
            <rect x="6" y="28" width="8" height="37" rx="2" fill="#0284c7" />
            <rect x="18" y="12" width="8" height="53" rx="2" fill="#00d2d4" />
            <rect x="30" y="38" width="8" height="27" rx="2" fill="#0b2444" />
            <rect x="42" y="20" width="8" height="45" rx="2" fill="#10b981" />
          </g>

          {/* Document Sheet */}
          <g transform="translate(865, 390)">
            <path
              d="M 0 6 C 0 2.68 2.68 0 6 0 L 52 0 L 68 16 L 68 84 C 68 87.31 65.31 90 62 90 L 6 90 C 2.68 90 0 87.31 0 84 Z"
              fill="#030b18"
              stroke="rgba(0, 210, 212, 0.35)"
              strokeWidth="1.5"
            />
            <path d="M 52 0 L 52 16 L 68 16" fill="#081e3a" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1.5" />
            <rect x="8" y="12" width="36" height="5" rx="2" fill="#00d2d4" />
            <line x1="8" y1="26" x2="56" y2="26" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="8" y1="34" x2="48" y2="34" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="8" y1="42" x2="54" y2="42" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />

            <rect x="8" y="54" width="8" height="24" rx="1.5" fill="#10b981" />
            <rect x="20" y="62" width="8" height="16" rx="1.5" fill="#00d2d4" />
            <rect x="32" y="58" width="8" height="20" rx="1.5" fill="#38bdf8" />
            <rect x="44" y="68" width="8" height="10" rx="1.5" fill="#ef4444" />
          </g>
        </g>
      </svg>
    </div>
  );
};
