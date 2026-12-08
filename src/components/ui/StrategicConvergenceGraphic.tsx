import React, { useState, useEffect } from 'react';
import { Activity } from 'lucide-react';

interface StrategicNode {
  id: string;
  name: string;
  subtext: string;
  color: string;
  metric: string;
  yPos: number;
}

export const StrategicConvergenceGraphic: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [activeNode, setActiveNode] = useState<string>('architecture');
  const [metricCounter, setMetricCounter] = useState<number>(98.6);

  const nodes: StrategicNode[] = [
    {
      id: 'learning',
      name: 'Learning',
      subtext: 'LXD & Competency Maps',
      color: '#00d2d4',
      metric: '4.2x Retention',
      yPos: 40
    },
    {
      id: 'ai-rag',
      name: 'AI & RAG',
      subtext: 'Governed LLM Knowledge',
      color: '#38bdf8',
      metric: '<140ms Latency',
      yPos: 100
    },
    {
      id: 'architecture',
      name: 'Architecture',
      subtext: 'Cloud Native & APIs',
      color: '#49A429',
      metric: '99.99% Uptime',
      yPos: 160
    },
    {
      id: 'governance',
      name: 'Governance',
      subtext: 'WCAG, ADA, and 508 compliance',
      color: '#10b981',
      metric: '100% Verified',
      yPos: 220
    },
    {
      id: 'experience',
      name: 'Experience',
      subtext: 'High-Impact Immersion',
      color: '#ffcd26',
      metric: '94% Adoption',
      yPos: 280
    }
  ];

  // Subtle live telemetry pulse fluctuation
  useEffect(() => {
    const timer = setInterval(() => {
      setMetricCounter((prev) => {
        const delta = (Math.random() - 0.5) * 0.4;
        const next = Math.min(99.9, Math.max(97.8, prev + delta));
        return parseFloat(next.toFixed(1));
      });
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const activeNodeData = nodes.find((n) => n.id === activeNode) || nodes[2];

  return (
    <div
      className={`strategic-convergence-card ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '510px',
        margin: '0 auto',
        backgroundColor: '#ffffff',
        borderRadius: 'var(--radius-xl, 18px)',
        border: '1.5px solid rgba(0, 69, 147, 0.12)',
        boxShadow: '0 20px 45px -10px rgba(0, 18, 56, 0.10), 0 0 0 1px rgba(255, 255, 255, 0.8) inset',
        padding: '1.15rem 1.25rem',
        overflow: 'hidden',
        background: 'linear-gradient(160deg, #ffffff 0%, #f7fafc 60%, #eef5fc 100%)'
      }}
    >
      {/* Ambient background glow orbs */}
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          right: '-15%',
          width: '260px',
          height: '260px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 210, 212, 0.18) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-15%',
          left: '-10%',
          width: '240px',
          height: '240px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(73, 164, 41, 0.14) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      {/* 01. Card Top Control Bar */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: '0.85rem',
          borderBottom: '1px solid rgba(0, 30, 80, 0.08)',
          marginBottom: '1rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <span
            style={{
              position: 'relative',
              display: 'flex',
              width: '9px',
              height: '9px'
            }}
          >
            <span
              className="pulse-halo"
              style={{
                position: 'absolute',
                display: 'inline-flex',
                height: '100%',
                width: '100%',
                borderRadius: '50%',
                backgroundColor: '#49A429',
                opacity: 0.75,
                animation: 'haloPing 1.8s cubic-bezier(0, 0, 0.2, 1) infinite'
              }}
            />
            <span
              style={{
                position: 'relative',
                display: 'inline-flex',
                borderRadius: '50%',
                height: '9px',
                width: '9px',
                backgroundColor: '#49A429'
              }}
            />
          </span>
          <span
            style={{
              fontSize: '0.74rem',
              fontWeight: 800,
              color: 'var(--brand-navy-950, #001238)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase'
            }}
          >
            STRATEGIC CONVERGENCE ENGINE
          </span>
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            padding: '0.2rem 0.55rem',
            borderRadius: 'var(--radius-full, 9999px)',
            backgroundColor: 'rgba(0, 69, 147, 0.07)',
            border: '1px solid rgba(0, 69, 147, 0.16)',
            fontSize: '0.68rem',
            fontWeight: 700,
            color: 'var(--brand-blue-600, #004593)'
          }}
        >
          <Activity size={12} color="#00d2d4" />
          <span>{metricCounter}% SYNTHESIS</span>
        </div>
      </div>

      {/* 02. Core Interactive Convergence Vector Diagram with Transparent Background Graphics */}
      <div style={{ position: 'relative', zIndex: 1, marginBottom: '0.75rem' }}>
        <svg
          viewBox="0 0 460 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
          aria-label="Interactive multi-stream strategic convergence architecture"
          role="img"
        >
          <defs>
            {/* Ambient Glow Filters */}
            <filter id="hubGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            <filter id="subtleGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            {/* Background Pattern */}
            <pattern id="bgTechGrid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(0, 69, 147, 0.04)" strokeWidth="1" />
            </pattern>

            {/* Background Transparent Line Graph Area Fill */}
            <linearGradient id="bgAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.08" />
              <stop offset="50%" stopColor="#49A429" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#49A429" stopOpacity="0.0" />
            </linearGradient>

            {/* Gradients */}
            <linearGradient id="hubGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#001238" />
              <stop offset="60%" stopColor="#00224f" />
              <stop offset="100%" stopColor="#004593" />
            </linearGradient>

            <linearGradient id="streamGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#004593" stopOpacity="0.9" />
            </linearGradient>

            <linearGradient id="streamGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#004593" stopOpacity="0.9" />
            </linearGradient>

            <linearGradient id="streamGrad3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#49A429" stopOpacity="0.9" />
              <stop offset="60%" stopColor="#00d2d4" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#004593" stopOpacity="1" />
            </linearGradient>

            <linearGradient id="streamGrad4" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#004593" stopOpacity="0.9" />
            </linearGradient>

            <linearGradient id="streamGrad5" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffcd26" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#004593" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* ============================================================= */}
          {/* 0. TRANSPARENT BACKGROUND GRAPHICS (LINE GRAPHS & BLUEPRINT) */}
          {/* ============================================================= */}

          {/* Background Technical Grid */}
          <rect x="0" y="0" width="460" height="320" fill="url(#bgTechGrid)" />

          {/* Background Concentric Strategic Range Rings */}
          <circle cx="350" cy="160" r="140" fill="none" stroke="rgba(0, 69, 147, 0.035)" strokeWidth="1" />
          <circle cx="350" cy="160" r="95" fill="none" stroke="rgba(0, 210, 212, 0.05)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Transparent Wave Graph 1 (Sine telemetry area in background) */}
          <path
            d="M 20 290 C 80 280, 140 240, 200 245 C 260 250, 310 200, 360 205 C 410 210, 440 180, 455 180 L 455 310 L 20 310 Z"
            fill="url(#bgAreaGrad)"
          />

          {/* Transparent Telemetry Line Graph 1 (Dashed Cyan Stream) */}
          <path
            d="M 20 290 C 80 280, 140 240, 200 245 C 260 250, 310 200, 360 205 C 410 210, 440 180, 455 180"
            stroke="rgba(0, 210, 212, 0.2)"
            strokeWidth="1.75"
            strokeDasharray="4 4"
            fill="none"
            className="flowing-bg-wave"
          />

          {/* Transparent Telemetry Line Graph 2 (Harmonic Green Curve) */}
          <path
            d="M 20 260 C 90 250, 160 210, 230 190 C 290 170, 340 160, 455 130"
            stroke="rgba(73, 164, 41, 0.16)"
            strokeWidth="1.5"
            fill="none"
          />

          {/* Transparent Axis Line Guides */}
          <line x1="20" y1="305" x2="445" y2="305" stroke="rgba(0, 30, 80, 0.06)" strokeDasharray="2 2" />
          <line x1="20" y1="20" x2="20" y2="305" stroke="rgba(0, 30, 80, 0.06)" strokeDasharray="2 2" />

          {/* Technical Alignment Crosshairs (+) */}
          <g stroke="rgba(0, 69, 147, 0.18)" strokeWidth="1">
            <line x1="165" y1="55" x2="175" y2="55" />
            <line x1="170" y1="50" x2="170" y2="60" />

            <line x1="245" y1="105" x2="255" y2="105" />
            <line x1="250" y1="100" x2="250" y2="110" />

            <line x1="195" y1="240" x2="205" y2="240" />
            <line x1="200" y1="235" x2="200" y2="245" />

            <line x1="285" y1="265" x2="295" y2="265" />
            <line x1="290" y1="260" x2="290" y2="270" />
          </g>

          {/* ============================================================= */}
          {/* 1. CONVERGING VECTOR PATHWAYS WITH ANIMATED TELEMETRY STREAMS */}
          {/* ============================================================= */}

          {/* Stream 1: Learning -> Core (350, 160) */}
          <path
            d="M 125 40 C 230 40, 260 160, 350 160"
            stroke="url(#streamGrad1)"
            strokeWidth={activeNode === 'learning' ? 3.5 : 2}
            strokeDasharray="4 4"
            fill="none"
            opacity={activeNode === 'learning' ? 1 : 0.65}
            className="flowing-stream-1"
          />

          {/* Stream 2: AI & RAG -> Core */}
          <path
            d="M 130 100 C 220 100, 250 160, 350 160"
            stroke="url(#streamGrad2)"
            strokeWidth={activeNode === 'ai-rag' ? 3.5 : 2}
            fill="none"
            opacity={activeNode === 'ai-rag' ? 1 : 0.6}
            className="flowing-stream-2"
          />

          {/* Stream 3: Architecture -> Core (Direct Primary Backbone) */}
          <path
            d="M 140 160 L 350 160"
            stroke="url(#streamGrad3)"
            strokeWidth={activeNode === 'architecture' ? 4 : 2.75}
            fill="none"
            opacity={activeNode === 'architecture' ? 1 : 0.85}
            className="flowing-stream-3"
          />

          {/* Stream 4: Governance -> Core */}
          <path
            d="M 135 220 C 220 220, 250 160, 350 160"
            stroke="url(#streamGrad4)"
            strokeWidth={activeNode === 'governance' ? 3.5 : 2}
            fill="none"
            opacity={activeNode === 'governance' ? 1 : 0.6}
            className="flowing-stream-4"
          />

          {/* Stream 5: Experience -> Core */}
          <path
            d="M 135 280 C 230 280, 260 160, 350 160"
            stroke="url(#streamGrad5)"
            strokeWidth={activeNode === 'experience' ? 3.5 : 2}
            strokeDasharray="4 4"
            fill="none"
            opacity={activeNode === 'experience' ? 1 : 0.65}
            className="flowing-stream-5"
          />

          {/* ============================================================= */}
          {/* 2. ANIMATED ENERGY PARTICLES TRAVELING TOWARD OUTCOME CORE   */}
          {/* ============================================================= */}
          <circle r="3.5" fill="#00d2d4" filter="url(#subtleGlow)">
            <animateMotion
              path="M 125 40 C 230 40, 260 160, 350 160"
              dur="3s"
              repeatCount="indefinite"
            />
          </circle>
          <circle r="3.5" fill="#38bdf8" filter="url(#subtleGlow)">
            <animateMotion
              path="M 130 100 C 220 100, 250 160, 350 160"
              dur="2.4s"
              repeatCount="indefinite"
            />
          </circle>
          <circle r="4" fill="#49A429" filter="url(#subtleGlow)">
            <animateMotion
              path="M 140 160 L 350 160"
              dur="1.8s"
              repeatCount="indefinite"
            />
          </circle>
          <circle r="3.5" fill="#10b981" filter="url(#subtleGlow)">
            <animateMotion
              path="M 135 220 C 220 220, 250 160, 350 160"
              dur="2.6s"
              repeatCount="indefinite"
            />
          </circle>
          <circle r="3.5" fill="#ffcd26" filter="url(#subtleGlow)">
            <animateMotion
              path="M 135 280 C 230 280, 260 160, 350 160"
              dur="3.2s"
              repeatCount="indefinite"
            />
          </circle>

          {/* ============================================================= */}
          {/* 3. STRATEGIC OUTCOME HUB (CENTER CORE ARCHITECTURE)           */}
          {/* ============================================================= */}

          {/* Outer Pulsing Sonar Ring */}
          <circle
            cx="350"
            cy="160"
            r="54"
            fill="none"
            stroke="#00d2d4"
            strokeWidth="1.25"
            strokeDasharray="4 4"
            opacity="0.45"
            className="radar-ring"
          />

          <circle
            cx="350"
            cy="160"
            r="44"
            fill="none"
            stroke="#49A429"
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity="0.6"
          />

          {/* Core Sphere Housing */}
          <circle
            cx="350"
            cy="160"
            r="35"
            fill="url(#hubGradient)"
            stroke="#00d2d4"
            strokeWidth="2.5"
            filter="url(#hubGlow)"
          />

          {/* Concentric Aura Rings */}
          <circle
            cx="350"
            cy="160"
            r="16"
            fill="none"
            stroke="rgba(255, 255, 255, 0.4)"
            strokeWidth="1"
          />

          {/* Glowing Nucleus Core */}
          <circle
            cx="350"
            cy="160"
            r="7"
            fill="#00d2d4"
            className="core-nucleus-pulse"
          />
          <circle cx="350" cy="160" r="2.5" fill="#ffffff" />

          {/* Destination Labels */}
          <text
            x="350"
            y="222"
            textAnchor="middle"
            fill="var(--brand-navy-950, #001238)"
            fontSize="11.5"
            fontWeight="900"
            letterSpacing="0.08em"
          >
            STRATEGIC
          </text>
          <text
            x="350"
            y="237"
            textAnchor="middle"
            fill="var(--brand-primary, #3E8F2A)"
            fontSize="10.5"
            fontWeight="800"
            letterSpacing="0.04em"
          >
            OUTCOME
          </text>

          {/* ============================================================= */}
          {/* 4. DOMAIN INPUT NODES (LEFT SIDE WITH CONCENTRIC RINGS)        */}
          {/* ============================================================= */}
          {nodes.map((n) => {
            const isSelected = activeNode === n.id;
            return (
              <g
                key={n.id}
                onClick={() => setActiveNode(n.id)}
                style={{ cursor: 'pointer' }}
                tabIndex={0}
                role="button"
                aria-label={`Select ${n.name} discipline node`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveNode(n.id);
                  }
                }}
              >
                {/* Node Target Outer Hover Ring */}
                <circle
                  cx="40"
                  cy={n.yPos}
                  r={isSelected ? 17 : 14}
                  fill="#ffffff"
                  stroke={isSelected ? n.color : '#004593'}
                  strokeWidth={isSelected ? 2.5 : 2}
                  filter={isSelected ? 'url(#subtleGlow)' : undefined}
                  style={{ transition: 'all 0.2s ease' }}
                />

                {/* Concentric Node Inner Center Dot */}
                <circle
                  cx="40"
                  cy={n.yPos}
                  r={isSelected ? 5.5 : 4}
                  fill={n.color}
                  style={{ transition: 'all 0.2s ease' }}
                />

                {/* Node Text Label */}
                <text
                  x="64"
                  y={n.yPos + 4.5}
                  fill={isSelected ? 'var(--brand-navy-950, #001238)' : '#334155'}
                  fontSize="12"
                  fontWeight={isSelected ? '800' : '700'}
                  fontFamily="sans-serif"
                  style={{ transition: 'all 0.15s ease' }}
                >
                  {n.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* 03. Active Discipline Telemetry Strip */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-md, 10px)',
          border: '1px solid rgba(0, 69, 147, 0.1)',
          padding: '0.75rem 1rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 2px 8px rgba(0, 18, 56, 0.04)'
        }}
      >
        <div>
          <div style={{ fontSize: '0.68rem', fontWeight: 800, color: activeNodeData.color, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Active Stream: {activeNodeData.name}
          </div>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-navy-950, #001238)', marginTop: '0.1rem' }}>
            {activeNodeData.subtext}
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
            Benchmark
          </div>
          <div style={{ fontSize: '0.85rem', fontWeight: 900, color: 'var(--brand-primary, #3E8F2A)' }}>
            {activeNodeData.metric}
          </div>
        </div>
      </div>

      {/* Scoped CSS Animations */}
      <style>{`
        @keyframes haloPing {
          75%, 100% {
            transform: scale(2.2);
            opacity: 0;
          }
        }

        @keyframes radarSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .radar-ring {
          transform-origin: 350px 160px;
          animation: radarSpin 16s linear infinite;
        }

        @keyframes corePulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.15);
            opacity: 0.85;
          }
        }

        .core-nucleus-pulse {
          transform-origin: 350px 160px;
          animation: corePulse 2s ease-in-out infinite;
        }

        .flowing-stream-1,
        .flowing-stream-5 {
          animation: streamDash 12s linear infinite;
        }

        .flowing-bg-wave {
          animation: streamDash 20s linear infinite;
        }

        @keyframes streamDash {
          to {
            stroke-dashoffset: -100;
          }
        }
      `}</style>
    </div>
  );
};
