import React, { useState, useEffect } from 'react';
import {
  Search,
  Compass,
  Zap,
  ShieldCheck,
  CheckCircle2,
  RotateCcw
} from 'lucide-react';

interface HexaLearnDeliveryLifecycleGraphicProps {
  className?: string;
  onSelectStage?: (stageIndex: number) => void;
  selectedStageIndex?: number;
}

interface DeliveryPhase {
  id: string;
  stepNum: string;
  phase: string;
  title: string;
  gate: string;
  shortSummary: string;
  deliverable: string;
  metric: string;
  color: string;
  topColor: string;
  sideColor: string;
  glowColor: string;
  tagSide: 'left' | 'right';
  tagLabel: string;
  icon: React.ComponentType<{ size?: number; color?: string; style?: React.CSSProperties }>;
}

export const HexaLearnDeliveryLifecycleGraphic: React.FC<HexaLearnDeliveryLifecycleGraphicProps> = ({
  className = '',
  onSelectStage,
  selectedStageIndex
}) => {
  const [activeStep, setActiveStep] = useState<number>(selectedStageIndex ?? 0);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);
  const [animKey, setAnimKey] = useState<number>(0);

  // 5 Stages ordered sequentially from Stage 01 (Discover at top) down to Stage 05 (Deliver at base)
  // Flow follows natural top-to-bottom enterprise progression (1 to 5)
  // Matched with HexaLearn brand colors: Cyan (#00d2d4), Blue (#0284c7), Green (#67C84A), Gold (#ffcd26), Deep Brand Green (#3E8F2A)
  const phases: DeliveryPhase[] = [
    {
      id: 'scoping',
      stepNum: '01',
      phase: 'Discover',
      title: 'Scoping & alignment',
      gate: 'Gate 01: Scope lock',
      shortSummary: 'Statement of Work (SOW) & signed delivery roadmap',
      deliverable: 'Statement of Work (SOW) & signed delivery roadmap',
      metric: '100% scope lock',
      color: '#00d2d4',
      topColor: 'rgba(0, 210, 212, 0.88)',
      sideColor: 'rgba(0, 130, 132, 0.95)',
      glowColor: 'rgba(0, 210, 212, 0.45)',
      tagSide: 'left',
      tagLabel: 'SOW & scope lock',
      icon: Search
    },
    {
      id: 'architecture',
      stepNum: '02',
      phase: 'Architect',
      title: 'Solution blueprint',
      gate: 'Gate 02: Design sign-off',
      shortSummary: 'Solution ADD blueprint & interactive Figma UI prototypes',
      deliverable: 'Solution ADD blueprint & interactive Figma UI prototypes',
      metric: 'Validated architecture',
      color: '#0284c7',
      topColor: 'rgba(2, 132, 199, 0.88)',
      sideColor: 'rgba(0, 69, 147, 0.95)',
      glowColor: 'rgba(2, 132, 199, 0.45)',
      tagSide: 'right',
      tagLabel: 'ADD architecture & UI/UX',
      icon: Compass
    },
    {
      id: 'sprints',
      stepNum: '03',
      phase: 'Build',
      title: 'Agile sprints',
      gate: 'Gate 03: Sprint demos',
      shortSummary: 'Bi-weekly sprint releases & live staging sandbox access',
      deliverable: 'Bi-weekly sprint releases & live staging sandbox access',
      metric: '2-week sprint cadence',
      color: '#67C84A',
      topColor: 'rgba(103, 200, 74, 0.88)',
      sideColor: 'rgba(46, 125, 50, 0.95)',
      glowColor: 'rgba(103, 200, 74, 0.45)',
      tagSide: 'left',
      tagLabel: 'Bi-weekly agile sprints',
      icon: Zap
    },
    {
      id: 'validate',
      stepNum: '04',
      phase: 'Validate',
      title: 'Quality & audit',
      gate: 'Gate 04: ISO & WCAG audit',
      shortSummary: 'WCAG, ADA, and 508 compliance VPAT & zero-defect certificate',
      deliverable: 'WCAG, ADA, and 508 compliance VPAT & zero-defect certificate',
      metric: 'WCAG, ADA, and 508 compliance',
      color: '#ffcd26',
      topColor: 'rgba(255, 205, 38, 0.88)',
      sideColor: 'rgba(180, 130, 20, 0.95)',
      glowColor: 'rgba(255, 205, 38, 0.45)',
      tagSide: 'right',
      tagLabel: 'WCAG, ADA, & 508 compliance',
      icon: ShieldCheck
    },
    {
      id: 'outcomes',
      stepNum: '05',
      phase: 'Deliver',
      title: 'Launch & IP transfer',
      gate: 'Gate 05: Final handover',
      shortSummary: '100% full source code, IP ownership & digital asset transfer',
      deliverable: '100% full source code, IP ownership & digital asset transfer',
      metric: '100% client IP ownership',
      color: '#3E8F2A',
      topColor: 'rgba(62, 143, 42, 0.92)',
      sideColor: 'rgba(28, 85, 20, 0.95)',
      glowColor: 'rgba(62, 143, 42, 0.5)',
      tagSide: 'left',
      tagLabel: '100% client IP transfer',
      icon: CheckCircle2
    }
  ];

  // Auto-cycle through the 5 stages sequentially (1 -> 2 -> 3 -> 4 -> 5)
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % phases.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [isAutoPlaying, phases.length]);

  useEffect(() => {
    if (selectedStageIndex !== undefined) {
      setActiveStep(selectedStageIndex);
    }
  }, [selectedStageIndex]);

  const handlePhaseClick = (idx: number) => {
    setIsAutoPlaying(false);
    setActiveStep(idx);
    if (onSelectStage) {
      onSelectStage(idx);
    }
  };

  const handleRestart = () => {
    setActiveStep(0);
    setIsAutoPlaying(true);
    setAnimKey((prev) => prev + 1);
    if (onSelectStage) {
      onSelectStage(0);
    }
  };

  const displayStep = hoveredStep !== null ? hoveredStep : activeStep;
  const currentPhase = phases[displayStep] || phases[0];
  const IconComp = currentPhase.icon;

  // Optimized stable geometry: 590px viewbox, slab width 186px
  const cx = 295;
  const slabWidth = 186;
  const slabHeight = 34;
  const slabDepth = 9;

  // Y positions with 56px step in top-to-bottom flow (Stage 01 at Y=36, Stage 05 at Y=260)
  const slabYPositions = [36, 92, 148, 204, 260];

  return (
    <div
      key={`lifecycle-graphic-${animKey}`}
      className={`hexalearn-delivery-lifecycle-graphic ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '590px',
        margin: '0 auto',
        borderRadius: '20px',
        background: 'radial-gradient(ellipse at 50% 15%, rgba(0, 45, 110, 0.65) 0%, rgba(0, 23, 56, 0.98) 65%, #000c22 100%)',
        border: '1px solid rgba(0, 210, 212, 0.32)',
        boxShadow:
          '0 20px 60px -15px rgba(0, 4, 18, 0.95), 0 0 45px rgba(0, 210, 212, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
        padding: '1.15rem 1.25rem 1.05rem',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
    >
      <style>{`
        .hexalearn-delivery-lifecycle-graphic .replay-btn {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.22);
          color: #f1f5f9;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .hexalearn-delivery-lifecycle-graphic .replay-btn:hover {
          background: rgba(0, 210, 212, 0.22) !important;
          border-color: rgba(0, 210, 212, 0.6) !important;
          color: #ffffff !important;
          box-shadow: 0 0 14px rgba(0, 210, 212, 0.4);
        }
        .hexalearn-delivery-lifecycle-graphic .slab-interactive-group {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), filter 0.25s ease;
          transform-box: fill-box;
          transform-origin: center;
        }
        .hexalearn-delivery-lifecycle-graphic .slab-interactive-group:hover {
          filter: brightness(1.15);
        }
      `}</style>

      {/* 01. Dynamic Aurora Glow Flare behind the 3D stack */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          left: '20%',
          width: '360px',
          height: '240px',
          background: `radial-gradient(circle, ${currentPhase.glowColor} 0%, transparent 70%)`,
          filter: 'blur(55px)',
          pointerEvents: 'none',
          transition: 'background 0.5s ease',
          zIndex: 0
        }}
      />

      {/* 02. Header Strip: Governed Lifecycle Title + Replay Control */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.6rem',
          marginBottom: '0.65rem',
          position: 'relative',
          zIndex: 5
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.26rem 0.72rem',
              borderRadius: '20px',
              backgroundColor: `${currentPhase.color}18`,
              border: `1px solid ${currentPhase.color}55`,
              fontSize: '0.74rem',
              fontWeight: 800,
              color: currentPhase.color,
              letterSpacing: '0.02em'
            }}
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: currentPhase.color,
                boxShadow: `0 0 8px ${currentPhase.color}`
              }}
            />
            <span>ENTERPRISE DELIVERY LIFECYCLE</span>
          </div>

          <span style={{ color: 'rgba(255, 255, 255, 0.25)', fontSize: '0.8rem' }}>|</span>

          
        </div>

        {/* Replay Control Button with comfortable size & clear readability */}
        <button
          onClick={handleRestart}
          className="replay-btn"
          style={{
            borderRadius: '7px',
            padding: '0.32rem 0.8rem',
            fontSize: '0.78rem',
            fontWeight: 750,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            userSelect: 'none'
          }}
          title="Replay sequence from Stage 01"
        >
          <RotateCcw size={12.5} color="#00d2d4" />
          <span>Replay</span>
        </button>
      </div>

      {/* 03. Isometric 3D Stack Viewport (SVG) */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '278px',
          margin: '0 auto 0.65rem',
          zIndex: 4,
          userSelect: 'none'
        }}
      >
        <svg
          viewBox="0 0 590 295"
          style={{ width: '100%', height: '100%', overflow: 'visible' }}
        >
          <defs>
            {/* Ambient Base Radial Grid */}
            <radialGradient id="baseGridGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(0, 210, 212, 0.22)" />
              <stop offset="60%" stopColor="rgba(2, 40, 95, 0.1)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>

            {/* Stage-specific Glass Top Gradients matching HexaLearn Brand Colors */}
            {phases.map((ph, idx) => (
              <React.Fragment key={`grad-${ph.id}`}>
                <linearGradient id={`topGrad-${idx}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={ph.color} stopOpacity="0.94" />
                  <stop offset="45%" stopColor={ph.color} stopOpacity="0.72" />
                  <stop offset="100%" stopColor="rgba(0, 23, 56, 0.94)" />
                </linearGradient>
                <linearGradient id={`sideGradL-${idx}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={ph.color} stopOpacity="0.8" />
                  <stop offset="100%" stopColor="rgba(0, 12, 34, 0.96)" />
                </linearGradient>
                <linearGradient id={`sideGradR-${idx}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={ph.color} stopOpacity="0.6" />
                  <stop offset="100%" stopColor="rgba(0, 8, 24, 0.96)" />
                </linearGradient>
                <filter id={`glowFilter-${idx}`} x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </React.Fragment>
            ))}
          </defs>

          {/* Base Concentric Perspective Rings beneath bottom slab (Stage 05 Deliver) */}
          <ellipse cx={cx} cy="280" rx="195" ry="18" fill="url(#baseGridGlow)" />
          <ellipse cx={cx} cy="280" rx="175" ry="15" fill="none" stroke="rgba(0, 210, 212, 0.18)" strokeWidth="1" strokeDasharray="4 4" />
          <ellipse cx={cx} cy="280" rx="128" ry="11" fill="none" stroke="rgba(0, 210, 212, 0.28)" strokeWidth="1.2" />
          <ellipse cx={cx} cy="280" rx="72" ry="6" fill="none" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1.5" />

          {/* Render 5 Isometric Slabs in sequence with completely stable base coordinates */}
          {phases.map((ph, idx) => {
            const isSelected = idx === displayStep;
            const cySlab = slabYPositions[idx]; // Stable, fixed coordinate baseline
            const hw = slabWidth / 2; // 93px -> slab spans from cx-93 (202) to cx+93 (388)
            const hh = slabHeight / 2; // 17px
            const d = slabDepth; // 9px

            // Diamond Top polygon coordinates
            const ptTop = `${cx},${cySlab - hh} ${cx + hw},${cySlab} ${cx},${cySlab + hh} ${cx - hw},${cySlab}`;
            // Left Face polygon
            const ptLeft = `${cx - hw},${cySlab} ${cx},${cySlab + hh} ${cx},${cySlab + hh + d} ${cx - hw},${cySlab + d}`;
            // Right Face polygon
            const ptRight = `${cx},${cySlab + hh} ${cx + hw},${cySlab} ${cx + hw},${cySlab + d} ${cx},${cySlab + hh + d}`;

            // Wide callout tag boxes (186px) to comfortably fit text at 10.2px
            const isTagLeft = ph.tagSide === 'left';
            const tagAnchorX = isTagLeft ? cx - hw : cx + hw; // Exactly at slab tip (202 or 388)
            const tagAnchorY = cySlab + d / 2; // Exactly at vertical middle of the slab thickness edge
            const tagBoxW = 186;
            const tagBoxH = 27;
            // Left box starts at X=6, ends at X=192 (10px gap to slab tip at 202)
            // Right box starts at X=398, ends at X=584 (10px gap from slab tip at 388)
            const tagBoxX = isTagLeft ? 6 : 398;
            const tagBoxY = tagAnchorY - tagBoxH / 2;

            return (
              <g
                key={ph.id}
                className="slab-interactive-group"
                style={{
                  cursor: 'pointer',
                  transform: isSelected ? 'translateY(-3px)' : 'translateY(0)'
                }}
                onClick={() => handlePhaseClick(idx)}
                onMouseEnter={() => setHoveredStep(idx)}
                onMouseLeave={() => setHoveredStep(null)}
              >
                {/* Wide invisible hit-target area to prevent any mouse boundary oscillation/flicker */}
                <rect
                  x="0"
                  y={cySlab - 20}
                  width="590"
                  height="44"
                  fill="transparent"
                  pointerEvents="all"
                  style={{ cursor: 'pointer' }}
                />

                {/* Active Stage Glow Halo under slab */}
                {isSelected && (
                  <ellipse
                    cx={cx}
                    cy={cySlab + d + 5}
                    rx={hw + 18}
                    ry={hh + 5}
                    fill={ph.color}
                    opacity="0.35"
                    filter={`url(#glowFilter-${idx})`}
                  />
                )}

                {/* Left Side Extrusion Face */}
                <polygon
                  points={ptLeft}
                  fill={`url(#sideGradL-${idx})`}
                  stroke={isSelected ? ph.color : 'rgba(255, 255, 255, 0.15)'}
                  strokeWidth={isSelected ? '1.5' : '0.8'}
                />

                {/* Right Side Extrusion Face */}
                <polygon
                  points={ptRight}
                  fill={`url(#sideGradR-${idx})`}
                  stroke={isSelected ? ph.color : 'rgba(255, 255, 255, 0.15)'}
                  strokeWidth={isSelected ? '1.5' : '0.8'}
                />

                {/* Top Diamond Face (Glass slab surface) */}
                <polygon
                  points={ptTop}
                  fill={`url(#topGrad-${idx})`}
                  stroke={isSelected ? '#ffffff' : ph.color}
                  strokeWidth={isSelected ? '2.2' : '1.2'}
                  style={{
                    filter: isSelected ? `drop-shadow(0 0 10px ${ph.color})` : 'none',
                    transition: 'all 0.25s ease'
                  }}
                />

                {/* Stage Number & Title embedded clearly on Top Diamond Face with bold readability */}
                <text
                  x={cx}
                  y={cySlab + 4.8}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize={isSelected ? '12.8px' : '11.8px'}
                  fontWeight="850"
                  letterSpacing="0.03em"
                  style={{
                    textShadow: '0 2px 5px rgba(0,0,0,0.95), 0 0 10px rgba(0,0,0,0.85)',
                    pointerEvents: 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {ph.stepNum}. {ph.phase}
                </text>

                {/* Clean connecting guideline from box to slab tip */}
                <line
                  x1={isTagLeft ? tagBoxX + tagBoxW : tagBoxX}
                  y1={tagAnchorY}
                  x2={tagAnchorX}
                  y2={tagAnchorY}
                  stroke={isSelected ? ph.color : 'rgba(255, 255, 255, 0.35)'}
                  strokeWidth={isSelected ? '1.8' : '1'}
                  strokeDasharray={isSelected ? 'none' : '3 3'}
                  opacity={isSelected ? 1 : 0.8}
                />

                {/* Guideline Tip Marker */}
                <circle
                  cx={tagAnchorX}
                  cy={tagAnchorY}
                  r={isSelected ? 3.2 : 2.2}
                  fill={isSelected ? ph.color : 'rgba(255, 255, 255, 0.7)'}
                />

                {/* Floating Callout Pill - High Readability & Fully Contained */}
                <g transform={`translate(${tagBoxX}, ${tagBoxY})`}>
                  <rect
                    width={tagBoxW}
                    height={tagBoxH}
                    rx="6"
                    fill={isSelected ? 'rgba(0, 18, 48, 0.98)' : 'rgba(2, 14, 36, 0.88)'}
                    stroke={isSelected ? ph.color : 'rgba(255, 255, 255, 0.25)'}
                    strokeWidth={isSelected ? '1.6' : '1'}
                    style={{
                      boxShadow: isSelected ? `0 4px 14px ${ph.glowColor}` : 'none',
                      transition: 'all 0.25s ease'
                    }}
                  />

                  {/* Tiny Status Dot inside Tag */}
                  <circle
                    cx="11"
                    cy={tagBoxH / 2}
                    r={isSelected ? 3.5 : 2.5}
                    fill={ph.color}
                    style={{ filter: isSelected ? `drop-shadow(0 0 4px ${ph.color})` : 'none' }}
                  />

                  {/* Callout Label Text with crisp 10.2px font size and high contrast */}
                  <text
                    x="20"
                    y={tagBoxH / 2 + 3.8}
                    fill={isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.92)'}
                    fontSize="10.2px"
                    fontWeight={isSelected ? '800' : '700'}
                    letterSpacing="0.01em"
                    style={{ pointerEvents: 'none' }}
                  >
                    {ph.tagLabel}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* 04. Crisp 2-Line Telemetry Hologram Detail Card */}
      <div
        style={{
          backgroundColor: 'rgba(0, 14, 38, 0.96)',
          border: `1.5px solid ${currentPhase.color}80`,
          borderRadius: '12px',
          padding: '0.72rem 1rem',
          position: 'relative',
          zIndex: 4,
          boxShadow: `0 8px 22px ${currentPhase.color}20`,
          backdropFilter: 'blur(12px)',
          transition: 'all 0.25s ease'
        }}
      >
        {/* Line 1: Heading (Stage Title + Gate Verification Badge) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
            marginBottom: '0.4rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', minWidth: 0 }}>
            <div
              style={{
                width: '26px',
                height: '26px',
                borderRadius: '7px',
                backgroundColor: `${currentPhase.color}20`,
                border: `1px solid ${currentPhase.color}60`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <IconComp size={14} color={currentPhase.color} />
            </div>

            <div
              style={{
                fontSize: '0.92rem',
                fontWeight: 850,
                color: '#ffffff',
                lineHeight: 1.2,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}
            >
              Stage 0{displayStep + 1}: {currentPhase.title}
            </div>
          </div>

          <div
            style={{
              padding: '0.18rem 0.55rem',
              borderRadius: '5px',
              backgroundColor: 'rgba(0, 8, 24, 0.85)',
              border: `1px solid ${currentPhase.color}55`,
              fontSize: '0.7rem',
              fontWeight: 800,
              color: currentPhase.color,
              fontFamily: 'var(--font-sans)',
              letterSpacing: '0.05em',
              whiteSpace: 'nowrap',
              flexShrink: 0
            }}
          >
            {currentPhase.gate}
          </div>
        </div>

        {/* Line 2: Single Concise Deliverable Description */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '7px',
            padding: '0.36rem 0.72rem'
          }}
        >
          <CheckCircle2 size={14} color="#67C84A" style={{ flexShrink: 0 }} />
          <div
            style={{
              fontSize: '0.78rem',
              color: 'rgba(255, 255, 255, 0.95)',
              lineHeight: 1.3,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
          >
            <strong style={{ color: currentPhase.color, fontWeight: 750 }}>Deliverable: </strong>
            <span>{currentPhase.deliverable}</span>
          </div>
        </div>
      </div>
    </div>
  );
};



