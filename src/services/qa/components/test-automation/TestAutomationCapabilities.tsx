import React from 'react';
import {
  RefreshCw,
  Monitor,
  Database,
  Globe,
  GitMerge,
  FileText,
  Activity,
  Eye,
  Sliders,
  CheckCircle2
} from 'lucide-react';

interface TestAutomationCapabilitiesProps {
  onStartProject?: () => void;
}

export const TestAutomationCapabilities: React.FC<TestAutomationCapabilitiesProps> = () => {
  const capabilities = [
    {
      title: 'Regression test automation',
      description: 'Revalidate existing functionality after code changes, system upgrades, and routine feature enhancements.',
      assurance: 'Smoke & full regression suite',
      color: '#0284c7',
      icon: RefreshCw,
      chip: 'Regression'
    },
    {
      title: 'Web application automation',
      description: 'Automate browser-based user journeys, forms, navigation, dynamic authentication, and business workflows.',
      assurance: 'Multi-browser parallel execution',
      color: '#004593',
      icon: Monitor,
      chip: 'Browser E2E'
    },
    {
      title: 'API test automation',
      description: 'Validate API responses, data handling, authentication, payload schemas, and microservice integration behavior.',
      assurance: 'Schema & contract validation',
      color: '#d97706',
      icon: Database,
      chip: 'API & Contract'
    },
    {
      title: 'Cross-browser validation',
      description: 'Check supported application behavior across modern browsers, viewports, and rendering engines.',
      assurance: 'Chromium, WebKit, & Firefox runs',
      color: '#7c3aed',
      icon: Globe,
      chip: 'Cross-browser'
    },
    {
      title: 'CI/CD test integration',
      description: 'Connect automated test suites directly into development and deployment pipelines to gate releases automatically.',
      assurance: 'Automated PR gating triggers',
      color: '#059669',
      icon: GitMerge,
      chip: 'CI/CD gating'
    },
    {
      title: 'Test reporting & analytics',
      description: 'Capture execution telemetry, failure stack traces, historical pass/fail trends, and defect tickets.',
      assurance: 'Interactive Allure & Jira sync',
      color: '#e11d48',
      icon: FileText,
      chip: 'Reporting'
    },
    {
      title: 'Performance test automation',
      description: 'Benchmark throughput, response latencies, and concurrency stability within automated engineering runs.',
      assurance: 'Sub-second latency SLA verification',
      color: '#0891b2',
      icon: Activity,
      chip: 'Load & latency'
    },
    {
      title: 'Visual regression testing',
      description: 'Detect unintended CSS layout shifts, component breakages, and styling drift using AI snapshot diffs.',
      assurance: 'Pixel-perfect UI consistency',
      color: '#c026d3',
      icon: Eye,
      chip: 'Pixel precision'
    }
  ];

  return (
    <section
      id="section-capabilities"
      style={{
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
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
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto clamp(2.5rem, 4vw, 3.5rem)' }}>
          <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
            <Sliders size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>CORE QUALITY ENGINEERING CAPABILITIES</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: '-0.025em',
              color: 'var(--brand-navy-950, #000c22)',
              margin: '0 auto 1.25rem',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            Build a repeatable testing framework
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: 'var(--text-secondary, #475467)',
              lineHeight: 1.65,
              margin: '0 auto',
              maxWidth: '800px',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            Our automation approach focuses on high-value workflows, reusable test scripts, and reliable test execution across development cycles.
          </p>
        </div>

        {/* Best 8 Capabilities Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '1.5rem'
          }}
          className="qa-capabilities-grid"
        >
          {capabilities.map((c, i) => {
            const Icon = c.icon;
            return (
              <div
                key={i}
                className="qa-capability-card"
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '18px',
                  padding: '2rem 1.75rem',
                  border: '1.5px solid #e2e8f0',
                  boxShadow: '0 4px 20px -2px rgba(0, 20, 50, 0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Top Accent Gradient Line */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '3.5px',
                    background: `linear-gradient(90deg, ${c.color} 0%, ${c.color}66 75%, transparent 100%)`
                  }}
                />

                {/* Ambient Corner Glow Flare */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '120px',
                    height: '120px',
                    background: `radial-gradient(circle at top right, ${c.color}15 0%, transparent 70%)`,
                    pointerEvents: 'none'
                  }}
                />

                {/* Header Row: Icon Badge + Chip Pill (Clean Sans-Serif Font) */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.4rem' }}>
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: `${c.color}10`,
                      color: c.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: `1.5px solid ${c.color}25`,
                      boxShadow: `0 4px 12px ${c.color}12`
                    }}
                  >
                    <Icon size={22} />
                  </div>

                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)',
                      letterSpacing: '0.04em',
                      color: c.color,
                      backgroundColor: `${c.color}0d`,
                      border: `1px solid ${c.color}25`,
                      padding: '0.24rem 0.65rem',
                      borderRadius: '20px'
                    }}
                  >
                    {c.chip}
                  </span>
                </div>

                {/* Card Title */}
                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    color: 'var(--brand-navy-950, #000c22)',
                    margin: '0 0 0.65rem 0',
                    letterSpacing: '-0.015em',
                    lineHeight: 1.3,
                    fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                  }}
                >
                  {c.title}
                </h3>

                {/* Card Description */}
                <p
                  style={{
                    fontSize: '0.91rem',
                    color: 'var(--text-secondary, #475569)',
                    lineHeight: 1.65,
                    margin: '0 0 1.5rem 0',
                    flex: 1,
                    fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                  }}
                >
                  {c.description}
                </p>

                {/* Footer Micro-Assurance Tag */}
                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '0.9rem',
                    borderTop: '1px solid #f1f5f9',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: '#1e293b',
                    fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                  }}
                >
                  <div
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      backgroundColor: `${c.color}14`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <CheckCircle2 size={12} color={c.color} />
                  </div>
                  <span>{c.assurance}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
