import React, { useState, useEffect } from 'react';
import { useBusinessFact } from '../../services/businessFacts';

interface QualitySecurityShieldGraphicProps {
  className?: string;
  onSelectPillar?: (pillarId: string) => void;
}

export const QualitySecurityShieldGraphic: React.FC<QualitySecurityShieldGraphicProps> = ({
  className = '',
  onSelectPillar
}) => {
  const [radarAngle, setRadarAngle] = useState<number>(0);
  const [keyAngle, setKeyAngle] = useState<number>(0);
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');

  // Smooth continuous requestAnimationFrame rotation for ambient radar and key mechanics
  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();

    const animate = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;
      setRadarAngle((prev) => (prev + delta * 24) % 360);
      setKeyAngle((prev) => (prev + delta * 45) % 360);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div
      className={`quality-security-animated-ecosystem ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '660px',
        margin: '0 auto',
        userSelect: 'none',
        borderRadius: '24px',
        background: 'radial-gradient(ellipse at 25% 45%, rgba(0, 48, 105, 0.38) 0%, rgba(0, 12, 34, 0.92) 65%, #00081a 100%)',
        border: '1px solid rgba(0, 210, 212, 0.28)',
        boxShadow: '0 30px 80px rgba(0, 4, 16, 0.95), 0 0 60px rgba(0, 210, 212, 0.15)',
        padding: '1.4rem 1.25rem 1.25rem',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
    >
      <style>{`
        /* ========================================================================= */
        /* FLUID, NON-JARKY AMBIENT ANIMATIONS IN HEXALEARN COLOR PALETTE            */
        /* ========================================================================= */
        @keyframes steadyLaserPulse {
          0% { stroke-dashoffset: 160; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes serverLed1 {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; filter: drop-shadow(0 0 5px #67C84A); }
        }
        @keyframes serverLed2 {
          0%, 100% { opacity: 1; filter: drop-shadow(0 0 5px #00d2d4); }
          50% { opacity: 0.3; }
        }
        @keyframes shieldAuraBreathing {
          0%, 100% { filter: drop-shadow(0 0 14px rgba(103, 200, 74, 0.45)); }
          50% { filter: drop-shadow(0 0 28px rgba(0, 210, 212, 0.8)); }
        }
        @keyframes aiChipGleam {
          0%, 100% { filter: drop-shadow(0 0 6px #67C84A); opacity: 0.95; }
          50% { filter: drop-shadow(0 0 16px #00d2d4); opacity: 1; }
        }
        @keyframes dbScanSweep {
          0% { opacity: 0.2; transform: translateY(0); }
          50% { opacity: 0.95; transform: translateY(22px); filter: drop-shadow(0 0 6px #00d2d4); }
          100% { opacity: 0.2; transform: translateY(0); }
        }
        @keyframes terminalDotPulse {
          0%, 100% { r: 2; opacity: 0.6; }
          50% { r: 3.6; opacity: 1; }
        }
        @keyframes checkmarkGleamPulse {
          0%, 100% { stroke-width: 2.5; filter: drop-shadow(0 0 4px #67C84A); }
          50% { stroke-width: 3.2; filter: drop-shadow(0 0 10px #67C84A); }
        }
        @keyframes cardAccentLineGlow {
          0%, 100% { opacity: 0.7; }
          50% { opacity: 1; filter: drop-shadow(0 0 6px #67C84A); }
        }

        .laser-conduit-stream {
          stroke-dasharray: 8 14;
          animation: steadyLaserPulse 6s linear infinite;
        }
        .laser-conduit-stream-fast {
          stroke-dasharray: 10 16;
          animation: steadyLaserPulse 4s linear infinite;
        }
        .shield-aura-active {
          animation: shieldAuraBreathing 3.5s ease-in-out infinite;
        }
        .ai-chip-active {
          animation: aiChipGleam 2.8s ease-in-out infinite;
        }
        .db-scan-beam {
          animation: dbScanSweep 3s ease-in-out infinite;
        }
        .server-led-green {
          animation: serverLed1 1.4s ease-in-out infinite;
        }
        .server-led-cyan {
          animation: serverLed2 1.8s ease-in-out infinite;
        }
        .terminal-dot-beacon {
          animation: terminalDotPulse 2.5s ease-in-out infinite;
        }
        .checkmark-gleam {
          animation: checkmarkGleamPulse 2.4s ease-in-out infinite;
        }
        .accent-line-pulse {
          animation: cardAccentLineGlow 3s ease-in-out infinite;
        }
      `}</style>

      {/* Ambient Backdrop Radial Aurora Glow in HexaLearn Green & Cyan */}
      <div
        style={{
          position: 'absolute',
          top: '38%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '420px',
          height: '420px',
          background: 'radial-gradient(circle, rgba(103, 200, 74, 0.22) 0%, rgba(0, 210, 212, 0.15) 45%, rgba(0, 12, 34, 0) 70%)',
          filter: 'blur(60px)',
          opacity: 0.95,
          pointerEvents: 'none'
        }}
      />

      {/* Main High-Precision SVG Canvas */}
      <svg
        viewBox="0 0 640 470"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', display: 'block', position: 'relative', zIndex: 1 }}
        aria-label="HexaLearn Unified Quality, Security & Governance Architecture"
      >
        <defs>
          {/* Laser Glow Filters */}
          <filter id="hubCoreGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="shieldShadowFilter" x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#00183d" floodOpacity="0.6" />
          </filter>

          {/* Central Hub Platform Gradient */}
          <radialGradient id="refHubGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#002868" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#001438" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#00091c" stopOpacity="1" />
          </radialGradient>

          {/* HexaLearn Brand Shield Gradient (Emerald to Cyan) */}
          <linearGradient id="refShieldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="45%" stopColor="#3E8F2A" />
            <stop offset="100%" stopColor="#004593" />
          </linearGradient>

          {/* Card Glass Gradient */}
          <linearGradient id="refCardGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#001c48" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#000c22" stopOpacity="0.98" />
          </linearGradient>

          {/* Database Cylinder Gradient */}
          <linearGradient id="refDbGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#d1fae5" />
            <stop offset="100%" stopColor="#00d2d4" />
          </linearGradient>
        </defs>

        {/* ========================================================================= */}
        {/* 01. ANIMATED PCB BUS HIGHWAYS IN HEXALEARN CYAN & GREEN                   */}
        {/* ========================================================================= */}
        <g className="pcb-bus-lines" opacity="0.9">
          {/* Conduit 1: Top-Left (QA & Testing) */}
          <path d="M 205 145 L 160 145 L 148 105" stroke="#00d2d4" strokeWidth="1.8" fill="none" opacity="0.6" />
          <circle cx="148" cy="105" r="3.5" fill="#00d2d4" />
          <circle cx="160" cy="145" r="2.5" fill="#00d2d4" className="terminal-dot-beacon" />
          <path d="M 205 145 L 160 145 L 148 105" stroke="#00d2d4" strokeWidth="2.4" fill="none" className="laser-conduit-stream" />

          {/* Conduit 2: Top-Right (Data Security) */}
          <path d="M 435 145 L 480 145 L 492 105" stroke="#00d2d4" strokeWidth="1.8" fill="none" opacity="0.6" />
          <circle cx="492" cy="105" r="3.5" fill="#00d2d4" />
          <circle cx="480" cy="145" r="2.5" fill="#00d2d4" className="terminal-dot-beacon" />
          <path d="M 435 145 L 480 145 L 492 105" stroke="#00d2d4" strokeWidth="2.4" fill="none" className="laser-conduit-stream" />

          {/* Conduit 3: Bottom-Left (Accessibility) */}
          <path d="M 245 255 L 195 305 L 110 305" stroke="#0284c7" strokeWidth="1.8" fill="none" opacity="0.6" />
          <circle cx="110" cy="305" r="3.5" fill="#0284c7" />
          <circle cx="195" cy="305" r="2.5" fill="#0284c7" className="terminal-dot-beacon" />
          <path d="M 245 255 L 195 305 L 110 305" stroke="#0284c7" strokeWidth="2.4" fill="none" className="laser-conduit-stream-fast" />

          {/* Conduit 4: Bottom-Center (Quality Governance / Service Conformance) */}
          <path d="M 320 260 L 320 305" stroke="#67C84A" strokeWidth="2" fill="none" opacity="0.6" />
          <circle cx="320" cy="305" r="3.5" fill="#67C84A" />
          <path d="M 320 260 L 320 305" stroke="#67C84A" strokeWidth="2.8" fill="none" className="laser-conduit-stream-fast" />

          {/* Conduit 5: Bottom-Right (100% IP Ownership) */}
          <path d="M 395 255 L 445 305 L 530 305" stroke="#ffcd26" strokeWidth="1.8" fill="none" opacity="0.6" />
          <circle cx="530" cy="305" r="3.5" fill="#ffcd26" />
          <circle cx="445" cy="305" r="2.5" fill="#ffcd26" className="terminal-dot-beacon" />
          <path d="M 395 255 L 445 305 L 530 305" stroke="#ffcd26" strokeWidth="2.4" fill="none" className="laser-conduit-stream-fast" />
        </g>

        {/* ========================================================================= */}
        {/* 02. CENTRAL HUB (HEXALEARN EMERALD, CYAN & DEEP NAVY ARCHITECTURE)        */}
        {/* ========================================================================= */}
        <g transform="translate(320, 175)">
          {/* Double Concentric Perimeter Lines */}
          <circle cx="0" cy="0" r="118" stroke="rgba(103, 200, 74, 0.3)" strokeWidth="1" strokeDasharray="5 8" />
          <circle cx="0" cy="0" r="108" stroke="#00d2d4" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="102" fill="url(#refHubGrad)" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" filter="url(#hubCoreGlow)" />

          {/* Orbiting Rotating Radar Scanner Beam */}
          <g transform={`rotate(${radarAngle} 0 0)`} opacity="0.45" pointerEvents="none">
            <line x1="0" y1="0" x2="100" y2="0" stroke="#00d2d4" strokeWidth="1.8" filter="url(#hubCoreGlow)" />
            <circle cx="100" cy="0" r="2.5" fill="#67C84A" />
          </g>

          {/* Dotted Ambient Pattern Behind Components */}
          <g opacity="0.35">
            {[-80, -60, -40, 40, 60, 80].map((x, i) => (
              <circle key={i} cx={x} cy="-60" r="1.5" fill="#00d2d4" />
            ))}
            {[-85, -65, 65, 85].map((x, i) => (
              <circle key={i} cx={x} cy="-45" r="1.5" fill="#67C84A" />
            ))}
          </g>

          {/* Upper-Left Radiating PCB Traces */}
          <g stroke="#00d2d4" strokeWidth="1.2" fill="none" opacity="0.8">
            <path d="M -50 -35 L -65 -50 L -65 -65" />
            <circle cx="-65" cy="-65" r="2" fill="#00d2d4" className="terminal-dot-beacon" />

            <path d="M -40 -45 L -50 -60 L -40 -70" />
            <circle cx="-40" cy="-70" r="2" fill="#67C84A" className="terminal-dot-beacon" />

            <path d="M -30 -55 L -35 -75" />
            <circle cx="-35" cy="-75" r="2" fill="#00d2d4" />
          </g>

          {/* Upper-Right Radiating PCB Traces */}
          <g stroke="#00d2d4" strokeWidth="1.2" fill="none" opacity="0.8">
            <path d="M 50 -35 L 65 -50 L 65 -65" />
            <circle cx="65" cy="-65" r="2" fill="#00d2d4" className="terminal-dot-beacon" />

            <path d="M 40 -45 L 50 -60 L 40 -70" />
            <circle cx="40" cy="-70" r="2" fill="#67C84A" className="terminal-dot-beacon" />

            <path d="M 30 -55 L 35 -75" />
            <circle cx="35" cy="-75" r="2" fill="#00d2d4" />
          </g>

          {/* LEFT FLANK: Server Blades with HexaLearn Status LEDs */}
          <g transform="translate(-74, -36)">
            {/* Blade 1 */}
            <rect x="0" y="0" width="30" height="15" rx="3" fill="#00183d" stroke="#00d2d4" strokeWidth="1.2" />
            <line x1="6" y1="5" x2="16" y2="5" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="6" y1="9.5" x2="14" y2="9.5" stroke="rgba(255,255,255,0.7)" strokeWidth="1" strokeLinecap="round" />
            <circle cx="21" cy="7.5" r="1.8" fill="#67C84A" className="server-led-green" />
            <circle cx="25.5" cy="7.5" r="1.8" fill="#00d2d4" className="server-led-cyan" />

            {/* Blade 2 */}
            <rect x="0" y="19" width="30" height="15" rx="3" fill="#00183d" stroke="#00d2d4" strokeWidth="1.2" />
            <line x1="6" y1="24" x2="16" y2="24" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="6" y1="28.5" x2="14" y2="28.5" stroke="rgba(255,255,255,0.7)" strokeWidth="1" strokeLinecap="round" />
            <circle cx="21" cy="26.5" r="1.8" fill="#67C84A" className="server-led-cyan" />
            <circle cx="25.5" cy="26.5" r="1.8" fill="#00d2d4" className="server-led-green" />

            {/* Blade 3 */}
            <rect x="0" y="38" width="30" height="15" rx="3" fill="#00183d" stroke="#00d2d4" strokeWidth="1.2" />
            <line x1="6" y1="43" x2="16" y2="43" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="6" y1="47.5" x2="14" y2="47.5" stroke="rgba(255,255,255,0.7)" strokeWidth="1" strokeLinecap="round" />
            <circle cx="21" cy="45.5" r="1.8" fill="#67C84A" className="server-led-green" />
            <circle cx="25.5" cy="45.5" r="1.8" fill="#00d2d4" className="server-led-cyan" />
          </g>

          {/* RIGHT FLANK: 3D Database Cylinder with Laser Scanning Wave */}
          <g transform="translate(44, -36)">
            {/* Top Cylinder Disc */}
            <ellipse cx="15" cy="7" rx="15" ry="6" fill="#ffffff" stroke="#004593" strokeWidth="1.2" />
            {/* Main Cylinder Body */}
            <path d="M 0 7 L 0 49 C 0 55, 30 55, 30 49 L 30 7 Z" fill="url(#refDbGrad)" stroke="#004593" strokeWidth="1.2" />
            {/* Tier Dividers */}
            <ellipse cx="15" cy="21" rx="15" ry="5.5" fill="none" stroke="#004593" strokeWidth="1.2" />
            <ellipse cx="15" cy="35" rx="15" ry="5.5" fill="none" stroke="#004593" strokeWidth="1.2" />
            <ellipse cx="15" cy="49" rx="15" ry="5.5" fill="#d1fae5" stroke="#004593" strokeWidth="1.2" />

            {/* Active Database Laser Scan Wave */}
            <ellipse cx="15" cy="24" rx="14" ry="4" fill="none" stroke="#67C84A" strokeWidth="1.8" className="db-scan-beam" />
          </g>

          {/* ========================================================================= */}
          {/* CENTERPIECE: SHIELD EMBLEM (SHORTENED BY 10PX AT THE BOTTOM)             */}
          {/* ========================================================================= */}
          <g transform="translate(0, -6)" className="shield-aura-active">
            {/* Outer White Bevel Accent (Bottom shortened from 86 to 76) */}
            <path
              d="M 0 -64 L 46 -36 L 46 14 C 46 48, 23 66, 0 76 C -23 66, -46 48, -46 14 L -46 -36 Z"
              fill="#ffffff"
              filter="url(#shieldShadowFilter)"
            />

            {/* Main Shield Body in Brand Green-to-Navy Gradient (Bottom shortened from 80 to 70) */}
            <path
              d="M 0 -60 L 42 -33 L 42 12 C 42 44, 21 60, 0 70 C -21 60, -42 44, -42 12 L -42 -33 Z"
              fill="url(#refShieldGradient)"
              stroke="#002252"
              strokeWidth="2.5"
            />

            {/* Inner Subtle Gloss Curve (Bottom shortened from 66 to 56) */}
            <path
              d="M 0 -52 L 35 -26 L 35 10 C 35 38, 18 48, 0 56 C -18 48, -35 38, -35 10 L -35 -26 Z"
              fill="none"
              stroke="rgba(255, 255, 255, 0.45)"
              strokeWidth="1.4"
            />

            {/* QUALITY CHECK & SECURITY LOCK EMBLEM */}
            <g transform="translate(0, -4)">
              {/* Padlock Shackle */}
              <path
                d="M -13 -12 L -13 -23 C -13 -32, 13 -32, 13 -23 L 13 -12"
                stroke="#ffffff"
                strokeWidth="4.5"
                strokeLinecap="round"
                fill="none"
              />
              {/* Padlock Body */}
              <rect x="-19" y="-12" width="38" height="32" rx="6" fill="#ffffff" />

              {/* Quality Verified Green Shield & Checkmark inside Lock Body */}
              <circle cx="0" cy="4" r="10" fill="#001738" />
              <path
                d="M -4 3.5 L -1 7 L 5 1"
                stroke="#67C84A"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>
          </g>

          {/* BOTTOM CORE: "QA & AI" GOVERNANCE MICROCHIP (Shifted up 10px to y: 64 to hug the shortened shield) */}
          <g transform="translate(0, 64)" className="ai-chip-active">
            {/* Microchip Body in HexaLearn Green */}
            <rect
              x="-26"
              y="-13"
              width="52"
              height="26"
              rx="5"
              fill="#3E8F2A"
              stroke="#001738"
              strokeWidth="1.8"
              filter="url(#hubCoreGlow)"
            />
            <rect x="-23" y="-10" width="46" height="20" rx="3.5" fill="#67C84A" />
            <text
              x="0"
              y="4.5"
              fill="#ffffff"
              fontSize="11"
              fontWeight="900"
              textAnchor="middle"
              letterSpacing="0.08em"
            >
              QA &amp; AI
            </text>

            {/* Radiating Pins in HexaLearn Cyan */}
            <line x1="-22" y1="-7" x2="-30" y2="-7" stroke="#00d2d4" strokeWidth="1.4" />
            <circle cx="-30" cy="-7" r="1.5" fill="#00d2d4" />
            <line x1="-22" y1="0" x2="-34" y2="0" stroke="#00d2d4" strokeWidth="1.4" />
            <circle cx="-34" cy="0" r="1.5" fill="#00d2d4" />
            <line x1="-22" y1="7" x2="-30" y2="7" stroke="#00d2d4" strokeWidth="1.4" />
            <circle cx="-30" cy="7" r="1.5" fill="#00d2d4" />

            <line x1="22" y1="-7" x2="30" y2="-7" stroke="#00d2d4" strokeWidth="1.4" />
            <circle cx="30" cy="-7" r="1.5" fill="#00d2d4" />
            <line x1="22" y1="0" x2="34" y2="0" stroke="#00d2d4" strokeWidth="1.4" />
            <circle cx="34" cy="0" r="1.5" fill="#00d2d4" />
            <line x1="22" y1="7" x2="30" y2="7" stroke="#00d2d4" strokeWidth="1.4" />
            <circle cx="30" cy="7" r="1.5" fill="#00d2d4" />

            {[-12, 0, 12].map((x, i) => (
              <React.Fragment key={i}>
                <line x1={x} y1="13" x2={x} y2="21" stroke="#00d2d4" strokeWidth="1.4" />
                <circle cx={x} cy="21" r="1.5" fill="#00d2d4" />
              </React.Fragment>
            ))}
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 03. SATELLITE PILLAR CARDS — ENHANCED HIGH-CONTRAST & 100% READABLE        */}
        {/* ========================================================================= */}

        {/* CARD 1: TOP-LEFT — QUALITY ASSURANCE & TESTING */}
        <g
          transform="translate(14, 42)"
          style={{ cursor: onSelectPillar ? 'pointer' : 'default' }}
          onClick={() => onSelectPillar && onSelectPillar('iso-9001')}
        >
          <rect x="0" y="0" width="134" height="118" rx="16" fill="url(#refCardGrad)" stroke="#67C84A" strokeWidth="1.6" />

          <g transform="translate(67, 36)">
            <rect x="-20" y="-20" width="40" height="40" rx="10" fill="rgba(103, 200, 74, 0.16)" stroke="#67C84A" strokeWidth="1.2" />
            <path d="M -10 0 L -3 7 L 10 -6" stroke="#67C84A" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" className="checkmark-gleam" />
            <circle cx="0" cy="0" r="16" stroke="rgba(103, 200, 74, 0.4)" strokeWidth="1" strokeDasharray="3 3" />
          </g>

          <line x1="24" y1="62" x2="110" y2="62" stroke="#67C84A" strokeWidth="1.5" strokeLinecap="round" className="accent-line-pulse" />

          {/* BOLD, CRISP & 100% READABLE TEXT */}
          <text x="67" y="80" fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle" letterSpacing="0.01em">
            QA 
          </text>
          <rect x="14" y="88" width="106" height="22" rx="11" fill="rgba(103, 200, 74, 0.16)" stroke="rgba(103, 200, 74, 0.45)" strokeWidth="1" />
          <text x="67" y="103" fill="#67C84A" fontSize="10.5" fontWeight="800" textAnchor="middle" letterSpacing="0.02em">
            {iso9001Fact.display || 'ISO 9001:2015'}
          </text>
        </g>

        {/* CARD 2: TOP-RIGHT — INFORMATION SECURITY */}
        <g
          transform="translate(492, 42)"
          style={{ cursor: onSelectPillar ? 'pointer' : 'default' }}
          onClick={() => onSelectPillar && onSelectPillar('iso-27001')}
        >
          <rect x="0" y="0" width="134" height="118" rx="16" fill="url(#refCardGrad)" stroke="#00d2d4" strokeWidth="1.6" />

          <g transform="translate(67, 36)">
            <rect x="-20" y="-20" width="40" height="40" rx="10" fill="rgba(0, 210, 212, 0.16)" stroke="#00d2d4" strokeWidth="1.2" />
            <path d="M -8 -3 L -8 -10 C -8 -15, 8 -15, 8 -10 L 8 -3" stroke="#00d2d4" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            <rect x="-12" y="-3" width="24" height="17" rx="3.5" fill="#00183d" stroke="#00d2d4" strokeWidth="1.4" />
            <circle cx="0" cy="5.5" r="2.5" fill="#00d2d4" />
          </g>

          <line x1="24" y1="62" x2="110" y2="62" stroke="#00d2d4" strokeWidth="1.5" strokeLinecap="round" className="accent-line-pulse" />

          {/* BOLD, CRISP & 100% READABLE TEXT */}
          <text x="67" y="80" fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle" letterSpacing="0.01em">
            Data Security
          </text>
          <rect x="8" y="88" width="118" height="22" rx="11" fill="rgba(0, 210, 212, 0.16)" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1" />
          <text x="67" y="103" fill="#00d2d4" fontSize="10" fontWeight="800" textAnchor="middle" letterSpacing="0.02em">
            {iso27001Fact.display || 'ISO/IEC 27001:2022'}
          </text>
        </g>

        {/* CARD 3: BOTTOM-LEFT — ACCESSIBILITY STANDARDS */}
        <g
          transform="translate(32, 305)"
          style={{ cursor: onSelectPillar ? 'pointer' : 'default' }}
          onClick={() => onSelectPillar && onSelectPillar('accessibility')}
        >
          <rect x="0" y="0" width="156" height="120" rx="16" fill="url(#refCardGrad)" stroke="#38bdf8" strokeWidth="1.5" />

          <g transform="translate(78, 36)">
            <circle cx="0" cy="0" r="18" fill="rgba(56, 189, 248, 0.16)" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="0" cy="-5" r="4.5" fill="#38bdf8" />
            <path d="M -11 11 C -11 4, 11 4, 11 11" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <line x1="-12" y1="2" x2="12" y2="2" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
          </g>

          <line x1="24" y1="62" x2="132" y2="62" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" className="accent-line-pulse" />

          {/* BOLD, CRISP & 100% READABLE TEXT */}
          <text x="78" y="80" fill="#ffffff" fontSize="12.5" fontWeight="800" textAnchor="middle" letterSpacing="0.01em">
            Accessibility
          </text>
          <rect x="10" y="88" width="136" height="22" rx="11" fill="rgba(56, 189, 248, 0.16)" stroke="rgba(56, 189, 248, 0.45)" strokeWidth="1" />
          <text x="78" y="103" fill="#38bdf8" fontSize="10" fontWeight="800" textAnchor="middle">
            WCAG, ADA &amp; 508
          </text>
        </g>

        {/* CARD 4: BOTTOM-CENTER — SERVICE CONFORMANCE */}
        <g transform="translate(242, 305)">
          <rect x="0" y="0" width="156" height="120" rx="16" fill="url(#refCardGrad)" stroke="#67C84A" strokeWidth="1.5" />

          <g transform="translate(78, 36)">
            <path
              d="M 0 -17 L 15 -8 L 15 5 C 15 14, 8 20, 0 23 C -8 20, -15 14, -15 5 L -15 -8 Z"
              fill="rgba(103, 200, 74, 0.18)"
              stroke="#67C84A"
              strokeWidth="1.8"
            />
            {/* Code Brackets */}
            <path d="M -7 -1 L -11 3 L -7 7" stroke="#67C84A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M 7 -1 L 11 3 L 7 7" stroke="#67C84A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>

          <line x1="24" y1="62" x2="132" y2="62" stroke="#67C84A" strokeWidth="1.5" strokeLinecap="round" className="accent-line-pulse" />

          {/* BOLD, CRISP & 100% READABLE TEXT */}
          <text x="78" y="80" fill="#ffffff" fontSize="12.5" fontWeight="800" textAnchor="middle" letterSpacing="0.01em">
            Service Conformance
          </text>
          <rect x="10" y="88" width="136" height="22" rx="11" fill="rgba(103, 200, 74, 0.16)" stroke="rgba(103, 200, 74, 0.45)" strokeWidth="1" />
          <text x="78" y="103" fill="#67C84A" fontSize="10" fontWeight="800" textAnchor="middle">
            eLearning &amp; Software QA
          </text>
        </g>

        {/* CARD 5: BOTTOM-RIGHT — 100% IP & CODE HANDOVER */}
        <g transform="translate(452, 305)">
          <rect x="0" y="0" width="156" height="120" rx="16" fill="url(#refCardGrad)" stroke="#ffcd26" strokeWidth="1.5" />

          <g transform="translate(78, 36)">
            <g transform={`rotate(${keyAngle} 0 0)`}>
              <circle cx="0" cy="0" r="17" stroke="rgba(255, 205, 38, 0.4)" strokeWidth="1.2" strokeDasharray="4 4" />
              <polygon points="11,-14 15,-10 8,-9" fill="#ffcd26" />
            </g>

            {/* Cryptographic Key */}
            <circle cx="-3" cy="-3" r="5" fill="#00183d" stroke="#ffcd26" strokeWidth="1.8" />
            <line x1="1" y1="1" x2="8" y2="8" stroke="#ffcd26" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="6" y1="6" x2="8" y2="4" stroke="#ffcd26" strokeWidth="1.8" strokeLinecap="round" />
          </g>

          <line x1="24" y1="62" x2="132" y2="62" stroke="#ffcd26" strokeWidth="1.5" strokeLinecap="round" className="accent-line-pulse" />

          {/* BOLD, CRISP & 100% READABLE TEXT */}
          <text x="78" y="80" fill="#ffffff" fontSize="12.5" fontWeight="800" textAnchor="middle" letterSpacing="0.01em">
            100% IP Ownership
          </text>
          <rect x="10" y="88" width="136" height="22" rx="11" fill="rgba(255, 205, 38, 0.16)" stroke="rgba(255, 205, 38, 0.45)" strokeWidth="1" />
          <text x="78" y="103" fill="#ffcd26" fontSize="10" fontWeight="800" textAnchor="middle">
            Full Code &amp; IP Transfer
          </text>
        </g>
      </svg>
    </div>
  );
};
