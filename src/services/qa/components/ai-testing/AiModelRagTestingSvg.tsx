import React from 'react';

interface AiModelRagTestingSvgProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * AiModelRagTestingSvg
 * High-impact, responsive architecture diagram for AI Model & RAG Output Testing.
 * Transparent outer container floating directly on HexaLearn's dark canvas.
 *
 * Architecture based on user specification:
 * - Far Left: 3 Ingestion Sources (Structured Spec Node, Corpus Document, API Chip)
 * - Left: Natural-Language Requirements Card + Vector Database sync
 * - Center: RAG Layer with animated rotating neural flower emblem + LLM Core + FAISS Vector Index
 * - Right: Generated Test Cases (JSON assertions) + Coverage Map (Metrics + 4x4 Glowing Test Heatmap) + CI/CD Infinity loop
 * - Animated streaming connector traces, pulsing nodes, and live blinking telemetry
 */
export const AiModelRagTestingSvg: React.FC<AiModelRagTestingSvgProps> = ({
  className = '',
  style
}) => {
  return (
    <div
      className={`ai-rag-testing-svg-wrap ${className}`}
      style={{
        width: '100%',
        maxWidth: '840px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '20px',
        boxShadow: '0 30px 70px -15px rgba(0, 0, 0, 0.7), 0 0 50px rgba(0, 210, 212, 0.12)',
        border: '1.5px solid rgba(0, 210, 212, 0.30)',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse 90% 80% at 50% 20%, rgba(6, 26, 56, 0.95) 0%, rgba(2, 12, 28, 0.98) 100%)',
        backdropFilter: 'blur(16px)',
        padding: '16px',
        boxSizing: 'border-box',
        ...style
      }}
      aria-label="AI Model and RAG Output Testing architecture pipeline showing requirements ingestion, RAG and LLM validation, automated test cases, and coverage mapping"
      role="img"
    >
      <svg
        viewBox="0 0 980 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          userSelect: 'none'
        }}
        shapeRendering="geometricPrecision"
        textRendering="geometricPrecision"
      >
        <defs>
          <style>{`
            .rag-stream-cyan {
              stroke-dasharray: 6 6;
              animation: none;
            }
            .rag-stream-green {
              stroke-dasharray: 6 6;
              animation: none;
            }
            .rag-flower-cw {
              transform-origin: 505px 185px;
              animation: none;
            }
            .rag-flower-ccw {
              transform-origin: 505px 185px;
              animation: none;
            }
            .rag-core-pulse {
              transform-origin: 505px 185px;
              animation: none;
            }
            .rag-matrix-dot-1 {
              fill: #10b981;
              opacity: 0.9;
              animation: none;
            }
            .rag-matrix-dot-2 {
              fill: #00d2d4;
              opacity: 0.85;
              animation: none;
            }
            .rag-infinity-loop {
              stroke: #00d2d4;
              opacity: 0.85;
              animation: none;
            }
          `}</style>

          {/* Gradients */}
          <linearGradient id="ragCardBgDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#031b3b" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#010e24" stopOpacity="0.98" />
          </linearGradient>

          <linearGradient id="ragCyanGreenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d2d4" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>

          <linearGradient id="ragEmblemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d2d4" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>

          <linearGradient id="ragAmberDocGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>

          {/* Drop Shadows */}
          <filter id="ragShadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000614" floodOpacity="0.85" />
          </filter>

          <filter id="ragGlowCyan" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#00d2d4" floodOpacity="0.65" />
          </filter>

          <filter id="ragGlowEmblem" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="#00d2d4" floodOpacity="0.75" />
          </filter>

          {/* Arrowhead Markers */}
          <marker id="ragArrowCyan" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#00d2d4" />
          </marker>
          <marker id="ragArrowGreen" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#10b981" />
          </marker>
        </defs>

        {/* Ambient Subtle Radial Backdrops */}
        <circle cx="240" cy="220" r="180" fill="#00d2d4" opacity="0.08" />
        <circle cx="505" cy="200" r="210" fill="#0284c7" opacity="0.1" />
        <circle cx="810" cy="220" r="180" fill="#10b981" opacity="0.08" />

        {/* =========================================================================
            TOP HEADER / TITLE
        ========================================================================= */}
        <g transform="translate(490, 32)">
          <text
            x="0"
            y="0"
            fill="#ffffff"
            fontSize="23"
            fontWeight="800"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            letterSpacing="-0.02em"
          >
            RAG test case generation
          </text>
        </g>

        {/* =========================================================================
            FAR LEFT: 3 INGESTION SOURCE NODES
        ========================================================================= */}
        {/* Source 1: Structured Architecture Spec Node (Top Left) */}
        <g transform="translate(38, 90)" filter="url(#ragShadow)">
          <rect width="52" height="52" rx="8" fill="#02142e" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.2" />
          {/* Tree hierarchy icon */}
          <rect x="12" y="12" width="28" height="9" rx="2" fill="#00d2d4" opacity="0.8" />
          <line x1="26" y1="21" x2="26" y2="28" stroke="#00d2d4" strokeWidth="1.5" />
          <line x1="16" y1="28" x2="36" y2="28" stroke="#00d2d4" strokeWidth="1.5" />
          <circle cx="16" cy="35" r="4" fill="#0284c7" stroke="#00d2d4" strokeWidth="1" />
          <circle cx="36" cy="35" r="4" fill="#0284c7" stroke="#00d2d4" strokeWidth="1" />
        </g>

        {/* Source 2: Document Knowledge Base (Center Left) */}
        <g transform="translate(38, 185)" filter="url(#ragShadow)">
          <rect width="52" height="58" rx="8" fill="#02142e" stroke="rgba(245, 158, 11, 0.65)" strokeWidth="1.4" />
          {/* Document icon lines */}
          <line x1="14" y1="16" x2="38" y2="16" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="14" y1="25" x2="34" y2="25" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
          <line x1="14" y1="34" x2="38" y2="34" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
          <line x1="14" y1="43" x2="28" y2="43" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        </g>

        {/* Source 3: Microchip / API Endpoint Node (Bottom Left) */}
        <g transform="translate(38, 280)" filter="url(#ragShadow)">
          <rect width="52" height="52" rx="8" fill="#02142e" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.2" />
          {/* Microchip pins */}
          <line x1="8" y1="18" x2="14" y2="18" stroke="#00d2d4" strokeWidth="1.5" />
          <line x1="8" y1="26" x2="14" y2="26" stroke="#00d2d4" strokeWidth="1.5" />
          <line x1="8" y1="34" x2="14" y2="34" stroke="#00d2d4" strokeWidth="1.5" />
          <line x1="38" y1="18" x2="44" y2="18" stroke="#00d2d4" strokeWidth="1.5" />
          <line x1="38" y1="26" x2="44" y2="26" stroke="#00d2d4" strokeWidth="1.5" />
          <line x1="38" y1="34" x2="44" y2="34" stroke="#00d2d4" strokeWidth="1.5" />
          {/* Chip Center */}
          <rect x="14" y="14" width="24" height="24" rx="4" fill="#042247" stroke="#00d2d4" strokeWidth="1" />
          <text x="26" y="29.5" fill="#38bdf8" fontSize="8.5" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
            API
          </text>
        </g>

        {/* =========================================================================
            CONNECTOR PATHS: Left Sources ➔ Natural-Language Requirements
        ========================================================================= */}
        <g fill="none" stroke="#00d2d4" strokeWidth="1.6" strokeLinecap="round" className="rag-stream-cyan">
          {/* Top Source to Card */}
          <path d="M 90 116 C 115 116, 120 145, 142 145" markerEnd="url(#ragArrowCyan)" />
          {/* Middle Source to Card */}
          <path d="M 90 214 L 142 214" markerEnd="url(#ragArrowCyan)" />
          {/* Bottom Source to Card */}
          <path d="M 90 306 C 115 306, 120 270, 142 270" markerEnd="url(#ragArrowCyan)" />
        </g>

        {/* =========================================================================
            LEFT COLUMN: Natural-Language Requirements Card
        ========================================================================= */}
        <g transform="translate(145, 95)" filter="url(#ragShadow)">
          {/* Card Outer */}
          <rect width="185" height="215" rx="12" fill="url(#ragCardBgDark)" stroke="rgba(0, 210, 212, 0.65)" strokeWidth="1.6" />

          {/* Card Header */}
          <g transform="translate(16, 26)">
            <text x="0" y="0" fill="#ffffff" fontSize="13" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
              Natural-language
            </text>
            <text x="0" y="17" fill="#ffffff" fontSize="13" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
              requirements
            </text>
          </g>

          {/* Bullet Items with Gold Dots (From Reference Image) */}
          <g transform="translate(18, 75)">
            {/* Bullet 1 */}
            <circle cx="6" cy="6" r="3.5" fill="#f59e0b" />
            <line x1="18" y1="6" x2="115" y2="6" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
            <line x1="18" y1="14" x2="148" y2="14" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />

            {/* Bullet 2 */}
            <circle cx="6" cy="38" r="3.5" fill="#f59e0b" />
            <line x1="18" y1="38" x2="105" y2="38" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
            <line x1="18" y1="46" x2="135" y2="46" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />

            {/* Bullet 3 */}
            <circle cx="6" cy="70" r="3.5" fill="#f59e0b" />
            <line x1="18" y1="70" x2="120" y2="70" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
            <line x1="18" y1="78" x2="90" y2="78" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Status Chip */}
          <rect x="16" y="176" width="153" height="22" rx="4" fill="#042244" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="0.8" />
          <circle cx="28" cy="187" r="3" fill="#10b981" />
          <text x="38" y="190.5" fill="#38bdf8" fontSize="8.5" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
            Prompt corpus parsed
          </text>
        </g>

        {/* Vector Database Card (Below Natural-Language Requirements) */}
        <g transform="translate(162, 340)" filter="url(#ragShadow)">
          <rect width="150" height="56" rx="9" fill="#02142e" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.2" />
          {/* Database Stack Icon */}
          <g transform="translate(14, 15)">
            <ellipse cx="12" cy="6" rx="9" ry="3.5" fill="#042652" stroke="#00d2d4" strokeWidth="1" />
            <path d="M 3 6 v 7 c 0 2 4 3.5 9 3.5 s 9 -1.5 9 -3.5 v -7" fill="none" stroke="#00d2d4" strokeWidth="1" />
            <path d="M 3 13 v 7 c 0 2 4 3.5 9 3.5 s 9 -1.5 9 -3.5 v -7" fill="none" stroke="#00d2d4" strokeWidth="1" />
          </g>
          <text x="46" y="27" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
            Vector database
          </text>
          <text x="46" y="42" fill="#10b981" fontSize="8" fontWeight="700" fontFamily="monospace">
            1536-dim Embeddings
          </text>
        </g>

        {/* Connector: Requirements to Vector DB */}
        <path d="M 237 310 L 237 338" stroke="#00d2d4" strokeWidth="1.5" strokeDasharray="4 4" className="rag-stream-cyan" markerEnd="url(#ragArrowCyan)" />

        {/* =========================================================================
            CONNECTOR: Requirements Card ➔ RAG Layer Card
        ========================================================================= */}
        <g fill="none">
          <path d="M 330 202 L 402 202" stroke="#00d2d4" strokeWidth="2.2" className="rag-stream-cyan" markerEnd="url(#ragArrowCyan)" />
          <circle cx="330" cy="202" r="4" fill="#00d2d4" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="402" cy="202" r="4" fill="#00d2d4" stroke="#ffffff" strokeWidth="1.5" />
        </g>

        {/* =========================================================================
            CENTER: RAG LAYER & LLM CORE ENGINE
        ========================================================================= */}
        <g transform="translate(405, 80)" filter="url(#ragShadow)">
          {/* Center Card Outer Frame */}
          <rect width="200" height="245" rx="14" fill="url(#ragCardBgDark)" stroke="rgba(0, 210, 212, 0.75)" strokeWidth="1.8" />

          {/* Header */}
          <text
            x="100"
            y="32"
            fill="#00d2d4"
            fontSize="16"
            fontWeight="800"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            letterSpacing="0.04em"
          >
            RAG layer
          </text>

          {/* =====================================================================
              INTRICATE AI NEURAL FLOWER EMBLEM (From Reference Image)
              Concentric geometric petals rotating smoothly with glowing center
          ===================================================================== */}
          {/* Background Petal Orbit Ring */}
          <circle cx="100" cy="105" r="42" fill="none" stroke="rgba(0, 210, 212, 0.18)" strokeWidth="1" strokeDasharray="4 4" />

          {/* Outer Rotating Petal Ring (CW) */}
          <g className="rag-flower-cw" filter="url(#ragGlowEmblem)">
            {[0, 60, 120, 180, 240, 300].map((deg, i) => (
              <path
                key={i}
                d="M 505 185 C 522 165, 532 175, 520 195 C 510 205, 495 198, 505 185 Z"
                fill="none"
                stroke="url(#ragCyanGreenGrad)"
                strokeWidth="1.8"
                transform={`rotate(${deg} 505 185)`}
              />
            ))}
          </g>

          {/* Inner Counter-Rotating Petal Ring (CCW) */}
          <g className="rag-flower-ccw">
            {[30, 90, 150, 210, 270, 330].map((deg, i) => (
              <circle
                key={i}
                cx="505"
                cy="165"
                r="7"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.4"
                transform={`rotate(${deg} 505 185)`}
              />
            ))}
          </g>

          {/* Pulsing Core Nucleus */}
          <g className="rag-core-pulse">
            <circle cx="100" cy="105" r="10" fill="#042650" stroke="#00d2d4" strokeWidth="2" />
            <circle cx="100" cy="105" r="5" fill="#10b981" />
          </g>

          {/* Bottom Title: LLM */}
          <text
            x="100"
            y="180"
            fill="#ffffff"
            fontSize="18"
            fontWeight="800"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            letterSpacing="0.08em"
          >
            LLM
          </text>

          {/* Subtext */}
          <text
            x="100"
            y="202"
            fill="#94a3b8"
            fontSize="9"
            fontWeight="700"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            Model inference & guardrails
          </text>

          {/* Metric Pill */}
          <rect x="25" y="215" width="150" height="18" rx="4" fill="#010e24" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="0.8" />
          <text x="100" y="227.5" fill="#10b981" fontSize="8" fontWeight="800" textAnchor="middle" fontFamily="monospace">
            Hallucination Score: 0.00%
          </text>
        </g>

        {/* =========================================================================
            FAISS VECTOR SEARCH / INDEX CARD (Below RAG Layer)
        ========================================================================= */}
        <g transform="translate(425, 355)" filter="url(#ragShadow)">
          <rect width="160" height="52" rx="9" fill="#02142e" stroke="rgba(0, 210, 212, 0.55)" strokeWidth="1.4" />

          {/* Concentric Target Icon (FAISS Symbol from Reference Image) */}
          <g transform="translate(18, 14)">
            <circle cx="12" cy="12" r="10" fill="#042247" stroke="#ffffff" strokeWidth="2" />
            <circle cx="12" cy="12" r="4" fill="#ffffff" />
          </g>

          <text x="50" y="26" fill="#ffffff" fontSize="13" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.05em">
            FAISS
          </text>
          <text x="50" y="39" fill="#00d2d4" fontSize="8" fontWeight="700" fontFamily="monospace">
            Top-K Retrieval (k=5)
          </text>
        </g>

        {/* Connector: RAG Layer to FAISS */}
        <path d="M 505 325 L 505 352" stroke="#00d2d4" strokeWidth="1.6" strokeDasharray="4 4" className="rag-stream-cyan" markerEnd="url(#ragArrowCyan)" />

        {/* =========================================================================
            CONNECTOR FORK: RAG Layer ➔ Top Test Cases & Bottom Coverage Map
        ========================================================================= */}
        <g fill="none" strokeWidth="1.8" strokeLinecap="round">
          {/* Branch Up to Test Cases */}
          <path d="M 605 185 C 635 185, 645 135, 698 135" stroke="#00d2d4" className="rag-stream-cyan" markerEnd="url(#ragArrowCyan)" />
          {/* Branch Down to Coverage Map */}
          <path d="M 605 215 C 635 215, 645 305, 698 305" stroke="#10b981" className="rag-stream-green" markerEnd="url(#ragArrowGreen)" />
          <circle cx="605" cy="200" r="4.5" fill="#00d2d4" stroke="#ffffff" strokeWidth="1.5" />
        </g>

        {/* =========================================================================
            RIGHT TOP: Generated Test Cases Card
        ========================================================================= */}
        <g transform="translate(702, 65)" filter="url(#ragShadow)">
          <rect width="240" height="150" rx="12" fill="url(#ragCardBgDark)" stroke="rgba(0, 210, 212, 0.65)" strokeWidth="1.5" />

          {/* Header */}
          <text x="20" y="30" fill="#ffffff" fontSize="14" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
            Test cases
          </text>

          {/* Test Case JSON Block with High-Contrast Syntax Colors */}
          <g transform="translate(20, 52)" fontFamily="monospace" fontSize="9.5" fontWeight="600">
            <text x="0" y="0" fill="#38bdf8">&#123;</text>

            <text x="14" y="18" fill="#f59e0b">"test_id":</text>
            <text x="82" y="18" fill="#10b981">"RAG-041",</text>

            <text x="14" y="34" fill="#f59e0b">"grounding":</text>
            <text x="96" y="34" fill="#00d2d4">"VERIFIED",</text>

            <text x="14" y="50" fill="#f59e0b">"faithfulness":</text>
            <text x="108" y="50" fill="#10b981">0.992,</text>

            <text x="14" y="66" fill="#f59e0b">"hallucination":</text>
            <text x="120" y="66" fill="#10b981">false</text>

            <text x="0" y="82" fill="#38bdf8">&#125;</text>
          </g>

          {/* Verification Badge */}
          <rect x="156" y="16" width="68" height="18" rx="4" fill="#03261a" stroke="#10b981" strokeWidth="0.8" />
          <text x="190" y="28" fill="#10b981" fontSize="7.5" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
            ✓ PASS: 100%
          </text>
        </g>

        {/* =========================================================================
            RIGHT BOTTOM: Coverage Map Card (Metrics + 4x4 Glowing Heatmap Matrix)
        ========================================================================= */}
        <g transform="translate(702, 240)" filter="url(#ragShadow)">
          <rect width="240" height="155" rx="12" fill="url(#ragCardBgDark)" stroke="rgba(16, 185, 129, 0.65)" strokeWidth="1.5" />

          {/* Header */}
          <text x="20" y="30" fill="#ffffff" fontSize="14" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
            Coverage map
          </text>

          {/* Left Metrics */}
          <g transform="translate(18, 52)">
            {/* Gear 1 + Bar */}
            <g transform="translate(0, 0)">
              <circle cx="8" cy="8" r="7" fill="none" stroke="#00d2d4" strokeWidth="2" strokeDasharray="3 3" />
              <line x1="22" y1="5" x2="80" y2="5" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="22" y1="13" x2="65" y2="13" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
            </g>

            {/* Gear 2 + Bar */}
            <g transform="translate(0, 32)">
              <circle cx="8" cy="8" r="7" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="3 3" />
              <line x1="22" y1="5" x2="80" y2="5" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="22" y1="13" x2="55" y2="13" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
            </g>

            {/* Sub-label */}
            <text x="4" y="66" fill="#94a3b8" fontSize="8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
              Semantic space coverage
            </text>
            <text x="4" y="79" fill="#10b981" fontSize="9" fontWeight="800" fontFamily="monospace">
              99.4% verified bounds
            </text>
          </g>

          {/* =====================================================================
              4x4 GLOWING TEST MATRIX HEATMAP (From Reference Image)
          ===================================================================== */}
          <g transform="translate(128, 48)">
            {/* Background Panel for Matrix */}
            <rect width="94" height="90" rx="6" fill="#010a18" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

            {/* Matrix Dots Grid: 4 columns x 4 rows */}
            {[
              { cx: 16, cy: 16, cls: 'rag-matrix-dot-1' },
              { cx: 38, cy: 16, cls: 'rag-matrix-dot-1' },
              { cx: 60, cy: 16, cls: 'rag-matrix-dot-2' },
              { cx: 80, cy: 16, cls: 'rag-matrix-dot-1' },

              { cx: 16, cy: 38, cls: 'rag-matrix-dot-2' },
              { cx: 38, cy: 38, cls: 'rag-matrix-dot-1' },
              { cx: 60, cy: 38, cls: 'rag-matrix-dot-1' },
              { cx: 80, cy: 38, cls: 'rag-matrix-dot-2' },

              { cx: 16, cy: 60, cls: 'rag-matrix-dot-1' },
              { cx: 38, cy: 60, cls: 'rag-matrix-dot-2' },
              { cx: 60, cy: 60, cls: 'rag-matrix-dot-1' },
              { cx: 80, cy: 60, cls: 'rag-matrix-dot-1' },

              { cx: 16, cy: 78, cls: 'rag-matrix-dot-1' },
              { cx: 38, cy: 78, cls: 'rag-matrix-dot-1' },
              { cx: 60, cy: 78, cls: 'rag-matrix-dot-2' },
              { cx: 80, cy: 78, cls: 'rag-matrix-dot-1' }
            ].map((dot, idx) => (
              <g key={idx}>
                <circle cx={dot.cx} cy={dot.cy} r="4.5" className={dot.cls} />
                <circle cx={dot.cx} cy={dot.cy} r="1.5" fill="#ffffff" />
              </g>
            ))}
          </g>
        </g>

        {/* =========================================================================
            CONTINUOUS VALIDATION INFINITY SYMBOL (Below Coverage Map)
        ========================================================================= */}
        <g transform="translate(822, 435)">
          {/* Connecting Line from Coverage Map */}
          <line x1="0" y1="-40" x2="0" y2="-12" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 4" className="rag-stream-green" />

          {/* Infinity Symbol Shape (Smooth parametric bezier loops) */}
          <path
            d="M 0 0 C 12 -14, 28 -14, 28 0 C 28 14, 12 14, 0 0 C -12 -14, -28 -14, -28 0 C -28 14, -12 14, 0 0 Z"
            fill="none"
            strokeWidth="3.2"
            strokeLinecap="round"
            className="rag-infinity-loop"
          />
          <circle cx="0" cy="0" r="2.5" fill="#ffffff" />

          <text
            x="0"
            y="26"
            fill="#38bdf8"
            fontSize="8.5"
            fontWeight="800"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            letterSpacing="0.05em"
          >
            Continuous verification
          </text>
        </g>
      </svg>
    </div>
  );
};

export default AiModelRagTestingSvg;

