import React, { useState } from 'react';
import {
  GraduationCap,
  Code2,
  Palette,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  Check,
  PlayCircle,
  Layers,
  ChevronRight,
  Workflow
} from 'lucide-react';
import { DEPARTMENTS } from '../../../data/content';
import { PracticeCapabilityGraphic } from '../../ui/PracticeCapabilityGraphic';
import { ContentMode, HOMEPAGE_CONTENT_MODES } from '../../../data/homepageContent';
import { getAppUrl } from '../../../services/urlHelper';

interface DepartmentRouteConfig {
  practiceRoute: string;
  demoRoute: string;
  demoQuestion: string;
  demoAction: string;
  themeColor: string;
  themeBg: string;
  themeBorder: string;
}

const DEPARTMENT_ROUTE_CONFIGS: Record<string, DepartmentRouteConfig> = {
  elearning: {
    practiceRoute: '/services/elearning',
    demoRoute: '/elearning/demos',
    demoQuestion: 'Want to see actual courseware?',
    demoAction: 'Experience our learning work (30+ demos)',
    themeColor: 'var(--brand-primary, #49A429)',
    themeBg: 'rgba(73, 164, 41, 0.08)',
    themeBorder: 'rgba(73, 164, 41, 0.25)'
  },
  software: {
    practiceRoute: '/services/software-engineering',
    demoRoute: '/software/demos',
    demoQuestion: 'Want to see live software architecture?',
    demoAction: 'Experience our engineering work (15+ demos)',
    themeColor: '#004593',
    themeBg: 'rgba(0, 69, 147, 0.08)',
    themeBorder: 'rgba(0, 69, 147, 0.25)'
  },
  multimedia: {
    practiceRoute: '/services/multimedia-creative',
    demoRoute: '/multimedia/demos',
    demoQuestion: 'Want to see interactive creative media?',
    demoAction: 'Experience our 3D & multimedia demos (25+ demos)',
    themeColor: '#00d2d4',
    themeBg: 'rgba(0, 210, 212, 0.08)',
    themeBorder: 'rgba(0, 210, 212, 0.25)'
  },
  'digital-marketing': {
    practiceRoute: '/services/digital-marketing',
    demoRoute: '/digital-marketing/demos',
    demoQuestion: 'Want to see growth campaign playbooks?',
    demoAction: 'Experience our digital growth demos',
    themeColor: 'var(--brand-primary, #49A429)',
    themeBg: 'rgba(73, 164, 41, 0.08)',
    themeBorder: 'rgba(73, 164, 41, 0.25)'
  },
  'qa-testing': {
    practiceRoute: '/services/qa-quality-engineering',
    demoRoute: '/qa/demos',
    demoQuestion: 'Want to see automated testing frameworks?',
    demoAction: 'Experience our QA & testing demos',
    themeColor: '#10b981',
    themeBg: 'rgba(16, 185, 129, 0.08)',
    themeBorder: 'rgba(16, 185, 129, 0.25)'
  }
};

const getDeptConfig = (deptId: string): DepartmentRouteConfig => {
  if (deptId === 'software') return DEPARTMENT_ROUTE_CONFIGS.software;
  if (deptId === 'multimedia') return DEPARTMENT_ROUTE_CONFIGS.multimedia;
  if (deptId === 'digital-marketing' || deptId === 'marketing' || deptId === 'digital-growth') return DEPARTMENT_ROUTE_CONFIGS['digital-marketing'];
  if (deptId === 'qa-testing' || deptId === 'qa') return DEPARTMENT_ROUTE_CONFIGS['qa-testing'];
  return DEPARTMENT_ROUTE_CONFIGS.elearning;
};

interface CapabilityEcosystemProps {
  onOpenConsultation?: (dept: string) => void;
  onExploreDepartment?: (deptId: string) => void;
  onNavigate?: (route: string) => void;
  contentMode?: ContentMode;
}

export const CapabilityEcosystem: React.FC<CapabilityEcosystemProps> = ({
  onOpenConsultation,
  onExploreDepartment,
  onNavigate,
  contentMode = 'balanced'
}) => {
  const [activeDeptIndex, setActiveDeptIndex] = useState(0);
  const capContent = HOMEPAGE_CONTENT_MODES[contentMode].capability;

  const getIcon = (iconName: string, color: string, size = 26) => {
    switch (iconName) {
      case 'GraduationCap': return <GraduationCap size={size} color={color} />;
      case 'Code2': return <Code2 size={size} color={color} />;
      case 'Palette': return <Palette size={size} color={color} />;
      case 'TrendingUp': return <TrendingUp size={size} color={color} />;
      case 'ShieldCheck': return <ShieldCheck size={size} color={color} />;
      default: return <Layers size={size} color={color} />;
    }
  };

  const activeDept = DEPARTMENTS[activeDeptIndex];
  const deptConfig = getDeptConfig(activeDept.id);

  return (
    <section id="capability-ecosystem" className="section section-subtle" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Subtle Ambient Depth Glow */}
      <div
        className="ambient-glow-1"
        style={{
          position: 'absolute',
          top: '-10%',
          left: '15%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--brand-accent) 0%, transparent 65%)',
          opacity: 0.1,
          filter: 'blur(90px)',
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      />

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill">
            <Workflow size={14} color="var(--brand-blue-600)" />
            <span>{capContent.badge}</span>
          </div>
          <h2 className="section-title" style={{ whiteSpace: 'pre-line' }}>
            {capContent.title}
          </h2>
          <p className="section-description">
            {capContent.description}
          </p>
        </div>

        {/* Five Capability Interactive Navigation Nodes - Responsive Grid Architecture */}
        <div className="capability-tabs-container" style={{ width: '100%', marginBottom: '2rem' }}>
          <div className="capability-tabs" role="tablist" aria-label="HexaLearn integrated capabilities">
            {DEPARTMENTS.map((dept, idx) => {
              const isSelected = activeDeptIndex === idx;
              const displayName = dept.shortName || dept.name;
              const isFifthItem = idx === 4;
              return (
                <button
                  key={dept.id}
                  id={`capability-tab-${dept.id}`}
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`capability-panel-${dept.id}`}
                  tabIndex={0}
                  onClick={() => setActiveDeptIndex(idx)}
                  className={`capability-tab-btn ${isSelected ? 'active' : ''} ${isFifthItem ? 'capability-tab-fifth' : ''}`}
                  style={{
                    padding: '0.85rem 1rem',
                    backgroundColor: isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.75)',
                    border: isSelected ? `2px solid ${dept.accentColor}` : '1.5px solid var(--border-light)',
                    borderRadius: 'var(--radius-lg)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    cursor: 'pointer',
                    boxShadow: isSelected ? '0 4px 12px rgba(0, 69, 147, 0.08)' : 'none',
                    transform: 'none',
                    transition: 'border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease',
                    textAlign: 'left',
                    backdropFilter: 'blur(8px)',
                    minHeight: '58px',
                    minWidth: 0,
                    width: '100%',
                    boxSizing: 'border-box',
                    position: 'relative'
                  }}
                >
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    backgroundColor: isSelected ? `${dept.accentColor}20` : 'rgba(0, 23, 56, 0.05)',
                    border: `1px solid ${isSelected ? dept.accentColor : 'transparent'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    transition: 'all 0.2s ease'
                  }}>
                    {getIcon(dept.icon, isSelected ? dept.accentColor : 'var(--brand-navy-900)', 18)}
                  </div>
                  <div style={{ minWidth: 0, flex: 1, overflow: 'hidden' }}>
                    <div
                      title={displayName}
                      style={{
                        fontSize: '0.88rem',
                        fontWeight: 700,
                        color: isSelected ? 'var(--brand-blue-600)' : 'var(--brand-navy-950)',
                        lineHeight: 1.25,
                        whiteSpace: 'normal',
                        wordBreak: 'break-word'
                      }}
                    >
                      {displayName}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Dynamic Capability Architecture Showcase */}
        <div
          id={`capability-panel-${activeDept.id}`}
          role="tabpanel"
          aria-labelledby={`capability-tab-${activeDept.id}`}
          className="capability-featured-card"
          style={{
            backgroundColor: '#ffffff',
            border: '1.5px solid var(--border-light)',
            borderRadius: 'var(--radius-xl)',
            padding: 'clamp(1.5rem, 3.5vw, 2.75rem)',
            boxShadow: '0 10px 30px rgba(0, 18, 56, 0.08)',
            marginBottom: '2.25rem',
            position: 'relative',
            overflow: 'hidden',
            width: '100%',
            minHeight: '440px',
            boxSizing: 'border-box',
            transform: 'none',
            transition: 'none'
          }}
        >
          {/* Top Accent Strip */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: `linear-gradient(to right, ${activeDept.accentColor}, var(--brand-blue-600))`
          }} />

          <div key={activeDept.id} className="capability-featured-grid capability-panel-animate">
            {/* Department Detail & Narrative */}
            <div className="capability-detail-column" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', textAlign: 'left' }}>
              <div style={{ textAlign: 'left' }}>
                <div style={{ marginBottom: '0.65rem' }}>
                  <span style={{
                    display: 'inline-block',
                    color: 'var(--brand-accent, #49A429)',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    lineHeight: 1.2
                  }}>
                    {activeDept.badge}
                  </span>
                </div>

                <h3 style={{
                  fontSize: 'clamp(1.45rem, 2.5vw, 2rem)',
                  color: 'var(--brand-navy-950)',
                  margin: '0 0 0.5rem 0',
                  lineHeight: 1.2,
                  fontWeight: 800,
                  textAlign: 'left'
                }}>
                  {activeDept.name}
                </h3>

                <div style={{
                  fontSize: '0.98rem',
                  fontWeight: 600,
                  color: 'var(--brand-accent, #49A429)',
                  margin: '0 0 0.85rem 0',
                  lineHeight: 1.4,
                  textAlign: 'left'
                }}>
                  {activeDept.tagline}
                </div>

                <p style={{
                  fontSize: '0.95rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                  margin: '0 0 1.25rem 0',
                  textAlign: 'left'
                }}>
                  {activeDept.description}
                </p>

                {/* Structured Practice Outcomes & Delivery Capabilities */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '0.75rem',
                  marginBottom: '1.5rem',
                  padding: '1rem',
                  backgroundColor: 'var(--bg-secondary, #f8fafc)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light, #e2e8f0)'
                }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.35rem' }}>Key delivery focus</div>
                    <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--brand-navy-950)', lineHeight: 1.35 }}>
                      {activeDept.id === 'elearning' ? 'Cognitive pedagogy & interactive courseware' :
                        activeDept.id === 'software' ? 'Cloud web apps & API integration pipelines' :
                          activeDept.id === 'multimedia' ? '3D machinery simulation & visual UX systems' :
                            activeDept.id === 'marketing' || activeDept.id === 'digital-marketing' ? 'Technical SEO & generative engine visibility' :
                              'Automated test harnesses & accessibility audits'}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.35rem' }}>Industry standards</div>
                    <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--brand-navy-950)', lineHeight: 1.35 }}>
                      {activeDept.id === 'elearning' ? 'SCORM 1.2/2004 · xAPI · cmi5 · WCAG, ADA, and 508 compliance' :
                        activeDept.id === 'software' ? 'React · TypeScript · Node.js · SAML & OAuth 2.0 · AWS' :
                          activeDept.id === 'multimedia' ? 'Figma · WebGL · 3D Blender · 4K Motion Graphics' :
                            activeDept.id === 'marketing' || activeDept.id === 'digital-marketing' ? 'Schema Graphs · GEO · Multi-Touch Analytics' :
                              'WCAG, ADA, and 508 compliance · VPAT 2.5 · CI/CD Test Harness'}
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ textAlign: 'left' }}>
                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.85rem', justifyContent: 'flex-start' }} className="capability-actions-wrap">
                  <button
                    onClick={() => onOpenConsultation?.(activeDept.name)}
                    className="btn btn-primary"
                    style={{ padding: '0.75rem 1.65rem', fontSize: '0.925rem' }}
                  >
                    <span>
                      {activeDept.id === 'elearning' ? 'Consult eLearning & LXD' :
                        activeDept.id === 'software' ? 'Consult software engineering' :
                          activeDept.id === 'multimedia' ? 'Consult multimedia' :
                            activeDept.id === 'marketing' || activeDept.id === 'digital-marketing' ? 'Consult digital growth' :
                              'Consult quality assurance'}
                    </span>
                    <ArrowRight size={16} />
                  </button>

                  {/* Primary Route Link for Practice */}
                  <a
                    href={getAppUrl(deptConfig.practiceRoute)}
                    onClick={(e) => {
                      e.preventDefault();
                      if (onNavigate) {
                        onNavigate(deptConfig.practiceRoute);
                      } else {
                        window.location.href = getAppUrl(deptConfig.practiceRoute);
                      }
                    }}
                    className="btn btn-secondary"
                    style={{ padding: '0.75rem 1.45rem', fontSize: '0.925rem', textDecoration: 'none' }}
                  >
                    <span>Explore practice</span>
                  </a>
                </div>

                {/* Contextual Practice Demo Discovery Callout for All 5 Tabs */}
                <div
                  className="capability-demo-banner"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.65rem 0.95rem',
                    backgroundColor: deptConfig.themeBg,
                    borderRadius: 'var(--radius-md)',
                    border: `1px solid ${deptConfig.themeBorder}`,
                    marginTop: '0.5rem',
                    minHeight: '42px',
                    visibility: 'visible',
                    transition: 'all 0.25s ease'
                  }}
                >
                  <PlayCircle size={15} color={deptConfig.themeColor} style={{ flexShrink: 0 }} />
                  <div style={{ fontSize: '0.825rem', color: 'var(--brand-navy-950)', lineHeight: 1.4 }}>
                    <span>{deptConfig.demoQuestion} </span>
                    <a
                      href={getAppUrl(deptConfig.demoRoute)}
                      onClick={(e) => {
                        e.preventDefault();
                        if (onNavigate) {
                          onNavigate(deptConfig.demoRoute);
                        } else {
                          window.location.href = getAppUrl(deptConfig.demoRoute);
                        }
                      }}
                      style={{
                        fontWeight: 800,
                        color: deptConfig.themeColor,
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.2rem'
                      }}
                    >
                      <span>{deptConfig.demoAction}</span>
                      <ArrowRight size={12} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Animated Dynamic Capability Vector Engine */}
            <div className="capability-deliverables-box" style={{
              backgroundColor: 'var(--brand-navy-950, #000c22)',
              borderRadius: 'var(--radius-lg)',
              padding: 'clamp(1rem, 2vw, 1.5rem)',
              border: '1px solid rgba(0, 210, 212, 0.25)',
              boxShadow: '0 10px 30px rgba(0, 10, 30, 0.4)',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Top Graphic Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '0.5rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Engineered practice architecture</div>
              </div>

              {/* Bespoke Interactive SVG Graphic for this Department */}
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '220px' }}>
                <PracticeCapabilityGraphic
                  departmentId={activeDept.id}
                  accentColor={activeDept.accentColor}
                />
              </div>

              {/* Compact Capability Micro-Badges */}
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.4rem',
                marginTop: '0.75rem',
                paddingTop: '0.75rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)'
              }}>
                {activeDept.highlights.slice(0, 4).map((highlight, i) => (
                  <span
                    key={i}
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      color: 'rgba(255, 255, 255, 0.85)',
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      padding: '0.25rem 0.55rem',
                      borderRadius: '4px',
                      lineHeight: 1.2
                    }}
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Cohesive Cross-Functional Value Banner */}
        <div
          className="capability-banner"
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.15rem 1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            width: '100%',
            boxSizing: 'border-box'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, minWidth: '240px' }}>
            <ShieldCheck size={18} color="var(--brand-blue-600)" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--brand-navy-950)', lineHeight: 1.45 }}>
              Eliminate partner management overheads: We assign a single delivery lead, dedicated scrum teams, and unified ISO compliance across all capabilities.
            </span>
          </div>
          <a
            href="/our-expertise"
            onClick={(e) => {
              e.preventDefault();
              if (onNavigate) {
                onNavigate('/our-expertise');
              } else {
                const el = document.getElementById('how-we-work');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            style={{
              fontSize: '0.85rem',
              fontWeight: 700,
              color: 'var(--brand-blue-600)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              whiteSpace: 'nowrap',
              textDecoration: 'none'
            }}
          >
            <span>See combined solutions</span>
            <ArrowRight size={15} />
          </a>
        </div>
      </div>

      <style>{`
        /* Desktop: 5-column balanced equal-width grid within container */
        .capability-tabs {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 0.75rem;
          width: 100%;
          box-sizing: border-box;
        }

        .capability-featured-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: clamp(1.5rem, 3vw, 3rem);
          align-items: stretch;
        }

        .capability-panel-animate {
          animation: capabilitySmoothFade 0.22s ease-out forwards;
          will-change: opacity;
        }

        @keyframes capabilitySmoothFade {
          0% {
            opacity: 0.25;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes dashStreamAnim {
          from {
            stroke-dashoffset: 24;
          }
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes pulseGlowAnim {
          0%, 100% {
            opacity: 0.95;
            filter: drop-shadow(0 0 2px currentColor);
          }
          50% {
            opacity: 0.45;
            filter: drop-shadow(0 0 7px currentColor);
          }
        }

        @keyframes radarSweepAnim {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pingRippleAnim {
          0% {
            r: 8px;
            opacity: 0.9;
          }
          100% {
            r: 26px;
            opacity: 0;
          }
        }

        @keyframes isoFloatAnim {
          0%, 100% {
            transform: translate(230px, 130px);
          }
          50% {
            transform: translate(230px, 122px);
          }
        }

        .anim-dash-stream {
          animation: dashStreamAnim 2.8s linear infinite;
        }

        .pulse-glow-node {
          animation: pulseGlowAnim 2.4s ease-in-out infinite;
        }

        .anim-radar-sweep {
          transform-origin: 0px 0px;
          animation: radarSweepAnim 4.5s linear infinite;
        }

        .anim-ping-ripple {
          animation: pingRippleAnim 2.2s cubic-bezier(0, 0.2, 0.8, 1) infinite;
        }

        .anim-iso-float {
          animation: isoFloatAnim 4.5s ease-in-out infinite;
        }

        /* Tablet (768px - 1024px): Responsive grid where all tabs maintain consistent proportions */
        @media (max-width: 1024px) and (min-width: 641px) {
          .capability-tabs {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 0.75rem;
          }
          .capability-tab-fifth {
            grid-column: span 1;
          }
          .capability-featured-grid {
            grid-template-columns: 1fr;
            gap: 1.75rem;
          }
        }

        /* Mobile (<= 640px): 2-column grid where all 5 tabs maintain equal cell width */
        @media (max-width: 640px) {
          .capability-tabs {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.5rem;
          }
          .capability-tab-fifth {
            grid-column: span 1; /* Same equal column width as all other 4 tabs */
          }
          .capability-tab-btn {
            padding: 0.65rem 0.65rem !important;
            min-height: 48px !important;
            border-radius: var(--radius-md) !important;
          }
          .capability-featured-card {
            padding: 1.25rem 1rem !important;
            border-radius: var(--radius-lg) !important;
            min-height: auto !important;
          }
          .capability-featured-grid {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .capability-banner {
            flex-direction: column;
            align-items: center !important;
            text-align: center !important;
            padding: 1rem !important;
            gap: 0.75rem !important;
          }
          .capability-banner div:first-child {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
          }
          .capability-actions-wrap {
            display: flex !important;
            flex-direction: row !important;
            flex-wrap: wrap !important;
            gap: 0.5rem !important;
            justifyContent: center !important;
          }
          .capability-actions-wrap .btn {
            width: auto !important;
            max-width: fit-content !important;
            padding: 0.55rem 1rem !important;
            font-size: 0.82rem !important;
            min-height: 38px !important;
            border-radius: var(--radius-full) !important;
          }
          .capability-demo-banner {
            flex-wrap: wrap !important;
            padding: 0.6rem 0.75rem !important;
            gap: 0.35rem !important;
            margin-top: 0.75rem !important;
          }
        }

        @media (max-width: 360px) {
          .capability-tabs {
            grid-template-columns: 1fr;
          }
          .capability-tab-fifth {
            grid-column: span 1;
          }
        }
      `}</style>
    </section>
  );
};
