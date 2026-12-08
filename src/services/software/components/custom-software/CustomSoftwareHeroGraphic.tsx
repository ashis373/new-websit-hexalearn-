import React from 'react';

interface CustomSoftwareHeroGraphicProps {
  className?: string;
}

export const CustomSoftwareHeroGraphic: React.FC<CustomSoftwareHeroGraphicProps> = ({
  className = ''
}) => {
  const stages = [
    {
      num: '01',
      title: 'UI/UX design',
      subtitle: 'User journeys • Wireframes • Visual design',
      metric: 'Figma to Code',
      badge: 'DESIGN'
    },
    {
      num: '02',
      title: 'Frontend development',
      subtitle: 'Responsive web and mobile interfaces',
      metric: 'React & Next.js',
      badge: 'CLIENT'
    },
    {
      num: '03',
      title: 'Backend, APIs, & database',
      subtitle: 'Business logic • Integrations • Data',
      metric: 'REST & GraphQL',
      badge: 'SERVER'
    },
    {
      num: '04',
      title: 'Testing & Quality Assurance',
      subtitle: 'Security • Performance • Bug fixing',
      metric: 'Zero Regressions',
      badge: 'QA'
    },
    {
      num: '05',
      title: 'Cloud hosting & deployment',
      subtitle: 'Release • Monitoring • Ongoing support',
      metric: 'AWS Cloud K8s',
      badge: 'DEVOPS'
    }
  ];

  // Y centers for the 5 stage cards across 550px height:
  // Card height: 82px, gap: 14px.
  // Card Y: 42, 138, 234, 330, 426.
  // Centers: 83, 179, 275, 371, 467.
  const stageCenters = [83, 179, 275, 371, 467];

  return (
    <div
      className={`custom-software-hero-graphic-root ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '880px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        userSelect: 'none'
      }}
    >
      <style>{`
        @keyframes csSignalDash {
          0% { stroke-dashoffset: 80; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes csPulseBeacon {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.3); opacity: 1; }
        }
        @keyframes csChartWave {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        @keyframes csLiveBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
        @keyframes csDonutPulse {
          0%, 100% { stroke-width: 6; }
          50% { stroke-width: 7.5; }
        }
        .cs-signal-beam {
          stroke-dasharray: 6 12;
          animation: csSignalDash 2.0s linear infinite;
        }
        .cs-stage-card {
          cursor: default;
        }
        .cs-live-dot {
          animation: csLiveBlink 1.4s infinite ease-in-out;
        }
        .cs-chart-anim {
          animation: csChartWave 4s ease-in-out infinite;
        }
        .cs-donut-arc {
          animation: csDonutPulse 3s ease-in-out infinite;
        }

        /* Complete SVG Illustration displays responsively on all screens */
        .cs-desktop-svg {
          display: block !important;
          width: 100% !important;
          max-width: 100% !important;
          height: auto !important;
        }
        .cs-mobile-flow {
          display: none !important;
        }
        @media (max-width: 768px) {
          .custom-software-hero-graphic-root {
            width: 100% !important;
            max-width: 100% !important;
            padding: 0 !important;
            align-items: center !important;
          }
        }
      `}</style>

      {/* Main High-Precision SVG Diagram (Responsive across all screen sizes) */}
      <svg
        className="cs-desktop-svg"
        viewBox="0 0 980 550"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          maxWidth: '100%',
          height: 'auto',
          display: 'block',
          overflow: 'visible'
        }}
        role="img"
        aria-label="HexaLearn Custom Software Development Lifecycle: UI/UX Design, Frontend Development, Backend APIs & Database, Testing & Quality Assurance, Cloud Hosting & Deployment leading into Final Output ready-to-use software."
      >
        <defs>
          {/* Ambient Radial Mesh Glow */}
          <radialGradient id="csMainBackdrop" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor="#00D2D4" stopOpacity="0.14" />
            <stop offset="50%" stopColor="#3E8F2A" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
          </radialGradient>

          {/* Left Stage Cards Background */}
          <linearGradient id="csStageBg" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#02183c" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#000f28" stopOpacity="0.97" />
          </linearGradient>

          <linearGradient id="csStageBgActive" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#042a66" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#011b44" stopOpacity="0.99" />
          </linearGradient>

          {/* Right Final Output Card Background */}
          <linearGradient id="csOutputCardBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#021a42" stopOpacity="0.94" />
            <stop offset="50%" stopColor="#011232" stopOpacity="0.97" />
            <stop offset="100%" stopColor="#000d26" stopOpacity="0.99" />
          </linearGradient>

          {/* Borders */}
          <linearGradient id="csOutputBorder" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="45%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>

          {/* Signal Bus Gradient */}
          <linearGradient id="csConduitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3E8F2A" />
            <stop offset="50%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          {/* Chart Gradient Fill */}
          <linearGradient id="csChartAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00D2D4" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#00D2D4" stopOpacity="0.0" />
          </linearGradient>

          {/* Glow Filters */}
          <filter id="csGreenGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="csCyanGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="csCardDrop" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#000000" floodOpacity="0.6" />
          </filter>
        </defs>

        {/* Ambient Backdrop */}
        <rect x="0" y="0" width="980" height="550" fill="url(#csMainBackdrop)" />

        {/* ========================================================================= */}
        {/* CENTRAL CONNECTING BUS & BRANCHING CONDUITS                               */}
        {/* ========================================================================= */}
        <g id="conduit-network">
          {/* 5 Horizontal branches from card right edges (x = 366) to the vertical bus (x = 405) */}
          {stageCenters.map((cy, idx) => {
            return (
              <g key={`branch-${idx}`}>
                {/* Branch conduit */}
                <line
                  x1="366"
                  y1={cy}
                  x2="405"
                  y2={cy}
                  stroke="#67C84A"
                  strokeWidth="1.8"
                  opacity="0.8"
                />

                {/* Animated traveling laser pulse */}
                <line
                  x1="366"
                  y1={cy}
                  x2="405"
                  y2={cy}
                  stroke="#ffffff"
                  strokeWidth="2"
                  className="cs-signal-beam"
                  style={{ animationDuration: `${1.8 + idx * 0.2}s` }}
                />

                {/* Junction Node on vertical bus */}
                <circle
                  cx="405"
                  cy={cy}
                  r="3.5"
                  fill="#67C84A"
                  filter="url(#csGreenGlow)"
                />
              </g>
            );
          })}

          {/* Vertical Bus Spine connecting all 5 branch junctions */}
          <line
            x1="405"
            y1="83"
            x2="405"
            y2="467"
            stroke="url(#csConduitGrad)"
            strokeWidth="2.4"
          />
          <line
            x1="405"
            y1="83"
            x2="405"
            y2="467"
            stroke="#ffffff"
            strokeWidth="1.2"
            className="cs-signal-beam"
          />

          {/* Central Main Feeder Conduit into Final Output (y = 275) */}
          <line
            x1="405"
            y1="275"
            x2="430"
            y2="275"
            stroke="#00D2D4"
            strokeWidth="3.2"
            filter="url(#csCyanGlow)"
          />
          <line
            x1="405"
            y1="275"
            x2="430"
            y2="275"
            stroke="#ffffff"
            strokeWidth="1.6"
          />

          {/* Terminal Input Port Diamond into Right Card */}
          <polygon
            points="424,275 430,269 436,275 430,281"
            fill="#00D2D4"
            stroke="#ffffff"
            strokeWidth="1.2"
            filter="url(#csCyanGlow)"
          />
        </g>

        {/* ========================================================================= */}
        {/* LEFT COLUMN: 5 SOFTWARE DEVELOPMENT LIFECYCLE STAGE CARDS                 */}
        {/* ========================================================================= */}
        {stages.map((stage, idx) => {
          const y = 42 + idx * 96;
          const cy = stageCenters[idx];

          return (
            <g
              key={stage.num}
              className="cs-stage-card"
              aria-label={`${stage.title} development phase`}
            >
              {/* Card Container */}
              <rect
                x="16"
                y={y}
                width="350"
                height="82"
                rx="14"
                fill="url(#csStageBg)"
                stroke="rgba(73, 164, 41, 0.45)"
                strokeWidth="1.3"
                filter="url(#csCardDrop)"
              />

              {/* Specular Top Edge */}
              <path
                d={`M 30 ${y + 1.5} L 352 ${y + 1.5}`}
                stroke="rgba(255, 255, 255, 0.22)"
                strokeWidth="1"
                strokeLinecap="round"
              />

              {/* Number Badge (Single Clean Graphic: Circle 01 - 05) */}
              <circle
                cx="50"
                cy={cy}
                r="18"
                fill="rgba(62, 143, 42, 0.22)"
                stroke="#67C84A"
                strokeWidth="1.8"
              />
              <text
                x="50"
                y={cy + 5}
                fill="#67C84A"
                fontSize="13.5"
                fontWeight="800"
                textAnchor="middle"
                fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
              >
                {stage.num}
              </text>

              {/* Title & Subtitle (High Contrast, Crisp & Easily Readable) */}
              <text
                x="82"
                y={cy - 5}
                fill="#ffffff"
                fontSize="15"
                fontWeight="800"
                letterSpacing="-0.015em"
                fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
              >
                {stage.title}
              </text>
              <text
                x="82"
                y={cy + 16}
                fill="#cbd5e1"
                fontSize="12.5"
                fontWeight="500"
                fontFamily="var(--font-sans, 'Inter', sans-serif)"
              >
                {stage.subtitle}
              </text>

              {/* Right Output Connector Port */}
              <circle
                cx="366"
                cy={cy}
                r="3.5"
                fill="#011434"
                stroke="#67C84A"
                strokeWidth="1.5"
              />
              <circle cx="366" cy={cy} r="1.5" fill="#ffffff" />
            </g>
          );
        })}

        {/* ========================================================================= */}
        {/* RIGHT COLUMN: FINAL OUTPUT (Your software, ready to use)                  */}
        {/* ========================================================================= */}
        <g id="final-output-card">
          {/* Outer Card Enclosure */}
          <rect
            x="430"
            y="42"
            width="534"
            height="466"
            rx="18"
            fill="url(#csOutputCardBg)"
            stroke="url(#csOutputBorder)"
            strokeWidth="1.8"
            filter="url(#csCardDrop)"
          />

          {/* Top Specular Edge Highlight */}
          <path
            d="M 448 44 L 946 44"
            stroke="rgba(255, 255, 255, 0.4)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Eyebrow Label */}
          <text
            x="458"
            y="70"
            fill="#67C84A"
            fontSize="11"
            fontWeight="800"
            letterSpacing="0.08em"
          >
            FINAL OUTPUT
          </text>

          {/* Main Heading */}
          <text
            x="458"
            y="97"
            fill="#ffffff"
            fontSize="23"
            fontWeight="800"
            letterSpacing="-0.02em"
          >
            Your software, ready to use
          </text>

          {/* Subheading */}
          <text
            x="458"
            y="117"
            fill="#cbd5e1"
            fontSize="13"
            fontWeight="500"
          >
            A unified product - designed, built, tested, and deployed.
          </text>

          {/* --------------------------------------------------------------------- */}
          {/* APPLICATION / SOFTWARE DASHBOARD WINDOW                               */}
          {/* --------------------------------------------------------------------- */}
          <g id="software-dashboard-window">
            {/* Window Outer Shell */}
            <rect
              x="458"
              y="134"
              width="478"
              height="316"
              rx="12"
              fill="rgba(1, 14, 38, 0.95)"
              stroke="rgba(0, 210, 212, 0.35)"
              strokeWidth="1.2"
            />

            {/* Window Top Titlebar */}
            <line x1="458" y1="162" x2="936" y2="162" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

            {/* Window Traffic Lights */}
            <circle cx="476" cy="148" r="4.5" fill="#ef4444" />
            <circle cx="490" cy="148" r="4.5" fill="#f59e0b" />
            <circle cx="504" cy="148" r="4.5" fill="#10b981" />

            {/* Search/Address Bar Pill */}
            <rect
              x="546"
              y="141.5"
              width="240"
              height="13"
              rx="6.5"
              fill="rgba(255, 255, 255, 0.06)"
              stroke="rgba(255, 255, 255, 0.12)"
              strokeWidth="0.8"
            />

            {/* ----------------- DASHBOARD INTERIOR ----------------- */}
            {/* Left Mini Sidebar */}
            <rect
              x="472"
              y="174"
              width="105"
              height="264"
              rx="8"
              fill="rgba(2, 22, 54, 0.7)"
              stroke="rgba(255, 255, 255, 0.06)"
              strokeWidth="1"
            />

            {/* Profile Avatar & Bar */}
            <circle cx="492" cy="196" r="8" fill="#0284c7" />
            <rect x="506" y="193" width="56" height="6" rx="3" fill="#67C84A" />

            {/* Sidebar Nav Items */}
            <line x1="484" y1="218" x2="562" y2="218" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="3" strokeLinecap="round" />
            <line x1="484" y1="232" x2="548" y2="232" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="3" strokeLinecap="round" />
            <line x1="484" y1="246" x2="556" y2="246" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="3" strokeLinecap="round" />
            <line x1="484" y1="260" x2="540" y2="260" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="3" strokeLinecap="round" />

            {/* Active "Dashboard" Pill Button */}
            <rect
              x="482"
              y="388"
              width="85"
              height="26"
              rx="6"
              fill="rgba(62, 143, 42, 0.22)"
              stroke="#67C84A"
              strokeWidth="1"
            />
            <text
              x="524"
              y="404.5"
              fill="#67C84A"
              fontSize="10.5"
              fontWeight="800"
              textAnchor="middle"
            >
              Dashboard
            </text>

            {/* Main Content Area */}
            {/* Section Header: OVERVIEW */}
            <text
              x="595"
              y="188"
              fill="#cbd5e1"
              fontSize="10"
              fontWeight="800"
              letterSpacing="0.08em"
            >
              OVERVIEW
            </text>

            {/* 3 Overview Metric Cards */}
            {[0, 1, 2].map((cardIdx) => {
              const cardX = 595 + cardIdx * 110;
              return (
                <rect
                  key={cardIdx}
                  x={cardX}
                  y="198"
                  width="100"
                  height="36"
                  rx="6"
                  fill="rgba(2, 28, 68, 0.65)"
                  stroke="rgba(0, 210, 212, 0.2)"
                  strokeWidth="0.8"
                />
              );
            })}

            {/* Card 1 Metric Indicator */}
            <rect x="606" y="208" width="38" height="6" rx="3" fill="#67C84A" />
            <rect x="606" y="218" width="56" height="4" rx="2" fill="rgba(255, 255, 255, 0.2)" />

            {/* Card 2 Metric Indicator */}
            <rect x="716" y="208" width="42" height="6" rx="3" fill="#00D2D4" />
            <rect x="716" y="218" width="50" height="4" rx="2" fill="rgba(255, 255, 255, 0.2)" />

            {/* Card 3 Metric Indicator */}
            <rect x="826" y="208" width="48" height="6" rx="3" fill="#38BDF8" />
            <rect x="826" y="218" width="42" height="4" rx="2" fill="rgba(255, 255, 255, 0.2)" />

            {/* Lower Widget Row: Line Chart + Circular Progress Gauge */}
            {/* Line Chart Widget Box */}
            <rect
              x="595"
              y="248"
              width="212"
              height="188"
              rx="8"
              fill="rgba(2, 24, 60, 0.65)"
              stroke="rgba(0, 210, 212, 0.2)"
              strokeWidth="0.8"
            />

            {/* Subtle Chart Grid Lines */}
            <line x1="605" y1="280" x2="797" y2="280" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="0.8" strokeDasharray="3 3" />
            <line x1="605" y1="315" x2="797" y2="315" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="0.8" strokeDasharray="3 3" />
            <line x1="605" y1="350" x2="797" y2="350" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="0.8" strokeDasharray="3 3" />
            <line x1="605" y1="385" x2="797" y2="385" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="0.8" strokeDasharray="3 3" />

            {/* Animated Glowing Area Chart */}
            <g className="cs-chart-anim">
              {/* Shaded Area Fill */}
              <polygon
                points="605,418 625,396 650,372 675,386 705,332 735,350 765,290 795,304 795,418"
                fill="url(#csChartAreaGrad)"
              />
              {/* Glowing Line Stroke */}
              <path
                d="M 605 418 L 625 396 L 650 372 L 675 386 L 705 332 L 735 350 L 765 290 L 795 304"
                fill="none"
                stroke="#00D2D4"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#csCyanGlow)"
              />
              {/* Peak Indicator Dot */}
              <circle cx="765" cy="290" r="4" fill="#67C84A" stroke="#ffffff" strokeWidth="1.5" />
            </g>

            {/* Circular Gauge / Donut Widget Box */}
            <rect
              x="817"
              y="248"
              width="106"
              height="188"
              rx="8"
              fill="rgba(2, 24, 60, 0.65)"
              stroke="rgba(103, 200, 74, 0.2)"
              strokeWidth="0.8"
            />

            {/* Circular Progress Donut Gauge */}
            <g transform="translate(870, 335)">
              {/* Background Track */}
              <circle cx="0" cy="0" r="34" fill="none" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="7.5" />
              {/* Active Green Arc */}
              <circle
                className="cs-donut-arc"
                cx="0"
                cy="0"
                r="34"
                fill="none"
                stroke="#67C84A"
                strokeWidth="7.5"
                strokeDasharray="160 55"
                strokeDashoffset="10"
                strokeLinecap="round"
                transform="rotate(-90)"
                filter="url(#csGreenGlow)"
              />
              {/* Center Dot */}
              <circle cx="0" cy="0" r="4" fill="#00D2D4" />
              {/* Gauge Subtext Label */}
              <text x="0" y="54" fill="#e2e8f0" fontSize="9.5" fontWeight="700" textAnchor="middle" letterSpacing="0.06em">
                SLA 99.9%
              </text>
            </g>
          </g>

          {/* --------------------------------------------------------------------- */}
          {/* BOTTOM STATUS STRIP: Deployed • Secure • Scalable • ✓ LIVE            */}
          {/* --------------------------------------------------------------------- */}
          <g id="bottom-status-strip">
            {/* Status 1: Deployed */}
            <circle cx="468" cy="478" r="4" fill="#10B981" className="cs-live-dot" />
            <text x="480" y="482" fill="#ffffff" fontSize="12" fontWeight="700">
              Deployed
            </text>

            {/* Status 2: Secure */}
            <circle cx="580" cy="478" r="4" fill="#10B981" className="cs-live-dot" />
            <text x="592" y="482" fill="#ffffff" fontSize="12" fontWeight="700">
              Secure
            </text>

            {/* Status 3: Scalable */}
            <circle cx="682" cy="478" r="4" fill="#10B981" className="cs-live-dot" />
            <text x="694" y="482" fill="#ffffff" fontSize="12" fontWeight="700">
              Scalable
            </text>

            {/* Status 4: LIVE Indicator on Far Right */}
            <g transform="translate(934, 482)">
              <text x="0" y="0" fill="#67C84A" fontSize="13" fontWeight="900" textAnchor="end" letterSpacing="0.04em">
                ✓ LIVE
              </text>
            </g>
          </g>
        </g>
      </svg>

      {/* Mobile Responsive Layout (Screens <= 768px) - Zero Horizontal Scrolling */}
      <div className="cs-mobile-flow">
        {/* Engineering Lifecycle Header */}
        <div
          style={{
            backgroundColor: '#02183c',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '1.25rem',
            boxShadow: '0 12px 30px rgba(0, 10, 30, 0.4)'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1rem',
              paddingBottom: '0.75rem',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
            }}
          >
            <div
              style={{
                fontSize: '0.74rem',
                fontWeight: 800,
                letterSpacing: '0.08em',
                color: '#67C84A',
                textTransform: 'uppercase'
              }}
            >
              LIFECYCLE PIPELINE
            </div>
            <div
              style={{
                fontSize: '0.72rem',
                color: '#00D2D4',
                fontWeight: 700
              }}
            >
              5 Disciplines
            </div>
          </div>

          {/* Vertical Steps */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {stages.map((stg, sIdx) => (
              <div
                key={sIdx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.06)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      color: '#67C84A',
                      fontFamily: 'inherit'
                    }}
                  >
                    {stg.num}
                  </span>
                  <div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#ffffff' }}>
                      {stg.title}
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
                      {stg.subtitle}
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    padding: '0.2rem 0.45rem',
                    borderRadius: '4px',
                    backgroundColor: 'rgba(0, 210, 212, 0.12)',
                    color: '#00D2D4',
                    border: '1px solid rgba(0, 210, 212, 0.25)',
                    flexShrink: 0
                  }}
                >
                  {stg.badge}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Connecting Pipeline Beam */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            color: '#67C84A',
            fontSize: '0.78rem',
            fontWeight: 700
          }}
        >
          <span style={{ width: '2px', height: '14px', backgroundColor: '#67C84A' }} />
          <span>Continuous Integration &amp; Deployment</span>
          <span style={{ width: '2px', height: '14px', backgroundColor: '#67C84A' }} />
        </div>

        {/* HexaLearn Software Engine Output Card */}
        <div
          style={{
            backgroundColor: '#021a42',
            borderRadius: '16px',
            border: '1px solid rgba(103, 200, 74, 0.4)',
            padding: '1.25rem',
            boxShadow: '0 16px 36px rgba(0, 10, 30, 0.55)'
          }}
        >
          {/* Card Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1rem',
              paddingBottom: '0.75rem',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#67C84A', boxShadow: '0 0 10px #67C84A' }} />
              <span style={{ fontSize: '0.88rem', fontWeight: 800, color: '#ffffff' }}>
                HexaLearn Software Engine
              </span>
            </div>
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                color: '#67C84A',
                backgroundColor: 'rgba(62, 143, 42, 0.2)',
                padding: '0.2rem 0.55rem',
                borderRadius: '9999px',
                border: '1px solid rgba(62, 143, 42, 0.4)'
              }}
            >
              ✓ LIVE
            </span>
          </div>

          {/* Metrics Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginBottom: '1rem' }}>
            <div
              style={{
                padding: '0.65rem 0.5rem',
                borderRadius: '8px',
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                textAlign: 'center',
                border: '1px solid rgba(255, 255, 255, 0.06)'
              }}
            >
              <div style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 600 }}>EFFICIENCY</div>
              <div style={{ fontSize: '0.98rem', fontWeight: 800, color: '#67C84A', marginTop: '2px' }}>+42%</div>
            </div>
            <div
              style={{
                padding: '0.65rem 0.5rem',
                borderRadius: '8px',
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                textAlign: 'center',
                border: '1px solid rgba(255, 255, 255, 0.06)'
              }}
            >
              <div style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 600 }}>UPTIME SLA</div>
              <div style={{ fontSize: '0.98rem', fontWeight: 800, color: '#00D2D4', marginTop: '2px' }}>99.9%</div>
            </div>
            <div
              style={{
                padding: '0.65rem 0.5rem',
                borderRadius: '8px',
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                textAlign: 'center',
                border: '1px solid rgba(255, 255, 255, 0.06)'
              }}
            >
              <div style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 600 }}>REGRESSIONS</div>
              <div style={{ fontSize: '0.98rem', fontWeight: 800, color: '#38BDF8', marginTop: '2px' }}>0</div>
            </div>
          </div>

          {/* Mini Wave Chart */}
          <div
            style={{
              backgroundColor: 'rgba(0, 10, 30, 0.55)',
              borderRadius: '8px',
              padding: '0.75rem',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              marginBottom: '0.75rem'
            }}
          >
            <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600, marginBottom: '6px' }}>
              REAL-TIME THROUGHPUT TELEMETRY
            </div>
            <svg viewBox="0 0 300 50" style={{ width: '100%', height: '38px', display: 'block' }}>
              <defs>
                <linearGradient id="mobCsWaveGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00D2D4" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#00D2D4" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon points="0,45 30,35 70,38 120,20 180,24 230,10 270,14 300,6 300,50 0,50" fill="url(#mobCsWaveGrad)" />
              <path d="M0,45 L30,35 L70,38 L120,20 L180,24 L230,10 L270,14 L300,6" fill="none" stroke="#00D2D4" strokeWidth="2" />
              <circle cx="300" cy="6" r="3" fill="#67C84A" />
            </svg>
          </div>

          {/* Bottom Status Checklist */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.74rem',
              color: '#cbd5e1',
              fontWeight: 600,
              paddingTop: '0.25rem'
            }}
          >
            <span>✓ Deployed</span>
            <span>✓ Secure</span>
            <span>✓ Scalable</span>
            <span style={{ color: '#67C84A', fontWeight: 700 }}>Production Ready</span>
          </div>
        </div>
      </div>
    </div>
  );
};
