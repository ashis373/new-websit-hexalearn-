import React, { useState, useEffect } from 'react';
import {
  Activity,
  CheckCircle2,
  Zap,
  Cpu,
  ShieldCheck,
  Network,
  Lock,
  Radio
} from 'lucide-react';

interface ProtocolNode {
  id: string;
  code: string;
  name: string;
  category: 'TELEMETRY' | 'ACCESSIBILITY' | 'IDENTITY' | 'AI_GOV';
  standardsBody: string;
  latency: string;
  compliance: string;
  x: number;
  y: number;
  color: string;
}

export const GlossaryProtocolBlueprint: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [selectedNode, setSelectedNode] = useState<string>('xapi');
  const [waveOffset, setWaveOffset] = useState<number>(0);

  // High-smoothness wave animation loop
  useEffect(() => {
    let animId: number;
    const updateWave = () => {
      setWaveOffset((prev) => (prev + 1.2) % 360);
      animId = requestAnimationFrame(updateWave);
    };
    animId = requestAnimationFrame(updateWave);
    return () => cancelAnimationFrame(animId);
  }, []);

  const nodes: ProtocolNode[] = [
    {
      id: 'xapi',
      code: 'xAPI 2.0',
      name: 'Experience API (xAPI) / Learning Record Store (LRS)',
      category: 'TELEMETRY',
      standardsBody: 'ADL/IEEE 9274.1.1',
      latency: '< 4ms',
      compliance: 'Zero Data Loss',
      x: 75,
      y: 138,
      color: '#00d2d4'
    },
    {
      id: 'scorm',
      code: 'SCORM 2004',
      name: '4th Edition Runtime Adapter',
      category: 'TELEMETRY',
      standardsBody: 'ADL Initiative',
      latency: '< 6ms',
      compliance: '100% LMS Conformance',
      x: 170,
      y: 72,
      color: '#00d2d4'
    },
    {
      id: 'cmi5',
      code: 'cmi5',
      name: 'xAPI Profile for LMS',
      category: 'TELEMETRY',
      standardsBody: 'AICC & ADL',
      latency: '< 5ms',
      compliance: 'Cross-Domain Compatibility',
      x: 270,
      y: 138,
      color: '#00d2d4'
    },
    {
      id: 'wcag',
      code: 'WCAG 2.2',
      name: 'WCAG, ADA, and 508 compliance',
      category: 'ACCESSIBILITY',
      standardsBody: 'W3C WAI/Section 508',
      latency: 'Instant',
      compliance: 'VPAT 2.5 Level AA',
      x: 370,
      y: 72,
      color: '#67C84A'
    },
    {
      id: 'saml',
      code: 'SAML 2.0/SCIM',
      name: 'HR systems & SSO Federation',
      category: 'IDENTITY',
      standardsBody: 'OASIS/IETF',
      latency: '< 12ms',
      compliance: 'SOC 2 Type II',
      x: 470,
      y: 138,
      color: '#ffcd26'
    },
    {
      id: 'iso42001',
      code: 'ISO 42001',
      name: 'Governed AI & RAG Guardrails',
      category: 'AI_GOV',
      standardsBody: 'ISO/IEC JTC 1/SC 42',
      latency: '< 18ms',
      compliance: 'Enterprise Verified',
      x: 555,
      y: 72,
      color: '#38bdf8'
    }
  ];

  const currentNode = nodes.find((n) => n.id === selectedNode) || nodes[0];

  const categories = [
    { key: 'ALL', label: 'All Standards' },
    { key: 'TELEMETRY', label: 'Telemetry', color: '#00d2d4' },
    { key: 'ACCESSIBILITY', label: 'Accessibility', color: '#67C84A' },
    { key: 'IDENTITY', label: 'Identity & SSO', color: '#ffcd26' },
    { key: 'AI_GOV', label: 'AI Governance', color: '#38bdf8' }
  ];

  return (
    <div
      className={`glossary-oscilloscope-card ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '560px',
        margin: '0 auto',
        backgroundColor: 'rgba(2, 14, 38, 0.85)',
        backdropFilter: 'blur(16px)',
        borderRadius: '20px',
        border: '1px solid rgba(0, 210, 212, 0.25)',
        boxShadow:
          '0 20px 45px -10px rgba(0, 10, 30, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.08) inset, 0 0 30px rgba(0, 210, 212, 0.08)',
        overflow: 'hidden'
      }}
    >
      {/* 01. Compact Header Bar */}
      <div
        className="glossary-blueprint-header"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0.85rem 1.15rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          backgroundColor: 'rgba(0, 8, 24, 0.6)',
          flexWrap: 'wrap',
          gap: '0.5rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexShrink: 0 }}>
          <span
            style={{
              position: 'relative',
              display: 'flex',
              width: '8px',
              height: '8px'
            }}
          >
            <span
              style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                backgroundColor: '#67C84A',
                opacity: 0.75,
                animation: 'oscilloscopePulse 1.8s ease-out infinite'
              }}
            />
            <span
              style={{
                position: 'relative',
                borderRadius: '50%',
                width: '8px',
                height: '8px',
                backgroundColor: '#67C84A'
              }}
            />
          </span>

          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '0.08em',
              textTransform: 'uppercase'
            }}
          >
            STANDARDS HARMONIC SPECTRUM
          </span>
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            padding: '0.2rem 0.55rem',
            borderRadius: '12px',
            backgroundColor: 'rgba(0, 210, 212, 0.12)',
            border: '1px solid rgba(0, 210, 212, 0.3)',
            fontSize: '0.66rem',
            fontWeight: 800,
            color: '#00d2d4',
            flexShrink: 0
          }}
        >
          <Radio size={11} />
          <span>46+ ACTIVE PROTOCOLS</span>
        </div>
      </div>

      {/* 02. Category Quick Filter Pills */}
      <div
        className="glossary-blueprint-pills"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.35rem',
          padding: '0.5rem 1.15rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          backgroundColor: 'rgba(0, 6, 20, 0.4)',
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch'
        }}
      >
        {categories.map((cat) => {
          const isSelected = activeCategory === cat.key;
          return (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              style={{
                background: isSelected
                  ? 'rgba(0, 210, 212, 0.2)'
                  : 'rgba(255, 255, 255, 0.04)',
                border: isSelected
                  ? '1px solid rgba(0, 210, 212, 0.5)'
                  : '1px solid rgba(255, 255, 255, 0.08)',
                color: isSelected ? '#00d2d4' : 'rgba(255, 255, 255, 0.65)',
                padding: '0.25rem 0.6rem',
                borderRadius: '6px',
                fontSize: '0.68rem',
                fontWeight: 700,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease',
                flexShrink: 0
              }}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* 03. Interactive Constellation & Dynamic Oscilloscope Wave Canvas */}
      <div style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
        {/* Subtle Waveform Grid Lines */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(to right, rgba(0, 210, 212, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 210, 212, 0.04) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
            pointerEvents: 'none'
          }}
        />

        <svg
          viewBox="0 0 620 235"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: '100%', height: 'auto', display: 'block', userSelect: 'none' }}
        >
          <defs>
            <filter id="waveGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Gradient for Primary Waveform */}
            <linearGradient id="primaryWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#67C84A" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.8" />
            </linearGradient>

            {/* Gradient for Secondary Harmonic Wave */}
            <linearGradient id="secondaryWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#ffcd26" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#67C84A" stopOpacity="0.3" />
            </linearGradient>
          </defs>

          {/* Center Reference Axis */}
          <line x1="20" y1="110" x2="600" y2="110" stroke="rgba(0, 210, 212, 0.15)" strokeDasharray="3 3" />

          {/* Dynamic Harmonic Sine Wave 1 (Base Carrier Frequency) */}
          <path
            d={`M 0 110 Q 75 ${110 - Math.sin((waveOffset * Math.PI) / 180) * 45} 155 110 T 310 110 T 465 110 T 620 110`}
            stroke="url(#secondaryWaveGrad)"
            strokeWidth="2"
            fill="none"
          />

          {/* Dynamic Harmonic Sine Wave 2 (Primary Protocol Laser) */}
          <path
            d={`M 0 110 Q 75 ${110 + Math.sin((waveOffset * Math.PI) / 180) * 50} 155 110 T 310 110 T 465 110 T 620 110`}
            stroke="url(#primaryWaveGrad)"
            strokeWidth="2.5"
            fill="none"
            filter="url(#waveGlow)"
          />

          {/* Connecting Constellation Laser Struts */}
          <path
            d="M 75 138 L 170 72 L 270 138 L 370 72 L 470 138 L 555 72"
            stroke="rgba(255, 255, 255, 0.22)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            fill="none"
          />

          {/* Interactive Protocol Nodes along Spectrum */}
          {nodes.map((node) => {
            const isMatchCategory = activeCategory === 'ALL' || activeCategory === node.category;
            const isSelected = selectedNode === node.id;
            const pillWidth = node.id === 'saml' ? 96 : 72;
            const pillHeight = 20;
            const pillX = -pillWidth / 2;
            const pillY = -pillHeight / 2;
            const labelOffsetY = node.y > 100 ? 25 : -25;

            return (
              <g
                key={node.id}
                onClick={() => setSelectedNode(node.id)}
                style={{
                  cursor: 'pointer',
                  opacity: isMatchCategory ? 1 : 0.25,
                  transition: 'all 0.2s ease'
                }}
                role="button"
                tabIndex={0}
              >
                {/* Node Backing Circle */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={9}
                  fill={isSelected ? '#001a4d' : '#001238'}
                  stroke={node.color}
                  strokeWidth={isSelected ? 2.5 : 1.8}
                  filter={isSelected ? 'url(#waveGlow)' : undefined}
                />

                {/* Node Center Glowing Dot */}
                <circle cx={node.x} cy={node.y} r={3} fill="#ffffff" />

                {/* Standard Code Label Pill */}
                <g transform={`translate(${node.x}, ${node.y + labelOffsetY})`}>
                  <rect
                    x={pillX}
                    y={pillY}
                    width={pillWidth}
                    height={pillHeight}
                    rx="5"
                    fill={isSelected ? 'rgba(0, 210, 212, 0.25)' : 'rgba(0, 18, 48, 0.88)'}
                    stroke={isSelected ? node.color : 'rgba(255, 255, 255, 0.2)'}
                    strokeWidth={isSelected ? 1.5 : 1}
                  />
                  <text
                    x="0"
                    y="3.5"
                    textAnchor="middle"
                    fill={isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.85)'}
                    fontSize="8.5"
                    fontWeight="800"
                    fontFamily="sans-serif"
                    letterSpacing="0.04em"
                  >
                    {node.code}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* 04. Selected Protocol Inspector Strip */}
      <div
        className="glossary-inspector-strip"
        style={{
          padding: '0.85rem 1.25rem',
          backgroundColor: 'rgba(0, 10, 30, 0.9)',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          flexWrap: 'wrap'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '8px',
              backgroundColor: `${currentNode.color}15`,
              border: `1px solid ${currentNode.color}40`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            {currentNode.category === 'TELEMETRY' && <Network size={16} color={currentNode.color} />}
            {currentNode.category === 'ACCESSIBILITY' && <ShieldCheck size={16} color={currentNode.color} />}
            {currentNode.category === 'IDENTITY' && <Lock size={16} color={currentNode.color} />}
            {currentNode.category === 'AI_GOV' && <Cpu size={16} color={currentNode.color} />}
          </div>

          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 800,
                  color: '#ffffff'
                }}
              >
                {currentNode.code}
              </span>
              <span
                style={{
                  fontSize: '0.62rem',
                  fontWeight: 800,
                  padding: '0.1rem 0.35rem',
                  borderRadius: '4px',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  color: currentNode.color
                }}
              >
                {currentNode.standardsBody}
              </span>
            </div>

            <div
              style={{
                fontSize: '0.74rem',
                color: 'rgba(255, 255, 255, 0.7)',
                marginTop: '0.1rem',
                fontWeight: 500,
                wordBreak: 'break-word'
              }}
            >
              {currentNode.name}
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <div className="glossary-inspector-status" style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ fontSize: '0.62rem', fontWeight: 800, color: 'rgba(255, 255, 255, 0.5)', textTransform: 'uppercase' }}>
            VERIFICATION
          </div>
          <div
            style={{
              fontSize: '0.78rem',
              fontWeight: 800,
              color: '#67C84A',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
              justifyContent: 'flex-end',
              marginTop: '0.1rem'
            }}
          >
            <CheckCircle2 size={12} color="#67C84A" />
            <span>{currentNode.compliance}</span>
          </div>
        </div>
      </div>

      {/* Scoped CSS Keyframes & Responsive Media Queries */}
      <style>{`
        @keyframes oscilloscopePulse {
          0% {
            transform: scale(0.95);
            opacity: 0.8;
          }
          50% {
            transform: scale(1.8);
            opacity: 0;
          }
          100% {
            transform: scale(0.95);
            opacity: 0;
          }
        }

        @media (max-width: 480px) {
          .glossary-inspector-strip {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 0.75rem !important;
          }
          .glossary-inspector-status {
            text-align: left !important;
            width: 100% !important;
          }
          .glossary-inspector-status > div:last-child {
            justifyContent: flex-start !important;
          }
        }
      `}</style>
    </div>
  );
};
