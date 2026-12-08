import React, { useState } from 'react';

interface ExpertiseHeroEcosystemProps {
  className?: string;
  style?: React.CSSProperties;
  onSelectNode?: (nodeId: string) => void;
}

export const ExpertiseHeroEcosystem: React.FC<
  ExpertiseHeroEcosystemProps
> = ({ className = '', style, onSelectNode }) => {
  const [activeNode, setActiveNode] = useState('modernization');

  const handleNode = (id: string) => {
    setActiveNode(id);
    onSelectNode?.(id);
  };

  return (
    <div
      className={className}
      style={{
        width: '100%',
        maxWidth: '820px',
        margin: '0 auto',
        ...style
      }}
    >
      <svg
        className="expertise-ecosystem-svg"
        viewBox="20 15 720 500"
        width="100%"
        height="100%"
        style={{
          display: 'block',
          overflow: 'visible',
          height: 'auto'
        }}
      >
        <defs>

          {/* ================= BACKGROUND GLOW ================= */}

          <radialGradient id="centerGlow">
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.16" />
            <stop offset="45%" stopColor="#006b9f" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#001738" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="globeSurface">
            <stop offset="0%" stopColor="#063c5d" stopOpacity="0.8" />
            <stop offset="65%" stopColor="#002745" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#001426" stopOpacity="0.95" />
          </radialGradient>

          <linearGradient
            id="connectionCyan"
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.05" />
            <stop offset="55%" stopColor="#00d2d4" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#67c84a" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient
            id="connectionGreen"
            x1="1"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor="#67c84a" stopOpacity="0.05" />
            <stop offset="55%" stopColor="#67c84a" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#00d2d4" stopOpacity="0.8" />
          </linearGradient>

          <linearGradient
            id="laptopScreen"
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#06344f" />
            <stop offset="100%" stopColor="#001529" />
          </linearGradient>

          <filter
            id="glow"
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
          >
            <feGaussianBlur
              stdDeviation="4"
              result="blur"
            />

            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter
            id="bigGlow"
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
          >
            <feGaussianBlur
              stdDeviation="10"
              result="blur"
            />

            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <clipPath id="globeClip">
            <circle cx="380" cy="218" r="108" />
          </clipPath>

        </defs>


        {/* ======================================================
            CENTRAL ATMOSPHERE
        ====================================================== */}

        <ellipse
          cx="380"
          cy="245"
          rx="270"
          ry="225"
          fill="url(#centerGlow)"
        />


        {/* ======================================================
            SUBTLE TECHNICAL FRAME
        ====================================================== */}

        <path
          d="M205 65 H275"
          stroke="#00d2d4"
          strokeOpacity="0.08"
        />

        <path
          d="M485 65 H555"
          stroke="#00d2d4"
          strokeOpacity="0.08"
        />

        <path
          d="M205 430 H275"
          stroke="#00d2d4"
          strokeOpacity="0.08"
        />

        <path
          d="M485 430 H555"
          stroke="#00d2d4"
          strokeOpacity="0.08"
        />


        {/* ======================================================
            ORGANIC CONNECTION LINES
        ====================================================== */}

        {/* MODERNIZE → GLOBE */}

        <path
          d="
            M205 84
            C250 84
            274 93
            296 119
            C316 142
            328 154
            344 162
          "
          fill="none"
          className="expertise-connection"
          stroke="url(#connectionGreen)"
          strokeWidth="1.6"
        />

        <path
          d="
            M205 84
            C250 84
            274 93
            296 119
          "
          fill="none"
          stroke="#67c84a"
          strokeOpacity="0.16"
          strokeWidth="6"
        />


        {/* CLOUD → GLOBE */}

        <path
          d="
            M555 84
            C510 84
            486 94
            464 119
            C444 142
            431 154
            416 163
          "
          fill="none"
          className="expertise-connection"
          stroke="url(#connectionGreen)"
          strokeWidth="1.6"
        />

        <path
          d="
            M555 84
            C510 84
            486 94
            464 119
          "
          fill="none"
          stroke="#67c84a"
          strokeOpacity="0.13"
          strokeWidth="6"
        />


        {/* OPTIMIZE → GLOBE */}

        <path
          d="
            M205 235
            C245 235
            270 235
            291 224
            C309 215
            321 211
            330 211
          "
          fill="none"
          className="expertise-connection"
          stroke="#00d2d4"
          strokeOpacity="0.75"
          strokeWidth="1.5"
        />


        {/* SECURE → GLOBE */}

        <path
          d="
            M555 235
            C515 235
            490 235
            469 224
            C451 215
            439 211
            430 211
          "
          fill="none"
          className="expertise-connection"
          stroke="#00d2d4"
          strokeOpacity="0.75"
          strokeWidth="1.5"
        />


        {/* SCALABLE → GLOBE */}

        <path
          d="
            M205 385
            C249 385
            274 365
            295 337
            C311 316
            326 300
            342 286
          "
          fill="none"
          className="expertise-connection"
          stroke="url(#connectionGreen)"
          strokeWidth="1.6"
        />


        {/* BUSINESS → GLOBE */}

        <path
          d="
            M555 385
            C511 385
            486 365
            465 337
            C449 316
            434 300
            418 286
          "
          fill="none"
          className="expertise-connection"
          stroke="url(#connectionGreen)"
          strokeWidth="1.6"
        />


        {/* ======================================================
            CONNECTION POINTS
        ====================================================== */}

        <g filter="url(#glow)">

          <circle
            className="expertise-connection-point"
            cx="296"
            cy="119"
            r="4"
            fill="#67c84a"
          />

          <circle
            className="expertise-connection-point"
            cx="464"
            cy="119"
            r="4"
            fill="#67c84a"
          />

          <circle
            className="expertise-connection-point"
            cx="330"
            cy="211"
            r="4"
            fill="#00d2d4"
          />

          <circle
            className="expertise-connection-point"
            cx="430"
            cy="211"
            r="4"
            fill="#00d2d4"
          />

          <circle
            className="expertise-connection-point"
            cx="295"
            cy="337"
            r="4"
            fill="#67c84a"
          />

          <circle
            className="expertise-connection-point"
            cx="465"
            cy="337"
            r="4"
            fill="#67c84a"
          />

        </g>


        {/* ======================================================
            ORBIT RINGS
        ====================================================== */}

        <ellipse
          className="expertise-orbit-ring"
          cx="380"
          cy="218"
          rx="146"
          ry="57"
          fill="none"
          stroke="#00d2d4"
          strokeOpacity="0.2"
          strokeWidth="1"
          transform="rotate(-18 380 218)"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="-18 380 218"
            to="342 380 218"
            dur="24s"
            repeatCount="indefinite"
          />
        </ellipse>

        <ellipse
          className="expertise-orbit-ring"
          cx="380"
          cy="218"
          rx="145"
          ry="57"
          fill="none"
          stroke="#67c84a"
          strokeOpacity="0.18"
          strokeWidth="1"
          transform="rotate(24 380 218)"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="24 380 218"
            to="-336 380 218"
            dur="30s"
            repeatCount="indefinite"
          />
        </ellipse>

        <ellipse
          className="expertise-orbit-ring"
          cx="380"
          cy="218"
          rx="132"
          ry="48"
          fill="none"
          stroke="#00d2d4"
          strokeOpacity="0.12"
          strokeDasharray="3 8"
          transform="rotate(70 380 218)"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="70 380 218"
            to="430 380 218"
            dur="20s"
            repeatCount="indefinite"
          />
        </ellipse>


        {/* ======================================================
            DIGITAL GLOBE
        ====================================================== */}

        <circle
          className="expertise-globe-glow"
          cx="380"
          cy="218"
          r="123"
          fill="none"
          stroke="#00d2d4"
          strokeOpacity="0.08"
          strokeWidth="10"
          filter="url(#bigGlow)"
        />

        <circle
          className="expertise-globe-surface"
          cx="380"
          cy="218"
          r="109"
          fill="url(#globeSurface)"
          stroke="#00d2d4"
          strokeOpacity="0.8"
          strokeWidth="1.5"
        />


        {/* Globe longitude */}

        <g
          clipPath="url(#globeClip)"
          fill="none"
          stroke="#00d2d4"
          strokeOpacity="0.22"
          strokeWidth="0.8"
        >

          <ellipse
            cx="380"
            cy="218"
            rx="38"
            ry="108"
          />

          <ellipse
            cx="380"
            cy="218"
            rx="72"
            ry="108"
          />

          <ellipse
            cx="380"
            cy="218"
            rx="98"
            ry="108"
          />


          {/* Latitude */}

          <ellipse
            cx="380"
            cy="178"
            rx="94"
            ry="25"
          />

          <ellipse
            cx="380"
            cy="218"
            rx="108"
            ry="39"
          />

          <ellipse
            cx="380"
            cy="258"
            rx="94"
            ry="25"
          />

          <path
            d="M270 218 H490"
          />

        </g>


        {/* ======================================================
            DIGITAL WORLD MAP
        ====================================================== */}

        <g
          clipPath="url(#globeClip)"
          fill="#00d2d4"
          fillOpacity="0.18"
          stroke="#00d2d4"
          strokeOpacity="0.42"
          strokeWidth="0.5"
        >

          {/* North America */}

          <path
            d="
              M298 166
              L310 153
              L327 151
              L342 159
              L348 171
              L337 178
              L326 176
              L319 188
              L308 183
              L301 175
              Z
            "
          />


          {/* South America */}

          <path
            d="
              M341 201
              L355 209
              L357 224
              L352 238
              L357 249
              L348 267
              L339 275
              L337 258
              L329 244
              L334 229
              L328 215
              Z
            "
          />


          {/* Europe */}

          <path
            d="
              M397 158
              L410 153
              L424 158
              L434 168
              L426 177
              L412 174
              L402 179
              L394 169
              Z
            "
          />


          {/* Africa */}

          <path
            d="
              M399 183
              L418 181
              L432 193
              L432 210
              L425 229
              L417 249
              L405 244
              L397 225
              L391 209
              Z
            "
          />


          {/* Asia */}

          <path
            d="
              M427 157
              L450 157
              L469 168
              L481 181
              L473 193
              L458 192
              L447 186
              L436 193
              L425 180
              Z
            "
          />


          {/* Australia */}

          <path
            d="
              M453 247
              L472 243
              L486 253
              L482 266
              L465 270
              L451 259
              Z
            "
          />

        </g>


        {/* ======================================================
            DIGITAL PARTICLES
        ====================================================== */}

        <g filter="url(#glow)">

          <circle className="expertise-particle" cx="316" cy="145" r="2" fill="#67c84a" />
          <circle className="expertise-particle" cx="342" cy="137" r="2" fill="#00d2d4" />
          <circle className="expertise-particle" cx="452" cy="143" r="2" fill="#67c84a" />
          <circle className="expertise-particle" cx="474" cy="185" r="2" fill="#00d2d4" />

          <circle className="expertise-particle" cx="311" cy="250" r="2" fill="#00d2d4" />
          <circle className="expertise-particle" cx="445" cy="276" r="2" fill="#67c84a" />

          <circle className="expertise-particle" cx="365" cy="128" r="2" fill="#67c84a" />
          <circle className="expertise-particle" cx="400" cy="306" r="2" fill="#00d2d4" />

        </g>


        {/* ======================================================
            GLOBE CENTER
        ====================================================== */}

        <circle
          className="expertise-center-core"
          cx="380"
          cy="218"
          r="6"
          fill="#67c84a"
          filter="url(#glow)"
        />

        <circle
          className="expertise-center-ring"
          cx="380"
          cy="218"
          r="14"
          fill="none"
          stroke="#67c84a"
          strokeOpacity="0.25"
        />

        <circle
          className="expertise-center-ring expertise-center-ring-outer"
          cx="380"
          cy="218"
          r="24"
          fill="none"
          stroke="#00d2d4"
          strokeOpacity="0.12"
        />


        {/* ======================================================
            LAPTOP PEDESTAL BASE (Positioned underneath laptop chassis)
        ====================================================== */}

        <g className="expertise-laptop-base-pedestal">
          {/* Base bottom ambient shadow & glow */}
          <ellipse
            cx="384"
            cy="481"
            rx="146"
            ry="18"
            fill="url(#centerGlow)"
            opacity="0.9"
          />

          {/* Pedestal platform bevel ring */}
          <ellipse
            cx="384"
            cy="481"
            rx="142"
            ry="16"
            fill="#01182c"
            stroke="#00d2d4"
            strokeOpacity="0.5"
            strokeWidth="1.5"
          />

          {/* Inner pedestal deck surface */}
          <ellipse
            cx="384"
            cy="480"
            rx="124"
            ry="12"
            fill="#052644"
            stroke="#67c84a"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />

          {/* Futuristic concentric grid trace */}
          <ellipse
            cx="384"
            cy="479"
            rx="96"
            ry="8"
            fill="none"
            stroke="#00d2d4"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
        </g>


        {/* ======================================================
            LAPTOP (Rests directly atop pedestal)
        ====================================================== */}

        <g className="expertise-laptop" transform="translate(262 356)">

          {/* Laptop glow */}

          <path
            d="
              M25 104
              L52 11
              Q54 3 63 3
              H182
              Q190 3 192 12
              L214 104
              Z
            "
            fill="#00d2d4"
            fillOpacity="0.08"
            filter="url(#bigGlow)"
          />


          {/* Screen body */}

          <path
            d="
              M25 104
              L52 11
              Q54 3 63 3
              H182
              Q190 3 192 12
              L214 104
              Z
            "
            fill="#00182d"
            stroke="#00d2d4"
            strokeOpacity="0.85"
            strokeWidth="1.5"
          />


          {/* Screen */}

          <path
            d="
              M42 91
              L63 20
              Q64 16 69 16
              H171
              Q177 16 178 21
              L196 91
              Z
            "
            fill="url(#laptopScreen)"
            stroke="#00d2d4"
            strokeOpacity="0.38"
          />


          {/* Code */}

          <g
            strokeLinecap="round"
            fill="none"
          >

            <path
              d="M78 38 H139"
              stroke="#00d2d4"
              strokeWidth="2"
              strokeOpacity="0.75"
            />

            <path
              d="M78 50 H158"
              stroke="#00d2d4"
              strokeWidth="1.5"
              strokeOpacity="0.55"
            />

            <path
              d="M78 62 H128"
              stroke="#00d2d4"
              strokeWidth="1.5"
              strokeOpacity="0.55"
            />

            <path
              d="M78 74 H149"
              stroke="#00d2d4"
              strokeWidth="1.5"
              strokeOpacity="0.45"
            />

            <path
              d="M153 58 L162 67 L153 76"
              stroke="#67c84a"
              strokeWidth="2"
            />

          </g>


          {/* Laptop base */}

          <path
            d="
              M25 104
              H214
              L238 118
              Q243 123 233 125
              H9
              Q1 124 8 118
              Z
            "
            fill="#00223b"
            stroke="#00d2d4"
            strokeOpacity="0.82"
            strokeWidth="1.5"
          />


          {/* Keyboard */}

          <path
            d="M55 106 H184"
            stroke="#00d2d4"
            strokeOpacity="0.14"
            strokeWidth="5"
          />

          <path
            d="M106 110 H137"
            stroke="#00d2d4"
            strokeOpacity="0.35"
          />

        </g>


        {/* ======================================================
            NODE COMPONENTS (Strictly aligned columns & consistent colors)
        ====================================================== */}

        {/* MODERNIZE (Left Row 1) */}

        <g
          className="expertise-capability-node"
          onClick={() => handleNode('modernization')}
          style={{ cursor: 'pointer' }}
        >

          <circle
            className="expertise-node-circle"
            cx="85"
            cy="84"
            r={activeNode === 'modernization' ? 35 : 31}
            fill="#00172c"
            stroke="#67c84a"
            strokeOpacity={
              activeNode === 'modernization' ? 0.95 : 0.65
            }
            strokeWidth="1.2"
          />

          <g
            transform="translate(69 68)"
            fill="none"
            stroke="#67c84a"
            strokeWidth="1.5"
          >
            <path d="M16 1 L30 8 L16 15 L2 8 Z" />
            <path d="M2 12 L16 19 L30 12" />
            <path d="M2 17 L16 24 L30 17" />
          </g>

          <text
            x="130"
            y="78"
            fill="#ffffff"
            fontSize="14"
            fontWeight="800"
            fontFamily="var(--font-sans, Inter, sans-serif)"
          >
            MODERNIZE
          </text>

          <text
            x="130"
            y="98"
            fill="#8da4ba"
            fontSize="11"
            fontWeight="600"
            letterSpacing="0.05em"
            fontFamily="var(--font-sans, Inter, sans-serif)"
          >
            LEGACY SYSTEMS
          </text>

        </g>


        {/* AI & CLOUD (Right Row 1) */}

        <g
          className="expertise-capability-node"
          onClick={() => handleNode('cloud')}
          style={{ cursor: 'pointer' }}
        >

          <circle
            className="expertise-node-circle"
            cx="675"
            cy="84"
            r={activeNode === 'cloud' ? 35 : 31}
            fill="#00172c"
            stroke="#67c84a"
            strokeOpacity={
              activeNode === 'cloud' ? 0.95 : 0.65
            }
            strokeWidth="1.2"
          />

          <g
            transform="translate(659 68)"
            fill="none"
            stroke="#67c84a"
            strokeWidth="1.5"
          >
            <path d="M7 22 H23 C28 22 31 18 31 14 C31 10 28 7 24 7 C23 3 20 1 16 1 C11 1 8 4 8 8 C4 8 1 11 1 15 C1 19 3 22 7 22 Z" />
            <path d="M16 10 V19" />
            <path d="M12 14 L16 10 L20 14" />
          </g>

          <text
            x="630"
            y="78"
            textAnchor="end"
            fill="#ffffff"
            fontSize="14"
            fontWeight="800"
            fontFamily="var(--font-sans, Inter, sans-serif)"
          >
           ENHANCE   
          </text>

          <text
            x="630"
            y="98"
            textAnchor="end"
            fill="#8da4ba"
            fontSize="11"
            fontWeight="600"
            letterSpacing="0.05em"
            fontFamily="var(--font-sans, Inter, sans-serif)"
          >
          AI & CLOUD
          </text>

        </g>


        {/* OPTIMIZE (Left Row 2) */}

        <g
          className="expertise-capability-node"
          onClick={() => handleNode('optimize')}
          style={{ cursor: 'pointer' }}
        >

          <circle
            className="expertise-node-circle"
            cx="85"
            cy="235"
            r={activeNode === 'optimize' ? 35 : 31}
            fill="#00172c"
            stroke="#00d2d4"
            strokeOpacity={
              activeNode === 'optimize' ? 0.95 : 0.65
            }
            strokeWidth="1.2"
          />

          <g
            transform="translate(69 219)"
            fill="none"
            stroke="#00d2d4"
            strokeWidth="1.5"
          >
            <circle cx="16" cy="16" r="8" />
            <circle cx="16" cy="16" r="3" />
            <path d="M16 2 V7 M16 25 V30 M2 16 H7 M25 16 H30" />
          </g>

          <text
            x="130"
            y="229"
            fill="#ffffff"
            fontSize="14"
            fontWeight="800"
            fontFamily="var(--font-sans, Inter, sans-serif)"
          >
            OPTIMIZE
          </text>

          <text
            x="130"
            y="249"
            fill="#8da4ba"
            fontSize="11"
            fontWeight="600"
            letterSpacing="0.05em"
            fontFamily="var(--font-sans, Inter, sans-serif)"
          >
            OPERATIONS
          </text>

        </g>


        {/* SECURE (Right Row 2) */}

        <g
          className="expertise-capability-node"
          onClick={() => handleNode('secure')}
          style={{ cursor: 'pointer' }}
        >

          <circle
            className="expertise-node-circle"
            cx="675"
            cy="235"
            r={activeNode === 'secure' ? 35 : 31}
            fill="#00172c"
            stroke="#00d2d4"
            strokeOpacity={
              activeNode === 'secure' ? 0.95 : 0.65
            }
            strokeWidth="1.2"
          />

          <g
            transform="translate(659 219)"
            fill="none"
            stroke="#00d2d4"
            strokeWidth="1.5"
            strokeLinejoin="round"
          >
            <path d="M16 1 L29 6 V14 C29 22 23 28 16 31 C9 28 3 22 3 14 V6 Z" />
            <path d="M9 15 L14 20 L24 10" />
          </g>

          <text
            x="630"
            y="229"
            textAnchor="end"
            fill="#ffffff"
            fontSize="14"
            fontWeight="800"
            fontFamily="var(--font-sans, Inter, sans-serif)"
          >
            SECURE
          </text>

          <text
            x="630"
            y="249"
            textAnchor="end"
            fill="#8da4ba"
            fontSize="11"
            fontWeight="600"
            letterSpacing="0.05em"
            fontFamily="var(--font-sans, Inter, sans-serif)"
          >
            DATA GOVERNANCE
          </text>

        </g>


        {/* SCALABLE (Left Row 3) */}

        <g
          className="expertise-capability-node"
          onClick={() => handleNode('scalable')}
          style={{ cursor: 'pointer' }}
        >

          <circle
            className="expertise-node-circle"
            cx="85"
            cy="385"
            r={activeNode === 'scalable' ? 35 : 31}
            fill="#00172c"
            stroke="#67c84a"
            strokeOpacity={
              activeNode === 'scalable' ? 0.95 : 0.65
            }
            strokeWidth="1.2"
          />

          <g
            transform="translate(69 369)"
            fill="none"
            stroke="#67c84a"
            strokeWidth="1.6"
          >
            <path d="M2 28 V18 H9 V28" />
            <path d="M12 28 V11 H19 V28" />
            <path d="M22 28 V3 H29 V28" />
          </g>

          <text
            x="130"
            y="379"
            fill="#ffffff"
            fontSize="14"
            fontWeight="800"
            fontFamily="var(--font-sans, Inter, sans-serif)"
          >
            SCALABLE
          </text>

          <text
            x="130"
            y="399"
            fill="#8da4ba"
            fontSize="11"
            fontWeight="600"
            letterSpacing="0.05em"
            fontFamily="var(--font-sans, Inter, sans-serif)"
          >
            SOLUTIONS
          </text>

        </g>


        {/* BUSINESS (Right Row 3) */}

        <g
          className="expertise-capability-node"
          onClick={() => handleNode('business')}
          style={{ cursor: 'pointer' }}
        >

          <circle
            className="expertise-node-circle"
            cx="675"
            cy="385"
            r={activeNode === 'business' ? 35 : 31}
            fill="#00172c"
            stroke="#67c84a"
            strokeOpacity={
              activeNode === 'business' ? 0.95 : 0.65
            }
            strokeWidth="1.2"
          />

          <g
            transform="translate(659 369)"
            fill="none"
            stroke="#67c84a"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 28 L9 20 L14 23 L28 8" />
            <path d="M22 8 H28 V14" />
          </g>

          <text
            x="630"
            y="379"
            textAnchor="end"
            fill="#ffffff"
            fontSize="14"
            fontWeight="800"
            fontFamily="var(--font-sans, Inter, sans-serif)"
          >
            AUGMENT
          </text>

          <text
            x="630"
            y="399"
            textAnchor="end"
            fill="#8da4ba"
            fontSize="11"
            fontWeight="600"
            letterSpacing="0.05em"
            fontFamily="var(--font-sans, Inter, sans-serif)"
          >
           BUSINESS GROWTH
          </text>

        </g>


        {/* ======================================================
            SMALL OUTER DECORATION DOTS
        ====================================================== */}

        <g opacity="0.65">

          <circle
            cx="42"
            cy="84"
            r="2"
            fill="#67c84a"
          />

          <circle
            cx="718"
            cy="84"
            r="2"
            fill="#67c84a"
          />

          <circle
            cx="42"
            cy="235"
            r="2"
            fill="#00d2d4"
          />

          <circle
            cx="718"
            cy="235"
            r="2"
            fill="#00d2d4"
          />

          <circle
            cx="42"
            cy="385"
            r="2"
            fill="#67c84a"
          />

          <circle
            cx="718"
            cy="385"
            r="2"
            fill="#67c84a"
          />

        </g>

      </svg>

      <style>{`
        /* =========================================================
           ANIMATIONS ONLY
           Existing design, colors, positions and sizes are unchanged.
        ========================================================= */

        .expertise-ecosystem-svg {
          animation: expertiseEcosystemFloat 7s ease-in-out infinite;
          transform-origin: center center;
        }

        @keyframes expertiseEcosystemFloat {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-4px);
          }
        }

        /* Flowing connection energy */
        .expertise-connection {
          stroke-dasharray: 4 9;
          animation: expertiseConnectionFlow 4.5s linear infinite;
        }

        @keyframes expertiseConnectionFlow {
          from {
            stroke-dashoffset: 0;
          }
          to {
            stroke-dashoffset: -52;
          }
        }

        /* Connection points */
        .expertise-connection-point {
          animation: expertiseConnectionPoint 2.8s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .expertise-connection-point:nth-child(2) { animation-delay: .4s; }
        .expertise-connection-point:nth-child(3) { animation-delay: .8s; }
        .expertise-connection-point:nth-child(4) { animation-delay: 1.2s; }
        .expertise-connection-point:nth-child(5) { animation-delay: 1.6s; }
        .expertise-connection-point:nth-child(6) { animation-delay: 2s; }

        @keyframes expertiseConnectionPoint {
          0%, 100% {
            opacity: .65;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.35);
          }
        }

        /* Globe glow */
        .expertise-globe-glow {
          animation: expertiseGlobeGlow 4s ease-in-out infinite;
        }

        @keyframes expertiseGlobeGlow {
          0%, 100% { opacity: .72; }
          50% { opacity: 1; }
        }

        .expertise-globe-surface {
          animation: expertiseGlobeSurface 5s ease-in-out infinite;
        }

        @keyframes expertiseGlobeSurface {
          0%, 100% { opacity: .96; }
          50% { opacity: 1; }
        }

        /* Center core */
        .expertise-center-core {
          animation: expertiseCorePulse 2.4s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        @keyframes expertiseCorePulse {
          0%, 100% {
            opacity: .75;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.22);
          }
        }

        /* Center rings */
        .expertise-center-ring {
          animation: expertiseCenterRing 2.8s ease-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .expertise-center-ring-outer {
          animation-delay: .7s;
        }

        @keyframes expertiseCenterRing {
          0% {
            opacity: .3;
            transform: scale(.9);
          }
          70% {
            opacity: 0;
            transform: scale(1.25);
          }
          100% {
            opacity: 0;
            transform: scale(1.25);
          }
        }

        /* Laptop floating */
        .expertise-laptop {
          animation: expertiseLaptopFloat 5.5s ease-in-out infinite;
        }

        @keyframes expertiseLaptopFloat {
          0%, 100% {
            transform: translate(262px, 356px);
          }
          50% {
            transform: translate(262px, 352px);
          }
        }

        /* Digital particles */
        .expertise-particle {
          animation: expertiseParticlePulse 2.6s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .expertise-particle:nth-child(2) { animation-delay: .35s; }
        .expertise-particle:nth-child(3) { animation-delay: .7s; }
        .expertise-particle:nth-child(4) { animation-delay: 1.05s; }
        .expertise-particle:nth-child(5) { animation-delay: 1.4s; }
        .expertise-particle:nth-child(6) { animation-delay: 1.75s; }
        .expertise-particle:nth-child(7) { animation-delay: 2.1s; }
        .expertise-particle:nth-child(8) { animation-delay: 2.45s; }

        @keyframes expertiseParticlePulse {
          0%, 100% {
            opacity: .35;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.8);
          }
        }

        /* Capability nodes */
        .expertise-node-circle {
          animation: expertiseNodeBreath 3.6s ease-in-out infinite;
        }

        @keyframes expertiseNodeBreath {
          0%, 100% { filter: brightness(1); }
          50% { filter: brightness(1.18); }
        }

        .expertise-capability-node {
          transition: filter .3s ease;
        }

        .expertise-capability-node:hover {
          filter: drop-shadow(0 0 7px rgba(0, 210, 212, .35));
        }

        /* Accessibility */
        @media (prefers-reduced-motion: reduce) {
          .expertise-ecosystem-svg,
          .expertise-connection,
          .expertise-connection-point,
          .expertise-globe-glow,
          .expertise-globe-surface,
          .expertise-center-core,
          .expertise-center-ring,
          .expertise-laptop,
          .expertise-particle,
          .expertise-node-circle {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
};