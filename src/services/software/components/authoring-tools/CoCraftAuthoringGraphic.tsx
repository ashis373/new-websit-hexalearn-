import React from 'react';

interface CoCraftAuthoringGraphicProps {
  className?: string;
}

export const CoCraftAuthoringGraphic: React.FC<CoCraftAuthoringGraphicProps> = ({
  className = ''
}) => {
  return (
    <div
      className={`cocraft-authoring-graphic-root ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '940px',
        margin: '0 auto',
        userSelect: 'none'
      }}
    >
      <style>{`
        @keyframes cocraftSignalFlow {
          0% { stroke-dashoffset: 40; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes cocraftPulseRing {
          0%, 100% { transform: scale(1); opacity: 0.35; }
          50% { transform: scale(1.06); opacity: 0.8; }
        }
        .cocraft-conduit {
          stroke-dasharray: 4 6;
          animation: cocraftSignalFlow 2.4s linear infinite;
        }
        .cocraft-pulse-ring {
          animation: cocraftPulseRing 3.2s ease-in-out infinite;
          transform-origin: 460px 280px;
        }
        .cocraft-window-card {
          transition: filter 0.22s ease, stroke 0.22s ease;
        }
        .cocraft-window-card:hover {
          filter: drop-shadow(0 12px 28px rgba(0, 210, 212, 0.25)) drop-shadow(0 0 16px rgba(244, 63, 94, 0.2)) !important;
        }
        .cocraft-node-icon {
          transition: transform 0.2s ease;
        }
        .cocraft-node-icon:hover {
          filter: drop-shadow(0 0 8px #FF7A00);
        }

        /* Complete SVG Illustration displays responsively on all screens */
        .cocraft-desktop-svg {
          display: block !important;
          width: 100% !important;
          max-width: 100% !important;
          height: auto !important;
        }
        .cocraft-mobile-svg {
          display: none !important;
        }
        @media (max-width: 880px) {
          .cocraft-desktop-svg {
            display: block !important;
            width: 100% !important;
            max-width: 100% !important;
            height: auto !important;
          }
          .cocraft-mobile-svg {
            display: none !important;
          }
        }
      `}</style>

      {/* =========================================================================
          DESKTOP BLUEPRINT VIEW (viewBox="0 0 920 560")
          - Center: CoCraf eLearning Authoring Ecosystem Glowing Hub with Orbital Badges
          - Radiating Bezier Conduits
          - 7 Surrounding Modern Authoring Tool Windows with High-Contrast Legible Content & Skeleton Dashes
      ========================================================================= */}
      <svg
        className="cocraft-desktop-svg"
        viewBox="0 0 920 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          maxWidth: '100%',
          height: 'auto',
          display: 'block',
          borderRadius: 'clamp(14px, 2.5vw, 24px)',
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(0, 8, 24, 0.75), 0 0 0 1px rgba(255, 255, 255, 0.08)'
        }}
        aria-label="HexaLearn CoCraf eLearning Authoring Ecosystem Workbench"
      >
        <defs>
          {/* Main Space Canvas Background */}
          <linearGradient id="cocraftCanvasBg" x1="0" y1="0" x2="920" y2="560" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#02091A" />
            <stop offset="45%" stopColor="#08142D" />
            <stop offset="100%" stopColor="#010714" />
          </linearGradient>

          {/* Central Hub Core Gradient */}
          <radialGradient id="hubCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#EEF2F6" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </radialGradient>

          {/* CoCraf Brand Gradient (Sunset to Amber Orange) */}
          <linearGradient id="cocraftBrandGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FF4500" />
            <stop offset="50%" stopColor="#FF7A00" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>

          {/* Tool Window Dark Card Background */}
          <linearGradient id="windowCardBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E1B38" />
            <stop offset="100%" stopColor="#09142A" />
          </linearGradient>

          {/* Subtle Window Border */}
          <linearGradient id="windowCardBorder" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.16)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.04)" />
          </linearGradient>

          {/* Orbital Badge Gradients */}
          <linearGradient id="badgePeach" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FED7AA" />
            <stop offset="100%" stopColor="#FDBA74" />
          </linearGradient>

          <linearGradient id="badgeCyan" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="100%" stopColor="#7DD3FC" />
          </linearGradient>

          <linearGradient id="badgeLavender" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E9D5FF" />
            <stop offset="100%" stopColor="#D8B4FE" />
          </linearGradient>

          {/* Drop Shadows */}
          <filter id="hubShadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="16" stdDeviation="24" floodColor="#000000" floodOpacity="0.75" />
            <feDropShadow dx="0" dy="0" stdDeviation="14" floodColor="#38BDF8" floodOpacity="0.25" />
          </filter>

          <filter id="badgeShadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.4" />
          </filter>

          <filter id="windowShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#000000" floodOpacity="0.55" />
          </filter>
        </defs>

        {/* 1. Base Canvas Background */}
        <rect width="920" height="560" rx="24" fill="url(#cocraftCanvasBg)" />

        {/* Ambient Backlight Nebulas */}
        <circle cx="460" cy="280" r="230" fill="#2563EB" opacity="0.12" filter="blur(80px)" />
        <circle cx="150" cy="100" r="140" fill="#49A429" opacity="0.08" filter="blur(70px)" />
        <circle cx="780" cy="100" r="140" fill="#38BDF8" opacity="0.09" filter="blur(70px)" />
        <circle cx="150" cy="460" r="140" fill="#F59E0B" opacity="0.08" filter="blur(70px)" />
        <circle cx="780" cy="460" r="140" fill="#10B981" opacity="0.08" filter="blur(70px)" />

        {/* Ambient Radial Grid Coordinates */}
        <g opacity="0.06" stroke="#38BDF8" strokeWidth="0.8">
          <circle cx="460" cy="280" r="170" fill="none" strokeDasharray="3 6" />
          <circle cx="460" cy="280" r="240" fill="none" strokeDasharray="3 6" />
          <circle cx="460" cy="280" r="310" fill="none" strokeDasharray="3 6" />
          <line x1="0" y1="280" x2="920" y2="280" strokeDasharray="3 6" />
          <line x1="460" y1="0" x2="460" y2="560" strokeDasharray="3 6" />
        </g>

        {/* =========================================================================
            2. RADIATING DATA CONDUITS (Connecting Center Hub to 7 Windows)
        ========================================================================= */}
        {/* Hub to Window 1 (Top-Left: Branching Logic) */}
        <path d="M 370 230 C 310 230, 280 120, 250 120" stroke="#FDBA74" strokeWidth="2" fill="none" className="cocraft-conduit" />
        {/* Hub to Window 2 (Mid-Left: Multimedia Timeline) */}
        <path d="M 345 270 C 300 270, 285 270, 255 270" stroke="#38BDF8" strokeWidth="2" fill="none" className="cocraft-conduit" />
        {/* Hub to Window 3 (Bottom-Left: Quiz Dashboard) */}
        <path d="M 370 330 C 320 330, 280 430, 255 430" stroke="#F43F5E" strokeWidth="2" fill="none" className="cocraft-conduit" />
        {/* Hub to Window 4 (Bottom-Center: Activity Dialog) */}
        <path d="M 460 375 L 460 430" stroke="#67C84A" strokeWidth="2" fill="none" className="cocraft-conduit" />
        {/* Hub to Window 5 (Bottom-Right: Video Interaction) */}
        <path d="M 550 330 C 600 330, 630 430, 665 430" stroke="#38BDF8" strokeWidth="2" fill="none" className="cocraft-conduit" />
        {/* Hub to Window 6 (Mid-Right: Slide Editor) */}
        <path d="M 575 270 C 610 270, 630 270, 665 270" stroke="#FDBA74" strokeWidth="2" fill="none" className="cocraft-conduit" />
        {/* Hub to Window 7 (Top-Right: Video Quiz) */}
        <path d="M 550 230 C 600 230, 630 120, 670 120" stroke="#C084FC" strokeWidth="2" fill="none" className="cocraft-conduit" />

        {/* =========================================================================
            3. SURROUNDING WORKSPACE WINDOWS (7 Clean IDE Panels)
            - Bold legible headers (11px-12px)
            - Key action points and metrics legible
            - Secondary prose represented by crisp UI skeleton dashes
        ========================================================================= */}

        {/* WINDOW 1 (TOP-LEFT): BRANCHING LOGIC EDITOR */}
        <g id="winBranching" className="cocraft-window-card" filter="url(#windowShadow)">
          <rect x="20" y="20" width="230" height="145" rx="14" fill="url(#windowCardBg)" stroke="url(#windowCardBorder)" strokeWidth="1" />
          
          {/* Header Bar */}
          <circle cx="34" cy="35" r="3.5" fill="#EF4444" />
          <circle cx="44" cy="35" r="3.5" fill="#F59E0B" />
          <circle cx="54" cy="35" r="3.5" fill="#10B981" />
          <text x="68" y="39" fill="#F8FAFC" fontSize="11" fontWeight="700">Branching Logic</text>

          {/* Root Decision Node */}
          <rect x="75" y="52" width="120" height="26" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.2" />
          <text x="135" y="68" fill="#E2E8F0" fontSize="9.5" fontWeight="700" textAnchor="middle">Scenario Start</text>

          {/* Connecting Branches */}
          <path d="M 135 78 L 135 88 M 70 88 L 200 88 M 70 88 L 70 98 M 200 88 L 200 98" stroke="#64748B" strokeWidth="1.2" />

          {/* Branch A: Pass Track */}
          <rect x="35" y="98" width="70" height="30" rx="6" fill="rgba(34, 197, 94, 0.2)" stroke="#22C55E" strokeWidth="1.2" />
          <text x="70" y="112" fill="#67C84A" fontSize="9" fontWeight="800" textAnchor="middle">Pass 80%+</text>
          {/* Skeleton dashed text representation */}
          <line x1="45" y1="120" x2="95" y2="120" stroke="#67C84A" strokeWidth="2" strokeDasharray="6 3" strokeLinecap="round" />

          {/* Branch B: Review Track */}
          <rect x="165" y="98" width="70" height="30" rx="6" fill="rgba(245, 158, 11, 0.18)" stroke="#F59E0B" strokeWidth="1.2" />
          <text x="200" y="112" fill="#FBBF24" fontSize="9" fontWeight="800" textAnchor="middle">Review</text>
          <line x1="175" y1="120" x2="225" y2="120" stroke="#FBBF24" strokeWidth="2" strokeDasharray="6 3" strokeLinecap="round" />

          {/* Footer Skeleton Line */}
          <line x1="35" y1="144" x2="115" y2="144" stroke="rgba(255,255,255,0.2)" strokeWidth="2.5" strokeDasharray="8 4" strokeLinecap="round" />
        </g>

        {/* WINDOW 2 (MID-LEFT): MULTIMEDIA TIMELINE EDITOR */}
        <g id="winTimeline" className="cocraft-window-card" filter="url(#windowShadow)">
          <rect x="10" y="195" width="245" height="155" rx="14" fill="url(#windowCardBg)" stroke="url(#windowCardBorder)" strokeWidth="1" />

          {/* Header */}
          <circle cx="24" cy="210" r="3.5" fill="#EF4444" />
          <circle cx="34" cy="210" r="3.5" fill="#F59E0B" />
          <circle cx="44" cy="210" r="3.5" fill="#10B981" />
          <text x="58" y="214" fill="#F8FAFC" fontSize="11" fontWeight="700">Timeline Editor</text>

          {/* Video Strip Preview Blocks */}
          <g transform="translate(24, 225)">
            <rect x="0" y="0" width="48" height="28" rx="4" fill="#001833" stroke="#38BDF8" strokeWidth="1" />
            <polygon points="21,10 29,14 21,18" fill="#38BDF8" />
            <rect x="54" y="0" width="48" height="28" rx="4" fill="#001833" stroke="#64748B" strokeWidth="0.8" />
            <rect x="108" y="0" width="48" height="28" rx="4" fill="#001833" stroke="#64748B" strokeWidth="0.8" />
            <rect x="162" y="0" width="54" height="28" rx="4" fill="#001833" stroke="#64748B" strokeWidth="0.8" />
          </g>

          {/* Timeline Tracks */}
          <g transform="translate(24, 264)">
            {/* Scrubber Ruler */}
            <line x1="0" y1="0" x2="216" y2="0" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            {[0, 36, 72, 108, 144, 180, 216].map((x, i) => (
              <line key={i} x1={x} y1="0" x2={x} y2="5" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
            ))}

            {/* Track 1: VIDEO */}
            <text x="0" y="16" fill="#94A3B8" fontSize="8.5" fontWeight="700">VIDEO</text>
            <rect x="42" y="8" width="174" height="12" rx="3" fill="rgba(56, 189, 248, 0.25)" stroke="#38BDF8" strokeWidth="0.8" />
            <line x1="50" y1="14" x2="200" y2="14" stroke="#38BDF8" strokeWidth="2" strokeDasharray="8 4" strokeLinecap="round" />

            {/* Track 2: AUDIO */}
            <text x="0" y="34" fill="#94A3B8" fontSize="8.5" fontWeight="700">AUDIO</text>
            <rect x="42" y="26" width="140" height="12" rx="3" fill="rgba(103, 200, 74, 0.25)" stroke="#67C84A" strokeWidth="0.8" />
            <line x1="50" y1="32" x2="165" y2="32" stroke="#67C84A" strokeWidth="2" strokeDasharray="6 3" strokeLinecap="round" />

            {/* Track 3: CUES */}
            <text x="0" y="52" fill="#94A3B8" fontSize="8.5" fontWeight="700">CUES</text>
            <rect x="70" y="44" width="55" height="12" rx="3" fill="rgba(244, 63, 94, 0.3)" stroke="#F43F5E" strokeWidth="0.8" />
            <text x="97" y="53" fill="#FFE4E6" fontSize="7.5" fontWeight="700" textAnchor="middle">@ 01:15</text>

            {/* Red Playhead Line */}
            <line x1="90" y1="-4" x2="90" y2="60" stroke="#EF4444" strokeWidth="1.8" />
            <polygon points="86,-4 94,-4 90,2" fill="#EF4444" />
          </g>

          {/* Footer Legible Timestamp */}
          <text x="24" y="338" fill="#38BDF8" fontSize="8.5" fontWeight="700">01:15 / 03:30</text>
          <line x1="88" y1="335" x2="235" y2="335" stroke="rgba(255,255,255,0.18)" strokeWidth="2" strokeDasharray="8 4" strokeLinecap="round" />
        </g>

        {/* WINDOW 3 (BOTTOM-LEFT): QUIZ BUILDER */}
        <g id="winQuiz" className="cocraft-window-card" filter="url(#windowShadow)">
          <rect x="20" y="380" width="235" height="155" rx="14" fill="url(#windowCardBg)" stroke="url(#windowCardBorder)" strokeWidth="1" />

          {/* Header */}
          <circle cx="34" cy="395" r="3.5" fill="#EF4444" />
          <circle cx="44" cy="395" r="3.5" fill="#F59E0B" />
          <circle cx="54" cy="395" r="3.5" fill="#10B981" />
          <text x="68" y="399" fill="#F8FAFC" fontSize="11" fontWeight="700">Quiz Builder</text>

          {/* Question Box with Legible Title + Skeleton Dashes */}
          <rect x="34" y="412" width="207" height="30" rx="6" fill="#1E293B" stroke="rgba(255,255,255,0.08)" />
          <text x="44" y="425" fill="#38BDF8" fontSize="8.5" fontWeight="700">Question 03</text>
          <line x1="105" y1="422" x2="225" y2="422" stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeDasharray="6 3" strokeLinecap="round" />
          <line x1="44" y1="434" x2="190" y2="434" stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeDasharray="6 3" strokeLinecap="round" />

          {/* Option A (Correct Answer) */}
          <rect x="34" y="448" width="207" height="22" rx="5" fill="rgba(34, 197, 94, 0.2)" stroke="#22C55E" strokeWidth="1" />
          <circle cx="46" cy="459" r="5" fill="#22C55E" />
          <text x="46" y="462" fill="#FFFFFF" fontSize="7" fontWeight="800" textAnchor="middle">✓</text>
          <text x="58" y="462" fill="#67C84A" fontSize="9" fontWeight="800">Answer A (Correct)</text>
          <line x1="150" y1="459" x2="225" y2="459" stroke="#67C84A" strokeWidth="2" strokeDasharray="6 3" strokeLinecap="round" />

          {/* Option B */}
          <rect x="34" y="474" width="207" height="20" rx="5" fill="#15213D" stroke="rgba(255,255,255,0.06)" />
          <circle cx="46" cy="484" r="5" fill="none" stroke="#64748B" strokeWidth="1" />
          <text x="58" y="487" fill="#94A3B8" fontSize="8.5" fontWeight="600">Answer B</text>
          <line x1="108" y1="484" x2="225" y2="484" stroke="rgba(255,255,255,0.18)" strokeWidth="2" strokeDasharray="6 3" strokeLinecap="round" />

          {/* Scoring Strip */}
          <g transform="translate(34, 502)">
            <rect width="85" height="18" rx="4" fill="rgba(245, 158, 11, 0.15)" stroke="#F59E0B" strokeWidth="0.8" />
            <text x="42" y="12" fill="#FBBF24" fontSize="8" fontWeight="800" textAnchor="middle">Score: 10</text>

            <rect x="95" y="0" width="112" height="18" rx="4" fill="#0284C7" />
            <text x="151" y="12" fill="#FFFFFF" fontSize="8" fontWeight="700" textAnchor="middle">Save Question</text>
          </g>
        </g>

        {/* WINDOW 4 (BOTTOM-CENTER): ACTIVITY BUILDER */}
        <g id="winActivityDialog" className="cocraft-window-card" filter="url(#windowShadow)">
          <rect x="320" y="430" width="280" height="115" rx="14" fill="url(#windowCardBg)" stroke="url(#windowCardBorder)" strokeWidth="1" />

          {/* Header */}
          <circle cx="334" cy="444" r="3.5" fill="#EF4444" />
          <circle cx="344" cy="444" r="3.5" fill="#F59E0B" />
          <circle cx="354" cy="444" r="3.5" fill="#10B981" />
          <text x="368" y="448" fill="#F8FAFC" fontSize="11" fontWeight="700">Activity Builder</text>

          {/* Interactive Form Fields */}
          <rect x="334" y="460" width="252" height="22" rx="5" fill="#0284C7" />
          <text x="346" y="474" fill="#FFFFFF" fontSize="9.5" fontWeight="800">Drag &amp; Drop Matching</text>
          <line x1="475" y1="471" x2="575" y2="471" stroke="#BAE6FD" strokeWidth="2" strokeDasharray="6 3" strokeLinecap="round" />

          <rect x="334" y="488" width="252" height="20" rx="5" fill="#15213D" stroke="rgba(255,255,255,0.08)" />
          <text x="346" y="501" fill="#CBD5E1" fontSize="9" fontWeight="600">Scenario Simulation</text>
          <line x1="465" y1="498" x2="575" y2="498" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="6 3" strokeLinecap="round" />

          {/* Bottom Compliance Badge */}
          <g transform="translate(334, 516)">
            <text x="0" y="18" fill="#67C84A" fontSize="8.5" fontWeight="700">✓ WCAG Compliant</text>
            <rect x="180" y="6" width="72" height="16" rx="4" fill="#3E8F2A" />
            <text x="216" y="17" fill="#FFFFFF" fontSize="7.5" fontWeight="700" textAnchor="middle">Deploy</text>
          </g>
        </g>

        {/* WINDOW 5 (BOTTOM-RIGHT): VIDEO INTERACTION BUILDER */}
        <g id="winVideoInteraction" className="cocraft-window-card" filter="url(#windowShadow)">
          <rect x="665" y="380" width="235" height="155" rx="14" fill="url(#windowCardBg)" stroke="url(#windowCardBorder)" strokeWidth="1" />

          {/* Header */}
          <circle cx="679" cy="395" r="3.5" fill="#EF4444" />
          <circle cx="689" cy="395" r="3.5" fill="#F59E0B" />
          <circle cx="699" cy="395" r="3.5" fill="#10B981" />
          <text x="713" y="399" fill="#F8FAFC" fontSize="11" fontWeight="700">Interactive Video</text>

          {/* Video Player Frame with Play Button */}
          <rect x="679" y="412" width="125" height="74" rx="6" fill="#00142A" stroke="#38BDF8" strokeWidth="1.2" />
          <circle cx="741" cy="449" r="14" fill="rgba(244, 63, 94, 0.3)" />
          <polygon points="738,443 748,449 738,455" fill="#F43F5E" />
          {/* Overlay Hotspot Tag */}
          <rect x="685" y="418" width="58" height="14" rx="3" fill="rgba(0,0,0,0.75)" />
          <text x="714" y="428" fill="#67C84A" fontSize="7.5" fontWeight="800" textAnchor="middle">@ 02:18</text>

          {/* Right Action Drawer */}
          <g transform="translate(812, 412)">
            <rect width="76" height="22" rx="4" fill="#1E293B" stroke="rgba(255,255,255,0.08)" />
            <text x="8" y="14" fill="#E2E8F0" fontSize="8" fontWeight="700">Pause Video</text>

            <rect y="26" width="76" height="22" rx="4" fill="rgba(244, 63, 94, 0.2)" stroke="#F43F5E" strokeWidth="0.8" />
            <text x="8" y="40" fill="#FDA4AF" fontSize="8" fontWeight="800">Trigger Quiz</text>

            <rect y="52" width="76" height="22" rx="4" fill="#1E293B" stroke="rgba(255,255,255,0.08)" />
            <line x1="12" y1="63" x2="64" y2="63" stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 3" strokeLinecap="round" />
          </g>

          {/* Bottom Action Button */}
          <g transform="translate(679, 498)">
            <rect width="209" height="22" rx="5" fill="#EA580C" />
            <text x="104" y="14" fill="#FFFFFF" fontSize="8.5" fontWeight="800" textAnchor="middle">
              ⚡ Link xAPI Telemetry
            </text>
          </g>
        </g>

        {/* WINDOW 6 (MID-RIGHT): SLIDE EDITOR */}
        <g id="winSlideEditor" className="cocraft-window-card" filter="url(#windowShadow)">
          <rect x="665" y="195" width="245" height="155" rx="14" fill="url(#windowCardBg)" stroke="url(#windowCardBorder)" strokeWidth="1" />

          {/* Header */}
          <circle cx="679" cy="210" r="3.5" fill="#EF4444" />
          <circle cx="689" cy="210" r="3.5" fill="#F59E0B" />
          <circle cx="699" cy="210" r="3.5" fill="#10B981" />
          <text x="713" y="214" fill="#F8FAFC" fontSize="11" fontWeight="700">Slide Editor</text>
          <rect x="846" y="204" width="52" height="15" rx="4" fill="#F97316" />
          <text x="872" y="215" fill="#FFFFFF" fontSize="8" fontWeight="800" textAnchor="middle">PUBLISH</text>

          {/* Left Slide Thumbnail Strip */}
          <g transform="translate(679, 226)">
            <rect x="0" y="0" width="34" height="24" rx="3" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.2" />
            <text x="17" y="15" fill="#38BDF8" fontSize="8.5" fontWeight="800" textAnchor="middle">01</text>

            <rect x="0" y="28" width="34" height="24" rx="3" fill="#15213D" stroke="rgba(255,255,255,0.08)" />
            <text x="17" y="43" fill="#94A3B8" fontSize="8.5" fontWeight="700" textAnchor="middle">02</text>

            <rect x="0" y="56" width="34" height="24" rx="3" fill="#15213D" stroke="rgba(255,255,255,0.08)" />
            <text x="17" y="71" fill="#94A3B8" fontSize="8.5" fontWeight="700" textAnchor="middle">03</text>
          </g>

          {/* Active Canvas Layout */}
          <g transform="translate(721, 226)">
            {/* Top Main Block */}
            <rect x="0" y="0" width="85" height="50" rx="5" fill="#1E293B" stroke="rgba(255,255,255,0.08)" />
            <text x="8" y="14" fill="#38BDF8" fontSize="8" fontWeight="800">Heading</text>
            <line x1="8" y1="22" x2="75" y2="22" stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeDasharray="6 3" strokeLinecap="round" />
            <line x1="8" y1="30" x2="60" y2="30" stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeDasharray="6 3" strokeLinecap="round" />

            {/* Video Card in Slide */}
            <rect x="92" y="0" width="85" height="50" rx="5" fill="#F97316" />
            <circle cx="134" cy="25" r="10" fill="#FFFFFF" />
            <polygon points="132,21 138,25 132,29" fill="#F97316" />

            {/* Bottom Content Block */}
            <rect x="0" y="56" width="177" height="40" rx="5" fill="#15213D" stroke="rgba(255,255,255,0.08)" />
            <line x1="12" y1="70" x2="165" y2="70" stroke="rgba(255,255,255,0.25)" strokeWidth="2.5" strokeDasharray="8 4" strokeLinecap="round" />
            <line x1="12" y1="82" x2="135" y2="82" stroke="rgba(255,255,255,0.25)" strokeWidth="2.5" strokeDasharray="8 4" strokeLinecap="round" />
          </g>

          <text x="679" y="340" fill="#38BDF8" fontSize="8" fontWeight="700">WYSIWYG Live Canvas</text>
          <line x1="775" y1="337" x2="895" y2="337" stroke="rgba(255,255,255,0.18)" strokeWidth="2" strokeDasharray="6 3" strokeLinecap="round" />
        </g>

        {/* WINDOW 7 (TOP-RIGHT): VIDEO QUIZ DASHBOARD */}
        <g id="winVideoQuiz" className="cocraft-window-card" filter="url(#windowShadow)">
          <rect x="670" y="20" width="230" height="145" rx="14" fill="url(#windowCardBg)" stroke="url(#windowCardBorder)" strokeWidth="1" />

          {/* Header */}
          <circle cx="684" cy="35" r="3.5" fill="#EF4444" />
          <circle cx="694" cy="35" r="3.5" fill="#F59E0B" />
          <circle cx="704" cy="35" r="3.5" fill="#10B981" />
          <text x="718" y="39" fill="#F8FAFC" fontSize="11" fontWeight="700">Video Quiz</text>
          <rect x="850" y="28" width="40" height="14" rx="4" fill="#F97316" />
          <text x="870" y="38" fill="#FFFFFF" fontSize="7" fontWeight="800" textAnchor="middle">NEW</text>

          {/* Left Mini Sidebar */}
          <rect x="684" y="50" width="30" height="78" rx="4" fill="#15213D" />
          <circle cx="699" cy="62" r="4" fill="#38BDF8" />
          <circle cx="699" cy="76" r="4" fill="#94A3B8" />
          <circle cx="699" cy="90" r="4" fill="#94A3B8" />

          {/* Main Question Config */}
          <g transform="translate(720, 50)">
            <rect x="0" y="0" width="168" height="78" rx="6" fill="#1E293B" stroke="rgba(255,255,255,0.08)" />
            <text x="10" y="16" fill="#E2E8F0" fontSize="8.5" fontWeight="800">Checkpoint Gate</text>
            
            {/* Checklist options */}
            <rect x="10" y="22" width="148" height="15" rx="3" fill="#15213D" />
            <circle cx="18" cy="29" r="3" fill="#22C55E" />
            <text x="26" y="33" fill="#67C84A" fontSize="7.5" fontWeight="700">Pass Score: 80%</text>

            <rect x="10" y="41" width="148" height="15" rx="3" fill="#15213D" />
            <circle cx="18" cy="48" r="3" fill="#38BDF8" />
            <text x="26" y="52" fill="#BAE6FD" fontSize="7.5" fontWeight="700">LMS Gradebook Sync</text>

            <rect x="10" y="60" width="85" height="14" rx="3" fill="#0284C7" />
            <text x="52" y="70" fill="#FFFFFF" fontSize="7" fontWeight="700" textAnchor="middle">Save Gate</text>
          </g>

          <line x1="684" y1="140" x2="880" y2="140" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="8 4" strokeLinecap="round" />
        </g>

        {/* =========================================================================
            4. ORBITAL SATELLITE BADGES (Floating Around Hub with Badges from Image)
        ========================================================================= */}
        {/* Badge 1: Branching Icon (Top-Left) */}
        <g className="cocraft-node-icon" filter="url(#badgeShadow)" transform="translate(350, 190)">
          <rect width="36" height="36" rx="10" fill="url(#badgePeach)" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="18" cy="12" r="3.5" fill="#C2410C" />
          <circle cx="12" cy="24" r="3" fill="#C2410C" />
          <circle cx="24" cy="24" r="3" fill="#C2410C" />
          <path d="M 18 15 V 19 M 18 19 L 12 21 M 18 19 L 24 21" stroke="#C2410C" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Badge 2: Fullscreen/Canvas Icon (Top-Center) */}
        <g className="cocraft-node-icon" filter="url(#badgeShadow)" transform="translate(442, 168)">
          <rect width="36" height="36" rx="10" fill="url(#badgeCyan)" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M 12 16 V 12 H 16 M 24 12 H 20 M 24 12 V 16 M 12 20 V 24 H 16 M 20 24 H 24 V 20" stroke="#0369A1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="15" y="15" width="6" height="6" rx="1" fill="#0369A1" />
        </g>

        {/* Badge 3: Video Timeline Icon (Top-Right) */}
        <g className="cocraft-node-icon" filter="url(#badgeShadow)" transform="translate(532, 190)">
          <rect width="36" height="36" rx="10" fill="url(#badgePeach)" stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="10" y="11" width="16" height="14" rx="2.5" fill="none" stroke="#C2410C" strokeWidth="1.5" />
          <polygon points="16,15 22,18 16,21" fill="#C2410C" />
        </g>

        {/* Badge 4: Layers / Slide Icon (Middle-Right) */}
        <g className="cocraft-node-icon" filter="url(#badgeShadow)" transform="translate(555, 262)">
          <rect width="36" height="36" rx="10" fill="url(#badgeLavender)" stroke="#FFFFFF" strokeWidth="1.5" />
          <polygon points="18,11 26,15 18,19 10,15" fill="#7E22CE" />
          <path d="M 10 19 L 18 23 L 26 19" stroke="#7E22CE" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M 10 23 L 18 27 L 26 23" stroke="#7E22CE" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </g>

        {/* Badge 5: Interactive Video Hotspot Icon (Bottom-Right) */}
        <g className="cocraft-node-icon" filter="url(#badgeShadow)" transform="translate(530, 336)">
          <rect width="36" height="36" rx="10" fill="url(#badgePeach)" stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="9" y="11" width="18" height="14" rx="2.5" fill="none" stroke="#C2410C" strokeWidth="1.6" />
          <polygon points="16,14.5 22,18 16,21.5" fill="#C2410C" />
          <circle cx="23" cy="11" r="2.5" fill="#EF4444" />
        </g>

        {/* Badge 6: Code / Embed Icon (Bottom-Center) */}
        <g className="cocraft-node-icon" filter="url(#badgeShadow)" transform="translate(442, 355)">
          <rect width="36" height="36" rx="10" fill="url(#badgeCyan)" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M 14 18 L 10 22 L 14 26 M 22 18 L 26 22 L 22 26" stroke="#0369A1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="19" y1="16" x2="17" y2="28" stroke="#0369A1" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Badge 7: Quiz / Checklist Assessment Icon (Bottom-Left) */}
        <g className="cocraft-node-icon" filter="url(#badgeShadow)" transform="translate(350, 336)">
          <rect width="36" height="36" rx="10" fill="url(#badgeCyan)" stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="9" y="8" width="18" height="20" rx="3" fill="none" stroke="#0284C7" strokeWidth="1.5" />
          <path d="M 12 13 L 14 15 L 17 12" stroke="#0284C7" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="19" y1="14" x2="24" y2="14" stroke="#0284C7" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M 12 18 L 14 20 L 17 17" stroke="#0284C7" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="19" y1="19" x2="24" y2="19" stroke="#0284C7" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M 12 23 L 14 25 L 17 22" stroke="#0284C7" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="19" y1="24" x2="24" y2="24" stroke="#0284C7" strokeWidth="1.4" strokeLinecap="round" />
        </g>

        {/* Badge 8: Video Player Icon (Middle-Left) */}
        <g className="cocraft-node-icon" filter="url(#badgeShadow)" transform="translate(328, 262)">
          <rect width="36" height="36" rx="10" fill="url(#badgePeach)" stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="11" y="12" width="14" height="12" rx="2" fill="none" stroke="#C2410C" strokeWidth="1.5" />
          <polygon points="16,15 20,18 16,21" fill="#C2410C" />
        </g>

        {/* =========================================================================
            5. CENTRAL CoCRAF ECOSYSTEM HUB
            Positioned at cx: 460, cy: 280
            - Fixed exact naming: "CoCraf"
            - Crisp, large, bold typography
        ========================================================================= */}
        <g id="cocraftCenterHub" filter="url(#hubShadow)">
          {/* Animated Outer Pulse Halos */}
          <circle cx="460" cy="280" r="105" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.5" strokeDasharray="4 6" className="cocraft-pulse-ring" fill="none" />
          <circle cx="460" cy="280" r="92" stroke="rgba(249, 115, 22, 0.25)" strokeWidth="1" fill="none" />

          {/* Outer Rotating Ring Track */}
          <circle cx="460" cy="280" r="82" fill="#0E1B38" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1.5" />

          {/* Main White Central Glowing Hub Circle */}
          <circle cx="460" cy="280" r="72" fill="url(#hubCoreGlow)" stroke="#FFFFFF" strokeWidth="2.5" />

          {/* Eyebrow Label */}
          <text
            x="460"
            y="240"
            fill="#0369A1"
            fontSize="8.5"
            fontWeight="800"
            textAnchor="middle"
            letterSpacing="0.14em"
            fontFamily="monospace"
          >
            HEXALEARN
          </text>

          {/* EXACT "CoCraf" BRAND TYPOGRAPHY (Requested by user) */}
          <text
            x="460"
            y="273"
            fill="url(#cocraftBrandGrad)"
            fontSize="28"
            fontWeight="900"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
            letterSpacing="-0.02em"
          >
            CoCraf
          </text>

          {/* Subtitle from Reference Image: "eLearning Authoring Ecosystem" */}
          <text
            x="460"
            y="292"
            fill="#0F172A"
            fontSize="9.5"
            fontWeight="800"
            textAnchor="middle"
            fontFamily="sans-serif"
          >
            Authoring Ecosystem
          </text>

          {/* Active Standard Indicator Pill */}
          <g transform="translate(415, 308)">
            <rect width="90" height="16" rx="8" fill="#00142A" />
            <circle cx="10" cy="8" r="3" fill="#22C55E" />
            <text x="18" y="11" fill="#A7F3D0" fontSize="7.5" fontWeight="700" fontFamily="sans-serif">
              SCORM • xAPI
            </text>
          </g>
        </g>
      </svg>

      {/* =========================================================================
          MOBILE RESPONSIVE VIEW (< 880px)
          - High-contrast CoCraf authoring architecture stack
          - Legible text with clean skeleton placeholder dashes
      ========================================================================= */}
      {/* =========================================================================
          MOBILE RESPONSIVE VIEW (< 880px Viewports)
          - Self-contained gradients & filters to ensure 100% reliable rendering on mobile
          - Clean vertical flow with high-contrast authoring cards
      ========================================================================= */}
      <svg
        className="cocraft-mobile-svg"
        viewBox="0 0 420 740"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="HexaLearn CoCraf Mobile View"
        style={{
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 20px 50px rgba(0, 8, 24, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.08)'
        }}
      >
        <defs>
          <linearGradient id="mobCocraftCanvasBg" x1="0" y1="0" x2="420" y2="740" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#02091A" />
            <stop offset="45%" stopColor="#08142D" />
            <stop offset="100%" stopColor="#010714" />
          </linearGradient>
          <radialGradient id="mobHubCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#EEF2F6" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </radialGradient>
          <linearGradient id="mobCocraftBrandGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FF4500" />
            <stop offset="50%" stopColor="#FF7A00" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <linearGradient id="mobWindowCardBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E1B38" />
            <stop offset="100%" stopColor="#09142A" />
          </linearGradient>
          <linearGradient id="mobWindowCardBorder" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.16)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.04)" />
          </linearGradient>
          <filter id="mobHubShadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="8" stdDeviation="14" floodColor="#000000" floodOpacity="0.75" />
            <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="#38BDF8" floodOpacity="0.3" />
          </filter>
        </defs>

        <rect width="420" height="740" rx="20" fill="url(#mobCocraftCanvasBg)" />

        {/* 1. Mobile Central CoCraf Hub */}
        <g transform="translate(210, 100)">
          <circle cx="0" cy="0" r="82" fill="url(#mobHubCoreGlow)" stroke="#FFFFFF" strokeWidth="2.5" filter="url(#mobHubShadow)" />
          <text x="0" y="-35" fill="#0369A1" fontSize="9" fontWeight="800" textAnchor="middle" letterSpacing="0.12em" fontFamily="monospace">
            HEXALEARN
          </text>
          <text x="0" y="2" fill="url(#mobCocraftBrandGrad)" fontSize="32" fontWeight="900" textAnchor="middle" fontFamily="sans-serif" letterSpacing="-0.02em">
            CoCraf
          </text>
          <text x="0" y="24" fill="#0F172A" fontSize="11" fontWeight="800" textAnchor="middle">
            Authoring Ecosystem
          </text>
          <rect x="-48" y="44" width="96" height="18" rx="9" fill="#00142A" />
          <text x="0" y="56" fill="#A7F3D0" fontSize="8.5" fontWeight="700" textAnchor="middle">● SCORM &amp; xAPI</text>
        </g>

        {/* Connecting Line Down */}
        <line x1="210" y1="190" x2="210" y2="215" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="4 4" className="cocraft-conduit" />

        {/* 2. Mobile Card 1: Branching Logic */}
        <g transform="translate(20, 215)">
          <rect width="380" height="110" rx="14" fill="url(#mobWindowCardBg)" stroke="url(#mobWindowCardBorder)" strokeWidth="1" />
          <circle cx="20" cy="20" r="4" fill="#EF4444" />
          <circle cx="32" cy="20" r="4" fill="#F59E0B" />
          <circle cx="44" cy="20" r="4" fill="#10B981" />
          <text x="58" y="24" fill="#F8FAFC" fontSize="13" fontWeight="800">Branching Logic</text>

          <rect x="20" y="42" width="160" height="48" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.2" />
          <text x="32" y="62" fill="#E2E8F0" fontSize="11" fontWeight="800">Pass 80%+</text>
          <line x1="32" y1="74" x2="150" y2="74" stroke="#67C84A" strokeWidth="2.5" strokeDasharray="6 3" strokeLinecap="round" />

          <rect x="200" y="42" width="160" height="48" rx="6" fill="rgba(245, 158, 11, 0.16)" stroke="#F59E0B" strokeWidth="1.2" />
          <text x="212" y="62" fill="#FBBF24" fontSize="11" fontWeight="800">Review Track</text>
          <line x1="212" y1="74" x2="330" y2="74" stroke="#FBBF24" strokeWidth="2.5" strokeDasharray="6 3" strokeLinecap="round" />
        </g>

        {/* Connecting Line Down */}
        <line x1="210" y1="325" x2="210" y2="350" stroke="#F97316" strokeWidth="2.5" strokeDasharray="4 4" className="cocraft-conduit" />

        {/* 3. Mobile Card 2: Multimedia Timeline */}
        <g transform="translate(20, 350)">
          <rect width="380" height="115" rx="14" fill="url(#mobWindowCardBg)" stroke="url(#mobWindowCardBorder)" strokeWidth="1" />
          <circle cx="20" cy="20" r="4" fill="#EF4444" />
          <circle cx="32" cy="20" r="4" fill="#F59E0B" />
          <circle cx="44" cy="20" r="4" fill="#10B981" />
          <text x="58" y="24" fill="#F8FAFC" fontSize="13" fontWeight="800">Timeline Editor</text>

          <rect x="20" y="45" width="340" height="22" rx="4" fill="rgba(56, 189, 248, 0.25)" stroke="#38BDF8" strokeWidth="0.8" />
          <text x="30" y="60" fill="#E0F2FE" fontSize="10.5" fontWeight="700">VIDEO TRACK</text>
          <line x1="120" y1="56" x2="340" y2="56" stroke="#38BDF8" strokeWidth="2" strokeDasharray="6 3" strokeLinecap="round" />

          <rect x="20" y="74" width="280" height="22" rx="4" fill="rgba(103, 200, 74, 0.25)" stroke="#67C84A" strokeWidth="0.8" />
          <text x="30" y="89" fill="#DCFCE7" fontSize="10.5" fontWeight="700">AUDIO TRACK</text>
          <line x1="120" y1="85" x2="280" y2="85" stroke="#67C84A" strokeWidth="2" strokeDasharray="6 3" strokeLinecap="round" />
        </g>

        {/* Connecting Line Down */}
        <line x1="210" y1="465" x2="210" y2="490" stroke="#67C84A" strokeWidth="2.5" strokeDasharray="4 4" className="cocraft-conduit" />

        {/* 4. Mobile Card 3: Quiz & Interactions */}
        <g transform="translate(20, 490)">
          <rect width="380" height="110" rx="14" fill="url(#mobWindowCardBg)" stroke="url(#mobWindowCardBorder)" strokeWidth="1" />
          <circle cx="20" cy="20" r="4" fill="#EF4444" />
          <circle cx="32" cy="20" r="4" fill="#F59E0B" />
          <circle cx="44" cy="20" r="4" fill="#10B981" />
          <text x="58" y="24" fill="#F8FAFC" fontSize="13" fontWeight="800">Quiz &amp; Knowledge Gates</text>

          <rect x="20" y="44" width="340" height="26" rx="5" fill="rgba(34, 197, 94, 0.2)" stroke="#22C55E" strokeWidth="1.2" />
          <text x="30" y="61" fill="#67C84A" fontSize="11" fontWeight="800">✓ xAPI &amp; cmi5 Automated Ingestion</text>

          <text x="20" y="94" fill="#94A3B8" fontSize="10.5" fontWeight="600">✓ WCAG, ADA, and 508 compliance</text>
        </g>

        {/* Connecting Line Down */}
        <line x1="210" y1="600" x2="210" y2="625" stroke="#C084FC" strokeWidth="2.5" strokeDasharray="4 4" className="cocraft-conduit" />

        {/* 5. Mobile Card 4: Slide Editor & Multi-Tenant Publishing */}
        <g transform="translate(20, 625)">
          <rect width="380" height="95" rx="14" fill="url(#mobWindowCardBg)" stroke="url(#mobWindowCardBorder)" strokeWidth="1" />
          <circle cx="20" cy="20" r="4" fill="#EF4444" />
          <circle cx="32" cy="20" r="4" fill="#F59E0B" />
          <circle cx="44" cy="20" r="4" fill="#10B981" />
          <text x="58" y="24" fill="#F8FAFC" fontSize="13" fontWeight="800">One-Click Publishing Pipeline</text>

          <g transform="translate(20, 42)">
            <rect width="105" height="32" rx="6" fill="#0284C7" />
            <text x="52.5" y="20" fill="#FFFFFF" fontSize="10" fontWeight="800" textAnchor="middle">SCORM 1.2/2004</text>

            <rect x="115" width="105" height="32" rx="6" fill="#4338CA" />
            <text x="167.5" y="20" fill="#FFFFFF" fontSize="10" fontWeight="800" textAnchor="middle">xAPI &amp; cmi5</text>

            <rect x="230" width="110" height="32" rx="6" fill="#15803D" />
            <text x="285" y="20" fill="#FFFFFF" fontSize="10" fontWeight="800" textAnchor="middle">HTML5 Web App</text>
          </g>
        </g>
      </svg>
    </div>
  );
};
