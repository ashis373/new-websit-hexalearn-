
import React from 'react';

export const SocialMarketingHeroGraphic: React.FC = () => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const faviconUrl = `${cleanBaseUrl}hexalearn-favicon.png`;

  const profiles = [
    { id: 1, x: 450, y: 105, skin: '#C98C6B', hair: '#29252A', jacket: '#E5EDF6', shirt: '#FFFFFF' },
    { id: 2, x: 235, y: 245, skin: '#D69B78', hair: '#29252A', jacket: '#344B68', shirt: '#E8EEF5' },
    { id: 3, x: 665, y: 245, skin: '#986344', hair: '#201F25', jacket: '#253F5E', shirt: '#FFFFFF' },
    { id: 4, x: 235, y: 395, skin: '#D69A7D', hair: '#30252B', jacket: '#E4EAF1', shirt: '#FFFFFF' },
    { id: 5, x: 665, y: 395, skin: '#C78B69', hair: '#282329', jacket: '#304968', shirt: '#FFFFFF' },
  ];

  const renderPerson = (p: typeof profiles[number]) => (
    <g key={p.id} className={`sm-profile sm-profile-${p.id}`}>
      <circle
        cx={p.x}
        cy={p.y}
        r="55"
        fill="#0B2B53"
        stroke="#65C9FF"
        strokeWidth="2.5"
      />

      <circle cx={p.x} cy={p.y} r="49" fill="#D8E8F5" />

      <g clipPath={`url(#personClip${p.id})`}>
        <rect
          x={p.x - 50}
          y={p.y - 50}
          width="100"
          height="100"
          fill="#B9D0E5"
        />

        <path
          d={`M${p.x - 52} ${p.y + 54} Q${p.x - 48} ${p.y + 12} ${p.x} ${p.y + 18} Q${p.x + 48} ${p.y + 12} ${p.x + 52} ${p.y + 54} Z`}
          fill={p.jacket}
        />

        <path
          d={`M${p.x - 17} ${p.y + 18} L${p.x} ${p.y + 42} L${p.x + 17} ${p.y + 18} L${p.x + 11} ${p.y + 9} L${p.x - 11} ${p.y + 9} Z`}
          fill={p.shirt}
        />

        <path
          d={`M${p.x - 25} ${p.y - 21} Q${p.x - 29} ${p.y - 48} ${p.x} ${p.y - 48} Q${p.x + 30} ${p.y - 47} ${p.x + 26} ${p.y - 13} L${p.x + 20} ${p.y + 3} L${p.x - 22} ${p.y + 3} Z`}
          fill={p.hair}
        />

        <ellipse
          cx={p.x}
          cy={p.y - 9}
          rx="19"
          ry="25"
          fill={p.skin}
        />

        <path
          d={`M${p.x - 20} ${p.y - 22} Q${p.x - 10} ${p.y - 47} ${p.x + 13} ${p.y - 34} Q${p.x + 23} ${p.y - 30} ${p.x + 20} ${p.y - 12} Q${p.x + 8} ${p.y - 27} ${p.x - 3} ${p.y - 27} Q${p.x - 13} ${p.y - 19} ${p.x - 20} ${p.y - 22}`}
          fill={p.hair}
        />

        <path
          d={`M${p.x - 8} ${p.y + 13} L${p.x} ${p.y + 23} L${p.x + 8} ${p.y + 13}`}
          fill="none"
          stroke="#A66F5B"
          strokeWidth="2"
        />

        <path
          d={`M${p.x - 8} ${p.y - 7} Q${p.x - 4} ${p.y - 10} ${p.x - 1} ${p.y - 7}`}
          fill="none"
          stroke="#44342E"
          strokeWidth="1.5"
        />

        <path
          d={`M${p.x + 4} ${p.y - 7} Q${p.x + 8} ${p.y - 10} ${p.x + 11} ${p.y - 7}`}
          fill="none"
          stroke="#44342E"
          strokeWidth="1.5"
        />

        <path
          d={`M${p.x - 5} ${p.y + 2} Q${p.x} ${p.y + 6} ${p.x + 6} ${p.y + 2}`}
          fill="none"
          stroke="#854D43"
          strokeWidth="1.5"
        />
      </g>

      <circle
        cx={p.x}
        cy={p.y}
        r="55"
        fill="none"
        stroke="#B9E7FF"
        strokeWidth="1"
        opacity=".65"
      />

      <circle
        cx={p.x + 39}
        cy={p.y - 39}
        r="4"
        fill="#67C84A"
        stroke="#FFFFFF"
        strokeWidth="1"
      />
    </g>
  );

  return (
    <div
      className="social-marketing-graphic"
      style={{
        width: '100%',
        maxWidth: '760px',
        margin: '0 auto',
        aspectRatio: '3 / 2',
        position: 'relative',
        overflow: 'visible',
        background: 'transparent',
      }}
    >
      <style>
        {`
          .social-marketing-graphic svg {
            overflow: visible;
          }

          .sm-network-line {
            stroke-dasharray: 7 12;
            animation: smFlow 6s linear infinite;
          }

          .sm-network-line-2 {
            stroke-dasharray: 3 8;
            animation: smFlowReverse 8s linear infinite;
          }

          .sm-network-node {
            transform-box: fill-box;
            transform-origin: center;
            animation: smNodePulse 2.8s ease-in-out infinite;
          }

          .sm-profile {
            transform-box: fill-box;
            transform-origin: center;
            animation: smFloat 4.5s ease-in-out infinite;
          }

          .sm-profile-2 { animation-delay: -.8s; }
          .sm-profile-3 { animation-delay: -1.5s; }
          .sm-profile-4 { animation-delay: -.5s; }
          .sm-profile-5 { animation-delay: -2s; }

          .sm-dock {
            /* Grounded, rock-solid dock anchor to eliminate motion jitter */
          }

          .sm-platform-btn {
            cursor: pointer;
            transition: filter 0.22s ease, opacity 0.22s ease;
          }

          .sm-platform-btn rect:first-child {
            transition: stroke 0.22s ease, stroke-width 0.22s ease;
          }

          .sm-platform-btn:hover {
            filter: brightness(1.24) drop-shadow(0 0 10px rgba(0, 222, 235, 0.55));
            opacity: 1;
          }

          .sm-platform-btn:hover rect:first-child {
            stroke: #00E4E8;
            stroke-width: 1.6;
          }

          .sm-brand {
            transform-box: fill-box;
            transform-origin: center;
            animation: smBrandGlow 3s ease-in-out infinite;
          }

          .sm-brand-ring {
            transform-box: fill-box;
            transform-origin: center;
            animation: smRingPulse 4s ease-in-out infinite;
          }

          .sm-callout {
            transform-box: fill-box;
            transform-origin: center;
            animation: smCalloutFloat 5s ease-in-out infinite;
          }

          .sm-callout-2 { animation-delay: -1.5s; }
          .sm-callout-3 { animation-delay: -2.5s; }
          .sm-callout-4 { animation-delay: -.8s; }

          @keyframes smFlow {
            to { stroke-dashoffset: -152; }
          }

          @keyframes smFlowReverse {
            to { stroke-dashoffset: 110; }
          }

          @keyframes smNodePulse {
            0%, 100% {
              opacity: .45;
              transform: scale(.8);
            }
            50% {
              opacity: 1;
              transform: scale(1.4);
            }
          }

          @keyframes smFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-7px); }
          }

          @keyframes smPlatformFloat {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-8px) rotate(2deg); }
          }

          @keyframes smBrandGlow {
            0%, 100% {
              filter: drop-shadow(0 0 5px rgba(0,220,240,.2));
            }
            50% {
              filter: drop-shadow(0 0 17px rgba(0,220,240,.65));
            }
          }

          @keyframes smRingPulse {
            0%, 100% { opacity: .4; transform: scale(.96); }
            50% { opacity: .9; transform: scale(1.04); }
          }

          @keyframes smCalloutFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
          }

          @media (prefers-reduced-motion: reduce) {
            .social-marketing-graphic *,
            .social-marketing-graphic *::before,
            .social-marketing-graphic *::after {
              animation: none !important;
              transition: none !important;
            }
          }
        `}
      </style>

      <svg
        viewBox="0 0 900 600"
        width="100%"
        height="100%"
        role="img"
        aria-label="HexaLearn corporate social network connecting professionals and social media platforms"
        style={{ display: 'block', overflow: 'visible' }}
      >
        <defs>
          <radialGradient id="smCenter">
            <stop offset="0%" stopColor="#174D80" />
            <stop offset="70%" stopColor="#052C5A" />
            <stop offset="100%" stopColor="#031B3D" />
          </radialGradient>

          <linearGradient id="smRing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00E4E8" />
            <stop offset="50%" stopColor="#168EFF" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          <linearGradient id="smLine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00DDEB" />
            <stop offset="100%" stopColor="#348BFF" />
          </linearGradient>

          <linearGradient id="smCard" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#103D70" stopOpacity=".96" />
            <stop offset="100%" stopColor="#08264C" stopOpacity=".96" />
          </linearGradient>

          <linearGradient id="smInstaGrad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#FD1D1D" />
            <stop offset="50%" stopColor="#E1306C" />
            <stop offset="100%" stopColor="#833AB4" />
          </linearGradient>

          <filter id="smShadow">
            <feDropShadow
              dx="0"
              dy="5"
              stdDeviation="7"
              floodColor="#00152E"
              floodOpacity=".35"
            />
          </filter>

          <filter id="smBlur">
            <feGaussianBlur stdDeviation="15" />
          </filter>

          {profiles.map(p => (
            <clipPath id={`personClip${p.id}`} key={p.id}>
              <circle cx={p.x} cy={p.y} r="49" />
            </clipPath>
          ))}
        </defs>

        {/* Decorative orbit rings */}
        <g
          className="sm-brand-ring"
          fill="none"
          stroke="#1684D2"
          opacity=".28"
        >
          <ellipse cx="450" cy="310" rx="380" ry="265" strokeWidth="1.5" />
          <ellipse cx="450" cy="310" rx="310" ry="220" strokeWidth="1.2" />
          <ellipse cx="450" cy="310" rx="245" ry="165" strokeWidth="1" />
        </g>

        {/* Network connections */}
        <g
          fill="none"
          stroke="url(#smLine)"
          strokeWidth="1.8"
          opacity=".9"
        >
          {/* Top Audience Profile 1 to Hub */}
          <path className="sm-network-line" d="M450 160 L450 226" />
          {/* Mid-Left Audience Profile 2 to Hub */}
          <path className="sm-network-line" d="M290 245 Q360 260 366 288" />
          {/* Mid-Right Audience Profile 3 to Hub */}
          <path className="sm-network-line" d="M610 245 Q540 260 534 288" />
          {/* Lower-Left Audience Profile 4 to Hub */}
          <path className="sm-network-line" d="M290 395 Q360 360 368 335" />
          {/* Lower-Right Audience Profile 5 to Hub */}
          <path className="sm-network-line" d="M610 395 Q540 360 532 335" />
          {/* Central Data Conduit: HexaLearn Hub down to Social Platforms Dock */}
          <path className="sm-network-line" d="M450 394 L450 484" strokeWidth="2.4" />
        </g>

        {/* Secondary platform data conduits */}
        <g
          fill="none"
          stroke="#13C7E9"
          strokeWidth="1.5"
          opacity=".75"
        >
          <path className="sm-network-line-2" d="M285 484 Q240 440 235 395" />
          <path className="sm-network-line-2" d="M615 484 Q660 440 665 395" />
          <path className="sm-network-line-2" d="M214 112 Q235 180 235 245" />
          <path className="sm-network-line-2" d="M686 112 Q665 180 665 245" />
        </g>

        {/* Animated connection nodes */}
        {[
          [450, 190],
          [330, 268],
          [570, 268],
          [330, 362],
          [570, 362],
          [450, 440],
        ].map(([x, y], i) => (
          <g key={i} className="sm-network-node">
            <circle cx={x} cy={y} r="10" fill="#00D9F1" opacity=".18" />
            <circle cx={x} cy={y} r="3.5" fill="#8CFBFF" />
          </g>
        ))}

        {/* Central brand hub */}
        <g className="sm-brand">
          <circle
            cx="450"
            cy="310"
            r="118"
            fill="#00DDEB"
            opacity=".12"
            filter="url(#smBlur)"
          />

          <circle
            cx="450"
            cy="310"
            r="100"
            fill="none"
            stroke="#0C8DD7"
            strokeWidth="1.5"
            opacity=".5"
          />

          <circle
            cx="450"
            cy="310"
            r="84"
            fill="url(#smCenter)"
            stroke="url(#smRing)"
            strokeWidth="4"
            filter="url(#smShadow)"
          />

          {/* HexaLearn Favicon Emblem */}
          <circle cx="450" cy="274" r="30" fill="rgba(0, 222, 235, 0.12)" filter="url(#smBlur)" />
          <image
            href={faviconUrl}
            xlinkHref={faviconUrl}
            x="422"
            y="246"
            width="56"
            height="56"
            preserveAspectRatio="xMidYMid meet"
            style={{ filter: 'drop-shadow(0 0 12px rgba(0, 222, 235, 0.6))' }}
          />

          <text
            x="450"
            y="327"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="22"
            fontWeight="800"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
          >
            HexaLearn
          </text>

          <text
            x="450"
            y="348"
            textAnchor="middle"
            fill="#D2E8FF"
            fontSize="10.5"
            fontWeight="500"
            letterSpacing=".5"
            fontFamily="var(--font-sans, 'Inter', sans-serif)"
          >
            Connect • Engage • Grow
          </text>
        </g>

        {/* Professional people */}
        {profiles.map(renderPerson)}

        {/* Unified Omnichannel Social Platforms Dock (All Social Icons Arranged In One Spot) */}
        <g className="sm-dock" filter="url(#smShadow)">
          {/* Glassmorphic Dock Container */}
          <rect
            x="240"
            y="484"
            width="420"
            height="86"
            rx="22"
            fill="url(#smCard)"
            stroke="#1684D2"
            strokeWidth="1.6"
          />

          {/* Subtle Inner Accent Glow */}
          <rect
            x="242"
            y="486"
            width="416"
            height="82"
            rx="20"
            fill="none"
            stroke="url(#smRing)"
            strokeWidth="1"
            opacity="0.32"
          />

          {/* Dock Header Bar */}
          <g>
            <circle cx="265" cy="503" r="3.5" fill="#67C84A" />
            <circle cx="265" cy="503" r="7" fill="#67C84A" opacity="0.25" />

            <text
              x="279"
              y="507"
              fill="#9EDBFF"
              fontSize="9.5"
              fontWeight="800"
              letterSpacing="1.2"
              fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
            >
              Connected social platforms
            </text>

            <text
              x="635"
              y="507"
              textAnchor="end"
              fill="#67C84A"
              fontSize="9"
              fontWeight="700"
              letterSpacing="0.8"
              fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
            >
              Omnichannel sync
            </text>

            <line
              x1="260"
              y1="515"
              x2="640"
              y2="515"
              stroke="rgba(255, 255, 255, 0.12)"
              strokeWidth="1"
            />
          </g>

          {/* All 5 Social Platform Icons In One Organized Row */}
          <g>
            {/* 1. LinkedIn */}
            <a
              href="https://www.linkedin.com/company/hexalearn-solutions-private-limited/mycompany/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="HexaLearn LinkedIn"
            >
              <g className="sm-platform-btn" transform="translate(270, 521)">
                <rect
                  x="0"
                  y="0"
                  width="64"
                  height="38"
                  rx="10"
                  fill="#0A66C2"
                  stroke="#54B8FF"
                  strokeWidth="1.2"
                />
                <text
                  x="32"
                  y="26"
                  fill="#FFFFFF"
                  fontSize="22"
                  fontWeight="800"
                  textAnchor="middle"
                  fontFamily="system-ui, -apple-system, sans-serif"
                  letterSpacing="-1"
                >
                  in
                </text>
              </g>
            </a>

            {/* 2. Instagram */}
            <a
              href="https://www.instagram.com/hexalearn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="HexaLearn Instagram"
            >
              <g className="sm-platform-btn" transform="translate(344, 521)">
                <rect
                  x="0"
                  y="0"
                  width="64"
                  height="38"
                  rx="10"
                  fill="url(#smInstaGrad)"
                  stroke="#FFA3C8"
                  strokeWidth="1.2"
                />
                <rect
                  x="21"
                  y="8"
                  width="22"
                  height="22"
                  rx="6.5"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <circle cx="32" cy="19" r="5" fill="none" stroke="#FFFFFF" strokeWidth="2" />
                <circle cx="38.5" cy="12.5" r="1.3" fill="#FFFFFF" />
              </g>
            </a>

            {/* 3. YouTube */}
            <a
              href="https://www.youtube.com/c/hexalearnsolutions"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="HexaLearn YouTube"
            >
              <g className="sm-platform-btn" transform="translate(418, 521)">
                <rect
                  x="0"
                  y="0"
                  width="64"
                  height="38"
                  rx="10"
                  fill="#FF0000"
                  stroke="#FF8B8B"
                  strokeWidth="1.2"
                />
                <path
                  d="M27 12 L41 19 L27 26 Z"
                  fill="#FFFFFF"
                />
              </g>
            </a>

            {/* 4. Facebook */}
            <a
              href="https://www.facebook.com/Hexalearn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="HexaLearn Facebook"
            >
              <g className="sm-platform-btn" transform="translate(492, 521)">
                <rect
                  x="0"
                  y="0"
                  width="64"
                  height="38"
                  rx="10"
                  fill="#1877F2"
                  stroke="#78BCFF"
                  strokeWidth="1.2"
                />
                <path
                  d="M36 9 H32 Q27 9 27 14 V17 H23 V22 H27 V34 H33 V22 H37 L38 17 H33 V15 Q33 13 35 13 H37 V9 Z"
                  fill="#FFFFFF"
                />
              </g>
            </a>

            {/* 5. X */}
            <a
              href="https://x.com/hexalearn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="HexaLearn X (Twitter)"
            >
              <g className="sm-platform-btn" transform="translate(566, 521)">
                <rect
                  x="0"
                  y="0"
                  width="64"
                  height="38"
                  rx="10"
                  fill="#111820"
                  stroke="#A7B5C2"
                  strokeWidth="1.2"
                />
                <path
                  d="M24 12 L31 21 L23 30 H27 L33 23 L38 30 H43 L36 20 L42 12 H38 L33 18 L28 12 Z"
                  fill="#FFFFFF"
                />
              </g>
            </a>
          </g>
        </g>

        {/* Brand presence callout */}
        <g className="sm-callout sm-callout-1" filter="url(#smShadow)">
          <rect
            x="32"
            y="90"
            width="200"
            height="66"
            rx="32"
            fill="url(#smCard)"
            stroke="#1469AE"
            strokeWidth="1.5"
          />

          <g
            transform="translate(56 109)"
            fill="none"
            stroke="#9EDBFF"
            strokeWidth="2.5"
          >
            <path d="M0 26 L13 15 L23 20 L40 2" />
            <path d="M30 2 H40 V12" />
            <rect x="1" y="32" width="8" height="9" fill="#9EDBFF" stroke="none" />
            <rect x="15" y="26" width="8" height="15" fill="#9EDBFF" stroke="none" />
            <rect x="29" y="19" width="8" height="22" fill="#9EDBFF" stroke="none" />
          </g>

          <text x="114" y="119" fill="#FFFFFF" fontSize="13" fontWeight="600">
            Build
          </text>
          <text x="114" y="138" fill="#FFFFFF" fontSize="13" fontWeight="600">
            Brand presence
          </text>
        </g>

        {/* Audience callout */}
        <g className="sm-callout sm-callout-2" filter="url(#smShadow)">
          <rect
            x="660"
            y="70"
            width="205"
            height="66"
            rx="32"
            fill="url(#smCard)"
            stroke="#326A9B"
            strokeWidth="1.5"
          />

          <g transform="translate(684 89) scale(0.88)" fill="#9EDBFF">
            <circle cx="12" cy="7" r="8" />
            <circle cx="29" cy="3" r="9" />
            <circle cx="46" cy="8" r="8" />
            <path d="M0 34 Q1 17 12 17 Q24 17 25 34 Z" />
            <path d="M17 35 Q17 15 29 15 Q42 15 43 35 Z" />
            <path d="M37 34 Q39 17 48 17 Q59 17 60 34 Z" />
          </g>

          <text x="752" y="99" fill="#FFFFFF" fontSize="13" fontWeight="600">
            Grow your
          </text>
          <text x="752" y="118" fill="#FFFFFF" fontSize="13" fontWeight="600">
            Audience
          </text>
        </g>

        {/* Engagement callout */}
        <g className="sm-callout sm-callout-3" filter="url(#smShadow)">
          <rect
            x="32"
            y="455"
            width="200"
            height="66"
            rx="32"
            fill="url(#smCard)"
            stroke="#176FAE"
            strokeWidth="1.5"
          />

          <g
            transform="translate(56 474)"
            fill="none"
            stroke="#A4DBFF"
            strokeWidth="2.5"
          >
            <path d="M3 0 H38 Q44 0 44 7 V24 Q44 30 38 30 H19 L7 39 V30 H3 Q-2 30 -2 24 V7 Q-2 0 3 0 Z" />
            <path d="M9 11 H33 M9 19 H27" />
          </g>

          <text x="114" y="484" fill="#FFFFFF" fontSize="13" fontWeight="600">
            Drive
          </text>
          <text x="114" y="503" fill="#FFFFFF" fontSize="13" fontWeight="600">
            Engagement
          </text>
        </g>

        {/* Impact callout */}
        <g className="sm-callout sm-callout-4" filter="url(#smShadow)">
          <rect
            x="660"
            y="475"
            width="205"
            height="66"
            rx="32"
            fill="url(#smCard)"
            stroke="#176FAE"
            strokeWidth="1.5"
          />

          <g
            transform="translate(684 490)"
            fill="none"
            stroke="#A4DBFF"
            strokeWidth="2.5"
          >
            <circle cx="19" cy="18" r="17" />
            <circle cx="19" cy="18" r="9" />
            <circle cx="19" cy="18" r="2.5" fill="#A4DBFF" />
            <path d="M20 18 L42 0 M34 0 H42 V8" />
          </g>

          <text x="752" y="504" fill="#FFFFFF" fontSize="13" fontWeight="600">
            Measure
          </text>
          <text x="752" y="523" fill="#FFFFFF" fontSize="13" fontWeight="600">
            Impact
          </text>
        </g>
      </svg>
    </div>
  );
};
