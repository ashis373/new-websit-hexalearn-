import React, { useState } from 'react';
import { 
  Search, 
  Compass, 
  Users, 
  Award, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight, 
  Layers, 
  Clock, 
  FileCode, 
  Check, 
  Sparkles,
  ChevronRight,
  Eye,
  Lock
} from 'lucide-react';

interface ConceptExplorerProps {
  onOpenConsultation?: (topic: string) => void;
  onNavigate?: (route: string) => void;
}

export const HowWeWorkConceptsExplorer: React.FC<ConceptExplorerProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const [activeConcept, setActiveConcept] = useState<'A' | 'B' | 'C'>('A');
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);
  const [activeModelIndex, setActiveModelIndex] = useState<number>(1); // Default to Dedicated Team

  const stages = [
    {
      id: 'discover',
      number: '01',
      phase: 'Discover',
      tagline: 'Scope & Alignment',
      summary: 'Establishing business objectives, architectural constraints, learner personas, and concrete success metrics.',
      whatHappens: 'We lead structured requirements harvesting workshops, review existing digital assets, define technical parameters, and align all project stakeholders on deliverables and schedules.',
      clientInvolvement: 'Kickoff alignment workshop, access to subject matter experts (SMEs), and milestone sign-off on the scope document.',
      outputs: ['Scope Definition Document (SDD)', 'Stakeholder Alignment Matrix', 'Initial Delivery Roadmap'],
      color: '#004593',
      accent: 'rgba(0, 69, 147, 0.12)'
    },
    {
      id: 'architect',
      number: '02',
      phase: 'Architect',
      tagline: 'Solution & Delivery Design',
      summary: 'Translating strategic requirements into modular software specifications, learning journeys, and UX wireframes.',
      whatHappens: 'Our instructional architects and senior software engineers design the end-to-end curriculum architecture, component schemas, cloud environments, and ISO governance checkpoints.',
      clientInvolvement: 'Weekly architecture review sessions, interactive Figma wireframe walkthroughs, and approval of technical blueprints.',
      outputs: ['Architecture Design Document (ADD)', 'Interactive UI/UX Prototypes', 'Instructional Storyboards'],
      color: '#00d2d4',
      accent: 'rgba(0, 210, 212, 0.12)'
    },
    {
      id: 'build',
      number: '03',
      phase: 'Build',
      tagline: 'Synchronized Execution',
      summary: 'Dedicated specialist squads engineer software code, courseware modules, and interactive media in bi-weekly sprint cadences.',
      whatHappens: 'Instructional designers, full-stack engineers, and 3D multimedia artists develop production-ready modules with continuous automated regression testing and direct client team access.',
      clientInvolvement: 'Bi-weekly sprint demo reviews, staging sandbox evaluations, and direct practitioner messaging for fast feedback.',
      outputs: ['Bi-Weekly Working Releases', 'Live Staging Sandbox Access', 'Sprint Progress Dashboards'],
      color: '#3E8F2A',
      accent: 'rgba(62, 143, 42, 0.12)'
    },
    {
      id: 'validate',
      number: '04',
      phase: 'Validate',
      tagline: 'Quality & Acceptance',
      summary: 'Rigorous multi-tier verification across accessibility (WCAG 2.1 AA), SCORM/xAPI conformance, and security benchmarks.',
      whatHappens: 'Our certified QA engineers execute cross-browser matrix testing, LMS tracking validation, security penetration scans, and user acceptance testing (UAT) sign-off.',
      clientInvolvement: 'User acceptance testing (UAT) reviews, defect triage sessions, and formal verification sign-off.',
      outputs: ['Zero-Defect Audit Certificate', 'WCAG 2.1 AA Accessibility VPAT', 'LMS Conformance Verification'],
      color: '#0284c7',
      accent: 'rgba(2, 132, 199, 0.12)'
    },
    {
      id: 'transfer',
      number: '05',
      phase: 'Transfer',
      tagline: 'Launch & Ownership',
      summary: 'Production deployment to your environment with 100% full source code transfer, design assets, and zero vendor lock-in.',
      whatHappens: 'We manage final cloud deployment, execute knowledge transfer sessions with your internal teams, deliver deployment runbooks, and provide dedicated post-launch support.',
      clientInvolvement: 'Final production acceptance, IP receipt confirmation, and team knowledge handover workshops.',
      outputs: ['100% Client Source Code & Asset Transfer', 'Operational Deployment Runbooks', 'Knowledge Handover Sessions'],
      color: '#e5b315',
      accent: 'rgba(229, 179, 21, 0.12)'
    }
  ];

  const checkpoints = [
    {
      id: 'scope-gate',
      label: 'GATE 01: SCOPE CHECKPOINT',
      question: 'Are business outcomes, timeline, and deliverables fully aligned?',
      stage: 'Between Discover & Architect',
      deliverable: 'Scope Agreement & Delivery Plan'
    },
    {
      id: 'design-gate',
      label: 'GATE 02: DESIGN CHECKPOINT',
      question: 'Is the architectural and instructional solution validated before coding?',
      stage: 'Between Architect & Build',
      deliverable: 'Approved ADD & UI Wireframes'
    },
    {
      id: 'quality-gate',
      label: 'GATE 03: QUALITY CHECKPOINT',
      question: 'Does the release meet 100% WCAG AA, SCORM, and security criteria?',
      stage: 'Between Build & Validate',
      deliverable: 'Audited QA Test Suite'
    },
    {
      id: 'acceptance-gate',
      label: 'GATE 04: ACCEPTANCE CHECKPOINT',
      question: 'Is the deliverable verified and ready for client production ownership?',
      stage: 'Between Validate & Transfer',
      deliverable: 'Final IP & Code Transfer'
    }
  ];

  const currentStage = stages[activeStageIndex];

  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', color: '#001738' }}>
      
      {/* CONCEPT SWITCHER BAR (EXPLORATION TOOLBAR) */}
      <div style={{
        position: 'sticky',
        top: '72px',
        zIndex: 900,
        backgroundColor: '#000c22',
        borderBottom: '2px solid #00d2d4',
        padding: '0.85rem 1.5rem',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)'
      }}>
        <div className="container-wide" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#00d2d4', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              VISUAL REDESIGN EXPLORATION:
            </span>
            <span style={{ fontSize: '0.85rem', color: '#ffffff', fontWeight: 700 }}>
              Select Visual Concept Below
            </span>
          </div>

          <div style={{ display: 'inline-flex', backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: '8px', padding: '3px' }}>
            <button
              onClick={() => setActiveConcept('A')}
              style={{
                padding: '0.45rem 1.15rem',
                borderRadius: '6px',
                border: 'none',
                backgroundColor: activeConcept === 'A' ? '#00d2d4' : 'transparent',
                color: activeConcept === 'A' ? '#000c22' : '#ffffff',
                fontSize: '0.82rem',
                fontWeight: 800,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              Concept A: Continuous Delivery Path
            </button>
            <button
              onClick={() => setActiveConcept('B')}
              style={{
                padding: '0.45rem 1.15rem',
                borderRadius: '6px',
                border: 'none',
                backgroundColor: activeConcept === 'B' ? '#004593' : 'transparent',
                color: activeConcept === 'B' ? '#ffffff' : '#ffffff',
                fontSize: '0.82rem',
                fontWeight: 800,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              Concept B: Architectural Blueprint
            </button>
            <button
              onClick={() => setActiveConcept('C')}
              style={{
                padding: '0.45rem 1.15rem',
                borderRadius: '6px',
                border: 'none',
                backgroundColor: activeConcept === 'C' ? '#3E8F2A' : 'transparent',
                color: activeConcept === 'C' ? '#ffffff' : '#ffffff',
                fontSize: '0.82rem',
                fontWeight: 800,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              Concept C: Convergent Signal Orbit
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* CONCEPT A: CONTINUOUS HARMONIC DELIVERY PATH                              */}
      {/* ========================================================================= */}
      {activeConcept === 'A' && (
        <div>
          {/* Hero Section */}
          <section style={{
            backgroundColor: '#ffffff',
            padding: 'clamp(3.5rem, 5vw, 5.5rem) 0 3rem 0',
            borderBottom: '1px solid #e2e8f0',
            position: 'relative'
          }}>
            <div className="container-wide">
              <div style={{ maxWidth: '840px', margin: '0 auto', textAlign: 'center' }}>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  color: '#004593',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '1rem'
                }}>
                  <Compass size={15} color="#004593" />
                  <span>HOW WE WORK · ENTERPRISE DELIVERY LIFECYCLE</span>
                </div>
                <h1 style={{
                  fontSize: 'clamp(2.25rem, 3.8vw, 3.25rem)',
                  fontWeight: 800,
                  color: '#000c22',
                  lineHeight: 1.18,
                  letterSpacing: '-0.025em',
                  marginBottom: '1.25rem'
                }}>
                  A structured path from requirements to delivered outcomes.
                </h1>
                <p style={{
                  fontSize: '1.1rem',
                  color: '#334155',
                  lineHeight: 1.65,
                  maxWidth: '720px',
                  margin: '0 auto 2rem auto'
                }}>
                  HexaLearn combines disciplined scoping, modular solution architecture, agile specialist execution, and certified quality verification to deliver predictable outcomes with 100% client ownership.
                </p>

                {/* Hero Delivery Path Preview */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '1rem',
                  flexWrap: 'wrap'
                }}>
                  {stages.map((s, i) => (
                    <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#000c22' }}>
                        {s.number}. {s.phase}
                      </span>
                      {i < stages.length - 1 && (
                        <span style={{ color: '#00d2d4', fontWeight: 900 }}>→</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Section 03: 5-Stage Interactive Continuous Line System */}
          <section style={{ padding: 'clamp(4rem, 6vw, 6rem) 0', backgroundColor: '#f8fafc' }}>
            <div className="container-wide">
              <div style={{ maxWidth: '780px', marginBottom: '3.5rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#004593', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>
                  OUR FIVE-STAGE DELIVERY SYSTEM
                </div>
                <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#000c22', fontWeight: 800, margin: '0 0 0.6rem 0', letterSpacing: '-0.02em' }}>
                  Select a stage to explore the delivery journey
                </h2>
                <p style={{ fontSize: '1rem', color: '#334155', lineHeight: 1.6, margin: 0 }}>
                  Click each milestone along the continuous delivery spine to see exactly what happens, how your team is involved, and what tangible assets are delivered.
                </p>
              </div>

              {/* CONTINUOUS HARMONIC LINE GRAPHIC (SVG SPINE) */}
              <div style={{ position: 'relative', marginBottom: '3rem' }}>
                <svg
                  viewBox="0 0 1100 140"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                >
                  <defs>
                    <linearGradient id="conceptAGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#004593" />
                      <stop offset="25%" stopColor="#00d2d4" />
                      <stop offset="50%" stopColor="#3E8F2A" />
                      <stop offset="75%" stopColor="#0284c7" />
                      <stop offset="100%" stopColor="#e5b315" />
                    </linearGradient>
                  </defs>

                  {/* Flowing Harmonic Wave Path */}
                  <path
                    d="M 60 70 C 180 20, 240 120, 360 70 C 480 20, 540 120, 660 70 C 780 20, 840 120, 960 70 L 1040 70"
                    stroke="#e2e8f0"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  {/* Active Progress Trajectory */}
                  <path
                    d="M 60 70 C 180 20, 240 120, 360 70 C 480 20, 540 120, 660 70 C 780 20, 840 120, 960 70 L 1040 70"
                    stroke="url(#conceptAGrad)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="1100"
                    strokeDashoffset={1100 - ((activeStageIndex + 1) * 220)}
                    style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                  />

                  {/* 5 Dynamic Milestone Stations on the Spine */}
                  {[
                    { cx: 80, cy: 62, idx: 0 },
                    { cx: 310, cy: 78, idx: 1 },
                    { cx: 550, cy: 62, idx: 2 },
                    { cx: 790, cy: 78, idx: 3 },
                    { cx: 1010, cy: 70, idx: 4 }
                  ].map((node) => {
                    const isSelected = node.idx === activeStageIndex;
                    const stageData = stages[node.idx];
                    return (
                      <g 
                        key={node.idx} 
                        onClick={() => setActiveStageIndex(node.idx)} 
                        style={{ cursor: 'pointer' }}
                      >
                        {/* Outer Glow Halo */}
                        {isSelected && (
                          <circle cx={node.cx} cy={node.cy} r="28" fill={stageData.color} opacity="0.18" />
                        )}
                        <circle
                          cx={node.cx}
                          cy={node.cy}
                          r={isSelected ? '18' : '13'}
                          fill={isSelected ? stageData.color : '#ffffff'}
                          stroke={stageData.color}
                          strokeWidth={isSelected ? '3' : '2.5'}
                          style={{ transition: 'all 0.25s ease' }}
                        />
                        <text
                          x={node.cx}
                          y={node.cy + 4}
                          textAnchor="middle"
                          fill={isSelected ? '#ffffff' : stageData.color}
                          fontSize="11"
                          fontWeight="800"
                          fontFamily="sans-serif"
                        >
                          0{node.idx + 1}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* 5 Step Buttons Rail (Under SVG Spine) */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(5, 1fr)',
                  gap: '0.75rem',
                  marginTop: '0.5rem'
                }}>
                  {stages.map((st, idx) => {
                    const isSelected = idx === activeStageIndex;
                    return (
                      <button
                        key={st.id}
                        onClick={() => setActiveStageIndex(idx)}
                        style={{
                          backgroundColor: isSelected ? '#ffffff' : 'transparent',
                          border: isSelected ? `2px solid ${st.color}` : '1.5px solid transparent',
                          borderRadius: '10px',
                          padding: '0.85rem',
                          textAlign: 'left',
                          cursor: 'pointer',
                          boxShadow: isSelected ? '0 4px 15px rgba(0, 18, 56, 0.08)' : 'none',
                          transition: 'all 0.2s ease'
                        }}
                      >
                        <div style={{ fontSize: '0.72rem', fontWeight: 800, color: st.color, textTransform: 'uppercase' }}>
                          STAGE {st.number}
                        </div>
                        <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#000c22', margin: '0.15rem 0' }}>
                          {st.phase}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#64748b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {st.tagline}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Stage Deep-Dive Detail Panel */}
              <div style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                border: '1.5px solid #e2e8f0',
                padding: 'clamp(2rem, 3.5vw, 3rem)',
                boxShadow: '0 10px 30px rgba(0, 18, 56, 0.04)',
                display: 'grid',
                gridTemplateColumns: '1.2fr 1fr',
                gap: '2.5rem'
              }}>
                <div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '4px 12px', borderRadius: '4px', backgroundColor: currentStage.accent, color: currentStage.color, fontSize: '0.75rem', fontWeight: 800, marginBottom: '1rem', textTransform: 'uppercase' }}>
                    <span>STAGE {currentStage.number} DEEP DIVE</span>
                  </div>

                  <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#000c22', margin: '0 0 0.5rem 0' }}>
                    {currentStage.phase}: {currentStage.tagline}
                  </h3>

                  <p style={{ fontSize: '1.05rem', color: '#334155', lineHeight: 1.6, marginBottom: '1.5rem', fontWeight: 600 }}>
                    {currentStage.summary}
                  </p>

                  <div style={{ marginBottom: '1.5rem' }}>
                    <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#000c22', textTransform: 'uppercase', marginBottom: '0.4rem', letterSpacing: '0.04em' }}>
                      What Happens in this Stage:
                    </h4>
                    <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                      {currentStage.whatHappens}
                    </p>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#000c22', textTransform: 'uppercase', marginBottom: '0.4rem', letterSpacing: '0.04em' }}>
                      Your Team's Involvement:
                    </h4>
                    <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                      {currentStage.clientInvolvement}
                    </p>
                  </div>
                </div>

                {/* Right: Key Deliverables Card */}
                <div style={{
                  backgroundColor: '#f8fafc',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 800, color: currentStage.color, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '1rem' }}>
                      KEY STAGE OUTPUTS & DELIVERABLES
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                      {currentStage.outputs.map((out, oIdx) => (
                        <div key={oIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                          <CheckCircle2 size={18} color={currentStage.color} style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#000c22' }}>{out}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1.25rem', marginTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>ISO 9001 Governed</span>
                    <button
                      onClick={() => setActiveStageIndex((activeStageIndex + 1) % 5)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: currentStage.color,
                        fontWeight: 800,
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                      }}
                    >
                      <span>Next Stage</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 06: Governance Checkpoints (Line Intersection Gates) */}
          <section style={{ padding: 'clamp(3.5rem, 5vw, 5rem) 0', backgroundColor: '#ffffff', borderTop: '1px solid #e2e8f0' }}>
            <div className="container-wide">
              <div style={{ maxWidth: '780px', marginBottom: '3rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#004593', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>
                  GOVERNANCE & CONTROL POINTS
                </div>
                <h2 style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.3rem)', color: '#000c22', fontWeight: 800, margin: '0 0 0.6rem 0', letterSpacing: '-0.02em' }}>
                  Control points throughout delivery
                </h2>
                <p style={{ fontSize: '0.98rem', color: '#334155', lineHeight: 1.6, margin: 0 }}>
                  We do not simply move blindly from kickoff to release. Deliberate review gates ensure no phase advances without verified criteria.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.25rem' }}>
                {checkpoints.map((gate, gIdx) => (
                  <div
                    key={gate.id}
                    style={{
                      backgroundColor: '#f8fafc',
                      borderRadius: '10px',
                      padding: '1.5rem',
                      border: '1.5px solid #e2e8f0',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#004593', fontFamily: 'monospace', marginBottom: '0.5rem' }}>
                        {gate.label}
                      </div>
                      <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#000c22', lineHeight: 1.35, marginBottom: '0.75rem' }}>
                        "{gate.question}"
                      </div>
                    </div>
                    <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '0.75rem', fontSize: '0.78rem', color: '#3E8F2A', fontWeight: 700 }}>
                      Gate Deliverable: {gate.deliverable}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ========================================================================= */}
      {/* CONCEPT B: ARCHITECTURAL BLUEPRINT GRID                                   */}
      {/* ========================================================================= */}
      {activeConcept === 'B' && (
        <div style={{ backgroundColor: '#000c22', color: '#ffffff', minHeight: '80vh', padding: '4rem 0' }}>
          <div className="container-wide">
            <div style={{ maxWidth: '800px', marginBottom: '3.5rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#00d2d4', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
                CONCEPT B: ARCHITECTURAL BLUEPRINT
              </div>
              <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', color: '#ffffff', fontWeight: 800, margin: '0 0 0.85rem 0', letterSpacing: '-0.02em' }}>
                Engineered Delivery Architecture
              </h2>
              <p style={{ fontSize: '1.05rem', color: '#94a3b8', lineHeight: 1.65, margin: 0 }}>
                Visualizing delivery as an interconnected engineering system with structural phases, milestone conduits, and verified ISO quality anchors.
              </p>
            </div>

            {/* Blueprint Grid Layout with Cross-Hairs & Dimension Lines */}
            <div style={{
              border: '1.5px solid rgba(0, 210, 212, 0.3)',
              borderRadius: '16px',
              backgroundColor: 'rgba(0, 23, 56, 0.5)',
              padding: '2.5rem',
              position: 'relative',
              backgroundImage: `
                linear-gradient(to right, rgba(0, 210, 212, 0.08) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(0, 210, 212, 0.08) 1px, transparent 1px)
              `,
              backgroundSize: '24px 24px'
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem' }}>
                {stages.map((st, idx) => {
                  const isSelected = idx === activeStageIndex;
                  return (
                    <div
                      key={st.id}
                      onClick={() => setActiveStageIndex(idx)}
                      style={{
                        backgroundColor: isSelected ? 'rgba(0, 210, 212, 0.15)' : 'rgba(0, 18, 46, 0.7)',
                        border: isSelected ? '2px solid #00d2d4' : '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '10px',
                        padding: '1.25rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        position: 'relative'
                      }}
                    >
                      <div style={{ fontSize: '0.72rem', fontFamily: 'monospace', color: '#00d2d4', fontWeight: 800, marginBottom: '0.5rem' }}>
                        SYS_MOD_0{idx + 1}
                      </div>
                      <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.25rem' }}>
                        {st.phase}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#94a3b8', lineHeight: 1.4 }}>
                        {st.tagline}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Blueprint Output Schemas */}
              <div style={{
                marginTop: '2rem',
                borderTop: '1px solid rgba(0, 210, 212, 0.2)',
                paddingTop: '2rem',
                display: 'grid',
                gridTemplateColumns: '1.2fr 1fr',
                gap: '2rem'
              }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.5rem 0' }}>
                    {currentStage.phase}: Operational Blueprint
                  </h3>
                  <p style={{ fontSize: '0.95rem', color: '#94a3b8', lineHeight: 1.6 }}>
                    {currentStage.whatHappens}
                  </p>
                </div>
                <div style={{ backgroundColor: 'rgba(0, 12, 34, 0.8)', borderRadius: '8px', padding: '1.5rem', border: '1px solid rgba(0, 210, 212, 0.2)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#00d2d4', marginBottom: '0.75rem', textTransform: 'uppercase' }}>
                    Architectural Deliverables:
                  </div>
                  {currentStage.outputs.map((out, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: '#ffffff', marginBottom: '0.4rem' }}>
                      <span style={{ color: '#00d2d4' }}>▸</span>
                      <span>{out}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* CONCEPT C: CONVERGENT SIGNAL ORBIT (HOMEPAGE HARMONIZED)                  */}
      {/* ========================================================================= */}
      {activeConcept === 'C' && (
        <div style={{ backgroundColor: '#ffffff', padding: '4rem 0', minHeight: '80vh' }}>
          <div className="container-wide">
            <div style={{ maxWidth: '800px', marginBottom: '3.5rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#3E8F2A', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
                CONCEPT C: CONVERGENT SIGNAL ORBIT
              </div>
              <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', color: '#000c22', fontWeight: 800, margin: '0 0 0.85rem 0', letterSpacing: '-0.02em' }}>
                Governed Orbit & Signal Convergence
              </h2>
              <p style={{ fontSize: '1.05rem', color: '#334155', lineHeight: 1.65, margin: 0 }}>
                A central delivery path flanked by 4 convergent governance signals (Client Direction, Architecture, Specialist Execution, Quality Assurance).
              </p>
            </div>

            {/* Orbit SVG Journey */}
            <div style={{
              backgroundColor: '#f8fafc',
              borderRadius: '16px',
              border: '1.5px solid #e2e8f0',
              padding: '2.5rem',
              position: 'relative'
            }}>
              <svg viewBox="0 0 1000 160" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto' }}>
                {/* Secondary Orbital Wave 1 (Governance) */}
                <path d="M 50 40 Q 250 120 500 40 T 950 40" stroke="rgba(62, 143, 42, 0.3)" strokeWidth="2" strokeDasharray="4 4" />
                {/* Secondary Orbital Wave 2 (Specialists) */}
                <path d="M 50 120 Q 250 40 500 120 T 950 120" stroke="rgba(0, 69, 147, 0.25)" strokeWidth="2" strokeDasharray="4 4" />
                {/* Central Delivery Spine */}
                <path d="M 50 80 L 950 80" stroke="#000c22" strokeWidth="3" />

                {/* 5 Orbit Convergence Nodes */}
                {[100, 300, 500, 700, 900].map((cx, idx) => {
                  const isSelected = idx === activeStageIndex;
                  return (
                    <g key={idx} onClick={() => setActiveStageIndex(idx)} style={{ cursor: 'pointer' }}>
                      <circle cx={cx} cy="80" r={isSelected ? '20' : '14'} fill={isSelected ? '#3E8F2A' : '#ffffff'} stroke="#3E8F2A" strokeWidth="3" />
                      <text x={cx} y="84" textAnchor="middle" fill={isSelected ? '#ffffff' : '#3E8F2A'} fontSize="11" fontWeight="800">
                        {idx + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem', marginTop: '1.5rem', textAlign: 'center' }}>
                {stages.map((st, i) => (
                  <div key={st.id} onClick={() => setActiveStageIndex(i)} style={{ cursor: 'pointer' }}>
                    <div style={{ fontSize: '0.95rem', fontWeight: 800, color: i === activeStageIndex ? '#3E8F2A' : '#000c22' }}>
                      {st.phase}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{st.tagline}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SECTION 07: INTERACTIVE COMMERCIAL ENGAGEMENT MODELS (SHARED)             */}
      {/* ========================================================================= */}
      <section style={{ padding: 'clamp(4rem, 6vw, 6rem) 0', backgroundColor: '#ffffff', borderTop: '1px solid #e2e8f0' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '780px', marginBottom: '3.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#004593', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>
              COMMERCIAL PARTNERSHIP MODELS
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#000c22', fontWeight: 800, margin: '0 0 0.6rem 0', letterSpacing: '-0.02em' }}>
              Choose the engagement model that fits the work
            </h2>
            <p style={{ fontSize: '1rem', color: '#334155', lineHeight: 1.6, margin: 0 }}>
              Transparent commercial structures tailored to defined project scopes, dedicated team scaling, or ongoing enterprise SLA retainers.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.75rem' }}>
            {/* Model 01: Fixed-Price Project */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              border: '1.5px solid #e2e8f0',
              padding: '2.25rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 4px 20px rgba(0, 18, 56, 0.03)'
            }}>
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#004593', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                  DEFINED SCOPE & BUDGET
                </div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#000c22', margin: '0 0 0.75rem 0' }}>
                  Fixed-Price Project
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  For initiatives with clearly defined deliverables, milestones, and acceptance criteria.
                </p>

                <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1.25rem', marginBottom: '1.5rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                    Commercial Characteristics:
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.88rem', color: '#001738' }}>
                      <CheckCircle2 size={16} color="#004593" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>Agreed scope and deliverables</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.88rem', color: '#001738' }}>
                      <CheckCircle2 size={16} color="#004593" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>Milestone-based stage payments</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.88rem', color: '#001738' }}>
                      <CheckCircle2 size={16} color="#004593" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>Defined timeline & fixed cost</span>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onOpenConsultation?.('Fixed-Price Project Discussion')}
                className="btn btn-outline"
                style={{ width: '100%', padding: '0.85rem', fontWeight: 700 }}
              >
                <span>Scope Fixed-Price Project</span>
                <ArrowRight size={15} />
              </button>
            </div>

            {/* Model 02: Dedicated Delivery Team (FEATURED GREEN) */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              border: '2px solid #3E8F2A',
              padding: '2.25rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 12px 36px rgba(62, 143, 42, 0.12)',
              position: 'relative'
            }}>
              <div style={{
                position: 'absolute',
                top: '-12px',
                right: '24px',
                backgroundColor: '#3E8F2A',
                color: '#ffffff',
                fontSize: '0.72rem',
                fontWeight: 800,
                padding: '3px 12px',
                borderRadius: '999px',
                textTransform: 'uppercase',
                letterSpacing: '0.06em'
              }}>
                MOST ENTERPRISE COMMON
              </div>

              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#3E8F2A', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                  FLEXIBLE TEAM CAPACITY
                </div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#000c22', margin: '0 0 0.75rem 0' }}>
                  Dedicated Delivery Team
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  For organizations that need an autonomous group of specialists aligned full-time to an ongoing roadmap.
                </p>

                <div style={{ borderTop: '1px solid rgba(62, 143, 42, 0.2)', paddingTop: '1.25rem', marginBottom: '1.5rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#3E8F2A', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                    Commercial Characteristics:
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.88rem', color: '#001738' }}>
                      <CheckCircle2 size={16} color="#3E8F2A" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <strong>Dedicated cross-functional team</strong>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.88rem', color: '#001738' }}>
                      <CheckCircle2 size={16} color="#3E8F2A" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>Flexible capacity as priorities evolve</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.88rem', color: '#001738' }}>
                      <CheckCircle2 size={16} color="#3E8F2A" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>Direct practitioner integration</span>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onOpenConsultation?.('Dedicated Delivery Team Discussion')}
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.85rem', fontWeight: 800, backgroundColor: '#3E8F2A', borderColor: '#3E8F2A' }}
              >
                <span>Assemble Dedicated Team</span>
                <ArrowRight size={15} />
              </button>
            </div>

            {/* Model 03: Ongoing Support & Retainer */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              border: '1.5px solid #e2e8f0',
              padding: '2.25rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 4px 20px rgba(0, 18, 56, 0.03)'
            }}>
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#e5b315', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                  LONG-TERM PARTNERSHIP
                </div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#000c22', margin: '0 0 0.75rem 0' }}>
                  Ongoing Support & Retainer
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  For organizations requiring continuous enhancement, LMS maintenance, courseware updates, or SLA support.
                </p>

                <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1.25rem', marginBottom: '1.5rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                    Commercial Characteristics:
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.88rem', color: '#001738' }}>
                      <CheckCircle2 size={16} color="#e5b315" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>Predictable monthly support budget</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.88rem', color: '#001738' }}>
                      <CheckCircle2 size={16} color="#e5b315" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>Guaranteed priority SLA resolution</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.88rem', color: '#001738' }}>
                      <CheckCircle2 size={16} color="#e5b315" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>Continuous platform maintenance</span>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onOpenConsultation?.('Ongoing Support & Retainer Discussion')}
                className="btn btn-outline"
                style={{ width: '100%', padding: '0.85rem', fontWeight: 700 }}
              >
                <span>Discuss Retainer SLA</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 09: OWNERSHIP & HANDOVER (TRANSFER STAGE CLIMAX)                  */}
      {/* ========================================================================= */}
      <section style={{ padding: 'clamp(4rem, 6vw, 5.5rem) 0', backgroundColor: '#000c22', color: '#ffffff' }}>
        <div className="container" style={{ maxWidth: '820px', textAlign: 'center' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#00d2d4', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.6rem' }}>
            DELIVERY COMPLETION PRINCIPLE
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', color: '#ffffff', fontWeight: 800, margin: '0 0 1.25rem 0', lineHeight: 1.2 }}>
            Delivery ends with ownership, not dependency.
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#94a3b8', lineHeight: 1.65, margin: '0 auto 2.5rem auto', maxWidth: '720px' }}>
            Upon milestone sign-off, all custom code, instructional blue-prints, Figma UI design assets, and deployment runbooks are transferred 100% to your organization. No proprietary lock-in.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => onOpenConsultation?.('Delivery Engagement Consultation')}
              className="btn btn-primary"
              style={{ padding: '0.95rem 2.25rem', fontSize: '1rem', fontWeight: 800, backgroundColor: '#3E8F2A', borderColor: '#3E8F2A' }}
            >
              <span>Discuss Your Project</span>
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => onNavigate?.('/our-expertise')}
              style={{
                padding: '0.95rem 2rem',
                borderRadius: '6px',
                backgroundColor: 'transparent',
                color: '#ffffff',
                border: '1.5px solid rgba(255, 255, 255, 0.3)',
                fontSize: '0.95rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Explore Our Capabilities
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
