import React, { useState } from 'react';
import { Code2 } from 'lucide-react';
import { TECH_STACK_CATEGORIES, TECH_STACK_ITEMS } from './WebsiteTechLogos';

export const WebsiteTechStackSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const visibleCategories =
    selectedCategory === 'ALL'
      ? TECH_STACK_CATEGORIES
      : TECH_STACK_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="section-tech-stack"
      style={{
        backgroundColor: '#ffffff',
        paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
        paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
        borderBottom: '1px solid #edf1f5',
        position: 'relative'
      }}
    >
      <style>{`
        .wd-tech-card {
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
        }
        .wd-tech-card:hover {
          transform: translateY(-3px);
          border-color: rgba(0, 69, 147, 0.28) !important;
          box-shadow: 0 12px 24px -10px rgba(0, 18, 56, 0.14);
        }
        .wd-tech-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(min(100%, 175px), 1fr));
          gap: 0.9rem;
        }
      `}</style>

      <div style={{ maxWidth: 'var(--container-max, 1280px)', margin: '0 auto', padding: '0 1.5rem' }}>
        {/* Header */}
        <div style={{ maxWidth: '800px', marginBottom: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
          <div
            className="badge-pill"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontWeight: 800,
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-full, 9999px)',
              backgroundColor: 'rgba(0, 69, 147, 0.08)',
              color: 'var(--brand-blue-600, #004593)',
              border: '1px solid rgba(0, 69, 147, 0.18)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '0.85rem',
              textAlign: 'left'
            }}
          >
            <Code2 size={14} color="var(--brand-blue-600, #004593)" style={{ flexShrink: 0 }} />
            <span>TECHNOLOGY ECOSYSTEM</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              color: '#001238',
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              margin: '0 0 1rem 0',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            Technology stack built for modern web delivery
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: '#475569',
              lineHeight: 1.65,
              maxWidth: '800px',
              margin: 0,
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            We select proven design suites, frontend frameworks, CMS ecosystems, eCommerce
            platforms, backend databases, and optimization tooling tailored to your scale.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.55rem',
            marginBottom: '2.25rem'
          }}
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            style={{
              fontSize: '0.82rem',
              fontWeight: 700,
              borderRadius: '9999px',
              padding: '0.5rem 1.05rem',
              border: selectedCategory === 'ALL' ? '1.5px solid #001238' : '1px solid #cbd5e1',
              backgroundColor: selectedCategory === 'ALL' ? '#001238' : '#f8fafc',
              color: selectedCategory === 'ALL' ? '#ffffff' : '#334155',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            All platforms ({TECH_STACK_ITEMS.length})
          </button>

          {TECH_STACK_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  borderRadius: '9999px',
                  padding: '0.5rem 1.05rem',
                  border: isSelected ? '1.5px solid #001238' : '1px solid #cbd5e1',
                  backgroundColor: isSelected ? '#001238' : '#ffffff',
                  color: isSelected ? '#ffffff' : '#334155',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Grouped Technology Showcases */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {visibleCategories.map((cat) => {
            const items = TECH_STACK_ITEMS.filter((item) => item.category === cat.id);
            return (
              <div
                key={cat.id}
                style={{
                  backgroundColor: '#f8fafc',
                  borderRadius: '18px',
                  border: '1px solid #e2e8f0',
                  padding: 'clamp(1.25rem, 2.5vw, 1.75rem)'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    marginBottom: '1.15rem',
                    paddingBottom: '0.85rem',
                    borderBottom: '1px solid #e2e8f0'
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontSize: 'clamp(1.15rem, 1.6vw, 1.3rem)',
                        fontWeight: 800,
                        color: '#001238',
                        margin: '0 0 0.2rem 0',
                        fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                      }}
                    >
                      {cat.title}
                    </h3>
                    <p style={{ fontSize: '0.86rem', color: '#64748b', margin: 0 }}>
                      {cat.description}
                    </p>
                  </div>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: '#3E8F2A',
                      backgroundColor: 'rgba(103, 200, 74, 0.12)',
                      padding: '0.25rem 0.65rem',
                      borderRadius: '9999px',
                      letterSpacing: '0.05em'
                    }}
                  >
                    {items.length} TOOLS
                  </span>
                </div>

                <div className="wd-tech-grid">
                  {items.map((tech) => (
                    <div
                      key={tech.name}
                      className="wd-tech-card"
                      style={{
                        backgroundColor: '#ffffff',
                        borderRadius: '12px',
                        border: '1px solid #e2e8f0',
                        padding: '0.85rem 1rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem'
                      }}
                    >
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          flexShrink: 0,
                          borderRadius: '10px',
                          backgroundColor: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        {tech.renderLogo()}
                      </div>
                      <span
                        style={{
                          fontSize: '0.86rem',
                          fontWeight: 700,
                          color: '#001238',
                          lineHeight: 1.3
                        }}
                      >
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
