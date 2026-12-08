
import React from 'react';
import {
  CheckCircle,
  Database,
  FileCheck,
  Terminal,
  ShieldAlert,
  GitBranch,
  Code2,
  Cpu,
  Sliders,
  CheckCircle2
} from 'lucide-react';

const testingDomains = [
  {
    number: '01',
    title: 'Quality and retrieval',
    intro: 'Measure the quality of AI responses and the relevance of the knowledge behind them.',
    color: '#0284c7',
    capabilities: [
      {
        title: 'Output quality evaluation',
        description: 'Assess semantic relevance, completeness, tone consistency, and adherence to defined brand criteria.',
        assurance: 'Standardized rubric scoring',
        chip: 'Response quality',
        icon: CheckCircle
      },
      {
        title: 'RAG retrieval validation',
        description: 'Check whether vector databases retrieve appropriate semantic documents, passages, and supporting metadata.',
        assurance: 'High-precision recall benchmarks',
        chip: 'RAG precision',
        icon: Database
      }
    ]
  },
  {
    number: '02',
    title: 'Trust and security',
    intro: 'Validate factual grounding and challenge AI systems against adversarial inputs.',
    color: '#d97706',
    capabilities: [
      {
        title: 'Grounded response & hallucination testing',
        description: 'Evaluate whether generated answers are strictly grounded in retrieved enterprise knowledge and flag fabrications.',
        assurance: 'Factual consistency gating',
        chip: 'Hallucination guard',
        icon: FileCheck
      },
      {
        title: 'Prompt injection & jailbreak testing',
        description: 'Probe AI models with direct prompt injection, jailbreaking vectors, roleplay traps, and boundary circumvention.',
        assurance: 'Zero jailbreak vulnerability',
        chip: 'Adversarial red-team',
        icon: Terminal
      }
    ]
  },
  {
    number: '03',
    title: 'Safety and reliability',
    intro: 'Check policy compliance and maintain consistent behavior across AI model updates.',
    color: '#49a429',
    capabilities: [
      {
        title: 'Safety & policy guardrails',
        description: 'Evaluate PII leakage prevention, toxicity filtering, refusal behavior, and safe fallback handling.',
        assurance: 'Strict enterprise policy guard',
        chip: 'Safety guardrails',
        icon: ShieldAlert
      },
      {
        title: 'AI model regression testing',
        description: 'Compare LLM outputs against fixed golden evaluation datasets after model, prompt, or vector index updates.',
        assurance: 'Golden dataset diff analysis',
        chip: 'Model regression',
        icon: GitBranch
      }
    ]
  },
  {
    number: '04',
    title: 'Integration and performance',
    intro: 'Verify connected tools, structured outputs, response speed, and workload capacity.',
    color: '#635bdb',
    capabilities: [
      {
        title: 'Tool & function calling accuracy',
        description: 'Verify structured JSON output formats, schema conformance, API parameter extraction, and tool invocation logic.',
        assurance: '100% schema match rate',
        chip: 'Tool execution',
        icon: Code2
      },
      {
        title: 'Model latency & throughput benchmarking',
        description: 'Benchmark inference speed, concurrent request queues, cold starts, and token generation velocities.',
        assurance: 'High-concurrency SLA verification',
        chip: 'Latency benchmarking',
        icon: Cpu
      }
    ]
  }
];

export const AiTestingCapabilities: React.FC = () => {
  return (
    <section id="section-capabilities" className="ai-framework">
      <style>{`
        .ai-framework {
          padding: clamp(3.5rem, 5.5vw, 5rem) 0;
          background: #fff;
          border-bottom: 1px solid #e2e8f0;
          font-family: var(--font-sans, Inter, sans-serif);
        }

        .ai-framework-container {
          max-width: var(--container-wide, 1440px);
          margin: 0 auto;
          padding: 0 1.5rem;
          box-sizing: border-box;
        }

        .ai-framework-header {
          max-width: 840px;
          margin: 0 auto clamp(2.5rem, 4vw, 3.5rem);
          text-align: center;
        }

        .ai-framework-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: .45rem;
          padding: .4rem .95rem;
          margin-bottom: 1.25rem;
          border: 1px solid #bbf7d0;
          border-radius: 9999px;
          background: #f0fdf4;
          color: #15803d;
          font-size: .8rem;
          font-weight: 800;
          letter-spacing: .06em;
          text-transform: uppercase;
        }

        .ai-framework-header h2 {
          margin: 0 auto 1.15rem;
          color: #000c22;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: -.025em;
        }

        .ai-framework-header p {
          max-width: 800px;
          margin: 0 auto;
          color: #475467;
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
        }

        .ai-framework-body {
          border-top: 1px solid #dfe5ec;
        }

        .ai-domain {
          display: grid;
          grid-template-columns: minmax(min(100%, 210px), .72fr) minmax(0, 1.8fr);
          gap: clamp(1.5rem, 3vw, 3.5rem);
          padding: 2rem 0;
          border-bottom: 1px solid #dfe5ec;
        }

        .ai-domain-heading {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
        }

        .ai-domain-number {
          flex: 0 0 38px;
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          font-size: .78rem;
          font-weight: 800;
          font-variant-numeric: tabular-nums;
        }

        .ai-domain-heading h3 {
          margin: .15rem 0 .55rem;
          color: #000c22;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: 1.22rem;
          font-weight: 800;
          line-height: 1.3;
          letter-spacing: -.02em;
        }

        .ai-domain-heading p {
          max-width: 270px;
          margin: 0;
          color: #64748b;
          font-size: .87rem;
          line-height: 1.65;
        }

        .ai-domain-capabilities {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: clamp(1.5rem, 3vw, 3rem);
        }

        .ai-domain-capability {
          min-width: 0;
          padding: .15rem 0;
        }

        .ai-capability-top {
          display: flex;
          align-items: center;
          gap: .8rem;
          margin-bottom: .8rem;
        }

        .ai-capability-icon {
          width: 39px;
          height: 39px;
          flex: 0 0 39px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
        }

        .ai-capability-chip {
          display: inline-flex;
          align-items: center;
          min-height: 25px;
          padding: .25rem .6rem;
          border-radius: 999px;
          font-size: .69rem;
          font-weight: 800;
          letter-spacing: .02em;
        }

        .ai-domain-capability h4 {
          margin: 0 0 .55rem;
          color: #000c22;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: 1.08rem;
          font-weight: 800;
          line-height: 1.4;
          letter-spacing: -.015em;
        }

        .ai-domain-capability > p {
          margin: 0;
          color: #526174;
          font-size: .89rem;
          line-height: 1.7;
        }

        .ai-capability-assurance {
          display: flex;
          align-items: center;
          gap: .5rem;
          margin-top: 1rem;
          color: #334155;
          font-size: .78rem;
          font-weight: 700;
          line-height: 1.45;
        }

        .ai-capability-assurance svg {
          flex-shrink: 0;
        }

        .ai-framework-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding-top: 1.5rem;
        }

        .ai-framework-footer p {
          margin: 0;
          color: #64748b;
          font-size: .82rem;
          line-height: 1.6;
        }

        .ai-framework-footer strong {
          color: #000c22;
          font-weight: 800;
        }

        .ai-framework-count {
          display: inline-flex;
          align-items: center;
          gap: .5rem;
          white-space: nowrap;
          color: #475569;
          font-size: .78rem;
          font-weight: 800;
        }

        .ai-framework-count span {
          color: #49a429;
        }

        @media (max-width: 900px) {
          .ai-domain {
            grid-template-columns: minmax(min(100%, 180px), .65fr) minmax(0, 1.6fr);
            gap: 1.5rem;
          }

          .ai-domain-capabilities {
            gap: 1.5rem;
          }
        }

        @media (max-width: 680px) {
          .ai-framework-container {
            padding: 0 1.15rem;
          }

          .ai-domain {
            grid-template-columns: 1fr;
            gap: 1.5rem;
            padding: 1.6rem 0;
          }

          .ai-domain-heading p {
            max-width: 500px;
          }

          .ai-domain-capabilities {
            grid-template-columns: 1fr;
            gap: 1.5rem;
            padding-left: 3.15rem;
          }

          .ai-domain-capability + .ai-domain-capability {
            padding-top: 1.35rem;
            border-top: 1px dashed #dfe5ec;
          }

          .ai-framework-footer {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (max-width: 420px) {
          .ai-domain-capabilities {
            padding-left: 0;
          }

          .ai-domain-heading h3 {
            font-size: 1.12rem;
          }
        }
      `}</style>

      <div className="ai-framework-container">
        <header className="ai-framework-header">
          <div className="badge-pill" style={{ marginBottom: '1.2rem' }}>
            <Sliders size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>CORE QUALITY ENGINEERING CAPABILITIES</span>
          </div>

          <h2>
            Evaluate AI behavior beyond conventional testing
          </h2>

          <p>
            Systematic evaluation frameworks designed to measure
            retrieval precision, factual grounding, and adversarial resilience.
          </p>
        </header>

        <div className="ai-framework-body">
          {testingDomains.map((domain) => (
            <div className="ai-domain" key={domain.number}>
              <div className="ai-domain-heading">
                <span
                  className="ai-domain-number"
                  style={{
                    color: domain.color,
                    background: `${domain.color}12`
                  }}
                >
                  {domain.number}
                </span>

                <div>
                  <h3>{domain.title}</h3>
                  <p>{domain.intro}</p>
                </div>
              </div>

              <div className="ai-domain-capabilities">
                {domain.capabilities.map((capability) => {
                  const Icon = capability.icon;

                  return (
                    <article
                      className="ai-domain-capability"
                      key={capability.title}
                    >
                      <div className="ai-capability-top">
                        <span
                          className="ai-capability-icon"
                          style={{
                            color: domain.color,
                            background: `${domain.color}10`
                          }}
                        >
                          <Icon size={21} strokeWidth={1.9} />
                        </span>

                        <span
                          className="ai-capability-chip"
                          style={{
                            color: domain.color,
                            background: `${domain.color}0d`,
                            border: `1px solid ${domain.color}25`
                          }}
                        >
                          {capability.chip}
                        </span>
                      </div>

                      <h4>{capability.title}</h4>

                      <p>{capability.description}</p>

                      <div className="ai-capability-assurance">
                        <CheckCircle2
                          size={15}
                          color={domain.color}
                        />
                        <span>{capability.assurance}</span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="ai-framework-footer">
          <p>
            <strong>End-to-end AI Quality Assurance</strong> —
            from response evaluation to production performance.
          </p>

          <div className="ai-framework-count">
            <span>08</span> testing capabilities
            <span>·</span>
            04 testing domains
          </div>
        </div>
      </div>
    </section>
  );
};
