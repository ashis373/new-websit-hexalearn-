import React from 'react';

export const ModernizationHeroGraphic: React.FC = () => {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '820px',
        margin: '0 auto',
        backgroundColor: 'rgba(7, 16, 34, 0.92)',
        borderRadius: '20px',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow: '0 25px 60px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(16px)',
        overflow: 'hidden'
      }}
    >
      <style>{`
        @keyframes pulseConduit {
          from { stroke-dashoffset: 24; }
          to { stroke-dashoffset: 0; }
        }
        .stream-conduit-pulse {
          stroke-dasharray: 6 6;
          animation: pulseConduit 1.2s linear infinite;
        }
        @keyframes cloudSyncBob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .cloud-sync-beacon {
          animation: cloudSyncBob 4.5s ease-in-out infinite;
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
              gap: '0.45rem',
              padding: '0.25rem 0.75rem',
              borderRadius: '9999px',
              backgroundColor: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              fontSize: '0.74rem',
              fontWeight: 800,
              color: '#34d399',
              letterSpacing: '0.04em'
            }}
          >
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#10b981' }} />
            ZERO-DOWNTIME STRANGLER
          </div>
        </div>
      </div>

      {/* SVG Canvas - Vertically Expanded to 860x520 */}
      <div style={{ position: 'relative', width: '100%', padding: '0.75rem 0.75rem 1.25rem' }}>
        <svg
          viewBox="0 0 860 520"
          style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
          fill="none"
        >
          <defs>
            {/* Ambient Lighting Gradients */}
            <radialGradient id="legacyGlow" cx="190" cy="320" r="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="engineGlow" cx="425" cy="280" r="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
              <stop offset="60%" stopColor="#67c84a" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="cloudGlow" cx="690" cy="85" r="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
              <stop offset="60%" stopColor="#0284c7" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="modernPlinthGlow" cx="675" cy="380" r="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
            </radialGradient>

            {/* Linear Gradients */}
            <linearGradient id="arrowGrad" x1="465" y1="280" x2="550" y2="280" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="60%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#67c84a" />
            </linearGradient>

            <linearGradient id="cloudGrad" x1="600" y1="45" x2="775" y2="135" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>

            <linearGradient id="legacyPedestalGrad" x1="55" y1="415" x2="330" y2="445" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>

            <linearGradient id="modernPedestalGrad" x1="535" y1="415" x2="825" y2="445" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0c2d4a" />
              <stop offset="100%" stopColor="#031a2e" />
            </linearGradient>

            {/* Drop Shadow & Glow Filters */}
            <filter id="neonBlueGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="badgeShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.55" />
            </filter>
          </defs>

          {/* Background Ambient Lighting */}
          <circle cx="190" cy="320" r="180" fill="url(#legacyGlow)" pointerEvents="none" />
          <circle cx="425" cy="280" r="140" fill="url(#engineGlow)" pointerEvents="none" />
          <circle cx="690" cy="85" r="160" fill="url(#cloudGlow)" pointerEvents="none" />
          <circle cx="675" cy="380" r="180" fill="url(#modernPlinthGlow)" pointerEvents="none" />

          {/* Blueprint Grid Lines */}
          <g opacity="0.12" stroke="#334155" strokeWidth="1">
            <line x1="55" y1="418" x2="825" y2="418" strokeDasharray="4 8" />
            <line x1="425" y1="45" x2="425" y2="495" strokeDasharray="4 8" />
          </g>

          {/* ============================================================== */}
          {/* SECTION 1: LEFT PLATFORM — LEGACY ON-PREM & MONOLITH           */}
          {/* ============================================================== */}

          {/* Legacy Raised Pedestal Plinth (Surface at y: 418) */}
          <g>
            {/* 3D Base Drop Shadow */}
            <rect x="55" y="425" width="275" height="28" rx="8" fill="#070f1a" />
            {/* Top Surface */}
            <rect
              x="55"
              y="418"
              width="275"
              height="28"
              rx="8"
              fill="url(#legacyPedestalGrad)"
              stroke="#475569"
              strokeWidth="1.5"
            />
            {/* Subtle Warning Edge Trim */}
            <line x1="65" y1="419" x2="320" y2="419" stroke="#ef4444" strokeWidth="1.5" opacity="0.7" />
          </g>

          {/* 1.1 Tall Mainframe Server Tower (x: 70, y: 70 -> height: 348 to plinth!) */}
          <g transform="translate(70, 70)">
            {/* Main Server Chassis Frame */}
            <rect x="0" y="0" width="84" height="348" rx="6" fill="#16202e" stroke="#475569" strokeWidth="2" />
            <rect x="5" y="6" width="74" height="336" rx="4" fill="#0b131e" stroke="#334155" strokeWidth="1" />

            {/* Bay 1 (Top): PDU & Master Breaker */}
            <rect x="9" y="12" width="66" height="42" rx="3" fill="#111c2a" stroke="#334155" strokeWidth="1" />
            <line x1="15" y1="20" x2="48" y2="20" stroke="#64748b" strokeWidth="1.5" />
            <line x1="15" y1="26" x2="42" y2="26" stroke="#64748b" strokeWidth="1.5" />
            <circle cx="62" cy="23" r="3" fill="#ef4444" />
            <circle cx="62" cy="33" r="3" fill="#10b981" />
            <line x1="15" y1="36" x2="52" y2="36" stroke="#1e293b" strokeWidth="2" />

            {/* Bay 2: Hot-Swap SCSI Storage Caddies */}
            <rect x="9" y="60" width="66" height="65" rx="3" fill="#111c2a" stroke="#334155" strokeWidth="1" />
            {[0, 1, 2, 3].map((slot) => (
              <g key={slot} transform={`translate(13, ${66 + slot * 14})`}>
                <rect x="0" y="0" width="46" height="10" rx="1.5" fill="#09101a" stroke="#1e293b" strokeWidth="1" />
                <line x1="4" y1="5" x2="36" y2="5" stroke="#475569" strokeWidth="1.2" />
                <circle cx="52" cy="5" r="2" fill={slot === 1 ? '#ef4444' : '#10b981'} />
              </g>
            ))}

            {/* Bay 3: Blade Server Compute Module */}
            <rect x="9" y="132" width="66" height="60" rx="3" fill="#111c2a" stroke="#334155" strokeWidth="1" />
            <circle cx="18" cy="144" r="3" fill="#10b981" />
            <circle cx="28" cy="144" r="3" fill="#f59e0b" />
            <circle cx="38" cy="144" r="3" fill="#38bdf8" />
            <line x1="15" y1="156" x2="69" y2="156" stroke="#334155" strokeWidth="1.5" />
            <line x1="15" y1="164" x2="69" y2="164" stroke="#334155" strokeWidth="1.5" />
            <line x1="15" y1="172" x2="69" y2="172" stroke="#334155" strokeWidth="1.5" />
            <line x1="15" y1="180" x2="69" y2="180" stroke="#334155" strokeWidth="1.5" />

            {/* Bay 4: Core Monolith Processing Matrix */}
            <rect x="9" y="198" width="66" height="60" rx="3" fill="#111c2a" stroke="#334155" strokeWidth="1" />
            <rect x="15" y="206" width="36" height="16" rx="2" fill="#070f18" stroke="#334155" strokeWidth="1" />
            <circle cx="23" cy="214" r="2.5" fill="#38bdf8" />
            <circle cx="33" cy="214" r="2.5" fill="#10b981" />
            <circle cx="61" cy="214" r="3.5" fill="#ef4444" />
            <line x1="15" y1="230" x2="69" y2="230" stroke="#1e293b" strokeWidth="1.5" />
            <line x1="15" y1="238" x2="69" y2="238" stroke="#1e293b" strokeWidth="1.5" />
            <line x1="15" y1="246" x2="69" y2="246" stroke="#1e293b" strokeWidth="1.5" />

            {/* Bay 5 (Bottom): Heavy Industrial Exhaust Vent Grille */}
            <rect x="9" y="264" width="66" height="72" rx="3" fill="#080e18" stroke="#334155" strokeWidth="1" />
            {[0, 1, 2, 3, 4, 5, 6].map((l) => (
              <line
                key={l}
                x1="16"
                y1={274 + l * 8}
                x2="68"
                y2={274 + l * 8}
                stroke="#1e293b"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ))}
          </g>

          {/* 1.2 Vintage CRT Green-Screen Terminal (x: 165, y: 195) */}
          <g transform="translate(165, 195)">
            {/* Monitor Outer Shell (Beige / Slate) */}
            <rect x="0" y="0" width="102" height="90" rx="8" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.8" />
            {/* Dark Curved CRT Phosphor Glass */}
            <rect x="6" y="6" width="90" height="78" rx="6" fill="#03170e" stroke="#334155" strokeWidth="1.5" />

            {/* BOLD, HIGH-CONTRAST, READABLE TERMINAL CODE */}
            <text x="11" y="24" fill="#34d399" fontSize="9.5" fontWeight="700" fontFamily="monospace">
              &gt; MONOLITH_V1
            </text>
            <text x="11" y="41" fill="#10b981" fontSize="9" fontWeight="600" fontFamily="monospace">
              &gt; COBOL/SQL
            </text>
            <text x="11" y="58" fill="#6ee7b7" fontSize="8.5" fontWeight="600" fontFamily="monospace">
              &gt; MIGRATING... 42%
            </text>
            {/* Blinking Cursor */}
            <rect x="11" y="66" width="7" height="3" fill="#34d399">
              <animate attributeName="opacity" values="1;0;1" dur="0.85s" repeatCount="indefinite" />
            </rect>

            {/* Monitor Swivel Neck */}
            <rect x="39" y="90" width="24" height="12" fill="#94a3b8" stroke="#64748b" strokeWidth="1" />

            {/* Base Computer Desktop Box */}
            <g transform="translate(-1, 102)">
              <rect x="0" y="0" width="104" height="42" rx="4" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.8" />
              {/* 5.25" and 3.5" Disk Drives */}
              <rect x="8" y="10" width="42" height="7" rx="1.5" fill="#0f172a" />
              <rect x="8" y="22" width="42" height="7" rx="1.5" fill="#0f172a" />
              <line x1="12" y1="13.5" x2="44" y2="13.5" stroke="#334155" strokeWidth="1" />
              <line x1="12" y1="25.5" x2="44" y2="25.5" stroke="#334155" strokeWidth="1" />
              {/* Power Button & Status LED */}
              <circle cx="82" cy="18" r="4.5" fill="#94a3b8" stroke="#64748b" strokeWidth="1" />
              <circle cx="92" cy="18" r="2.5" fill="#ef4444" />
              {/* Cooling Louvers */}
              <line x1="62" y1="30" x2="94" y2="30" stroke="#cbd5e1" strokeWidth="1.5" />
              <line x1="62" y1="34" x2="94" y2="34" stroke="#cbd5e1" strokeWidth="1.5" />
            </g>
          </g>

          {/* 1.3 Legacy PLC / Industrial Controller Stack (x: 275, y: 235) */}
          <g transform="translate(275, 235)">
            <rect x="0" y="0" width="52" height="183" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="1.8" />
            {/* Terminal Blocks */}
            <rect x="6" y="8" width="40" height="24" rx="2" fill="#0f172a" stroke="#334155" strokeWidth="1" />
            <circle cx="13" cy="16" r="2.5" fill="#38bdf8" />
            <circle cx="21" cy="16" r="2.5" fill="#10b981" />
            <circle cx="29" cy="16" r="2.5" fill="#ef4444" />
            <circle cx="37" cy="16" r="2.5" fill="#f59e0b" />
            <circle cx="13" cy="24" r="2" fill="#64748b" />
            <circle cx="21" cy="24" r="2" fill="#64748b" />
            <circle cx="29" cy="24" r="2" fill="#64748b" />
            <circle cx="37" cy="24" r="2" fill="#64748b" />

            {/* Middle Status Module - BOLD & READABLE */}
            <rect x="6" y="38" width="40" height="42" rx="3" fill="#0f172a" stroke="#ef4444" strokeWidth="1.2" />
            <text x="26" y="54" fill="#94a3b8" fontSize="8.5" fontWeight="700" textAnchor="middle" fontFamily="monospace">
              STATUS
            </text>
            <text x="26" y="69" fill="#ef4444" fontSize="9.5" fontWeight="800" textAnchor="middle" fontFamily="monospace">
              LEGACY
            </text>

            {/* Industrial DIN Rail Slots */}
            <rect x="6" y="88" width="40" height="42" rx="2" fill="#111c2a" stroke="#334155" strokeWidth="1" />
            <line x1="10" y1="98" x2="42" y2="98" stroke="#334155" strokeWidth="1.5" />
            <line x1="10" y1="106" x2="42" y2="106" stroke="#334155" strokeWidth="1.5" />
            <line x1="10" y1="114" x2="42" y2="114" stroke="#334155" strokeWidth="1.5" />
            <line x1="10" y1="122" x2="42" y2="122" stroke="#334155" strokeWidth="1.5" />

            {/* Bottom Cable Egress */}
            <rect x="6" y="136" width="40" height="38" rx="2" fill="#09101a" stroke="#1e293b" strokeWidth="1" />
            <circle cx="18" cy="155" r="4.5" fill="#1e293b" stroke="#334155" strokeWidth="1" />
            <circle cx="34" cy="155" r="4.5" fill="#1e293b" stroke="#334155" strokeWidth="1" />
          </g>

          {/* Heavy Cable Bundles Exiting Legacy Platform */}
          <path d="M 327 340 C 355 340 370 325 390 310" stroke="#334155" strokeWidth="3" fill="none" />
          <path d="M 327 350 C 360 350 375 332 395 318" stroke="#1e293b" strokeWidth="2.5" fill="none" />

          {/* Left Platform Label Badge (BOLD & 100% READABLE) */}
          <g transform="translate(48, 462)">
            <rect
              x="0"
              y="0"
              width="276"
              height="36"
              rx="18"
              fill="#081824"
              stroke="rgba(239, 68, 68, 0.65)"
              strokeWidth="1.5"
              filter="url(#badgeShadow)"
            />
            <circle cx="22" cy="18" r="5" fill="#ef4444" />
            <text x="36" y="23" fill="#fecaca" fontSize="13" fontWeight="700" letterSpacing="0.01em">
              Legacy monolith &amp; on-premises
            </text>
          </g>

          {/* ============================================================== */}
          {/* SECTION 2: CENTER STRANGLER-FIG TRANSFORMATION ENGINE          */}
          {/* ============================================================== */}

          {/* Glowing Optical Fiber Streaming Lines */}
          <g>
            <path
              d="M 325 240 C 365 240 395 270 420 280"
              stroke="#38bdf8"
              strokeWidth="2.8"
              fill="none"
              className="stream-conduit-pulse"
            />
            <path
              d="M 325 270 C 365 270 395 278 420 280"
              stroke="#38bdf8"
              strokeWidth="2.2"
              fill="none"
              opacity="0.85"
            />
            <path
              d="M 325 300 C 370 300 395 285 420 280"
              stroke="#67c84a"
              strokeWidth="2.8"
              fill="none"
              className="stream-conduit-pulse"
            />
            <path
              d="M 325 330 C 370 330 395 292 420 280"
              stroke="#38bdf8"
              strokeWidth="2"
              fill="none"
              opacity="0.75"
            />
          </g>

          {/* Transformation Gear Cog (Center x: 425, y: 280) */}
          <g transform="translate(425, 280)">
            {/* Double Radiant Ambient Halo */}
            <circle r="46" fill="none" stroke="rgba(56, 189, 248, 0.45)" strokeWidth="1.5" strokeDasharray="4 4">
              <animate attributeName="r" values="44;52;44" dur="3s" repeatCount="indefinite" />
              <animate attributeName="stroke-opacity" values="0.3;0.8;0.3" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle r="60" fill="none" stroke="rgba(103, 200, 74, 0.35)" strokeWidth="1" strokeDasharray="3 5">
              <animate attributeName="r" values="58;66;58" dur="4s" repeatCount="indefinite" />
              <animate attributeName="stroke-opacity" values="0.2;0.6;0.2" dur="4s" repeatCount="indefinite" />
            </circle>

            {/* Rotating Gear Cog (Spins exactly in place around its own center) */}
            <g>
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0"
                to="360"
                dur="16s"
                repeatCount="indefinite"
              />
              {/* Outer Gear Disc */}
              <circle r="30" fill="#082238" stroke="#38bdf8" strokeWidth="2.8" filter="url(#neonBlueGlow)" />
              {/* 8 Teeth */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <rect
                  key={deg}
                  x="-5"
                  y="-38"
                  width="10"
                  height="12"
                  rx="2.5"
                  fill="#38bdf8"
                  transform={`rotate(${deg})`}
                />
              ))}
              {/* Inner Axle Bearing */}
              <circle r="15" fill="#041220" stroke="#67c84a" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="5.5" fill="#ffffff" />
            </g>
          </g>

          {/* Big Forward Modernization Arrow (Pointed into Modern Cloud) */}
          <path
            d="M 468 266 L 506 266 L 506 250 L 548 280 L 506 310 L 506 294 L 468 294 Z"
            fill="url(#arrowGrad)"
            filter="url(#neonBlueGlow)"
          />

          {/* Strangler-Fig Engine Center Badge (BOLD & 100% READABLE) */}
          <g transform="translate(325, 462)">
            <rect
              x="0"
              y="0"
              width="210"
              height="36"
              rx="18"
              fill="#081824"
              stroke="rgba(56, 189, 248, 0.7)"
              strokeWidth="1.5"
              filter="url(#badgeShadow)"
            />
            {/* Spinning Gear Mini Icon */}
            <g transform="translate(20, 18)">
              <circle r="6" fill="#082238" stroke="#38bdf8" strokeWidth="1.5" />
              <circle r="2" fill="#67c84a" />
            </g>
            <text x="35" y="23" fill="#38bdf8" fontSize="13" fontWeight="800" letterSpacing="0.02em">
              Strangler-fig engine
            </text>
          </g>

          {/* ============================================================== */}
          {/* SECTION 3: RIGHT PLATFORM — MODERN CLOUD & INTELLIGENT EDGE    */}
          {/* ============================================================== */}

          {/* Modern Raised Neon Pedestal (Surface at y: 418) */}
          <g>
            {/* 3D Base Drop Shadow */}
            <rect x="535" y="425" width="290" height="28" rx="8" fill="#031222" />
            {/* Top Surface */}
            <rect
              x="535"
              y="418"
              width="290"
              height="28"
              rx="8"
              fill="url(#modernPedestalGrad)"
              stroke="#0284c7"
              strokeWidth="2"
            />
            {/* Glowing Neon Border Top Line */}
            <line x1="545" y1="419" x2="815" y2="419" stroke="#38bdf8" strokeWidth="2.5" filter="url(#neonBlueGlow)" />
          </g>

          {/* 3.1 Modern Developer Laptop (x: 645, y: 280) */}
          <g transform="translate(645, 280)">
            {/* Display Lid Outer Frame */}
            <rect x="0" y="0" width="118" height="74" rx="6" fill="#0a192f" stroke="#64748b" strokeWidth="1.8" />
            {/* Edge-to-Edge Bezel-less Display */}
            <rect x="5" y="5" width="108" height="64" rx="4" fill="#030c17" stroke="#1e293b" strokeWidth="1" />

            {/* BOLD & CRISP DASHBOARD TELEMETRY ON SCREEN */}
            <text x="9" y="18" fill="#38bdf8" fontSize="9" fontWeight="700" fontFamily="sans-serif">
              CLOUD METRICS
            </text>
            <text x="76" y="18" fill="#10b981" fontSize="9" fontWeight="800" fontFamily="monospace">
              99.99%
            </text>

            {/* Active Analytics Waveform (High-Res SVG Wave) */}
            <path
              d="M 9 46 L 27 36 L 45 42 L 63 24 L 81 32 L 99 20"
              stroke="#38bdf8"
              strokeWidth="2.2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Shaded Area Under Curve */}
            <path
              d="M 9 46 L 27 36 L 45 42 L 63 24 L 81 32 L 99 20 L 99 56 L 9 56 Z"
              fill="rgba(56, 189, 248, 0.2)"
            />

            {/* Telemetry Ring Gauges */}
            <circle cx="22" cy="52" r="3.5" fill="none" stroke="#67c84a" strokeWidth="1.8" />
            <circle cx="47" cy="52" r="3.5" fill="none" stroke="#f59e0b" strokeWidth="1.8" />
            <circle cx="72" cy="52" r="3.5" fill="none" stroke="#38bdf8" strokeWidth="1.8" />

            {/* Laptop Keyboard Base */}
            <polygon points="-6,74 124,74 116,86 2,86" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.2" />
            <rect x="41" y="76" width="36" height="7" rx="1.5" fill="#94a3b8" />
          </g>

          {/* 3.2 Modern Smartphone (x: 775, y: 310) */}
          <g transform="translate(775, 310)">
            {/* Phone Case */}
            <rect x="0" y="0" width="38" height="72" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
            {/* OLED Screen */}
            <rect x="3" y="4" width="32" height="64" rx="6" fill="#030d1a" />
            {/* Dynamic Island Notch */}
            <rect x="12" y="6" width="14" height="3" rx="1.5" fill="#1e293b" />
            {/* Mobile App UI Telemetry Ring */}
            <circle cx="19" cy="34" r="11" fill="none" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="19" cy="34" r="7" fill="#0284c7" />
            <circle cx="19" cy="34" r="3" fill="#67c84a" />
            {/* Bottom Progress Bars */}
            <rect x="8" y="52" width="22" height="3" rx="1.5" fill="#67c84a" />
            <rect x="8" y="58" width="14" height="3" rx="1.5" fill="#64748b" />
          </g>

          {/* 3.3 IoT Edge Gateway Micro-Server (x: 545, y: 300) */}
          <g transform="translate(545, 300)">
            {/* 3 Tall Vertical Antennas */}
            <line x1="16" y1="-28" x2="16" y2="0" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
            <circle cx="16" cy="-28" r="3" fill="#38bdf8" />

            <line x1="36" y1="-42" x2="36" y2="0" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
            <circle cx="36" cy="-42" r="3.5" fill="#67c84a" />

            <line x1="56" y1="-28" x2="56" y2="0" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
            <circle cx="56" cy="-28" r="3" fill="#38bdf8" />

            {/* Industrial Aluminum Chassis */}
            <rect x="0" y="0" width="72" height="68" rx="5" fill="#0f172a" stroke="#334155" strokeWidth="1.8" />
            {/* Cooling Heatsink Fins */}
            <line x1="10" y1="16" x2="62" y2="16" stroke="#1e293b" strokeWidth="2.5" />
            <line x1="10" y1="26" x2="62" y2="26" stroke="#1e293b" strokeWidth="2.5" />
            <line x1="10" y1="36" x2="62" y2="36" stroke="#1e293b" strokeWidth="2.5" />
            {/* Status Indicator LEDs */}
            <circle cx="16" cy="50" r="3" fill="#10b981" />
            <circle cx="28" cy="50" r="3" fill="#38bdf8" />
            {/* Gigabit RJ45 LAN Ports */}
            <rect x="40" y="45" width="22" height="10" rx="1.5" fill="#1e293b" stroke="#475569" strokeWidth="1" />
          </g>

          {/* 3.4 Smart Vision Sensor / 4K Edge Node (x: 610, y: 345) */}
          <g transform="translate(610, 345)">
            <rect x="0" y="0" width="30" height="30" rx="5" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
            <circle cx="15" cy="15" r="9" fill="#0f172a" stroke="#0284c7" strokeWidth="2" />
            <circle cx="15" cy="15" r="4.5" fill="#38bdf8" />
          </g>

          {/* Right Platform Label Badge (BOLD & 100% READABLE) */}
          <g transform="translate(555, 462)">
            <rect
              x="0"
              y="0"
              width="265"
              height="36"
              rx="18"
              fill="#081824"
              stroke="rgba(56, 189, 248, 0.7)"
              strokeWidth="1.5"
              filter="url(#badgeShadow)"
            />
            <circle cx="22" cy="18" r="5" fill="#38bdf8" />
            <text x="36" y="23" fill="#38bdf8" fontSize="13.5" fontWeight="700" letterSpacing="0.01em">
              Cloud native &amp; microservices
            </text>
          </g>

          {/* ============================================================== */}
          {/* SECTION 4: RADIANT CLOUD & 4 CAPABILITY BEACONS                */}
          {/* ============================================================== */}

          {/* The Radiant Cloud (Hovering High Above Right Platform at x: 690, y: 55) */}
          <g className="cloud-sync-beacon">
            {/* Outer Radiant Glow Outline */}
            <path
              d="M 605 115 A 30 30 0 0 1 635 70 A 50 50 0 0 1 718 55 A 42 42 0 0 1 785 82 A 32 32 0 0 1 785 128 L 612 128 A 24 24 0 0 1 605 115 Z"
              stroke="#38bdf8"
              strokeWidth="7"
              strokeOpacity="0.35"
              fill="none"
              filter="url(#neonBlueGlow)"
            />

            {/* Main Cloud Body */}
            <path
              d="M 605 115 A 30 30 0 0 1 635 70 A 50 50 0 0 1 718 55 A 42 42 0 0 1 785 82 A 32 32 0 0 1 785 128 L 612 128 A 24 24 0 0 1 605 115 Z"
              fill="url(#cloudGrad)"
              stroke="#ffffff"
              strokeWidth="2.5"
            />

            {/* Vertical Bidirectional Sync Arrows Inside Cloud (↑↓) - BOLD & CRISP */}
            {/* Arrow Up (Pure White) */}
            <path
              d="M 675 116 L 675 80 M 667 90 L 675 80 L 683 90"
              stroke="#ffffff"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Arrow Down (Deep Cyber Navy) */}
            <path
              d="M 708 82 L 708 118 M 700 108 L 708 118 L 716 108"
              stroke="#041b30"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Circuit Conduits Dropping Down from Cloud to 4 Beacons */}
          <g stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="4 4" opacity="0.85">
            <path d="M 630 128 L 630 152 L 595 162 L 595 185" />
            <path d="M 660 128 L 660 185" />
            <path d="M 720 128 L 720 185" />
            <path d="M 755 128 L 755 152 L 785 162 L 785 185" />
          </g>

          {/* 4 Circular Capability Beacons (at y: 195, large diameter: 44px) */}

          {/* Beacon 1: Real-Time API / Connectivity (x: 595, y: 195) */}
          <g transform="translate(595, 195)">
            <circle r="22" fill="#082238" stroke="#38bdf8" strokeWidth="2.2" filter="url(#badgeShadow)" />
            {/* Wi-Fi / Radio Wave Arcs */}
            <path d="M -9 -3 A 13 13 0 0 1 9 -3" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M -5 3 A 8 8 0 0 1 5 3" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <circle cx="0" cy="7" r="2" fill="#38bdf8" />
          </g>

          {/* Beacon 2: Telemetry & Observability (x: 660, y: 195) */}
          <g transform="translate(660, 195)">
            <circle r="22" fill="#09241a" stroke="#67c84a" strokeWidth="2.2" filter="url(#badgeShadow)" />
            {/* ECG Heartbeat Pulse Line */}
            <path
              d="M -11 0 L -6 0 L -3 -8 L 3 8 L 6 -3 L 11 -3"
              stroke="#67c84a"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>

          {/* Beacon 3: Multi-Region Global Sync (x: 720, y: 195) */}
          <g transform="translate(720, 195)">
            <circle r="22" fill="#241a08" stroke="#f59e0b" strokeWidth="2.2" filter="url(#badgeShadow)" />
            {/* Map Pin / Global Region */}
            <path
              d="M 0 -9 C -5 -9 -9 -5 -9 0 C -9 6 0 11 0 11 C 0 11 9 6 9 0 C 9 -5 5 -9 0 -9 Z"
              stroke="#f59e0b"
              strokeWidth="1.8"
              fill="none"
            />
            <circle cx="0" cy="-2" r="2.5" fill="#f59e0b" />
          </g>

          {/* Beacon 4: Scalable Microservices / Containers (x: 785, y: 195) */}
          <g transform="translate(785, 195)">
            <circle r="22" fill="#0c2338" stroke="#38bdf8" strokeWidth="2.2" filter="url(#badgeShadow)" />
            {/* Scalable Container Blocks */}
            <rect x="-8" y="-7" width="7" height="15" rx="1.5" fill="#0284c7" />
            <rect x="1" y="-10" width="8" height="18" rx="1.5" fill="#38bdf8" />
          </g>
        </svg>
      </div>
    </div>
  );
};
