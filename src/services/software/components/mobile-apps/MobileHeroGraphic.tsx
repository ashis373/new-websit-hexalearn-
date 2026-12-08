import React from 'react';

interface MobileHeroGraphicProps {
  className?: string;
}

export const MobileHeroGraphic: React.FC<MobileHeroGraphicProps> = ({
  className = ''
}) => {
  return (
    <div
      className={`mobile-hero-graphic-root ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '1000px',
        margin: '0 auto',
        userSelect: 'none'
      }}
    >
      <style>{`
        @keyframes mobBeamGlow {
          0%, 100% {
            opacity: 0.45;
            filter: drop-shadow(0 0 10px rgba(56, 189, 248, 0.5));
          }
          50% {
            opacity: 0.85;
            filter: drop-shadow(0 0 24px rgba(103, 200, 74, 0.8));
          }
        }
        @keyframes mobFlowStream {
          0% { stroke-dashoffset: 40; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes mobFloatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes mobFloatReverse {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(7px); }
        }
        @keyframes mobStarPulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.25); opacity: 1; }
        }
        @keyframes mobRadarPulse {
          0% { r: 6px; opacity: 0.9; }
          100% { r: 42px; opacity: 0; }
        }

        .mob-conduit-anim {
          stroke-dasharray: 6 4;
          animation: mobFlowStream 2.4s linear infinite;
        }
        .mob-beam-anim {
          animation: mobBeamGlow 3.5s ease-in-out infinite;
        }
        .mob-float-slow {
          animation: mobFloatSlow 4s ease-in-out infinite;
        }
        .mob-float-reverse {
          animation: mobFloatReverse 4.5s ease-in-out infinite;
        }
        .mob-star-anim {
          animation: mobStarPulse 2.8s ease-in-out infinite;
          transform-origin: center;
        }

        /* Complete SVG Illustration displays responsively on all screens */
        .mob-desktop-svg {
          display: block !important;
          width: 100% !important;
          max-width: 100% !important;
          height: auto !important;
        }
        .mob-phone-svg {
          display: none !important;
        }

        @media (max-width: 940px) {
          .mob-desktop-svg {
            display: block !important;
            width: 100% !important;
            max-width: 100% !important;
            height: auto !important;
          }
          .mob-phone-svg {
            display: none !important;
          }
        }
      `}</style>

      {/* =========================================================================
          DESKTOP BLUEPRINT VIEW (viewBox="0 0 980 540")
          - Mathematical 3D isometric phone on deep cyber canvas
          - Holographic upward light beam with radiant Apple (iOS) & Android logos
          - Surrounding neon arc, dual radar beacons, circuit traces
          - Correctly nested floating widgets (Push alert, 60 FPS graph, offline sync,
            3D gold coin, white squircle app tile, and translucent UI glass card)
      ========================================================================= */}
      <svg
        className="mob-desktop-svg"
        viewBox="0 0 980 540"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          maxWidth: '100%',
          height: 'auto',
          display: 'block',
          borderRadius: 'clamp(14px, 2.5vw, 24px)',
          overflow: 'hidden',
          boxShadow: '0 25px 60px rgba(0, 10, 28, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.08)'
        }}
        aria-label="HexaLearn Enterprise Mobile App Development iOS and Android Architecture"
      >
        <defs>
          {/* Main Cyber Dark Background Gradient */}
          <linearGradient id="mobBgGrad" x1="0" y1="0" x2="980" y2="540" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00091d" />
            <stop offset="50%" stopColor="#00142e" />
            <stop offset="100%" stopColor="#000c22" />
          </linearGradient>

          {/* Radial Ambient Glows */}
          <radialGradient id="mobTopGlow" cx="620" cy="180" r="380" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#0284c7" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="mobGreenGlow" cx="340" cy="420" r="320" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#67C84A" stopOpacity="0.22" />
            <stop offset="70%" stopColor="#67C84A" stopOpacity="0" />
          </radialGradient>

          {/* Holographic Projection Beam Gradient */}
          <linearGradient id="mobBeamGrad" x1="520" y1="298" x2="540" y2="75" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.75" />
            <stop offset="35%" stopColor="#38BDF8" stopOpacity="0.4" />
            <stop offset="70%" stopColor="#67C84A" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>

          {/* Smartphone Screen Gradient */}
          <linearGradient id="mobScreenGrad" x1="-70" y1="-140" x2="70" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#004b87" />
            <stop offset="45%" stopColor="#0096c7" />
            <stop offset="100%" stopColor="#0077b6" />
          </linearGradient>

          {/* Screen Glass Reflection Sheen */}
          <linearGradient id="mobScreenSheen" x1="-70" y1="-140" x2="50" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
            <stop offset="40%" stopColor="#38BDF8" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* Glowing Neon Arc Gradient (From User Reference Image: Coral/Amber to Cyan/Green) */}
          <linearGradient id="mobNeonArcGrad" x1="480" y1="435" x2="770" y2="320" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="45%" stopColor="#FF5722" />
            <stop offset="75%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>

          {/* Gold Currency Coin Gradients */}
          <radialGradient id="mobGoldFace" cx="20" cy="14" r="16" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="70%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </radialGradient>
          <linearGradient id="mobGoldRim" x1="5" y1="5" x2="35" y2="25" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="50%" stopColor="#B45309" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>

          {/* White Squircle App Icon Gradients */}
          <linearGradient id="mobAppIconGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>

          {/* Waveform Performance Fill */}
          <linearGradient id="mobWaveFill" x1="0" y1="0" x2="0" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
          </linearGradient>

          {/* Filters */}
          <filter id="mobGlowCyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="mobGlowNeonArc" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="mobShadowPhone" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <filter id="mobDropShadowTile" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#0284c7" floodOpacity="0.35" />
          </filter>
        </defs>

        {/* 1. Base Canvas */}
        <rect width="980" height="540" fill="url(#mobBgGrad)" />
        <rect width="980" height="540" fill="url(#mobTopGlow)" pointerEvents="none" />
        <rect width="980" height="540" fill="url(#mobGreenGlow)" pointerEvents="none" />

        {/* 2. Cyber Isometric Floor Grid Lines */}
        <g opacity="0.16" stroke="#38BDF8" strokeWidth="0.8">
          <line x1="80" y1="460" x2="520" y2="240" />
          <line x1="200" y1="520" x2="640" y2="300" />
          <line x1="320" y1="580" x2="760" y2="360" />
          <line x1="260" y1="180" x2="780" y2="440" />
          <line x1="380" y1="120" x2="900" y2="380" />
        </g>

        {/* 3. Concentric Orbital Telemetry Rings (Floor Plane) */}
        <g id="telemetry-orbits">
          {/* Outer Dashed Orbit */}
          <ellipse cx="515" cy="325" rx="360" ry="175" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="6 8" opacity="0.3" />
          {/* Mid Cyan Orbit */}
          <ellipse cx="515" cy="325" rx="275" ry="132" fill="none" stroke="#67C84A" strokeWidth="1.2" opacity="0.4" />
          {/* Inner Sharp Orbit */}
          <ellipse cx="515" cy="325" rx="195" ry="94" fill="none" stroke="#38BDF8" strokeWidth="1.6" opacity="0.6" />

          {/* Sonar Beacon 1 (Bottom Left: 200, 380) */}
          <g transform="translate(200, 380)">
            <ellipse cx="0" cy="0" rx="42" ry="20" fill="none" stroke="#38BDF8" strokeWidth="1" opacity="0.3" />
            <ellipse cx="0" cy="0" rx="26" ry="13" fill="none" stroke="#67C84A" strokeWidth="1.2" opacity="0.6" />
            <ellipse cx="0" cy="0" rx="12" ry="6" fill="#38BDF8" opacity="0.8" />
            <circle cx="0" cy="0" r="3.5" fill="#FFFFFF" />
          </g>

          {/* Sonar Beacon 2 (Bottom Right: 770, 350) */}
          <g transform="translate(770, 350)">
            <ellipse cx="0" cy="0" rx="48" ry="24" fill="none" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="5 5" opacity="0.4" />
            <ellipse cx="0" cy="0" rx="28" ry="14" fill="none" stroke="#F59E0B" strokeWidth="1.4" opacity="0.7" />
            <ellipse cx="0" cy="0" rx="14" ry="7" fill="#67C84A" opacity="0.8" />
            <circle cx="0" cy="0" r="3.5" fill="#FFFFFF" />
            {/* 50% Telemetry Label in User Image */}
            <rect x="-24" y="-35" width="48" height="20" rx="4" fill="rgba(15, 23, 42, 0.85)" stroke="#38BDF8" strokeWidth="1" />
            <text x="0" y="-21" fill="#38BDF8" fontSize="10.5" fontWeight="800" textAnchor="middle">50%</text>
            {/* Equalizer Stepped Metric Bars */}
            <g transform="translate(35, 10)">
              <line x1="0" y1="0" x2="35" y2="0" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
              <line x1="6" y1="8" x2="38" y2="8" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
              <line x1="12" y1="16" x2="32" y2="16" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
              <line x1="18" y1="24" x2="28" y2="24" stroke="#67C84A" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>

          {/* Glowing Neon Arc (Exact Feature from User Reference Image) */}
          <path
            d="M 480 435 C 570 450 670 435 730 395 C 770 365 795 330 780 295"
            fill="none"
            stroke="url(#mobNeonArcGrad)"
            strokeWidth="7"
            strokeLinecap="round"
            filter="url(#mobGlowNeonArc)"
          />
          <path
            d="M 480 435 C 570 450 670 435 730 395 C 770 365 795 330 780 295"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.8"
          />
        </g>

        {/* 4. Cyber Circuit Board Traces & Dynamic Data Conduits */}
        <g id="circuit-traces" strokeLinecap="round">
          {/* Trace 1: From left sonar to phone intake */}
          <path d="M 200 380 L 280 380 L 330 350 L 380 350" stroke="#38BDF8" strokeWidth="2" fill="none" opacity="0.7" />
          <path d="M 200 380 L 280 380 L 330 350 L 380 350" stroke="#67C84A" strokeWidth="2.5" fill="none" className="mob-conduit-anim" />
          <circle cx="280" cy="380" r="3.5" fill="#38BDF8" />
          <circle cx="330" cy="350" r="3.5" fill="#67C84A" />

          {/* Trace 2: From 5G pillar to notification card */}
          <path d="M 160 220 L 180 220" stroke="#38BDF8" strokeWidth="1.8" fill="none" opacity="0.8" />

          {/* Trace 3: From phone right edge to analytics mountain graph */}
          <path d="M 640 280 L 690 280 L 730 250 L 730 190" stroke="#38BDF8" strokeWidth="2" fill="none" opacity="0.6" />
          <path d="M 640 280 L 690 280 L 730 250 L 730 190" stroke="#00F0FF" strokeWidth="2" fill="none" className="mob-conduit-anim" />
          <circle cx="690" cy="280" r="3.5" fill="#38BDF8" />
          <circle cx="730" cy="250" r="3.5" fill="#67C84A" />
        </g>

        {/* 5. Central 3D Isometric Phone Shadow onto Floor */}
        <ellipse cx="515" cy="342" rx="175" ry="80" fill="#000000" opacity="0.65" filter="url(#mobShadowPhone)" />

        {/* 6. Central 3D Isometric Smartphone Hardware (Chassis + Screen)
               Tilted mathematically using: rotate(24deg) skewX(-22deg) scale(1, 0.65)
               Center: (515, 305)
        */}
        <g id="isometric-smartphone">
          {/* A. 3D Chassis Base / Extruded Titanium Rim (Offset 14px downward) */}
          <g transform="translate(515, 319) rotate(24) skewX(-22) scale(1, 0.65)">
            <rect
              x="-75"
              y="-150"
              width="150"
              height="300"
              rx="26"
              fill="#060b14"
              stroke="#0f172a"
              strokeWidth="4"
            />
          </g>

          {/* B. Specular Titanium Edge Connectors (3D Wall with Buttons) */}
          <g transform="translate(515, 312) rotate(24) skewX(-22) scale(1, 0.65)">
            <rect
              x="-74"
              y="-149"
              width="148"
              height="298"
              rx="26"
              fill="#0f172a"
              stroke="#38BDF8"
              strokeWidth="1.5"
              opacity="0.8"
            />
            {/* Side Hardware Buttons on the visible chassis edge */}
            <rect x="74" y="-70" width="5" height="24" rx="2" fill="#64748B" />
            <rect x="74" y="-38" width="5" height="24" rx="2" fill="#64748B" />
            <rect x="74" y="30" width="5" height="38" rx="2" fill="#38BDF8" />
          </g>

          {/* C. Top Surface & Display (At y = 305) */}
          <g transform="translate(515, 305) rotate(24) skewX(-22) scale(1, 0.65)">
            {/* Phone Front Titanium Bezel */}
            <rect
              x="-73"
              y="-148"
              width="146"
              height="296"
              rx="24"
              fill="#020917"
              stroke="#38BDF8"
              strokeWidth="2.5"
            />

            {/* Glowing Smartphone Display Screen */}
            <rect
              x="-66"
              y="-141"
              width="132"
              height="282"
              rx="18"
              fill="url(#mobScreenGrad)"
            />

            {/* Diagonal Screen Sheen Reflection */}
            <rect
              x="-66"
              y="-141"
              width="132"
              height="282"
              rx="18"
              fill="url(#mobScreenSheen)"
              pointerEvents="none"
            />

            {/* Dynamic Island / Notch Pill at Top */}
            <rect x="-20" y="-134" width="40" height="10" rx="5" fill="#000918" />
            <circle cx="-12" cy="-129" r="2" fill="#1E293B" />
            <circle cx="10" cy="-129" r="1.6" fill="#38BDF8" opacity="0.9" />

            {/* Screen UI Card (Clean White Interface Bars as in User Reference Image) */}
            <g transform="translate(-56, 15)">
              <rect width="112" height="78" rx="10" fill="rgba(2, 20, 48, 0.8)" stroke="rgba(56, 189, 248, 0.45)" strokeWidth="1" />
              {/* Clean White Skeleton Interface Lines */}
              <line x1="12" y1="18" x2="80" y2="18" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
              <line x1="12" y1="30" x2="98" y2="30" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
              <line x1="12" y1="42" x2="68" y2="42" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
              <line x1="12" y1="54" x2="86" y2="54" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
              {/* Status Indicator Dot */}
              <circle cx="98" cy="18" r="3" fill="#67C84A" />
            </g>

            {/* Screen Holographic Emitter Core (Origin of upward beam) */}
            <g transform="translate(0, -25)">
              <circle cx="0" cy="0" r="36" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
              <circle cx="0" cy="0" r="24" fill="none" stroke="#67C84A" strokeWidth="1.2" opacity="0.8" />
              <circle cx="0" cy="0" r="14" fill="#00F0FF" opacity="0.3" filter="url(#mobGlowCyan)" />
              <circle cx="0" cy="0" r="5" fill="#FFFFFF" />
            </g>

            {/* Bottom Gesture Bar */}
            <rect x="-22" y="128" width="44" height="3" rx="1.5" fill="#FFFFFF" opacity="0.85" />
          </g>
        </g>

        {/* 7. Holographic Upward Light Beam Projection (Origin: 523, 298 -> Apex: 540, 75) */}
        <g id="holographic-projection">
          {/* Translucent Laser Cone */}
          <polygon
            points="480,298 565,298 610,75 510,75"
            fill="url(#mobBeamGrad)"
            className="mob-beam-anim"
          />

          {/* Central Bright Laser Filament */}
          <line x1="523" y1="298" x2="540" y2="75" stroke="#00F0FF" strokeWidth="2.5" filter="url(#mobGlowCyan)" />
          <line x1="523" y1="298" x2="540" y2="75" stroke="#FFFFFF" strokeWidth="1" />

          {/* Holographic Upward Ripple Domes (From User Reference Image) */}
          <path d="M 450 255 A 75 30 0 0 1 590 255" fill="none" stroke="#38BDF8" strokeWidth="1.5" opacity="0.6" />
          <path d="M 470 195 A 58 22 0 0 1 580 195" fill="none" stroke="#67C84A" strokeWidth="1.5" opacity="0.5" />
          <path d="M 490 135 A 40 16 0 0 1 570 135" fill="none" stroke="#38BDF8" strokeWidth="1.2" opacity="0.4" />

          {/* Glowing Coral/Orange Focal Sphere on Screen Surface (From User Reference Image) */}
          <circle cx="618" cy="295" r="8" fill="#FF5722" filter="url(#mobGlowCyan)" />
          <circle cx="618" cy="295" r="4.5" fill="#FDE047" />

          {/* Starburst Flares Along the Beam */}
          <g transform="translate(532, 190)">
            <g className="mob-star-anim">
              <line x1="-12" y1="0" x2="12" y2="0" stroke="#FFFFFF" strokeWidth="1.8" />
              <line x1="0" y1="-12" x2="0" y2="12" stroke="#FFFFFF" strokeWidth="1.8" />
              <circle cx="0" cy="0" r="3" fill="#38BDF8" />
            </g>
          </g>
          <g transform="translate(538, 110)">
            <g className="mob-star-anim">
              <line x1="-8" y1="0" x2="8" y2="0" stroke="#FFFFFF" strokeWidth="1.4" />
              <line x1="0" y1="-8" x2="0" y2="8" stroke="#FFFFFF" strokeWidth="1.4" />
              <circle cx="0" cy="0" r="2.5" fill="#67C84A" />
            </g>
          </g>
        </g>

        {/* 8. APEX HOLOGRAPHIC ECOSYSTEM: iOS APPLE + ANDROID ROBOT */}
        {/* Nested group ensures transform="translate(435, 22)" is NEVER overridden by CSS */}
        <g transform="translate(435, 22)">
          <g className="mob-float-slow">
            {/* Glass Halo Pod */}
            <rect
              width="210"
              height="80"
              rx="18"
              fill="rgba(2, 14, 38, 0.95)"
              stroke="#38BDF8"
              strokeWidth="1.6"
              filter="url(#mobDropShadowTile)"
            />

            {/* APPLE LOGO */}
            <g transform="translate(32, 12)">
              <path
                d="M 15.2 12.9 C 15.2 9.8 17.7 8.1 17.8 8.0 C 16.3 5.9 14.0 5.6 13.2 5.5 C 11.3 5.3 9.4 6.7 8.4 6.7 C 7.4 6.7 5.8 5.5 4.3 5.5 C 2.3 5.5 0.5 6.7 -0.5 8.5 C -2.6 12.1 -1.0 17.5 1.0 20.4 C 2.0 21.8 3.1 23.4 4.6 23.3 C 6.1 23.2 6.7 22.3 8.4 22.3 C 10.1 22.3 10.6 23.3 12.2 23.3 C 13.8 23.3 14.8 21.9 15.8 20.4 C 16.9 18.8 17.4 17.2 17.4 17.1 C 17.3 17.0 15.2 16.2 15.2 12.9 Z M 11.9 3.7 C 12.7 2.6 13.3 1.2 13.1 0 C 12.0 0.1 10.6 0.8 9.8 1.8 C 9.1 2.6 8.5 4.0 8.7 5.2 C 10.0 5.3 11.2 4.7 11.9 3.7 Z"
                fill="#FFFFFF"
              />
              <circle cx="9" cy="9" r="1.5" fill="#38BDF8" opacity="0.9" />
            </g>

            {/* Center Dividing Beacon */}
            <line x1="105" y1="10" x2="105" y2="44" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1" />
            <circle cx="105" cy="27" r="3" fill="#00F0FF" />

            {/* ANDROID ROBOT */}
            <g transform="translate(142, 12)">
              <line x1="9" y1="7" x2="6" y2="1" stroke="#67C84A" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="21" y1="7" x2="24" y2="1" stroke="#67C84A" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M 3 16 A 12 12 0 0 1 27 16 Z" fill="#67C84A" />
              <circle cx="10" cy="12" r="1.8" fill="#FFFFFF" />
              <circle cx="20" cy="12" r="1.8" fill="#FFFFFF" />
              <rect x="3" y="18" width="24" height="6" rx="2" fill="#67C84A" />
            </g>

            {/* Subtitle Badge integrated cleanly inside the glass pod */}
            <g transform="translate(20, 50)">
              <rect width="170" height="20" rx="10" fill="rgba(2, 132, 199, 0.3)" stroke="#38BDF8" strokeWidth="0.8" />
              <text x="85" y="14" fill="#F8FAFC" fontSize="9" fontWeight="800" textAnchor="middle" letterSpacing="0.04em">
                iOS &amp; ANDROID NATIVE
              </text>
            </g>
          </g>
        </g>

        {/* 9. FLOATING HOLOGRAPHIC WIDGETS (Properly nested for browser animation immunity) */}

        {/* WIDGET A: Top-Left Coral/Amber Push Notification Card */}
        <g transform="translate(180, 180)">
          <g className="mob-float-reverse">
            <rect
              width="170"
              height="50"
              rx="12"
              fill="rgba(15, 23, 42, 0.9)"
              stroke="#F59E0B"
              strokeWidth="1.4"
              filter="url(#mobDropShadowTile)"
            />
            {/* Notification Bell Badge */}
            <rect x="12" y="11" width="28" height="28" rx="8" fill="#FF5722" />
            <path d="M 26 18 C 23.5 18 22 19.5 22 22 L 22 25 L 20 27 L 32 27 L 30 25 L 30 22 C 30 19.5 28.5 18 26 18 Z M 24.5 28 C 24.5 28.8 25.2 29.5 26 29.5 C 26.8 29.5 27.5 28.8 27.5 28 Z" fill="#FFFFFF" />
            {/* Text */}
            <text x="48" y="26" fill="#FFFFFF" fontSize="11" fontWeight="800">Push notification</text>
            <text x="48" y="38" fill="#94A3B8" fontSize="8.5" fontWeight="600">Instant APNs &amp; FCM alert</text>
          </g>
        </g>

        {/* WIDGET B: Far-Left 5G Vertical Telemetry Signal Tower */}
        <g transform="translate(120, 150)">
          <line x1="20" y1="20" x2="20" y2="180" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6" />
          <rect x="10" y="45" width="4" height="6" rx="1" fill="#38BDF8" />
          <rect x="16" y="41" width="4" height="10" rx="1" fill="#38BDF8" />
          <rect x="22" y="37" width="4" height="14" rx="1" fill="#67C84A" />
          <rect x="28" y="31" width="4" height="20" rx="1" fill="#67C84A" />
          <rect x="-10" y="70" width="62" height="18" rx="4" fill="rgba(14, 165, 233, 0.2)" stroke="#38BDF8" strokeWidth="0.8" />
          <text x="21" y="82.5" fill="#38BDF8" fontSize="8" fontWeight="800" textAnchor="middle">5G REALTIME</text>
        </g>

        {/* WIDGET C: Upper-Right Mountain Area Waveform (Analytics Performance) */}
        <g transform="translate(670, 110)">
          <g className="mob-float-slow">
            <rect
              width="190"
              height="76"
              rx="14"
              fill="rgba(15, 23, 42, 0.9)"
              stroke="#38BDF8"
              strokeWidth="1.4"
              filter="url(#mobDropShadowTile)"
            />
            {/* Mountain Curve Path with Area Fill */}
            <path
              d="M 12 58 Q 38 25 60 42 T 105 22 T 150 38 T 178 18 L 178 62 L 12 62 Z"
              fill="url(#mobWaveFill)"
            />
            <path
              d="M 12 58 Q 38 25 60 42 T 105 22 T 150 38 T 178 18"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="105" cy="22" r="3.5" fill="#67C84A" />
            <text x="14" y="20" fill="#67C84A" fontSize="9.5" fontWeight="800">60 FPS FLUIDITY</text>
            <text x="14" y="70" fill="#94A3B8" fontSize="8" fontWeight="600">Zero-jank GPU rendering</text>
          </g>
        </g>

        {/* WIDGET D: Right Horizontal Progress Capsule (Offline Sync Engine) */}
        <g transform="translate(670, 200)">
          <g className="mob-float-reverse">
            <rect
              width="180"
              height="38"
              rx="19"
              fill="rgba(15, 23, 42, 0.9)"
              stroke="#F59E0B"
              strokeWidth="1.2"
              filter="url(#mobDropShadowTile)"
            />
            <circle cx="22" cy="19" r="9" fill="rgba(245, 158, 11, 0.2)" stroke="#F59E0B" strokeWidth="1" />
            <path d="M 18 19 L 21 22 L 27 16" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
            <text x="38" y="18" fill="#F8FAFC" fontSize="9" fontWeight="800">Offline SQLite sync</text>
            <rect x="38" y="22" width="124" height="5" rx="2.5" fill="rgba(255, 255, 255, 0.15)" />
            <rect x="38" y="22" width="98" height="5" rx="2.5" fill="#67C84A" />
          </g>
        </g>

        {/* WIDGET E: Left Foreground Translucent Glass UI Card (Near Phone Edge) */}
        <g transform="translate(195, 310)">
          <g className="mob-float-slow">
            <rect
              width="120"
              height="58"
              rx="10"
              fill="rgba(14, 165, 233, 0.12)"
              stroke="rgba(56, 189, 248, 0.5)"
              strokeWidth="1.2"
              filter="url(#mobDropShadowTile)"
            />
            <line x1="12" y1="16" x2="65" y2="16" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <line x1="12" y1="26" x2="90" y2="26" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
            <line x1="12" y1="36" x2="48" y2="36" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
            <circle cx="102" cy="16" r="3" fill="#FF5722" />
            <text x="12" y="49" fill="#38BDF8" fontSize="7.5" fontWeight="800">NATIVE RUNTIME</text>
          </g>
        </g>

        {/* WIDGET F: Foreground Floating 3D Gold Payment / Currency Token ($) (From User Image) */}
        <g transform="translate(230, 435)">
          <g className="mob-float-reverse">
            <ellipse cx="20" cy="16" rx="22" ry="14" fill="url(#mobGoldRim)" filter="url(#mobDropShadowTile)" />
            <ellipse cx="20" cy="14" rx="18" ry="11" fill="url(#mobGoldFace)" stroke="#FDE047" strokeWidth="1" />
            <text
              x="20.5"
              y="18.5"
              fill="#78350F"
              fontSize="14"
              fontWeight="900"
              textAnchor="middle"
              fontFamily="sans-serif"
            >
              $
            </text>
          </g>
        </g>

        {/* WIDGET G: Foreground Floating White Squircle App Launcher Icon */}
        <g transform="translate(470, 440) scale(0.9)">
          <g className="mob-float-slow">
            <rect
              x="0"
              y="0"
              width="64"
              height="64"
              rx="18"
              fill="url(#mobAppIconGrad)"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              filter="url(#mobDropShadowTile)"
            />
            {/* Glossy top edge highlight */}
            <rect x="2" y="2" width="60" height="24" rx="16" fill="#FFFFFF" opacity="0.6" />
            {/* App Launcher Phone Receiver Icon (Cyan Gradient) */}
            <path
              d="M 24 22 C 22.8 22 22 22.8 22 24 C 22 35 30 43 41 43 C 42.2 43 43 42.2 43 41 L 39.5 35.5 C 39.1 34.8 38.2 34.6 37.6 35 L 35 36.5 C 31 34.5 29.5 33 27.5 29 L 29 26.4 C 29.4 25.8 29.2 24.9 28.5 24.5 Z"
              fill="#0284C7"
            />
          </g>
        </g>

        {/* 10. BOTTOM ENTERPRISE TRUST & STANDARDS BAR */}

      </svg>

      {/* =========================================================================
          MOBILE VIEWPORT BLUEPRINT (viewBox="0 0 440 680")
          - Seamless stacked layout with protected nested groups
      ========================================================================= */}
      <svg
        className="mob-phone-svg"
        viewBox="0 0 440 680"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 20px 50px rgba(0, 10, 28, 0.9), 0 0 0 1px rgba(255, 255, 255, 0.08)'
        }}
        aria-label="HexaLearn Enterprise Mobile Development Architecture Mobile View"
      >
        <rect width="440" height="680" fill="#000e26" />
        <circle cx="220" cy="240" r="180" fill="#0284c7" opacity="0.15" />
        <circle cx="220" cy="500" r="150" fill="#67C84A" opacity="0.12" />

        {/* 1. Header Ecosystem Halo */}
        <g transform="translate(110, 25)">
          <g className="mob-float-slow">
            <rect width="220" height="54" rx="27" fill="rgba(15, 23, 42, 0.92)" stroke="#38BDF8" strokeWidth="1.5" />
            {/* Apple Logo */}
            <g transform="translate(28, 12)">
              <path
                d="M 15.2 12.9 C 15.2 9.8 17.7 8.1 17.8 8.0 C 16.3 5.9 14.0 5.6 13.2 5.5 C 11.3 5.3 9.4 6.7 8.4 6.7 C 7.4 6.7 5.8 5.5 4.3 5.5 C 2.3 5.5 0.5 6.7 -0.5 8.5 C -2.6 12.1 -1.0 17.5 1.0 20.4 C 2.0 21.8 3.1 23.4 4.6 23.3 C 6.1 23.2 6.7 22.3 8.4 22.3 C 10.1 22.3 10.6 23.3 12.2 23.3 C 13.8 23.3 14.8 21.9 15.8 20.4 C 16.9 18.8 17.4 17.2 17.4 17.1 C 17.3 17.0 15.2 16.2 15.2 12.9 Z M 11.9 3.7 C 12.7 2.6 13.3 1.2 13.1 0 C 12.0 0.1 10.6 0.8 9.8 1.8 C 9.1 2.6 8.5 4.0 8.7 5.2 C 10.0 5.3 11.2 4.7 11.9 3.7 Z"
                fill="#FFFFFF"
              />
            </g>
            <line x1="110" y1="12" x2="110" y2="42" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1" />
            <circle cx="110" cy="27" r="2.5" fill="#00F0FF" />
            {/* Android Logo */}
            <g transform="translate(155, 12)">
              <line x1="9" y1="7" x2="6" y2="1" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" />
              <line x1="21" y1="7" x2="24" y2="1" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" />
              <path d="M 3 16 A 12 12 0 0 1 27 16 Z" fill="#67C84A" />
              <circle cx="10" cy="12" r="1.8" fill="#FFFFFF" />
              <circle cx="20" cy="12" r="1.8" fill="#FFFFFF" />
              <rect x="3" y="18" width="24" height="6" rx="2" fill="#67C84A" />
            </g>
          </g>
        </g>

        {/* 2. Top Metric Chips */}
        <g transform="translate(30, 92)">
          <rect width="180" height="34" rx="10" fill="rgba(15, 23, 42, 0.85)" stroke="#F59E0B" strokeWidth="1.2" />
          <text x="14" y="21" fill="#FFFFFF" fontSize="9.5" fontWeight="800">Push APNs/FCM</text>
        </g>
        <g transform="translate(230, 92)">
          <rect width="180" height="34" rx="10" fill="rgba(15, 23, 42, 0.85)" stroke="#38BDF8" strokeWidth="1.2" />
          <text x="14" y="21" fill="#67C84A" fontSize="9.5" fontWeight="800">60 FPS fluid UI</text>
        </g>

        {/* 3. Upward Holographic Light Projection Cone */}
        <polygon points="180,360 260,360 290,80 150,80" fill="url(#mobBeamGrad)" opacity="0.45" />
        <line x1="220" y1="360" x2="220" y2="80" stroke="#00F0FF" strokeWidth="2" />

        {/* 4. Center Isometric Phone Mockup in Mobile Viewport */}
        <g transform="translate(220, 360)">
          <ellipse cx="0" cy="35" rx="140" ry="60" fill="#000000" opacity="0.6" />
          <g transform="rotate(24) skewX(-22) scale(1, 0.65)">
            <rect x="-65" y="-130" width="130" height="260" rx="20" fill="#080e1a" stroke="#0f172a" strokeWidth="4" />
            <rect x="-63" y="-128" width="126" height="256" rx="18" fill="#020917" stroke="#38BDF8" strokeWidth="2" />
            <rect x="-58" y="-122" width="116" height="244" rx="15" fill="url(#mobScreenGrad)" />
            <rect x="-16" y="-116" width="32" height="8" rx="4" fill="#000918" />

            {/* Clean White Interface Lines */}
            <g transform="translate(-45, 10)">
              <rect width="90" height="60" rx="8" fill="rgba(2, 20, 48, 0.8)" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="0.8" />
              <line x1="10" y1="15" x2="60" y2="15" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
              <line x1="10" y1="25" x2="75" y2="25" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
              <line x1="10" y1="35" x2="50" y2="35" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
            </g>

            <circle cx="0" cy="-20" r="16" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="0" cy="-20" r="5" fill="#FFFFFF" />
          </g>
        </g>

        {/* 5. Floating Interactive Action Tiles on Mobile View */}
        {/* Floating White App Launcher Icon */}
        <g transform="translate(190, 480)">
          <rect width="60" height="60" rx="16" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.5" />
          <path
            d="M 22 20 C 21 20 20 21 20 22 C 20 32 28 40 38 40 C 39 40 40 39 40 38 L 37 33 C 36.6 32.5 35.8 32.3 35.2 32.6 L 33 34 C 29.5 32 28 30.5 26 27 L 27.5 24.8 C 27.8 24.2 27.6 23.4 27 23 Z"
            fill="#0284C7"
          />
        </g>

        {/* Floating Gold Payment Coin ($) */}
        <g transform="translate(60, 495)">
          <ellipse cx="20" cy="16" rx="20" ry="13" fill="url(#mobGoldRim)" />
          <ellipse cx="20" cy="14" rx="16" ry="10" fill="url(#mobGoldFace)" stroke="#FDE047" strokeWidth="1" />
          <text x="20.5" y="18" fill="#78350F" fontSize="13" fontWeight="900" textAnchor="middle">$</text>
        </g>

        {/* 50% Sync Badge */}
        <g transform="translate(315, 495)">
          <rect width="64" height="28" rx="6" fill="rgba(15, 23, 42, 0.9)" stroke="#38BDF8" strokeWidth="1" />
          <text x="32" y="18" fill="#38BDF8" fontSize="10.5" fontWeight="800" textAnchor="middle">50% SYNC</text>
        </g>

        {/* 6. Mobile Trust Standards Badges */}

      </svg>
    </div>
  );
};
