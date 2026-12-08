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
import { BrandCapabilityFlowGraphic } from '../../ui/BrandCapabilityFlowGraphic';

interface BrandCapabilityEcosystemProps {
  onOpenConsultation?: (dept: string) => void;
  onExploreDepartment?: (deptId: string) => void;
}

export const BrandCapabilityEcosystem: React.FC<BrandCapabilityEcosystemProps> = ({ 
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
            <Workflow size={14} color="#174092" />
            <span>Integrated Delivery Model</span>
          </div>
          <h2 className="section-title">
            Five complementary capabilities. Zero multi-vendor friction.
          </h2>
          <p className="section-description">
            Modern enterprise initiatives rarely fit into a single vendor silo. When you partner with HexaLearn, learning designers, software architects, 3D animators, and ISO QA testers collaborate as one synchronized project squad.
          </p>
        </div>

        {/* Signature Connected Enterprise Vector Architecture — HexaLearn Brand Color Palette */}
        <BrandCapabilityFlowGraphic
          activeDepartmentIndex={activeDeptIndex}
          onSelectDepartment={(idx) => setActiveDeptIndex(idx)}
          accentColor="#49A429"
        />

        {/* Dynamic Capability Showcase Card */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-xl)',
          border: '1.5px solid rgba(23, 64, 146, 0.2)',
          boxShadow: '0 20px 45px rgba(23, 64, 146, 0.08)',
          overflow: 'hidden',
          transition: 'all 0.3s ease'
        }}>
          {/* Top Integrated Bar */}
          <div style={{
            backgroundColor: '#00122e',
            color: '#ffffff',
            padding: '1.25rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            borderBottom: '2px solid #49A429'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                backgroundColor: 'rgba(23, 64, 146, 0.6)',
                border: '1px solid rgba(73, 164, 41, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {getIcon(activeDept.icon, '#49A429', 22)}
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#49A429', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  ACTIVE CAPABILITY DOMAIN · 0{activeDeptIndex + 1}
                </span>
                <h3 style={{ color: '#ffffff', fontSize: '1.35rem', margin: 0, fontWeight: 700 }}>
                  {activeDept.name}
                </h3>
              </div>
            </div>

            {/* Department Quick Tabs */}
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }} className="capability-quick-tabs">
              {DEPARTMENTS.map((dept, i) => (
                <button
                  key={dept.id}
                  onClick={() => setActiveDeptIndex(i)}
                  style={{
                    backgroundColor: activeDeptIndex === i ? '#49A429' : 'rgba(255, 255, 255, 0.08)',
                    color: '#ffffff',
                    border: activeDeptIndex === i ? '1px solid #67C84A' : '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: 'var(--radius-full)',
                    padding: '0.35rem 0.85rem',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    boxShadow: activeDeptIndex === i ? '0 4px 12px rgba(73, 164, 41, 0.35)' : 'none'
                  }}
                >
                  {dept.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Body Content Grid */}
          <div style={{
            padding: 'clamp(1.75rem, 3vw, 2.5rem)',
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: '2.5rem',
            alignItems: 'center'
          }} className="capability-body-grid">
            <div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#174092', marginBottom: '0.5rem' }}>
                {activeDept.tagline}
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                {activeDept.description}
              </p>

              {/* Highlights Chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {activeDept.highlights.map((h, i) => (
                  <span
                    key={i}
                    style={{
                      fontSize: '0.775rem',
                      fontWeight: 700,
                      padding: '0.35rem 0.75rem',
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: 'rgba(23, 64, 146, 0.06)',
                      color: '#174092',
                      border: '1px solid rgba(23, 64, 146, 0.15)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem'
                    }}
                  >
                    <Check size={12} color="#49A429" />
                    {h}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Card */}
            <div style={{
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.75rem',
              border: '1px solid var(--border-light)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
                  Enterprise Delivery Engagement
                </div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--brand-navy-950)' }}>
                  Deploy {activeDept.name} Squads
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  Available as dedicated agile pods, full-lifecycle turnkey projects, or co-engineered solutions.
                </div>
              </div>

              <button
                onClick={() => onOpenConsultation && onOpenConsultation(`${activeDept.name} Consultation`)}
                className="btn btn-primary"
                style={{
                  backgroundColor: '#174092',
                  borderColor: '#174092',
                  justifyContent: 'center',
                  padding: '0.75rem'
                }}
              >
                <span>{activeDept.ctaText}</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .capability-body-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
        }
        @media (max-width: 600px) {
          .capability-quick-tabs {
            width: 100% !important;
            display: grid !important;
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 0.35rem !important;
          }
          .capability-quick-tabs button {
            text-align: center !important;
            padding: 0.4rem 0.25rem !important;
            font-size: 0.7rem !important;
          }
        }
      `}</style>
    </section>
  );
};
