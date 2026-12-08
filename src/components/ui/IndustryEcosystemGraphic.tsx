import React, { useState, useEffect } from 'react';
import {
  Stethoscope,
  Landmark,
  Cpu,
  Factory,
  GraduationCap,
  ShoppingBag,
  RotateCcw,
  Layers,
  CheckCircle2,
  ShieldCheck,
  Activity,
  ArrowRight
} from 'lucide-react';

interface IndustryEcosystemGraphicProps {
  className?: string;
  onSelectIndustry?: (industrySlug: string) => void;
  compact?: boolean;
}

interface SectorPylon {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  code: string;
  color: string;
  glow: string;
  icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
  isoX: number;
  isoY: number;
  pylonHeight: number;
  specText: string;
  metricLabel: string;
  metricValue: string;
  compliance: string;
}

/**
 * IndustryEcosystemGraphic: A bespoke 3D Isometric Cybernetic Industry Nexus
 * Features:
 * - 3D Isometric tiered hexagonal cyber-grid with laser grid lines
 * - 6 Holographic Sector Pylons with vertical light beams & floating holographic sector crests
 * - Central HexaLearn Quantum Core with multi-tier energy refraction rings
 * - Real-time animated traveling data packets across isometric pathways
 * - Interactive hover & selection with live telemetry readout
 */
export const IndustryEcosystemGraphic: React.FC<IndustryEcosystemGraphicProps> = ({
  className = '',
  onSelectIndustry,
  compact = false
}) => {
  const [activeSector, setActiveSector] = useState<string>('healthcare');
  const [pulseTime, setPulseTime] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Smooth continuous requestAnimationFrame loop
  useEffect(() => {
    let animId: number;
    let lastTime: number | null = null;

    const loop = (time: number) => {
      if (!lastTime) lastTime = time;
      const delta = (time - lastTime) / 1000;
      if (!isPaused) {
        setPulseTime((prev) => prev + delta);
      }
      lastTime = time;
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPaused]);

  // Sector Pylons positioned on an Isometric Hexagonal Grid
  const sectors: SectorPylon[] = [
    {
      id: 'healthcare',
      slug: 'healthcare-life-sciences',
      name: 'Healthcare & Life Sciences',
      shortName: 'Healthcare',
      code: 'SEC-01',
      color: '#00d2d4',
      glow: 'rgba(0, 210, 212, 0.5)',
      icon: Stethoscope,
      isoX: 180,
      isoY: 130,
      pylonHeight: 65,
      specText: 'Branching Clinical Simulations & Medical SOPs',
      metricLabel: 'Clinical Accuracy',
      metricValue: '99.9%',
      compliance: 'FDA 21 CFR / HIPAA'
    },
    {
      id: 'bfsi',
      slug: 'bfsi',
      name: 'Banking, FinTech & Insurance',
      shortName: 'FinTech & BFSI',
      code: 'SEC-02',
      color: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.5)',
      icon: Landmark,
      isoX: 480,
      isoY: 90,
      pylonHeight: 75,
      specText: 'Core Banking LMS, Cryptographic Gates & AML',
      metricLabel: 'Data Isolation',
      metricValue: '100%',
      compliance: 'SOC 2 / ISO 27001'
    },
    {
      id: 'tech',
      slug: 'technology-software',
      name: 'Enterprise Tech & SaaS',
      shortName: 'Enterprise SaaS',
      code: 'SEC-03',
      color: '#67C84A',
      glow: 'rgba(103, 200, 74, 0.55)',
      icon: Cpu,
      isoX: 780,
      isoY: 140,
      pylonHeight: 70,
      specText: 'Cloud API Fabric, HR systems sync & Telemetry',
      metricLabel: 'API Sync Latency',
      metricValue: '<120ms',
      compliance: 'SSO & xAPI Standard'
    },
    {
      id: 'manufacturing',
      slug: 'automotive-manufacturing',
      name: 'Manufacturing & Automotive',
      shortName: 'Manufacturing',
      code: 'SEC-04',
      color: '#f59e0b',
      glow: 'rgba(245, 158, 11, 0.5)',
      icon: Factory,
      isoX: 750,
      isoY: 380,
      pylonHeight: 60,
      specText: '3D Mechanical Digital Twins & Shopfloor Safety',
      metricLabel: 'Fidelity Benchmark',
      metricValue: '60 FPS 3D',
      compliance: 'OSHA / ISO 9001'
    },
    {
      id: 'education',
      slug: 'education-edtech',
      name: 'Higher Ed & EdTech',
      shortName: 'Education',
      code: 'SEC-05',
      color: '#c084fc',
      glow: 'rgba(192, 132, 252, 0.5)',
      icon: GraduationCap,
      isoX: 480,
      isoY: 440,
      pylonHeight: 70,
      specText: 'Responsive Degree Curricula & Accessible Learning',
      metricLabel: 'Accessibility',
      metricValue: '100% Pass',
      compliance: 'WCAG, ADA, and 508 compliance'
    },
    {
      id: 'retail',
      slug: 'retail-consumer',
      name: 'Retail, Consumer & QSR',
      shortName: 'Retail & eCommerce',
      code: 'SEC-06',
      color: '#34d399',
      glow: 'rgba(52, 211, 153, 0.5)',
      icon: ShoppingBag,
      isoX: 190,
      isoY: 370,
      pylonHeight: 60,
      specText: 'Omnichannel POS Simulators & Rapid Squad Scale',
      metricLabel: 'Rapid Delivery',
      metricValue: '300+ Courses',
      compliance: 'Multi-Device Ready'
    }
  ];

  const currentSector = sectors.find((s) => s.id === activeSector) || sectors[0];
  const centerX = 480;
  const centerY = 260;
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

  return (
    <div
      className={`industry-isometric-nexus-card ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: compact ? '580px' : '980px',
        margin: '0 auto',
        borderRadius: '24px',
        background: 'radial-gradient(ellipse at 50% 50%, #00173d 0%, #000c22 60%, #000612 100%)',
        border: '1px solid rgba(0, 210, 212, 0.3)',
        boxShadow: '0 30px 90px rgba(0, 4, 16, 0.95), 0 0 60px rgba(0, 210, 212, 0.12)',
        padding: compact ? '1rem 0.85rem' : '1.4rem 1.35rem 1.15rem',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
    >
      {/* Background Cyber Ambient Flares */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '30%',
          width: '380px',
          height: '240px',
          background: 'radial-gradient(circle, rgba(0, 210, 212, 0.15) 0%, rgba(103, 200, 74, 0.08) 50%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      {/* Control & Live Telemetry Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '0.75rem',
          position: 'relative',
          zIndex: 5,
          fontSize: '0.74rem',
          fontFamily: 'monospace',
          color: '#94a3b8',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          paddingBottom: '0.55rem'
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: currentSector.color,
              boxShadow: `0 0 10px ${currentSector.color}`
            }}
          />
          <span style={{ color: '#ffffff', fontWeight: 800, letterSpacing: '0.06em' }}>
            HEXALEARN CROSS-SECTOR OPERATING NEXUS
          </span>
          <span style={{ color: 'rgba(255, 255, 255, 0.25)' }}>/</span>
          <span style={{ color: currentSector.color, fontWeight: 700 }}>
            {currentSector.code}: {currentSector.name.toUpperCase()}
          </span>
        </div>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}>
          <span style={{
            fontSize: '0.68rem',
            padding: '0.2rem 0.5rem',
            borderRadius: '4px',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            color: '#67C84A',
            fontWeight: 800
          }}>
            ISO 9001 & 27001 ACTIVE
          </span>
        </div>
      </div>

      {/* Main 3D Isometric SVG Blueprint Canvas */}
      <svg
        viewBox="0 0 960 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          position: 'relative',
          zIndex: 2,
          overflow: 'visible'
        }}
        aria-label="HexaLearn Isometric Industry Nexus"
      >
        <defs>
          {/* Laser Glow Filters */}
          <filter id="nexusGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="nexusPylonGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="7" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Core Central Gradient */}
          <radialGradient id="coreEnergyRad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="30%" stopColor="#00d2d4" stopOpacity="0.8" />
            <stop offset="70%" stopColor="#004593" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
          </radialGradient>

          {/* Isometric Platform Linear Gradient */}
          <linearGradient id="isoPlatGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#003577" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#001a44" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#000e26" stopOpacity="0.98" />
          </linearGradient>
        </defs>

        {/* =========================================================================
            01. ISOMETRIC HEXAGONAL BASE PLATFORM & LASER GRID
        ========================================================================= */}
        <g transform="translate(0, 20)">
          {/* Outer Isometric Hexagonal Foundation */}
          <polygon
            points="480,50 860,160 860,380 480,490 100,380 100,160"
            fill="url(#isoPlatGrad)"
            stroke="rgba(0, 210, 212, 0.35)"
            strokeWidth="1.8"
          />

          {/* Depth Extrusion Bottom Rim */}
          <polygon
            points="100,380 480,490 860,380 860,396 480,506 100,396"
            fill="#000a1c"
            stroke="rgba(0, 210, 212, 0.25)"
            strokeWidth="1.2"
          />

          {/* Inner Isometric Hexagonal Tier 2 */}
          <polygon
            points="480,105 760,185 760,345 480,425 200,345 200,185"
            fill="rgba(0, 24, 60, 0.6)"
            stroke="rgba(103, 200, 74, 0.3)"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />

          {/* Isometric Coordinate Grid Lines */}
          <line x1="100" y1="160" x2="860" y2="380" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="100" y1="380" x2="860" y2="160" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="480" y1="50" x2="480" y2="490" stroke="rgba(0, 210, 212, 0.15)" strokeWidth="1.2" strokeDasharray="4 4" />
        </g>

        {/* =========================================================================
            02. FIBER-OPTIC LASER CONDUITS FROM SECTORS TO CENTRAL CORE
        ========================================================================= */}
        {sectors.map((sec, idx) => {
          const isSelected = activeSector === sec.id;
          const speed = 0.4 + idx * 0.08;
          const t = ((pulseTime * speed) % 1);

          // Linear interpolation along conduit vector
          const packetX = sec.isoX + (centerX - sec.isoX) * t;
          const packetY = sec.isoY + (centerY - sec.isoY) * t;

          const t2 = ((pulseTime * speed + 0.5) % 1);
          const packet2X = sec.isoX + (centerX - sec.isoX) * t2;
          const packet2Y = sec.isoY + (centerY - sec.isoY) * t2;

          return (
            <g key={`conduit-${sec.id}`}>
              {/* Laser Halo Stream */}
              <line
                x1={sec.isoX}
                y1={sec.isoY}
                x2={centerX}
                y2={centerY}
                stroke={sec.color}
                strokeWidth={isSelected ? 4 : 2}
                strokeOpacity={isSelected ? 0.85 : 0.25}
                filter="url(#nexusGlow)"
              />

              {/* Core Stream */}
              <line
                x1={sec.isoX}
                y1={sec.isoY}
                x2={centerX}
                y2={centerY}
                stroke={isSelected ? '#ffffff' : sec.color}
                strokeWidth={isSelected ? 2 : 1}
                strokeOpacity={isSelected ? 1 : 0.6}
              />

              {/* Traveling Telemetry Photons */}
              <circle
                cx={packetX}
                cy={packetY}
                r={isSelected ? 4.5 : 3}
                fill="#ffffff"
                stroke={sec.color}
                strokeWidth="1.5"
                filter="url(#nexusGlow)"
              />
              <circle
                cx={packet2X}
                cy={packet2Y}
                r={isSelected ? 3 : 2}
                fill={sec.color}
                stroke="#ffffff"
                strokeWidth="1"
              />
            </g>
          );
        })}

        {/* =========================================================================
            03. CENTRAL HEXALEARN QUANTUM ARCHITECTURE CORE
        ========================================================================= */}
        <g transform={`translate(${centerX}, ${centerY})`}>
          {/* Ambient Radial Core Flare */}
          <circle cx="0" cy="0" r="85" fill="url(#coreEnergyRad)" />

          {/* Outer Pulsing Radar Ring */}
          <circle
            cx="0"
            cy="0"
            r={50 + 4 * Math.sin(pulseTime * 2)}
            fill="none"
            stroke="var(--brand-cyan-300, #00d2d4)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            opacity="0.6"
          />

          {/* Revolving Satellite Sensor */}
          <circle
            cx={50 * Math.cos(pulseTime * 1.5)}
            cy={50 * Math.sin(pulseTime * 1.5)}
            r="3.5"
            fill="#67C84A"
            filter="url(#nexusGlow)"
          />

          {/* 3D Isometric Diamond/Hex Core Body */}
          <polygon
            points="0,-38 34,-18 34,18 0,38 -34,18 -34,-18"
            fill="#000f28"
            stroke="#67C84A"
            strokeWidth="2.5"
            filter="url(#nexusPylonGlow)"
          />

          {/* Inner Facet Lines */}
          <line x1="0" y1="-38" x2="0" y2="38" stroke="rgba(0, 210, 212, 0.7)" strokeWidth="1.5" />
          <line x1="-34" y1="-18" x2="34" y2="18" stroke="rgba(0, 210, 212, 0.5)" strokeWidth="1.2" />
          <line x1="-34" y1="18" x2="34" y2="-18" stroke="rgba(0, 210, 212, 0.5)" strokeWidth="1.2" />

          {/* Center HexaLearn Favicon Emblem */}
          <circle cx="0" cy="0" r="22" fill="rgba(0, 18, 48, 0.95)" stroke="#67C84A" strokeWidth="1.8" filter="url(#nexusGlow)" />
          <image
            href={`${cleanBaseUrl}hexalearn-favicon.png`}
            x="-16"
            y="-16"
            width="32"
            height="32"
            preserveAspectRatio="xMidYMid meet"
          />

          {/* Floating Central HexaLearn Favicon Indicator Badge */}
          <g transform="translate(0, 52)">
            <rect
              x="-24"
              y="-13"
              width="48"
              height="26"
              rx="6"
              fill="#00081a"
              stroke="#67C84A"
              strokeWidth="1.4"
              filter="url(#nexusGlow)"
            />
            <image
              href={`${cleanBaseUrl}hexalearn-favicon.png`}
              x="-11"
              y="-9"
              width="22"
              height="18"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        </g>

        {/* =========================================================================
            04. 6 HOLOGRAPHIC SECTOR PYLONS WITH VERTICAL LIGHT BEAMS
        ========================================================================= */}
        {sectors.map((sec) => {
          const isSelected = activeSector === sec.id;
          const IconComp = sec.icon;

          return (
            <g
              key={`pylon-${sec.id}`}
              transform={`translate(${sec.isoX}, ${sec.isoY})`}
              style={{ cursor: 'pointer' }}
              onClick={() => {
                setActiveSector(sec.id);
                if (onSelectIndustry) onSelectIndustry(sec.slug);
              }}
              onMouseEnter={() => setActiveSector(sec.id)}
            >
              {/* Base Hexagon Footprint on Grid */}
              <polygon
                points="0,-14 20,-6 20,6 0,14 -20,6 -20,-6"
                fill={isSelected ? `${sec.color}35` : 'rgba(0, 20, 50, 0.7)'}
                stroke={sec.color}
                strokeWidth={isSelected ? 2 : 1.2}
              />

              {/* Vertical Laser Light Beam rising up from pylon */}
              <line
                x1="0"
                y1="0"
                x2="0"
                y2={-sec.pylonHeight}
                stroke={sec.color}
                strokeWidth={isSelected ? 3.5 : 1.8}
                strokeOpacity={isSelected ? 0.95 : 0.45}
                filter="url(#nexusGlow)"
              />

              {/* Floating Holographic Sector Node Crest */}
              <g transform={`translate(0, ${-sec.pylonHeight})`}>
                {/* Outer Rotating Radar Ring */}
                <circle
                  cx="0"
                  cy="0"
                  r={isSelected ? 24 : 18}
                  fill="none"
                  stroke={sec.color}
                  strokeWidth={isSelected ? 1.8 : 1}
                  strokeDasharray="3 3"
                  opacity={isSelected ? 0.95 : 0.4}
                />

                {/* Crest Circular Body */}
                <circle
                  cx="0"
                  cy="0"
                  r={isSelected ? 18 : 14}
                  fill={isSelected ? '#001838' : '#000c22'}
                  stroke={sec.color}
                  strokeWidth={isSelected ? 2.2 : 1.6}
                  filter="url(#nexusPylonGlow)"
                />

                {/* Icon */}
                <g transform={isSelected ? "translate(-8, -8)" : "translate(-6, -6)"}>
                  <IconComp
                    size={isSelected ? 16 : 12}
                    color="#ffffff"
                    strokeWidth={2.2}
                  />
                </g>

                {/* Floating Sector Name Tag */}
                <g transform="translate(0, -26)">
                  <rect
                    x="-55"
                    y="-11"
                    width="110"
                    height="20"
                    rx="4"
                    fill="#000c22"
                    stroke={isSelected ? sec.color : 'rgba(255, 255, 255, 0.15)'}
                    strokeWidth={isSelected ? 1.5 : 1}
                  />
                  <text
                    x="0"
                    y="0"
                    dominantBaseline="central"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="9.5"
                    fontWeight={isSelected ? "800" : "700"}
                    fontFamily="Inter, sans-serif"
                  >
                    {sec.shortName}
                  </text>
                </g>
              </g>
            </g>
          );
        })}
      </svg>

      {/* Interactive Active Sector Telemetry Display Panel */}
      <div
        style={{
          marginTop: '0.65rem',
          padding: '0.85rem 1.15rem',
          borderRadius: '12px',
          backgroundColor: 'rgba(0, 18, 48, 0.85)',
          border: `1.5px solid ${currentSector.color}`,
          boxShadow: `0 8px 30px rgba(0, 4, 16, 0.7), 0 0 20px ${currentSector.glow}`,
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr auto',
          alignItems: 'center',
          gap: '1rem',
          backdropFilter: 'blur(10px)'
        }}
        className="nexus-telemetry-panel"
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
            <span style={{ fontSize: '0.72rem', fontFamily: 'monospace', fontWeight: 800, color: currentSector.color }}>
              {currentSector.code}
            </span>
            <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffffff' }}>
              {currentSector.name}
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: '#94a3b8', margin: 0, lineHeight: 1.4 }}>
            {currentSector.specText}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '0.68rem', color: '#94a3b8', textTransform: 'uppercase', fontFamily: 'monospace' }}>
              {currentSector.metricLabel}
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: currentSector.color }}>
              {currentSector.metricValue}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.68rem', color: '#94a3b8', textTransform: 'uppercase', fontFamily: 'monospace' }}>
              Compliance Standard
            </div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#ffffff' }}>
              {currentSector.compliance}
            </div>
          </div>
        </div>

        <div>
          <button
            onClick={() => onSelectIndustry && onSelectIndustry(currentSector.slug)}
            className="btn btn-primary"
            style={{
              padding: '0.5rem 1rem',
              fontSize: '0.78rem',
              fontWeight: 800,
              gap: '0.35rem'
            }}
          >
            <span>Explore vertical</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* Sector Quick Tabs */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: '0.45rem',
          marginTop: '0.75rem',
          paddingTop: '0.65rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)'
        }}
        className="nexus-quick-tabs"
      >
        {sectors.map((sec) => {
          const isSelected = activeSector === sec.id;
          return (
            <button
              key={`tab-${sec.id}`}
              onClick={() => {
                setActiveSector(sec.id);
                if (onSelectIndustry) onSelectIndustry(sec.slug);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.35rem',
                padding: '0.35rem 0.4rem',
                borderRadius: '6px',
                background: isSelected ? 'rgba(0, 210, 212, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                border: `1px solid ${isSelected ? sec.color : 'rgba(255, 255, 255, 0.08)'}`,
                color: isSelected ? '#ffffff' : '#cbd5e1',
                fontSize: '0.72rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: sec.color,
                  flexShrink: 0
                }}
              />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{sec.shortName}</span>
            </button>
          );
        })}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .nexus-telemetry-panel {
            grid-template-columns: 1fr !important;
          }
          .nexus-quick-tabs {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
        @media (max-width: 600px) {
          .nexus-quick-tabs {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </div>
  );
};
