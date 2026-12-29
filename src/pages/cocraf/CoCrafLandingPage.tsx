import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Bot,
  CheckCircle2,
  FileCode2,
  Film,
  Globe,
  GripVertical,
  HelpCircle,
  Layers,
  Monitor,
  Palette,
  PenLine,
  Play,
  Plus,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Type,
  UploadCloud,
  Users,
  X,
  Zap,
} from 'lucide-react';
import './cocraf.css';

interface LessonItem {
  id: string;
  num: string;
  title: string;
  duration: string;
  blocksCount: number;
  tag: string;
  heading: string;
  body: string;
  mediaTitle: string;
  mediaDesc: string;
  quizQuestion: string;
  quizOptions: { label: string; correct: boolean }[];
}

const DEMO_LESSONS: LessonItem[] = [
  {
    id: 'lesson-1',
    num: '01',
    title: 'Phishing Red Flags',
    duration: '4 min read',
    blocksCount: 5,
    tag: 'Interactive Scenario',
    heading: 'Spot suspicious sender clues in 10 seconds',
    body: 'Learners inspect a realistic executive email, highlight urgency cues, and unlock instant coaching tips with zero code.',
    mediaTitle: 'Branching Email Simulation',
    mediaDesc: 'Interactive decision block · Auto-responsive',
    quizQuestion: 'Which clue signals a likely phishing email first?',
    quizOptions: [
      { label: 'Mismatched reply-to domain asking for urgency', correct: true },
      { label: 'Standard company footer disclaimer', correct: false },
    ],
  },
  {
    id: 'lesson-2',
    num: '02',
    title: 'Zero-Trust Passwords',
    duration: '3 min read',
    blocksCount: 4,
    tag: 'Modular Card Block',
    heading: 'Build passphrases teams actually remember',
    body: 'Combine visual comparison cards, expandable accordion tips, and micro-assessments in one fluid block sequence.',
    mediaTitle: 'Visual Strength Meter Block',
    mediaDesc: 'Gamified widget · WCAG 2.1 AA ready',
    quizQuestion: 'What makes a corporate passphrase strongest?',
    quizOptions: [
      { label: 'Length + randomness with MFA enabled', correct: true },
      { label: 'Reusing one complex password across apps', correct: false },
    ],
  },
  {
    id: 'lesson-3',
    num: '03',
    title: 'Incident Response Drill',
    duration: '5 min drill',
    blocksCount: 6,
    tag: 'Guided Walkthrough',
    heading: 'Escalate threats in the right 3-step sequence',
    body: 'Drag-and-drop process steps guide employees from detection to IT handoff, tracked cleanly via xAPI statements.',
    mediaTitle: '3-Step Action Timeline',
    mediaDesc: 'SCORM 2004 & xAPI event tracking',
    quizQuestion: 'What is the very first step after clicking a bad link?',
    quizOptions: [
      { label: 'Disconnect from network & alert Security', correct: true },
      { label: 'Wait to see if anything unusual happens', correct: false },
    ],
  },
];

interface LifecycleStage {
  id: string;
  num: string;
  label: string;
  desc: string;
  xPct: number;
  yPct: number;
  accentBg: string;
  accentColor: string;
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
}

const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    id: 'design',
    num: '01',
    label: 'Design',
    desc: 'Start fast with smart templates, custom themes, and modular layouts.',
    xPct: 50,
    yPct: 12,
    accentBg: '#e0f2fe',
    accentColor: '#0284c7',
    Icon: PenLine,
  },
  {
    id: 'build',
    num: '02',
    label: 'Build',
    desc: 'Add interactive quizzes, scenarios, and media with zero coding.',
    xPct: 83,
    yPct: 31,
    accentBg: '#ebfbeb',
    accentColor: '#3E8F2A',
    Icon: Blocks,
  },
  {
    id: 'collaborate',
    num: '03',
    label: 'Collaborate',
    desc: 'Gather SME comments, approvals, and track every revision easily.',
    xPct: 83,
    yPct: 69,
    accentBg: '#e0e7ff',
    accentColor: '#4f46e5',
    Icon: Users,
  },
  {
    id: 'localize',
    num: '04',
    label: 'Localize',
    desc: 'Adapt courses into multiple languages from a single master project.',
    xPct: 50,
    yPct: 88,
    accentBg: '#ecfeff',
    accentColor: '#0891b2',
    Icon: Globe,
  },
  {
    id: 'deploy',
    num: '05',
    label: 'Deploy',
    desc: 'Export SCORM 2004, xAPI, or responsive web packages in one click.',
    xPct: 17,
    yPct: 69,
    accentBg: '#fef3c7',
    accentColor: '#b45309',
    Icon: UploadCloud,
  },
  {
    id: 'optimize',
    num: '06',
    label: 'Optimize',
    desc: 'Track completions and learner scores to refine future modules.',
    xPct: 17,
    yPct: 31,
    accentBg: '#ebfbeb',
    accentColor: '#3E8F2A',
    Icon: TrendingUp,
  },
];

const HERO_HIGHLIGHT_STRIP = [
  {
    id: 'no-code',
    title: 'No-Code Authoring',
    subtitle: 'Create without coding',
    Icon: Zap,
  },
  {
    id: 'interactive',
    title: 'Interactive Learning',
    subtitle: 'Engage your learners',
    Icon: Play,
  },
  {
    id: 'standards',
    title: 'SCORM & xAPI',
    subtitle: 'Learning standards ready',
    Icon: ShieldCheck,
  },
  {
    id: 'collaboration',
    title: 'Team Collaboration',
    subtitle: 'Work together easily',
    Icon: Users,
  },
] as const;

const STUDIO_FLOW_STEPS = [
  { id: 'simple-ui', label: 'Simple UI', subtitle: 'Author with drag-and-drop ease.', Icon: Blocks, iconBg: '#ebfbeb', iconColor: '#3E8F2A' },
  { id: 'cloud-sync', label: 'Cloud Sync', subtitle: 'Update live & distribute fast.', Icon: RefreshCw, iconBg: '#e0f2fe', iconColor: '#0284c7' },
  { id: 'ai-assisted', label: 'AI Assisted', subtitle: 'Generate & refine lesson copy.', Icon: Bot, iconBg: '#f3e8ff', iconColor: '#7c3aed' },
  { id: 'global-ready', label: 'Global Ready', subtitle: 'Multi-language auto-translation.', Icon: Globe, iconBg: '#ccfbf1', iconColor: '#0d9488' },
  { id: 'brand-themes', label: 'Brand Themes', subtitle: 'Preset or custom visual styles.', Icon: Palette, iconBg: '#fef3c7', iconColor: '#d97706' },
  { id: 'any-device', label: 'Any Device', subtitle: 'Responsive on every screen.', Icon: Smartphone, iconBg: '#e0e7ff', iconColor: '#4338ca' },
  { id: 'lms-ready', label: 'LMS Ready', subtitle: 'Export SCORM and xAPI courses.', Icon: UploadCloud, iconBg: '#dcfce7', iconColor: '#15803d' },
] as const;

const STUDIO_HIGHLIGHT_PILLS = [
  { id: 'no-code', label: 'No Coding Required', Icon: FileCode2 },
  { id: 'modular', label: 'Modular Block Editor', Icon: Blocks },
  { id: 'scorm', label: 'SCORM & xAPI Ready', Icon: ShieldCheck },
] as const;

const STUDIO_BENTO_METRICS = [
  {
    id: 'export',
    title: 'SCORM 2004 & xAPI',
    sub: '1-click LMS export',
    iconBg: '#ebfbeb',
    iconColor: '#3E8F2A',
    Icon: UploadCloud,
    hasSparkline: false,
  },
  {
    id: 'completion',
    title: '94% Completion',
    sub: 'Avg. learner engagement',
    iconBg: '#ebfbeb',
    iconColor: '#3E8F2A',
    Icon: CheckCircle2,
    hasSparkline: true,
  },
  {
    id: 'blocks',
    title: '40+ Smart Blocks',
    sub: 'Quizzes, scenarios & video',
    iconBg: '#eef4ff',
    iconColor: '#001738',
    Icon: Layers,
    hasSparkline: false,
  },
  {
    id: 'wcag',
    title: 'WCAG 2.1 AA Ready',
    sub: 'Accessibility checked',
    iconBg: '#fff8db',
    iconColor: '#b45309',
    Icon: ShieldCheck,
    hasSparkline: false,
  },
] as const;

export const CoCrafLandingPage: React.FC = () => {
  const [activeLessonId, setActiveLessonId] = useState<string>(DEMO_LESSONS[0].id);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [selectedOption, setSelectedOption] = useState<Record<string, number>>({});
  const [activeStageId, setActiveStageId] = useState<string>('design');
  const [shotLoaded, setShotLoaded] = useState<boolean>(true);
  const [modalMode, setModalMode] = useState<'early-access' | 'demo' | null>(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeLesson = DEMO_LESSONS.find((l) => l.id === activeLessonId) || DEMO_LESSONS[0];
  const progressPct = activeLesson.id === 'lesson-1' ? 38 : activeLesson.id === 'lesson-2' ? 68 : 94;
  const chosenIdx = selectedOption[activeLesson.id];

  const handleEarlyAccessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  const closeModal = () => {
    setModalMode(null);
    setSubmitted(false);
  };

  const scrollToComingSoon = () => {
    document
      .getElementById('cocraf-coming-soon')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="cocraf-root">
      <div className="cocraf-grid-bg" aria-hidden="true" />

      {/* Top Section: Dark Navy Learning Content Management Control Banner */}
      <section className="cocraf-control-section" aria-label="Learning Content Management">
        <div className="cocraf-control-inner">
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '7px 16px 7px 8px',
                borderRadius: '999px',
                background: 'linear-gradient(135deg, rgba(73, 164, 41, 0.28) 0%, rgba(103, 200, 74, 0.14) 100%)',
                border: '1.5px solid rgba(103, 200, 74, 0.7)',
                boxShadow: '0 0 24px -4px rgba(103, 200, 74, 0.45)',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: '#ecfccb',
                marginBottom: '22px',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 11px',
                  borderRadius: '999px',
                  background: 'linear-gradient(135deg, #3E8F2A 0%, #67C84A 100%)',
                  color: '#052e16',
                  fontSize: '0.7rem',
                  fontWeight: 900,
                  letterSpacing: '0.08em',
                }}
              >
                <span className="cocraf-pulse-dot" style={{ background: '#052e16' }} />
                Coming Soon
              </span>
              <span>CoCraf Platform</span>
            </div>
            <h1 className="cocraf-control-heading">
              Create stunning eLearning,
              <span>easier than ever.</span>
            </h1>
            <p className="cocraf-control-copy">
              CoCraf empowers L&amp;D teams and subject-matter experts to design
              interactive, mobile-ready eLearning courses in minutes — with zero
              coding required.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
              <button
                type="button"
                className="cocraf-control-btn"
                onClick={() => setModalMode('early-access')}
              >
                Join Early Access
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className="cocraf-btn-secondary cocraf-btn-secondary-dark"
                style={{ padding: '13px 22px', borderRadius: '999px', fontSize: '0.9rem' }}
                onClick={scrollToComingSoon}
              >
                <span className="cocraf-pulse-dot" style={{ background: '#67C84A' }} />
                Coming Soon
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

          {/* High-Quality Custom CoCraf Hero Visual */}
          <div className="cocraf-hero-img-wrap">
            <img
              src="/images/CoCraf/cocraf-hero-illustration.png"
              alt="CoCraf interactive eLearning hero illustration"
              className="cocraf-hero-img"
            />
          </div>
        </div>
      </section>

      {/* Section 1b: 4-Highlight Feature Bar + Horizontal 6-Step Course Creation Flow */}
      <section className="cocraf-studio-band" aria-label="CoCraf authoring workflow overview">
        <div className="cocraf-strip-bar">
          <div className="cocraf-strip-inner">
            {HERO_HIGHLIGHT_STRIP.map(({ id, title, subtitle, Icon }) => (
              <div key={id} className="cocraf-strip-item">
                <span className="cocraf-strip-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={2.2} />
                </span>
                <div>
                  <h3 className="cocraf-strip-title">{title}</h3>
                  <p className="cocraf-strip-sub">{subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="cocraf-flowband-inner">
          <span className="cocraf-flowband-pill">What Makes CoCraf Different</span>
          <h2 className="cocraf-flowband-heading">
            Simple authoring. Built for learning teams.
          </h2>
          <p className="cocraf-flowband-desc">
            CoCraf is an effortless cloud authoring studio packed with the advanced
            tools learning designers love — collaborate live, update modules quickly,
            and distribute training instantly.
          </p>
          <p className="cocraf-flowband-desc is-secondary">
            Using modern web standards, generative AI, custom brand themes, and global
            auto-translation, CoCraf lets you create once and deliver responsive courses
            across desktop, tablet, and mobile screens.
          </p>

          <div className="cocraf-flowband-steps" role="list">
            {STUDIO_FLOW_STEPS.map(({ id, label, subtitle, Icon, iconBg, iconColor }, index) => {
              const stepStyle = {
                '--step-delay': `${index * 1.1}s`,
                '--step-bg': iconBg,
                '--step-color': iconColor,
              } as React.CSSProperties;
              return (
                <React.Fragment key={id}>
                  <div className="cocraf-flowband-step" role="listitem" style={stepStyle}>
                    <span className="cocraf-flowband-circle" aria-hidden="true">
                      <Icon size={25} strokeWidth={1.9} color={iconColor} />
                    </span>
                    <span className="cocraf-flowband-label">{label}</span>
                    <span className="cocraf-flowband-sub">{subtitle}</span>
                  </div>
                  {index < STUDIO_FLOW_STEPS.length - 1 && (
                    <span className="cocraf-flowband-arrow" aria-hidden="true" style={stepStyle}>
                      <span className="cocraf-flowband-track">
                        <span className="cocraf-flowband-dot" />
                      </span>
                      <ArrowRight size={14} strokeWidth={2.1} className="cocraf-flowband-arrowhead" />
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: The CoCraf Ecosystem (Orbit Core + Floating Capability Cards) */}
      <section className="cocraf-ecosystem" aria-label="CoCraf learning ecosystem">
        <div className="eco-container">
          <div className="eco-content">
            <div className="eco-label">
              <span aria-hidden="true" />
              THE COCRAF ECOSYSTEM
            </div>

            <h2>
              One authoring studio,{' '}
              <strong>every learning outcome.</strong>
            </h2>

            <p>
              Bring your entire course creation journey together. Design interactive
              lessons, create assessments, collaborate with your team and deliver
              engaging learning experiences through one powerful studio.
            </p>

            <button
              type="button"
              className="cocraf-control-btn"
              onClick={() => setModalMode('early-access')}
            >
              Explore Early Access
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="eco-visual">
            <svg
              className="eco-schematic-svg"
              viewBox="0 0 680 430"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="CoCraf Authoring Studio radial hub connected to Course Design, Smart Blocks, Assessments, Collaboration, SCORM / xAPI, and LMS Delivery"
            >
              <defs>
                <filter id="eco-neon-cyan" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                <filter id="eco-neon-green" x="-35%" y="-35%" width="170%" height="170%">
                  <feGaussianBlur stdDeviation="4.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                <filter id="eco-card-shadow" x="-15%" y="-15%" width="130%" height="135%">
                  <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#000714" floodOpacity="0.82" />
                </filter>

                <radialGradient id="eco-ambient-glow" cx="50%" cy="50%" r="45%">
                  <stop offset="0%" stopColor="#67C84A" stopOpacity="0.16" />
                  <stop offset="45%" stopColor="#00D2D4" stopOpacity="0.10" />
                  <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
                </radialGradient>

                <linearGradient id="eco-hub-bg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#021E42" />
                  <stop offset="100%" stopColor="#000B1E" />
                </linearGradient>

                <linearGradient id="eco-node-bg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#011A3E" />
                  <stop offset="100%" stopColor="#000B1C" />
                </linearGradient>

                <linearGradient id="eco-green-badge" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#3E8F2A" />
                  <stop offset="100%" stopColor="#67C84A" />
                </linearGradient>

                <pattern id="eco-blueprint-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                  <path d="M 28,0 L 0,0 0,28" fill="none" stroke="rgba(0, 210, 212, 0.05)" strokeWidth="0.8" />
                </pattern>
              </defs>

              {/* Subtle Blueprint Grid & Center Radial Glow */}
              <rect width="680" height="430" rx="20" fill="url(#eco-blueprint-grid)" />
              <circle cx="340" cy="215" r="220" fill="url(#eco-ambient-glow)" />

              {/* Concentric Orbit Rings around Center Hub */}
              <g className="eco-halo-orbit" opacity="0.45">
                <circle cx="340" cy="215" r="136" fill="none" stroke="#00D2D4" strokeWidth="1.1" strokeDasharray="6 8" />
                <circle cx="204" cy="215" r="3.2" fill="#67C84A" />
                <circle cx="476" cy="215" r="3.2" fill="#00D2D4" />
              </g>
              <circle cx="340" cy="215" r="102" fill="none" stroke="rgba(103, 200, 74, 0.24)" strokeWidth="1" />

              {/* 45-degree PCB Circuit Traces (Left Authoring -> Center -> Right Delivery) */}
              <g strokeLinecap="round" strokeLinejoin="round">
                {/* 1. Course Design (Top-Left) */}
                <path d="M 140,82 L 210,82 L 270,142" stroke="rgba(0, 210, 212, 0.28)" strokeWidth="1.7" />
                <path d="M 140,82 L 210,82 L 270,142" stroke="#00D2D4" strokeWidth="1.7" className="eco-circuit-trace" />
                <circle cx="140" cy="82" r="3" fill="#67C84A" filter="url(#eco-neon-green)" className="eco-beacon" />

                {/* 2. Smart Blocks (Mid-Left) */}
                <path d="M 110,215 L 252,215" stroke="rgba(103, 200, 74, 0.34)" strokeWidth="1.9" />
                <path d="M 110,215 L 252,215" stroke="#67C84A" strokeWidth="2" className="eco-circuit-trace" />
                <circle cx="110" cy="215" r="3.4" fill="#67C84A" filter="url(#eco-neon-green)" className="eco-beacon" />

                {/* 3. Assessments (Bot-Left) */}
                <path d="M 140,348 L 210,348 L 270,288" stroke="rgba(0, 210, 212, 0.28)" strokeWidth="1.7" />
                <path d="M 140,348 L 210,348 L 270,288" stroke="#00D2D4" strokeWidth="1.7" className="eco-circuit-trace" />
                <circle cx="140" cy="348" r="3" fill="#67C84A" filter="url(#eco-neon-green)" className="eco-beacon" />

                {/* 4. Collaboration (Top-Right) */}
                <path d="M 410,142 L 470,82 L 540,82" stroke="rgba(0, 210, 212, 0.28)" strokeWidth="1.7" />
                <path d="M 410,142 L 470,82 L 540,82" stroke="#00D2D4" strokeWidth="1.7" className="eco-circuit-trace" />
                <circle cx="540" cy="82" r="3" fill="#67C84A" filter="url(#eco-neon-green)" className="eco-beacon" />

                {/* 5. SCORM / xAPI (Mid-Right) */}
                <path d="M 428,215 L 570,215" stroke="rgba(103, 200, 74, 0.34)" strokeWidth="1.9" />
                <path d="M 428,215 L 570,215" stroke="#67C84A" strokeWidth="2" className="eco-circuit-trace" />
                <circle cx="570" cy="215" r="3.4" fill="#67C84A" filter="url(#eco-neon-green)" className="eco-beacon" />

                {/* 6. LMS Delivery (Bot-Right) */}
                <path d="M 410,288 L 470,348 L 540,348" stroke="rgba(0, 210, 212, 0.28)" strokeWidth="1.7" />
                <path d="M 410,288 L 470,348 L 540,348" stroke="#00D2D4" strokeWidth="1.7" className="eco-circuit-trace" />
                <circle cx="540" cy="348" r="3" fill="#67C84A" filter="url(#eco-neon-green)" className="eco-beacon" />
              </g>

              {/* Center CoCraf Authoring Studio Computer Workstation */}
              <g className="eco-core-float" filter="url(#eco-card-shadow)">
                {/* Monitor / Laptop Screen Frame */}
                <rect
                  x="244"
                  y="142"
                  width="192"
                  height="126"
                  rx="12"
                  fill="url(#eco-hub-bg)"
                  stroke="#67C84A"
                  strokeWidth="2"
                  filter="url(#eco-neon-green)"
                />
                {/* Top Bezel Dots */}
                <circle cx="258" cy="153" r="2.1" fill="#EF4444" opacity="0.9" />
                <circle cx="265" cy="153" r="2.1" fill="#F59E0B" opacity="0.9" />
                <circle cx="272" cy="153" r="2.1" fill="#10B981" opacity="0.9" />

                {/* Inner Display Screen */}
                <rect
                  x="253"
                  y="162"
                  width="174"
                  height="97"
                  rx="6"
                  fill="#00091A"
                  stroke="rgba(0, 210, 212, 0.42)"
                  strokeWidth="1"
                />

                {/* Brand C Mark + Title inside Screen */}
                <rect x="264" y="172" width="34" height="34" rx="9" fill="url(#eco-green-badge)" filter="url(#eco-neon-green)" />
                <text x="281" y="196" fill="#FFFFFF" fontSize="19" fontWeight="800" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle">
                  C
                </text>
                <text x="306" y="186" fill="#FFFFFF" fontSize="13.5" fontWeight="800" fontFamily="Inter, system-ui, sans-serif" letterSpacing="0.03em">
                  CoCraf
                </text>
                <text x="306" y="199" fill="#98e882" fontSize="7" fontWeight="700" fontFamily="Inter, system-ui, sans-serif" letterSpacing="0.14em">
                  AUTHORING STUDIO
                </text>

                {/* Mini Interactive Block & Progress inside Screen */}
                <rect x="264" y="214" width="72" height="34" rx="4.5" fill="rgba(0, 210, 212, 0.08)" stroke="rgba(0, 210, 212, 0.34)" strokeWidth="1" />
                <polygon points="296,223 296,234 306,228.5" fill="#67C84A" />
                <line x1="272" y1="241" x2="328" y2="241" stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeLinecap="round" />
                <line x1="272" y1="241" x2="308" y2="241" stroke="#00D2D4" strokeWidth="2" strokeLinecap="round" />

                <rect x="344" y="214" width="72" height="34" rx="4.5" fill="rgba(2, 30, 66, 0.55)" stroke="rgba(103, 200, 74, 0.30)" strokeWidth="1" />
                <path d="M 352,225 L 354.5,227.5 L 359,222.5" stroke="#67C84A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="364" y1="225" x2="408" y2="225" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
                <path d="M 352,237 L 354.5,239.5 L 359,234.5" stroke="#67C84A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="364" y1="237" x2="400" y2="237" stroke="#00D2D4" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />

                {/* Computer / Laptop Base */}
                <path
                  d="M 226,268 L 454,268 L 464,280 C 465,282 463,284 460,284 L 220,284 C 217,284 215,282 216,280 Z"
                  fill="url(#eco-hub-bg)"
                  stroke="#00D2D4"
                  strokeWidth="1.5"
                />
                <rect x="315" y="272" width="50" height="3.5" rx="1.75" fill="rgba(0, 210, 212, 0.45)" />
              </g>

              {/* ── LEFT ARC: AUTHORING INPUT NODES ── */}
              {/* 1. COURSE DESIGN */}
              <g transform="translate(105, 82)" filter="url(#eco-card-shadow)">
                <rect x="-27" y="-27" width="54" height="54" rx="15" fill="url(#eco-node-bg)" stroke="#00D2D4" strokeWidth="1.7" filter="url(#eco-neon-cyan)" />
                <rect x="-21" y="-21" width="42" height="42" rx="11" fill="none" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="1" />
                <rect x="-10" y="-10" width="20" height="20" rx="3" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
                <line x1="-10" y1="-3" x2="10" y2="-3" stroke="#00D2D4" strokeWidth="1.5" />
                <line x1="-3" y1="-3" x2="-3" y2="10" stroke="#67C84A" strokeWidth="1.5" />
                <text x="0" y="43" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" letterSpacing="0.04em">COURSE DESIGN</text>
                <text x="0" y="56" fill="#94a3b8" fontSize="7.8" fontWeight="600" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle">Structure modules</text>
              </g>

              {/* 2. SMART BLOCKS */}
              <g transform="translate(75, 215)" filter="url(#eco-card-shadow)">
                <rect x="-27" y="-27" width="54" height="54" rx="15" fill="url(#eco-node-bg)" stroke="#67C84A" strokeWidth="1.9" filter="url(#eco-neon-green)" />
                <rect x="-21" y="-21" width="42" height="42" rx="11" fill="none" stroke="rgba(103, 200, 74, 0.30)" strokeWidth="1" />
                <rect x="-11" y="-10" width="9" height="9" rx="2" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
                <rect x="2" y="-10" width="9" height="9" rx="2" fill="none" stroke="#67C84A" strokeWidth="1.8" />
                <rect x="-11" y="2" width="22" height="8" rx="2" fill="none" stroke="#00D2D4" strokeWidth="1.8" />
                <text x="0" y="43" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" letterSpacing="0.04em">SMART BLOCKS</text>
                <text x="0" y="56" fill="#98e882" fontSize="7.8" fontWeight="600" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle">Interactive lessons</text>
              </g>

              {/* 3. ASSESSMENTS */}
              <g transform="translate(105, 348)" filter="url(#eco-card-shadow)">
                <rect x="-27" y="-27" width="54" height="54" rx="15" fill="url(#eco-node-bg)" stroke="#00D2D4" strokeWidth="1.7" filter="url(#eco-neon-cyan)" />
                <rect x="-21" y="-21" width="42" height="42" rx="11" fill="none" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="1" />
                <rect x="-10" y="-11" width="20" height="22" rx="3" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
                <path d="M -5,-2 L -2,1 L 4,-5" fill="none" stroke="#67C84A" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="-5" y1="6" x2="5" y2="6" stroke="#00D2D4" strokeWidth="1.8" strokeLinecap="round" />
                <text x="0" y="43" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" letterSpacing="0.04em">ASSESSMENTS</text>
                <text x="0" y="56" fill="#94a3b8" fontSize="7.8" fontWeight="600" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle">Measure mastery</text>
              </g>

              {/* ── RIGHT ARC: COLLABORATE & DELIVER NODES ── */}
              {/* 4. COLLABORATION */}
              <g transform="translate(575, 82)" filter="url(#eco-card-shadow)">
                <rect x="-27" y="-27" width="54" height="54" rx="15" fill="url(#eco-node-bg)" stroke="#00D2D4" strokeWidth="1.7" filter="url(#eco-neon-cyan)" />
                <rect x="-21" y="-21" width="42" height="42" rx="11" fill="none" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="1" />
                <circle cx="-4" cy="-5" r="4" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
                <path d="M -11,8 C -11,3 -8,1 -4,1 C 0,1 3,3 3,8" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="6" cy="-4" r="3" fill="none" stroke="#67C84A" strokeWidth="1.6" />
                <path d="M 5,2 C 9,2 11,4 11,8" fill="none" stroke="#67C84A" strokeWidth="1.6" strokeLinecap="round" />
                <text x="0" y="43" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" letterSpacing="0.04em">COLLABORATION</text>
                <text x="0" y="56" fill="#94a3b8" fontSize="7.8" fontWeight="600" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle">Co-author live</text>
              </g>

              {/* 5. SCORM / xAPI */}
              <g transform="translate(605, 215)" filter="url(#eco-card-shadow)">
                <rect x="-27" y="-27" width="54" height="54" rx="15" fill="url(#eco-node-bg)" stroke="#67C84A" strokeWidth="1.9" filter="url(#eco-neon-green)" />
                <rect x="-21" y="-21" width="42" height="42" rx="11" fill="none" stroke="rgba(103, 200, 74, 0.30)" strokeWidth="1" />
                <path d="M -8,6 C -11,6 -13,4 -13,1 C -13,-2 -10,-4 -7,-4 C -6,-8 -2,-10 2,-9 C 6,-8 8,-5 8,-2 C 11,-2 13,0 13,3 C 13,5 11,6 8,6 Z" fill="none" stroke="#FFFFFF" strokeWidth="1.7" strokeLinejoin="round" />
                <path d="M 0,10 L 0,-1 M -3.5,2.5 L 0,-1 L 3.5,2.5" fill="none" stroke="#67C84A" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                <text x="0" y="43" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" letterSpacing="0.04em">SCORM / xAPI</text>
                <text x="0" y="56" fill="#98e882" fontSize="7.8" fontWeight="600" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle">1-click export</text>
              </g>

              {/* 6. LMS DELIVERY */}
              <g transform="translate(575, 348)" filter="url(#eco-card-shadow)">
                <rect x="-27" y="-27" width="54" height="54" rx="15" fill="url(#eco-node-bg)" stroke="#00D2D4" strokeWidth="1.7" filter="url(#eco-neon-cyan)" />
                <rect x="-21" y="-21" width="42" height="42" rx="11" fill="none" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="1" />
                <path d="M -8,8 L 8,-8 M 1,-8 L 8,-8 L 8,-1" fill="none" stroke="#67C84A" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="-11" y="-11" width="22" height="22" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.85" />
                <text x="0" y="43" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" letterSpacing="0.04em">LMS DELIVERY</text>
                <text x="0" y="56" fill="#94a3b8" fontSize="7.8" fontWeight="600" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle">Any device</text>
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* Section 3: CoCraf Real Software Screenshot Showcase (Left copy + Right image frame) */}
      <section className="cocraf-shot-section" aria-label="CoCraf software interface preview">
        <div className="cocraf-shot-inner">
          <div>
            <div className="cocraf-lc-eyebrow">Inside CoCraf</div>
            <h2 className="cocraf-lc-heading">
              See the studio, <strong>built for speed.</strong>
            </h2>
            <p className="cocraf-lc-sub" style={{ marginBottom: '22px' }}>
              A clean, distraction-free authoring workspace designed so anyone on
              your team can create polished courses without technical training.
            </p>
            <ul className="cocraf-shot-list">
              <li>
                <CheckCircle2 size={18} color="#49A429" />
                Drag-and-drop modular lesson blocks
              </li>
              <li>
                <CheckCircle2 size={18} color="#49A429" />
                Instant desktop &amp; mobile responsive preview
              </li>
              <li>
                <CheckCircle2 size={18} color="#49A429" />
                One-click SCORM 2004 &amp; xAPI export
              </li>
            </ul>
            <button
              type="button"
              className="cocraf-btn-primary"
              onClick={() => setModalMode('early-access')}
            >
              Request Early Access
              <ArrowRight size={17} />
            </button>
          </div>

          <div className="cocraf-shot-frame">
            <div className="cocraf-shot-chrome">
              <span className="cocraf-window-dots" aria-hidden="true">
                <i style={{ background: '#ef4444' }} />
                <i style={{ background: '#f59e0b' }} />
                <i style={{ background: '#22c55e' }} />
              </span>
              <span className="cocraf-shot-url">app.cocraf.com/studio</span>
              <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#3E8F2A' }}>
                ● Live Preview
              </span>
            </div>

            {shotLoaded ? (
              <img
                src="/images/CoCraf/cocraf-software-preview.png"
                alt="CoCraf authoring software interface screenshot"
                className="cocraf-shot-img"
                onError={() => setShotLoaded(false)}
              />
            ) : (
              <div className="cocraf-shot-placeholder">
                <span className="cocraf-shot-ph-icon">
                  <Monitor size={26} />
                </span>
                <div className="cocraf-shot-ph-title">Add your CoCraf software screenshot here</div>
                <div className="cocraf-shot-ph-sub">
                  Save your image to the path below — it will appear right inside this frame automatically.
                </div>
                <code className="cocraf-shot-ph-path">
                  public/images/CoCraf/cocraf-software-preview.png
                </code>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 4: Original CoCraf All-In-One Studio (Boxed Icon Cards + Interactive Orbit Diagram) */}
      <section className="cocraf-lifecycle-section" aria-label="All-in-one course creation workflow">
        <div className="cocraf-lifecycle-inner">
          <div>
            <div className="cocraf-lc-eyebrow">All-In-One Studio</div>
            <h2 className="cocraf-lc-heading">
              Course creation, <strong>connected.</strong>
            </h2>
            <p className="cocraf-lc-sub">
              Every step from outline to analytics in one simple loop.
            </p>

            <div className="cocraf-lc-grid">
              {LIFECYCLE_STAGES.map((stage) => {
                const isActive = stage.id === activeStageId;
                const StageIcon = stage.Icon;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    className={`cocraf-lc-item ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveStageId(stage.id)}
                    onClick={() => setActiveStageId(stage.id)}
                  >
                    <span
                      className="cocraf-lc-card-icon"
                      style={{ background: stage.accentBg, color: stage.accentColor }}
                      aria-hidden="true"
                    >
                      <StageIcon size={20} strokeWidth={2.1} />
                    </span>
                    <div className="cocraf-lc-card-body">
                      <div className="cocraf-lc-card-head">
                        <h3 className="cocraf-lc-item-title">{stage.label}</h3>
                        <span className="cocraf-lc-card-num">{stage.num}</span>
                      </div>
                      <p className="cocraf-lc-item-desc">{stage.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Circular Orbit Diagram (unchanged right visual) */}
          <div className="cocraf-orbit-wrap" aria-label="Interactive content lifecycle diagram">
            <svg className="cocraf-orbit-svg" viewBox="0 0 400 400" fill="none">
              <path
                id="cc-orbit-path"
                d="M200 48 A 152 152 0 1 1 199.9 48 Z"
                stroke="rgba(0,23,56,0.16)"
                strokeWidth="1.6"
                strokeDasharray="6 6"
              />
              {/* Traveling green signal dots around lifecycle orbit */}
              <circle r="4.5" fill="#49A429">
                <animateMotion dur="9s" repeatCount="indefinite" begin="0s">
                  <mpath href="#cc-orbit-path" />
                </animateMotion>
              </circle>
              <circle r="3.5" fill="#67C84A">
                <animateMotion dur="9s" repeatCount="indefinite" begin="-4.5s">
                  <mpath href="#cc-orbit-path" />
                </animateMotion>
              </circle>
              {/* Green directional chevrons around orbit */}
              {[30, 90, 150, 210, 270, 330].map((deg) => (
                <g key={deg} transform={`rotate(${deg} 200 200) translate(200 48)`}>
                  <path
                    d="M-5 -6 L3 0 L-5 6"
                    stroke="#49A429"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </g>
              ))}
            </svg>

            <div className="cocraf-orbit-hub">
              <span className="cocraf-orbit-hub-brand">CoCraf</span>
              <span className="cocraf-orbit-hub-sub">Studio</span>
            </div>

            {LIFECYCLE_STAGES.map((stage) => {
              const isActive = activeStageId === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  className={`cocraf-orbit-node ${isActive ? 'is-active' : ''}`}
                  style={{ left: `${stage.xPct}%`, top: `${stage.yPct}%` }}
                  onMouseEnter={() => setActiveStageId(stage.id)}
                  onClick={() => setActiveStageId(stage.id)}
                >
                  {stage.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: How CoCraf Works (Feature Flow + Real Demo Video) */}
      <section className="cocraf-video-section" aria-label="How CoCraf works demo video">
        <div className="cocraf-video-inner">
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '5px 13px',
                borderRadius: '999px',
                background: 'rgba(103, 200, 74, 0.12)',
                border: '1px solid rgba(103, 200, 74, 0.35)',
                fontSize: '0.7rem',
                fontWeight: 800,
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                color: '#d9f99d',
                marginBottom: '18px',
              }}
            >
              How CoCraf Works
            </div>
            <h2 className="cocraf-control-heading">
              See the workflow,
              <span>from block to launch.</span>
            </h2>
            <p className="cocraf-control-copy" style={{ marginBottom: '24px' }}>
              Watch how easily teams drag, drop, customize, and publish interactive
              courses inside CoCraf — zero coding required.
            </p>

            <div className="cocraf-wf-steps">
              <div className="cocraf-wf-step">
                <span className="cocraf-wf-num">01</span>
                <div>
                  <h3>Drag &amp; Drop Blocks</h3>
                  <p>Arrange text, interactive cards, accordions, and quizzes visually.</p>
                </div>
              </div>
              <div className="cocraf-wf-step">
                <span className="cocraf-wf-num">02</span>
                <div>
                  <h3>Add Video &amp; Images</h3>
                  <p>Upload HD videos, images, and rich media directly inside any lesson.</p>
                </div>
              </div>
              <div className="cocraf-wf-step">
                <span className="cocraf-wf-num">03</span>
                <div>
                  <h3>Live Preview &amp; Check</h3>
                  <p>Test desktop and mobile layouts in real time as you build.</p>
                </div>
              </div>
              <div className="cocraf-wf-step">
                <span className="cocraf-wf-num">04</span>
                <div>
                  <h3>Export SCORM &amp; xAPI</h3>
                  <p>Publish LMS-ready packages in one click and track results.</p>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="cocraf-control-btn"
              onClick={() => setModalMode('early-access')}
            >
              Start Creating Free
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="cocraf-video-frame">
            <div className="cocraf-video-chrome">
              <span className="cocraf-window-dots" aria-hidden="true">
                <i style={{ background: '#ef4444' }} />
                <i style={{ background: '#f59e0b' }} />
                <i style={{ background: '#22c55e' }} />
              </span>
              <span className="cocraf-video-url">CoCraf · Product Workflow Demo</span>
              <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#67C84A' }}>
                ● Playing
              </span>
            </div>
            <video
              className="cocraf-video-player"
              src="/images/CoCraf/media_1f31000a19630099f8c1e08be48a201ec7a799fd5.mp4"
              autoPlay
              loop
              muted
              playsInline
              controls
            />
          </div>
        </div>
      </section>

      {/* Section 6: 4-Column Highlights + Interactive Studio + Coming Soon Launch Banner at End */}
      <main className="cocraf-hero">
        {/* 4-Column Capability Metrics */}
        <div className="cocraf-bento-stats" aria-label="CoCraf platform highlights">
          {STUDIO_BENTO_METRICS.map(({ id, title, sub, iconBg, iconColor, Icon, hasSparkline }) => (
            <div key={id} className="cocraf-bento-card">
              <div className="cocraf-bento-top">
                <span
                  className="cocraf-bento-icon"
                  style={{ background: iconBg, color: iconColor }}
                  aria-hidden="true"
                >
                  <Icon size={18} />
                </span>
                {hasSparkline && (
                  <div className="cocraf-sparkline" aria-hidden="true">
                    <span style={{ height: '38%' }} />
                    <span style={{ height: '55%' }} />
                    <span style={{ height: '48%' }} />
                    <span style={{ height: '72%' }} />
                    <span style={{ height: '84%' }} />
                    <span style={{ height: '100%' }} />
                  </div>
                )}
              </div>
              <div className="cocraf-bento-title">{title}</div>
              <div className="cocraf-bento-sub">{sub}</div>
            </div>
          ))}
        </div>

        {/* Centerpiece Realistic CoCraf Dashboard Mockup */}
        <section className="cocraf-stage" aria-label="CoCraf course authoring studio preview">
          <div className="cocraf-stage-glow" aria-hidden="true" />

          {/* Interactive Authoring Studio Frame */}
          <div className="cocraf-app-frame">
            {/* Window Top Bar */}
            <div className="cocraf-app-topbar">
              <div className="cocraf-topbar-left">
                <span className="cocraf-window-dots" aria-hidden="true">
                  <i style={{ background: '#ef4444' }} />
                  <i style={{ background: '#f59e0b' }} />
                  <i style={{ background: '#22c55e' }} />
                </span>
                <span className="cocraf-course-title">
                  Workplace Cybersecurity Fundamentals
                </span>
                <span className="cocraf-sync-badge">
                  <CheckCircle2 size={12} /> Auto-saved
                </span>
              </div>

              <div className="cocraf-topbar-right">
                <div className="cocraf-device-switch" role="group" aria-label="Preview device">
                  <button
                    type="button"
                    className={`cocraf-device-btn ${previewDevice === 'desktop' ? 'is-active' : ''}`}
                    onClick={() => setPreviewDevice('desktop')}
                  >
                    <Monitor size={13} /> Desktop
                  </button>
                  <button
                    type="button"
                    className={`cocraf-device-btn ${previewDevice === 'mobile' ? 'is-active' : ''}`}
                    onClick={() => setPreviewDevice('mobile')}
                  >
                    <Smartphone size={13} /> Mobile
                  </button>
                </div>
                <button
                  type="button"
                  className="cocraf-publish-btn"
                  onClick={() => setModalMode('early-access')}
                >
                  <UploadCloud size={13} /> Export SCORM
                </button>
              </div>
            </div>

            {/* 3-Column Workspace */}
            <div className="cocraf-workspace">
              {/* Left Rail: Lessons */}
              <aside className="cocraf-outline" aria-label="Course lessons">
                <div className="cocraf-panel-label">
                  <span>Course Outline</span>
                  <span>3 Lessons</span>
                </div>

                {DEMO_LESSONS.map((lesson) => {
                  const isActive = lesson.id === activeLesson.id;
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      className={`cocraf-lesson-btn ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveLessonId(lesson.id)}
                    >
                      <span className="cocraf-lesson-num">{lesson.num}</span>
                      <span className="cocraf-lesson-meta">
                        <span className="cocraf-lesson-title">{lesson.title}</span>
                        <span className="cocraf-lesson-sub">
                          {lesson.blocksCount} blocks · {lesson.duration}
                        </span>
                      </span>
                    </button>
                  );
                })}

                <div className="cocraf-outline-progress">
                  <div className="cocraf-panel-label" style={{ padding: 0 }}>
                    <span>Course Progress</span>
                    <span style={{ color: '#3E8F2A' }}>{progressPct}%</span>
                  </div>
                  <div className="cocraf-progress-bar">
                    <div
                      className="cocraf-progress-fill"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              </aside>

              {/* Center Canvas: Modular Block Editor */}
              <div className="cocraf-editor">
                <div className="cocraf-panel-label" style={{ padding: '0 2px' }}>
                  <span>Modular Block Editor</span>
                  <span>Lesson {activeLesson.num}</span>
                </div>

                <div className="cocraf-block-card">
                  <div className="cocraf-block-head">
                    <span className="cocraf-block-type">
                      <Type size={12} /> Lesson Header Block
                    </span>
                    <GripVertical size={15} color="#94a3b8" />
                  </div>
                  <h3 className="cocraf-block-title">{activeLesson.heading}</h3>
                  <p className="cocraf-block-copy">{activeLesson.body}</p>
                </div>

                <div className="cocraf-block-card">
                  <div className="cocraf-block-head">
                    <span className="cocraf-block-type">
                      <Film size={12} /> {activeLesson.tag}
                    </span>
                    <GripVertical size={15} color="#94a3b8" />
                  </div>
                  <div className="cocraf-media-strip">
                    <div className="cocraf-media-thumb">
                      <Play size={20} fill="#ffffff" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#001738' }}>
                        {activeLesson.mediaTitle}
                      </div>
                      <div style={{ fontSize: '0.73rem', color: '#64748b', marginTop: 2 }}>
                        {activeLesson.mediaDesc}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="cocraf-add-bar">
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: '#3E8F2A',
                      marginRight: 4,
                    }}
                  >
                    <Plus size={14} /> Add Block
                  </span>
                  <span className="cocraf-add-chip">
                    <Type size={11} /> Text
                  </span>
                  <span className="cocraf-add-chip">
                    <Film size={11} /> Video
                  </span>
                  <span className="cocraf-add-chip">
                    <HelpCircle size={11} /> Quiz
                  </span>
                  <span className="cocraf-add-chip">
                    <Layers size={11} /> Scenario
                  </span>
                </div>
              </div>

              {/* Right Column: Live Learner Preview */}
              <div className="cocraf-preview">
                <div className="cocraf-panel-label" style={{ padding: 0 }}>
                  <span>Live Course Preview</span>
                  <span style={{ color: '#49A429' }}>● Synced</span>
                </div>

                <div
                  className={`cocraf-preview-shell ${previewDevice === 'mobile' ? 'is-mobile' : ''}`}
                >
                  <div className="cocraf-preview-banner">
                    <div
                      style={{
                        fontSize: '0.62rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.07em',
                        color: '#98e882',
                        fontWeight: 700,
                      }}
                    >
                      Lesson {activeLesson.num} · Preview
                    </div>
                    <div
                      style={{
                        fontSize: '0.9rem',
                        fontWeight: 800,
                        marginTop: 4,
                        lineHeight: 1.25,
                      }}
                    >
                      {activeLesson.title}
                    </div>
                    <div className="cocraf-progress-bar" style={{ background: 'rgba(255,255,255,0.2)', marginTop: 10 }}>
                      <div
                        className="cocraf-progress-fill"
                        style={{ width: `${progressPct}%`, background: '#67C84A' }}
                      />
                    </div>
                  </div>

                  <div style={{ fontSize: '0.73rem', color: '#475569', lineHeight: 1.5 }}>
                    <strong style={{ color: '#001738', display: 'block', marginBottom: 4 }}>
                      Quick Knowledge Check
                    </strong>
                    {activeLesson.quizQuestion}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                    {activeLesson.quizOptions.map((opt, idx) => {
                      const isChosen = chosenIdx === idx;
                      const stateClass = isChosen
                        ? opt.correct
                          ? 'is-selected'
                          : 'is-wrong'
                        : '';
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          className={`cocraf-preview-quiz-opt ${stateClass}`}
                          onClick={() =>
                            setSelectedOption((prev) => ({ ...prev, [activeLesson.id]: idx }))
                          }
                        >
                          <span>{opt.label}</span>
                          {isChosen && opt.correct && (
                            <CheckCircle2 size={15} color="#3E8F2A" style={{ flexShrink: 0 }} />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {chosenIdx !== undefined && (
                    <div
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        padding: '7px 9px',
                        borderRadius: 8,
                        background: activeLesson.quizOptions[chosenIdx].correct
                          ? '#ebfbeb'
                          : '#fffbeb',
                        color: activeLesson.quizOptions[chosenIdx].correct
                          ? '#166534'
                          : '#92400e',
                      }}
                    >
                      {activeLesson.quizOptions[chosenIdx].correct
                        ? 'Correct! Learner mastery recorded via xAPI.'
                        : 'Not quite — try the other option for instant feedback.'}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="cocraf-micro-trust">
            <span>
              <CheckCircle2 size={14} color="#49A429" /> Interactive live preview
            </span>
            <span>
              <CheckCircle2 size={14} color="#49A429" /> Desktop &amp; mobile responsive output
            </span>
            <span>
              <CheckCircle2 size={14} color="#49A429" /> Built by HexaLearn
            </span>
          </div>
        </section>
      </main>

      {/* Final Full-Width Coming Soon Section */}
      <section
        id="cocraf-coming-soon"
        className="cocraf-coming-banner"
        aria-label="CoCraf Coming Soon"
      >
        <div className="cocraf-coming-glow" aria-hidden="true" />
        <div className="cocraf-coming-grid">
          <div className="cocraf-coming-inner">
            <div className="cocraf-eyebrow">
              <span className="cocraf-eyebrow-badge">
                <span className="cocraf-pulse-dot" />
                CoCraf · Coming Soon
              </span>
            </div>

            <h2 className="cocraf-headline">
              CoCraf is{' '}
              <span className="cocraf-headline-accent">Coming Soon.</span>
            </h2>

            <p className="cocraf-subtitle">
              <strong style={{ color: '#ffffff', fontWeight: 700 }}>
                Publish. Teach. Inspire.
              </strong>{' '}
              Create, collaborate, and launch interactive eLearning courses faster — reserve your team&apos;s early access today.
            </p>

            <div className="cocraf-cta-row">
              <button
                type="button"
                className="cocraf-btn-primary"
                onClick={() => setModalMode('early-access')}
              >
                Get Early Access
                <ArrowRight size={17} />
              </button>

              <button
                type="button"
                className="cocraf-btn-secondary cocraf-btn-secondary-dark"
                onClick={() => setModalMode('demo')}
              >
                <Play size={16} fill="#67C84A" color="#67C84A" />
                Watch Studio Demo
              </button>
            </div>
          </div>

          {/* Right: Clean Coming Soon Graphic */}
          <div className="cocraf-coming-graphic" aria-hidden="true">
            <svg
              className="cocraf-coming-svg"
              viewBox="0 0 460 300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <radialGradient id="coming-core-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#67C84A" stopOpacity="0.26" />
                  <stop offset="55%" stopColor="#00D2D4" stopOpacity="0.10" />
                  <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="coming-ring-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#67C84A" />
                  <stop offset="100%" stopColor="#00D2D4" />
                </linearGradient>
                <linearGradient id="coming-pill-bg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#021E42" />
                  <stop offset="100%" stopColor="#000D22" />
                </linearGradient>
              </defs>

              <circle cx="230" cy="150" r="145" fill="url(#coming-core-glow)" />

              <g className="cocraf-coming-orbit">
                <circle cx="230" cy="150" r="118" stroke="rgba(0, 210, 212, 0.28)" strokeWidth="1.2" strokeDasharray="6 8" />
                <circle cx="112" cy="150" r="3.5" fill="#67C84A" />
                <circle cx="348" cy="150" r="3.5" fill="#00D2D4" />
              </g>

              <g className="cocraf-coming-orbit-inner">
                <circle cx="230" cy="150" r="102" stroke="rgba(103, 200, 74, 0.24)" strokeWidth="1" strokeDasharray="3 7" />
                <circle cx="230" cy="48" r="2.8" fill="#98e882" />
                <circle cx="230" cy="252" r="2.8" fill="#67C84A" />
              </g>

              <circle cx="230" cy="150" r="88" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="7" />
              <circle
                cx="230"
                cy="150"
                r="88"
                stroke="url(#coming-ring-grad)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="490 553"
                transform="rotate(-90 230 150)"
                className="cocraf-coming-progress-ring"
              />

              <g className="cocraf-coming-emblem">
                <circle cx="230" cy="150" r="68" fill="url(#coming-pill-bg)" stroke="rgba(103, 200, 74, 0.50)" strokeWidth="1.6" />
                <rect x="206" y="108" width="48" height="48" rx="14" fill="url(#eco-green-badge)" />
                <text x="230" y="141" fill="#FFFFFF" fontSize="26" fontWeight="800" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle">
                  C
                </text>
                <text x="230" y="174" fill="#FFFFFF" fontSize="13" fontWeight="800" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">
                  COMING SOON
                </text>
                <text x="230" y="190" fill="#98e882" fontSize="8.5" fontWeight="700" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" letterSpacing="0.12em">
                  EARLY ACCESS
                </text>
              </g>

              {/* Animated Connectors from Pills to Orbit */}
              <path id="coming-link-tl" d="M 146,51 L 166,70" stroke="rgba(103, 200, 74, 0.45)" strokeWidth="1.3" strokeDasharray="3 3" className="cocraf-coming-trace" />
              <circle r="3" fill="#67C84A" className="eco-signal-dot">
                <animateMotion dur="2s" repeatCount="indefinite" begin="0s">
                  <mpath href="#coming-link-tl" />
                </animateMotion>
              </circle>

              <path id="coming-link-tr" d="M 314,51 L 294,70" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.3" strokeDasharray="3 3" className="cocraf-coming-trace" />
              <circle r="3" fill="#00D2D4" className="eco-signal-dot">
                <animateMotion dur="2s" repeatCount="indefinite" begin="0.5s">
                  <mpath href="#coming-link-tr" />
                </animateMotion>
              </circle>

              <path id="coming-link-bl" d="M 146,249 L 166,230" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.3" strokeDasharray="3 3" className="cocraf-coming-trace" />
              <circle r="3" fill="#00D2D4" className="eco-signal-dot">
                <animateMotion dur="2s" repeatCount="indefinite" begin="1s">
                  <mpath href="#coming-link-bl" />
                </animateMotion>
              </circle>

              <path id="coming-link-br" d="M 314,249 L 294,230" stroke="rgba(103, 200, 74, 0.45)" strokeWidth="1.3" strokeDasharray="3 3" className="cocraf-coming-trace" />
              <circle r="3" fill="#67C84A" className="eco-signal-dot">
                <animateMotion dur="2s" repeatCount="indefinite" begin="1.5s">
                  <mpath href="#coming-link-br" />
                </animateMotion>
              </circle>

              {/* Top-Left Pill: Block Studio */}
              <g className="cocraf-coming-pill-float" style={{ animationDelay: '0s' }}>
                <g transform="translate(14, 32)">
                  <rect width="132" height="38" rx="10" fill="url(#coming-pill-bg)" stroke="rgba(103, 200, 74, 0.45)" strokeWidth="1.2" />
                  <circle cx="19" cy="19" r="7.5" fill="rgba(73, 164, 41, 0.22)" />
                  <path d="M 15.8,19 L 18.2,21.4 L 22.8,16.8" stroke="#67C84A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="34" y="23" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">Block Studio</text>
                </g>
              </g>

              {/* Top-Right Pill: AI Co-Author */}
              <g className="cocraf-coming-pill-float" style={{ animationDelay: '0.7s' }}>
                <g transform="translate(314, 32)">
                  <rect width="132" height="38" rx="10" fill="url(#coming-pill-bg)" stroke="rgba(0, 210, 212, 0.42)" strokeWidth="1.2" />
                  <circle cx="19" cy="19" r="7.5" fill="rgba(0, 210, 212, 0.16)" />
                  <path d="M 15.8,19 L 18.2,21.4 L 22.8,16.8" stroke="#00D2D4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="34" y="23" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">AI Co-Author</text>
                </g>
              </g>

              {/* Bottom-Left Pill: Team Review */}
              <g className="cocraf-coming-pill-float" style={{ animationDelay: '1.4s' }}>
                <g transform="translate(14, 230)">
                  <rect width="132" height="38" rx="10" fill="url(#coming-pill-bg)" stroke="rgba(0, 210, 212, 0.42)" strokeWidth="1.2" />
                  <circle cx="19" cy="19" r="7.5" fill="rgba(0, 210, 212, 0.16)" />
                  <path d="M 15.8,19 L 18.2,21.4 L 22.8,16.8" stroke="#00D2D4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="34" y="23" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">Team Review</text>
                </g>
              </g>

              {/* Bottom-Right Pill: SCORM / xAPI */}
              <g className="cocraf-coming-pill-float" style={{ animationDelay: '2.1s' }}>
                <g transform="translate(314, 230)">
                  <rect width="132" height="38" rx="10" fill="url(#coming-pill-bg)" stroke="rgba(103, 200, 74, 0.45)" strokeWidth="1.2" />
                  <circle cx="19" cy="19" r="7.5" fill="rgba(73, 164, 41, 0.22)" />
                  <path d="M 15.8,19 L 18.2,21.4 L 22.8,16.8" stroke="#67C84A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="34" y="23" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">SCORM / xAPI</text>
                </g>
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* Early Access / Demo Modal */}
      {modalMode && (
        <div className="cocraf-modal-backdrop" onClick={closeModal}>
          <div className="cocraf-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="cocraf-modal-close"
              onClick={closeModal}
              aria-label="Close modal"
            >
              <X size={16} />
            </button>

            {modalMode === 'early-access' ? (
              submitted ? (
                <div style={{ textAlign: 'center', padding: '12px 0' }}>
                  <CheckCircle2 size={44} color="#49A429" style={{ margin: '0 auto 12px' }} />
                  <h3 style={{ margin: '0 0 8px', color: '#001738', fontSize: '1.25rem' }}>
                    You&apos;re on the CoCraf waitlist
                  </h3>
                  <p style={{ margin: 0, color: '#475569', fontSize: '0.9rem', lineHeight: 1.55 }}>
                    We&apos;ll notify <strong>{email}</strong> as soon as early access opens.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleEarlyAccessSubmit}>
                  <span className="cocraf-brand-tag" style={{ marginBottom: 10, display: 'inline-block' }}>
                    Coming Soon
                  </span>
                  <h3 style={{ margin: '6px 0 8px', color: '#001738', fontSize: '1.35rem', fontWeight: 800 }}>
                    Get early access to CoCraf
                  </h3>
                  <p style={{ margin: 0, color: '#475569', fontSize: '0.88rem', lineHeight: 1.55 }}>
                    Enter your work email and we&apos;ll send your free creator invite when CoCraf launches.
                  </p>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="cocraf-input"
                  />
                  <button
                    type="submit"
                    className="cocraf-btn-primary"
                    style={{ width: '100%', padding: '13px 20px' }}
                  >
                    Reserve Free Access
                    <ArrowRight size={16} />
                  </button>
                </form>
              )
            ) : (
              <div>
                <span className="cocraf-brand-tag" style={{ marginBottom: 10, display: 'inline-block' }}>
                  Product Walkthrough
                </span>
                <h3 style={{ margin: '6px 0 8px', color: '#001738', fontSize: '1.3rem', fontWeight: 800 }}>
                  CoCraf Demo Video Coming Soon
                </h3>
                <p style={{ margin: '0 0 16px', color: '#475569', fontSize: '0.88rem', lineHeight: 1.55 }}>
                  Try the interactive studio preview right on this page — switch lessons, toggle Desktop/Mobile preview, and test the live quiz block.
                </p>
                <div
                  style={{
                    borderRadius: 12,
                    padding: '28px 18px',
                    background: 'linear-gradient(135deg, #001738 0%, #123d20 65%, #3E8F2A 100%)',
                    color: '#ffffff',
                    textAlign: 'center',
                    marginBottom: 16,
                  }}
                >
                  <Play size={34} fill="#67C84A" color="#67C84A" style={{ margin: '0 auto 8px' }} />
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                    Publish. Teach. Inspire.
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#d9f99d', marginTop: 4 }}>
                    Full guided walkthrough launching soon
                  </div>
                </div>
                <button
                  type="button"
                  className="cocraf-btn-primary"
                  style={{ width: '100%', padding: '12px 20px' }}
                  onClick={() => setModalMode('early-access')}
                >
                  Notify Me at Launch
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
