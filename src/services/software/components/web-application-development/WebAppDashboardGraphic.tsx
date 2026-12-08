import React, { useState } from 'react';
import {
  Server,
  ShieldCheck,
  Search,
  Bell,
  CheckCircle2,
  Database,
  Box,
  Layers,
  Activity,
  Settings
} from 'lucide-react';

interface WebAppDashboardGraphicProps {
  className?: string;
  style?: React.CSSProperties;
}

export const WebAppDashboardGraphic: React.FC<WebAppDashboardGraphicProps> = ({
  className = '',
  style
}) => {
  const [activeTimeframe, setActiveTimeframe] = useState<'7D' | '30D' | '90D'>('7D');

  const archNodes = [
    {
      step: '01',
      title: 'Frontend',
      tech: 'React/Next.js',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      )
    },
    {
      step: '02',
      title: 'API Gateway',
      tech: 'Load Balancer + Security',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#34D399" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      )
    },
    {
      step: '03',
      title: 'Microservices',
      tech: 'Node.js/PHP/Docker',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#60A5FA" strokeWidth="2">
          <path d="m21 16-9 5-9-5V8l9-5 9 5v8z" />
          <path d="m3.27 6.96 8.73 4.87 8.73-4.87" />
          <path d="M12 22.08V12" />
        </svg>
      )
    },
    {
      step: '04',
      title: 'Database',
      tech: 'MySQL/PostgreSQL',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="2">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
        </svg>
      )
    },
    {
      step: '05',
      title: 'Cloud Infrastructure',
      tech: 'AWS/Azure/GCP',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2">
          <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
        </svg>
      )
    }
  ];

  return (
    <div
      className={`cap-composition-stage ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        paddingBottom: '68px',
        ...style
      }}
    >
      <style>{`
        .cap-composition-stage {
          position: relative;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-sizing: border-box;
          padding-bottom: 68px;
        }

        /* White Enterprise SaaS Dashboard (Left Layer) */
        .cap-saas-dashboard {
          position: relative;
          z-index: 3;
          width: 480px;
          max-width: 90vw;
          flex-shrink: 0;
          background: #ffffff;
          border-radius: 20px;
          border: 1px solid rgba(226, 232, 240, 0.9);
          box-shadow: 0 25px 60px -15px rgba(0, 18, 56, 0.28), 0 0 0 1px rgba(0, 0, 0, 0.04);
          overflow: hidden;
          margin-right: -45px;
        }

        /* Dark System Architecture Column (Right Layer) */
        .cap-arch-panel {
          position: relative;
          z-index: 1;
          width: 310px;
          max-width: 80vw;
          flex-shrink: 0;
          background: #081426;
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          box-shadow: 0 30px 70px rgba(0, 18, 56, 0.55);
          padding: 2.2rem 1.4rem 2.2rem 3.4rem;
          box-sizing: border-box;
        }

        /* Status pulsing dot */
        .cap-green-live-dot {
          width: 8px;
          height: 8px;
          min-width: 8px;
          min-height: 8px;
          flex-shrink: 0;
          border-radius: 50%;
          background-color: #10b981;
          box-shadow: 0 0 8px #10b981;
          display: inline-block;
        }

        /* Pulse animation on spine connector */
        .cap-flow-spine {
          stroke-dasharray: 4 4;
          animation: capSpineFlow 18s linear infinite;
        }
        @keyframes capSpineFlow {
          to { stroke-dashoffset: -160; }
        }

        .dash-body-grid {
          display: grid;
          grid-template-columns: 115px 1fr;
        }
        .dash-sidebar {
          background-color: #ffffff;
          border-right: 1px solid #f1f5f9;
          padding: 1.15rem 0.65rem;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          font-size: 0.72rem;
          font-weight: 600;
        }
        .dash-workspace {
          padding: 1.25rem 1.4rem;
          background-color: #ffffff;
          min-width: 0;
        }
        .dash-metrics-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.75rem;
          margin-bottom: 1.25rem;
        }

        @media (max-width: 860px) {
          .cap-composition-stage {
            flex-direction: column !important;
            gap: 2rem !important;
            padding-bottom: 64px !important;
          }
          .cap-saas-dashboard {
            width: 100% !important;
            margin-right: 0 !important;
          }
          .cap-arch-panel {
            width: 100% !important;
            padding: 2rem 1.5rem !important;
          }
        }

        @media (max-width: 540px) {
          .dash-body-grid {
            grid-template-columns: 1fr !important;
          }
          .dash-sidebar {
            display: none !important;
          }
          .dash-workspace {
            padding: 1rem 0.75rem !important;
          }
          .dash-metrics-grid {
            gap: 0.45rem !important;
          }
          .dash-metrics-grid > div {
            padding: 0.5rem !important;
          }
          .dash-metrics-grid h4 {
            font-size: 0.95rem !important;
          }
          .cap-arch-panel {
            padding: 1.5rem 1rem 1.5rem 2.5rem !important;
          }
          .floating-security-badge {
            right: 50% !important;
            transform: translateX(50%) !important;
            bottom: 0px !important;
            padding: 0.45rem 1rem !important;
            white-space: nowrap !important;
          }
        }
      `}</style>

      {/* FRONT LAYER: MODERN WHITE ENTERPRISE SAAS PRODUCT DASHBOARD */}
      <div className="cap-saas-dashboard">
        {/* Window Header */}
        <div
          style={{
            backgroundColor: '#f8fafc',
            borderBottom: '1px solid #e2e8f0',
            padding: '0.75rem 1.15rem',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
          <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#f59e0b' }} />
          <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#22c55e' }} />
        </div>

        {/* Dashboard Layout: Sidebar + Main Area */}
        <div className="dash-body-grid">
          {/* Left Mini Sidebar */}
          <div className="dash-sidebar">
            {/* Logo Brand */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '1.15rem', paddingLeft: '4px' }}>
              <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#16a34a' }} />
              <span style={{ color: '#001238', fontWeight: 800, fontSize: '0.78rem' }}>HexaLearn</span>
            </div>

            {/* Nav Links */}
            <div
              style={{
                backgroundColor: '#ecfdf5',
                color: '#16a34a',
                padding: '6px 8px',
                borderRadius: '6px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <Layers size={13} />
              Dashboard
            </div>

            <div style={{ color: '#64748b', padding: '6px 8px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Box size={13} />
              Applications
            </div>
            <div style={{ color: '#64748b', padding: '6px 8px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Activity size={13} />
              Analytics
            </div>
            <div style={{ color: '#64748b', padding: '6px 8px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Server size={13} />
              Services
            </div>
            <div style={{ color: '#64748b', padding: '6px 8px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Settings size={13} />
              Settings
            </div>
          </div>

          {/* Main Content Workspace */}
          <div className="dash-workspace">
            {/* Top Search & User Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.25rem'
              }}
            >
              {/* Search Input Box */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '0.35rem 0.75rem',
                  width: '55%'
                }}
              >
                <Search size={13} color="#94a3b8" />
                <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Search...</span>
              </div>

              {/* Notification & User Profile */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <div style={{ position: 'relative' }}>
                  <Bell size={15} color="#64748b" />
                  <span
                    style={{
                      position: 'absolute',
                      top: '-1px',
                      right: '-1px',
                      width: '5px',
                      height: '5px',
                      borderRadius: '50%',
                      backgroundColor: '#16a34a'
                    }}
                  />
                </div>
                <div
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: '#001238',
                    color: '#ffffff',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  JD
                </div>
              </div>
            </div>

            {/* 3 Metric Cards Row */}
            <div
              className="dash-metrics-grid"
            >
              <div style={{ backgroundColor: '#f8fafc', border: '1px solid #f1f5f9', borderRadius: '10px', padding: '0.65rem 0.75rem' }}>
                <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600 }}>Total users</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#001238', margin: '2px 0' }}>12,543</div>
                <div style={{ fontSize: '0.65rem', color: '#16a34a', fontWeight: 700 }}>↑ 12.5%</div>
              </div>

              <div style={{ backgroundColor: '#f8fafc', border: '1px solid #f1f5f9', borderRadius: '10px', padding: '0.65rem 0.75rem' }}>
                <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600 }}>Active services</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#001238', margin: '2px 0' }}>8</div>
                <div style={{ fontSize: '0.65rem', color: '#16a34a', fontWeight: 700 }}>↑ 100%</div>
              </div>

              <div style={{ backgroundColor: '#f8fafc', border: '1px solid #f1f5f9', borderRadius: '10px', padding: '0.65rem 0.75rem' }}>
                <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600 }}>Uptime</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#001238', margin: '2px 0' }}>99.9%</div>
                <div style={{ fontSize: '0.65rem', color: '#16a34a', fontWeight: 700 }}>↑ 0.2%</div>
              </div>
            </div>

            {/* System Performance Line Graph Card */}
            <div
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                padding: '0.85rem 1rem',
                marginBottom: '1.25rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#001238' }}>System performance</span>
                <div style={{ display: 'flex', gap: '4px' }}>
                  {(['7D', '30D', '90D'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setActiveTimeframe(t)}
                      style={{
                        fontSize: '0.65rem',
                        fontWeight: 700,
                        padding: '2px 7px',
                        borderRadius: '4px',
                        border: 'none',
                        backgroundColor: activeTimeframe === t ? '#ecfdf5' : 'transparent',
                        color: activeTimeframe === t ? '#16a34a' : '#94a3b8',
                        cursor: 'pointer'
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* SVG Line Graph with Y and X Axes */}
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '65px', fontSize: '0.58rem', color: '#94a3b8', fontFamily: 'var(--font-sans, sans-serif)' }}>
                  <span>100%</span>
                  <span>75%</span>
                  <span>50%</span>
                  <span>25%</span>
                  <span>0%</span>
                </div>

                <div style={{ flex: 1, position: 'relative', height: '70px' }}>
                  <svg width="100%" height="70" viewBox="0 0 260 70" preserveAspectRatio="none" style={{ display: 'block' }}>
                    <defs>
                      <linearGradient id="perfGradArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22c55e" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#22c55e" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Horizontal Grid lines */}
                    <line x1="0" y1="5" x2="260" y2="5" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="2 2" />
                    <line x1="0" y1="20" x2="260" y2="20" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="2 2" />
                    <line x1="0" y1="36" x2="260" y2="36" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="2 2" />
                    <line x1="0" y1="52" x2="260" y2="52" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="2 2" />

                    {/* Gradient Shaded Area under Curve */}
                    <path
                      d="M 0,60 C 35,58 60,50 90,44 C 130,36 150,22 190,32 C 225,40 240,18 260,14 L 260,70 L 0,70 Z"
                      fill="url(#perfGradArea)"
                    />

                    {/* Rising Green Spline Line */}
                    <path
                      d="M 0,60 C 35,58 60,50 90,44 C 130,36 150,22 190,32 C 225,40 240,18 260,14"
                      fill="none"
                      stroke="#16a34a"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Guaranteed 1:1 round end indicator dot (unaffected by SVG non-uniform aspect stretch) */}
                  <div
                    style={{
                      position: 'absolute',
                      right: 0,
                      top: '14px',
                      transform: 'translate(50%, -50%)',
                      width: '10px',
                      height: '10px',
                      minWidth: '10px',
                      minHeight: '10px',
                      borderRadius: '50%',
                      backgroundColor: '#16a34a',
                      boxShadow: '0 0 0 4px rgba(22, 163, 74, 0.25)',
                      pointerEvents: 'none'
                    }}
                  />
                </div>
              </div>

              {/* X-Axis Dates */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingLeft: '28px',
                  marginTop: '4px',
                  fontSize: '0.58rem',
                  color: '#94a3b8',
                  fontFamily: 'var(--font-sans, sans-serif)'
                }}
              >
                <span>Apr 21</span>
                <span>Apr 22</span>
                <span>Apr 23</span>
                <span>Apr 24</span>
                <span>Apr 25</span>
                <span>Apr 26</span>
                <span>Apr 27</span>
              </div>
            </div>

            {/* Recent Activity Mini List */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#001238' }}>Recent activity</span>
                <span style={{ fontSize: '0.65rem', fontWeight: 700, color: '#16a34a', display: 'flex', alignItems: 'center', gap: '2px' }}>
                  View all →
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.68rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle2 size={13} color="#16a34a" />
                    <div>
                      <span style={{ fontWeight: 600, color: '#0f172a' }}>New deployment completed</span>
                      <span style={{ color: '#94a3b8', marginLeft: '6px', fontSize: '0.62rem' }}>frontend-service • 2m ago</span>
                    </div>
                  </div>
                  <span style={{ backgroundColor: '#ecfdf5', color: '#16a34a', padding: '1px 6px', borderRadius: '4px', fontSize: '0.6rem', fontWeight: 700 }}>
                    Success
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.68rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <ShieldCheck size={13} color="#16a34a" />
                    <div>
                      <span style={{ fontWeight: 600, color: '#0f172a' }}>API request processed</span>
                      <span style={{ color: '#94a3b8', marginLeft: '6px', fontSize: '0.62rem' }}>/api/v1/health • 5m ago</span>
                    </div>
                  </div>
                  <span style={{ backgroundColor: '#ecfdf5', color: '#16a34a', padding: '1px 6px', borderRadius: '4px', fontSize: '0.6rem', fontWeight: 700 }}>
                    Success
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.68rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Database size={13} color="#60a5fa" />
                    <div>
                      <span style={{ fontWeight: 600, color: '#0f172a' }}>Database backup completed</span>
                      <span style={{ color: '#94a3b8', marginLeft: '6px', fontSize: '0.62rem' }}>production-db • 12m ago</span>
                    </div>
                  </div>
                  <span style={{ backgroundColor: '#f1f5f9', color: '#475569', padding: '1px 6px', borderRadius: '4px', fontSize: '0.6rem', fontWeight: 700 }}>
                    Completed
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BACK LAYER: DARK SYSTEM-ARCHITECTURE VISUALIZATION */}
      <div className="cap-arch-panel">
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          {/* Connecting Vertical SVG Spine */}
          <svg
            style={{
              position: 'absolute',
              left: '17px',
              top: '20px',
              bottom: '20px',
              width: '2px',
              height: 'calc(100% - 40px)',
              overflow: 'visible',
              zIndex: 0
            }}
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="100%"
              stroke="#16a34a"
              strokeWidth="1.5"
              className="cap-flow-spine"
              strokeOpacity="0.75"
            />
          </svg>

          {archNodes.map((node) => (
            <div
              key={node.step}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                position: 'relative',
                zIndex: 1
              }}
            >
              {/* Step Number Badge */}
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  backgroundColor: '#0c1d36',
                  border: '1.5px solid #16a34a',
                  color: '#4ade80',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 0 10px rgba(22, 163, 74, 0.25)'
                }}
              >
                {node.step}
              </div>

              {/* Architecture Node Card */}
              <div
                style={{
                  flex: 1,
                  backgroundColor: 'rgba(15, 29, 53, 0.88)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '12px',
                  padding: '0.65rem 0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backdropFilter: 'blur(8px)',
                  transition: 'all 0.25s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    {node.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        color: '#ffffff',
                        fontWeight: 700,
                        fontSize: '0.875rem',
                        lineHeight: 1.2
                      }}
                    >
                      {node.title}
                    </div>
                    <div
                      style={{
                        color: '#94a3b8',
                        fontSize: '0.72rem',
                        fontFamily: 'var(--font-sans, sans-serif)',
                        marginTop: '2px'
                      }}
                    >
                      {node.tech}
                    </div>
                  </div>
                </div>

                {/* Live Green Indicator Dot */}
                <span className="cap-green-live-dot" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Connecting Emerald Circuit Line from Node 05 to Security Badge */}
      <svg
        style={{
          position: 'absolute',
          right: '45px',
          bottom: '34px',
          width: '180px',
          height: '44px',
          pointerEvents: 'none',
          zIndex: 2,
          overflow: 'visible'
        }}
      >
        <path
          d="M 120,-8 L 120,26 Q 120,34 112,34 L 30,34"
          fill="none"
          stroke="#16a34a"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity="0.8"
        />
        <circle cx="120" cy="-8" r="3" fill="#16a34a" />
      </svg>

      {/* FLOATING BOTTOM SECURITY BADGE (Secure • Scalable • future-ready) */}
      <div
        className="floating-security-badge"
        style={{
          position: 'absolute',
          right: '18px',
          bottom: '4px',
          zIndex: 4,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(12px)',
          border: '1px solid #d1fae5',
          borderRadius: '9999px',
          padding: '0.55rem 1.25rem',
          boxShadow: '0 12px 28px rgba(0, 18, 56, 0.12)'
        }}
      >
        <ShieldCheck size={16} color="#16a34a" />
        <span
          style={{
            fontSize: '0.78rem',
            fontWeight: 700,
            color: '#001238',
            letterSpacing: '0.02em'
          }}
        >
          Secure &nbsp;•&nbsp; Scalable &nbsp;•&nbsp; future-ready
        </span>
      </div>
    </div>
  );
};
