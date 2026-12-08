import React from 'react';
import { useBusinessFact } from '../../../services/businessFacts';

interface LocalizationHeroGraphicProps {
  className?: string;
}

/**
 * LocalizationHeroGraphic
 * High-octane, visually unmistakable eLearning Localization & Translation SVG graphic.
 * 
 * Synthesizes the two key motifs with razor-sharp clarity:
 * 1. Cyber eLearning Console (Image 1):
 *    - Prominent, crystal-clear "eLearning" typography
 *    - Broadcasting Wi-Fi icon
 *    - Glowing neon coral/orange triangle PLAY button
 *    - Multilingual voiceover equalizer bars & progress tracks
 *    - Conduits routed below y=235 so no dashed lines pass through the flags
 * 
 * 2. 3D Illuminated "TRANSLATE" Key & 7 Uniform International Flags (Image 2):
 *    - The word "TRANSLATE" is positioned on the front surface of the keycap (y=329), completely unobstructed and 100% visible
 *    - The brass stand sits on the top surface at (550, 282), well above the text with zero overlap
 *    - UK Flag positioned at translate(400, 125) with line connecting to its bottom edge at (430, 155)
 *    - 7 distinct national flags fanned out in a balanced radial arc
 * 
 * 3. High-Legibility Enterprise Telemetry Badges:
 *    - Large, prominent, bold font sizes for HexaLearn Global, Accessibility Standard (WCAG, ADA, and 508 compliance),
 *      and Security & Data Integrity (ISO/IEC 27001:2022).
 */
export const LocalizationHeroGraphic: React.FC<LocalizationHeroGraphicProps> = ({
  className = ''
}) => {
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  return (
    <div
      className={`localization-hero-graphic-wrap ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '760px',
        margin: '0 auto',
        padding: '1.25rem',
        borderRadius: '24px',
        backgroundColor: '#000c22',
        backgroundImage: `
          radial-gradient(ellipse at 50% 50%, #001942 0%, #000c22 70%, #000511 100%),
          linear-gradient(to right, rgba(0, 210, 212, 0.04) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(0, 210, 212, 0.04) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 36px 36px, 36px 36px',
        border: '1.5px solid rgba(0, 210, 212, 0.35)',
        boxShadow: '0 30px 90px rgba(0, 4, 16, 0.95), 0 0 50px rgba(0, 210, 212, 0.12)',
        backdropFilter: 'blur(16px)',
        overflow: 'hidden',
        boxSizing: 'border-box'
      }}
      aria-label="HexaLearn eLearning Global Localization and Translation Engine: Cyber eLearning console mixed with illuminated TRANSLATE keycap and 7 uniform international flags"
      role="img"
    >
      <style>{`
        @keyframes locConduitFlow {
          from { stroke-dashoffset: 40; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes locFlagSway {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }
        @keyframes locPlayPulse {
          0%, 100% { filter: drop-shadow(0 0 4px #ff6b35); }
          50% { filter: drop-shadow(0 0 12px #ff8c42); }
        }
        .loc-conduit-anim { stroke-dasharray: 6 4; animation: locConduitFlow 2.5s linear infinite; }
        .loc-play-pulse { animation: locPlayPulse 2.4s ease-in-out infinite; }
        .loc-sway-1 { animation: locFlagSway 3.6s ease-in-out infinite; }
        .loc-sway-2 { animation: locFlagSway 4.2s ease-in-out infinite 0.5s; }
        .loc-sway-3 { animation: locFlagSway 3.9s ease-in-out infinite 1s; }
      `}</style>

      {/* Ambient Backdrop Highlights */}
      <div
        style={{
          position: 'absolute',
          top: '5%',
          left: '10%',
          width: '280px',
          height: '280px',
          background: 'radial-gradient(circle, rgba(0, 210, 212, 0.12) 0%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '10%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(0, 119, 182, 0.18) 0%, transparent 70%)',
          filter: 'blur(55px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      {/* Main SVG Vector Canvas */}
      <svg
        viewBox="0 0 760 495"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          position: 'relative',
          zIndex: 2,
          overflow: 'visible'
        }}
      >
        <defs>
          {/* Clean Drop Shadow */}
          <filter id="cleanPanelShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#000000" floodOpacity="0.75" />
          </filter>

          <filter id="cleanFlagShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000000" floodOpacity="0.5" />
          </filter>

          <linearGradient id="locKeyTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00c0f0" />
            <stop offset="50%" stopColor="#0096c7" />
            <stop offset="100%" stopColor="#0077b6" />
          </linearGradient>

          <linearGradient id="locKeyFrontGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0077b6" />
            <stop offset="100%" stopColor="#003566" />
          </linearGradient>

          <linearGradient id="locKeySideGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00b4d8" />
            <stop offset="100%" stopColor="#023e8a" />
          </linearGradient>

          <linearGradient id="locDarkKeyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          <linearGradient id="locBrassStandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffe066" />
            <stop offset="50%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#8c6d1f" />
          </linearGradient>

          <linearGradient id="locGoldPoleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffe680" />
            <stop offset="50%" stopColor="#fff3b0" />
            <stop offset="100%" stopColor="#b38600" />
          </linearGradient>

          <linearGradient id="locFlagRippleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.2" />
            <stop offset="30%" stopColor="#000000" stopOpacity="0.08" />
            <stop offset="65%" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.12" />
          </linearGradient>

          <pattern id="locSubtleGrid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(0, 210, 212, 0.04)" strokeWidth="0.8" />
            <circle cx="0" cy="0" r="0.8" fill="rgba(0, 210, 212, 0.12)" />
          </pattern>
        </defs>

        {/* Subtle Cyber Grid */}
        <rect width="760" height="495" fill="url(#locSubtleGrid)" />

        {/* Background Circuit Tracks */}
        <g opacity="0.45">
          <path d="M 24 35 H 120 L 150 65 H 220" stroke="#00d2d4" strokeWidth="1" fill="none" />
          <circle cx="24" cy="35" r="2.5" fill="#00d2d4" />
        </g>

        {/* =========================================================================
            01. LEFT SIDE: eLearning CYBER SCREEN (Ends at x=395, clear of UK flag)
        ========================================================================= */}
        <g transform="translate(40, 40)" filter="url(#cleanPanelShadow)">
          {/* Terminal Bezel */}
          <rect x="0" y="0" width="355" height="240" rx="16" fill="#020e24" stroke="#00d2d4" strokeWidth="1.6" />
          {/* Inner Display Area */}
          <rect x="4" y="4" width="347" height="232" rx="12" fill="#010816" />
          <rect x="4" y="4" width="347" height="232" rx="12" fill="url(#locSubtleGrid)" opacity="0.3" />

          {/* Screen Header Bar */}
          <g transform="translate(16, 16)">
            <circle cx="4" cy="4" r="3.5" fill="#25D366" />
            <text x="14" y="7" fill="#38bdf8" fontSize="8" fontFamily="'Inter', monospace" fontWeight="700" letterSpacing="1">
              HEXALEARN / LMS-LOC v4.8
            </text>

            {/* Realtime Sync Chip */}
            <rect x="235" y="-3" width="86" height="15" rx="3" fill="#001a33" stroke="#00d2d4" strokeWidth="0.8" />
            <text x="278" y="8" fill="#00d2d4" fontSize="7.5" fontFamily="'Inter', sans-serif" fontWeight="700" textAnchor="middle">
              ● Realtime sync
            </text>
          </g>

          {/* Wi-Fi / Broadcast Waves */}
          <g transform="translate(177, 48)">
            <circle cx="0" cy="18" r="2.8" fill="#ffffff" />
            <path d="M -9 12 A 12 12 0 0 1 9 12" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M -16 6 A 20 20 0 0 1 16 6" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M -23 0 A 28 28 0 0 1 23 0" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* BOLD "eLearning" TYPOGRAPHY (CRISP & CLEAR) */}
          <g transform="translate(177, 106)">
            <text x="0" y="0" textAnchor="middle" fill="#ffffff" fontSize="31" fontFamily="'Inter', 'Montserrat', sans-serif" fontWeight="900" letterSpacing="2">
              eLearning
            </text>
            <line x1="-90" y1="12" x2="90" y2="12" stroke="#00d2d4" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="-35" y1="12" x2="35" y2="12" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Mission Subtext & Play Button */}
          <g transform="translate(18, 138)">
            <g transform="translate(22, 28)" className="loc-play-pulse" style={{ cursor: 'pointer' }}>
              <polygon points="-8,-15 16,0 -8,15" fill="rgba(255, 107, 53, 0.12)" stroke="#ff6b35" strokeWidth="2.4" strokeLinejoin="round" />
              <polygon points="-4,-9 8,0 -4,9" fill="#ff6b35" />
            </g>

            <g transform="translate(62, 16)">
              <text x="0" y="0" fill="#f1f5f9" fontSize="8" fontFamily="'Inter', sans-serif" fontWeight="600">
                "Democratizing and localizing enterprise digital education
              </text>
              <text x="0" y="13" fill="#94a3b8" fontSize="7.5" fontFamily="'Inter', sans-serif" fontWeight="500">
                allowing diverse global teams anywhere to learn seamlessly."
              </text>
            </g>
          </g>

          {/* Bottom Audio Equalizer & Progress Bar */}
          <g transform="translate(18, 198)">
            <rect x="0" y="0" width="315" height="4" rx="2" fill="#1e293b" />
            <rect x="0" y="0" width="205" height="4" rx="2" fill="#25D366" />
            <circle cx="205" cy="2" r="4.5" fill="#ffffff" stroke="#25D366" strokeWidth="1.8" />

            <g transform="translate(0, 14)">
              <line x1="0" y1="10" x2="0" y2="3" stroke="#00d2d4" strokeWidth="2" strokeLinecap="round" />
              <line x1="5" y1="10" x2="5" y2="1" stroke="#00d2d4" strokeWidth="2" strokeLinecap="round" />
              <line x1="10" y1="10" x2="10" y2="5" stroke="#25D366" strokeWidth="2" strokeLinecap="round" />
              <line x1="15" y1="10" x2="15" y2="0" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
              <line x1="20" y1="10" x2="20" y2="4" stroke="#25D366" strokeWidth="2" strokeLinecap="round" />
              <line x1="25" y1="10" x2="25" y2="2" stroke="#00d2d4" strokeWidth="2" strokeLinecap="round" />
              <text x="35" y="8" fill="#94a3b8" fontSize="7.5" fontFamily="'Inter', sans-serif" fontWeight="600">
                Multilingual VO &amp; subtitles active
              </text>
            </g>

            <g transform="translate(215, 10)">
              <rect x="0" y="-3" width="100" height="16" rx="3" fill="#002b16" stroke="#25D366" strokeWidth="0.8" />
              <text x="50" y="8" fill="#25D366" fontSize="7" fontFamily="'Inter', sans-serif" fontWeight="800" textAnchor="middle">
                en ➔ es/de/ja/ar/fr
              </text>
            </g>
          </g>

          {/* Multimedia App Icons */}
          <g transform="translate(322, 34)">
            <rect x="-10" y="0" width="20" height="19" rx="3" fill="#0077b6" />
            <polygon points="-3,5 4,9.5 -3,14" fill="white" />
            <rect x="-10" y="24" width="20" height="19" rx="3" fill="#25D366" />
            <circle cx="0" cy="33.5" r="3.5" fill="none" stroke="white" strokeWidth="1.2" />
            <rect x="-10" y="48" width="20" height="19" rx="3" fill="#ff6b35" />
            <path d="M -5 57.5 H 5 M 0 53.5 V 61.5" stroke="white" strokeWidth="1.2" />
          </g>
        </g>

        {/* =========================================================================
            02. FIBER CONDUITS (ROUTED CLEANLY BELOW FLAGS)
        ========================================================================= */}
        <g>
          <path d="M 395 240 C 435 250, 465 295, 455 330" fill="none" stroke="#00d2d4" strokeWidth="2" />
          <path d="M 370 250 C 410 265, 435 315, 425 340" fill="none" stroke="#25D366" strokeWidth="1.8" />
        </g>

        {/* =========================================================================
            03. RIGHT SIDE: 7 UNIFORM FLAGS (CLEAN SPACING & ZERO OVERLAP)
            All 7 poles converge into the brass stand at (560, 282)
        ========================================================================= */}
        <g id="seven-uniform-flags">
          
          {/* FLAG 1: UNITED KINGDOM 🇬🇧 */}
          <g className="loc-sway-1">
            <line x1="560" y1="282" x2="419" y2="152" stroke="url(#locGoldPoleGrad)" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="419" cy="150" r="2.8" fill="url(#locBrassStandGrad)" stroke="#ffd700" strokeWidth="0.8" />

            <g transform="translate(398, 126)" filter="url(#cleanFlagShadow)">
              <rect x="0" y="0" width="42" height="26" rx="2" fill="#012169" />
              <polygon points="0,0 7,0 42,22 42,26 35,26 0,4" fill="#ffffff" />
              <polygon points="42,0 35,0 0,22 0,26 7,26 42,4" fill="#ffffff" />
              <polygon points="0,0 3.5,0 42,24 42,26 38.5,26 0,2.5" fill="#C8102E" />
              <polygon points="42,0 38.5,0 0,24 0,26 3.5,26 42,2.5" fill="#C8102E" />
              <rect x="17.5" y="0" width="7" height="26" fill="#ffffff" />
              <rect x="0" y="9.5" width="42" height="7" fill="#ffffff" />
              <rect x="19" y="0" width="4" height="26" fill="#C8102E" />
              <rect x="0" y="11" width="42" height="4" fill="#C8102E" />
              <rect x="0" y="0" width="42" height="26" rx="2" fill="url(#locFlagRippleGrad)" />
            </g>
          </g>

          {/* FLAG 2: JAPAN 🇯🇵 */}
          <g className="loc-sway-2">
            <g transform="translate(436, 76)" filter="url(#cleanFlagShadow)">
              <rect x="0" y="0" width="42" height="26" rx="2" fill="#ffffff" />
              <circle cx="21" cy="13" r="7" fill="#bc002d" />
              <rect x="0" y="0" width="42" height="26" rx="2" fill="url(#locFlagRippleGrad)" />
            </g>
            <line x1="560" y1="282" x2="457" y2="102" stroke="url(#locGoldPoleGrad)" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="457" cy="100" r="3.2" fill="url(#locBrassStandGrad)" stroke="#ffd700" strokeWidth="0.8" />
          </g>

          {/* FLAG 3: GERMANY 🇩🇪 */}
          <g className="loc-sway-3">
            <g transform="translate(488, 42)" filter="url(#cleanFlagShadow)">
              <rect x="0" y="0" width="42" height="8.7" rx="2" fill="#000000" />
              <rect x="0" y="8.7" width="42" height="8.6" fill="#DD0000" />
              <rect x="0" y="17.3" width="42" height="8.7" rx="2" fill="#FFCC00" />
              <rect x="0" y="0" width="42" height="26" rx="2" fill="url(#locFlagRippleGrad)" />
            </g>
            <line x1="560" y1="282" x2="509" y2="68" stroke="url(#locGoldPoleGrad)" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="509" cy="66" r="3.2" fill="url(#locBrassStandGrad)" stroke="#ffd700" strokeWidth="0.8" />
          </g>

          {/* FLAG 4: SPAIN 🇪🇸 (Center High, cleanly separated) */}
          <g className="loc-sway-1">
            <g transform="translate(540, 20)" filter="url(#cleanFlagShadow)">
              <rect x="0" y="0" width="44" height="6.5" rx="2" fill="#AA151B" />
              <rect x="0" y="6.5" width="44" height="13" fill="#F1BF00" />
              <rect x="0" y="19.5" width="44" height="6.5" rx="2" fill="#AA151B" />
              <rect x="9" y="9.5" width="4.5" height="7" rx="1.5" fill="#AA151B" />
              <circle cx="11.25" cy="8.5" r="1.2" fill="#F1BF00" />
              <rect x="0" y="0" width="44" height="26" rx="2" fill="url(#locFlagRippleGrad)" />
            </g>
            <line x1="560" y1="282" x2="562" y2="46" stroke="url(#locGoldPoleGrad)" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="562" cy="44" r="3.5" fill="url(#locBrassStandGrad)" stroke="#ffd700" strokeWidth="0.8" />
          </g>

          {/* FLAG 5: FRANCE 🇫🇷 */}
          <g className="loc-sway-2">
            <g transform="translate(594, 42)" filter="url(#cleanFlagShadow)">
              <rect x="0" y="0" width="14" height="26" rx="2" fill="#002395" />
              <rect x="14" y="0" width="14" height="26" fill="#ffffff" />
              <rect x="28" y="0" width="14" height="26" rx="2" fill="#ED2939" />
              <rect x="0" y="0" width="42" height="26" rx="2" fill="url(#locFlagRippleGrad)" />
            </g>
            <line x1="560" y1="282" x2="615" y2="68" stroke="url(#locGoldPoleGrad)" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="615" cy="66" r="3.2" fill="url(#locBrassStandGrad)" stroke="#ffd700" strokeWidth="0.8" />
          </g>

          {/* FLAG 6: SOUTH KOREA 🇰🇷 */}
          <g className="loc-sway-3">
            <g transform="translate(646, 76)" filter="url(#cleanFlagShadow)">
              <rect x="0" y="0" width="42" height="26" rx="2" fill="#ffffff" />
              <g transform="translate(21, 13)">
                <path d="M -7 0 A 7 7 0 0 1 7 0 A 3.5 3.5 0 0 1 0 0 A 3.5 3.5 0 0 0 -7 0 Z" fill="#CD2E3A" />
                <path d="M -7 0 A 7 7 0 0 0 7 0 A 3.5 3.5 0 0 1 0 0 A 3.5 3.5 0 0 0 -7 0 Z" fill="#0047A0" />
                <rect x="-12" y="-8.5" width="3.5" height="1.2" fill="#000" />
                <rect x="-12" y="-6.2" width="3.5" height="1.2" fill="#000" />
                <rect x="8.5" y="-8.5" width="3.5" height="1.2" fill="#000" />
                <rect x="8.5" y="-6.2" width="3.5" height="1.2" fill="#000" />
                <rect x="-12" y="6" width="3.5" height="1.2" fill="#000" />
                <rect x="8.5" y="6" width="3.5" height="1.2" fill="#000" />
              </g>
              <rect x="0" y="0" width="42" height="26" rx="2" fill="url(#locFlagRippleGrad)" />
            </g>
            <line x1="560" y1="282" x2="667" y2="102" stroke="url(#locGoldPoleGrad)" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="667" cy="100" r="3.2" fill="url(#locBrassStandGrad)" stroke="#ffd700" strokeWidth="0.8" />
          </g>

          {/* FLAG 7: CHINA 🇨🇳 */}
          <g className="loc-sway-1">
            <g transform="translate(698, 126)" filter="url(#cleanFlagShadow)">
              <rect x="0" y="0" width="42" height="26" rx="2" fill="#DE2910" />
              <polygon points="9,4.5 10.3,8.5 14.2,8.5 11.1,10.7 12.4,14.7 9,12 5.6,14.7 6.9,10.7 3.8,8.5 7.7,8.5" fill="#FFDE00" />
              <circle cx="16.5" cy="5.5" r="1.1" fill="#FFDE00" />
              <circle cx="18.5" cy="8.5" r="1.1" fill="#FFDE00" />
              <circle cx="18.5" cy="12.5" r="1.1" fill="#FFDE00" />
              <circle cx="16.5" cy="15.8" r="1.1" fill="#FFDE00" />
              <rect x="0" y="0" width="42" height="26" rx="2" fill="url(#locFlagRippleGrad)" />
            </g>
            <line x1="560" y1="282" x2="719" y2="152" stroke="url(#locGoldPoleGrad)" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="719" cy="150" r="3.2" fill="url(#locBrassStandGrad)" stroke="#ffd700" strokeWidth="0.8" />
          </g>

        </g>

        {/* =========================================================================
            04. KEYBOARD SURROUNDING KEYS (SHIFT KEY CLEAR OF TRANSLATE)
        ========================================================================= */}
        <g transform="translate(370, 270)">
          <g transform="translate(-35, 45)">
            <polygon points="0,12 65,12 75,40 10,40" fill="url(#darkKeyTop)" stroke="#334155" strokeWidth="0.8" />
            <polygon points="10,40 75,40 70,52 5,52" fill="#0f172a" stroke="#1e293b" strokeWidth="0.8" />
            <text x="40" y="30" fill="#64748b" fontSize="9" fontFamily="'Inter', sans-serif" fontWeight="700" textAnchor="middle">
              SHIFT
            </text>
          </g>

          <g transform="translate(295, 45)">
            <polygon points="0,12 65,12 75,40 10,40" fill="url(#darkKeyTop)" stroke="#334155" strokeWidth="0.8" />
            <polygon points="10,40 75,40 70,52 5,52" fill="#0f172a" stroke="#1e293b" strokeWidth="0.8" />
            <text x="40" y="30" fill="#64748b" fontSize="9" fontFamily="'Inter', sans-serif" fontWeight="700" textAnchor="middle">
              ENTER ↵
            </text>
          </g>
        </g>

        {/* =========================================================================
            05. THE "TRANSLATE" KEYCAP (TEXT ON FRONT FACE - 100% CLEAR OF STAND)
        ========================================================================= */}
        <g transform="translate(425, 275)" filter="url(#cleanPanelShadow)">
          {/* Front Bevel Surface where TRANSLATE is written */}
          <polygon points="8,34 238,34 228,68 0,68" fill="url(#locKeyFrontGrad)" stroke="#0096c7" strokeWidth="1" />
          {/* Right Side 3D Bevel */}
          <polygon points="238,34 248,5 240,28 228,68" fill="url(#locKeySideGrad)" stroke="#0077b6" strokeWidth="1" />
          {/* Left Side 3D Bevel */}
          <polygon points="8,34 0,68 -6,38 18,5" fill="#023e8a" stroke="#0077b6" strokeWidth="0.8" />

          {/* Top Keycap Surface where the brass stand sits */}
          <polygon points="18,5 248,5 238,34 8,34" fill="url(#locKeyTopGrad)" stroke="#38bdf8" strokeWidth="1.2" />
          <polygon points="24,8 242,8 234,31 14,31" fill="rgba(255, 255, 255, 0.12)" />

          {/* RAZOR SHARP "TRANSLATE" TYPOGRAPHY (COMPLETELY UNOBSTRUCTED, 100% VISIBLE) */}
          <g transform="translate(118, 54)">
            <text x="0" y="1" fill="#002855" fontSize="16" fontFamily="'Inter', 'Arial Black', sans-serif" fontWeight="900" letterSpacing="4" textAnchor="middle">
              TRANSLATE
            </text>
            <text x="0" y="0" fill="#ffffff" fontSize="16" fontFamily="'Inter', 'Arial Black', sans-serif" fontWeight="900" letterSpacing="4" textAnchor="middle">
              TRANSLATE
            </text>
          </g>
        </g>

        {/* Polished Brass Stand Base (Sitting cleanly at the top of the key at y=282, 40px above TRANSLATE text) */}
        <g transform="translate(560, 282)">
          <ellipse cx="0" cy="4" rx="20" ry="6" fill="#001428" opacity="0.75" />
          <ellipse cx="0" cy="0" rx="19" ry="6" fill="url(#locBrassStandGrad)" stroke="#ffd700" strokeWidth="1" />
          <ellipse cx="0" cy="-2" rx="12" ry="4" fill="#ffe066" />
          <circle cx="0" cy="-3" r="2.2" fill="#ffffff" />
        </g>

        {/* =========================================================================
            07. BOTTOM ENTERPRISE TELEMETRY BADGES (CLEAN CONSISTENT MINIMALISM)
        ========================================================================= */}
        <g transform="translate(30, 424)">
          {/* Badge 1: HexaLearn Global Practice Badge */}
          <g transform="translate(0, 0)">
            <rect x="0" y="0" width="215" height="46" rx="10" fill="#021430" stroke="rgba(0, 210, 212, 0.55)" strokeWidth="1.2" filter="url(#cleanPanelShadow)" />
            <text x="20" y="19" fill="#ffffff" fontSize="12" fontFamily="'Inter', sans-serif" fontWeight="800">
              HexaLearn global
            </text>
            <text x="20" y="35" fill="#38bdf8" fontSize="10" fontFamily="'Inter', sans-serif" fontWeight="700">
              eLearning &amp; LXD localization
            </text>
          </g>

          {/* Badge 2: Accessibility Standard */}
          <g transform="translate(225, 0)">
            <rect x="0" y="0" width="250" height="46" rx="10" fill="#021430" stroke="rgba(37, 211, 102, 0.55)" strokeWidth="1.2" filter="url(#cleanPanelShadow)" />
            <text x="20" y="19" fill="#ffffff" fontSize="12" fontFamily="'Inter', sans-serif" fontWeight="800">
              Accessibility standard
            </text>
            <text x="20" y="35" fill="#25D366" fontSize="10" fontFamily="'Inter', sans-serif" fontWeight="700">
              WCAG, ADA, and 508 compliance
            </text>
          </g>

          {/* Badge 3: ISO Security Certification */}
          <g transform="translate(485, 0)">
            <rect x="0" y="0" width="215" height="46" rx="10" fill="#021430" stroke="rgba(0, 210, 212, 0.55)" strokeWidth="1.2" filter="url(#cleanPanelShadow)" />
            <text x="20" y="19" fill="#ffffff" fontSize="12" fontFamily="'Inter', sans-serif" fontWeight="800">
              Security &amp; data integrity
            </text>
            <text x="20" y="35" fill="#38bdf8" fontSize="10" fontFamily="'Inter', sans-serif" fontWeight="700">
              {iso27001Fact.display || 'ISO/IEC 27001:2022'}
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};
