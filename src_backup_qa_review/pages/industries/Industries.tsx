import React from 'react';
import { 
  Building2, 
  ArrowRight, 
  ChevronRight, 
  Layers, 
  ShieldCheck, 
  Sparkles, 
  TrendingUp,
  Landmark,
  Activity,
  Car,
  Cpu,
  GraduationCap,
  ShoppingBag,
  Truck,
  Zap,
  Briefcase,
  CheckCircle2,
  Globe2,
  MapPin,
  FileCheck2,
  Award,
  Layers3,
  Network
} from 'lucide-react';
import { INDUSTRIES_DATA, IndustryDetailData } from '../../data/industries';
import { IndustryHero } from '../../components/ui/IndustryHero';

interface IndustriesListingProps {
  onSelectIndustry: (slug: string) => void;
  onOpenConsultation: (topic: string) => void;
  onNavigate?: (route: string) => void;
}

export const IndustriesListing: React.FC<IndustriesListingProps> = ({
  onSelectIndustry,
  onOpenConsultation,
  onNavigate
}) => {
  const industriesList = Object.values(INDUSTRIES_DATA);

  // Dynamic industry icon mapping
  const getIndustryIcon = (id: string, size = 22) => {
    switch (id) {
      case 'bfsi': return <Landmark size={size} color="var(--brand-cyan-300, #00d2d4)" />;
      case 'healthcare-life-sciences': return <Activity size={size} color="var(--brand-cyan-300, #00d2d4)" />;
      case 'pharmaceuticals': return <Activity size={size} color="var(--brand-cyan-300, #00d2d4)" />;
      case 'automotive-manufacturing': return <Car size={size} color="var(--brand-cyan-300, #00d2d4)" />;
      case 'technology-software': return <Cpu size={size} color="var(--brand-cyan-300, #00d2d4)" />;
      case 'education-edtech': return <GraduationCap size={size} color="var(--brand-cyan-300, #00d2d4)" />;
      case 'retail-consumer': return <ShoppingBag size={size} color="var(--brand-cyan-300, #00d2d4)" />;
      case 'logistics-supply-chain': return <Truck size={size} color="var(--brand-cyan-300, #00d2d4)" />;
      case 'energy-utilities': return <Zap size={size} color="var(--brand-cyan-300, #00d2d4)" />;
      case 'professional-services': return <Briefcase size={size} color="var(--brand-cyan-300, #00d2d4)" />;
      case 'aviation-aerospace': return <Globe2 size={size} color="var(--brand-cyan-300, #00d2d4)" />;
      case 'real-estate-infrastructure': return <Building2 size={size} color="var(--brand-cyan-300, #00d2d4)" />;
      default: return <Building2 size={size} color="var(--brand-cyan-300, #00d2d4)" />;
    }
  };

  // Specific visual motif indicators for matrix cards (Incorporating 24 legacy industry sectors)
  const getIndustryDomainBadge = (id: string) => {
    switch (id) {
      case 'bfsi': return 'Finance, Securities & Insurance';
      case 'healthcare-life-sciences': return 'Healthcare & Clinical Compliance';
      case 'pharmaceuticals': return 'Pharma, GxP & Drug Safety';
      case 'automotive-manufacturing': return 'Automobile & Industrial Safety';
      case 'technology-software': return 'Electronics, IT & BPM';
      case 'education-edtech': return 'K-12 & Higher Education';
      case 'retail-consumer': return 'Retail & Personal Care';
      case 'logistics-supply-chain': return 'Logistics & Fire/Safety SOPs';
      case 'energy-utilities': return 'Utilities & High-Hazard SOPs';
      case 'professional-services': return 'Legal, HR & Soft Skills';
      case 'aviation-aerospace': return 'Aviation, Navigation & Defense';
      case 'real-estate-infrastructure': return 'Real Estate & Infrastructure';
      default: return 'Enterprise Architecture';
    }
  };

  return (
    <div className="industries-listing-wrapper" style={{ backgroundColor: '#ffffff', color: 'var(--text-primary, #001738)', overflowX: 'clip' }}>
      
      {/* ========================================================================= */}
      {/* 01. SECTION 01: INDUSTRY AUTHORITY HERO                                  */}
      {/* ========================================================================= */}
      <IndustryHero
        motif="general"
        breadcrumbs={[
          { label: 'Home', route: '/' },
          { label: 'Industries' }
        ]}
        eyebrow={{
          text: 'CROSS-SECTOR DELIVERY EXCELLENCE',
          icon: <Building2 size={14} color="var(--brand-cyan-300, #00d2d4)" />
        }}
        headline={
          <>
            Learning, technology and digital experiences<br />
            built around your industry.
          </>
        }
        description={
          <>
            HexaLearn adapts instructional architecture, bespoke software engineering, 3D multimedia, and ISO 9001/27001 QA around the exact regulatory frameworks, operational realities, and technology environments of global enterprises.
          </>
        }
        primaryAction={{
          label: 'Consult with an Industry Lead',
          onClick: () => onOpenConsultation('Industry Gateway Consultation'),
          icon: <ArrowRight size={16} />
        }}
        secondaryAction={{
          label: 'Explore Industry Matrix',
          onClick: () => {
            document.getElementById('industries-directory')?.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        sideContent={
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '14px',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            padding: '1.85rem',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem'
          }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              CROSS-DISCIPLINE CAPABILITY
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem' }}>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff' }}>12+</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.15rem' }}>Global Industry Sectors</div>
              </div>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff' }}>5-in-1</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.15rem' }}>Integrated Squad Model</div>
              </div>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff' }}>100%</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.15rem' }}>Full Client IP Ownership</div>
              </div>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff' }}>ISO 27001</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.15rem' }}>Quality & Security Certified</div>
              </div>
            </div>
          </div>
        }
      />

      {/* ========================================================================= */}
      {/* 02. SECTION 02: INTERNATIONAL CLIENT REACH & DELIVERY EXPERIENCE           */}
      {/* ========================================================================= */}
      <section style={{ 
        backgroundColor: '#ffffff', 
        padding: 'clamp(3.5rem, 5vw, 4.75rem) 0',
        borderBottom: '1px solid var(--border-light, #e2e8f0)'
      }}>
        <div className="container-wide">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1.1fr 1.3fr', 
            gap: 'clamp(2rem, 4vw, 4rem)',
            alignItems: 'center'
          }} className="global-delivery-grid">
            <div>
              <div style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '0.45rem', 
                fontSize: '0.75rem', 
                fontWeight: 800, 
                color: 'var(--brand-blue-600, #004593)', 
                textTransform: 'uppercase', 
                letterSpacing: '0.08em', 
                marginBottom: '0.5rem' 
              }}>
                <Globe2 size={15} />
                <span>INTERNATIONAL CLIENT REACH & DELIVERY EXPERIENCE</span>
              </div>

              <h2 style={{ 
                fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)', 
                color: 'var(--brand-navy-950, #000c22)', 
                fontWeight: 800, 
                lineHeight: 1.2, 
                margin: '0 0 1rem 0', 
                letterSpacing: '-0.02em' 
              }}>
                Centralized Indian engineering headquarters delivering to enterprise clients across global markets.
              </h2>

              <p style={{ fontSize: '0.98rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: '0 0 1.5rem 0' }}>
                HexaLearn operates advanced instructional design, software development, and quality engineering facilities in Bhubaneswar and Noida, providing synchronized delivery across North America, Europe, the Middle East, and APAC.
              </p>

              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button
                  onClick={() => onNavigate ? onNavigate('/global-reach') : onOpenConsultation('Global Delivery Inquiry')}
                  className="btn btn-secondary"
                  style={{ padding: '0.65rem 1.35rem', fontSize: '0.88rem', fontWeight: 700 }}
                >
                  <span>Explore Global Reach</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>

            {/* Global Geographic Delivery Bar with Flow Rail */}
            <div style={{
              backgroundColor: 'var(--brand-navy-950, #000c22)',
              borderRadius: '16px',
              padding: 'clamp(1.5rem, 2.5vw, 2.25rem)',
              color: '#ffffff',
              boxShadow: '0 15px 35px rgba(0, 18, 56, 0.08)',
              position: 'relative'
            }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem' }}>
                CENTRALIZED R&D → GLOBAL DELIVERY CONTINUUM
              </div>

              {/* Delivery Continuum Nodes */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* Node 1: Headquarters */}
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.85rem',
                  padding: '0.85rem 1rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  borderRadius: '10px',
                  border: '1px solid rgba(0, 210, 212, 0.25)'
                }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--brand-cyan-300, #00d2d4)', marginTop: '5px', boxShadow: '0 0 8px var(--brand-cyan-300)' }} />
                  <div>
                    <strong style={{ color: '#ffffff', fontSize: '0.92rem' }}>India (HQ & Central R&D)</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.15rem' }}>
                      Bhubaneswar & Noida · 150+ Full-time Instructional Architects, Engineers & QA Leads
                    </div>
                  </div>
                </div>

                {/* Node 2: North America */}
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.85rem',
                  padding: '0.85rem 1rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  borderRadius: '10px',
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--brand-blue-400, #38bdf8)', marginTop: '5px' }} />
                  <div>
                    <strong style={{ color: '#ffffff', fontSize: '0.92rem' }}>North America</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.15rem' }}>
                      EST / CST / PST Timezone Alignment · Enterprise SaaS, Healthcare & Higher Ed
                    </div>
                  </div>
                </div>

                {/* Node 3: Europe & UK */}
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.85rem',
                  padding: '0.85rem 1rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  borderRadius: '10px',
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--brand-green-500, #49A429)', marginTop: '5px' }} />
                  <div>
                    <strong style={{ color: '#ffffff', fontSize: '0.92rem' }}>Europe & UK</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.15rem' }}>
                      GDPR Conformance · Multilingual Localization & Large-Scale Retail Conversions
                    </div>
                  </div>
                </div>

                {/* Node 4: Middle East & APAC */}
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.85rem',
                  padding: '0.85rem 1rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  borderRadius: '10px',
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--brand-gold-400, #ffcd26)', marginTop: '5px' }} />
                  <div>
                    <strong style={{ color: '#ffffff', fontSize: '0.92rem' }}>Middle East & APAC</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.15rem' }}>
                      Bilingual RTL Localization · High-Concurrency Public Infrastructure & Banking
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 03. SECTION 03: DARK EDITORIAL — CROSS-PRACTICE CONVERGENCE SYSTEM        */}
      {/* ========================================================================= */}
      <section style={{
        backgroundColor: 'var(--brand-navy-950, #000c22)',
        color: '#ffffff',
        padding: 'clamp(4.5rem, 6vw, 6.5rem) 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle background network grid */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(0, 69, 147, 0.12) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 69, 147, 0.12) 1px, transparent 1px)
          `,
          backgroundSize: '32px 32px',
          opacity: 0.6,
          pointerEvents: 'none'
        }} />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '820px', marginBottom: '3.5rem' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.75rem',
              fontWeight: 800,
              color: 'var(--brand-cyan-300, #00d2d4)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '0.6rem'
            }}>
              <Layers3 size={15} />
              <span>THE MULTIDISCIPLINARY CONVERGENCE MODEL</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', color: '#ffffff', fontWeight: 800, margin: '0 0 0.85rem 0', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              Industry complexity requires more than a single service discipline.
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0 }}>
              Regulatory compliance, operational workflows, software architectures, and workforce behaviors are interconnected. HexaLearn assembles five specialized practices around your industry's exact reality.
            </p>
          </div>

          {/* 5 Integrated Practices Convergence Matrix */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '1.25rem'
          }} className="convergence-practices-grid">
            
            {/* 01. eLearning & LXD */}
            <div style={{
              backgroundColor: 'rgba(0, 23, 56, 0.7)',
              border: '1.5px solid rgba(0, 210, 212, 0.25)',
              borderRadius: '12px',
              padding: '1.65rem 1.35rem',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }} className="convergence-card">
              <div>
                <span style={{ fontSize: '0.72rem', fontFamily: 'monospace', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', backgroundColor: 'rgba(0, 210, 212, 0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                  01 DISCIPLINE
                </span>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', margin: '0.85rem 0 0.4rem 0' }}>
                  eLearning & LXD
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.5, margin: 0 }}>
                  Instructional architecture, branching simulation models, microlearning, and pedagogical design.
                </p>
              </div>
              <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', marginTop: '1.25rem', paddingTop: '0.65rem', fontSize: '0.75rem', color: 'var(--brand-cyan-300, #00d2d4)', fontWeight: 700 }}>
                ✓ Pedagogical Rigor
              </div>
            </div>

            {/* 02. Software Engineering */}
            <div style={{
              backgroundColor: 'rgba(0, 23, 56, 0.7)',
              border: '1.5px solid rgba(0, 69, 147, 0.35)',
              borderRadius: '12px',
              padding: '1.65rem 1.35rem',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }} className="convergence-card">
              <div>
                <span style={{ fontSize: '0.72rem', fontFamily: 'monospace', fontWeight: 800, color: 'var(--brand-blue-400, #38bdf8)', backgroundColor: 'rgba(56, 189, 248, 0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                  02 DISCIPLINE
                </span>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', margin: '0.85rem 0 0.4rem 0' }}>
                  Software Engineering
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.5, margin: 0 }}>
                  Custom LMS portals, cloud-native architectures, API gateways, and Moodle customizations.
                </p>
              </div>
              <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', marginTop: '1.25rem', paddingTop: '0.65rem', fontSize: '0.75rem', color: 'var(--brand-blue-400, #38bdf8)', fontWeight: 700 }}>
                ✓ Resilient Architecture
              </div>
            </div>

            {/* 03. Multimedia & Creative */}
            <div style={{
              backgroundColor: 'rgba(0, 23, 56, 0.7)',
              border: '1.5px solid rgba(73, 164, 41, 0.3)',
              borderRadius: '12px',
              padding: '1.65rem 1.35rem',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }} className="convergence-card">
              <div>
                <span style={{ fontSize: '0.72rem', fontFamily: 'monospace', fontWeight: 800, color: 'var(--brand-green-500, #49A429)', backgroundColor: 'rgba(73, 164, 41, 0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                  03 DISCIPLINE
                </span>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', margin: '0.85rem 0 0.4rem 0' }}>
                  Multimedia & 3D
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.5, margin: 0 }}>
                  3D mechanical teardowns, kinetic video explainers, anatomical models, and UI/UX design systems.
                </p>
              </div>
              <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', marginTop: '1.25rem', paddingTop: '0.65rem', fontSize: '0.75rem', color: 'var(--brand-green-500, #49A429)', fontWeight: 700 }}>
                ✓ Technical High-Fidelity
              </div>
            </div>

            {/* 04. Digital Marketing & Growth */}
            <div style={{
              backgroundColor: 'rgba(0, 23, 56, 0.7)',
              border: '1.5px solid rgba(255, 205, 38, 0.3)',
              borderRadius: '12px',
              padding: '1.65rem 1.35rem',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }} className="convergence-card">
              <div>
                <span style={{ fontSize: '0.72rem', fontFamily: 'monospace', fontWeight: 800, color: 'var(--brand-gold-400, #ffcd26)', backgroundColor: 'rgba(255, 205, 38, 0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                  04 DISCIPLINE
                </span>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', margin: '0.85rem 0 0.4rem 0' }}>
                  Marketing & Growth
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.5, margin: 0 }}>
                  Technical B2B SEO, search visibility (GEO), CRO conversion funnels, and executive whitepapers.
                </p>
              </div>
              <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', marginTop: '1.25rem', paddingTop: '0.65rem', fontSize: '0.75rem', color: 'var(--brand-gold-400, #ffcd26)', fontWeight: 700 }}>
                ✓ Measurable Growth
              </div>
            </div>

            {/* 05. QA & Quality Engineering */}
            <div style={{
              backgroundColor: 'rgba(0, 23, 56, 0.7)',
              border: '1.5px solid rgba(16, 185, 129, 0.3)',
              borderRadius: '12px',
              padding: '1.65rem 1.35rem',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }} className="convergence-card">
              <div>
                <span style={{ fontSize: '0.72rem', fontFamily: 'monospace', fontWeight: 800, color: '#34d399', backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                  05 DISCIPLINE
                </span>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', margin: '0.85rem 0 0.4rem 0' }}>
                  QA & Compliance
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.5, margin: 0 }}>
                  WCAG 2.1 AA accessibility audits, automated regression test gates, and ISO 27001 data isolation.
                </p>
              </div>
              <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', marginTop: '1.25rem', paddingTop: '0.65rem', fontSize: '0.75rem', color: '#34d399', fontWeight: 700 }}>
                ✓ Zero Defect Standard
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 04. SECTION 04: PROOF ACROSS COMPLEX INDUSTRIES (REAL CASE STUDIES)       */}
      {/* ========================================================================= */}
      <section style={{ 
        backgroundColor: '#ffffff', 
        padding: 'clamp(4rem, 5.5vw, 5.5rem) 0',
        borderBottom: '1px solid var(--border-light, #e2e8f0)' 
      }}>
        <div className="container-wide">
          <div style={{ maxWidth: '780px', marginBottom: '2.75rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>
              AUTHENTIC CLIENT EVIDENCE
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.6rem 0', letterSpacing: '-0.02em' }}>
              Proof Across Complex Industries
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              Review verified results where HexaLearn's integrated practices delivered measurable learning and technology outcomes.
            </p>
          </div>

          {/* 2-Column Split: Compact Case Studies on Left, Convergence Graphic on Right */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.9fr',
            gap: 'clamp(2rem, 3.5vw, 3.5rem)',
            alignItems: 'stretch'
          }} className="proof-split-grid">
            
            {/* Left Side: 3 Compact Stacked Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              
              {/* Proof Card 01: Amazon (Retail & Consumer) */}
              <div style={{
                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                borderRadius: '12px',
                padding: '1.35rem 1.5rem',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                borderLeft: '4px solid var(--brand-blue-600, #004593)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.65rem',
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 10px rgba(0, 18, 56, 0.02)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Retail & Consumer · Amazon
                  </span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--brand-navy-950, #000c22)', backgroundColor: '#ffffff', padding: '0.15rem 0.5rem', borderRadius: '4px', border: '1px solid var(--border-light, #e2e8f0)' }}>
                    ✓ Risk-Free Systems Practice
                  </span>
                </div>

                <div>
                  <h3 style={{ fontSize: '1.05rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.35rem 0', lineHeight: 1.35 }}>
                    Systems Training Program for New Employee Onboarding (ATROPS)
                  </h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                    Role-based Storyline simulations with Bronze, Silver, and Gold certification pathways, enabling new hires to practice before live systems deployment.
                  </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.25rem' }}>
                  <button
                    onClick={() => onNavigate ? onNavigate('/case-studies/amazon-systems-training-atrops') : onOpenConsultation('Amazon Case Study')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      background: 'none',
                      border: 'none',
                      color: 'var(--brand-blue-600, #004593)',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      padding: 0
                    }}
                  >
                    <span>View Architecture</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>

              {/* Proof Card 02: IKEA (Multinational Retail) */}
              <div style={{
                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                borderRadius: '12px',
                padding: '1.35rem 1.5rem',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                borderLeft: '4px solid var(--brand-green-500, #49A429)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.65rem',
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 10px rgba(0, 18, 56, 0.02)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-green-500, #49A429)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Multinational Retail · IKEA
                  </span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--brand-navy-950, #000c22)', backgroundColor: '#ffffff', padding: '0.15rem 0.5rem', borderRadius: '4px', border: '1px solid var(--border-light, #e2e8f0)' }}>
                    ✓ 300 Courses Converted
                  </span>
                </div>

                <div>
                  <h3 style={{ fontSize: '1.05rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.35rem 0', lineHeight: 1.35 }}>
                    Simplifying 300 Course Conversion for a European Retail Company
                  </h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                    Rapidly scaled dedicated production squads and centralized Kanban tracking to convert 300 courses into collaborative HTML-based eLearning on tight timelines.
                  </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.25rem' }}>
                  <button
                    onClick={() => onNavigate ? onNavigate('/case-studies/ikea-300-course-conversion') : onOpenConsultation('IKEA Case Study')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      background: 'none',
                      border: 'none',
                      color: 'var(--brand-green-500, #49A429)',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      padding: 0
                    }}
                  >
                    <span>View Architecture</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>

              {/* Proof Card 03: USC (Education & EdTech) */}
              <div style={{
                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                borderRadius: '12px',
                padding: '1.35rem 1.5rem',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                borderLeft: '4px solid var(--brand-cyan-500, #00b4b8)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.65rem',
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 10px rgba(0, 18, 56, 0.02)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Education & EdTech · USC
                  </span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--brand-navy-950, #000c22)', backgroundColor: '#ffffff', padding: '0.15rem 0.5rem', borderRadius: '4px', border: '1px solid var(--border-light, #e2e8f0)' }}>
                    ✓ 100% Multi-Device Reflow
                  </span>
                </div>

                <div>
                  <h3 style={{ fontSize: '1.05rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.35rem 0', lineHeight: 1.35 }}>
                    Transitioning to Fully Responsive Courses with dominKnow One
                  </h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                    Evaluated authoring platforms and engineered a working Proof of Concept in dominKnow One, achieving full responsive parity across all student mobile devices.
                  </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.25rem' }}>
                  <button
                    onClick={() => onNavigate ? onNavigate('/case-studies/usc-responsive-learning-dominknow') : onOpenConsultation('USC Case Study')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      background: 'none',
                      border: 'none',
                      color: 'var(--brand-blue-600, #004593)',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      padding: 0
                    }}
                  >
                    <span>View Architecture</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>

            </div>

            {/* Right Side: Enterprise Visual Diagram — Convergence & Delivery Integrity Graphic */}
            <div style={{
              backgroundColor: 'var(--brand-navy-950, #000c22)',
              borderRadius: '14px',
              padding: '2.25rem 2rem',
              color: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 12px 35px rgba(0, 18, 56, 0.08)'
            }}>
              {/* Background Network Lattice */}
              <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `
                  radial-gradient(circle at 80% 20%, rgba(0, 210, 212, 0.15) 0%, transparent 60%),
                  linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
                `,
                backgroundSize: '100% 100%, 24px 24px, 24px 24px',
                pointerEvents: 'none'
              }} />

              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
                  GOVERNED DELIVERY INTEGRITY
                </div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.75rem 0', lineHeight: 1.25 }}>
                  Enterprise Scale with Precision Governance
                </h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.6, margin: '0 0 1.75rem 0' }}>
                  From global supply chains to Fortune 500 retail networks and accredited universities, every deliverable is verified through our ISO 9001 quality gates and ISO 27001 data isolation frameworks.
                </p>

                {/* Visual Telemetry Stream Cards */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.75rem 1rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    borderRadius: '8px',
                    border: '1px solid rgba(0, 210, 212, 0.2)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <CheckCircle2 size={16} color="var(--brand-cyan-300, #00d2d4)" />
                      <span style={{ fontSize: '0.82rem', color: '#ffffff', fontWeight: 700 }}>Zero Critical Defects</span>
                    </div>
                    <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: 'var(--brand-cyan-300, #00d2d4)', fontWeight: 800 }}>100% PASS</span>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.75rem 1rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.08)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <ShieldCheck size={16} color="var(--brand-green-500, #49A429)" />
                      <span style={{ fontSize: '0.82rem', color: '#ffffff', fontWeight: 700 }}>ISO 27001 / SOC 2 Ready</span>
                    </div>
                    <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: 'var(--brand-green-500, #49A429)', fontWeight: 800 }}>ISOLATED</span>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.75rem 1rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.08)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <Award size={16} color="var(--brand-gold-400, #ffcd26)" />
                      <span style={{ fontSize: '0.82rem', color: '#ffffff', fontWeight: 700 }}>WCAG 2.1 Level AA VPAT</span>
                    </div>
                    <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: 'var(--brand-gold-400, #ffcd26)', fontWeight: 800 }}>AUDITED</span>
                  </div>
                </div>
              </div>

              <div style={{ position: 'relative', zIndex: 1, marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-inverse-muted, #94a3b8)' }}>
                  Verified enterprise delivery
                </span>
                <button
                  onClick={() => onNavigate ? onNavigate('/company/quality-security') : onOpenConsultation('Security Verification')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--brand-cyan-300, #00d2d4)',
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    padding: 0
                  }}
                >
                  <span>Quality Standards</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 05. SECTION 05: THE 10-INDUSTRY MASTER MATRIX                             */}
      {/* ========================================================================= */}
      <section id="industries-directory" className="section" style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', padding: '5.5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '780px', marginBottom: '3.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
              INDUSTRY MATRIX
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.5rem 0', letterSpacing: '-0.02em' }}>
              Specialized Industry Practices
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              Explore industry-specific workflows, standards, capabilities and delivery experience. Select any vertical to inspect detailed solution architecture.
            </p>
          </div>

          {/* 10 Industry Cards Matrix */}
          <div className="industries-directory-grid">
            {industriesList.map((industry, index) => {
              const numStr = (index + 1).toString().padStart(2, '0');
              const domainBadge = getIndustryDomainBadge(industry.id);

              return (
                <div
                  key={industry.id}
                  className="industry-dir-card"
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    padding: '1.65rem 1.45rem',
                    border: '1.5px solid var(--border-light, #e2e8f0)',
                    borderTop: '4px solid var(--brand-blue-600, #004593)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                    boxShadow: '0 4px 16px rgba(0, 18, 56, 0.03)',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--brand-blue-600, #004593)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = '0 12px 28px rgba(0, 18, 56, 0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 18, 56, 0.03)';
                  }}
                >
                  <div>
                    {/* Header: Icon, Number & Domain Badge */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.4rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <div style={{
                          width: '38px',
                          height: '38px',
                          borderRadius: '8px',
                          backgroundColor: 'var(--brand-navy-950, #000c22)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 3px 10px rgba(0, 18, 56, 0.1)',
                          flexShrink: 0
                        }}>
                          {getIndustryIcon(industry.id, 18)}
                        </div>
                        <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', fontWeight: 800, color: 'var(--brand-blue-600, #004593)' }}>
                          {numStr}
                        </span>
                      </div>
                      
                      <span style={{ 
                        fontSize: '0.68rem', 
                        fontWeight: 800, 
                        color: 'var(--brand-navy-950, #000c22)', 
                        backgroundColor: 'var(--bg-secondary, #f8fafc)',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '4px',
                        border: '1px solid var(--border-light, #e2e8f0)',
                        letterSpacing: '0.01em' 
                      }}>
                        {domainBadge}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.15rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, marginBottom: '0.5rem', lineHeight: 1.3 }}>
                      {industry.name}
                    </h3>

                    <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55, marginBottom: '1.25rem' }}>
                      {industry.shortDescription}
                    </p>
                  </div>

                  <div>
                    <button
                      onClick={() => onSelectIndustry(industry.slug)}
                      className="btn btn-secondary"
                      style={{
                        width: '100%',
                        padding: '0.65rem 0.5rem',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        justifyContent: 'center',
                        backgroundColor: '#ffffff'
                      }}
                    >
                      <span>Explore Solutions</span>
                      <ChevronRight size={13} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 06. SECTION 06: CONSULTATIVE FINAL CTA                                    */}
      {/* ========================================================================= */}
      <section style={{ backgroundColor: 'var(--brand-navy-950, #000c22)', color: '#ffffff', padding: '5.5rem 0' }}>
        <div className="container" style={{ maxWidth: '780px', textAlign: 'center' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.6rem' }}>
            ACCELERATE YOUR INDUSTRY INITIATIVE
          </div>

          <h2 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.6rem)', color: '#ffffff', marginBottom: '1rem', lineHeight: 1.2, fontWeight: 800 }}>
            Need tailored cross-practice delivery for your industry?
          </h2>

          <p style={{ fontSize: '1.05rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, marginBottom: '2.5rem' }}>
            Our industry practice leads will review your regulatory, technology, learning, and operational requirements with guaranteed 24-hour response.
          </p>

          <button
            onClick={() => onOpenConsultation('Industry Solutions Scoping')}
            className="btn btn-primary"
            style={{ padding: '0.95rem 2.25rem', fontSize: '1rem', fontWeight: 800, margin: '0 auto' }}
          >
            <span>Talk to an Industry Expert</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      <style>{`
        .industries-directory-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.25rem;
        }

        .convergence-practices-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 1.25rem;
        }

        .proof-cases-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        @media (max-width: 1280px) {
          .industries-directory-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }

        @media (max-width: 1100px) {
          .convergence-practices-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .proof-split-grid {
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 900px) {
          .global-delivery-grid {
            grid-template-columns: 1fr !important;
          }
          .industries-directory-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }

        @media (max-width: 600px) {
          .industries-directory-grid {
            grid-template-columns: 1fr !important;
          }
          .convergence-practices-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
