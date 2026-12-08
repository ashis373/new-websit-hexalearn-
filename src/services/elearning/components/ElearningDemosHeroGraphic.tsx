import React from 'react';

interface ElearningDemosHeroGraphicProps {
  className?: string;
}

export const ElearningDemosHeroGraphic: React.FC<ElearningDemosHeroGraphicProps> = ({
  className = ''
}) => {
  return (
    <div
      className={`elearning-demos-hero-graphic ${className}`}
      role="img"
      aria-label="Responsive eLearning course displayed on desktop and mobile devices with learning feature icons"
      style={{
        width: '100%',
        maxWidth: '560px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <svg
        viewBox="0 0 560 425"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          overflow: 'visible'
        }}
      >
        <defs>
          <linearGradient id="el-desktop-frame" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#17345D" />
            <stop offset="100%" stopColor="#001238" />
          </linearGradient>

          <linearGradient id="el-screen-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#102C50" />
            <stop offset="100%" stopColor="#06172F" />
          </linearGradient>

          <linearGradient id="el-video-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#145078" />
            <stop offset="100%" stopColor="#001B3C" />
          </linearGradient>

          <linearGradient id="el-green" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#80DB5B" />
            <stop offset="100%" stopColor="#45A832" />
          </linearGradient>

          <linearGradient id="el-cyan" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#35E4E0" />
            <stop offset="100%" stopColor="#00AEBB" />
          </linearGradient>

          <filter id="el-shadow" x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow
              dx="0"
              dy="12"
              stdDeviation="13"
              floodColor="#001238"
              floodOpacity="0.2"
            />
          </filter>

          <clipPath id="el-desktop-clip">
            <rect x="43" y="57" width="342" height="226" rx="7" />
          </clipPath>

          <clipPath id="el-mobile-clip">
            <rect x="414" y="82" width="111" height="244" rx="12" />
          </clipPath>
        </defs>

        {/* Ambient background accents */}
        <ellipse
          cx="276"
          cy="190"
          rx="230"
          ry="145"
          fill="#00D2D4"
          opacity="0.045"
        />

        <ellipse
          cx="315"
          cy="220"
          rx="175"
          ry="110"
          fill="#67C84A"
          opacity="0.035"
        />

        {/* Desktop device */}
        <g filter="url(#el-shadow)">
          <rect
            x="30"
            y="43"
            width="368"
            height="253"
            rx="13"
            fill="url(#el-desktop-frame)"
            stroke="#52708F"
            strokeWidth="1.4"
          />

          <rect
            x="39"
            y="52"
            width="350"
            height="235"
            rx="8"
            fill="#000C22"
          />

          <g clipPath="url(#el-desktop-clip)">
            {/* Browser header */}
            <rect x="43" y="57" width="342" height="24" fill="#071A35" />

            <circle cx="56" cy="69" r="3" fill="#EF6464" />
            <circle cx="67" cy="69" r="3" fill="#F4B64B" />
            <circle cx="78" cy="69" r="3" fill="#67C84A" />

            <rect x="105" y="65" width="90" height="7" rx="3.5" fill="#29425F" />
            <rect x="310" y="65" width="45" height="7" rx="3.5" fill="#29425F" />

            {/* Course interface */}
            <rect x="43" y="81" width="342" height="206" fill="#F5F8FC" />

            {/* Course navigation sidebar */}
            <rect x="43" y="81" width="91" height="206" fill="#FFFFFF" />

            <rect x="54" y="94" width="43" height="6" rx="3" fill="#001238" />
            <rect x="54" y="105" width="62" height="4" rx="2" fill="#CBD5E1" />

            <rect x="52" y="124" width="74" height="27" rx="5" fill="#EAF7E6" />
            <circle cx="63" cy="137" r="5" fill="#67C84A" />
            <path
              d="M60.5 137L62.5 139L66 135"
              stroke="#FFFFFF"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="73" y="134" width="42" height="5" rx="2.5" fill="#3D8F32" />

            <circle cx="63" cy="166" r="5" fill="#DCE5EF" />
            <rect x="73" y="163" width="43" height="5" rx="2.5" fill="#AAB9CA" />

            <circle cx="63" cy="190" r="5" fill="#DCE5EF" />
            <rect x="73" y="187" width="36" height="5" rx="2.5" fill="#AAB9CA" />

            <circle cx="63" cy="214" r="5" fill="#DCE5EF" />
            <rect x="73" y="211" width="43" height="5" rx="2.5" fill="#AAB9CA" />

            <rect x="54" y="249" width="65" height="5" rx="2.5" fill="#DCE5EF" />
            <rect x="54" y="260" width="48" height="4" rx="2" fill="#E7EDF4" />

            {/* Main course content */}
            <g>
              <rect x="147" y="94" width="105" height="9" rx="4.5" fill="#001238" />
              <rect x="147" y="108" width="153" height="5" rx="2.5" fill="#AAB8C8" />

              {/* Video learning window */}
              <rect
                x="147"
                y="122"
                width="222"
                height="112"
                rx="7"
                fill="url(#el-video-bg)"
              />

              <circle cx="326" cy="151" r="34" fill="#1B6482" opacity="0.55" />
              <circle cx="326" cy="151" r="23" fill="#2A8192" opacity="0.45" />

              <path
                d="M293 202L318 175L337 190L351 173L369 198V234H293V202Z"
                fill="#0A355B"
              />

              <path
                d="M147 207C177 186 196 201 216 187C239 171 263 194 283 179"
                stroke="#00D2D4"
                strokeWidth="2"
                opacity="0.7"
              />

              {/* Play control */}
              <circle cx="258" cy="176" r="20" fill="#FFFFFF" opacity="0.94" />
              <path d="M254 166L269 176L254 186V166Z" fill="#004593" />

              {/* Video progress */}
              <rect
                x="158"
                y="220"
                width="200"
                height="3"
                rx="1.5"
                fill="#FFFFFF"
                opacity="0.3"
              />
              <rect x="158" y="220" width="117" height="3" rx="1.5" fill="#67C84A" />

              {/* Lesson content */}
              <rect x="147" y="246" width="95" height="6" rx="3" fill="#17345D" />
              <rect x="147" y="258" width="145" height="4" rx="2" fill="#CBD5E1" />

              {/* Course completion indicator */}
              <rect x="309" y="246" width="60" height="20" rx="10" fill="#EAF7E6" />
              <circle cx="320" cy="256" r="4" fill="#67C84A" />
              <path
                d="M318 256L320 258L323 254"
                stroke="#FFFFFF"
                strokeWidth="1"
                strokeLinecap="round"
              />
              <rect x="329" y="254" width="30" height="4" rx="2" fill="#3D8F32" />
            </g>
          </g>

          {/* Screen camera */}
          <circle cx="214" cy="48" r="2" fill="#7C91AA" />

          {/* Laptop bottom bezel */}
          <path
            d="M30 296H398L417 314C419 317 416 320 411 320H17C12 320 10 317 13 314L30 296Z"
            fill="url(#el-desktop-frame)"
            stroke="#607B9A"
            strokeWidth="1"
          />

          <path
            d="M177 301H251L243 308H185L177 301Z"
            fill="#526A86"
            opacity="0.8"
          />

          <path
            d="M14 315H415"
            stroke="#A4B8CE"
            strokeWidth="1"
            opacity="0.45"
          />
        </g>

        {/* Mobile device */}
        <g filter="url(#el-shadow)">
          <rect
            x="402"
            y="65"
            width="135"
            height="273"
            rx="20"
            fill="#001238"
            stroke="#597493"
            strokeWidth="1.5"
          />

          <rect
            x="408"
            y="72"
            width="123"
            height="259"
            rx="15"
            fill="#F5F8FC"
          />

          <g clipPath="url(#el-mobile-clip)">
            <rect x="414" y="82" width="111" height="244" fill="#F5F8FC" />

            {/* Mobile header */}
            <rect x="414" y="94" width="111" height="31" fill="#FFFFFF" />
            <circle cx="426" cy="109" r="5" fill="#67C84A" />
            <rect x="438" y="106" width="43" height="5" rx="2.5" fill="#001238" />
            <circle cx="511" cy="109" r="5" fill="#E7EDF4" />

            {/* Mobile course title */}
            <rect x="423" y="137" width="75" height="7" rx="3.5" fill="#001238" />
            <rect x="423" y="148" width="57" height="4" rx="2" fill="#B7C3D1" />

            {/* Mobile video */}
            <rect
              x="423"
              y="161"
              width="93"
              height="68"
              rx="6"
              fill="url(#el-video-bg)"
            />

            <circle cx="490" cy="180" r="17" fill="#27718C" opacity="0.6" />
            <path
              d="M423 212L446 191L460 202L479 186L516 215V229H423V212Z"
              fill="#0A355B"
            />

            <circle cx="470" cy="194" r="13" fill="#FFFFFF" opacity="0.95" />
            <path d="M467 187L477 194L467 201V187Z" fill="#004593" />

            <rect
              x="431"
              y="219"
              width="77"
              height="2.5"
              rx="1.25"
              fill="#FFFFFF"
              opacity="0.3"
            />
            <rect x="431" y="219" width="49" height="2.5" rx="1.25" fill="#67C84A" />

            {/* Mobile lesson information */}
            <rect x="423" y="240" width="66" height="6" rx="3" fill="#17345D" />
            <rect x="423" y="252" width="84" height="4" rx="2" fill="#C4CFDB" />

            {/* Mobile progress */}
            <rect x="423" y="268" width="93" height="7" rx="3.5" fill="#E2EAF1" />
            <rect x="423" y="268" width="65" height="7" rx="3.5" fill="url(#el-green)" />

            {/* Mobile lesson action */}
            <rect x="423" y="286" width="93" height="22" rx="6" fill="#67C84A" />
            <rect x="443" y="294" width="53" height="6" rx="3" fill="#FFFFFF" />
          </g>

          {/* Mobile home indicator */}
          <rect x="449" y="335" width="41" height="3" rx="1.5" fill="#7E92A9" />
        </g>

        {/* Responsive connection between devices */}
        <g>
          <path
            d="M386 184C393 184 397 184 405 184"
            stroke="#00D2D4"
            strokeWidth="1.7"
            strokeDasharray="3 4"
            opacity="0.9"
          />
          <circle cx="395" cy="184" r="3.5" fill="#00D2D4" />
          <circle cx="395" cy="184" r="7" stroke="#00D2D4" opacity="0.2" />
        </g>

        {/* Floating responsive badge */}
        <g filter="url(#el-shadow)">
          <rect
            x="17"
            y="18"
            width="133"
            height="35"
            rx="17.5"
            fill="#FFFFFF"
            stroke="#DCE7EF"
          />

          <rect
            x="29"
            y="28"
            width="15"
            height="11"
            rx="2"
            stroke="#004593"
            strokeWidth="1.5"
          />
          <path
            d="M34 42H39M36.5 39V42"
            stroke="#004593"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          <rect x="51" y="29" width="58" height="5" rx="2.5" fill="#001238" />
          <rect x="51" y="37" width="39" height="4" rx="2" fill="#67C84A" />

          <circle cx="124" cy="35" r="5" fill="#67C84A" opacity="0.18" />
          <circle cx="124" cy="35" r="2.5" fill="#67C84A" />
        </g>

        {/* Filled learning feature icons below laptop */}
        <g filter="url(#el-shadow)">
          {/* Document */}
          <g transform="translate(76 357)">
            <circle r="16" fill="#FFFFFF" stroke="#DCE7EF" />
            <path
              d="M-6 -9H2L7 -4V8Q7 10 5 10H-6Q-8 10 -8 8V-7Q-8 -9 -6 -9Z"
              fill="#004593"
            />
            <path d="M2 -9V-4H7" fill="#67C84A" />
            <path
              d="M-4 0H3M-4 4H3"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>

          {/* Game / gamification */}
          <g transform="translate(122 357)">
            <circle r="16" fill="#FFFFFF" stroke="#DCE7EF" />
            <path
              d="M-10 -3Q-11 -8 -6 -8H6Q11 -8 10 -3L8 6Q7 10 3 7L0 3H-2L-5 7Q-9 10 -10 5Z"
              fill="#67C84A"
            />
            <path
              d="M-5 -3V3M-8 0H-2"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="4" cy="-2" r="1.5" fill="#FFFFFF" />
            <circle cx="7" cy="2" r="1.5" fill="#004593" />
          </g>

          {/* Graduation cap */}
          <g transform="translate(168 357)">
            <circle r="16" fill="#FFFFFF" stroke="#DCE7EF" />
            <path
              d="M-11 -3L0 -9L11 -3L0 3L-11 -3Z"
              fill="#004593"
            />
            <path
              d="M-7 1V6Q0 11 7 6V1L0 5L-7 1Z"
              fill="#67C84A"
            />
            <path
              d="M11 -3V5"
              stroke="#67C84A"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="11" cy="7" r="2" fill="#67C84A" />
          </g>

          {/* Video */}
          <g transform="translate(214 357)">
            <circle r="16" fill="#FFFFFF" stroke="#DCE7EF" />
            <rect
              x="-10"
              y="-7"
              width="20"
              height="14"
              rx="3"
              fill="#00AEBB"
            />
            <path d="M-2 -4L5 0L-2 4V-4Z" fill="#FFFFFF" />
            <path
              d="M-7 -10H5"
              stroke="#004593"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>

          {/* Analytics / chart */}
          <g transform="translate(260 357)">
            <circle r="16" fill="#FFFFFF" stroke="#DCE7EF" />
            <path
              d="M-9 8V-8M-9 8H9"
              stroke="#004593"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M-6 4L-2 -1L2 2L8 -6"
              stroke="#67C84A"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="8" cy="-6" r="2" fill="#67C84A" />
          </g>

          {/* Certificate */}
          <g transform="translate(306 357)">
            <circle r="16" fill="#FFFFFF" stroke="#DCE7EF" />
            <rect
              x="-7"
              y="-10"
              width="14"
              height="15"
              rx="2"
              fill="#004593"
            />
            <path
              d="M-4 -5H4M-4 -2H3"
              stroke="#FFFFFF"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <circle cx="0" cy="5" r="4" fill="#67C84A" />
            <path d="M-2 8L-3 12L0 10L3 12L2 8" fill="#45A832" />
          </g>

          {/* Web / globe */}
          <g transform="translate(352 357)">
            <circle r="16" fill="#FFFFFF" stroke="#DCE7EF" />
            <circle r="9" fill="#00AEBB" />
            <path
              d="M-9 0H9M0 -9C-4 -5 -4 5 0 9M0 -9C4 -5 4 5 0 9M-7 -5H7M-7 5H7"
              stroke="#FFFFFF"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* Completion badge */}
        <g filter="url(#el-shadow)">
          <rect
            x="367"
            y="389"
            width="163"
            height="30"
            rx="15"
            fill="#FFFFFF"
            stroke="#DCE7EF"
          />

          <circle cx="384" cy="404" r="7.5" fill="#EAF7E6" />
          <path
            d="M380 404L383 407L388 401"
            stroke="#4AAB36"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <rect x="399" y="398" width="75" height="5" rx="2.5" fill="#17345D" />
          <rect x="399" y="407" width="51" height="4" rx="2" fill="#67C84A" />

          <circle cx="511" cy="404" r="7" fill="#EAF7E6" />
          <path
            d="M508 404L510 406L514 402"
            stroke="#4AAB36"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Small visual accents */}
        <circle cx="18" cy="190" r="3" fill="#00D2D4" opacity="0.8" />
        <circle cx="24" cy="202" r="2" fill="#67C84A" opacity="0.8" />
        <circle cx="543" cy="45" r="3" fill="#67C84A" opacity="0.8" />

        <style>
          {`
            .elearning-demos-hero-graphic {
              isolation: isolate;
            }

            .elearning-demos-hero-graphic svg {
              overflow: visible;
            }

            @media (prefers-reduced-motion: no-preference) {
              .elearning-demos-hero-graphic {
                animation: el-soft-float 5s ease-in-out infinite;
              }

              @keyframes el-soft-float {
                0%, 100% {
                  transform: translateY(0);
                }
                50% {
                  transform: translateY(-3px);
                }
              }
            }
          `}
        </style>
      </svg>
    </div>
  );
};