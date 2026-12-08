import React, { useState } from 'react';

interface CareersHeroGraphicProps {
  className?: string;
  onSelectDepartment?: (departmentKey: string) => void;
  onNavigateToJobs?: () => void;
}

export const CareersHeroGraphic: React.FC<CareersHeroGraphicProps> = ({
  className = '',
  onSelectDepartment,
  onNavigateToJobs
}) => {
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

  return (
    <div
      className={`careers-hero-graphic ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '780px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        userSelect: 'none',
        borderRadius: '24px',
        background: 'radial-gradient(ellipse at 25% 45%, rgba(0, 48, 105, 0.38) 0%, rgba(0, 12, 34, 0.92) 65%, #00081a 100%)',
        border: '1px solid rgba(0, 210, 212, 0.28)',
        boxShadow: '0 30px 80px rgba(0, 4, 16, 0.95), 0 0 60px rgba(0, 210, 212, 0.15)',
        padding: '1.4rem 1.25rem 1rem',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
    >
      {/* Ambient Volumetric Nebula Glows */}
      <div
        style={{
          position: 'absolute',
          top: '2%',
          right: '6%',
          width: '420px',
          height: '420px',
          background: 'radial-gradient(circle, rgba(103, 200, 74, 0.25) 0%, rgba(0, 210, 212, 0.15) 45%, transparent 70%)',
          filter: 'blur(55px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '6%',
          left: '6%',
          width: '340px',
          height: '340px',
          background: 'radial-gradient(circle, rgba(0, 210, 212, 0.18) 0%, rgba(0, 69, 147, 0.16) 50%, transparent 75%)',
          filter: 'blur(55px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      {/* SVG Vector Canvas */}
      <svg
        viewBox="0 0 900 550"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          maxHeight: '530px',
          position: 'relative',
          zIndex: 1,
          filter: 'drop-shadow(0 20px 45px rgba(0, 8, 24, 0.75))'
        }}
      >
        <defs>
          {/* ================= 5-TIER STEP GRADIENTS ================= */}
          <linearGradient id="treadGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d2d4" />
            <stop offset="100%" stopColor="#0ea5e9" />
          </linearGradient>

          <linearGradient id="treadGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>

          <linearGradient id="treadGrad3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#2dd4bf" />
          </linearGradient>

          <linearGradient id="treadGrad4" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2dd4bf" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>

          <linearGradient id="treadGrad5" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          <linearGradient id="riserFrontDark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#002b5c" />
            <stop offset="100%" stopColor="#001430" />
          </linearGradient>

          <linearGradient id="riserSideDark" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#001026" />
            <stop offset="100%" stopColor="#000814" />
          </linearGradient>

          <linearGradient id="stairCircuitContinuous" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d2d4" />
            <stop offset="25%" stopColor="#38bdf8" />
            <stop offset="55%" stopColor="#2dd4bf" />
            <stop offset="80%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          {/* ================= PRACTITIONER GRADIENTS ================= */}
          <linearGradient id="suitJacketGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="60%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#004593" />
          </linearGradient>

          <linearGradient id="trousersGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#003566" />
            <stop offset="100%" stopColor="#001d3d" />
          </linearGradient>

          <linearGradient id="shoesGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#001838" />
          </linearGradient>

          <linearGradient id="briefcaseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00b4d8" />
            <stop offset="100%" stopColor="#0077b6" />
          </linearGradient>

          {/* ================= HEXALEARN CAMPUS BUILDING GRADIENTS ================= */}
          <linearGradient id="buildingGlassDark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(0, 32, 68, 0.95)" />
            <stop offset="100%" stopColor="rgba(0, 12, 30, 0.98)" />
          </linearGradient>

          <linearGradient id="buildingPodiumTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#003566" />
            <stop offset="100%" stopColor="#001d3d" />
          </linearGradient>

          <linearGradient id="buildingPodiumFront" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#001d3d" />
            <stop offset="100%" stopColor="#000b1a" />
          </linearGradient>

          {/* ================= CARDS & ORBS GRADIENTS ================= */}
          <linearGradient id="cardCyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(0, 36, 75, 0.94)" />
            <stop offset="100%" stopColor="rgba(0, 14, 34, 0.98)" />
          </linearGradient>

          <linearGradient id="cardGreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(8, 44, 26, 0.95)" />
            <stop offset="100%" stopColor="rgba(2, 20, 12, 0.98)" />
          </linearGradient>

          <linearGradient id="cardAmberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(48, 30, 4, 0.95)" />
            <stop offset="100%" stopColor="rgba(18, 10, 2, 0.98)" />
          </linearGradient>

          <linearGradient id="cardBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(12, 32, 70, 0.94)" />
            <stop offset="100%" stopColor="rgba(2, 12, 32, 0.98)" />
          </linearGradient>

          <linearGradient id="cardTealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(4, 38, 34, 0.95)" />
            <stop offset="100%" stopColor="rgba(1, 16, 14, 0.98)" />
          </linearGradient>

          {/* ================= FILTERS ================= */}
          <filter id="crispNeonGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="campusNeonGlow" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="5" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="cardElevationShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="rgba(0, 4, 16, 0.85)" />
          </filter>

          {/* Crisp High-Legibility Text Rules */}
          <style>{`
            text {
              text-rendering: optimizeLegibility;
              -webkit-font-smoothing: antialiased;
              -moz-osx-font-smoothing: grayscale;
              filter: none !important;
              text-shadow: none !important;
            }
          `}</style>
        </defs>

        {/* ========================================================================= */}
        {/* 1. TECHNICAL LINE GRAPHICS & CALIBRATION MATRIX                           */}
        {/* ========================================================================= */}
        <g opacity="0.3" stroke="#00d2d4" strokeWidth="1">
          <circle cx="710" cy="115" r="145" strokeDasharray="3 7" />
          <circle cx="710" cy="115" r="95" strokeDasharray="2 5" />
          <line x1="565" y1="115" x2="855" y2="115" strokeDasharray="4 6" />
          <line x1="710" y1="-30" x2="710" y2="260" strokeDasharray="4 6" />

          {/* Wireframe Globe Sphere (Far Right) */}
          <g transform="translate(800, 205)" stroke="#38bdf8" opacity="0.75">
            <circle cx="0" cy="0" r="34" strokeDasharray="3 3" />
            <ellipse cx="0" cy="0" rx="34" ry="13" />
            <ellipse cx="0" cy="0" rx="13" ry="34" />
            <line x1="-34" y1="0" x2="34" y2="0" />
            <line x1="0" y1="-34" x2="0" y2="34" />
          </g>

          {/* Arc Buslines */}
          <path
            d="M 280 120 C 400 50, 600 40, 680 115"
            stroke="url(#stairCircuitContinuous)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />

          {/* 5-Discipline Continuous Connecting Line (10px from cards at x=40) */}
          <path
            d="M 30 52 L 30 288 C 30 365, 100 420, 200 420 L 390 420"
            stroke="url(#stairCircuitContinuous)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* 10px Connectors to Each Discipline Card (x: 30 to 40) */}
          <line x1="30" y1="72" x2="40" y2="72" stroke="#00d2d4" strokeWidth="1.5" />
          <line x1="30" y1="126" x2="40" y2="126" stroke="#67C84A" strokeWidth="1.5" />
          <line x1="30" y1="180" x2="40" y2="180" stroke="#ffcd26" strokeWidth="1.5" />
          <line x1="30" y1="234" x2="40" y2="234" stroke="#38bdf8" strokeWidth="1.5" />
          <line x1="30" y1="288" x2="40" y2="288" stroke="#2dd4bf" strokeWidth="1.5" />

          {/* Junction Dots on 10px Line */}
          <circle cx="30" cy="72" r="3" fill="#00d2d4" filter="url(#crispNeonGlow)" />
          <circle cx="30" cy="126" r="3.5" fill="#67C84A" filter="url(#crispNeonGlow)" />
          <circle cx="30" cy="180" r="3" fill="#ffcd26" filter="url(#crispNeonGlow)" />
          <circle cx="30" cy="234" r="3" fill="#38bdf8" filter="url(#crispNeonGlow)" />
          <circle cx="30" cy="288" r="3" fill="#2dd4bf" filter="url(#crispNeonGlow)" />

          <path
            d="M 390 420 C 460 465, 560 470, 650 420 C 720 375, 780 355, 840 295"
            stroke="url(#stairCircuitContinuous)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>

        {/* Junction Dots on Buslines */}
        <circle cx="320" cy="420" r="4.5" fill="#00d2d4" filter="url(#crispNeonGlow)" />
        <circle cx="390" cy="420" r="5" fill="#67C84A" filter="url(#crispNeonGlow)" />
        <circle cx="830" cy="315" r="4" fill="#a3e635" />

        {/* ========================================================================= */}
        {/* 2. 5-TIER NEON STAIRCASE (CONNECTING DIRECTLY TO HEXALEARN OFFICE CAMPUS)  */}
        {/* ========================================================================= */}
        {/* Step 1: Base Tier (Y: 415 -> Y: 368) */}
        <g>
          <polygon points="210,415 290,415 290,368 210,368" fill="url(#riserFrontDark)" stroke="#00d2d4" strokeWidth="1" />
          <polygon points="290,415 315,398 315,351 290,368" fill="url(#riserSideDark)" />
          <polygon points="200,368 290,368 315,351 225,351" fill="url(#treadGrad1)" />
          <line x1="200" y1="368" x2="290" y2="368" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" filter="url(#crispNeonGlow)" />
        </g>

        {/* Step 2: Foundation Tier (Y: 368 -> Y: 321) */}
        <g>
          <polygon points="290,368 370,368 370,321 290,321" fill="url(#riserFrontDark)" stroke="#0ea5e9" strokeWidth="1" />
          <polygon points="370,368 395,351 395,304 370,321" fill="url(#riserSideDark)" />
          <polygon points="280,321 370,321 395,304 305,304" fill="url(#treadGrad2)" />
          <line x1="280" y1="321" x2="370" y2="321" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" filter="url(#crispNeonGlow)" />
        </g>

        {/* Step 3: Pod Collaboration Tier (Y: 321 -> Y: 274) - PRACTITIONER STANDS PROUDLY HERE */}
        <g>
          <polygon points="370,321 450,321 450,274 370,274" fill="url(#riserFrontDark)" stroke="#38bdf8" strokeWidth="1" />
          <polygon points="450,321 475,304 475,257 450,274" fill="url(#riserSideDark)" />
          <polygon points="360,274 450,274 485,257 385,257" fill="url(#treadGrad3)" />
          <line x1="360" y1="274" x2="450" y2="274" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" filter="url(#crispNeonGlow)" />
        </g>

        {/* Step 4: Craft Mastery Tier (Y: 274 -> Y: 227) */}
        <g>
          <polygon points="450,274 530,274 530,227 450,227" fill="url(#riserFrontDark)" stroke="#2dd4bf" strokeWidth="1" />
          <polygon points="530,274 555,257 555,210 530,227" fill="url(#riserSideDark)" />
          <polygon points="440,227 530,227 555,210 465,210" fill="url(#treadGrad4)" />
          <line x1="440" y1="227" x2="530" y2="227" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" filter="url(#crispNeonGlow)" />
        </g>

        {/* Step 5: Final Stair to Campus (Y: 227 -> Y: 180) */}
        <g>
          <polygon points="530,227 610,227 610,180 530,180" fill="url(#riserFrontDark)" stroke="#10b981" strokeWidth="1" />
          <polygon points="610,227 635,210 635,163 610,180" fill="url(#riserSideDark)" />
          <polygon points="520,180 610,180 635,163 545,163" fill="url(#treadGrad5)" />
          <line x1="520" y1="180" x2="610" y2="180" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" filter="url(#crispNeonGlow)" />
        </g>

        {/* Continuous 5-Step Staircase Neon Circuit Rail (Leading directly to Campus Podium) */}
        <path
          d="M 200 415 
             L 290 415 
             L 290 368 
             L 370 368 
             L 370 321 
             L 450 321 
             L 450 274 
             L 530 274 
             L 530 227 
             L 610 227 
             L 610 180 
             L 660 180"
          stroke="url(#stairCircuitContinuous)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#crispNeonGlow)"
        />

        {/* ========================================================================= */}
        {/* 3. HEXALEARN HEADQUARTERS & OFFICE CAMPUS (STANDING AT TOP OF STAIR 5)    */}
        {/* ========================================================================= */}
        <g transform="translate(600, 170)">
          {/* Animated Ambient Telemetry Halo Rings */}
          <circle cx="65" cy="-80" r="75" stroke="rgba(103, 200, 74, 0.22)" strokeWidth="1.2" strokeDasharray="4 4">
            <animate attributeName="r" values="60;85;60" dur="3.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.7;0.15;0.7" dur="3.5s" repeatCount="indefinite" />
          </circle>

          {/* 3D ISOMETRIC ILLUMINATED BASE PLATFORM */}
          <g transform="translate(5, -15)">
            {/* Top Isometric Diamond Base Floor */}
            <polygon
              points="80,-15 170,10 80,35 -10,10"
              fill="url(#buildingPodiumTop)"
              stroke="#00d2d4"
              strokeWidth="1.8"
            />
            {/* Front Left Shaded Platform Drop */}
            <polygon
              points="-10,10 80,35 80,48 -10,23"
              fill="url(#buildingPodiumFront)"
              stroke="#67C84A"
              strokeWidth="1.4"
            />
            {/* Front Right Shaded Platform Drop */}
            <polygon
              points="80,35 170,10 170,23 80,48"
              fill="#000c1e"
              stroke="#00d2d4"
              strokeWidth="1.2"
            />
            {/* Inner Glowing Neon Circuit Inlay */}
            <polygon
              points="80,-6 150,10 80,26 10,10"
              fill="rgba(0, 210, 212, 0.12)"
              stroke="#67C84A"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <polygon
              points="80,0 120,10 80,20 40,10"
              fill="rgba(0, 210, 212, 0.3)"
              stroke="#00d2d4"
              strokeWidth="1.2"
            />
          </g>

          {/* 3-TOWER MODERN OFFICE CAMPUS STRUCTURE */}
          {/* ======================================= */}

          {/* TOWER 1: LEFT WING SKYSCRAPER */}
          <g transform="translate(5, -135)">
            <rect
              x="0"
              y="0"
              width="44"
              height="115"
              rx="4"
              fill="url(#buildingGlassDark)"
              stroke="#00d2d4"
              strokeWidth="1.8"
            />
            {/* Window Matrix Grid Lines */}
            <line x1="0" y1="28" x2="44" y2="28" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1" strokeDasharray="3 2" />
            <line x1="0" y1="56" x2="44" y2="56" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1" strokeDasharray="3 2" />
            <line x1="0" y1="84" x2="44" y2="84" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1" strokeDasharray="3 2" />
            <line x1="22" y1="0" x2="22" y2="115" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1" />
            {/* Top Roof Edge Highlight */}
            <line x1="0" y1="0" x2="44" y2="0" stroke="#00d2d4" strokeWidth="2.5" strokeLinecap="round" filter="url(#crispNeonGlow)" />
            {/* Windows Glow */}
            <rect x="5" y="8" width="12" height="15" rx="2" fill="rgba(0, 210, 212, 0.25)" />
            <rect x="27" y="36" width="12" height="15" rx="2" fill="rgba(0, 210, 212, 0.2)" />
            <rect x="5" y="64" width="12" height="15" rx="2" fill="rgba(0, 210, 212, 0.25)" />
          </g>

          {/* TOWER 2: RIGHT WING SKYSCRAPER */}
          <g transform="translate(121, -135)">
            <rect
              x="0"
              y="0"
              width="44"
              height="115"
              rx="4"
              fill="url(#buildingGlassDark)"
              stroke="#00d2d4"
              strokeWidth="1.8"
            />
            {/* Window Matrix Grid Lines */}
            <line x1="0" y1="28" x2="44" y2="28" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1" strokeDasharray="3 2" />
            <line x1="0" y1="56" x2="44" y2="56" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1" strokeDasharray="3 2" />
            <line x1="0" y1="84" x2="44" y2="84" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1" strokeDasharray="3 2" />
            <line x1="22" y1="0" x2="22" y2="115" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1" />
            {/* Top Roof Edge Highlight */}
            <line x1="0" y1="0" x2="44" y2="0" stroke="#00d2d4" strokeWidth="2.5" strokeLinecap="round" filter="url(#crispNeonGlow)" />
            {/* Windows Glow */}
            <rect x="27" y="8" width="12" height="15" rx="2" fill="rgba(0, 210, 212, 0.2)" />
            <rect x="5" y="36" width="12" height="15" rx="2" fill="rgba(0, 210, 212, 0.25)" />
            <rect x="27" y="64" width="12" height="15" rx="2" fill="rgba(0, 210, 212, 0.2)" />

            {/* Right-Side Output Busline Nodes */}
            <g transform="translate(44, 0)">
              <line x1="0" y1="25" x2="16" y2="25" stroke="#00d2d4" strokeWidth="1.5" />
              <circle cx="16" cy="25" r="3" fill="#00d2d4" />
              <line x1="0" y1="55" x2="22" y2="55" stroke="#38bdf8" strokeWidth="1.5" />
              <circle cx="22" cy="55" r="3" fill="#38bdf8" />
              <line x1="0" y1="85" x2="26" y2="85" stroke="#67C84A" strokeWidth="1.5" />
              <circle cx="26" cy="85" r="3.5" fill="#67C84A" filter="url(#crispNeonGlow)" />
            </g>
          </g>

          {/* TOWER 3: CENTER MAIN HEADQUARTERS TOWER (TALLEST WITH PEAKED CROWN) */}
          <g transform="translate(45, -170)">
            {/* Main Center Building Body with Peaked Roof */}
            <path
              d="M 0 28 
                 L 40 0 
                 L 80 28 
                 L 80 155 
                 L 0 155 
                 Z"
              fill="url(#buildingGlassDark)"
              stroke="#67C84A"
              strokeWidth="2.5"
              filter="url(#campusNeonGlow)"
            />

            {/* Inner Architectural Bevel Frame */}
            <path
              d="M 8 34 
                 L 40 12 
                 L 72 34 
                 L 72 150 
                 L 8 150 
                 Z"
              fill="none"
              stroke="rgba(0, 210, 212, 0.5)"
              strokeWidth="1.2"
            />

            {/* PROMINENT HEXALEARN FAVICON (NO RECTANGULAR BOX, LARGE & CRISP) */}
            <g transform="translate(40, 66)">
              {/* Subtle Backlight Aura */}

              {/* Official HexaLearn Favicon Logo Icon (Enlarged & Prominently Centered) */}
              <image
                href={`${cleanBaseUrl}hexalearn-favicon.png`}
                x="-20"
                y="-28"
                width="48"
                height="56"
                preserveAspectRatio="xMidYMid meet"
              />
            </g>

            {/* Architectural Floor Division Lines */}
            <line x1="12" y1="102" x2="68" y2="102" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1" />
            <line x1="12" y1="116" x2="68" y2="116" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1" />
            <line x1="8" y1="130" x2="72" y2="130" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1" />
            <line x1="8" y1="142" x2="72" y2="142" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1" />
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 4. PROMINENT PRACTITIONER HERO (Grounded on Step 3 Y: 274)                */}
        {/* ========================================================================= */}
        <g transform="translate(390, 108) scale(1.3)">
          {/* Ground Foot Contact Shadow on Step 3 Tread */}
          <ellipse cx="20" cy="128" rx="28" ry="5.5" fill="rgba(0, 8, 26, 0.75)" filter="blur(3.5px)" />

          {/* HEAD & HAIR (Stylized Profile Looking Upward Toward HexaLearn Campus) */}
          <g transform="translate(18, 0)">
            <ellipse cx="12" cy="12" rx="10" ry="11" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5" />
            <path
              d="M 4 10 C 4 3, 14 -1, 21 2 C 23 6, 22 10, 19 11 C 17 6, 11 6, 8 12 Z"
              fill="#002b5c"
            />
            <path d="M 15 10 C 17 12, 17 15, 15 17" stroke="#38bdf8" strokeWidth="1.3" fill="none" />
          </g>

          {/* NECK & SHIRT COLLAR */}
          <g transform="translate(25, 20)">
            <polygon points="2,0 8,0 7,6 3,6" fill="#38bdf8" />
            <polygon points="4,2 6,2 5,6" fill="#ffffff" />
          </g>

          {/* TORSO & TAILORED SUIT JACKET */}
          <g transform="translate(16, 26)">
            <path
              d="M 4 0 
                 C 11 -2, 21 -2, 28 0 
                 L 32 42 
                 L 0 42 
                 Z"
              fill="url(#suitJacketGrad)"
              stroke="#38bdf8"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M 9 0 L 16 18 L 23 0" stroke="#00d2d4" strokeWidth="1.5" fill="rgba(0, 210, 212, 0.2)" />
            <line x1="16" y1="18" x2="16" y2="42" stroke="#00d2d4" strokeWidth="1.5" />
            <line x1="6" y1="14" x2="11" y2="14" stroke="#67C84A" strokeWidth="1.6" strokeLinecap="round" />
          </g>

          {/* LEGS & PANTS (Both Feet Firmly Grounded on Step 3 - Y: 274) */}
          <g transform="translate(16, 68)">
            {/* Left Leg (Support Leg) */}
            <path
              d="M 6 0 
                 L 4 28 
                 L 2 54 
                 L 14 54 
                 L 14 28 
                 L 15 0 
                 Z"
              fill="url(#trousersGrad)"
              stroke="#00d2d4"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Left Shoe */}
            <path
              d="M -1 54 L 17 54 L 15 58 L -3 58 Z"
              fill="url(#shoesGrad)"
              stroke="#38bdf8"
              strokeWidth="1.2"
            />
            <line x1="-3" y1="58" x2="17" y2="58" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" />

            {/* Right Leg (Forward Stance Leg) */}
            <path
              d="M 17 0 
                 L 20 28 
                 L 22 54 
                 L 34 54 
                 L 30 28 
                 L 26 0 
                 Z"
              fill="url(#trousersGrad)"
              stroke="#38bdf8"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Right Shoe */}
            <path
              d="M 19 54 L 37 54 L 35 58 L 17 58 Z"
              fill="url(#shoesGrad)"
              stroke="#38bdf8"
              strokeWidth="1.2"
            />
            <line x1="17" y1="58" x2="37" y2="58" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" filter="url(#crispNeonGlow)" />
          </g>

          {/* LEFT ARM & FOLIO BRIEFCASE */}
          <g transform="translate(14, 28)">
            <path
              d="M 6 5 L -2 30 L 3 32 L 12 7 Z"
              fill="url(#suitJacketGrad)"
              stroke="#38bdf8"
              strokeWidth="1.4"
            />
            <circle cx="0" cy="34" r="3" fill="#38bdf8" />

            {/* Folio Briefcase */}
            <g transform="translate(-14, 32)">
              <rect
                x="0"
                y="0"
                width="26"
                height="19"
                rx="3.5"
                fill="url(#briefcaseGrad)"
                stroke="#ffffff"
                strokeWidth="1.4"
                filter="url(#crispNeonGlow)"
              />
              <path d="M 8 0 L 8 -3.5 C 8 -5.5, 18 -5.5, 18 -3.5 L 18 0" stroke="#ffffff" strokeWidth="1.5" fill="none" />
              <circle cx="13" cy="9.5" r="2" fill="#ffffff" />
              <line x1="3" y1="9.5" x2="8" y2="9.5" stroke="#67C84A" strokeWidth="1.3" />
              <line x1="18" y1="9.5" x2="23" y2="9.5" stroke="#67C84A" strokeWidth="1.3" />
            </g>
          </g>

          {/* RIGHT ARM (Pointing Upward Toward HexaLearn Campus Peak) */}
          <g transform="translate(38, 28)">
            <path
              d="M 0 4 L 15 16 L 27 6 L 24 2 L 13 10 L 4 1 Z"
              fill="url(#suitJacketGrad)"
              stroke="#38bdf8"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <circle cx="27" cy="6" r="3" fill="#38bdf8" />
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 5. 5 SLEEK DISCIPLINE CARDS (CRYSTAL CLEAR, ZERO TEXT GLOW)               */}
        {/* ========================================================================= */}
        {/* Card 1: eLearning & LXD */}
        <g
          transform="translate(40, 52)"
          style={{ cursor: 'pointer', transition: 'transform 0.2s ease' }}
          onClick={() => {
            if (onSelectDepartment) onSelectDepartment('eLearning');
            if (onNavigateToJobs) onNavigateToJobs();
          }}
          onMouseEnter={() => setActiveCard('elearning')}
          onMouseLeave={() => setActiveCard(null)}
        >
          {/* Solid High-Contrast Card Background */}
          <rect
            x="0"
            y="0"
            width="216"
            height="40"
            rx="8"
            fill="#031633"
            stroke={activeCard === 'elearning' ? '#00d2d4' : 'rgba(0, 210, 212, 0.55)'}
            strokeWidth={activeCard === 'elearning' ? 2 : 1.2}
          />
          {/* Crisp Icon Frame */}
          <rect x="6" y="6" width="28" height="28" rx="6" fill="rgba(0, 210, 212, 0.2)" stroke="#00d2d4" strokeWidth="1" />
          <polygon points="12,19 20,15 28,19 20,23" fill="#00d2d4" />
          <path d="M 15 21 L 15 24 C 15 26, 25 26, 25 24 L 25 21" stroke="#00d2d4" strokeWidth="1.3" fill="none" />
          <line x1="27" y1="19" x2="27" y2="24" stroke="#ffffff" strokeWidth="1.2" />

          {/* Crisp, Pure White Typography */}
          <text
            x="44"
            y="20"
            dominantBaseline="central"
            fill="#ffffff"
            fontSize="13"
            fontWeight="700"
            letterSpacing="0.02em"
            fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
          >
            eLearning & LXD
          </text>
        </g>

        {/* Card 2: Software Engineering */}
        <g
          transform="translate(40, 106)"
          style={{ cursor: 'pointer', transition: 'transform 0.2s ease' }}
          onClick={() => {
            if (onSelectDepartment) onSelectDepartment('Software');
            if (onNavigateToJobs) onNavigateToJobs();
          }}
          onMouseEnter={() => setActiveCard('software')}
          onMouseLeave={() => setActiveCard(null)}
        >
          {/* Solid High-Contrast Card Background */}
          <rect
            x="0"
            y="0"
            width="216"
            height="40"
            rx="8"
            fill="#021c16"
            stroke={activeCard === 'software' ? '#67C84A' : 'rgba(103, 200, 74, 0.55)'}
            strokeWidth={activeCard === 'software' ? 2 : 1.2}
          />
          {/* Crisp Icon Frame */}
          <rect x="6" y="6" width="28" height="28" rx="6" fill="rgba(103, 200, 74, 0.2)" stroke="#67C84A" strokeWidth="1" />
          <path d="M 16 15 L 12 20 L 16 25" stroke="#67C84A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M 24 15 L 28 20 L 24 25" stroke="#67C84A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <line x1="21" y1="14" x2="19" y2="26" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />

          {/* Crisp, Pure White Typography */}
          <text
            x="44"
            y="20"
            dominantBaseline="central"
            fill="#ffffff"
            fontSize="13"
            fontWeight="700"
            letterSpacing="0.02em"
            fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
          >
            Software Engineering
          </text>
        </g>

        {/* Card 3: Multimedia & Creative */}
        <g
          transform="translate(40, 160)"
          style={{ cursor: 'pointer', transition: 'transform 0.2s ease' }}
          onClick={() => {
            if (onSelectDepartment) onSelectDepartment('Multimedia');
            if (onNavigateToJobs) onNavigateToJobs();
          }}
          onMouseEnter={() => setActiveCard('multimedia')}
          onMouseLeave={() => setActiveCard(null)}
        >
          {/* Solid High-Contrast Card Background */}
          <rect
            x="0"
            y="0"
            width="216"
            height="40"
            rx="8"
            fill="#1f1502"
            stroke={activeCard === 'multimedia' ? '#ffcd26' : 'rgba(255, 205, 38, 0.55)'}
            strokeWidth={activeCard === 'multimedia' ? 2 : 1.2}
          />
          {/* Crisp Icon Frame */}
          <rect x="6" y="6" width="28" height="28" rx="6" fill="rgba(255, 205, 38, 0.2)" stroke="#ffcd26" strokeWidth="1" />
          <polygon points="20,13 26,16.5 20,20 14,16.5" fill="#ffcd26" stroke="#ffffff" strokeWidth="0.8" />
          <polygon points="14,16.5 20,20 20,27 14,23.5" fill="rgba(255, 205, 38, 0.5)" stroke="#ffcd26" strokeWidth="0.8" />
          <polygon points="20,20 26,16.5 26,23.5 20,27" fill="rgba(255, 205, 38, 0.9)" stroke="#ffcd26" strokeWidth="0.8" />

          {/* Crisp, Pure White Typography */}
          <text
            x="44"
            y="20"
            dominantBaseline="central"
            fill="#ffffff"
            fontSize="13"
            fontWeight="700"
            letterSpacing="0.02em"
            fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
          >
            Multimedia
          </text>
        </g>

        {/* Card 4: Digital Marketing & Growth */}
        <g
          transform="translate(40, 214)"
          style={{ cursor: 'pointer', transition: 'transform 0.2s ease' }}
          onClick={() => {
            if (onSelectDepartment) onSelectDepartment('Marketing');
            if (onNavigateToJobs) onNavigateToJobs();
          }}
          onMouseEnter={() => setActiveCard('growth')}
          onMouseLeave={() => setActiveCard(null)}
        >
          {/* Solid High-Contrast Card Background */}
          <rect
            x="0"
            y="0"
            width="216"
            height="40"
            rx="8"
            fill="#021838"
            stroke={activeCard === 'growth' ? '#38bdf8' : 'rgba(56, 189, 248, 0.55)'}
            strokeWidth={activeCard === 'growth' ? 2 : 1.2}
          />
          {/* Crisp Icon Frame */}
          <rect x="6" y="6" width="28" height="28" rx="6" fill="rgba(56, 189, 248, 0.2)" stroke="#38bdf8" strokeWidth="1" />
          <path d="M 13 25 L 18 20 L 21 22 L 27 15" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <polyline points="23,15 27,15 27,19" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />

          {/* Crisp, Pure White Typography */}
          <text
            x="44"
            y="20"
            dominantBaseline="central"
            fill="#ffffff"
            fontSize="12.5"
            fontWeight="700"
            letterSpacing="0.02em"
            fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
          >
            Digital Growth
          </text>
        </g>

        {/* Card 5: QA & Quality Engineering */}
        <g
          transform="translate(40, 268)"
          style={{ cursor: 'pointer', transition: 'transform 0.2s ease' }}
          onClick={() => {
            if (onSelectDepartment) onSelectDepartment('QA');
            if (onNavigateToJobs) onNavigateToJobs();
          }}
          onMouseEnter={() => setActiveCard('qa')}
          onMouseLeave={() => setActiveCard(null)}
        >
          {/* Solid High-Contrast Card Background */}
          <rect
            x="0"
            y="0"
            width="216"
            height="40"
            rx="8"
            fill="#021c19"
            stroke={activeCard === 'qa' ? '#2dd4bf' : 'rgba(45, 212, 191, 0.55)'}
            strokeWidth={activeCard === 'qa' ? 2 : 1.2}
          />
          {/* Crisp Icon Frame */}
          <rect x="6" y="6" width="28" height="28" rx="6" fill="rgba(45, 212, 191, 0.2)" stroke="#2dd4bf" strokeWidth="1" />
          <path d="M 20 13 L 25 15.5 C 25 21, 20 25.5, 20 25.5 C 20 25.5, 15 21, 15 15.5 Z" fill="rgba(45, 212, 191, 0.25)" stroke="#2dd4bf" strokeWidth="1.4" />
          <polyline points="17.5,19.5 19.5,21.5 23,17" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />

          {/* Crisp, Pure White Typography */}
          <text
            x="44"
            y="20"
            dominantBaseline="central"
            fill="#ffffff"
            fontSize="12.5"
            fontWeight="700"
            letterSpacing="0.02em"
            fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
          >
            Quality Assurance
          </text>
        </g>
      </svg>
    </div>
  );
};
