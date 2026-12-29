import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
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
    accentBg: '#dcfce7',
    accentColor: '#16a34a',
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
  { id: 'simple-ui', label: 'Simple UI', subtitle: 'Author with drag-and-drop ease.', Icon: Blocks },
  { id: 'cloud-sync', label: 'Cloud Sync', subtitle: 'Update live & distribute fast.', Icon: RefreshCw },
  { id: 'ai-assisted', label: 'AI Assisted', subtitle: 'Generate & refine lesson copy.', Icon: Sparkles },
  { id: 'global-ready', label: 'Global Ready', subtitle: 'Multi-language auto-translation.', Icon: Globe },
  { id: 'brand-themes', label: 'Brand Themes', subtitle: 'Preset or custom visual styles.', Icon: Palette },
  { id: 'any-device', label: 'Any Device', subtitle: 'Responsive on every screen.', Icon: Smartphone },
  { id: 'lms-ready', label: 'LMS Ready', subtitle: 'Export SCORM and xAPI courses.', Icon: UploadCloud },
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
    iconBg: '#ecfdf5',
    iconColor: '#16a34a',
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

const ECOSYSTEM_CARDS = [
  {
    id: 'design',
    posClass: 'card-one',
    title: 'Course Design',
    sub: 'Build your ideas',
    Icon: PenLine,
    pathD: 'M 120 66 Q 235 88 320 235',
    dotColor: '#63d879',
    dotBegin: '0s',
    dotDur: '2.6s',
  },
  {
    id: 'blocks',
    posClass: 'card-two',
    title: 'Smart Blocks',
    sub: 'Create lessons',
    Icon: Blocks,
    pathD: 'M 520 66 Q 405 88 320 235',
    dotColor: '#5dd3dc',
    dotBegin: '0.5s',
    dotDur: '2.8s',
  },
  {
    id: 'assessments',
    posClass: 'card-three',
    title: 'Assessments',
    sub: 'Test knowledge',
    Icon: CheckCircle2,
    pathD: 'M 75 235 Q 195 215 320 235',
    dotColor: '#63d879',
    dotBegin: '1s',
    dotDur: '2.4s',
  },
  {
    id: 'collab',
    posClass: 'card-four',
    title: 'Collaboration',
    sub: 'Create together',
    Icon: Users,
    pathD: 'M 320 235 Q 445 215 565 235',
    dotColor: '#5dd3dc',
    dotBegin: '0.3s',
    dotDur: '2.5s',
  },
  {
    id: 'scorm',
    posClass: 'card-five',
    title: 'SCORM / xAPI',
    sub: 'Ready to publish',
    Icon: UploadCloud,
    pathD: 'M 320 235 Q 235 375 130 408',
    dotColor: '#63d879',
    dotBegin: '1.4s',
    dotDur: '2.9s',
  },
  {
    id: 'delivery',
    posClass: 'card-six',
    title: 'LMS Delivery',
    sub: 'Reach your learners',
    Icon: ArrowUpRight,
    pathD: 'M 320 235 Q 405 375 520 408',
    dotColor: '#5dd3dc',
    dotBegin: '0.9s',
    dotDur: '2.7s',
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
            <button
              type="button"
              className="cocraf-control-btn"
              onClick={() => setModalMode('early-access')}
            >
              Join Early Access
              <ArrowRight size={16} />
            </button>
          </div>

          {/* High-Quality Custom CoCraf Hero Visual with Crisp Glass Overlay Badges */}
          <div className="cocraf-hero-img-wrap">
            <img
              src="/images/CoCraf/cocraf-hero-illustration.png"
              alt="CoCraf interactive eLearning hero illustration"
              className="cocraf-hero-img"
            />
            <div className="cocraf-hero-img-top">
              <span className="cocraf-hero-pill">
                <span className="cocraf-pipeline-dot" aria-hidden="true" />
                CoCraf Studio
              </span>
              <span className="cocraf-pipeline-live">● Live Sync</span>
            </div>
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
            {STUDIO_FLOW_STEPS.map(({ id, label, subtitle, Icon }, index) => {
              const stepStyle = { '--step-delay': `${index * 1.1}s` } as React.CSSProperties;
              return (
                <React.Fragment key={id}>
                  <div className="cocraf-flowband-step" role="listitem" style={stepStyle}>
                    <span className="cocraf-flowband-circle" aria-hidden="true">
                      <Icon size={25} strokeWidth={1.9} />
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
              className="eco-button"
              onClick={() => setModalMode('early-access')}
            >
              Explore Early Access
              <ArrowRight size={17} />
            </button>
          </div>

          <div className="eco-visual">
            <div className="eco-glow" aria-hidden="true" />
            <div className="eco-orbit" aria-hidden="true" />
            <div className="eco-orbit inner" aria-hidden="true" />

            <svg
              className="eco-links-svg"
              viewBox="0 0 640 470"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <filter id="ecoDotGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="3.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {ECOSYSTEM_CARDS.map(({ id, pathD, dotColor, dotBegin, dotDur }) => (
                <React.Fragment key={`link-${id}`}>
                  <path
                    id={`eco-path-${id}`}
                    d={pathD}
                    className="eco-link-path"
                  />
                  <circle
                    r="4.2"
                    fill={dotColor}
                    filter="url(#ecoDotGlow)"
                    className="eco-signal-dot"
                  >
                    <animateMotion dur={dotDur} repeatCount="indefinite" begin={dotBegin}>
                      <mpath href={`#eco-path-${id}`} />
                    </animateMotion>
                  </circle>
                </React.Fragment>
              ))}
            </svg>

            <div className="eco-core">
              <div className="eco-core-icon" aria-hidden="true">C</div>
              <h3>CoCraf</h3>
              <p>AUTHORING STUDIO</p>
            </div>

            {ECOSYSTEM_CARDS.map(({ id, posClass, title, sub, Icon }) => (
              <div key={id} className={`eco-card ${posClass}`}>
                <div className="eco-card-icon" aria-hidden="true">
                  <Icon size={19} strokeWidth={2} />
                </div>
                <div>
                  <b>{title}</b>
                  <small>{sub}</small>
                </div>
              </div>
            ))}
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

      {/* Section 6 (Last): Bento Capabilities Header + Unobstructed Interactive Studio */}
      <main className="cocraf-hero">
        <div className="cocraf-studio-head">
          <div className="cocraf-studio-copy">
            {/* Eyebrow / Coming Soon Badge */}
            <div className="cocraf-eyebrow">
              <span className="cocraf-eyebrow-badge">
                <span className="cocraf-pulse-dot" />
                Coming Soon
              </span>
              <span>Early access opening soon for learning teams</span>
            </div>

            {/* Exact Headline */}
            <h2 className="cocraf-headline">
              Publish. Teach.{' '}
              <span className="cocraf-headline-accent">Inspire.</span>
            </h2>

            {/* Exact Subtitle */}
            <p className="cocraf-subtitle">
              A powerful, intuitive course authoring platform to build engaging
              eLearning experiences — faster and easier.
            </p>

            {/* Key Highlights */}
            <div className="cocraf-highlights" aria-label="Key highlights">
              {STUDIO_HIGHLIGHT_PILLS.map(({ id, label, Icon }) => (
                <span key={id} className="cocraf-highlight-chip">
                  <span className="cocraf-highlight-icon">
                    <Icon size={15} />
                  </span>
                  {label}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="cocraf-cta-row">
              <button
                type="button"
                className="cocraf-btn-primary"
                onClick={() => setModalMode('early-access')}
              >
                Start Creating Free
                <ArrowRight size={17} />
              </button>

              <button
                type="button"
                className="cocraf-btn-secondary"
                onClick={() => setModalMode('demo')}
              >
                <Play size={16} fill="#3E8F2A" color="#3E8F2A" />
                Watch Demo
              </button>
            </div>
          </div>

          {/* 2x2 Bento Capability Metrics */}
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
