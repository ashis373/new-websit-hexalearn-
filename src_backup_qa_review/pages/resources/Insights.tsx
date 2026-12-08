import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  Cpu,
  Layers,
  FileCheck,
  Compass,
  Lightbulb,
  Building2,
  CheckCircle2,
  TrendingUp,
  Brain,
  Network
} from 'lucide-react';
import {
  INSIGHTS_PERSPECTIVES_DATA,
  STRATEGIC_TOPIC_AREAS,
  InsightPerspective
} from '../../data/insightsData';

interface InsightsPageProps {
  onOpenConsultation: (topic: string) => void;
  onNavigate?: (slug: string) => void;
}

export const InsightsPage: React.FC<InsightsPageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const [selectedPerspective, setSelectedPerspective] = useState<InsightPerspective | null>(null);

  const featured = INSIGHTS_PERSPECTIVES_DATA.find((p) => p.featured) || INSIGHTS_PERSPECTIVES_DATA[0];
  const regularPerspectives = INSIGHTS_PERSPECTIVES_DATA.filter((p) => !p.featured);

  return (
    <div className="insights-page-wrapper">
      {/* ========================================================================= */}
      {/* SECTION 01 — EDITORIAL HERO WITH STRATEGIC CONVERGENCE LINE GRAPHIC      */}
      {/* ========================================================================= */}
      <section
        style={{
          paddingTop: 'calc(var(--header-height) + 4rem)',
          paddingBottom: '5rem',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid var(--border-light)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="container-wide">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.825rem',
              color: 'var(--text-muted)'
            }}
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('/');
              }}
              style={{ color: 'var(--text-muted)', textDecoration: 'none' }}
            >
              Home
            </a>
            <ChevronRight size={13} />
            <span style={{ color: 'var(--text-muted)' }}>Resources</span>
            <ChevronRight size={13} />
            <span style={{ color: 'var(--brand-navy-950)', fontWeight: 700 }}>
              Insights & Strategic Perspectives
            </span>
          </nav>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.2fr 0.8fr',
              gap: '3.5rem',
              alignItems: 'center'
            }}
            className="insights-hero-grid"
          >
            {/* Left: Editorial Copy */}
            <div>
              <div
                className="badge-pill"
                style={{
                  marginBottom: '1.25rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'rgba(0, 69, 147, 0.06)',
                  border: '1px solid rgba(0, 69, 147, 0.15)',
                  color: 'var(--brand-blue-600)',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase'
                }}
              >
                <Sparkles size={14} color="var(--brand-blue-600)" />
                <span>Strategic Perspectives</span>
              </div>

              <h1
                style={{
                  fontSize: 'clamp(2.5rem, 4.2vw, 3.75rem)',
                  color: 'var(--brand-navy-950)',
                  marginBottom: '1.5rem',
                  lineHeight: 1.15,
                  letterSpacing: '-0.025em',
                  fontWeight: 800
                }}
              >
                Thinking beyond the next learning initiative.
              </h1>

              <p
                style={{
                  fontSize: 'clamp(1.1rem, 2vw, 1.25rem)',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.65,
                  marginBottom: '2.5rem',
                  maxWidth: '680px'
                }}
              >
                Executive perspectives on enterprise learning architecture, AI governance, digital
                accessibility, learning technology, and the economics of building for scale.
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  alignItems: 'center'
                }}
              >
                <button
                  onClick={() => {
                    if (onNavigate) {
                      onNavigate('/our-expertise');
                    } else {
                      window.location.href = '/our-expertise';
                    }
                  }}
                  className="btn btn-primary"
                  style={{ padding: '0.85rem 1.85rem', fontSize: '0.95rem' }}
                >
                  <span>Explore Our Expertise</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  onClick={() => onOpenConsultation('Strategic Advisory: Executive Perspective Inquiry')}
                  className="btn btn-secondary"
                  style={{
                    padding: '0.85rem 1.85rem',
                    fontSize: '0.95rem',
                    backgroundColor: '#ffffff',
                    color: 'var(--brand-navy-950)',
                    border: '1.5px solid var(--border-light)'
                  }}
                >
                  <span>Talk to HexaLearn Leadership</span>
                </button>
              </div>
            </div>

            {/* Right: Graphic A — Strategic Convergence SVG Architecture */}
            <div
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-xl)',
                border: '1.5px solid var(--border-light)',
                padding: '2.25rem',
                minHeight: '340px'
              }}
              className="insights-hero-visual-card"
            >
              <svg
                viewBox="0 0 420 300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: '100%', height: 'auto', maxWidth: '380px' }}
                aria-label="Enterprise Strategic Convergence Diagram"
                role="img"
              >
                <defs>
                  <linearGradient id="cyanLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#004593" stopOpacity="0.9" />
                  </linearGradient>
                  <linearGradient id="nodeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#001238" />
                    <stop offset="100%" stopColor="#004593" />
                  </linearGradient>
                </defs>

                {/* Domain Input Nodes (Left side) */}
                {/* Node 1: Learning */}
                <circle cx="50" cy="40" r="14" fill="#ffffff" stroke="#004593" strokeWidth="2" />
                <circle cx="50" cy="40" r="4" fill="#00d2d4" />
                <text x="72" y="44" fill="#001238" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                  Learning
                </text>

                {/* Node 2: AI & RAG */}
                <circle cx="30" cy="100" r="14" fill="#ffffff" stroke="#004593" strokeWidth="2" />
                <circle cx="30" cy="100" r="4" fill="#004593" />
                <text x="52" y="104" fill="#001238" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                  AI & RAG
                </text>

                {/* Node 3: Architecture */}
                <circle cx="45" cy="160" r="14" fill="#ffffff" stroke="#004593" strokeWidth="2" />
                <circle cx="45" cy="160" r="4" fill="#00d2d4" />
                <text x="67" y="164" fill="#001238" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                  Architecture
                </text>

                {/* Node 4: Governance */}
                <circle cx="25" cy="220" r="14" fill="#ffffff" stroke="#004593" strokeWidth="2" />
                <circle cx="25" cy="220" r="4" fill="#004593" />
                <text x="47" y="224" fill="#001238" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                  Governance
                </text>

                {/* Node 5: Experience */}
                <circle cx="50" cy="275" r="14" fill="#ffffff" stroke="#004593" strokeWidth="2" />
                <circle cx="50" cy="275" r="4" fill="#00d2d4" />
                <text x="72" y="279" fill="#001238" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                  Experience
                </text>

                {/* Convergent Vector Lines */}
                <path d="M 120 40 C 220 40, 240 150, 310 150" stroke="url(#cyanLineGrad)" strokeWidth="1.75" strokeDasharray="3 3" />
                <path d="M 125 100 C 200 100, 230 150, 310 150" stroke="#004593" strokeWidth="1.5" strokeOpacity="0.6" />
                <path d="M 150 160 C 210 160, 240 150, 310 150" stroke="#00d2d4" strokeWidth="2" />
                <path d="M 135 220 C 200 220, 230 150, 310 150" stroke="#004593" strokeWidth="1.5" strokeOpacity="0.6" />
                <path d="M 135 275 C 220 275, 240 150, 310 150" stroke="url(#cyanLineGrad)" strokeWidth="1.75" strokeDasharray="3 3" />

                {/* Strategic Intersect Ring */}
                <circle cx="330" cy="150" r="44" fill="none" stroke="#00d2d4" strokeWidth="1" strokeDasharray="4 4" opacity="0.7" />
                <circle cx="330" cy="150" r="34" fill="url(#nodeGrad)" stroke="#00d2d4" strokeWidth="2" />

                {/* Center Core Node Indicator */}
                <circle cx="330" cy="150" r="8" fill="#00d2d4" />
                <circle cx="330" cy="150" r="3" fill="#ffffff" />

                {/* Destination Hub Label */}
                <text x="330" y="210" textAnchor="middle" fill="#001238" fontSize="11" fontWeight="800" letterSpacing="0.04em">
                  STRATEGIC
                </text>
                <text x="330" y="224" textAnchor="middle" fill="#004593" fontSize="10" fontWeight="700">
                  OUTCOME
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 02 — FEATURED PERSPECTIVE (EDITORIAL SPLIT WITH ARCHITECTURE ART)*/}
      {/* ========================================================================= */}
      <section
        className="section"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          paddingTop: '4.5rem',
          paddingBottom: '4.5rem',
          borderBottom: '1px solid var(--border-light)'
        }}
      >
        <div className="container-wide">
          <div
            style={{
              fontSize: '0.75rem',
              fontWeight: 800,
              color: 'var(--brand-blue-600)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '1rem'
            }}
          >
            FEATURED PERSPECTIVE
          </div>

          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 'var(--radius-xl)',
              padding: 'clamp(2rem, 4vw, 3.5rem)',
              border: '1.5px solid var(--border-light)',
              boxShadow: '0 20px 45px rgba(0, 18, 56, 0.05)',
              display: 'grid',
              gridTemplateColumns: '1.15fr 0.85fr',
              gap: '3.5rem',
              alignItems: 'center'
            }}
            className="featured-perspective-grid"
          >
            {/* Left: Article Details */}
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  marginBottom: '1rem',
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                  fontWeight: 600
                }}
              >
                <span
                  style={{
                    padding: '0.2rem 0.55rem',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'rgba(0, 69, 147, 0.08)',
                    color: 'var(--brand-blue-600)',
                    fontWeight: 700,
                    fontSize: '0.725rem'
                  }}
                >
                  {featured.category}
                </span>
                <span>·</span>
                <span>{featured.readTime}</span>
                <span>·</span>
                <span>{featured.publicationDate}</span>
              </div>

              <h2
                style={{
                  fontSize: 'clamp(1.85rem, 3vw, 2.45rem)',
                  color: 'var(--brand-navy-950)',
                  marginBottom: '1.25rem',
                  lineHeight: 1.25,
                  fontWeight: 800,
                  letterSpacing: '-0.02em'
                }}
              >
                {featured.title}
              </h2>

              <p
                style={{
                  fontSize: '1.05rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.65,
                  marginBottom: '1.75rem'
                }}
              >
                {featured.summary}
              </p>

              {featured.executiveQuote && (
                <div
                  style={{
                    borderLeft: '3px solid var(--brand-blue-600)',
                    paddingLeft: '1.25rem',
                    marginBottom: '2rem',
                    fontStyle: 'italic',
                    color: 'var(--brand-navy-950)',
                    fontSize: '0.95rem',
                    lineHeight: 1.55
                  }}
                >
                  "{featured.executiveQuote}"
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                <button
                  onClick={() => setSelectedPerspective(featured)}
                  className="btn btn-primary"
                  style={{ padding: '0.8rem 1.65rem', fontSize: '0.925rem' }}
                >
                  <span>Read Perspective Summary</span>
                  <ArrowRight size={15} />
                </button>

                <button
                  onClick={() => onOpenConsultation(`Executive Discussion: ${featured.title}`)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--brand-blue-600)',
                    fontWeight: 700,
                    fontSize: '0.875rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  <span>Discuss This Architecture</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            {/* Right: Graphic B — AI Governance & Knowledge Architecture Visual */}
            <div
              style={{
                backgroundColor: 'var(--brand-navy-950)',
                borderRadius: 'var(--radius-lg)',
                padding: '2.25rem',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#ffffff'
              }}
            >
              <div
                style={{
                  fontSize: '0.725rem',
                  fontWeight: 800,
                  color: 'var(--brand-cyan-300)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem'
                }}
              >
                <Brain size={15} color="var(--brand-cyan-300)" />
                <span>GOVERNED RAG PIPELINE SPECIFICATION</span>
              </div>

              {/* 5-Step Architectural Signal Sequence */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {[
                  { stage: '01', title: 'Enterprise Corpus Ingestion', desc: 'Secure indexing of SOPs & policy manuals' },
                  { stage: '02', title: 'Deterministic Vector Retrieval', desc: 'RAG search with strict document grounding' },
                  { stage: '03', title: 'Policy & Guardrail Validation', desc: 'Pre-generation hallucination firewall' },
                  { stage: '04', title: 'Human-in-the-Loop Review', desc: 'SME sign-off gating for high-risk domains' },
                  { stage: '05', title: 'Verified Adaptive Delivery', desc: 'SCORM/xAPI compliant learner assessment' }
                ].map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.85rem',
                      padding: '0.65rem 0.85rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.08)'
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        color: 'var(--brand-cyan-300)',
                        marginTop: '2px'
                      }}
                    >
                      {item.stage}
                    </span>
                    <div>
                      <div style={{ fontSize: '0.825rem', fontWeight: 700, color: '#ffffff' }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: '0.725rem', color: 'var(--text-inverse-muted)' }}>
                        {item.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 03 — STRATEGIC PERSPECTIVES (EDITORIAL HORIZONTAL ROWS)          */}
      {/* ========================================================================= */}
      <section className="section" style={{ backgroundColor: '#ffffff', paddingTop: '4.5rem', paddingBottom: '4.5rem' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '780px', marginBottom: '3rem' }}>
            <h2
              style={{
                fontSize: 'clamp(1.85rem, 3vw, 2.5rem)',
                color: 'var(--brand-navy-950)',
                marginBottom: '0.75rem',
                lineHeight: 1.25,
                fontWeight: 800
              }}
            >
              Perspectives for enterprise learning leaders
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Focused analysis of the decisions shaping modern learning technology, architecture, and
              digital transformation.
            </p>
          </div>

          {/* 3 Horizontal Editorial Perspective Rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {regularPerspectives.map((p, idx) => (
              <div
                key={p.id}
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-xl)',
                  padding: '2rem 2.5rem',
                  border: '1.5px solid var(--border-light)',
                  display: 'grid',
                  gridTemplateColumns: '220px 1fr auto',
                  gap: '2.5rem',
                  alignItems: 'center',
                  transition: 'all 0.2s ease'
                }}
                className="perspective-row-card"
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--brand-blue-600)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 12px 28px rgba(0, 18, 56, 0.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-light)';
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Meta Column */}
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: '0.725rem',
                      fontWeight: 700,
                      color: 'var(--brand-blue-600)',
                      padding: '0.2rem 0.6rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: '#ffffff',
                      border: '1px solid var(--border-light)',
                      marginBottom: '0.5rem'
                    }}
                  >
                    {p.category}
                  </span>
                  <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>
                    {p.readTime} · {p.publicationDate}
                  </div>
                </div>

                {/* Content Column */}
                <div>
                  <h3
                    style={{
                      fontSize: '1.25rem',
                      color: 'var(--brand-navy-950)',
                      marginBottom: '0.5rem',
                      lineHeight: 1.35,
                      fontWeight: 700
                    }}
                  >
                    {p.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.9rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.55,
                      margin: 0
                    }}
                  >
                    {p.summary}
                  </p>
                </div>

                {/* CTA Action Column */}
                <div>
                  <button
                    onClick={() => setSelectedPerspective(p)}
                    style={{
                      padding: '0.65rem 1.25rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: '#ffffff',
                      border: '1px solid var(--border-light)',
                      color: 'var(--brand-navy-950)',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      whiteSpace: 'nowrap',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--brand-blue-600)';
                      e.currentTarget.style.color = '#ffffff';
                      e.currentTarget.style.borderColor = 'var(--brand-blue-600)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#ffffff';
                      e.currentTarget.style.color = 'var(--brand-navy-950)';
                      e.currentTarget.style.borderColor = 'var(--border-light)';
                    }}
                  >
                    <span>Read Perspective</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Graphic C — Perspective Decision Signal Intersect Bar */}
          <div
            style={{
              marginTop: '3.5rem',
              padding: '1.75rem 2rem',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px dashed var(--border-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.5rem'
            }}
            className="decision-signal-bar"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Network size={20} color="var(--brand-blue-600)" />
              <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--brand-navy-950)' }}>
                Strategic Decision Architecture:
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                fontSize: '0.8rem',
                fontWeight: 600,
                color: 'var(--text-secondary)',
                flexWrap: 'wrap'
              }}
            >
              <span>Question</span>
              <span style={{ color: 'var(--brand-blue-600)' }}>→</span>
              <span>Evidence</span>
              <span style={{ color: 'var(--brand-blue-600)' }}>→</span>
              <span>Architecture</span>
              <span style={{ color: 'var(--brand-blue-600)' }}>→</span>
              <span
                style={{
                  color: 'var(--brand-navy-950)',
                  fontWeight: 800,
                  backgroundColor: '#ffffff',
                  padding: '0.2rem 0.6rem',
                  borderRadius: '4px',
                  border: '1px solid var(--border-light)'
                }}
              >
                Executive Decision
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 04 — WHAT WE EXAMINE (THEMATIC EXECUTIVE NAV BLOCKS)              */}
      {/* ========================================================================= */}
      <section
        className="section section-subtle"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          paddingTop: '4.5rem',
          paddingBottom: '4.5rem',
          borderTop: '1px solid var(--border-light)',
          borderBottom: '1px solid var(--border-light)'
        }}
      >
        <div className="container-wide">
          <div style={{ maxWidth: '780px', marginBottom: '2.5rem' }}>
            <div
              style={{
                fontSize: '0.75rem',
                fontWeight: 800,
                color: 'var(--brand-blue-600)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.75rem'
              }}
            >
              CORE ARCHITECTURAL DOMAINS
            </div>
            <h2
              style={{
                fontSize: 'clamp(1.75rem, 2.8vw, 2.25rem)',
                color: 'var(--brand-navy-950)',
                marginBottom: '0.5rem',
                lineHeight: 1.25,
                fontWeight: 800
              }}
            >
              What enterprise leaders are asking
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', margin: 0 }}>
              The recurring technology, compliance, and governance topics we dissect for senior
              executives.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1.25rem'
            }}
          >
            {STRATEGIC_TOPIC_AREAS.map((topic) => (
              <div
                key={topic.id}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.75rem',
                  border: '1.5px solid var(--border-light)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--brand-blue-600)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-light)';
                  e.currentTarget.style.transform = 'none';
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '0.675rem',
                      fontWeight: 800,
                      color: 'var(--brand-blue-600)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      marginBottom: '0.5rem'
                    }}
                  >
                    {topic.themeTag}
                  </div>
                  <h3
                    style={{
                      fontSize: '1.1rem',
                      color: 'var(--brand-navy-950)',
                      marginBottom: '0.65rem',
                      fontWeight: 700,
                      lineHeight: 1.3
                    }}
                  >
                    {topic.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.825rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.5,
                      marginBottom: '1.25rem'
                    }}
                  >
                    {topic.description}
                  </p>
                </div>

                <a
                  href={topic.exploreSlug}
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) {
                      onNavigate(topic.exploreSlug);
                    } else {
                      window.location.href = topic.exploreSlug;
                    }
                  }}
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: 'var(--brand-blue-600)',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  <span>Explore Practice</span>
                  <ChevronRight size={13} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 05 — INSIGHTS → PRACTICAL BLOG BRIDGE (EXTERNAL WORDPRESS)       */}
      {/* ========================================================================= */}
      <section
        style={{
          paddingTop: '4rem',
          paddingBottom: '4rem',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid var(--border-light)'
        }}
      >
        <div className="container-wide">
          <div
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: 'var(--radius-xl)',
              padding: '2.75rem 3rem',
              border: '1.5px solid var(--border-light)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '2rem'
            }}
            className="blog-bridge-card"
          >
            <div style={{ maxWidth: '680px' }}>
              <div
                style={{
                  fontSize: '0.725rem',
                  fontWeight: 800,
                  color: 'var(--brand-blue-600)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '0.5rem'
                }}
              >
                PRACTICAL IMPLEMENTATION PLAYBOOKS
              </div>
              <h2
                style={{
                  fontSize: 'clamp(1.5rem, 2.5vw, 1.85rem)',
                  color: 'var(--brand-navy-950)',
                  marginBottom: '0.75rem',
                  fontWeight: 800
                }}
              >
                Looking for practical guidance?
              </h2>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                Our Enterprise Learning Blog covers hands-on implementation, authoring workflows,
                SCORM/xAPI guidance, LMS administration, engineering practices, and practical playbooks.
              </p>
            </div>

            <div>
              <a
                href="https://blog.hexalearn.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{
                  padding: '0.85rem 1.75rem',
                  fontSize: '0.9rem',
                  backgroundColor: '#ffffff',
                  border: '1.5px solid var(--border-light)',
                  color: 'var(--brand-navy-950)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  textDecoration: 'none',
                  fontWeight: 700
                }}
              >
                <span>Visit the Enterprise Learning Blog</span>
                <ExternalLink size={15} color="var(--brand-blue-600)" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 06 — EXECUTIVE CTA                                               */}
      {/* ========================================================================= */}
      <section
        className="section section-dark"
        style={{
          backgroundColor: 'var(--brand-navy-950)',
          color: '#ffffff',
          textAlign: 'center',
          paddingTop: '5rem',
          paddingBottom: '5rem'
        }}
      >
        <div className="container" style={{ maxWidth: '780px' }}>
          <div
            className="badge-pill dark"
            style={{
              margin: '0 auto 1.5rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}
          >
            <Compass size={14} color="var(--brand-cyan-300)" />
            <span style={{ color: '#ffffff', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.06em' }}>
              FROM PERSPECTIVE TO ACTION
            </span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              color: '#ffffff',
              marginBottom: '1.25rem',
              lineHeight: 1.2,
              fontWeight: 800
            }}
          >
            Have a transformation question worth exploring?
          </h2>

          <p
            style={{
              fontSize: '1.1rem',
              color: 'var(--text-inverse-muted)',
              lineHeight: 1.6,
              marginBottom: '2.5rem'
            }}
          >
            Bring us the architecture, learning challenge, or technology decision you are evaluating.
            Our practice leaders can help frame the next step.
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem'
            }}
          >
            <button
              onClick={() => onOpenConsultation('Insights Executive Leadership Consultation')}
              className="btn btn-primary"
              style={{ padding: '0.95rem 2.25rem', fontSize: '1.05rem' }}
            >
              <span>Talk to HexaLearn Leadership</span>
              <ArrowRight size={18} />
            </button>

            <button
              onClick={() => {
                if (onNavigate) {
                  onNavigate('/case-studies');
                } else {
                  window.location.href = '/case-studies';
                }
              }}
              className="btn btn-secondary"
              style={{
                padding: '0.95rem 2rem',
                fontSize: '1.05rem',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#ffffff'
              }}
            >
              <span>Explore Case Studies</span>
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* PERSPECTIVE SUMMARY MODAL DIALOG                                         */}
      {/* ========================================================================= */}
      {selectedPerspective && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="perspective-modal-title"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 12, 34, 0.75)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1.5rem'
          }}
          onClick={() => setSelectedPerspective(null)}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 'var(--radius-xl)',
              maxWidth: '680px',
              width: '100%',
              padding: '2.5rem',
              boxShadow: '0 30px 60px rgba(0, 18, 56, 0.25)',
              border: '1.5px solid var(--border-light)',
              maxHeight: '90vh',
              overflowY: 'auto'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1rem'
              }}
            >
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  color: 'var(--brand-blue-600)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em'
                }}
              >
                {selectedPerspective.category} · {selectedPerspective.readTime}
              </span>
              <button
                onClick={() => setSelectedPerspective(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                  lineHeight: 1
                }}
                aria-label="Close perspective modal"
              >
                ×
              </button>
            </div>

            <h2
              id="perspective-modal-title"
              style={{
                fontSize: '1.5rem',
                color: 'var(--brand-navy-950)',
                marginBottom: '1rem',
                fontWeight: 800,
                lineHeight: 1.3
              }}
            >
              {selectedPerspective.title}
            </h2>

            <p
              style={{
                fontSize: '1rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                marginBottom: '1.5rem'
              }}
            >
              {selectedPerspective.summary}
            </p>

            {selectedPerspective.strategicTakeaways && (
              <div
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.25rem',
                  marginBottom: '1.5rem',
                  border: '1px solid var(--border-light)'
                }}
              >
                <div
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    color: 'var(--brand-navy-950)',
                    textTransform: 'uppercase',
                    marginBottom: '0.75rem'
                  }}
                >
                  Key Architectural Takeaways:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {selectedPerspective.strategicTakeaways.map((t, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.5rem',
                        fontSize: '0.85rem',
                        color: 'var(--brand-navy-950)'
                      }}
                    >
                      <CheckCircle2
                        size={15}
                        color="var(--brand-blue-600)"
                        style={{ flexShrink: 0, marginTop: '2px' }}
                      />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '1rem',
                marginTop: '1.5rem'
              }}
            >
              <button
                onClick={() => setSelectedPerspective(null)}
                style={{
                  padding: '0.65rem 1.25rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light)',
                  backgroundColor: '#ffffff',
                  color: 'var(--text-secondary)',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  cursor: 'pointer'
                }}
              >
                Close
              </button>

              <button
                onClick={() => {
                  const title = selectedPerspective.title;
                  setSelectedPerspective(null);
                  onOpenConsultation(`Perspective Consultation: ${title}`);
                }}
                className="btn btn-primary"
                style={{ padding: '0.65rem 1.35rem', fontSize: '0.875rem' }}
              >
                <span>Discuss with HexaLearn Leads</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Scoped Responsive Styles */}
      <style>{`
        @media (max-width: 960px) {
          .insights-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .featured-perspective-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .perspective-row-card {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .blog-bridge-card {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
        }
        @media (max-width: 640px) {
          .decision-signal-bar {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
        }
      `}</style>
    </div>
  );
};
