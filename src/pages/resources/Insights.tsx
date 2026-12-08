import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  Cpu,
  Layers,
  FileCheck,
  Compass,
  Lightbulb,
  Building2,
  CheckCircle2,
  TrendingUp,
  Brain,
  Network,
  Activity,
  Sparkles,
  Workflow,
  Sliders,
  Eye,
  BookOpen,
  Terminal,
  Check,
  Database,
  Lock,
  Zap,
  X
} from 'lucide-react';
import {
  INSIGHTS_PERSPECTIVES_DATA,
  STRATEGIC_TOPIC_AREAS,
  InsightPerspective
} from '../../data/insightsData';

interface InsightsPageProps {
  onOpenConsultation: (topic: string) => void;
  onNavigate?: (slug: string) => void;
}

// =========================================================================
// 01. HERO RIGHT-SIDE GRAPHIC: Enterprise Line-Graphics Strategic Intelligence Hub
// Inspired by Industries hero frame but built with animated line graphics & telemetry
// =========================================================================
const InsightsHeroLineGraphic: React.FC = () => {
  const [pulsePhase, setPulsePhase] = useState<number>(0);
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

  useEffect(() => {
    const interval = setInterval(() => {
      setPulsePhase((p) => (p + 1) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '560px',
        margin: '0 auto',
        borderRadius: '20px',
        padding: '2px',
        background: 'linear-gradient(145deg, rgba(0, 210, 212, 0.45) 0%, rgba(0, 69, 147, 0.3) 50%, rgba(103, 200, 74, 0.45) 100%)',
        boxShadow: '0 20px 60px rgba(0, 4, 16, 0.85), 0 0 35px rgba(0, 210, 212, 0.15)',
        boxSizing: 'border-box'
      }}
      className="insights-hero-3d-showcase"
    >
      <div
        style={{
          position: 'relative',
          borderRadius: '18px',
          overflow: 'hidden',
          backgroundColor: '#000c22',
          display: 'flex',
          flexDirection: 'column',
          width: '100%'
        }}
      >
        {/* Top Control Header Bar (Flexbox prevents overlap on any screen size) */}
        <div
          className="insights-hero-top-bar"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.75rem 1rem',
            backgroundColor: 'rgba(0, 18, 48, 0.85)',
            borderBottom: '1px solid rgba(0, 210, 212, 0.2)',
            flexWrap: 'wrap',
            gap: '0.5rem',
            zIndex: 2
          }}
        >
          {/* Left Title Badge */}
          <div
            className="insights-hero-badge-title"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.3rem 0.7rem',
              borderRadius: '999px',
              backgroundColor: 'rgba(0, 12, 34, 0.9)',
              border: '1px solid rgba(0, 210, 212, 0.4)',
              color: '#ffffff',
              fontSize: '0.7rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              fontFamily: 'monospace'
            }}
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: '#67C84A',
                boxShadow: '0 0 8px #67C84A'
              }}
            />
            <span>Strategic Intelligence Hub</span>
          </div>

          {/* Right Governance Badge */}
          <div
            className="insights-hero-badge-gov"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.28rem 0.65rem',
              borderRadius: '6px',
              backgroundColor: 'rgba(0, 23, 56, 0.9)',
              border: '1px solid rgba(103, 200, 74, 0.4)',
              color: 'var(--brand-accent-vibrant, #67C84A)',
              fontSize: '0.68rem',
              fontWeight: 800,
              letterSpacing: '0.04em',
              fontFamily: 'monospace'
            }}
          >
            <ShieldCheck size={13} color="#67C84A" />
            <span>SECURITY-FIRST DELIVERY</span>
          </div>
        </div>

        {/* Animated Vector Line Graphics Canvas */}
        <div
          style={{
            width: '100%',
            height: 'auto',
            position: 'relative',
            background: 'radial-gradient(ellipse at 50% 45%, rgba(0, 36, 80, 0.75) 0%, #000c22 80%)',
            overflow: 'hidden'
          }}
        >
          {/* Subtle Grid Backdrop */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'linear-gradient(to right, rgba(0, 210, 212, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 210, 212, 0.06) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
              pointerEvents: 'none'
            }}
          />

          <svg
            viewBox="0 0 540 275"
            preserveAspectRatio="xMidYMid meet"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: '100%' }}
            aria-label="HexaLearn Strategic Architecture & Line Graphic Telemetry"
          >
            <defs>
              <linearGradient id="cyanLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.3" />
                <stop offset="70%" stopColor="#00d2d4" stopOpacity="1" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="greenLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3E8F2A" stopOpacity="0.3" />
                <stop offset="60%" stopColor="#67C84A" stopOpacity="1" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="blueLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0284c7" stopOpacity="0.3" />
                <stop offset="70%" stopColor="#38bdf8" stopOpacity="1" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="goldLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#eab308" stopOpacity="0.3" />
                <stop offset="70%" stopColor="#fde047" stopOpacity="1" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="areaCyanFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#00d2d4" stopOpacity="0.0" />
              </linearGradient>

              <linearGradient id="areaGreenFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#67C84A" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#67C84A" stopOpacity="0.0" />
              </linearGradient>

              <filter id="nodeGlowFilter" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Ambient Convergence Concentric Radar Rings */}
            <circle cx="260" cy="138" r="85" stroke="rgba(0, 210, 212, 0.12)" strokeWidth="1.2" strokeDasharray="4 6" />
            <circle cx="260" cy="138" r="125" stroke="rgba(103, 200, 74, 0.1)" strokeWidth="1.2" strokeDasharray="3 7" />

            {/* Left Source Nodes (Architectural Inputs) */}
            {/* Input 1: Governed AI & RAG */}
            <g transform="translate(20, 25)">
              <rect x="0" y="0" width="138" height="34" rx="8" fill="rgba(0, 23, 56, 0.9)" stroke="rgba(0, 210, 212, 0.5)" strokeWidth="1" />
              <circle cx="15" cy="17" r="4" fill="#00d2d4" filter="url(#nodeGlowFilter)" />
              <text x="26" y="16" fill="#ffffff" fontSize="10" fontWeight="700" fontFamily="sans-serif">Governed AI &amp; RAG</text>
              <text x="26" y="27" fill="#00d2d4" fontSize="8" fontWeight="600" fontFamily="monospace">Deterministic</text>
            </g>

            {/* Input 2: SCORM & xAPI / cmi5 */}
            <g transform="translate(20, 80)">
              <rect x="0" y="0" width="138" height="34" rx="8" fill="rgba(0, 23, 56, 0.9)" stroke="rgba(103, 200, 74, 0.5)" strokeWidth="1" />
              <circle cx="15" cy="17" r="4" fill="#67C84A" filter="url(#nodeGlowFilter)" />
              <text x="26" y="16" fill="#ffffff" fontSize="10" fontWeight="700" fontFamily="sans-serif">SCORM &amp; xAPI / cmi5</text>
              <text x="26" y="27" fill="#67C84A" fontSize="8" fontWeight="600" fontFamily="monospace">Real-Time Streams</text>
            </g>

            {/* Input 3: WCAG, ADA, and 508 compliance */}
            <g transform="translate(20, 135)">
              <rect x="0" y="0" width="138" height="34" rx="8" fill="rgba(0, 23, 56, 0.9)" stroke="rgba(56, 189, 248, 0.5)" strokeWidth="1" />
              <circle cx="15" cy="17" r="4" fill="#38bdf8" filter="url(#nodeGlowFilter)" />
              <text x="26" y="16" fill="#ffffff" fontSize="9" fontWeight="700" fontFamily="sans-serif">WCAG, ADA, 508</text>
              <text x="26" y="27" fill="#38bdf8" fontSize="8" fontWeight="600" fontFamily="monospace">100% Compliance Gates</text>
            </g>

            {/* Input 4: Enterprise Software Architecture */}
            <g transform="translate(20, 190)">
              <rect x="0" y="0" width="138" height="34" rx="8" fill="rgba(0, 23, 56, 0.9)" stroke="rgba(250, 204, 21, 0.5)" strokeWidth="1" />
              <circle cx="15" cy="17" r="4" fill="#facc15" filter="url(#nodeGlowFilter)" />
              <text x="26" y="16" fill="#ffffff" fontSize="10" fontWeight="700" fontFamily="sans-serif">Enterprise Software</text>
              <text x="26" y="27" fill="#facc15" fontSize="8" fontWeight="600" fontFamily="monospace">Cloud Scale SLA</text>
            </g>

            {/* Connecting Convergence Flow Lines from Inputs to Center */}
            <path
              d="M 158 42 C 198 42, 215 125, 245 135"
              stroke="url(#cyanLineGrad)"
              strokeWidth="2"
              fill="none"
              strokeDasharray="6 4"
              className="insights-flow-dash"
            />
            <path
              d="M 158 97 C 195 97, 215 135, 245 137"
              stroke="url(#greenLineGrad)"
              strokeWidth="2"
              fill="none"
              strokeDasharray="6 4"
              className="insights-flow-dash"
            />
            <path
              d="M 158 152 C 195 152, 215 142, 245 139"
              stroke="url(#blueLineGrad)"
              strokeWidth="2"
              fill="none"
              strokeDasharray="6 4"
              className="insights-flow-dash"
            />
            <path
              d="M 158 207 C 198 207, 215 152, 245 143"
              stroke="url(#goldLineGrad)"
              strokeWidth="2"
              fill="none"
              strokeDasharray="6 4"
              className="insights-flow-dash"
            />

            {/* Central HexaLearn Hub Node */}
            <g transform="translate(260, 138)">
              <circle
                r="34"
                fill="rgba(0, 23, 56, 0.95)"
                stroke="#00d2d4"
                strokeWidth="1.8"
                filter="url(#nodeGlowFilter)"
              />
              <circle
                r="42"
                fill="none"
                stroke="rgba(103, 200, 74, 0.4)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              {/* HexaLearn Favicon Emblem */}
              <image
                href={`${cleanBaseUrl}hexalearn-favicon.png`}
                x="-21"
                y="-21"
                width="42"
                height="42"
                preserveAspectRatio="xMidYMid meet"
                style={{ filter: 'drop-shadow(0 0 8px rgba(0, 210, 212, 0.5))' }}
              />
              <text
                x="0"
                y="50"
                textAnchor="middle"
                fill="#00d2d4"
                fontSize="7.5"
                fontWeight="700"
                letterSpacing="0.05em"
                fontFamily="monospace"
              >
                STRATEGIC CONVERGENCE
              </text>
            </g>

            {/* Right Side: Live Telemetry Monitors */}
            {/* Monitor Card 1 */}
            <g transform="translate(345, 25)">
              <rect x="0" y="0" width="175" height="98" rx="10" fill="rgba(0, 18, 48, 0.9)" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1" />
              <text x="12" y="20" fill="#94a3b8" fontSize="8" fontWeight="700" letterSpacing="0.06em" style={{ textTransform: 'uppercase' }}>Live Accuracy Stream</text>
              <text x="12" y="40" fill="#00d2d4" fontSize="17" fontWeight="900">99.98%</text>
              <text x="88" y="40" fill="#67C84A" fontSize="9" fontWeight="700">Deterministic</text>

              {/* Vector Area Line Graph */}
              <path
                d="M 12 84 Q 38 60, 65 68 T 115 54 T 162 50 L 162 90 L 12 90 Z"
                fill="url(#areaCyanFill)"
              />
              <path
                d="M 12 84 Q 38 60, 65 68 T 115 54 T 162 50"
                stroke="#00d2d4"
                strokeWidth="1.8"
                fill="none"
              />
              <circle cx="162" cy="50" r="3" fill="#ffffff" stroke="#00d2d4" strokeWidth="1.5" />
            </g>

            {/* Monitor Card 2 */}
            <g transform="translate(345, 140)">
              <rect x="0" y="0" width="175" height="98" rx="10" fill="rgba(0, 18, 48, 0.9)" stroke="rgba(103, 200, 74, 0.4)" strokeWidth="1" />
              <text x="12" y="20" fill="#94a3b8" fontSize="8" fontWeight="700" letterSpacing="0.06em" style={{ textTransform: 'uppercase' }}>Telemetry Throughput</text>
              <text x="12" y="40" fill="#67C84A" fontSize="17" fontWeight="900">&lt;120ms</text>

              {/* Vector Area Line Graph */}
              <path
                d="M 12 86 Q 42 76, 75 62 T 125 70 T 162 52 L 162 90 L 12 90 Z"
                fill="url(#areaGreenFill)"
              />
              <path
                d="M 12 86 Q 42 76, 75 62 T 125 70 T 162 52"
                stroke="#67C84A"
                strokeWidth="1.8"
                fill="none"
              />
              <circle cx="162" cy="52" r="3" fill="#ffffff" stroke="#67C84A" strokeWidth="1.5" />
            </g>
          </svg>
        </div>

        {/* Bottom Telemetry Ribbon (Properly positioned beneath the SVG so it never overlaps graphics) */}
        <div
          style={{
            background: 'linear-gradient(to top, rgba(0, 12, 34, 0.98) 0%, rgba(0, 18, 48, 0.95) 100%)',
            padding: '1rem 1.25rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '0.75rem',
            textAlign: 'center',
            borderTop: '1px solid rgba(0, 210, 212, 0.25)'
          }}
          className="insights-telemetry-ribbon"
        >
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#ffffff' }}>5+</div>
            <div style={{ fontSize: '0.68rem', color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 800 }}>Domains</div>
          </div>
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--brand-accent-vibrant, #67C84A)' }}>100%</div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-inverse-muted, #94a3b8)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 700 }}>Governed RAG</div>
          </div>
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#ffffff' }}>Zero</div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-inverse-muted, #94a3b8)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 700 }}>Audit Risk</div>
          </div>
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--brand-gold-400, #ffcd26)' }}>99.9%</div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-inverse-muted, #94a3b8)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 700 }}>SLA Uptime</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// MAIN INSIGHTS & STRATEGIC PERSPECTIVES PAGE COMPONENT
// =========================================================================
export const InsightsPage: React.FC<InsightsPageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const [selectedPerspective, setSelectedPerspective] = useState<InsightPerspective | null>(null);
  const [activeTab, setActiveTab] = useState<string>('featured');
  const [activeDomain, setActiveDomain] = useState<number>(1);

  const featured = INSIGHTS_PERSPECTIVES_DATA.find((p) => p.featured) || INSIGHTS_PERSPECTIVES_DATA[0];
  const regularPerspectives = INSIGHTS_PERSPECTIVES_DATA.filter((p) => !p.featured);

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="insights-page-wrapper" style={{ backgroundColor: '#ffffff', color: 'var(--text-primary, #001738)', overflowX: 'clip' }}>
      {/* ========================================================================= */}
      {/* SECTION 01 — HERO (DARK SIGNATURE THEME MATCHING CONTACT & WHY HEXALEARN)  */}
      {/* ========================================================================= */}
      <section
        id="hero"
        style={{
          position: 'relative',
          paddingTop: 'calc(118px + clamp(1.5rem, 3vw, 2.5rem))',
          paddingBottom: 'clamp(3.5rem, 6vw, 5rem)',
          backgroundColor: '#000c22',
          color: '#ffffff',
          overflow: 'hidden'
        }}
      >
        {/* Subtle Ambient Radial Deep Space Aura */}
        <div
          style={{
            position: 'absolute',
            top: '-15%',
            right: '-5%',
            width: '650px',
            height: '650px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 69, 147, 0.45) 0%, rgba(73, 164, 41, 0.15) 45%, transparent 70%)',
            opacity: 0.4,
            filter: 'blur(75px)',
            pointerEvents: 'none',
            zIndex: 0
          }}
          aria-hidden="true"
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-20%',
            left: '-10%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 210, 212, 0.2) 0%, rgba(103, 200, 74, 0.1) 45%, transparent 70%)',
            opacity: 0.35,
            filter: 'blur(80px)',
            pointerEvents: 'none',
            zIndex: 0
          }}
          aria-hidden="true"
        />

        {/* Decorative Grid Backdrop */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(to right, rgba(0, 210, 212, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 210, 212, 0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            pointerEvents: 'none',
            zIndex: 0
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          {/* Premium Breadcrumb Navigation (Exact Dark Theme from Contact & WhyHexaLearn) */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '1.6rem',
              position: 'relative',
              zIndex: 5
            }}
          >
            <ol
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                listStyle: 'none',
                padding: 0,
                margin: 0,
                gap: '0.7rem',
                fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif)",
                fontSize: '0.78rem',
                lineHeight: 1
              }}
            >
              {/* Home */}
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) onNavigate('/');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'rgba(255,255,255,0.72)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#67C84A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.72)';
                  }}
                >
                  {/* Home Icon */}
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10.5L12 3L21 10.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M5.5 9.5V20H18.5V9.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.5 20V14H14.5V20"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <span>Home</span>
                </a>
              </li>

              {/* Bold Separator */}
              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)' }} />

              {/* Resources Parent */}
              <li>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    color: 'rgba(255, 255, 255, 0.72)',
                    fontWeight: 600,
                    letterSpacing: '0.02em'
                  }}
                >
                  Resources
                </span>
              </li>

              {/* Bold Separator */}
              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)' }} />

              {/* Current Page */}
              <li
                aria-current="page"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: '#ffffff',
                  fontWeight: 700,
                  letterSpacing: '0.02em',
                  textDecoration: 'none'
                }}
              >
                {/* Green Indicator Dot */}
                <span
                  aria-hidden="true"
                  style={{
                    width: '5px',
                    height: '5px',
                    borderRadius: '50%',
                    background: '#67C84A',
                    display: 'inline-block',
                    boxShadow: '0 0 0 4px rgba(103,200,74,0.12)'
                  }}
                />

                <span>Insights & strategic perspectives</span>
              </li>
            </ol>
          </nav>

          {/* 2-Column Responsive Hero Grid */}
          <div
            className="insights-hero-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.15fr 0.95fr',
              gap: 'clamp(2.5rem, 5vw, 4.5rem)',
              alignItems: 'center'
            }}
          >
            {/* Left: Strategic Narrative */}
            <div>
              {/* Badge Pill */}


              <h1
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.35rem, 4.2vw, 2.65rem)',
                  fontWeight: 800,
                  lineHeight: 1.15,
                  letterSpacing: '-0.03em',
                  color: '#ffffff',
                  marginBottom: '1.25rem'
                }}
              >
                Thinking beyond the next{' '} <br></br>
                <span
                  style={{
                    background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  learning initiative
                </span>
              </h1>

              <p
                style={{
                  fontSize: 'clamp(1.02rem, 1.35vw, 1.15rem)',
                  lineHeight: 1.65,
                  color: 'var(--text-inverse-muted, #94a3b8)',
                  maxWidth: '640px',
                  margin: '0 0 2rem 0',
                  fontWeight: 400
                }}
              >
                Executive perspectives on enterprise learning architecture, AI governance, WCAG, ADA and section 508 compliance, learning telemetry,
                and the economics of building custom software at global scale.
              </p>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', marginBottom: '2.5rem' }}>
                <button
                  onClick={() => {
                    if (onNavigate) {
                      onNavigate('/our-expertise');
                    } else {
                      window.location.href = '/our-expertise';
                    }
                  }}
                  className="btn btn-primary"
                  style={{
                    padding: '0.85rem 1.85rem',
                    fontSize: '15.2px',
                    fontWeight: 700,
                    borderRadius: 'var(--radius-full, 9999px)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.6rem'
                  }}
                >
                  <span>Explore our expertise</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  onClick={() => onOpenConsultation('Strategic Advisory: Executive Perspective Inquiry')}
                  className="btn btn-secondary"
                  style={{
                    padding: '0.85rem 1.65rem',
                    fontSize: '15.2px',
                    fontWeight: 700,
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    color: '#ffffff',
                    borderColor: 'rgba(255, 255, 255, 0.2)'
                  }}
                >
                  <span>Connect with our experts</span>
                </button>
              </div>

              {/* Rapid Executive Feature Pills */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '1.25rem',
                  fontSize: '0.8rem',
                  color: 'rgba(255, 255, 255, 0.72)',
                  fontWeight: 600
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Check size={14} color="#67C84A" />
                  <span>Governed RAG pipelines</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Check size={14} color="#67C84A" />
                  <span>WCAG, ADA, and 508 compliance</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Check size={14} color="#67C84A" />
                  <span>SCORM &amp; xAPI / cmi5 telemetry</span>
                </div>
              </div>
            </div>

            {/* Right: Industries-Inspired Line Graphics Telemetry Hub */}
            <div className="insights-hero-visual-col" style={{ display: 'flex', justifyContent: 'center' }}>
              <InsightsHeroLineGraphic />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* IN-PAGE STICKY SUB-NAVIGATION BAR (MATCHING CONTACT & WHY HEXALEARN)       */}
      {/* ========================================================================= */}
      {/* <div
        className="insights-subnav-sticky"
        style={{
          position: 'sticky',
          top: 'var(--header-height, 72px)',
          zIndex: 40,
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid #e2e8f0',
          padding: '0.65rem 0'
        }}
      >
        <div className="container-wide" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', overflowX: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexShrink: 0 }}>
            {[
              { id: 'featured-perspective', label: 'Featured Perspective' },
              { id: 'executive-perspectives', label: 'Executive Perspectives' },
              { id: 'architectural-domains', label: 'Core Architectural Domains' },
              { id: 'practical-blog', label: 'Enterprise Learning Blog' }
            ].map((navItem) => {
              const isActive = activeTab === navItem.id;
              return (
                <button
                  key={navItem.id}
                  onClick={() => scrollToSection(navItem.id)}
                  style={{
                    padding: '0.45rem 1rem',
                    borderRadius: '100px',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    border: isActive ? '1px solid #3E8F2A' : '1px solid #e2e8f0',
                    backgroundColor: isActive ? 'rgba(62, 143, 42, 0.1)' : '#ffffff',
                    color: isActive ? '#3E8F2A' : '#475569',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {navItem.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => onOpenConsultation('Strategic Advisory: Leadership Consultation')}
            style={{
              padding: '0.45rem 1.15rem',
              borderRadius: '100px',
              fontSize: '0.8rem',
              fontWeight: 700,
              backgroundColor: '#001238',
              color: '#ffffff',
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              flexShrink: 0
            }}
          >
            <span>Consult leadership</span>
            <ChevronRight size={13} />
          </button>
        </div>
      </div> */}

      {/* ========================================================================= */}
      {/* SECTION 02 — FEATURED PERSPECTIVE (EDITORIAL SPLIT WITH ARCHITECTURE ART)*/}
      {/* ========================================================================= */}
      <section
        id="featured-perspective"
        className="section"
        style={{
          backgroundColor: '#f8fafc',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.45rem 1rem',
              backgroundColor: 'rgba(62, 143, 42, 0.08)',
              border: '1px solid rgba(62, 143, 42, 0.22)',
              borderRadius: '100px',
              marginBottom: '1.75rem'
            }}
          >
            <Brain size={14} color="var(--brand-primary, #3E8F2A)" />
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                color: 'var(--brand-primary, #3E8F2A)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em'
              }}
            >
              FEATURED STRATEGIC PERSPECTIVE
            </span>
          </div>

          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              padding: 'clamp(2rem, 4vw, 3.5rem)',
              border: '1.5px solid var(--border-light, #e2e8f0)',
              boxShadow: '0 20px 45px rgba(0, 18, 56, 0.05)',
              display: 'flex',
              flexDirection: 'column',
              gap: '2.5rem'
            }}
          >
            {/* 1st Row: Symmetrical Circuit Convergence Line Graphic (Matching User Blueprint Design) */}
            <div
              style={{
                width: '100%',
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '0.5rem 0 1.25rem 0'
              }}
            >
              <svg
                viewBox="0 0 1000 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: '100%', maxHeight: '95px', height: 'auto', display: 'block', overflow: 'visible' }}
                aria-label="HexaLearn Strategic Architecture Circuit Convergence"
              >
                <defs>
                  <filter id="fCircuitGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur1" />
                    <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur2" />
                    <feMerge>
                      <feMergeNode in="blur2" />
                      <feMergeNode in="blur1" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Center Concentric Beacon */}
                <circle cx="500" cy="50" r="28" fill="none" stroke="rgba(34, 197, 94, 0.2)" strokeWidth="0.9" />
                <circle cx="500" cy="50" r="18" fill="none" stroke="rgba(34, 197, 94, 0.4)" strokeWidth="1" />
                <circle cx="500" cy="50" r="11" fill="rgba(34, 197, 94, 0.15)" />
                <circle cx="500" cy="50" r="8" fill="#16a34a" filter="url(#fCircuitGlow)" />
                <circle cx="500" cy="50" r="4" fill="#15803d" />
                <circle cx="500" cy="50" r="1.5" fill="#ffffff" />

                {/* Vertical Axis Constellation Dots along x=500 */}
                <circle cx="500" cy="10" r="1.2" fill="#16a34a" />
                <circle cx="500" cy="20" r="2" fill="#16a34a" />
                <circle cx="500" cy="32" r="2.8" fill="#16a34a" />
                <circle cx="500" cy="68" r="2.8" fill="#16a34a" />
                <circle cx="500" cy="80" r="2" fill="#16a34a" />
                <circle cx="500" cy="90" r="1.2" fill="#16a34a" />

                {/* ========================================================= */}
                {/* LEFT BRANCH TRACES                                        */}
                {/* ========================================================= */}
                {/* Main Central Left Stem */}
                <path d="M 500 50 L 430 50" stroke="#22c55e" strokeWidth="1.6" />

                {/* Track 1: Upper Outer (Vibrant Green) */}
                <path
                  d="M 430 50 C 390 50, 360 20, 310 20 L 140 20"
                  stroke="#22c55e"
                  strokeWidth="1.5"
                  fill="none"
                />
                <circle cx="140" cy="20" r="7.5" stroke="rgba(34, 197, 94, 0.35)" strokeWidth="1" fill="none" />
                <circle cx="140" cy="20" r="4.5" fill="#16a34a" />

                {/* Track 2: Upper Middle (Light Green with open node) */}
                <circle cx="320" cy="50" r="3" fill="#ffffff" stroke="#22c55e" strokeWidth="1.5" />
                <path
                  d="M 320 50 C 290 50, 275 35, 255 35 L 225 35"
                  stroke="rgba(34, 197, 94, 0.6)"
                  strokeWidth="1.3"
                  fill="none"
                />
                <circle cx="225" cy="35" r="3.5" fill="#ffffff" stroke="#86efac" strokeWidth="1.5" />

                {/* Track 3: Lower Middle (Light Slate / Grey) */}
                <path
                  d="M 380 50 C 340 50, 320 65, 280 65 L 155 65"
                  stroke="rgba(203, 213, 225, 0.85)"
                  strokeWidth="1.2"
                  fill="none"
                />
                <circle cx="155" cy="65" r="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

                {/* Track 4: Lower Outer (Vibrant Green with Dotted Ring) */}
                <path
                  d="M 430 50 C 385 50, 365 78, 310 78 L 195 78"
                  stroke="#22c55e"
                  strokeWidth="1.5"
                  fill="none"
                />
                <circle cx="255" cy="78" r="3" fill="#ffffff" stroke="#22c55e" strokeWidth="1.5" />
                <circle cx="195" cy="78" r="8" stroke="rgba(34, 197, 94, 0.45)" strokeWidth="1" strokeDasharray="2 2" fill="none" />
                <circle cx="195" cy="78" r="4.5" fill="#16a34a" />

                {/* ========================================================= */}
                {/* RIGHT BRANCH TRACES (SYMMETRICAL MIRROR)                  */}
                {/* ========================================================= */}
                {/* Main Central Right Stem */}
                <path d="M 500 50 L 570 50" stroke="#22c55e" strokeWidth="1.6" />

                {/* Track 1: Upper Outer (Vibrant Green) */}
                <path
                  d="M 570 50 C 610 50, 640 20, 690 20 L 860 20"
                  stroke="#22c55e"
                  strokeWidth="1.5"
                  fill="none"
                />
                <circle cx="860" cy="20" r="7.5" stroke="rgba(34, 197, 94, 0.35)" strokeWidth="1" fill="none" />
                <circle cx="860" cy="20" r="4.5" fill="#16a34a" />

                {/* Track 2: Upper Middle (Light Green with open node) */}
                <circle cx="680" cy="50" r="3" fill="#ffffff" stroke="#22c55e" strokeWidth="1.5" />
                <path
                  d="M 680 50 C 710 50, 725 35, 745 35 L 775 35"
                  stroke="rgba(34, 197, 94, 0.6)"
                  strokeWidth="1.3"
                  fill="none"
                />
                <circle cx="775" cy="35" r="3.5" fill="#ffffff" stroke="#86efac" strokeWidth="1.5" />

                {/* Track 3: Lower Middle (Light Slate / Grey) */}
                <path
                  d="M 620 50 C 660 50, 680 65, 720 65 L 845 65"
                  stroke="rgba(203, 213, 225, 0.85)"
                  strokeWidth="1.2"
                  fill="none"
                />
                <circle cx="845" cy="65" r="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

                {/* Track 4: Lower Outer (Vibrant Green with Dotted Ring) */}
                <path
                  d="M 570 50 C 615 50, 635 78, 690 78 L 805 78"
                  stroke="#22c55e"
                  strokeWidth="1.5"
                  fill="none"
                />
                <circle cx="745" cy="78" r="3" fill="#ffffff" stroke="#22c55e" strokeWidth="1.5" />
                <circle cx="805" cy="78" r="8" stroke="rgba(34, 197, 94, 0.45)" strokeWidth="1" strokeDasharray="2 2" fill="none" />
                <circle cx="805" cy="78" r="4.5" fill="#16a34a" />
              </svg>
            </div>

            {/* 2nd Row: 2-Column Editorial & Governed RAG Pipeline Console Layout */}
            <div
              className="featured-perspective-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: '1.15fr 0.85fr',
                gap: 'clamp(2.5rem, 4vw, 3.5rem)',
                alignItems: 'center'
              }}
            >
              {/* Left: Article Details & Key Strategic Takeaways */}
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    marginBottom: '1.25rem',
                    fontSize: '0.85rem',
                    color: 'var(--text-muted, #64748b)',
                    fontWeight: 600
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '0.35rem 0.85rem',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(34, 197, 94, 0.12)',
                      border: '1px solid rgba(34, 197, 94, 0.28)',
                      color: '#15803d',
                      fontWeight: 800,
                      fontSize: '0.82rem'
                    }}
                  >
                    {featured.category}
                  </span>
                  <span>·</span>
                  <span>{featured.readTime}</span>
                  <span>·</span>
                  <span>{featured.publicationDate}</span>
                </div>

                <h2
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(1.85rem, 2.8vw, 2.45rem)',
                    color: 'var(--brand-navy-950, #001238)',
                    marginBottom: '1.25rem',
                    lineHeight: 1.25,
                    fontWeight: 800,
                    letterSpacing: '-0.02em'
                  }}
                >
                  {featured.title}
                </h2>

                <p
                  style={{
                    fontSize: '1.05rem',
                    color: 'var(--text-secondary, #475569)',
                    lineHeight: 1.65,
                    marginBottom: '1.75rem'
                  }}
                >
                  {featured.summary}
                </p>

                {/* Key Architectural Takeaways Box */}
                {featured.strategicTakeaways && (
                  <div
                    style={{
                      backgroundColor: '#f8fafc',
                      borderRadius: '16px',
                      padding: '1.25rem 1.5rem',
                      marginBottom: '1.75rem',
                      border: '1px solid #e2e8f0'
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        color: 'var(--brand-navy-950, #001238)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        marginBottom: '0.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem'
                      }}
                    >
                      <CheckCircle2 size={14} color="#3E8F2A" />
                      <span>Executive Architecture Takeaways:</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                      {featured.strategicTakeaways.map((takeaway, idx) => (
                        <div
                          key={idx}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.55rem',
                            fontSize: '0.88rem',
                            color: '#334155',
                            lineHeight: 1.45
                          }}
                        >
                          <span style={{ color: '#3E8F2A', fontWeight: 800 }}>✓</span>
                          <span>{takeaway}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Executive Quote Styled Card */}
                {featured.executiveQuote && (
                  <div
                    style={{
                      borderLeft: '3px solid var(--brand-primary, #3E8F2A)',
                      paddingLeft: '1.25rem',
                      marginBottom: '2rem',
                      fontStyle: 'italic',
                      color: 'var(--brand-navy-950, #001238)',
                      fontSize: '0.98rem',
                      lineHeight: 1.6,
                      backgroundColor: 'rgba(62, 143, 42, 0.03)',
                      padding: '1rem 1.25rem',
                      borderRadius: '0 12px 12px 0'
                    }}
                  >
                    "{featured.executiveQuote}"
                  </div>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                  <button
                    onClick={() => setSelectedPerspective(featured)}
                    className="btn btn-primary"
                    style={{ padding: '0.85rem 1.75rem', fontSize: '0.95rem', borderRadius: '100px' }}
                  >
                    <span>Read perspective summary</span>
                    <ArrowRight size={15} />
                  </button>

                  <button
                    onClick={() => onOpenConsultation(`Executive Discussion: ${featured.title}`)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--brand-primary, #3E8F2A)',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem'
                    }}
                  >
                    <span>Discuss this architecture</span>
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>

              {/* Right: Governed RAG Pipeline Specification Visual Console */}
              <div
                style={{
                  backgroundColor: 'var(--brand-navy-950, #001238)',
                  borderRadius: '20px',
                  padding: '2.25rem',
                  border: '1.5px solid rgba(0, 210, 212, 0.3)',
                  boxShadow: '0 20px 50px rgba(0, 12, 34, 0.35)',
                  color: '#ffffff'
                }}
              >
                <div
                  style={{
                    fontSize: '0.725rem',
                    fontWeight: 800,
                    color: 'var(--brand-cyan-300, #00d2d4)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    marginBottom: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <Brain size={16} color="var(--brand-cyan-300, #00d2d4)" />
                    <span>GOVERNED RAG PIPELINE SPECIFICATION</span>
                  </div>
                </div>

                {/* 5-Step Architectural Signal Sequence */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {[
                    { stage: '01', title: 'Enterprise knowledge integration', desc: 'Secure indexing of SOPs & policy manuals', icon: Database },
                    { stage: '02', title: 'Deterministic knowledge retrieval', desc: 'Grounded RAG search with document-level controls', icon: Network },
                    { stage: '03', title: 'Policy & guardrail validation', desc: 'Pre-generation AI Guardrails', icon: ShieldCheck },
                    { stage: '04', title: 'Human-in-the-loop review', desc: 'SME sign-off gating for high-risk domains', icon: Eye },
                    { stage: '05', title: 'Verified adaptive delivery', desc: 'SCORM & xAPI compliant learner assessment', icon: FileCheck }
                  ].map((item, idx) => {
                    const IconComp = item.icon;
                    return (
                      <div
                        key={idx}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.85rem',
                          padding: '0.75rem 1rem',
                          borderRadius: '12px',
                          backgroundColor: 'rgba(255, 255, 255, 0.04)',
                          border: '1px solid rgba(255, 255, 255, 0.08)',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                          e.currentTarget.style.borderColor = 'rgba(0, 210, 212, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.04)';
                          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                        }}
                      >
                        <div
                          style={{
                            width: '30px',
                            height: '30px',
                            borderRadius: '8px',
                            backgroundColor: 'rgba(0, 210, 212, 0.12)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0
                          }}
                        >
                          <IconComp size={15} color="#00d2d4" />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2px' }}>
                            <span style={{ fontSize: '0.68rem', fontWeight: 800, color: 'var(--brand-accent-vibrant, #67C84A)', fontFamily: 'monospace' }}>
                              {item.stage}
                            </span>
                            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#ffffff' }}>
                              {item.title}
                            </span>
                          </div>
                          <div style={{ fontSize: '0.74rem', color: 'var(--text-inverse-muted, #94a3b8)' }}>
                            {item.desc}
                          </div>
                        </div>
                        <span style={{ color: '#67C84A', fontSize: '0.75rem', fontWeight: 800 }}>✓</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 03 — STRATEGIC PERSPECTIVES (EDITORIAL HORIZONTAL ROWS)          */}
      {/* ========================================================================= */}


      {/* ========================================================================= */}
      {/* SECTION 04 — CORE ARCHITECTURAL DOMAINS (MODERN BENTO MATRIX REDESIGN)     */}
      {/* ========================================================================= */}
      <section
        id="architectural-domains"
        className="section"
        style={{
          backgroundColor: '#f8fafc',
          paddingTop: 'clamp(4rem, 6vw, 5.5rem)',
          paddingBottom: 'clamp(4rem, 6vw, 5.5rem)',
          borderTop: '1px solid var(--border-light, #e2e8f0)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          <div style={{ maxWidth: '820px', margin: '0 auto 3.25rem auto', textAlign: 'center' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.45rem 1rem',
                backgroundColor: 'rgba(62, 143, 42, 0.08)',
                border: '1px solid rgba(62, 143, 42, 0.22)',
                borderRadius: '100px',
                marginBottom: '1rem'
              }}
            >
              <Workflow size={14} color="var(--brand-primary, #3E8F2A)" />
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: 'var(--brand-primary, #3E8F2A)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em'
                }}
              >
                CORE ARCHITECTURAL DOMAINS
              </span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2rem, 3.4vw, 2.75rem)',
                color: 'var(--brand-navy-950, #001238)',
                marginBottom: '0.75rem',
                lineHeight: 1.2,
                fontWeight: 800
              }}
            >
              What enterprise leaders are prioritizing
            </h2>
            <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary, #475569)', maxWidth: '780px', margin: '0 auto', lineHeight: 1.65 }}>
              The recurring technology, compliance, and governance topics we dissect for senior
              executives across our delivery pods.
            </p>
          </div>

          {/* 8-Card Architectural Domains Grid (Matching Expertise.tsx Delivery Practice Blueprint Design) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '1.25rem'
            }}
          >
            {STRATEGIC_TOPIC_AREAS.map((topic, index) => {
              const isCardActive = activeDomain === index;
              const seqStr = String(index + 1).padStart(2, '0');

              return (
                <div
                  key={topic.id}
                  onClick={() => setActiveDomain(index)}
                  style={{
                    backgroundColor: '#ffffff',
                    backgroundImage: isCardActive
                      ? 'radial-gradient(circle at 95% 10%, rgba(255, 205, 38, 0.28) 0%, rgba(255, 224, 102, 0.12) 35%, transparent 65%), linear-gradient(to right, rgba(255, 205, 38, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 205, 38, 0.06) 1px, transparent 1px)'
                      : 'radial-gradient(circle at 95% 10%, rgba(0, 210, 212, 0.16) 0%, rgba(56, 189, 248, 0.08) 35%, transparent 65%), linear-gradient(to right, rgba(0, 69, 147, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 69, 147, 0.05) 1px, transparent 1px)',
                    backgroundSize: '100% 100%, 20px 20px, 20px 20px',
                    borderRadius: '16px',
                    border: isCardActive ? '1.5px solid var(--brand-gold-400, #ffcd26)' : '1.5px solid #cbd5e1',
                    padding: '1.65rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    minHeight: '260px',
                    boxShadow: isCardActive
                      ? '0 12px 28px -8px rgba(255, 205, 38, 0.25), 0 2px 8px rgba(0, 0, 0, 0.02)'
                      : '0 10px 30px -10px rgba(0, 69, 147, 0.08)',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'border-color 0.4s ease, box-shadow 0.4s ease, background-image 0.4s ease, transform 0.2s ease',
                    cursor: 'pointer'
                  }}
                  className={`delivery-discipline-card ${isCardActive ? 'active-phase-card' : ''}`}
                >
                  {/* Top Color Accent Strip */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '4px',
                      background: isCardActive
                        ? 'linear-gradient(90deg, #d97706, #ffcd26)'
                        : 'linear-gradient(90deg, rgb(21 60 47 / 80%), rgb(103, 200, 74))',
                      transition: 'background 0.4s ease'
                    }}
                  />

                  {/* Top Content */}
                  <div style={{ display: 'flex', flexDirection: 'column', flex: 1, marginBottom: '1.15rem' }}>
                    {/* Header Row: Discipline/Domain label + Active Tag */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        minHeight: '26px',
                        marginBottom: '0.65rem'
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          color: isCardActive ? '#b45309' : '#0284c7',
                          fontFamily: 'monospace',
                          letterSpacing: '0.08em',
                          transition: 'color 0.3s ease'
                        }}
                      >
                        DISCIPLINE {seqStr}
                      </span>
                      <span
                        style={{
                          fontSize: '0.65rem',
                          fontWeight: 700,
                          color: '#000c22',
                          backgroundColor: 'var(--brand-gold-400, #ffcd26)',
                          border: '1px solid rgba(255, 205, 38, 0.6)',
                          padding: '0.15rem 0.55rem',
                          borderRadius: '999px',
                          boxShadow: '0 2px 6px rgba(255, 205, 38, 0.4)',
                          opacity: isCardActive ? 1 : 0,
                          visibility: isCardActive ? 'visible' : 'hidden',
                          transition: 'opacity 0.3s ease, visibility 0.3s ease'
                        }}
                      >
                        Active focus
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.25rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.5rem'
                      }}
                    >
                      {topic.title}
                    </h3>
                    <p style={{ fontSize: '0.86rem', lineHeight: 1.55, color: '#475569', marginBottom: 0, flex: 1 }}>
                      {topic.description}
                    </p>
                  </div>

                  {/* Bottom Footer: Practice Tags & Constant-Position Explore Link */}
                  <div
                    style={{
                      borderTop: isCardActive ? '1px solid rgba(255, 205, 38, 0.4)' : '1px solid #e2e8f0',
                      paddingTop: '0.85rem',
                      marginTop: 'auto',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.65rem',
                      transition: 'border-color 0.4s ease'
                    }}
                  >
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', flex: 1, minWidth: 0 }}>
                      {topic.associatedPractices &&
                        topic.associatedPractices.map((practice, pIdx) => (
                          <span
                            key={pIdx}
                            style={{
                              fontSize: '0.68rem',
                              fontWeight: 600,
                              color: isCardActive ? '#78350f' : '#64748b',
                              backgroundColor: isCardActive ? 'rgba(255, 205, 38, 0.15)' : '#f8fafc',
                              border: isCardActive ? '1px solid rgba(255, 205, 38, 0.4)' : '1px solid #e2e8f0',
                              padding: '0.15rem 0.45rem',
                              borderRadius: '4px',
                              transition: 'all 0.3s ease',
                              whiteSpace: 'nowrap'
                            }}
                          >
                            {practice}
                          </span>
                        ))}
                    </div>

                    <a
                      href={topic.exploreSlug}
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        if (onNavigate) {
                          onNavigate(topic.exploreSlug);
                        } else {
                          window.location.href = topic.exploreSlug;
                        }
                      }}
                      className="discipline-explore-btn"
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        color: isCardActive ? '#b45309' : 'var(--brand-primary, #3E8F2A)',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        flexShrink: 0,
                        marginLeft: 'auto',
                        whiteSpace: 'nowrap',
                        padding: '0.3rem 0.65rem',
                        borderRadius: '6px',
                        backgroundColor: isCardActive ? 'rgba(255, 205, 38, 0.2)' : 'rgba(62, 143, 42, 0.08)',
                        transition: 'all 0.25s ease'
                      }}
                    >
                      <span>Explore</span>
                      <ChevronRight size={13} />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 05 — INSIGHTS → PRACTICAL BLOG BRIDGE (EXTERNAL WORDPRESS)       */}
      {/* ========================================================================= */}
      {/* <section
        id="practical-blog"
        style={{
          paddingTop: '4.5rem',
          paddingBottom: '4.5rem',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          <div
            style={{
              background:
                'radial-gradient(circle at 85% 85%, rgba(34, 197, 94, 0.22), transparent 65%), linear-gradient(145deg, rgb(0, 60, 69) 0%, rgb(0, 43, 56) 48%, rgb(0, 20, 42) 100%)',
              borderRadius: '24px',
              padding: 'clamp(2rem, 4vw, 3.25rem)',
              border: '1.5px solid rgba(103, 200, 74, 0.35)',
              boxShadow: '0 20px 50px rgba(0, 20, 42, 0.22)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '2rem'
            }}
            className="blog-bridge-card"
          >
            <div style={{ maxWidth: '680px' }}>
              <div
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  color: 'rgb(103, 200, 74)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '0.65rem'
                }}
              >
                PRACTICAL IMPLEMENTATION PLAYBOOKS
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.6rem, 2.6vw, 2rem)',
                  color: 'rgb(103, 200, 74)',
                  marginBottom: '0.75rem',
                  fontWeight: 800
                }}
              >
                Looking for practical, hands-on guidance?
              </h2>
              <p style={{ fontSize: '1rem', color: '#ffffff', lineHeight: 1.65, margin: 0, opacity: 0.92 }}>
                Our enterprise learning blog covers hands-on implementation, authoring workflows,
                SCORM &amp; xAPI guidance, LMS administration, engineering practices, and practical playbooks.
              </p>
            </div>

            <div>
              <a
                href="https://blog.hexalearn.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{
                  padding: '0.9rem 1.85rem',
                  fontSize: '0.95rem',
                  backgroundColor: 'rgb(103, 200, 74)',
                  border: 'none',
                  color: '#00142A',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  textDecoration: 'none',
                  fontWeight: 800,
                  borderRadius: '100px',
                  boxShadow: '0 8px 24px rgba(103, 200, 74, 0.3)',
                  transition: 'all 0.2s ease'
                }}
              >
                <span>Visit the enterprise learning blog</span>
                <ExternalLink size={15} color="#00142A" />
              </a>
            </div>
          </div>
        </div>
      </section> */}

      {/* ========================================================================= */}
      {/* SECTION 06 — EXECUTIVE CTA                                               */}
      {/* ========================================================================= */}
      <section
        id="executive-cta"
        className="section section-dark"
        style={{
          backgroundColor: '#000c22',
          color: '#ffffff',
          textAlign: 'center',
          paddingTop: 'clamp(4rem, 6vw, 5rem)',
          paddingBottom: 'clamp(4rem, 6vw, 5rem)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Subtle Glow */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 69, 147, 0.35) 0%, rgba(103, 200, 74, 0.1) 50%, transparent 70%)',
            filter: 'blur(80px)',
            pointerEvents: 'none',
            zIndex: 0
          }}
          aria-hidden="true"
        />

        <div className="container" style={{ maxWidth: '780px', position: 'relative', zIndex: 1 }}>
          <div
            style={{
              margin: '0 auto 1.5rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.4rem 1rem',
              borderRadius: '100px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}
          >
            <Compass size={14} color="#67C84A" />
            <span style={{ color: '#ffffff', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.06em' }}>
              FROM PERSPECTIVE TO ACTION
            </span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.1rem, 3.6vw, 2.75rem)',
              color: '#ffffff',
              marginBottom: '1.25rem',
              lineHeight: 1.2,
              fontWeight: 800
            }}
          >
            Have a transformation question worth exploring?
          </h2>

          <p
            style={{
              fontSize: '1.125rem',
              color: 'var(--text-inverse-muted, #94a3b8)',
              lineHeight: 1.65,
              marginBottom: '2.5rem'
            }}
          >
            Bring us the architecture, learning challenge, or technology decision you are evaluating.
            Our practice leaders can help frame the next step.
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem'
            }}
          >
            <button
              onClick={() => onOpenConsultation('Insights Executive Leadership Consultation')}
              className="btn btn-primary"
              style={{ padding: '0.85rem 1.85rem', fontSize: '15.2px', fontWeight: 700, borderRadius: 'var(--radius-full, 9999px)' }}
            >
              <span>Talk to HexaLearn leadership</span>
              <ArrowRight size={18} />
            </button>

            <button
              onClick={() => {
                if (onNavigate) {
                  onNavigate('/case-studies');
                } else {
                  window.location.href = '/case-studies';
                }
              }}
              className="btn btn-secondary"
              style={{
                padding: '0.85rem 1.65rem',
                fontSize: '15.2px',
                fontWeight: 700,
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#ffffff',
                borderRadius: 'var(--radius-full, 9999px)'
              }}
            >
              <span>Explore case studies</span>
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* PERSPECTIVE SUMMARY MODAL DIALOG                                         */}
      {/* ========================================================================= */}
      {selectedPerspective && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="perspective-modal-title"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 12, 34, 0.78)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1.5rem'
          }}
          onClick={() => setSelectedPerspective(null)}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              maxWidth: '680px',
              width: '100%',
              padding: '2.5rem',
              boxShadow: '0 30px 60px rgba(0, 18, 56, 0.25)',
              border: '1.5px solid var(--border-light, #e2e8f0)',
              maxHeight: '90vh',
              overflowY: 'auto'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1rem'
              }}
            >
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  color: 'var(--brand-primary, #3E8F2A)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em'
                }}
              >
                {selectedPerspective.category} · {selectedPerspective.readTime}
              </span>
              <button
                onClick={() => setSelectedPerspective(null)}
                className="perspective-modal-close-btn"
                aria-label="Close perspective modal"
                title="Close"
              >
                <X size={18} strokeWidth={2.4} />
              </button>
            </div>

            <h2
              id="perspective-modal-title"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.6rem',
                color: 'var(--brand-navy-950, #001238)',
                marginBottom: '1rem',
                fontWeight: 800,
                lineHeight: 1.3
              }}
            >
              {selectedPerspective.title}
            </h2>

            <p
              style={{
                fontSize: '1rem',
                color: 'var(--text-secondary, #475569)',
                lineHeight: 1.6,
                marginBottom: '1.5rem'
              }}
            >
              {selectedPerspective.summary}
            </p>

            {selectedPerspective.strategicTakeaways && (
              <div
                style={{
                  backgroundColor: '#f8fafc',
                  borderRadius: '16px',
                  padding: '1.25rem 1.5rem',
                  marginBottom: '1.5rem',
                  border: '1px solid #e2e8f0'
                }}
              >
                <div
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    color: 'var(--brand-navy-950, #001238)',
                    textTransform: 'uppercase',
                    marginBottom: '0.75rem'
                  }}
                >
                  Key architectural takeaways:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  {selectedPerspective.strategicTakeaways.map((t, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.5rem',
                        fontSize: '0.88rem',
                        color: 'var(--brand-navy-950, #001238)'
                      }}
                    >
                      <CheckCircle2
                        size={15}
                        color="var(--brand-primary, #3E8F2A)"
                        style={{ flexShrink: 0, marginTop: '2px' }}
                      />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '1rem',
                marginTop: '1.5rem'
              }}
            >
              <button
                onClick={() => setSelectedPerspective(null)}
                className="perspective-modal-close-footer-btn"
                type="button"
              >
                Close
              </button>

              <button
                onClick={() => {
                  const title = selectedPerspective.title;
                  setSelectedPerspective(null);
                  onOpenConsultation(`Perspective Consultation: ${title}`);
                }}
                className="btn btn-primary"
                style={{ padding: '0.65rem 1.35rem', fontSize: '0.875rem', borderRadius: '100px' }}
              >
                <span>Discuss with HexaLearn leads</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Scoped Responsive Styles */}
      <style>{`
        @keyframes dashMove {
          to {
            stroke-dashoffset: -20;
          }
        }
        .insights-flow-dash {
          animation: dashMove 1.5s linear infinite;
        }

        @keyframes dashTravel {
          to {
            stroke-dashoffset: -28;
          }
        }
        .insights-dashed-arc {
          animation: dashTravel 2.4s linear infinite;
        }

        @keyframes pulseRing {
          0% {
            r: 14;
            opacity: 0.85;
          }
          100% {
            r: 32;
            opacity: 0;
          }
        }
        .insights-pulse-ring {
          animation: pulseRing 2.4s cubic-bezier(0.2, 0.8, 0.4, 1) infinite;
        }

        .insights-hero-grid > div {
          min-width: 0;
          width: 100%;
        }

        .insights-hero-3d-showcase {
          width: 100% !important;
          max-width: 580px !important;
        }

        @media (max-width: 1024px) {
          .insights-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.25rem !important;
          }
          .insights-hero-visual-col {
            width: 100% !important;
            max-width: 580px !important;
            margin: 0 auto !important;
          }
          .featured-perspective-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .perspective-row-card {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
        }

        @media (max-width: 768px) {
          .blog-bridge-card {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
        }

        @media (max-width: 540px) {
          .insights-hero-top-bar {
            padding: 0.55rem 0.75rem !important;
            gap: 0.35rem !important;
          }
          .insights-hero-badge-title {
            font-size: 0.62rem !important;
            padding: 0.25rem 0.55rem !important;
          }
          .insights-hero-badge-gov {
            font-size: 0.6rem !important;
            padding: 0.22rem 0.5rem !important;
          }
          .insights-telemetry-ribbon {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 0.75rem 0.5rem !important;
            padding: 0.75rem 0.75rem !important;
          }
          .insights-telemetry-ribbon > div > div:first-child {
            font-size: 1.05rem !important;
          }
          .insights-telemetry-ribbon > div > div:last-child {
            font-size: 0.62rem !important;
          }
        }

        /* Modal Cross & Close Button Hover Effects */
        .perspective-modal-close-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          color: #64748b;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .perspective-modal-close-btn:hover {
          background: #fee2e2 !important;
          color: #dc2626 !important;
          border-color: #fca5a5 !important;
          transform: rotate(90deg) scale(1.08) !important;
          box-shadow: 0 4px 12px rgba(220, 38, 38, 0.18) !important;
        }
        .perspective-modal-close-btn:active {
          transform: rotate(90deg) scale(0.95) !important;
        }

        .perspective-modal-close-footer-btn {
          padding: 0.65rem 1.25rem;
          border-radius: 100px;
          border: 1px solid #e2e8f0;
          background-color: #ffffff;
          color: #475569;
          font-weight: 600;
          font-size: 0.875rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .perspective-modal-close-footer-btn:hover {
          background-color: #f1f5f9;
          color: #0f172a;
          border-color: #cbd5e1;
          transform: translateY(-1px);
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
        }

        /* Discipline Explore Button Hover & Alignment */
        .discipline-explore-btn:hover {
          background-color: rgba(62, 143, 42, 0.18) !important;
          color: #15803d !important;
          transform: translateX(2px);
        }
        .active-phase-card .discipline-explore-btn:hover {
          background-color: rgba(255, 205, 38, 0.35) !important;
          color: #78350f !important;
        }
      `}</style>
    </div>
  );
};
