import React from 'react';
import {
  Bot,
  Database,
  FileSearch,
  Workflow,
  Sliders,
  Check
} from 'lucide-react';

export const AiCapabilities: React.FC = () => {
  const capabilities = [
    {
      step: '01',
      title: 'AI assistants and copilots',
      description: 'Build context-aware conversational copilots embedded within your web, mobile, or enterprise applications that guide employees and customers through complex workflows.',
      deliverables: [
        'Domain-specific conversational interfaces',
        'Multi-turn dialog memory with session controls',
        'Human-in-the-loop escalation triggers',
        'WCAG, ADA, and 508 compliance validated embedded widgets'
      ],
      iconBg: 'rgba(62, 143, 42, 0.08)',
      iconColor: 'var(--brand-primary, #3E8F2A)',
      badgeBorder: '1px solid rgba(62, 143, 42, 0.22)',
      hoverGlow: 'rgba(62, 143, 42, 0.12)',
      icon: Bot
    },
    {
      step: '02',
      title: 'Retrieval-Augmented Generation (RAG)',
      description: 'Connect foundation models (Anthropic Claude, OpenAI, Llama\u00A03) directly to proprietary enterprise data without expensive fine-tuning or risking sensitive IP exposure.',
      deliverables: [
        'Hybrid search pipelines (Dense vector + BM25 keyword)',
        'Semantic chunking and contextual embeddings',
        'Real-time document citation and source attribution',
        'Guardrails to detect and prevent hallucinations'
      ],
      iconBg: 'rgba(0, 34, 79, 0.06)',
      iconColor: 'var(--brand-navy-900, #001738)',
      badgeBorder: '1px solid rgba(0, 34, 79, 0.16)',
      hoverGlow: 'rgba(0, 34, 79, 0.1)',
      icon: Database
    },
    {
      step: '03',
      title: 'Document intelligence and extraction',
      description: 'Automatically parse, summarize, classify, and extract structured JSON data from messy enterprise contracts, financial invoices, compliance filings, and clinical records.',
      deliverables: [
        'Multi-modal Optical Character Recognition (OCR) for scanned PDFs and forms',
        'Structured key-value extraction and schema validation',
        'Automated redlining and discrepancy flagging',
        'Batch processing pipelines with confidence scoring'
      ],
      iconBg: 'rgba(245, 158, 11, 0.08)',
      iconColor: '#d97706',
      badgeBorder: '1px solid rgba(245, 158, 11, 0.25)',
      hoverGlow: 'rgba(245, 158, 11, 0.12)',
      icon: FileSearch
    },
    {
      step: '04',
      title: 'AI workflow automation',
      description: 'Orchestrate autonomous agentic workflows that summarize customer inquiries, cross-reference database records, verify policy rules, and trigger external API actions.',
      deliverables: [
        'Multi-agent workflow orchestration with LangGraph/CrewAI',
        'Tool-calling pipelines connecting ERP and CRM APIs',
        'Deterministic validation gates and rollback runbooks',
        'Comprehensive audit logs for every AI decision'
      ],
      iconBg: 'rgba(73, 164, 41, 0.08)',
      iconColor: 'var(--brand-accent, #49A429)',
      badgeBorder: '1px solid rgba(73, 164, 41, 0.25)',
      hoverGlow: 'rgba(73, 164, 41, 0.12)',
      icon: Workflow
    }
  ];

  return (
    <section
      id="section-capabilities"
      style={{
        backgroundColor: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative'
      }}
    >
      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          boxSizing: 'border-box'
        }}
      >
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Sliders size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>APPLIED AI CAPABILITIES</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              color: 'var(--brand-navy-950, #000c22)',
              letterSpacing: '-0.025em',
              marginBottom: '1rem',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            Intelligence built around your use case
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: 'var(--text-secondary, #334155)',
              maxWidth: '800px',
              margin: '0 auto',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            HexaLearn engineers reliable AI applications designed around your specific business ontology, security boundaries, and operational workflows.
          </p>
        </div>

        {/* 4-Card Capability Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '1.75rem'
          }}
        >
          {capabilities.map((cap, idx) => {
            const IconComp = cap.icon;
            return (
              <div
                key={idx}
                style={{
                  borderRadius: '16px',
                  border: '1px solid #e2e8f0',
                  backgroundColor: '#ffffff',
                  padding: 'clamp(1.5rem, 2.5vw, 2rem)',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.25s ease',
                  cursor: 'default'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(62, 143, 42, 0.35)';
                  e.currentTarget.style.boxShadow = `0 12px 28px ${cap.hoverGlow}`;
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.04)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '10px',
                      backgroundColor: cap.iconBg,
                      color: cap.iconColor,
                      border: cap.badgeBorder,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1rem',
                      fontWeight: 800,
                      marginBottom: '1.25rem',
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                    }}
                  >
                    <IconComp size={20} color={cap.iconColor} />
                  </div>

                  <h3
                    style={{
                      fontSize: 'clamp(1.25rem, 2vw, 1.45rem)',
                      fontWeight: 700,
                      color: 'var(--brand-navy-950, #000c22)',
                      marginBottom: '0.75rem',
                      lineHeight: 1.3,
                      minHeight: '3.4rem',
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                    }}
                  >
                    {cap.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.95rem',
                      color: 'var(--text-secondary, #334155)',
                      lineHeight: 1.6,
                      marginBottom: '1.5rem',
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                    }}
                  >
                    {cap.description}
                  </p>
                </div>

                <div>
                  <div
                    style={{
                      fontSize: '0.69rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: 'var(--text-muted, #64748b)',
                      marginBottom: '0.75rem'
                    }}
                  >
                    CORE DELIVERABLES:
                  </div>

                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.55rem'
                    }}
                  >
                    {cap.deliverables.map((deliv, dIdx) => (
                      <li
                        key={dIdx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.55rem',
                          fontSize: '0.825rem',
                          fontWeight: 600,
                          color: 'var(--brand-navy-950, #001738)',
                          lineHeight: 1.45,
                          fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                        }}
                      >
                        <span
                          style={{
                            color: 'var(--brand-primary, #3E8F2A)',
                            fontWeight: 700,
                            flexShrink: 0,
                            marginTop: '1px'
                          }}
                        >
                          ✓
                        </span>
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
