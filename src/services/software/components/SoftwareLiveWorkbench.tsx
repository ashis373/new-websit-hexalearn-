import React, { useState } from 'react';
import {
  Code2,
  Terminal,
  Database,
  Network,
  Cpu,
  Layers,
  CheckCircle2,
  Copy,
  Check,
  Server,
  Zap,
  ShieldCheck,
  GitBranch
} from 'lucide-react';

interface ScenarioTab {
  id: string;
  name: string;
  badge: string;
  icon: any;
  accent: string;
  subtitle: string;
  description: string;
  telemetry: {
    latency: string;
    throughput: string;
    uptime: string;
    isolation: string;
  };
  codeFiles: {
    filename: string;
    language: string;
    code: string;
  }[];
  keyBenefits: string[];
}

export const SoftwareLiveWorkbench: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('microservices');
  const [activeFileIndex, setActiveFileIndex] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  const scenarios: ScenarioTab[] = [
    {
      id: 'microservices',
      name: 'Microservices & Event Mesh',
      badge: 'Kafka & NestJS',
      icon: Cpu,
      accent: '#00d2d4',
      subtitle: 'Decoupled Domain Services with Event-Driven Streaming',
      description:
        'Asynchronous, message-driven architecture using Kafka event topics, strict schema validation, and Redis caching to handle enterprise concurrency surges with zero drop rate.',
      telemetry: {
        latency: '18ms p99',
        throughput: '120k req/min',
        uptime: '99.99%',
        isolation: 'Docker VPC'
      },
      codeFiles: [
        {
          filename: 'OrderEventService.ts',
          language: 'typescript',
          code: `import { Injectable, Logger } from '@nestjs/common';
import { ClientKafka, EventPattern, Payload } from '@nestjs/microservices';
import { ValidateSchema } from '@hexalearn/security-core';

@Injectable()
export class OrderEventService {
  private readonly logger = new Logger('OrderEventService');

  @EventPattern('enterprise.orders.processed')
  @ValidateSchema({ strictAudit: true })
  async handleOrderCreated(@Payload() message: OrderEventPayload) {
    this.logger.log(\`[CID:\${message.correlationId}] Dispatching event to inventory mesh\`);
    
    // Asynchronous atomic ledger commit with idempotency key
    const txnRecord = await this.database.executeIdempotentTransaction({
      entityId: message.orderId,
      state: 'PROCESSING',
      tenantId: message.tenantId,
      timestamp: new Date().toISOString()
    });

    return { status: 'DISPATCHED_TO_KAFKA', txnId: txnRecord.id, latencyMs: 14 };
  }
}`
        },
        {
          filename: 'docker-compose.cluster.yml',
          language: 'yaml',
          code: `version: '3.8'
services:
  event-broker:
    image: confluentinc/cp-kafka:7.5.0
    environment:
      KAFKA_BROKER_ID: 1
      KAFKA_ZOOKEEPER_CONNECT: 'zookeeper:2181'
      KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR: 3
    ports:
      - '9092:9092'
    deploy:
      resources:
        limits:
          cpus: '2.0'
          memory: 4096M`
        }
      ],
      keyBenefits: [
        'Decoupled business logic prevents single points of failure',
        'Sub-20ms latency across high-volume transaction spikes',
        'Zero data loss with distributed event idempotency'
      ]
    },
    {
      id: 'saas-architecture',
      name: 'Multi-Tenant SaaS Engine',
      badge: 'PostgreSQL & AWS RDS',
      icon: Layers,
      accent: '#67C84A',
      subtitle: 'Tenant-Isolated PostgreSQL Schemas with Metered Billing',
      description:
        'Enterprise SaaS foundation with automated workspace provisioning, row-level security (RLS), custom domain SSL routing, and precise compute usage metering.',
      telemetry: {
        latency: '24ms p99',
        throughput: '85k req/min',
        uptime: '99.995%',
        isolation: 'Schema RLS'
      },
      codeFiles: [
        {
          filename: 'tenantSchemaIsolation.sql',
          language: 'sql',
          code: `-- Dynamic Enterprise Multi-Tenant Row-Level Security
ALTER TABLE enterprise_workspaces ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation_policy ON enterprise_workspaces
  FOR ALL
  TO authenticated_app_user
  USING (tenant_id = current_setting('app.current_tenant_uuid', true)::uuid)
  WITH CHECK (tenant_id = current_setting('app.current_tenant_uuid', true)::uuid);

-- Automated Telemetry Metering Trigger
CREATE OR REPLACE FUNCTION log_api_compute_usage()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO tenant_metering_ledger(tenant_id, compute_units, timestamp)
  VALUES (NEW.tenant_id, NEW.payload_byte_size / 1024, NOW());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;`
        },
        {
          filename: 'TenantContextResolver.ts',
          language: 'typescript',
          code: `export const resolveTenantContext = async (req: Request) => {
  const host = req.headers['x-tenant-domain'] || req.hostname;
  const tenant = await cacheService.getOrSet(\`tenant:\${host}\`, async () => {
    return prisma.tenant.findUniqueOrThrow({ where: { domain: host } });
  }, 3600);

  // Bind tenant context to asynchronous execution thread
  tenantContextStorage.enterWith({ tenantId: tenant.id, tier: tenant.tier });
};`
        }
      ],
      keyBenefits: [
        'Strict tenant boundary isolation preventing data bleed',
        'Real-time automated compute and storage usage metering',
        'Single-tenant data migration support on enterprise tier'
      ]
    },
    {
      id: 'apis-mesh',
      name: 'Secure API Gateway & SSO',
      badge: 'OAuth2 & SAML 2.0',
      icon: Network,
      accent: '#38bdf8',
      subtitle: 'Enterprise Identity Federation & Rate-Limited API Bridges',
      description:
        'Token-authenticated REST & GraphQL endpoints with automated rate limiting, OpenAPI 3.0 contract testing, and Okta/Azure AD SSO federation.',
      telemetry: {
        latency: '< 15ms p99',
        throughput: '250k req/min',
        uptime: '100%',
        isolation: 'Zero-Trust JWT'
      },
      codeFiles: [
        {
          filename: 'openApiSecurityGateway.ts',
          language: 'typescript',
          code: `import { FastifyInstance } from 'fastify';
import rateLimit from '@fastify/rate-limit';
import jwtVerify from '@hexalearn/auth-tokens';

export async function registerApiMesh(app: FastifyInstance) {
  // Global Tiered Rate Limiting Guard
  await app.register(rateLimit, {
    max: (req) => (req.user?.isEnterprise ? 10000 : 1200),
    timeWindow: '1 minute',
    errorResponseBuilder: () => ({
      statusCode: 429,
      error: 'Too Many Requests',
      message: 'Rate limit exceeded. Tier upgraded automatically.'
    })
  });

  // Zero-Trust Token Verification
  app.addHook('onRequest', async (request, reply) => {
    const token = request.headers['authorization']?.replace('Bearer ', '');
    request.user = await jwtVerify.validateRS256(token, {
      issuer: 'https://auth.hexalearn.enterprise.com',
      audience: 'api://enterprise-gateway'
    });
  });
}`
        }
      ],
      keyBenefits: [
        'Seamless SAML 2.0 / Okta / Azure Active Directory integration',
        'Automatic protection against DDoS & noisy neighbor degradation',
        'Live Swagger & Postman OpenAPI 3.0 documentation'
      ]
    },
    {
      id: 'modernization',
      name: 'Strangler Fig Modernization',
      badge: 'Monolith to Pods',
      icon: Database,
      accent: '#f59e0b',
      subtitle: 'Zero-Downtime Migration from Legacy Monoliths',
      description:
        'Refactoring legacy PHP/Java/.NET monolithic databases into modern, containerized React/Node microservices through gradual proxy routing without interrupting daily operations.',
      telemetry: {
        latency: '32ms (Proxied)',
        throughput: '60k req/min',
        uptime: '99.98%',
        isolation: 'Dual Routing'
      },
      codeFiles: [
        {
          filename: 'StranglerProxyRouter.ts',
          language: 'typescript',
          code: `// Reverse Proxy Traffic Shifter (Legacy PHP to Microservices)
export const proxyTrafficRule = (req: Request): TargetRoute => {
  const modernizedEndpoints = [
    '/api/v2/users',
    '/api/v2/billing',
    '/api/v2/analytics'
  ];

  if (modernizedEndpoints.some(ep => req.path.startsWith(ep))) {
    // Route to new Node.js/NestJS Microservice Container
    return { targetHost: 'https://new-services.internal.net', version: 'v2-modern' };
  }

  // Fallback seamlessly to legacy monolith while under migration
  return { targetHost: 'https://legacy-monolith.internal.net', version: 'v1-legacy' };
};`
        }
      ],
      keyBenefits: [
        'Zero downtime during multi-month enterprise refactoring',
        'Continuous business continuity with instant rollback switches',
        'Elimination of technical debt without code rewrites from scratch'
      ]
    }
  ];

  const currentScenario = scenarios.find((s) => s.id === activeTab) || scenarios[0];
  const currentFile = currentScenario.codeFiles[activeFileIndex] || currentScenario.codeFiles[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      style={{
        backgroundColor: '#001238',
        borderRadius: '24px',
        border: '1.5px solid rgba(0, 210, 212, 0.25)',
        boxShadow: '0 25px 60px rgba(0, 10, 30, 0.55), 0 0 40px rgba(0, 210, 212, 0.08)',
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      {/* Top Header Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1.25rem 1.75rem',
          backgroundColor: '#000c26',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div style={{ display: 'flex', gap: '6px' }}>
            <span style={{ width: '11px', height: '11px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#ef4444' }} />
            <span style={{ width: '11px', height: '11px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#f59e0b' }} />
            <span style={{ width: '11px', height: '11px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#10b981' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: '0.5rem' }}>
            <Terminal size={15} color="#00d2d4" />
            <span style={{ fontSize: '0.825rem', fontWeight: 800, color: '#ffffff', letterSpacing: '0.04em' }}>HexaLearn // ARCHITECTURE WORKBENCH</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.25rem 0.65rem',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'rgba(103, 200, 74, 0.15)',
              border: '1px solid rgba(103, 200, 74, 0.35)',
              fontSize: '0.72rem',
              fontWeight: 800,
              color: 'var(--brand-accent-vibrant, #67C84A)'
            }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#67C84A', boxShadow: '0 0 6px #67C84A' }} />
            <span>LIVE PRODUCTION TOPOLOGY</span>
          </div>
        </div>
      </div>

      {/* Interactive Scenario Selector Tabs */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          backgroundColor: '#001640',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}
        className="workbench-tabs-grid"
      >
        {scenarios.map((sc) => {
          const TabIcon = sc.icon;
          const isActive = sc.id === activeTab;
          return (
            <button
              key={sc.id}
              onClick={() => {
                setActiveTab(sc.id);
                setActiveFileIndex(0);
              }}
              style={{
                padding: '1rem 1.25rem',
                backgroundColor: isActive ? '#001e54' : 'transparent',
                border: 'none',
                borderBottom: isActive ? `3px solid ${sc.accent}` : '3px solid transparent',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                transition: 'all 0.2s ease'
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '6px',
                  backgroundColor: isActive ? `${sc.accent}25` : 'rgba(255, 255, 255, 0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <TabIcon size={16} color={isActive ? sc.accent : 'rgba(255, 255, 255, 0.6)'} />
              </div>
              <div style={{ overflow: 'hidden' }}>
                <div
                  style={{
                    fontSize: '0.825rem',
                    fontWeight: 800,
                    color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.75)',
                    whiteSpace: 'nowrap',
                    textOverflow: 'ellipsis',
                    overflow: 'hidden'
                  }}
                >
                  {sc.name}
                </div>
                <div style={{ fontSize: '0.7rem', color: isActive ? sc.accent : 'rgba(255, 255, 255, 0.4)', fontWeight: 600 }}>
                  {sc.badge}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Workbench Body: 2 Columns (Narrative & Telemetry | Code IDE) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 1.35fr',
          minHeight: '440px'
        }}
        className="workbench-body-grid"
      >
        {/* Left Column: Context, Live Metrics, Architecture Highlights */}
        <div
          style={{
            padding: '2rem',
            borderRight: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.65rem' }}>
              <span
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  color: currentScenario.accent,
                  backgroundColor: `${currentScenario.accent}18`,
                  padding: '0.2rem 0.55rem',
                  borderRadius: '4px',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase'
                }}
              >
                ARCHITECTURE PATTERN
              </span>
            </div>

            <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.25, margin: '0 0 0.5rem' }}>
              {currentScenario.subtitle}
            </h3>

            <p style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.6, margin: '0 0 1.5rem' }}>
              {currentScenario.description}
            </p>

            {/* Live Telemetry Radar Pills */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '0.75rem',
                marginBottom: '1.75rem'
              }}
            >
              {[
                { label: 'Latency Benchmark', val: currentScenario.telemetry.latency, icon: Zap },
                { label: 'Throughput Capacity', val: currentScenario.telemetry.throughput, icon: Network },
                { label: 'High Availability', val: currentScenario.telemetry.uptime, icon: Server },
                { label: 'Security Boundary', val: currentScenario.telemetry.isolation, icon: ShieldCheck }
              ].map((m, idx) => {
                const MIcon = m.icon;
                return (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      borderRadius: '8px',
                      padding: '0.75rem 0.85rem',
                      border: '1px solid rgba(255, 255, 255, 0.08)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.25rem' }}>
                      <MIcon size={12} color={currentScenario.accent} />
                      <span style={{ fontSize: '0.68rem', color: 'rgba(255, 255, 255, 0.5)', fontWeight: 600 }}>
                        {m.label}
                      </span>
                    </div>
                    <div style={{ fontSize: '1rem', fontWeight: 800, color: '#ffffff', fontFamily: 'monospace' }}>
                      {m.val}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Enterprise Delivery Assurance Checklist */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {currentScenario.keyBenefits.map((b, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.85)' }}>
                  <CheckCircle2 size={14} color={currentScenario.accent} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: IDE Code Inspector */}
        <div style={{ display: 'flex', flexDirection: 'column', backgroundColor: '#000c24' }}>
          {/* File Tab Strip */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: '#00081c',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              padding: '0 0.75rem'
            }}
          >
            <div style={{ display: 'flex', gap: '2px', overflowX: 'auto' }}>
              {currentScenario.codeFiles.map((f, fIdx) => (
                <button
                  key={fIdx}
                  onClick={() => setActiveFileIndex(fIdx)}
                  style={{
                    padding: '0.65rem 1rem',
                    backgroundColor: activeFileIndex === fIdx ? '#000c24' : 'transparent',
                    border: 'none',
                    borderTop: activeFileIndex === fIdx ? `2px solid ${currentScenario.accent}` : '2px solid transparent',
                    color: activeFileIndex === fIdx ? '#ffffff' : 'rgba(255, 255, 255, 0.5)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    fontFamily: 'monospace',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem'
                  }}
                >
                  <Code2 size={12} color={activeFileIndex === fIdx ? currentScenario.accent : 'currentColor'} />
                  <span>{f.filename}</span>
                </button>
              ))}
            </div>

            <button
              onClick={handleCopy}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '4px',
                padding: '0.3rem 0.6rem',
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: '0.7rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              {copied ? <Check size={12} color="#67C84A" /> : <Copy size={12} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          {/* Code Viewer */}
          <div
            style={{
              padding: '1.25rem 1.5rem',
              overflowY: 'auto',
              maxHeight: '380px',
              fontFamily: 'Consolas, Monaco, "Andale Mono", "Ubuntu Mono", monospace',
              fontSize: '0.78rem',
              lineHeight: 1.6,
              color: '#cbd5e1'
            }}
          >
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
              <code>{currentFile.code}</code>
            </pre>
          </div>

          {/* Footer Bar */}
          <div
            style={{
              marginTop: 'auto',
              padding: '0.65rem 1.25rem',
              backgroundColor: '#00081c',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.7rem',
              color: 'rgba(255, 255, 255, 0.5)',
              fontFamily: 'monospace'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <GitBranch size={12} color={currentScenario.accent} />
              <span>Branch: Main · Commit: 7f38a12 (Verified)</span>
            </div>
            <span>UTF-8 · {currentFile.language.toUpperCase()}</span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .workbench-tabs-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .workbench-body-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .workbench-tabs-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
