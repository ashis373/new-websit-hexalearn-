import React from 'react';
import { Sparkles, ArrowRight, Play, ExternalLink } from 'lucide-react';
import { FEATURED_ELEARNING_DEMOS, ElearningDemoItem } from '../../../services/elearning/data/elearningDemos';
import { LearningDemoCard } from '../../../services/elearning/components/LearningDemoCard';

interface EditorialDemoShowcaseProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (topic: string) => void;
}

export const EditorialDemoShowcase: React.FC<EditorialDemoShowcaseProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  // Select exactly 3 diverse demos for the home page showcase:
  // 1. Simulation (Retail POS)
  // 2. Scenario-Based (Clinical Emergency Triage)
  // 3. Gamified Mastery (Global Threat Hunter)
  const homeDemos = FEATURED_ELEARNING_DEMOS.slice(0, 3);

  return (
    <section
      id="editorial-demo-showcase"
      style={{
        backgroundColor: '#ffffff',
        paddingTop: '4.5rem',
        paddingBottom: '4.5rem',
        borderTop: '1px solid var(--border-light, #e2e8f0)',
        borderBottom: '1px solid var(--border-light, #e2e8f0)',
        position: 'relative'
      }}
    >
      <div className="container-wide">
        {/* Editorial Proof Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '2.5rem',
            flexWrap: 'wrap',
            gap: '1.5rem'
          }}
        >
          <div style={{ maxWidth: '680px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.75rem',
                fontWeight: 800,
                color: 'var(--brand-primary, #49A429)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.5rem'
              }}
            >
              <Sparkles size={14} />
              <span>EXPERIENCE THE WORK</span>
            </div>

            <h2
              style={{
                fontSize: 'clamp(1.75rem, 3vw, 2.35rem)',
                fontWeight: 800,
                color: 'var(--brand-navy-950, #001238)',
                lineHeight: 1.25,
                margin: '0 0 0.65rem'
              }}
            >
              We do not only describe our capability. You can experience our work.
            </h2>

            <p
              style={{
                fontSize: '1rem',
                color: 'var(--text-secondary, #475569)',
                lineHeight: 1.55,
                margin: 0
              }}
            >
              Explore a selection of interactive learning experiences created by HexaLearn across scenarios, simulations, gamification, and modern learning formats.
            </p>
          </div>

          <div>
            <a
              href="/elearning/demos"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('/elearning/demos');
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.875rem',
                fontWeight: 800,
                color: 'var(--brand-blue-600, #004593)',
                padding: '0.65rem 1.25rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                border: '1.5px solid var(--border-light, #cbd5e1)',
                textDecoration: 'none',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--brand-blue-600, #004593)';
                e.currentTarget.style.color = '#ffffff';
                e.currentTarget.style.borderColor = 'var(--brand-blue-600, #004593)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--bg-secondary, #f8fafc)';
                e.currentTarget.style.color = 'var(--brand-blue-600, #004593)';
                e.currentTarget.style.borderColor = 'var(--border-light, #cbd5e1)';
              }}
            >
              <span>Explore 30+ learning experiences</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </div>

        {/* 3 Diverse Visual Demo Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.75rem'
          }}
        >
          {homeDemos.map((demo) => (
            <LearningDemoCard
              key={demo.id}
              demo={demo}
              variant="gallery"
              onOpenConsultation={onOpenConsultation}
            />
          ))}
        </div>

        {/* Bottom Editorial Footnote Anchor */}
        <div
          style={{
            marginTop: '2rem',
            textAlign: 'center'
          }}
        >
          <a
            href="/elearning/demos"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.('/elearning/demos');
            }}
            style={{
              fontSize: '0.85rem',
              fontWeight: 700,
              color: 'var(--text-secondary, #64748b)',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              transition: 'color 0.2s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-blue-600, #004593)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary, #64748b)'}
          >
            <span>View complete 30+ sample catalog across all 8 learning approaches</span>
            <ArrowRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
};

