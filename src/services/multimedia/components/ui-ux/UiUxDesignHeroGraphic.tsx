import React from 'react';

interface UiUxDesignHeroGraphicProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * UiUxDesignHeroGraphic
 * High-precision Futuristic Glassmorphism UI/UX Design & Rapid Prototyping Workflow Graphic
 * - Exact Dimensions: maxWidth 660px, height 420px (viewBox 0 0 1100 700, 11:7 aspect ratio)
 * - Sequential Phased Animation Pipeline:
 *     1. Step 1 Active (Phone 1 & Search Bar highlight)
 *     2. Wire Lines Activate & Flow (Photons travel from Step 1 to Step 2)
 *     3. Step 2 Active (Phone 2 receives signal, profile & navigation highlight)
 *     4. Wire Lines Activate & Flow (Photons travel from Step 2 to Step 3)
 *     5. Step 3 Active (Phone 3 triggers wireframe inputs & outputs to Media Player / Checklist)
 * - Zero Hover Jerk: Replaced unstable transform overrides with smooth stroke & brightness transitions
 * - Optimized 3D Isometric Cube & Floating Card Positions: Clean separation and balanced floor layout
 * - 100% Razor-Sharp Vector Clarity with Zero Blurry Glow Filters
 */
export const UiUxDesignHeroGraphic: React.FC<UiUxDesignHeroGraphicProps> = ({
  className = '',
  style
}) => {
  return (
    <div
      className={`ui-ux-design-hero-graphic-root ${className}`}
      style={{
        width: '100%',
        maxWidth: '660px',
        height: '420px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        ...style
      }}
      aria-label="UI/UX Design & Rapid Prototyping Sequential Workflow Graphic"
      role="img"
    >
      <svg
        viewBox="0 0 1100 700"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: '100%',
          maxWidth: '660px',
          maxHeight: '420px',
          display: 'block',
          overflow: 'visible'
        }}
      >
        <defs>
          {/* Perspective Coordinate Grid Pattern */}
          <pattern id="ux-grid" width="36" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 0 12 L 18 0 L 36 12 L 18 24 Z"
              fill="none"
              stroke="rgba(0, 229, 255, 0.045)"
              strokeWidth="0.8"
            />
          </pattern>

          {/* Glass Phone Backdrops */}
          <linearGradient id="ux-phone-glass-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(4, 25, 55, 0.85)" />
            <stop offset="50%" stopColor="rgba(2, 14, 32, 0.9)" />
            <stop offset="100%" stopColor="rgba(1, 8, 20, 0.95)" />
          </linearGradient>

          <linearGradient id="ux-phone-glass-2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(6, 32, 68, 0.88)" />
            <stop offset="50%" stopColor="rgba(3, 18, 40, 0.92)" />
            <stop offset="100%" stopColor="rgba(1, 10, 24, 0.96)" />
          </linearGradient>

          {/* Card Backdrops */}
          <linearGradient id="ux-card-glass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(4, 24, 52, 0.85)" />
            <stop offset="100%" stopColor="rgba(1, 10, 24, 0.92)" />
          </linearGradient>

          <linearGradient id="ux-card-green-glass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(8, 38, 20, 0.85)" />
            <stop offset="100%" stopColor="rgba(2, 16, 8, 0.92)" />
          </linearGradient>

          {/* Wireflow Gradients */}
          <linearGradient id="ux-wire-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>

          <linearGradient id="ux-wire-green" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#76FF03" />
            <stop offset="100%" stopColor="#A3E635" />
          </linearGradient>

          <linearGradient id="ux-wire-cyan-green" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="50%" stopColor="#00FFC6" />
            <stop offset="100%" stopColor="#76FF03" />
          </linearGradient>

          {/* Cube 3D Extrusion Gradients */}
          <linearGradient id="ux-cube-top" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(0, 229, 255, 0.25)" />
            <stop offset="100%" stopColor="rgba(0, 150, 200, 0.15)" />
          </linearGradient>
          <linearGradient id="ux-cube-left" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(0, 100, 150, 0.3)" />
            <stop offset="100%" stopColor="rgba(1, 12, 30, 0.8)" />
          </linearGradient>
          <linearGradient id="ux-cube-right" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(0, 60, 100, 0.3)" />
            <stop offset="100%" stopColor="rgba(1, 8, 20, 0.85)" />
          </linearGradient>
        </defs>

        <style>{`
          /* ========================================================================= */
          /* SEQUENTIAL WORKFLOW CYCLING (8s Total Loop)                               */
          /* ========================================================================= */

          /* STEP 1 ACTIVE: Phone 1 & Search Bar (0s - 2.5s) */
          .ux-step1-chassis {
            animation: uxStep1Phone 8s ease-in-out infinite;
          }
          @keyframes uxStep1Phone {
            0%, 100% { stroke: rgba(0, 229, 255, 0.4); stroke-width: 1.8px; }
            4%, 26% { stroke: #00E5FF; stroke-width: 2.2px; }
            34% { stroke: rgba(0, 229, 255, 0.4); stroke-width: 1.8px; }
          }

          /* WIRE 1 & 2 ACTIVE: Flow from Step 1 to Step 2 (1.0s - 2.8s) */
          .ux-wire-flow-phase1 {
            stroke-dasharray: 6 12;
            animation: uxWireFlow1 8s linear infinite;
          }
          @keyframes uxWireFlow1 {
            0%, 10% { opacity: 0.2; stroke-dashoffset: 0; }
            14%, 32% { opacity: 1; stroke-dashoffset: -140; }
            36%, 100% { opacity: 0.2; stroke-dashoffset: -140; }
          }

          /* STEP 2 ACTIVE: Phone 2 Profile & Navigation (2.5s - 5.0s) */
          .ux-step2-chassis {
            animation: uxStep2Phone 8s ease-in-out infinite;
          }
          @keyframes uxStep2Phone {
            0%, 28% { stroke: rgba(0, 229, 255, 0.45); stroke-width: 2px; }
            34%, 56% { stroke: #76FF03; stroke-width: 2.4px; }
            64%, 100% { stroke: rgba(0, 229, 255, 0.45); stroke-width: 2px; }
          }
          .ux-step2-toggle {
            animation: uxStep2ToggleSwitch 8s ease-in-out infinite;
          }
          @keyframes uxStep2ToggleSwitch {
            0%, 30% { fill: rgba(118, 255, 3, 0.2); }
            36%, 58% { fill: #76FF03; }
            64%, 100% { fill: rgba(118, 255, 3, 0.2); }
          }

          /* WIRE 6 ACTIVE: Flow from Step 2 to Step 3 (3.6s - 5.2s) */
          .ux-wire-flow-phase2 {
            stroke-dasharray: 6 12;
            animation: uxWireFlow2 8s linear infinite;
          }
          @keyframes uxWireFlow2 {
            0%, 40% { opacity: 0.2; stroke-dashoffset: 0; }
            45%, 62% { opacity: 1; stroke-dashoffset: -140; }
            66%, 100% { opacity: 0.2; stroke-dashoffset: -140; }
          }

          /* STEP 3 ACTIVE: Phone 3 Wireframe & Form (5.0s - 7.5s) */
          .ux-step3-chassis {
            animation: uxStep3Phone 8s ease-in-out infinite;
          }
          @keyframes uxStep3Phone {
            0%, 58% { stroke: rgba(0, 229, 255, 0.4); stroke-width: 1.8px; }
            64%, 86% { stroke: #00E5FF; stroke-width: 2.2px; }
            94%, 100% { stroke: rgba(0, 229, 255, 0.4); stroke-width: 1.8px; }
          }

          /* WIRE 7 & 4 ACTIVE: Terminal Outputs to Checklist & Media Player (6.0s - 7.8s) */
          .ux-wire-flow-phase3 {
            stroke-dasharray: 6 12;
            animation: uxWireFlow3 8s linear infinite;
          }
          @keyframes uxWireFlow3 {
            0%, 68% { opacity: 0.2; stroke-dashoffset: 0; }
            72%, 92% { opacity: 1; stroke-dashoffset: -140; }
            96%, 100% { opacity: 0.2; stroke-dashoffset: -140; }
          }

          /* Subtle Non-Jerk Ambient Levitation on Inner Cube */
          .ux-float-cube-inner {
            animation: uxCubeFloat 4.5s ease-in-out infinite alternate;
          }
          @keyframes uxCubeFloat {
            0% { transform: translateY(0px); }
            100% { transform: translateY(-4px); }
          }

          /* Silky Smooth Hover Interaction (ZERO JERK / NO TRANSFORM OVERRIDE) */
          .ux-card-interactive {
            cursor: pointer;
            transition: opacity 0.25s ease;
          }
          .ux-card-interactive:hover rect,
          .ux-card-interactive:hover polygon {
            stroke: #76FF03;
            stroke-width: 2px;
          }
        `}</style>

        {/* ========================================================================= */}
        {/* 01. FLOOR GRID & PERSPECTIVE MATRIX                                       */}
        {/* ========================================================================= */}
        <g id="ux-floor-plane">
          <rect x="0" y="0" width="1100" height="700" fill="url(#ux-grid)" opacity="0.75" />

          {/* Micro Telemetry Coordinate Dots */}
          <circle cx="50" cy="80" r="1.5" fill="#00E5FF" opacity="0.4" />
          <circle cx="210" cy="40" r="1.5" fill="#76FF03" opacity="0.4" />
          <circle cx="430" cy="90" r="1.5" fill="#00E5FF" opacity="0.4" />
          <circle cx="890" cy="60" r="1.5" fill="#76FF03" opacity="0.4" />
          <circle cx="1040" cy="220" r="1.5" fill="#00E5FF" opacity="0.4" />
          <circle cx="980" cy="580" r="2.5" fill="rgba(0, 229, 255, 0.2)" />
          <circle cx="390" cy="650" r="3" fill="rgba(118, 255, 3, 0.25)" />
        </g>

        {/* ========================================================================= */}
        {/* 02. INTERCONNECTING FLOW WIRES & TRAVELING PHOTONS                        */}
        {/* ========================================================================= */}
        <g id="ux-flow-wires">
          {/* WIRE 1: Top Search Bar -> Phone 2 */}
          <path
            id="ux-path-search-to-phone2"
            d="M 690 75 C 690 120, 615 130, 615 180 C 615 220, 645 250, 610 285"
            fill="none"
            stroke="url(#ux-wire-green)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 690 75 C 690 120, 615 130, 615 180 C 615 220, 645 250, 610 285"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="ux-wire-flow-phase1"
          />

          {/* WIRE 2: Phone 1 -> Phone 2 */}
          <path
            id="ux-path-phone1-to-phone2"
            d="M 390 195 C 430 195, 410 275, 435 275"
            fill="none"
            stroke="url(#ux-wire-cyan)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 390 195 C 430 195, 410 275, 435 275"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="ux-wire-flow-phase1"
          />

          {/* WIRE 3: Phone 1 Lower -> Media Player */}
          <path
            d="M 225 355 C 180 375, 210 435, 255 455"
            fill="none"
            stroke="url(#ux-wire-cyan)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* WIRE 4: Phone 1 Bottom-Right -> Media Player -> 3D Mini Cube */}
          <path
            id="ux-path-phone1-to-cube"
            d="M 390 340 C 440 340, 430 475, 465 505 C 485 520, 495 545, 520 560"
            fill="none"
            stroke="url(#ux-wire-cyan-green)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M 390 340 C 440 340, 430 475, 465 505 C 485 520, 495 545, 520 560"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="ux-wire-flow-phase3"
          />

          {/* WIRE 5: Top Image Card -> Phone 3 */}
          <path
            d="M 825 190 C 825 235, 855 255, 855 305 C 855 335, 850 355, 825 355"
            fill="none"
            stroke="url(#ux-wire-cyan)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* WIRE 6: Phone 2 -> Phone 3 */}
          <path
            id="ux-path-phone2-to-phone3"
            d="M 630 355 C 655 355, 645 395, 670 395"
            fill="none"
            stroke="url(#ux-wire-green)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M 630 355 C 655 355, 645 395, 670 395"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="ux-wire-flow-phase2"
          />

          {/* WIRE 7: Phone 3 Right Node -> Form Card & Bottom Pill Bar */}
          <path
            id="ux-path-phone3-to-form"
            d="M 845 390 C 880 390, 870 435, 900 435"
            fill="none"
            stroke="url(#ux-wire-green)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M 845 390 C 880 390, 870 435, 900 435"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="ux-wire-flow-phase3"
          />
          <path
            d="M 845 390 C 875 430, 865 495, 885 535 C 895 555, 915 555, 945 555"
            fill="none"
            stroke="url(#ux-wire-green)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* WIRE 8: Phone 3 Lower -> Bottom Pill Bar */}
          <path
            d="M 725 535 C 655 560, 675 575, 710 575"
            fill="none"
            stroke="url(#ux-wire-cyan)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* WIRE 9: Typography Card -> Stepper Bar -> Phone 1 */}
          <path
            d="M 175 185 C 200 185, 200 235, 205 235"
            fill="none"
            stroke="url(#ux-wire-cyan)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* ------------------------------------------------------------- */}
          {/* SEQUENCED TRAVELING PHOTONS (Step 1 -> Line -> Step 2 -> Line)*/}
          {/* ------------------------------------------------------------- */}

          {/* PHOTON 1: Search Bar -> Phone 2 (Departs at ~1.0s, arrives ~2.4s) */}
          <g pointerEvents="none">
            <circle r="4" fill="#FFFFFF">
              <animateMotion
                dur="8s"
                repeatCount="indefinite"
                keyTimes="0; 0.125; 0.3; 1"
                keyPoints="0; 0; 1; 1"
                calcMode="linear"
              >
                <mpath href="#ux-path-search-to-phone2" />
              </animateMotion>
              <animate
                attributeName="opacity"
                dur="8s"
                repeatCount="indefinite"
                values="0; 0; 1; 1; 0; 0"
                keyTimes="0; 0.12; 0.13; 0.29; 0.31; 1"
              />
            </circle>
            <circle r="7.5" fill="none" stroke="#76FF03" strokeWidth="1.5">
              <animateMotion
                dur="8s"
                repeatCount="indefinite"
                keyTimes="0; 0.125; 0.3; 1"
                keyPoints="0; 0; 1; 1"
                calcMode="linear"
              >
                <mpath href="#ux-path-search-to-phone2" />
              </animateMotion>
              <animate
                attributeName="opacity"
                dur="8s"
                repeatCount="indefinite"
                values="0; 0; 1; 1; 0; 0"
                keyTimes="0; 0.12; 0.13; 0.29; 0.31; 1"
              />
            </circle>
          </g>

          {/* PHOTON 2: Phone 1 -> Phone 2 (Departs at ~1.2s, arrives ~2.5s) */}
          <g pointerEvents="none">
            <circle r="4" fill="#FFFFFF">
              <animateMotion
                dur="8s"
                repeatCount="indefinite"
                keyTimes="0; 0.15; 0.3125; 1"
                keyPoints="0; 0; 1; 1"
                calcMode="linear"
              >
                <mpath href="#ux-path-phone1-to-phone2" />
              </animateMotion>
              <animate
                attributeName="opacity"
                dur="8s"
                repeatCount="indefinite"
                values="0; 0; 1; 1; 0; 0"
                keyTimes="0; 0.14; 0.16; 0.3; 0.32; 1"
              />
            </circle>
            <circle r="7.5" fill="none" stroke="#00E5FF" strokeWidth="1.5">
              <animateMotion
                dur="8s"
                repeatCount="indefinite"
                keyTimes="0; 0.15; 0.3125; 1"
                keyPoints="0; 0; 1; 1"
                calcMode="linear"
              >
                <mpath href="#ux-path-phone1-to-phone2" />
              </animateMotion>
              <animate
                attributeName="opacity"
                dur="8s"
                repeatCount="indefinite"
                values="0; 0; 1; 1; 0; 0"
                keyTimes="0; 0.14; 0.16; 0.3; 0.32; 1"
              />
            </circle>
          </g>

          {/* PHOTON 3: Phone 2 -> Phone 3 (Departs at ~3.6s, arrives ~5.0s) */}
          <g pointerEvents="none">
            <circle r="4" fill="#FFFFFF">
              <animateMotion
                dur="8s"
                repeatCount="indefinite"
                keyTimes="0; 0.45; 0.625; 1"
                keyPoints="0; 0; 1; 1"
                calcMode="linear"
              >
                <mpath href="#ux-path-phone2-to-phone3" />
              </animateMotion>
              <animate
                attributeName="opacity"
                dur="8s"
                repeatCount="indefinite"
                values="0; 0; 1; 1; 0; 0"
                keyTimes="0; 0.44; 0.46; 0.61; 0.63; 1"
              />
            </circle>
            <circle r="7.5" fill="none" stroke="#76FF03" strokeWidth="1.5">
              <animateMotion
                dur="8s"
                repeatCount="indefinite"
                keyTimes="0; 0.45; 0.625; 1"
                keyPoints="0; 0; 1; 1"
                calcMode="linear"
              >
                <mpath href="#ux-path-phone2-to-phone3" />
              </animateMotion>
              <animate
                attributeName="opacity"
                dur="8s"
                repeatCount="indefinite"
                values="0; 0; 1; 1; 0; 0"
                keyTimes="0; 0.44; 0.46; 0.61; 0.63; 1"
              />
            </circle>
          </g>

          {/* PHOTON 4: Phone 3 -> Form Card (Departs at ~5.8s, arrives ~7.2s) */}
          <g pointerEvents="none">
            <circle r="4" fill="#FFFFFF">
              <animateMotion
                dur="8s"
                repeatCount="indefinite"
                keyTimes="0; 0.725; 0.9; 1"
                keyPoints="0; 0; 1; 1"
                calcMode="linear"
              >
                <mpath href="#ux-path-phone3-to-form" />
              </animateMotion>
              <animate
                attributeName="opacity"
                dur="8s"
                repeatCount="indefinite"
                values="0; 0; 1; 1; 0; 0"
                keyTimes="0; 0.71; 0.73; 0.89; 0.91; 1"
              />
            </circle>
            <circle r="7.5" fill="none" stroke="#76FF03" strokeWidth="1.5">
              <animateMotion
                dur="8s"
                repeatCount="indefinite"
                keyTimes="0; 0.725; 0.9; 1"
                keyPoints="0; 0; 1; 1"
                calcMode="linear"
              >
                <mpath href="#ux-path-phone3-to-form" />
              </animateMotion>
              <animate
                attributeName="opacity"
                dur="8s"
                repeatCount="indefinite"
                values="0; 0; 1; 1; 0; 0"
                keyTimes="0; 0.71; 0.73; 0.89; 0.91; 1"
              />
            </circle>
          </g>

          {/* PHOTON 5: Phone 1 -> 3D Mini Cube (Departs at ~6.0s, arrives ~7.4s) */}
          <g pointerEvents="none">
            <circle r="3.5" fill="#FFFFFF">
              <animateMotion
                dur="8s"
                repeatCount="indefinite"
                keyTimes="0; 0.75; 0.925; 1"
                keyPoints="0; 0; 1; 1"
                calcMode="linear"
              >
                <mpath href="#ux-path-phone1-to-cube" />
              </animateMotion>
              <animate
                attributeName="opacity"
                dur="8s"
                repeatCount="indefinite"
                values="0; 0; 1; 1; 0; 0"
                keyTimes="0; 0.74; 0.76; 0.91; 0.93; 1"
              />
            </circle>
            <circle r="7" fill="none" stroke="#00E5FF" strokeWidth="1.5">
              <animateMotion
                dur="8s"
                repeatCount="indefinite"
                keyTimes="0; 0.75; 0.925; 1"
                keyPoints="0; 0; 1; 1"
                calcMode="linear"
              >
                <mpath href="#ux-path-phone1-to-cube" />
              </animateMotion>
              <animate
                attributeName="opacity"
                dur="8s"
                repeatCount="indefinite"
                values="0; 0; 1; 1; 0; 0"
                keyTimes="0; 0.74; 0.76; 0.91; 0.93; 1"
              />
            </circle>
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 03. THREE CENTRAL SMARTPHONES (SEQUENCED HIGHLIGHT PHASES)                */}
        {/* ========================================================================= */}
        <g id="ux-phones-group">
          {/* ------------------------------------------------------------- */}
          {/* PHONE 1: LEFT SCREEN - Step 1 Active in Cycle (0s - 2.5s)     */}
          {/* ------------------------------------------------------------- */}
          <g id="ux-phone-1" transform="translate(205, 45)" className="ux-card-interactive">
            {/* Phone Chassis */}
            <rect
              x="0"
              y="0"
              width="185"
              height="360"
              rx="24"
              fill="url(#ux-phone-glass-1)"
              stroke="#00E5FF"
              strokeWidth="1.8"
              className="ux-step1-chassis"
            />

            {/* Speaker Notch */}
            <rect x="55" y="10" width="75" height="9" rx="4.5" fill="#010A1A" stroke="rgba(0, 229, 255, 0.4)" strokeWidth="0.8" />

            {/* Status Bar */}
            <text x="18" y="20" fill="rgba(255, 255, 255, 0.85)" fontSize="9" fontWeight="700" fontFamily="var(--font-sans, 'Inter', sans-serif)">
              3:41
            </text>
            <g transform="translate(150, 13)" fill="rgba(255, 255, 255, 0.85)">
              <rect x="0" y="4" width="2" height="4" rx="0.5" />
              <rect x="3" y="2" width="2" height="6" rx="0.5" />
              <rect x="6" y="0" width="2" height="8" rx="0.5" />
              <rect x="10" y="1" width="10" height="6" rx="1.5" fill="none" stroke="rgba(255, 255, 255, 0.85)" strokeWidth="0.8" />
              <rect x="12" y="2.5" width="5" height="3" />
            </g>

            {/* Hero Image Card */}
            <rect x="16" y="36" width="153" height="110" rx="12" fill="rgba(2, 16, 38, 0.9)" stroke="rgba(0, 229, 255, 0.3)" strokeWidth="1" />
            <path d="M 28 115 L 68 65 L 105 105 L 125 85 L 155 115" stroke="#00E5FF" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="135" cy="58" r="6" stroke="#00E5FF" strokeWidth="1.2" fill="none" />
            <rect x="28" y="125" width="70" height="4" rx="2" fill="rgba(255, 255, 255, 0.6)" />
            <rect x="28" y="133" width="45" height="4" rx="2" fill="rgba(255, 255, 255, 0.4)" />

            {/* Primary Pill CTA Button */}
            <rect x="26" y="156" width="133" height="24" rx="12" fill="rgba(0, 229, 255, 0.15)" stroke="#00E5FF" strokeWidth="1.2" />
            <rect x="62" y="166" width="60" height="4" rx="2" fill="#00E5FF" />

            {/* Analytics / Line Graph Card */}
            <rect x="16" y="190" width="153" height="125" rx="12" fill="rgba(2, 16, 38, 0.9)" stroke="rgba(0, 229, 255, 0.3)" strokeWidth="1" />
            <path
              d="M 28 275 C 45 285, 55 245, 75 255 C 95 265, 110 230, 130 240 C 145 248, 150 235, 157 230"
              fill="none"
              stroke="#00E5FF"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="75" cy="255" r="3" fill="#76FF03" />
            <circle cx="130" cy="240" r="3" fill="#00E5FF" />
            <line x1="28" y1="290" x2="157" y2="290" stroke="rgba(0, 229, 255, 0.15)" strokeWidth="0.8" />
            <line x1="28" y1="260" x2="157" y2="260" stroke="rgba(0, 229, 255, 0.1)" strokeWidth="0.8" strokeDasharray="3 3" />

            {/* Home Bar Indicator */}
            <rect x="62" y="342" width="60" height="4" rx="2" fill="rgba(255, 255, 255, 0.7)" />

            {/* Telemetry Nodes */}
            <circle cx="185" cy="150" r="4.5" fill="#76FF03" stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx="185" cy="295" r="4.5" fill="#00E5FF" stroke="#FFFFFF" strokeWidth="1.2" />
          </g>

          {/* ------------------------------------------------------------- */}
          {/* PHONE 2: MIDDLE SCREEN - Step 2 Active in Cycle (2.5s - 5.0s) */}
          {/* ------------------------------------------------------------- */}
          <g id="ux-phone-2" transform="translate(435, 140)" className="ux-card-interactive">
            {/* Phone Chassis */}
            <rect
              x="0"
              y="0"
              width="195"
              height="380"
              rx="26"
              fill="url(#ux-phone-glass-2)"
              stroke="#00E5FF"
              strokeWidth="2"
              className="ux-step2-chassis"
            />

            {/* Speaker Notch */}
            <rect x="60" y="10" width="75" height="9" rx="4.5" fill="#010A1A" stroke="rgba(0, 229, 255, 0.4)" strokeWidth="0.8" />

            {/* Status Bar */}
            <text x="20" y="21" fill="rgba(255, 255, 255, 0.85)" fontSize="9" fontWeight="700" fontFamily="var(--font-sans, 'Inter', sans-serif)">
              3:41
            </text>

            {/* User Profile Header */}
            <circle cx="48" cy="62" r="18" fill="rgba(0, 229, 255, 0.15)" stroke="#00E5FF" strokeWidth="1.4" />
            <circle cx="48" cy="57" r="6" fill="#00E5FF" />
            <path d="M 36 73 C 36 66, 60 66, 60 73" stroke="#00E5FF" strokeWidth="1.2" fill="none" />
            <rect x="76" y="52" width="75" height="5" rx="2.5" fill="#FFFFFF" />
            <rect x="76" y="64" width="45" height="4" rx="2" fill="rgba(255, 255, 255, 0.5)" />

            <line x1="20" y1="92" x2="175" y2="92" stroke="rgba(0, 229, 255, 0.18)" strokeWidth="1" />

            {/* Navigation List Items */}
            {/* Row 1 */}
            <g transform="translate(20, 108)">
              <circle cx="8" cy="8" r="4" fill="none" stroke="#00E5FF" strokeWidth="1.2" />
              <rect x="22" y="6" width="95" height="4" rx="2" fill="rgba(255, 255, 255, 0.75)" />
              <path d="M 148 4 L 152 8 L 148 12" stroke="#00E5FF" strokeWidth="1.4" fill="none" strokeLinecap="round" />
            </g>
            {/* Row 2 */}
            <g transform="translate(20, 142)">
              <circle cx="8" cy="8" r="4" fill="none" stroke="#00E5FF" strokeWidth="1.2" />
              <rect x="22" y="6" width="80" height="4" rx="2" fill="rgba(255, 255, 255, 0.75)" />
              <path d="M 148 4 L 152 8 L 148 12" stroke="#00E5FF" strokeWidth="1.4" fill="none" strokeLinecap="round" />
            </g>
            {/* Row 3 */}
            <g transform="translate(20, 176)">
              <circle cx="8" cy="8" r="4" fill="none" stroke="#00E5FF" strokeWidth="1.2" />
              <rect x="22" y="6" width="105" height="4" rx="2" fill="rgba(255, 255, 255, 0.75)" />
              <path d="M 148 4 L 152 8 L 148 12" stroke="#00E5FF" strokeWidth="1.4" fill="none" strokeLinecap="round" />
            </g>

            {/* Switch / Toggle Setting Row */}
            <g transform="translate(20, 218)">
              <circle cx="8" cy="8" r="4" fill="#76FF03" />
              <rect x="22" y="6" width="60" height="4" rx="2" fill="#FFFFFF" />
              <rect x="125" y="1" width="28" height="14" rx="7" fill="rgba(118, 255, 3, 0.25)" stroke="#76FF03" strokeWidth="1" />
              <circle cx="145" cy="8" r="5" fill="#76FF03" className="ux-step2-toggle" />
            </g>

            {/* Bottom Card Element */}
            <rect x="20" y="255" width="155" height="70" rx="12" fill="rgba(2, 16, 38, 0.85)" stroke="rgba(0, 229, 255, 0.3)" strokeWidth="1" />
            <rect x="35" y="272" width="70" height="4" rx="2" fill="#00E5FF" />
            <rect x="35" y="284" width="100" height="4" rx="2" fill="rgba(255, 255, 255, 0.5)" />
            <rect x="35" y="298" width="45" height="12" rx="6" fill="rgba(0, 229, 255, 0.2)" stroke="#00E5FF" strokeWidth="0.8" />

            {/* Home Indicator */}
            <rect x="67" y="362" width="60" height="4" rx="2" fill="rgba(255, 255, 255, 0.7)" />

            {/* Telemetry Nodes on Phone 2 */}
            <circle cx="0" cy="135" r="4.5" fill="#00E5FF" stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx="175" cy="145" r="5" fill="#76FF03" stroke="#FFFFFF" strokeWidth="1.4" />
            <circle cx="195" cy="215" r="4.5" fill="#00E5FF" stroke="#FFFFFF" strokeWidth="1.2" />
          </g>

          {/* ------------------------------------------------------------- */}
          {/* PHONE 3: RIGHT SCREEN - Step 3 Active in Cycle (5.0s - 7.5s)  */}
          {/* ------------------------------------------------------------- */}
          <g id="ux-phone-3" transform="translate(670, 190)" className="ux-card-interactive">
            {/* Phone Chassis */}
            <rect
              x="0"
              y="0"
              width="175"
              height="345"
              rx="24"
              fill="url(#ux-phone-glass-1)"
              stroke="#00E5FF"
              strokeWidth="1.8"
              className="ux-step3-chassis"
            />

            {/* Speaker Notch */}
            <rect x="50" y="10" width="75" height="9" rx="4.5" fill="#010A1A" stroke="rgba(0, 229, 255, 0.4)" strokeWidth="0.8" />

            {/* Status Bar */}
            <text x="18" y="20" fill="rgba(255, 255, 255, 0.85)" fontSize="9" fontWeight="700" fontFamily="var(--font-sans, 'Inter', sans-serif)">
              3:41
            </text>

            {/* Classic UI Wireframe Placeholder Banner */}
            <g transform="translate(16, 36)">
              <rect x="0" y="0" width="143" height="80" rx="10" fill="rgba(2, 16, 38, 0.85)" stroke="rgba(0, 229, 255, 0.35)" strokeWidth="1" />
              <line x1="0" y1="0" x2="143" y2="80" stroke="rgba(0, 229, 255, 0.3)" strokeWidth="1" />
              <line x1="143" y1="0" x2="0" y2="80" stroke="rgba(0, 229, 255, 0.3)" strokeWidth="1" />
            </g>

            {/* 3 Form Input Field Rows */}
            <g transform="translate(16, 132)">
              <circle cx="8" cy="8" r="4" fill="none" stroke="#00E5FF" strokeWidth="1.2" />
              <rect x="22" y="2" width="121" height="12" rx="4" fill="rgba(0, 229, 255, 0.08)" stroke="rgba(0, 229, 255, 0.25)" strokeWidth="0.8" />
              <rect x="30" y="6" width="55" height="4" rx="2" fill="rgba(255, 255, 255, 0.6)" />
            </g>
            <g transform="translate(16, 154)">
              <circle cx="8" cy="8" r="4" fill="none" stroke="#00E5FF" strokeWidth="1.2" />
              <rect x="22" y="2" width="121" height="12" rx="4" fill="rgba(0, 229, 255, 0.08)" stroke="rgba(0, 229, 255, 0.25)" strokeWidth="0.8" />
              <rect x="30" y="6" width="70" height="4" rx="2" fill="rgba(255, 255, 255, 0.6)" />
            </g>
            <g transform="translate(16, 176)">
              <circle cx="8" cy="8" r="4" fill="none" stroke="#00E5FF" strokeWidth="1.2" />
              <rect x="22" y="2" width="121" height="12" rx="4" fill="rgba(0, 229, 255, 0.08)" stroke="rgba(0, 229, 255, 0.25)" strokeWidth="0.8" />
              <rect x="30" y="6" width="45" height="4" rx="2" fill="rgba(255, 255, 255, 0.6)" />
            </g>

            {/* Dual CTA Action Buttons */}
            <rect x="16" y="206" width="143" height="26" rx="8" fill="rgba(0, 229, 255, 0.18)" stroke="#00E5FF" strokeWidth="1.2" />
            <rect x="52" y="217" width="70" height="4" rx="2" fill="#00E5FF" />
            <rect x="16" y="240" width="143" height="24" rx="8" fill="rgba(255, 255, 255, 0.05)" stroke="rgba(255, 255, 255, 0.25)" strokeWidth="1" />
            <rect x="60" y="250" width="55" height="4" rx="2" fill="rgba(255, 255, 255, 0.7)" />

            {/* Home Indicator */}
            <rect x="57" y="328" width="60" height="4" rx="2" fill="rgba(255, 255, 255, 0.7)" />

            {/* Telemetry Nodes on Phone 3 */}
            <circle cx="0" cy="205" r="4.5" fill="#76FF03" stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx="175" cy="200" r="5" fill="#76FF03" stroke="#FFFFFF" strokeWidth="1.4" />
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 04. SURROUNDING FLOATING UI/UX WIDGETS & GLASS CARDS                      */}
        {/* ========================================================================= */}
        <g id="ux-surrounding-widgets">
          {/* ------------------------------------------------------------- */}
          {/* WIDGET 1: Top-Left "Aa" Typography Card                       */}
          {/* ------------------------------------------------------------- */}
          <g id="ux-widget-aa" transform="translate(70, 140)" className="ux-card-interactive">
            <rect x="0" y="0" width="105" height="90" rx="18" fill="url(#ux-card-glass)" stroke="#00E5FF" strokeWidth="1.6" />
            <text
              x="52"
              y="58"
              textAnchor="middle"
              fill="#00E5FF"
              fontSize="38"
              fontWeight="800"
              fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
            >
              Aa
            </text>
          </g>

          {/* ------------------------------------------------------------- */}
          {/* WIDGET 2: Mid-Left Stepper / Pagination Bar                   */}
          {/* ------------------------------------------------------------- */}
          <g id="ux-widget-stepper" transform="translate(35, 270)" className="ux-card-interactive">
            <rect x="0" y="0" width="150" height="46" rx="23" fill="url(#ux-card-glass)" stroke="#00E5FF" strokeWidth="1.5" />
            <circle cx="28" cy="23" r="3" fill="rgba(0, 229, 255, 0.5)" />
            <circle cx="56" cy="23" r="5" fill="none" stroke="#00E5FF" strokeWidth="1.4" />
            <circle cx="85" cy="23" r="8" fill="none" stroke="#76FF03" strokeWidth="1.6" />
            <circle cx="85" cy="23" r="5" fill="#76FF03" />
            <circle cx="112" cy="23" r="5" fill="none" stroke="#00E5FF" strokeWidth="1.4" />
            <circle cx="112" cy="23" r="2" fill="#00E5FF" />
            <circle cx="132" cy="23" r="3" fill="rgba(0, 229, 255, 0.5)" />
          </g>

          {/* ------------------------------------------------------------- */}
          {/* WIDGET 3: Lower-Left Slider Controls Card                     */}
          {/* ------------------------------------------------------------- */}
          <g id="ux-widget-sliders" transform="translate(50, 360)" className="ux-card-interactive">
            <rect x="0" y="0" width="135" height="100" rx="16" fill="url(#ux-card-glass)" stroke="#00E5FF" strokeWidth="1.5" />
            {/* Slider 1: 75% */}
            <g transform="translate(18, 26)">
              <line x1="0" y1="0" x2="98" y2="0" stroke="rgba(0, 229, 255, 0.25)" strokeWidth="3" strokeLinecap="round" />
              <line x1="0" y1="0" x2="72" y2="0" stroke="#00E5FF" strokeWidth="3" strokeLinecap="round" />
              <circle cx="72" cy="0" r="5.5" fill="#02152C" stroke="#00E5FF" strokeWidth="1.8" />
              <circle cx="72" cy="0" r="2" fill="#FFFFFF" />
            </g>
            {/* Slider 2: 40% */}
            <g transform="translate(18, 52)">
              <line x1="0" y1="0" x2="98" y2="0" stroke="rgba(0, 229, 255, 0.25)" strokeWidth="3" strokeLinecap="round" />
              <line x1="0" y1="0" x2="42" y2="0" stroke="#00E5FF" strokeWidth="3" strokeLinecap="round" />
              <circle cx="42" cy="0" r="5.5" fill="#02152C" stroke="#00E5FF" strokeWidth="1.8" />
              <circle cx="42" cy="0" r="2" fill="#FFFFFF" />
            </g>
            {/* Slider 3: 85% */}
            <g transform="translate(18, 78)">
              <line x1="0" y1="0" x2="98" y2="0" stroke="rgba(0, 229, 255, 0.25)" strokeWidth="3" strokeLinecap="round" />
              <line x1="0" y1="0" x2="80" y2="0" stroke="#76FF03" strokeWidth="3" strokeLinecap="round" />
              <circle cx="80" cy="0" r="5.5" fill="#072210" stroke="#76FF03" strokeWidth="1.8" />
              <circle cx="80" cy="0" r="2" fill="#FFFFFF" />
            </g>
          </g>

          {/* ------------------------------------------------------------- */}
          {/* WIDGET 4: Bottom-Left 3D Isometric Wireframe Cube Box         */}
          {/* (Nested Inner Group Prevents Coordinate Jumps)                */}
          {/* ------------------------------------------------------------- */}
          <g id="ux-widget-cube" transform="translate(55, 485)">
            <g className="ux-float-cube-inner ux-card-interactive">
              {/* Isometric Glass Cube */}
              <polygon points="65,0 130,33 65,66 0,33" fill="url(#ux-cube-top)" stroke="#00E5FF" strokeWidth="1.5" />
              <polygon points="0,33 65,66 65,132 0,99" fill="url(#ux-cube-left)" stroke="#00E5FF" strokeWidth="1.5" />
              <polygon points="65,66 130,33 130,99 65,132" fill="url(#ux-cube-right)" stroke="#00E5FF" strokeWidth="1.5" />

              {/* Inner Coordinate Guides */}
              <line x1="65" y1="0" x2="65" y2="66" stroke="rgba(0, 229, 255, 0.35)" strokeWidth="0.9" strokeDasharray="3 3" />
              <line x1="0" y1="33" x2="130" y2="33" stroke="rgba(0, 229, 255, 0.35)" strokeWidth="0.9" strokeDasharray="3 3" />

              {/* Front Face Text */}
              <g transform="translate(40, 40) skewY(-26)">
                <text x="30" y="70" fill="#46be0eff" fontSize="14" fontWeight="800" letterSpacing="0.08em" fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)">
                  UI/UX
                </text>
                {/* <text x="20" y="12" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)">
                  &amp;
                </text>
                <text x="10" y="24" fill="#00E5FF" fontSize="9" fontWeight="800" letterSpacing="0.08em" fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)">
                  RAPID
                </text>
                <text x="-4" y="36" fill="#76FF03" fontSize="8.5" fontWeight="800" letterSpacing="0.06em" fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)">
                  PROTOTYPING
                </text> */}
              </g>

              {/* Node Spheres */}
              <circle cx="65" cy="0" r="2.2" fill="#76FF03" />
              <circle cx="130" cy="33" r="2.2" fill="#00E5FF" />
              <circle cx="65" cy="66" r="2.8" fill="#FFFFFF" />
              <circle cx="0" cy="33" r="2.2" fill="#00E5FF" />
              <circle cx="65" cy="132" r="2.2" fill="#76FF03" />
            </g>
          </g>

          {/* ------------------------------------------------------------- */}
          {/* WIDGET 5: Bottom Center-Left Media Player Card (Lime Theme)   */}
          {/* ------------------------------------------------------------- */}
          <g id="ux-widget-media-player" transform="translate(250, 445)" className="ux-card-interactive">
            <rect x="0" y="0" width="165" height="120" rx="16" fill="url(#ux-card-green-glass)" stroke="#76FF03" strokeWidth="1.8" />
            <rect x="142" y="10" width="12" height="6" rx="2" fill="none" stroke="#76FF03" strokeWidth="0.8" />

            {/* Play Button ▶ */}
            <circle cx="82" cy="52" r="18" fill="rgba(118, 255, 3, 0.18)" stroke="#76FF03" strokeWidth="1.4" />
            <polygon points="78,44 78,60 92,52" fill="#76FF03" />

            {/* Timeline Scrub Bar */}
            <g transform="translate(20, 84)">
              <line x1="0" y1="0" x2="125" y2="0" stroke="rgba(118, 255, 3, 0.25)" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="0" y1="0" x2="52" y2="0" stroke="#76FF03" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="52" cy="0" r="4.5" fill="#FFFFFF" stroke="#76FF03" strokeWidth="1.5" />
            </g>

            {/* Transport Controls */}
            <g transform="translate(28, 102)" fill="#76FF03">
              <polygon points="8,0 8,8 2,4" />
              <line x1="2" y1="0" x2="2" y2="8" stroke="#76FF03" strokeWidth="1.2" />
            </g>
            <circle cx="82" cy="106" r="3.5" fill="#76FF03" />
            <g transform="translate(130, 102)" fill="#76FF03">
              <polygon points="2,0 2,8 8,4" />
              <line x1="8" y1="0" x2="8" y2="8" stroke="#76FF03" strokeWidth="1.2" />
            </g>

            <circle cx="165" cy="60" r="4.5" fill="#00E5FF" stroke="#FFFFFF" strokeWidth="1.2" />
          </g>

          {/* 3D Mini Cube at wire terminus */}
          <g transform="translate(515, 555)">
            <polygon points="15,0 30,8 15,16 0,8" fill="rgba(0, 229, 255, 0.3)" stroke="#00E5FF" strokeWidth="1.2" />
            <polygon points="0,8 15,16 15,32 0,24" fill="rgba(0, 150, 220, 0.4)" stroke="#00E5FF" strokeWidth="1.2" />
            <polygon points="15,16 30,8 30,24 15,32" fill="rgba(0, 100, 180, 0.4)" stroke="#00E5FF" strokeWidth="1.2" />
          </g>

          {/* ------------------------------------------------------------- */}
          {/* WIDGET 6: Top-Center Search Bar Component                     */}
          {/* ------------------------------------------------------------- */}
          <g id="ux-widget-search" transform="translate(545, 50)" className="ux-card-interactive">
            <rect x="0" y="0" width="165" height="46" rx="23" fill="url(#ux-card-glass)" stroke="#00E5FF" strokeWidth="1.6" />
            {/* Magnifying Glass Icon 🔍 */}
            <g transform="translate(22, 14)" stroke="#00E5FF" strokeWidth="1.8" fill="none">
              <circle cx="7" cy="7" r="6" />
              <line x1="11" y1="11" x2="17" y2="17" strokeLinecap="round" />
            </g>
            <rect x="52" y="21" width="60" height="4" rx="2" fill="rgba(255, 255, 255, 0.65)" />
            <circle cx="145" cy="23" r="5" fill="#76FF03" stroke="#FFFFFF" strokeWidth="1.4" />
          </g>

          {/* ------------------------------------------------------------- */}
          {/* WIDGET 7: Top-Right Image Media Card                          */}
          {/* ------------------------------------------------------------- */}
          <g id="ux-widget-image" transform="translate(735, 45)" className="ux-card-interactive">
            <rect x="0" y="0" width="115" height="145" rx="16" fill="url(#ux-card-glass)" stroke="#00E5FF" strokeWidth="1.5" />
            <rect x="14" y="16" width="87" height="75" rx="10" fill="rgba(2, 16, 38, 0.9)" stroke="rgba(0, 229, 255, 0.25)" strokeWidth="0.8" />
            <circle cx="32" cy="36" r="4.5" fill="#00E5FF" />
            <path d="M 22 75 L 48 45 L 75 75 L 88 62 L 98 75" stroke="#00E5FF" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="18" y="104" width="65" height="4" rx="2" fill="#FFFFFF" />
            <rect x="18" y="115" width="45" height="3.5" rx="1.75" fill="rgba(255, 255, 255, 0.5)" />
            <rect x="18" y="125" width="30" height="3.5" rx="1.75" fill="rgba(255, 255, 255, 0.35)" />
            <circle cx="90" cy="145" r="4.5" fill="#00E5FF" stroke="#FFFFFF" strokeWidth="1.2" />
          </g>

          {/* ------------------------------------------------------------- */}
          {/* WIDGET 8: Far-Right Upper Checklist Task List (Lime Theme)    */}
          {/* ------------------------------------------------------------- */}
          <g id="ux-widget-checklist" transform="translate(885, 105)" className="ux-card-interactive">
            <rect x="0" y="0" width="115" height="150" rx="16" fill="url(#ux-card-green-glass)" stroke="#76FF03" strokeWidth="1.6" />
            {/* Checklist Items */}
            <g transform="translate(14, 24)">
              <rect x="0" y="0" width="14" height="14" rx="3" fill="rgba(118, 255, 3, 0.2)" stroke="#76FF03" strokeWidth="1.2" />
              <path d="M 3 7 L 6 10 L 11 3" stroke="#76FF03" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="22" y="5" width="60" height="4" rx="2" fill="#FFFFFF" />
            </g>
            <g transform="translate(14, 52)">
              <rect x="0" y="0" width="14" height="14" rx="3" fill="rgba(118, 255, 3, 0.2)" stroke="#76FF03" strokeWidth="1.2" />
              <path d="M 3 7 L 6 10 L 11 3" stroke="#76FF03" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="22" y="5" width="48" height="4" rx="2" fill="#FFFFFF" />
            </g>
            <g transform="translate(14, 80)">
              <rect x="0" y="0" width="14" height="14" rx="3" fill="rgba(118, 255, 3, 0.2)" stroke="#76FF03" strokeWidth="1.2" />
              <path d="M 3 7 L 6 10 L 11 3" stroke="#76FF03" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="22" y="5" width="55" height="4" rx="2" fill="#FFFFFF" />
            </g>
            <rect x="14" y="112" width="87" height="20" rx="6" fill="rgba(118, 255, 3, 0.15)" stroke="#76FF03" strokeWidth="1" />
            <rect x="36" y="120" width="42" height="4" rx="2" fill="#76FF03" />
          </g>

          {/* ------------------------------------------------------------- */}
          {/* WIDGET 9: Far-Right Middle 3-Tool Palette                     */}
          {/* ------------------------------------------------------------- */}
          <g id="ux-widget-tool-palette" transform="translate(875, 275)" className="ux-card-interactive">
            <rect x="0" y="0" width="150" height="54" rx="14" fill="url(#ux-card-glass)" stroke="#76FF03" strokeWidth="1.5" />
            <g transform="translate(24, 27)" stroke="#76FF03" strokeWidth="2">
              <line x1="-7" y1="0" x2="7" y2="0" strokeLinecap="round" />
              <line x1="0" y1="-7" x2="0" y2="7" strokeLinecap="round" />
            </g>
            <line x1="50" y1="12" x2="50" y2="42" stroke="rgba(0, 229, 255, 0.2)" strokeWidth="1" />
            <circle cx="75" cy="27" r="9" fill="none" stroke="#00E5FF" strokeWidth="2" />
            <line x1="100" y1="12" x2="100" y2="42" stroke="rgba(0, 229, 255, 0.2)" strokeWidth="1" />
            <polygon points="125,18 135,35 115,35" fill="none" stroke="#76FF03" strokeWidth="2" strokeLinejoin="round" />
          </g>

          {/* ------------------------------------------------------------- */}
          {/* WIDGET 10: Far-Right Lower Form / User Input Card             */}
          {/* ------------------------------------------------------------- */}
          <g id="ux-widget-form" transform="translate(895, 355)" className="ux-card-interactive">
            <rect x="0" y="0" width="140" height="165" rx="16" fill="url(#ux-card-glass)" stroke="#76FF03" strokeWidth="1.6" />
            <circle cx="26" cy="26" r="6" fill="#76FF03" />
            <circle cx="44" cy="26" r="6" fill="#00E5FF" />
            <rect x="20" y="44" width="95" height="5" rx="2.5" fill="#FFFFFF" />
            <rect x="20" y="58" width="75" height="4" rx="2" fill="rgba(255, 255, 255, 0.6)" />
            <rect x="20" y="72" width="60" height="4" rx="2" fill="rgba(255, 255, 255, 0.4)" />
            <rect x="18" y="98" width="104" height="48" rx="8" fill="rgba(0, 229, 255, 0.05)" stroke="#00E5FF" strokeWidth="1.2" strokeDasharray="4 3" />
            <rect x="38" y="120" width="64" height="4" rx="2" fill="#00E5FF" />
            <circle cx="0" cy="75" r="4.5" fill="#76FF03" stroke="#FFFFFF" strokeWidth="1.2" />
          </g>

          {/* ------------------------------------------------------------- */}
          {/* WIDGET 11: Bottom-Right Horizontal Telemetry Pill Bar         */}
          {/* ------------------------------------------------------------- */}
          <g id="ux-widget-telemetry-bar" transform="translate(660, 525)" className="ux-card-interactive">
            <rect x="0" y="0" width="300" height="65" rx="18" fill="url(#ux-card-green-glass)" stroke="#76FF03" strokeWidth="1.6" />
            <rect x="26" y="24" width="95" height="6" rx="3" fill="#76FF03" />
            <rect x="26" y="40" width="140" height="4" rx="2" fill="#FFFFFF" />
            <rect x="26" y="52" width="115" height="4" rx="2" fill="rgba(255, 255, 255, 0.6)" />
            <circle cx="280" cy="45" r="10" fill="none" stroke="#76FF03" strokeWidth="1.8" />
            <circle cx="280" cy="45" r="4" fill="#76FF03" />
          </g>
        </g>
      </svg>
    </div>
  );
};
