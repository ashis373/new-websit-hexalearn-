import React, { useState } from 'react';
import {
  Compass,
  Layout,
  Code2,
  ShieldCheck,
  Rocket,
  CheckCircle2,
  ArrowRight,
  Layers,
  Cpu,
  Database,
  Terminal,
  Server,
  Cloud,
  Lock,
  GitBranch,
  Gauge
} from 'lucide-react';

export const WebAppProcess: React.FC = () => {
  const [activeStage, setActiveStage] = useState<number>(0);

  const phases = [
    {
      step: '01',
      phaseName: 'PHASE 01',
      shortTitle: 'Discovery & arch',
      timeline: 'Weeks 1 – 2',
      title: 'Discovery & system architecture',
      tagline: 'Laying an unshakeable architectural foundation before writing code.',
      description:
        'We deep-dive into your business workflows, define functional requirements, map data models, and architect high-throughput system topology ensuring modularity and enterprise scalability.',
      deliverables: [
        'System architecture RFC',
        'Database schema & ERD',
        'API contract specifications',
        'Technical feasibility matrix'
      ],
      techStack: ['Domain-driven design', 'C4 model', 'PostgreSQL schema', 'OpenAPI 3.0'],
      renderVisual: () => (
        <div className="flow-visual-box">
          <div className="flow-visual-header">
            <div className="flow-visual-dots">
              <span style={{ backgroundColor: '#EF4444' }} />
              <span style={{ backgroundColor: '#F59E0B' }} />
              <span style={{ backgroundColor: '#16A34A' }} />
            </div>
            <span className="flow-visual-title">architecture-rfc.schema</span>
            <span className="flow-badge-verified">VALIDATED</span>
          </div>
          <div className="flow-visual-body">
            {/* SVG Architecture Diagram */}
            <svg width="100%" height="130" viewBox="0 0 300 130" fill="none">
              {/* Circuit Grid Background */}
              <line x1="0" y1="35" x2="300" y2="35" stroke="#1E293B" strokeWidth="0.75" strokeDasharray="3 3" />
              <line x1="0" y1="85" x2="300" y2="85" stroke="#1E293B" strokeWidth="0.75" strokeDasharray="3 3" />
              <line x1="100" y1="0" x2="100" y2="130" stroke="#1E293B" strokeWidth="0.75" strokeDasharray="3 3" />
              <line x1="200" y1="0" x2="200" y2="130" stroke="#1E293B" strokeWidth="0.75" strokeDasharray="3 3" />

              {/* Connecting Flow Lines */}
              <line x1="86" y1="59" x2="110" y2="59" stroke="#16A34A" strokeWidth="1.75" strokeDasharray="4 3" />
              <line x1="190" y1="59" x2="214" y2="59" stroke="#38BDF8" strokeWidth="1.75" strokeDasharray="4 3" />

              {/* Node 1: Client / Domain */}
              <rect x="10" y="38" width="76" height="42" rx="8" fill="#0B1B36" stroke="#38BDF8" strokeWidth="1.5" />
              <text x="48" y="56" fill="#38BDF8" fontSize="9" fontWeight="700" fontFamily="var(--font-sans, system-ui, sans-serif)" textAnchor="middle">DOMAIN</text>
              <text x="48" y="69" fill="#94A3B8" fontSize="8" fontFamily="var(--font-sans, system-ui, sans-serif)" textAnchor="middle">Requirements</text>

              {/* Node 2: Core Microservices Gateway */}
              <rect x="110" y="32" width="80" height="54" rx="8" fill="#08281A" stroke="#16A34A" strokeWidth="1.75" />
              <text x="150" y="55" fill="#16A34A" fontSize="9" fontWeight="700" fontFamily="var(--font-sans, system-ui, sans-serif)" textAnchor="middle">GATEWAY</text>
              <text x="150" y="68" fill="#86EFAC" fontSize="8" fontFamily="var(--font-sans, system-ui, sans-serif)" textAnchor="middle">API contracts</text>

              {/* Node 3: Storage & Schema */}
              <rect x="214" y="38" width="76" height="42" rx="8" fill="#0B1B36" stroke="#38BDF8" strokeWidth="1.5" />
              <text x="252" y="56" fill="#38BDF8" fontSize="9" fontWeight="700" fontFamily="var(--font-sans, system-ui, sans-serif)" textAnchor="middle">DATA</text>
              <text x="252" y="69" fill="#94A3B8" fontSize="8" fontFamily="var(--font-sans, system-ui, sans-serif)" textAnchor="middle">Postgres/Redis</text>
            </svg>
          </div>
        </div>
      )
    },
    {
      step: '02',
      phaseName: 'PHASE 02',
      shortTitle: 'UI/UX & design',
      timeline: 'Weeks 2 – 4',
      title: 'UI/UX design system & prototyping',
      tagline: 'Translating complex workflows into intuitive, high-conversion interfaces.',
      description:
        'We engineer unified design systems with reusable atomic UI components, responsive layouts, interactive Figma click-through prototypes, and strict WCAG, ADA, and 508 compliance.',
      deliverables: [
        'Component design tokens',
        'Interactive Figma prototype',
        'Mobile & desktop responsive matrix',
        'User testing & heuristic report'
      ],
      techStack: ['Figma tokens', 'Atomic design', 'Tailwind/CSS modules', 'WCAG, ADA, and 508 compliance'],
      renderVisual: () => (
        <div className="flow-visual-box">
          <div className="flow-visual-header">
            <div className="flow-visual-dots">
              <span style={{ backgroundColor: '#EF4444' }} />
              <span style={{ backgroundColor: '#F59E0B' }} />
              <span style={{ backgroundColor: '#16A34A' }} />
            </div>
            <span className="flow-visual-title">design-system.tokens</span>
            <span className="flow-badge-verified">FIGMA SYNC</span>
          </div>
          <div className="flow-visual-body">
            {/* UI Component System Preview */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '12px' }}>
              <div style={{ background: '#0B1E36', border: '1px solid #38BDF8', borderRadius: '6px', padding: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: '0.65rem', color: '#94A3B8', marginBottom: '3px' }}>Primary Brand</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%',
                        flexShrink: 0, background: '#16A34A' }} />
                  <span style={{ fontSize: '0.72rem', color: '#FFFFFF', fontWeight: 700, fontFamily: 'var(--font-sans, system-ui, sans-serif)' }}>#16A34A</span>
                </div>
              </div>
              <div style={{ background: '#0B1E36', border: '1px solid #1E293B', borderRadius: '6px', padding: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: '0.65rem', color: '#94A3B8', marginBottom: '3px' }}>Accent Sky</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%',
                        flexShrink: 0, background: '#38BDF8' }} />
                  <span style={{ fontSize: '0.72rem', color: '#FFFFFF', fontWeight: 700, fontFamily: 'var(--font-sans, system-ui, sans-serif)' }}>#38BDF8</span>
                </div>
              </div>
              <div style={{ background: '#0B1E36', border: '1px solid #1E293B', borderRadius: '6px', padding: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: '0.65rem', color: '#94A3B8', marginBottom: '3px' }}>Typography</div>
                <span style={{ fontSize: '0.72rem', color: '#38BDF8', fontWeight: 700, fontFamily: 'var(--font-sans, system-ui, sans-serif)' }}>Inter/Plus Jakarta</span>
              </div>
            </div>
            {/* Mini Wireframe Representation */}
            <div style={{ background: '#050D1A', border: '1px solid #1E293B', borderRadius: '8px', padding: '12px', display: 'flex', gap: '10px', alignItems: 'center' }}>
              <div style={{ width: '32%', height: '28px', background: '#0B231A', border: '1px solid #16A34A', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#16A34A', fontSize: '0.7rem', fontWeight: 800 }}>
                Button.Active
              </div>
              <div style={{ flex: 1, height: '8px', background: '#1E293B', borderRadius: '4px' }} />
              <div style={{ width: '22px', height: '22px', borderRadius: '50%',
                        flexShrink: 0, border: '1.5px solid #38BDF8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#38BDF8', fontSize: '0.7rem', fontWeight: 700 }}>✓</div>
            </div>
          </div>
        </div>
      )
    },
    {
      step: '03',
      phaseName: 'PHASE 03',
      shortTitle: 'Full-stack & APIs',
      timeline: 'Weeks 4 – 10',
      title: 'Core full-stack & API engineering',
      tagline: 'High-performance code built for modularity, speed, and real-time scale.',
      description:
        'Our senior engineers develop frontend applications (React/Next.js), high-throughput backend APIs, microservices, and database pipelines using clean architecture principles, automated linting, and strict type safety.',
      deliverables: [
        'Modular frontend application',
        'High-throughput microservices',
        'Secure OAuth2/RBAC auth',
        'Real-time WebSocket engine'
      ],
      techStack: ['Next.js 15', 'TypeScript', 'Node/Go/Python', 'PostgreSQL/Prisma', 'Redis'],
      renderVisual: () => (
        <div className="flow-visual-box">
          <div className="flow-visual-header">
            <div className="flow-visual-dots">
              <span style={{ backgroundColor: '#EF4444' }} />
              <span style={{ backgroundColor: '#F59E0B' }} />
              <span style={{ backgroundColor: '#16A34A' }} />
            </div>
            <span className="flow-visual-title">server/api/route.ts</span>
            <span className="flow-badge-verified">200 OK • 18ms</span>
          </div>
          <div className="flow-visual-body" style={{ fontFamily: 'var(--font-sans, system-ui, sans-serif)', fontSize: '0.76rem', lineHeight: 1.6 }}>
            <div style={{ display: 'flex', gap: '12px' }}>
              <span style={{ color: '#475569' }}>1</span>
              <div>
                <span style={{ color: '#38BDF8' }}>export async function </span>
                <span style={{ color: '#16A34A', fontWeight: 700 }}>GET</span>
                <span style={{ color: '#F8FAFC' }}>(req: Request) &#123;</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <span style={{ color: '#475569' }}>2</span>
              <div style={{ paddingLeft: '0.75rem' }}>
                <span style={{ color: '#94A3B8' }}>const </span>
                <span style={{ color: '#F8FAFC' }}>auth = </span>
                <span style={{ color: '#38BDF8' }}>await </span>
                <span style={{ color: '#16A34A' }}>verifySession</span>
                <span style={{ color: '#F8FAFC' }}>(req);</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <span style={{ color: '#475569' }}>3</span>
              <div style={{ paddingLeft: '0.75rem' }}>
                <span style={{ color: '#94A3B8' }}>const </span>
                <span style={{ color: '#F8FAFC' }}>data = </span>
                <span style={{ color: '#38BDF8' }}>await </span>
                <span style={{ color: '#F8FAFC' }}>db.</span>
                <span style={{ color: '#16A34A' }}>pipeline</span>
                <span style={{ color: '#F8FAFC' }}>.pull();</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <span style={{ color: '#475569' }}>4</span>
              <div style={{ paddingLeft: '0.75rem' }}>
                <span style={{ color: '#38BDF8' }}>return </span>
                <span style={{ color: '#F8FAFC' }}>Response.</span>
                <span style={{ color: '#16A34A' }}>json</span>
                <span style={{ color: '#F8FAFC' }}>(&#123; status: </span>
                <span style={{ color: '#16A34A' }}>'success'</span>
                <span style={{ color: '#F8FAFC' }}>, data &#125;);</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      step: '04',
      phaseName: 'PHASE 04',
      shortTitle: 'QA & security',
      timeline: 'Weeks 8 – 11',
      title: 'QA automation, security, & audits',
      tagline: 'Zero-compromise security validation and end-to-end testing.',
      description:
        'We execute comprehensive automated testing suites (unit, integration, & E2E), security vulnerability penetration testing, load testing for concurrency surges, and strict OWASP & SOC 2 compliance verification.',
      deliverables: [
        'Automated E2E test suite (Playwright)',
        'OWASP Top 10 security audit',
        'Load test benchmarks (100k req/s)',
        'Vulnerability remediation report'
      ],
      techStack: ['Playwright', 'Jest', 'OWASP ZAP', 'k6 load testing', 'Snyk security'],
      renderVisual: () => (
        <div className="flow-visual-box">
          <div className="flow-visual-header">
            <div className="flow-visual-dots">
              <span style={{ backgroundColor: '#EF4444' }} />
              <span style={{ backgroundColor: '#F59E0B' }} />
              <span style={{ backgroundColor: '#16A34A' }} />
            </div>
            <span className="flow-visual-title">security-audit-suite</span>
            <span className="flow-badge-verified">SOC2 READY</span>
          </div>
          <div className="flow-visual-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(22, 163, 74, 0.12)', border: '1px solid rgba(22, 163, 74, 0.35)', borderRadius: '6px', padding: '8px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle2 size={14} color="#16A34A" />
                  <span style={{ fontSize: '0.75rem', color: '#F8FAFC', fontWeight: 600 }}>End-to-End Suite</span>
                </div>
                <span style={{ fontSize: '0.72rem', color: '#16A34A', fontWeight: 800, fontFamily: 'var(--font-sans, system-ui, sans-serif)' }}>248/248 PASS</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.3)', borderRadius: '6px', padding: '8px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <ShieldCheck size={14} color="#38BDF8" />
                  <span style={{ fontSize: '0.75rem', color: '#F8FAFC', fontWeight: 600 }}>OWASP Penetration</span>
                </div>
                <span style={{ fontSize: '0.72rem', color: '#38BDF8', fontWeight: 800, fontFamily: 'var(--font-sans, system-ui, sans-serif)' }}>0 VULNERABILITIES</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(15, 23, 42, 0.8)', border: '1px solid #1E293B', borderRadius: '6px', padding: '8px 12px' }}>
                <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Load Concurrency</span>
                <span style={{ fontSize: '0.72rem', color: '#16A34A', fontWeight: 800, fontFamily: 'var(--font-sans, system-ui, sans-serif)' }}>120,000 req/min (p99: 42ms)</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      step: '05',
      phaseName: 'PHASE 05',
      shortTitle: 'CI/CD & launch',
      timeline: 'Weeks 11 – 12',
      title: 'Cloud CI/CD & zero-downtime launch',
      tagline: 'Flawless production deployment with automated canary pipelines.',
      description:
        'We containerize services via Docker and Kubernetes, configure automated multi-stage CI/CD pipelines (GitHub Actions/GitLab), provision cloud infrastructure as code (Terraform), and execute seamless zero-downtime rollouts.',
      deliverables: [
        'Containerized microservices (Docker)',
        'Kubernetes infrastructure manifests',
        'Automated CI/CD deployment pipelines',
        'Zero-downtime rollout & fallback'
      ],
      techStack: ['Docker', 'Kubernetes', 'Terraform', 'AWS/Azure/GCP', 'GitHub Actions'],
      renderVisual: () => (
        <div className="flow-visual-box">
          <div className="flow-visual-header">
            <div className="flow-visual-dots">
              <span style={{ backgroundColor: '#EF4444' }} />
              <span style={{ backgroundColor: '#F59E0B' }} />
              <span style={{ backgroundColor: '#16A34A' }} />
            </div>
            <span className="flow-visual-title">pipeline.prod.yaml</span>
            <span className="flow-badge-verified">100% HEALTHY</span>
          </div>
          <div className="flow-visual-body">
            {/* Pipeline Stage Indicators */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%',
                        flexShrink: 0, background: '#0B231A', border: '1.5px solid #16A34A', color: '#16A34A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', margin: '0 auto 4px' }}>✓</div>
                <span style={{ fontSize: '0.7rem', color: '#94A3B8' }}>Build</span>
              </div>
              <div style={{ flex: 1, height: '2px', background: '#16A34A' }} />
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%',
                        flexShrink: 0, background: '#0B231A', border: '1.5px solid #16A34A', color: '#16A34A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', margin: '0 auto 4px' }}>✓</div>
                <span style={{ fontSize: '0.7rem', color: '#94A3B8' }}>Tests</span>
              </div>
              <div style={{ flex: 1, height: '2px', background: '#16A34A' }} />
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%',
                        flexShrink: 0, background: '#0B231A', border: '1.5px solid #16A34A', color: '#16A34A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', margin: '0 auto 4px' }}>✓</div>
                <span style={{ fontSize: '0.7rem', color: '#94A3B8' }}>Docker</span>
              </div>
              <div style={{ flex: 1, height: '2px', background: '#16A34A' }} />
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%',
                        flexShrink: 0, background: '#0B1B36', border: '1.5px solid #38BDF8', color: '#38BDF8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', margin: '0 auto 4px' }}>LIVE</div>
                <span style={{ fontSize: '0.7rem', color: '#38BDF8', fontWeight: 700 }}>Canary</span>
              </div>
            </div>
            <div style={{ background: '#050D1A', border: '1px solid #1E293B', borderRadius: '6px', padding: '8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.72rem', color: '#94A3B8' }}>Cluster Traffic Routing</span>
              <span style={{ fontSize: '0.72rem', color: '#16A34A', fontWeight: 800, fontFamily: 'var(--font-sans, system-ui, sans-serif)' }}>100% Canary Production</span>
            </div>
          </div>
        </div>
      )
    },
    {
      step: '06',
      phaseName: 'PHASE 06',
      shortTitle: 'Telemetry & scale',
      timeline: 'Post-Launch 24/7',
      title: 'Continuous observability, APM & scale',
      tagline: 'Real-time telemetry, auto-scaling, and proactive performance optimization.',
      description:
        'Post-launch, our teams provide round-the-clock infrastructure telemetry (APM), error tracking (Sentry), automated backups, sub-second latency optimization, and continuous feature release cycles.',
      deliverables: [
        'Real-time APM & telemetry dashboards',
        '99.99% uptime guarantee SLA',
        'Automated multi-region backups',
        'Continuous feature enhancements'
      ],
      techStack: ['Datadog', 'Prometheus/Grafana', 'OpenTelemetry', 'Sentry', 'CloudWatch'],
      renderVisual: () => (
        <div className="flow-visual-box">
          <div className="flow-visual-header">
            <div className="flow-visual-dots">
              <span style={{ backgroundColor: '#EF4444' }} />
              <span style={{ backgroundColor: '#F59E0B' }} />
              <span style={{ backgroundColor: '#16A34A' }} />
            </div>
            <span className="flow-visual-title">telemetry-live.grafana</span>
            <span className="flow-badge-verified">99.99% UPTIME</span>
          </div>
          <div className="flow-visual-body">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Global Application Health</span>
              <span style={{ fontSize: '0.8rem', color: '#16A34A', fontWeight: 800, fontFamily: 'var(--font-sans, system-ui, sans-serif)' }}>99.99% Availability</span>
            </div>
            <svg width="100%" height="55" viewBox="0 0 260 55" fill="none">
              <defs>
                <linearGradient id="apmGradProc" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#16A34A" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#16A34A" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <line x1="0" y1="15" x2="260" y2="15" stroke="#1E293B" strokeWidth="0.75" strokeDasharray="3 3" />
              <line x1="0" y1="35" x2="260" y2="35" stroke="#1E293B" strokeWidth="0.75" strokeDasharray="3 3" />
              <path d="M 0,42 Q 40,38 75,26 T 150,16 T 220,10 T 260,5 L 260,55 L 0,55 Z" fill="url(#apmGradProc)" />
              <path d="M 0,42 Q 40,38 75,26 T 150,16 T 220,10 T 260,5" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="260" cy="5" r="3.5" fill="#16A34A" />
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '0.7rem', color: '#64748B', fontFamily: 'var(--font-sans, system-ui, sans-serif)' }}>
              <span>Avg Latency: 22ms</span>
              <span>Errors: 0.001%</span>
              <span>Surge Ready: 10x</span>
            </div>
          </div>
        </div>
      )
    }
  ];

  const currentPhase = phases[activeStage];

  return (
    <section
      id="development-process"
      style={{
        backgroundColor: '#FFFFFF',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 1.5rem',
        borderBottom: '1px solid #E2E8F0',
        position: 'relative'
      }}
    >
      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          boxSizing: 'border-box'
        }}
      >
        {/* Section Header - CENTERED */}
        <div style={{ maxWidth: '820px', margin: '0 auto 3rem', textAlign: 'center' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Layers size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>COMPLETE LIFECYCLE ARCHITECTURE</span>
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              color: 'var(--brand-navy-950, #0F172A)',
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              margin: '0 auto 1rem',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            End-to-end custom web app development flow
          </h2>
          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: 'var(--text-secondary, #475569)',
              margin: '0 auto',
              maxWidth: '740px',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            From strategic technical discovery to cloud-native microservices, automated testing, and 24/7 telemetry-our full engineering lifecycle guarantees secure, scalable, and conversion-focused web systems.
          </p>
        </div>

        {/* Global Styles for Tabs & Active Showcase Card */}
        <style>{`
          /* 6-Tab Interactive Pipeline Tracker */
          .pipeline-tracker-bar {
            display: grid;
            grid-template-columns: repeat(6, 1fr);
            gap: 0.75rem;
            margin-bottom: 2.25rem;
            background: #F8FAFC;
            border: 1px solid #E2E8F0;
            border-radius: 16px;
            padding: 0.65rem;
          }
          .pipeline-tab-item {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 0.85rem 0.95rem;
            border-radius: 12px;
            background: transparent;
            cursor: pointer;
            transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
            border: 1px solid transparent;
            user-select: none;
          }
          .pipeline-tab-item:hover {
            background: #FFFFFF;
            border-color: #E2E8F0;
            box-shadow: 0 4px 12px rgba(0, 18, 56, 0.05);
          }
          .pipeline-tab-item.active {
            background: #FFFFFF;
            border-color: #16A34A;
            box-shadow: 0 8px 22px rgba(22, 163, 74, 0.15);
          }
          .pipeline-step-badge {
            width: 28px;
            height: 28px;
            border-radius: 50%;
            background: #E2E8F0;
            color: #475569;
            font-size: 0.75rem;
            font-weight: 800;
            font-family: var(--font-sans, system-ui, sans-serif);
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            transition: all 0.25s ease;
          }
          .pipeline-tab-item.active .pipeline-step-badge {
            background: #16A34A;
            color: #FFFFFF;
            box-shadow: 0 0 10px rgba(22, 163, 74, 0.4);
          }
          .pipeline-tab-title {
            font-size: 0.825rem;
            font-weight: 700;
            color: #475569;
            line-height: 1.25;
            transition: color 0.25s ease;
          }
          .pipeline-tab-item.active .pipeline-tab-title {
            color: #0F172A;
            font-weight: 800;
          }

          /* Active Phase Showcase Card (Single Card Shown, Others Hidden) */
          .active-stage-showcase-card {
            background: #FFFFFF;
            border: 1.5px solid #E2E8F0;
            border-radius: 20px;
            padding: clamp(1.75rem, 3.5vw, 2.75rem);
            box-shadow: 0 20px 45px -12px rgba(0, 18, 56, 0.09), 0 0 0 1px rgba(0, 0, 0, 0.02);
            position: relative;
            animation: fadeInActiveStage 0.35s ease-out;
          }
          @keyframes fadeInActiveStage {
            from {
              opacity: 0;
              transform: translateY(8px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .active-stage-grid {
            display: grid;
            grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
            gap: 2.75rem;
            align-items: flex-start;
          }

          /* Visual Dark Box Inside Card */
          .flow-visual-box {
            background: linear-gradient(145deg, #091426 0%, #040914 100%);
            border: 1px solid rgba(56, 189, 248, 0.25);
            border-radius: 14px;
            overflow: hidden;
            box-shadow: 0 16px 36px rgba(0, 18, 56, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.08);
            margin: 0;
            width: 100%;
          }
          .flow-visual-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 10px 14px;
            background: rgba(15, 23, 42, 0.75);
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          }
          .flow-visual-dots {
            display: flex;
            gap: 5px;
          }
          .flow-visual-dots span {
            width: 7px;
            height: 7px;
            border-radius: 50%;
          }
          .flow-visual-title {
            font-size: 0.72rem;
            font-family: var(--font-sans, system-ui, sans-serif);
            color: #94A3B8;
          }
          .flow-badge-verified {
            font-size: 0.65rem;
            font-family: var(--font-sans, system-ui, sans-serif);
            color: #16A34A;
            background: rgba(22, 163, 74, 0.15);
            padding: 3px 7px;
            border-radius: 4px;
            font-weight: 700;
          }
          .flow-visual-body {
            padding: 1.25rem 1.4rem;
            color: #F8FAFC;
          }

          /* Deliverable Tags */
          .deliverable-pill {
            font-size: 0.78rem;
            color: #334155;
            background: #F1F5F9;
            border: 1px solid #E2E8F0;
            padding: 5px 12px;
            border-radius: 8px;
            font-weight: 600;
            display: inline-flex;
            align-items: center;
            gap: 6px;
          }
          .deliverable-pill::before {
            content: '•';
            color: #16A34A;
            font-size: 1.1rem;
            line-height: 0;
          }

          /* Tech Stack Badges */
          .tech-badge-item {
            font-size: 0.72rem;
            color: #16A34A;
            background: #F0FDF4;
            border: 1px solid rgba(22, 163, 74, 0.28);
            padding: 4px 10px;
            border-radius: 6px;
            font-family: var(--font-sans, system-ui, sans-serif);
            font-weight: 700;
          }

          /* Responsive Pipeline Tabs */
          .pipeline-mobile-hint {
            display: none !important;
          }

          @media (max-width: 1024px) and (min-width: 641px) {
            .pipeline-tracker-bar {
              display: grid !important;
              grid-template-columns: repeat(3, 1fr) !important;
              gap: 0.75rem !important;
              overflow-x: visible !important;
              padding: 0.75rem !important;
            }
            .pipeline-tab-item {
              flex: 1 1 auto !important;
              min-width: 0 !important;
              padding: 0.75rem 0.85rem !important;
            }
          }

          @media (max-width: 980px) {
            .active-stage-grid {
              grid-template-columns: 1fr;
              gap: 2rem;
            }
          }

          @media (max-width: 640px) {
            .pipeline-tracker-bar {
              display: grid !important;
              grid-template-columns: repeat(2, 1fr) !important;
              gap: 0.5rem !important;
              overflow-x: visible !important;
              padding: 0.5rem !important;
            }
            .pipeline-tab-item {
              flex: 1 1 auto !important;
              min-width: 0 !important;
              padding: 0.65rem 0.55rem !important;
              gap: 8px !important;
            }
            .pipeline-tab-item:last-child:nth-child(odd) {
              grid-column: 1 / -1 !important;
              max-width: 280px;
              margin: 0 auto;
              width: 100%;
            }
            .pipeline-tab-title {
              font-size: 0.75rem !important;
              word-break: break-word;
            }
            .pipeline-step-badge {
              width: 24px !important;
              height: 24px !important;
              font-size: 0.7rem !important;
            }
            .active-stage-showcase-card {
              padding: 1.5rem 1.15rem !important;
              border-radius: 16px !important;
            }
          }

          @media (max-width: 500px) {
            .stage-stepper-footer {
              flex-direction: column !important;
              align-items: stretch !important;
              gap: 0.85rem !important;
            }
            .stage-stepper-footer button {
              width: 100% !important;
              justify-content: center !important;
            }
            .stage-stepper-dots {
              justify-content: center !important;
              order: -1;
            }
          }
        `}</style>

        {/* 6-Tab Interactive Pipeline Tracker */}
        <div className="pipeline-tracker-bar" role="tablist" aria-label="Development Lifecycle Stages">
          {phases.map((phase, idx) => (
            <div
              key={phase.step}
              role="tab"
              aria-selected={activeStage === idx}
              tabIndex={0}
              className={`pipeline-tab-item ${activeStage === idx ? 'active' : ''}`}
              onClick={() => setActiveStage(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveStage(idx);
                }
              }}
            >
              <div className="pipeline-step-badge">{phase.step}</div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.65rem', fontFamily: 'var(--font-sans, system-ui, sans-serif)', color: '#16A34A', fontWeight: 700, marginBottom: '2px' }}>
                  {phase.timeline}
                </div>
                <div className="pipeline-tab-title">{phase.shortTitle}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Active Stage Showcase Card (Only showing active, others hidden) */}
        <div key={currentPhase.step} className="active-stage-showcase-card">
          <div className="active-stage-grid">
            {/* Left Content Column */}
            <div>
              {/* Title & Tagline */}
              <h3
                style={{
                  fontSize: 'clamp(1.4rem, 2.2vw, 1.85rem)',
                  fontWeight: 800,
                  color: '#0F172A',
                  margin: '0 0 0.5rem 0',
                  letterSpacing: '-0.02em',
                  fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                }}
              >
                {currentPhase.title}
              </h3>
              <p
                style={{
                  fontSize: '0.95rem',
                  color: '#16A34A',
                  fontWeight: 700,
                  margin: '0 0 1rem 0'
                }}
              >
                {currentPhase.tagline}
              </p>
              <p
                style={{
                  fontSize: '0.975rem',
                  lineHeight: 1.65,
                  color: '#475569',
                  margin: '0 0 1.5rem 0'
                }}
              >
                {currentPhase.description}
              </p>

              {/* Key Deliverables */}
              <div style={{ marginBottom: '1.25rem' }}>
                <div
                  style={{
                    fontSize: '0.75rem',
                    fontFamily: 'var(--font-sans, "Inter", sans-serif)',
                    color: '#64748B',
                    fontWeight: 700,
                    marginBottom: '8px',
                    letterSpacing: '0.04em'
                  }}
                >
                  Key deliverables:
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {currentPhase.deliverables.map((item) => (
                    <span key={item} className="deliverable-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tech Architecture Stack */}
              <div>
                <div
                  style={{
                    fontSize: '0.75rem',
                    fontFamily: 'var(--font-sans, "Inter", sans-serif)',
                    color: '#64748B',
                    fontWeight: 700,
                    marginBottom: '8px',
                    letterSpacing: '0.04em'
                  }}
                >
                  Tech architecture:
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {currentPhase.techStack.map((tech) => (
                    <span key={tech} className="tech-badge-item">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Graphic / Interactive Console Column */}
            <div>
              {currentPhase.renderVisual()}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
