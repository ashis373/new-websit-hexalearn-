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

interface CapabilityEcosystemProps {
  onOpenConsultation?: (dept: string) => void;
  onExploreDepartment?: (deptId: string) => void;
}

export const CapabilityEcosystem: React.FC<CapabilityEcosystemProps> = ({ 
  onOpenConsultation,
  onExploreDepartment 
}) => {
  const [activeDeptIndex, setActiveDeptIndex] = useState(0);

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
      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill">
            <Workflow size={14} color="var(--brand-blue-600)" />
            <span>Integrated Delivery Model</span>
          </div>
          <h2 className="section-title">
            Five complementary capabilities. Zero multi-vendor friction.
          </h2>
          <p className="section-description">
            Modern enterprise initiatives rarely fit into a single vendor silo. When you partner with HexaLearn, learning designers, software architects, 3D animators, and ISO QA testers collaborate as one synchronized project squad.
          </p>
        </div>

        {/* Signature Connected Enterprise Vector Architecture */}
        <CapabilityFlowGraphic
          activeDepartmentIndex={activeDeptIndex}
          onSelectDepartment={(idx) => setActiveDeptIndex(idx)}
          accentColor={activeDept.accentColor}
        />

        {/* Five Capability Interactive Navigation Nodes */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '1rem',
          marginBottom: '2rem'
        }} className="capability-tabs">
          {DEPARTMENTS.map((dept, idx) => {
            const isSelected = activeDeptIndex === idx;
            return (
              <button
                key={dept.id}
                onClick={() => setActiveDeptIndex(idx)}
                style={{
                  padding: '1.25rem 1rem',
                  backgroundColor: isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.65)',
                  border: isSelected ? `2px solid ${dept.accentColor}` : '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  cursor: 'pointer',
                  boxShadow: isSelected ? 'var(--shadow-md)' : 'none',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  textAlign: 'left',
                  backdropFilter: 'blur(8px)'
                }}
              >
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  backgroundColor: `${dept.accentColor}18`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {getIcon(dept.icon, dept.accentColor, 20)}
                </div>
                <div>
                  <div style={{ fontSize: '0.725rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    0{idx + 1}
                  </div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 700, color: isSelected ? 'var(--brand-blue-600)' : 'var(--brand-navy-950)' }}>
                    {dept.name}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Featured Dynamic Capability Architecture Showcase */}
        <div 
          className="card"
          style={{
            backgroundColor: '#ffffff',
            border: '1.5px solid var(--border-light)',
            borderRadius: 'var(--radius-xl)',
            padding: 'clamp(2rem, 4vw, 3.5rem)',
            boxShadow: 'var(--shadow-lg)',
            marginBottom: '2.5rem',
            position: 'relative',
            overflow: 'hidden'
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

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 0.85fr',
            gap: '3rem',
            alignItems: 'center'
          }} className="capability-featured-grid">
            {/* Left: Department Detail & Scope */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
                <span style={{
                  padding: '0.3rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: `${activeDept.accentColor}15`,
                  color: activeDept.accentColor,
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  textTransform: 'uppercase'
                }}>
                  {activeDept.badge}
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  Practice Area
                </span>
              </div>

              <h3 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.3rem)', color: 'var(--brand-navy-950)', marginBottom: '0.75rem' }}>
                {activeDept.name}
              </h3>

              <div style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--brand-blue-600)', marginBottom: '1.25rem' }}>
                {activeDept.tagline}
              </div>

              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '2rem' }}>
                {activeDept.description}
              </p>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <button
                  onClick={() => onOpenConsultation?.(activeDept.name)}
                  className="btn btn-primary"
                  style={{ padding: '0.75rem 1.65rem', fontSize: '0.925rem' }}
                >
                  <span>Consult {activeDept.name}</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Right: Key Deliverables & Engineering Rigor */}
            <div style={{
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: 'var(--radius-lg)',
              padding: '2rem',
              border: '1px solid var(--border-light)'
            }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-blue-600)', textTransform: 'uppercase', marginBottom: '1.25rem', letterSpacing: '0.05em' }}>
                Core Enterprise Capabilities
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {activeDept.highlights.map((highlight, i) => (
                  <div 
                    key={i} 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.75rem',
                      padding: '0.75rem 1rem',
                      backgroundColor: '#ffffff',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-light)',
                      boxShadow: 'var(--shadow-sm)'
                    }}
                  >
                    <div style={{ width: '22px', height: '22px', borderRadius: '50%', backgroundColor: `${activeDept.accentColor}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Check size={13} color={activeDept.accentColor} />
                    </div>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--brand-navy-950)' }}>
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Cohesive Cross-Functional Value Banner */}
        <div style={{
          backgroundColor: '#ffffff',
          border: '1px solid var(--border-light)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.5rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Sparkles size={18} color="var(--brand-blue-600)" />
            <span style={{ fontSize: '0.925rem', fontWeight: 600, color: 'var(--brand-navy-950)' }}>
              Eliminate vendor management overhead: We assign a single delivery lead, dedicated scrum teams, and unified ISO compliance across all capabilities.
            </span>
          </div>
          <a
            href="#integrated-solutions"
            style={{
              fontSize: '0.875rem',
              fontWeight: 700,
              color: 'var(--brand-blue-600)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <span>See Combined Solutions</span>
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
};
