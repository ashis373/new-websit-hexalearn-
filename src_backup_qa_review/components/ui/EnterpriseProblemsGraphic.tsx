import React from 'react';

interface EnterpriseProblemsGraphicProps {
  className?: string;
}

/**
 * EnterpriseProblemsGraphic (Phase 3AXG.5D Semantic Clarity Refined)
 * 
 * Signature section-level graphic for the "Enterprise Problems We Solve" section.
 * Visual Metaphor:
 * Abstract Geometric Transformation:
 * Dispersed / Independent Challenges (Left) → Transformation / Alignment Core (Center) → Unified / Coordinated System Grid (Right)
 * 
 * Semantic clarity: 15–20% stronger contrast between left fragmentation and right structured cohesion.
 * Purely shape-based, zero line/trajectory networks, zero text labels.
 */
export const EnterpriseProblemsGraphic: React.FC<EnterpriseProblemsGraphicProps> = ({ className = '' }) => {
  return (
    <div
      className={`enterprise-problems-signature-graphic ${className}`}
      style={{
        width: '100%',
        maxWidth: '780px',
        margin: '0 auto 2.5rem',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        position: 'relative',
        zIndex: 1
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 780 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', maxHeight: '110px' }}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Restrained Cyan Glow Filter */}
          <filter id="epgShapeGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Center Transformation Aperture Core Gradient */}
          <linearGradient id="epgApertureGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity="0.3" />
            <stop offset="50%" stopColor="var(--brand-accent)" stopOpacity="0.85" />
            <stop offset="100%" stopColor="var(--brand-accent-vibrant)" stopOpacity="0.95" />
          </linearGradient>

          {/* Right Cohesive Structured Module Gradient */}
          <linearGradient id="epgStructuredGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-secondary)" />
            <stop offset="100%" stopColor="#000c22" />
          </linearGradient>

          {/* Left Fragmented Challenge Gradient */}
          <linearGradient id="epgFragmentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity="0.75" />
            <stop offset="100%" stopColor="var(--brand-secondary)" stopOpacity="0.5" />
          </linearGradient>
        </defs>

        {/* ========================================================================= */}
        {/* LEFT ZONE: DISPERSED / FRAGMENTED ENTERPRISE CHALLENGES                    */}
        {/* Distinct asymmetric rotations, varied scales, independent floating states */}
        {/* ========================================================================= */}
        <g className="epg-fragmented-zone">
          {/* Fragment 1: Angled diamond module */}
          <rect
            x="60"
            y="20"
            width="24"
            height="24"
            rx="6"
            transform="rotate(28 72 32)"
            fill="url(#epgFragmentGrad)"
            stroke="var(--brand-accent)"
            strokeOpacity="0.5"
            strokeWidth="1.2"
            className="epg-frag-1"
          />

          {/* Fragment 2: Offset elongated module */}
          <rect
            x="125"
            y="62"
            width="32"
            height="20"
            rx="6"
            transform="rotate(-16 141 72)"
            fill="url(#epgFragmentGrad)"
            stroke="var(--brand-accent)"
            strokeOpacity="0.4"
            strokeWidth="1"
            className="epg-frag-2"
          />

          {/* Fragment 3: Floating circular challenge node */}
          <circle
            cx="200"
            cy="26"
            r="11"
            fill="var(--brand-secondary)"
            stroke="var(--brand-accent-vibrant)"
            strokeWidth="1.2"
            opacity="0.8"
            className="epg-frag-3"
          />
          <circle cx="200" cy="26" r="3.5" fill="var(--brand-accent)" opacity="0.6" />

          {/* Fragment 4: Lower dispersed independent module */}
          <rect
            x="85"
            y="68"
            width="22"
            height="22"
            rx="5"
            transform="rotate(18 96 79)"
            fill="var(--brand-primary)"
            fillOpacity="0.45"
            stroke="var(--brand-accent)"
            strokeOpacity="0.3"
            strokeWidth="1"
            className="epg-frag-4"
          />

          {/* Fragment 5: Lateral stepping challenge module */}
          <rect
            x="228"
            y="54"
            width="26"
            height="26"
            rx="7"
            transform="rotate(10 241 67)"
            fill="var(--brand-secondary)"
            stroke="var(--brand-accent)"
            strokeWidth="1.2"
            className="epg-frag-5"
          />
        </g>

        {/* ========================================================================= */}
        {/* CENTER ZONE: ALIGNMENT & SYNCHRONIZATION APERTURE                          */}
        {/* Acts visually as the focal transformation moment: conversion & cohesion    */}
        {/* ========================================================================= */}
        <g className="epg-transformation-core">
          {/* Subtle Outer Concentric Orbit */}
          <circle
            cx="390"
            cy="55"
            r="42"
            fill="none"
            stroke="var(--brand-accent)"
            strokeOpacity="0.25"
            strokeWidth="1.2"
            strokeDasharray="4 6"
          />

          {/* Intermediate Precision Alignment Ring */}
          <circle
            cx="390"
            cy="55"
            r="28"
            fill="none"
            stroke="var(--brand-accent)"
            strokeOpacity="0.4"
            strokeWidth="1"
          />

          {/* Central Synchronizing Diamond Core */}
          <rect
            x="374"
            y="39"
            width="32"
            height="32"
            rx="8"
            transform="rotate(45 390 55)"
            fill="url(#epgApertureGrad)"
            filter="url(#epgShapeGlow)"
            opacity="0.9"
            className="epg-aperture-diamond"
          />

          {/* Concentric Center Anchor Node */}
          <circle
            cx="390"
            cy="55"
            r="12"
            fill="#001738"
            stroke="#ffffff"
            strokeWidth="1.2"
            opacity="0.85"
          />
          <circle
            cx="390"
            cy="55"
            r="3.5"
            fill="#ffffff"
          />
        </g>

        {/* ========================================================================= */}
        {/* RIGHT ZONE: COHESIVE, STRUCTURED & SYNCHRONIZED ARCHITECTURE               */}
        {/* Unified, perfectly aligned, stable enterprise modular system grid         */}
        {/* ========================================================================= */}
        <g className="epg-structured-grid">
          {/* Structural Backdrop Container */}
          <rect
            x="514"
            y="15"
            width="144"
            height="80"
            rx="12"
            fill="rgba(0, 23, 56, 0.4)"
            stroke="var(--brand-accent)"
            strokeOpacity="0.3"
            strokeWidth="1.2"
            className="epg-sync-container"
          />

          {/* Cohesive Block 1 (Top Left) */}
          <rect
            x="524"
            y="24"
            width="48"
            height="28"
            rx="6"
            fill="url(#epgStructuredGrad)"
            stroke="var(--brand-accent)"
            strokeWidth="1.2"
            className="epg-sync-block"
          />
          <rect x="532" y="32" width="12" height="12" rx="3" fill="var(--brand-accent)" fillOpacity="0.35" />

          {/* Cohesive Block 2 (Top Right) */}
          <rect
            x="580"
            y="24"
            width="68"
            height="28"
            rx="6"
            fill="url(#epgStructuredGrad)"
            stroke="var(--brand-accent)"
            strokeOpacity="0.75"
            strokeWidth="1.2"
            className="epg-sync-block"
          />
          <rect x="588" y="32" width="12" height="12" rx="3" fill="var(--brand-accent-vibrant)" fillOpacity="0.5" />

          {/* Cohesive Block 3 (Bottom Left) */}
          <rect
            x="524"
            y="58"
            width="68"
            height="28"
            rx="6"
            fill="url(#epgStructuredGrad)"
            stroke="var(--brand-accent)"
            strokeOpacity="0.75"
            strokeWidth="1.2"
            className="epg-sync-block"
          />
          <rect x="532" y="66" width="12" height="12" rx="3" fill="var(--brand-accent-vibrant)" fillOpacity="0.5" />

          {/* Cohesive Block 4 (Bottom Right) */}
          <rect
            x="600"
            y="58"
            width="48"
            height="28"
            rx="6"
            fill="url(#epgStructuredGrad)"
            stroke="var(--brand-accent)"
            strokeWidth="1.2"
            className="epg-sync-block"
          />
          <rect x="608" y="66" width="12" height="12" rx="3" fill="var(--brand-accent)" fillOpacity="0.35" />
        </g>
      </svg>

      <style>{`
        /* Subtle, intentional 9s Transformation Cycle */
        @keyframes epgFragShift {
          0%, 100% {
            transform: translate(0, 0);
          }
          40%, 60% {
            transform: translate(4px, -2px);
          }
        }

        @keyframes epgAperturePulse {
          0%, 100% {
            transform: rotate(45deg) scale(1);
            opacity: 0.9;
          }
          50% {
            transform: rotate(45deg) scale(1.06);
            opacity: 1;
          }
        }

        @keyframes epgSyncCohesion {
          0%, 100% {
            opacity: 0.95;
            filter: drop-shadow(0 0 0px transparent);
          }
          50% {
            opacity: 1;
            filter: drop-shadow(0 0 6px var(--border-accent));
          }
        }

        .epg-frag-1, .epg-frag-5 {
          animation: epgFragShift 9s ease-in-out infinite;
        }

        .epg-aperture-diamond {
          transform-origin: 390px 55px;
          animation: epgAperturePulse 9s ease-in-out infinite;
        }

        .epg-sync-container {
          animation: epgSyncCohesion 9s ease-in-out infinite;
        }

        @media (max-width: 768px) {
          .enterprise-problems-signature-graphic {
            display: none !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .epg-frag-1, .epg-frag-5, .epg-aperture-diamond, .epg-sync-container {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
};

