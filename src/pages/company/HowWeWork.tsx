import React, { useState } from 'react';
import {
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
  Briefcase,
  Zap,
  Sliders,
  GitBranch,
  Workflow,
  Target
} from 'lucide-react';
import { Telemetry } from '../../services/telemetry';
import { CompanyHero } from '../../components/ui/CompanyHero';
import { HexaLearnDeliveryLifecycleGraphic } from '../../components/ui/HexaLearnDeliveryLifecycleGraphic';
import { useBusinessFact } from '../../services/businessFacts';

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
    tagline: 'Scope & alignment',
    summary: 'Establishing business objectives, technical constraints, learner personas, and concrete success metrics.',
    whatHappens: [
      'Conduct systematic requirements assessment and strategic stakeholder interviews.',
      'Audit existing digital learning assets, tech stacks, and platform dependencies.',
      'Define project constraints, delivery milestones, and formal acceptance criteria.'
    ],
    clientInvolvement: 'Participate in kickoff scoping workshops, grant access to Subject Matter Experts (SMEs), and sign off on initial delivery milestones.',
    outputs: ['Scope Definition Document (SDD)', 'Stakeholder alignment matrix', 'Initial delivery roadmap'],
    color: '#004593',
    accent: 'rgba(0, 69, 147, 0.12)',
    icon: Search
  },
  {
    id: 'architect',
    number: '02',
    phase: 'Architect',
    tagline: 'Solution & delivery design',
    summary: 'Translating strategic requirements into practical curriculum blueprints, UI/UX prototypes, and cloud architectures.',
    whatHappens: [
      'Design modular software schemas, database entities, and API integration specifications.',
      'Develop interactive Figma UI/UX prototypes, design systems, and pedagogical wireframes.',
      'Formulate ISO 9001 quality gating standards and testing matrix protocols.'
    ],
    clientInvolvement: 'Weekly architecture review sessions, interactive prototype walkthroughs, and approval of technical blueprints before production begins.',
    outputs: ['Architecture Design Document (ADD)', 'Interactive Figma prototypes', 'Instructional storyboards'],
    color: '#00d2d4',
    accent: 'rgba(0, 210, 212, 0.12)',
    icon: Compass
  },
  {
    id: 'build',
    number: '03',
    phase: 'Build',
    tagline: 'Synchronized execution',
    summary: 'Dedicated specialist teams engineer software code, courseware modules, and interactive media in structured bi-weekly sprints.',
    whatHappens: [
      'Instructional designers, full-stack engineers, and 3D multimedia artists develop production-ready modules.',
      'Continuous automated unit testing, code reviews, and live staging sandbox deployments.',
      'Transparent sprint burndown reporting with direct access to lead practitioners.'
    ],
    clientInvolvement: 'Attend bi-weekly sprint demo reviews, evaluate working components in staging sandboxes, and provide fast iterative feedback.',
    outputs: ['Bi-weekly working sprint releases', 'Live staging sandbox access', 'Sprint progress dashboards'],
    color: '#3E8F2A',
    accent: 'rgba(62, 143, 42, 0.12)',
    icon: Users
  },
  {
    id: 'validate',
    number: '04',
    phase: 'Validate',
    tagline: 'Quality & acceptance',
    summary: 'Rigorous multi-tier verification across WCAG, ADA, and 508 compliance, SCORM & xAPI conformance, and security benchmarks.',
    whatHappens: [
      'Cross-browser, multi-device, and low-bandwidth accessibility matrix testing.',
      'SCORM Cloud & xAPI conformance audits and LMS integration verification.',
      'Enterprise security vulnerability scanning and structured User Acceptance Testing (UAT).'
    ],
    clientInvolvement: 'Final User Acceptance Testing (UAT) reviews, defect triage sessions, and formal verification sign-off.',
    outputs: ['Zero-defect audit certificate', 'WCAG, ADA, and 508 compliance VPAT', 'LMS conformance verification'],
    color: '#0284c7',
    accent: 'rgba(2, 132, 199, 0.12)',
    icon: Award
  },
  {
    id: 'transfer',
    number: '05',
    phase: 'Deliver',
    tagline: 'Launch & ownership',
    summary: 'Production deployment to your environment with 100% full source code transfer, design assets, and zero vendor lock-in.',
    whatHappens: [
      'Managed cloud deployment to client AWS/Azure/GCP infrastructure.',
      'Complete intellectual property and source code handover with operational documentation.',
      'Knowledge transfer workshops for internal teams and optional post-launch warranty support.'
    ],
    clientInvolvement: 'Final production acceptance, IP receipt confirmation, and team knowledge handover workshops.',
    outputs: ['100% client source code & asset transfer', 'Operational deployment runbooks', 'Knowledge handover sessions'],
    color: '#e5b315',
    accent: 'rgba(229, 179, 21, 0.12)',
    icon: CheckCircle2
  }
];

interface OperatingPillar {
  number: string;
  title: string;
  description: string;
  assurance: string;
  color: string;
  glowColor: string;
  icon: React.ComponentType<{ size?: number; color?: string; style?: React.CSSProperties }>;
}

const OPERATING_PILLARS: OperatingPillar[] = [
  {
    number: '01',
    title: 'Disciplined scoping',
    description: 'Every project deliverable, technical constraint, and delivery milestone is formally specified, documented, and mutually validated before development commences.',
    assurance: 'Scope & constraint validation',
    color: '#004593',
    glowColor: 'rgba(0, 69, 147, 0.08)',
    icon: Target
  },
  {
    number: '02',
    title: 'Dedicated specialists',
    description: 'Instructional architects, software engineers, 3D artists, and QA leads work directly with your team, ensuring immediate practitioner access, and domain precision.',
    assurance: 'Direct practitioner access',
    color: '#008f91',
    glowColor: 'rgba(0, 180, 184, 0.08)',
    icon: Users
  },
  {
    number: '03',
    title: 'Continuous transparency',
    description: 'Live staging sandboxes, bi-weekly sprint demos, and burndown dashboards provide real-time visibility into working software and courseware progress.',
    assurance: 'Live staging & sprint demos',
    color: '#3E8F2A',
    glowColor: 'rgba(62, 143, 42, 0.08)',
    icon: Eye
  },
  {
    number: '04',
    title: 'Audited quality assurance',
    description: 'Rigorous verification is executed at every milestone, ensuring WCAG, ADA, and 508 compliance, SCORM conformance, and ISO 9001 governance prior to deployment.',
    assurance: 'WCAG, ADA, and 508 compliance',
    color: '#d97706',
    glowColor: 'rgba(217, 119, 6, 0.08)',
    icon: Award
  }
];

const GOVERNANCE_CHECKPOINTS = [
  {
    id: 'gate-1',
    gateNum: '01',
    name: 'Scope checkpoint',
    timing: 'Between Discover & Architect',
    question: 'Are business outcomes, timelines, and deliverables fully aligned?',
    deliverable: 'Scope agreement & delivery plan'
  },
  {
    id: 'gate-2',
    gateNum: '02',
    name: 'Design checkpoint',
    timing: 'Between Architect & Build',
    question: 'Is the architectural and instructional solution validated before coding?',
    deliverable: 'Approved ADD & UI wireframes'
  },
  {
    id: 'gate-3',
    gateNum: '03',
    name: 'Quality checkpoint',
    timing: 'Between Build & Validate',
    question: 'Does the release meet 100% WCAG, ADA, and 508 compliance, SCORM, and security criteria?',
    deliverable: 'Audited QA test suite'
  },
  {
    id: 'gate-4',
    gateNum: '04',
    name: 'Acceptance checkpoint',
    timing: 'Between Validate & Deliver',
    question: 'Is the deliverable verified and ready for client production ownership?',
    deliverable: 'Final IP & code transfer'
  }
];

const ENGAGEMENT_MODELS = [
  {
    id: 'fixed-price',
    label: 'Model 01',
    code: 'MOD_FP_01',
    title: 'Fixed-price model',
    shortName: 'Fixed-price',
    spectrumStage: 'Deterministic scope',
    tagline: 'Predefined scope, cost, and timeline with structured plan execution',
    howItWorks: 'A predefined scope, cost, and timeline are agreed upon before project initiation. Execution follows a structured plan with minimal deviation.',
    bestFor: 'Clearly defined, self-contained projects with stable requirements, and minimal expected changes.',
    clientAdvantages: 'High budget predictability, clear timelines, and reduced management overhead.',
    deliveryApproach: 'A structured workflow is followed with defined roles across planning, execution, and quality assurance to ensure timely delivery.',
    accentColor: '#004593',
    lightAccent: 'rgba(0, 69, 147, 0.08)',
    borderAccent: 'rgba(0, 69, 147, 0.25)',
    icon: ShieldCheck,
    scopeFlexibility: 'Structured scope baseline',
    budgetPredictability: '100% fixed guarantee',
    governanceType: 'Milestone intercept gates',
    billingCycle: 'Milestone deliverable based',
    spectrumPosition: '12.5%',
    metrics: [
      { label: 'Budget predictability', score: '100%', tag: 'Locked', percent: 100 },
      { label: 'Scope certainty', score: 'High', tag: 'Defined', percent: 95 },
      { label: 'Management overhead', score: 'Low', tag: 'Turnkey', percent: 25 },
      { label: 'Speed to kickoff', score: 'Planned', tag: 'Scoped', percent: 70 }
    ]
  },
  {
    id: 'time-and-materials',
    label: 'Model 02',
    code: 'MOD_TM_02',
    title: 'Time & Materials (T&M) model',
    shortName: 'Time & materials',
    spectrumStage: 'Iterative agility',
    tagline: 'Iterative progression with dynamic resource and scope allocation',
    howItWorks: 'Billing is based on the actual time and resources utilized. Work progresses iteratively, allowing flexibility in scope and priorities.',
    bestFor: 'Projects with evolving requirements, complex problem-solving needs, or undefined scope at the outset.',
    clientAdvantages: 'Maximum flexibility to adapt scope, priorities, and resource allocation as needs change.',
    deliveryApproach: 'Resources are dynamically allocated based on project needs, enabling continuous alignment with business priorities.',
    accentColor: '#00989c',
    lightAccent: 'rgba(0, 152, 156, 0.08)',
    borderAccent: 'rgba(0, 152, 156, 0.25)',
    icon: Compass,
    scopeFlexibility: 'Dynamic sprint backlog',
    budgetPredictability: 'Transparent timesheet audits',
    governanceType: 'Continuous telemetry & sprint QA',
    billingCycle: 'Bi-weekly invoicing',
    spectrumPosition: '37.5%',
    metrics: [
      { label: 'Scope adaptability', score: 'Maximum', tag: 'Fluid', percent: 98 },
      { label: 'Speed to kickoff', score: 'Immediate', tag: 'Fast', percent: 95 },
      { label: 'Resource agility', score: 'On-demand', tag: 'Scalable', percent: 90 },
      { label: 'Budget predictability', score: 'Tracked', tag: 'Audited', percent: 75 }
    ]
  },
  {
    id: 'dedicated-team',
    label: 'Model 03',
    code: 'MOD_DT_03',
    title: 'Dedicated team model',
    shortName: 'Dedicated team',
    spectrumStage: 'Domain mastery',
    tagline: 'Long-term dedicated specialists operating as an extension of your team',
    howItWorks: 'A dedicated team is assigned to the client on a long-term basis, operating as an extension of the client’s internal team.',
    bestFor: 'Organizations with a continuous and predictable workload requiring consistent delivery and domain alignment.',
    clientAdvantages: 'Strong alignment with business goals, better process control, and deep understanding of internal standards.',
    deliveryApproach: 'A fully aligned team structure with dedicated management ensures seamless coordination and consistent output.',
    accentColor: '#3E8F2A',
    lightAccent: 'rgba(62, 143, 42, 0.08)',
    borderAccent: 'rgba(62, 143, 42, 0.25)',
    icon: Users,
    isFeatured: true,
    scopeFlexibility: 'Integrated product roadmap',
    budgetPredictability: 'Predictable monthly rate',
    governanceType: 'Dedicated delivery lead oversight',
    billingCycle: 'Monthly dedicated FTE retainer',
    spectrumPosition: '62.5%',
    metrics: [
      { label: 'Domain immersion', score: '100%', tag: 'Dedicated', percent: 100 },
      { label: 'Team continuity', score: 'Highest', tag: 'Aligned', percent: 98 },
      { label: 'Cost efficiency', score: 'Optimal FTE', tag: 'Direct', percent: 92 },
      { label: 'Knowledge retention', score: 'Maximum', tag: 'Protected', percent: 100 }
    ]
  },
  {
    id: 'blended-model',
    label: 'Model 04',
    code: 'MOD_BL_04',
    title: 'Blended model',
    shortName: 'Blended model',
    spectrumStage: 'Elastic scaling',
    tagline: 'Hybrid core team combined with flexible on-demand scale',
    howItWorks: 'A hybrid approach combining a core dedicated team with flexible resources that can scale up or down as needed.',
    bestFor: 'Organizations with variable workloads, seasonal demands, or a mix of predictable and ad-hoc requirements.',
    clientAdvantages: 'Cost optimization through flexible scaling while maintaining continuity with a core team.',
    deliveryApproach: 'A stable core team is supplemented with on-demand resources to balance efficiency, scalability, and responsiveness.',
    accentColor: '#d97706',
    lightAccent: 'rgba(217, 119, 6, 0.08)',
    borderAccent: 'rgba(217, 119, 6, 0.25)',
    icon: Layers,
    scopeFlexibility: 'Hybrid core + burst scaling',
    budgetPredictability: 'Core base + elastic surge',
    governanceType: 'Joint core pod oversight',
    billingCycle: 'Blended monthly ledger',
    spectrumPosition: '87.5%',
    metrics: [
      { label: 'Elastic surge capability', score: 'Dynamic', tag: 'Elastic', percent: 95 },
      { label: 'Core retention', score: 'Guaranteed', tag: 'Continuous', percent: 90 },
      { label: 'Budget optimization', score: 'High value', tag: 'Balanced', percent: 94 },
      { label: 'Risk distribution', score: 'Shared', tag: 'Optimized', percent: 88 }
    ]
  }
];

export const HowWeWorkPage: React.FC<HowWeWorkPageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso9001Label = iso9001Fact.display || 'ISO 9001:2015';
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);
  const [activeModelId, setActiveModelId] = useState<string>('dedicated-team');
  const [activeDeliveryStage, setActiveDeliveryStage] = useState<number>(0);

  React.useEffect(() => {
    window.scrollTo(0, 0);
    Telemetry.trackPageView('/company/how-we-work');
  }, []);

  // Auto-run Delivery Lifecycle Phases (Matching Expertise.tsx)
  React.useEffect(() => {
    const deliveryTimer = setInterval(() => {
      setActiveDeliveryStage((prev) => (prev + 1) % 6);
    }, 3500);
    return () => clearInterval(deliveryTimer);
  }, []);

  const activeStage = DELIVERY_STAGES[activeStageIndex];
  const selectedModel = ENGAGEMENT_MODELS.find(m => m.id === activeModelId) || ENGAGEMENT_MODELS[1];

  return (
    <div className="how-we-work-page-wrapper" style={{ backgroundColor: '#ffffff', color: 'var(--text-primary, #001738)' }}>

      {/* ========================================================================= */}
      {/* 01. HERO: ENTERPRISE DELIVERY LIFECYCLE & SPINE PREVIEW                   */}
      {/* ========================================================================= */}
      <CompanyHero
        variant="authority"
        motif="flow"
        breadcrumbs={[
          { label: 'Home', route: '/' },
          { label: 'Company', route: '/about-hexalearn' },
          { label: 'How we work' }
        ]}
        headline={
          <>
            A structured path from requirements to{' '}
            <span style={{
              background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Delivered outcomes
            </span>
          </>
        }
        description={
          <>
            At HexaLearn, enterprise delivery is engineered as a transparent, milestone-driven partnership with zero guesswork. We combine rigorous architectural scoping with rapid bi-weekly agile sprints, continuous quality validation, and direct collaboration with senior practitioners. Every engagement concludes with 100% client IP ownership, verified deployments, and complete long-term operational independence.
          </>
        }
        primaryAction={{
          label: 'Discuss your project',
          onClick: () => onOpenConsultation('How we work consultation'),
          icon: <ArrowRight size={16} />
        }}
        secondaryAction={{
          label: 'Global client reach',
          onClick: () => onNavigate('/global-reach')
        }}
        onNavigate={onNavigate}
        sideContent={
          <HexaLearnDeliveryLifecycleGraphic
            onSelectStage={(idx) => setActiveStageIndex(idx)}
            selectedStageIndex={activeStageIndex}
          />
        }
      />

      {/* ========================================================================= */}
      {/* 02. SECTION: WHAT CLIENTS CAN EXPECT (CONNECTED PRINCIPLE BRIDGE)         */}
      {/* ========================================================================= */}
      <section style={{ padding: '5rem 0', backgroundColor: '#ffffff', position: 'relative' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '820px', margin: '0 auto 3.5rem auto', textAlign: 'center' }}>
            <div className="badge-pill" style={{ margin: '0 auto 1.25rem auto' }}>
              <Workflow size={14} color="var(--brand-primary)" />
              <span>Operating principles · How we execute</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 1.25rem 0', letterSpacing: '-0.025em', lineHeight: 1.2 }}>
              Four core pillars behind every HexaLearn delivery
            </h2>
            <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              How we structure disciplined engineering, direct practitioner collaboration, and verified quality gates to guarantee predictable enterprise outcomes.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem'
          }} className="operating-principles-grid">
            {OPERATING_PILLARS.map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={pillar.number}
                  className="operating-principle-card"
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
                  {/* Subtle Top Accent Indicator Gradient */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '3.5px',
                      background: `linear-gradient(90deg, ${pillar.color} 0%, ${pillar.color}66 75%, transparent 100%)`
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
                      background: `radial-gradient(circle at top right, ${pillar.glowColor} 0%, transparent 70%)`,
                      pointerEvents: 'none'
                    }}
                  />

                  {/* Header Row: Icon Badge + Step Indicator Pill */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.4rem' }}>
                    <div
                      className="principle-icon-badge"
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '12px',
                        backgroundColor: `${pillar.color}10`,
                        color: pillar.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: `1.5px solid ${pillar.color}25`,
                        boxShadow: `0 4px 12px ${pillar.color}12`,
                        transition: 'transform 0.25s ease'
                      }}
                    >
                      <IconComp size={22} />
                    </div>

                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        fontFamily: 'var(--font-sans)',
                        letterSpacing: '0.06em',
                        color: pillar.color,
                        backgroundColor: `${pillar.color}0d`,
                        border: `1px solid ${pillar.color}25`,
                        padding: '0.24rem 0.65rem',
                        borderRadius: '20px'
                      }}
                    >
                      PILLAR {pillar.number}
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
                      lineHeight: 1.3
                    }}
                  >
                    {pillar.title}
                  </h3>

                  {/* Card Description */}
                  <p
                    style={{
                      fontSize: '0.91rem',
                      color: 'var(--text-secondary, #475569)',
                      lineHeight: 1.65,
                      margin: '0 0 1.5rem 0',
                      flex: 1
                    }}
                  >
                    {pillar.description}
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
                      color: '#1e293b'
                    }}
                  >
                    <div
                      style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        backgroundColor: `${pillar.color}14`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      <CheckCircle2 size={12} color={pillar.color} />
                    </div>
                    <span>{pillar.assurance}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 03. CENTERPIECE: FIVE-STAGE INTERACTIVE DELIVERY ARCHITECTURE CANVAS     */}
      {/* ========================================================================= */}
      <section style={{
        padding: '5rem 0',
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
          <div style={{ maxWidth: '820px', margin: '0 auto 3.5rem auto', textAlign: 'center' }}>
            <div className="badge-pill dark" style={{ margin: '0 auto 1.25rem auto' }}>
              <ShieldCheck size={14} color="var(--brand-cyan-300)" />
              <span>Governed lifecycle · End-to-end delivery</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', color: '#ffffff', fontWeight: 800, margin: '0 0 1.25rem 0', letterSpacing: '-0.025em', lineHeight: 1.2 }}>
              A structured five stage path from requirement to delivery and ownership
            </h2>
            <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0 }}>
              Select each milestone along the architectural conduit to inspect what HexaLearn executes, how your team collaborates, and what tangible assets are delivered.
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
                viewBox="0 0 1100 185"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
                aria-label="HexaLearn five stage governed architectural delivery conduit"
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
                <line x1="50" y1="46" x2="1050" y2="46" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1.5" strokeDasharray="6 6" />
                <line x1="50" y1="125" x2="1050" y2="125" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1.5" strokeDasharray="6 6" />

                {/* 2. Stepped Structural Track */}
                <path
                  d="M 60 85 L 200 85 L 230 46 L 340 46 L 430 46 L 470 125 L 580 125 L 670 125 L 710 46 L 820 46 L 900 46 L 940 85 L 1040 85"
                  stroke="rgba(255, 255, 255, 0.15)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* 3. Active Stepped Conduit Progress Trajectory */}
                <path
                  d="M 60 85 L 200 85 L 230 46 L 340 46 L 430 46 L 470 125 L 580 125 L 670 125 L 710 46 L 820 46 L 900 46 L 940 85 L 1040 85"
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
                  { x: 215, label: 'GATE 01', text: 'Scope alignment' },
                  { x: 450, label: 'GATE 02', text: 'Design approval' },
                  { x: 690, label: 'GATE 03', text: 'Quality validation' },
                  { x: 920, label: 'GATE 04', text: 'Acceptance & IP' }
                ].map((gate, gIdx) => {
                  const isPassed = activeStageIndex > gIdx;
                  return (<g key={gIdx} opacity={isPassed ? 1 : 0.4} style={{ outline: 'none' }}>
                    <line x1={gate.x} y1="14" x2={gate.x} y2="156" stroke={isPassed ? '#49A429' : 'rgba(255, 255, 255, 0.3)'} strokeWidth="1.5" strokeDasharray="3 3" />
                    <polygon
                      points={`${gate.x},85 ${gate.x + 5},90 ${gate.x},95 ${gate.x - 5},90`}
                      fill={isPassed ? '#49A429' : 'rgba(0, 18, 46, 0.9)'}
                      stroke={isPassed ? '#49A429' : 'rgba(255, 255, 255, 0.4)'}
                      strokeWidth="1.5"
                    />
                    <rect x={gate.x - 28} y="6" width="56" height="17" rx="3" fill={isPassed ? 'rgba(73, 164, 41, 0.25)' : 'rgba(0, 18, 46, 0.85)'} stroke={isPassed ? '#49A429' : 'rgba(255, 255, 255, 0.2)'} strokeWidth="1" />
                    <text x={gate.x} y="18" textAnchor="middle" fill={isPassed ? '#49A429' : '#94a3b8'} fontSize="8" fontWeight="800" fontFamily="var(--font-sans, 'Inter', sans-serif)" letterSpacing="0.04em">
                      {gate.label}
                    </text>
                  </g>
                  );
                })}

                {/* 5. Five Architectural Station Portals */}
                {[
                  { cx: 80, cy: 85, idx: 0, tag: 'Discover', labelY: 48 },
                  { cx: 310, cy: 46, idx: 1, tag: 'Architect', labelY: 14 },
                  { cx: 550, cy: 125, idx: 2, tag: 'Build', labelY: 172 },
                  { cx: 790, cy: 46, idx: 3, tag: 'Validate', labelY: 14 },
                  { cx: 1010, cy: 85, idx: 4, tag: 'Deliver', labelY: 48 }
                ].map((node) => {
                  const isSelected = node.idx === activeStageIndex;
                  const isPassed = node.idx <= activeStageIndex;
                  const stageData = DELIVERY_STAGES[node.idx];

                  return (
                    <g
                      key={node.idx}
                      onClick={() => setActiveStageIndex(node.idx)}
                      style={{ cursor: 'pointer', outline: 'none' }}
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
                        fontFamily="var(--font-sans, 'Inter', sans-serif)"
                      >
                        0{node.idx + 1}
                      </text>

                      {/* Phase Label */}
                      <text
                        x={node.cx}
                        y={node.labelY}
                        textAnchor="middle"
                        fill={isSelected ? '#00d2d4' : (isPassed ? '#ffffff' : '#64748b')}
                        fontSize="10.5"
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
                <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#00d2d4', textTransform: 'uppercase', marginBottom: '0.65rem', letterSpacing: '0.04em' }}>What HexaLearn delivers:</h4>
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
                <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#00d2d4', textTransform: 'uppercase', marginBottom: '0.45rem', letterSpacing: '0.04em' }}>Collaborative client touchpoints:</h4>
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
                  VERIFIED OUTPUTS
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
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 04. GOVERNANCE & AUDIT GATES (INTERCONNECTED QUALITY INTERCEPT TRACK)     */}
      {/* ========================================================================= */}
      <section style={{ padding: '5rem 0', backgroundColor: '#ffffff', position: 'relative' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '820px', margin: '0 auto 3.5rem auto', textAlign: 'center' }}>
            <div className="badge-pill" style={{ margin: '0 auto 1.25rem auto' }}>
              <ShieldCheck size={14} color="var(--brand-primary)" />
              <span>Quality intercept gates · Disciplined review</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 1.25rem 0', letterSpacing: '-0.025em', lineHeight: 1.2 }}>
              Four disciplined review gates across the delivery lifecycle
            </h2>
            <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              Delivery is a continuous, governed progression. Four deliberate review gates enforce {iso9001Label} standards to ensure zero phase transitions proceed without verified stakeholder acceptance.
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
                  {iso9001Label} AUDITED REVIEW PROTOCOL
                </span>
              </div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted, #64748b)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                CONTINUOUS GATED VALIDATION
              </span>
            </div>

            {/* 2. Four Connected Checkpoint Rows */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {GOVERNANCE_CHECKPOINTS.map((gate, gIdx) => (
                <div
                  key={gate.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '125px 1.4fr 1.1fr 1fr',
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
                  <div>
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0.42rem 0.85rem',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(0, 69, 147, 0.08)',
                      color: 'var(--brand-blue-600, #004593)',
                      fontWeight: 800,
                      fontSize: '0.78rem',
                      fontFamily: 'var(--font-sans)',
                      letterSpacing: '0.06em',
                      border: '1px solid rgba(0, 69, 147, 0.16)',
                      whiteSpace: 'nowrap'
                    }}>
                      GATE {gate.gateNum}
                    </div>
                  </div>

                  {/* Gate Name & Question */}
                  <div>
                    <h3 style={{ fontSize: '1.12rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.25rem 0' }}>
                      {gate.name}
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', margin: 0, fontStyle: 'italic' }}>
                      "{gate.question}"
                    </p>
                  </div>

                  {/* Timing & Position */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--brand-cyan-500, #00b4b8)' }} />
                    <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary, #334155)', fontWeight: 600 }}>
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
                    <CheckCircle2 size={16} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: '0.68rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', textTransform: 'uppercase' }}>Gate deliverable</div>
                      <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--brand-navy-950, #000c22)' }}>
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
              padding: '1.15rem 2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              fontSize: '0.84rem',
              color: 'var(--text-secondary, #334155)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldCheck size={16} color="var(--brand-primary, #3E8F2A)" />
                <span>Zero phase transitions proceed without verified gate deliverable acceptance.</span>
              </div>
              <span style={{ fontWeight: 800, color: 'var(--brand-navy-950, #000c22)' }}>
                100% Traceability
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 05. SECTION: COMMERCIAL ENGAGEMENT MODELS (COMPACT VECTOR RAIL DESIGN)     */}
      {/* ========================================================================= */}
      <section style={{
        padding: '5rem 0',
        backgroundColor: 'var(--bg-secondary, #f8fafc)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle hairline background grid */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(0, 18, 56, 0.025) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 18, 56, 0.025) 1px, transparent 1px)
          `,
          backgroundSize: '36px 36px',
          pointerEvents: 'none'
        }} />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          {/* Compact Centered Header */}
          <div style={{ maxWidth: '820px', margin: '0 auto 2.25rem auto', textAlign: 'center' }}>
            <div className="badge-pill" style={{ margin: '0 auto 0.75rem auto' }}>
              <Briefcase size={13} color="var(--brand-primary)" />
              <span>Engagement models · Commercial flexibility</span>
            </div>
            <h2 style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              color: 'var(--brand-navy-950, #000c22)',
              fontWeight: 800,
              margin: '0 0 1.25rem 0',
              letterSpacing: '-0.025em',
              lineHeight: 1.2
            }}>
              Transparent commercial models tailored to your requirements
            </h2>
            <p style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: 'var(--text-secondary, #334155)',
              lineHeight: 1.65,
              margin: 0
            }}>
              Select an engagement model to inspect operational workflows, governance checkpoints, and commercial structures.
            </p>
          </div>

          {/* ======================================================================= */}
          {/* UNIFIED COMPACT VECTOR RAIL CONSOLE (FULL-WIDTH, ZERO-JERK)             */}
          {/* ======================================================================= */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            border: '1.5px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 12px 32px rgba(0, 18, 56, 0.04)',
            overflow: 'hidden'
          }}>

            {/* TOP: Sleek Vector Line Rail Selector */}
            <div style={{
              backgroundColor: 'var(--bg-secondary, #f8fafc)',
              borderBottom: '1.5px solid var(--border-light, #e2e8f0)',
              padding: '0.6rem 0.85rem 0 0.85rem',
              position: 'relative'
            }}>
              {/* Connected Background Track Line */}
              <div style={{
                position: 'absolute',
                bottom: '0',
                left: '0',
                right: '0',
                height: '2px',
                backgroundColor: '#e2e8f0',
                zIndex: 0
              }}>
                {/* Active Indicator Segment */}
                <div style={{
                  position: 'absolute',
                  left: selectedModel.spectrumPosition,
                  transform: 'translateX(-50%)',
                  width: '25%',
                  height: '2px',
                  backgroundColor: selectedModel.accentColor,
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
                }} />
              </div>

              {/* 4 Interactive Model Tabs along the Rail */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '0.5rem',
                position: 'relative',
                zIndex: 1
              }} className="compact-rail-tabs">
                {ENGAGEMENT_MODELS.map((model) => {
                  const isSelected = model.id === activeModelId;

                  return (
                    <button
                      key={model.id}
                      onClick={() => setActiveModelId(model.id)}
                      style={{
                        backgroundColor: isSelected ? '#ffffff' : 'transparent',
                        border: '1.5px solid',
                        borderColor: isSelected ? 'var(--border-light, #e2e8f0)' : 'transparent',
                        borderBottomColor: isSelected ? '#ffffff' : 'transparent',
                        borderRadius: '10px 10px 0 0',
                        padding: '0.65rem 0.75rem',
                        height: '56px',
                        boxSizing: 'border-box',
                        textAlign: 'center',
                        cursor: 'pointer',
                        transition: 'background-color 0.15s ease',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.25rem',
                        position: 'relative',
                        marginBottom: '-1.5px'
                      }}
                    >
                      {/* Active Indicator Node Dot */}
                      <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        color: isSelected ? model.accentColor : 'var(--text-muted, #64748b)',
                        lineHeight: 1
                      }}>
                        <span style={{
                          width: '7px',
                          height: '7px',
                          borderRadius: '50%',
                          backgroundColor: isSelected ? model.accentColor : '#cbd5e1',
                          boxShadow: isSelected ? `0 0 6px ${model.accentColor}` : 'none',
                          transition: 'all 0.2s ease',
                          flexShrink: 0
                        }} />
                        <span>{model.label}</span>
                      </div>

                      <div style={{
                        fontSize: '0.88rem',
                        fontWeight: 800,
                        color: isSelected ? 'var(--brand-navy-950, #000c22)' : 'var(--text-secondary, #334155)',
                        lineHeight: 1.2,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        maxWidth: '100%'
                      }}>
                        {model.shortName}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* MAIN: Compact Multi-Pane Model HUD (Fixed Height, No Layout Shift) */}
            <div style={{
              padding: 'clamp(1.35rem, 2.5vw, 1.85rem)',
              display: 'grid',
              gridTemplateColumns: '1.25fr 1fr 230px',
              gap: '1.75rem',
              alignItems: 'stretch',
              minHeight: '210px',
              boxSizing: 'border-box'
            }} className="compact-model-hud-grid">

              {/* Pane 1: Identity & Methodology */}
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                    <span style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      fontFamily: 'var(--font-sans)',
                      letterSpacing: '0.06em',
                      color: selectedModel.accentColor,
                      backgroundColor: selectedModel.lightAccent,
                      padding: '0.15rem 0.5rem',
                      borderRadius: '4px',
                      border: `1px solid ${selectedModel.borderAccent}`
                    }}>
                      {selectedModel.code}
                    </span>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted, #64748b)' }}>
                      {selectedModel.spectrumStage}
                    </span>
                  </div>

                  <h3 style={{
                    fontSize: '1.22rem',
                    fontWeight: 800,
                    color: 'var(--brand-navy-950, #000c22)',
                    margin: '0 0 0.35rem 0',
                    lineHeight: 1.3
                  }}>
                    {selectedModel.title}
                  </h3>

                  <p style={{
                    fontSize: '0.86rem',
                    color: 'var(--text-secondary, #334155)',
                    lineHeight: 1.55,
                    margin: 0,
                    minHeight: '52px'
                  }}>
                    {selectedModel.howItWorks}
                  </p>
                </div>

                {/* Inline Spec Badges */}
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.85rem' }}>
                  <span style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    color: 'var(--brand-navy-950, #000c22)',
                    backgroundColor: 'var(--bg-secondary, #f8fafc)',
                    padding: '0.25rem 0.6rem',
                    borderRadius: '6px',
                    border: '1px solid var(--border-light, #e2e8f0)'
                  }}>
                    Gate: <strong style={{ color: selectedModel.accentColor }}>{selectedModel.governanceType}</strong>
                  </span>
                  <span style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    color: 'var(--brand-navy-950, #000c22)',
                    backgroundColor: 'var(--bg-secondary, #f8fafc)',
                    padding: '0.25rem 0.6rem',
                    borderRadius: '6px',
                    border: '1px solid var(--border-light, #e2e8f0)'
                  }}>
                    Billing: <strong style={{ color: selectedModel.accentColor }}>{selectedModel.billingCycle}</strong>
                  </span>
                </div>
              </div>

              {/* Pane 2: Best For & Client Advantages */}
              <div style={{
                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                borderRadius: '12px',
                border: '1px solid var(--border-light, #e2e8f0)',
                padding: '1rem 1.15rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.65rem'
              }}>
                <div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--text-muted, #64748b)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                    Ideal application:
                  </div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--brand-navy-950, #000c22)', lineHeight: 1.45, minHeight: '36px' }}>
                    {selectedModel.bestFor}
                  </div>
                </div>

                <div style={{ borderTop: '1px solid var(--border-light, #e2e8f0)', paddingTop: '0.55rem' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 800, color: selectedModel.accentColor, textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                    Key advantage:
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.45, display: 'flex', alignItems: 'flex-start', gap: '0.35rem', minHeight: '36px' }}>
                    <CheckCircle2 size={13} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{selectedModel.clientAdvantages}</span>
                  </div>
                </div>
              </div>

              {/* Pane 3: Action Button & Guarantee */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                justifyContent: 'center',
                alignItems: 'stretch'
              }}>
                <button
                  onClick={() => onOpenConsultation(`${selectedModel.title} Consultation`)}
                  className="btn btn-primary"
                  style={{
                    padding: '0.85rem 1.25rem',
                    fontSize: '15.2px',
                    fontWeight: 700,
                    backgroundColor: selectedModel.accentColor,
                    borderColor: selectedModel.accentColor,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.45rem',
                    cursor: 'pointer',
                    borderRadius: 'var(--radius-full, 9999px)',
                    width: '100%',
                    boxShadow: `0 4px 12px ${selectedModel.lightAccent}`
                  }}
                >
                  <span>Discuss {selectedModel.shortName.toLowerCase()}</span>
                  {/* <ArrowRight size={15} /> */}
                </button>

                <div style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  color: 'var(--text-muted, #64748b)',
                  textAlign: 'center',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.35rem'
                }}>
                  <ShieldCheck size={13} color="var(--brand-primary, #3E8F2A)" />
                  <span>100% client IP ownership</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 06. PROJECT VISIBILITY: CONTINUOUS CLIENT TRANSPARENCY PIPELINE           */}
      {/* ========================================================================= */}


      {/* ========================================================================= */}
      {/* 07. OWNERSHIP & HANDOVER (TRANSFER STAGE CLIMAX)                          */}
      {/* ========================================================================= */}
      <section
        id="delivery-completion"
        style={{
          backgroundColor: 'var(--brand-navy-950, #000c22)',
          color: '#ffffff',
          padding: '5rem 0',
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
          width: '500px',
          height: '260px',
          background: 'radial-gradient(circle, rgba(0, 69, 147, 0.22) 0%, rgba(62, 143, 42, 0.06) 50%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none'
        }} />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1, maxWidth: '1000px', margin: '0 auto', padding: '0 clamp(1rem, 3vw, 2rem)' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div className="badge-pill dark" style={{ margin: '0 auto 0.75rem' }}>
              <CheckCircle2 size={14} color="var(--brand-cyan-300)" />
              <span>Delivery completion · 100% client IP ownership</span>
            </div>

            <h2 style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              color: '#ffffff',
              fontWeight: 800,
              margin: '0 0 1.25rem 0',
              lineHeight: 1.2,
              letterSpacing: '-0.025em'
            }}>
              Delivery ends with complete client ownership, not dependency
            </h2>

            <p style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: 'var(--text-inverse-muted, #94a3b8)',
              lineHeight: 1.65,
              margin: '0 auto',
              maxWidth: '720px'
            }}>
              Upon milestone acceptance, HexaLearn transfers 100% of custom source code, instructional blueprints, Figma UI design assets, and deployment runbooks to your organization with zero vendor licensing lock-in.
            </p>
          </div>

          {/* Final Call to Action */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
            <button
              onClick={() => onOpenConsultation('How We Work Engagement Consultation')}
              className="btn btn-primary"
              style={{
                padding: '0.85rem 1.85rem',
                fontSize: '15.2px',
                fontWeight: 700,
                backgroundColor: 'var(--brand-primary, #3E8F2A)',
                borderColor: 'var(--brand-primary, #3E8F2A)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                cursor: 'pointer'
              }}
            >
              <span>Discuss your project</span>
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => onNavigate('/our-expertise')}
              className="btn btn-secondary"
              style={{
                padding: '0.85rem 1.65rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                color: '#ffffff',
                border: '1.5px solid rgba(255, 255, 255, 0.25)',
                fontSize: '15.2px',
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
              <span>Explore our capabilities</span>
            </button>
          </div>
        </div>
      </section>

      {/* Responsive Grid Helpers */}
      <style>{`
        .operating-principle-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 36px -4px rgba(0, 18, 56, 0.1) !important;
          border-color: rgba(0, 18, 56, 0.16) !important;
        }
        .operating-principle-card:hover .principle-icon-badge {
          transform: scale(1.06);
        }
        .desktop-delivery-spine-wrapper svg g:focus,
        .desktop-delivery-spine-wrapper svg g:focus-visible {
          outline: none !important;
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
          .governance-gate-row { grid-template-columns: 110px 1.2fr 1fr !important; gap: 1rem !important; }
          .completion-pillars-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 1rem !important; }
          .compact-model-hud-grid { grid-template-columns: 1.2fr 1fr !important; }
          .compact-model-hud-grid > div:last-child { grid-column: 1 / -1; flex-direction: row !important; }
          .compact-model-hud-grid > div:last-child > button { width: auto !important; min-width: 220px; }
        }
        @media (max-width: 900px) {
          .stage-detail-panel-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .governance-gate-row { grid-template-columns: 1fr !important; gap: 0.85rem !important; padding: 1.25rem !important; }
        }
        @media (max-width: 640px) {
          .desktop-delivery-spine-wrapper { display: none !important; }
          .stage-selectors-grid { grid-template-columns: 1fr !important; }
          .visibility-sequence-grid { grid-template-columns: 1fr !important; }
          .completion-pillars-grid { grid-template-columns: 1fr !important; gap: 0.85rem !important; }
          .compact-rail-tabs { grid-template-columns: repeat(2, 1fr) !important; gap: 0.35rem !important; }
          .compact-model-hud-grid { grid-template-columns: 1fr !important; gap: 1.25rem !important; }
          .compact-model-hud-grid > div:last-child { flex-direction: column !important; }
          .compact-model-hud-grid > div:last-child > button { width: 100% !important; }
        }
      `}</style>
    </div>
  );
};

