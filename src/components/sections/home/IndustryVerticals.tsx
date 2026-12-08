import React, { useState } from 'react';
import { 
  Building, 
  Landmark, 
  Activity, 
  GraduationCap, 
  Truck, 
  Cpu, 
  Zap, 
  ShoppingBag, 
  Car, 
  Flame, 
  Scale, 
  ArrowRight, 
  Sparkles, 
  ChevronRight 
} from 'lucide-react';
import { INDUSTRIES } from '../../../data/content';

interface IndustryVerticalsProps {
  onOpenConsultation: (industry: string) => void;
}

export const IndustryVerticals: React.FC<IndustryVerticalsProps> = ({ onOpenConsultation }) => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>(INDUSTRIES[0].name);

  const getIndustryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Landmark': return <Landmark size={22} color="var(--brand-blue-600)" />;
      case 'Activity': return <Activity size={22} color="var(--brand-blue-600)" />;
      case 'GraduationCap': return <GraduationCap size={22} color="var(--brand-blue-600)" />;
      case 'Truck': return <Truck size={22} color="var(--brand-blue-600)" />;
      case 'Cpu': return <Cpu size={22} color="var(--brand-blue-600)" />;
      case 'Zap': return <Zap size={22} color="var(--brand-blue-600)" />;
      case 'ShoppingBag': return <ShoppingBag size={22} color="var(--brand-blue-600)" />;
      case 'Car': return <Car size={22} color="var(--brand-blue-600)" />;
      case 'Flame': return <Flame size={22} color="var(--brand-blue-600)" />;
      case 'Scale': return <Scale size={22} color="var(--brand-blue-600)" />;
      default: return <Building size={22} color="var(--brand-blue-600)" />;
    }
  };

  return (
    <section id="industries" className="section" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
      <div className="container-wide">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill">
            <Building size={14} color="var(--brand-blue-600)" />
            <span>Cross-sector experience</span>
          </div>
          <h2 className="section-title">
            Experience across industries
          </h2>
          <p className="section-description">
            From high-stakes banking and pharmaceutical compliance to automotive platforms and higher education, HexaLearn brings proven domain depth to every engagement.
          </p>
        </div>

        {/* Intelligent Industry Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '1rem',
          marginBottom: '1.75rem'
        }}>
          {INDUSTRIES.map((ind, idx) => {
            const isSelected = selectedIndustry === ind.name;
            return (
              <div
                key={idx}
                onClick={() => setSelectedIndustry(ind.name)}
                className="card"
                style={{
                  backgroundColor: isSelected ? 'rgba(0, 69, 147, 0.04)' : 'var(--bg-secondary)',
                  border: isSelected ? '1.5px solid var(--brand-blue-600)' : '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.25rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    backgroundColor: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '0.75rem',
                    boxShadow: 'var(--shadow-sm)'
                  }}>
                    {getIndustryIcon(ind.icon)}
                  </div>
                  <h4 style={{ fontSize: '1.05rem', color: 'var(--brand-navy-950)', marginBottom: '0.3rem' }}>
                    {ind.name}
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    {ind.description}
                  </p>
                </div>

                <div style={{ marginTop: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--brand-blue-600)', fontSize: '0.78rem', fontWeight: 600 }}>
                  <span>Explore sector</span>
                  <ChevronRight size={13} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Sector Consultation Banner */}
        <div style={{
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border-light)',
          borderRadius: 'var(--radius-xl)',
          padding: '1.35rem 1.75rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.25rem'
        }}>
          <div>
            <h4 style={{ fontSize: '1.15rem', color: 'var(--brand-navy-950)', marginBottom: '0.2rem' }}>
              Need tailored solutions for your industry?
            </h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>
              Our domain specialists design solutions customized to your sector's regulatory standards and operational workflows.
            </p>
          </div>
          <button
            onClick={() => onOpenConsultation(selectedIndustry)}
            className="btn btn-primary"
            style={{ padding: '0.65rem 1.35rem', fontSize: '0.85rem' }}
          >
            <span>Consult sector expert</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};
