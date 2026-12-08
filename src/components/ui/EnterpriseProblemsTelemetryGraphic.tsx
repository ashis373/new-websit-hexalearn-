import React from 'react';

interface EnterpriseProblemsTelemetryGraphicProps {
  className?: string;
}

/**
 * Option 3: Giant Lightbulb, Complete Puzzle Wall & Engineer Fitting Final Piece
 * 
 * Based on New Reference Image:
 * - Left Side: Prominent Giant Stylized Solution Lightbulb with filament & glowing aura.
 * - Center Background: Complete 4-quadrant interlocking puzzle wall matrix with thin neon outlines.
 * - Center Foreground: Clean potted growth plant with organic leaves.
 * - Right Side: Enterprise professional / engineer character in action, placing the final interlocking puzzle piece into the matrix.
 * - Background: Rotating technical gears, soft ambient floating geometry, and precision ground shadows.
 * - Aesthetics: High-end thin-line outlines (1.2px - 1.8px), translucent slate/navy gradient fills, and Cyan/Emerald/Gold theme styling.
 */
export const EnterpriseProblemsTelemetryGraphic: React.FC<EnterpriseProblemsTelemetryGraphicProps> = ({ className = '' }) => {
  return (
    <div
      className={`enterprise-problems-puzzle-focus-graphic ${className}`}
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
          <filter id="puz3Glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="bulb3Glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Puzzle Pieces Gradients */}
          <linearGradient id="puz3Quad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#002b66" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#001438" stopOpacity="0.95" />
          </linearGradient>

          <linearGradient id="puz3Quad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#003f8a" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#001a44" stopOpacity="0.95" />
          </linearGradient>

          <linearGradient id="puz3Quad3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00224f" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#00102b" stopOpacity="0.95" />
          </linearGradient>

          {/* Carried Moving Piece Gradient (Vibrant Cyan/Emerald) */}
          <linearGradient id="puz3CarriedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#004d66" stopOpacity="0.2" />
          </linearGradient>

          {/* Giant Bulb Glow Gradient */}
          <linearGradient id="bulb3Core" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#e0f7fa" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#00d2d4" stopOpacity="0.25" />
          </linearGradient>

          {/* Character Clothes Gradient */}
          <linearGradient id="char3Shirt" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffcd26" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* ========================================================================= */}
        {/* 1. BACKGROUND ENVIRONMENT: Ambient Wash, Rotating Gears & Ground Baseline */}
        {/* ========================================================================= */}
        
        {/* Soft Ambient Background Organic Silhouette */}
        <path
          d="M 320 60 C 440 20, 720 30, 780 120 C 820 180, 790 280, 710 310 C 600 340, 260 330, 240 250 C 220 160, 240 90, 320 60 Z"
          fill="rgba(0, 210, 212, 0.03)"
          stroke="rgba(0, 210, 212, 0.12)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* Top-Left Ambient Rotating Gear */}
        <g transform="translate(260, 95)" opacity="0.4">
          <circle cx="0" cy="0" r="28" fill="none" stroke="var(--brand-cyan-300)" strokeWidth="1.2" strokeDasharray="4 4">
            <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="24s" repeatCount="indefinite" />
          </circle>
          <circle cx="0" cy="0" r="14" fill="rgba(0, 210, 212, 0.15)" stroke="var(--brand-cyan-300)" strokeWidth="1" />
        </g>

        {/* Lower-Right Ambient Rotating Gear */}
        <g transform="translate(580, 235)" opacity="0.4">
          <circle cx="0" cy="0" r="22" fill="none" stroke="var(--brand-accent-vibrant, #67C84A)" strokeWidth="1.2" strokeDasharray="3 4">
            <animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="18s" repeatCount="indefinite" />
          </circle>
          <circle cx="0" cy="0" r="10" fill="rgba(103, 200, 74, 0.15)" stroke="var(--brand-accent-vibrant, #67C84A)" strokeWidth="1" />
        </g>

        {/* Ground Platform Ellipses */}
        <ellipse cx="500" cy="315" rx="320" ry="18" fill="rgba(0, 23, 56, 0.6)" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
        <ellipse cx="295" cy="305" rx="75" ry="10" fill="rgba(0, 210, 212, 0.12)" />

        {/* ========================================================================= */}
        {/* 2. CENTER-LEFT: 4-QUADRANT LARGE INTERLOCKING PUZZLE MATRIX               */}
        {/* ========================================================================= */}
        <g transform="translate(300, 35)">
          {/* Main Matrix Container Frame */}
          {/* Top-Left Piece (Assembled) */}
          <path
            d="M 12 0 
               L 150 0 
               C 150 25, 172 25, 172 45 
               C 172 65, 150 65, 150 90 
               L 150 145 
               L 95 145 
               C 95 125, 75 125, 75 145 
               L 12 145 
               C 5 145, 0 140, 0 133 
               L 0 12 
               C 0 5, 5 0, 12 0 Z"
            fill="url(#puz3Quad1)"
            stroke="rgba(0, 210, 212, 0.5)"
            strokeWidth="1.8"
          />
          <text x="65" y="70" fill="var(--brand-cyan-300)" fontSize="11" fontWeight="800" fontFamily="var(--font-heading)">
            01. Strategy
          </text>
          <text x="65" y="88" fill="#94a3b8" fontSize="8.5" fontWeight="600">
            L&D & Architecture
          </text>

          {/* Top-Right Piece (Assembled) */}
          <g transform="translate(150, 0)">
            <path
              d="M 0 0 
                 L 150 0 
                 C 157 0, 162 5, 162 12 
                 L 162 133 
                 C 162 140, 157 145, 150 145 
                 L 90 145 
                 C 90 120, 68 120, 68 145 
                 L 0 145 
                 L 0 90 
                 C 22 90, 22 65, 0 65 
                 L 0 0 Z"
              fill="url(#puz3Quad2)"
              stroke="rgba(103, 200, 74, 0.5)"
              strokeWidth="1.8"
            />
            <text x="75" y="70" fill="var(--brand-accent-vibrant, #67C84A)" fontSize="11" fontWeight="800" fontFamily="var(--font-heading)">
              02. Software
            </text>
            <text x="75" y="88" fill="#94a3b8" fontSize="8.5" fontWeight="600">
              Cloud & Web APIs
            </text>
          </g>

          {/* Bottom-Left Piece (Assembled) */}
          <g transform="translate(0, 145)">
            <path
              d="M 0 0 
                 L 75 0 
                 C 75 20, 95 20, 95 0 
                 L 150 0 
                 L 150 140 
                 C 150 147, 145 152, 138 152 
                 L 12 152 
                 C 5 152, 0 147, 0 140 
                 Z"
              fill="url(#puz3Quad3)"
              stroke="rgba(255, 205, 38, 0.5)"
              strokeWidth="1.8"
            />
            <text x="65" y="75" fill="var(--brand-gold-400, #ffcd26)" fontSize="11" fontWeight="800" fontFamily="var(--font-heading)">
              03. Media & 3D
            </text>
            <text x="65" y="93" fill="#94a3b8" fontSize="8.5" fontWeight="600">
              Simulations & Motion
            </text>
          </g>

          {/* Bottom-Right Open Slot (The Target where the final piece connects) */}
          <g transform="translate(150, 145)" opacity="0.4">
            <rect
              x="2"
              y="2"
              width="158"
              height="148"
              rx="8"
              fill="none"
              stroke="#00d2d4"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
            <text x="80" y="80" fill="var(--brand-cyan-300)" fontSize="9.5" fontWeight="700" textAnchor="middle" letterSpacing="0.08em">
              TARGET FIT ZONE
            </text>
          </g>

          {/* Central Junction Hub Pulse Glow */}
          <circle cx="150" cy="145" r="4.5" fill="#ffffff" filter="url(#puz3Glow)" />
          <circle cx="150" cy="145" r="10" fill="none" stroke="var(--brand-cyan-300)" strokeWidth="1" strokeDasharray="2 3" />
        </g>

        {/* ========================================================================= */}
        {/* 3. LEFT FOREGROUND: GIANT STYLIZED SOLUTION LIGHTBULB                     */}
        {/* ========================================================================= */}
        <g transform="translate(295, 215)">
          {/* Subtle Ambient Float Glow */}
          <circle cx="0" cy="-45" r="65" fill="rgba(0, 210, 212, 0.14)" filter="url(#bulb3Glow)" />

          {/* Giant Bulb Glass Envelope */}
          <path
            d="M -54 -55 
               C -54 -105, 54 -105, 54 -55 
               C 54 -25, 34 -5, 28 15 
               L -28 15 
               C -34 -5, -54 -25, -54 -55 Z"
            fill="url(#bulb3Core)"
            stroke="var(--brand-cyan-300)"
            strokeWidth="2.4"
            filter="url(#puz3Glow)"
          />

          {/* Iconic Inner Filament Architecture */}
          <path
            d="M -18 15 L -12 -38 C -12 -58, -2 -58, -2 -38 C -2 -22, 2 -22, 2 -38 C 2 -58, 12 -58, 12 -38 L 18 15"
            fill="none"
            stroke="#001838"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Bulb Screw Base Socket */}
          <path
            d="M -26 15 L 26 15 L 20 42 L -20 42 Z"
            fill="#001433"
            stroke="rgba(255, 255, 255, 0.7)"
            strokeWidth="2"
          />
          <line x1="-24" y1="23" x2="24" y2="23" stroke="rgba(255, 255, 255, 0.5)" strokeWidth="1.5" />
          <line x1="-22" y1="31" x2="22" y2="31" stroke="rgba(255, 255, 255, 0.5)" strokeWidth="1.5" />

          {/* Bulb Contact Base */}
          <path d="M -12 42 C -12 48, 12 48, 12 42 Z" fill="var(--brand-cyan-300)" />
        </g>

        {/* ========================================================================= */}
        {/* 4. CENTER FOREGROUND: POTTED ENTERPRISE GROWTH PLANT                       */}
        {/* ========================================================================= */}
        <g transform="translate(445, 275)">
          {/* Modern Geometric Planter Pot */}
          <path
            d="M -16 0 L 16 0 L 12 24 L -12 24 Z"
            fill="#001838"
            stroke="var(--brand-cyan-300)"
            strokeWidth="1.8"
          />
          <line x1="-18" y1="0" x2="18" y2="0" stroke="var(--brand-cyan-300)" strokeWidth="2.2" strokeLinecap="round" />

          {/* Organic Sprouting Leaves (Growth Symbol) */}
          {/* Center Vertical Leaf */}
          <path
            d="M 0 0 C -10 -25, -2 -50, 0 -60 C 2 -50, 10 -25, 0 0 Z"
            fill="rgba(103, 200, 74, 0.3)"
            stroke="var(--brand-accent-vibrant, #67C84A)"
            strokeWidth="1.6"
          />
          {/* Left Angle Leaf */}
          <path
            d="M -4 0 C -20 -15, -28 -35, -25 -48 C -14 -40, -8 -20, -4 0 Z"
            fill="rgba(0, 210, 212, 0.25)"
            stroke="var(--brand-cyan-300)"
            strokeWidth="1.5"
          />
          {/* Right Angle Leaf */}
          <path
            d="M 4 0 C 20 -15, 28 -35, 25 -48 C 14 -40, 8 -20, 4 0 Z"
            fill="rgba(103, 200, 74, 0.25)"
            stroke="var(--brand-accent-vibrant, #67C84A)"
            strokeWidth="1.5"
          />
        </g>

        {/* ========================================================================= */}
        {/* 5. RIGHT FOREGROUND: ENGINEER/STRATEGIST PLACING FINAL PUZZLE PIECE     */}
        {/* ========================================================================= */}
        <g transform="translate(530, 95)">
          {/* CARRIED FINAL PUZZLE PIECE: 04. QA & Enterprise Scale */}
          <g transform="translate(0, 25)">
            <path
              d="M 0 0 
                 L 155 0 
                 C 162 0, 168 6, 168 14 
                 L 168 135 
                 C 168 142, 162 148, 155 148 
                 L 0 148 
                 L 0 95 
                 C -22 95, -22 65, 0 65 
                 L 0 0 Z"
              fill="url(#puz3CarriedGrad)"
              stroke="var(--brand-cyan-300)"
              strokeWidth="2.2"
              filter="url(#puz3Glow)"
            />
            {/* Rock-solid static text label inside carried piece */}
            <text x="80" y="65" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="var(--font-heading)">
              04. QA & Delivery
            </text>
            <text x="80" y="84" fill="#cbd5e1" fontSize="9" fontWeight="600">
              ISO & WCAG Gates
            </text>
          </g>

          {/* CHARACTER: MALE ENGINEER/DELIVERY LEADER (Thin Outline Theme Styling) */}
          <g transform="translate(145, 0)">
            {/* Head & Hair */}
            <circle cx="20" cy="0" r="14" fill="#001838" stroke="var(--brand-gold-400, #ffcd26)" strokeWidth="1.6" />
            <path d="M 10 -6 C 14 -16, 32 -16, 35 -6 C 26 -7, 18 -1, 14 4 Z" fill="var(--brand-gold-400, #ffcd26)" />

            {/* Torso & Shirt (Vibrant Amber/Gold) */}
            <path
              d="M 8 16 L 35 16 L 24 105 L -5 105 Z"
              fill="url(#char3Shirt)"
              stroke="var(--brand-gold-400, #ffcd26)"
              strokeWidth="1.8"
            />

            {/* Arms Holding & Pushing the Big Puzzle Piece into Matrix */}
            <path
              d="M 12 25 L -50 48 L -75 42"
              fill="none"
              stroke="var(--brand-gold-400, #ffcd26)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M 22 35 L -45 68 L -68 62"
              fill="none"
              stroke="var(--brand-gold-400, #ffcd26)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Pants/Legs in Dynamic Leaning Stance */}
            {/* Left Leg Supporting */}
            <path
              d="M 5 105 L -10 160 L -18 215 L -35 218"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Right Leg Stepping Forward */}
            <path
              d="M 22 105 L 45 155 L 60 215 L 75 218"
              fill="none"
              stroke="rgba(255, 255, 255, 0.8)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 6. BOTTOM TELEMETRY LABEL                                                 */}
        {/* ========================================================================= */}
        <g transform="translate(500, 342)" textAnchor="middle">
          <text fill="var(--brand-cyan-300)" fontSize="9" fontWeight="800" letterSpacing="0.14em" fontFamily="var(--font-heading)">
            INTEGRATED EXECUTION · DELIVERING EVERY MISSING PIECE IN ONE PARTNER
          </text>
        </g>
      </svg>
    </div>
  );
};
