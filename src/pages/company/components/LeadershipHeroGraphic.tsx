import React, { useId } from 'react';
import { getAppUrl } from '../../../services/urlHelper';

interface LeadershipHeroGraphicProps {
  className?: string;
  style?: React.CSSProperties;
}

const leaders = [
  { id: '01', name: 'Strategic vision', role: 'Direction', x: 440, y: 108, labelX: 440, labelY: 36, labelWidth: 240, color: '#67C84A', icon: 'vision' },
  { id: '02', name: 'Innovation', role: 'Pedagogical & Tech Innovation', x: 612, y: 185, labelX: 768, labelY: 185, labelWidth: 205, color: '#00D2D4', icon: 'innovation' },
  { id: '03', name: 'Technology', role: 'Engineering Mastery', x: 612, y: 365, labelX: 768, labelY: 365, labelWidth: 205, color: '#67C84A', icon: 'technology' },
  { id: '04', name: 'Client partnership', role: 'Trust & Transparency', x: 440, y: 442, labelX: 440, labelY: 514, labelWidth: 255, color: '#00D2D4', icon: 'partnership' },
  { id: '05', name: 'Excellence', role: 'Quality & Security Standards', x: 268, y: 365, labelX: 112, labelY: 365, labelWidth: 205, color: '#67C84A', icon: 'excellence' },
  { id: '06', name: 'People first', role: 'Culture & Team Empowerment', x: 268, y: 185, labelX: 112, labelY: 185, labelWidth: 205, color: '#00D2D4', icon: 'people' }
];

const iconPaths: Record<string, React.ReactNode> = {
  vision: (
    <>
      <path d="M3 12S6.5 5.5 12 5.5 21 12 21 12s-3.5 6.5-9 6.5S3 12 3 12Z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  innovation: (
    <>
      <path d="M9 18h6M10 21h4M8.5 14.5a6 6 0 1 1 7 0c-.9.7-1.5 1.6-1.5 2.5h-4c0-.9-.6-1.8-1.5-2.5Z" />
      <path d="M12 2v2M4.9 5l1.4 1.4M19.1 5l-1.4 1.4" />
    </>
  ),
  technology: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8M12 17v4M9 9l-2 2 2 2M15 9l2 2-2 2" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20v-1.5a6 6 0 0 1 12 0V20M16 5.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 4.5V20" />
    </>
  ),
  partnership: (
    <>
      <path d="M8 12 5.5 9.5a2.5 2.5 0 0 0-3.5 3.5l4 4a3 3 0 0 0 4.2 0l1.8-1.8" />
      <path d="m16 12 2.5-2.5a2.5 2.5 0 0 1 3.5 3.5l-4 4a3 3 0 0 1-4.2 0L12 13.7" />
      <path d="m8 12 2-2a2.8 2.8 0 0 1 4 0l2 2-4 4-4-4Z" />
    </>
  ),
  excellence: (
    <>
      <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
    </>
  )
};

export const LeadershipHeroGraphic: React.FC<LeadershipHeroGraphicProps> = ({
  className = '',
  style
}) => {
  const generatedId = useId().replace(/:/g, '');
  const gradientId = `leadership-gradient-${generatedId}`;
  const glowId = `leadership-glow-${generatedId}`;
  const centerGlowId = `leadership-center-${generatedId}`;

  return (
    <div
      className={`leadership-hero-graphic ${className}`}
      style={{
        width: '100%',
        maxWidth: '780px',
        margin: '0 auto',
        position: 'relative',
        ...style
      }}
    >
      <style>{`
        .leadership-hero-graphic {
          aspect-ratio: 880 / 600;
          isolation: isolate;
        }

        .leadership-hero-graphic svg {
          display: block;
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        .lh-orbit {
          transform-origin: 440px 275px;
          animation: lhOrbit 45s linear infinite;
        }

        .lh-orbit-reverse {
          transform-origin: 440px 275px;
          animation: lhOrbit 32s linear infinite reverse;
        }

        .lh-flow {
          stroke-dasharray: 7 11;
          animation: lhFlow 3s linear infinite;
        }

        .lh-center-breathe {
          transform-box: fill-box;
          transform-origin: center;
          animation: lhBreathe 4s ease-in-out infinite alternate;
        }

        .lh-pulse {
          transform-box: fill-box;
          transform-origin: center;
          animation: lhPulse 2.8s ease-out infinite;
        }

        .lh-pulse-delay {
          animation-delay: 1.4s;
        }

        @keyframes lhOrbit {
          to { transform: rotate(360deg); }
        }

        @keyframes lhFlow {
          to { stroke-dashoffset: -36; }
        }

        @keyframes lhBreathe {
          from { opacity: .88; transform: scale(.99); }
          to { opacity: 1; transform: scale(1.02); }
        }

        @keyframes lhPulse {
          0% { transform: scale(.75); opacity: .6; }
          100% { transform: scale(1.55); opacity: 0; }
        }

        @media (max-width: 640px) {
          .leadership-hero-graphic {
            aspect-ratio: 880 / 600;
            max-width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .leadership-hero-graphic *,
          .leadership-hero-graphic *::before {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <svg
        viewBox="0 0 880 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="HexaLearn Leadership Principles Diagram"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#00D2D4" />
          </linearGradient>

          <radialGradient id={centerGlowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00D2D4" stopOpacity=".35" />
            <stop offset="45%" stopColor="#67C84A" stopOpacity=".18" />
            <stop offset="75%" stopColor="#004593" stopOpacity=".12" />
            <stop offset="100%" stopColor="#000C22" stopOpacity="0" />
          </radialGradient>

          <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Ambient atmospheric backdrop */}
        <circle cx="440" cy="275" r="285" fill={`url(#${centerGlowId})`} />

        {/* Orbit telemetry rings */}
        <g className="lh-orbit">
          <ellipse
            cx="440"
            cy="275"
            rx="196"
            ry="170"
            stroke="rgba(0, 210, 212, 0.22)"
            strokeWidth="1.2"
            strokeDasharray="4 9"
            fill="none"
          />
          <circle cx="636" cy="275" r="4" fill="#67C84A" filter={`url(#${glowId})`} />
          <circle cx="244" cy="275" r="3.5" fill="#00D2D4" filter={`url(#${glowId})`} />
        </g>

        <g className="lh-orbit-reverse">
          <ellipse
            cx="440"
            cy="275"
            rx="150"
            ry="135"
            stroke="rgba(103, 200, 74, 0.25)"
            strokeWidth="1.2"
            strokeDasharray="6 10"
            fill="none"
          />
          <circle cx="440" cy="140" r="3.5" fill="#67C84A" />
          <circle cx="440" cy="410" r="3" fill="#00D2D4" />
        </g>

        {/* Dynamic laser connection lines */}
        {leaders.map((leader, index) => (
          <g key={`flow-${leader.id}`}>
            <line
              x1="440"
              y1="275"
              x2={leader.x}
              y2={leader.y}
              stroke="rgba(255, 255, 255, 0.12)"
              strokeWidth="1"
            />
            <line
              x1="440"
              y1="275"
              x2={leader.x}
              y2={leader.y}
              stroke={leader.color}
              strokeOpacity=".7"
              strokeWidth="1.5"
              className="lh-flow"
              style={{ animationDelay: `${index * 0.22}s` }}
            />
            <circle
              cx={(440 + leader.x) / 2}
              cy={(275 + leader.y) / 2}
              r="2.5"
              fill={leader.color}
              opacity=".85"
            />
          </g>
        ))}

        {/* Central leadership hub */}
        <g className="lh-center-breathe">
          <circle cx="440" cy="275" r="112" fill="#67C84A" opacity=".04" />
          <circle cx="440" cy="275" r="102" stroke={`url(#${gradientId})`} strokeWidth="1.8" opacity=".75" />
          <circle cx="440" cy="275" r="93" fill="#00132F" stroke="#00D2D4" strokeOpacity=".42" strokeWidth="1.4" />

          <circle
            cx="440"
            cy="275"
            r="83"
            fill="none"
            stroke="#67C84A"
            strokeOpacity=".3"
            strokeDasharray="3 7"
          />

          {/* Authentic HexaLearn Brand Spiral Emblem */}
          <image
            href={getAppUrl('/hexalearn-spiral-emblem.png')}
            x="413"
            y="203"
            width="54"
            height="54"
            preserveAspectRatio="xMidYMid meet"
          />

          <text
            x="440"
            y="286"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="21"
            fontWeight="900"
            letterSpacing="2.2"
            fontFamily="'Plus Jakarta Sans', Inter, sans-serif"
          >
            LEADERSHIP
          </text>

          <text
            x="440"
            y="310"
            textAnchor="middle"
            fill="#67E8F9"
            fontSize="13.5"
            fontWeight="800"
            letterSpacing="1.4"
            fontFamily="'Plus Jakarta Sans', Inter, sans-serif"
          >
            ONE SHARED VISION
          </text>
        </g>

        {/* Leadership nodes (non-interactive decorative diagram) */}
        {leaders.map((leader, index) => (
          <g key={leader.id}>
            {/* Pulse ring */}
            <circle
              cx={leader.x}
              cy={leader.y}
              r="26"
              fill="none"
              stroke={leader.color}
              strokeWidth="1.2"
              className="lh-pulse"
              style={{ animationDelay: `${index * 0.18}s` }}
            />
            <circle
              cx={leader.x}
              cy={leader.y}
              r="26"
              fill="none"
              stroke={leader.color}
              strokeWidth="1.2"
              className="lh-pulse lh-pulse-delay"
              style={{ animationDelay: `${index * 0.18}s` }}
            />

            {/* Node body */}
            <circle
              cx={leader.x}
              cy={leader.y}
              r="26"
              fill="#00152F"
              stroke={leader.color}
              strokeWidth="2.2"
            />

            <circle
              cx={leader.x}
              cy={leader.y}
              r="20"
              fill={leader.color}
              fillOpacity=".14"
            />

            {/* Node icon */}
            <g
              transform={`translate(${leader.x - 14}, ${leader.y - 14}) scale(1.17)`}
              fill="none"
              stroke={leader.color}
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {iconPaths[leader.icon]}
            </g>

            {/* Node label pill */}
            <g>
              <rect
                x={leader.labelX - leader.labelWidth / 2}
                y={leader.labelY - 22}
                width={leader.labelWidth}
                height="44"
                rx="22"
                fill="#001128"
                fillOpacity=".98"
                stroke={leader.color}
                strokeWidth="1.8"
                strokeOpacity=".72"
              />
              <text
                x={leader.labelX}
                y={leader.labelY + 6}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="17"
                fontWeight="800"
                letterSpacing=".25"
                fontFamily="'Plus Jakarta Sans', Inter, sans-serif"
              >
                <tspan fill={leader.color} fontWeight="900">{leader.id}</tspan>
                <tspan fill="rgba(255,255,255,0.45)"> · </tspan>
                <tspan fill="#FFFFFF">{leader.name}</tspan>
              </text>
            </g>
          </g>
        ))}

        {/* Bottom telemetry line */}
        
        
      </svg>
    </div>
  );
};

export default LeadershipHeroGraphic;
