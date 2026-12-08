import React, { useEffect, useState } from 'react';

interface BrandCapabilityFlowGraphicProps {
  activeDepartmentIndex: number;
  onSelectDepartment?: (index: number) => void;
  accentColor: string;
}

/**
 * BrandCapabilityFlowGraphic — Phase 2W HexaLearn Brand Color Re-alignment Edition
 * 
 * Re-art-directs the existing approved wave + radial hub geometry:
 * - Dominant Primary Brand Blue: #174092
 * - Secondary Brand Green Accent: #49A429
 * - Restrained Deep Navy Surface: #00122e / #000c22
 * - Replaces generic AI cyan glow with authoritative HexaLearn Blue/Green brand hierarchy.
 */
export const BrandCapabilityFlowGraphic: React.FC<BrandCapabilityFlowGraphicProps> = ({
  activeDepartmentIndex,
  onSelectDepartment,
  accentColor
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Top continuous horizontal wave nodes
  const topJourneySteps = [
    {
      id: 'learning',
      tag: 'LEARNING',
      title: 'eLearning & Digital Learning',
      desc: 'Custom instructional experiences & immersive learning paths.',
      x: 100,
      y: 70,
      index: 0
    },
    {
      id: 'technology',
      tag: 'TECHNOLOGY',
      title: 'Software & Web Apps',
      desc: 'Scalable cloud architectures, APIs & application engineering.',
      x: 320,
      y: 42,
      index: 1
    },
    {
      id: 'platforms',
      tag: 'PLATFORMS',
      title: 'Moodle LMS & EdTech Platforms',
      desc: 'Enterprise Moodle LMS deployments, authoring suites & migration tools.',
      x: 540,
      y: 78,
      index: 2
    },
    {
      id: 'intelligence',
      tag: 'INTELLIGENCE',
      title: 'Applied Enterprise AI',
      desc: 'Pragmatic AI, RAG assistants & human-in-the-loop governance.',
      x: 760,
      y: 42,
      index: 3
    },
    {
      id: 'possibility',
      tag: 'TRANSFORMATION',
      title: 'Strategic Partnership',
      desc: 'Dedicated enterprise pods, flexible IP & SLA guarantees.',
      x: 980,
      y: 65,
      index: 4
    }
  ];

  // Bottom semi-circular radial endpoints (5 core HexaLearn departments)
  const bottomRadialEndpoints = [
    { name: 'eLearning & LXD', code: '01', x: 210, y: 520, index: 0, tag: 'INSTRUCTIONAL DESIGN' },
    { name: 'Software Engineering', code: '02', x: 375, y: 550, index: 1, tag: 'CLOUD & EDTECH' },
    { name: 'Multimedia & 3D', code: '03', x: 540, y: 560, index: 2, tag: 'RICH MEDIA & SIM' },
    { name: 'QA & Compliance', code: '04', x: 705, y: 550, index: 3, tag: 'ISO 9001/27001' },
    { name: 'Governed AI', code: '05', x: 870, y: 520, index: 4, tag: 'RAG & SECURE AI' }
  ];

  const centerX = 540;
  const centerY = 370;

  return (
    <div 
      className="brand-capability-flow-graphic" 
      style={{ 
        position: 'relative', 
        width: '100%', 
        margin: '0 auto 2.5rem',
        padding: '0.5rem 0',
        overflow: 'hidden'
      }}
    >
      {/* Brand Ambient Radial Backing (#174092 Blue aura) */}
      <div 
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '700px',
          height: '350px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(23, 64, 146, 0.16) 0%, rgba(73, 164, 41, 0.05) 50%, transparent 80%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
          zIndex: 0
        }} 
      />

      <svg
        viewBox="0 0 1080 580"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          position: 'relative',
          zIndex: 1,
          maxWidth: '100%'
        }}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* HexaLearn Blue Ambient Glow Filter */}
          <filter id="brandRefGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Smooth Traveling Gradient for Top Wave (HexaLearn Blue #174092 to Green #49A429) */}
          <linearGradient id="brandWaveLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#174092" stopOpacity="0.85" />
            <stop offset="35%" stopColor="#255bc2" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#49A429" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#174092" stopOpacity="0.8" />
          </linearGradient>

          {/* Core Central Gradient (HexaLearn Deep Navy + Blue) */}
          <radialGradient id="brandCenterCoreGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#174092" />
            <stop offset="75%" stopColor="#00122e" />
            <stop offset="100%" stopColor="rgba(73, 164, 41, 0.4)" />
          </radialGradient>
        </defs>

        {/* ========================================================================= */}
        {/* TOP SECTION: Organic Flowing Wave Line with 5 Strategic Journey Nodes     */}
        {/* ========================================================================= */}

        {/* Continuous Organic Undulating Sine Curve */}
        <path
          d="M 20 80 C 180 30, 220 90, 360 45 C 500 5, 540 85, 680 40 C 820 -5, 880 75, 1060 25"
          stroke="url(#brandWaveLineGrad)"
          strokeWidth="1.4"
          style={{
            strokeDasharray: isVisible ? 'none' : '1200',
            strokeDashoffset: isVisible ? 0 : 1200,
            transition: 'stroke-dashoffset 1.8s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        />

        {/* Secondary Harmonic Wave Trace (0.6px Subtle HexaLearn Blue) */}
        <path
          d="M 20 84 C 180 34, 220 94, 360 49 C 500 9, 540 89, 680 44 C 820 -1, 880 79, 1060 29"
          stroke="rgba(23, 64, 146, 0.25)"
          strokeWidth="0.8"
          strokeDasharray="4 6"
        />

        {/* 5 Top Journey Waypoint Nodes */}
        {topJourneySteps.map((node) => {
          const isSelected = activeDepartmentIndex === node.index;
          return (
            <g 
              key={node.id} 
              onClick={() => onSelectDepartment && onSelectDepartment(node.index)}
              style={{ cursor: 'pointer' }}
            >
              {/* Outer Pulse Ring if Selected (Green Accent) */}
              {isSelected && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="18"
                  fill="none"
                  stroke="#49A429"
                  strokeWidth="1.2"
                  opacity="0.6"
                  filter="url(#brandRefGlow)"
                />
              )}

              {/* Node Outer Ring */}
              <circle
                cx={node.x}
                cy={node.y}
                r={isSelected ? "9" : "6.5"}
                fill={isSelected ? "#174092" : "#00122e"}
                stroke={isSelected ? "#49A429" : "#174092"}
                strokeWidth={isSelected ? "2" : "1.2"}
              />

              {/* Node Core */}
              <circle
                cx={node.x}
                cy={node.y}
                r={isSelected ? "4" : "2.5"}
                fill={isSelected ? "#49A429" : "#ffffff"}
              />

              {/* Category Pill Tag */}
              <rect
                x={node.x - 42}
                y={node.y + 14}
                width="84"
                height="17"
                rx="8.5"
                fill={isSelected ? "rgba(23, 64, 146, 0.95)" : "rgba(0, 18, 46, 0.85)"}
                stroke={isSelected ? "#49A429" : "rgba(23, 64, 146, 0.4)"}
                strokeWidth="1"
              />
              <text
                x={node.x}
                y={node.y + 26}
                textAnchor="middle"
                fill={isSelected ? "#ffffff" : "rgba(255, 255, 255, 0.75)"}
                fontSize="8"
                fontWeight="800"
                letterSpacing="0.08em"
              >
                {node.tag}
              </text>
            </g>
          );
        })}

        {/* ========================================================================= */}
        {/* MIDDLE SECTION: Synchronized Conduits Connecting Wave to Central Core     */}
        {/* ========================================================================= */}

        {/* Precision Ray Conduits from Wave Nodes to Central Core */}
        {topJourneySteps.map((node, i) => (
          <path
            key={`conduit-${i}`}
            d={`M ${node.x} ${node.y + 35} Q ${node.x * 0.7 + centerX * 0.3} ${(node.y + centerY) / 2}, ${centerX} ${centerY - 45}`}
            stroke={activeDepartmentIndex === i ? "rgba(73, 164, 41, 0.5)" : "rgba(23, 64, 146, 0.2)"}
            strokeWidth={activeDepartmentIndex === i ? "1.2" : "0.75"}
            fill="none"
            strokeDasharray={activeDepartmentIndex === i ? "none" : "3 4"}
          />
        ))}

        {/* ========================================================================= */}
        {/* CENTRAL ARCHITECTURAL CORE: HEXALEARN ENTERPRISE CAPABILITY SYNTHESIS     */}
        {/* ========================================================================= */}

        {/* Outer Halo Orbital */}
        <circle
          cx={centerX}
          cy={centerY}
          r="82"
          fill="none"
          stroke="rgba(23, 64, 146, 0.35)"
          strokeWidth="0.8"
          strokeDasharray="6 8"
        />

        <circle
          cx={centerX}
          cy={centerY}
          r="68"
          fill="none"
          stroke="rgba(73, 164, 41, 0.35)"
          strokeWidth="1"
        />

        {/* Central Core Body */}
        <circle
          cx={centerX}
          cy={centerY}
          r="54"
          fill="url(#brandCenterCoreGrad)"
          stroke="#174092"
          strokeWidth="1.5"
          filter="url(#brandRefGlow)"
        />

        {/* Central Core Brand Micro-Badge */}
        <text
          x={centerX}
          y={centerY - 16}
          textAnchor="middle"
          fill="#49A429"
          fontSize="7.5"
          fontWeight="800"
          letterSpacing="0.12em"
        >
          HEXALEARN
        </text>

        <text
          x={centerX}
          y={centerY}
          textAnchor="middle"
          fill="#ffffff"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="var(--font-heading)"
        >
          CAPABILITY
        </text>

        <text
          x={centerX}
          y={centerY + 14}
          textAnchor="middle"
          fill="#ffffff"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="var(--font-heading)"
        >
          ECOSYSTEM
        </text>

        <text
          x={centerX}
          y={centerY + 28}
          textAnchor="middle"
          fill="rgba(255, 255, 255, 0.6)"
          fontSize="6.5"
          fontWeight="700"
          letterSpacing="0.05em"
        >
          5 PRACTICES · SYNCHRONIZED
        </text>

        {/* ========================================================================= */}
        {/* BOTTOM SECTION: 5 Semi-Circular Radial Spokes & Department Nodes          */}
        {/* ========================================================================= */}

        {/* Radial Connecting Spokes from Center Core to Bottom Endpoints */}
        {bottomRadialEndpoints.map((ep, idx) => {
          const isSelected = activeDepartmentIndex === ep.index;
          return (
            <g key={`spoke-${idx}`}>
              <line
                x1={centerX}
                y1={centerY + 54}
                x2={ep.x}
                y2={ep.y - 18}
                stroke={isSelected ? "#49A429" : "rgba(23, 64, 146, 0.4)"}
                strokeWidth={isSelected ? "1.6" : "0.9"}
                strokeDasharray={isSelected ? "none" : "4 5"}
              />

              {/* Endpoint Card Interactive Group */}
              <g 
                onClick={() => onSelectDepartment && onSelectDepartment(ep.index)}
                style={{ cursor: 'pointer' }}
              >
                {/* Node Anchor Circle */}
                <circle
                  cx={ep.x}
                  cy={ep.y - 18}
                  r={isSelected ? "6" : "4.5"}
                  fill={isSelected ? "#49A429" : "#00122e"}
                  stroke={isSelected ? "#ffffff" : "#174092"}
                  strokeWidth="1.5"
                />

                {/* Endpoint Badge Container */}
                <rect
                  x={ep.x - 72}
                  y={ep.y - 8}
                  width="144"
                  height="34"
                  rx="8"
                  fill={isSelected ? "#174092" : "rgba(0, 18, 46, 0.92)"}
                  stroke={isSelected ? "#49A429" : "rgba(23, 64, 146, 0.45)"}
                  strokeWidth={isSelected ? "1.5" : "1"}
                  filter={isSelected ? "url(#brandRefGlow)" : "none"}
                />

                {/* Number Index */}
                <text
                  x={ep.x - 56}
                  y={ep.y + 13}
                  fill={isSelected ? "#49A429" : "rgba(255, 255, 255, 0.5)"}
                  fontSize="8.5"
                  fontWeight="800"
                >
                  {ep.code}
                </text>

                {/* Department Name */}
                <text
                  x={ep.x - 38}
                  y={ep.y + 13}
                  fill="#ffffff"
                  fontSize="9.5"
                  fontWeight={isSelected ? "800" : "700"}
                >
                  {ep.name}
                </text>

                {/* Tagline micro */}
                <text
                  x={ep.x - 38}
                  y={ep.y + 22}
                  fill={isSelected ? "rgba(255, 255, 255, 0.85)" : "rgba(255, 255, 255, 0.5)"}
                  fontSize="6.5"
                  fontWeight="600"
                >
                  {ep.tag}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
