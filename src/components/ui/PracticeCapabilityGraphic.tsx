import React from 'react';

interface PracticeCapabilityGraphicProps {
  departmentId: string;
  accentColor?: string;
}

/**
 * PracticeCapabilityGraphic
 * 
 * Provides purposeful, meaningful technical vector architecture diagrams
 * for each of the 5 canonical practice categories:
 * 
 * 1. elearning: Branching decision pathways & telemetry conduits with live data packet flow
 * 2. software: Cloud architecture & API mesh with bidirectional API packet transmission
 * 3. multimedia: 3D CAD/WebGL isometric structure with harmonized brand colors, laser scanline, and visualizer wave
 * 4. digital-marketing / marketing: Growth trajectory curve with active 360-degree radar scanner & conversion ripple
 * 5. qa-testing / qa: Security shield with laser inspection beam, verified test pulses, and governance gates
 */
export const PracticeCapabilityGraphic: React.FC<PracticeCapabilityGraphicProps> = ({
  departmentId
}) => {
  // 1. ELEARNING & LXD ARCHITECTURE GRAPHIC
  if (departmentId === 'elearning') {
    return (
      <div className="practice-graphic-wrap" style={{ position: 'relative', width: '100%', height: '100%', minHeight: '280px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 460 280" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', maxHeight: '320px' }}>
          <defs>
            <linearGradient id="lxdStreamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3E8F2A" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#00d2d4" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.9" />
            </linearGradient>
            
            <linearGradient id="lxdNodeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#001c40" />
              <stop offset="100%" stopColor="#000e26" />
            </linearGradient>

            <filter id="elearnGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Clean Structural Blueprint Grid */}
          <g opacity="0.14">
            <line x1="30" y1="55" x2="430" y2="55" stroke="#00d2d4" strokeWidth="0.8" strokeDasharray="3 6" />
            <line x1="30" y1="135" x2="430" y2="135" stroke="#3E8F2A" strokeWidth="0.8" strokeDasharray="3 6" />
            <line x1="30" y1="215" x2="430" y2="215" stroke="#00d2d4" strokeWidth="0.8" strokeDasharray="3 6" />
          </g>

          {/* Meaningful Data Flow Conduits */}
          {/* Top Branch: Decision Path */}
          <path
            id="elearnTopPath"
            d="M 75 135 C 130 55, 175 55, 230 55 C 285 55, 330 55, 385 135"
            stroke="url(#lxdStreamGrad)"
            strokeWidth="2.2"
            strokeDasharray="6 6"
            className="anim-dash-stream"
          />
          {/* Central Direct Spine */}
          <path
            id="elearnMidPath"
            d="M 75 135 L 385 135"
            stroke="rgba(0, 210, 212, 0.45)"
            strokeWidth="2"
            strokeDasharray="4 4"
            className="anim-dash-stream"
          />
          {/* Bottom Branch: Telemetry Pipeline */}
          <path
            id="elearnBottomPath"
            d="M 75 135 C 130 215, 175 215, 230 215 C 285 215, 330 215, 385 135"
            stroke="rgba(62, 143, 42, 0.85)"
            strokeWidth="2.2"
            strokeDasharray="6 6"
            className="anim-dash-stream"
          />

          {/* Meaningful Moving Data Packets (Active learning progression telemetry) */}
          <circle r="4" fill="#00d2d4" filter="url(#elearnGlow)">
            <animateMotion
              path="M 75 135 C 130 55, 175 55, 230 55 C 285 55, 330 55, 385 135"
              dur="3s"
              repeatCount="indefinite"
            />
          </circle>
          <circle r="3.5" fill="#38bdf8" filter="url(#elearnGlow)">
            <animateMotion
              path="M 75 135 L 385 135"
              dur="2.2s"
              repeatCount="indefinite"
            />
          </circle>
          <circle r="4" fill="#67C84A" filter="url(#elearnGlow)">
            <animateMotion
              path="M 75 135 C 130 215, 175 215, 230 215 C 285 215, 330 215, 385 135"
              dur="3.4s"
              repeatCount="indefinite"
            />
          </circle>

          {/* NODE 01: LXD Pedagogy Ingestion */}
          <g transform="translate(75, 135)">
            <circle r="34" fill="none" stroke="rgba(62, 143, 42, 0.3)" strokeWidth="1" className="pulse-glow-node" />
            <circle r="28" fill="url(#lxdNodeGrad)" stroke="#3E8F2A" strokeWidth="2" filter="url(#elearnGlow)" />
            <circle r="8" fill="#3E8F2A" className="pulse-glow-node" />
            <circle r="3" fill="#ffffff" />
            
            <g transform="translate(0, 48)">
              <rect x="-62" y="-12" width="124" height="32" rx="6" fill="rgba(0, 14, 38, 0.95)" stroke="rgba(62, 143, 42, 0.6)" strokeWidth="1" />
              <text x="0" y="2" fill="#ffffff" fontSize="10" fontWeight="700" textAnchor="middle">LXD Pedagogy</text>
              <text x="0" y="14" fill="#67C84A" fontSize="8" fontWeight="600" textAnchor="middle">Bloom's Taxonomy</text>
            </g>
          </g>

          {/* NODE 02: Branching Simulation Engine */}
          <g transform="translate(230, 55)">
            <rect x="-82" y="-22" width="164" height="44" rx="8" fill="url(#lxdNodeGrad)" stroke="#00d2d4" strokeWidth="1.8" filter="url(#elearnGlow)" />
            <circle cx="-68" cy="0" r="4.5" fill="#00d2d4" className="pulse-glow-node" />
            <text x="6" y="-3" fill="#ffffff" fontSize="11" fontWeight="800" textAnchor="middle">Branching Simulation</text>
            <text x="6" y="13" fill="#00d2d4" fontSize="9" fontWeight="700" textAnchor="middle">Decision Trees · HTML5</text>
          </g>

          {/* Central Standards Verification Pill */}
          <g transform="translate(230, 135)">
            <rect x="-65" y="-14" width="130" height="28" rx="14" fill="rgba(0, 18, 48, 0.95)" stroke="rgba(0, 210, 212, 0.7)" strokeWidth="1.2" />
            <text x="0" y="5" fill="#ffffff" fontSize="9" fontWeight="800" textAnchor="middle">WCAG, ADA & 508</text>
          </g>

          {/* NODE 03: SCORM & xAPI Telemetry */}
          <g transform="translate(230, 215)">
            <rect x="-82" y="-22" width="164" height="44" rx="8" fill="url(#lxdNodeGrad)" stroke="#3E8F2A" strokeWidth="1.8" filter="url(#elearnGlow)" />
            <circle cx="-68" cy="0" r="4.5" fill="#3E8F2A" className="pulse-glow-node" />
            <text x="6" y="-3" fill="#ffffff" fontSize="11" fontWeight="800" textAnchor="middle">SCORM & xAPI</text>
            <text x="6" y="13" fill="#67C84A" fontSize="9" fontWeight="700" textAnchor="middle">Granular Telemetry</text>
          </g>

          {/* NODE 04: Enterprise LMS Delivery */}
          <g transform="translate(385, 135)">
            <circle r="34" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" className="pulse-glow-node" />
            <circle r="28" fill="url(#lxdNodeGrad)" stroke="#00d2d4" strokeWidth="2.2" filter="url(#elearnGlow)" />
            <circle r="7" fill="#00d2d4" className="pulse-glow-node" />
            <circle r="3" fill="#ffffff" />
            
            <g transform="translate(0, 48)">
              <rect x="-62" y="-12" width="124" height="32" rx="6" fill="rgba(0, 14, 38, 0.95)" stroke="rgba(0, 210, 212, 0.6)" strokeWidth="1" />
              <text x="0" y="2" fill="#ffffff" fontSize="10" fontWeight="700" textAnchor="middle">Enterprise LMS</text>
              <text x="0" y="14" fill="#00d2d4" fontSize="8" fontWeight="600" textAnchor="middle">Zero-Defect Launch</text>
            </g>
          </g>
        </svg>
      </div>
    );
  }

  // 2. SOFTWARE ENGINEERING GRAPHIC
  if (departmentId === 'software') {
    return (
      <div className="practice-graphic-wrap" style={{ position: 'relative', width: '100%', height: '100%', minHeight: '280px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 460 280" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', maxHeight: '320px' }}>
          <defs>
            <linearGradient id="softGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0066cc" />
              <stop offset="50%" stopColor="#00d2d4" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
            <linearGradient id="softBoxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00183c" />
              <stop offset="100%" stopColor="#000e24" />
            </linearGradient>
            <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Active Data Conduits (Streaming dashed lines) */}
          <line x1="72" y1="70" x2="190" y2="119" stroke="url(#softGrad)" strokeWidth="2" strokeDasharray="5 5" className="anim-dash-stream" />
          <line x1="72" y1="210" x2="190" y2="161" stroke="url(#softGrad)" strokeWidth="2" strokeDasharray="5 5" className="anim-dash-stream" />
          <line x1="388" y1="70" x2="270" y2="119" stroke="url(#softGrad)" strokeWidth="2" strokeDasharray="5 5" className="anim-dash-stream" />
          <line x1="388" y1="210" x2="270" y2="161" stroke="url(#softGrad)" strokeWidth="2" strokeDasharray="5 5" className="anim-dash-stream" />

          {/* Live API Data Packet Streams (Moving along conduits to/from the API Gateway) */}
          <circle r="3.5" fill="#38bdf8" filter="url(#softGlow)">
            <animateMotion path="M 72 70 L 190 119" dur="2.1s" repeatCount="indefinite" />
          </circle>
          <circle r="3.5" fill="#00d2d4" filter="url(#softGlow)">
            <animateMotion path="M 190 161 L 72 210" dur="2.6s" repeatCount="indefinite" />
          </circle>
          <circle r="3.5" fill="#38bdf8" filter="url(#softGlow)">
            <animateMotion path="M 388 70 L 270 119" dur="2.3s" repeatCount="indefinite" />
          </circle>
          <circle r="3.5" fill="#00d2d4" filter="url(#softGlow)">
            <animateMotion path="M 270 161 L 388 210" dur="2.5s" repeatCount="indefinite" />
          </circle>

          {/* Central Cloud/API Gateway Hub */}
          <g transform="translate(230, 140)">
            <polygon
              points="0,-48 44,-24 44,24 0,48 -44,24 -44,-24"
              fill="none"
              stroke="rgba(0, 210, 212, 0.4)"
              strokeWidth="1"
              className="pulse-glow-node"
            />
            <polygon
              points="0,-42 38,-21 38,21 0,42 -38,21 -38,-21"
              fill="#001438"
              stroke="#00d2d4"
              strokeWidth="2"
              filter="url(#softGlow)"
            />
            <text x="0" y="-4" fill="#ffffff" fontSize="10" fontWeight="800" textAnchor="middle">API & CLOUD</text>
            <text x="0" y="10" fill="#00d2d4" fontSize="9" fontWeight="700" textAnchor="middle">GATEWAY</text>
          </g>

          {/* Satellite Box 1: Custom Web & SaaS */}
          <g transform="translate(72, 70)">
            <rect x="-62" y="-22" width="124" height="44" rx="8" fill="url(#softBoxGrad)" stroke="#38bdf8" strokeWidth="1.6" />
            <text x="0" y="-3" fill="#ffffff" fontSize="10.5" fontWeight="800" textAnchor="middle">React & Node.js</text>
            <text x="0" y="12" fill="rgba(255, 255, 255, 0.85)" fontSize="9" fontWeight="600" textAnchor="middle">Custom Web Apps</text>
          </g>

          {/* Satellite Box 2: SSO & HR System */}
          <g transform="translate(72, 210)">
            <rect x="-62" y="-22" width="124" height="44" rx="8" fill="url(#softBoxGrad)" stroke="rgba(0, 210, 212, 0.85)" strokeWidth="1.6" />
            <text x="0" y="-3" fill="#ffffff" fontSize="10.5" fontWeight="800" textAnchor="middle">SAML & OAuth 2.0</text>
            <text x="0" y="12" fill="rgba(255, 255, 255, 0.85)" fontSize="9" fontWeight="600" textAnchor="middle">HR Systems & SSO</text>
          </g>

          {/* Satellite Box 3: AWS Cloud Infra */}
          <g transform="translate(388, 70)">
            <rect x="-62" y="-22" width="124" height="44" rx="8" fill="url(#softBoxGrad)" stroke="#38bdf8" strokeWidth="1.6" />
            <text x="0" y="-3" fill="#ffffff" fontSize="10.5" fontWeight="800" textAnchor="middle">AWS Multi-Region</text>
            <text x="0" y="12" fill="rgba(255, 255, 255, 0.85)" fontSize="9" fontWeight="600" textAnchor="middle">CI/CD Automation</text>
          </g>

          {/* Satellite Box 4: Governed AI RAG */}
          <g transform="translate(388, 210)">
            <rect x="-62" y="-22" width="124" height="44" rx="8" fill="url(#softBoxGrad)" stroke="#00d2d4" strokeWidth="1.6" />
            <text x="0" y="-3" fill="#00d2d4" fontSize="10.5" fontWeight="800" textAnchor="middle">AI & RAG Engines</text>
            <text x="0" y="12" fill="rgba(255, 255, 255, 0.85)" fontSize="9" fontWeight="600" textAnchor="middle">Knowledge Systems</text>
          </g>
        </svg>
      </div>
    );
  }

  // 3. MULTIMEDIA GRAPHIC (Harmonized Brand Colors: Cyan, Green, Sky Blue)
  if (departmentId === 'multimedia') {
    return (
      <div className="practice-graphic-wrap" style={{ position: 'relative', width: '100%', height: '100%', minHeight: '280px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 460 280" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', maxHeight: '320px' }}>
          <defs>
            <linearGradient id="multiBoxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#001838" />
              <stop offset="100%" stopColor="#000d22" />
            </linearGradient>
            <filter id="multiGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Connecting Structural Conduits with flowing pulses */}
          <line x1="126" y1="75" x2="186" y2="106" stroke="rgba(73, 164, 41, 0.6)" strokeWidth="1.5" strokeDasharray="4 4" className="anim-dash-stream" />
          <line x1="334" y1="75" x2="274" y2="106" stroke="rgba(0, 210, 212, 0.6)" strokeWidth="1.5" strokeDasharray="4 4" className="anim-dash-stream" />
          
          <circle r="3" fill="#67C84A" filter="url(#multiGlow)">
            <animateMotion path="M 126 75 L 186 106" dur="2.4s" repeatCount="indefinite" />
          </circle>
          <circle r="3" fill="#00d2d4" filter="url(#multiGlow)">
            <animateMotion path="M 334 75 L 274 106" dur="2.4s" repeatCount="indefinite" />
          </circle>

          {/* 3D Isometric Viewport Wireframe with smooth floating levitation */}
          <g className="anim-iso-float" transform="translate(230, 130)">
            {/* Isometric 3D Cube Structure */}
            {/* Top Face */}
            <polygon points="0,-48 44,-24 0,0 -44,-24" fill="rgba(0, 210, 212, 0.16)" stroke="#00d2d4" strokeWidth="1.8" />
            {/* Left Face */}
            <polygon points="-44,-24 0,0 0,48 -44,24" fill="rgba(73, 164, 41, 0.16)" stroke="#49A429" strokeWidth="1.8" />
            {/* Right Face */}
            <polygon points="0,0 44,-24 44,24 0,48" fill="rgba(56, 189, 248, 0.16)" stroke="#38bdf8" strokeWidth="1.8" />

            {/* Laser Render Plane / Scanline traversing the 3D model */}
            <line x1="-36" y1="0" x2="36" y2="0" stroke="#00d2d4" strokeWidth="1.5" opacity="0.85" filter="url(#multiGlow)">
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0 -38; 0 38; 0 -38"
                dur="3.2s"
                repeatCount="indefinite"
              />
            </line>

            {/* Connecting Component Callouts */}
            <line x1="0" y1="-48" x2="0" y2="-70" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="2 3" />
            <circle cx="0" cy="-70" r="3.5" fill="#ffffff" filter="url(#multiGlow)" />
            <text x="0" y="-78" fill="#ffffff" fontSize="9.5" fontWeight="800" textAnchor="middle">CAD Decimation</text>

            <line x1="44" y1="24" x2="78" y2="44" stroke="#00d2d4" strokeWidth="1.5" strokeDasharray="2 3" />
            <circle cx="78" cy="44" r="3.5" fill="#00d2d4" filter="url(#multiGlow)" className="pulse-glow-node" />
            <text x="82" y="58" fill="#00d2d4" fontSize="9.5" fontWeight="800" textAnchor="middle">WebGL Engine</text>

            <line x1="-44" y1="24" x2="-78" y2="44" stroke="#49A429" strokeWidth="1.5" strokeDasharray="2 3" />
            <circle cx="-78" cy="44" r="3.5" fill="#49A429" filter="url(#multiGlow)" className="pulse-glow-node" />
            <text x="-82" y="58" fill="#67C84A" fontSize="9.5" fontWeight="800" textAnchor="middle">Motion Design</text>
          </g>

          {/* Left Feature: Industrial 3D Assembly */}
          <g transform="translate(68, 75)">
            <rect x="-58" y="-22" width="116" height="44" rx="8" fill="url(#multiBoxGrad)" stroke="rgba(73, 164, 41, 0.85)" strokeWidth="1.5" />
            <text x="0" y="-3" fill="#ffffff" fontSize="10.5" fontWeight="800" textAnchor="middle">Industrial 3D</text>
            <text x="0" y="12" fill="rgba(255, 255, 255, 0.85)" fontSize="9" fontWeight="600" textAnchor="middle">Machinery Animation</text>
          </g>

          {/* Right Feature: UI/UX Studio */}
          <g transform="translate(392, 75)">
            <rect x="-58" y="-22" width="116" height="44" rx="8" fill="url(#multiBoxGrad)" stroke="rgba(0, 210, 212, 0.85)" strokeWidth="1.5" />
            <text x="0" y="-3" fill="#ffffff" fontSize="10.5" fontWeight="800" textAnchor="middle">Design Systems</text>
            <text x="0" y="12" fill="rgba(255, 255, 255, 0.85)" fontSize="9" fontWeight="600" textAnchor="middle">Figma & UX Studio</text>
          </g>

          {/* Bottom Banner */}
          <g transform="translate(230, 245)">
            <rect x="-140" y="-14" width="280" height="28" rx="14" fill="rgba(0, 210, 212, 0.12)" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1.2" />
            <text x="0" y="5" fill="#ffffff" fontSize="9.5" fontWeight="700" textAnchor="middle">Photorealistic Interactive Simulation & Video</text>
          </g>
        </svg>
      </div>
    );
  }

  // 4. DIGITAL GROWTH STRATEGY GRAPHIC
  if (departmentId === 'marketing' || departmentId === 'digital-marketing') {
    return (
      <div className="practice-graphic-wrap" style={{ position: 'relative', width: '100%', height: '100%', minHeight: '280px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 460 280" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', maxHeight: '320px' }}>
          <defs>
            <linearGradient id="growthGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(73, 164, 41, 0.2)" />
              <stop offset="50%" stopColor="#49A429" />
              <stop offset="100%" stopColor="#00d2d4" />
            </linearGradient>
            <filter id="growthGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Radar Scanner Domain Center at (115, 140) */}
          <g transform="translate(115, 140)">
            <circle r="72" fill="none" stroke="rgba(73, 164, 41, 0.25)" strokeWidth="1" />
            <circle r="48" fill="none" stroke="rgba(73, 164, 41, 0.35)" strokeWidth="1" strokeDasharray="3 3" />
            <circle r="24" fill="none" stroke="rgba(0, 210, 212, 0.5)" strokeWidth="1" />

            {/* Rotating Radar Sweep Beam */}
            <g className="anim-radar-sweep">
              <line x1="0" y1="0" x2="70" y2="0" stroke="url(#growthGrad)" strokeWidth="2" filter="url(#growthGlow)" />
              <polygon points="0,0 68,-14 68,0" fill="rgba(0, 210, 212, 0.2)" />
            </g>

            <circle cx="0" cy="0" r="4.5" fill="#49A429" className="pulse-glow-node" />
            <text x="0" y="34" fill="#ffffff" fontSize="10" fontWeight="800" textAnchor="middle">AI Search (GEO)</text>
          </g>

          {/* Active Growth Trajectory Curve with Streaming Signal */}
          <path
            d="M 115 140 C 200 150, 240 100, 390 70"
            stroke="url(#growthGrad)"
            strokeWidth="3"
            strokeDasharray="8 4"
            className="anim-dash-stream"
            filter="url(#growthGlow)"
          />

          {/* Meaningful Moving Conversion Packet along the curve */}
          <circle r="4.5" fill="#00d2d4" filter="url(#growthGlow)">
            <animateMotion
              path="M 115 140 C 200 150, 240 100, 390 70"
              dur="2.5s"
              repeatCount="indefinite"
            />
          </circle>

          {/* Area Fill Under Curve */}
          <path
            d="M 115 140 C 200 150, 240 100, 390 70 L 390 200 L 115 200 Z"
            fill="url(#growthGrad)"
            opacity="0.14"
          />

          {/* Target Conversion Milestone with Expanding Ping Ripple */}
          <g transform="translate(390, 70)">
            <circle r="22" fill="none" stroke="#00d2d4" strokeWidth="1" className="anim-ping-ripple" />
            <circle r="14" fill="none" stroke="#00d2d4" strokeWidth="1.5" />
            <circle r="5" fill="#00d2d4" filter="url(#growthGlow)" className="pulse-glow-node" />
            <text x="0" y="-16" fill="#00d2d4" fontSize="10.5" fontWeight="800" textAnchor="middle">High Conversion</text>
            <text x="0" y="28" fill="#ffffff" fontSize="9.5" fontWeight="700" textAnchor="middle">B2B/B2C Pipeline</text>
          </g>

          {/* Floating Performance Indicator Badges */}
          <g transform="translate(265, 110)">
            <rect x="-48" y="-14" width="96" height="28" rx="7" fill="#001830" stroke="#49A429" strokeWidth="1.5" />
            <text x="0" y="5" fill="#67C84A" fontSize="9.5" fontWeight="800" textAnchor="middle">SEO Graph</text>
          </g>

          <g transform="translate(265, 160)">
            <rect x="-56" y="-14" width="112" height="28" rx="7" fill="#001830" stroke="rgba(0, 210, 212, 0.5)" strokeWidth="1.5" />
            <text x="0" y="5" fill="#ffffff" fontSize="9.5" fontWeight="700" textAnchor="middle">CRO Funnel Audits</text>
          </g>

          {/* Bottom Banner */}
          <g transform="translate(230, 245)">
            <rect x="-140" y="-14" width="280" height="28" rx="14" fill="rgba(73, 164, 41, 0.18)" stroke="rgba(73, 164, 41, 0.5)" strokeWidth="1.2" />
            <text x="0" y="5" fill="#ffffff" fontSize="9.5" fontWeight="700" textAnchor="middle">Technical Search Architecture & Growth Strategy</text>
          </g>
        </svg>
      </div>
    );
  }

  // 5. QUALITY ASSURANCE & GOVERNANCE GRAPHIC
  return (
    <div className="practice-graphic-wrap" style={{ position: 'relative', width: '100%', height: '100%', minHeight: '280px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 460 280" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', maxHeight: '320px' }}>
        <defs>
          <linearGradient id="qaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#49A429" />
            <stop offset="50%" stopColor="#00d2d4" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
          <linearGradient id="qaBoxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#001838" />
            <stop offset="100%" stopColor="#000d22" />
          </linearGradient>
          <filter id="qaGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Verification Satellite Lines with Streaming Dashes */}
        <line x1="130" y1="80" x2="188" y2="105" stroke="rgba(0, 210, 212, 0.7)" strokeWidth="1.5" strokeDasharray="3 3" className="anim-dash-stream" />
        <line x1="130" y1="185" x2="188" y2="145" stroke="rgba(73, 164, 41, 0.7)" strokeWidth="1.5" strokeDasharray="3 3" className="anim-dash-stream" />
        <line x1="330" y1="80" x2="272" y2="105" stroke="rgba(0, 210, 212, 0.7)" strokeWidth="1.5" strokeDasharray="3 3" className="anim-dash-stream" />
        <line x1="330" y1="185" x2="272" y2="145" stroke="rgba(73, 164, 41, 0.7)" strokeWidth="1.5" strokeDasharray="3 3" className="anim-dash-stream" />

        {/* Real-Time Verification Flow Packets traveling into the Shield inspection gate */}
        <circle r="3" fill="#00d2d4" filter="url(#qaGlow)">
          <animateMotion path="M 130 80 L 188 105" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle r="3" fill="#67C84A" filter="url(#qaGlow)">
          <animateMotion path="M 130 185 L 188 145" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <circle r="3" fill="#00d2d4" filter="url(#qaGlow)">
          <animateMotion path="M 330 80 L 272 105" dur="2.2s" repeatCount="indefinite" />
        </circle>
        <circle r="3" fill="#67C84A" filter="url(#qaGlow)">
          <animateMotion path="M 330 185 L 272 145" dur="2.6s" repeatCount="indefinite" />
        </circle>

        {/* Central Shield Hologram */}
        <g transform="translate(230, 125)">
          {/* Shield Aura Pulse */}
          <path
            d="M 0 -49 L 46 -24 L 46 17 C 46 42, 0 60, 0 60 C 0 60, -46 42, -46 17 L -46 -24 Z"
            fill="none"
            stroke="rgba(0, 210, 212, 0.3)"
            strokeWidth="1"
            className="pulse-glow-node"
          />

          {/* Shield Outline */}
          <path
            d="M 0 -45 L 42 -22 L 42 15 C 42 38, 0 55, 0 55 C 0 55, -42 38, -42 15 L -42 -22 Z"
            fill="rgba(0, 20, 50, 0.85)"
            stroke="url(#qaGrad)"
            strokeWidth="2.5"
            filter="url(#qaGlow)"
          />

          {/* Security Laser Scan Line moving across Shield */}
          <line x1="-34" y1="0" x2="34" y2="0" stroke="#00d2d4" strokeWidth="2" filter="url(#qaGlow)">
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 -32; 0 35; 0 -32"
              dur="2.6s"
              repeatCount="indefinite"
            />
          </line>

          {/* Checkmark inside Shield */}
          <path
            d="M -16 2 L -5 14 L 18 -10"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <text x="0" y="76" fill="#ffffff" fontSize="11" fontWeight="800" textAnchor="middle" fontFamily="var(--font-heading)">Quality Governance</text>
        </g>

        {/* Left Verification Satellite 1: Automated CI/CD Regression */}
        <g transform="translate(70, 80)">
          <rect x="-60" y="-22" width="120" height="44" rx="8" fill="url(#qaBoxGrad)" stroke="#00d2d4" strokeWidth="1.5" />
          <text x="0" y="-3" fill="#00d2d4" fontSize="10.5" fontWeight="800" textAnchor="middle">Automated Testing</text>
          <text x="0" y="12" fill="rgba(255, 255, 255, 0.85)" fontSize="9" fontWeight="600" textAnchor="middle">CI/CD Automation</text>
        </g>

        {/* Left Verification Satellite 2: Accessibility VPAT */}
        <g transform="translate(70, 185)">
          <rect x="-60" y="-22" width="120" height="44" rx="8" fill="url(#qaBoxGrad)" stroke="#49A429" strokeWidth="1.5" />
          <text x="0" y="-3" fill="#67C84A" fontSize="8.8" fontWeight="900" textAnchor="middle">WCAG, ADA & 508</text>
          <text x="0" y="12" fill="rgba(255, 255, 255, 0.85)" fontSize="9" fontWeight="600" textAnchor="middle">Screen Reader/VPAT</text>
        </g>

        {/* Right Verification Satellite 1: Cross-Browser & Device Matrix */}
        <g transform="translate(390, 80)">
          <rect x="-60" y="-22" width="120" height="44" rx="8" fill="url(#qaBoxGrad)" stroke="#00d2d4" strokeWidth="1.5" />
          <text x="0" y="-3" fill="#ffffff" fontSize="10.5" fontWeight="800" textAnchor="middle">Cross-Browser</text>
          <text x="0" y="12" fill="rgba(255, 255, 255, 0.85)" fontSize="9" fontWeight="600" textAnchor="middle">Multi-Device Matrix</text>
        </g>

        {/* Right Verification Satellite 2: Security & Governance */}
        <g transform="translate(390, 185)">
          <rect x="-60" y="-22" width="120" height="44" rx="8" fill="url(#qaBoxGrad)" stroke="#49A429" strokeWidth="1.5" />
          <text x="0" y="-3" fill="#ffffff" fontSize="10.5" fontWeight="800" textAnchor="middle">Data Protection</text>
          <text x="0" y="12" fill="rgba(255, 255, 255, 0.85)" fontSize="9" fontWeight="600" textAnchor="middle">Zero Data Leaks</text>
        </g>

        {/* Bottom Banner */}
        <g transform="translate(230, 245)">
          <rect x="-140" y="-14" width="280" height="28" rx="14" fill="rgba(73, 164, 41, 0.18)" stroke="rgba(73, 164, 41, 0.5)" strokeWidth="1.2" />
          <text x="0" y="5" fill="#ffffff" fontSize="9.5" fontWeight="700" textAnchor="middle">100% Quality Assurance & Governance Gates</text>
        </g>
      </svg>
    </div>
  );
};
