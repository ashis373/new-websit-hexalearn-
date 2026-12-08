import React from 'react';

interface MultimediaMotionHeroGraphicProps {
  className?: string;
}

/**
 * MultimediaMotionHeroGraphic
 * High-precision kinetic motion graphics & 2D animation studio visualizer:
 * - Real-time animation timeline with keyframe tracks, easing curves & scrubber
 * - Motion canvas showing kinetic character vector rigs & dynamic typographic layers
 * - Live synchronized audio waveform with decibel VU telemetry
 * - Export fidelity badges: Lottie Web JSON, 60 FPS 4K Master, EBU R128 audio
 */
export const MultimediaMotionHeroGraphic: React.FC<MultimediaMotionHeroGraphicProps> = ({
  className = ''
}) => {
  return (
    <div
      className={`multimedia-motion-hero-graphic ${className}`}
      style={{
        width: '100%',
        maxWidth: '580px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
      aria-label="HexaLearn Motion Graphics & 2D Animation Production Console Visualizer"
      role="img"
    >
      <svg
        viewBox="0 0 580 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          overflow: 'visible'
        }}
      >
        <defs>
          <linearGradient id="mmhg-bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00142A" />
            <stop offset="60%" stopColor="#000F22" />
            <stop offset="100%" stopColor="#000814" />
          </linearGradient>

          <linearGradient id="mmhg-card-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.08)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.02)" />
          </linearGradient>

          <linearGradient id="mmhg-cyan-green" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          <filter id="mmhg-glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="mmhg-glow-green" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <style>{`
          @keyframes mmhgSpin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes mmhgPulse {
            0%, 100% { opacity: 0.4; }
            50% { opacity: 0.95; }
          }
          @keyframes mmhgPlayhead {
            0% { transform: translateX(0px); }
            50% { transform: translateX(120px); }
            100% { transform: translateX(0px); }
          }
          @keyframes mmhgWave {
            0%, 100% { height: 8px; }
            50% { height: 26px; }
          }
          .mmhg-pulse {
            animation: mmhgPulse 2s ease-in-out infinite;
          }
          .mmhg-playhead {
            animation: mmhgPlayhead 6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          }
        `}</style>

        {/* Outer Motion Console Enclosure */}
        <rect
          x="10"
          y="10"
          width="560"
          height="400"
          rx="20"
          fill="url(#mmhg-bg-grad)"
          stroke="rgba(0, 210, 212, 0.25)"
          strokeWidth="1.5"
        />

        {/* Ambient Glow Orbs */}
        <circle cx="120" cy="120" r="90" fill="#00D2D4" opacity="0.08" filter="url(#mmhg-glow-cyan)" />
        <circle cx="480" cy="280" r="100" fill="#67C84A" opacity="0.08" filter="url(#mmhg-glow-green)" />

        {/* Console Header Bar */}
        <rect x="10" y="10" width="560" height="38" rx="20" fill="rgba(255, 255, 255, 0.03)" />
        <circle cx="35" cy="29" r="4.5" fill="#EF4444" opacity="0.8" />
        <circle cx="50" cy="29" r="4.5" fill="#F59E0B" opacity="0.8" />
        <circle cx="65" cy="29" r="4.5" fill="#10B981" opacity="0.8" />

        <text x="88" y="33" fill="#64748B" fontSize="10.5" fontFamily="'JetBrains Mono', monospace" fontWeight="600">
          hexalearn.motion-studio // timeline.composition
        </text>

        <rect x="420" y="21" width="135" height="18" rx="9" fill="rgba(0, 210, 212, 0.12)" stroke="rgba(0, 210, 212, 0.3)" />
        <circle cx="432" cy="30" r="3" fill="#00D2D4" className="mmhg-pulse" />
        <text x="442" y="33" fill="#00D2D4" fontSize="9.5" fontFamily="sans-serif" fontWeight="700">
          60 FPS · 4K RENDER
        </text>

        {/* Main Motion Canvas Viewport (Top Row) */}
        <rect
          x="35"
          y="62"
          width="320"
          height="180"
          rx="12"
          fill="#000918"
          stroke="rgba(255, 255, 255, 0.12)"
          strokeWidth="1.2"
        />

        {/* Viewport Safe Margins & Rule of Thirds Guide */}
        <rect x="45" y="72" width="300" height="160" rx="6" fill="none" stroke="rgba(0, 210, 212, 0.08)" strokeDasharray="3 3" />
        <line x1="145" y1="72" x2="145" y2="232" stroke="rgba(0, 210, 212, 0.06)" />
        <line x1="245" y1="72" x2="245" y2="232" stroke="rgba(0, 210, 212, 0.06)" />

        {/* Kinetic Animated Graphics in Viewport */}
        <g>
          {/* Central Rotating Orbit Ring */}
          <circle cx="180" cy="150" r="45" fill="none" stroke="url(#mmhg-cyan-green)" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.6" />
          <circle cx="180" cy="150" r="28" fill="rgba(103, 200, 74, 0.06)" stroke="#67C84A" strokeWidth="1.5" />

          {/* Central Animated Character / Icon Symbol */}
          <polygon points="175,142 190,150 175,158" fill="#67C84A" />

          {/* Kinetic Orbiting Nodes */}
          <circle cx="135" cy="150" r="6" fill="#00D2D4" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="225" cy="150" r="5" fill="#38BDF8" />
          <circle cx="180" cy="105" r="4.5" fill="#FFCD26" />
          <circle cx="180" cy="195" r="5" fill="#67C84A" />

          {/* Motion Path Trail */}
          <path d="M 90 190 Q 140 110, 270 140 T 320 180" fill="none" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="2" strokeDasharray="4 4" />

          {/* Kinetic Typography Layer */}
          <rect x="52" y="80" width="110" height="20" rx="4" fill="rgba(0, 0, 0, 0.6)" stroke="rgba(255, 255, 255, 0.1)" />
          <text x="60" y="94" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">
            KINETIC TYPO · 120BPM
          </text>
        </g>

        {/* Viewport Timecode Overlay */}
        <rect x="235" y="212" width="110" height="22" rx="5" fill="rgba(0, 0, 0, 0.8)" stroke="rgba(0, 210, 212, 0.3)" />
        <text x="245" y="227" fill="#00D2D4" fontSize="10.5" fontFamily="'JetBrains Mono', monospace" fontWeight="700">
          TC: 00:01:24:18
        </text>

        {/* Right Column: Easing Curve Inspector & Audio VU Levels */}
        <g>
          {/* Easing Curve Inspector */}
          <rect
            x="370"
            y="62"
            width="185"
            height="110"
            rx="12"
            fill="url(#mmhg-card-grad)"
            stroke="rgba(255, 255, 255, 0.12)"
          />
          <text x="385" y="82" fill="#94A3B8" fontSize="9" fontWeight="800" letterSpacing="0.06em">
            EASING GRAPH (CUBIC-BEZIER)
          </text>

          {/* Coordinate Box */}
          <rect x="385" y="92" width="155" height="50" rx="6" fill="#000918" stroke="rgba(103, 200, 74, 0.2)" />
          <path d="M 395 132 C 430 132, 450 102, 530 102" fill="none" stroke="#67C84A" strokeWidth="2" />
          <circle cx="395" cy="132" r="3.5" fill="#67C84A" />
          <circle cx="530" cy="102" r="3.5" fill="#67C84A" />
          <text x="395" y="156" fill="#67C84A" fontSize="8.5" fontFamily="'JetBrains Mono', monospace">
            cubic-bezier(0.16, 1, 0.3, 1)
          </text>

          {/* Audio VU Telemetry Card */}
          <rect
            x="370"
            y="182"
            width="185"
            height="60"
            rx="12"
            fill="url(#mmhg-card-grad)"
            stroke="rgba(255, 255, 255, 0.12)"
          />
          <text x="385" y="200" fill="#94A3B8" fontSize="9" fontWeight="800" letterSpacing="0.06em">
            AUDIO MASTERING (EBU R128)
          </text>

          {/* Dynamic Waveform Bars */}
          <g transform="translate(385, 210)">
            {[14, 22, 10, 18, 26, 15, 20, 24, 12, 19, 25, 16, 21, 23, 11, 17, 24, 18, 14, 20].map((h, i) => (
              <rect
                key={i}
                x={i * 7.5}
                y={26 - h}
                width="4.5"
                height={h}
                rx="2"
                fill={h > 22 ? '#FFCD26' : '#00D2D4'}
                opacity={0.85}
              />
            ))}
          </g>
        </g>

        {/* Lower Multi-Track Timeline Editor */}
        <g>
          <rect
            x="35"
            y="256"
            width="520"
            height="100"
            rx="12"
            fill="#000B1A"
            stroke="rgba(0, 210, 212, 0.2)"
            strokeWidth="1.2"
          />

          {/* Timeline Track Labels (Left) */}
          <rect x="35" y="256" width="105" height="100" rx="12" fill="rgba(255, 255, 255, 0.04)" />
          <text x="46" y="278" fill="#67C84A" fontSize="8.5" fontWeight="700">TRACK 01: Character Rig</text>
          <text x="46" y="302" fill="#00D2D4" fontSize="8.5" fontWeight="700">TRACK 02: Kinetic Typo</text>
          <text x="46" y="326" fill="#38BDF8" fontSize="8.5" fontWeight="700">TRACK 03: Particle FX</text>
          <text x="46" y="348" fill="#FFCD26" fontSize="8.5" fontWeight="700">TRACK 04: Voiceover (L/R)</text>

          {/* Timeline Keyframe Clips (Right) */}
          <g transform="translate(145, 0)">
            {/* Track 1 Clip */}
            <rect x="10" y="268" width="190" height="14" rx="4" fill="rgba(103, 200, 74, 0.2)" stroke="#67C84A" strokeWidth="1" />
            <polygon points="35,275 40,270 45,275 40,280" fill="#FFFFFF" />
            <polygon points="120,275 125,270 130,275 125,280" fill="#FFFFFF" />

            {/* Track 2 Clip */}
            <rect x="40" y="292" width="240" height="14" rx="4" fill="rgba(0, 210, 212, 0.2)" stroke="#00D2D4" strokeWidth="1" />
            <polygon points="80,299 85,294 90,299 85,304" fill="#FFFFFF" />
            <polygon points="210,299 215,294 220,299 215,304" fill="#FFFFFF" />

            {/* Track 3 Clip */}
            <rect x="80" y="316" width="160" height="14" rx="4" fill="rgba(56, 189, 248, 0.2)" stroke="#38BDF8" strokeWidth="1" />

            {/* Track 4 Clip (Audio Wave) */}
            <rect x="10" y="338" width="340" height="12" rx="4" fill="rgba(255, 205, 38, 0.15)" stroke="#FFCD26" strokeWidth="0.8" />
            <line x1="20" y1="344" x2="340" y2="344" stroke="#FFCD26" strokeWidth="1" strokeDasharray="2 3" />

            {/* Animated Playhead Needle */}
            <g className="mmhg-playhead">
              <line x1="120" y1="260" x2="120" y2="352" stroke="#EF4444" strokeWidth="2" />
              <polygon points="115,260 125,260 120,268" fill="#EF4444" />
            </g>
          </g>
        </g>

        {/* Bottom Delivery Standard Strip */}
        <g>
          <rect x="35" y="368" width="520" height="28" rx="8" fill="rgba(255, 255, 255, 0.04)" stroke="rgba(255, 255, 255, 0.08)" />
          <circle cx="48" cy="382" r="3" fill="#00D2D4" />
          <text x="58" y="386" fill="#94A3B8" fontSize="9.5" fontWeight="600">
            Engineered output: Lottie Web JSON / MP4 H.264 & H.265 / Apple ProRes 422 / WebM transparent alpha
          </text>
        </g>
      </svg>
    </div>
  );
};

