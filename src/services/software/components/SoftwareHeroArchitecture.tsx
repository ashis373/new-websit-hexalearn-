import React, { useState } from 'react';
import { 
  Layers, 
  Database, 
  Server, 
  Workflow, 
  ShieldCheck, 
  ArrowRight, 
  Cpu, 
  Code2, 
  Network, 
  CheckCircle2, 
  Zap,
  Lock,
  GitBranch,
  Terminal,
  Activity
} from 'lucide-react';
import { useBusinessFact } from '../../../services/businessFacts';

export const SoftwareHeroArchitecture: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<'workflow' | 'architecture' | 'outcome'>('architecture');
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const iso9001Label = iso9001Fact.display || 'ISO 9001:2015';
  const iso27001Label = iso27001Fact.display || 'ISO/IEC 27001:2022';

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '560px',
        margin: '0 auto'
      }}
    >
      {/* Outer Holographic Cyber Enclosure */}
      <div
        style={{
          backgroundColor: '#001238',
          borderRadius: '24px',
          border: '1.5px solid rgba(0, 210, 212, 0.25)',
          padding: 'clamp(1.5rem, 3vw, 2.25rem)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(0, 69, 147, 0.3)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Subtle Cyber Grid Matrix Background */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(to right, rgba(0, 210, 212, 0.05) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0, 210, 212, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '24px 24px',
            pointerEvents: 'none'
          }}
        />

        {/* Ambient Top Glow */}
        <div
          style={{
            position: 'absolute',
            top: '-20%',
            right: '-10%',
            width: '280px',
            height: '280px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 210, 212, 0.2) 0%, transparent 70%)',
            filter: 'blur(50px)',
            pointerEvents: 'none'
          }}
        />

        {/* Header Telemetry Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem',
            paddingBottom: '0.85rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            position: 'relative',
            zIndex: 1
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#00d2d4', boxShadow: '0 0 10px #00d2d4' }} />
            <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#00d2d4', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              ENGINEERING PIPELINE
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.4rem' }}>
            {(['workflow', 'architecture', 'outcome'] as const).map((layer) => (
              <button
                key={layer}
                onClick={() => setActiveLayer(layer)}
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  padding: '0.25rem 0.55rem',
                  borderRadius: '6px',
                  backgroundColor: activeLayer === layer ? 'rgba(0, 210, 212, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                  border: `1px solid ${activeLayer === layer ? '#00d2d4' : 'rgba(255, 255, 255, 0.08)'}`,
                  color: activeLayer === layer ? '#ffffff' : 'rgba(255, 255, 255, 0.6)',
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                  transition: 'all 0.15s ease'
                }}
              >
                {layer}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive 3-Stage Connected Vector Flow */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', zIndex: 1 }}>
          {/* Layer 01: Business Operational Workflow */}
          <div
            onClick={() => setActiveLayer('workflow')}
            style={{
              padding: '1.15rem 1.25rem',
              borderRadius: '14px',
              backgroundColor: activeLayer === 'workflow' ? 'rgba(0, 69, 147, 0.35)' : 'rgba(255, 255, 255, 0.03)',
              border: `1.5px solid ${activeLayer === 'workflow' ? '#00d2d4' : 'rgba(255, 255, 255, 0.08)'}`,
              cursor: 'pointer',
              transition: 'all 0.25s ease',
              boxShadow: activeLayer === 'workflow' ? '0 8px 24px rgba(0, 210, 212, 0.15)' : 'none'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Workflow size={16} color="#00d2d4" />
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#ffffff' }}>01. Operational workflow decomposition</span>
              </div>
              <span style={{ fontSize: '0.65rem', fontWeight: 700, padding: '0.15rem 0.45rem', borderRadius: '4px', backgroundColor: 'rgba(0, 210, 212, 0.15)', color: '#00d2d4' }}>Business reality</span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.7)', margin: 0, lineHeight: 1.45 }}>
              Proprietary business rules, multi-tier approvals, legacy system constraints, and asynchronous user roles mapped before engineering.
            </p>
          </div>

          {/* Animated Transition Bus 1 */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '16px', position: 'relative' }}>
            <div style={{ width: '2px', height: '100%', backgroundColor: 'rgba(0, 210, 212, 0.4)' }} />
            <div
              style={{
                position: 'absolute',
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: '#00d2d4',
                boxShadow: '0 0 8px #00d2d4',
                animation: 'pulseGlow 1.8s ease-in-out infinite'
              }}
            />
          </div>

          {/* Layer 02: Resilient Software Architecture */}
          <div
            onClick={() => setActiveLayer('architecture')}
            style={{
              padding: '1.15rem 1.25rem',
              borderRadius: '14px',
              backgroundColor: activeLayer === 'architecture' ? 'rgba(0, 69, 147, 0.35)' : 'rgba(255, 255, 255, 0.03)',
              border: `1.5px solid ${activeLayer === 'architecture' ? '#49A429' : 'rgba(255, 255, 255, 0.08)'}`,
              cursor: 'pointer',
              transition: 'all 0.25s ease',
              boxShadow: activeLayer === 'architecture' ? '0 8px 24px rgba(73, 164, 41, 0.2)' : 'none'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Server size={16} color="#67C84A" />
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#ffffff' }}>02. Scalable cloud & API architecture</span>
              </div>
              <span style={{ fontSize: '0.65rem', fontWeight: 700, padding: '0.15rem 0.45rem', borderRadius: '4px', backgroundColor: 'rgba(73, 164, 41, 0.2)', color: '#67C84A' }}>
                Engineering Core
              </span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.7)', margin: 0, lineHeight: 1.45 }}>React/TypeScript frontend, node/__token_59_2__ microservices, robust relational databases, secure oauth2/__token_134_3__ auth, and auto-scaling cloud topologies.</p>
          </div>

          {/* Animated Transition Bus 2 */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '16px', position: 'relative' }}>
            <div style={{ width: '2px', height: '100%', backgroundColor: 'rgba(73, 164, 41, 0.4)' }} />
            <div
              style={{
                position: 'absolute',
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: '#67C84A',
                boxShadow: '0 0 8px #67C84A',
                animation: 'pulseGlow 1.8s ease-in-out 0.9s infinite'
              }}
            />
          </div>

          {/* Layer 03: Verified Operational Outcome */}
          <div
            onClick={() => setActiveLayer('outcome')}
            style={{
              padding: '1.15rem 1.25rem',
              borderRadius: '14px',
              backgroundColor: activeLayer === 'outcome' ? 'rgba(0, 69, 147, 0.35)' : 'rgba(255, 255, 255, 0.03)',
              border: `1.5px solid ${activeLayer === 'outcome' ? '#ffcd26' : 'rgba(255, 255, 255, 0.08)'}`,
              cursor: 'pointer',
              transition: 'all 0.25s ease',
              boxShadow: activeLayer === 'outcome' ? '0 8px 24px rgba(255, 205, 38, 0.2)' : 'none'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <ShieldCheck size={16} color="#ffcd26" />
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#ffffff' }}>03. Audited operational reliability</span>
              </div>
              <span style={{ fontSize: '0.65rem', fontWeight: 700, padding: '0.15rem 0.45rem', borderRadius: '4px', backgroundColor: 'rgba(255, 205, 38, 0.15)', color: '#ffcd26' }}>
                Production SLA
              </span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.7)', margin: 0, lineHeight: 1.45 }}>{iso9001Label} &amp; {iso27001Label} audited, automated Playwright regression, WCAG, ADA, and 508 compliance, and zero vendor lock-in code ownership.</p>
          </div>
        </div>

        {/* Live Metrics Footnote Strip */}
        <div
          style={{
            marginTop: '1.5rem',
            paddingTop: '1rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0.75rem',
            textAlign: 'center',
            position: 'relative',
            zIndex: 1
          }}
        >
          <div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff' }}>99.9%</div>
            <div style={{ fontSize: '0.68rem', color: 'rgba(255, 255, 255, 0.5)' }}>Production SLA</div>
          </div>
          <div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#67C84A' }}>100%</div>
            <div style={{ fontSize: '0.68rem', color: 'rgba(255, 255, 255, 0.5)' }}>IP ownership</div>
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#00d2d4', lineHeight: 1.3 }}>{iso27001Label}</div>
            <div style={{ fontSize: '0.68rem', color: 'rgba(255, 255, 255, 0.5)' }}>Certified security</div>
          </div>
        </div>
      </div>
    </div>
  );
};
