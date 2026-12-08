
import React from 'react';

export const EnterpriseSeoHeroGraphic: React.FC = () => {
  return (
    <div className="enterprise-seo-art">
      <style>{`
        .enterprise-seo-art {
          width: 100%;
          max-width: 580px;
          aspect-ratio: 580 / 440;
          margin: 0 auto;
          position: relative;
          isolation: isolate;
          color: #001238;
          background:
            radial-gradient(circle at 50% 48%, rgba(73,164,41,.09), transparent 47%),
            linear-gradient(rgba(0,18,56,.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,18,56,.045) 1px, transparent 1px);
          background-size: 100% 100%, 25px 25px, 25px 25px;
          border-radius: 18px;
          overflow: hidden;
        }

        .enterprise-seo-art svg {
          width: 100%;
          height: 100%;
          display: block;
        }

        .seo-flow-line {
          stroke-dasharray: 6 6;
          animation: seoFlow 16s linear infinite;
        }

        .seo-pulse {
          transform-box: fill-box;
          transform-origin: center;
          animation: seoPulse 3s ease-in-out infinite;
        }

        .seo-pulse-delay {
          animation-delay: 1.1s;
        }

        .seo-rotate {
          transform-box: fill-box;
          transform-origin: center;
          animation: seoRotate 24s linear infinite;
        }

        .seo-signal {
          animation: seoSignal 2.8s ease-in-out infinite;
        }

        @keyframes seoFlow {
          to { stroke-dashoffset: -120; }
        }

        @keyframes seoPulse {
          0%, 100% { opacity: .55; }
          50% { opacity: 1; }
        }

        @keyframes seoRotate {
          to { transform: rotate(360deg); }
        }

        @keyframes seoSignal {
          0%, 100% { opacity: .35; }
          50% { opacity: 1; }
        }

        @media (prefers-reduced-motion: reduce) {
          .enterprise-seo-art * {
            animation: none !important;
          }
        }
      `}</style>

      <svg
        viewBox="0 0 580 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Enterprise technical SEO architecture showing website crawling, indexing, structured data, performance and search visibility"
      >
        <defs>
          <linearGradient id="seoMain" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#001C42" />
            <stop offset="100%" stopColor="#00315B" />
          </linearGradient>

          <linearGradient id="seoGreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#3E8F2A" />
          </linearGradient>

          <linearGradient id="seoCyan" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0891B2" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>

          <filter id="seoShadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="8" stdDeviation="9" floodColor="#001238" floodOpacity=".12" />
          </filter>

          <filter id="seoGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        {/* Background orbital rings */}
        <g opacity=".65">
          <circle cx="290" cy="213" r="170" stroke="#d9e8d8" strokeWidth="1" strokeDasharray="3 7" />
          <circle cx="290" cy="213" r="137" stroke="#dce7ed" strokeWidth="1" />
          <circle cx="290" cy="213" r="104" stroke="#e5edf0" strokeWidth="1" strokeDasharray="2 5" />
        </g>

        {/* Outer orbit indicators */}
        <g className="seo-rotate">
          <circle cx="290" cy="43" r="4" fill="#49A429" />
          <circle cx="460" cy="213" r="4" fill="#0891B2" />
          <circle cx="290" cy="383" r="4" fill="#49A429" />
          <circle cx="120" cy="213" r="4" fill="#0891B2" />
        </g>

        {/* Connecting architecture paths */}
        <g strokeWidth="1.6" strokeLinecap="round">
          <path d="M290 142 V110 H155 V93" stroke="#49A429" className="seo-flow-line" />
          <path d="M350 182 H414 V105 H443" stroke="#0891B2" className="seo-flow-line" />
          <path d="M350 245 H415 V322 H443" stroke="#49A429" className="seo-flow-line" />
          <path d="M290 284 V340 H155 V356" stroke="#0891B2" className="seo-flow-line" />
          <path d="M230 245 H166 V322 H132" stroke="#49A429" className="seo-flow-line" />
          <path d="M230 182 H166 V105 H132" stroke="#0891B2" className="seo-flow-line" />
        </g>

        {/* Connection nodes */}
        {[
          [290, 110], [414, 105], [415, 322], [290, 340], [166, 322], [166, 105]
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="7" fill="#49A429" opacity=".12" />
            <circle cx={x} cy={y} r="3" fill="#49A429" />
          </g>
        ))}

        {/* Central technical SEO platform */}
        <g filter="url(#seoShadow)">
          <rect x="215" y="137" width="150" height="150" rx="19" fill="" stroke="#dbe7df" />
          <rect x="226" y="148" width="128" height="128" rx="13" fill="" />

          {/* Website browser */}
          <rect x="246" y="165" width="88" height="72" rx="7" fill="" stroke="#cbd8d1" />
          <path d="M246 179 H334" stroke="#dce5df" />
          <circle cx="255" cy="172" r="2" fill="#EF4444" />
          <circle cx="262" cy="172" r="2" fill="#F59E0B" />
          <circle cx="269" cy="172" r="2" fill="#49A429" />

          <rect x="255" y="187" width="70" height="8" rx="3" fill="#e4eee1" />
          <rect x="255" y="201" width="30" height="23" rx="3" fill="#d9e9d4" />
          <rect x="291" y="201" width="34" height="5" rx="2" fill="#cbd8e5" />
          <rect x="291" y="211" width="26" height="4" rx="2" fill="#e1e8ed" />
          <rect x="291" y="219" width="30" height="4" rx="2" fill="#e1e8ed" />

          {/* Technical scan symbol */}
          <circle cx="290" cy="254" r="12" stroke="#49A429" strokeWidth="1.5" />
          <path d="M282 254 H298 M290 246 V262" stroke="#49A429" strokeWidth="1.5" />
          <circle cx="290" cy="254" r="4" fill="#49A429" />
        </g>

        <text x="290" y="301" textAnchor="middle" fill="#001238" fontSize="11" fontWeight="800" letterSpacing="1">
          TECHNICAL SEO
        </text>

        {/* Crawl and indexing module */}
        <g filter="url(#seoShadow)">
          <rect x="36" y="47" width="140" height="78" rx="10" fill="white" stroke="#dce8df" />
          <circle cx="57" cy="67" r="12" fill="#edf7e9" />
          <path d="M53 67 L56 70 L62 63" stroke="#3E8F2A" strokeWidth="1.8" strokeLinecap="round" />
          <text x="75" y="66" fill="#001238" fontSize="10" fontWeight="800">CRAWLABILITY</text>
         
          
          <text x="48" y="93" fill="#1e293b" fontSize="9.5" fontWeight="600">URL discovery</text>
          <text x="48" y="108" fill="#1e293b" fontSize="9.5" fontWeight="600">Index management</text>
        </g>

        {/* Search engine module */}
        <g filter="url(#seoShadow)">
          <rect x="404" y="47" width="140" height="78" rx="10" fill="white" stroke="#dce8df" />
          <circle cx="425" cy="67" r="12" fill="#e8f6f9" />
          <circle cx="424" cy="66" r="5" stroke="#0891B2" strokeWidth="1.6" />
          <path d="M428 70 L432 74" stroke="#0891B2" strokeWidth="1.8" strokeLinecap="round" />
          <text x="443" y="66" fill="#001238" fontSize="10" fontWeight="800">INDEXATION</text>
          
          <text x="416" y="93" fill="#1e293b" fontSize="9.5" fontWeight="600">Canonical signals</text>
          <text x="416" y="108" fill="#1e293b" fontSize="9.5" fontWeight="600">Search discovery</text>
        </g>

        {/* Internal linking module */}
        <g filter="url(#seoShadow)">
          <rect x="36" y="288" width="140" height="78" rx="10" fill="white" stroke="#dce8df" />
          <circle cx="57" cy="308" r="12" fill="#edf7e9" />
          <circle cx="53" cy="308" r="2.5" fill="#49A429" />
          <circle cx="61" cy="303" r="2.5" fill="#49A429" />
          <circle cx="61" cy="313" r="2.5" fill="#49A429" />
          <path d="M55 307 L59 304 M55 309 L59 312" stroke="#49A429" strokeWidth="1.3" />
          <text x="75" y="307" fill="#001238" fontSize="10" fontWeight="800">SITE STRUCTURE</text>
          
          <text x="48" y="335" fill="#1e293b" fontSize="9.5" fontWeight="600">Internal linking</text>
          <text x="48" y="350" fill="#1e293b" fontSize="9.5" fontWeight="600">Topic clusters</text>
        </g>

        {/* Structured data module */}
        <g filter="url(#seoShadow)">
          <rect x="404" y="288" width="150" height="78" rx="10" fill="white" stroke="#dce8df" />
          <circle cx="425" cy="308" r="12" fill="#edf9e8ff" />
          <path d="M421 303 L417 308 L421 313 M429 303 L433 308 L429 313 M427 301 L423 315" stroke="#0891B2" strokeWidth="1.4" strokeLinecap="round" />
          <text x="443" y="307" fill="#001238" fontSize="9.5" fontWeight="800">STRUCTURED DATA</text>

          <text x="416" y="335" fill="#1e293b" fontSize="9.5" fontWeight="600">Schema.org markup</text>
          <text x="416" y="350" fill="#1e293b" fontSize="9.5" fontWeight="600">Rich result eligibility</text>
        </g>

        {/* Performance module */}
        <g filter="url(#seoShadow)">
          <rect x="212" y="348" width="156" height="72" rx="10" fill="white" stroke="#dce8df" />
          <circle cx="233" cy="368" r="12" fill="#edf7e9" />
          <path d="M227 371 A7 7 0 0 1 239 371 M233 368 L237 363" stroke="#49A429" strokeWidth="1.5" strokeLinecap="round" />
          <text x="251" y="367" fill="#001238" fontSize="10" fontWeight="800">PERFORMANCE</text>

          <text x="226" y="398" fill="#1e293b" fontSize="10" fontWeight="600">LCP · INP · CLS</text>
        </g>

        {/* International SEO floating module */}
        <g filter="url(#seoShadow)">
          <rect x="212" y="14" width="156" height="72" rx="10" fill="white" stroke="#dce8df" />
          <circle cx="233" cy="36" r="12" fill="#e8f6f9" />
          <circle cx="233" cy="36" r="7" stroke="#0891B2" strokeWidth="1.2" />
          <path d="M226 36 H240 M233 29 C230 32 230 40 233 43 M233 29 C236 32 236 40 233 43" stroke="#0891B2" strokeWidth="1" />
          <text x="251" y="35" fill="#001238" fontSize="10" fontWeight="800">GLOBAL SEO</text>

          <text x="226" y="66" fill="#1e293b" fontSize="10" fontWeight="600">hreflang · Localization</text>
        </g>

        {/* Search visibility signal */}
        <g className="seo-pulse">
          <circle cx="290" cy="213" r="62" stroke="#49A429" strokeWidth="1" opacity=".16" />
          <circle cx="290" cy="213" r="73" stroke="#49A429" strokeWidth="1" opacity=".12" />
        </g>

        {/* Floating telemetry markers */}
        <g className="seo-signal">
          <circle cx="193" cy="157" r="4" fill="#49A429" />
          <circle cx="388" cy="270" r="4" fill="#0891B2" />
          <circle cx="197" cy="270" r="3" fill="#0891B2" />
        </g>

        {/* Small legend */}
        
      </svg>
    </div>
  );
};
