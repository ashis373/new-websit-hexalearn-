import React, { useState } from 'react';
import { 
  Workflow, 
  Search, 
  Compass, 
  Users, 
  Award, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight, 
  Clock, 
  ChevronRight,
  FileCode,
  Layers,
  Lock,
  Eye,
  Check,
  Sparkles,
  Briefcase
} from 'lucide-react';
import { Telemetry } from '../../services/telemetry';
import { CompanyHero } from '../../components/ui/CompanyHero';

interface HowWeWorkPageProps {
  onOpenConsultation: (topic: string) => void;
  onNavigate: (route: string) => void;
}

interface DeliveryStage {
  id: string;
  number: string;
  phase: string;
  tagline: string;
  summary: string;
  whatHappens: string[];
  clientInvolvement: string;
  outputs: string[];
  color: string;
  accent: string;
  icon: React.ComponentType<{ size?: number; color?: string; style?: React.CSSProperties }>;
}

const DELIVERY_STAGES: DeliveryStage[] = [
  {
    id: 'discover',
    number: '01',
    phase: 'Discover',
    tagline: 'Scope & Alignment',
    summary: 'Establishing business objectives, technical constraints, learner personas, and concrete success metrics.',
    whatHappens: [
      'Conduct structured requirements harvesting and strategic stakeholder interviews.',
      'Audit existing digital learning assets, tech stacks, and platform dependencies.',
      'Define project constraints, delivery milestones, and formal acceptance criteria.'
    ],
    clientInvolvement: 'Participate in kickoff scoping workshops, grant access to subject matter experts (SMEs), and sign off on initial delivery milestones.',
    outputs: ['Scope Definition Document (SDD)', 'Stakeholder Alignment Matrix', 'Initial Delivery Roadmap'],
    color: '#004593',
    accent: 'rgba(0, 69, 147, 0.12)',
    icon: Search
  },
  {
    id: 'architect',
    number: '02',
    phase: 'Architect',
    tagline: 'Solution & Delivery Design',
    summary: 'Translating strategic requirements into practical curriculum blueprints, UI/UX prototypes, and cloud architectures.',
    whatHappens: [
      'Design modular software schemas, database entities, and API integration specifications.',
      'Develop interactive Figma UI/UX prototypes, design systems, and pedagogical wireframes.',
      'Formulate ISO 9001 quality gating standards and testing matrix protocols.'
    ],
    clientInvolvement: 'Weekly architecture review sessions, interactive prototype walkthroughs, and approval of technical blueprints before production begins.',
    outputs: ['Architecture Design Document (ADD)', 'Interactive Figma Prototypes', 'Instructional Storyboards'],
    color: '#00d2d4',
    accent: 'rgba(0, 210, 212, 0.12)',
    icon: Compass
  },
  {
    id: 'build',
    number: '03',
    phase: 'Build',
    tagline: 'Synchronized Execution',
    summary: 'Dedicated specialist teams engineer software code, courseware modules, and interactive media in structured bi-weekly sprints.',
    whatHappens: [
      'Instructional designers, full-stack engineers, and 3D multimedia artists develop production-ready modules.',
      'Continuous automated unit testing, code reviews, and live staging sandbox deployments.',
      'Transparent sprint burndown reporting with direct access to lead practitioners.'
    ],
    clientInvolvement: 'Attend bi-weekly sprint demo reviews, evaluate working components in staging sandboxes, and provide fast iterative feedback.',
    outputs: ['Bi-Weekly Working Sprint Releases', 'Live Staging Sandbox Access', 'Sprint Progress Dashboards'],
    color: '#3E8F2A',
    accent: 'rgba(62, 143, 42, 0.12)',
    icon: Users
  },
  {
    id: 'validate',
    number: '04',
    phase: 'Validate',
    tagline: 'Quality & Acceptance',
    summary: 'Rigorous multi-tier verification across accessibility (WCAG 2.1 AA), SCORM/xAPI conformance, and security benchmarks.',
    whatHappens: [
      'Cross-browser, multi-device, and low-bandwidth accessibility matrix testing.',
      'SCORM Cloud / xAPI conformance audits and LMS integration verification.',
      'Enterprise security vulnerability scanning and structured User Acceptance Testing (UAT).'
    ],
    clientInvolvement: 'Final user acceptance testing (UAT) reviews, defect triage sessions, and formal verification sign-off.',
    outputs: ['Zero-Defect Audit Certificate', 'WCAG 2.1 AA Accessibility VPAT', 'LMS Conformance Verification'],
    color: '#0284c7',
    accent: 'rgba(2, 132, 199, 0.12)',
    icon: Award
  },
  {
    id: 'transfer',
    number: '05',
    phase: 'Transfer',
    tagline: 'Launch & Ownership',
    summary: 'Production deployment to your environment with 100% full source code transfer, design assets, and zero vendor lock-in.',
    whatHappens: [
      'Managed cloud deployment to client AWS/Azure/GCP infrastructure.',
      'Complete intellectual property and source code handover with operational documentation.',
      'Knowledge transfer workshops for internal teams and optional post-launch warranty support.'
    ],
    clientInvolvement: 'Final production acceptance, IP receipt confirmation, and team knowledge handover workshops.',
    outputs: ['100% Client Source Code & Asset Transfer', 'Operational Deployment Runbooks', 'Knowledge Handover Sessions'],
    color: '#e5b315',
    accent: 'rgba(229, 179, 21, 0.12)',
    icon: CheckCircle2
  }
];

const GOVERNANCE_CHECKPOINTS = [
  {
    id: 'gate-1',
    gateNum: '01',
    name: 'Scope Checkpoint',
    timing: 'Between Discover & Architect',
    question: 'Are business outcomes, timelines, and deliverables fully aligned?',
    deliverable: 'Scope Agreement & Delivery Plan'
  },
  {
    id: 'gate-2',
    gateNum: '02',
    name: 'Design Checkpoint',
    timing: 'Between Architect & Build',
    question: 'Is the architectural and instructional solution validated before coding?',
    deliverable: 'Approved ADD & UI Wireframes'
  },
  {
    id: 'gate-3',
    gateNum: '03',
    name: 'Quality Checkpoint',
    timing: 'Between Build & Validate',
    question: 'Does the release meet 100% WCAG AA, SCORM, and security criteria?',
    deliverable: 'Audited QA Test Suite'
  },
  {
    id: 'gate-4',
    gateNum: '04',
    name: 'Acceptance Checkpoint',
    timing: 'Between Validate & Transfer',
    question: 'Is the deliverable verified and ready for client production ownership?',
    deliverable: 'Final IP & Code Transfer'
  }
];

const ENGAGEMENT_MODELS = [
  {
    id: 'fixed-price',
    label: 'DEFINED SCOPE & BUDGET',
    title: 'Fixed-Price Project',
    tagline: 'Agreed deliverables, milestone payments, defined timeline',
    bestFor: 'Clearly defined initiatives with established functional requirements, specific courseware volumes, or fixed deadlines.',
    scope: 'Fully specified upfront with change-request governance.',
    team: 'Core cross-functional project team assigned to milestones.',
    commercial: 'Milestone-based stage payments tied to acceptance gates.',
    typical: 'Curriculum conversions, discrete LMS implementations, or specific software modules.',
    accentColor: '#004593'
  },
  {
    id: 'dedicated-team',
    label: 'FLEXIBLE TEAM CAPACITY',
    title: 'Dedicated Delivery Team',
    tagline: 'Autonomous specialists aligned full-time to your ongoing roadmap',
    bestFor: 'Enterprises requiring sustained development velocity, shifting backlogs, and direct access to dedicated specialists.',
    scope: 'Flexible bi-weekly sprint backlogs prioritized with your product owners.',
    team: 'Dedicated instructional designers, full-stack engineers, and QA leads.',
    commercial: 'Predictable monthly capacity with seamless scalability.',
    typical: 'Multi-quarter learning platforms, product modernization, and high-volume digital content pipelines.',
    accentColor: '#3E8F2A',
    isFeatured: true
  },
  {
    id: 'retainer-sla',
    label: 'LONG-TERM PARTNERSHIP',
    title: 'Ongoing Support & Retainer',
    tagline: 'Continuous platform enhancement, maintenance, and priority SLA',
    bestFor: 'Organizations needing dependable operational support, regular course updates, Moodle LMS maintenance, and performance optimization.',
    scope: 'Pre-allocated monthly hours with priority emergency response windows.',
    team: 'Named support leads and senior systems engineers on standby.',
    commercial: 'Fixed monthly retainer with guaranteed SLA response times.',
    typical: 'Enterprise LMS maintenance, accessibility compliance audits, and periodic curriculum refreshes.',
    accentColor: '#e5b315'
  }
];

export const HowWeWorkPage: React.FC<HowWeWorkPageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);
  const [activeModelId, setActiveModelId] = useState<string>('dedicated-team');

  React.useEffect(() => {
    window.scrollTo(0, 0);
    Telemetry.trackPageView('/company/how-we-work');
  }, []);

  const activeStage = DELIVERY_STAGES[activeStageIndex];
  const selectedModel = ENGAGEMENT_MODELS.find(m => m.id === activeModelId) || ENGAGEMENT_MODELS[1];

  return (
    <div className="how-we-work-page-wrapper" style={{ backgroundColor: '#ffffff', color: 'var(--text-primary, #001738)' }}>
      
      {/* ========================================================================= */}
      {/* 01. HERO: ENTERPRISE DELIVERY LIFECYCLE & SPINE PREVIEW                   */}
      {/* ========================================================================= */}
      <CompanyHero
        variant="hybrid"
        motif="flow"
        breadcrumbs={[
          { label: 'Home', route: '/' },
          { label: 'Company', route: '/about-hexalearn' },
          { label: 'How We Work' }
        ]}
        eyebrow={{
          text: 'HOW WE WORK · ENTERPRISE DELIVERY LIFECYCLE',
          icon: <Workflow size={14} color="var(--brand-primary, #3E8F2A)" />
        }}
        headline={
          <>
            A structured path from requirements to delivered outcomes.
          </>
        }
        description={
          <>
            HexaLearn combines disciplined scoping, modular solution architecture, agile specialist execution, and certified quality verification to deliver predictable outcomes with 100% client ownership.
          </>
        }
        primaryAction={{
          label: 'Discuss Your Project',
          onClick: () => onOpenConsultation('How We Work Consultation'),
          icon: <ArrowRight size={16} />
        }}
        secondaryAction={{
          label: 'Global Client Reach',
          onClick: () => onNavigate('/global-reach')
        }}
        onNavigate={onNavigate}
        sideContent={
          <div style={{
            background: 'linear-gradient(145deg, #001738 0%, #000c22 100%)',
            borderRadius: '16px',
            border: '1.5px solid rgba(0, 210, 212, 0.3)',
            padding: '1.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            boxShadow: '0 20px 45px rgba(0, 8, 24, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
            position: 'relative',
            overflow: 'hidden',
            color: '#ffffff'
          }}>
            {/* Top ambient cyan flare */}
            <div style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '140px',
              height: '140px',
              background: 'radial-gradient(circle at top right, rgba(0, 210, 212, 0.18) 0%, transparent 70%)',
              filter: 'blur(20px)',
              pointerEvents: 'none'
            }} />

            {/* Header Rail */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255, 255, 255, 0.12)', paddingBottom: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flex: 1 }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--brand-primary, #3E8F2A)', boxShadow: '0 0 8px #3E8F2A' }} />
                <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#ffffff', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  GOVERNED DELIVERY PILLARS
                </span>
              </div>
              <span style={{ 
                fontFamily: 'monospace', 
                fontSize: '0.68rem', 
                fontWeight: 700, 
                color: 'var(--brand-cyan-300, #00d2d4)', 
                backgroundColor: 'rgba(0, 210, 212, 0.12)', 
                border: '1px solid rgba(0, 210, 212, 0.3)',
                padding: '0.15rem 0.5rem', 
                borderRadius: '4px' 
              }}>
                STAGE_GATED
              </span>
            </div>

            {/* 4 Quantified Pillar Tiles */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.85rem' }}>
              {/* Tile 01 */}
              <div style={{
                backgroundColor: 'rgba(0, 23, 56, 0.65)',
                borderRadius: '10px',
                padding: '1rem',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderLeft: '3.5px solid var(--brand-primary, #3E8F2A)',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)'
              }}>
                <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', lineHeight: 1.1 }}>
                  5 Stages
                </div>
                <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--brand-primary, #3E8F2A)', marginTop: '0.2rem' }}>
                  Discover → Transfer
                </div>
                <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.15rem' }}>
                  End-to-end lifecycle
                </div>
              </div>

              {/* Tile 02 */}
              <div style={{
                backgroundColor: 'rgba(0, 23, 56, 0.65)',
                borderRadius: '10px',
                padding: '1rem',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderLeft: '3.5px solid var(--brand-blue-400, #38bdf8)',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)'
              }}>
                <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', lineHeight: 1.1 }}>
                  4 Gates
                </div>
                <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--brand-blue-400, #38bdf8)', marginTop: '0.2rem' }}>
                  Review Checkpoints
                </div>
                <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.15rem' }}>
                  ISO 9001 quality audits
                </div>
              </div>

              {/* Tile 03 */}
              <div style={{
                backgroundColor: 'rgba(0, 23, 56, 0.65)',
                borderRadius: '10px',
                padding: '1rem',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderLeft: '3.5px solid var(--brand-cyan-300, #00d2d4)',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)'
              }}>
                <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', lineHeight: 1.1 }}>
                  Direct
                </div>
                <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--brand-cyan-300, #00d2d4)', marginTop: '0.2rem' }}>
                  Practitioner Access
                </div>
                <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.15rem' }}>
                  Zero account proxy layers
                </div>
              </div>

              {/* Tile 04 */}
              <div style={{
                backgroundColor: 'rgba(0, 23, 56, 0.65)',
                borderRadius: '10px',
                padding: '1rem',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderLeft: '3.5px solid var(--brand-gold-400, #ffcd26)',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)'
              }}>
                <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', lineHeight: 1.1 }}>
                  100% IP
                </div>
                <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--brand-gold-400, #ffcd26)', marginTop: '0.2rem' }}>
                  Client Code Ownership
                </div>
                <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.15rem' }}>
                  Zero vendor license lock-in
                </div>
              </div>
            </div>

            {/* Compliance Guarantee Footer */}
            <div style={{ 
              borderTop: '1px solid rgba(255, 255, 255, 0.12)', 
              paddingTop: '0.85rem', 
              fontSize: '0.75rem', 
              color: '#94a3b8', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.5rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <ShieldCheck size={16} color="var(--brand-cyan-300, #00d2d4)" />
                <span style={{ fontWeight: 600, color: '#ffffff' }}>Governed by ISO 9001:2015 & ISO 27001:2022</span>
              </div>
              <span style={{ 
                fontSize: '0.68rem', 
                fontWeight: 800, 
                color: 'var(--brand-primary, #3E8F2A)', 
                backgroundColor: 'rgba(62, 143, 42, 0.15)',
                border: '1px solid rgba(62, 143, 42, 0.3)',
                padding: '0.15rem 0.45rem',
                borderRadius: '4px',
                textTransform: 'uppercase' 
              }}>
                VERIFIED
              </span>
            </div>
          </div>
        }
      />

      {/* ========================================================================= */}
      {/* 02. SECTION: WHAT CLIENTS CAN EXPECT (CONNECTED PRINCIPLE BRIDGE)         */}
      {/* ========================================================================= */}
      <section style={{ padding: 'clamp(3.5rem, 5vw, 5rem) 0', backgroundColor: '#ffffff', borderBottom: '1px solid var(--border-light, #e2e8f0)', position: 'relative' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '780px', marginBottom: '3rem' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.75rem',
              fontWeight: 800,
              color: 'var(--brand-primary, #3E8F2A)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '0.5rem'
            }}>
              <Sparkles size={14} />
              <span>OPERATING PRINCIPLES</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 2.9vw, 2.4rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.6rem 0', letterSpacing: '-0.02em' }}>
              What you can expect from every engagement
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              Four foundational commitments built into our engineering culture to eliminate ambiguity, guarantee accountability, and mitigate delivery risk.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem'
          }} className="operating-principles-grid">
            
            {/* Principle 01: Clear Scope */}
            <div
              className="operating-principle-card"
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '14px',
                padding: '2rem 1.75rem',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                borderTop: '3.5px solid var(--brand-blue-600, #004593)',
                boxShadow: '0 4px 20px rgba(0, 18, 56, 0.03)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.25s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '90px',
                height: '90px',
                background: 'radial-gradient(circle at top right, rgba(0, 69, 147, 0.07) 0%, transparent 70%)',
                pointerEvents: 'none'
              }} />

              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(0, 69, 147, 0.08)',
                    color: 'var(--brand-blue-600, #004593)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(0, 69, 147, 0.15)'
                  }}>
                    <Search size={18} />
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', fontFamily: 'monospace', letterSpacing: '0.04em' }}>
                    RULE_01
                  </span>
                </div>

                <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.5rem 0', letterSpacing: '-0.01em' }}>
                  Clear Scope
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: 0 }}>
                  Every deliverable, constraint, and milestone is specified, documented, and mutually agreed before work commences.
                </p>
              </div>

              <div style={{ marginTop: '1.5rem', paddingTop: '0.85rem', borderTop: '1px solid rgba(0, 18, 56, 0.06)', display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: 'var(--brand-blue-600, #004593)', fontWeight: 700 }}>
                <CheckCircle2 size={14} />
                <span>Zero Ambiguity Contract</span>
              </div>
            </div>

            {/* Principle 02: Right Expertise */}
            <div
              className="operating-principle-card"
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '14px',
                padding: '2rem 1.75rem',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                borderTop: '3.5px solid var(--brand-cyan-500, #00b4b8)',
                boxShadow: '0 4px 20px rgba(0, 18, 56, 0.03)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.25s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '90px',
                height: '90px',
                background: 'radial-gradient(circle at top right, rgba(0, 210, 212, 0.08) 0%, transparent 70%)',
                pointerEvents: 'none'
              }} />

              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(0, 210, 212, 0.1)',
                    color: 'var(--brand-cyan-600, #008f91)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(0, 210, 212, 0.2)'
                  }}>
                    <Users size={18} />
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-cyan-600, #008f91)', fontFamily: 'monospace', letterSpacing: '0.04em' }}>
                    RULE_02
                  </span>
                </div>

                <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.5rem 0', letterSpacing: '-0.01em' }}>
                  Right Expertise
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: 0 }}>
                  Instructional architects, cloud engineers, 3D artists, and QA leads are deployed precisely when needed.
                </p>
              </div>

              <div style={{ marginTop: '1.5rem', paddingTop: '0.85rem', borderTop: '1px solid rgba(0, 18, 56, 0.06)', display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: 'var(--brand-cyan-600, #008f91)', fontWeight: 700 }}>
                <CheckCircle2 size={14} />
                <span>Direct Practitioner Access</span>
              </div>
            </div>

            {/* Principle 03: Visible Progress */}
            <div
              className="operating-principle-card"
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '14px',
                padding: '2rem 1.75rem',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                borderTop: '3.5px solid var(--brand-primary, #3E8F2A)',
                boxShadow: '0 4px 20px rgba(0, 18, 56, 0.03)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.25s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '90px',
                height: '90px',
                background: 'radial-gradient(circle at top right, rgba(62, 143, 42, 0.08) 0%, transparent 70%)',
                pointerEvents: 'none'
              }} />

              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(62, 143, 42, 0.1)',
                    color: 'var(--brand-primary, #3E8F2A)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(62, 143, 42, 0.2)'
                  }}>
                    <Eye size={18} />
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', fontFamily: 'monospace', letterSpacing: '0.04em' }}>
                    RULE_03
                  </span>
                </div>

                <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.5rem 0', letterSpacing: '-0.01em' }}>
                  Visible Progress
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: 0 }}>
                  Live staging sandboxes, bi-weekly sprint demos, and shared dashboards provide continuous transparency.
                </p>
              </div>

              <div style={{ marginTop: '1.5rem', paddingTop: '0.85rem', borderTop: '1px solid rgba(0, 18, 56, 0.06)', display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: 'var(--brand-primary, #3E8F2A)', fontWeight: 700 }}>
                <CheckCircle2 size={14} />
                <span>Continuous Staging Sandboxes</span>
              </div>
            </div>

            {/* Principle 04: Controlled Quality */}
            <div
              className="operating-principle-card"
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '14px',
                padding: '2rem 1.75rem',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                borderTop: '3.5px solid var(--brand-gold-500, #e5b315)',
                boxShadow: '0 4px 20px rgba(0, 18, 56, 0.03)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.25s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '90px',
                height: '90px',
                background: 'radial-gradient(circle at top right, rgba(229, 179, 21, 0.08) 0%, transparent 70%)',
                pointerEvents: 'none'
              }} />

              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(229, 179, 21, 0.12)',
                    color: 'var(--brand-gold-500, #e5b315)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(229, 179, 21, 0.25)'
                  }}>
                    <Award size={18} />
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-gold-500, #e5b315)', fontFamily: 'monospace', letterSpacing: '0.04em' }}>
                    RULE_04
                  </span>
                </div>

                <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.5rem 0', letterSpacing: '-0.01em' }}>
                  Controlled Quality
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: 0 }}>
                  Validation is executed at every milestone, ensuring WCAG 2.1 AA, SCORM, and security compliance before release.
                </p>
              </div>

              <div style={{ marginTop: '1.5rem', paddingTop: '0.85rem', borderTop: '1px solid rgba(0, 18, 56, 0.06)', display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: 'var(--brand-gold-500, #e5b315)', fontWeight: 700 }}>
                <CheckCircle2 size={14} />
                <span>ISO 9001 Audited Gating</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 03. CENTERPIECE: FIVE-STAGE INTERACTIVE DELIVERY ARCHITECTURE CANVAS     */}
      {/* ========================================================================= */}
      <section style={{
        padding: 'clamp(4.5rem, 6vw, 7rem) 0',
        backgroundColor: 'var(--brand-navy-950, #000c22)',
        color: '#ffffff',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background Engineering Matrix Grid & Aurora Flares */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(0, 210, 212, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 210, 212, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '36px 36px',
          opacity: 0.7,
          pointerEvents: 'none'
        }} />

        {/* Ambient Top Aurora Glow */}
        <div style={{
          position: 'absolute',
          top: '-150px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '900px',
          height: '400px',
          background: 'radial-gradient(ellipse at center, rgba(0, 210, 212, 0.12) 0%, rgba(23, 64, 146, 0.22) 50%, transparent 80%)',
          filter: 'blur(60px)',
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
              <Compass size={14} />
              <span>THE FIVE-STAGE GOVERNED DELIVERY LIFECYCLE</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.4vw, 2.75rem)', color: '#ffffff', fontWeight: 800, margin: '0 0 0.75rem 0', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              A continuous, governed path from requirement to ownership
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0 }}>
              Select each milestone along the architectural conduit to inspect what happens, how your stakeholders collaborate, and what tangible assets are delivered.
            </p>
          </div>

          {/* DISTINCTIVE ARCHITECTURAL CONDUIT INTERFACE */}
          <div style={{ position: 'relative', marginBottom: '3rem' }}>
            {/* SVG Engineering Conduit Track */}
            <div className="desktop-delivery-spine-wrapper" style={{
              width: '100%',
              backgroundColor: 'rgba(0, 18, 46, 0.65)',
              borderRadius: '16px',
              border: '1.5px solid rgba(0, 210, 212, 0.25)',
              padding: '2rem 1.5rem 1rem 1.5rem',
              boxShadow: '0 12px 40px rgba(0, 0, 0, 0.35)',
              backdropFilter: 'blur(10px)',
              position: 'relative'
            }}>
              <svg
                viewBox="0 0 1100 170"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                aria-label="HexaLearn 5-Stage Governed Architectural Delivery Conduit"
              >
                <defs>
                  {/* Step Gradient Conduits */}
                  <linearGradient id="darkSpineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00d2d4" />
                    <stop offset="35%" stopColor="#38bdf8" />
                    <stop offset="70%" stopColor="#49A429" />
                    <stop offset="100%" stopColor="#ffcd26" />
                  </linearGradient>

                  {/* Active node glow */}
                  <filter id="darkGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* 1. Structural Baseline Conduits */}
                <line x1="50" y1="42" x2="1050" y2="42" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1.5" strokeDasharray="6 6" />
                <line x1="50" y1="128" x2="1050" y2="128" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1.5" strokeDasharray="6 6" />

                {/* 2. Stepped Structural Track */}
                <path
                  d="M 60 85 L 200 85 L 230 45 L 340 45 L 430 45 L 470 125 L 580 125 L 670 125 L 710 48 L 820 48 L 900 48 L 940 85 L 1040 85"
                  stroke="rgba(255, 255, 255, 0.15)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* 3. Active Stepped Conduit Progress Trajectory */}
                <path
                  d="M 60 85 L 200 85 L 230 45 L 340 45 L 430 45 L 470 125 L 580 125 L 670 125 L 710 48 L 820 48 L 900 48 L 940 85 L 1040 85"
                  stroke="url(#darkSpineGrad)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="1200"
                  strokeDashoffset={1200 - ((activeStageIndex + 1) * 240)}
                  style={{ transition: 'stroke-dashoffset 0.5s cubic-bezier(0.16, 1, 0.3, 1)' }}
                />

                {/* 4. Four Intersecting Governance Gate Lasers */}
                {[
                  { x: 215, label: 'GATE 01', text: 'Scope Alignment' },
                  { x: 450, label: 'GATE 02', text: 'Design Approval' },
                  { x: 690, label: 'GATE 03', text: 'Quality Validation' },
                  { x: 920, label: 'GATE 04', text: 'Acceptance & IP' }
                ].map((gate, gIdx) => {
                  const isPassed = activeStageIndex > gIdx;
                  return (
                    <g key={gIdx} opacity={isPassed ? 1 : 0.4}>
                      <line x1={gate.x} y1="18" x2={gate.x} y2="152" stroke={isPassed ? '#49A429' : 'rgba(255, 255, 255, 0.3)'} strokeWidth="1.5" strokeDasharray="3 3" />
                      <polygon
                        points={`${gate.x},85 ${gate.x + 5},90 ${gate.x},95 ${gate.x - 5},90`}
                        fill={isPassed ? '#49A429' : 'rgba(0, 18, 46, 0.9)'}
                        stroke={isPassed ? '#49A429' : 'rgba(255, 255, 255, 0.4)'}
                        strokeWidth="1.5"
                      />
                      <rect x={gate.x - 28} y="10" width="56" height="17" rx="3" fill={isPassed ? 'rgba(73, 164, 41, 0.25)' : 'rgba(0, 18, 46, 0.85)'} stroke={isPassed ? '#49A429' : 'rgba(255, 255, 255, 0.2)'} strokeWidth="1" />
                      <text x={gate.x} y="22" textAnchor="middle" fill={isPassed ? '#49A429' : '#94a3b8'} fontSize="8" fontWeight="800" fontFamily="monospace">
                        {gate.label}
                      </text>
                    </g>
                  );
                })}

                {/* 5. Five Architectural Station Portals */}
                {[
                  { cx: 80, cy: 85, idx: 0, tag: 'DISCOVER' },
                  { cx: 310, cy: 45, idx: 1, tag: 'ARCHITECT' },
                  { cx: 550, cy: 125, idx: 2, tag: 'BUILD' },
                  { cx: 790, cy: 48, idx: 3, tag: 'VALIDATE' },
                  { cx: 1010, cy: 85, idx: 4, tag: 'TRANSFER' }
                ].map((node) => {
                  const isSelected = node.idx === activeStageIndex;
                  const isPassed = node.idx <= activeStageIndex;
                  const stageData = DELIVERY_STAGES[node.idx];
                  
                  return (
                    <g 
                      key={node.idx} 
                      onClick={() => setActiveStageIndex(node.idx)} 
                      style={{ cursor: 'pointer' }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Select Stage ${stageData.number}: ${stageData.phase}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveStageIndex(node.idx);
                        }
                      }}
                    >
                      {/* Active Outer Pulsing Aura */}
                      {isSelected && (
                        <>
                          <rect
                            x={node.cx - 28}
                            y={node.cy - 28}
                            width="56"
                            height="56"
                            rx="14"
                            fill={stageData.color}
                            opacity="0.25"
                            filter="url(#darkGlow)"
                          />
                          <rect
                            x={node.cx - 24}
                            y={node.cy - 24}
                            width="48"
                            height="48"
                            rx="12"
                            fill="none"
                            stroke="#00d2d4"
                            strokeWidth="1.5"
                            strokeDasharray="4 4"
                          />
                        </>
                      )}

                      {/* Main Portal Box */}
                      <rect
                        x={node.cx - 20}
                        y={node.cy - 20}
                        width="40"
                        height="40"
                        rx="10"
                        fill={isSelected ? stageData.color : (isPassed ? 'rgba(0, 23, 56, 0.95)' : 'rgba(0, 12, 34, 0.85)')}
                        stroke={isPassed ? (isSelected ? '#ffffff' : stageData.color) : 'rgba(255, 255, 255, 0.25)'}
                        strokeWidth={isSelected ? '2.5' : '1.5'}
                        style={{ transition: 'all 0.25s ease' }}
                      />

                      {/* Stage Number Code */}
                      <text
                        x={node.cx}
                        y={node.cy + 5}
                        textAnchor="middle"
                        fill={isSelected ? '#ffffff' : (isPassed ? stageData.color : '#94a3b8')}
                        fontSize="13"
                        fontWeight="900"
                        fontFamily="monospace"
                      >
                        0{node.idx + 1}
                      </text>

                      {/* Phase Label */}
                      <text
                        x={node.cx}
                        y={node.cy > 85 ? node.cy + 34 : node.cy - 28}
                        textAnchor="middle"
                        fill={isSelected ? '#00d2d4' : (isPassed ? '#ffffff' : '#64748b')}
                        fontSize="10"
                        fontWeight={isSelected ? '900' : '700'}
                        fontFamily="system-ui, -apple-system, sans-serif"
                        letterSpacing="0.08em"
                      >
                        {node.tag}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* 5 Selectable Station Cards Rail */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '0.85rem',
              marginTop: '1.25rem'
            }} className="stage-selectors-grid">
              {DELIVERY_STAGES.map((stage, idx) => {
                const isSelected = idx === activeStageIndex;
                const IconComponent = stage.icon;
                return (
                  <button
                    key={stage.id}
                    onClick={() => setActiveStageIndex(idx)}
                    style={{
                      backgroundColor: isSelected ? 'rgba(0, 210, 212, 0.12)' : 'rgba(255, 255, 255, 0.04)',
                      border: isSelected ? '2px solid #00d2d4' : '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '12px',
                      padding: '1.15rem 1rem',
                      textAlign: 'left',
                      cursor: 'pointer',
                      boxShadow: isSelected ? '0 8px 24px rgba(0, 210, 212, 0.15)' : 'none',
                      transition: 'all 0.22s ease',
                      position: 'relative'
                    }}
                    className="stage-selector-btn"
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.45rem' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 800, color: isSelected ? '#00d2d4' : '#94a3b8', fontFamily: 'monospace' }}>
                        STAGE {stage.number}
                      </span>
                      <IconComponent size={16} color={isSelected ? '#00d2d4' : '#94a3b8'} />
                    </div>
                    <div style={{ fontSize: '1.08rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.2rem' }}>
                      {stage.phase}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: isSelected ? '#e2e8f0' : '#94a3b8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {stage.tagline}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ACTIVE STAGE DEEP-DIVE DISPLAY PANEL (DARK GLASSMORPHIC) */}
          <div style={{
            backgroundColor: 'rgba(0, 18, 46, 0.75)',
            borderRadius: '16px',
            border: '1.5px solid rgba(0, 210, 212, 0.25)',
            padding: 'clamp(2rem, 3.5vw, 3rem)',
            boxShadow: '0 16px 48px rgba(0, 0, 0, 0.4)',
            backdropFilter: 'blur(12px)',
            display: 'grid',
            gridTemplateColumns: '1.25fr 1fr',
            gap: '2.5rem'
          }} className="stage-detail-panel-grid">
            
            {/* Left: What Happens & Client Involvement */}
            <div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '4px 12px',
                borderRadius: '4px',
                backgroundColor: 'rgba(0, 210, 212, 0.15)',
                color: '#00d2d4',
                fontSize: '0.75rem',
                fontWeight: 800,
                marginBottom: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.04em'
              }}>
                <activeStage.icon size={14} color="#00d2d4" />
                <span>STAGE {activeStage.number} SPECIFICATION</span>
              </div>

              <h3 style={{ fontSize: 'clamp(1.6rem, 2.4vw, 2.1rem)', fontWeight: 800, color: '#ffffff', margin: '0 0 0.5rem 0', lineHeight: 1.25 }}>
                {activeStage.phase}: {activeStage.tagline}
              </h3>

              <p style={{ fontSize: '1.05rem', color: '#cbd5e1', lineHeight: 1.65, marginBottom: '1.75rem', fontWeight: 500 }}>
                {activeStage.summary}
              </p>

              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#00d2d4', textTransform: 'uppercase', marginBottom: '0.65rem', letterSpacing: '0.04em' }}>
                  What Happens in this Stage:
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {activeStage.whatHappens.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.92rem', color: '#e2e8f0', lineHeight: 1.55 }}>
                      <Check size={16} color="#00d2d4" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#00d2d4', textTransform: 'uppercase', marginBottom: '0.45rem', letterSpacing: '0.04em' }}>
                  Client Involvement:
                </h4>
                <p style={{ fontSize: '0.92rem', color: '#94a3b8', lineHeight: 1.6, margin: 0 }}>
                  {activeStage.clientInvolvement}
                </p>
              </div>
            </div>

            {/* Right: Key Deliverables Box */}
            <div style={{
              backgroundColor: 'rgba(0, 12, 34, 0.85)',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              padding: 'clamp(1.5rem, 2.5vw, 2rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#00d2d4', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '1.25rem' }}>
                  VERIFIED STAGE OUTPUTS
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {activeStage.outputs.map((output, oIdx) => (
                    <div
                      key={oIdx}
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.04)',
                        borderRadius: '8px',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        padding: '0.85rem 1rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem'
                      }}
                    >
                      <CheckCircle2 size={18} color="#49A429" style={{ flexShrink: 0 }} />
                      <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#ffffff' }}>
                        {output}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '1.25rem', marginTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600 }}>ISO 9001 Governed</span>
                <button
                  onClick={() => setActiveStageIndex((activeStageIndex + 1) % 5)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#00d2d4',
                    fontWeight: 800,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}
                >
                  <span>Advance to Stage 0{((activeStageIndex + 1) % 5) + 1}</span>
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 04. GOVERNANCE & AUDIT GATES (INTERCONNECTED QUALITY INTERCEPT TRACK)     */}
      {/* ========================================================================= */}
      <section style={{ padding: 'clamp(4rem, 6vw, 5.5rem) 0', backgroundColor: '#ffffff', borderTop: '1px solid var(--border-light, #e2e8f0)', borderBottom: '1px solid var(--border-light, #e2e8f0)', position: 'relative' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '800px', marginBottom: '3rem' }}>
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
              <ShieldCheck size={14} />
              <span>QUALITY INTERCEPT GATES</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 2.9vw, 2.4rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.6rem 0', letterSpacing: '-0.02em' }}>
              Control points throughout delivery
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              Delivery is never a blind transition from kickoff to release. Four deliberate review gates enforce ISO 9001 governance so no stage advances without verified stakeholder acceptance.
            </p>
          </div>

          {/* INTERCONNECTED AUDIT GATEWAY MATRIX (STREAMLINED ARCHITECTURAL STRIP) */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            border: '1.5px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 10px 30px rgba(0, 18, 56, 0.04)',
            overflow: 'hidden'
          }}>
            
            {/* 1. Upper Milestone Transit Header */}
            <div style={{
              backgroundColor: 'var(--bg-secondary, #f8fafc)',
              borderBottom: '1.5px solid var(--border-light, #e2e8f0)',
              padding: '1.25rem 2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--brand-primary, #3E8F2A)' }} />
                <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  ISO 9001:2015 AUDITED REVIEW PROTOCOL
                </span>
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted, #64748b)', fontWeight: 600 }}>
                Continuous Gated Validation
              </span>
            </div>

            {/* 2. Four Connected Checkpoint Rows */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {GOVERNANCE_CHECKPOINTS.map((gate, gIdx) => (
                <div
                  key={gate.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '120px 1.4fr 1.1fr 1fr',
                    gap: '1.5rem',
                    alignItems: 'center',
                    padding: '1.5rem 2rem',
                    borderBottom: gIdx < GOVERNANCE_CHECKPOINTS.length - 1 ? '1px solid var(--border-light, #e2e8f0)' : 'none',
                    transition: 'background-color 0.2s ease',
                    position: 'relative'
                  }}
                  className="governance-gate-row"
                >
                  {/* Gate Number Badge */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(0, 69, 147, 0.08)',
                      color: 'var(--brand-blue-600, #004593)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 900,
                      fontSize: '0.85rem',
                      fontFamily: 'monospace'
                    }}>
                      G{gate.gateNum}
                    </div>
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', letterSpacing: '0.04em' }}>
                      GATE {gate.gateNum}
                    </span>
                  </div>

                  {/* Gate Name & Question */}
                  <div>
                    <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.25rem 0' }}>
                      {gate.name}
                    </h3>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary, #334155)', margin: 0, fontStyle: 'italic' }}>
                      "{gate.question}"
                    </p>
                  </div>

                  {/* Timing & Position */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--brand-cyan-500, #00b4b8)' }} />
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #334155)', fontWeight: 600 }}>
                      {gate.timing}
                    </span>
                  </div>

                  {/* Formal Deliverable & Verification Sign-Off */}
                  <div style={{
                    backgroundColor: 'var(--bg-secondary, #f8fafc)',
                    borderRadius: '8px',
                    padding: '0.65rem 1rem',
                    border: '1px solid var(--border-light, #e2e8f0)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <CheckCircle2 size={15} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: '0.68rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', textTransform: 'uppercase' }}>
                        Gate Deliverable
                      </div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--brand-navy-950, #000c22)' }}>
                        {gate.deliverable}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 3. Bottom Assurance Footer */}
            <div style={{
              backgroundColor: '#ffffff',
              borderTop: '1px solid var(--border-light, #e2e8f0)',
              padding: '1rem 2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              fontSize: '0.82rem',
              color: 'var(--text-secondary, #334155)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldCheck size={16} color="var(--brand-primary, #3E8F2A)" />
                <span>Zero phase transitions proceed without verified gate deliverable acceptance.</span>
              </div>
              <span style={{ fontWeight: 700, color: 'var(--brand-navy-950, #000c22)' }}>
                100% Traceability
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 05. SECTION: COMMERCIAL ENGAGEMENT MODELS (INTERACTIVE SELECTOR)          */}
      {/* ========================================================================= */}
      <section style={{ padding: 'clamp(4.5rem, 6vw, 6.5rem) 0', backgroundColor: 'var(--bg-secondary, #f8fafc)' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '780px', marginBottom: '3.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>
              COMMERCIAL PARTNERSHIP MODELS
            </div>
            <h2 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.6rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.5rem 0', letterSpacing: '-0.02em' }}>
              Choose the engagement model that fits the work
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: 0 }}>
              Transparent commercial options tailored to defined deliverables, dedicated capacity scaling, or long-term SLA retainers.
            </p>
          </div>

          {/* Model Selector Bar */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.25rem',
            marginBottom: '2rem'
          }} className="engagement-model-selector-grid">
            {ENGAGEMENT_MODELS.map((model) => {
              const isSelected = model.id === activeModelId;
              return (
                <button
                  key={model.id}
                  onClick={() => setActiveModelId(model.id)}
                  style={{
                    backgroundColor: isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.7)',
                    border: isSelected ? `2.5px solid ${model.accentColor}` : '1.5px solid var(--border-light, #e2e8f0)',
                    borderRadius: '14px',
                    padding: '1.5rem',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    boxShadow: isSelected ? '0 10px 30px rgba(0, 18, 56, 0.08)' : 'none',
                    position: 'relative'
                  }}
                >
                  {model.isFeatured && (
                    <div style={{
                      position: 'absolute',
                      top: '-10px',
                      right: '16px',
                      backgroundColor: 'var(--brand-primary, #3E8F2A)',
                      color: '#ffffff',
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      padding: '2px 10px',
                      borderRadius: '999px',
                      textTransform: 'uppercase'
                    }}>
                      Most Common
                    </div>
                  )}
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: model.accentColor, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                    {model.label}
                  </div>
                  <div style={{ fontSize: '1.18rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.2rem' }}>
                    {model.title}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.4 }}>
                    {model.tagline}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Model Deep Dive Comparison Box */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            border: `2px solid ${selectedModel.accentColor}`,
            padding: 'clamp(2rem, 3.5vw, 2.75rem)',
            display: 'grid',
            gridTemplateColumns: '1.2fr 1fr',
            gap: '2.5rem',
            alignItems: 'center',
            boxShadow: '0 10px 30px rgba(0, 18, 56, 0.05)'
          }} className="model-detail-grid">
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: selectedModel.accentColor, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.4rem' }}>
                ENGAGEMENT STRUCTURE
              </div>
              <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.85rem 0' }}>
                {selectedModel.title}
              </h3>
              <p style={{ fontSize: '1rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                {selectedModel.bestFor}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-primary, #001738)' }}>
                  <strong style={{ color: 'var(--brand-navy-950)' }}>Scope Management: </strong>
                  <span>{selectedModel.scope}</span>
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-primary, #001738)' }}>
                  <strong style={{ color: 'var(--brand-navy-950)' }}>Team Composition: </strong>
                  <span>{selectedModel.team}</span>
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-primary, #001738)' }}>
                  <strong style={{ color: 'var(--brand-navy-950)' }}>Commercial Model: </strong>
                  <span>{selectedModel.commercial}</span>
                </div>
              </div>
            </div>

            <div style={{
              backgroundColor: 'var(--bg-secondary, #f8fafc)',
              borderRadius: '12px',
              border: '1px solid var(--border-light, #e2e8f0)',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.5rem'
            }}>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted, #64748b)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                  Typical Engagement Scenario:
                </div>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: 0 }}>
                  {selectedModel.typical}
                </p>
              </div>

              <button
                onClick={() => onOpenConsultation(`${selectedModel.title} Discussion`)}
                className="btn btn-primary"
                style={{
                  width: '100%',
                  padding: '0.95rem',
                  fontWeight: 800,
                  backgroundColor: selectedModel.accentColor,
                  borderColor: selectedModel.accentColor
                }}
              >
                <span>Discuss {selectedModel.title}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 06. PROJECT VISIBILITY: CONTINUOUS CLIENT TRANSPARENCY PIPELINE           */}
      {/* ========================================================================= */}
      <section style={{ padding: 'clamp(4.5rem, 6vw, 6.5rem) 0', backgroundColor: '#ffffff', borderTop: '1px solid var(--border-light, #e2e8f0)', position: 'relative' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '800px', marginBottom: '3.5rem' }}>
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
              <Eye size={14} />
              <span>LIVE DELIVERY TELEMETRY</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.6rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.6rem 0', letterSpacing: '-0.02em' }}>
              You always know where the work stands
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              No surprises at release. Our 5-stage project transparency pipeline provides continuous live telemetry across backlog commits, staging sandboxes, bi-weekly video demos, and audited QA dashboards.
            </p>
          </div>

          {/* CONNECTED HORIZONTAL TRANSPARENCY PIPELINE */}
          <div style={{
            position: 'relative',
            backgroundColor: 'var(--bg-secondary, #f8fafc)',
            borderRadius: '20px',
            border: '1.5px solid var(--border-light, #e2e8f0)',
            padding: 'clamp(2rem, 3vw, 2.75rem)',
            boxShadow: '0 8px 32px rgba(0, 18, 56, 0.03)'
          }}>
            
            {/* Upper Telemetry Channel Badges */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '2.5rem',
              paddingBottom: '1.25rem',
              borderBottom: '1px solid var(--border-light, #e2e8f0)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--brand-primary, #3E8F2A)', display: 'inline-block' }} />
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)' }}>
                  ACTIVE COLLABORATION CHANNELS
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.82rem', color: 'var(--text-secondary, #334155)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Check size={14} color="var(--brand-primary, #3E8F2A)" /> Direct Practitioner Access
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Check size={14} color="var(--brand-primary, #3E8F2A)" /> Bi-Weekly Live Demos
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Check size={14} color="var(--brand-primary, #3E8F2A)" /> Continuous Git Commits
                </span>
              </div>
            </div>

            {/* 5 Interconnected Pipeline Stages */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '1.25rem',
              position: 'relative'
            }} className="visibility-sequence-grid">
              {[
                {
                  step: '01',
                  name: 'Plan',
                  tagline: 'Sprint Backlog',
                  mechanism: 'Shared Jira/Linear boards & milestone burndown roadmaps.',
                  tool: 'Milestone Scope Agreement',
                  accent: 'var(--brand-blue-600, #004593)'
                },
                {
                  step: '02',
                  name: 'Work',
                  tagline: 'Direct Engineering',
                  mechanism: 'Direct communication with assigned technical leads; zero account layers.',
                  tool: 'Live Git Repositories',
                  accent: 'var(--brand-cyan-500, #00b4b8)'
                },
                {
                  step: '03',
                  name: 'Review',
                  tagline: 'Bi-Weekly Demos',
                  mechanism: 'Recorded video walkthroughs & live testable staging sandboxes.',
                  tool: 'Staging Environment',
                  accent: 'var(--brand-primary, #3E8F2A)'
                },
                {
                  step: '04',
                  name: 'Validate',
                  tagline: 'Audited Quality',
                  mechanism: 'Automated test reports, WCAG 2.1 AA logs, and SCORM Cloud telemetry.',
                  tool: 'ISO 9001 QA Sign-Off',
                  accent: 'var(--brand-gold-500, #e5b315)'
                },
                {
                  step: '05',
                  name: 'Release',
                  tagline: 'Full Transfer',
                  mechanism: '100% source code, Figma design files, and deployment runbooks handover.',
                  tool: '100% Client IP Handover',
                  accent: 'var(--brand-blue-600, #004593)'
                }
              ].map((vItem, vIdx) => (
                <div
                  key={vIdx}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '14px',
                    padding: '1.75rem 1.25rem',
                    border: '1.5px solid var(--border-light, #e2e8f0)',
                    boxShadow: '0 4px 16px rgba(0, 18, 56, 0.03)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    position: 'relative',
                    transition: 'all 0.25s ease'
                  }}
                  className="transparency-pipeline-card"
                >
                  {/* Step Connector Pip */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                      <span style={{
                        fontSize: '0.72rem',
                        fontWeight: 900,
                        fontFamily: 'monospace',
                        color: vItem.accent,
                        backgroundColor: 'rgba(0, 18, 56, 0.04)',
                        padding: '3px 8px',
                        borderRadius: '6px'
                      }}>
                        STEP_{vItem.step}
                      </span>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: vItem.accent }} />
                    </div>

                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.2rem 0' }}>
                      {vItem.name}
                    </h3>
                    <div style={{ fontSize: '0.76rem', fontWeight: 700, color: vItem.accent, textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                      {vItem.tagline}
                    </div>

                    <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55, margin: 0 }}>
                      {vItem.mechanism}
                    </p>
                  </div>

                  {/* Channel Tag Badge */}
                  <div style={{
                    marginTop: '1.5rem',
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--border-light, #e2e8f0)',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    color: 'var(--brand-navy-950, #000c22)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem'
                  }}>
                    <CheckCircle2 size={13} color={vItem.accent} style={{ flexShrink: 0 }} />
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{vItem.tool}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 07. OWNERSHIP & HANDOVER (TRANSFER STAGE CLIMAX)                          */}
      {/* ========================================================================= */}
      <section 
        id="delivery-completion"
        style={{ 
          backgroundColor: 'var(--brand-navy-950, #000c22)', 
          color: '#ffffff', 
          padding: 'clamp(3.5rem, 6vw, 5.5rem) 0',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Subtle engineering blueprint matrix background */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(to right, rgba(0, 210, 212, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 210, 212, 0.03) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          pointerEvents: 'none'
        }} />

        {/* Ambient radial glow */}
        <div style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '350px',
          background: 'radial-gradient(circle, rgba(0, 69, 147, 0.25) 0%, rgba(62, 143, 42, 0.08) 50%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }} />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1, maxWidth: '1000px', margin: '0 auto', padding: '0 clamp(1rem, 3vw, 2rem)' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.35rem 0.9rem',
              borderRadius: '9999px',
              backgroundColor: 'rgba(0, 210, 212, 0.1)',
              border: '1px solid rgba(0, 210, 212, 0.3)',
              color: 'var(--brand-cyan-300, #00d2d4)',
              fontSize: '0.75rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '1rem'
            }}>
              <CheckCircle2 size={13} color="var(--brand-cyan-300, #00d2d4)" />
              <span>DELIVERY COMPLETION PRINCIPLE</span>
            </div>

            <h2 style={{ 
              fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', 
              color: '#ffffff', 
              fontWeight: 800, 
              margin: '0 0 1rem 0', 
              lineHeight: 1.2,
              letterSpacing: '-0.02em'
            }}>
              Delivery ends with ownership, not dependency.
            </h2>

            <p style={{ 
              fontSize: 'clamp(0.95rem, 1.4vw, 1.05rem)', 
              color: 'var(--text-inverse-muted, #94a3b8)', 
              lineHeight: 1.65, 
              margin: '0 auto', 
              maxWidth: '720px' 
            }}>
              Upon milestone acceptance, all custom source code, instructional blueprints, Figma UI design assets, and deployment runbooks are transferred 100% to your organization with zero vendor licensing lock-in.
            </p>
          </div>

          {/* Handover Asset Transfer Ledger Console */}
          <div 
            className="completion-ledger-console"
            style={{
              backgroundColor: 'rgba(0, 23, 56, 0.55)',
              borderRadius: '16px',
              border: '1.5px solid rgba(0, 210, 212, 0.25)',
              boxShadow: '0 20px 45px rgba(0, 8, 24, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
              padding: 'clamp(1.25rem, 2.5vw, 1.75rem)',
              marginBottom: '3rem',
              backdropFilter: 'blur(12px)'
            }}
          >
            {/* Top Console Status Bar */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              paddingBottom: '0.85rem',
              marginBottom: '1.25rem',
              flexWrap: 'wrap',
              gap: '0.75rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <span style={{ 
                  fontFamily: 'monospace', 
                  fontSize: '0.72rem', 
                  fontWeight: 800, 
                  color: 'var(--brand-cyan-300, #00d2d4)', 
                  backgroundColor: 'rgba(0, 210, 212, 0.12)', 
                  padding: '0.2rem 0.6rem', 
                  borderRadius: '4px',
                  border: '1px solid rgba(0, 210, 212, 0.25)' 
                }}>
                  PROTOCOL · ASSET_TRANSFER_100%
                </span>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#ffffff' }}>
                  Zero Vendor Lock-In Guarantee
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.75rem', color: 'var(--brand-cyan-300, #00d2d4)', fontWeight: 700 }}>
                <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: 'var(--brand-primary, #3E8F2A)', boxShadow: '0 0 6px var(--brand-primary, #3E8F2A)' }} />
                <span>UNRESTRICTED IP HANDOVER</span>
              </div>
            </div>

            {/* 4 Structured Handover Pillars */}
            <div 
              className="completion-pillars-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '1rem'
              }}
            >
              {/* Asset 01 */}
              <div className="completion-pillar-card" style={{ 
                backgroundColor: 'rgba(0, 15, 38, 0.7)', 
                borderRadius: '12px', 
                padding: '1.35rem 1.15rem', 
                border: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.25s ease',
                position: 'relative'
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                    <div style={{ 
                      display: 'inline-flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(62, 143, 42, 0.18)',
                      color: 'var(--brand-primary, #3E8F2A)',
                      border: '1px solid rgba(62, 143, 42, 0.3)'
                    }}>
                      <CheckCircle2 size={18} />
                    </div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'rgba(255, 255, 255, 0.4)', fontFamily: 'monospace' }}>
                      ASSET_01
                    </span>
                  </div>

                  <div style={{ fontWeight: 800, fontSize: '0.98rem', color: '#ffffff', marginBottom: '0.35rem' }}>
                    100% Source Code
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.45 }}>
                    Full Git repository transfer with complete commit history, modular branching, and build scripts.
                  </div>
                </div>

                <div style={{
                  marginTop: '1rem',
                  paddingTop: '0.65rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: 'var(--brand-primary, #3E8F2A)'
                }}>
                  <CheckCircle2 size={12} />
                  <span>Zero Runtime Fees</span>
                </div>
              </div>

              {/* Asset 02 */}
              <div className="completion-pillar-card" style={{ 
                backgroundColor: 'rgba(0, 15, 38, 0.7)', 
                borderRadius: '12px', 
                padding: '1.35rem 1.15rem', 
                border: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.25s ease',
                position: 'relative'
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                    <div style={{ 
                      display: 'inline-flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(0, 210, 212, 0.15)',
                      color: 'var(--brand-cyan-300, #00d2d4)',
                      border: '1px solid rgba(0, 210, 212, 0.3)'
                    }}>
                      <Sparkles size={18} />
                    </div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'rgba(255, 255, 255, 0.4)', fontFamily: 'monospace' }}>
                      ASSET_02
                    </span>
                  </div>

                  <div style={{ fontWeight: 800, fontSize: '0.98rem', color: '#ffffff', marginBottom: '0.35rem' }}>
                    Design & Media
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.45 }}>
                    Editable Figma component design systems, 3D models, SVG illustrations, and raw voice stems.
                  </div>
                </div>

                <div style={{
                  marginTop: '1rem',
                  paddingTop: '0.65rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: 'var(--brand-cyan-300, #00d2d4)'
                }}>
                  <CheckCircle2 size={12} />
                  <span>Full Master Files</span>
                </div>
              </div>

              {/* Asset 03 */}
              <div className="completion-pillar-card" style={{ 
                backgroundColor: 'rgba(0, 15, 38, 0.7)', 
                borderRadius: '12px', 
                padding: '1.35rem 1.15rem', 
                border: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.25s ease',
                position: 'relative'
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                    <div style={{ 
                      display: 'inline-flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(0, 69, 147, 0.25)',
                      color: 'var(--brand-blue-400, #38bdf8)',
                      border: '1px solid rgba(0, 69, 147, 0.4)'
                    }}>
                      <ShieldCheck size={18} />
                    </div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'rgba(255, 255, 255, 0.4)', fontFamily: 'monospace' }}>
                      ASSET_03
                    </span>
                  </div>

                  <div style={{ fontWeight: 800, fontSize: '0.98rem', color: '#ffffff', marginBottom: '0.35rem' }}>
                    Deployment Runbooks
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.45 }}>
                    Clear infrastructure documentation, CI/CD pipeline guides, environment variables, and security specs.
                  </div>
                </div>

                <div style={{
                  marginTop: '1rem',
                  paddingTop: '0.65rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: 'var(--brand-blue-400, #38bdf8)'
                }}>
                  <CheckCircle2 size={12} />
                  <span>CI/CD & Ops Guides</span>
                </div>
              </div>

              {/* Asset 04 */}
              <div className="completion-pillar-card" style={{ 
                backgroundColor: 'rgba(0, 15, 38, 0.7)', 
                borderRadius: '12px', 
                padding: '1.35rem 1.15rem', 
                border: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.25s ease',
                position: 'relative'
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                    <div style={{ 
                      display: 'inline-flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(255, 205, 38, 0.15)',
                      color: 'var(--brand-gold-400, #ffcd26)',
                      border: '1px solid rgba(255, 205, 38, 0.3)'
                    }}>
                      <Clock size={18} />
                    </div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'rgba(255, 255, 255, 0.4)', fontFamily: 'monospace' }}>
                      ASSET_04
                    </span>
                  </div>

                  <div style={{ fontWeight: 800, fontSize: '0.98rem', color: '#ffffff', marginBottom: '0.35rem' }}>
                    Knowledge Transfer
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.45 }}>
                    Dedicated live walkthrough sessions with your internal development, LMS, and operations teams.
                  </div>
                </div>

                <div style={{
                  marginTop: '1rem',
                  paddingTop: '0.65rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: 'var(--brand-gold-400, #ffcd26)'
                }}>
                  <CheckCircle2 size={12} />
                  <span>Team Onboarding</span>
                </div>
              </div>
            </div>
          </div>

          {/* Final Call to Action */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => onOpenConsultation('How We Work Engagement Consultation')}
              className="btn btn-primary"
              style={{ 
                padding: '0.9rem 2.25rem', 
                fontSize: '0.95rem', 
                fontWeight: 800, 
                backgroundColor: 'var(--brand-primary, #3E8F2A)', 
                borderColor: 'var(--brand-primary, #3E8F2A)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                cursor: 'pointer'
              }}
            >
              <span>Discuss Your Project</span>
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => onNavigate('/our-expertise')}
              style={{
                padding: '0.9rem 2rem',
                borderRadius: '6px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                color: '#ffffff',
                border: '1.5px solid rgba(255, 255, 255, 0.25)',
                fontSize: '0.92rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.12)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
              }}
            >
              Explore Our Capabilities
            </button>
          </div>
        </div>
      </section>

      {/* Responsive Grid Helpers */}
      <style>{`
        .operating-principle-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 28px rgba(0, 18, 56, 0.08) !important;
          border-color: rgba(0, 18, 56, 0.18) !important;
        }
        .governance-gate-row:hover {
          background-color: #f8fafc !important;
        }
        .transparency-pipeline-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 28px rgba(0, 18, 56, 0.08) !important;
          border-color: rgba(0, 18, 56, 0.2) !important;
        }
        .completion-pillar-card:hover {
          background-color: rgba(255, 255, 255, 0.08) !important;
          border-color: rgba(0, 210, 212, 0.4) !important;
          transform: translateY(-3px);
        }
        @media (max-width: 1024px) {
          .stage-selectors-grid { grid-template-columns: repeat(3, 1fr) !important; gap: 0.75rem !important; }
          .visibility-sequence-grid { grid-template-columns: repeat(3, 1fr) !important; }
          .governance-gate-row { grid-template-columns: 100px 1.2fr 1fr !important; gap: 1rem !important; }
          .completion-pillars-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 1rem !important; }
        }
        @media (max-width: 900px) {
          .stage-detail-panel-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .engagement-model-selector-grid { grid-template-columns: 1fr !important; }
          .model-detail-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .governance-gate-row { grid-template-columns: 1fr !important; gap: 0.85rem !important; padding: 1.25rem !important; }
        }
        @media (max-width: 640px) {
          .desktop-delivery-spine-wrapper { display: none !important; }
          .stage-selectors-grid { grid-template-columns: 1fr !important; }
          .visibility-sequence-grid { grid-template-columns: 1fr !important; }
          .completion-pillars-grid { grid-template-columns: 1fr !important; gap: 0.85rem !important; }
        }
      `}</style>
    </div>
  );
};

