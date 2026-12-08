import React from 'react';

interface WebsiteDesignHeroGraphicProps {
  className?: string;
}

/**
 * Animated SVG composition depicting HexaLearn's design-to-production workflow:
 * UI/UX design workspace tokens -> responsive desktop browser interface -> synced mobile viewport
 * -> CMS & eCommerce operational telemetry.
 */
export const WebsiteDesignHeroGraphic: React.FC<WebsiteDesignHeroGraphicProps> = ({
  className = ''
}) => {
  return (
    <div
      className={`webdesign-hero-graphic-root ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '940px',
        margin: '0 auto',
        userSelect: 'none'
      }}
    >
      <style>{`
        @keyframes wdFlowDash {
          0% { stroke-dashoffset: 48; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes wdPulseDot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(1.25); }
        }
        @keyframes wdFloatGentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes wdFloatReverse {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(4px); }
        }

        .wd-flow-line {
          stroke-dasharray: 6 6;
          animation: wdFlowDash 2.2s linear infinite;
        }
        .wd-live-pulse {
          transform-box: fill-box;
          transform-origin: center;
          animation: wdPulseDot 2s ease-in-out infinite;
        }
        .wd-bob-up {
          animation: wdFloatGentle 5s ease-in-out infinite;
        }
        .wd-bob-down {
          animation: wdFloatReverse 5.5s ease-in-out infinite;
        }
        .wd-desktop-svg {
          display: block;
          width: 100%;
          max-width: 100%;
          height: auto;
        }
      `}</style>

      <svg
        className="wd-desktop-svg"
        viewBox="0 0 920 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Website design workspace, responsive desktop browser, mobile layout preview, and CMS eCommerce telemetry"
        style={{
          filter: 'drop-shadow(0 28px 65px rgba(0, 12, 34, 0.55))'
        }}
      >
        <defs>
          <linearGradient id="wd-accent-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#00D2D4" />
          </linearGradient>
          <linearGradient id="wd-browser-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0A1936" />
            <stop offset="100%" stopColor="#040E22" />
          </linearGradient>
          <linearGradient id="wd-card-glow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(0, 210, 212, 0.16)" />
            <stop offset="100%" stopColor="rgba(103, 200, 74, 0.04)" />
          </linearGradient>
          <radialGradient id="wd-ambient" cx="52%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#00D2D4" stopOpacity="0.20" />
            <stop offset="55%" stopColor="#67C84A" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#000C22" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient Stage Halo */}
        <circle cx="470" cy="275" r="265" fill="url(#wd-ambient)" />

        {/* Subtle Architectural Grid Framing */}
        <rect
          x="14"
          y="20"
          width="892"
          height="520"
          rx="26"
          fill="rgba(2, 16, 42, 0.58)"
          stroke="rgba(255, 255, 255, 0.09)"
          strokeWidth="1.2"
        />

        {/* Animated Pipeline Flow Conduits (Workspace -> Browser -> CMS Panel) */}
        <path
          d="M 204 150 C 216 150, 218 180, 230 180"
          stroke="#00D2D4"
          strokeWidth="1.8"
          strokeOpacity="0.85"
          className="wd-flow-line"
        />
        <path
          d="M 660 175 C 670 175, 670 155, 680 155"
          stroke="#67C84A"
          strokeWidth="1.8"
          strokeOpacity="0.85"
          className="wd-flow-line"
        />
        <path
          d="M 660 285 C 670 285, 670 340, 680 340"
          stroke="#38BDF8"
          strokeWidth="1.8"
          strokeOpacity="0.8"
          className="wd-flow-line"
        />
        <path
          d="M 212 395 C 222 395, 222 355, 230 355"
          stroke="#67C84A"
          strokeWidth="1.8"
          strokeOpacity="0.8"
          className="wd-flow-line"
        />

        {/* ============================================================
            1. LEFT PANEL: UI/UX DESIGN WORKSPACE
        ============================================================ */}
        <g className="wd-bob-up">
          <rect
            x="30"
            y="44"
            width="174"
            height="228"
            rx="16"
            fill="#071530"
            stroke="rgba(0, 210, 212, 0.36)"
            strokeWidth="1.4"
          />
          <circle cx="48" cy="65" r="4.5" fill="#67C84A" className="wd-live-pulse" />
          <text
            x="60"
            y="69"
            fill="#00D2D4"
            fontSize="11"
            fontWeight="800"
            letterSpacing="0.8"
            fontFamily="Inter, sans-serif"
          >
            DESIGN TOKENS
          </text>

          {/* Palette Swatches */}
          <rect x="44" y="86" width="32" height="22" rx="6" fill="#001238" stroke="rgba(255,255,255,0.25)" />
          <rect x="82" y="86" width="32" height="22" rx="6" fill="#67C84A" />
          <rect x="120" y="86" width="32" height="22" rx="6" fill="#00D2D4" />
          <rect x="158" y="86" width="32" height="22" rx="6" fill="#38BDF8" />

          {/* Wireframe Component Tree */}
          <rect x="44" y="120" width="146" height="44" rx="9" fill="rgba(255, 255, 255, 0.05)" stroke="rgba(255,255,255,0.12)" />
          <rect x="54" y="130" width="52" height="6" rx="3" fill="#ffffff" opacity="0.9" />
          <rect x="54" y="142" width="108" height="5" rx="2.5" fill="#CBD5E1" opacity="0.6" />
          <rect x="54" y="151" width="76" height="5" rx="2.5" fill="#67C84A" opacity="0.85" />

          {/* Figma Component Chips */}
          <rect x="44" y="176" width="146" height="36" rx="9" fill="rgba(0, 210, 212, 0.10)" stroke="rgba(0, 210, 212, 0.28)" />
          <text x="56" y="198" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="Inter, sans-serif">
            UI/UX Grid System
          </text>

          <rect x="44" y="220" width="146" height="36" rx="9" fill="rgba(103, 200, 74, 0.11)" stroke="rgba(103, 200, 74, 0.30)" />
          <text x="56" y="242" fill="#67C84A" fontSize="11.5" fontWeight="700" fontFamily="Inter, sans-serif">
            Interactive Prototype
          </text>
        </g>

        {/* ============================================================
            2. CENTER STAGE: ENTERPRISE DESKTOP BROWSER WINDOW
        ============================================================ */}
        <g>
          <rect
            x="230"
            y="42"
            width="430"
            height="364"
            rx="18"
            fill="url(#wd-browser-bg)"
            stroke="rgba(255, 255, 255, 0.18)"
            strokeWidth="1.5"
          />

          {/* Browser Chrome Header */}
          <rect x="230" y="42" width="430" height="40" rx="18" fill="#0D1F42" />
          <rect x="230" y="66" width="430" height="16" fill="#0D1F42" />
          <line x1="230" y1="82" x2="660" y2="82" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

          {/* Traffic lights */}
          <circle cx="252" cy="62" r="4.5" fill="#EF4444" opacity="0.88" />
          <circle cx="267" cy="62" r="4.5" fill="#F59E0B" opacity="0.88" />
          <circle cx="282" cy="62" r="4.5" fill="#67C84A" />

          {/* Address Bar */}
          <rect x="302" y="50" width="248" height="24" rx="12" fill="#040E22" stroke="rgba(255,255,255,0.12)" />
          <circle cx="317" cy="62" r="3.5" fill="#67C84A" />
          <text x="328" y="66" fill="#E2E8F0" fontSize="10.5" fontWeight="600" fontFamily="monospace">
            https://enterprise.hexalearn.com
          </text>

          {/* Top-right Core Web Vitals Pill */}
          <rect x="558" y="50" width="90" height="24" rx="12" fill="rgba(103, 200, 74, 0.16)" stroke="rgba(103, 200, 74, 0.45)" />
          <text x="603" y="65.5" textAnchor="middle" fill="#67C84A" fontSize="10.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            CWV 99/100
          </text>

          {/* In-Browser Navbar Mock */}
          <rect x="248" y="96" width="394" height="28" rx="8" fill="rgba(255,255,255,0.05)" />
          <circle cx="265" cy="110" r="6" fill="url(#wd-accent-grad)" />
          <rect x="279" y="107" width="52" height="6" rx="3" fill="#ffffff" opacity="0.92" />
          <rect x="448" y="107" width="34" height="5" rx="2.5" fill="#94A3B8" opacity="0.7" />
          <rect x="492" y="107" width="34" height="5" rx="2.5" fill="#94A3B8" opacity="0.7" />
          <rect x="536" y="107" width="34" height="5" rx="2.5" fill="#94A3B8" opacity="0.7" />
          <rect x="580" y="102" width="52" height="16" rx="8" fill="#67C84A" />

          {/* In-Browser Hero Section */}
          <rect x="248" y="134" width="394" height="124" rx="12" fill="url(#wd-card-glow)" stroke="rgba(0, 210, 212, 0.24)" />
          <rect x="264" y="148" width="136" height="18" rx="9" fill="rgba(0, 210, 212, 0.16)" stroke="rgba(0, 210, 212, 0.35)" />
          <text x="274" y="160.5" fill="#00D2D4" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">
            CUSTOM REACT + CMS
          </text>
          <rect x="264" y="176" width="212" height="11" rx="5.5" fill="#ffffff" />
          <rect x="264" y="193" width="166" height="11" rx="5.5" fill="url(#wd-accent-grad)" />
          <rect x="264" y="213" width="194" height="6" rx="3" fill="#CBD5E1" opacity="0.65" />
          <rect x="264" y="227" width="84" height="18" rx="9" fill="#67C84A" />
          <rect x="356" y="227" width="84" height="18" rx="9" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.24)" />

          {/* Mini Interactive Analytics Widget Inside Browser (Clean non-overlapping bars) */}
          <rect x="494" y="146" width="136" height="98" rx="10" fill="#041026" stroke="rgba(255,255,255,0.16)" />
          <text x="506" y="165" fill="#CBD5E1" fontSize="9.5" fontWeight="800" letterSpacing="0.5" fontFamily="Inter, sans-serif">
            LIGHTHOUSE AUDIT
          </text>
          <rect x="508" y="190" width="20" height="42" rx="4" fill="#38BDF8" opacity="0.8" />
          <rect x="536" y="183" width="20" height="49" rx="4" fill="#00D2D4" opacity="0.9" />
          <rect x="564" y="177" width="20" height="55" rx="4" fill="#67C84A" />
          <rect x="592" y="180" width="20" height="52" rx="4" fill="#67C84A" opacity="0.88" />

          {/* Bottom Browser Capability Cards */}
          <rect x="248" y="272" width="124" height="114" rx="12" fill="rgba(255, 255, 255, 0.05)" stroke="rgba(255, 255, 255, 0.12)" />
          <circle cx="270" cy="294" r="10" fill="rgba(0, 210, 212, 0.18)" />
          <path d="M266 294l3 3 5-5" stroke="#00D2D4" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <text x="260" y="323" fill="#FFFFFF" fontSize="12" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            UI/UX System
          </text>
          <rect x="260" y="335" width="96" height="5" rx="2.5" fill="#CBD5E1" opacity="0.6" />
          <rect x="260" y="346" width="76" height="5" rx="2.5" fill="#94A3B8" opacity="0.45" />
          <rect x="260" y="359" width="84" height="18" rx="9" fill="rgba(0, 210, 212, 0.16)" />
          <text x="302" y="371.5" textAnchor="middle" fill="#00D2D4" fontSize="10" fontWeight="800" fontFamily="Inter, sans-serif">
            Responsive
          </text>

          <rect x="383" y="272" width="124" height="114" rx="12" fill="rgba(255, 255, 255, 0.05)" stroke="rgba(255, 255, 255, 0.12)" />
          <circle cx="405" cy="294" r="10" fill="rgba(103, 200, 74, 0.18)" />
          <path d="M401 294l3 3 5-5" stroke="#67C84A" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <text x="395" y="323" fill="#FFFFFF" fontSize="12" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            Headless CMS
          </text>
          <rect x="395" y="335" width="96" height="5" rx="2.5" fill="#CBD5E1" opacity="0.6" />
          <rect x="395" y="346" width="76" height="5" rx="2.5" fill="#94A3B8" opacity="0.45" />
          <rect x="395" y="359" width="88" height="18" rx="9" fill="rgba(103, 200, 74, 0.16)" />
          <text x="439" y="371.5" textAnchor="middle" fill="#67C84A" fontSize="10" fontWeight="800" fontFamily="Inter, sans-serif">
            WP & Strapi
          </text>

          <rect x="518" y="272" width="124" height="114" rx="12" fill="rgba(255, 255, 255, 0.05)" stroke="rgba(255, 255, 255, 0.12)" />
          <circle cx="540" cy="294" r="10" fill="rgba(56, 189, 248, 0.18)" />
          <path d="M536 294l3 3 5-5" stroke="#38BDF8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <text x="530" y="323" fill="#FFFFFF" fontSize="12" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            WCAG & SEO
          </text>
          <rect x="530" y="335" width="96" height="5" rx="2.5" fill="#CBD5E1" opacity="0.6" />
          <rect x="530" y="346" width="76" height="5" rx="2.5" fill="#94A3B8" opacity="0.45" />
          <rect x="530" y="359" width="88" height="18" rx="9" fill="rgba(56, 189, 248, 0.16)" />
          <text x="574" y="371.5" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="800" fontFamily="Inter, sans-serif">
            508 Verified
          </text>
        </g>

        {/* ============================================================
            3. BOTTOM-LEFT: RESPONSIVE MOBILE VIEWPORT SYNC
        ============================================================ */}
        <g className="wd-bob-down">
          <rect
            x="66"
            y="292"
            width="146"
            height="232"
            rx="22"
            fill="#06132C"
            stroke="#67C84A"
            strokeWidth="1.8"
          />
          <rect x="119" y="303" width="40" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />

          {/* Mobile Header */}
          <rect x="78" y="319" width="122" height="20" rx="6" fill="rgba(255,255,255,0.06)" />
          <circle cx="91" cy="329" r="4" fill="#67C84A" />
          <rect x="172" y="326" width="16" height="2" rx="1" fill="#E2E8F0" />
          <rect x="172" y="330" width="16" height="2" rx="1" fill="#E2E8F0" />

          {/* Mobile Stacked Hero */}
          <rect x="78" y="347" width="122" height="54" rx="10" fill="rgba(0, 210, 212, 0.11)" stroke="rgba(0, 210, 212, 0.28)" />
          <rect x="89" y="359" width="78" height="7" rx="3.5" fill="#ffffff" />
          <rect x="89" y="371" width="58" height="6" rx="3" fill="#00D2D4" />
          <rect x="89" y="383" width="48" height="10" rx="5" fill="#67C84A" />

          {/* Mobile Grid Reflow Cards */}
          <rect x="78" y="409" width="122" height="36" rx="8" fill="rgba(255,255,255,0.06)" />
          <rect x="89" y="420" width="66" height="5" rx="2.5" fill="#E2E8F0" />
          <rect x="89" y="430" width="90" height="4" rx="2" fill="#94A3B8" opacity="0.65" />

          <rect x="78" y="453" width="122" height="36" rx="8" fill="rgba(255,255,255,0.06)" />
          <rect x="89" y="464" width="60" height="5" rx="2.5" fill="#E2E8F0" />
          <rect x="89" y="474" width="84" height="4" rx="2" fill="#94A3B8" opacity="0.65" />

          {/* Mobile Badge */}
          <text x="139" y="511" textAnchor="middle" fill="#67C84A" fontSize="10.5" fontWeight="800" fontFamily="Inter, sans-serif">
            MOBILE RESPONSIVE
          </text>
        </g>

        {/* ============================================================
            4. RIGHT PANEL: CMS & ECOMMERCE DASHBOARD
        ============================================================ */}
        <g className="wd-bob-up">
          {/* CMS Card */}
          <rect
            x="678"
            y="58"
            width="212"
            height="176"
            rx="16"
            fill="#071530"
            stroke="rgba(103, 200, 74, 0.36)"
            strokeWidth="1.4"
          />
          <circle cx="697" cy="80" r="4.5" fill="#67C84A" className="wd-live-pulse" />
          <text x="709" y="84" fill="#67C84A" fontSize="11" fontWeight="800" letterSpacing="0.8" fontFamily="Inter, sans-serif">
            CMS ENGINE
          </text>

          <rect x="694" y="100" width="180" height="32" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.10)" />
          <text x="706" y="120" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="Inter, sans-serif">
            WordPress • Webflow
          </text>

          <rect x="694" y="140" width="180" height="32" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.10)" />
          <text x="706" y="160" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="Inter, sans-serif">
            Strapi • Headless API
          </text>

          <rect x="694" y="180" width="180" height="34" rx="8" fill="rgba(103, 200, 74, 0.14)" />
          <text x="706" y="201" fill="#67C84A" fontSize="11" fontWeight="800" fontFamily="Inter, sans-serif">
            Content Workflow Synced
          </text>

          {/* eCommerce Card */}
          <rect
            x="678"
            y="254"
            width="212"
            height="204"
            rx="16"
            fill="#071530"
            stroke="rgba(56, 189, 248, 0.36)"
            strokeWidth="1.4"
          />
          <circle cx="697" cy="276" r="4.5" fill="#00D2D4" className="wd-live-pulse" />
          <text x="709" y="280" fill="#00D2D4" fontSize="11" fontWeight="800" letterSpacing="0.8" fontFamily="Inter, sans-serif">
            COMMERCE HUB
          </text>

          <text x="694" y="311" fill="#FFFFFF" fontSize="19" fontWeight="800" fontFamily="Outfit, sans-serif">
            99.98%
          </text>
          <text x="768" y="311" fill="#CBD5E1" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Checkout Uptime
          </text>

          {/* Progress Bar */}
          <rect x="694" y="325" width="180" height="7" rx="3.5" fill="rgba(255,255,255,0.12)" />
          <rect x="694" y="325" width="154" height="7" rx="3.5" fill="url(#wd-accent-grad)" />

          <rect x="694" y="346" width="180" height="30" rx="8" fill="rgba(255,255,255,0.05)" />
          <text x="706" y="365" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
            Shopify • WooCommerce
          </text>

          <rect x="694" y="384" width="180" height="30" rx="8" fill="rgba(255,255,255,0.05)" />
          <text x="706" y="403" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
            Catalog & Payment Flows
          </text>

          <text x="694" y="438" fill="#38BDF8" fontSize="10.5" fontWeight="800" fontFamily="Inter, sans-serif">
            • REST API & DB INTEGRATED
          </text>
        </g>

        {/* ============================================================
            5. BOTTOM ARCHITECTURE STATUS STRIP
        ============================================================ */}
        <g>
          <rect
            x="230"
            y="428"
            width="430"
            height="92"
            rx="16"
            fill="rgba(255, 255, 255, 0.04)"
            stroke="rgba(255, 255, 255, 0.14)"
            strokeWidth="1.2"
          />
          <text x="252" y="456" fill="#00D2D4" fontSize="11" fontWeight="800" letterSpacing="1" fontFamily="Inter, sans-serif">
            PRODUCTION ENGINEERING GUARANTEES
          </text>

          <circle cx="258" cy="488" r="4.5" fill="#67C84A" />
          <text x="270" y="492" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">
            React/Next.js/PHP
          </text>

          <circle cx="404" cy="488" r="4.5" fill="#00D2D4" />
          <text x="416" y="492" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">
            WCAG, ADA, and 508
          </text>

          <circle cx="556" cy="488" r="4.5" fill="#38BDF8" />
          <text x="568" y="492" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">
            Technical SEO
          </text>
        </g>
      </svg>
    </div>
  );
};
