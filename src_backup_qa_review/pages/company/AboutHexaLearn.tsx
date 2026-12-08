import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Layers, 
  Code2, 
  GraduationCap, 
  Palette, 
  TrendingUp, 
  ShieldCheck, 
  Globe2, 
  CheckCircle2, 
  ArrowRight, 
  Users, 
  Lock, 
  Target, 
  Compass, 
  Zap, 
  Boxes,
  Clock,
  Sparkles,
  Award
} from 'lucide-react';
import { Telemetry } from '../../services/telemetry';

interface AboutHexaLearnPageProps {
  onOpenConsultation: (topic: string) => void;
  onNavigate: (route: string) => void;
}

type DisciplineKey = 'elearning' | 'software' | 'multimedia' | 'digital';

/**
 * AboutHexaLearnPage — Refined 7-Section Institutional Enterprise Architecture
 * Visual standard calibrated against the HexaLearn Home Page with 100% responsive resilience.
 */
export const AboutHexaLearnPage: React.FC<AboutHexaLearnPageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineKey>('elearning');

  useEffect(() => {
    window.scrollTo(0, 0);
    Telemetry.trackPageView('/about-hexalearn');
  }, []);

  const disciplinesData = {
    elearning: {
      name: 'eLearning & LXD',
      role: 'Instructional Architecture & Microlearning',
      desc: 'Custom instructional courseware, competency mapping, WCAG 2.1 AA accessible learning assets, scenario branching, and multi-format LMS migration engineering.',
      icon: GraduationCap,
      color: 'var(--brand-cyan-300, #00d2d4)',
      link: '/services/elearning/custom-elearning'
    },
    software: {
      name: 'Software Engineering',
      role: 'Scalable Learning Platforms & Cloud APIs',
      desc: 'Multi-tenant cloud LMS platforms, custom web applications, xAPI analytics pipelines, single sign-on (SSO), and secure enterprise database integrations.',
      icon: Code2,
      color: 'var(--brand-blue-500, #005bb5)',
      link: '/services/software/custom-software'
    },
    multimedia: {
      name: 'Multimedia & Immersive 3D',
      role: 'Visual Immersion & Technical Simulation',
      desc: 'High-precision 3D industrial animations, WebGL interactive simulations, executive video production, motion graphics, and photorealistic asset modeling.',
      icon: Palette,
      color: 'var(--brand-gold-400, #ffcd26)',
      link: '/services/multimedia/video-production'
    },
    digital: {
      name: 'Enterprise Digital Growth',
      role: 'Strategic Content Architecture & Telemetry',
      desc: 'Enterprise SEO architectures, performance engineering, structured knowledge systems, content governance, and omnichannel digital reach.',
      icon: TrendingUp,
      color: 'var(--brand-green-400, #10b981)',
      link: '/services/digital/seo-performance'
    }
  };

  const enterpriseSectors = [
    'Healthcare & MedTech',
    'Banking & FinTech',
    'Enterprise Technology & SaaS',
    'Automotive & Engineering',
    'Global Logistics & Supply Chain',
    'Publishing & Higher Education'
  ];

  return (
    <div className="about-hexalearn-page" style={{ backgroundColor: 'var(--bg-primary, #ffffff)', minHeight: '100vh', color: 'var(--text-primary, #001738)', overflowX: 'hidden' }}>
      
      {/* ========================================================================= */}
      {/* 01. EXECUTIVE HERO & AUTHORITY METRIC RAIL                                */}
      {/* ========================================================================= */}
      <section className="section-dark" style={{
        background: 'linear-gradient(180deg, var(--brand-navy-950, #000c22) 0%, var(--brand-navy-900, #001738) 100%)',
        color: '#ffffff',
        paddingTop: 'calc(var(--header-height) + 3.25rem)',
        paddingBottom: 'clamp(3rem, 5vw, 4.5rem)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Ambient Radial Flare */}
        <div style={{
          position: 'absolute',
          top: '-10%',
          right: '5%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(0, 210, 212, 0.1) 0%, rgba(0, 12, 34, 0) 70%)',
          pointerEvents: 'none',
          zIndex: 0
        }} />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          <div className="badge-pill dark" style={{ marginBottom: '1.25rem' }}>
            <Building2 size={13} color="var(--brand-cyan-300)" />
            <span>Company Authority & 15+ Years of Legacy</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.1rem)', fontWeight: 800, lineHeight: 1.18, maxWidth: '980px', marginBottom: '1.25rem', letterSpacing: '-0.025em', color: '#ffffff' }}>
            Global Enterprise Partner for{' '}
            <span style={{
              background: 'linear-gradient(135deg, #ffffff 0%, var(--brand-cyan-300, #00d2d4) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Learning Technology & Digital Transformation
            </span>
          </h1>

          <p style={{ fontSize: 'clamp(1rem, 1.5vw, 1.15rem)', color: 'var(--text-inverse-muted, #94a3b8)', maxWidth: '820px', lineHeight: 1.65, marginBottom: '2.75rem' }}>
            HexaLearn synthesizes pedagogical architecture, cloud software engineering, high-fidelity digital media, and audited quality governance under one accountable enterprise delivery model.
          </p>

          {/* Unified Horizontal Metric Rail */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            paddingTop: '2rem',
            position: 'relative'
          }} className="about-metric-rail">
            
            <div style={{ paddingRight: '1.5rem', borderRight: '1px solid rgba(255, 255, 255, 0.1)' }} className="metric-rail-item">
              <div style={{ fontSize: 'clamp(2rem, 2.8vw, 2.4rem)', fontWeight: 900, color: 'var(--brand-cyan-300, #00d2d4)', lineHeight: 1, letterSpacing: '-0.02em' }}>15+</div>
              <div style={{ fontSize: '0.72rem', color: '#cbd5e1', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: '0.5rem' }}>Years of Legacy</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.2rem' }}>Years enterprise delivery</div>
            </div>

            <div style={{ paddingLeft: '1.5rem', paddingRight: '1.5rem', borderRight: '1px solid rgba(255, 255, 255, 0.1)' }} className="metric-rail-item">
              <div style={{ fontSize: 'clamp(2rem, 2.8vw, 2.4rem)', fontWeight: 900, color: '#ffffff', lineHeight: 1, letterSpacing: '-0.02em' }}>120+</div>
              <div style={{ fontSize: '0.72rem', color: '#cbd5e1', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: '0.5rem' }}>Enterprise Clients</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.2rem' }}>Global partner network</div>
            </div>

            <div style={{ paddingLeft: '1.5rem', paddingRight: '1.5rem', borderRight: '1px solid rgba(255, 255, 255, 0.1)' }} className="metric-rail-item">
              <div style={{ fontSize: 'clamp(1.5rem, 2.2vw, 1.8rem)', fontWeight: 900, color: 'var(--brand-gold-400, #ffcd26)', lineHeight: 1.2, letterSpacing: '-0.01em' }}>Multi-Region</div>
              <div style={{ fontSize: '0.72rem', color: '#cbd5e1', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: '0.35rem' }}>Global Experience</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.2rem' }}>US · Europe · UAE · APAC</div>
            </div>

            <div style={{ paddingLeft: '1.5rem' }} className="metric-rail-item">
              <div style={{ fontSize: 'clamp(2rem, 2.8vw, 2.4rem)', fontWeight: 900, color: 'var(--brand-green-400, #10b981)', lineHeight: 1, letterSpacing: '-0.02em' }}>100%</div>
              <div style={{ fontSize: '0.72rem', color: '#cbd5e1', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: '0.5rem' }}>Client IP Ownership</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.2rem' }}>Zero proprietary lock-in</div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 02. CORPORATE MISSION & STRATEGIC COMMITMENTS (Merged Philosophy)         */}
      {/* ========================================================================= */}
      <section className="section" style={{ backgroundColor: 'var(--bg-primary, #ffffff)', borderBottom: '1px solid var(--border-light, #e2e8f0)', padding: 'clamp(3.5rem, 5vw, 5.5rem) 0' }}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 'clamp(2rem, 4vw, 4.5rem)', alignItems: 'flex-start' }} className="about-editorial-grid">
            
            {/* Left: Mission & Integrated Philosophy Statement */}
            <div>
              <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
                <Compass size={14} color="var(--brand-primary)" />
                <span>Our Mission · Why We Exist</span>
              </div>
              
              <h2 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.55rem)', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', lineHeight: 1.25, marginBottom: '1.25rem', letterSpacing: '-0.02em' }}>
                Turning workforce knowledge and enterprise learning requirements into measurable business capability.
              </h2>
              
              <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.75, marginBottom: '1.75rem' }}>
                We believe workforce competency and digital learning systems are an enterprise’s primary competitive moats. Our mission is to engineer high-retention instructional architectures, intuitive digital platforms, and accessible learning systems that turn workforce knowledge into measurable operational performance.
              </p>

              {/* Integrated Multi-Vendor Philosophy Quote */}
              <div style={{
                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                borderLeft: '4px solid var(--brand-primary, #3E8F2A)',
                padding: '1.25rem 1.5rem',
                borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                borderTop: '1px solid rgba(0, 18, 56, 0.05)',
                borderRight: '1px solid rgba(0, 18, 56, 0.05)',
                borderBottom: '1px solid rgba(0, 18, 56, 0.05)'
              }}>
                <p style={{ fontSize: '0.98rem', fontWeight: 600, color: 'var(--brand-navy-950, #000c22)', lineHeight: 1.6, margin: 0, fontStyle: 'italic' }}>
                  “Enterprises should not have to assemble and manage five disconnected vendors to build one cohesive learning technology ecosystem.”
                </p>
                <span style={{ fontSize: '0.76rem', color: 'var(--brand-blue-600, #004593)', fontWeight: 800, display: 'block', marginTop: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  HexaLearn Enterprise Operating Thesis
                </span>
              </div>
            </div>

            {/* Right: 3 Strategic Outcome Commitments */}
            <div style={{ borderLeft: '3px solid var(--brand-cyan-300, #00d2d4)', paddingLeft: 'clamp(1.25rem, 2.5vw, 2.5rem)' }}>
              <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
                <Target size={14} color="var(--brand-primary)" />
                <span>Strategic Commitments · What We Deliver</span>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                <div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.35rem' }}>
                    01. Zero-Friction Multi-Disciplinary Execution
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
                    Eliminate communication latency and procurement markup by uniting instructional designers, full-stack engineers, and 3D animators into synchronized, accountable delivery squads.
                  </p>
                </div>

                <div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.35rem' }}>
                    02. Zero-Defect Standards & Compliance
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
                    Deliver 100% compliant SCORM, xAPI, cmi5, and WCAG 2.1 AA digital learning platforms verified under certified ISO 9001:2015 quality processes.
                  </p>
                </div>

                <div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.35rem' }}>
                    03. Long-Term Embedded Partnership
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
                    Act as an embedded technology co-pilot providing multi-year capability roadmaps, 100% source code ownership, and responsive global SLA commitments.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 03. 15+ YEAR STRATEGIC EVOLUTION LINEAGE (Core Differentiator)           */}
      {/* ========================================================================= */}
      <section className="section" style={{ padding: 'clamp(3.5rem, 5vw, 5.5rem) 0', backgroundColor: 'var(--bg-primary, #ffffff)', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          {/* Header */}
          <div style={{ maxWidth: '100%', marginBottom: '3rem' }}>
            <div className="badge-pill" style={{ marginBottom: '0.85rem' }}>
              <Award size={14} color="var(--brand-primary)" />
              <span>Strategic Lineage</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.75rem 0', letterSpacing: '-0.02em' }}>
              How Our Capabilities Evolved Over 15+ Years
            </h2>
            <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, maxWidth: '850px', margin: 0 }}>
              HexaLearn did not pivot into technology overnight. Our software engineering, LMS platforms, and multimedia capabilities evolved organically from deep eLearning and learning experience design roots.
            </p>
          </div>

          {/* Continuous Editorial Timeline Lineage */}
          <div className="about-lineage-container" style={{ position: 'relative', marginTop: '1.5rem' }}>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'clamp(1.5rem, 3vw, 2.5rem)', position: 'relative', zIndex: 1 }} className="about-timeline-track">
              
              {/* Node 1: Heritage */}
              <div className="timeline-node-item" style={{ position: 'relative' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.25rem', position: 'relative' }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--brand-blue-600, #004593)',
                    border: '4px solid #ffffff',
                    boxShadow: '0 0 0 2px var(--brand-blue-600)',
                    flexShrink: 0,
                    zIndex: 2
                  }} />
                  <div className="timeline-node-connector" style={{
                    flexGrow: 1,
                    height: '2px',
                    background: 'linear-gradient(90deg, var(--brand-blue-600) 0%, var(--brand-cyan-400) 100%)',
                    marginLeft: '8px'
                  }} />
                </div>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', letterSpacing: '0.04em' }}>FOUNDATION</div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0.35rem 0 0.5rem 0' }}>eLearning & Learning Experience</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
                  Custom eLearning development, SCORM courseware, corporate learning programs, learning experience design, and digital training solutions.
                </p>
              </div>

              {/* Node 2: Engineering */}
              <div className="timeline-node-item" style={{ position: 'relative' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.25rem', position: 'relative' }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--brand-cyan-300, #00d2d4)',
                    border: '4px solid #ffffff',
                    boxShadow: '0 0 0 2px var(--brand-cyan-300)',
                    flexShrink: 0,
                    zIndex: 2
                  }} />
                  <div className="timeline-node-connector" style={{
                    flexGrow: 1,
                    height: '2px',
                    background: 'linear-gradient(90deg, var(--brand-cyan-400) 0%, var(--brand-gold-400) 100%)',
                    marginLeft: '8px'
                  }} />
                </div>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--brand-cyan-500, #00b4b8)', letterSpacing: '0.04em' }}>EXPANSION</div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0.35rem 0 0.5rem 0' }}>Software & LMS Platforms</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
                  Full-stack web applications, multi-tenant cloud LMS platforms, xAPI learning telemetry, and secure cloud API integrations.
                </p>
              </div>

              {/* Node 3: Immersion */}
              <div className="timeline-node-item" style={{ position: 'relative' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.25rem', position: 'relative' }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--brand-gold-400, #ffcd26)',
                    border: '4px solid #ffffff',
                    boxShadow: '0 0 0 2px var(--brand-gold-400)',
                    flexShrink: 0,
                    zIndex: 2
                  }} />
                  <div className="timeline-node-connector" style={{
                    flexGrow: 1,
                    height: '2px',
                    background: 'linear-gradient(90deg, var(--brand-gold-400) 0%, var(--brand-green-500) 100%)',
                    marginLeft: '8px'
                  }} />
                </div>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--brand-gold-500, #e5b315)', letterSpacing: '0.04em' }}>IMMERSION</div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0.35rem 0 0.5rem 0' }}>3D & Multimedia Studios</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
                  Industrial 3D animation, interactive WebGL simulations, executive video production, and high-fidelity motion graphics.
                </p>
              </div>

              {/* Node 4: Enterprise Partner */}
              <div className="timeline-node-item" style={{ position: 'relative' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.25rem', position: 'relative' }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--brand-green-500, #49A429)',
                    border: '4px solid #ffffff',
                    boxShadow: '0 0 0 2px var(--brand-green-500)',
                    flexShrink: 0,
                    zIndex: 2
                  }} />
                  <div className="timeline-node-connector timeline-node-connector-last" style={{
                    flexGrow: 1,
                    height: '2px',
                    background: 'linear-gradient(90deg, var(--brand-green-500) 0%, rgba(73, 164, 41, 0) 100%)',
                    marginLeft: '8px'
                  }} />
                </div>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--brand-green-500, #49A429)', letterSpacing: '0.04em' }}>MATURITY</div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0.35rem 0 0.5rem 0' }}>Integrated Enterprise Partner</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
                  Global follow-the-sun squads delivering unified learning technology, cloud engineering, multimedia, and digital transformation solutions.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 04. INTEGRATED 4-DISCIPLINE CAPABILITY CONSTELLATION                      */}
      {/* ========================================================================= */}
      <section className="section section-subtle" style={{ padding: 'clamp(3.5rem, 5vw, 5.5rem) 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3rem auto' }}>
            <div className="badge-pill" style={{ margin: '0 auto 0.85rem' }}>
              <Layers size={14} color="var(--brand-primary)" />
              <span>Capability Constellation</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 1rem 0', letterSpacing: '-0.02em' }}>
              Four Disciplines. One Accountable Delivery Hub.
            </h2>
            <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              Explore how our synchronized practices collaborate to solve complex enterprise learning, platform, and content challenges.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 'clamp(2rem, 3.5vw, 3.5rem)', alignItems: 'center' }} className="about-editorial-grid about-constellation-grid">
            
            {/* Left: Constellation Visual Hub */}
            <div className="about-constellation-hub" style={{
              position: 'relative',
              backgroundColor: 'var(--brand-navy-950, #000c22)',
              borderRadius: 'var(--radius-xl)',
              padding: 'clamp(1.5rem, 3vw, 2.5rem) clamp(1rem, 2vw, 1.75rem)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '360px',
              width: '100%',
              boxShadow: '0 20px 40px -15px rgba(0, 12, 34, 0.25)',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.08)'
            }}>
              {/* Ambient hub glow */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '280px',
                height: '280px',
                background: 'radial-gradient(circle, rgba(0, 210, 212, 0.15) 0%, rgba(0, 12, 34, 0) 70%)',
                pointerEvents: 'none',
                zIndex: 0
              }} />

              {/* Central HexaLearn Node */}
              <div className="about-constellation-center" style={{
                width: 'clamp(96px, 12vw, 114px)',
                height: 'clamp(96px, 12vw, 114px)',
                borderRadius: '50%',
                backgroundColor: 'rgba(0, 69, 147, 0.45)',
                border: '2px solid var(--brand-cyan-300, #00d2d4)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                textAlign: 'center',
                zIndex: 2,
                boxShadow: '0 0 30px rgba(0, 210, 212, 0.3)',
                marginBottom: '1.25rem',
                flexShrink: 0
              }}>
                <Boxes size={24} color="var(--brand-cyan-300, #00d2d4)" />
                <span style={{ fontSize: '0.78rem', fontWeight: 900, marginTop: '0.2rem', letterSpacing: '0.05em' }}>HEXALEARN</span>
                <span style={{ fontSize: '0.6rem', color: 'var(--brand-cyan-300, #00d2d4)', fontWeight: 700 }}>SYNTHESIS</span>
              </div>

              {/* 4 Interactive Orbit Nodes */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', width: '100%', zIndex: 2 }} className="about-orbit-nodes">
                {(['elearning', 'software', 'multimedia', 'digital'] as DisciplineKey[]).map((key) => {
                  const d = disciplinesData[key];
                  const Icon = d.icon;
                  const isActive = activeDiscipline === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setActiveDiscipline(key)}
                      onMouseEnter={() => setActiveDiscipline(key)}
                      style={{
                        padding: '0.75rem 0.85rem',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: isActive ? 'rgba(255, 255, 255, 0.14)' : 'rgba(255, 255, 255, 0.04)',
                        border: isActive ? `1.5px solid ${d.color}` : '1px solid rgba(255, 255, 255, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.65rem',
                        color: '#ffffff',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        textAlign: 'left',
                        width: '100%'
                      }}
                    >
                      <Icon size={18} color={d.color} style={{ flexShrink: 0 }} />
                      <div style={{ minWidth: 0, overflow: 'hidden' }}>
                        <div style={{ fontSize: '0.82rem', fontWeight: 800, whiteSpace: 'normal', lineHeight: 1.25 }}>{d.name}</div>
                        <div style={{ fontSize: '0.68rem', color: isActive ? d.color : 'rgba(255, 255, 255, 0.65)', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{d.role}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Active Discipline Deep Dive */}
            <div style={{ padding: '0.5rem' }}>
              <div className="badge-pill" style={{ marginBottom: '1rem' }}>
                <Sparkles size={14} color="var(--brand-primary)" />
                <span>Strategic Discipline Overview</span>
              </div>

              <h3 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.1rem)', fontWeight: 900, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.5rem' }}>
                {disciplinesData[activeDiscipline].name}
              </h3>
              
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--brand-blue-600, #004593)', marginBottom: '1.25rem' }}>
                {disciplinesData[activeDiscipline].role}
              </div>

              <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.75, marginBottom: '1.75rem' }}>
                {disciplinesData[activeDiscipline].desc}
              </p>

              <button
                onClick={() => onNavigate(disciplinesData[activeDiscipline].link)}
                className="btn btn-primary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <span>Explore Full Practice Architecture</span>
                <ArrowRight size={16} />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 05. GLOBAL OPERATING MODEL & SECTOR BREADTH                               */}
      {/* ========================================================================= */}
      <section className="section-dark" style={{ padding: 'clamp(3.5rem, 5vw, 5.5rem) 0', backgroundColor: 'var(--brand-navy-950, #000c22)', color: '#ffffff', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '780px', marginBottom: '3rem' }}>
            <div className="badge-pill dark" style={{ marginBottom: '0.85rem' }}>
              <Globe2 size={13} color="var(--brand-cyan-300)" />
              <span>Global Operating Identity</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)', fontWeight: 800, margin: '0 0 1rem 0', color: '#ffffff', letterSpacing: '-0.02em' }}>
              Multi-Region Enterprise Governance & Delivery Pods
            </h2>
            <p style={{ fontSize: '1.02rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0 }}>
              HexaLearn operates a synchronized global model combining senior client leadership in primary business hubs with follow-the-sun specialized engineering pods across US, European, UAE, and APAC time zones.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.75rem', marginBottom: '3rem' }}>
            
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: 'var(--radius-lg)', padding: '1.75rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'rgba(0, 210, 212, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brand-cyan-300, #00d2d4)', marginBottom: '1.25rem' }}>
                <Clock size={20} />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.5rem 0' }}>Timezone-Aligned Pods</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.6, margin: 0 }}>
                Synchronized sprint cadences supporting daily standups, live reviews, and prompt SLA responses across EST, CST, GMT, and APAC business hours.
              </p>
            </div>

            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: 'var(--radius-lg)', padding: '1.75rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'rgba(73, 164, 41, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brand-green-400, #10b981)', marginBottom: '1.25rem' }}>
                <Users size={20} />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.5rem 0' }}>Practice Director Accountability</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.6, margin: 0 }}>
                Every enterprise engagement is led directly by senior practice directors who maintain architectural governance and executive alignment.
              </p>
            </div>

            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: 'var(--radius-lg)', padding: '1.75rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'rgba(255, 205, 38, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brand-gold-400, #ffcd26)', marginBottom: '1.25rem' }}>
                <Globe2 size={20} />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.5rem 0' }}>Global Scale & Consistency</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.6, margin: 0 }}>
                Standardized ISO 9001 and ISO 27001 processes ensure consistent zero-defect quality regardless of deployment geography or scale.
              </p>
            </div>

          </div>

          {/* Enterprise Sectors Served */}
          <div style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.25rem'
          }}>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.65rem' }}>
                Cross-Sector Industry Breadth
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {enterpriseSectors.map((sector) => (
                  <span
                    key={sector}
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-full)',
                      color: '#cbd5e1'
                    }}
                  >
                    {sector}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => onNavigate('/global-reach')}
              style={{
                fontSize: '0.88rem',
                fontWeight: 700,
                color: 'var(--brand-cyan-300, #00d2d4)',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <span>Explore Global Client Reach</span>
              <ArrowRight size={14} />
            </button>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 06. INSTITUTIONAL TRUST & GOVERNANCE SUMMARY                              */}
      {/* ========================================================================= */}
      <section className="section" style={{ padding: 'clamp(3.5rem, 5vw, 5.5rem) 0', backgroundColor: 'var(--bg-primary, #ffffff)', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 'clamp(2rem, 4vw, 4.5rem)', alignItems: 'center' }} className="about-editorial-grid">
            
            {/* Left: Trust & Risk Mitigation Rationale */}
            <div>
              <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
                <ShieldCheck size={14} color="var(--brand-primary)" />
                <span>Enterprise Governance & Trust</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.55rem)', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 1.25rem 0', letterSpacing: '-0.02em' }}>
                Certified Process Rigor & Information Security
              </h2>
              <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.7, marginBottom: '1.75rem' }}>
                Global enterprises entrust HexaLearn with mission-critical training curriculum, employee learning records, and custom software IP. We protect every client asset through certified quality management and bank-grade data security.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                  <ShieldCheck size={20} color="var(--brand-green-500, #49A429)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55 }}>
                    <strong style={{ color: 'var(--brand-navy-950, #000c22)' }}>Quality Management:</strong> Audited ISO 9001:2015 processes governing custom software development and courseware QA gates.
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                  <Lock size={20} color="var(--brand-blue-600, #004593)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55 }}>
                    <strong style={{ color: 'var(--brand-navy-950, #000c22)' }}>Information Security:</strong> ISO 27001:2022 certified data encryption, isolated code repositories, and NDA safeguards.
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={20} color="var(--brand-cyan-500, #00b4b8)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55 }}>
                    <strong style={{ color: 'var(--brand-navy-950, #000c22)' }}>Universal Accessibility:</strong> WCAG 2.1 AA and Section 508 accessibility verified by certified specialists.
                  </div>
                </div>
              </div>

              <button
                onClick={() => onNavigate('/company/quality-security')}
                className="btn btn-primary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <span>View Quality & Security Page</span>
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Right: Authoritative Trust Summary Grid */}
            <div style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', padding: 'clamp(1.5rem, 3vw, 2.5rem)', borderRadius: 'var(--radius-xl)', border: '1.5px solid var(--border-light, #e2e8f0)' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.5rem' }}>
                Institutional Trust Indicators
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="about-trust-grid">
                
                <div style={{ backgroundColor: '#ffffff', padding: '1.15rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light, #e2e8f0)', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', fontSize: '0.95rem' }}>ISO 9001:2015</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted, #64748b)', marginTop: '0.2rem' }}>Quality Management</div>
                  <span style={{ display: 'inline-block', marginTop: '0.5rem', fontSize: '0.7rem', fontWeight: 800, padding: '2px 8px', borderRadius: '4px', backgroundColor: 'rgba(73, 164, 41, 0.12)', color: 'var(--brand-green-500, #49A429)' }}>CERTIFIED</span>
                </div>

                <div style={{ backgroundColor: '#ffffff', padding: '1.15rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light, #e2e8f0)', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', fontSize: '0.95rem' }}>ISO 27001:2022</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted, #64748b)', marginTop: '0.2rem' }}>Information Security</div>
                  <span style={{ display: 'inline-block', marginTop: '0.5rem', fontSize: '0.7rem', fontWeight: 800, padding: '2px 8px', borderRadius: '4px', backgroundColor: 'rgba(73, 164, 41, 0.12)', color: 'var(--brand-green-500, #49A429)' }}>CERTIFIED</span>
                </div>

                <div style={{ backgroundColor: '#ffffff', padding: '1.15rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light, #e2e8f0)', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', fontSize: '0.95rem' }}>SCORM / xAPI / cmi5</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted, #64748b)', marginTop: '0.2rem' }}>Standards Conformance</div>
                  <span style={{ display: 'inline-block', marginTop: '0.5rem', fontSize: '0.7rem', fontWeight: 800, padding: '2px 8px', borderRadius: '4px', backgroundColor: 'rgba(0, 69, 147, 0.12)', color: 'var(--brand-blue-600, #004593)' }}>CONFORMANT</span>
                </div>

                <div style={{ backgroundColor: '#ffffff', padding: '1.15rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light, #e2e8f0)', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', fontSize: '0.95rem' }}>100% Client IP</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted, #64748b)', marginTop: '0.2rem' }}>Full Source Transfer</div>
                  <span style={{ display: 'inline-block', marginTop: '0.5rem', fontSize: '0.7rem', fontWeight: 800, padding: '2px 8px', borderRadius: '4px', backgroundColor: 'rgba(255, 205, 38, 0.15)', color: 'var(--brand-gold-500, #e5b315)' }}>GUARANTEED</span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 07. ENTERPRISE CONSULTATIVE CTA                                           */}
      {/* ========================================================================= */}
      <section className="section-dark" style={{ padding: 'clamp(4rem, 6vw, 6rem) 0', background: 'linear-gradient(135deg, var(--brand-navy-900, #001738) 0%, var(--brand-navy-950, #000c22) 100%)', color: '#ffffff', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* Subtle Ambient Glow */}
        <div style={{
          position: 'absolute',
          top: '-15%',
          right: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--brand-accent) 0%, transparent 70%)',
          opacity: 0.12,
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }} />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1, maxWidth: '840px', margin: '0 auto' }}>
          <div className="badge-pill dark" style={{ margin: '0 auto 1rem' }}>
            <Sparkles size={14} color="var(--brand-cyan-300)" />
            <span>Enterprise Engagement</span>
          </div>

          <h2 style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3rem)', fontWeight: 800, marginBottom: '1.25rem', letterSpacing: '-0.025em', color: '#ffffff', lineHeight: 1.2 }}>
            Ready to Partner with an Integrated Learning Technology Leader?
          </h2>
          
          <p style={{ fontSize: '1.08rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, marginBottom: '2.5rem' }}>
            Bring your learning, technology, or workforce capability roadmap to the teams that can architect, build, and scale it with you.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.25rem', flexWrap: 'wrap' }} className="hero-buttons-wrap">
            <button
              onClick={() => onOpenConsultation('Strategic Consultation via About Page')}
              style={{
                padding: '0.9rem 2rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--brand-cyan-300, #00d2d4)',
                color: 'var(--brand-navy-950, #000c22)',
                border: 'none',
                fontSize: '0.98rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 16px rgba(0, 210, 212, 0.25)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <span>Schedule Strategic Consultation</span>
              <ArrowRight size={18} />
            </button>

            <button
              onClick={() => onNavigate('/case-studies')}
              style={{
                padding: '0.9rem 2rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'transparent',
                color: '#ffffff',
                border: '1.5px solid rgba(255, 255, 255, 0.3)',
                fontSize: '0.98rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#ffffff'; e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)'; e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              Explore Verified Case Studies
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
