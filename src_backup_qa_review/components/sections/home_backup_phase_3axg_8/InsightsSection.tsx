import React from 'react';
import { 
  BookOpen, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  ChevronRight 
} from 'lucide-react';
import { INSIGHTS } from '../../../data/content';

interface InsightsSectionProps {
  onOpenConsultation: (topic: string) => void;
}

export const InsightsSection: React.FC<InsightsSectionProps> = ({ onOpenConsultation }) => {
  return (
    <section id="insights" className="section section-subtle" style={{ position: 'relative' }}>
      <div className="container-wide">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill">
            <BookOpen size={14} color="var(--brand-blue-600)" />
            <span>Thought Leadership</span>
          </div>
          <h2 className="section-title">
            Ideas, insights and expertise
          </h2>
          <p className="section-description">
            Perspectives on learning technology architectures, enterprise software, instructional design, and pragmatic AI integration from HexaLearn practice leads.
          </p>
        </div>

        {/* 4 Featured Insights Grid */}
        <div className="grid-4" style={{ gap: '1.75rem', marginBottom: '3rem' }}>
          {INSIGHTS.map((art) => (
            <article
              key={art.id}
              className="card"
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 'var(--radius-xl)',
                padding: '2rem',
                border: '1px solid var(--border-light)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: 'var(--shadow-sm)',
                transition: 'all 0.25s ease'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{
                    fontSize: '0.725rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: 'var(--brand-blue-600)',
                    padding: '0.2rem 0.6rem',
                    backgroundColor: 'rgba(0, 69, 147, 0.08)',
                    borderRadius: 'var(--radius-full)'
                  }}>
                    {art.category}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <Clock size={12} />
                    <span>{art.readTime}</span>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', color: 'var(--brand-navy-950)', marginBottom: '0.75rem', lineHeight: 1.4 }}>
                  {art.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                  {art.summary}
                </p>
              </div>

              <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{art.date}</span>
                <button
                  onClick={() => onOpenConsultation(art.title)}
                  style={{
                    fontSize: '0.825rem',
                    fontWeight: 700,
                    color: 'var(--brand-blue-600)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}
                >
                  <span>Read Article</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => onOpenConsultation('HexaLearn Thought Leadership')}
            className="btn btn-secondary"
            style={{ padding: '0.75rem 2rem' }}
          >
            <span>Explore All Insights & Blog</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};
