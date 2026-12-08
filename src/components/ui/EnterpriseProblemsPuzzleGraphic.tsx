import React from 'react';

interface EnterpriseProblemsPuzzleGraphicProps {
  className?: string;
}

/**
 * Option 2: Human Collaboration & Interlocking Problem Solving (Thin Outline & Theme Aesthetics)
 * 
 * Visual Concept based on Reference Image:
 * - Two agile enterprise collaborators (male engineer & female strategist) carrying interlocking puzzle pieces
 * - Central interlocking puzzle foundation with floating incoming pieces fitting into place
 * - Glowing enterprise Innovation / Solution Lightbulb with radiant energy arcs at top center
 * - Animated floating question mark indicators transforming into clarity sparks
 * - Subtle revolving technical gear lines, trajectory flight paths, and organic foliage outline accents
 * - Fully styled to match HexaLearn Dark Slate/Navy + Cyan/Emerald brand palette with clean thin-line strokes (1.2px - 1.8px)
 */
export const EnterpriseProblemsPuzzleGraphic: React.FC<EnterpriseProblemsPuzzleGraphicProps> = ({ className = '' }) => {
  return (
    <div
      className={`enterprise-problems-puzzle-collab-graphic ${className}`}
      style={{
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto 2.5rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        pointerEvents: 'none',
        position: 'relative',
        zIndex: 1
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1000 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', maxHeight: '320px' }}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Luminous Glow Filter */}
          <filter id="puzzleOutlineGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Lightbulb Ray Glow */}
          <filter id="bulbGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Piece 1: Cyan Thin-Fill Gradient */}
          <linearGradient id="puzzleGradCyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#006688" stopOpacity="0.08" />
          </linearGradient>

          {/* Piece 2: Emerald Thin-Fill Gradient */}
          <linearGradient id="puzzleGradGreen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67C84A" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#245a16" stopOpacity="0.08" />
          </linearGradient>

          {/* Piece 3: Amber/Gold Thin-Fill Gradient */}
          <linearGradient id="puzzleGradGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffcd26" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#8a6700" stopOpacity="0.08" />
          </linearGradient>

          {/* Piece 4: Royal Blue Thin-Fill Gradient */}
          <linearGradient id="puzzleGradBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0369a1" stopOpacity="0.08" />
          </linearGradient>

          {/* Bulb Radiant Core */}
          <linearGradient id="bulbCoreGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffea79" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#ffcd26" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.2" />
          </linearGradient>

          {/* Character Clothes Gradient */}
          <linearGradient id="charSuit1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#004593" stopOpacity="0.5" />
          </linearGradient>

          <linearGradient id="charSuit2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67C84A" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#1e40af" stopOpacity="0.5" />
          </linearGradient>
        </defs>

        {/* ========================================================================= */}
        {/* 1. BACKGROUND ENVIRONMENT: Subtle Clouds, Thin Gears & Floor Guideline    */}
        {/* ========================================================================= */}
        
        {/* Ground Baseline with measurement dashes */}
        <line x1="60" y1="315" x2="940" y2="315" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1.5" />
        <line x1="120" y1="324" x2="880" y2="324" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1" strokeDasharray="6 8" />
        
        {/* Soft Background Clouds (Thin Outlines) */}
        <path
          d="M 200 65 C 200 55, 210 48, 220 50 C 225 40, 240 38, 250 45 C 260 40, 275 44, 278 54 C 285 55, 290 62, 288 70 C 280 72, 205 72, 200 65 Z"
          fill="rgba(255, 255, 255, 0.02)"
          stroke="rgba(255, 255, 255, 0.15)"
          strokeWidth="1"
        />
        <path
          d="M 720 55 C 720 45, 730 38, 740 40 C 745 30, 760 28, 770 35 C 780 30, 795 34, 798 44 C 805 45, 810 52, 808 60 C 800 62, 725 62, 720 55 Z"
          fill="rgba(255, 255, 255, 0.02)"
          stroke="rgba(255, 255, 255, 0.15)"
          strokeWidth="1"
        />

        {/* Background Technical Rotating Gear 1 (Left) */}
        <g transform="translate(390, 85)" opacity="0.45">
          <circle cx="0" cy="0" r="14" fill="none" stroke="var(--brand-cyan-300)" strokeWidth="1.2" strokeDasharray="3 3">
            <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="18s" repeatCount="indefinite" />
          </circle>
          <circle cx="0" cy="0" r="6" fill="rgba(0, 210, 212, 0.2)" stroke="var(--brand-cyan-300)" strokeWidth="1" />
        </g>

        {/* Background Technical Rotating Gear 2 (Right) */}
        <g transform="translate(900, 215)" opacity="0.45">
          <circle cx="0" cy="0" r="16" fill="none" stroke="var(--brand-accent-vibrant, #67C84A)" strokeWidth="1.2" strokeDasharray="4 4">
            <animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="22s" repeatCount="indefinite" />
          </circle>
          <circle cx="0" cy="0" r="7" fill="rgba(103, 200, 74, 0.2)" stroke="var(--brand-accent-vibrant, #67C84A)" strokeWidth="1" />
        </g>

        {/* ========================================================================= */}
        {/* 2. DYNAMIC QUESTION MARK (Single Floating Indicator of Enterprise Problem)*/}
        {/* ========================================================================= */}
        {/* Left Floating Question Mark (Cyan) */}
        <g transform="translate(235, 95)" opacity="0.85">
          <animateTransform
            attributeName="transform"
            type="translate"
            values="235,95; 235,88; 235,95"
            dur="3s"
            repeatCount="indefinite"
          />
          <path
            d="M 0 0 C 4 -12, 22 -14, 22 2 C 22 14, 10 16, 10 26"
            fill="none"
            stroke="var(--brand-cyan-300)"
            strokeWidth="3.2"
            strokeLinecap="round"
            filter="url(#puzzleOutlineGlow)"
          />
          <circle cx="10" cy="36" r="2.5" fill="var(--brand-cyan-300)" />
        </g>

        {/* ========================================================================= */}
        {/* 3. FLOATING FLIGHT TRAJECTORY (Curved dashed trajectory to final fit)     */}
        {/* ========================================================================= */}
        <path
          d="M 310 260 C 330 190, 480 180, 520 200 C 560 220, 680 190, 720 240"
          fill="none"
          stroke="rgba(0, 210, 212, 0.45)"
          strokeWidth="1.4"
          strokeDasharray="4 6"
        />
        {/* Moving spark along trajectory */}
        <circle r="3" fill="#ffffff" filter="url(#puzzleOutlineGlow)">
          <animateMotion
            path="M 310 260 C 330 190, 480 180, 520 200 C 560 220, 680 190, 720 240"
            dur="4s"
            repeatCount="indefinite"
          />
        </circle>

        {/* ========================================================================= */}
        {/* 4. CENTRAL SOLUTION LIGHTBULB (Glowing Idea/Breakthrough Catalyst)      */}
        {/* ========================================================================= */}
        <g transform="translate(500, 80)">
          {/* Subtle Float Pulse */}
          <animateTransform
            attributeName="transform"
            type="translate"
            values="500,80; 500,74; 500,80"
            dur="4s"
            repeatCount="indefinite"
          />

          {/* Radiant Glow Halo */}
          <circle cx="0" cy="0" r="48" fill="rgba(255, 205, 38, 0.12)" filter="url(#bulbGlow)" />

          {/* Thin Radiant Energy Rays */}
          <line x1="0" y1="-52" x2="0" y2="-64" stroke="#ffcd26" strokeWidth="2" strokeLinecap="round" />
          <line x1="-36" y1="-36" x2="-46" y2="-46" stroke="#ffcd26" strokeWidth="2" strokeLinecap="round" />
          <line x1="36" y1="-36" x2="46" y2="-46" stroke="#ffcd26" strokeWidth="2" strokeLinecap="round" />
          <line x1="-50" y1="-5" x2="-62" y2="-5" stroke="#ffcd26" strokeWidth="2" strokeLinecap="round" />
          <line x1="50" y1="-5" x2="62" y2="-5" stroke="#ffcd26" strokeWidth="2" strokeLinecap="round" />

          {/* Bulb Glass Outline & Ambient Core */}
          <path
            d="M -30 -10 C -30 -35, 30 -35, 30 -10 C 30 6, 18 18, 16 28 L -16 28 C -18 18, -30 6, -30 -10 Z"
            fill="url(#bulbCoreGrad)"
            stroke="#ffcd26"
            strokeWidth="2"
            filter="url(#puzzleOutlineGlow)"
          />

          {/* Glowing Inner Filament (Thin Line Wave) */}
          <path
            d="M -10 10 L -6 -8 L 0 4 L 6 -8 L 10 10"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Bulb Screw Base Socket */}
          <path
            d="M -15 28 L 15 28 L 12 40 L -12 40 Z"
            fill="#001838"
            stroke="rgba(255, 255, 255, 0.6)"
            strokeWidth="1.5"
          />
          <line x1="-14" y1="32" x2="14" y2="32" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="1" />
          <line x1="-13" y1="36" x2="13" y2="36" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="1" />

          {/* Bulb Bottom Contact */}
          <path d="M -7 40 C -7 44, 7 44, 7 40 Z" fill="#00d2d4" />
        </g>

        {/* ========================================================================= */}
        {/* 5. BASE ASSEMBLED PUZZLE MATRIX (Ground Interlocking Foundation)          */}
        {/* ========================================================================= */}
        <g transform="translate(355, 205)">
          {/* Base Piece A: Amber/Gold Foundation Piece */}
          <path
            d="M 10 0 
               L 65 0 
               C 65 -16, 85 -16, 85 0 
               L 145 0 
               L 145 110 
               L 10 110 
               C 4 110, 0 106, 0 100 
               L 0 10 
               C 0 4, 4 0, 10 0 Z"
            fill="url(#puzzleGradGold)"
            stroke="var(--brand-gold-400, #ffcd26)"
            strokeWidth="1.8"
            filter="url(#puzzleOutlineGlow)"
          />

          {/* Base Piece B: Blue/Indigo Interlocked Foundation Piece */}
          <g transform="translate(145, 0)">
            <path
              d="M 0 0 
                 L 140 0 
                 C 146 0, 150 4, 150 10 
                 L 150 100 
                 C 150 106, 146 110, 140 110 
                 L 0 110 
                 L 0 75 
                 C -18 75, -18 45, 0 45 
                 L 0 0 Z"
              fill="url(#puzzleGradBlue)"
              stroke="var(--brand-cyan-300)"
              strokeWidth="1.8"
              filter="url(#puzzleOutlineGlow)"
            />
          </g>

          {/* Interlocking Junction Glow Marker */}
          <circle cx="145" cy="60" r="4" fill="#ffffff" filter="url(#puzzleOutlineGlow)" />
          <circle cx="145" cy="60" r="8" fill="none" stroke="var(--brand-cyan-300)" strokeWidth="1" strokeDasharray="2 2" />
        </g>

        {/* ========================================================================= */}
        {/* 6. LEFT CHARACTER & CARRIED PUZZLE PIECE (Male Learning Designer/Dev)     */}
        {/* ========================================================================= */}
        <g transform="translate(115, 115)">
          {/* Carried Interlocking Piece 1 (Vibrant Emerald/Green - With Outward Right Tab) */}
          <g transform="translate(160, 0)">
            <path
              d="M 10 0 
                 L 48 0 
                 C 48 -14, 68 -14, 68 0 
                 L 115 0 
                 C 122 0, 125 4, 125 10 
                 L 125 38 
                 C 142 38, 142 68, 125 68 
                 L 125 98 
                 C 125 104, 122 108, 115 108 
                 L 68 108 
                 C 68 94, 48 94, 48 108 
                 L 10 108 
                 C 4 108, 0 104, 0 98 
                 L 0 10 
                 C 0 4, 4 0, 10 0 Z"
              fill="url(#puzzleGradGreen)"
              stroke="var(--brand-accent-vibrant, #67C84A)"
              strokeWidth="1.8"
              filter="url(#puzzleOutlineGlow)"
            />
          </g>

          {/* Left Figure (Thin Outline Professional Stylized Character) */}
          {/* Head & Hair */}
          <circle cx="140" cy="30" r="14" fill="#001838" stroke="var(--brand-cyan-300)" strokeWidth="1.5" />
          <path d="M 128 26 C 132 16, 150 18, 152 24 C 145 23, 138 27, 134 32 Z" fill="var(--brand-cyan-300)" />
          
          {/* Upper Body (Torso in Action Lean) */}
          <path
            d="M 128 44 L 152 44 L 142 110 L 115 110 Z"
            fill="url(#charSuit1)"
            stroke="var(--brand-cyan-300)"
            strokeWidth="1.6"
          />

          {/* Arms Reaching Forward Supporting the Puzzle Piece */}
          <path
            d="M 145 52 L 180 62 L 195 56"
            fill="none"
            stroke="var(--brand-cyan-300)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 132 58 L 175 75 L 188 72"
            fill="none"
            stroke="var(--brand-cyan-300)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Legs in Striding Forward Stance (Consistent 2.2px Thickness) */}
          {/* Left Leg Forward */}
          <path
            d="M 130 110 L 160 155 L 150 198 L 170 200"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right Leg Trailing */}
          <path
            d="M 120 110 L 85 145 L 60 185 L 42 188"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* ========================================================================= */}
        {/* 7. RIGHT CHARACTER & CARRIED PUZZLE PIECE (Female Solutions Architect)   */}
        {/* ========================================================================= */}
        <g transform="translate(620, 115)">
          {/* Carried Interlocking Piece 2 (Cyan Outline - With Inward Matching Left Socket) */}
          <g transform="translate(0, 0)">
            <path
              d="M 10 0 
                 L 55 0 
                 C 55 -14, 75 -14, 75 0 
                 L 115 0 
                 C 122 0, 125 4, 125 10 
                 L 125 98 
                 C 125 104, 122 108, 115 108 
                 L 75 108 
                 C 75 94, 55 94, 55 108 
                 L 10 108 
                 C 4 108, 0 104, 0 98 
                 L 0 68 
                 C 17 68, 17 38, 0 38 
                 L 0 10 
                 C 0 4, 4 0, 10 0 Z"
              fill="url(#puzzleGradCyan)"
              stroke="var(--brand-cyan-300)"
              strokeWidth="1.8"
              filter="url(#puzzleOutlineGlow)"
            />
          </g>

          {/* Right Figure (Thin Outline Stylized Character) */}
          {/* Head & Ponytail */}
          <circle cx="170" cy="30" r="13" fill="#001838" stroke="var(--brand-accent-vibrant, #67C84A)" strokeWidth="1.5" />
          <path d="M 160 26 C 165 16, 180 18, 182 25 C 188 28, 196 36, 192 46 C 186 42, 183 34, 178 32 Z" fill="var(--brand-accent-vibrant, #67C84A)" />

          {/* Upper Body (Top/Blouse) */}
          <path
            d="M 158 43 L 180 43 L 175 95 L 152 95 Z"
            fill="url(#charSuit2)"
            stroke="var(--brand-accent-vibrant, #67C84A)"
            strokeWidth="1.6"
          />

          {/* Skirt/Lower Form */}
          <path
            d="M 152 95 L 175 95 L 190 140 L 140 140 Z"
            fill="rgba(0, 33, 77, 0.8)"
            stroke="var(--brand-cyan-300)"
            strokeWidth="1.5"
          />

          {/* Arms Reaching Inward Carrying the Puzzle Piece */}
          <path
            d="M 160 52 L 125 65 L 110 60"
            fill="none"
            stroke="var(--brand-accent-vibrant, #67C84A)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 172 56 L 135 78 L 122 75"
            fill="none"
            stroke="var(--brand-accent-vibrant, #67C84A)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Legs Standing/Walking Inward (Consistent 2.2px Thickness) */}
          <path
            d="M 155 140 L 152 185 L 140 198"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 175 140 L 188 175 L 205 198"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* ========================================================================= */}
        {/* 8. TELEMETRY BADGES & COLLABORATIVE OUTCOME ANNOTATION                    */}
        {/* ========================================================================= */}
        <g transform="translate(500, 344)" textAnchor="middle">
          <text fill="var(--brand-cyan-300)" fontSize="13" fontWeight="800" letterSpacing="0.16em" fontFamily="var(--font-heading)">
            SYNCHRONIZING SILOED PROBLEMS INTO COMPLETE SOLUTIONS
          </text>
        </g>
      </svg>
    </div>
  );
};
