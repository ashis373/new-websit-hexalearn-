import React, { useState } from 'react';
import { 
  GraduationCap, 
  Code2, 
  Palette, 
  TrendingUp, 
  ShieldCheck, 
  ArrowRight, 
  Check, 
  Sparkles,
  Layers,
  ChevronRight,
  Workflow
} from 'lucide-react';
import { DEPARTMENTS } from '../../../data/content';
import { CapabilityFlowGraphic } from '../../ui/CapabilityFlowGraphic';
import { ContentMode, HOMEPAGE_CONTENT_MODES } from '../../../data/homepageContent';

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
      default: return <Sparkles size={size} color={color} />;
    }
  };

  const activeDept = DEPARTMENTS[activeDeptIndex];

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
          <h2 className="section-title">
            {capContent.title}
          </h2>
          <p className="section-description">
            {capContent.description}
          </p>
        </div>

        {/* Signature Connected Enterprise Vector Architecture */}
        <CapabilityFlowGraphic
          activeDepartmentIndex={activeDeptIndex}
          onSelectDepartment={(idx) => setActiveDeptIndex(idx)}
          accentColor={activeDept.accentColor}
        />

        {/* Five Capability Interactive Navigation Nodes - Responsive Grid Architecture */}
        <div className="capability-tabs-container" style={{ width: '100%', marginBottom: '2rem' }}>
          <div className="capability-tabs" role="tablist" aria-label="HexaLearn Integrated Capabilities">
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
                    padding: '0.85rem 0.9rem',
                    backgroundColor: isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.75)',
                    border: isSelected ? `2px solid ${dept.accentColor}` : '1.5px solid var(--border-light)',
                    borderRadius: 'var(--radius-lg)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    cursor: 'pointer',
                    boxShadow: isSelected ? '0 4px 16px rgba(0, 69, 147, 0.12)' : 'none',
                    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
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
                    width: '34px',
                    height: '34px',
                    borderRadius: '8px',
                    backgroundColor: isSelected ? `${dept.accentColor}25` : `${dept.accentColor}14`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    transition: 'all 0.2s ease'
                  }}>
                    {getIcon(dept.icon, isSelected ? dept.accentColor : 'var(--brand-navy-900)', 17)}
                  </div>
                  <div style={{ minWidth: 0, flex: 1, overflow: 'hidden' }}>
                    <div style={{ fontSize: '0.65rem', fontWeight: 800, color: isSelected ? dept.accentColor : 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', lineHeight: 1.2 }}>
                      0{idx + 1}
                    </div>
                    <div 
                      title={dept.name}
                      style={{ 
                        fontSize: '0.85rem', 
                        fontWeight: 700, 
                        color: isSelected ? 'var(--brand-blue-600)' : 'var(--brand-navy-950)', 
                        lineHeight: 1.25,
                        whiteSpace: 'normal',
                        wordBreak: 'break-word',
                        marginTop: '2px'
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
          className="card capability-featured-card"
          style={{
            backgroundColor: '#ffffff',
            border: '1.5px solid var(--border-light)',
            borderRadius: 'var(--radius-xl)',
            padding: 'clamp(1.25rem, 3.5vw, 2.75rem)',
            boxShadow: 'var(--shadow-lg)',
            marginBottom: '2.25rem',
            position: 'relative',
            overflow: 'hidden',
            width: '100%',
            boxSizing: 'border-box'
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

          <div className="capability-featured-grid">
            {/* Department Detail & Narrative */}
            <div className="capability-detail-column">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem', flexWrap: 'wrap' }}>
                <span style={{
                  padding: '0.25rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: `${activeDept.accentColor}15`,
                  color: activeDept.accentColor,
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase'
                }}>
                  {activeDept.badge}
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  Practice Area 0{activeDeptIndex + 1}
                </span>
              </div>

              <h3 style={{ fontSize: 'clamp(1.45rem, 2.5vw, 2.15rem)', color: 'var(--brand-navy-950)', marginBottom: '0.65rem', lineHeight: 1.2, fontWeight: 800 }}>
                {activeDept.name}
              </h3>

              <div style={{ fontSize: '0.98rem', fontWeight: 600, color: 'var(--brand-blue-600)', marginBottom: '1rem', lineHeight: 1.4 }}>
                {activeDept.tagline}
              </div>

              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                {activeDept.description}
              </p>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.85rem' }} className="capability-actions-wrap">
                <button
                  onClick={() => onOpenConsultation?.(activeDept.name)}
                  className="btn btn-primary"
                  style={{ padding: '0.75rem 1.65rem', fontSize: '0.925rem' }}
                >
                  <span>Consult {activeDept.shortName || activeDept.name}</span>
                  <ArrowRight size={16} />
                </button>

                {/* Primary Route Link for Practice */}
                <a
                  href={`/services/${activeDept.id === 'software' ? 'software-engineering' : activeDept.id === 'multimedia' ? 'multimedia-creative' : activeDept.id === 'marketing' ? 'digital-marketing' : activeDept.id === 'qa' ? 'qa-engineering' : 'elearning'}`}
                  onClick={(e) => {
                    e.preventDefault();
                    const route = `/services/${activeDept.id === 'software' ? 'software-engineering' : activeDept.id === 'multimedia' ? 'multimedia-creative' : activeDept.id === 'marketing' ? 'digital-marketing' : activeDept.id === 'qa' ? 'qa-engineering' : 'elearning'}`;
                    onNavigate?.(route);
                  }}
                  className="btn btn-secondary"
                  style={{ padding: '0.75rem 1.45rem', fontSize: '0.925rem', textDecoration: 'none' }}
                >
                  <span>Explore Practice</span>
                </a>
              </div>

              {/* Contextual eLearning Demo Discovery Callout */}
              {activeDept.id === 'elearning' && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.65rem 0.95rem',
                    backgroundColor: 'rgba(73, 164, 41, 0.08)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid rgba(73, 164, 41, 0.25)',
                    marginTop: '0.5rem'
                  }}
                >
                  <Sparkles size={15} color="var(--brand-primary, #49A429)" style={{ flexShrink: 0 }} />
                  <div style={{ fontSize: '0.825rem', color: 'var(--brand-navy-950)', lineHeight: 1.4 }}>
                    <span>Want to see actual courseware? </span>
                    <a
                      href="/elearning/demos"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate?.('/elearning/demos');
                      }}
                      style={{
                        fontWeight: 800,
                        color: 'var(--brand-primary, #49A429)',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.2rem'
                      }}
                    >
                      <span>Experience our learning work (30+ demos)</span>
                      <ArrowRight size={12} />
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Key Deliverables & Engineering Rigor */}
            <div className="capability-deliverables-box" style={{
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: 'var(--radius-lg)',
              padding: 'clamp(1.25rem, 2.5vw, 1.85rem)',
              border: '1px solid var(--border-light)'
            }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--brand-blue-600)', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '0.06em' }}>
                Core Enterprise Capabilities
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {activeDept.highlights.map((highlight, i) => (
                  <div 
                    key={i} 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.75rem',
                      padding: '0.7rem 0.9rem',
                      backgroundColor: '#ffffff',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-light)',
                      boxShadow: 'var(--shadow-sm)'
                    }}
                  >
                    <div style={{ width: '22px', height: '22px', borderRadius: '50%', backgroundColor: `${activeDept.accentColor}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Check size={13} color={activeDept.accentColor} />
                    </div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--brand-navy-950)', lineHeight: 1.35 }}>
                      {highlight}
                    </span>
                  </div>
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
            <Sparkles size={18} color="var(--brand-blue-600)" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--brand-navy-950)', lineHeight: 1.45 }}>
              Eliminate vendor management overhead: We assign a single delivery lead, dedicated scrum teams, and unified ISO compliance across all capabilities.
            </span>
          </div>
          <a
            href="#integrated-solutions"
            style={{
              fontSize: '0.85rem',
              fontWeight: 700,
              color: 'var(--brand-blue-600)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              whiteSpace: 'nowrap'
            }}
          >
            <span>See Combined Solutions</span>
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
          alignItems: center;
        }

        /* Tablet (768px - 1024px): 3-column / 2-column balanced intermediate grid */
        @media (max-width: 1024px) and (min-width: 641px) {
          .capability-tabs {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 0.75rem;
          }
          .capability-tab-fifth {
            grid-column: span 2;
          }
          .capability-featured-grid {
            grid-template-columns: 1fr;
            gap: 1.75rem;
          }
        }

        /* Mobile (<= 640px): Dedicated 2-Column Responsive Selector with 5th Item Spanning */
        @media (max-width: 640px) {
          .capability-tabs {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.65rem;
          }
          .capability-tab-fifth {
            grid-column: 1 / -1; /* Spans full width of the 2-column selector with perfect balance */
          }
          .capability-tab-btn {
            padding: 0.75rem 0.7rem !important;
            min-height: 54px !important;
          }
          .capability-featured-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          .capability-banner {
            flex-direction: column;
            align-items: flex-start !important;
            padding: 1.15rem !important;
          }
          .capability-actions-wrap .btn {
            width: 100%;
          }
        }

        @media (max-width: 360px) {
          .capability-tabs {
            grid-template-columns: 1fr;
          }
          .capability-tab-fifth {
            grid-column: auto;
          }
        }
      `}</style>
    </section>
  );
};
