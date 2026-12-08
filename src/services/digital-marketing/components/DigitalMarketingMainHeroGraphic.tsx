import React, { useState } from 'react';
import { TrendingUp, Search, Target, Zap, BarChart3, ArrowUpRight, Cpu, Layers, Filter } from 'lucide-react';

interface DigitalMarketingMainHeroGraphicProps {
  className?: string;
  onSelectTrack?: (track: string) => void;
}

const defaultFont = "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif)";

export const DigitalMarketingMainHeroGraphic: React.FC<DigitalMarketingMainHeroGraphicProps> = ({
  className = '',
  onSelectTrack
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'search' | 'performance' | 'cro'>('overview');

  return (
    <div
      className={`digital-marketing-main-hero-graphic ${className}`}
      style={{
        width: '100%',
        maxWidth: '560px',
        margin: '0 auto',
        backgroundColor: '#000c22',
        borderRadius: '20px',
        border: '1px solid rgba(255, 205, 38, 0.35)',
        boxShadow: '0 30px 75px rgba(0, 8, 24, 0.95), 0 0 50px rgba(255, 205, 38, 0.12)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: defaultFont
      }}
    >
      <style>{`
        @media (max-width: 520px) {
          .digital-marketing-main-hero-graphic {
            border-radius: 14px !important;
          }
          .dm-hero-header-badge {
            display: none !important;
          }
          .dm-hero-tabs {
            grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
          }
          .dm-hero-tabs button {
            padding: 0.6rem 0.2rem !important;
            font-size: 0.68rem !important;
            gap: 0.2rem !important;
          }
          .dm-hero-tabs button span {
            white-space: nowrap !important;
            overflow: hidden !important;
            text-overflow: ellipsis !important;
          }
          .dm-hero-pills {
            gap: 0.45rem !important;
          }
          .dm-hero-pills > div {
            padding: 0.45rem 0.3rem !important;
          }
          .dm-hero-pills > div > div:last-child {
            font-size: 0.8rem !important;
          }
        }
      `}</style>
      {/* Precision Structural Background Grid with Amber / Emerald Aura */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(circle at 80% 20%, rgba(255, 205, 38, 0.12) 0%, transparent 55%),
            radial-gradient(circle at 20% 80%, rgba(103, 200, 74, 0.12) 0%, transparent 60%),
            linear-gradient(to right, rgba(255, 205, 38, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 205, 38, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 100% 100%, 24px 24px, 24px 24px',
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      />

      {/* Top Header Bar: Telemetry Console */}
      <div
        style={{
          padding: '1rem 1.4rem 0.85rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(255, 205, 38, 0.2)',
          position: 'relative',
          zIndex: 2,
          backgroundColor: 'rgba(0, 12, 34, 0.7)',
          backdropFilter: 'blur(8px)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#ffcd26',
              boxShadow: '0 0 10px #ffcd26'
            }}
          />
          <span
            style={{
              fontFamily: defaultFont,
              fontSize: '0.78rem',
              fontWeight: 800,
              color: '#ffcd26',
              letterSpacing: '0.08em'
            }}
          >
            GROWTH INTELLIGENCE ENGINE
          </span>
        </div>

        <div className="dm-hero-header-badge" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span
            style={{
              fontFamily: defaultFont,
              fontSize: '0.7rem',
              fontWeight: 700,
              color: '#67C84A',
              letterSpacing: '0.04em',
              backgroundColor: 'rgba(103, 200, 74, 0.1)',
              padding: '0.2rem 0.55rem',
              borderRadius: '4px',
              border: '1px solid rgba(103, 200, 74, 0.3)'
            }}
          >
            GEO READY · REVENUE ATTRIBUTION
          </span>
        </div>
      </div>

      {/* Interactive Tabs */}
      <div
        className="dm-hero-tabs"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          borderBottom: '1px solid rgba(255, 205, 38, 0.15)',
          position: 'relative',
          zIndex: 2,
          backgroundColor: 'rgba(0, 16, 44, 0.5)'
        }}
      >
        {[
          { id: 'overview', label: 'Overview', icon: Layers },
          { id: 'search', label: 'SEO & AI', icon: Search },
          { id: 'performance', label: 'Paid & Social', icon: Target },
          { id: 'cro', label: 'CRO & Flow', icon: Zap }
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          const IconComponent = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.35rem',
                padding: '0.65rem 0.4rem',
                background: isActive ? 'rgba(255, 205, 38, 0.12)' : 'transparent',
                border: 'none',
                borderBottom: isActive ? '2px solid #ffcd26' : '2px solid transparent',
                color: isActive ? '#ffcd26' : 'rgba(255, 255, 255, 0.65)',
                fontSize: '0.74rem',
                fontWeight: isActive ? 700 : 500,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontFamily: defaultFont
              }}
            >
              <IconComponent size={13} color={isActive ? '#ffcd26' : 'rgba(255, 255, 255, 0.5)'} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Graphic Stage */}
      <div style={{ padding: '1.25rem 1.4rem', position: 'relative', zIndex: 2 }}>
        {/* Interactive Growth Visualizer */}
        <div
          style={{
            borderRadius: '12px',
            backgroundColor: 'rgba(0, 8, 24, 0.75)',
            border: '1px solid rgba(255, 205, 38, 0.2)',
            padding: '1rem',
            position: 'relative',
            minHeight: '220px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          {/* Top Visualizer Canvas Monitor */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
            <div className="dm-hero-header-badge" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <TrendingUp size={14} color="#ffcd26" />
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#ffffff', letterSpacing: '0.04em' }}>
                {activeTab === 'overview' && 'MULTI-CHANNEL GROWTH ACCELERATOR'}
                {activeTab === 'search' && 'ORGANIC INDEXATION & AI CITATION ENGINE'}
                {activeTab === 'performance' && 'HIGH-INTENT DEMAND & ACQUISITION PIPELINE'}
                {activeTab === 'cro' && 'CONVERSION FUNNEL & LIFECYCLE NURTURING'}
              </span>
            </div>
            <span
              style={{
                fontSize: '0.68rem',
                color: '#67C84A',
                fontFamily: defaultFont,
                fontWeight: 700,
                backgroundColor: 'rgba(103, 200, 74, 0.12)',
                padding: '0.15rem 0.45rem',
                borderRadius: '3px'
              }}
            >
              ACTIVE OPTIMIZATION
            </span>
          </div>

          {/* Canvas Illustration: Organic + Paid Growth Trajectory Curves */}
          <svg viewBox="0 0 460 130" style={{ width: '100%', height: 'auto' }} aria-hidden="true">
            <defs>
              <linearGradient id="dmGrowthGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#004593" stopOpacity="0.3" />
                <stop offset="40%" stopColor="#04d1d6" stopOpacity="0.7" />
                <stop offset="80%" stopColor="#ffcd26" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#67C84A" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="dmFillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#67C84A" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#004593" stopOpacity="0.0" />
              </linearGradient>
              <filter id="dmGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Grid & Reference Lines */}
            <line x1="20" y1="105" x2="440" y2="105" stroke="rgba(255, 255, 255, 0.1)" strokeDasharray="3 3" />
            <line x1="20" y1="65" x2="440" y2="65" stroke="rgba(255, 255, 255, 0.1)" strokeDasharray="3 3" />
            <line x1="20" y1="25" x2="440" y2="25" stroke="rgba(255, 255, 255, 0.1)" strokeDasharray="3 3" />

            <line x1="120" y1="10" x2="120" y2="115" stroke="rgba(255, 255, 255, 0.06)" />
            <line x1="240" y1="10" x2="240" y2="115" stroke="rgba(255, 255, 255, 0.06)" />
            <line x1="360" y1="10" x2="360" y2="115" stroke="rgba(255, 255, 255, 0.06)" />

            {/* Area Fill */}
            <path
              d="M 20 100 Q 110 95, 200 70 T 340 40 T 440 18 L 440 105 L 20 105 Z"
              fill="url(#dmFillGrad)"
            />

            {/* Main Growth Curve */}
            <path
              d="M 20 100 Q 110 95, 200 70 T 340 40 T 440 18"
              fill="none"
              stroke="url(#dmGrowthGrad)"
              strokeWidth="3"
              filter="url(#dmGlow)"
            />

            {/* Benchmark / Baseline Curve */}
            <path
              d="M 20 102 Q 130 98, 220 85 T 350 72 T 440 60"
              fill="none"
              stroke="rgba(255, 255, 255, 0.3)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* Key Milestone Nodes */}
            {/* Node 1: Discovery */}
            <g transform="translate(100, 96)">
              <circle cx="0" cy="0" r="4" fill="#04d1d6" />
              <circle cx="0" cy="0" r="7" fill="none" stroke="#04d1d6" strokeWidth="1" opacity="0.6" />
            </g>

            {/* Node 2: Engagement */}
            <g transform="translate(230, 65)">
              <circle cx="0" cy="0" r="5" fill="#ffcd26" />
              <circle cx="0" cy="0" r="9" fill="none" stroke="#ffcd26" strokeWidth="1" opacity="0.7" />
            </g>

            {/* Node 3: Conversion & Scale */}
            <g transform="translate(420, 20)">
              <circle cx="0" cy="0" r="6" fill="#67C84A" />
              <circle cx="0" cy="0" r="11" fill="none" stroke="#67C84A" strokeWidth="1.5" />
            </g>

            {/* Labels in canvas */}
            <text x="30" y="120" fill="rgba(255, 255, 255, 0.5)" fontSize="9" fontFamily={defaultFont} fontWeight="600">STAGE 1: AUDIT & DISCOVERY</text>
            <text x="180" y="120" fill="rgba(255, 255, 255, 0.5)" fontSize="9" fontFamily={defaultFont} fontWeight="600">STAGE 2: INTENT ENGINE</text>
            <text x="350" y="120" fill="#67C84A" fontSize="9" fontFamily={defaultFont} fontWeight="700">+185% PIPELINE</text>
          </svg>

          {/* Metric Telemetry Bars */}
          <div style={{ marginTop: '0.8rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span style={{ fontSize: '0.65rem', fontFamily: defaultFont, fontWeight: 700, color: 'rgba(255, 255, 255, 0.6)', width: '75px' }}>
                ORGANIC/GEO
              </span>
              <div style={{ flex: 1, height: '7px', backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: '92%', height: '100%', background: 'linear-gradient(90deg, #04d1d6, #67C84A)', borderRadius: '3px' }} />
              </div>
              <span style={{ fontSize: '0.65rem', fontFamily: defaultFont, fontWeight: 600, color: '#67C84A' }}>Top 3 rankings</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span style={{ fontSize: '0.65rem', fontFamily: defaultFont, fontWeight: 700, color: 'rgba(255, 255, 255, 0.6)', width: '75px' }}>
                PAID ROAS
              </span>
              <div style={{ flex: 1, height: '7px', backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: '84%', height: '100%', background: 'linear-gradient(90deg, #ffcd26, #67C84A)', borderRadius: '3px' }} />
              </div>
              <span style={{ fontSize: '0.65rem', fontFamily: defaultFont, fontWeight: 600, color: '#ffcd26' }}>4.8x Efficiency</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span style={{ fontSize: '0.65rem', fontFamily: defaultFont, fontWeight: 700, color: 'rgba(255, 255, 255, 0.6)', width: '75px' }}>
                CRO LIFT
              </span>
              <div style={{ flex: 1, height: '7px', backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: '78%', height: '100%', background: 'linear-gradient(90deg, #004593, #04d1d6)', borderRadius: '3px' }} />
              </div>
              <span style={{ fontSize: '0.65rem', fontFamily: defaultFont, fontWeight: 600, color: '#04d1d6' }}>+42% Conversion</span>
            </div>
          </div>
        </div>

        {/* Bottom Three Value Pills */}
        <div
          className="dm-hero-pills"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0.75rem',
            marginTop: '1rem'
          }}
        >
          <div
            style={{
              padding: '0.6rem 0.75rem',
              borderRadius: '8px',
              backgroundColor: 'rgba(255, 205, 38, 0.08)',
              border: '1px solid rgba(255, 205, 38, 0.25)',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '0.65rem', color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Pillars
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffcd26', marginTop: '0.15rem' }}>
              3 Disciplines
            </div>
          </div>

          <div
            style={{
              padding: '0.6rem 0.75rem',
              borderRadius: '8px',
              backgroundColor: 'rgba(103, 200, 74, 0.08)',
              border: '1px solid rgba(103, 200, 74, 0.25)',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '0.65rem', color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Capabilities
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#67C84A', marginTop: '0.15rem' }}>
              7 Services
            </div>
          </div>

          <div
            style={{
              padding: '0.6rem 0.75rem',
              borderRadius: '8px',
              backgroundColor: 'rgba(4, 209, 214, 0.08)',
              border: '1px solid rgba(4, 209, 214, 0.25)',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '0.65rem', color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Attribution
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#04d1d6', marginTop: '0.2rem' }}>
              Multi-touch
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

