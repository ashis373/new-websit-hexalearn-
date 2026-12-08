import React from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  ChevronRight, 
  Building2, 
  MapPin, 
  Layers, 
  Cpu, 
  Clock,
  Award,
  TrendingUp,
  Compass
} from 'lucide-react';
import { CaseStudyDetailData } from '../../data/caseStudies';
import { getHref } from '../../services/urlHelper';
import { useFactFormatter } from '../../services/businessFacts';

interface CaseStudyPageTemplateProps {
  data: CaseStudyDetailData;
  onOpenConsultation: (topic: string) => void;
}

/**
 * Helper to wrap text cleanly into 1 or 2 lines without overflowing fixed SVG box boundaries
 */
const wrapBoxTitle = (text: string, maxCharsPerLine = 19): { line1: string; line2?: string } => {
  if (!text) return { line1: '' };
  const cleaned = text.trim();
  if (cleaned.length <= maxCharsPerLine) return { line1: cleaned };

  const words = cleaned.split(/\s+/);
  let l1 = '';
  let l2 = '';

  for (const w of words) {
    if ((l1 + (l1 ? ' ' : '') + w).length <= maxCharsPerLine) {
      l1 += (l1 ? ' ' : '') + w;
    } else {
      l2 += (l2 ? ' ' : '') + w;
    }
  }

  if (!l1) {
    l1 = cleaned.slice(0, maxCharsPerLine);
    l2 = cleaned.slice(maxCharsPerLine);
  }

  if (l2.length > maxCharsPerLine) {
    l2 = l2.slice(0, maxCharsPerLine - 2) + '...';
  }

  return { line1: l1, line2: l2 || undefined };
};

/**
 * Format stage category tags to concise enterprise standard so they never overflow
 */
const getStageTag = (stageNum: string, rawTag?: string, fallback = 'ANALYSIS'): string => {
  if (!rawTag) return `STAGE ${stageNum} · ${fallback}`;
  const upper = rawTag.toUpperCase();
  let label = fallback;
  if (upper.includes('LXD') || upper.includes('ELEARNING')) label = 'LXD & CONTENT';
  else if (upper.includes('SOFTWARE') || upper.includes('ENGINEERING')) label = 'ENGINEERING';
  else if (upper.includes('CREATIVE') || upper.includes('MULTIMEDIA') || upper.includes('UI/UX')) label = 'CREATIVE';
  else if (upper.includes('QUALITY') || upper.includes('QA')) label = 'QA & GATING';
  else if (upper.includes('MARKETING') || upper.includes('GROWTH')) label = 'GROWTH';
  else if (upper.includes('FRICTION')) label = 'FRICTION';
  else if (upper.includes('SIMULATION')) label = 'SIMULATION';
  else if (upper.includes('GATING')) label = 'GATING';
  else label = upper.length > 13 ? upper.slice(0, 12) : upper;
  return `STAGE ${stageNum} · ${label}`;
};

/**
 * CaseStudyTransformationFlowCard — Dynamic Visual Architecture Flow
 * Matches the executive-grade architecture flow (ENTERPRISE TRANSFORMATION ARCHITECTURE)
 */
const CaseStudyTransformationFlowCard: React.FC<{ data: CaseStudyDetailData }> = ({ data }) => {
  // Extract 4 concise stage titles dynamically
  const step1Title = data.id === 'amazon-atrops' 
    ? 'Complex system friction' 
    : (data.approach.steps[0]?.title || 'Systems workflow analysis');
  const step2Title = data.approach.steps[1]?.title || 'Adaptive learning pathways';
  const step3Title = data.approach.steps[2]?.title || 'Storyline guided practice';
  const step4Title = data.approach.steps[3]?.title || 'Multi-tier verification';

  const s1Lines = wrapBoxTitle(step1Title, 19);
  const s2Lines = wrapBoxTitle(step2Title, 19);
  const s3Lines = wrapBoxTitle(step3Title, 19);
  const s4Lines = wrapBoxTitle(step4Title, 19);

  // Subtitles / Stage category tags (safe length formatted)
  const step1Tag = getStageTag('01', data.id === 'amazon-atrops' ? 'FRICTION' : 'DIAGNOSIS');
  const step2Tag = getStageTag('02', data.id === 'amazon-atrops' ? 'LXD' : data.deliveryModel.participatingPractices[0], 'LXD');
  const step3Tag = getStageTag('03', data.id === 'amazon-atrops' ? 'SIMULATION' : data.deliveryModel.participatingPractices[1], 'BUILD');
  const step4Tag = getStageTag('04', 'GATING');

  // Outcome highlight
  const outcomeValue = data.outcomes.metricHighlights[0]?.value || '100%';
  const outcomeLabel = data.outcomes.metricHighlights[0]?.label || 'Risk-Free System Readiness';
  const outcomeDesc = data.outcomes.metricHighlights[0]?.desc || data.executiveSummary.businessImpact;

  // Safe outcome title formatting
  const combinedOutcome = `${outcomeValue} ${outcomeLabel}`;
  const outcomeHeadline = combinedOutcome.length > 34 
    ? `${outcomeValue} · ${outcomeLabel.slice(0, 24)}...`
    : `${outcomeValue} ${outcomeLabel}`;
  const truncatedOutcomeDesc = outcomeDesc.length > 56 
    ? `${outcomeDesc.slice(0, 53)}...` 
    : outcomeDesc;

  // Practices and Primary Tech
  const practicesList = data.deliveryModel.participatingPractices.slice(0, 3).join(' + ');
  const primaryTech = data.techAndStandards.technologies[0] || data.techAndStandards.standards[0] || 'Enterprise Quality';

  return (
    <div
      style={{
        width: '100%',
        backgroundColor: '#ffffff',
        borderRadius: 'var(--radius-xl, 16px)',
        border: '1.5px solid var(--border-light, #e2e8f0)',
        padding: 'clamp(1rem, 2.5vw, 1.75rem)',
        boxShadow: '0 20px 45px rgba(0, 18, 56, 0.08)',
        boxSizing: 'border-box'
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: '1.25rem',
          fontSize: '0.72rem',
          fontWeight: 800,
          borderBottom: '1px solid var(--border-light, #e2e8f0)',
          paddingBottom: '0.75rem',
          flexWrap: 'wrap',
          gap: '0.75rem',
          textAlign: 'center'
        }}
      >
        <span style={{ color: 'var(--brand-blue-600, #004593)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          ENTERPRISE TRANSFORMATION ARCHITECTURE
        </span>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '0.22rem 0.7rem',
            borderRadius: '9999px',
            backgroundColor: 'rgba(73, 164, 41, 0.08)',
            border: '1px solid rgba(73, 164, 41, 0.25)',
            color: 'var(--brand-primary, #3E8F2A)',
            fontSize: '0.68rem',
            letterSpacing: '0.06em',
            textTransform: 'uppercase'
          }}
        >
          {data.id === 'amazon-atrops' ? 'SIMULATION & ACCELERATION ENGINE' : 'VERIFIED ACCELERATION ENGINE'}
        </span>
      </div>

      <svg
        viewBox="0 0 394 292"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: '100%' }}
        aria-label="Enterprise systems training transformation flow architecture"
        role="img"
      >
        {/* ============================================================= */}
        {/* 01. CONNECTOR PATHS & ARROWS                                  */}
        {/* ============================================================= */}

        {/* Path 1 -> 2: Top Left (182, 43) to Top Right (212, 43) */}
        <circle cx="182" cy="43" r="3.5" fill="#004593" />
        <path d="M 182 43 L 205 43" stroke="#004593" strokeWidth="2" fill="none" />
        <polygon points="203,38.5 211,43 203,47.5" fill="#004593" />

        {/* Path 2 -> 3: Top Right (298, 71) down to Middle Right (298, 107) */}
        <circle cx="298" cy="71" r="3.5" fill="#49A429" />
        <path d="M 298 71 L 298 100" stroke="#49A429" strokeWidth="2" fill="none" />
        <polygon points="293.5,98 298,106 302.5,98" fill="#49A429" />

        {/* Path 3 -> 4: Middle Right (212, 135) left to Middle Left (182, 135) */}
        <circle cx="212" cy="135" r="3.5" fill="#004593" />
        <path d="M 212 135 L 189 135" stroke="#004593" strokeWidth="2" fill="none" />
        <polygon points="191,130.5 183,135 191,139.5" fill="#004593" />

        {/* Path 4 -> 5: Middle Left (96, 163) down to Bottom Block (96, 196) */}
        <circle cx="96" cy="163" r="3.5" fill="#49A429" />
        <path d="M 96 163 L 96 189" stroke="#49A429" strokeWidth="2" fill="none" />
        <polygon points="91.5,187 96,195 100.5,187" fill="#49A429" />

        {/* ============================================================= */}
        {/* 02. STAGE BOXES                                               */}
        {/* ============================================================= */}

        {/* Step 1: Stage 01 (Top Left) */}
        <g transform="translate(10, 15)">
          <rect width="172" height="56" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />
          <text x="12" y="19" fill="#64748b" fontSize="8" fontWeight="800" letterSpacing="0.05em">{step1Tag}</text>
          {s1Lines.line2 ? (
            <>
              <text x="12" y="34" fill="#001238" fontSize="9.5" fontWeight="700">{s1Lines.line1}</text>
              <text x="12" y="47" fill="#001238" fontSize="9.5" fontWeight="700">{s1Lines.line2}</text>
            </>
          ) : (
            <text x="12" y="38" fill="#001238" fontSize="10" fontWeight="700">{s1Lines.line1}</text>
          )}
        </g>

        {/* Step 2: Stage 02 (Top Right) */}
        <g transform="translate(212, 15)">
          <rect width="172" height="56" rx="8" fill="#f0fdf4" stroke="#49A429" strokeWidth="1.4" />
          <text x="12" y="19" fill="#49A429" fontSize="8" fontWeight="800" letterSpacing="0.05em">{step2Tag}</text>
          {s2Lines.line2 ? (
            <>
              <text x="12" y="34" fill="#001238" fontSize="9.5" fontWeight="700">{s2Lines.line1}</text>
              <text x="12" y="47" fill="#001238" fontSize="9.5" fontWeight="700">{s2Lines.line2}</text>
            </>
          ) : (
            <text x="12" y="38" fill="#001238" fontSize="10" fontWeight="700">{s2Lines.line1}</text>
          )}
        </g>

        {/* Step 3: Stage 03 (Middle Right) */}
        <g transform="translate(212, 107)">
          <rect width="172" height="56" rx="8" fill="#eff6ff" stroke="#004593" strokeWidth="1.4" />
          <text x="12" y="19" fill="#004593" fontSize="8" fontWeight="800" letterSpacing="0.05em">{step3Tag}</text>
          {s3Lines.line2 ? (
            <>
              <text x="12" y="34" fill="#001238" fontSize="9.5" fontWeight="700">{s3Lines.line1}</text>
              <text x="12" y="47" fill="#001238" fontSize="9.5" fontWeight="700">{s3Lines.line2}</text>
            </>
          ) : (
            <text x="12" y="38" fill="#001238" fontSize="10" fontWeight="700">{s3Lines.line1}</text>
          )}
        </g>

        {/* Step 4: Stage 04 (Middle Left) */}
        <g transform="translate(10, 107)">
          <rect width="172" height="56" rx="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.4" />
          <text x="12" y="19" fill="#004593" fontSize="8" fontWeight="800" letterSpacing="0.05em">{step4Tag}</text>
          {s4Lines.line2 ? (
            <>
              <text x="12" y="34" fill="#001238" fontSize="9.5" fontWeight="700">{s4Lines.line1}</text>
              <text x="12" y="47" fill="#001238" fontSize="9.5" fontWeight="700">{s4Lines.line2}</text>
            </>
          ) : (
            <text x="12" y="38" fill="#001238" fontSize="10" fontWeight="700">{s4Lines.line1}</text>
          )}
        </g>

        {/* Step 5: Verified Business Outcome (Bottom) */}
        <g transform="translate(10, 196)">
          <rect width="374" height="82" rx="10" fill="#001238" stroke="#49A429" strokeWidth="2" />
          <circle cx="24" cy="41" r="9" fill="#67C84A" />
          <path d="M 20 41 L 23 44 L 28 38" stroke="#001238" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="44" y="24" fill="#67C84A" fontSize="8.5" fontWeight="900" letterSpacing="0.08em">VERIFIED BUSINESS OUTCOME</text>
          <text x="44" y="44" fill="#ffffff" fontSize="12" fontWeight="800">{outcomeHeadline}</text>
          <text x="44" y="61" fill="#cbd5e1" fontSize="9.2" fontWeight="500">
            {truncatedOutcomeDesc}
          </text>
        </g>
      </svg>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.5rem 1rem',
          marginTop: '1rem',
          paddingTop: '0.85rem',
          borderTop: '1px solid var(--border-light, #e2e8f0)',
          fontSize: '0.78rem',
          color: 'var(--text-muted, #64748b)'
        }}
      >
        <span>Practices: <strong style={{ color: 'var(--brand-navy-950, #001238)' }}>{practicesList}</strong></span>
        <span style={{ color: 'var(--brand-primary, #49A429)', fontWeight: 700 }}>{primaryTech}</span>
      </div>
    </div>
  );
};

/**
 * CaseStudyPageTemplate — Standard Enterprise Case Study Detail Template
 * Fully compliant with GLOBAL_DESIGN_SYSTEM_AND_TYPOGRAPHY_GUIDE.md
 */
export const CaseStudyPageTemplate: React.FC<CaseStudyPageTemplateProps> = ({
  data,
  onOpenConsultation
}) => {
  const formatFacts = useFactFormatter();
  return (
    <div className="case-study-page-wrapper" style={{ width: '100%', maxWidth: '100vw', overflowX: 'hidden' }}>
      {/* 01. BREADCRUMBS & HERO SECTION */}
      <section style={{
        paddingTop: 'calc(var(--header-height) + 4.5rem)',
        paddingBottom: '5rem',
        backgroundColor: '#001238',
        backgroundImage: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0, 69, 147, 0.45), transparent 70%), radial-gradient(ellipse 40% 40% at 85% 60%, rgba(73, 164, 41, 0.15), transparent 60%)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle Circuit Grid Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            opacity: 0.85,
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          {/* Premium Breadcrumb Navigation (Exact Image 1 Spec) */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '1.75rem',
              position: 'relative',
              zIndex: 5
            }}
          >
            <ol
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                listStyle: 'none',
                padding: 0,
                margin: 0,
                gap: '0.7rem',
                fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif)",
                fontSize: '0.78rem',
                lineHeight: 1.45
              }}
            >
              {/* Home */}
              <li>
                <a
                  href={getHref('/')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'rgba(255, 255, 255, 0.72)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#67C84A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10.5L12 3L21 10.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M5.5 9.5V20H18.5V9.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.5 20V14H14.5V20"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Home</span>
                </a>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)' }} />

              <li>
                <a
                  href={getHref('/case-studies')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    color: 'rgba(255, 255, 255, 0.72)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#67C84A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  Case studies
                </a>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)' }} />

              <li>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    color: 'rgba(255, 255, 255, 0.72)',
                    fontWeight: 600,
                    letterSpacing: '0.02em'
                  }}
                >
                  {data.sector}
                </span>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)' }} />

              {/* Current Page with Green glowing indicator */}
              <li
                aria-current="page"
                style={{
                  display: 'inline-flex',
                  alignItems: 'flex-start',
                  gap: '0.5rem',
                  color: '#ffffff',
                  fontWeight: 700,
                  letterSpacing: '0.02em',
                  maxWidth: '100%'
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '5px',
                    height: '5px',
                    flexShrink: 0,
                    marginTop: '0.45em',
                    borderRadius: '50%',
                    background: '#67C84A',
                    display: 'inline-block',
                    boxShadow: '0 0 0 4px rgba(103,200,74,0.08)'
                  }}
                />
                <span>{data.title}</span>
              </li>
            </ol>
          </nav>

          {/* 2-Column Hero Split: Narrative (1.15fr) & Architecture Flow (0.85fr) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.15fr 0.85fr',
              gap: 'clamp(2rem, 3.5vw, 3.5rem)',
              alignItems: 'center'
            }}
            className="case-study-hero-grid"
          >
            <div>
              <h1
                style={{
                  fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                  color: '#ffffff',
                  marginBottom: '1.25rem',
                  lineHeight: 1.18,
                  letterSpacing: '-0.035em',
                  fontWeight: 800
                }}
              >
                {data.title}
              </h1>

              <p
                style={{
                  fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                  color: 'rgba(255, 255, 255, 0.85)',
                  lineHeight: 1.65,
                  marginBottom: '2rem',
                  maxWidth: '65ch'
                }}
              >
                {data.heroSummary}
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.85rem 1.5rem',
                  alignItems: 'center',
                  fontSize: '0.875rem',
                  color: 'rgba(255, 255, 255, 0.75)',
                  marginBottom: '2.25rem'
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Building2 size={15} color="#00d2d4" style={{ flexShrink: 0 }} />
                  <strong style={{ color: '#ffffff' }}>Client:</strong> {data.clientType}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <MapPin size={15} color="var(--brand-accent-vibrant, #67C84A)" style={{ flexShrink: 0 }} />
                  <strong style={{ color: '#ffffff' }}>Region:</strong> {data.location}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Layers size={15} color="#38bdf8" style={{ flexShrink: 0 }} />
                  <strong style={{ color: '#ffffff' }}>Sector:</strong> {data.sector}
                </span>
              </div>

              <div>
                <button
                  onClick={() => onOpenConsultation(`Case Study Inquiry: ${data.title}`)}
                  className="btn btn-primary"
                  style={{ padding: '0.85rem 1.85rem', fontSize: '15.2px', fontWeight: 700 }}
                >
                  <span>Discuss a similar initiative</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Right Column: Architectural Transformation Flow Card (Image 3 spec) */}
            <div>
              <CaseStudyTransformationFlowCard data={data} />
            </div>
          </div>
        </div>
      </section>

      {/* 02. EXECUTIVE SUMMARY QUICK-SCAN CARD */}
      <section className="section section-subtle" style={{ position: 'relative', paddingTop: '4.5rem', paddingBottom: '4.5rem' }}>
        <div className="container-wide">
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-xl, 16px)',
            padding: '2.5rem',
            border: '1.5px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 15px 35px rgba(0, 18, 56, 0.05)'
          }}>
            <div style={{ fontSize: '0.80rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.5rem' }}>
              EXECUTIVE ENGAGEMENT SUMMARY
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '2rem'
            }}>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted, #64748b)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  The client
                </div>
                <div style={{ fontSize: '0.925rem', color: 'var(--brand-navy-950, #001238)', lineHeight: 1.55, fontWeight: 600 }}>
                  {data.executiveSummary.clientContext}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted, #64748b)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  Core challenge
                </div>
                <div style={{ fontSize: '0.925rem', color: 'var(--brand-navy-950, #001238)', lineHeight: 1.55 }}>
                  {data.executiveSummary.coreProblem}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted, #64748b)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  Delivered solution
                </div>
                <div style={{ fontSize: '0.925rem', color: 'var(--brand-navy-950, #001238)', lineHeight: 1.55 }}>
                  {data.executiveSummary.deliveredSolution}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  Business impact
                </div>
                <div style={{ fontSize: '0.925rem', color: 'var(--brand-navy-950, #001238)', lineHeight: 1.55, fontWeight: 700 }}>
                  {data.executiveSummary.businessImpact}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. BUSINESS CHALLENGE */}
      <section className="section" style={{ backgroundColor: '#ffffff', paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '3.5rem', alignItems: 'center' }} className="case-study-challenge-grid">
            <div>
              <div className="badge-pill" style={{ marginBottom: '1rem', textAlign: 'left' }}>
                <Clock size={14} color="var(--brand-blue-600, #004593)" style={{ flexShrink: 0 }} />
                <span style={{ fontSize: 'inherit', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  THE BUSINESS CONTEXT
                </span>
              </div>
              <h2
                className="section-title"
                style={{
                  fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--brand-navy-950, #001238)',
                  fontWeight: 800,
                  lineHeight: 1.2,
                  letterSpacing: '-0.025em',
                  textAlign: 'left',
                  margin: '0 0 1rem 0'
                }}
              >
                {data.challenge.heading}
              </h2>
              <p
                style={{
                  fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                  color: 'var(--text-secondary, #475569)',
                  lineHeight: 1.65,
                  maxWidth: '800px',
                  margin: 0
                }}
              >
                {data.challenge.description}
              </p>
            </div>

            <div style={{
              backgroundColor: 'var(--bg-secondary, #f8fafc)',
              borderRadius: 'var(--radius-xl, 16px)',
              padding: '2rem',
              border: '1.5px solid var(--border-light, #e2e8f0)'
            }}>
              <div style={{ fontSize: '0.80rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '1rem' }}>
                KEY OPERATIONAL FRICTION POINTS OVERCOME
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {data.challenge.frictionPoints.map((point, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.925rem', color: 'var(--brand-navy-950, #001238)' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--brand-cyan-300, #00d2d4)', marginTop: '8px', flexShrink: 0 }}></div>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. APPROACH & EXECUTION RIGOR */}
      <section className="section section-dark" style={{ backgroundColor: 'var(--brand-navy-950, #001238)', color: '#ffffff', paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container-wide">
          <div className="section-header text-center" style={{ marginBottom: '3rem', textAlign: 'center', maxWidth: '820px', margin: '0 auto 3rem' }}>
            <div className="badge-pill dark" style={{ marginBottom: '0.85rem', textAlign: 'left' }}>
              <Layers size={14} color="var(--brand-cyan-300, #00d2d4)" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: 'inherit', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#ffffff' }}>
                EXECUTION FRAMEWORK
              </span>
            </div>
            <h2
              className="section-title"
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontFamily: 'var(--font-heading)',
                color: '#ffffff',
                fontWeight: 800,
                lineHeight: 1.2,
                letterSpacing: '-0.025em',
                margin: 0
              }}
            >
              {data.approach.heading}
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${data.approach.steps.length}, minmax(0, 1fr))`,
            gap: '1.5rem'
          }} className="case-study-steps-grid">
            {data.approach.steps.map((step, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: 'var(--radius-lg, 12px)',
                  padding: '1.75rem'
                }}
              >
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', letterSpacing: '0.08em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                  STEP {step.number}
                </div>
                <h3 style={{ fontSize: '1.15rem', color: '#ffffff', marginBottom: '0.5rem', fontWeight: 700 }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.55, margin: 0 }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05. SOLUTION BREAKDOWN */}
      <section className="section" style={{ backgroundColor: '#ffffff', paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container-wide">
          <div className="section-header text-center" style={{ marginBottom: '3rem', textAlign: 'center', maxWidth: '820px', margin: '0 auto 3rem' }}>
            <div className="badge-pill" style={{ marginBottom: '0.85rem', textAlign: 'left' }}>
              <Award size={14} color="var(--brand-blue-600, #004593)" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: 'inherit', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                MULTI-DISCIPLINARY DELIVERY
              </span>
            </div>
            <h2
              className="section-title"
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontFamily: 'var(--font-heading)',
                color: 'var(--brand-navy-950, #001238)',
                fontWeight: 800,
                lineHeight: 1.2,
                letterSpacing: '-0.025em',
                margin: 0
              }}
            >
              What HexaLearn engineered & delivered
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${data.solutionBreakdown.length}, minmax(0, 1fr))`,
            gap: '1.75rem'
          }} className="case-study-solution-grid">
            {data.solutionBreakdown.map((sol, idx) => {
              const isMiddle = idx === 1;
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: isMiddle ? '#fffdf7' : '#ffffff',
                    backgroundImage: isMiddle
                      ? 'linear-gradient(to right, rgba(217, 119, 6, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(217, 119, 6, 0.055) 1px, transparent 1px)'
                      : 'linear-gradient(to right, rgba(2, 132, 199, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(2, 132, 199, 0.045) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                    borderRadius: 'var(--radius-xl, 16px)',
                    padding: '2.25rem 2rem',
                    border: isMiddle ? '1.5px solid #facc15' : '1.5px solid var(--border-light, #e2e8f0)',
                    boxShadow: isMiddle ? '0 12px 32px rgba(234, 179, 8, 0.12)' : '0 10px 25px rgba(0, 18, 56, 0.03)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    position: 'relative'
                  }}
                >
                  <div>
                    {/* Top Row: Discipline Eyebrow */}
                    <div style={{ marginBottom: '1rem' }}>
                      <span style={{
                        fontSize: '0.78rem',
                        fontWeight: 800,
                        color: isMiddle ? '#d97706' : '#004593',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em'
                      }}>
                        DISCIPLINE 0{idx + 1}
                      </span>
                    </div>

                    {/* Discipline Title */}
                    <h3 style={{
                      fontSize: 'clamp(1.2rem, 1.8vw, 1.4rem)',
                      fontWeight: 800,
                      color: 'var(--brand-navy-950, #001238)',
                      margin: '0 0 0.75rem 0',
                      lineHeight: 1.25,
                      letterSpacing: '-0.015em'
                    }}>
                      {sol.category}
                    </h3>

                    {/* Discipline Description */}
                    <p style={{
                      fontSize: '0.925rem',
                      color: 'var(--text-secondary, #475569)',
                      lineHeight: 1.6,
                      margin: 0
                    }}>
                      {sol.description}
                    </p>
                  </div>

                  {/* Bottom Area: Divider + Deliverables */}
                  <div style={{
                    paddingTop: '1.25rem',
                    marginTop: '1.75rem',
                    borderTop: isMiddle ? '1px solid rgba(245, 158, 11, 0.28)' : '1px solid var(--border-light, #e2e8f0)'
                  }}>
                    <div style={{
                      fontSize: '0.70rem',
                      fontWeight: 800,
                      color: isMiddle ? '#b45309' : '#004593',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      marginBottom: '0.75rem'
                    }}>
                      CORE DELIVERABLES
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                      {sol.deliverables.map((d, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.88rem', color: 'var(--brand-navy-950, #001238)', fontWeight: 600, lineHeight: 1.45 }}>
                          <CheckCircle2 size={15} color={isMiddle ? '#d97706' : 'var(--brand-primary, #3E8F2A)'} style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span>{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06. VERIFIED OUTCOMES & IMPACT */}
      <section className="section section-subtle" style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container-wide">
          <div className="section-header text-center" style={{ marginBottom: '3rem', textAlign: 'center', maxWidth: '820px', margin: '0 auto 3rem' }}>
            <div className="badge-pill" style={{ marginBottom: '0.85rem', textAlign: 'left' }}>
              <TrendingUp size={14} color="var(--brand-blue-600, #004593)" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: 'inherit', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                VERIFIED RESULTS
              </span>
            </div>
            <h2
              className="section-title"
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontFamily: 'var(--font-heading)',
                color: 'var(--brand-navy-950, #001238)',
                fontWeight: 800,
                lineHeight: 1.2,
                letterSpacing: '-0.025em',
                margin: 0
              }}
            >
              Measurable business outcomes
            </h2>
          </div>

          {/* Metric Highlights Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
            gap: '1.5rem',
            marginBottom: '2.5rem'
          }}>
            {data.outcomes.metricHighlights.map((m, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: 'var(--radius-xl, 16px)',
                  padding: 'clamp(1.5rem, 3vw, 2.25rem) clamp(1.25rem, 2.5vw, 1.75rem)',
                  border: '1.5px solid var(--border-light, #e2e8f0)',
                  textAlign: 'center',
                  boxShadow: '0 10px 25px rgba(0, 45, 120, 0.04)'
                }}
              >
                <div style={{
                  fontSize: 'clamp(1.85rem, 2.6vw, 2.75rem)',
                  fontWeight: 800,
                  color: 'var(--brand-primary, #3E8F2A)',
                  lineHeight: 1.15,
                  marginBottom: '0.65rem',
                  letterSpacing: '-0.02em',
                  whiteSpace: m.value.length > 14 ? 'normal' : 'nowrap'
                }}>
                  {m.value}
                </div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--brand-navy-950, #001238)', marginBottom: '0.4rem' }}>
                  {m.label}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted, #64748b)', lineHeight: 1.45 }}>
                  {m.desc}
                </div>
              </div>
            ))}
          </div>

          {/* Qualitative Gains */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-xl, 16px)',
            padding: 'clamp(1.5rem, 3vw, 2rem) clamp(1.25rem, 3.5vw, 2.5rem)',
            border: '1.5px solid var(--border-light, #e2e8f0)'
          }}>
            <div style={{ fontSize: '0.80rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '1.25rem' }}>
              STRATEGIC ENTERPRISE GAINS
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1rem' }}>
              {data.outcomes.qualitativeGains.map((gain, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.925rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.55 }}>
                  <CheckCircle2 size={16} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{gain}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 07. TECHNOLOGY STACK & STANDARDS */}
      <section className="section" style={{ backgroundColor: '#ffffff', paddingTop: '4.5rem', paddingBottom: '4.5rem' }}>
        <div className="container-wide">
          <div style={{
            backgroundColor: 'var(--bg-secondary, #f8fafc)',
            borderRadius: 'var(--radius-xl, 16px)',
            padding: '2.5rem',
            border: '1.5px solid var(--border-light, #e2e8f0)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '2rem'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <Cpu size={22} color="var(--brand-blue-600, #004593)" />
                <h3 style={{ fontSize: 'clamp(1.25rem, 2vw, 1.5rem)', color: 'var(--brand-navy-950, #001238)', fontWeight: 800, margin: 0 }}>
                  Technology stack & delivery standards
                </h3>
              </div>
              <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary, #475569)', margin: 0 }}>
                Only technologies, platforms, and governance standards actually deployed in this engagement.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {data.techAndStandards.technologies.map((t, i) => (
                <span key={i} style={{ fontSize: '0.775rem', fontWeight: 700, padding: '0.35rem 0.75rem', borderRadius: 'var(--radius-md, 8px)', backgroundColor: '#ffffff', border: '1px solid var(--border-light, #e2e8f0)', color: 'var(--brand-navy-950, #001238)' }}>
                  {t}
                </span>
              ))}
              {data.techAndStandards.standards.map((s, i) => (
                <span key={i} style={{ fontSize: '0.775rem', fontWeight: 700, padding: '0.35rem 0.75rem', borderRadius: 'var(--radius-md, 8px)', backgroundColor: 'rgba(0, 69, 147, 0.08)', border: '1px solid rgba(0, 69, 147, 0.2)', color: 'var(--brand-blue-600, #004593)' }}>
                  {formatFacts(s)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>



      {/* 09. CONSULTATIVE CASE STUDY CTA */}
      <section className="section section-dark" style={{ backgroundColor: '#001238', backgroundImage: 'radial-gradient(ellipse 60% 50% at 50% 120%, rgba(73, 164, 41, 0.15), transparent 70%)', color: '#ffffff', textAlign: 'center', paddingTop: '5.5rem', paddingBottom: '5.5rem' }}>
        <div className="container" style={{ maxWidth: '780px' }}>
          <div className="badge-pill dark" style={{ margin: '0 auto 1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.45rem', backgroundColor: 'rgba(255, 255, 255, 0.08)', border: '1px solid rgba(255, 255, 255, 0.15)', textAlign: 'left' }}>
            <Compass size={14} color="var(--brand-cyan-300, #00d2d4)" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: 'inherit', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#ffffff' }}>
              WORKING ON A SIMILAR CHALLENGE?
            </span>
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontFamily: 'var(--font-heading)', color: '#ffffff', marginBottom: '1.25rem', lineHeight: 1.2, letterSpacing: '-0.025em', fontWeight: 800 }}>
            Let's discuss your {data.sector} requirements
          </h2>

          <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, marginBottom: '2.5rem', maxWidth: '800px', margin: '0 auto 2.5rem' }}>
            Explore how our integrated delivery squads can tailor an identical standard of execution for your organization.
          </p>

          <button
            onClick={() => onOpenConsultation(`Initiative Consultation: ${data.title}`)}
            className="btn btn-primary"
            style={{ padding: '0.85rem 1.85rem', fontSize: '15.2px', fontWeight: 700, margin: '0 auto' }}
          >
            <span>Discuss your initiative</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <style>{`
        .case-study-hero-grid > div {
          min-width: 0;
          width: 100%;
        }

        @media (max-width: 1024px) {
          .case-study-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }

        @media (max-width: 900px) {
          .case-study-challenge-grid, .case-study-steps-grid, .case-study-solution-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
