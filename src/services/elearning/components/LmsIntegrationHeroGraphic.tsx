import React from 'react';
import { useBusinessFact } from '../../../services/businessFacts';

interface LmsIntegrationHeroGraphicProps {
  className?: string;
}

/**
 * LmsIntegrationHeroGraphic
 * High-fidelity vector SVG hero visualization for LMS Selection & Integration.
 * Implements the 3 foundational pillars of enterprise LMS architecture:
 * 1. LEARNING: Graduation cap & knowledge volumes + Anatomical human head profile with idea/lightbulb
 * 2. MANAGEMENT: Executive leadership squad + Anatomical human head profile with operational gears
 * 3. SYSTEM: Interlocking mechanical gears + Concentric bullseye target with direct-hit arrow
 *
 * Clean, uncluttered layout matching the client's reference visual:
 * - NO heavy bulleted lists or crowded text chips inside the visual cards
 * - Beautiful, anatomically correct human profile silhouettes facing left
 * - Prominent typography titles: "Learning", "Management", "System"
 * - Live animated data streams connecting the 3 pillars
 * - Dual bottom authority badges with the official HexaLearn emblem
 */
export const LmsIntegrationHeroGraphic: React.FC<LmsIntegrationHeroGraphicProps> = ({ className = '' }) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const faviconUrl = `${cleanBaseUrl}hexalearn-favicon.png`;
  const iso27001Fact = useBusinessFact('compliance.iso_27001');

  return (
    <div
      className={`lms-hero-graphic-container ${className}`}
      style={{
        width: '100%',
        maxWidth: '740px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
      aria-label="HexaLearn Enterprise LMS Ecosystem: Learning, Management, and System Architecture"
      role="img"
    >
      <style>{`
        @keyframes lmsGlowCyan {
          0%, 100% { filter: drop-shadow(0 0 4px rgba(0, 210, 212, 0.4)); }
          50% { filter: drop-shadow(0 0 10px rgba(0, 229, 255, 0.85)); }
        }
        @keyframes lmsGlowGreen {
          0%, 100% { filter: drop-shadow(0 0 4px rgba(103, 200, 74, 0.4)); }
          50% { filter: drop-shadow(0 0 10px rgba(103, 200, 74, 0.85)); }
        }
        @keyframes lmsGlowBlue {
          0%, 100% { filter: drop-shadow(0 0 4px rgba(0, 69, 147, 0.5)); }
          50% { filter: drop-shadow(0 0 12px rgba(56, 189, 248, 0.85)); }
        }
        @keyframes lmsDashStream {
          from { stroke-dashoffset: 40; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes lmsBeaconPulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.15); opacity: 1; }
        }
        @keyframes lmsCardFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        .lms-pulse-cyan {
          animation: lmsGlowCyan 3s ease-in-out infinite;
        }
        .lms-pulse-green {
          animation: lmsGlowGreen 3s ease-in-out infinite;
        }
        .lms-dash-flow {
          stroke-dasharray: 6 4;
          animation: lmsDashStream 2.5s linear infinite;
        }
        .lms-dash-flow-rev {
          stroke-dasharray: 6 4;
          animation: lmsDashStream 2.5s linear infinite reverse;
        }
        .lms-beacon-anim {
          animation: lmsBeaconPulse 2s ease-in-out infinite;
        }
        .lms-card-float-left {
          animation: lmsCardFloat 4s ease-in-out infinite;
        }
        .lms-card-float-right {
          animation: lmsCardFloat 4s ease-in-out infinite 2s;
        }
      `}</style>

      <svg
        viewBox="0 0 760 515"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          overflow: 'visible',
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
        }}
      >
        <defs>
          {/* Neon Filters */}
          <filter id="lmsNeonCyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="lmsNeonGreen" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="lmsNeonAmber" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="lmsCardShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000714" floodOpacity="0.8" />
          </filter>

          {/* Gradients */}
          <linearGradient id="lmsMainChassis" x1="0" y1="0" x2="0" y2="430" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#021226" />
            <stop offset="50%" stopColor="#010c1c" />
            <stop offset="100%" stopColor="#000712" />
          </linearGradient>

          <linearGradient id="lmsPodBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#031b36" />
            <stop offset="100%" stopColor="#011022" />
          </linearGradient>

          <linearGradient id="lmsCapGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#004593" />
          </linearGradient>

          <linearGradient id="lmsHeadFillLearn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#02284c" />
            <stop offset="100%" stopColor="#011428" />
          </linearGradient>

          <linearGradient id="lmsHeadFillManage" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f214a" />
            <stop offset="100%" stopColor="#020e26" />
          </linearGradient>
        </defs>

        {/* ======================================================== */}
        {/* 1. MAIN CHASSIS FRAME                                    */}
        {/* ======================================================== */}
        <rect
          x="12"
          y="12"
          width="736"
          height="425"
          rx="18"
          fill="url(#lmsMainChassis)"
          stroke="#00D2D4"
          strokeWidth="1.8"
          filter="url(#lmsCardShadow)"
        />

        {/* Corner HUD framing brackets */}
        <path d="M 22 36 V 22 H 36" stroke="#00D2D4" strokeWidth="2" strokeLinecap="round" />
        <path d="M 738 36 V 22 H 724" stroke="#00D2D4" strokeWidth="2" strokeLinecap="round" />
        <path d="M 22 413 V 427 H 36" stroke="#00D2D4" strokeWidth="2" strokeLinecap="round" />
        <path d="M 738 413 V 427 H 724" stroke="#00D2D4" strokeWidth="2" strokeLinecap="round" />

        {/* ======================================================== */}
        {/* 2. TOP HUD TITLE BAR                                     */}
        {/* ======================================================== */}
        <g transform="translate(28, 22)">
          {/* Centered Engine Badge */}
          <g transform="translate(352, 12)">
            <rect
              x="-150"
              y="-12"
              width="300"
              height="24"
              rx="12"
              fill="rgba(1, 20, 42, 0.9)"
              stroke="#00D2D4"
              strokeWidth="1.2"
              filter="url(#lmsNeonCyan)"
            />
            {/* Static beacon dots */}
            <circle cx="-136" cy="0" r="3.5" fill="#00E5FF" />
            <circle cx="136" cy="0" r="3.5" fill="#00E5FF" />
            <text
              x="0"
              y="3.5"
              fill="#00E5FF"
              fontSize="9"
              fontWeight="900"
              letterSpacing="0.14em"
              textAnchor="middle"
            >
              HEXALEARN LMS ECOSYSTEM ARCHITECTURE
            </text>
          </g>

          {/* Status Metric Right */}
          <g transform="translate(640, 12)">
            <text x="0" y="3.5" fill="#67C84A" fontSize="8.5" fontWeight="900" textAnchor="end" letterSpacing="0.08em">
              ● ACTIVE SYNC · 99.99%
            </text>
          </g>
        </g>

        {/* ======================================================== */}
        {/* 3. INTER-POD SYNCHRONIZATION DATA BUS (CONNECTORS)       */}
        {/* ======================================================== */}
        {/* Upper Sync Stream: Learning to Management */}
        <path
          d="M 235 175 C 248 175, 252 175, 265 175"
          stroke="#00D2D4"
          strokeWidth="2.5"
          fill="none"
          className="lms-dash-flow"
        />
        {/* Upper Sync Stream: Management to System */}
        <path
          d="M 475 175 C 488 175, 492 175, 505 175"
          stroke="#38BDF8"
          strokeWidth="2.5"
          fill="none"
          className="lms-dash-flow"
        />

        {/* ======================================================== */}
        {/* 4. PILLAR 01: LEARNING (LEFT POD)                        */}
        {/* ======================================================== */}
        <g transform="translate(28, 62)">
          {/* Pod Enclosure */}
          <rect
            x="0"
            y="0"
            width="214"
            height="306"
            rx="14"
            fill="url(#lmsPodBg)"
            stroke="rgba(0, 210, 212, 0.45)"
            strokeWidth="1.4"
          />

          {/* Pod Header Sub-Pill */}
          <rect x="0" y="0" width="214" height="32" rx="14" fill="rgba(0, 210, 212, 0.12)" />
          <path d="M 0 32 H 214" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />
          <circle cx="16" cy="16" r="4" fill="#00D2D4" />
          <text x="28" y="19.5" fill="#00E5FF" fontSize="9" fontWeight="900" letterSpacing="0.1em">
            01 · COGNITIVE MASTERY
          </text>

          {/* ======================================================== */}
          {/* VISUAL SHOWCASE ZONE (LARGE, PROMINENT, SPACIOUS)        */}
          {/* ======================================================== */}

          {/* Visual A: Stack of Books with Graduation Cap */}
          <g transform="translate(14, 52)">
            {/* Ambient circular backdrop halo */}
            <circle cx="42" cy="56" r="40" fill="rgba(0, 210, 212, 0.05)" stroke="rgba(0, 210, 212, 0.15)" strokeWidth="1" />

            {/* Stack of 2 Prominent Learning Manuals */}
            {/* Book 2 (Bottom) */}
            <rect x="8" y="72" width="68" height="15" rx="3" fill="#012447" stroke="#00D2D4" strokeWidth="1.6" />
            <line x1="15" y1="72" x2="15" y2="87" stroke="#00D2D4" strokeWidth="1.4" opacity="0.6" />
            <line x1="22" y1="79.5" x2="70" y2="79.5" stroke="#38BDF8" strokeWidth="1.2" opacity="0.6" />

            {/* Book 1 (Top) */}
            <rect x="12" y="52" width="60" height="15" rx="3" fill="#021c38" stroke="#00D2D4" strokeWidth="1.6" />
            <line x1="19" y1="52" x2="19" y2="67" stroke="#00D2D4" strokeWidth="1.4" opacity="0.6" />
            <line x1="26" y1="59.5" x2="66" y2="59.5" stroke="#00E5FF" strokeWidth="1.2" opacity="0.6" />

            {/* Hanging Bookmark Ribbon */}
            <path d="M 58 52 V 72 L 62 67 L 66 72 V 52 Z" fill="#FFB800" />

            {/* Graduation Cap (Mortarboard) */}
            <polygon points="42,16 80,30 42,44 4,30" fill="url(#lmsCapGrad)" stroke="#00E5FF" strokeWidth="1.8" />
            {/* Skullcap underneath */}
            <path d="M 20 36 Q 42 50 64 36" fill="#002b5c" stroke="#00D2D4" strokeWidth="1.5" />
            {/* Center Cap Button */}
            <circle cx="42" cy="30" r="3" fill="#FFB800" />
            {/* Hanging Tassel */}
            <path d="M 42 30 Q 18 36 12 50" fill="none" stroke="#FFB800" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="12" cy="50" r="2" fill="#FFB800" />
          </g>

          {/* Visual B: Head Profile with Lightbulb (Matching Reference Image) */}
          <g transform="translate(108, 52)">
            {/* Ambient circular backdrop halo */}
            <circle cx="48" cy="48" r="42" fill="rgba(0, 229, 255, 0.05)" stroke="rgba(0, 229, 255, 0.15)" strokeWidth="1" />

            {/* Human Head Profile Silhouette Outline (Matching Reference Proportions) */}
            <path
              d="M 74 88
                 C 74 76, 76 66, 81 56
                 C 85 46, 84 32, 78 22
                 C 72 12, 60 8, 48 8
                 C 36 8, 28 16, 26 26
                 C 25 30, 24 33, 22 36
                 L 14 43
                 C 13 44.5, 14 46, 17 46
                 L 22 46
                 C 20.5 49, 19.5 50.5, 20 52
                 C 20.5 53, 21.5 53.5, 23 53.5
                 L 21.5 56.5
                 C 22.5 58, 22 59.5, 20.5 60.5
                 C 22 62, 23 63.5, 23 65
                 C 19 66.5, 18 70, 22 72
                 C 26 74, 32 76, 37 77
                 C 40 80, 41 84, 42 88"
              fill="none"
              stroke="#00E5FF"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Centered Lightbulb Inside Head Dome */}
            <g transform="translate(52, 38)">
              {/* 7 Radiating Rounded Dashes */}
              <line x1="0" y1="-18" x2="0" y2="-24" stroke="#00E5FF" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="12" y1="-13" x2="16.5" y2="-17.5" stroke="#00E5FF" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="18" y1="0" x2="24" y2="0" stroke="#00E5FF" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="13" y1="13" x2="17.5" y2="17.5" stroke="#00E5FF" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="-13" y1="13" x2="-17.5" y2="17.5" stroke="#00E5FF" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="-18" y1="0" x2="-24" y2="0" stroke="#00E5FF" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="-12" y1="-13" x2="-16.5" y2="-17.5" stroke="#00E5FF" strokeWidth="2.8" strokeLinecap="round" />

              {/* Lightbulb Dome */}
              <path
                d="M -11,0
                   C -11,-6 -6,-11 0,-11
                   C 6,-11 11,-6 11,0
                   C 11,4.5 8.5,8 6,11.5
                   L -6,11.5
                   C -8.5,8 -11,4.5 -11,0 Z"
                fill="#00E5FF"
                fillOpacity="0.22"
                stroke="#00E5FF"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />

              {/* White Inner Circle */}
              <circle cx="0" cy="0" r="6" fill="#ffffff" stroke="#00E5FF" strokeWidth="1.2" />

              {/* Keyhole / Filament Graphic (Matching Reference) */}
              <circle cx="-2.2" cy="-0.5" r="1.1" fill="#004593" />
              <circle cx="2.2" cy="-0.5" r="1.1" fill="#004593" />
              <line x1="-2.2" y1="-0.5" x2="2.2" y2="-0.5" stroke="#004593" strokeWidth="1" />
              <line x1="0" y1="-0.5" x2="0" y2="2.5" stroke="#004593" strokeWidth="1" strokeLinecap="round" />

              {/* 3 Threaded Base Stripes */}
              <line x1="-5" y1="14" x2="5" y2="14" stroke="#00E5FF" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="-4.2" y1="17.5" x2="4.2" y2="17.5" stroke="#00E5FF" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="-3" y1="21" x2="3" y2="21" stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" />
              {/* Base Contact Dot */}
              <circle cx="0" cy="24" r="1.2" fill="#00E5FF" />
            </g>
          </g>

          {/* ======================================================== */}
          {/* CLEAN, ICONIC PILLAR TYPOGRAPHY (MATCHING REFERENCE)     */}
          {/* ======================================================== */}
          <g transform="translate(107, 210)">
            <line x1="-80" y1="0" x2="80" y2="0" stroke="rgba(0, 210, 212, 0.2)" strokeWidth="1" />
            {/* Primary Word */}
            <text
              x="0"
              y="38"
              fill="#ffffff"
              fontSize="24"
              fontWeight="900"
              letterSpacing="0.06em"
              textAnchor="middle"
            >
              Learning
            </text>
            {/* Subtitle Pill */}
            <rect
              x="-68"
              y="52"
              width="136"
              height="22"
              rx="11"
              fill="rgba(0, 210, 212, 0.12)"
              stroke="rgba(0, 210, 212, 0.35)"
              strokeWidth="1"
            />
            <text
              x="0"
              y="66.5"
              fill="#00E5FF"
              fontSize="9"
              fontWeight="800"
              letterSpacing="0.06em"
              textAnchor="middle"
            >
              SKILLS & EXPERIENCES
            </text>
          </g>
        </g>

        {/* ======================================================== */}
        {/* 5. PILLAR 02: MANAGEMENT (CENTER POD)                    */}
        {/* ======================================================== */}
        <g transform="translate(268, 62)">
          {/* Pod Enclosure */}
          <rect
            x="0"
            y="0"
            width="224"
            height="306"
            rx="14"
            fill="url(#lmsPodBg)"
            stroke="rgba(56, 189, 248, 0.55)"
            strokeWidth="1.6"
          />

          {/* Pod Header Sub-Pill */}
          <rect x="0" y="0" width="224" height="32" rx="14" fill="rgba(0, 69, 147, 0.22)" />
          <path d="M 0 32 H 224" stroke="rgba(56, 189, 248, 0.35)" strokeWidth="1" />
          <circle cx="16" cy="16" r="4" fill="#38BDF8" />
          <text x="28" y="19.5" fill="#38BDF8" fontSize="9" fontWeight="900" letterSpacing="0.1em">
            02 · ROLES & GOVERNANCE
          </text>

          {/* ======================================================== */}
          {/* VISUAL SHOWCASE ZONE (LARGE, PROMINENT, SPACIOUS)        */}
          {/* ======================================================== */}

          {/* Visual A: Executive Leadership Squad (3 Corporate Figures) */}
          <g transform="translate(16, 52)">
            {/* Ambient circular backdrop halo */}
            <circle cx="46" cy="56" r="40" fill="rgba(56, 189, 248, 0.05)" stroke="rgba(56, 189, 248, 0.15)" strokeWidth="1" />

            {/* Left Executive */}
            <circle cx="24" cy="40" r="8" fill="#38BDF8" />
            <path d="M 10,76 L 18,56 L 32,56 L 38,76 Z" fill="#012447" stroke="#38BDF8" strokeWidth="1.4" />

            {/* Right Executive */}
            <circle cx="68" cy="40" r="8" fill="#38BDF8" />
            <path d="M 54,76 L 60,56 L 74,56 L 82,76 Z" fill="#012447" stroke="#38BDF8" strokeWidth="1.4" />

            {/* Center Senior Leader (Prominent in Foreground) */}
            <circle cx="46" cy="32" r="11" fill="#ffffff" stroke="#38BDF8" strokeWidth="1.8" />
            {/* Business Suit Torso */}
            <path
              d="M 26,88 L 36,52 L 56,52 L 66,88 Z"
              fill="#004593"
              stroke="#38BDF8"
              strokeWidth="1.8"
            />
            {/* White Shirt Collar Lapels */}
            <polygon points="41,52 46,65 51,52" fill="#ffffff" />
            {/* Necktie */}
            <polygon points="44,65 48,65 49,82 46,86 43,82" fill="#00D2D4" />
          </g>

          {/* Visual B: Head Profile with Interlocking Gears (Matching Reference Image) */}
          <g transform="translate(114, 52)">
            {/* Ambient circular backdrop halo */}
            <circle cx="48" cy="48" r="42" fill="rgba(129, 140, 248, 0.05)" stroke="rgba(129, 140, 248, 0.15)" strokeWidth="1" />

            {/* Human Head Profile Silhouette Outline (Matching Reference Proportions) */}
            <path
              d="M 74 88
                 C 74 76, 76 66, 81 56
                 C 85 46, 84 32, 78 22
                 C 72 12, 60 8, 48 8
                 C 36 8, 28 16, 26 26
                 C 25 30, 24 33, 22 36
                 L 14 43
                 C 13 44.5, 14 46, 17 46
                 L 22 46
                 C 20.5 49, 19.5 50.5, 20 52
                 C 20.5 53, 21.5 53.5, 23 53.5
                 L 21.5 56.5
                 C 22.5 58, 22 59.5, 20.5 60.5
                 C 22 62, 23 63.5, 23 65
                 C 19 66.5, 18 70, 22 72
                 C 26 74, 32 76, 37 77
                 C 40 80, 41 84, 42 88"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Interlocking Gears Centered Inside Head Dome */}
            <g transform="translate(50, 38)">
              {/* Primary Gear (Upper Left, Sky Blue) */}
              <g transform="translate(0, 0)">
                <circle cx="0" cy="0" r="12" fill="#022144" stroke="#38BDF8" strokeWidth="2.2" />
                <circle cx="0" cy="0" r="4" fill="#38BDF8" />
                {/* 6 Gear Cogs */}
                <line x1="-15" y1="0" x2="15" y2="0" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
                <line x1="0" y1="-15" x2="0" y2="15" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
                <line x1="-10.5" y1="-10.5" x2="10.5" y2="10.5" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
                <line x1="-10.5" y1="10.5" x2="10.5" y2="-10.5" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
              </g>

              {/* Secondary Interlocking Meshing Gear (Lower Right, Indigo) */}
              <g transform="translate(16, 16)">
                <circle cx="0" cy="0" r="8.5" fill="#011933" stroke="#818CF8" strokeWidth="2" />
                <circle cx="0" cy="0" r="2.8" fill="#818CF8" />
                {/* 4 Gear Cogs */}
                <line x1="-11" y1="0" x2="11" y2="0" stroke="#818CF8" strokeWidth="2.6" strokeLinecap="round" />
                <line x1="0" y1="-11" x2="0" y2="11" stroke="#818CF8" strokeWidth="2.6" strokeLinecap="round" />
                <line x1="-7.8" y1="-7.8" x2="7.8" y2="7.8" stroke="#818CF8" strokeWidth="2.6" strokeLinecap="round" />
                <line x1="-7.8" y1="7.8" x2="7.8" y2="-7.8" stroke="#818CF8" strokeWidth="2.6" strokeLinecap="round" />
              </g>
            </g>
          </g>

          {/* ======================================================== */}
          {/* CLEAN, ICONIC PILLAR TYPOGRAPHY (MATCHING REFERENCE)     */}
          {/* ======================================================== */}
          <g transform="translate(112, 210)">
            <line x1="-85" y1="0" x2="85" y2="0" stroke="rgba(56, 189, 248, 0.2)" strokeWidth="1" />
            {/* Primary Word */}
            <text
              x="0"
              y="38"
              fill="#ffffff"
              fontSize="24"
              fontWeight="900"
              letterSpacing="0.06em"
              textAnchor="middle"
            >
              Management
            </text>
            {/* Subtitle Pill */}
            <rect
              x="-68"
              y="52"
              width="136"
              height="22"
              rx="11"
              fill="rgba(56, 189, 248, 0.12)"
              stroke="rgba(56, 189, 248, 0.35)"
              strokeWidth="1"
            />
            <text
              x="0"
              y="66.5"
              fill="#38BDF8"
              fontSize="9"
              fontWeight="800"
              letterSpacing="0.06em"
              textAnchor="middle"
            >
              ROSTER & GOVERNANCE
            </text>
          </g>
        </g>

        {/* ======================================================== */}
        {/* 6. PILLAR 03: SYSTEM (RIGHT POD)                         */}
        {/* ======================================================== */}
        <g transform="translate(508, 62)">
          {/* Pod Enclosure */}
          <rect
            x="0"
            y="0"
            width="224"
            height="306"
            rx="14"
            fill="url(#lmsPodBg)"
            stroke="rgba(103, 200, 74, 0.45)"
            strokeWidth="1.4"
          />

          {/* Pod Header Sub-Pill */}
          <rect x="0" y="0" width="224" height="32" rx="14" fill="rgba(103, 200, 74, 0.12)" />
          <path d="M 0 32 H 224" stroke="rgba(103, 200, 74, 0.3)" strokeWidth="1" />
          <circle cx="16" cy="16" r="4" fill="#67C84A" />
          <text x="28" y="19.5" fill="#67C84A" fontSize="9" fontWeight="900" letterSpacing="0.1em">
            03 · INFRASTRUCTURE & APIs
          </text>

          {/* ======================================================== */}
          {/* VISUAL SHOWCASE ZONE (LARGE, PROMINENT, SPACIOUS)        */}
          {/* ======================================================== */}

          {/* Visual A: Mechanical Integration Gears (3 Interlocking Cogs) */}
          <g transform="translate(16, 52)">
            {/* Ambient circular backdrop halo */}
            <circle cx="46" cy="56" r="40" fill="rgba(103, 200, 74, 0.05)" stroke="rgba(103, 200, 74, 0.15)" strokeWidth="1" />

            {/* Primary Large Gear (Green) */}
            <g transform="translate(36, 44)">
              <circle cx="0" cy="0" r="20" fill="#01241a" stroke="#67C84A" strokeWidth="1.8" />
              <circle cx="0" cy="0" r="8" fill="#011428" stroke="#67C84A" strokeWidth="1.4" />
              <circle cx="0" cy="0" r="3" fill="#67C84A" />
              {/* 8 Teeth */}
              <line x1="-25" y1="0" x2="25" y2="0" stroke="#67C84A" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="0" y1="-25" x2="0" y2="25" stroke="#67C84A" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="-17.5" y1="-17.5" x2="17.5" y2="17.5" stroke="#67C84A" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="-17.5" y1="17.5" x2="17.5" y2="-17.5" stroke="#67C84A" strokeWidth="3.5" strokeLinecap="round" />
            </g>

            {/* Secondary Meshing Gear (Cyan) */}
            <g transform="translate(68, 70)">
              <circle cx="0" cy="0" r="14" fill="#011a12" stroke="#00D2D4" strokeWidth="1.6" />
              <circle cx="0" cy="0" r="5" fill="#00D2D4" />
              {/* 6 Teeth */}
              <line x1="-18" y1="0" x2="18" y2="0" stroke="#00D2D4" strokeWidth="3" strokeLinecap="round" />
              <line x1="0" y1="-18" x2="0" y2="18" stroke="#00D2D4" strokeWidth="3" strokeLinecap="round" />
              <line x1="-12.5" y1="-12.5" x2="12.5" y2="12.5" stroke="#00D2D4" strokeWidth="3" strokeLinecap="round" />
              <line x1="-12.5" y1="12.5" x2="12.5" y2="-12.5" stroke="#00D2D4" strokeWidth="3" strokeLinecap="round" />
            </g>

            {/* Tertiary Micro Cog (Sky Blue) */}
            <g transform="translate(68, 26)">
              <circle cx="0" cy="0" r="8" fill="#011428" stroke="#38BDF8" strokeWidth="1.2" />
              <circle cx="0" cy="0" r="2.5" fill="#38BDF8" />
              <line x1="-10" y1="0" x2="10" y2="0" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
              <line x1="0" y1="-10" x2="0" y2="10" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
            </g>
          </g>

          {/* Visual B: Bullseye Target with Direct-Hit Arrow */}
          <g transform="translate(118, 52)">
            {/* Ambient circular backdrop halo */}
            <circle cx="48" cy="56" r="40" fill="rgba(103, 200, 74, 0.05)" stroke="rgba(103, 200, 74, 0.15)" strokeWidth="1" />

            {/* Concentric Bullseye Rings */}
            <circle cx="48" cy="52" r="32" fill="#011822" stroke="#67C84A" strokeWidth="1.6" opacity="0.6" />
            <circle cx="48" cy="52" r="23" fill="#01242e" stroke="#00D2D4" strokeWidth="1.6" opacity="0.8" />
            <circle cx="48" cy="52" r="14" fill="#013038" stroke="#67C84A" strokeWidth="1.6" />
            {/* Dead Center Bullseye */}
            <circle cx="48" cy="52" r="5.5" fill="#EF4444" filter="url(#lmsNeonGreen)" />

            {/* Tripod Stand Legs Underneath Target */}
            <line x1="32" y1="82" x2="20" y2="102" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" />
            <line x1="64" y1="82" x2="76" y2="102" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" />
            <line x1="48" y1="84" x2="48" y2="104" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" opacity="0.6" />

            {/* Direct-Hit Arrow Striking Dead Center at 45° Angle */}
            {/* Arrow Shaft */}
            <line x1="84" y1="16" x2="50" y2="50" stroke="#FFB800" strokeWidth="2.6" strokeLinecap="round" />
            {/* Fletching / Feathers at top right */}
            <path d="M 76 16 L 86 14 L 88 24" stroke="#FFB800" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M 80 20 L 90 18 L 92 28" stroke="#FFB800" strokeWidth="2" fill="none" strokeLinecap="round" />
            {/* Arrowhead in Bullseye */}
            <polygon points="48,52 54,45 47,59" fill="#FFB800" />
          </g>

          {/* ======================================================== */}
          {/* CLEAN, ICONIC PILLAR TYPOGRAPHY (MATCHING REFERENCE)     */}
          {/* ======================================================== */}
          <g transform="translate(112, 210)">
            <line x1="-85" y1="0" x2="85" y2="0" stroke="rgba(103, 200, 74, 0.2)" strokeWidth="1" />
            {/* Primary Word */}
            <text
              x="0"
              y="38"
              fill="#ffffff"
              fontSize="24"
              fontWeight="900"
              letterSpacing="0.06em"
              textAnchor="middle"
            >
              System
            </text>
            {/* Subtitle Pill */}
            <rect
              x="-68"
              y="52"
              width="136"
              height="22"
              rx="11"
              fill="rgba(103, 200, 74, 0.12)"
              stroke="rgba(103, 200, 74, 0.35)"
              strokeWidth="1"
            />
            <text
              x="0"
              y="66.5"
              fill="#67C84A"
              fontSize="9"
              fontWeight="800"
              letterSpacing="0.06em"
              textAnchor="middle"
            >
              APIs & DATA PIPELINES
            </text>
          </g>
        </g>

        {/* ======================================================== */}
        {/* 7. BOTTOM CENTRAL DATA HIGHWAY PIPELINE                  */}
        {/* ======================================================== */}
        <g transform="translate(28, 380)">
          <rect
            x="0"
            y="0"
            width="704"
            height="38"
            rx="10"
            fill="rgba(1, 15, 33, 0.95)"
            stroke="rgba(0, 210, 212, 0.35)"
            strokeWidth="1.2"
          />

          {/* Glowing Data Bus Line */}
          <line x1="20" y1="19" x2="684" y2="19" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.5" />
          <line x1="20" y1="19" x2="684" y2="19" stroke="#00E5FF" strokeWidth="1.5" className="lms-dash-flow" />

          {/* Sync Protocol Pills */}
          <g transform="translate(24, 8)">
            <rect x="0" y="0" width="90" height="22" rx="4" fill="#012442" stroke="#00D2D4" strokeWidth="0.8" />
            <text x="45" y="14.5" fill="#00E5FF" fontSize="8.5" fontWeight="900" textAnchor="middle">SAML 2.0/SSO</text>
          </g>

          <g transform="translate(130, 8)">
            <rect x="0" y="0" width="95" height="22" rx="4" fill="#012442" stroke="#38BDF8" strokeWidth="0.8" />
            <text x="47.5" y="14.5" fill="#38BDF8" fontSize="8.5" fontWeight="900" textAnchor="middle">SCIM 2.0 ROSTER</text>
          </g>

          <g transform="translate(242, 8)">
            <rect x="0" y="0" width="100" height="22" rx="4" fill="#012442" stroke="#67C84A" strokeWidth="0.8" />
            <text x="50" y="14.5" fill="#67C84A" fontSize="8.5" fontWeight="900" textAnchor="middle">HR SYSTEM SYNC</text>
          </g>

          <g transform="translate(358, 8)">
            <rect x="0" y="0" width="105" height="22" rx="4" fill="#012442" stroke="#FFB800" strokeWidth="0.8" />
            <text x="52.5" y="14.5" fill="#FFB800" fontSize="8.5" fontWeight="900" textAnchor="middle">REST & WEBHOOKS</text>
          </g>

          <g transform="translate(480, 8)">
            <rect x="0" y="0" width="100" height="22" rx="4" fill="#012442" stroke="#818CF8" strokeWidth="0.8" />
            <text x="50" y="14.5" fill="#818CF8" fontSize="8.5" fontWeight="900" textAnchor="middle">xAPI STATEMENTS</text>
          </g>

          <g transform="translate(596, 8)">
            <rect x="0" y="0" width="88" height="22" rx="4" fill="#012442" stroke="#00D2D4" strokeWidth="0.8" />
            <text x="44" y="14.5" fill="#00D2D4" fontSize="8.5" fontWeight="900" textAnchor="middle">ETL CHECKSUM</text>
          </g>
        </g>

        {/* ======================================================== */}
        {/* 8. DUAL FLOATING AUTHORITY BADGES (BOTTOM OVERLAP)       */}
        {/* ======================================================== */}

        {/* Left Badge: LMS EVALUATION */}
        <g transform="translate(44, 434)">
          <g>
            <rect
              x="0"
              y="0"
              width="322"
              height="58"
              rx="14"
              fill="#011833"
              stroke="#00D2D4"
              strokeWidth="1.4"
              filter="url(#lmsCardShadow)"
            />
            {/* Badge Icon Emblem */}
            <g transform="translate(14, 11)">
              <rect x="0" y="0" width="36" height="36" rx="9" fill="#01274c" stroke="#00D2D4" strokeWidth="1.2" />
              <path d="M 12 18 L 18 24 L 28 14" fill="none" stroke="#00E5FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            {/* Badge Copy */}
            <text x="60" y="24" fill="#00E5FF" fontSize="9.5" fontWeight="900" letterSpacing="0.07em">
              MULTI-LMS PLATFORM ADVISORY
            </text>
            <text x="60" y="41" fill="#ffffff" fontSize="11" fontWeight="800">
              Cornerstone · Canvas · Moodle · Docebo
            </text>
          </g>
        </g>

        {/* Right Badge: HR SYSTEM SYNC WITH HEXALEARN EMBLEM */}
        <g transform="translate(394, 434)">
          <g>
            <rect
              x="0"
              y="0"
              width="322"
              height="58"
              rx="14"
              fill="#011c1e"
              stroke="#67C84A"
              strokeWidth="1.4"
              filter="url(#lmsCardShadow)"
            />
            {/* Official HexaLearn Favicon Emblem */}
            <g transform="translate(14, 11)">
              <rect x="0" y="0" width="36" height="36" rx="9" fill="#012b26" stroke="#67C84A" strokeWidth="1.2" />
              <image
                href={faviconUrl}
                x="8"
                y="6.5"
                width="23"
                height="23"
                preserveAspectRatio="xMidYMid meet"
              />
            </g>
            {/* Badge Copy */}
            <text x="60" y="24" fill="#67C84A" fontSize="9.5" fontWeight="900" letterSpacing="0.07em">
              ENTERPRISE HR SYSTEM INTEGRATION
            </text>
            <text x="60" y="41" fill="#ffffff" fontSize="11" fontWeight="800">
              Zero Data Loss · {iso27001Fact.display || 'ISO/IEC 27001:2022'}
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};
