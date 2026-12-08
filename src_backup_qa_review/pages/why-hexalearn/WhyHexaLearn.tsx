import React, { useEffect } from 'react';
import { 
  ArrowRight, 
  Layers, 
  ShieldCheck, 
  Lock,
  Boxes,
  Award,
  KeyRound,
  Shield,
  FileCheck,
  Compass,
  Zap,
  ArrowUpRight
} from 'lucide-react';
import { Telemetry } from '../../services/telemetry';
import { CompanyHero } from '../../components/ui/CompanyHero';

interface WhyHexaLearnPageProps {
  onOpenConsultation: (topic: string) => void;
  onNavigate: (route: string) => void;
}

export const WhyHexaLearnPage: React.FC<WhyHexaLearnPageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Why HexaLearn | Connected Enterprise Learning & Technology Partner';
    Telemetry.trackPageView('/why-hexalearn');
  }, []);

  return (
    <div className="why-hexalearn-root" style={{ backgroundColor: '#ffffff', color: 'var(--text-primary, #001738)', overflowX: 'clip' }}>
      
      {/* ========================================================================= */}
      {/* 01. SECTION 01 — EXECUTIVE HERO (DARK NAVY)                               */}
      {/* ========================================================================= */}
      <CompanyHero
        variant="authority"
        motif="flow"
        breadcrumbs={[
          { label: 'Home', route: '/' },
          { label: 'Why HexaLearn' }
        ]}
        eyebrow={{
          text: 'STRATEGIC ENTERPRISE DIFFERENTIATION',
          icon: <Layers size={14} color="var(--brand-accent, #49A429)" />
        }}
        headline={
          <>
            One enterprise partner.{' '}
            <span style={{
              background: 'linear-gradient(135deg, #ffffff 0%, var(--brand-accent-vibrant, #67C84A) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Connected expertise.
            </span>
            <br />
            Accountable delivery.
          </>
        }
        description={
          <>
            Complex digital initiatives fail when capabilities are fragmented across separate vendors. HexaLearn unifies learning architecture, custom software, 3D multimedia, digital growth, and ISO-certified QA under a single synchronized delivery model.
          </>
        }
        primaryAction={{
          label: 'Talk to HexaLearn Leadership',
          onClick: () => onOpenConsultation('Why HexaLearn Strategic Consultation'),
          icon: <ArrowRight size={16} />
        }}
        secondaryAction={{
          label: 'Explore Our Capabilities',
          onClick: () => onNavigate('/our-expertise')
        }}
        sideContent={
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            borderRadius: '16px',
            border: '1px solid rgba(73, 164, 41, 0.25)',
            padding: '2rem',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3)'
          }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem' }}>
              UNIFIED ENTERPRISE MODEL
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
              <div>
                <div style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.1rem)', fontWeight: 900, color: '#ffffff', lineHeight: 1 }}>1 MSA</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.4rem', lineHeight: 1.4 }}>
                  Single contract & executive accountability
                </div>
              </div>

              <div>
                <div style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.1rem)', fontWeight: 900, color: 'var(--brand-accent, #49A429)', lineHeight: 1 }}>5-in-1</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.4rem', lineHeight: 1.4 }}>
                  Integrated practitioner squads
                </div>
              </div>

              <div>
                <div style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.1rem)', fontWeight: 900, color: '#ffffff', lineHeight: 1 }}>100%</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.4rem', lineHeight: 1.4 }}>
                  Client IP & Git source code ownership
                </div>
              </div>

              <div>
                <div style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.1rem)', fontWeight: 900, color: 'var(--brand-accent, #49A429)', lineHeight: 1 }}>ISO 9001</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.4rem', lineHeight: 1.4 }}>
                  Sprint-embedded quality & ISO 27001
                </div>
              </div>
            </div>
          </div>
        }
      />

      {/* ========================================================================= */}
      {/* 02. SECTION 02 — THE FRAGMENTATION PROBLEM (PURE WHITE)                   */}
      {/* ========================================================================= */}
      <section className="section" style={{ backgroundColor: '#ffffff', padding: 'clamp(4rem, 6vw, 6.5rem) 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.05fr 1fr',
            gap: 'clamp(2.5rem, 5vw, 5rem)',
            alignItems: 'center'
          }} className="asymmetric-split-grid">
            
            {/* Left: Editorial Statement */}
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>
                THE FRAGMENTATION PROBLEM
              </div>
              <h2 style={{ fontSize: 'clamp(2rem, 3.2vw, 2.85rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, lineHeight: 1.18, letterSpacing: '-0.025em', marginBottom: '1.25rem' }}>
                Transformation stalls when expertise is separated by contract boundaries.
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                Enterprises rarely lack access to individual skills. Friction occurs when design agencies, software houses, and testing contractors work in disconnected silos—forcing your internal teams to manage integration gaps and shifting vendor responsibilities.
              </p>
              
              <div style={{ borderLeft: '3px solid var(--brand-accent, #49A429)', paddingLeft: '1.25rem' }}>
                <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.25rem' }}>
                  The HexaLearn Alternative
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55 }}>
                  Five specialist disciplines co-develop within unified pods under a single synchronized governance model.
                </div>
              </div>
            </div>

            {/* Right: Graphic 01 — Convergence Architecture SVG */}
            <div style={{
              backgroundColor: 'var(--brand-navy-950, #000c22)',
              borderRadius: '20px',
              border: '1px solid rgba(73, 164, 41, 0.3)',
              padding: 'clamp(1.5rem, 3vw, 2.25rem)',
              boxShadow: '0 20px 45px rgba(0, 12, 34, 0.15)',
              position: 'relative'
            }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem' }}>
                CONVERGENCE ARCHITECTURE
              </div>

              <svg 
                viewBox="0 0 540 330" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                aria-label="Fragmented vs HexaLearn Connected Model Diagram"
              >
                <defs>
                  <linearGradient id="gradConGreen" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3E8F2A" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#49A429" stopOpacity="1" />
                    <stop offset="100%" stopColor="#67C84A" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="gradRedDashed" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#dc2626" stopOpacity="0.9" />
                  </linearGradient>
                </defs>

                {/* Top Section: Fragmented Silos */}
                <g transform="translate(10, 15)">
                  <text x="0" y="14" fill="#f87171" fontSize="11" fontWeight="800" letterSpacing="0.05em">FRAGMENTED MODEL (3-5 VENDORS)</text>
                  
                  <rect x="0" y="26" width="95" height="24" rx="4" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" strokeWidth="1" />
                  <text x="47" y="42" fill="#fca5a5" fontSize="9.5" fontWeight="700" textAnchor="middle">Agency A</text>

                  <rect x="0" y="56" width="95" height="24" rx="4" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" strokeWidth="1" />
                  <text x="47" y="72" fill="#fca5a5" fontSize="9.5" fontWeight="700" textAnchor="middle">Dev House B</text>

                  <rect x="0" y="86" width="95" height="24" rx="4" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" strokeWidth="1" />
                  <text x="47" y="102" fill="#fca5a5" fontSize="9.5" fontWeight="700" textAnchor="middle">QA Vendor C</text>

                  {/* Disconnected Diverging Lines */}
                  <path d="M 95,38 L 180,38 L 230,55" stroke="url(#gradRedDashed)" strokeWidth="1.5" strokeDasharray="3 3" />
                  <path d="M 95,68 L 210,68" stroke="url(#gradRedDashed)" strokeWidth="1.5" strokeDasharray="3 3" />
                  <path d="M 95,98 L 180,98 L 230,80" stroke="url(#gradRedDashed)" strokeWidth="1.5" strokeDasharray="3 3" />

                  {/* Friction Barrier */}
                  <rect x="235" y="32" width="160" height="74" rx="6" fill="#7f1d1d" stroke="#ef4444" strokeWidth="1.2" />
                  <text x="315" y="60" fill="#ffffff" fontSize="10" fontWeight="800" textAnchor="middle">INTEGRATION FRICTION</text>
                  <text x="315" y="78" fill="#fca5a5" fontSize="8.5" textAnchor="middle">Client Manages All Risk</text>
                </g>

                {/* Center Divider */}
                <line x1="10" y1="150" x2="530" y2="150" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />

                {/* Bottom Section: HexaLearn Connected Model */}
                <g transform="translate(10, 168)">
                  <text x="0" y="14" fill="#49A429" fontSize="11" fontWeight="800" letterSpacing="0.05em">HEXALEARN CONNECTED MODEL (1 PARTNER)</text>

                  {/* 5 Disciplines Feeder Nodes */}
                  <rect x="0" y="26" width="115" height="22" rx="4" fill="rgba(0, 34, 79, 0.7)" stroke="rgba(73, 164, 41, 0.5)" strokeWidth="1" />
                  <text x="57" y="41" fill="#ffffff" fontSize="9" fontWeight="700" textAnchor="middle">01 Learning & LXD</text>

                  <rect x="0" y="52" width="115" height="22" rx="4" fill="rgba(0, 34, 79, 0.7)" stroke="rgba(73, 164, 41, 0.5)" strokeWidth="1" />
                  <text x="57" y="67" fill="#ffffff" fontSize="9" fontWeight="700" textAnchor="middle">02 Software Engineering</text>

                  <rect x="0" y="78" width="115" height="22" rx="4" fill="rgba(0, 34, 79, 0.7)" stroke="rgba(73, 164, 41, 0.5)" strokeWidth="1" />
                  <text x="57" y="93" fill="#ffffff" fontSize="9" fontWeight="700" textAnchor="middle">03 Multimedia & 3D</text>

                  <rect x="0" y="104" width="115" height="22" rx="4" fill="rgba(0, 34, 79, 0.7)" stroke="rgba(73, 164, 41, 0.5)" strokeWidth="1" />
                  <text x="57" y="119" fill="#ffffff" fontSize="9" fontWeight="700" textAnchor="middle">04 Growth & QA</text>

                  {/* Converging Orthogonal Lines */}
                  <path d="M 115,37 C 180,37 200,75 235,75" stroke="url(#gradConGreen)" strokeWidth="1.8" />
                  <path d="M 115,63 C 160,63 190,75 235,75" stroke="url(#gradConGreen)" strokeWidth="1.8" />
                  <path d="M 115,89 C 160,89 190,75 235,75" stroke="url(#gradConGreen)" strokeWidth="1.8" />
                  <path d="M 115,115 C 180,115 200,75 235,75" stroke="url(#gradConGreen)" strokeWidth="1.8" />

                  {/* Synchronized Pod Core */}
                  <rect x="235" y="44" width="125" height="62" rx="6" fill="#00224f" stroke="#49A429" strokeWidth="1.5" />
                  <text x="297" y="70" fill="#ffffff" fontSize="10" fontWeight="800" textAnchor="middle">SYNCHRONIZED</text>
                  <text x="297" y="86" fill="#49A429" fontSize="9" fontWeight="700" textAnchor="middle">POD CORE</text>

                  {/* Output Flow Arrow */}
                  <path d="M 360,75 L 400,75" stroke="#49A429" strokeWidth="2.5" />
                  <polygon points="400,71 408,75 400,79" fill="#49A429" />

                  {/* Enterprise Outcome Target */}
                  <rect x="410" y="44" width="115" height="62" rx="6" fill="#49A429" />
                  <text x="467" y="70" fill="#000c22" fontSize="9.5" fontWeight="900" textAnchor="middle">ENTERPRISE</text>
                  <text x="467" y="86" fill="#ffffff" fontSize="9.5" fontWeight="800" textAnchor="middle">OUTCOME</text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 03. SECTION 03 — THE OPERATING MODEL (DARK NAVY)                          */}
      {/* ========================================================================= */}
      <section className="section-dark" style={{
        background: 'linear-gradient(180deg, var(--brand-navy-950, #000c22) 0%, var(--brand-navy-900, #001738) 100%)',
        color: '#ffffff',
        padding: 'clamp(4.5rem, 7vw, 7rem) 0',
        position: 'relative',
        borderBottom: '1px solid rgba(73, 164, 41, 0.25)'
      }}>
        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '820px', marginBottom: '3.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.65rem' }}>
              THE OPERATING MODEL
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.4vw, 2.9rem)', color: '#ffffff', fontWeight: 800, lineHeight: 1.18, letterSpacing: '-0.025em', marginBottom: '1.25rem' }}>
              Five disciplines. One operating objective.
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0 }}>
              Disciplines co-develop within unified sprints around your business goal. Instructional blueprints, cloud code, 3D assets, and quality verification advance synchronously from day one.
            </p>
          </div>

          {/* Graphic 02: Master Operating Pod Architecture SVG */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: 'clamp(1.75rem, 4vw, 3rem)',
            marginBottom: '3rem'
          }}>
            <svg 
              viewBox="0 0 960 480" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              style={{ width: '100%', height: 'auto', display: 'block' }}
              aria-label="Integrated Pod Operating Architecture"
            >
              <defs>
                <linearGradient id="opLineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#49A429" stopOpacity="0.4" />
                  <stop offset="50%" stopColor="#49A429" stopOpacity="1" />
                  <stop offset="100%" stopColor="#67C84A" stopOpacity="0.8" />
                </linearGradient>
              </defs>

              {/* 1. Top Stage: Client Objective Intake */}
              <g transform="translate(330, 20)">
                <rect x="0" y="0" width="300" height="52" rx="8" fill="rgba(0, 34, 79, 0.85)" stroke="#49A429" strokeWidth="1.5" />
                <text x="150" y="22" fill="#49A429" fontSize="9" fontWeight="800" letterSpacing="0.08em" textAnchor="middle">STAGE 01 · CLIENT OBJECTIVE INTAKE</text>
                <text x="150" y="39" fill="#ffffff" fontSize="11" fontWeight="800" textAnchor="middle">Enterprise Business & Capability Scope</text>
              </g>

              {/* Downward Connector Line */}
              <line x1="480" y1="72" x2="480" y2="120" stroke="#49A429" strokeWidth="2" strokeDasharray="4 4" />

              {/* Horizontal Distribution Manifold */}
              <path d="M 120,120 L 840,120" stroke="#49A429" strokeWidth="2" />
              <circle cx="120" cy="120" r="4" fill="#49A429" />
              <circle cx="300" cy="120" r="4" fill="#49A429" />
              <circle cx="480" cy="120" r="5" fill="#67C84A" />
              <circle cx="660" cy="120" r="4" fill="#49A429" />
              <circle cx="840" cy="120" r="4" fill="#49A429" />

              {/* 2. Five Discipline Nodes */}
              {/* 01 Learning & LXD */}
              <g transform="translate(50, 145)">
                <rect x="0" y="0" width="140" height="60" rx="6" fill="#001738" stroke="rgba(73, 164, 41, 0.4)" strokeWidth="1" />
                <text x="70" y="24" fill="#49A429" fontSize="9" fontWeight="800" textAnchor="middle">01 LEARNING & LXD</text>
                <text x="70" y="44" fill="#ffffff" fontSize="9.5" fontWeight="700" textAnchor="middle">Pedagogy + LXD</text>
              </g>
              <line x1="120" y1="120" x2="120" y2="145" stroke="#49A429" strokeWidth="1.5" />

              {/* 02 Software Engineering */}
              <g transform="translate(230, 145)">
                <rect x="0" y="0" width="140" height="60" rx="6" fill="#001738" stroke="rgba(73, 164, 41, 0.4)" strokeWidth="1" />
                <text x="70" y="24" fill="#49A429" fontSize="9" fontWeight="800" textAnchor="middle">02 SOFTWARE ENG</text>
                <text x="70" y="44" fill="#ffffff" fontSize="9.5" fontWeight="700" textAnchor="middle">Cloud + APIs</text>
              </g>
              <line x1="300" y1="120" x2="300" y2="145" stroke="#49A429" strokeWidth="1.5" />

              {/* 03 Multimedia & 3D */}
              <g transform="translate(410, 145)">
                <rect x="0" y="0" width="140" height="60" rx="6" fill="#001738" stroke="#49A429" strokeWidth="1.2" />
                <text x="70" y="24" fill="#49A429" fontSize="9" fontWeight="800" textAnchor="middle">03 MULTIMEDIA & 3D</text>
                <text x="70" y="44" fill="#ffffff" fontSize="9.5" fontWeight="700" textAnchor="middle">Simulation + WebGL</text>
              </g>
              <line x1="480" y1="120" x2="480" y2="145" stroke="#49A429" strokeWidth="1.5" />

              {/* 04 Digital Growth */}
              <g transform="translate(590, 145)">
                <rect x="0" y="0" width="140" height="60" rx="6" fill="#001738" stroke="rgba(73, 164, 41, 0.4)" strokeWidth="1" />
                <text x="70" y="24" fill="#49A429" fontSize="9" fontWeight="800" textAnchor="middle">04 DIGITAL GROWTH</text>
                <text x="70" y="44" fill="#ffffff" fontSize="9.5" fontWeight="700" textAnchor="middle">Accessibility + UX</text>
              </g>
              <line x1="660" y1="120" x2="660" y2="145" stroke="#49A429" strokeWidth="1.5" />

              {/* 05 QA & Testing */}
              <g transform="translate(770, 145)">
                <rect x="0" y="0" width="140" height="60" rx="6" fill="#001738" stroke="rgba(73, 164, 41, 0.4)" strokeWidth="1" />
                <text x="70" y="24" fill="#49A429" fontSize="9" fontWeight="800" textAnchor="middle">05 QA & TESTING</text>
                <text x="70" y="44" fill="#ffffff" fontSize="9.5" fontWeight="700" textAnchor="middle">Quality + ISO</text>
              </g>
              <line x1="840" y1="120" x2="840" y2="145" stroke="#49A429" strokeWidth="1.5" />

              {/* Converging Feeder Lines into Synchronized Core */}
              <path d="M 120,205 C 120,260 400,260 480,260" stroke="url(#opLineGrad)" strokeWidth="1.8" />
              <path d="M 300,205 C 300,260 420,260 480,260" stroke="url(#opLineGrad)" strokeWidth="1.8" />
              <path d="M 480,205 L 480,260" stroke="url(#opLineGrad)" strokeWidth="2" />
              <path d="M 660,205 C 660,260 540,260 480,260" stroke="url(#opLineGrad)" strokeWidth="1.8" />
              <path d="M 840,205 C 840,260 560,260 480,260" stroke="url(#opLineGrad)" strokeWidth="1.8" />

              {/* 3. Stage 02: Synchronized Pod Core Hub */}
              <g transform="translate(300, 275)">
                <rect x="0" y="0" width="360" height="64" rx="8" fill="#00224f" stroke="#49A429" strokeWidth="1.8" />
                <text x="180" y="26" fill="#49A429" fontSize="9.5" fontWeight="800" letterSpacing="0.08em" textAnchor="middle">STAGE 02 · SYNCHRONIZED POD CORE</text>
                <text x="180" y="48" fill="#ffffff" fontSize="12" fontWeight="800" textAnchor="middle">Multidisciplinary Co-Development Pod</text>
              </g>

              {/* Lower Vertical Trunk */}
              <line x1="480" y1="339" x2="480" y2="395" stroke="#49A429" strokeWidth="2.5" />

              {/* 4. Stage 03: Enterprise Outcome */}
              <g transform="translate(320, 395)">
                <rect x="0" y="0" width="320" height="56" rx="8" fill="#49A429" />
                <text x="160" y="24" fill="#000c22" fontSize="9.5" fontWeight="900" letterSpacing="0.08em" textAnchor="middle">STAGE 03 · ENTERPRISE OUTCOME</text>
                <text x="160" y="43" fill="#ffffff" fontSize="11.5" fontWeight="800" textAnchor="middle">100% Client Asset Handover & IP Custody</text>
              </g>
            </svg>
          </div>

          {/* Compact 5 Discipline Strip */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '1rem'
          }} className="compact-discipline-strip">
            {[
              { num: '01', name: 'Learning & LXD', sub: 'Pedagogy + LXD' },
              { num: '02', name: 'Software Engineering', sub: 'Cloud + APIs' },
              { num: '03', name: 'Multimedia & 3D', sub: 'Simulation + WebGL' },
              { num: '04', name: 'Digital Growth', sub: 'Accessibility + UX' },
              { num: '05', name: 'QA & Testing', sub: 'Quality + ISO' }
            ].map((d, i) => (
              <div key={i} style={{
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                borderRadius: '8px',
                padding: '1rem',
                borderLeft: '3px solid var(--brand-accent, #49A429)'
              }}>
                <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', fontFamily: 'monospace' }}>
                  {d.num}
                </div>
                <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#ffffff', marginTop: '0.2rem' }}>
                  {d.name}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.15rem' }}>
                  {d.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 04. SECTION 04 — DECISION CONFIDENCE (LIGHT SLATE)                        */}
      {/* ========================================================================= */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', padding: 'clamp(4.5rem, 6vw, 6.5rem) 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          
          <div style={{ maxWidth: '820px', marginBottom: '3.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.65rem' }}>
              DECISION CONFIDENCE
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.2vw, 2.85rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, lineHeight: 1.18, letterSpacing: '-0.025em', marginBottom: '1rem' }}>
              Built to give enterprise teams confidence at every stage.
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              From ownership and security to quality and delivery governance, the safeguards are built into the way HexaLearn works.
            </p>
          </div>

          {/* Graphic 03: 5 Connected Nodes Line Architecture */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '20px',
            border: '1px solid var(--border-light, #e2e8f0)',
            padding: 'clamp(1.75rem, 3.5vw, 2.75rem)',
            boxShadow: '0 10px 30px rgba(0, 18, 56, 0.04)'
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '1.5rem'
            }} className="confidence-points-grid">
              
              {[
                {
                  num: '01',
                  title: 'Accountability',
                  desc: 'One MSA. One delivery partner.'
                },
                {
                  num: '02',
                  title: 'Collaboration',
                  desc: 'Specialists work from shared sprint backlogs.'
                },
                {
                  num: '03',
                  title: 'Enterprise Control',
                  desc: 'Your organization retains ownership of delivered assets.'
                },
                {
                  num: '04',
                  title: 'Embedded Quality',
                  desc: 'Quality and accessibility checks happen throughout delivery.'
                },
                {
                  num: '05',
                  title: 'Scalable Delivery',
                  desc: 'Expand capability without rebuilding the vendor ecosystem.'
                }
              ].map((pt, idx) => (
                <div key={idx} style={{
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-start'
                }}>
                  {/* Top Connector Line */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
                    <span style={{ 
                      width: '28px', 
                      height: '28px', 
                      borderRadius: '50%', 
                      backgroundColor: 'rgba(73, 164, 41, 0.12)', 
                      color: 'var(--brand-accent, #49A429)', 
                      fontSize: '0.8rem', 
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'monospace',
                      flexShrink: 0
                    }}>
                      {pt.num}
                    </span>
                    <div style={{ height: '2px', flex: 1, backgroundColor: idx === 4 ? 'transparent' : 'rgba(73, 164, 41, 0.3)' }} />
                  </div>

                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.4rem', lineHeight: 1.25 }}>
                    {pt.title}
                  </h3>
                  <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                    {pt.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 05. SECTION 05 — INTELLECTUAL PROPERTY + DELIVERY CONTROL (DARK SECTION)   */}
      {/* ========================================================================= */}
      <section className="section-dark" style={{
        background: 'linear-gradient(180deg, var(--brand-navy-950, #000c22) 0%, var(--brand-navy-900, #001738) 100%)',
        color: '#ffffff',
        padding: 'clamp(4.5rem, 6vw, 6.5rem) 0',
        borderBottom: '1px solid rgba(73, 164, 41, 0.25)'
      }}>
        <div className="container-wide">
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 1fr',
            gap: 'clamp(2rem, 4vw, 3.5rem)',
            alignItems: 'stretch'
          }} className="asymmetric-split-grid">
            
            {/* Part A: IP Ownership */}
            <div style={{
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderRadius: '20px',
              border: '1px solid rgba(73, 164, 41, 0.3)',
              padding: 'clamp(1.75rem, 3vw, 2.5rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
                  INTELLECTUAL PROPERTY PROMISE
                </div>
                <h2 style={{ fontSize: 'clamp(1.75rem, 2.5vw, 2.25rem)', fontWeight: 800, color: '#ffffff', lineHeight: 1.25, marginBottom: '1.25rem' }}>
                  Built for your business. Owned by your business.
                </h2>
                
                {/* Visual Asset Ownership Strip */}
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.45rem',
                  marginBottom: '1.75rem'
                }}>
                  {['SOURCE CODE', 'COURSEWARE', 'DESIGN SYSTEMS', 'DATA SCHEMAS', 'RUNBOOKS'].map((asset, i) => (
                    <span key={i} style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      borderRadius: '4px',
                      padding: '0.35rem 0.65rem',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: 'var(--text-inverse-muted, #94a3b8)',
                      letterSpacing: '0.04em'
                    }}>
                      {asset}
                    </span>
                  ))}
                </div>
              </div>

              {/* 100% Client IP Custody Badge */}
              <div style={{
                backgroundColor: 'rgba(73, 164, 41, 0.15)',
                border: '1.5px solid var(--brand-accent, #49A429)',
                borderRadius: '10px',
                padding: '1rem 1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <ShieldCheck size={20} color="var(--brand-accent, #49A429)" />
                  <span style={{ fontSize: '0.95rem', fontWeight: 900, color: '#ffffff', letterSpacing: '0.05em' }}>
                    100% CLIENT IP CUSTODY
                  </span>
                </div>
                <span style={{ fontSize: '0.78rem', color: 'var(--brand-accent, #49A429)', fontWeight: 800 }}>
                  Zero Vendor Lock-In
                </span>
              </div>
            </div>

            {/* Part B: Delivery Control System (Graphic 04: Process Line) */}
            <div style={{
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              padding: 'clamp(1.75rem, 3vw, 2.5rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    DELIVERY CONTROL SYSTEM
                  </div>
                  <button
                    onClick={() => onNavigate('/company/quality-security')}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      color: 'var(--brand-accent, #49A429)',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    <span>Quality & Security Architecture</span>
                    <ArrowRight size={13} />
                  </button>
                </div>

                {/* 5-Stage Stepped Progression Path */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {[
                    { stage: '01 DISCOVER', checkpoint: 'ISO 27001 Security Boundary' },
                    { stage: '02 ARCHITECT', checkpoint: 'Accessibility Design Gate' },
                    { stage: '03 BUILD', checkpoint: 'Automated Engineering QA' },
                    { stage: '04 VALIDATE', checkpoint: 'ISO 9001 QA Sign-Off' },
                    { stage: '05 TRANSFER', checkpoint: 'Full IP Handover & Runbook Delivery' }
                  ].map((stg, i) => (
                    <div key={i} style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.65rem 1rem',
                      borderRadius: '8px',
                      backgroundColor: i === 4 ? 'rgba(73, 164, 41, 0.12)' : 'rgba(0, 23, 56, 0.6)',
                      border: i === 4 ? '1px solid var(--brand-accent, #49A429)' : '1px solid rgba(255, 255, 255, 0.06)'
                    }}>
                      <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#ffffff', fontFamily: 'monospace' }}>
                        {stg.stage}
                      </span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: i === 4 ? 'var(--brand-accent, #49A429)' : 'var(--text-inverse-muted, #94a3b8)' }}>
                        {stg.checkpoint}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 06. SECTION 06 — ENGAGEMENT SCALE (PURE WHITE)                            */}
      {/* ========================================================================= */}
      <section className="section" style={{ backgroundColor: '#ffffff', padding: 'clamp(4.5rem, 6vw, 6.5rem) 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          
          <div style={{ maxWidth: '820px', marginBottom: '3rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.65rem' }}>
              ENGAGEMENT SCALE
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.2vw, 2.85rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, lineHeight: 1.18, letterSpacing: '-0.025em', marginBottom: '1rem' }}>
              Start focused. Scale with confidence.
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              The same delivery governance can support a specialist milestone, a dedicated squad, or a long-term enterprise program.
            </p>
          </div>

          {/* Graphic 05: Ascending Connected Path */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.25rem'
          }} className="scale-continuum-grid">
            
            {[
              {
                num: '01',
                title: 'Targeted Practice',
                desc: 'Specialized expertise for a critical milestone or audit.'
              },
              {
                num: '02',
                title: 'Synchronized Squad',
                desc: 'Dedicated agile pod delivering predictable monthly sprint velocity.'
              },
              {
                num: '03',
                title: 'Multi-Pod Program',
                desc: 'Multiple squads modernizing enterprise catalogs and platform code.'
              },
              {
                num: '04',
                title: 'Strategic Partner',
                desc: 'Long-term extension of internal tech and learning leadership.'
              }
            ].map((tier, idx) => (
              <div key={idx} style={{
                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                borderRadius: '14px',
                border: '1px solid var(--border-light, #e2e8f0)',
                borderTop: `3px solid ${idx === 3 ? 'var(--brand-accent, #49A429)' : 'var(--brand-navy-900, #001738)'}`,
                padding: 'clamp(1.5rem, 2.5vw, 2rem)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
              }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', fontFamily: 'monospace' }}>
                      LEVEL {tier.num}
                    </span>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: idx >= 2 ? 'var(--brand-accent, #49A429)' : 'var(--border-light, #cbd5e1)' }} />
                  </div>

                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.5rem', lineHeight: 1.3 }}>
                    {tier.title}
                  </h3>

                  <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                    {tier.desc}
                  </p>
                </div>

                <div style={{ marginTop: '1.5rem', height: '2px', width: '100%', backgroundColor: 'var(--border-light, #e2e8f0)' }}>
                  <div style={{ height: '100%', width: `${(idx + 1) * 25}%`, backgroundColor: 'var(--brand-accent, #49A429)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 07. SECTION 07 — VERIFIED ENTERPRISE OUTCOMES (LIGHT SLATE)               */}
      {/* ========================================================================= */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', padding: 'clamp(4.5rem, 6vw, 6.5rem) 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '1.5rem',
            marginBottom: '3rem'
          }}>
            <div style={{ maxWidth: '780px' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.65rem' }}>
                VERIFIED ENTERPRISE OUTCOMES
              </div>
              <h2 style={{ fontSize: 'clamp(2rem, 3.2vw, 2.85rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, lineHeight: 1.18, letterSpacing: '-0.025em', marginBottom: '0.75rem' }}>
                Proof across real enterprise programs.
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: 0 }}>
                Examples of how connected learning, software, multimedia and QA capabilities come together in delivery.
              </p>
            </div>

            <button
              onClick={() => onNavigate('/case-studies')}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'var(--brand-accent, #49A429)',
                fontSize: '0.9rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <span>View Full Case Studies Library</span>
              <ArrowRight size={15} />
            </button>
          </div>

          {/* 3 Compact Proof Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.75rem'
          }} className="proof-case-grid">
            
            {/* Amazon */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              border: '1px solid var(--border-light, #e2e8f0)',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 4px 15px rgba(0, 18, 56, 0.03)'
            }}>
              <div>
                <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.4rem' }}>
                  GLOBAL TECHNOLOGY & RETAIL
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.6rem', lineHeight: 1.3 }}>
                  Amazon
                </h3>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--brand-navy-900, #001738)', marginBottom: '0.5rem' }}>
                  Systems Training Program for New Employee Onboarding
                </div>
                <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                  Interactive Storyline system simulations and certification pathways.
                </p>
              </div>

              <div style={{ marginTop: '1.75rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light, #e2e8f0)' }}>
                <button
                  onClick={() => onNavigate('/case-studies/amazon-systems-training-atrops')}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: 'var(--brand-accent, #49A429)',
                    fontSize: '0.825rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  <span>View Case Study</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>

            {/* IKEA */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              border: '1px solid var(--border-light, #e2e8f0)',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 4px 15px rgba(0, 18, 56, 0.03)'
            }}>
              <div>
                <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.4rem' }}>
                  MULTINATIONAL RETAIL
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.6rem', lineHeight: 1.3 }}>
                  IKEA
                </h3>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--brand-navy-900, #001738)', marginBottom: '0.5rem' }}>
                  300-Course Conversion & Modernization Factory
                </div>
                <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                  Dedicated authoring delivery supporting large-scale course modernization.
                </p>
              </div>

              <div style={{ marginTop: '1.75rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light, #e2e8f0)' }}>
                <button
                  onClick={() => onNavigate('/case-studies/ikea-300-course-conversion')}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: 'var(--brand-accent, #49A429)',
                    fontSize: '0.825rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  <span>View Case Study</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>

            {/* Navala Travel Health */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              border: '1px solid var(--border-light, #e2e8f0)',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 4px 15px rgba(0, 18, 56, 0.03)'
            }}>
              <div>
                <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.4rem' }}>
                  HEALTHCARE & LIFE SCIENCES
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.6rem', lineHeight: 1.3 }}>
                  Navala Travel Health
                </h3>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--brand-navy-900, #001738)', marginBottom: '0.5rem' }}>
                  Digital Travel Healthcare Platform
                </div>
                <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                  Connected role-based portals, telehealth and care coordination.
                </p>
              </div>

              <div style={{ marginTop: '1.75rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light, #e2e8f0)' }}>
                <button
                  onClick={() => onNavigate('/case-studies/navala-travel-health')}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: 'var(--brand-accent, #49A429)',
                    fontSize: '0.825rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  <span>View Case Study</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 08. SECTION 08 — CLOSING STRATEGIC CONVERSION ANCHOR (DARK NAVY)          */}
      {/* ========================================================================= */}
      <section style={{
        background: 'linear-gradient(180deg, var(--brand-navy-950, #000c22) 0%, #000817 100%)',
        color: '#ffffff',
        padding: 'clamp(5rem, 8vw, 7.5rem) 0',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container" style={{ maxWidth: '820px', position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>
            START THE CONVERSATION
          </div>

          <h2 style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.2rem)', color: '#ffffff', marginBottom: '1.25rem', lineHeight: 1.18, fontWeight: 900, letterSpacing: '-0.025em' }}>
            Have an enterprise challenge that crosses disciplines?
          </h2>

          <p style={{ fontSize: 'clamp(1.05rem, 1.6vw, 1.2rem)', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, marginBottom: '2.75rem' }}>
            Connect directly with HexaLearn practice leadership. We will evaluate your scope, assemble the right multidisciplinary squad, and outline a governed delivery roadmap.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => onOpenConsultation('Why HexaLearn Strategic Consultation')}
              className="btn btn-primary"
              style={{ 
                padding: '1rem 2.5rem', 
                fontSize: '1rem', 
                fontWeight: 800,
                backgroundColor: 'var(--brand-accent, #49A429)',
                borderColor: 'var(--brand-accent, #49A429)',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                borderRadius: '6px',
                cursor: 'pointer',
                boxShadow: '0 8px 25px rgba(73, 164, 41, 0.4)'
              }}
            >
              <span>Talk to Leadership</span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => onNavigate('/our-expertise')}
              className="btn btn-secondary"
              style={{ 
                padding: '1rem 2.25rem', 
                fontSize: '1rem', 
                fontWeight: 700, 
                backgroundColor: 'rgba(255, 255, 255, 0.08)', 
                color: '#ffffff', 
                borderColor: 'rgba(255, 255, 255, 0.2)',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              <span>Explore Capabilities</span>
            </button>
          </div>
        </div>
      </section>

      {/* Responsive Stylesheet Adjustments */}
      <style>{`
        @media (max-width: 1024px) {
          .asymmetric-split-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .confidence-points-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.5rem !important;
          }
          .scale-continuum-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .proof-case-grid {
            grid-template-columns: 1fr !important;
          }
          .compact-discipline-strip {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }

        @media (max-width: 768px) {
          .confidence-points-grid,
          .scale-continuum-grid,
          .compact-discipline-strip {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
