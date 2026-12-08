import React from 'react';
import { 
  Bot, 
  Sparkles, 
  Cpu, 
  MessageSquareCode, 
  BrainCircuit, 
  FileCheck, 
  ArrowRight, 
  CheckCircle2 
} from 'lucide-react';

interface PracticalAIProps {
  onOpenConsultation: (aiFocus: string) => void;
}

export const PracticalAI: React.FC<PracticalAIProps> = ({ onOpenConsultation }) => {
  const aiSolutions = [
    {
      title: 'AI-Assisted eLearning Authoring',
      icon: 'BrainCircuit',
      desc: 'Accelerating curriculum drafting, scenario variation generation, and quiz creation while preserving strict instructional designer review.'
    },
    {
      title: 'Intelligent Knowledge & Chatbots',
      icon: 'MessageSquareCode',
      desc: 'Retrieval-Augmented Generation (RAG) chatbots integrated with corporate documentation, SOPs, and LMS course catalogs for instant answers.'
    },
    {
      title: 'Multilingual AI Localization & Voice',
      icon: 'Bot',
      desc: 'AI-assisted initial script translation and synthetic voiceover generation, reviewed and refined by native linguistic specialists.'
    },
    {
      title: 'Predictive Learning Analytics & QA',
      icon: 'FileCheck',
      desc: 'Automated test suite generation for software QA and predictive drop-off modeling to improve learner retention.'
    }
  ];

  return (
    <section id="practical-ai" className="section" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
      <div className="container-wide">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill">
            <Bot size={14} color="var(--brand-blue-600)" />
            <span>Pragmatic Applied Intelligence</span>
          </div>
          <h2 className="section-title">
            AI that works within real business and learning experiences
          </h2>
          <p className="section-description">
            We avoid speculative hype. We focus on practical, enterprise-grade AI applications that improve turnaround times, automate repetitive workflows, and empower human teams.
          </p>
        </div>

        {/* 4 Pragmatic AI Cards Grid */}
        <div className="grid-4" style={{ gap: '1.15rem', marginBottom: '1.75rem' }}>
          {aiSolutions.map((sol, idx) => (
            <div
              key={idx}
              className="card"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.35rem',
                border: '1px solid var(--border-light)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.25s ease'
              }}
            >
              <div>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(0, 210, 212, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1rem'
                }}>
                  <Cpu size={20} color="var(--brand-blue-600)" />
                </div>
                <h4 style={{ fontSize: '1.05rem', color: 'var(--brand-navy-950)', marginBottom: '0.35rem' }}>
                  {sol.title}
                </h4>
                <p style={{ fontSize: '0.835rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  {sol.desc}
                </p>
              </div>

              <div style={{ marginTop: '1.15rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-light)' }}>
                <button
                  onClick={() => onOpenConsultation(sol.title)}
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: 'var(--brand-blue-600)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  <span>Inquire Solution</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Responsible AI Discipline Statement */}
        <div style={{
          padding: '1.15rem 1.5rem',
          borderRadius: 'var(--radius-lg)',
          backgroundColor: 'rgba(0, 69, 147, 0.03)',
          border: '1px solid rgba(0, 69, 147, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.85rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flex: 1, minWidth: '280px' }}>
            <Sparkles size={18} color="var(--brand-blue-600)" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 600, lineHeight: 1.45 }}>
              Human-in-the-Loop Governance: Every AI workflow is validated by our certified instructional designers, QA engineers, and subject matter experts.
            </span>
          </div>
          <button
            onClick={() => onOpenConsultation('Enterprise AI Integration')}
            className="btn btn-primary"
            style={{ padding: '0.55rem 1.15rem', fontSize: '0.82rem' }}
          >
            <span>Consult AI Strategy</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </section>
  );
};
