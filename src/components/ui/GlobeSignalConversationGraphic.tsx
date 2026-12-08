import React, { useState, useEffect } from 'react';

interface GlobeSignalConversationGraphicProps {
  className?: string;
}

/**
 * GlobeSignalConversationGraphic
 * Proportioned, borderless vector line schematic: Globe → Communication Signal → Open Conversation.
 * Clean, seamless integration that anchors the left column and aligns with the 2x2 cards.
 */
export const GlobeSignalConversationGraphic: React.FC<GlobeSignalConversationGraphicProps> = ({
  className = ''
}) => {
  const [animTime, setAnimTime] = useState<number>(0);

  useEffect(() => {
    let animId: number;
    let lastTime: number | null = null;

    const loop = (time: number) => {
      if (!lastTime) lastTime = time;
      const delta = (time - lastTime) / 1000;
      setAnimTime((prev) => prev + delta);
      lastTime = time;
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div
      className={`globe-signal-integrated-schematic ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        backgroundColor: 'transparent',
        backgroundImage: `
          radial-gradient(circle at 90% 12%, rgba(251, 191, 36, 0.18) 0%, rgba(56, 189, 248, 0.08) 45%, transparent 65%),
          linear-gradient(to right, rgba(2, 132, 199, 0.07) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(2, 132, 199, 0.07) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 16px 16px, 16px 16px',
        padding: '0.65rem 0.25rem 0.25rem',
        boxSizing: 'border-box',
        overflow: 'visible'
      }}
    >
      {/* Top Header Eyebrow with Active Phase Pill */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '0.45rem',
          padding: '0 0.25rem'
        }}
      >
        <span
          style={{
            fontSize: '0.74rem',
            fontWeight: 800,
            color: '#d97706',
            fontFamily: 'monospace',
            letterSpacing: '0.08em',
            textTransform: 'uppercase'
          }}
        >
          DIRECT PIPELINE
        </span>

        {/* Active Phase Amber Pill Badge */}
        <span
          style={{
            fontSize: '0.72rem',
            fontWeight: 800,
            color: '#78350f',
            backgroundColor: '#fbbf24',
            padding: '0.22rem 0.7rem',
            borderRadius: '9999px',
            boxShadow: '0 2px 8px rgba(245, 158, 11, 0.25)',
            letterSpacing: '0.02em',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem'
          }}
        >
          <span
            style={{
              width: '5.5px',
              height: '5.5px',
              borderRadius: '50%',
              backgroundColor: '#b45309'
            }}
          />
          Active phase
        </span>
      </div>

      {/* Seamless Vector Schematic - 360px x 110px */}
      <svg
        viewBox="0 0 360 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          overflow: 'visible'
        }}
        aria-label="Globe to Signal to Open Conversation Seamless Vector Schematic"
      >
        <defs>
          <linearGradient id="gPipeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="45%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#3E8F2A" />
          </linearGradient>

          <filter id="gPulseGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* -------------------------------------------------------------------------
            01. NODE 1: GLOBAL REACH (LEFT: x=44, y=48)
        ------------------------------------------------------------------------- */}
        <g transform="translate(44, 48)">
          {/* Wireframe Rotating Globe Rings */}
          <circle cx="0" cy="0" r="26" fill="#f8fafc" stroke="rgba(2, 132, 199, 0.35)" strokeWidth="1" strokeDasharray="3 3" />
          <ellipse cx="0" cy="0" rx="25" ry="10" fill="none" stroke="#0284c7" strokeWidth="1" opacity="0.75" />
          <ellipse cx="0" cy="0" rx="10" ry="25" fill="none" stroke="#0284c7" strokeWidth="1" opacity="0.75" />
          <line x1="-25" y1="0" x2="25" y2="0" stroke="#0284c7" strokeWidth="0.8" strokeDasharray="2 2" opacity="0.6" />
          <line x1="0" y1="-25" x2="0" y2="25" stroke="#0284c7" strokeWidth="0.8" strokeDasharray="2 2" opacity="0.6" />

          {/* Core Telemetry Node */}
          <circle cx="0" cy="0" r="12" fill="#001738" stroke="#0284c7" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="4" fill="#38bdf8">
            <animate attributeName="r" values="3;5.5;3" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite" />
          </circle>

          {/* Node Label */}
          <text x="0" y="38" textAnchor="middle" fill="#001738" fontSize="8.5" fontWeight="800" fontFamily="system-ui, sans-serif">
            GLOBAL CLIENT
          </text>
        </g>

        {/* -------------------------------------------------------------------------
            02. TRANSMISSION PIPELINE & FREQUENCY SIGNAL WAVES (CENTER)
        ------------------------------------------------------------------------- */}
        {/* Curved Flow Connector */}
        <path
          d="M 72 48 C 114 24, 162 24, 204 48"
          fill="none"
          stroke="rgba(2, 132, 199, 0.2)"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />

        {/* Baseline Direct Connection */}
        <line x1="72" y1="48" x2="204" y2="48" stroke="rgba(245, 158, 11, 0.35)" strokeWidth="1" />

        {/* Animated Sine Frequency Signal Wave */}
        <path
          d={`M 75 48 
              Q 95 ${48 - 10 * Math.sin(animTime * 4.5)}, 115 48 
              T 155 48 
              T 201 48`}
          fill="none"
          stroke="url(#gPipeGrad)"
          strokeWidth="2"
        />

        {/* Rapid Telemetry Pulse Packets */}
        <circle
          cx={`${75 + ((animTime * 65) % 120)}`}
          cy="48"
          r="2.8"
          fill="#f59e0b"
          filter="url(#gPulseGlow)"
        />
        <circle
          cx={`${75 + (((animTime + 0.5) * 65) % 120)}`}
          cy="48"
          r="2.4"
          fill="#3E8F2A"
        />

        {/* Center SLA Micro Capsule */}
        <g transform="translate(138, 48)">
          <rect x="-26" y="-9" width="68" height="18" rx="9" fill="#ffffff" stroke="rgba(245, 158, 11, 0.5)" strokeWidth="1" />
          <text x="8" y="3.5" textAnchor="middle" fill="#b45309" fontSize="7.5" fontWeight="800" fontFamily="monospace">
            QUICK RESPONSE
          </text>
        </g>

        {/* -------------------------------------------------------------------------
            03. NODE 2: OPEN CONVERSATION & PRACTICE LEADS (RIGHT: x=235, y=48)
        ------------------------------------------------------------------------- */}
        <g transform="translate(235, 48)">
          {/* Outer Pulsing Dialog Aura */}
          <circle cx="0" cy="0" r="26" fill="#f0fdf4" stroke="rgba(62, 143, 42, 0.35)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Primary Speech Bubble */}
          <rect x="-15" y="-13" width="20" height="15" rx="4" fill="#001738" stroke="#3E8F2A" strokeWidth="1.4" />
          <path d="M -9 2 L -12 7 L -6 2 Z" fill="#001738" stroke="#3E8F2A" strokeWidth="1" />

          {/* Secondary Speech Bubble */}
          <rect x="-2" y="-7" width="18" height="13" rx="4" fill="#3E8F2A" stroke="#ffffff" strokeWidth="1" />
          <path d="M 5 6 L 8 11 L 7 6 Z" fill="#3E8F2A" stroke="#ffffff" strokeWidth="0.8" />

          {/* Conversation Waveform lines */}
          <line x1="-11" y1="-6" x2="-2" y2="-6" stroke="#38bdf8" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="-11" y1="-2" x2="-5" y2="-2" stroke="#67C84A" strokeWidth="1.4" strokeLinecap="round" />

          {/* Node Label */}
          <text x="0" y="38" textAnchor="middle" fill="#001738" fontSize="8.5" fontWeight="800" fontFamily="system-ui, sans-serif">
            OPEN DIALOGUE
          </text>
        </g>

        {/* -------------------------------------------------------------------------
            04. PRACTICE SPECIALISTS POD ON THE RIGHT (x=308, y=48)
        ------------------------------------------------------------------------- */}
        <g transform="translate(308, 48)">
          <line x1="-42" y1="0" x2="-18" y2="0" stroke="rgba(62, 143, 42, 0.4)" strokeWidth="1.2" strokeDasharray="2 2" />

          {/* Practice Pod Capsule */}
          <rect x="-14" y="-19" width="58" height="38" rx="7" fill="#ffffff" stroke="rgba(2, 132, 199, 0.25)" strokeWidth="1" />
          <text x="15" y="-7" textAnchor="middle" fill="#001738" fontSize="7.5" fontWeight="800">1:1 DIRECT</text>
          <text x="15" y="3" textAnchor="middle" fill="#0284c7" fontSize="7" fontWeight="700">Practice Lead</text>
          <text x="15" y="13" textAnchor="middle" fill="#3E8F2A" fontSize="7" fontWeight="700">Mutual NDA</text>
        </g>
      </svg>

      {/* Integrated 1-Line Guarantee Footer */}
      <div
        style={{
          marginTop: '0.45rem',
          paddingTop: '0.45rem',
          borderTop: '1px solid rgba(2, 132, 199, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.74rem',
          color: '#475569',
          fontWeight: 600,
          paddingLeft: '0.25rem',
          paddingRight: '0.25rem'
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
          <span style={{ color: '#0284c7', fontWeight: 800 }}>✓</span> One integrated delivery model
        </span>
        <span style={{ color: 'rgba(0,0,0,0.15)' }}>•</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
          <span style={{ color: '#d97706', fontWeight: 800 }}>✓</span> Consistent quality across regions
        </span>
      </div>
    </div>
  );
};
