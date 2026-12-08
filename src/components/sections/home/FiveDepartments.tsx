import React, { useState } from 'react';
import { 
  GraduationCap, 
  Code2, 
  Palette, 
  TrendingUp, 
  ShieldCheck, 
  ArrowRight, 
  Check, 
  Layers, 
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { DEPARTMENTS } from '../../../data/content';

interface FiveDepartmentsProps {
  onOpenConsultation: (dept: string) => void;
}

export const FiveDepartments: React.FC<FiveDepartmentsProps> = ({ onOpenConsultation }) => {
  const [activeDept, setActiveDept] = useState<string>('elearning');

  const getIcon = (iconName: string, color: string) => {
    switch (iconName) {
      case 'GraduationCap': return <GraduationCap size={24} color={color} />;
      case 'Code2': return <Code2 size={24} color={color} />;
      case 'Palette': return <Palette size={24} color={color} />;
      case 'TrendingUp': return <TrendingUp size={24} color={color} />;
      case 'ShieldCheck': return <ShieldCheck size={24} color={color} />;
      default: return <Layers size={24} color={color} />;
    }
  };

  const currentIndex = DEPARTMENTS.findIndex(d => d.id === activeDept);
  const currentDept = DEPARTMENTS[currentIndex >= 0 ? currentIndex : 0];

  const handlePrev = () => {
    const newIdx = currentIndex <= 0 ? DEPARTMENTS.length - 1 : currentIndex - 1;
    setActiveDept(DEPARTMENTS[newIdx].id);
  };

  const handleNext = () => {
    const newIdx = currentIndex >= DEPARTMENTS.length - 1 ? 0 : currentIndex + 1;
    setActiveDept(DEPARTMENTS[newIdx].id);
  };

  return (
    <section id="five-departments" className="section section-subtle" style={{ position: 'relative' }}>
      <div className="container-wide">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill">
            <Layers size={14} color="var(--brand-blue-600)" />
            <span>Unified capability ecosystem</span>
          </div>
          <h2 className="section-title">
            One partner. Multiple capabilities
          </h2>
          <p className="section-description">
            From learning experiences and enterprise software to creative production, digital growth, and quality engineering, HexaLearn brings complementary capabilities together under one organization.
          </p>
        </div>

        {/* Mobile/Tablet Guided Capability Stepper (< 768px) */}
        <div className="mobile-dept-stepper" style={{ display: 'none', marginBottom: '1.5rem' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#ffffff',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-light)',
            marginBottom: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 800, color: currentDept.accentColor, fontFamily: 'monospace' }}>
                0{currentIndex + 1} / 0{DEPARTMENTS.length}
              </span>
              <span style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--brand-navy-950)' }}>
                {currentDept.name}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                onClick={handlePrev}
                aria-label="Previous capability"
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--brand-navy-900)',
                  cursor: 'pointer'
                }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next capability"
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: currentDept.accentColor,
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  cursor: 'pointer'
                }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Quick Tab Selector for direct tapping */}
          <div style={{ display: 'flex', gap: '0.4rem', overflowX: 'auto', paddingBottom: '0.5rem', scrollbarWidth: 'none' }}>
            {DEPARTMENTS.map((dept, idx) => {
              const isSel = dept.id === activeDept;
              return (
                <button
                  key={dept.id}
                  onClick={() => setActiveDept(dept.id)}
                  style={{
                    padding: '0.55rem 0.85rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                    backgroundColor: isSel ? dept.accentColor : '#ffffff',
                    color: isSel ? '#ffffff' : 'var(--text-secondary)',
                    border: isSel ? `1.5px solid ${dept.accentColor}` : '1px solid var(--border-light)',
                    minHeight: '44px'
                  }}
                >
                  {dept.name.split('&')[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop 5 Distinct Capability Cards Grid (>= 768px) */}
        <div className="grid-5 desktop-dept-grid" style={{ gap: '1.25rem', marginBottom: '2rem' }}>
          {DEPARTMENTS.map((dept) => {
            const isSelected = activeDept === dept.id;
            return (
              <div
                key={dept.id}
                onClick={() => setActiveDept(dept.id)}
                className="card"
                style={{
                  backgroundColor: '#ffffff',
                  border: isSelected ? `2px solid ${dept.accentColor}` : '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-xl)',
                  padding: '1.5rem 1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: isSelected ? '0 14px 28px rgba(0, 69, 147, 0.1)' : 'var(--shadow-sm)',
                  transform: isSelected ? 'translateY(-4px)' : 'none',
                  transition: 'all var(--transition-normal)'
                }}
              >
                {/* Top Accent Bar */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '3px',
                  backgroundColor: dept.accentColor
                }} />

                <div>
                  {/* Department Icon and Badge */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <div style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: `${dept.accentColor}15`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {getIcon(dept.icon, dept.accentColor)}
                    </div>
                    <span style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '0.2rem 0.55rem',
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--brand-navy-900)',
                      border: '1px solid var(--border-light)'
                    }}>
                      {dept.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem', color: 'var(--brand-navy-950)' }}>
                    {dept.name}
                  </h3>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, color: dept.accentColor, marginBottom: '0.65rem' }}>
                    {dept.tagline.split('&')[0]}
                  </div>
                  <p style={{ fontSize: '0.835rem', color: 'var(--text-secondary)', lineHeight: 1.45, marginBottom: '1rem' }}>
                    {dept.description}
                  </p>

                  {/* Curated Highlights List */}
                  <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem', marginBottom: '1.15rem' }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.45rem', letterSpacing: '0.04em' }}>Key capabilities</div>
                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      {dept.highlights.map((h, i) => (
                        <li key={i} style={{ fontSize: '0.78rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <Check size={12} color={dept.accentColor} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Action Button */}
                <div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenConsultation(dept.name);
                    }}
                    style={{
                      width: '100%',
                      minHeight: '44px',
                      padding: '0.65rem 0.85rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: isSelected ? dept.accentColor : 'var(--bg-secondary)',
                      color: isSelected ? (dept.id === 'elearning' ? 'var(--brand-navy-950)' : '#ffffff') : 'var(--brand-navy-900)',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      transition: 'all 0.2s'
                    }}
                  >
                    <span>{dept.ctaText}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Deep Dive Capability Drawer for Active Department */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-xl)',
          padding: 'clamp(1.25rem, 3vw, 1.75rem)',
          border: `1.5px solid ${currentDept.accentColor}30`,
          boxShadow: 'var(--shadow-md)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ fontSize: '0.825rem', fontWeight: 700, color: currentDept.accentColor, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Department service inventory
              </div>
              <h3 style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.65rem)', color: 'var(--brand-navy-950)' }}>
                {currentDept.name} Comprehensive Offerings
              </h3>
            </div>
            <button
              onClick={() => onOpenConsultation(currentDept.name)}
              className="btn btn-primary"
              style={{ padding: '0.75rem 1.5rem', fontSize: '0.9rem', minHeight: '46px' }}
            >
              <span>Inquire about {currentDept.name}</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Service Inventory Chips Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '0.75rem'
          }}>
            {currentDept.capabilities.map((cap, index) => (
              <div
                key={index}
                style={{
                  padding: '0.85rem 1.15rem',
                  backgroundColor: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  color: 'var(--text-primary)'
                }}
              >
                <ChevronRight size={15} color={currentDept.accentColor} />
                <span>{cap}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-dept-grid { display: none !important; }
          .mobile-dept-stepper { display: block !important; }
        }
      `}</style>
    </section>
  );
};
