import React from 'react';

export const AwsHeroGraphic: React.FC = () => {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '760px',
        margin: '0 auto',
        backgroundColor: 'rgba(7, 16, 34, 0.85)',
        borderRadius: '20px',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow: '0 25px 60px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(16px)',
        overflow: 'hidden'
      }}
    >
      <style>{`
        .aws-stage-node {
          transition: transform 0.2s ease, filter 0.2s ease;
        }
        .aws-stage-node:hover {
          filter: drop-shadow(0 0 12px rgba(103, 200, 74, 0.5));
        }
      `}</style>

      {/* Sleek Terminal Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0.85rem 1.25rem',
          backgroundColor: 'rgba(15, 23, 42, 0.95)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#f59e0b' }} />
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981' }} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.2rem 0.65rem',
              borderRadius: '9999px',
              backgroundColor: 'rgba(16, 185, 129, 0.12)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              fontSize: '0.72rem',
              fontWeight: 700,
              color: '#34d399',
              letterSpacing: '0.04em'
            }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }} />
            99.99% MULTI-AZ HEALTHY
          </div>
        </div>
      </div>

      {/* SVG Canvas - Tightened to 800x500 */}
      <div style={{ position: 'relative', width: '100%', padding: '0.75rem 0.75rem 1.25rem' }}>
        <svg
          viewBox="0 0 800 500"
          style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
          fill="none"
        >
          <defs>
            {/* Ambient Background Glows */}
            <radialGradient id="devGlow" cx="275" cy="375" r="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3E8F2A" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#3E8F2A" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="opsGlow" cx="525" cy="375" r="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="awsCenterGlow" cx="400" cy="225" r="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.2" />
              <stop offset="60%" stopColor="#38BDF8" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="apexFlaskGlow" cx="400" cy="90" r="75" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#67C84A" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#67C84A" stopOpacity="0" />
            </radialGradient>

            {/* Arch Conduit Linear Gradient */}
            <linearGradient id="archGrad" x1="115" y1="245" x2="685" y2="245" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3E8F2A" />
              <stop offset="25%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#67C84A" />
              <stop offset="75%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>

            {/* Dev Ribbon Gradient (Left Loop) */}
            <linearGradient id="devRibbonGrad" x1="200" y1="300" x2="350" y2="450" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#002b45" />
              <stop offset="50%" stopColor="#0b3823" />
              <stop offset="100%" stopColor="#1e5e3a" />
            </linearGradient>

            {/* Ops Ribbon Gradient (Right Loop) */}
            <linearGradient id="opsRibbonGrad" x1="450" y1="300" x2="600" y2="450" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#b45309" />
              <stop offset="40%" stopColor="#d97706" />
              <stop offset="80%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>

            {/* Center Handover Gradient */}
            <linearGradient id="crossoverGrad" x1="320" y1="435" x2="480" y2="315" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1e5e3a" />
              <stop offset="50%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>

            {/* Drop Shadows */}
            <filter id="badgeShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.6" />
            </filter>

            <filter id="neonLimeGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="neonAmberGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Exact Centered Continuous Infinity Midline Path */}
            <path
              id="infinityMidlineMotion"
              d="M 320 315 A 75 75 0 1 0 320 435 L 480 315 A 75 75 0 1 1 480 435 Z"
            />

            {/* Upper Arch Conduit Path connecting Node 1 to Node 5 directly */}
            <path
              id="upperArchMotion"
              d="M 115 245 A 320 285 0 0 1 685 245"
            />
          </defs>

          {/* Ambient Lighting Circles */}
          <circle cx="275" cy="375" r="130" fill="url(#devGlow)" pointerEvents="none" />
          <circle cx="525" cy="375" r="130" fill="url(#opsGlow)" pointerEvents="none" />
          <circle cx="400" cy="225" r="110" fill="url(#awsCenterGlow)" pointerEvents="none" />
          <circle cx="400" cy="90" r="70" fill="url(#apexFlaskGlow)" pointerEvents="none" />

          {/* Subtle Grid Lines in Background */}
          <g opacity="0.12" stroke="#334155" strokeWidth="1">
            <line x1="100" y1="180" x2="700" y2="180" strokeDasharray="4 8" />
            <line x1="100" y1="375" x2="700" y2="375" strokeDasharray="4 8" />
            <line x1="400" y1="60" x2="400" y2="480" strokeDasharray="4 8" />
          </g>

          {/* ============================================================== */}
          {/* SECTION 1: UPPER ARCH CONDUIT & 5 MILESTONE BADGES            */}
          {/* ============================================================== */}

          {/* Arch Under-Glow & Main Conduit (Clean start/end at Node 1 & 5) */}
          <path
            d="M 115 245 A 320 285 0 0 1 685 245"
            stroke="url(#archGrad)"
            strokeWidth="10"
            strokeOpacity="0.12"
            fill="none"
          />
          <path
            d="M 115 245 A 320 285 0 0 1 685 245"
            stroke="url(#archGrad)"
            strokeWidth="3"
            strokeDasharray="6 4"
            fill="none"
          />

          {/* Conduit Animated Gliding Particles */}
          <circle r="4.5" fill="#67C84A" filter="url(#neonLimeGlow)">
            <animateMotion dur="5s" repeatCount="indefinite">
              <mpath href="#upperArchMotion" />
            </animateMotion>
          </circle>
          <circle r="4" fill="#FBBF24" filter="url(#neonAmberGlow)">
            <animateMotion dur="5s" begin="2.5s" repeatCount="indefinite">
              <mpath href="#upperArchMotion" />
            </animateMotion>
          </circle>

          {/* ---------------- NODE 1: Agile Planning (x: 115, y: 245) ---------------- */}
          <g
            className="aws-stage-node"
            transform="translate(115, 245)"
            style={{ cursor: 'pointer' }}
          >
            {/* Outer Ring & Badge */}
            <circle r="34" fill="#081824" stroke="rgba(103, 200, 74, 0.4)" strokeWidth="2.5" filter="url(#badgeShadow)" />
            <circle r="27" fill="#0a211b" stroke="#3E8F2A" strokeWidth="1.5" />
            {/* Kanban Board Icon */}
            <g transform="translate(-13, -13)">
              <rect x="0" y="0" width="26" height="26" rx="4" fill="#13362a" stroke="#67C84A" strokeWidth="1.5" />
              <rect x="3.5" y="4.5" width="4.5" height="11" rx="1.5" fill="#38BDF8" />
              <rect x="10.5" y="4.5" width="4.5" height="16" rx="1.5" fill="#67C84A" />
              <rect x="17.5" y="4.5" width="4.5" height="8" rx="1.5" fill="#FBBF24" />
              {/* Checkmark circle badge */}
              <circle cx="19.5" cy="19.5" r="5.5" fill="#10B981" />
              <path d="M 17 19.5 L 18.8 21.2 L 22 18" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </g>
            {/* Clear Opaque Badge Pill Underneath - ZERO Line Overlap */}
            <rect x="-48" y="40" width="96" height="22" rx="11" fill="#081824" stroke="rgba(103, 200, 74, 0.5)" strokeWidth="1" />
            <text x="0" y="55" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
              Agile epics
            </text>
          </g>

          {/* ---------------- NODE 2: Packaging Containers (x: 235, y: 131) ---------------- */}
          <g
            className="aws-stage-node"
            transform="translate(235, 131)"
            style={{ cursor: 'pointer' }}
          >
            <circle r="34" fill="#081824" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="2.5" filter="url(#badgeShadow)" />
            <circle r="27" fill="#0c2338" stroke="#38BDF8" strokeWidth="1.5" />
            {/* Isometric Stacked Cubes / Containers Icon */}
            <g transform="translate(-12, -12)">
              <path d="M 2 13 L 10 8.5 L 10 18 L 2 22.5 Z" fill="#0284c7" />
              <path d="M 10 8.5 L 18 13 L 18 22.5 L 10 18 Z" fill="#0369a1" />
              <path d="M 2 13 L 10 8.5 L 18 13 L 10 17.5 Z" fill="#38bdf8" />
              <path d="M 7 4.5 L 15 0 L 15 9.5 L 7 14 Z" fill="#38bdf8" />
              <path d="M 15 0 L 23 4.5 L 23 14 L 15 9.5 Z" fill="#0284c7" />
              <path d="M 7 4.5 L 15 0 L 23 4.5 L 15 9 Z" fill="#7dd3fc" />
            </g>
            {/* Clear Opaque Badge Pill Above - ZERO Overlap */}
            <rect x="-56" y="-60" width="112" height="22" rx="11" fill="#081824" stroke="rgba(56, 189, 248, 0.5)" strokeWidth="1" />
            <text x="0" y="-45" fill="#38BDF8" fontSize="11" fontWeight="700" textAnchor="middle">
              OCI containers
            </text>
          </g>

          {/* ---------------- NODE 3: Continuous QA Flask APEX (x: 400, y: 90) ---------------- */}
          <g
            className="aws-stage-node"
            transform="translate(400, 90)"
            style={{ cursor: 'pointer' }}
          >
            {/* Radiating Beacon Ring */}
            <circle r="44" fill="none" stroke="rgba(103, 200, 74, 0.3)" strokeWidth="1.5" strokeDasharray="3 3">
              <animate attributeName="r" values="42;47;42" dur="3s" repeatCount="indefinite" />
              <animate attributeName="stroke-opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite" />
            </circle>
            {/* Outer Ring & Glass Badge */}
            <circle r="37" fill="#091b16" stroke="#67C84A" strokeWidth="2.5" filter="url(#badgeShadow)" />
            <circle r="30" fill="#062215" stroke="rgba(103, 200, 74, 0.6)" strokeWidth="1.5" />
            {/* Chemistry Flask */}
            <g transform="translate(-15, -17)">
              <rect x="12" y="2" width="6" height="2" rx="1" fill="#67C84A" />
              <rect x="13" y="4" width="4" height="7" fill="#a7f3d0" />
              <path
                d="M 13 11 L 4 27 C 3 29 4.5 31 7 31 L 23 31 C 25.5 31 27 29 26 27 L 17 11 Z"
                fill="none"
                stroke="#67C84A"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M 7.5 21 C 11 19.5 19 22.5 22.5 21 L 24.5 27 C 25 28.5 24 30 22.5 30 L 7.5 30 C 6 30 5 28.5 5.5 27 Z"
                fill="#3E8F2A"
                opacity="0.85"
              />
              <circle cx="11" cy="25" r="1.5" fill="#a7f3d0">
                <animate attributeName="cy" values="26;20;26" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="16" cy="23" r="2" fill="#67C84A">
                <animate attributeName="cy" values="25;17;25" dur="2.4s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.4;1;0.4" dur="2.4s" repeatCount="indefinite" />
              </circle>
              <circle cx="20" cy="26" r="1.2" fill="#ffffff">
                <animate attributeName="cy" values="27;21;27" dur="1.8s" repeatCount="indefinite" />
              </circle>
            </g>
            {/* Clear Opaque Badge Pill Above Apex - ZERO Overlap */}
            <rect x="-76" y="-62" width="152" height="24" rx="12" fill="#091b16" stroke="rgba(103, 200, 74, 0.6)" strokeWidth="1" />
            <text x="0" y="-46" fill="#67C84A" fontSize="11" fontWeight="800" textAnchor="middle" letterSpacing="0.02em">
              Continuous QA & test
            </text>
          </g>

          {/* ---------------- NODE 4: Deployment Rocket (x: 565, y: 131) ---------------- */}
          <g
            className="aws-stage-node"
            transform="translate(565, 131)"
            style={{ cursor: 'pointer' }}
          >
            <circle r="34" fill="#1b1206" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="2.5" filter="url(#badgeShadow)" />
            <circle r="27" fill="#241705" stroke="#F59E0B" strokeWidth="1.5" />
            {/* Streamlined Launching Rocket Icon */}
            <g transform="translate(-13, -13)">
              <g transform="rotate(45, 13, 13)">
                <path d="M 10 21 C 13 28 13 28 16 21 C 14.5 23 11.5 23 10 21 Z" fill="#F97316">
                  <animate attributeName="d" values="M 10 21 C 13 28 13 28 16 21 C 14.5 23 11.5 23 10 21 Z; M 10 21 C 13 31 13 31 16 21 C 14.5 24 11.5 24 10 21 Z; M 10 21 C 13 28 13 28 16 21 C 14.5 23 11.5 23 10 21 Z" dur="0.8s" repeatCount="indefinite" />
                </path>
                <path d="M 7 17 L 3 21 L 9 19.5 Z" fill="#D97706" />
                <path d="M 19 17 L 23 21 L 17 19.5 Z" fill="#D97706" />
                <path d="M 13 2 C 8 7 8 16 9 19 L 17 19 C 18 16 18 7 13 2 Z" fill="#ffffff" />
                <circle cx="13" cy="10" r="2.2" fill="#0284c7" />
              </g>
            </g>
            {/* Clear Opaque Badge Pill Above - ZERO Overlap */}
            <rect x="-56" y="-60" width="112" height="22" rx="11" fill="#1b1206" stroke="rgba(245, 158, 11, 0.5)" strokeWidth="1" />
            <text x="0" y="-45" fill="#FBBF24" fontSize="11" fontWeight="700" textAnchor="middle">
              Canary rollouts
            </text>
          </g>

          {/* ---------------- NODE 5: GitOps & IaC (x: 685, y: 245) ---------------- */}
          <g
            className="aws-stage-node"
            transform="translate(685, 245)"
            style={{ cursor: 'pointer' }}
          >
            <circle r="34" fill="#1c0f04" stroke="rgba(249, 115, 22, 0.4)" strokeWidth="2.5" filter="url(#badgeShadow)" />
            <circle r="27" fill="#281404" stroke="#F97316" strokeWidth="1.5" />
            {/* Git Branch / Commit Tree Icon */}
            <g transform="translate(-12, -13)">
              <line x1="7" y1="4" x2="7" y2="22" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M 7 16 C 13 16 17 13 17 8" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" fill="none" />
              <circle cx="7" cy="5" r="3" fill="#ffffff" stroke="#F97316" strokeWidth="1.5" />
              <circle cx="7" cy="21" r="3" fill="#ffffff" stroke="#F97316" strokeWidth="1.5" />
              <circle cx="17" cy="7" r="3" fill="#ffffff" stroke="#FBBF24" strokeWidth="1.5" />
            </g>
            {/* Clear Opaque Badge Pill Underneath - ZERO Line Overlap */}
            <rect x="-54" y="40" width="108" height="22" rx="11" fill="#1c0f04" stroke="rgba(249, 115, 22, 0.5)" strokeWidth="1" />
            <text x="0" y="55" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
              Terraform/IaC
            </text>
          </g>

          {/* ============================================================== */}
          {/* SECTION 2: CENTRAL AWS LOGO (CLEAN WITH ZERO OVERLAP)          */}
          {/* ============================================================== */}
          <g transform="translate(400, 220)">
            {/* Clean backdrop pill */}
            <rect
              x="-85"
              y="-32"
              width="170"
              height="66"
              rx="16"
              fill="rgba(15, 23, 42, 0.85)"
              stroke="rgba(255, 255, 255, 0.12)"
              strokeWidth="1"
            />

            {/* AWS Text */}
            <text
              x="0"
              y="4"
              fill="#ffffff"
              fontSize="34"
              fontWeight="800"
              textAnchor="middle"
              fontFamily='var(--font-heading, "Plus Jakarta Sans", "Inter", sans-serif)'
              letterSpacing="2px"
            >
              aws
            </text>

            {/* Signature AWS Smile Arrow - Completely Clear Underneath */}
            <path
              d="M -30 14 C -10 23 10 23 26 14"
              stroke="#FF9900"
              strokeWidth="3.2"
              strokeLinecap="round"
              fill="none"
            />
            {/* Arrowhead pointing into 's' */}
            <path
              d="M 25 7 L 33 14 L 23 18 Z"
              fill="#FF9900"
            />
          </g>

          {/* ============================================================== */}
          {/* SECTION 3: CONTINUOUS DEVOPS INFINITY LOOP (∞)                 */}
          {/* ============================================================== */}

          <g>
            {/* Outer Soft Glow */}
            <path
              d="M 320 315 A 75 75 0 1 0 320 435 L 480 315 A 75 75 0 1 1 480 435 Z"
              stroke="rgba(103, 200, 74, 0.22)"
              strokeWidth="54"
              strokeLinejoin="round"
              strokeLinecap="round"
              fill="none"
            />

            {/* Main Ribbon Base - Left Loop (Dev) */}
            <path
              d="M 320 315 A 75 75 0 1 0 320 435"
              stroke="url(#devRibbonGrad)"
              strokeWidth="46"
              strokeLinecap="round"
              fill="none"
            />

            {/* Handover Crossover Diagonal Bridge */}
            <path
              d="M 320 435 L 480 315"
              stroke="url(#crossoverGrad)"
              strokeWidth="46"
              strokeLinecap="round"
              fill="none"
            />

            {/* Main Ribbon Base - Right Loop (Ops) */}
            <path
              d="M 480 315 A 75 75 0 1 1 480 435"
              stroke="url(#opsRibbonGrad)"
              strokeWidth="46"
              strokeLinecap="round"
              fill="none"
            />

            {/* Return Diagonal Bridge (passing underneath crossover) */}
            <path
              d="M 480 435 L 320 315"
              stroke="#0a2624"
              strokeWidth="46"
              strokeLinecap="round"
              fill="none"
              opacity="0.95"
            />

            {/* Re-render crossover bridge on top to produce genuine 3D over-under weave */}
            <path
              d="M 360 405 L 440 345"
              stroke="url(#crossoverGrad)"
              strokeWidth="46"
              strokeLinecap="round"
              fill="none"
            />

            {/* Glowing Midline Guide Track */}
            <path
              d="M 320 315 A 75 75 0 1 0 320 435 L 480 315 A 75 75 0 1 1 480 435 Z"
              stroke="rgba(255, 255, 255, 0.2)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
              fill="none"
            />
          </g>

          {/* Traveling Energy Packets orbiting the Infinity Loop */}
          <circle r="4.5" fill="#67C84A" filter="url(#neonLimeGlow)">
            <animateMotion dur="8.5s" repeatCount="indefinite">
              <mpath href="#infinityMidlineMotion" />
            </animateMotion>
          </circle>
          <circle r="4" fill="#FBBF24" filter="url(#neonAmberGlow)">
            <animateMotion dur="8.5s" begin="2.8s" repeatCount="indefinite">
              <mpath href="#infinityMidlineMotion" />
            </animateMotion>
          </circle>
          <circle r="3.5" fill="#38BDF8">
            <animateMotion dur="8.5s" begin="5.6s" repeatCount="indefinite">
              <mpath href="#infinityMidlineMotion" />
            </animateMotion>
          </circle>

          {/* ============================================================== */}
          {/* DEVOPS LABELS & DIRECTIONAL CHEVRONS (WITH ZERO OVERLAP)       */}
          {/* ============================================================== */}

          {/* ---- STAGE: PLAN ---- */}
          <g>
            <text
              x="348"
              y="336"
              fill="#ffffff"
              fontSize="13"
              fontWeight="800"
              textAnchor="middle"
              transform="rotate(-37, 348, 336)"
            >
              plan
            </text>
            {/* Arrowhead pointing counter-clockwise up into code */}
            <path d="M 326 319 L 318 312 L 328 308 Z" fill="#67C84A" />
          </g>

          {/* ---- STAGE: CODE ---- */}
          <g>
            <text
              x="275"
              y="305"
              fill="#ffffff"
              fontSize="13.5"
              fontWeight="800"
              textAnchor="middle"
            >
              code
            </text>
            {/* Arrowhead pointing left - positioned at x=230, well clear of text */}
            <path d="M 226 300 L 234 294 L 234 306 Z" fill="#67C84A" />
          </g>

          {/* ---- STAGE: BUILD ---- */}
          <g>
            <text
              x="200"
              y="379"
              fill="#ffffff"
              fontSize="13.5"
              fontWeight="800"
              textAnchor="middle"
              transform="rotate(90, 200, 375)"
            >
              build
            </text>
            {/* Arrowhead pointing down - positioned at y=422, well clear of text */}
            <path d="M 200 424 L 194 416 L 206 416 Z" fill="#67C84A" />
          </g>

          {/* ---- STAGE: TEST ---- */}
          <g>
            <text
              x="275"
              y="454"
              fill="#ffffff"
              fontSize="13.5"
              fontWeight="800"
              textAnchor="middle"
            >
              test
            </text>
            {/* Arrowhead pointing right - positioned at x=318, well clear of text */}
            <path d="M 324 450 L 316 444 L 316 456 Z" fill="#67C84A" />
          </g>

          {/* ---- STAGE: RELEASE ---- */}
          <g>
            <text
              x="400"
              y="379"
              fill="#001238"
              fontSize="13.5"
              fontWeight="800"
              textAnchor="middle"
              transform="rotate(-37, 400, 375)"
            >
              release
            </text>
            {/* Arrowhead pointing up-right into deploy */}
            <path d="M 464 326 L 454 330 L 460 340 Z" fill="#001238" />
          </g>

          {/* ---- STAGE: DEPLOY (Arrowhead moved to x=568, ZERO collision with 'y') ---- */}
          <g>
            <text
              x="520"
              y="305"
              fill="#001238"
              fontSize="13.5"
              fontWeight="800"
              textAnchor="middle"
            >
              deploy
            </text>
            {/* Arrowhead pointing clockwise right - with 24px clearance from word */}
            <path d="M 574 300 L 566 294 L 566 306 Z" fill="#001238" />
          </g>

          {/* ---- STAGE: OPERATE (Arrowhead moved to y=426, ZERO collision with 't'/'e') ---- */}
          <g>
            <text
              x="600"
              y="374"
              fill="#001238"
              fontSize="13.5"
              fontWeight="800"
              textAnchor="middle"
              transform="rotate(90, 600, 370)"
            >
              operate
            </text>
            {/* Arrowhead pointing down - with 26px clearance from word */}
            <path d="M 600 428 L 594 420 L 606 420 Z" fill="#001238" />
          </g>

          {/* ---- STAGE: MONITOR (Shifted to x=530, ZERO collision with return bridge) ---- */}
          <g>
            <text
              x="530"
              y="454"
              fill="#001238"
              fontSize="13.5"
              fontWeight="800"
              textAnchor="middle"
            >
              monitor
            </text>
            {/* Arrowhead pointing left - positioned at x=482, well clear of word */}
            <path d="M 482 445 L 490 439 L 490 451 Z" fill="#001238" />
          </g>

          {/* ============================================================== */}
          {/* CENTER VOIDS: DEV (LEFT) & OPS (RIGHT)                         */}
          {/* ============================================================== */}

          {/* ---- Dev Center Card (Left: 275, 375) ---- */}
          <g transform="translate(275, 375)">
            <circle
              r="40"
              fill="#071b26"
              stroke="rgba(103, 200, 74, 0.4)"
              strokeWidth="2"
              filter="url(#badgeShadow)"
            />
            <text
              x="0"
              y="6"
              fill="#FBBF24"
              fontSize="30"
              fontWeight="800"
              textAnchor="middle"
              fontFamily='var(--font-heading, "Plus Jakarta Sans", "Inter", sans-serif)'
            >
              Dev
            </text>
            <text
              x="0"
              y="20"
              fill="#67C84A"
              fontSize="7.5"
              fontWeight="700"
              letterSpacing="0.08em"
              textAnchor="middle"
            >
              ENGINEERING
            </text>
          </g>

          {/* ---- Ops Center Card (Right: 525, 375) ---- */}
          <g transform="translate(525, 375)">
            <circle
              r="40"
              fill="#181308"
              stroke="rgba(245, 158, 11, 0.45)"
              strokeWidth="2"
              filter="url(#badgeShadow)"
            />
            <text
              x="0"
              y="6"
              fill="#ffffff"
              fontSize="30"
              fontWeight="800"
              textAnchor="middle"
              fontFamily='var(--font-heading, "Plus Jakarta Sans", "Inter", sans-serif)'
            >
              Ops
            </text>
            <text
              x="0"
              y="20"
              fill="#FBBF24"
              fontSize="7.5"
              fontWeight="700"
              letterSpacing="0.08em"
              textAnchor="middle"
            >
              RELIABILITY
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
};
