import React, { useState } from 'react';
import { HelpCircle } from 'lucide-react';

export const ThreeDAnimationFaq: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const faqs = [
  {
    "question": "What is 3D product and industrial animation used for?",
    "answer": "It can demonstrate product features, visualize machinery, explain assembly, illustrate industrial processes, and support technical training."
  },
  {
    "question": "Can you work from CAD files or technical drawings?",
    "answer": "Yes. We can assess available CAD files, drawings, reference images, and technical documentation to determine the modeling requirements."
  },
  {
    "question": "Can you create exploded-view animations?",
    "answer": "Yes. Where the source geometry and technical information permit, we can animate components separating and reassembling to explain product structure."
  },
  {
    "question": "Can 3D animation support industrial training?",
    "answer": "Yes. It can visualize equipment operation, procedures, component relationships, and processes that may be difficult to film directly."
  },
  {
    "question": "What affects project time and cost?",
    "answer": "Model complexity, accuracy requirements, animation duration, scene detail, rendering needs, and revision scope all influence the estimate."
  }
];

  return (
    <section
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 24px',
        borderTop: '1px solid #edf1f5'
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: 0.35,
          backgroundImage:
            'linear-gradient(rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.035) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'linear-gradient(to bottom, black, transparent 85%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 85%)'
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto'
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '0.75fr 1.25fr',
            gap: '70px',
            alignItems: 'end',
            marginBottom: '48px'
          }}
          className="faq-header"
        >
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.35rem 0.9rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: 'rgba(0, 69, 147, 0.08)',
                border: '1px solid rgba(0, 69, 147, 0.15)',
                color: '#3E8F2A',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '15px'
              }}
            >
              <HelpCircle size={14} color="#3E8F2A" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>

            <h2
              style={{
                margin: 0,
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                lineHeight: 1.18,
                letterSpacing: '-0.025em',
                fontWeight: 800,
                color: 'var(--brand-navy-950, #000c22)',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              3D product & industrial animation questions
            </h2>
          </div>

          <div style={{ maxWidth: '570px', paddingBottom: '4px' }}>
            <p
              style={{
                margin: 0,
                color: 'var(--text-secondary, #334155)',
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                lineHeight: 1.65,
                fontWeight: 400,
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Essential answers about 3d product & industrial animation scoping, creative asset delivery, source files, and brand adherence.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '18px' }}>
              <span
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                        flexShrink: 0,
                  background: '#22c55e',
                  boxShadow: '0 0 0 5px rgba(34,197,94,0.10)'
                }}
              />
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  color: '#000000',
                  textTransform: 'uppercase',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                MULTIMEDIA & CREATIVE GOVERNANCE
              </span>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #dfe6ec' }}>
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;

            return (
              <div
                key={idx}
                className={`faq-row ${isOpen ? 'faq-row-active' : ''}`}
                style={{
                  position: 'relative',
                  borderBottom: '1px solid #dfe6ec',
                  transition: 'background 0.25s ease'
                }}
              >
                {isOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: '14px',
                      bottom: '14px',
                      width: '3px',
                      borderRadius: '0 4px 4px 0',
                      background: 'linear-gradient(to bottom, #22c55e, #15803d)',
                      boxShadow: '0 0 12px rgba(34,197,94,0.22)'
                    }}
                  />
                )}

                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  style={{
                    width: '100%',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    display: 'grid',
                    gridTemplateColumns: '48px 1fr',
                    alignItems: 'center',
                    textAlign: 'left',
                    padding: '20px 8px 20px 20px',
                    gap: '16px',
                    gridAutoFlow: 'column'
                  }}
                >
                  <span
                    style={{
                      fontSize: '12.5px',
                      fontWeight: 800,
                      color: isOpen ? '#16a34a' : '#94a3b8',
                      letterSpacing: '0.08em'
                    }}
                  >
                    {idx < 9 ? `0${idx + 1}` : idx + 1}
                  </span>

                  <span
                    style={{
                      fontSize: '15.5px',
                      lineHeight: 1.45,
                      fontWeight: 700,
                      color: isOpen ? '#071426' : '#1e293b',
                      paddingRight: '10px',
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                    }}
                  >
                    {faq.question}
                  </span>

                  <span
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      border: isOpen ? '1px solid #22c55e' : '1px solid #d5dee7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isOpen ? '#15803d' : '#64748b',
                      fontSize: '17px',
                      fontWeight: 400,
                      background: isOpen ? 'rgba(34,197,94,0.06)' : '#ffffff',
                      transition: 'all 0.25s ease'
                    }}
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '48px 1fr',
                      gap: '16px',
                      padding: '0 20px 22px 20px'
                    }}
                    className="faq-answer"
                  >
                    <div />
                    <div style={{ borderLeft: '1px solid #dce5df', paddingLeft: '20px', width: '100%', maxWidth: '100%' }}>
                      <div style={{ width: '28px', height: '2px', background: '#22c55e', marginBottom: '11px' }} />
                      <p
                        style={{
                          margin: 0,
                          fontSize: '0.925rem',
                          lineHeight: 1.7,
                          fontWeight: 400,
                          color: 'var(--text-secondary, #475569)',
                          fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                        }}
                      >
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '28px',
            paddingTop: '4px'
          }}
          className="faq-bottom"
        >
          <span
            style={{
              fontSize: '13px',
              fontWeight: 800,
              color: '#000000',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            CLEAR ANSWERS. BETTER DECISIONS.
          </span>

          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              fontSize: '13px',
              fontWeight: 800,
              color: '#000000',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%',
                        flexShrink: 0, background: '#22c55e' }} />
            READY TO SCOPE
          </span>
        </div>
      </div>

      <style>{`
        @media (max-width: 800px) {
          .faq-header {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
            margin-bottom: 38px !important;
          }
        }
        @media (max-width: 600px) {
          .faq-header h2 {
            font-size: clamp(1.75rem, 6vw, 2.25rem) !important;
          }
          .faq-row button {
            grid-template-columns: 32px 1fr 34px !important;
            gap: 10px !important;
            padding: 18px 4px 18px 16px !important;
          }
          .faq-answer {
            grid-template-columns: 32px 1fr !important;
            gap: 10px !important;
            padding: 0 20px 20px 16px !important;
          }
          /* Fixed: preserved answer on mobile/tablet */
          .faq-answer > div:nth-child(2) {
            padding-left: 15px !important;
          }
          .faq-row button > span:nth-child(2) {
            font-size: 14px !important;
          }
          .faq-bottom {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 12px !important;
          }
        }
      `}</style>
    </section>
  );
};
