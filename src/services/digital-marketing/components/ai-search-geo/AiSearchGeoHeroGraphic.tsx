
import React from 'react';

export const AiSearchGeoHeroGraphic: React.FC = () => {
  return (
    <div className="geo-scene">
      <svg
        viewBox="0 0 680 520"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        role="img"
        aria-label="AI Search and GEO Optimization showing content intelligence, structured data, brand entities, AI discovery and citations"
      >
        <defs>
          <linearGradient id="geo-bg" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#102C50" />
            <stop offset="1" stopColor="#001238" />
          </linearGradient>

          <linearGradient id="geo-green" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#9AF078" />
            <stop offset="1" stopColor="#42A52B" />
          </linearGradient>

          <linearGradient id="geo-cyan" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#42E4E0" />
            <stop offset="1" stopColor="#1685B8" />
          </linearGradient>

          <linearGradient id="geo-hub-top" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#17466D" />
            <stop offset="1" stopColor="#0B2949" />
          </linearGradient>

          <linearGradient id="geo-hub-left" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#17466D" />
            <stop offset="1" stopColor="#082342" />
          </linearGradient>

          <linearGradient id="geo-hub-right" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#0D3555" />
            <stop offset="1" stopColor="#001238" />
          </linearGradient>

          <filter id="geo-shadow" x="-40%" y="-40%" width="180%" height="190%">
            <feDropShadow dx="0" dy="9" stdDeviation="12" floodColor="#001238" floodOpacity=".32" />
          </filter>

          <filter id="geo-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Directional Conduit Markers matching issue sheet arrows */}
          <marker
            id="geo-arrow-green"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 1 2 L 8 5 L 1 8 z" fill="#67C84A" />
          </marker>

          <marker
            id="geo-arrow-cyan"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 1 2 L 8 5 L 1 8 z" fill="#00D2D4" />
          </marker>

          <pattern id="geo-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0V28" stroke="#6F9BB5" strokeWidth=".6" opacity=".13" />
          </pattern>
        </defs>

        {/* BACKGROUND AMBIENCE */}
        <ellipse cx="340" cy="265" rx="275" ry="185" fill="#0A2948" opacity=".35" />
        <ellipse cx="340" cy="260" rx="260" ry="160" stroke="#67C84A" strokeWidth="1" opacity=".18" />
        <ellipse cx="340" cy="260" rx="205" ry="126" stroke="#00D2D4" strokeWidth="1" opacity=".12" />
        <rect x="30" y="75" width="620" height="380" fill="url(#geo-grid)" opacity=".45" />

        {/* HEADER */}
        <g filter="url(#geo-shadow)">
          <rect x="183" y="17" width="314" height="43" rx="21.5" fill="#102D4D" stroke="#3D647A" />
          <circle cx="207" cy="38.5" r="5" fill="#67C84A" />
          <circle cx="207" cy="38.5" r="9" stroke="#67C84A" opacity=".25" />
          <text x="225" y="43" fill="#FFFFFF" fontSize="13" fontWeight="800" letterSpacing=".8">
            AI SEARCH &amp; GEO OPTIMIZATION
          </text>
        </g>

        {/* LEFT CONTENT CARD */}
        <g className="geo-float geo-float-one" filter="url(#geo-shadow)">
          {/* Card body: sharp 90-deg angles on highlighted left side, rounded on right side */}
          <path
            d="M 20 135 H 184 A 14 14 0 0 1 198 149 V 237 A 14 14 0 0 1 184 251 H 20 V 135 Z"
            fill="#102D4D"
            stroke="#315875"
          />
          {/* Highlight strip with sharp angle corners */}
          <rect x="20" y="135" width="4" height="116" fill="#67C84A" />

          <rect x="39" y="153" width="38" height="38" rx="10" fill="#214C43" />
          <path d="M49 164H67M49 171H67M49 178H62" stroke="#9AF078" strokeWidth="2.3" strokeLinecap="round" />

          <text x="88" y="165" fontSize="13" fontWeight="800" fill="#FFFFFF">CONTENT</text>
          <text x="88" y="181" fontSize="10.5" fontWeight="600" fill="#A9C0D0">Intelligence</text>

          <path d="M40 207H177M40 218H165M40 229H148" stroke="#7390A5" strokeWidth="3.5" strokeLinecap="round" opacity=".55" />
        </g>

        {/* LEFT STRUCTURED DATA CARD */}
        <g className="geo-float geo-float-two" filter="url(#geo-shadow)">
          {/* Card body: sharp 90-deg angles on highlighted left side, rounded on right side */}
          <path
            d="M 20 305 H 184 A 14 14 0 0 1 198 319 V 396 A 14 14 0 0 1 184 410 H 20 V 305 Z"
            fill="#102D4D"
            stroke="#315875"
          />
          {/* Highlight strip with sharp angle corners */}
          <rect x="20" y="305" width="4" height="105" fill="#00D2D4" />

          <rect x="39" y="322" width="37" height="37" rx="9" fill="#17445B" />
          <path d="M48 332H67V350H48Z M53 337H62M53 343H62" stroke="#55DDE1" strokeWidth="1.7" strokeLinejoin="round" />

          <text x="88" y="335" fontSize="12.5" fontWeight="800" fill="#FFFFFF">STRUCTURED</text>
          <text x="88" y="351" fontSize="12.5" fontWeight="800" fill="#FFFFFF">DATA</text>

          <path d="M40 379H177" stroke="#7390A5" strokeWidth="3.5" strokeLinecap="round" opacity=".55" />
          <path d="M40 390H140" stroke="#7390A5" strokeWidth="3.5" strokeLinecap="round" opacity=".35" />
        </g>

        {/* RIGHT AI ANSWER CARD */}
        <g className="geo-float geo-float-three" filter="url(#geo-shadow)">
          {/* Card body: sharp 90-deg angles on highlighted right side, rounded on left side */}
          <path
            d="M 496 130 H 660 V 260 H 496 A 14 14 0 0 1 482 246 V 144 A 14 14 0 0 1 496 130 Z"
            fill="#102D4D"
            stroke="#315875"
          />
          {/* Highlight strip with sharp angle corners on right */}
          <rect x="656" y="130" width="4" height="130" fill="#00D2D4" />

          <rect x="499" y="147" width="144" height="32" rx="8" fill="#17445B" />
          <circle cx="515" cy="163" r="6" fill="#214C43" />
          <path d="M512 163H518M515 160V166" stroke="#9AF078" strokeWidth="1.5" />
          <text x="529" y="167" fontSize="12" fontWeight="800" fill="#FFFFFF">AI ANSWER</text>

          <path d="M500 194H630M500 207H640M500 220H616" stroke="#7390A5" strokeWidth="3.5" strokeLinecap="round" opacity=".6" />

          <rect x="499" y="231" width="144" height="19" rx="6" fill="#214C43" />
          <circle cx="513" cy="240.5" r="5" fill="#67C84A" />
          <path d="M510 240L512 242L516 238" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          <text x="524" y="244" fontSize="10" fontWeight="800" fill="#B6F49F">SOURCE CITED</text>
        </g>

        {/* RIGHT AI DISCOVERY CARD */}
        <g className="geo-float geo-float-four" filter="url(#geo-shadow)">
          {/* Card body: sharp 90-deg angles on highlighted right side, rounded on left side */}
          <path
            d="M 496 311 H 660 V 393 H 496 A 14 14 0 0 1 482 379 V 325 A 14 14 0 0 1 496 311 Z"
            fill="#102D4D"
            stroke="#315875"
          />
          {/* Highlight strip with sharp angle corners on right */}
          <rect x="656" y="311" width="4" height="82" fill="#67C84A" />

          <circle cx="514" cy="352" r="17" fill="#214C43" />
          <circle cx="514" cy="352" r="8" stroke="#9AF078" strokeWidth="2" />
          <path d="M520 358L526 364" stroke="#9AF078" strokeWidth="2" strokeLinecap="round" />

          <text x="541" y="345" fontSize="13" fontWeight="800" fill="#FFFFFF">AI SEARCH</text>
          <text x="541" y="363" fontSize="11" fontWeight="600" fill="#A9C0D0">Discovery</text>
        </g>

        {/* CENTRAL PLATFORM */}
        <ellipse cx="340" cy="377" rx="150" ry="28" fill="#00091D" opacity=".45" />

        <g className="geo-platform">
          <path d="M230 286L340 222L450 286L340 352Z" fill="#17466D" stroke="#4B7691" />
          <path d="M230 286L340 352V370L230 305V286Z" fill="#103451" stroke="#315875" />
          <path d="M340 352L450 286V305L340 370V352Z" fill="#092744" stroke="#315875" />

          <path d="M248 285L340 232L432 285L340 338L248 285Z" fill="#123A59" stroke="#4A7893" />
          <path d="M275 285L340 248L405 285M275 285L340 322L405 285" stroke="#5C8299" strokeWidth="1.3" opacity=".65" />
          <path d="M308 266L340 248L372 266M308 304L340 322L372 304" stroke="#5C8299" strokeWidth="1.3" opacity=".65" />

          {/* Vertical spine leading down to glowing junction dot on platform */}
          <path d="M340 232L340 352" stroke="#67C84A" strokeWidth="1.6" opacity=".75" strokeDasharray="3 4" />
          <circle cx="340" cy="352" r="5.5" fill="#67C84A" filter="url(#geo-glow)" />
          <circle cx="340" cy="352" r="2.5" fill="#FFFFFF" />
        </g>

        {/* CENTRAL BRAND ENTITY HUB */}
        <g className="geo-hub" filter="url(#geo-shadow)">
          <path d="M279 172L340 137L401 172V248L340 283L279 248V172Z" fill="#0C2B49" stroke="#52738C" strokeWidth="1.4" />
          <path d="M279 172L340 207V283L279 248V172Z" fill="url(#geo-hub-left)" />
          <path d="M340 207L401 172V248L340 283V207Z" fill="url(#geo-hub-right)" />
          <path d="M279 172L340 137L401 172L340 207L279 172Z" fill="url(#geo-hub-top)" stroke="#6B8BA3" strokeWidth="1.4" />

          {/* ENTITY NETWORK */}
          <path d="M306 171L340 151L374 171L340 191L306 171Z" stroke="#9AF078" strokeWidth="2" />
          <path d="M306 171V185L340 205L374 185V171" stroke="#67C84A" strokeWidth="1.5" opacity=".8" />
          <path d="M340 151V191" stroke="#67C84A" strokeWidth="1.4" opacity=".8" />

          <circle cx="340" cy="171" r="12" fill="#67C84A" opacity=".15" />
          <circle cx="340" cy="171" r="7" fill="url(#geo-green)" filter="url(#geo-glow)" />
          <circle cx="306" cy="171" r="4" fill="#9AF078" />
          <circle cx="374" cy="171" r="4" fill="#9AF078" />

          {/* BRAND IDENTITY MARK */}
          <path d="M311 226L340 208L369 226L340 244L311 226Z" fill="#17466D" stroke="#5D839D" strokeWidth="1.3" />
          <circle cx="340" cy="226" r="10" fill="url(#geo-green)" />
          <path d="M334 226L340 220L346 226L340 232L334 226Z" stroke="#FFFFFF" strokeWidth="1.4" />

          <text x="340" y="300" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9AF078" letterSpacing=".5">
            BRAND ENTITY
          </text>
        </g>

        {/* CENTRAL PULSE */}
        <circle cx="340" cy="205" r="80" stroke="#67C84A" strokeWidth="1.5" opacity=".25" className="geo-pulse" />

        {/* ======================================================== */}
        {/* 5 OUTWARD FLOWING CONDUITS (Strictly matching issue sheet arrows) */}
        {/* ======================================================== */}
        <g id="geo-conduits" fill="none" strokeWidth="2.2" opacity=".95">
          {/* Conduit 01: To Content Intelligence (Up-Left) */}
          <path
            d="M 270 230 L 198 193"
            stroke="#67C84A"
            strokeDasharray="6 8"
            className="geo-conduit"
            markerEnd="url(#geo-arrow-green)"
          />
          {/* Conduit 02: To Structured Data (Down-Left) */}
          <path
            d="M 245 295 L 198 355"
            stroke="#00D2D4"
            strokeDasharray="6 8"
            className="geo-conduit"
            markerEnd="url(#geo-arrow-cyan)"
          />
          {/* Conduit 03: To AI Answer (Up-Right) */}
          <path
            d="M 410 230 L 482 195"
            stroke="#00D2D4"
            strokeDasharray="6 8"
            className="geo-conduit"
            markerEnd="url(#geo-arrow-cyan)"
          />
          {/* Conduit 04: To AI Search Discovery (Down-Right) */}
          <path
            d="M 435 295 L 482 352"
            stroke="#67C84A"
            strokeDasharray="6 8"
            className="geo-conduit"
            markerEnd="url(#geo-arrow-green)"
          />
          {/* Conduit 05: To AI Brand Citation (Straight Down from Green Dot) */}
          <path
            d="M 340 352 V 430"
            stroke="#67C84A"
            strokeDasharray="6 8"
            className="geo-conduit"
            markerEnd="url(#geo-arrow-green)"
          />
        </g>

        {/* TRAVELING ENERGY PULSES (Outward from Platform to Cards) */}
        <g id="geo-pulses">
          <circle r="4.5" fill="#9AF078" filter="url(#geo-glow)">
            <animateMotion dur="2.8s" repeatCount="indefinite" path="M 270 230 L 198 193" />
          </circle>
          <circle r="4.5" fill="#55DDE1" filter="url(#geo-glow)">
            <animateMotion dur="3.2s" repeatCount="indefinite" path="M 245 295 L 198 355" />
          </circle>
          <circle r="4.5" fill="#55DDE1" filter="url(#geo-glow)">
            <animateMotion dur="3.0s" repeatCount="indefinite" path="M 410 230 L 482 195" />
          </circle>
          <circle r="4.5" fill="#9AF078" filter="url(#geo-glow)">
            <animateMotion dur="3.4s" repeatCount="indefinite" path="M 435 295 L 482 352" />
          </circle>
          <circle r="4.5" fill="#9AF078" filter="url(#geo-glow)">
            <animateMotion dur="2.5s" repeatCount="indefinite" path="M 340 352 V 430" />
          </circle>
        </g>

        {/* CONDUIT ORIGIN JUNCTION NODES ON PLATFORM */}
        <g id="geo-platform-nodes">
          <circle cx="270" cy="230" r="4.5" fill="#67C84A" filter="url(#geo-glow)" />
          <circle cx="270" cy="230" r="2" fill="#FFFFFF" />

          <circle cx="245" cy="295" r="4.5" fill="#00D2D4" filter="url(#geo-glow)" />
          <circle cx="245" cy="295" r="2" fill="#FFFFFF" />

          <circle cx="410" cy="230" r="4.5" fill="#00D2D4" filter="url(#geo-glow)" />
          <circle cx="410" cy="230" r="2" fill="#FFFFFF" />

          <circle cx="435" cy="295" r="4.5" fill="#67C84A" filter="url(#geo-glow)" />
          <circle cx="435" cy="295" r="2" fill="#FFFFFF" />
        </g>

        {/* BOTTOM CITATION OUTPUT */}
        <g filter="url(#geo-shadow)">
          {/* Card body: sharp 90-deg angles on highlighted left side, rounded on right side */}
          <path
            d="M 220 430 H 446 A 14 14 0 0 1 460 444 V 478 A 14 14 0 0 1 446 492 H 220 V 430 Z"
            fill="#102D4D"
            stroke="#42677F"
          />
          {/* Highlight strip with sharp angle corners */}
          <rect x="220" y="430" width="4" height="62" fill="#67C84A" />

          <rect x="237" y="446" width="32" height="32" rx="9" fill="#214C43" />
          <path d="M245 462L251 468L261 455" stroke="#9AF078" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

          <text x="284" y="455" fontSize="13" fontWeight="800" fill="#FFFFFF">
            AI BRAND CITATION
          </text>
          <text x="284" y="474" fontSize="11" fontWeight="600" fill="#A9C0D0">
            Visibility · Context · Authority
          </text>
        </g>

        {/* FLOATING SIGNAL POINTS */}
        <circle cx="220" cy="105" r="4" fill="#9AF078" />
        <circle cx="460" cy="93" r="4" fill="#55DDE1" />
        <circle cx="112" cy="430" r="4" fill="#9AF078" opacity=".8" />
        <circle cx="568" cy="440" r="4" fill="#55DDE1" opacity=".8" />
      </svg>

      <style>{`
        .geo-scene {
          width: 100%;
          max-width: 680px;
          aspect-ratio: 680 / 520;
          margin: 0 auto;
          position: relative;
          background: transparent;
          isolation: isolate;
        }

        .geo-scene svg {
          display: block;
          width: 100%;
          height: 100%;
          overflow: visible;
          background: transparent;
        }

        .geo-float {
          animation: geoFloat 5s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .geo-float-one { animation-delay: -.7s; }
        .geo-float-two { animation-delay: -1.5s; }
        .geo-float-three { animation-delay: -1.2s; }
        .geo-float-four { animation-delay: -2s; }

        .geo-platform {
          transform-origin: center;
          animation: geoPlatform 6s ease-in-out infinite;
        }

        .geo-hub {
          transform-origin: center;
          animation: geoHub 5s ease-in-out infinite;
        }

        .geo-pulse {
          transform-origin: 340px 205px;
          animation: geoPulse 3.5s ease-out infinite;
        }

        .geo-conduit {
          stroke-dasharray: 6 8;
          animation: geoFlowOutward 3.5s linear infinite;
        }

        @keyframes geoFlowOutward {
          to {
            stroke-dashoffset: -140;
          }
        }

        @keyframes geoFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }

        @keyframes geoPlatform {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(3px); }
        }

        @keyframes geoHub {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }

        @keyframes geoPulse {
          0% { opacity: .3; transform: scale(.9); }
          70% { opacity: .05; transform: scale(1.15); }
          100% { opacity: 0; transform: scale(1.2); }
        }

        @media (prefers-reduced-motion: reduce) {
          .geo-scene *,
          .geo-scene *::before,
          .geo-scene *::after {
            animation: none !important;
          }
        }

        @media (max-width: 520px) {
          .geo-scene {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};
