import React, { useState, useEffect } from 'react';

export const EnterpriseProofIndex: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [pulsePhase, setPulsePhase] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulsePhase((p) => (p + 1) % 100);
    }, 45);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`enterprise-proof-index-panel ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          borderRadius: '24px',
          overflow: 'hidden',
          background: 'radial-gradient(ellipse at 50% 45%, rgba(0, 42, 92, 0.95) 0%, #000c22 80%)'
        }}
      >
        {/* Subtle Circuit Grid Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(to right, rgba(0, 210, 212, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 210, 212, 0.06) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            pointerEvents: 'none'
          }}
        />

        <svg
          viewBox="0 0 1080 640"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: '100%', height: 'auto', display: 'block', userSelect: 'none' }}
          aria-label="HexaLearn Enterprise Case Study Project Architecture"
        >
          <defs>
            {/* Central Hub Multi-Stop Gradient */}
            <linearGradient id="hubBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00d2d4" />
              <stop offset="50%" stopColor="#3E8F2A" />
              <stop offset="100%" stopColor="#67C84A" />
            </linearGradient>
          </defs>

          {/* ========================================================================= */}
          {/* 01. STEPPED PCB CIRCUIT BUS LINES (BALANCED BACKGROUND ACCENTS)           */}
          {/* ========================================================================= */}
          <g opacity="0.35">
            {/* Left Background Circuits */}
            <path d="M 310 240 L 200 240 L 180 220 L 80 220" stroke="#67C84A" strokeWidth="1.2" strokeDasharray="3 4" />
            <circle cx="200" cy="240" r="3" fill="#67C84A" />
            <circle cx="80" cy="220" r="3" fill="#00d2d4" />

            {/* Right Background Circuits */}
            <path d="M 770 240 L 880 240 L 900 260 L 1000 260" stroke="#00d2d4" strokeWidth="1.2" strokeDasharray="3 4" />
            <circle cx="880" cy="240" r="3" fill="#00d2d4" />
            <circle cx="1000" cy="260" r="3" fill="#67C84A" />

            {/* Peripheral Node Lines */}
            <path d="M 770 430 L 840 430 L 860 455 L 960 455" stroke="#ffcd26" strokeWidth="1.2" />
            <circle cx="840" cy="430" r="3" fill="#ffcd26" />
            <circle cx="960" cy="455" r="3" fill="#00d2d4" />

            <path d="M 310 430 L 240 430 L 220 455 L 120 455" stroke="#00d2d4" strokeWidth="1.2" />
            <circle cx="240" cy="430" r="3" fill="#00d2d4" />
            <circle cx="120" cy="455" r="3" fill="#67C84A" />
          </g>

          {/* ========================================================================= */}
          {/* 02. DIRECT CONNECTING CONDUITS TO CENTRAL HUB (X: 540, Y: 240)            */}
          {/* ========================================================================= */}
          {/* Top-Left Conduit: Challenge -> Central Hub (Direct to Icon) */}
          <path
            d="M 398 138 C 428 165, 455 185, 485 195"
            stroke="#67C84A"
            strokeWidth="2.2"
            fill="none"
            opacity="0.85"
          />
          <path
            d="M 398 138 C 428 165, 455 185, 485 195"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeDasharray="6 14"
            strokeDashoffset={pulsePhase * -1}
            fill="none"
            opacity="0.95"
          />
          {/* Satellite waypoint on Top-Left Conduit */}
          <circle cx="445" cy="172" r="3.5" fill="#67C84A" />

          {/* Bottom-Left Conduit: Impact -> Central Hub (Direct to Icon) */}
          <path
            d="M 398 342 C 428 315, 455 295, 485 285"
            stroke="#00d2d4"
            strokeWidth="2.2"
            fill="none"
            opacity="0.85"
          />
          <path
            d="M 398 342 C 428 315, 455 295, 485 285"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeDasharray="6 14"
            strokeDashoffset={pulsePhase * -1.2}
            fill="none"
            opacity="0.95"
          />
          {/* Satellite waypoint on Bottom-Left Conduit */}
          <circle cx="445" cy="308" r="3.5" fill="#00d2d4" />

          {/* Top-Right Conduit: Approach -> Central Hub (Direct to Icon) */}
          <path
            d="M 682 138 C 652 165, 625 185, 595 195"
            stroke="#00d2d4"
            strokeWidth="2.2"
            fill="none"
            opacity="0.85"
          />
          <path
            d="M 682 138 C 652 165, 625 185, 595 195"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeDasharray="6 14"
            strokeDashoffset={pulsePhase * -1}
            fill="none"
            opacity="0.95"
          />
          {/* Satellite waypoint on Top-Right Conduit */}
          <circle cx="635" cy="172" r="3.5" fill="#00d2d4" />

          {/* Bottom-Right Conduit: Delivery -> Central Hub (Direct to Icon) */}
          <path
            d="M 682 342 C 652 315, 625 295, 595 285"
            stroke="#ffcd26"
            strokeWidth="2.2"
            fill="none"
            opacity="0.85"
          />
          <path
            d="M 682 342 C 652 315, 625 295, 595 285"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeDasharray="6 14"
            strokeDashoffset={pulsePhase * -1.2}
            fill="none"
            opacity="0.95"
          />
          {/* Satellite waypoint on Bottom-Right Conduit */}
          <circle cx="635" cy="308" r="3.5" fill="#ffcd26" />

          {/* ========================================================================= */}
          {/* 03. CENTRAL CONVERGENCE HUB (CENTERED AT X: 540, Y: 240)                  */}
          {/* ========================================================================= */}
          <g transform="translate(540, 240)">
            {/* Concentric Ambient Radar Pulse Rings */}
            <circle r="106" fill="none" stroke="rgba(0, 210, 212, 0.16)" strokeWidth="1.2" strokeDasharray="4 6" />
            <circle r="94" fill="none" stroke="rgba(103, 200, 74, 0.35)" strokeWidth="1.8" strokeDasharray="6 6" />
            <circle r="86" fill="none" stroke="rgba(0, 210, 212, 0.2)" strokeWidth="6" />
            <circle r="84" fill="none" stroke="url(#hubBorderGrad)" strokeWidth="3.5" />

            {/* Inner Dark Deep Navy Core */}
            <circle r="76" fill="#00142e" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1.5" />

            {/* Hub Typography */}
            <text y="-4" textAnchor="middle" fill="#00d2d4" fontSize="15" fontWeight="800" fontFamily="sans-serif" letterSpacing="0.14em">
            PROJECT  
            </text>
            <text y="24" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="900" fontFamily="sans-serif" letterSpacing="-0.02em">
              CASE STUDY
            </text>

            {/* Luminous Inner Arc Highlight */}
            <path
              d="M -54 -4 A 54 54 0 0 1 54 -4"
              stroke="#67C84A"
              strokeWidth="2.5"
              fill="none"
              opacity="0.85"
            />
          </g>

          {/* ========================================================================= */}
          {/* 04. TOP-LEFT: CHALLENGE QUADRANT (TEXT ON LEFT, ICON ON RIGHT)            */}
          {/* ========================================================================= */}
          <g transform="translate(370, 110)">
            {/* Outer Concentric Green Neon Ring with Modern Shield/Focus Icon */}
            <circle r="44" fill="none" stroke="rgba(103, 200, 74, 0.22)" strokeWidth="6" />
            <circle r="40" fill="#00142e" stroke="#67C84A" strokeWidth="2.8" />
            <circle r="34" fill="rgba(103, 200, 74, 0.15)" stroke="rgba(103, 200, 74, 0.5)" strokeWidth="1.2" />

            {/* Shield / Target Focus Icon */}
            <path
              d="M 0 -16 L 14 -10 L 14 3 C 14 12, 0 17, 0 17 C 0 17, -14 12, -14 3 L -14 -10 Z"
              fill="none"
              stroke="#67C84A"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <circle cx="0" cy="1" r="4.5" fill="none" stroke="#ffffff" strokeWidth="2" />
            <circle cx="0" cy="1" r="1.5" fill="#67C84A" />

            {/* Text on Left Side (Right-Aligned towards the Icon) */}
            <text x="-56" y="-10" textAnchor="end" fill="#67C84A" fontSize="18" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.06em">
              CHALLENGE
            </text>
            <text x="-56" y="14" textAnchor="end" fill="#ffffff" fontSize="14" fontWeight="600" fontFamily="sans-serif">
              Complex regulations,
            </text>
            <text x="-56" y="34" textAnchor="end" fill="#ffffff" fontSize="14" fontWeight="600" fontFamily="sans-serif">
              low learner engagement.
            </text>
          </g>

          {/* ========================================================================= */}
          {/* 05. BOTTOM-LEFT: IMPACT QUADRANT (TEXT ON LEFT, ICON ON RIGHT)            */}
          {/* ========================================================================= */}
          <g transform="translate(370, 370)">
            {/* Outer Concentric Cyan Neon Ring */}
            <circle r="44" fill="none" stroke="rgba(0, 210, 212, 0.22)" strokeWidth="6" />
            <circle r="40" fill="#00142e" stroke="#00d2d4" strokeWidth="2.8" />
            <circle r="34" fill="rgba(0, 210, 212, 0.15)" stroke="rgba(0, 210, 212, 0.5)" strokeWidth="1.2" />

            {/* Measurable ROI & Impact Growth Bars with Surging Trend Arrow */}
            {/* 3 Ascending Metric Bars */}
            <rect x="-12" y="-1" width="5.5" height="15" rx="1.8" fill="rgba(0, 210, 212, 0.35)" stroke="#00d2d4" strokeWidth="1.4" />
            <rect x="-3.5" y="-7" width="5.5" height="21" rx="1.8" fill="rgba(0, 210, 212, 0.65)" stroke="#00d2d4" strokeWidth="1.4" />
            <rect x="5" y="-14" width="5.5" height="28" rx="1.8" fill="rgba(103, 200, 74, 0.75)" stroke="#67C84A" strokeWidth="1.5" />

            {/* Upward Ascending Trend Line */}
            <path
              d="M -13 6 L -5 0 L 2 2 L 13 -10"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Arrowhead */}
            <path
              d="M 6.5 -10 L 13 -10 L 13 -3.5"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Peak Value Accent Beacon */}
            <circle cx="13" cy="-10" r="2.2" fill="#67C84A" />

            {/* Text on Left Side (Right-Aligned towards the Icon) */}
            <text x="-56" y="-10" textAnchor="end" fill="#00d2d4" fontSize="18" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.06em">
              IMPACT
            </text>
            <text x="-56" y="14" textAnchor="end" fill="#ffffff" fontSize="14" fontWeight="600" fontFamily="sans-serif">
              Higher completion rates,
            </text>
            <text x="-56" y="34" textAnchor="end" fill="#ffffff" fontSize="14" fontWeight="600" fontFamily="sans-serif">
              compliance + measurable ROI.
            </text>
          </g>

          {/* ========================================================================= */}
          {/* 06. TOP-RIGHT: APPROACH QUADRANT (ICON ON LEFT, TEXT ON RIGHT)            */}
          {/* ========================================================================= */}
          <g transform="translate(710, 110)">
            {/* Outer Concentric Cyan Neon Ring with AI Network Icon */}
            <circle r="44" fill="none" stroke="rgba(0, 210, 212, 0.22)" strokeWidth="6" />
            <circle r="40" fill="#00142e" stroke="#00d2d4" strokeWidth="2.8" />
            <circle r="34" fill="rgba(0, 210, 212, 0.15)" stroke="rgba(0, 210, 212, 0.5)" strokeWidth="1.2" />

            {/* Network Node Cluster Icon */}
            <circle cx="0" cy="0" r="5.5" fill="#67C84A" />
            <circle cx="-11" cy="-10" r="3.5" fill="#00d2d4" />
            <circle cx="11" cy="-10" r="3.5" fill="#00d2d4" />
            <circle cx="-10" cy="11" r="3.5" fill="#00d2d4" />
            <circle cx="10" cy="11" r="3.5" fill="#00d2d4" />
            <line x1="0" y1="0" x2="-11" y2="-10" stroke="#ffffff" strokeWidth="1.5" />
            <line x1="0" y1="0" x2="11" y2="-10" stroke="#ffffff" strokeWidth="1.5" />
            <line x1="0" y1="0" x2="-10" y2="11" stroke="#ffffff" strokeWidth="1.5" />
            <line x1="0" y1="0" x2="10" y2="11" stroke="#ffffff" strokeWidth="1.5" />

            {/* Title & Description */}
            <text x="56" y="-10" fill="#00d2d4" fontSize="18" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.06em">
              APPROACH
            </text>
            <text x="56" y="14" fill="#ffffff" fontSize="14" fontWeight="600" fontFamily="sans-serif">
              AI-powered RAG architecture,
            </text>
            <text x="56" y="34" fill="#ffffff" fontSize="14" fontWeight="600" fontFamily="sans-serif">
              ISO-aligned quality gates.
            </text>
          </g>

          {/* ========================================================================= */}
          {/* 07. BOTTOM-RIGHT: DELIVERY QUADRANT (ICON ON LEFT, TEXT ON RIGHT)         */}
          {/* ========================================================================= */}
          <g transform="translate(710, 370)">
            {/* Outer Concentric Gold Neon Ring with Code Bracket </> Icon */}
            <circle r="44" fill="none" stroke="rgba(255, 205, 38, 0.22)" strokeWidth="6" />
            <circle r="40" fill="#00142e" stroke="#ffcd26" strokeWidth="2.8" />
            <circle r="34" fill="rgba(255, 205, 38, 0.15)" stroke="rgba(255, 205, 38, 0.5)" strokeWidth="1.2" />

            {/* </> Code Symbol Icon */}
            <text x="0" y="9" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="900" fontFamily="monospace">
              &lt;/&gt;
            </text>

            {/* Title & Description */}
            <text x="56" y="-10" fill="#ffcd26" fontSize="18" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.06em">
              DELIVERY
            </text>
            <text x="56" y="14" fill="#ffffff" fontSize="14" fontWeight="600" fontFamily="sans-serif">
              Custom 3D platform, multilingual,
            </text>
            <text x="56" y="34" fill="#ffffff" fontSize="14" fontWeight="600" fontFamily="sans-serif">
              zero-defect deployment.
            </text>
          </g>

          {/* ========================================================================= */}
          {/* 08. BOTTOM HORIZONTAL PROCESS PIPELINE (DISCOVER -> DESIGN -> BUILD ...)  */}
          {/* ========================================================================= */}
          <g transform="translate(0, 520)">
            {/* 1. DISCOVER */}
            <g transform="translate(45, 0)">
              {/* Search Icon */}
              <circle cx="10" cy="10" r="5" stroke="#00d2d4" strokeWidth="1.8" fill="none" />
              <line x1="14" y1="14" x2="18" y2="18" stroke="#00d2d4" strokeWidth="1.8" strokeLinecap="round" />
              <text x="28" y="15" fill="#00d2d4" fontSize="13.5" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.06em">
                DISCOVER
              </text>
              <text x="0" y="34" fill="#ffffff" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">
                Understand needs & constraints
              </text>
            </g>

            {/* Arrow 1 */}
            <text x="220" y="16" fill="rgba(0, 210, 212, 0.8)" fontSize="16" fontFamily="sans-serif">→</text>

            {/* 2. DESIGN */}
            <g transform="translate(255, 0)">
              {/* Lightbulb Icon */}
              <path d="M 6 6 A 4.5 4.5 0 0 1 15 6 C 15 9.5 12 11 12 13 L 9 13 C 9 11 6 9.5 6 6 Z" fill="none" stroke="#00d2d4" strokeWidth="1.6" />
              <text x="24" y="15" fill="#00d2d4" fontSize="13.5" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.06em">
                DESIGN
              </text>
              <text x="0" y="34" fill="#ffffff" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">
                Architect the solution
              </text>
            </g>

            {/* Arrow 2 */}
            <text x="425" y="16" fill="rgba(0, 210, 212, 0.8)" fontSize="16" fontFamily="sans-serif">→</text>

            {/* 3. BUILD */}
            <g transform="translate(465, 0)">
              {/* Code symbol */}
              <text x="3" y="15" fill="#ffcd26" fontSize="12" fontWeight="900" fontFamily="monospace">&lt;/&gt;</text>
              <text x="30" y="15" fill="#ffcd26" fontSize="13.5" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.06em">
                BUILD
              </text>
              <text x="0" y="34" fill="#ffffff" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">
                Develop & integrate
              </text>
            </g>

            {/* Arrow 3 */}
            <text x="635" y="16" fill="rgba(255, 205, 38, 0.8)" fontSize="16" fontFamily="sans-serif">→</text>

            {/* 4. DEPLOY */}
            <g transform="translate(675, 0)">
              {/* Cloud icon */}
              <path d="M 4 14 A 3.5 3.5 0 0 1 7.5 10 A 4.5 4.5 0 0 1 15 10 A 3.5 3.5 0 0 1 18.5 14 Z" fill="none" stroke="#ffcd26" strokeWidth="1.6" />
              <text x="26" y="15" fill="#ffcd26" fontSize="13.5" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.06em">
                DEPLOY
              </text>
              <text x="0" y="34" fill="#ffffff" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">
                Launch & enable
              </text>
            </g>

            {/* Arrow 4 */}
            <text x="845" y="16" fill="rgba(103, 200, 74, 0.8)" fontSize="16" fontFamily="sans-serif">→</text>

            {/* 5. SCALE */}
            <g transform="translate(885, 0)">
              {/* Chart icon */}
              <path d="M 4 14.5 L 8.5 10 L 12.5 12.5 L 17 7" stroke="#67C84A" strokeWidth="1.8" fill="none" />
              <text x="26" y="15" fill="#67C84A" fontSize="13.5" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.06em">
                SCALE
              </text>
              <text x="0" y="34" fill="#ffffff" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">
                Measure & optimize
              </text>
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
};
