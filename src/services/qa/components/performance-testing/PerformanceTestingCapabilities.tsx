
import React from 'react';
import {
  Users,
  Activity,
  Zap,
  Clock,
  Database,
  Search,
  Network,
  Gauge,
  Sliders,
  CheckCircle2,
  ArrowUpRight,
  TrendingUp,
  Server,
  Workflow,
  Timer
} from 'lucide-react';

const performanceGroups = [
  {
    number: '01',
    title: 'Traffic simulation',
    subtitle: 'Understand how applications respond to changing demand.',
    color: '#49a429',
    items: [
      {
        number: '01',
        title: 'Load testing',
        description: 'Measure throughput, latency, and system stability under expected concurrent user volumes and transaction rates.',
        assurance: 'Production volume simulation',
        chip: 'Concurrency',
        icon: Users,
        color: '#004593'
      },
      {
        number: '02',
        title: 'Spike testing',
        description: 'Assess auto-scaling recovery speed and response stability during sudden, dramatic enterprise traffic surges.',
        assurance: 'Rapid elastic auto-scale',
        chip: 'Traffic Surges',
        icon: Zap,
        color: '#d97706'
      }
    ]
  },
  {
    number: '02',
    title: 'Resilience testing',
    subtitle: 'Identify system limits and long-running resource issues.',
    color: '#d97706',
    items: [
      {
        number: '03',
        title: 'Stress testing',
        description: 'Explore system breaking points, recovery fail-safes, and data integrity beyond peak operating thresholds.',
        assurance: 'Fail-safe boundary detection',
        chip: 'Breaking Point',
        icon: Activity,
        color: '#e11d48'
      },
      {
        number: '04',
        title: 'Endurance & soak testing',
        description: 'Investigate slow memory leaks, connection pool exhaustion, and resource degradation over sustained 24+ hour workloads.',
        assurance: 'Zero resource leakage',
        chip: 'Soak Testing',
        icon: Clock,
        color: '#7c3aed'
      }
    ]
  },
  {
    number: '03',
    title: 'Backend diagnostics',
    subtitle: 'Find performance bottlenecks across APIs and infrastructure.',
    color: '#0284c7',
    items: [
      {
        number: '05',
        title: 'API & database performance',
        description: 'Examine API response latencies, complex SQL query execution plans, connection pool limits, and locking contention.',
        assurance: 'Sub-100ms API SLA targets',
        chip: 'Query Latency',
        icon: Database,
        color: '#0284c7'
      },
      {
        number: '06',
        title: 'Bottleneck root-cause analysis',
        description: 'Correlate latency spikes with underlying thread contention, JVM garbage collection, disk I/O wait, and code locks.',
        assurance: 'APM profiler telemetry',
        chip: 'Diagnostics',
        icon: Search,
        color: '#0891b2'
      }
    ]
  },
  {
    number: '04',
    title: 'Application performance',
    subtitle: 'Trace distributed services and optimize the user experience.',
    color: '#635bdb',
    items: [
      {
        number: '07',
        title: 'Microservice latency profiling',
        description: 'Trace distributed transaction call chains across containerized Kubernetes microservices to pinpoint slow RPCs.',
        assurance: 'End-to-end hop tracing',
        chip: 'Distributed Tracing',
        icon: Network,
        color: '#059669'
      },
      {
        number: '08',
        title: 'Frontend rendering performance',
        description: 'Measure client-side Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and script execution time.',
        assurance: 'Core Web Vitals compliance',
        chip: 'Core Web Vitals',
        icon: Gauge,
        color: '#10b981'
      }
    ]
  }
];

const PerformanceVisual: React.FC = () => (
  <div className="pt-visual">
    <div className="pt-visual-header">
      <div>
        <span className="pt-visual-eyebrow">PERFORMANCE MONITORING</span>
        <h3>System response under load</h3>
      </div>
      <span className="pt-live-indicator">
        <span />
        Test model
      </span>
    </div>

    <div className="pt-visual-chart">
      <div className="pt-chart-labels">
        <span>Response behavior</span>
        <span>Illustrative view</span>
      </div>

      <svg
        viewBox="0 0 520 190"
        role="img"
        aria-label="Illustrative performance curve showing system response as workload increases"
        className="pt-chart-svg"
      >
        <defs>
          <linearGradient id="ptArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#67c84a" stopOpacity=".28" />
            <stop offset="100%" stopColor="#67c84a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[35, 75, 115, 155].map(y => (
          <line
            key={y}
            x1="36"
            y1={y}
            x2="500"
            y2={y}
            stroke="#29405e"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        ))}

        <path
          d="M36 148 C95 145 110 137 155 132 S225 118 270 105 S340 93 375 75 S445 52 500 25 L500 155 L36 155 Z"
          fill="url(#ptArea)"
        />

        <path
          d="M36 148 C95 145 110 137 155 132 S225 118 270 105 S340 93 375 75 S445 52 500 25"
          fill="none"
          stroke="#67c84a"
          strokeWidth="3"
          strokeLinecap="round"
        />

        <path
          d="M36 155 C110 153 155 147 215 142 S320 127 375 116 S445 106 500 93"
          fill="none"
          stroke="#35c2d0"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="6 5"
        />

        <circle cx="375" cy="75" r="5" fill="#67c84a" />
        <circle cx="375" cy="75" r="10" fill="#67c84a" opacity=".17" />

        <text x="36" y="178" fill="#a9b8ca" fontSize="10">Low workload</text>
        <text x="500" y="178" fill="#a9b8ca" fontSize="10" textAnchor="end">Higher workload</text>
      </svg>

      <div className="pt-chart-legend">
        <span><i className="pt-legend-green" /> Workload response</span>
        <span><i className="pt-legend-cyan" /> System behavior</span>
      </div>
    </div>

    <div className="pt-signal-list">
      <div className="pt-signal">
        <span className="pt-signal-icon"><Users size={17} /></span>
        <div>
          <strong>Concurrent users</strong>
          <small>Traffic and request volume</small>
        </div>
        <ArrowUpRight size={16} />
      </div>

      <div className="pt-signal">
        <span className="pt-signal-icon"><Timer size={17} /></span>
        <div>
          <strong>Response latency</strong>
          <small>Application response time</small>
        </div>
        <ArrowUpRight size={16} />
      </div>

      <div className="pt-signal">
        <span className="pt-signal-icon"><Server size={17} /></span>
        <div>
          <strong>Resource utilization</strong>
          <small>Infrastructure and database load</small>
        </div>
        <ArrowUpRight size={16} />
      </div>
    </div>

    <div className="pt-visual-footer">
      <Activity size={17} />
      <span>Observe. Diagnose. Optimize.</span>
    </div>
  </div>
);

export const PerformanceTestingCapabilities: React.FC = () => {
  return (
    <section id="section-capabilities" className="pt-section">
      <style>{`
        .pt-section {
          padding: clamp(3.5rem, 5.5vw, 5rem) 0;
          background: #fff;
          border-bottom: 1px solid #e2e8f0;
          font-family: var(--font-sans, Inter, sans-serif);
        }

        .pt-container {
          max-width: var(--container-wide, 1440px);
          margin: 0 auto;
          padding: 0 1.5rem;
          box-sizing: border-box;
        }

        .pt-heading {
          max-width: 820px;
          margin: 0 auto clamp(2.5rem, 4vw, 3.25rem);
          text-align: center;
        }

        .pt-eyebrow {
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

        .pt-heading h2 {
          margin: 0 auto 1.15rem;
          color: #000c22;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: -.025em;
        }

        .pt-heading p {
          max-width: 800px;
          margin: 0 auto;
          color: #475467;
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
        }

        .pt-layout {
          display: grid;
          grid-template-columns: minmax(0, 1.7fr) minmax(min(100%, 300px), .85fr);
          align-items: stretch;
          gap: clamp(2rem, 4vw, 4rem);
        }

        .pt-capability-list {
          min-width: 0;
        }

        .pt-list-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding-bottom: 1rem;
          margin-bottom: .25rem;
          border-bottom: 1px solid #dfe5ec;
        }

        .pt-list-header h3 {
          margin: 0;
          color: #000c22;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: 1.1rem;
          font-weight: 800;
        }

        .pt-list-header span {
          color: #64748b;
          font-size: .76rem;
          font-weight: 750;
        }

        .pt-group {
          padding: 1.35rem 0 1.45rem;
          border-bottom: 1px solid #e5eaf0;
        }

        .pt-group-heading {
          display: flex;
          align-items: center;
          gap: .65rem;
          margin-bottom: 1.1rem;
        }

        .pt-group-number {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          border-radius: 7px;
          font-size: .7rem;
          font-weight: 850;
          font-variant-numeric: tabular-nums;
        }

        .pt-group-heading h4 {
          margin: 0;
          color: #000c22;
          font-size: .94rem;
          font-weight: 800;
          letter-spacing: -.01em;
        }

        .pt-group-items {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.5rem;
          padding-left: 2.4rem;
        }

        .pt-item {
          min-width: 0;
        }

        .pt-item-heading {
          display: flex;
          align-items: flex-start;
          gap: .65rem;
          margin-bottom: .55rem;
        }

        .pt-item-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          flex: 0 0 34px;
          border-radius: 9px;
        }

        .pt-item h5 {
          margin: .2rem 0 0;
          color: #000c22;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: 1rem;
          font-weight: 800;
          line-height: 1.4;
          letter-spacing: -.015em;
        }

        .pt-item > p {
          margin: 0 0 .8rem;
          color: #526174;
          font-size: .85rem;
          line-height: 1.65;
        }

        .pt-assurance {
          display: flex;
          align-items: flex-start;
          gap: .4rem;
          color: #334155;
          font-size: .75rem;
          font-weight: 700;
          line-height: 1.5;
        }

        .pt-assurance svg {
          flex-shrink: 0;
          margin-top: 1px;
        }

        /* Dark performance visual */

        .pt-visual {
          display: flex;
          flex-direction: column;
          align-self: stretch;
          min-width: 0;
          padding: 1.6rem;
          border-radius: 16px;
          background: #000c22;
          color: #fff;
          position: relative;
          overflow: hidden;
        }

        .pt-visual::before {
          content: "";
          position: absolute;
          top: -110px;
          right: -100px;
          width: 280px;
          height: 280px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(73,164,41,.17), transparent 70%);
          pointer-events: none;
        }

        .pt-visual-header {
          position: relative;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: .8rem;
          margin-bottom: 1.75rem;
        }

        .pt-visual-eyebrow {
          display: block;
          margin-bottom: .65rem;
          color: #8da2bb;
          font-size: .68rem;
          font-weight: 800;
          letter-spacing: .09em;
        }

        .pt-visual-header h3 {
          margin: 0;
          color: #fff;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: 1.25rem;
          font-weight: 800;
          line-height: 1.35;
        }

        .pt-live-indicator {
          display: inline-flex;
          align-items: center;
          gap: .4rem;
          white-space: nowrap;
          padding: .35rem .55rem;
          border: 1px solid #31445e;
          border-radius: 999px;
          color: #c3d0df;
          font-size: .66rem;
          font-weight: 700;
        }

        .pt-live-indicator span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #67c84a;
        }

        .pt-visual-chart {
          position: relative;
          padding: 1rem .85rem .8rem;
          border: 1px solid #233853;
          border-radius: 10px;
          background: rgba(255,255,255,.025);
        }

        .pt-chart-labels {
          display: flex;
          justify-content: space-between;
          gap: .5rem;
          color: #b9c7d8;
          font-size: .68rem;
          font-weight: 650;
        }

        .pt-chart-labels span:last-child {
          color: #8296ae;
          font-weight: 500;
        }

        .pt-chart-svg {
          display: block;
          width: 100%;
          height: auto;
          margin-top: .45rem;
          overflow: visible;
        }

        .pt-chart-legend {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          color: #a9b8ca;
          font-size: .66rem;
        }

        .pt-chart-legend span {
          display: inline-flex;
          align-items: center;
          gap: .4rem;
        }

        .pt-chart-legend i {
          width: 15px;
          height: 3px;
          display: inline-block;
          border-radius: 5px;
        }

        .pt-legend-green {
          background: #67c84a;
        }

        .pt-legend-cyan {
          background: #35c2d0;
        }

        .pt-signal-list {
          margin-top: 1.3rem;
        }

        .pt-signal {
          display: flex;
          align-items: center;
          gap: .75rem;
          padding: .9rem 0;
          border-bottom: 1px solid #263953;
        }

        .pt-signal:last-child {
          border-bottom: 0;
        }

        .pt-signal-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          flex: 0 0 34px;
          border-radius: 8px;
          background: #142a43;
          color: #8bd66c;
        }

        .pt-signal > div {
          display: flex;
          flex-direction: column;
          gap: .2rem;
          flex: 1;
          min-width: 0;
        }

        .pt-signal strong {
          color: #edf3fa;
          font-size: .8rem;
          font-weight: 750;
        }

        .pt-signal small {
          color: #8da2bb;
          font-size: .7rem;
          line-height: 1.4;
        }

        .pt-signal > svg {
          color: #8296ae;
          flex-shrink: 0;
        }

        .pt-visual-footer {
          display: flex;
          align-items: center;
          gap: .55rem;
          margin-top: auto;
          padding-top: 1.2rem;
          color: #a9c9a0;
          font-size: .77rem;
          font-weight: 750;
        }

        @media (max-width: 1050px) {
          .pt-layout {
            grid-template-columns: minmax(0, 1.5fr) minmax(min(100%, 270px), .85fr);
            gap: 1.5rem;
          }

          .pt-visual {
            padding: 1.25rem;
          }

          .pt-group-items {
            gap: 1rem;
          }
        }

        @media (max-width: 800px) {
          .pt-layout {
            grid-template-columns: 1fr;
          }

          .pt-visual {
            min-height: 0;
          }

          .pt-chart-svg {
            max-height: 220px;
          }

          .pt-signal-list {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: .8rem;
          }

          .pt-signal {
            align-items: flex-start;
            border-bottom: 0;
            padding: .65rem 0;
          }

          .pt-signal > svg {
            display: none;
          }
        }

        @media (max-width: 580px) {
          .pt-container {
            padding: 0 1rem;
          }

          .pt-group-items {
            grid-template-columns: 1fr;
            padding-left: 0;
            gap: 1.2rem;
          }

          .pt-group {
            padding: 1.25rem 0;
          }

          .pt-signal-list {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .pt-signal {
            align-items: center;
            border-bottom: 1px solid #263953;
          }

          .pt-visual-header {
            flex-wrap: wrap;
          }
        }
      `}</style>

      <div className="pt-container">
        <header className="pt-heading">
          <div className="badge-pill" style={{ marginBottom: '1.2rem' }}>
            <Activity size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>CORE QUALITY ENGINEERING CAPABILITIES</span>
          </div>

          <h2>Understand application behavior under load</h2>

          <p>
            High-concurrency workload modeling to reveal throughput
            boundaries, latency degradation, and system saturation points.
          </p>
        </header>

        <div className="pt-layout">
          <div className="pt-capability-list">
            <div className="pt-list-header">
              <h3>Performance testing capabilities</h3>
              <span className="badge-pill" style={{ fontSize: '0.74rem', padding: '0.3rem 0.75rem' }}>
                08 TESTING AREAS
              </span>
            </div>

            {performanceGroups.map(group => (
              <div className="pt-group" key={group.number}>
                <div className="pt-group-heading">
                  <span
                    className="pt-group-number"
                    style={{
                      color: group.color,
                      background: `${group.color}13`
                    }}
                  >
                    {group.number}
                  </span>

                  <h4>{group.title}</h4>
                </div>

                <div className="pt-group-items">
                  {group.items.map(item => {
                    const Icon = item.icon;

                    return (
                      <article className="pt-item" key={item.title}>
                        <div className="pt-item-heading">
                          <span
                            className="pt-item-icon"
                            style={{
                              color: item.color,
                              background: `${item.color}10`
                            }}
                          >
                            <Icon size={19} strokeWidth={1.9} />
                          </span>

                          <div>
                            <span
                              style={{
                                display: 'inline-block',
                                fontSize: '0.68rem',
                                fontWeight: 800,
                                color: item.color,
                                letterSpacing: '0.04em',
                                marginBottom: '2px',
                                fontFamily: 'monospace'
                              }}
                            >
                              AREA {item.number}
                            </span>
                            <h5>{item.title}</h5>
                          </div>
                        </div>

                        <p>{item.description}</p>

                        <div className="pt-assurance">
                          <CheckCircle2
                            size={14}
                            color={item.color}
                          />
                          <span>{item.assurance}</span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <PerformanceVisual />
        </div>
      </div>
    </section>
  );
};
