import React, { useEffect } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Workflow,
  Lock,
  Zap,
  Users,
  Layers,
  Award,
  SlidersHorizontal,
  Mail,
  Phone,
  Code2,
  Cpu,
  Clock,
  Globe,
  ChevronRight
} from 'lucide-react';
import { Telemetry } from '../../services/telemetry';
import { useBusinessFact } from '../../services/businessFacts';

interface WhyHexaLearnPageProps {
  onOpenConsultation?: (topic: string) => void;
  onNavigate?: (route: string) => void;
}

// =========================================================================
// HERO SIDE GRAPHIC: Enterprise Capability Fabric Dual-Diamond Graphic
// =========================================================================
// =========================================================================
// HERO SIDE GRAPHIC: Bringing eLearning, Tech & Creativity Together -> Outcomes
const ExpertiseOutcomeConvergenceGraphic: React.FC = () => {
  const projectsFact = useBusinessFact('company.projects_delivered');
  const modulesFact = useBusinessFact('learning.modules_created');
  const clientsFact = useBusinessFact('company.enterprise_clients');
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const faviconUrl = `${cleanBaseUrl}hexalearn-favicon.png`;

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '620px',
        margin: '0 auto',
        backgroundColor: '#010c22',
        borderRadius: '24px',
        border: '1.5px solid rgba(0, 210, 212, 0.4)',
        boxShadow: '0 20px 50px rgba(0, 4, 16, 0.95)',
        position: 'relative',
        overflow: 'hidden',
        padding: '1.4rem 1.4rem 1.25rem',
        boxSizing: 'border-box'
      }}
      className="why-hero-convergence-card"
    >
      {/* Precision Blueprint Coordinate Grid Backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(circle at 48% 50%, rgba(0, 210, 212, 0.12) 0%, transparent 65%),
            radial-gradient(circle at 85% 50%, rgba(103, 200, 74, 0.1) 0%, transparent 55%),
            linear-gradient(to right, rgba(0, 210, 212, 0.07) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 210, 212, 0.07) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 100% 100%, 28px 28px, 28px 28px',
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      />

      {/* Top Header Rail */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1rem',
          position: 'relative',
          zIndex: 2
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: 'var(--brand-accent-vibrant, #67C84A)',
              boxShadow: '0 0 10px #67C84A',
              flexShrink: 0
            }}
          />
          <span
            style={{
              fontSize: '0.8rem',
              fontWeight: 800,
              color: 'var(--brand-accent-vibrant, #67C84A)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              fontFamily: 'monospace'
            }}
          >
            ENTERPRISE DELIVERY MODEL
          </span>
        </div>
        <span
          style={{
            fontSize: '0.74rem',
            fontWeight: 800,
            color: 'var(--brand-cyan-300, #00d2d4)',
            backgroundColor: 'rgba(0, 210, 212, 0.12)',
            padding: '0.25rem 0.65rem',
            borderRadius: '6px',
            border: '1px solid rgba(0, 210, 212, 0.35)',
            letterSpacing: '0.05em',
            fontFamily: 'monospace'
          }}
        >
          INPUTS ➔ EXECUTION ➔ IMPACT
        </span>
      </div>

      {/* Main Vector Convergence & Delivery Model Engine */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '310px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2
        }}
      >
        <svg
          viewBox="0 0 716 304"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: '100%', height: '100%', display: 'block' }}
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="lineLearning" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#67C84A" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#67C84A" />
            </linearGradient>

            <linearGradient id="lineTechnology" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#00AFC0" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#00D2D4" />
            </linearGradient>

            <linearGradient id="lineCreativity" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#008CCB" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#00B8E6" />
            </linearGradient>

            <linearGradient id="impactCardGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(2, 28, 64, 0.98)" />
              <stop offset="100%" stopColor="rgba(0, 14, 38, 0.98)" />
            </linearGradient>

            {/* Keyframes & Crisp High-Legibility Text Rules */}
            <style>{`
              text {
                text-rendering: optimizeLegibility;
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
                filter: none !important;
                text-shadow: none !important;
              }
              @keyframes flowInputRightToLeft {
                from { stroke-dashoffset: 0; }
                to { stroke-dashoffset: 32; }
              }
              @keyframes flowExecLeftToRight {
                from { stroke-dashoffset: 32; }
                to { stroke-dashoffset: 0; }
              }
              @keyframes nodePulse {
                0%, 100% { opacity: 0.85; }
                50% { opacity: 1; }
              }
              @keyframes corePulse {
                0%, 100% { opacity: 0.7; transform: scale(0.99); }
                50% { opacity: 1; transform: scale(1.01); }
              }
              .hex-input-flow {
                animation: flowInputRightToLeft 1.8s linear infinite !important;
              }
              .hex-exec-flow {
                animation: flowExecLeftToRight 1.6s linear infinite !important;
              }
              .hex-flow-node {
                animation: nodePulse 2.5s ease-in-out infinite;
              }
              .hex-core-pulse {
                animation: corePulse 3s ease-in-out infinite;
                transform-origin: 358px 54px;
              }
            `}</style>
          </defs>

          {/* ================================================================== */}
          {/* 1. INPUT PILLARS (LEFT): Enlarged Side Boxes (172px width x 48px)  */}
          {/* ================================================================== */}

          {/* Learning Pillar */}
          <g>
            <rect x="10" y="26" width="172" height="48" rx="10" fill="#001438" stroke="rgba(0, 210, 212, 0.65)" strokeWidth="1.5" />
            <circle cx="26" cy="50" r="4.5" fill="#00D2D4" />
            <circle cx="26" cy="50" r="7.5" fill="none" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.2" />
            <text x="42" y="50" dominantBaseline="central" fill="#ffffff" fontSize="16" fontWeight="700" fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" letterSpacing="0.02em">
              Learning
            </text>
          </g>

          {/* Technology Pillar */}
          <g>
            <rect x="10" y="126" width="172" height="48" rx="10" fill="#001438" stroke="rgba(0, 210, 212, 0.65)" strokeWidth="1.5" />
            <circle cx="26" cy="150" r="4.5" fill="#00D2D4" />
            <circle cx="26" cy="150" r="7.5" fill="none" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.2" />
            <text x="42" y="150" dominantBaseline="central" fill="#ffffff" fontSize="16" fontWeight="700" fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" letterSpacing="0.02em">
              Technology
            </text>
          </g>

          {/* Creativity Pillar */}
          <g>
            <rect x="10" y="226" width="172" height="48" rx="10" fill="#001438" stroke="rgba(0, 184, 230, 0.65)" strokeWidth="1.5" />
            <circle cx="26" cy="250" r="4.5" fill="#00B8E6" />
            <circle cx="26" cy="250" r="7.5" fill="none" stroke="rgba(0, 184, 230, 0.45)" strokeWidth="1.2" />
            <text x="42" y="250" dominantBaseline="central" fill="#ffffff" fontSize="16" fontWeight="700" fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" letterSpacing="0.02em">
              Creativity
            </text>
          </g>

          {/* ================================================================== */}
          {/* INPUT CONNECTOR PATHS: Animated Right-to-Left                      */}
          {/* ================================================================== */}

          {/* Learning Flow Path */}
          <path d="M 182 50 C 214 50 224 95 254 95" stroke="rgba(0, 210, 212, 0.2)" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M 182 50 C 214 50 224 95 254 95" stroke="#00D2D4" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="8 5" className="hex-input-flow" fill="none" />

          {/* Technology Flow Path */}
          <path d="M 182 150 L 254 150" stroke="rgba(0, 210, 212, 0.2)" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M 182 150 L 254 150" stroke="#00D2D4" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="8 5" className="hex-input-flow" fill="none" />

          {/* Creativity Flow Path */}
          <path d="M 182 250 C 214 250 224 205 254 205" stroke="rgba(0, 184, 230, 0.2)" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M 182 250 C 214 250 224 205 254 205" stroke="#00B8E6" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="8 5" className="hex-input-flow" fill="none" />

          {/* ================================================================== */}
          {/* 2. INTEGRATED CORE: Centered Logo (+4px), Crisp Text               */}
          {/* ================================================================== */}
          <g>
            {/* Main Connected Container Card */}
            <rect
              x="254"
              y="58"
              width="208"
              height="166"
              rx="18"
              fill="rgba(0, 18, 48, 0.98)"
              stroke="rgba(103, 200, 74, 0.85)"
              strokeWidth="1.8"
            />

            {/* Ambient Badge Subtle Ring */}
            <circle cx="358" cy="54" r="44" fill="rgba(103, 200, 74, 0.08)" />

            {/* Central Pulsing Favicon Node */}
            <g className="hex-core-pulse">
              <circle cx="358" cy="54" r="41" fill="none" stroke="rgba(103, 200, 74, 0.6)" strokeWidth="1.5" strokeDasharray="4 3" />
            </g>

            {/* Solid Core Circle Badge Overlapping Card Top */}
            <circle cx="358" cy="54" r="34" fill="#001438" stroke="#67C84A" strokeWidth="2.5" />

            {/* Official HexaLearn Favicon in Badge: 4px larger and optically dead-centered */}
            <image
              href={faviconUrl}
              x="340.8"
              y="29.3"
              width="40.7"
              height="54"
              preserveAspectRatio="none"
            />

            {/* Clean Brand Typography: Crisp, high-contrast, simple letter spacing */}
            <text x="358" y="128" textAnchor="middle" dominantBaseline="central" fill="#ffffff" fontSize="18" fontWeight="800" fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" letterSpacing="0.02em">
              HexaLearn
            </text>
            <text x="358" y="146" textAnchor="middle" dominantBaseline="central" fill="#67C84A" fontSize="11" fontWeight="700" fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" letterSpacing="0.08em">
              INTEGRATED TEAM
            </text>

            {/* Direct Methodology Flow Divider */}
            <line x1="268" y1="158" x2="448" y2="158" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1" strokeDasharray="4 3" />

            {/* Strategy • Design • Dev • QA pill inside the integrated structure */}
            <rect x="266" y="167" width="184" height="33" rx="8" fill="rgba(0, 210, 212, 0.08)" stroke="rgba(0, 210, 212, 0.8)" strokeWidth="1.2" />
            <text x="358" y="183.5" textAnchor="middle" dominantBaseline="central" fill="#00E5FF" fontSize="12" fontWeight="700" fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" letterSpacing="0.02em">
              Strategy • Design • Dev • QA
            </text>
          </g>

          {/* ================================================================== */}
          {/* CONNECTIONS FROM CORE TO OUTCOMES                                  */}
          {/* ================================================================== */}

          {/* Upper Flow → Scalable Solutions */}
          <path d="M 462 95 C 492 95 504 50 534 50" stroke="rgba(0, 210, 212, 0.2)" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M 462 95 C 492 95 504 50 534 50" stroke="#00D2D4" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="8 5" className="hex-exec-flow" fill="none" />

          {/* Middle Flow → Transparency */}
          <path d="M 462 150 L 534 150" stroke="rgba(0, 210, 212, 0.2)" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M 462 150 L 534 150" stroke="#00D2D4" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="8 5" className="hex-exec-flow" fill="none" />

          {/* Lower Flow → Measurable Impact */}
          <path d="M 462 205 C 492 205 504 250 534 250" stroke="rgba(0, 210, 212, 0.2)" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M 462 205 C 492 205 504 250 534 250" stroke="#00D2D4" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="8 5" className="hex-exec-flow" fill="none" />

          {/* ================================================================== */}
          {/* 3. OUTPUT PILLARS (RIGHT): Enlarged Side Boxes (172px width x 48px) */}
          {/* ================================================================== */}

          {/* Scalable Solutions */}
          <g>
            <rect x="534" y="26" width="172" height="48" rx="10" fill="url(#impactCardGrad)" stroke="rgba(0, 210, 212, 0.65)" strokeWidth="1.5" />
            <circle cx="550" cy="50" r="4.5" fill="#00D2D4" />
            <circle cx="550" cy="50" r="7.5" fill="none" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.2" />
            <text x="564" y="50" dominantBaseline="central" fill="#ffffff" fontSize="14.5" fontWeight="700" fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" letterSpacing="0.02em">
              Scalable Solutions
            </text>
          </g>

          {/* Transparency */}
          <g>
            <rect x="534" y="126" width="172" height="48" rx="10" fill="url(#impactCardGrad)" stroke="rgba(0, 210, 212, 0.65)" strokeWidth="1.5" />
            <circle cx="550" cy="150" r="4.5" fill="#00D2D4" />
            <circle cx="550" cy="150" r="7.5" fill="none" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.2" />
            <text x="564" y="150" dominantBaseline="central" fill="#ffffff" fontSize="15" fontWeight="700" fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" letterSpacing="0.02em">
              Transparency
            </text>
          </g>

          {/* Measurable Impact */}
          <g>
            <rect x="534" y="226" width="172" height="48" rx="10" fill="url(#impactCardGrad)" stroke="rgba(0, 210, 212, 0.65)" strokeWidth="1.5" />
            <circle cx="550" cy="250" r="4.5" fill="#00D2D4" />
            <circle cx="550" cy="250" r="7.5" fill="none" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.2" />
            <text x="564" y="250" dominantBaseline="central" fill="#ffffff" fontSize="14.5" fontWeight="700" fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" letterSpacing="0.02em">
              Measurable Impact
            </text>
          </g>
        </svg>
      </div>

      {/* Bottom Proof Strip (Enterprise Track Record) */}
      <div
        className="hero-graphic-stats-strip"
        style={{
          marginTop: '0.65rem',
          paddingTop: '0.85rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0.75rem',
          textAlign: 'center',
          position: 'relative',
          zIndex: 2
        }}
      >
        <div className="hero-graphic-stat-item">
          <div className="hero-graphic-stat-label" style={{ fontSize: '0.75rem', color: 'var(--text-inverse-muted, #94a3b8)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 800 }}>
            INTEGRATED DELIVERY
          </div>
          <div className="hero-graphic-stat-value" style={{ fontSize: '1.02rem', fontWeight: 900, color: 'var(--brand-accent-vibrant, #67C84A)', marginTop: '0.2rem' }}>
            {projectsFact.display || '7,290+'} PROJECTS
          </div>
        </div>

        <div className="hero-graphic-stat-item">
          <div className="hero-graphic-stat-label" style={{ fontSize: '0.75rem', color: 'var(--text-inverse-muted, #94a3b8)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 800 }}>
            PRODUCTION SCALE
          </div>
          <div className="hero-graphic-stat-value" style={{ fontSize: '1.02rem', fontWeight: 900, color: '#ffffff', marginTop: '0.2rem' }}>
            {modulesFact.display || '14,306+'} MODULES
          </div>
        </div>

        <div className="hero-graphic-stat-item">
          <div className="hero-graphic-stat-label" style={{ fontSize: '0.75rem', color: 'var(--text-inverse-muted, #94a3b8)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 800 }}>
            ENTERPRISE TRUST
          </div>
          <div className="hero-graphic-stat-value" style={{ fontSize: '1.02rem', fontWeight: 900, color: 'var(--brand-cyan-300, #00d2d4)', marginTop: '0.2rem' }}>
            {clientsFact.display || '120+'} CLIENTS
          </div>
        </div>
      </div>
    </div>
  );
};

export const WhyHexaLearnPage: React.FC<WhyHexaLearnPageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const yearsFact = useBusinessFact('company.experience_years');
  const sectorsFact = useBusinessFact('company.industry_sectors');
  const clientsFact = useBusinessFact('company.enterprise_clients');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Why HexaLearn | Enterprise Learning Technology Partner';
    Telemetry.trackPageView('/why-hexalearn');
  }, []);

  const handleStartConversation = () => {
    Telemetry.trackEvent({
      eventName: 'CTA_CLICK',
      eventCategory: 'CONVERSION',
      route: '/why-hexalearn',
      entityType: 'CTA',
      entityId: 'why_hexalearn_start_conversation'
    });
    if (onNavigate) {
      onNavigate('/contact');
    } else if (onOpenConsultation) {
      onOpenConsultation('Why HexaLearn Consultation');
    } else {
      window.location.href = '/contact';
    }
  };

  const handleExploreExpertise = () => {
    Telemetry.trackEvent({
      eventName: 'CTA_CLICK',
      eventCategory: 'NAVIGATION',
      route: '/why-hexalearn',
      entityType: 'CTA',
      entityId: 'why_hexalearn_explore_expertise'
    });
    if (onNavigate) {
      onNavigate('/our-expertise');
    } else {
      window.location.href = '/our-expertise';
    }
  };

  return (
    <div className="why-hexalearn-root" style={{ backgroundColor: '#ffffff', color: 'var(--text-primary, #001738)', overflowX: 'clip' }}>

      {/* ========================================================================= */}
      {/* SECTION 01 — HERO (DARK ENTERPRISE AUTHORITY SIGNATURE)                    */}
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
            background: 'radial-gradient(circle, rgba(0, 69, 147, 0.4) 0%, rgba(73, 164, 41, 0.12) 45%, transparent 70%)',
            opacity: 0.35,
            filter: 'blur(75px)',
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
            backgroundImage: 'linear-gradient(to right, rgba(0, 210, 212, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 210, 212, 0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            pointerEvents: 'none',
            zIndex: 0
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          {/* Premium Breadcrumb Navigation */}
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
                {/* Green Indicator */}
                <span
                  aria-hidden="true"
                  style={{
                    width: '5px',
                    height: '5px',
                    borderRadius: '50%',
                    background: '#67C84A',
                    display: 'inline-block',
                    boxShadow: '0 0 0 4px rgba(103,200,74,0.08)'
                  }}
                />

                <span>Why HexaLearn</span>
              </li>
            </ol>

            {/* Green Accent Line */}

          </nav>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.1fr 0.9fr',
              gap: '3rem',
              alignItems: 'center'
            }}
            className="why-hero-grid"
          >
            {/* Left Narrative Column */}
            <div>
              <h1
                className="hero-title why-hero-title"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'var(--heading-hero-size, clamp(1.75rem, 2.75vw, 2.65rem))',
                  lineHeight: 1.2,
                  letterSpacing: '-0.035em',
                  color: '#ffffff',
                  marginBottom: '1.25rem',
                  fontWeight: 800
                }}
              >
                <span className="why-hero-title-line1" style={{ display: 'block', marginBottom: '0.2rem' }}>
                  Bringing learning, technology, & creativity together
                </span>
                <span
                  className="why-hero-title-gradient"
                  style={{
                    display: 'block',
                    background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  Turning expertise into outcomes
                </span>
              </h1>

              <p
                className="section-description why-hero-desc"
                style={{
                  fontSize: 'clamp(1.05rem, 1.3vw, 1.2rem)',
                  lineHeight: 1.65,
                  color: 'var(--text-inverse-muted, #94a3b8)',
                  marginBottom: '0.50rem',
                  maxWidth: '62ch'
                }}
              >
                Enterprise challenges rarely have a single solution. HexaLearn brings together specialized expertise across learning experience design, software engineering, multimedia, digital growth, and quality assurance to address complex business requirements.
              </p>
              <p
                className="section-description why-hero-desc"
                style={{
                  fontSize: 'clamp(1.05rem, 1.3vw, 1.2rem)',
                  lineHeight: 1.65,
                  color: 'var(--text-inverse-muted, #94a3b8)',
                  marginBottom: '2.25rem',
                  maxWidth: '62ch'
                }}
              >
                Our integrated approach enables organizations to move from strategy and requirements to design, development, testing, and delivery through one connected team, helping them achieve greater consistency, scalability, quality, transparency, and measurable business impact.
              </p>

              <div className="why-hero-btn-wrap" style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <button
                  onClick={handleStartConversation}
                  className="btn btn-primary why-hero-btn-primary"
                  style={{ padding: '0.85rem 1.85rem', fontSize: '15.2px', fontWeight: 700 }}
                >
                  <span>Connect with our experts</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  onClick={handleExploreExpertise}
                  className="btn btn-secondary why-hero-btn-secondary"
                  style={{
                    padding: '0.85rem 1.65rem',
                    fontSize: '15.2px',
                    fontWeight: 700,
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    borderColor: 'rgba(255, 255, 255, 0.25)',
                    color: '#ffffff'
                  }}
                >
                  <span>Explore our expertise</span>
                </button>
              </div>
            </div>

            {/* Right Blueprint Graphic */}
            <div>
              <ExpertiseOutcomeConvergenceGraphic />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 02 — THE 6 CORE REASONS / TRENDING BENTO VALUE FRAMEWORK          */}
      {/* ========================================================================= */}
      <section
        id="client-advantage"
        aria-label="Why Choose HexaLearn"
        style={{
          padding: 'clamp(4.5rem, 6.5vw, 5rem) 0',
          backgroundColor: '#ffffff',
          borderTop: '1px solid var(--border-light, #e2e8f0)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Architectural Ambient Gradient Grid */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              radial-gradient(circle at 10% 20%, rgba(73, 164, 41, 0.05) 0%, transparent 40%),
              radial-gradient(circle at 90% 80%, rgba(0, 69, 147, 0.04) 0%, transparent 45%),
              linear-gradient(to right, rgba(0, 23, 56, 0.028) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0, 23, 56, 0.028) 1px, transparent 1px)
            `,
            backgroundSize: '100% 100%, 100% 100%, 36px 36px, 36px 36px',
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header" style={{ maxWidth: '820px', marginBottom: '3.25rem' }}>
            <div className="badge-pill">
              <Workflow size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>The client advantage</span>
            </div>
            <h2 className="section-title">
              Why enterprise teams choose HexaLearn
            </h2>
            <p className="section-description">
              We bring learning, technology, creative, and quality expertise together to help organizations manage complex initiatives with greater clarity, consistency, and control.

            </p>
          </div>

          {/* Trending Bento Grid Layout */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(12, 1fr)',
              gap: '1.5rem'
            }}
            className="why-bento-grid"
          >
            {/* Bento Card 1: Featured Anchor (Span 7) - Predictable Delivery */}
            <div
              style={{
                gridColumn: 'span 7',
                backgroundColor: 'linear-gradient(135deg, #000c22 0%, #001738 100%)',
                background: 'linear-gradient(135deg, #00122e 0%, #000a1c 100%)',
                color: '#ffffff',
                borderRadius: '18px',
                padding: '2.25rem 2rem',
                border: '1.5px solid rgba(0, 210, 212, 0.35)',
                boxShadow: '0 15px 35px rgba(0, 8, 24, 0.18)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden'
              }}
              className="why-bento-item bento-featured"
            >
              <div
                style={{
                  position: 'absolute',
                  top: '-20%',
                  right: '-10%',
                  width: '280px',
                  height: '280px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(103, 200, 74, 0.15) 0%, transparent 70%)',
                  filter: 'blur(40px)',
                  pointerEvents: 'none'
                }}
                aria-hidden="true"
              />
              <div>
                <div className="bento-featured-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <div
                    className="bento-featured-icon"
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(103, 200, 74, 0.15)',
                      border: '1px solid rgba(103, 200, 74, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--brand-accent-vibrant, #67C84A)',
                      flexShrink: 0
                    }}
                  >
                    <ShieldCheck size={24} />
                  </div>
                  <span className="bento-featured-badge" style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', letterSpacing: '0.08em', backgroundColor: 'rgba(0, 210, 212, 0.1)', border: '1px solid rgba(0, 210, 212, 0.25)', padding: '0.3rem 0.75rem', borderRadius: 'var(--radius-full, 9999px)', whiteSpace: 'nowrap' }}>
                    Core Governance
                  </span>
                </div>
                <h3 className="bento-featured-title" style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.85rem', lineHeight: 1.3 }}>
                  Clear governance, accountable delivery
                </h3>
                <p className="bento-featured-desc" style={{ fontSize: '0.94rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0, maxWidth: '80ch' }}>
                  Defined responsibilities, transparent communication, and milestone-based oversight give your team greater visibility into scope, progress, risks, and delivery commitments.
                </p>
              </div>
              <div className="bento-featured-footer why-bento-footer" style={{ marginTop: '1.75rem', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <CheckCircle2 size={16} className="why-bento-footer-icon" color="var(--brand-accent-vibrant, #67C84A)" style={{ flexShrink: 0 }} />
                <div className="why-bento-footer-tags">
                  <span className="why-bento-tag">Scope clarity</span>
                  <span className="why-bento-tag">Progress visibility</span>
                  <span className="why-bento-tag">Risk management</span>
                </div>
              </div>
            </div>

            {/* Bento Card 2: Speed (Span 5) - Faster Turnaround */}
            <div
              style={{
                gridColumn: 'span 5',
                backgroundColor: '#ffffff',
                borderRadius: '18px',
                padding: '2.25rem 2rem',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                boxShadow: '0 8px 24px rgba(0, 23, 56, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
              }}
              className="why-bento-item"
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(73, 164, 41, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--brand-primary, #3E8F2A)'
                    }}
                  >
                    <Zap size={24} />
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', textTransform: 'uppercase', letterSpacing: '0.08em', backgroundColor: 'rgba(73, 164, 41, 0.08)', padding: '0.3rem 0.75rem', borderRadius: 'var(--radius-full, 9999px)' }}>
                    Delivery Pace
                  </span>
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.75rem', lineHeight: 1.3 }}>
                  Connected teams, fewer handoffs
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: 0 }}>
                  Bring multiple disciplines under one coordinated engagement. Reduce fragmented workflows and avoidable coordination overhead while moving efficiently from requirements to implementation.
                </p>
              </div>
              <div className="why-bento-footer" style={{ marginTop: '1.75rem', paddingTop: '1rem', borderTop: '1px solid #f1f5f9', fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-primary, #3E8F2A)', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <CheckCircle2 size={15} className="why-bento-footer-icon" style={{ flexShrink: 0 }} />
                <div className="why-bento-footer-tags">
                  <span className="why-bento-tag">Integrated execution</span>
                  <span className="why-bento-tag">Streamlined workflows</span>
                </div>
              </div>
            </div>

            {/* Bento Card 3: Quality (Span 4) */}
            <div
              style={{
                gridColumn: 'span 4',
                backgroundColor: '#ffffff',
                borderRadius: '18px',
                padding: '2rem 1.25rem',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                boxShadow: '0 8px 24px rgba(0, 23, 56, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
              className="why-bento-item"
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(73, 164, 41, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--brand-primary, #3E8F2A)'
                    }}
                  >
                    <Award size={22} />
                  </div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', textTransform: 'uppercase', letterSpacing: '0.06em', backgroundColor: 'rgba(73, 164, 41, 0.08)', padding: '0.25rem 0.65rem', borderRadius: 'var(--radius-full, 9999px)' }}>
                    Standards
                  </span>
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.65rem', lineHeight: 1.35 }}>
                  Quality built into every stage
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55, margin: 0 }}>
                  Embed quality assurance throughout design, development, and delivery, with structured testing and validation aligned to your technical, accessibility, and compliance requirements.
                </p>
              </div>
              <div className="why-bento-footer" style={{ marginTop: '1.5rem', paddingTop: '0.9rem', borderTop: '1px solid #f1f5f9', fontSize: '0.78rem', fontWeight: 700, color: 'var(--brand-primary, #3E8F2A)', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <CheckCircle2 size={15} className="why-bento-footer-icon" style={{ flexShrink: 0 }} />
                <div className="why-bento-footer-tags">
                  <span className="why-bento-tag">Quality assurance</span>
                  <span className="why-bento-tag">Accessibility validation</span>
                </div>
              </div>
            </div>

            {/* Bento Card 4: Better Value (Span 4) */}
            <div
              style={{
                gridColumn: 'span 4',
                backgroundColor: '#ffffff',
                borderRadius: '18px',
                padding: '2rem 1.25rem',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                boxShadow: '0 8px 24px rgba(0, 23, 56, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
              className="why-bento-item"
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(73, 164, 41, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--brand-primary, #3E8F2A)'
                    }}
                  >
                    <Cpu size={22} />
                  </div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', textTransform: 'uppercase', letterSpacing: '0.06em', backgroundColor: 'rgba(73, 164, 41, 0.08)', padding: '0.25rem 0.65rem', borderRadius: 'var(--radius-full, 9999px)' }}>
                    Efficiency
                  </span>
                </div>
                <h3 style={{ fontSize: '1.14rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.65rem', lineHeight: 1.35 }}>
                  One partner, connected capabilities
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55, margin: 0 }}>
                  Coordinate learning, software, multimedia, and quality expertise through one partner helping reduce vendor-management effort and unnecessary duplication across initiatives.
                </p>
              </div>
              <div className="why-bento-footer" style={{ marginTop: '1.5rem', paddingTop: '0.9rem', borderTop: '1px solid #f1f5f9', fontSize: '0.78rem', fontWeight: 700, color: 'var(--brand-primary, #3E8F2A)', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <CheckCircle2 size={15} className="why-bento-footer-icon" style={{ flexShrink: 0 }} />
                <div className="why-bento-footer-tags">
                  <span className="why-bento-tag">Consolidated expertise</span>
                  <span className="why-bento-tag">Lower overhead</span>
                </div>
              </div>
            </div>

            {/* Bento Card 5: Flexible Engagement (Span 4) */}
            <div
              style={{
                gridColumn: 'span 4',
                backgroundColor: '#ffffff',
                borderRadius: '18px',
                padding: '2rem 1.25rem',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                boxShadow: '0 8px 24px rgba(0, 23, 56, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
              className="why-bento-item"
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(73, 164, 41, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--brand-primary, #3E8F2A)'
                    }}
                  >
                    <SlidersHorizontal size={22} />
                  </div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', textTransform: 'uppercase', letterSpacing: '0.06em', backgroundColor: 'rgba(73, 164, 41, 0.08)', padding: '0.25rem 0.65rem', borderRadius: 'var(--radius-full, 9999px)' }}>
                    Agility
                  </span>
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.65rem', lineHeight: 1.35 }}>
                  Flexible engagement, built around your needs
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55, margin: 0 }}>
                  Choose a delivery model aligned with your scope, roadmap, and resourcing needs from defined project engagements to ongoing delivery support and dedicated teams.
                </p>
              </div>
              <div className="why-bento-footer" style={{ marginTop: '1.5rem', paddingTop: '0.9rem', borderTop: '1px solid #f1f5f9', fontSize: '0.78rem', fontWeight: 700, color: 'var(--brand-primary, #3E8F2A)', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <CheckCircle2 size={15} className="why-bento-footer-icon" style={{ flexShrink: 0 }} />
                <div className="why-bento-footer-tags">
                  <span className="why-bento-tag">Project-based delivery</span>
                  <span className="why-bento-tag">Dedicated teams</span>
                </div>
              </div>
            </div>

            {/* Bento Card 6: Reach & 56+ Sectors (Span 12 Wide Horizon) */}
            <div
              style={{
                gridColumn: 'span 12',
                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                borderRadius: '18px',
                padding: '2rem 2.25rem',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1.75rem',
                position: 'relative'
              }}
              className="why-bento-wide"
            >
              <div className="why-bento-wide-content" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: '1 1 500px' }}>
                <div
                  className="why-bento-wide-icon"
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '14px',
                    backgroundColor: 'rgba(73, 164, 41, 0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--brand-primary, #3E8F2A)',
                    flexShrink: 0
                  }}
                >
                  <Globe size={26} />
                </div>
                <div className="why-bento-wide-text">
                  <div className="why-bento-wide-eyebrow" style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.25rem' }}>
                    EXPERIENCE THAT SUPPORTS ENTERPRISE DELIVERY
                  </div>
                  <h3 className="why-bento-wide-title" style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.35rem' }}>
                    Built on experience. Focused on outcomes.
                  </h3>
                  <p className="why-bento-wide-desc" style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55, margin: 0 }}>
                    {yearsFact.display || '15+'} years of experience supporting learning, technology, and digital initiatives across industries and markets.
                  </p>
                </div>
              </div>

              <div className="why-bento-wide-stats" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <div className="why-bento-stat-card" style={{ padding: '0.5rem 1rem', backgroundColor: '#ffffff', borderRadius: '10px', border: '1px solid var(--border-light, #e2e8f0)', textAlign: 'center' }}>
                  <div className="why-bento-stat-num" style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', lineHeight: 1 }}>{yearsFact.display || '15+'}</div>
                  <div className="why-bento-stat-lbl" style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted, #64748b)', marginTop: '0.2rem' }}>Years in business</div>
                </div>
                <div className="why-bento-stat-card" style={{ padding: '0.5rem 1rem', backgroundColor: '#ffffff', borderRadius: '10px', border: '1px solid var(--border-light, #e2e8f0)', textAlign: 'center' }}>
                  <div className="why-bento-stat-num" style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', lineHeight: 1 }}>{sectorsFact.display || '56+'}</div>
                  <div className="why-bento-stat-lbl" style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted, #64748b)', marginTop: '0.2rem' }}>Industry sectors</div>
                </div>
                <div className="why-bento-stat-card" style={{ padding: '0.5rem 1rem', backgroundColor: '#ffffff', borderRadius: '10px', border: '1px solid var(--border-light, #e2e8f0)', textAlign: 'center' }}>
                  <div className="why-bento-stat-num" style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', lineHeight: 1 }}>{clientsFact.display || '120+'}</div>
                  <div className="why-bento-stat-lbl" style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted, #64748b)', marginTop: '0.2rem' }}>Clients served</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 03 — WHAT THIS MEANS FOR YOU (HIGH-TECH VALUE IMPACT CARDS)       */}
      {/* ========================================================================= */}
      <section
        id="business-outcomes"
        aria-label="THE BUSINESS IMPACT"
        style={{
          padding: 'clamp(5rem, 7vw, 6.5rem) 0',
          backgroundColor: '#000817',
          color: '#ffffff',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Deep atmospheric particle glow background */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              radial-gradient(circle at 15% 15%, rgba(0, 210, 212, 0.12) 0%, transparent 45%),
              radial-gradient(circle at 85% 85%, rgba(103, 200, 74, 0.1) 0%, transparent 45%),
              linear-gradient(to right, rgba(0, 210, 212, 0.04) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0, 210, 212, 0.04) 1px, transparent 1px)
            `,
            backgroundSize: '100% 100%, 100% 100%, 32px 32px, 32px 32px',
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        {/* Dynamic Animated Value Acceleration & Governance Schematic Flow */}
        <div
          className="why-outcome-bg-animation"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 0,
            overflow: 'hidden',
            opacity: 0.75
          }}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 820"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: '100%', height: '100%' }}
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="valStreamGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.05" />
                <stop offset="30%" stopColor="#00d2d4" stopOpacity="0.35" />
                <stop offset="70%" stopColor="#67C84A" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.1" />
              </linearGradient>

              <linearGradient id="valStreamGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#67C84A" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#00d2d4" stopOpacity="0.05" />
              </linearGradient>

              <linearGradient id="valCircuitGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="rgba(0, 210, 212, 0.08)" />
                <stop offset="50%" stopColor="rgba(103, 200, 74, 0.3)" />
                <stop offset="100%" stopColor="rgba(245, 158, 11, 0.15)" />
              </linearGradient>

              <filter id="valGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Circuit Constellation Paths (Operational Velocity & Governance Backbone) */}
            <path
              d="M -60 180 C 280 120, 420 340, 720 260 C 1020 180, 1180 440, 1520 380"
              stroke="url(#valStreamGrad1)"
              strokeWidth="1.6"
              strokeDasharray="6 8"
              fill="none"
            />
            <path
              d="M -60 180 C 280 120, 420 340, 720 260 C 1020 180, 1180 440, 1520 380"
              stroke="url(#valStreamGrad1)"
              strokeWidth="0.8"
              fill="none"
              filter="url(#valGlow)"
            />

            <path
              d="M -40 520 C 320 600, 560 410, 840 490 C 1120 570, 1260 320, 1500 240"
              stroke="url(#valStreamGrad2)"
              strokeWidth="1.4"
              strokeDasharray="4 6"
              fill="none"
            />
            <path
              d="M -40 520 C 320 600, 560 410, 840 490 C 1120 570, 1260 320, 1500 240"
              stroke="url(#valStreamGrad2)"
              strokeWidth="0.7"
              fill="none"
              filter="url(#valGlow)"
            />

            {/* Orthogonal Data Bridges */}
            <path
              d="M 280 120 L 280 420 L 520 420 L 520 660 M 940 180 L 940 380 L 1180 380 L 1180 540"
              stroke="url(#valCircuitGrad)"
              strokeWidth="1"
              strokeDasharray="3 5"
              fill="none"
            />

            {/* Strategic Value Milestone Nodes */}
            <circle cx="280" cy="120" r="4" fill="#00d2d4" filter="url(#valGlow)" />
            <circle cx="280" cy="120" r="10" stroke="#00d2d4" strokeWidth="0.8" opacity="0.35" />

            <circle cx="720" cy="260" r="5" fill="#67C84A" filter="url(#valGlow)" />
            <circle cx="720" cy="260" r="13" stroke="#67C84A" strokeWidth="0.8" opacity="0.35" />

            <circle cx="840" cy="490" r="4.5" fill="#67C84A" filter="url(#valGlow)" />
            <rect x="834" y="484" width="12" height="12" stroke="#67C84A" strokeWidth="0.8" fill="none" opacity="0.4" />

            <circle cx="1180" cy="380" r="5" fill="#fbbf24" filter="url(#valGlow)" />
            <circle cx="1180" cy="380" r="14" stroke="#fbbf24" strokeWidth="0.8" opacity="0.4" />

            {/* Traveling Kinetic Value Particles (Smooth, ambient pulse loops) */}
            <circle r="3.2" fill="#00d2d4" filter="url(#valGlow)" className="why-val-particle">
              <animateMotion
                path="M -60 180 C 280 120, 420 340, 720 260 C 1020 180, 1180 440, 1520 380"
                dur="11s"
                repeatCount="indefinite"
              />
            </circle>

            <circle r="2.8" fill="#67C84A" filter="url(#valGlow)" className="why-val-particle">
              <animateMotion
                path="M -60 180 C 280 120, 420 340, 720 260 C 1020 180, 1180 440, 1520 380"
                dur="15s"
                begin="-6s"
                repeatCount="indefinite"
              />
            </circle>

            <circle r="3" fill="#fbbf24" filter="url(#valGlow)" className="why-val-particle">
              <animateMotion
                path="M -40 520 C 320 600, 560 410, 840 490 C 1120 570, 1260 320, 1500 240"
                dur="13s"
                repeatCount="indefinite"
              />
            </circle>

            <circle r="2.4" fill="#67C84A" filter="url(#valGlow)" className="why-val-particle">
              <animateMotion
                path="M 280 120 L 280 420 L 520 420 L 520 660"
                dur="8s"
                repeatCount="indefinite"
              />
            </circle>

            <circle r="2.4" fill="#fbbf24" filter="url(#valGlow)" className="why-val-particle">
              <animateMotion
                path="M 940 180 L 940 380 L 1180 380 L 1180 540"
                dur="10s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>
        </div>

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header" style={{ maxWidth: '820px', marginBottom: '3.5rem' }}>
            <div className="badge-pill dark">
              <CheckCircle2 size={14} color="var(--brand-accent-vibrant, #67C84A)" />
              <span>THE BUSINESS IMPACT</span>
            </div>
            <h2 className="section-title" style={{ color: '#ffffff' }}>
              What our integrated model means for your business
            </h2>
            <p className="section-description" style={{ color: 'var(--text-inverse-muted, #94a3b8)', marginBottom: '0.5rem' }}>
              Bringing learning, technology, creative, and quality capabilities together is valuable when it improves the way your organization delivers.
            </p>
            <p className="section-description" style={{ color: 'var(--text-inverse-muted, #94a3b8)' }}>
              From reducing coordination effort to accelerating delivery and improving quality, HexaLearn's integrated approach is designed to create practical advantages for enterprise teams.
            </p>

          </div>

          {/* High-Tech 2x2 Dark Value Pods Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1.75rem'
            }}
            className="why-outcome-grid"
          >
            {/* Pod 01 */}
            <div
              style={{
                backgroundColor: 'rgba(0, 16, 40, 0.75)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                borderRadius: '20px',
                padding: '2.25rem 2rem',
                border: '1px solid rgba(0, 210, 212, 0.22)',
                boxShadow: '0 20px 40px rgba(0, 4, 16, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden'
              }}
              className="why-outcome-card"
            >
              {/* Corner Glow Accent */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '180px',
                  height: '180px',
                  background: 'radial-gradient(circle at 100% 0%, rgba(0, 210, 212, 0.15) 0%, transparent 70%)',
                  pointerEvents: 'none'
                }}
                aria-hidden="true"
              />

              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(0, 210, 212, 0.1)',
                      border: '1px solid rgba(0, 210, 212, 0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--brand-cyan-300, #00d2d4)'
                    }}
                  >
                    <Layers size={22} />
                  </div>
                  <span style={{ fontSize: '0.82rem', fontWeight: 900, color: 'var(--brand-cyan-300, #00d2d4)', fontFamily: 'monospace', letterSpacing: '0.08em', backgroundColor: 'rgba(0, 210, 212, 0.08)', border: '1px solid rgba(0, 210, 212, 0.25)', padding: '0.25rem 0.65rem', borderRadius: '6px' }}>
                    01 OVERHEAD
                  </span>
                </div>

                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>
                  Operational Simplicity
                </div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.3, marginBottom: '0.85rem' }}>
                  Less coordination, more control
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0 }}>
                  One coordinated partner reduces the effort required to align teams, track progress, and manage dependencies. Clear ownership and consolidated communication give stakeholders greater visibility across complex initiatives.
                </p>
              </div>

              <div
                style={{
                  marginTop: '1.75rem',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: 'var(--brand-accent-vibrant, #67C84A)'
                }}
                className="why-outcome-footer"
              >
                <CheckCircle2 size={16} className="why-outcome-footer-icon" style={{ flexShrink: 0 }} />
                <div className="why-outcome-footer-tags">
                  <span className="why-outcome-tag">Single-point coordination</span>
                  <span className="why-outcome-dot">·</span>
                  <span className="why-outcome-tag">Clearer ownership</span>
                  <span className="why-outcome-tag">Consolidated reporting</span>
                </div>
              </div>
            </div>

            {/* Pod 02 */}
            <div
              style={{
                backgroundColor: 'rgba(0, 16, 40, 0.75)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                borderRadius: '20px',
                padding: '2.25rem 2rem',
                border: '1px solid rgba(103, 200, 74, 0.22)',
                boxShadow: '0 20px 40px rgba(0, 4, 16, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden'
              }}
              className="why-outcome-card"
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '180px',
                  height: '180px',
                  background: 'radial-gradient(circle at 100% 0%, rgba(103, 200, 74, 0.15) 0%, transparent 70%)',
                  pointerEvents: 'none'
                }}
                aria-hidden="true"
              />

              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(103, 200, 74, 0.1)',
                      border: '1px solid rgba(103, 200, 74, 0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--brand-accent-vibrant, #67C84A)'
                    }}
                  >
                    <Zap size={22} />
                  </div>
                  <span style={{ fontSize: '0.82rem', fontWeight: 900, color: 'var(--brand-accent-vibrant, #67C84A)', fontFamily: 'monospace', letterSpacing: '0.08em', backgroundColor: 'rgba(103, 200, 74, 0.08)', border: '1px solid rgba(103, 200, 74, 0.25)', padding: '0.25rem 0.65rem', borderRadius: '6px' }}>
                    02 SPEED
                  </span>
                </div>

                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-accent-vibrant, #67C84A)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>
                  A shorter path from requirement to release
                </div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.3, marginBottom: '0.85rem' }}>
                  Faster market delivery
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0 }}>
                  Connected teams share context across disciplines, reducing avoidable delays between requirements, execution, testing, and deployment.
                </p>
              </div>

              <div
                style={{
                  marginTop: '1.75rem',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: 'var(--brand-accent-vibrant, #67C84A)'
                }}
                className="why-outcome-footer"
              >
                <CheckCircle2 size={16} className="why-outcome-footer-icon" style={{ flexShrink: 0 }} />
                <div className="why-outcome-footer-tags">
                  <span className="why-outcome-tag">Connected execution</span>
                  <span className="why-outcome-dot">·</span>
                  <span className="why-outcome-tag">Reduced coordination delays</span>
                  <span className="why-outcome-tag">Faster release cycles</span>
                </div>
              </div>
            </div>

            {/* Pod 03 */}
            <div
              style={{
                backgroundColor: 'rgba(0, 16, 40, 0.75)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                borderRadius: '20px',
                padding: '2.25rem 2rem',
                border: '1px solid rgba(103, 200, 74, 0.22)',
                boxShadow: '0 20px 40px rgba(0, 4, 16, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden'
              }}
              className="why-outcome-card"
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '180px',
                  height: '180px',
                  background: 'radial-gradient(circle at 100% 0%, rgba(103, 200, 74, 0.15) 0%, transparent 70%)',
                  pointerEvents: 'none'
                }}
                aria-hidden="true"
              />

              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(103, 200, 74, 0.1)',
                      border: '1px solid rgba(103, 200, 74, 0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--brand-accent-vibrant, #67C84A)'
                    }}
                  >
                    <Lock size={22} />
                  </div>
                  <span style={{ fontSize: '0.82rem', fontWeight: 900, color: 'var(--brand-accent-vibrant, #67C84A)', fontFamily: 'monospace', letterSpacing: '0.08em', backgroundColor: 'rgba(103, 200, 74, 0.08)', border: '1px solid rgba(103, 200, 74, 0.25)', padding: '0.25rem 0.65rem', borderRadius: '6px' }}>
                    03 QUALITY
                  </span>
                </div>

                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-accent-vibrant, #67C84A)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>
                  Quality Built-In
                </div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.3, marginBottom: '0.85rem' }}>
                  Quality built into the delivery lifecycle
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0 }}>
                  Structured testing and validation are integrated throughout delivery to reduce rework, improve consistency, and increase confidence at release.
                </p>
              </div>

              <div
                style={{
                  marginTop: '1.75rem',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: 'var(--brand-accent-vibrant, #67C84A)'
                }}
                className="why-outcome-footer"
              >
                <CheckCircle2 size={16} className="why-outcome-footer-icon" style={{ flexShrink: 0 }} />
                <div className="why-outcome-footer-tags">
                  <span className="why-outcome-tag">Reduced rework</span>
                  <span className="why-outcome-dot">·</span>
                  <span className="why-outcome-tag">Release confidence</span>
                  <span className="why-outcome-tag">Consistent quality</span>
                </div>
              </div>
            </div>

            {/* Pod 04 - Highlighted Golden Amber Security & Quality Pod */}
            <div
              style={{
                backgroundColor: 'rgba(0, 16, 40, 0.8)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                borderRadius: '20px',
                padding: '2.25rem 2rem',
                border: '1.5px solid rgba(245, 158, 11, 0.45)',
                boxShadow: '0 20px 40px rgba(0, 4, 16, 0.5), 0 0 30px rgba(245, 158, 11, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden'
              }}
              className="why-outcome-card why-outcome-card-highlighted"
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '200px',
                  height: '200px',
                  background: 'radial-gradient(circle at 100% 0%, rgba(245, 158, 11, 0.22) 0%, transparent 70%)',
                  pointerEvents: 'none'
                }}
                aria-hidden="true"
              />

              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(245, 158, 11, 0.14)',
                      border: '1px solid rgba(245, 158, 11, 0.5)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fbbf24'
                    }}
                  >
                    <ShieldCheck size={22} />
                  </div>
                  <span style={{ fontSize: '0.82rem', fontWeight: 900, color: '#fbbf24', fontFamily: 'monospace', letterSpacing: '0.08em', backgroundColor: 'rgba(245, 158, 11, 0.12)', border: '1px solid rgba(245, 158, 11, 0.35)', padding: '0.25rem 0.65rem', borderRadius: '6px' }}>
                    04 SCALE
                  </span>
                </div>

                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#fbbf24', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>
                  Rapid scaling
                </div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.3, marginBottom: '0.85rem' }}>
                  Capabilities that scale with your roadmap
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0 }}>
                  Expand or adapt delivery as your requirements evolve, with access to multidisciplinary expertise without having to build separate teams for every capability.
                </p>
              </div>

              <div
                style={{
                  marginTop: '1.75rem',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid rgba(245, 158, 11, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: '#fbbf24'
                }}
                className="why-outcome-footer"
              >
                <CheckCircle2 size={16} className="why-outcome-footer-icon" style={{ flexShrink: 0 }} />
                <div className="why-outcome-footer-tags">
                  <span className="why-outcome-tag">Flexible capacity</span>
                  <span className="why-outcome-dot">·</span>
                  <span className="why-outcome-tag">Multidisciplinary expertise</span>
                  <span className="why-outcome-tag">Scalable delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* ========================================================================= */}
      {/* SECTION 05 — WHY THE MODEL MATTERS (TRENDING COMPARISON TERMINAL)         */}
      {/* ========================================================================= */}
      <section
        id="model-comparison"
        aria-label="Why the Model Matters"
        style={{
          padding: 'clamp(4.5rem, 6.5vw, 5rem) 0',
          backgroundColor: 'var(--bg-secondary, #f8fafc)',
          borderTop: '1px solid var(--border-light, #e2e8f0)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)',
          position: 'relative'
        }}
      >
        <div className="container-wide">
          <div className="section-header" style={{ maxWidth: '820px', marginBottom: '3.5rem' }}>
            <div className="badge-pill">
              <SlidersHorizontal size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>Why the model matters</span>
            </div>
            <h2 className="section-title">
              One connected partner, less delivery complexity
            </h2>
            <p className="section-description">
              When learning, technology, creative, and quality requirements span multiple disciplines, the delivery model matters. HexaLearn brings these capabilities together under one coordinated engagement-reducing fragmentation, improving visibility, and creating clearer accountability from requirement to release.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '2rem'
            }}
            className="why-comparison-grid"
          >
            {/* Column A: Fragmented Multi-Vendor Model (Traditional / Legacy Outdated Texture) */}
            <div
              className="why-comparison-col-traditional"
              style={{
                backgroundColor: '#f6f4ee',
                backgroundImage: `
                  radial-gradient(ellipse at top left, rgba(168, 148, 114, 0.12) 0%, transparent 60%),
                  radial-gradient(ellipse at bottom right, rgba(120, 113, 108, 0.1) 0%, transparent 70%),
                  linear-gradient(to right, rgba(168, 148, 114, 0.08) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(168, 148, 114, 0.08) 1px, transparent 1px)
                `,
                backgroundSize: '100% 100%, 100% 100%, 20px 20px, 20px 20px',
                borderRadius: '18px',
                padding: '2.5rem 2.25rem',
                border: '1.5px solid #dcd7ca',
                boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.03), 0 4px 15px rgba(120, 113, 108, 0.08)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: 'repeating-linear-gradient(45deg, #d6d0c0, #d6d0c0 10px, #c8c0ae 10px, #c8c0ae 20px)',
                  opacity: 0.6
                }}
                aria-hidden="true"
              />

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#78716c', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Traditional approach
                </div>
                <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#8c827a', backgroundColor: '#ebe6db', border: '1px solid #d4cdbe', padding: '0.2rem 0.6rem', borderRadius: '4px', letterSpacing: '0.04em', fontFamily: 'monospace' }}>
                  FRAGMENTED DELIVERY
                </span>
              </div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#44403c', marginBottom: '1.5rem', lineHeight: 1.3 }}>
                Multiple specialist vendors
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ paddingBottom: '1rem', borderBottom: '1px dashed #d6d0c0' }}>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#57534e', marginBottom: '0.25rem' }}>
                    Coordination & governance
                  </div>
                  <p style={{ fontSize: '0.86rem', color: '#78716c', margin: 0, lineHeight: 1.55 }}>
                    Multiple vendors can mean more meetings, more communication channels, and greater effort to keep responsibilities aligned.
                  </p>
                </div>

                <div style={{ paddingBottom: '1rem', borderBottom: '1px dashed #d6d0c0' }}>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#57534e', marginBottom: '0.25rem' }}>
                    Cross-platform alignment
                  </div>
                  <p style={{ fontSize: '0.86rem', color: '#78716c', margin: 0, lineHeight: 1.55 }}>
                    Different teams may make technology, content, or integration decisions independently, creating dependencies that surface later in the project.
                  </p>
                </div>

                <div style={{ paddingBottom: '1rem', borderBottom: '1px dashed #d6d0c0' }}>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#57534e', marginBottom: '0.25rem' }}>
                    Milestone accountability
                  </div>
                  <p style={{ fontSize: '0.86rem', color: '#78716c', margin: 0, lineHeight: 1.55 }}>
                    When responsibility is distributed, resolving issues across vendor boundaries can add time and complexity to critical milestones.
                  </p>
                </div>

                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#57534e', marginBottom: '0.25rem' }}>
                    Operational management
                  </div>
                  <p style={{ fontSize: '0.86rem', color: '#78716c', margin: 0, lineHeight: 1.55 }}>
                    Separate contracts, onboarding, invoices, reporting structures, and vendor relationships increase administrative effort.
                  </p>
                </div>
              </div>
            </div>

            {/* Column B: HexaLearn Unified Delivery Model */}
            <div
              className="why-comparison-col-b"
              style={{
                backgroundColor: '#ffffff',
                backgroundImage: 'radial-gradient(ellipse 90% 70% at 95% 95%, rgba(73, 164, 41, 0.09) 0%, rgba(0, 69, 147, 0.03) 45%, transparent 75%)',
                borderRadius: '18px',
                padding: '2.5rem 2.25rem',
                border: '1.5px solid rgba(73, 164, 41, 0.35)',
                boxShadow: '0 10px 30px rgba(0, 23, 56, 0.06), 0 0 0 1px rgba(73, 164, 41, 0.08)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div className="why-comparison-col-b-top" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  HexaLearn approach
                </div>
                <div
                  className="why-comparison-badge"
                  style={{
                    padding: '0.3rem 0.85rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(73, 164, 41, 0.12)',
                    color: 'var(--brand-primary, #3E8F2A)',
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    letterSpacing: '0.04em',
                    whiteSpace: 'nowrap'
                  }}
                >
                  CONNECTED DELIVERY 
                </div>
              </div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '1.5rem', lineHeight: 1.3 }}>
                One integrated HexaLearn partnership
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.25rem' }}>
                    One coordinated delivery model
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary, #334155)', margin: 0, lineHeight: 1.55 }}>
                    Learning, software engineering, multimedia, digital growth, and quality teams work within a shared delivery framework and common project context.
                  </p>
                </div>

                <div style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.25rem' }}>
                    Technology and learning aligned early
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary, #334155)', margin: 0, lineHeight: 1.55 }}>
                    Content architecture, courseware standards, LMS requirements, integrations, and technical dependencies are considered together from the outset.
                  </p>
                </div>

                <div style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.25rem' }}>
                    Clear accountability across milestones
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary, #334155)', margin: 0, lineHeight: 1.55 }}>
                    A single delivery relationship provides structured governance, milestone visibility, QA oversight, and clearer ownership throughout the engagement.
                  </p>
                </div>

                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.25rem' }}>
                    Simplified enterprise management
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary, #334155)', margin: 0, lineHeight: 1.55 }}>
                    Consolidated engagement, transparent commercial structures, centralized communication, and defined ownership reduce the operational effort required to manage delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 06 — FINAL CTA                                                    */}
      {/* ========================================================================= */}
      <section
        id="contact"
        aria-label="Discuss Your Next Initiative"
        style={{
          padding: 'clamp(4.5rem, 6.5vw, 6.5rem) 0',
          backgroundColor: '#000c22',
          color: '#ffffff',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Ambient Atmospheric Glow */}
        <div
          style={{
            position: 'absolute',
            top: '-15%',
            right: '-5%',
            width: '550px',
            height: '550px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, var(--brand-accent, #49A429) 0%, transparent 65%)',
            opacity: 0.15,
            filter: 'blur(75px)',
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              maxWidth: '820px',
              margin: '0 auto',
              textAlign: 'center'
            }}
          >
            <div className="badge-pill dark" style={{ display: 'inline-flex', marginBottom: '1.25rem' }}>
              <ShieldCheck size={14} color="var(--brand-accent, #49A429)" />
              <span>Direct practice alignment</span>
            </div>

            <h2
              className="section-title"
              style={{
                fontSize: 'clamp(2.1rem, 3.8vw, 2.75rem)',
                color: '#ffffff',
                marginBottom: '1rem',
                lineHeight: 1.18
              }}
            >
              Let's discuss your next initiative
            </h2>

            <p
              className="section-description"
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-inverse-muted, #94a3b8)',
                marginBottom: '2.5rem',
                lineHeight: 1.6
              }}
            >
              Tell us what you are trying to achieve. We will bring the right combination of eLearning, software engineering, multimedia, digital growth, and quality assurance to the conversation.
            </p>

            {/* Direct Conversion Actions */}
            <div
              className="why-cta-btn-wrap"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1.25rem'
              }}
            >
              <div
                className="why-cta-sub-actions"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '1rem',
                  flexWrap: 'wrap'
                }}
              >
                <a
                  href="mailto:contact-us@hexalearn.com"
                  className="why-cta-btn-secondary"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.8rem 1.6rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1.5px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Mail size={16} color="var(--brand-accent, #49A429)" />
                  <span>contact-us@hexalearn.com</span>
                </a>

                <a
                  href="tel:+919938339054"
                  className="why-cta-btn-secondary"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.8rem 1.6rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1.5px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Phone size={16} color="var(--brand-accent, #49A429)" />
                  <span>+91-993-833-9054</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* RESPONSIVE CSS                                                            */}
      {/* ========================================================================= */}
      <style>{`
        .why-outcome-card {
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .why-outcome-card:hover {
          transform: translateY(-4px);
          border-color: rgba(0, 210, 212, 0.45) !important;
          box-shadow: 0 25px 50px rgba(0, 4, 16, 0.7), 0 0 25px rgba(0, 210, 212, 0.15) !important;
        }
        .why-outcome-card-highlighted:hover {
          border-color: rgba(245, 158, 11, 0.75) !important;
          box-shadow: 0 25px 50px rgba(0, 4, 16, 0.7), 0 0 35px rgba(245, 158, 11, 0.25) !important;
        }
        .why-cta-btn-secondary {
          transition: all 0.25s ease !important;
        }
        .why-cta-btn-secondary:hover {
          background-color: rgba(255, 255, 255, 0.16) !important;
          border-color: rgba(255, 255, 255, 0.45) !important;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
        }
        .why-bento-item {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .why-bento-item:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 30px rgba(0, 23, 56, 0.08);
        }
        .why-bento-item.bento-featured:hover {
          box-shadow: 0 20px 45px rgba(0, 8, 24, 0.35);
        }

        /* Proof Strip Tags across all devices (matching pill design) */
        .why-outcome-dot,
        .why-bento-dot {
          display: none !important;
        }

        .why-bento-footer,
        .why-outcome-footer {
          display: flex !important;
          align-items: center !important;
          gap: 0.65rem !important;
        }

        .why-bento-footer-icon,
        .why-outcome-footer-icon {
          flex-shrink: 0 !important;
          align-self: center !important;
          margin-top: 0 !important;
        }

        .why-outcome-footer-tags {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.65rem 0.85rem;
        }

        .why-bento-footer-tags {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.45rem 0.6rem;
        }

        /* "What this means for you" pill tags (dark cards) */
        .why-outcome-tag {
          font-size: 0.82rem;
          font-weight: 600;
          line-height: 1.4;
          color: #f1f5f9;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(0, 210, 212, 0.38);
          padding: 0.35rem 0.95rem;
          border-radius: 9999px;
          display: inline-flex;
          align-items: center;
          letter-spacing: 0.02em;
          transition: all 0.2s ease;
        }
        .why-outcome-card:hover .why-outcome-tag {
          border-color: rgba(0, 210, 212, 0.7);
          background: rgba(0, 210, 212, 0.12);
          color: #ffffff;
        }
        .why-outcome-card-highlighted .why-outcome-tag {
          border-color: rgba(245, 158, 11, 0.5);
          color: #fef08a;
          background: rgba(245, 158, 11, 0.08);
        }
        .why-outcome-card-highlighted:hover .why-outcome-tag {
          border-color: rgba(245, 158, 11, 0.85);
          background: rgba(245, 158, 11, 0.16);
          color: #ffffff;
        }

        /* "The client advantage" Bento Card pill tags */
        .why-bento-footer {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          flex-wrap: nowrap;
        }
        .why-bento-footer-tags {
          display: flex;
          align-items: center;
          flex-wrap: nowrap;
          gap: 0.35rem;
          white-space: nowrap;
          max-width: 100%;
        }
        .why-bento-tag {
          font-size: 0.74rem; /* 11.84px */
          font-weight: 700;
          color: var(--brand-primary, #3E8F2A);
          background: rgba(73, 164, 41, 0.06);
          border: 1px solid rgba(73, 164, 41, 0.25);
          padding: 0.2rem 0.52rem;
          border-radius: 9999px;
          display: inline-flex;
          align-items: center;
          letter-spacing: -0.01em;
          white-space: nowrap;
          flex-shrink: 0;
          transition: all 0.2s ease;
        }
        .why-bento-item:hover .why-bento-tag {
          border-color: var(--brand-primary, #3E8F2A);
          background: rgba(73, 164, 41, 0.12);
        }
        .bento-featured .why-bento-tag {
          color: #ffffff;
          background: rgba(103, 200, 74, 0.1);
          border-color: rgba(103, 200, 74, 0.35);
        }
        .bento-featured:hover .why-bento-tag {
          border-color: var(--brand-accent-vibrant, #67C84A);
          background: rgba(103, 200, 74, 0.2);
        }
        /* ========================================================================= */
        /* RESPONSIVE OPTIMIZATION FOR TABLET & NARROW DESKTOP (720px - 1080px)     */
        /* ========================================================================= */
        @media (min-width: 720px) and (max-width: 1080px) {
          /* 1) Floating 'Talk to an Expert' button safe clearance:
             Ensure a generous 3.75rem (60px) right clearance so the fixed floating button
             never overlaps or covers card borders, badges, tags, or text */
          .why-hexalearn-root .container-wide {
            padding-right: 3.75rem !important;
            padding-left: clamp(1.25rem, 2.5vw, 2rem) !important;
            box-sizing: border-box !important;
          }

          /* 2) Ensure tags wrap gracefully with no clipping or horizontal scroll */
          .why-bento-footer {
            flex-wrap: wrap !important;
            align-items: flex-start !important;
          }
          .why-bento-footer-tags {
            flex-wrap: wrap !important;
            white-space: normal !important;
            max-width: 100% !important;
            gap: 0.35rem 0.5rem !important;
          }
          .why-bento-tag {
            white-space: normal !important;
            display: inline-block !important;
          }
        }

        /* 3) Global stacking adjustments for <= 1080px devices */
        @media (max-width: 1080px) {
          .why-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.25rem !important;
          }
          .why-hero-desc {
            max-width: 680px !important;
          }
          .why-hero-convergence-card {
            max-width: 620px !important;
            margin: 0 auto !important;
          }
          .why-outcome-grid {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .why-comparison-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
        }

        /* 4) Bento Grid 2-column layout for 861px - 1080px */
        @media (min-width: 861px) and (max-width: 1080px) {
          .why-bento-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 1.25rem !important;
          }
          .why-bento-item {
            grid-column: span 1 !important;
          }
          .why-bento-item.bento-featured {
            grid-column: span 2 !important;
          }
          .why-bento-wide {
            grid-column: span 2 !important;
          }
        }

        /* 5) Bento Grid 1-column layout for 641px - 860px (720px, 768px, 800px, 834px devices):
           At this width, 1 column gives each card full width (~640px) so content, 
           badges (STANDARDS, DELIVERY PACE), and tag pills breathe comfortably */
        @media (min-width: 641px) and (max-width: 860px) {
          .why-bento-grid {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .why-bento-item,
          .why-bento-item.bento-featured,
          .why-bento-wide {
            grid-column: span 1 !important;
          }
          .why-bento-wide {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
          .why-bento-wide-stats {
            width: 100% !important;
            justify-content: flex-start !important;
          }
        }

        @media (max-width: 640px) {
          /* 1) Hero Heading mobile adjustment - Normalized to Home standard */
          .why-hero-title {
            font-size: var(--heading-hero-size-mobile, clamp(1.35rem, 5.2vw, 1.75rem)) !important;
            line-height: 1.22 !important;
            margin-bottom: 0.9rem !important;
          }
          .why-hero-desc {
            font-size: 0.92rem !important;
            line-height: 1.55 !important;
            margin-bottom: 1.5rem !important;
          }

          /* 2 & 4) Hero Graphic readability & Bottom Proof font size */
          .hero-capability-fabric-card {
            padding: 1.15rem 0.9rem 1rem !important;
            border-radius: 16px !important;
          }
          .hero-graphic-top-rail {
            margin-bottom: 0.85rem !important;
          }
          .hero-graphic-rail-title {
            font-size: 0.76rem !important;
          }
          .hero-graphic-rail-badge {
            font-size: 0.7rem !important;
            padding: 0.2rem 0.5rem !important;
          }
          .hero-graphic-svg-wrap {
            height: 220px !important;
          }
          .hero-graphic-stats-strip {
            margin-top: 0.65rem !important;
            padding-top: 0.65rem !important;
            gap: 0.35rem !important;
          }
          .hero-graphic-stat-label {
            font-size: 0.62rem !important;
            letter-spacing: 0.05em !important;
          }
          .hero-graphic-stat-value {
            font-size: 0.82rem !important;
            margin-top: 0.15rem !important;
          }

          /* 3) Hero Buttons sized similar to home page hero on mobile */
          .why-hero-btn-wrap {
            display: flex !important;
            flex-direction: row !important;
            flex-wrap: nowrap !important;
            width: 100% !important;
            gap: 0.5rem !important;
            margin-bottom: 1rem !important;
            align-items: center !important;
          }
          .why-hero-btn-wrap .btn {
            flex: 1 1 auto !important;
            width: auto !important;
            max-width: none !important;
            padding: 0.6rem 0.85rem !important;
            font-size: clamp(0.75rem, 3.2vw, 0.85rem) !important;
            min-height: 40px !important;
            border-radius: var(--radius-full) !important;
            white-space: nowrap !important;
            gap: 0.35rem !important;
            text-align: center !important;
            justify-content: center !important;
          }
          .why-hero-btn-wrap .btn svg {
            width: 14px !important;
            height: 14px !important;
            flex-shrink: 0 !important;
          }

          /* 5) Bento Core Governance Card compact & aligned */
          .why-bento-grid {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
          .why-bento-item,
          .why-bento-item.bento-featured,
          .why-bento-wide {
            grid-column: span 1 !important;
          }
          .why-bento-item.bento-featured {
            padding: 1.35rem 1.15rem !important;
          }
          .bento-featured-header {
            margin-bottom: 1rem !important;
            gap: 0.5rem !important;
          }
          .bento-featured-icon {
            width: 38px !important;
            height: 38px !important;
            border-radius: 10px !important;
          }
          .bento-featured-icon svg {
            width: 19px !important;
            height: 19px !important;
          }
          .bento-featured-badge {
            font-size: 0.68rem !important;
            padding: 0.22rem 0.55rem !important;
          }
          .bento-featured-title {
            font-size: 1.15rem !important;
            margin-bottom: 0.55rem !important;
          }
          .bento-featured-desc {
            font-size: 0.88rem !important;
            line-height: 1.55 !important;
          }
          .bento-featured-footer {
            margin-top: 1.25rem !important;
            padding-top: 0.75rem !important;
            font-size: 0.75rem !important;
          }

          /* Proof Strip / Tags styling for all Bento cards on mobile */
          .why-bento-footer {
            margin-top: 1.15rem !important;
            padding-top: 0.75rem !important;
            display: flex !important;
            align-items: flex-start !important;
            gap: 0.5rem !important;
          }
          .why-bento-footer-icon {
            margin-top: 0.18rem !important;
            flex-shrink: 0 !important;
          }
          .why-bento-footer-tags {
            display: flex !important;
            flex-wrap: wrap !important;
            align-items: center !important;
            gap: 0.4rem 0.55rem !important;
            line-height: 1.35 !important;
          }
          .why-bento-tag {
            font-size: 0.72rem !important;
            font-weight: 700 !important;
            color: var(--brand-primary, #3E8F2A) !important;
            background: rgba(73, 164, 41, 0.08) !important;
            border: 1px solid rgba(73, 164, 41, 0.28) !important;
            padding: 0.22rem 0.7rem !important;
            border-radius: 9999px !important;
            display: inline-block !important;
            white-space: normal !important;
          }
          .bento-featured .why-bento-tag {
            background: rgba(103, 200, 74, 0.14) !important;
            border: 1px solid rgba(103, 200, 74, 0.4) !important;
            color: var(--brand-accent-vibrant, #67C84A) !important;
          }
          .why-bento-dot {
            display: none !important;
          }

          /* 6) Bento Card 6: Distinctive Global Experience Banner on mobile */
          .why-bento-wide {
            padding: 1.25rem 1.15rem 1rem !important;
            gap: 1rem !important;
            background: linear-gradient(145deg, #f0fdf4 0%, #f8fafc 60%, #eff6ff 100%) !important;
            border: 1.5px solid rgba(73, 164, 41, 0.28) !important;
            border-top: 3.5px solid var(--brand-primary, #3E8F2A) !important;
            border-radius: 16px !important;
            box-shadow: 0 4px 18px -4px rgba(73, 164, 41, 0.08), 0 2px 6px -1px rgba(0, 0, 0, 0.03) !important;
            position: relative !important;
          }
          .why-bento-wide-content {
            gap: 0.85rem !important;
            align-items: flex-start !important;
          }
          .why-bento-wide-icon {
            width: 40px !important;
            height: 40px !important;
            border-radius: 10px !important;
            background-color: rgba(73, 164, 41, 0.15) !important;
            margin-top: 0.15rem !important;
          }
          .why-bento-wide-icon svg {
            width: 20px !important;
            height: 20px !important;
          }
          .why-bento-wide-eyebrow {
            font-size: 0.68rem !important;
            letter-spacing: 0.06em !important;
            margin-bottom: 0.2rem !important;
            display: inline-block !important;
            padding: 0.15rem 0.5rem !important;
            background: rgba(73, 164, 41, 0.1) !important;
            border-radius: 999px !important;
          }
          .why-bento-wide-title {
            font-size: 1.05rem !important;
            line-height: 1.3 !important;
            margin: 0.35rem 0 0.4rem !important;
          }
          .why-bento-wide-desc {
            font-size: 0.82rem !important;
            line-height: 1.5 !important;
            color: var(--text-secondary, #475569) !important;
          }
          .why-bento-wide-stats {
            width: 100% !important;
            display: grid !important;
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 0.4rem !important;
            padding-top: 0.85rem !important;
            border-top: 1px dashed rgba(73, 164, 41, 0.25) !important;
            margin-top: 0.25rem !important;
          }
          .why-bento-stat-card {
            padding: 0.55rem 0.35rem !important;
            background: rgba(255, 255, 255, 0.92) !important;
            backdrop-filter: blur(4px) !important;
            border: 1px solid rgba(73, 164, 41, 0.2) !important;
            border-radius: 10px !important;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02) !important;
          }
          .why-bento-stat-num {
            font-size: 1.05rem !important;
            font-weight: 800 !important;
          }
          .why-bento-stat-lbl {
            font-size: 0.6rem !important;
            line-height: 1.2 !important;
            margin-top: 0.15rem !important;
            font-weight: 600 !important;
          }

          /* 7) Section 03 "What this means for you" High-Tech Pods on mobile */
          .why-outcome-grid {
            grid-template-columns: 1fr !important;
            gap: 1.15rem !important;
          }
          .why-outcome-card {
            padding: 1.35rem 1.15rem 1.15rem !important;
            border-radius: 16px !important;
          }
          .why-outcome-footer {
            margin-top: 1.25rem !important;
            padding-top: 0.85rem !important;
            display: flex !important;
            align-items: flex-start !important;
            gap: 0.5rem !important;
          }
          .why-outcome-footer-icon {
            margin-top: 0.18rem !important;
            flex-shrink: 0 !important;
          }
          .why-outcome-footer-tags {
            display: flex !important;
            flex-wrap: wrap !important;
            align-items: center !important;
            gap: 0.4rem 0.55rem !important;
            line-height: 1.35 !important;
          }
          .why-outcome-tag {
            font-size: 0.72rem !important;
            font-weight: 700 !important;
            color: #ffffff !important;
            background: rgba(255, 255, 255, 0.05) !important;
            border: 1px solid rgba(0, 210, 212, 0.35) !important;
            padding: 0.22rem 0.7rem !important;
            border-radius: 9999px !important;
            display: inline-block !important;
            white-space: normal !important;
            box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25) !important;
          }
          .why-outcome-card-highlighted .why-outcome-tag {
            background: rgba(245, 158, 11, 0.1) !important;
            border: 1px solid rgba(245, 158, 11, 0.45) !important;
            color: #fef08a !important;
          }
          .why-outcome-dot {
            display: none !important;
          }

          /* 8) Section 05 Comparison terminal & badging fix */
          .why-comparison-grid {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .why-comparison-col-traditional,
          .why-comparison-col-b {
            padding: 1.75rem 1.25rem !important;
          }
          .why-comparison-col-b-top {
            margin-bottom: 0.65rem !important;
          }
          .why-comparison-badge {
            font-size: 0.7rem !important;
            padding: 0.22rem 0.6rem !important;
          }

          /* 9) Section 06 CTA Action Buttons on Mobile */
          .why-cta-btn-wrap {
            gap: 1rem !important;
          }
          .why-cta-sub-actions {
            gap: 0.65rem !important;
          }
          .why-cta-btn-secondary {
            font-size: 0.85rem !important;
            padding: 0.7rem 1.25rem !important;
          }
        }

        @media (max-width: 420px) {
          .why-hero-btn-wrap {
            gap: 0.35rem !important;
          }
          .why-hero-btn-wrap .btn {
            padding: 0.5rem 0.6rem !important;
            font-size: 0.735rem !important;
          }
          .why-cta-sub-actions {
            flex-direction: column !important;
            width: 100% !important;
          }
          .why-cta-btn-secondary {
            width: 100% !important;
            justify-content: center !important;
          }
          .why-cta-primary-btn {
            width: 100% !important;
            justify-content: center !important;
          }
          .hero-graphic-stat-value {
            font-size: 0.75rem !important;
          }
          .why-bento-stat-num {
            font-size: 0.95rem !important;
          }
          .why-bento-stat-lbl {
            font-size: 0.55rem !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .why-val-particle animateMotion {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};
