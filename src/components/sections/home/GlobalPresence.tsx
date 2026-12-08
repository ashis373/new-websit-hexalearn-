import React from 'react';
import { 
  Globe2, 
  MapPin, 
  Building2, 
  ArrowRight, 
  Users, 
  Clock, 
  ShieldCheck 
} from 'lucide-react';
import { GLOBAL_OFFICES } from '../../../data/content';
import { useBusinessFact } from '../../../services/businessFacts';

interface GlobalPresenceProps {
  onOpenConsultation: () => void;
}

export const GlobalPresence: React.FC<GlobalPresenceProps> = ({ onOpenConsultation }) => {
  const clientsFact = useBusinessFact('company.enterprise_clients');
  return (
    <section id="global-presence" className="section section-subtle" style={{ position: 'relative' }}>
      <div className="container-wide">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill">
            <Globe2 size={14} color="var(--brand-blue-600)" />
            <span>Verified global reach</span>
          </div>
          <h2 className="section-title">
            Built with global experience. Delivered across markets
          </h2>
          <p className="section-description">
            With delivery centers and client strategy offices across India, the United States, and the UAE, HexaLearn provides round-the-clock collaboration, enterprise accountability, and regional domain alignment.
          </p>
        </div>

        {/* 4 Verified Office Location Cards */}
        <div className="grid-4" style={{ gap: '1.15rem', marginBottom: '1.75rem' }}>
          {GLOBAL_OFFICES.map((office, idx) => (
            <div
              key={idx}
              className="card"
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 'var(--radius-xl)',
                padding: '1.35rem',
                border: office.isHQ ? '2px solid var(--brand-blue-600)' : '1px solid var(--border-light)',
                boxShadow: office.isHQ ? '0 12px 28px rgba(0, 69, 147, 0.1)' : 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
              }}
            >
              {office.isHQ && (
                <div style={{
                  position: 'absolute',
                  top: '0.85rem',
                  right: '0.85rem',
                  padding: '0.15rem 0.5rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'rgba(0, 69, 147, 0.1)',
                  color: 'var(--brand-blue-600)',
                  fontSize: '0.68rem',
                  fontWeight: 700
                }}>
                  GLOBAL HQ
                </div>
              )}

              <div>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(0, 69, 147, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1rem'
                }}>
                  <MapPin size={20} color="var(--brand-blue-600)" />
                </div>

                <h3 style={{ fontSize: '1.2rem', color: 'var(--brand-navy-950)', marginBottom: '0.2rem' }}>
                  {office.city}
                </h3>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--brand-blue-600)', marginBottom: '0.5rem' }}>
                  {office.region}
                </div>
                <p style={{ fontSize: '0.835rem', color: 'var(--text-secondary)', lineHeight: 1.45, marginBottom: '1rem' }}>
                  {office.type}
                </p>
              </div>

              <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--border-light)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span>Verified HexaLearn location</span>
              </div>
            </div>
          ))}
        </div>

        {/* Global Delivery Metric Highlights */}
        <div style={{
          backgroundColor: 'var(--brand-navy-950)',
          borderRadius: 'var(--radius-xl)',
          padding: '1.75rem 2rem',
          color: '#ffffff',
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
          textAlign: 'center'
        }}>
          <div>
            <div style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 800, color: 'var(--brand-cyan-300)', fontFamily: 'var(--font-heading)' }}>
              {clientsFact.display || '120+'}
            </div>
            <div style={{ fontSize: '0.85rem', color: '#ffffff', fontWeight: 600 }}>Global enterprise clients</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-inverse-muted)' }}>USA, Europe, middle east, asia</div>
          </div>

          <div style={{ width: '1px', height: '40px', backgroundColor: 'rgba(255,255,255,0.1)' }} className="hide-mobile" />

          <div>
            <div style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 800, color: 'var(--brand-cyan-300)', fontFamily: 'var(--font-heading)' }}>
              40+
            </div>
            <div style={{ fontSize: '0.85rem', color: '#ffffff', fontWeight: 600 }}>Languages localized</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-inverse-muted)' }}>9,923+ Global Translations</div>
          </div>

          <div style={{ width: '1px', height: '40px', backgroundColor: 'rgba(255,255,255,0.1)' }} className="hide-mobile" />

          <div>
            <div style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 800, color: 'var(--brand-cyan-300)', fontFamily: 'var(--font-heading)' }}>
              24/7
            </div>
            <div style={{ fontSize: '0.85rem', color: '#ffffff', fontWeight: 600 }}>Follow-the-sun operations</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-inverse-muted)' }}>Continuous delivery models</div>
          </div>

          <div>
            <button
              onClick={onOpenConsultation}
              className="btn btn-cyan"
              style={{ padding: '0.65rem 1.35rem', fontSize: '0.85rem' }}
            >
              <span>Explore global delivery</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
