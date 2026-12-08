import React from 'react';
import { useBusinessFact } from '../../../../services/businessFacts';

interface RagArchitectureGraphicProps {
  className?: string;
}

export const RagArchitectureGraphic: React.FC<RagArchitectureGraphicProps> = ({
  className = ''
}) => {
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  return (
    <div
      className={`rag-architecture-graphic-root ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '1020px',
        margin: '0 auto',
        userSelect: 'none'
      }}
    >
      <style>{`
        @keyframes ragFlowDash {
          0% { stroke-dashoffset: 40; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes ragBrainPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.9;
            filter: drop-shadow(0 0 10px #67C84A);
          }
          50% {
            transform: scale(1.06);
            opacity: 1;
            filter: drop-shadow(0 0 22px #38BDF8);
          }
        }
        @keyframes ragPulseBeacon {
          0%, 100% { r: 4px; opacity: 0.8; }
          50% { r: 6.5px; opacity: 1; }
        }

        .rag-conduit-stream {
          stroke-dasharray: 6 4;
          animation: ragFlowDash 2.4s linear infinite;
        }
        .rag-retrieval-loop {
          stroke-dasharray: 6 4;
          animation: ragFlowDash 3s linear infinite;
        }
        .rag-brain-core {
          animation: ragBrainPulse 3.6s ease-in-out infinite;
          transform-origin: 495px 150px;
        }
        .rag-source-tile {
          transition: transform 0.2s ease, filter 0.2s ease;
        }
        .rag-source-tile:hover {
          filter: drop-shadow(0 4px 14px rgba(56, 189, 248, 0.5));
        }

        /* Complete SVG Illustration displays responsively on all screens */
        .rag-desktop-svg {
          display: block !important;
          width: 100% !important;
          max-width: 100% !important;
          height: auto !important;
        }
        .rag-mobile-svg {
          display: none !important;
        }

        @media (max-width: 940px) {
          .rag-desktop-svg {
            display: block !important;
            width: 100% !important;
            max-width: 100% !important;
            height: auto !important;
          }
          .rag-mobile-svg {
            display: none !important;
          }
        }
      `}</style>

      {/* =========================================================================
          DESKTOP BLUEPRINT VIEW (viewBox="0 0 1020 540")
          - All text high-contrast & scaled for 100% readability
          - Seamless conduit connections with direct intake/outflow ports
          - Centered labels without overlap
      ========================================================================= */}
      <svg
        className="rag-desktop-svg"
        viewBox="0 0 1020 540"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          maxWidth: '100%',
          height: 'auto',
          display: 'block',
          borderRadius: 'clamp(14px, 2.5vw, 24px)',
          overflow: 'hidden',
          boxShadow: '0 25px 60px rgba(0, 12, 34, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.08)'
        }}
        aria-label="HexaLearn Enterprise AI Application and RAG Architecture Diagram"
      >
        <defs>
          {/* Main Space Canvas Background */}
          <linearGradient id="ragBgGrad" x1="0" y1="0" x2="1020" y2="540" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#010714" />
            <stop offset="45%" stopColor="#00142E" />
            <stop offset="100%" stopColor="#000918" />
          </linearGradient>

          {/* Source Tile Background */}
          <linearGradient id="tileBgGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>

          {/* Text Title Gradient */}
          <linearGradient id="ragTitleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#49A429" />
          </linearGradient>

          {/* Streamer Conduits Gradient */}
          <linearGradient id="streamerGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#49A429" />
          </linearGradient>

          {/* Retrieval Loop Gradient */}
          <linearGradient id="retrievalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>

          {/* LLM Tablet Frame Gradient */}
          <linearGradient id="llmFrameGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(56, 189, 248, 0.45)" />
            <stop offset="100%" stopColor="rgba(103, 200, 74, 0.45)" />
          </linearGradient>

          {/* Glow Filters */}
          <filter id="ragGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. Base Canvas Background */}
        <rect width="1020" height="540" rx="24" fill="url(#ragBgGrad)" />

        {/* Cyber Coordinate Grid & Ambient Backlight Glow */}
        <g opacity="0.06" stroke="#38BDF8" strokeWidth="0.8">
          <line x1="0" y1="135" x2="1020" y2="135" strokeDasharray="4 8" />
          <line x1="0" y1="270" x2="1020" y2="270" strokeDasharray="4 8" />
          <line x1="0" y1="405" x2="1020" y2="405" strokeDasharray="4 8" />
          <line x1="320" y1="0" x2="320" y2="540" strokeDasharray="4 8" />
          <line x1="600" y1="0" x2="600" y2="540" strokeDasharray="4 8" />
          <line x1="810" y1="0" x2="810" y2="540" strokeDasharray="4 8" />
        </g>

        {/* Ambient Backlight Glow Pods */}
        <circle cx="495" cy="220" r="180" fill="#38BDF8" opacity="0.08" filter="url(#softGlow)" />
        <circle cx="495" cy="390" r="130" fill="#67C84A" opacity="0.08" filter="url(#softGlow)" />
        <circle cx="900" cy="240" r="140" fill="#38BDF8" opacity="0.08" filter="url(#softGlow)" />

        {/* =========================================================================
            ZONE 1: ENTERPRISE DATA SOURCES (Clean 3x3 Grid + Anchored Pipeline Bar)
        ========================================================================= */}
        <g id="enterprise-data-sources">
          {/* Main Enclosure Box */}
          <rect
            x="20"
            y="25"
            width="275"
            height="435"
            rx="16"
            fill="rgba(15, 23, 42, 0.65)"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="1.2"
          />

          {/* Header Label */}
          <text
            x="157"
            y="52"
            fill="#F8FAFC"
            fontSize="11.5"
            fontWeight="800"
            textAnchor="middle"
            letterSpacing="0.08em"
          >
            ENTERPRISE KNOWLEDGE SOURCES
          </text>
          <line x1="35" y1="64" x2="280" y2="64" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

          {/* ROW 1: PDF Documents, Word Files, Websites */}
          {/* Tile 1: PDF Documents */}
          <g className="rag-source-tile" transform="translate(32, 76)">
            <rect width="76" height="88" rx="10" fill="url(#tileBgGrad)" stroke="rgba(255, 255, 255, 0.14)" strokeWidth="1" />
            <rect x="23" y="14" width="30" height="30" rx="6" fill="#EF4444" />
            <path d="M 34 22 L 42 22 L 46 26 L 46 35 L 34 35 Z" fill="#FFFFFF" />
            <text x="38" y="62" fill="#F8FAFC" fontSize="11" fontWeight="800" textAnchor="middle">PDF docs</text>
            <line x1="22" y1="73" x2="54" y2="73" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="5 3" strokeLinecap="round" />
          </g>

          {/* Tile 2: Word Files */}
          <g className="rag-source-tile" transform="translate(120, 76)">
            <rect width="76" height="88" rx="10" fill="url(#tileBgGrad)" stroke="rgba(255, 255, 255, 0.14)" strokeWidth="1" />
            <rect x="23" y="14" width="30" height="30" rx="6" fill="#0284C7" />
            <text x="38" y="34" fill="#FFFFFF" fontSize="15" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">W</text>
            <text x="38" y="62" fill="#F8FAFC" fontSize="11" fontWeight="800" textAnchor="middle">Word files</text>
            <line x1="22" y1="73" x2="54" y2="73" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="5 3" strokeLinecap="round" />
          </g>

          {/* Tile 3: Websites */}
          <g className="rag-source-tile" transform="translate(208, 76)">
            <rect width="76" height="88" rx="10" fill="url(#tileBgGrad)" stroke="rgba(255, 255, 255, 0.14)" strokeWidth="1" />
            <rect x="23" y="14" width="30" height="30" rx="6" fill="#0EA5E9" />
            <circle cx="38" cy="29" r="9" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
            <line x1="29" y1="29" x2="47" y2="29" stroke="#FFFFFF" strokeWidth="1.2" />
            <ellipse cx="38" cy="29" rx="4.5" ry="9" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
            <text x="38" y="62" fill="#F8FAFC" fontSize="11" fontWeight="800" textAnchor="middle">Websites</text>
            <line x1="22" y1="73" x2="54" y2="73" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="5 3" strokeLinecap="round" />
          </g>

          {/* ROW 2: SQL Databases, NoSQL Databases, Cloud Storage */}
          {/* Tile 4: SQL Databases */}
          <g className="rag-source-tile" transform="translate(32, 178)">
            <rect width="76" height="88" rx="10" fill="url(#tileBgGrad)" stroke="rgba(255, 255, 255, 0.14)" strokeWidth="1" />
            <rect x="23" y="14" width="30" height="30" rx="6" fill="#2563EB" />
            <ellipse cx="38" cy="22" rx="8" ry="3" fill="#FFFFFF" />
            <path d="M 30 22 L 30 33 C 30 35 46 35 46 33 L 46 22 Z" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
            <text x="38" y="62" fill="#F8FAFC" fontSize="11" fontWeight="800" textAnchor="middle">SQL DB</text>
            <line x1="22" y1="73" x2="54" y2="73" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="5 3" strokeLinecap="round" />
          </g>

          {/* Tile 5: NoSQL Databases */}
          <g className="rag-source-tile" transform="translate(120, 178)">
            <rect width="76" height="88" rx="10" fill="url(#tileBgGrad)" stroke="rgba(255, 255, 255, 0.14)" strokeWidth="1" />
            <rect x="23" y="14" width="30" height="30" rx="6" fill="#4F46E5" />
            <ellipse cx="38" cy="22" rx="8" ry="3" fill="#FFFFFF" />
            <ellipse cx="38" cy="28" rx="8" ry="2.8" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
            <ellipse cx="38" cy="34" rx="8" ry="2.8" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
            <text x="38" y="62" fill="#F8FAFC" fontSize="11" fontWeight="800" textAnchor="middle">NoSQL DB</text>
            <line x1="22" y1="73" x2="54" y2="73" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="5 3" strokeLinecap="round" />
          </g>

          {/* Tile 6: Cloud Storage */}
          <g className="rag-source-tile" transform="translate(208, 178)">
            <rect width="76" height="88" rx="10" fill="url(#tileBgGrad)" stroke="rgba(255, 255, 255, 0.14)" strokeWidth="1" />
            <rect x="23" y="14" width="30" height="30" rx="6" fill="#0284C7" />
            <path d="M 31 33 C 28 33 26 30 28 27 C 28 24 32 23 34 24 C 35 21 40 21 42 24 C 45 24 47 26 46 29 C 48 31 47 33 44 33 Z" fill="#FFFFFF" />
            <text x="38" y="62" fill="#F8FAFC" fontSize="11" fontWeight="800" textAnchor="middle">Cloud S3</text>
            <line x1="22" y1="73" x2="54" y2="73" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="5 3" strokeLinecap="round" />
          </g>

          {/* ROW 3: Spreadsheets, APIs, CRM/ERP */}
          {/* Tile 7: Spreadsheets */}
          <g className="rag-source-tile" transform="translate(32, 280)">
            <rect width="76" height="88" rx="10" fill="url(#tileBgGrad)" stroke="rgba(255, 255, 255, 0.14)" strokeWidth="1" />
            <rect x="23" y="14" width="30" height="30" rx="6" fill="#16A34A" />
            <text x="38" y="34" fill="#FFFFFF" fontSize="15" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">X</text>
            <text x="38" y="62" fill="#F8FAFC" fontSize="11" fontWeight="800" textAnchor="middle">Sheets</text>
            <line x1="22" y1="73" x2="54" y2="73" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="5 3" strokeLinecap="round" />
          </g>

          {/* Tile 8: APIs */}
          <g className="rag-source-tile" transform="translate(120, 280)">
            <rect width="76" height="88" rx="10" fill="url(#tileBgGrad)" stroke="rgba(255, 255, 255, 0.14)" strokeWidth="1" />
            <rect x="23" y="14" width="30" height="30" rx="6" fill="#0284C7" />
            <circle cx="38" cy="29" r="6" fill="none" stroke="#FFFFFF" strokeWidth="2" />
            <path d="M 38 20 L 38 38 M 29 29 L 47 29 M 32 23 L 44 35 M 32 35 L 44 23" stroke="#FFFFFF" strokeWidth="1.5" />
            <text x="38" y="62" fill="#F8FAFC" fontSize="11" fontWeight="800" textAnchor="middle">APIs</text>
            <line x1="22" y1="73" x2="54" y2="73" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="5 3" strokeLinecap="round" />
          </g>

          {/* Tile 9: CRM/ERP Systems */}
          <g className="rag-source-tile" transform="translate(208, 280)">
            <rect width="76" height="88" rx="10" fill="url(#tileBgGrad)" stroke="rgba(255, 255, 255, 0.14)" strokeWidth="1" />
            <rect x="23" y="14" width="30" height="30" rx="6" fill="#0369A1" />
            <circle cx="38" cy="25" r="4" fill="#FFFFFF" />
            <path d="M 31 36 C 31 31 45 31 45 36" fill="#FFFFFF" />
            <text x="38" y="62" fill="#F8FAFC" fontSize="11" fontWeight="800" textAnchor="middle">CRM/ERP</text>
            <line x1="22" y1="73" x2="54" y2="73" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="5 3" strokeLinecap="round" />
          </g>

          {/* Anchored Pipeline Status Bar: Fully Contained Inside Enclosure */}
          <g transform="translate(32, 385)">
            <rect
              width="252"
              height="36"
              rx="8"
              fill="rgba(0, 18, 42, 0.95)"
              stroke="rgba(56, 189, 248, 0.35)"
              strokeWidth="1.2"
            />
            <circle cx="20" cy="18" r="4" fill="#22C55E" />
            <text x="32" y="22" fill="#E2E8F0" fontSize="11" fontWeight="700">
              Continuous ingestion pipelines
            </text>
          </g>
        </g>

        {/* =========================================================================
            SEAMLESS CONVERGING CONDUITS: TILES -> DIRECT RAG INTAKE PORT
        ========================================================================= */}
        <g id="ingestion-conduits">
          {/* Row 1 Output Conduits -> Direct into RAG Intake Port at (418, 220) */}
          <path
            d="M 285 120 C 350 120, 375 220, 418 220"
            stroke="url(#streamerGrad)"
            strokeWidth="2.5"
            strokeDasharray="6 4"
            className="rag-conduit-stream"
          />
          {/* Row 2 Output Conduits -> Direct into RAG Intake Port at (418, 220) */}
          <path
            d="M 285 220 C 350 220, 380 220, 418 220"
            stroke="url(#streamerGrad)"
            strokeWidth="3"
            strokeDasharray="6 4"
            className="rag-conduit-stream"
          />
          {/* Row 3 Output Conduits -> Direct into RAG Intake Port at (418, 220) */}
          <path
            d="M 285 320 C 350 320, 375 220, 418 220"
            stroke="url(#streamerGrad)"
            strokeWidth="2.5"
            strokeDasharray="6 4"
            className="rag-conduit-stream"
          />
          {/* Anchored Bar Conduit -> Direct into RAG Intake Port at (418, 220) */}
          <path
            d="M 285 403 C 360 403, 385 230, 418 225"
            stroke="url(#streamerGrad)"
            strokeWidth="2"
            strokeDasharray="5 5"
            className="rag-conduit-stream"
            opacity="0.8"
          />

          {/* Flush Illuminated RAG Intake Port (Direct on the Pedestal Bevel) */}
          <circle cx="418" cy="220" r="7" fill="#00142A" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="418" cy="220" r="3.5" fill="#67C84A" filter="url(#ragGlow)" />
        </g>

        {/* =========================================================================
            ZONE 2: 3D HOLOGRAPHIC RAG ENGINE & VECTOR DATABASE
        ========================================================================= */}
        <g id="rag-hologram-engine">
          {/* Ground Reflection Rings */}
          <ellipse cx="495" cy="275" rx="85" ry="24" fill="rgba(56, 189, 248, 0.18)" filter="url(#softGlow)" />
          <ellipse cx="495" cy="275" rx="74" ry="18" fill="none" stroke="#67C84A" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.85" />

          {/* Pedestal Base Layer */}
          <path d="M 418 238 L 495 262 L 572 238 L 572 265 L 495 288 L 418 265 Z" fill="#0A1835" stroke="#38BDF8" strokeWidth="1.2" />

          {/* Pedestal Top Face */}
          <path d="M 418 238 L 495 214 L 572 238 L 495 262 Z" fill="#0E244E" stroke="#67C84A" strokeWidth="1.5" />

          {/* Hologram Glass Cube Container */}
          {/* Cube Left Face */}
          <path d="M 438 208 L 495 226 L 495 116 L 438 98 Z" fill="rgba(2, 132, 199, 0.22)" stroke="rgba(56, 189, 248, 0.55)" strokeWidth="1.2" />
          {/* Cube Right Face */}
          <path d="M 495 226 L 552 208 L 552 98 L 495 116 Z" fill="rgba(62, 143, 42, 0.18)" stroke="rgba(103, 200, 74, 0.55)" strokeWidth="1.2" />
          {/* Cube Top Face */}
          <path d="M 438 98 L 495 80 L 552 98 L 495 116 Z" fill="rgba(56, 189, 248, 0.35)" stroke="rgba(255, 255, 255, 0.7)" strokeWidth="1.5" />

          {/* Dense High-Tech Glowing Neural Network Brain inside Cube */}
          <g className="rag-brain-core">
            <ellipse cx="495" cy="152" rx="38" ry="28" fill="url(#ragTitleGrad)" opacity="0.25" filter="url(#ragGlow)" />

            {/* Neural Synapses Nodes */}
            <circle cx="474" cy="140" r="4" fill="#38BDF8" />
            <circle cx="466" cy="154" r="3.5" fill="#67C84A" />
            <circle cx="480" cy="166" r="4" fill="#FFFFFF" />
            <circle cx="486" cy="146" r="3" fill="#38BDF8" />

            <circle cx="516" cy="140" r="4" fill="#67C84A" />
            <circle cx="524" cy="154" r="3.5" fill="#38BDF8" />
            <circle cx="510" cy="166" r="4" fill="#FFFFFF" />
            <circle cx="504" cy="146" r="3" fill="#67C84A" />

            {/* Inter-Synapse Axon Connections */}
            <line x1="474" y1="140" x2="466" y2="154" stroke="#38BDF8" strokeWidth="1.5" />
            <line x1="466" y1="154" x2="480" y2="166" stroke="#67C84A" strokeWidth="1.5" />
            <line x1="474" y1="140" x2="486" y2="146" stroke="#FFFFFF" strokeWidth="1.2" />
            <line x1="486" y1="146" x2="504" y2="146" stroke="#38BDF8" strokeWidth="2" />
            <line x1="516" y1="140" x2="504" y2="146" stroke="#FFFFFF" strokeWidth="1.2" />
            <line x1="516" y1="140" x2="524" y2="154" stroke="#67C84A" strokeWidth="1.5" />
            <line x1="524" y1="154" x2="510" y2="166" stroke="#38BDF8" strokeWidth="1.5" />
            <line x1="480" y1="166" x2="510" y2="166" stroke="#67C84A" strokeWidth="2" />
          </g>

          {/* Front Illuminated RAG Emblem */}
          <rect x="445" y="246" width="100" height="28" rx="6" fill="#000E26" stroke="#38BDF8" strokeWidth="1.4" />
          <text
            x="495"
            y="266"
            fill="url(#ragTitleGrad)"
            fontSize="20"
            fontWeight="900"
            textAnchor="middle"
            letterSpacing="0.1em"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            filter="url(#ragGlow)"
          >
            RAG
          </text>

          {/* Downlink Data Pipe: Pedestal -> Vector DB */}
          <line x1="495" y1="288" x2="495" y2="345" stroke="#38BDF8" strokeWidth="3" strokeDasharray="4 4" className="rag-conduit-stream" />
          <path d="M 491 310 L 495 304 L 499 310 M 491 324 L 495 330 L 499 324" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" />

          {/* 3D Stacked Vector Database Cylinders */}
          <g id="vector-database" transform="translate(450, 345)">
            {/* Cylinder 1 (Base) */}
            <path d="M 0 45 L 0 58 C 0 66 90 66 90 58 L 90 45 Z" fill="#0B1A3B" stroke="#38BDF8" strokeWidth="1.2" />
            <ellipse cx="45" cy="45" rx="45" ry="10" fill="#0F2454" stroke="#38BDF8" strokeWidth="1.2" />

            {/* Cylinder 2 (Middle) */}
            <path d="M 0 25 L 0 38 C 0 46 90 46 90 38 L 90 25 Z" fill="#0B1A3B" stroke="#67C84A" strokeWidth="1.2" />
            <ellipse cx="45" cy="25" rx="45" ry="10" fill="#132F68" stroke="#67C84A" strokeWidth="1.2" />

            {/* Cylinder 3 (Top) */}
            <path d="M 0 5 L 0 18 C 0 26 90 26 90 18 L 90 5 Z" fill="#0B1A3B" stroke="#38BDF8" strokeWidth="1.4" />
            <ellipse cx="45" cy="5" rx="45" ry="10" fill="#1A3B80" stroke="#38BDF8" strokeWidth="1.5" />

            {/* Status LEDs */}
            <circle cx="16" cy="18" r="2.5" fill="#22C55E" />
            <circle cx="26" cy="18" r="2.5" fill="#38BDF8" />
            <circle cx="16" cy="38" r="2.5" fill="#22C55E" />
            <circle cx="26" cy="38" r="2.5" fill="#38BDF8" />
            <circle cx="16" cy="58" r="2.5" fill="#22C55E" />
            <circle cx="26" cy="58" r="2.5" fill="#38BDF8" />

            {/* Floating Vector Points Matrix */}
            <g transform="translate(100, 8)" opacity="0.9">
              <circle cx="4" cy="4" r="2.5" fill="#38BDF8" />
              <circle cx="16" cy="7" r="2.5" fill="#67C84A" />
              <circle cx="28" cy="4" r="2.5" fill="#FFFFFF" />
              <circle cx="9" cy="18" r="2.5" fill="#67C84A" />
              <circle cx="20" cy="21" r="3" fill="#38BDF8" />
              <circle cx="32" cy="16" r="2.5" fill="#67C84A" />
              <circle cx="7" cy="32" r="2.5" fill="#FFFFFF" />
              <circle cx="18" cy="34" r="2.5" fill="#38BDF8" />
              <circle cx="30" cy="30" r="2.5" fill="#67C84A" />
              <line x1="4" y1="4" x2="16" y2="7" stroke="#38BDF8" strokeWidth="1" opacity="0.5" />
              <line x1="16" y1="7" x2="20" y2="21" stroke="#67C84A" strokeWidth="1" opacity="0.5" />
              <line x1="20" y1="21" x2="30" y2="30" stroke="#38BDF8" strokeWidth="1" opacity="0.5" />
            </g>
          </g>

          {/* Database Title Label */}
          <text x="495" y="438" fill="#F8FAFC" fontSize="12" fontWeight="800" textAnchor="middle" letterSpacing="0.04em">
            Vector database
          </text>
          <text x="495" y="454" fill="#94A3B8" fontSize="9.5" fontWeight="700" textAnchor="middle">
            pgvector • Pinecone • Milvus
          </text>
        </g>

        {/* =========================================================================
            ZONE 3: 3-STAGE RETRIEVAL & PROCESSING PIPELINE
        ========================================================================= */}
        <g id="processing-pipeline">
          {/* Forward Arrow Conduit: RAG Cube (572, 238) -> Chunking Card (605, 238) */}
          <path d="M 572 238 L 602 238" stroke="#38BDF8" strokeWidth="2.5" />
          <path d="M 596 234 L 604 238 L 596 242" fill="#38BDF8" />

          {/* STAGE 1: DOCUMENT CHUNKING */}
          <g transform="translate(605, 195)">
            <rect width="58" height="72" rx="10" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.4" />
            {/* Stacked document chunk icon */}
            <rect x="14" y="12" width="24" height="30" rx="3" fill="#1E293B" stroke="#64748B" strokeWidth="1" />
            <rect x="20" y="18" width="24" height="30" rx="3" fill="#0284C7" stroke="#38BDF8" strokeWidth="1" />
            <line x1="24" y1="26" x2="38" y2="26" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="24" y1="32" x2="38" y2="32" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="24" y1="38" x2="34" y2="38" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />

            {/* Stage Title: Large, Bold & Readable */}
            <text x="29" y="92" fill="#F8FAFC" fontSize="11" fontWeight="800" textAnchor="middle">Chunking</text>
            <text x="29" y="105" fill="#94A3B8" fontSize="8.5" fontWeight="700" textAnchor="middle">Document</text>
          </g>

          {/* Connector Arrow 1 -> 2 */}
          <path d="M 665 238 L 685 238" stroke="#67C84A" strokeWidth="2" strokeDasharray="3 3" />
          <path d="M 680 234 L 687 238 L 680 242" fill="#67C84A" />

          {/* STAGE 2: VECTOR EMBEDDINGS */}
          <g transform="translate(690, 195)">
            <rect width="58" height="72" rx="10" fill="#0F172A" stroke="#67C84A" strokeWidth="1.4" />
            {/* Vector Embeddings Constellation Icon */}
            <circle cx="29" cy="30" r="15" fill="none" stroke="#67C84A" strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
            <circle cx="29" cy="30" r="4.5" fill="#67C84A" />
            <circle cx="18" cy="22" r="3" fill="#38BDF8" />
            <circle cx="40" cy="22" r="3" fill="#38BDF8" />
            <circle cx="20" cy="40" r="2.5" fill="#FFFFFF" />
            <circle cx="38" cy="40" r="2.5" fill="#FFFFFF" />
            <line x1="29" y1="30" x2="18" y2="22" stroke="#67C84A" strokeWidth="1.2" />
            <line x1="29" y1="30" x2="40" y2="22" stroke="#67C84A" strokeWidth="1.2" />
            <line x1="29" y1="30" x2="20" y2="40" stroke="#67C84A" strokeWidth="1.2" />
            <line x1="29" y1="30" x2="38" y2="40" stroke="#67C84A" strokeWidth="1.2" />

            {/* Stage Title: Large, Bold & Readable */}
            <text x="29" y="92" fill="#F8FAFC" fontSize="11" fontWeight="800" textAnchor="middle">Embeddings</text>
            <text x="29" y="105" fill="#94A3B8" fontSize="8.5" fontWeight="700" textAnchor="middle">Vectors</text>
          </g>

          {/* Connector Arrow 2 -> 3 */}
          <path d="M 750 238 L 770 238" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 3" />
          <path d="M 765 234 L 772 238 L 765 242" fill="#38BDF8" />

          {/* STAGE 3: SEMANTIC SEARCH */}
          <g transform="translate(775, 195)">
            <rect width="58" height="72" rx="10" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.4" />
            {/* Magnifying Glass Search Icon */}
            <circle cx="26" cy="28" r="10" fill="none" stroke="#38BDF8" strokeWidth="2.2" />
            <line x1="34" y1="36" x2="44" y2="46" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="26" cy="28" r="4" fill="#67C84A" />

            {/* Stage Title: Large, Bold & Readable */}
            <text x="29" y="92" fill="#F8FAFC" fontSize="11" fontWeight="800" textAnchor="middle">Search</text>
            <text x="29" y="105" fill="#94A3B8" fontSize="8.5" fontWeight="700" textAnchor="middle">Semantic</text>
          </g>

          {/* Connector Arrow into LLM Screen */}
          <path d="M 835 238 L 856 238" stroke="#38BDF8" strokeWidth="2.5" />
          <path d="M 850 234 L 858 238 L 850 242" fill="#38BDF8" />
        </g>

        {/* =========================================================================
            ZONE 4: FLOATING LLM TABLET INTERFACE
        ========================================================================= */}
        <g id="llm-tablet-interface" transform="translate(860, 115)">
          {/* Glass Outer Tablet Frame */}
          <rect
            width="142"
            height="265"
            rx="16"
            fill="url(#tileBgGrad)"
            stroke="url(#llmFrameGrad)"
            strokeWidth="1.8"
            filter="drop-shadow(0 15px 35px rgba(0, 0, 0, 0.6))"
          />

          {/* Header */}
          <text x="71" y="26" fill="#FFFFFF" fontSize="14" fontWeight="900" textAnchor="middle" letterSpacing="0.08em">
            LLM
          </text>
          <circle cx="120" cy="22" r="3.5" fill="#22C55E" />

          {/* Divider */}
          <line x1="12" y1="36" x2="130" y2="36" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />

          {/* Chat Bubble 1: User Prompt */}
          <g transform="translate(10, 46)">
            <rect width="122" height="52" rx="8" fill="rgba(56, 189, 248, 0.15)" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="1" />
            <circle cx="16" cy="18" r="6" fill="#0284C7" />
            <path d="M 14 16 L 18 16 M 14 19 L 18 19" stroke="#FFFFFF" strokeWidth="1" />
            <rect x="28" y="14" width="75" height="5" rx="2.5" fill="#E2E8F0" />
            <rect x="28" y="23" width="55" height="4.5" rx="2" fill="#94A3B8" />
            <rect x="14" y="34" width="94" height="8" rx="4" fill="rgba(255, 255, 255, 0.08)" />
          </g>

          {/* Chat Bubble 2: Grounded Synthesized Response */}
          <g transform="translate(10, 108)">
            <rect width="122" height="122" rx="8" fill="rgba(62, 143, 42, 0.14)" stroke="rgba(103, 200, 74, 0.45)" strokeWidth="1.2" />

            {/* AI Response skeleton lines */}
            <rect x="12" y="14" width="98" height="5" rx="2.5" fill="#67C84A" />
            <rect x="12" y="24" width="86" height="4.5" rx="2" fill="#E2E8F0" />
            <rect x="12" y="33" width="92" height="4.5" rx="2" fill="#E2E8F0" />
            <rect x="12" y="42" width="68" height="4.5" rx="2" fill="#CBD5E1" />

            {/* Citation Chip: Large, Centered & Highly Legible */}
            <g transform="translate(10, 58)">
              <rect width="102" height="24" rx="5" fill="#00142A" stroke="rgba(56, 189, 248, 0.45)" strokeWidth="1" />
              <text x="51" y="80" fill="#38BDF8" fontSize="9.5" fontWeight="800" textAnchor="middle">
                [1] Policy.pdf • [2] DB.sql
              </text>
            </g>

            {/* Verified Attribution Badge: Fully Contained Inside Card */}
            <g transform="translate(10, 88)">
              <rect width="102" height="22" rx="5" fill="rgba(34, 197, 94, 0.22)" stroke="#f8f8f8ff" strokeWidth="1" />
              <text x="51" y="143" fill="#4ADE80" fontSize="12" fontWeight="800" textAnchor="middle">
                ✓ Grounded attribution
              </text>
            </g>
          </g>
        </g>

        {/* =========================================================================
            ZONE 5: SEAMLESS RETRIEVED CONTEXT LOOP (Vector DB -> Base of LLM)
        ========================================================================= */}
        <g id="retrieved-context-loop">
          {/* Conduit Path sweeping down from Vector DB, looping under pipeline, entering LLM Base */}
          <path
            d="M 540 405 C 620 405, 660 440, 740 440 C 830 440, 900 425, 930 384"
            stroke="url(#retrievalGrad)"
            strokeWidth="2.5"
            strokeDasharray="6 4"
            className="rag-retrieval-loop"
            filter="url(#ragGlow)"
          />

          {/* Clean Arrow Entering Base of LLM Tablet with Zero Overlap */}
          <path d="M 926 386 L 930 376 L 934 386" fill="#38BDF8" />

          {/* "Retrieved Context" Pill: Positioned & Centered Mathematically */}
          <g transform="translate(640, 428)">
            <rect
              width="130"
              height="24"
              rx="12"
              fill="#00122E"
              stroke="#38BDF8"
              strokeWidth="1.2"
            />
            <text
              x="65"
              y="16"
              fill="#38BDF8"
              fontSize="11.5"
              fontWeight="800"
              textAnchor="middle"
              letterSpacing="0.04em"
            >
              Retrieved context
            </text>
          </g>
        </g>

        {/* =========================================================================
            ZONE 6: BOTTOM PROTOCOLS & GOVERNANCE BAR (High-Contrast & Fully Legible)
        ========================================================================= */}

      </svg>

      {/* =========================================================================
          MOBILE RESPONSIVE VIEW (< 940px Viewports)
          - Self-contained gradients & styles to ensure 100% reliable rendering on mobile
          - High-contrast vertical architecture stack
          - Legible text with clean hierarchy
      ========================================================================= */}
      <svg
        className="rag-mobile-svg"
        viewBox="0 0 420 780"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="HexaLearn RAG Mobile Diagram"
        style={{
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 20px 50px rgba(0, 12, 34, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.08)'
        }}
      >
        <defs>
          <linearGradient id="mobRagBgGrad" x1="0" y1="0" x2="420" y2="780" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#010714" />
            <stop offset="45%" stopColor="#00142E" />
            <stop offset="100%" stopColor="#000918" />
          </linearGradient>
        </defs>
        <rect width="420" height="780" rx="20" fill="url(#mobRagBgGrad)" />

        {/* 1. Mobile Top: Data Sources Mini Grid */}
        <g transform="translate(20, 20)">
          <rect width="380" height="120" rx="14" fill="#0F172A" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" />
          <text x="190" y="24" fill="#F8FAFC" fontSize="11" fontWeight="800" textAnchor="middle" letterSpacing="0.08em">
            ENTERPRISE KNOWLEDGE SOURCES
          </text>

          {/* 6 Quick Source Chips */}
          <g transform="translate(15, 36)">
            {/* PDF */}
            <rect width="52" height="30" rx="6" fill="#1E293B" stroke="#EF4444" strokeWidth="1" />
            <text x="26" y="20" fill="#FFFFFF" fontSize="10" fontWeight="800" textAnchor="middle">PDF</text>

            {/* Word */}
            <rect x="60" width="52" height="30" rx="6" fill="#1E293B" stroke="#0284C7" strokeWidth="1" />
            <text x="86" y="20" fill="#FFFFFF" fontSize="10" fontWeight="800" textAnchor="middle">Word</text>

            {/* SQL */}
            <rect x="120" width="52" height="30" rx="6" fill="#1E293B" stroke="#2563EB" strokeWidth="1" />
            <text x="146" y="20" fill="#FFFFFF" fontSize="10" fontWeight="800" textAnchor="middle">SQL</text>

            {/* NoSQL */}
            <rect x="180" width="52" height="30" rx="6" fill="#1E293B" stroke="#4F46E5" strokeWidth="1" />
            <text x="206" y="20" fill="#FFFFFF" fontSize="10" fontWeight="800" textAnchor="middle">NoSQL</text>

            {/* Cloud */}
            <rect x="240" width="52" height="30" rx="6" fill="#1E293B" stroke="#0EA5E9" strokeWidth="1" />
            <text x="266" y="20" fill="#FFFFFF" fontSize="10" fontWeight="800" textAnchor="middle">Cloud</text>

            {/* APIs */}
            <rect x="300" width="50" height="30" rx="6" fill="#1E293B" stroke="#16A34A" strokeWidth="1" />
            <text x="325" y="20" fill="#FFFFFF" fontSize="10" fontWeight="800" textAnchor="middle">APIs</text>
          </g>

          <text x="190" y="105" fill="#A7F3D0" fontSize="10.5" fontWeight="700" textAnchor="middle">
            ● Continuous Data Ingestion Pipelines
          </text>
        </g>

        {/* Connecting Downward Conduit */}
        <line x1="210" y1="140" x2="210" y2="175" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="4 4" className="rag-conduit-stream" />

        {/* 2. Mobile Center: RAG Engine & Brain */}
        <g transform="translate(20, 175)">
          <rect width="380" height="155" rx="16" fill="rgba(15, 23, 42, 0.95)" stroke="#38BDF8" strokeWidth="1.5" />

          {/* Brain Icon Glow */}
          <ellipse cx="70" cy="70" rx="35" ry="30" fill="rgba(56, 189, 248, 0.15)" filter="url(#ragGlow)" />
          <circle cx="58" cy="62" r="4" fill="#38BDF8" />
          <circle cx="82" cy="62" r="4" fill="#67C84A" />
          <circle cx="70" cy="78" r="4" fill="#FFFFFF" />
          <line x1="58" y1="62" x2="82" y2="62" stroke="#38BDF8" strokeWidth="1.5" />
          <line x1="58" y1="62" x2="70" y2="78" stroke="#67C84A" strokeWidth="1.5" />
          <line x1="82" y1="62" x2="70" y2="78" stroke="#FFFFFF" strokeWidth="1.5" />

          {/* RAG Big Title */}
          <text x="125" y="65" fill="url(#ragTitleGrad)" fontSize="26" fontWeight="900" letterSpacing="0.08em">
            RAG ENGINE
          </text>
          <text x="125" y="85" fill="#94A3B8" fontSize="11" fontWeight="600">
            Intelligent Hybrid Retrieval
          </text>

          {/* Vector DB status chip */}
          <g transform="translate(20, 110)">
            <rect width="340" height="32" rx="6" fill="#00142A" stroke="rgba(103, 200, 74, 0.4)" strokeWidth="1" />
            <circle cx="15" cy="16" r="4" fill="#22C55E" />
            <text x="26" y="20" fill="#F8FAFC" fontSize="10.5" fontWeight="700">
              Vector Database: pgvector • Pinecone • Milvus
            </text>
          </g>
        </g>

        {/* Connecting Downward Conduit */}
        <line x1="210" y1="330" x2="210" y2="365" stroke="#67C84A" strokeWidth="2.5" strokeDasharray="4 4" className="rag-conduit-stream" />

        {/* 3. Mobile Pipeline Steps: Chunking -> Embeddings -> Search */}
        <g transform="translate(20, 365)">
          <rect width="380" height="90" rx="14" fill="#0F172A" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" />

          {/* Step 1 */}
          <g transform="translate(15, 15)">
            <rect width="105" height="60" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="1" />
            <text x="52" y="32" fill="#FFFFFF" fontSize="10.5" fontWeight="800" textAnchor="middle">01. Chunking</text>
            <text x="52" y="47" fill="#94A3B8" fontSize="9" fontWeight="600" textAnchor="middle">Multi-modal</text>
          </g>

          {/* Step 2 */}
          <g transform="translate(138, 15)">
            <rect width="105" height="60" rx="8" fill="#1E293B" stroke="#67C84A" strokeWidth="1" />
            <text x="52" y="32" fill="#FFFFFF" fontSize="10.5" fontWeight="800" textAnchor="middle">02. Embed</text>
            <text x="52" y="47" fill="#94A3B8" fontSize="9" fontWeight="600" textAnchor="middle">Dense Vectors</text>
          </g>

          {/* Step 3 */}
          <g transform="translate(260, 15)">
            <rect width="105" height="60" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="1" />
            <text x="52" y="32" fill="#FFFFFF" fontSize="10.5" fontWeight="800" textAnchor="middle">03. Search</text>
            <text x="52" y="47" fill="#94A3B8" fontSize="9" fontWeight="600" textAnchor="middle">Semantic</text>
          </g>
        </g>

        {/* Connecting Downward Conduit with Retrieved Context badge */}
        <line x1="210" y1="455" x2="210" y2="495" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="4 4" className="rag-conduit-stream" />
        <g transform="translate(135, 465)">
          <rect width="150" height="22" rx="11" fill="#00142A" stroke="#38BDF8" strokeWidth="1.2" />
          <text x="75" y="15" fill="#38BDF8" fontSize="9.5" fontWeight="800" textAnchor="middle">
            Retrieved Context
          </text>
        </g>

        {/* 4. Mobile Bottom: LLM Response Interface */}
        <g transform="translate(20, 505)">
          <rect width="380" height="205" rx="16" fill="rgba(15, 23, 42, 0.95)" stroke="#38BDF8" strokeWidth="1.5" />

          {/* Header */}
          <text x="30" y="30" fill="#FFFFFF" fontSize="14" fontWeight="900">
            LLM GENERATION
          </text>
          <rect x="290" y="16" width="70" height="18" rx="9" fill="rgba(34, 197, 94, 0.2)" />
          <text x="325" y="29" fill="#4ADE80" fontSize="8" fontWeight="800" textAnchor="middle">● GROUNDED</text>

          {/* Prompt Bubble */}
          <g transform="translate(20, 45)">
            <rect width="340" height="42" rx="8" fill="rgba(56, 189, 248, 0.12)" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1" />
            <text x="15" y="22" fill="#E2E8F0" fontSize="10.5" fontWeight="700">Enterprise Query: Policy Compliance Check</text>
            <text x="15" y="34" fill="#94A3B8" fontSize="9">Source files referenced automatically</text>
          </g>

          {/* Response Bubble with Attribution */}
          <g transform="translate(20, 95)">
            <rect width="340" height="92" rx="8" fill="rgba(62, 143, 42, 0.12)" stroke="rgba(103, 200, 74, 0.35)" strokeWidth="1" />
            <text x="15" y="24" fill="#67C84A" fontSize="11" fontWeight="800">
              Verified Response: Attributed to internal knowledge
            </text>
            <line x1="15" y1="36" x2="325" y2="36" stroke="#67C84A" strokeWidth="2.5" strokeDasharray="8 4" strokeLinecap="round" />
            <line x1="15" y1="46" x2="260" y2="46" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="8 4" strokeLinecap="round" />

            <rect x="15" y="58" width="310" height="24" rx="4" fill="#00142A" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="1" />
            <text x="170" y="74" fill="#38BDF8" fontSize="9.5" fontWeight="700" textAnchor="middle">
              ✓ Grounded Citations • 0% Hallucination Risk
            </text>
          </g>
        </g>

        {/* Security strip */}
        <text x="210" y="750" fill="#94A3B8" fontSize="9.5" fontWeight="700" textAnchor="middle">
          HexaLearn {iso27001Fact.display || 'ISO/IEC 27001:2022'} Verified • Private VPC Isolation
        </text>
      </svg>
    </div>
  );
};
