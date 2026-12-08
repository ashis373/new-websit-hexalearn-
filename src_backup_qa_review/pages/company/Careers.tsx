import React, { useState } from 'react';
import { 
  Users, 
  ArrowRight, 
  ChevronRight,
  GraduationCap,
  Code2,
  Palette,
  ShieldCheck,
  Building2,
  CheckCircle2,
  Briefcase,
  MapPin,
  Clock,
  UserCheck,
  Target,
  Sparkles,
  Compass,
  Layers,
  FileCheck2,
  MessagesSquare,
  BadgeCheck,
  Laptop,
  Globe2,
  TrendingUp,
  Cpu,
  MonitorCheck,
  SendHorizontal,
  FileSearch,
  Lock
} from 'lucide-react';
import { Telemetry } from '../../services/telemetry';
import { CompanyHero } from '../../components/ui/CompanyHero';
import { JOB_OPENINGS_DATA, JobOpening } from '../../data/careersData';
import { CareerForm } from '../../components/forms/CareerForm';

interface CareersPageProps {
  onOpenConsultation?: (topic: string) => void;
  onNavigate: (route: string) => void;
}

// 03. Life at HexaLearn — 4 Culture-in-Action Principles (Dark Visual Anchor with Connected Nodes)
const CULTURE_PRINCIPLES = [
  {
    num: '01',
    title: 'Own the outcome',
    tagline: 'Direct Responsibility',
    description: 'We encourage practitioners to understand the problem, take direct responsibility for their work, and follow solutions through to successful delivery without multi-layered bureaucracy.',
    icon: <Target size={20} color="var(--brand-green-400, #10b981)" />,
    highlights: ['End-to-end accountability', 'Autonomous problem solving', 'Delivery focus']
  },
  {
    num: '02',
    title: 'Learn by doing',
    tagline: 'Hands-On Evolution',
    description: 'Real client projects, modern technologies, and multidisciplinary squads create continuous opportunities to develop practical, high-value skills that advance your career.',
    icon: <Sparkles size={20} color="var(--brand-green-400, #10b981)" />,
    highlights: ['Modern tech & toolchains', 'Real enterprise challenges', 'Practical skill expansion']
  },
  {
    num: '03',
    title: 'Work across disciplines',
    tagline: 'Collaborative Squads',
    description: 'eLearning specialists, full-stack engineers, visual designers, 3D artists, and QA practitioners contribute directly in integrated teams to build cohesive digital products.',
    icon: <Layers size={20} color="var(--brand-green-400, #10b981)" />,
    highlights: ['Cross-functional teams', 'Direct peer collaboration', 'Zero departmental silos']
  },
  {
    num: '04',
    title: 'Care about the craft',
    tagline: 'Excellence as Standard',
    description: 'Quality, accessibility conformance, usability, maintainability, and measurable client outcomes matter equally alongside execution speed.',
    icon: <BadgeCheck size={20} color="var(--brand-green-400, #10b981)" />,
    highlights: ['WCAG AA compliance focus', 'Clean, scalable architectures', 'Pride in execution quality']
  }
];

// 04. Practice Areas (5 Core Disciplines)
const PRACTICE_AREAS = [
  {
    id: 'elearning',
    discipline: 'eLearning & Learning Experience Design',
    category: 'Pedagogy & Instructional Architecture',
    badge: 'LXD & Storyboarding',
    icon: <GraduationCap size={24} color="var(--brand-green-500, #49A429)" />,
    summary: 'Design high-impact instructional frameworks, branching scenario scripts, and capability curricula for global enterprise learners.',
    focusAreas: [
      'Instructional Design & Storyboarding',
      'SCORM 2004 & xAPI Telemetry Data',
      'Articulate 360 (Storyline / Rise)',
      'Gamified & Microlearning Pathways',
      'Enterprise LMS Integration'
    ]
  },
  {
    id: 'software',
    discipline: 'Software Engineering',
    category: 'Full-Stack & Cloud Architecture',
    badge: 'React · Node · Cloud',
    icon: <Code2 size={24} color="var(--brand-green-500, #49A429)" />,
    summary: 'Architect custom LMS platforms, scalable microservices, and interactive web applications used in real client environments.',
    focusAreas: [
      'React & TypeScript Frontend Systems',
      'Node.js & PHP Backend Microservices',
      'REST & GraphQL Enterprise APIs',
      'Cloud Deployments (AWS / Azure)',
      'Secure SDLC & Engineering Practices'
    ]
  },
  {
    id: 'multimedia',
    discipline: 'Multimedia & 3D Studio',
    category: 'Visual & Interactive Media',
    badge: '3D Simulation & Motion',
    icon: <Palette size={24} color="var(--brand-green-500, #49A429)" />,
    summary: 'Produce photorealistic 3D machinery models, motion graphics, and interactive WebGL assets for technical simulation and training.',
    focusAreas: [
      '3D Modeling, Rigging & Animation',
      'Real-Time WebGL & Three.js',
      'Motion Design & Kinetic Typography',
      'Interactive Industrial Simulations',
      'High-Fidelity Video Post-Production'
    ]
  },
  {
    id: 'marketing',
    discipline: 'Digital Marketing',
    category: 'SEO · Content · Digital Growth',
    badge: 'Search & Performance',
    icon: <TrendingUp size={24} color="var(--brand-green-500, #49A429)" />,
    summary: 'Build digital growth strategies through search, content, analytics, and conversion-focused experiences for international brands.',
    focusAreas: [
      'SEO & Search Strategy',
      'Content Strategy & Optimization',
      'Technical SEO & Website Audits',
      'Analytics & Performance Measurement',
      'Digital Campaigns & Conversion'
    ]
  },
  {
    id: 'qa',
    discipline: 'QA & Accessibility Engineering',
    category: 'Quality & Compliance Verification',
    badge: 'Automation & WCAG AA',
    icon: <ShieldCheck size={24} color="var(--brand-green-500, #49A429)" />,
    summary: 'Lead automated regression frameworks, screen reader accessibility audits, and multi-LMS standard compliance verification.',
    focusAreas: [
      'Automated E2E Testing (Playwright / Cypress)',
      'WCAG 2.1 AA Screen Reader Auditing',
      'SCORM, cmi5 & xAPI Package Verification',
      'Cross-Browser & LMS Device Testing',
      'Continuous Integration Test Pipelines'
    ]
  }
];

// 05. Growth & Learning Pillars
const GROWTH_PILLARS = [
  {
    title: 'Learn',
    subtitle: 'Continuous Evolution',
    icon: <Compass size={22} color="var(--brand-green-500, #49A429)" />,
    description: 'Gain hands-on exposure to real-world international enterprise projects, modern toolchains, and collaborative multidisciplinary teams from day one.',
    bulletPoints: [
      'Work with modern frameworks, tools, and platforms',
      'Collaborative knowledge sharing across practice teams',
      'Support for relevant technical and role-aligned development'
    ]
  },
  {
    title: 'Contribute',
    subtitle: 'Meaningful Ownership',
    icon: <Cpu size={22} color="var(--brand-green-500, #49A429)" />,
    description: 'Take genuine ownership of meaningful deliverables and solve practical client challenges directly with cross-functional peers.',
    bulletPoints: [
      'Direct contribution to production enterprise systems',
      'Opportunities to shape solution architecture and UX',
      'Active voice in agile sprint planning and retrospectives'
    ]
  },
  {
    title: 'Grow',
    subtitle: 'Long-Term Trajectory',
    icon: <TrendingUp size={22} color="var(--brand-green-500, #49A429)" />,
    description: 'Deepen your domain expertise, expand your cross-discipline capabilities, and take on greater responsibility as your experience matures.',
    bulletPoints: [
      'Merit-based progression aligned with craftsmanship',
      'Pathways for technical specialist and leadership tracks',
      'Opportunities to mentor peers and lead delivery teams'
    ]
  }
];

// 06. Hiring Journey Stages
const HIRING_STAGES = [
  {
    step: '01',
    title: 'Apply',
    icon: <SendHorizontal size={20} color="var(--brand-green-500, #49A429)" />,
    desc: 'Submit your application for an open role or share your profile for future opportunities through our online portal.'
  },
  {
    step: '02',
    title: 'Connect',
    icon: <MessagesSquare size={20} color="var(--brand-green-500, #49A429)" />,
    desc: 'If your experience aligns with current or upcoming needs, our team connects with you to discuss your background and aspirations.'
  },
  {
    step: '03',
    title: 'Discuss the Work',
    icon: <FileSearch size={20} color="var(--brand-green-500, #49A429)" />,
    desc: 'Participate in a role-specific practical, portfolio review, or technical discussion with practice leads who do the actual work.'
  },
  {
    step: '04',
    title: 'Next Steps',
    icon: <CheckCircle2 size={20} color="var(--brand-green-500, #49A429)" />,
    desc: 'Candidates who progress through the discussions receive timely next-step communications and formal onboarding alignment.'
  }
];

export const CareersPage: React.FC<CareersPageProps> = ({
  onNavigate
}) => {
  const jobsList = Object.values(JOB_OPENINGS_DATA);
  const activeJobsCount = jobsList.filter(j => j.status === 'ACTIVE').length || jobsList.length;
  const [selectedDepartmentFilter, setSelectedDepartmentFilter] = useState<string>('ALL');

  React.useEffect(() => {
    Telemetry.trackPageView('/company/careers');
  }, []);

  const scrollToOpenings = () => {
    const el = document.getElementById('current-opportunities');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToGeneralProfile = () => {
    const el = document.getElementById('general-profile-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Filtered jobs
  const filteredJobs = selectedDepartmentFilter === 'ALL'
    ? jobsList
    : jobsList.filter(j => j.department.toLowerCase().includes(selectedDepartmentFilter.toLowerCase()));

  return (
    <div className="careers-wrapper" style={{ backgroundColor: '#ffffff', color: 'var(--text-primary, #001738)' }}>
      
      {/* =========================================================================
          01. HERO SECTION (With Bespoke Full-Hero Career Pathway & Constellation Line Graphic)
          ========================================================================= */}
      <div style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#ffffff' }}>
        {/* Full Hero Career Background Line Graphic */}
        <div 
          style={{ 
            position: 'absolute', 
            inset: 0, 
            pointerEvents: 'none', 
            zIndex: 0,
            overflow: 'hidden'
          }}
          aria-hidden="true"
        >
          <svg 
            viewBox="0 0 1440 640" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
            style={{ 
              width: '100%', 
              height: '100%', 
              opacity: 0.85 
            }}
          >
            <defs>
              <linearGradient id="careerLineGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--brand-green-500, #49A429)" stopOpacity="0.05" />
                <stop offset="50%" stopColor="var(--brand-green-500, #49A429)" stopOpacity="0.35" />
                <stop offset="100%" stopColor="var(--brand-green-400, #10b981)" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="careerLineGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="var(--brand-navy-950, #000c22)" stopOpacity="0.04" />
                <stop offset="60%" stopColor="var(--brand-green-500, #49A429)" stopOpacity="0.22" />
                <stop offset="100%" stopColor="var(--brand-green-500, #49A429)" stopOpacity="0.03" />
              </linearGradient>
              <linearGradient id="orbitPulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(73, 164, 41, 0)" />
                <stop offset="50%" stopColor="rgba(73, 164, 41, 0.45)" />
                <stop offset="100%" stopColor="rgba(73, 164, 41, 0)" />
              </linearGradient>
            </defs>

            {/* Subtle Engineering Matrix Grid Lines */}
            <g opacity="0.4" stroke="rgba(0, 23, 56, 0.04)" strokeWidth="1">
              <line x1="0" y1="120" x2="1440" y2="120" strokeDasharray="6 8" />
              <line x1="0" y1="280" x2="1440" y2="280" strokeDasharray="6 8" />
              <line x1="0" y1="440" x2="1440" y2="440" strokeDasharray="6 8" />
              <line x1="240" y1="0" x2="240" y2="640" strokeDasharray="6 8" />
              <line x1="720" y1="0" x2="720" y2="640" strokeDasharray="6 8" />
              <line x1="1200" y1="0" x2="1200" y2="640" strokeDasharray="6 8" />
            </g>

            {/* Main Sweeping Career Pathway Trajectory 1 */}
            <path 
              d="M -100 480 C 260 520, 480 260, 840 220 C 1120 190, 1340 320, 1540 160" 
              stroke="url(#careerLineGrad1)" 
              strokeWidth="2.5" 
              strokeLinecap="round"
            />
            {/* Parallel Dash Echo Track */}
            <path 
              d="M -80 500 C 280 540, 500 280, 860 240 C 1140 210, 1360 340, 1560 180" 
              stroke="var(--brand-green-500, #49A429)" 
              strokeWidth="1.2" 
              strokeDasharray="8 6" 
              opacity="0.3"
            />

            {/* Ascending Career Evolution Vector 2 */}
            <path 
              d="M 120 620 C 380 460, 660 380, 980 180 C 1180 50, 1380 120, 1500 40" 
              stroke="url(#careerLineGrad2)" 
              strokeWidth="2" 
            />

            {/* Intersecting Discipline Convergence Wave */}
            <path 
              d="M 500 -50 C 640 180, 880 340, 1260 380 C 1400 395, 1500 360, 1600 410" 
              stroke="url(#orbitPulseGrad)" 
              strokeWidth="2" 
              strokeDasharray="4 4"
            />

            {/* Talent Constellation Intersection Nodes */}
            <g>
              {/* Node 1: eLearning & Pedagogy */}
              <circle cx="340" cy="420" r="5" fill="#ffffff" stroke="var(--brand-green-500, #49A429)" strokeWidth="2.5" />
              <circle cx="340" cy="420" r="12" stroke="var(--brand-green-500, #49A429)" strokeWidth="1" opacity="0.3" strokeDasharray="3 3" />
              
              {/* Node 2: Software Engineering Convergence */}
              <circle cx="680" cy="245" r="6" fill="#ffffff" stroke="var(--brand-green-500, #49A429)" strokeWidth="3" />
              <circle cx="680" cy="245" r="16" stroke="var(--brand-green-500, #49A429)" strokeWidth="1" opacity="0.4" />
              
              {/* Node 3: Leadership / Specialization Apex */}
              <circle cx="980" cy="180" r="5.5" fill="var(--brand-green-500, #49A429)" stroke="#ffffff" strokeWidth="2" />
              <circle cx="980" cy="180" r="22" stroke="var(--brand-green-500, #49A429)" strokeWidth="1" opacity="0.25" strokeDasharray="4 4" />

              {/* Node 4: Global Client Reach */}
              <circle cx="1260" cy="380" r="4.5" fill="#ffffff" stroke="var(--brand-green-500, #49A429)" strokeWidth="2" />
              <circle cx="1260" cy="380" r="10" stroke="var(--brand-green-500, #49A429)" strokeWidth="1" opacity="0.3" />
            </g>

            {/* Geometric Career Stepping Vectors (Right Side Accent) */}
            <g opacity="0.35" stroke="var(--brand-green-500, #49A429)" strokeWidth="1.2">
              <path d="M 1080 320 L 1120 320 L 1120 280 L 1160 280 L 1160 240 L 1200 240" strokeDasharray="3 3" />
              <circle cx="1080" cy="320" r="3" fill="var(--brand-green-500, #49A429)" />
              <circle cx="1200" cy="240" r="3" fill="var(--brand-green-500, #49A429)" />
            </g>
          </svg>
        </div>

        <CompanyHero
          variant="light"
          motif="talent"
          breadcrumbs={[
            { label: 'Home', route: '/' },
            { label: 'Company', route: '/about-hexalearn' },
            { label: 'Careers & Culture' }
          ]}
          eyebrow={{
            text: 'CAREERS & CULTURE AT HEXALEARN',
            icon: <Users size={14} color="var(--brand-green-500, #49A429)" />
          }}
          headline={
            <>
              Build Work That Matters.<br />
              Grow With People Who Care About the Craft.
            </>
          }
          description={
            <>
              HexaLearn brings together instructional designers, full-stack software engineers, 3D animators, and QA specialists to build mission-critical learning and technology solutions for global enterprise organizations.
            </>
          }
          primaryAction={{
            label: 'View Open Roles',
            onClick: scrollToOpenings,
            icon: <ArrowRight size={15} />
          }}
          secondaryAction={{
            label: 'Share Your Profile',
            onClick: scrollToGeneralProfile
          }}
          onNavigate={onNavigate}
          sideContent={
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              border: '1px solid var(--border-light, #e2e8f0)',
              padding: '1.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
              boxShadow: '0 8px 30px rgba(0, 18, 56, 0.05)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{ 
                position: 'absolute', 
                top: 0, 
                left: 0, 
                right: 0, 
                height: '4px', 
                background: 'linear-gradient(90deg, var(--brand-green-500, #49A429), var(--brand-cyan-300, #67C84A))' 
              }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-green-500, #49A429)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  PRACTITIONER ENVIRONMENT
                </div>
                <span style={{ fontSize: '0.72rem', padding: '0.2rem 0.55rem', borderRadius: '4px', backgroundColor: 'var(--bg-secondary, #f8fafc)', color: 'var(--text-muted, #64748b)', fontWeight: 600 }}>
                  Bhubaneswar · Noida · Hybrid
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                <div style={{ padding: '0.85rem', backgroundColor: 'var(--bg-secondary, #f8fafc)', borderRadius: '8px', border: '1px solid var(--border-light, #e2e8f0)' }}>
                  <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)' }}>Direct Ownership</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary, #334155)', marginTop: '0.15rem' }}>Practitioner ownership with minimal bureaucracy</div>
                </div>
                <div style={{ padding: '0.85rem', backgroundColor: 'var(--bg-secondary, #f8fafc)', borderRadius: '8px', border: '1px solid var(--border-light, #e2e8f0)' }}>
                  <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)' }}>Global Reach</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary, #334155)', marginTop: '0.15rem' }}>North America, Europe & APAC clients</div>
                </div>
                <div style={{ padding: '0.85rem', backgroundColor: 'var(--bg-secondary, #f8fafc)', borderRadius: '8px', border: '1px solid var(--border-light, #e2e8f0)' }}>
                  <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)' }}>Modern Stack</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary, #334155)', marginTop: '0.15rem' }}>React, WebGL, 3D & Cloud microservices</div>
                </div>
                <div style={{ padding: '0.85rem', backgroundColor: 'var(--bg-secondary, #f8fafc)', borderRadius: '8px', border: '1px solid var(--border-light, #e2e8f0)' }}>
                  <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)' }}>Quality Focus</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary, #334155)', marginTop: '0.15rem' }}>WCAG AA & ISO-governed standards</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--text-muted, #64748b)', borderTop: '1px solid var(--border-light, #e2e8f0)', paddingTop: '0.75rem' }}>
                <Globe2 size={14} color="var(--brand-green-500, #49A429)" />
                <span>Multi-disciplinary teams delivering production enterprise systems</span>
              </div>
            </div>
          }
        />
      </div>

      {/* =========================================================================
          02. CURRENT OPPORTUNITIES (OPEN ROLES CARD DESIGN)
          ========================================================================= */}
      <section id="current-opportunities" className="section" style={{ backgroundColor: '#ffffff', padding: '5rem 0 5.5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <div style={{ maxWidth: '640px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-green-500, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  OPEN ROLES
                </span>
                <span style={{ 
                  fontSize: '0.72rem', 
                  fontWeight: 700, 
                  padding: '0.15rem 0.6rem', 
                  borderRadius: '999px', 
                  backgroundColor: 'rgba(73, 164, 41, 0.1)', 
                  color: 'var(--brand-green-500, #49A429)',
                  border: '1px solid rgba(73, 164, 41, 0.2)'
                }}>
                  {filteredJobs.length} {filteredJobs.length === 1 ? 'opportunity' : 'opportunities'}
                </span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.8rem, 2.9vw, 2.4rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.4rem 0', letterSpacing: '-0.02em' }}>
                Find Your Next Opportunity
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55, margin: 0 }}>
                Explore current openings across our learning, engineering, multimedia, and quality teams.
              </p>
            </div>

            {/* Lightweight Accessible Category Filter */}
            <div role="tablist" aria-label="Job Department Filters" style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              {[
                { label: 'All Roles', value: 'ALL' },
                { label: 'eLearning', value: 'eLearning' },
                { label: 'Engineering', value: 'Software' },
                { label: 'Marketing', value: 'Marketing' },
                { label: 'Multimedia', value: 'Multimedia' },
                { label: 'QA', value: 'QA' }
              ].map(tab => {
                const isActive = selectedDepartmentFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedDepartmentFilter(tab.value)}
                    style={{
                      padding: '0.45rem 0.95rem',
                      borderRadius: '6px',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                      border: isActive ? '1.5px solid var(--brand-green-500, #49A429)' : '1px solid var(--border-light, #cbd5e1)',
                      backgroundColor: isActive ? 'var(--brand-green-500, #49A429)' : '#ffffff',
                      color: isActive ? '#ffffff' : 'var(--brand-navy-950, #000c22)',
                      boxShadow: isActive ? '0 2px 6px rgba(73, 164, 41, 0.2)' : 'none'
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredJobs.length === 0 ? (
            <div style={{ padding: '3.5rem 2rem', textAlign: 'center', backgroundColor: 'var(--bg-secondary, #f8fafc)', borderRadius: '12px', border: '1px solid var(--border-light, #e2e8f0)' }}>
              <p style={{ color: 'var(--text-secondary, #334155)', fontSize: '0.95rem', margin: '0 0 1rem 0' }}>
                No active openings in this specific department right now.
              </p>
              <button onClick={() => setSelectedDepartmentFilter('ALL')} className="btn btn-secondary" style={{ fontSize: '0.85rem' }}>
                View All Openings
              </button>
            </div>
          ) : (
            <div 
              style={{ 
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
                gap: '1.5rem'
              }}
              className="open-roles-card-grid"
            >
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="role-card-item"
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    border: '1px solid var(--border-light, #e2e8f0)',
                    padding: '2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1.25rem',
                    boxShadow: '0 4px 18px rgba(0, 18, 56, 0.03)',
                    transition: 'transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  {/* Subtle Top Accent on Card */}
                  <div style={{ 
                    position: 'absolute', 
                    top: 0, 
                    left: 0, 
                    right: 0, 
                    height: '3px', 
                    backgroundColor: 'var(--brand-green-500, #49A429)' 
                  }} />

                  <div>
                    {/* Top Tag & ID */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', gap: '0.5rem' }}>
                      <span style={{ 
                        fontSize: '0.75rem', 
                        fontWeight: 800, 
                        padding: '0.25rem 0.65rem', 
                        borderRadius: '4px', 
                        backgroundColor: 'rgba(73, 164, 41, 0.08)', 
                        color: 'var(--brand-green-500, #49A429)' 
                      }}>
                        {job.department}
                      </span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted, #64748b)', fontWeight: 600 }}>
                        {job.type}
                      </span>
                    </div>

                    {/* Job Title */}
                    <h3 style={{ margin: '0 0 0.6rem 0', fontSize: '1.25rem', fontWeight: 800, lineHeight: 1.3, letterSpacing: '-0.01em' }}>
                      <button
                        onClick={() => onNavigate(`/company/careers/${job.slug}`)}
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: 0,
                          textAlign: 'left',
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                          fontSize: 'inherit',
                          fontWeight: 'inherit',
                          color: 'var(--brand-navy-950, #000c22)',
                          transition: 'color 0.15s ease'
                        }}
                        className="role-card-title-btn"
                      >
                        {job.title}
                      </button>
                    </h3>

                    {/* Location & Experience Chips */}
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.82rem', color: 'var(--text-muted, #64748b)', marginBottom: '0.85rem' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <MapPin size={14} color="var(--brand-green-500, #49A429)" />
                        {job.location}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Clock size={14} color="var(--brand-green-500, #49A429)" />
                        {job.experience}
                      </span>
                    </div>

                    {/* Role Summary */}
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: 0 }}>
                      {job.summary}
                    </p>
                  </div>

                  {/* Card Bottom CTA */}
                  <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-light, #f1f5f9)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted, #64748b)' }}>
                      Ref: {job.id}
                    </span>

                    <button
                      onClick={() => onNavigate(`/company/careers/${job.slug}`)}
                      className="role-card-action-btn"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        padding: '0.55rem 1.15rem',
                        borderRadius: '6px',
                        backgroundColor: 'var(--bg-secondary, #f8fafc)',
                        border: '1px solid var(--border-light, #cbd5e1)',
                        color: 'var(--brand-navy-950, #000c22)',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      <span>View role</span>
                      <ArrowRight size={14} color="var(--brand-green-500, #49A429)" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          03. A CULTURE BUILT AROUND THE WORK (DARK IMMERSIVE SECTION + CONNECTED LINE GRAPHIC)
          ========================================================================= */}
      <section 
        style={{ 
          background: 'linear-gradient(180deg, var(--brand-navy-950, #000c22) 0%, #001738 100%)', 
          color: '#ffffff', 
          padding: '6rem 0', 
          position: 'relative',
          overflow: 'hidden',
          borderTop: '1px solid rgba(73, 164, 41, 0.25)',
          borderBottom: '1px solid rgba(73, 164, 41, 0.25)'
        }}
      >
        {/* Subtle Ambient Radial Glow */}
        <div style={{
          position: 'absolute',
          top: '10%',
          right: '15%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(73, 164, 41, 0.1) 0%, rgba(0, 12, 34, 0) 70%)',
          pointerEvents: 'none',
          zIndex: 0
        }} />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '720px', marginBottom: '4rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-green-400, #10b981)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>
              LIFE AT HEXALEARN
            </div>
            <h2 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.6rem)', color: '#ffffff', fontWeight: 800, margin: '0 0 0.75rem 0', letterSpacing: '-0.02em' }}>
              A Culture Built Around the Work
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0 }}>
              We believe exceptional software, interactive media, and digital learning experiences come from focused teams, clear ownership, and genuine respect for practitioner craft.
            </p>
          </div>

          {/* Desktop Connected Path Graphic (Horizontal) */}
          <div className="culture-connected-track-desktop" style={{ position: 'relative', marginBottom: '2.5rem' }}>
            <div style={{
              position: 'absolute',
              top: '24px',
              left: '12%',
              right: '12%',
              height: '2px',
              background: 'linear-gradient(90deg, rgba(73, 164, 41, 0.3) 0%, var(--brand-green-400, #10b981) 50%, rgba(73, 164, 41, 0.3) 100%)',
              zIndex: 1
            }} />
          </div>

          {/* 4 Connected Culture Cards */}
          <div className="culture-cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.75rem', position: 'relative', zIndex: 2 }}>
            {CULTURE_PRINCIPLES.map((principle, idx) => (
              <div
                key={idx}
                className="culture-principle-card"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  borderRadius: '12px',
                  padding: '2.25rem 1.85rem',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderTop: '3px solid var(--brand-green-400, #10b981)',
                  backdropFilter: 'blur(8px)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  position: 'relative'
                }}
              >
                {/* Visual Connected Node Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ 
                    width: '44px', 
                    height: '44px', 
                    borderRadius: '50%', 
                    backgroundColor: 'rgba(16, 185, 129, 0.12)', 
                    border: '1.5px solid var(--brand-green-400, #10b981)',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    boxShadow: '0 0 16px rgba(16, 185, 129, 0.25)'
                  }}>
                    {principle.icon}
                  </div>
                  <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--brand-green-400, #10b981)', fontFamily: 'monospace' }}>
                    {principle.num}
                  </span>
                </div>

                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-green-400, #10b981)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.2rem' }}>
                    {principle.tagline}
                  </div>
                  <h3 style={{ fontSize: '1.25rem', color: '#ffffff', fontWeight: 800, margin: 0 }}>
                    {principle.title}
                  </h3>
                </div>

                <p style={{ fontSize: '0.88rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.6, margin: 0 }}>
                  {principle.description}
                </p>

                <div style={{ marginTop: 'auto', paddingTop: '0.85rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {principle.highlights.map((h, hIdx) => (
                    <div key={hIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: '#cbd5e1' }}>
                      <CheckCircle2 size={12} color="var(--brand-green-400, #10b981)" style={{ flexShrink: 0 }} />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ 
            marginTop: '3rem', 
            textAlign: 'center',
            fontSize: '0.82rem',
            color: 'var(--text-inverse-muted, #94a3b8)'
          }}>
            A collaborative environment where craftsmanship, cross-functional pods, and client outcomes lead every initiative.
          </div>
        </div>
      </section>

      {/* =========================================================================
          04. EXPLORE OUR PRACTICE AREAS (EDITORIAL 3 + 2 DISCIPLINE ECOSYSTEM)
          ========================================================================= */}
      <section className="section" style={{ backgroundColor: '#ffffff', padding: '5.5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '720px', marginBottom: '3.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-green-500, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
              OUR DISCIPLINES
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.65rem 0', letterSpacing: '-0.02em' }}>
              Explore Our Practice Areas
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              Whether your expertise is in pedagogy, software engineering, 3D visualization, digital growth, or quality engineering, HexaLearn offers structured environments to practice and grow in your specialty.
            </p>
          </div>

          {/* Editorial 3 + 2 Grid Layout */}
          <div className="practice-areas-editorial-container" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            
            {/* Row 1: 3 Primary Tech & Creative Practices */}
            <div 
              style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(3, 1fr)', 
                gap: '1.75rem' 
              }} 
              className="practices-row-three"
            >
              {PRACTICE_AREAS.slice(0, 3).map((practice) => (
                <div
                  key={practice.id}
                  className="practice-discipline-card"
                  style={{
                    backgroundColor: 'var(--bg-secondary, #f8fafc)',
                    borderRadius: '14px',
                    padding: '2rem',
                    border: '1px solid var(--border-light, #e2e8f0)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.15rem',
                    boxShadow: '0 4px 18px rgba(0, 18, 56, 0.025)',
                    transition: 'transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ 
                      width: '44px', 
                      height: '44px', 
                      borderRadius: '10px', 
                      backgroundColor: '#ffffff', 
                      border: '1px solid var(--border-light, #e2e8f0)',
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      boxShadow: '0 2px 6px rgba(0, 18, 56, 0.04)'
                    }}>
                      {practice.icon}
                    </div>
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, padding: '0.25rem 0.6rem', borderRadius: '999px', backgroundColor: 'rgba(73, 164, 41, 0.09)', color: 'var(--brand-green-500, #49A429)' }}>
                      {practice.badge}
                    </span>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted, #64748b)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                      {practice.category}
                    </div>
                    <h3 style={{ fontSize: '1.2rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: 0, lineHeight: 1.3 }}>
                      {practice.discipline}
                    </h3>
                  </div>

                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55, margin: 0 }}>
                    {practice.summary}
                  </p>

                  <div style={{ marginTop: 'auto', paddingTop: '0.9rem', borderTop: '1px solid var(--border-light, #e2e8f0)' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      Core Opportunities & Focus:
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {practice.focusAreas.map((area, aIdx) => (
                        <div key={aIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.8rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.4 }}>
                          <CheckCircle2 size={12} color="var(--brand-green-500, #49A429)" style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span>{area}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Row 2: 2 Strategic Practices (Digital Marketing & QA / Accessibility) */}
            <div 
              style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(2, 1fr)', 
                gap: '1.75rem',
                maxWidth: '920px',
                width: '100%',
                margin: '0 auto'
              }} 
              className="practices-row-two"
            >
              {PRACTICE_AREAS.slice(3, 5).map((practice) => (
                <div
                  key={practice.id}
                  className="practice-discipline-card"
                  style={{
                    backgroundColor: 'var(--bg-secondary, #f8fafc)',
                    borderRadius: '14px',
                    padding: '2rem',
                    border: '1px solid var(--border-light, #e2e8f0)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.15rem',
                    boxShadow: '0 4px 18px rgba(0, 18, 56, 0.025)',
                    transition: 'transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ 
                      width: '44px', 
                      height: '44px', 
                      borderRadius: '10px', 
                      backgroundColor: '#ffffff', 
                      border: '1px solid var(--border-light, #e2e8f0)',
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      boxShadow: '0 2px 6px rgba(0, 18, 56, 0.04)'
                    }}>
                      {practice.icon}
                    </div>
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, padding: '0.25rem 0.6rem', borderRadius: '999px', backgroundColor: 'rgba(73, 164, 41, 0.09)', color: 'var(--brand-green-500, #49A429)' }}>
                      {practice.badge}
                    </span>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted, #64748b)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                      {practice.category}
                    </div>
                    <h3 style={{ fontSize: '1.2rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: 0, lineHeight: 1.3 }}>
                      {practice.discipline}
                    </h3>
                  </div>

                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55, margin: 0 }}>
                    {practice.summary}
                  </p>

                  <div style={{ marginTop: 'auto', paddingTop: '0.9rem', borderTop: '1px solid var(--border-light, #e2e8f0)' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      Core Opportunities & Focus:
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {practice.focusAreas.map((area, aIdx) => (
                        <div key={aIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.8rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.4 }}>
                          <CheckCircle2 size={12} color="var(--brand-green-500, #49A429)" style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span>{area}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          05. GROWTH, LEARNING & OWNERSHIP (SPLIT LAYOUT WITH ARCHITECTURAL LINE GRAPHIC)
          ========================================================================= */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', padding: '5.5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '720px', marginBottom: '3.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-green-500, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
              PROFESSIONAL TRAJECTORY
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.65rem 0', letterSpacing: '-0.02em' }}>
              Keep Learning. Take Ownership. Build Your Career.
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              Professional progression at HexaLearn is centered around practical problem solving, craftsmanship, and the depth of contribution you bring to our clients and peers.
            </p>
          </div>

          {/* 2-Column Split: Left = 3 Pillars, Right = High-Precision Rectangular Architectural Trajectory Graphic */}
          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: '1.25fr 1fr', 
              gap: '2.5rem', 
              alignItems: 'stretch' 
            }} 
            className="trajectory-split-grid"
          >
            
            {/* Left: 3 Progression Pillars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {GROWTH_PILLARS.map((pillar, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    padding: '1.75rem 2rem',
                    border: '1px solid var(--border-light, #e2e8f0)',
                    borderLeft: '4px solid var(--brand-green-500, #49A429)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                    boxShadow: '0 4px 18px rgba(0, 18, 56, 0.02)',
                    transition: 'transform 0.15s ease, box-shadow 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ 
                        width: '38px', 
                        height: '38px', 
                        borderRadius: '8px', 
                        backgroundColor: 'rgba(73, 164, 41, 0.08)', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center' 
                      }}>
                        {pillar.icon}
                      </div>
                      <div>
                        <h3 style={{ fontSize: '1.2rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: 0 }}>
                          {pillar.title}
                        </h3>
                        <div style={{ fontSize: '0.75rem', color: 'var(--brand-green-500, #49A429)', fontWeight: 700 }}>
                          {pillar.subtitle}
                        </div>
                      </div>
                    </div>

                    <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted, #64748b)', fontFamily: 'monospace', letterSpacing: '0.05em' }}>
                      STAGE 0{idx + 1}
                    </span>
                  </div>

                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55, margin: 0 }}>
                    {pillar.description}
                  </p>

                  <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--border-light, #f1f5f9)', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {pillar.bulletPoints.map((pt, pIdx) => (
                      <div key={pIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.82rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.45 }}>
                        <CheckCircle2 size={13} color="var(--brand-green-500, #49A429)" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Bespoke Rectangular Vector Circuitry & Capability Schematic */}
            <div 
              style={{
                backgroundColor: 'var(--brand-navy-950, #000c22)',
                borderRadius: '16px',
                border: '1.5px solid rgba(73, 164, 41, 0.3)',
                padding: '2rem',
                color: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 12px 40px rgba(0, 12, 34, 0.2)'
              }}
              className="trajectory-schematic-card"
            >
              {/* Background Precision Grid */}
              <div 
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: 'radial-gradient(rgba(73, 164, 41, 0.15) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                  opacity: 0.6,
                  pointerEvents: 'none'
                }} 
              />

              {/* Schematic Header */}
              <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '1.25rem' }}>
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-green-400, #10b981)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.2rem' }}>
                    CAPABILITY ARCHITECTURE
                  </div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff' }}>
                    Practitioner Progression Circuit
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.7rem', color: 'var(--brand-green-400, #10b981)', padding: '0.25rem 0.55rem', borderRadius: '4px', backgroundColor: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.3)', fontFamily: 'monospace' }}>
                  <span>STATUS: ACTIVE</span>
                </div>
              </div>

              {/* Precision Rectangular Line Vector Diagram */}
              <div style={{ position: 'relative', zIndex: 1, margin: '1.5rem 0', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg 
                  viewBox="0 0 420 280" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ width: '100%', height: 'auto', maxHeight: '280px' }}
                >
                  {/* Outer Bounding Circuit Track */}
                  <rect x="15" y="15" width="390" height="250" rx="8" stroke="rgba(73, 164, 41, 0.25)" strokeWidth="1.5" strokeDasharray="6 4" />
                  
                  {/* Corner Accent Brackets */}
                  <path d="M15 35V15H35" stroke="var(--brand-green-400, #10b981)" strokeWidth="2.5" />
                  <path d="M405 35V15H385" stroke="var(--brand-green-400, #10b981)" strokeWidth="2.5" />
                  <path d="M15 245V265H35" stroke="var(--brand-green-400, #10b981)" strokeWidth="2.5" />
                  <path d="M405 245V265H385" stroke="var(--brand-green-400, #10b981)" strokeWidth="2.5" />

                  {/* Stage 1: LEARN Node */}
                  <rect x="40" y="45" width="100" height="50" rx="6" fill="rgba(0, 23, 56, 0.9)" stroke="var(--brand-green-400, #10b981)" strokeWidth="1.5" />
                  <text x="52" y="68" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="sans-serif">01. LEARN</text>
                  <text x="52" y="83" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">Modern Toolchains</text>
                  
                  {/* Bus Line 1 to 2 */}
                  <path d="M140 70H185V140H220" stroke="var(--brand-green-400, #10b981)" strokeWidth="2" />
                  <circle cx="140" cy="70" r="3.5" fill="var(--brand-green-400, #10b981)" />
                  <circle cx="220" cy="140" r="3.5" fill="var(--brand-green-400, #10b981)" />

                  {/* Stage 2: CONTRIBUTE Node */}
                  <rect x="220" y="115" width="160" height="50" rx="6" fill="rgba(0, 23, 56, 0.9)" stroke="var(--brand-green-400, #10b981)" strokeWidth="1.5" />
                  <text x="232" y="138" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="sans-serif">02. CONTRIBUTE</text>
                  <text x="232" y="153" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">Team Delivery & Ownership</text>

                  {/* Bus Line 2 to 3 */}
                  <path d="M300 165V205H170" stroke="var(--brand-green-400, #10b981)" strokeWidth="2" />
                  <circle cx="300" cy="165" r="3.5" fill="var(--brand-green-400, #10b981)" />
                  <circle cx="170" cy="205" r="3.5" fill="var(--brand-green-400, #10b981)" />

                  {/* Stage 3: GROW & LEAD Node */}
                  <rect x="40" y="180" width="130" height="50" rx="6" fill="rgba(16, 185, 129, 0.15)" stroke="var(--brand-green-400, #10b981)" strokeWidth="2" />
                  <text x="52" y="203" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="sans-serif">03. GROW & LEAD</text>
                  <text x="52" y="218" fill="#34d399" fontSize="8.5" fontWeight="700" fontFamily="monospace">Specialist / Tech Lead</text>

                  {/* Telemetry Indicator Pulse */}
                  <circle cx="370" cy="55" r="4" fill="var(--brand-green-400, #10b981)">
                    <animate attributeName="opacity" values="1;0.2;1" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <text x="290" y="58" fill="#64748b" fontSize="8" fontFamily="monospace">SYNC ACTIVE</text>
                </svg>
              </div>

              {/* Schematic Footer / Metrics */}
              <div style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '1rem' }}>
                <div style={{ padding: '0.65rem', backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '6px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--brand-green-400, #10b981)', fontWeight: 700 }}>EVALUATION</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#ffffff', marginTop: '0.1rem' }}>Craftsmanship & Output</div>
                </div>
                <div style={{ padding: '0.65rem', backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '6px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--brand-green-400, #10b981)', fontWeight: 700 }}>TRAJECTORY</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#ffffff', marginTop: '0.1rem' }}>Specialist & Lead Tracks</div>
                </div>
              </div>
            </div>

          </div>

          {/* Transparent Policy Note */}
          <div style={{ 
            marginTop: '2.5rem', 
            padding: '1.1rem 1.5rem', 
            backgroundColor: '#ffffff', 
            borderRadius: '8px', 
            border: '1px solid var(--border-light, #e2e8f0)',
            fontSize: '0.82rem',
            color: 'var(--text-muted, #64748b)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <Lock size={14} color="var(--brand-green-500, #49A429)" style={{ flexShrink: 0 }} />
            <span>Specific professional development opportunities, tooling arrangements, and project assignments may vary by role, practice team, and client requirements.</span>
          </div>
        </div>
      </section>

      {/* =========================================================================
          06. WHAT TO EXPECT WHEN YOU APPLY (HIRING JOURNEY)
          ========================================================================= */}
      <section className="section" style={{ backgroundColor: '#ffffff', padding: '5.5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '720px', marginBottom: '3.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-green-500, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
              TRANSPARENT PROCESS
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.65rem 0', letterSpacing: '-0.02em' }}>
              What to Expect When You Apply
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              We respect your time. Our hiring process is designed to evaluate practical capabilities and team alignment through clear, transparent conversations.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', position: 'relative' }}>
            {HIRING_STAGES.map((stg, sIdx) => (
              <div
                key={sIdx}
                style={{
                  backgroundColor: 'var(--bg-secondary, #f8fafc)',
                  borderRadius: '12px',
                  padding: '2rem 1.75rem',
                  border: '1px solid var(--border-light, #e2e8f0)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem',
                  boxShadow: '0 4px 16px rgba(0, 18, 56, 0.03)',
                  position: 'relative'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ 
                    width: '40px', 
                    height: '40px', 
                    borderRadius: '8px', 
                    backgroundColor: '#ffffff', 
                    border: '1px solid var(--border-light, #e2e8f0)',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center' 
                  }}>
                    {stg.icon}
                  </div>
                  <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--brand-green-500, #49A429)', fontFamily: 'monospace' }}>
                    {stg.step}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.18rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: 0 }}>
                  {stg.title}
                </h3>

                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55, margin: 0 }}>
                  {stg.desc}
                </p>
              </div>
            ))}
          </div>

          <div style={{ 
            marginTop: '2rem', 
            padding: '0.85rem 1.25rem', 
            backgroundColor: 'var(--bg-secondary, #f8fafc)', 
            borderRadius: '8px', 
            border: '1px solid var(--border-light, #e2e8f0)',
            fontSize: '0.82rem',
            color: 'var(--text-muted, #64748b)',
            display: 'inline-block'
          }}>
            Note: The evaluation steps and timeline may vary depending on the seniority, discipline, and nature of the role.
          </div>
        </div>
      </section>

      {/* =========================================================================
          07. FUTURE OPPORTUNITIES / TALENT POOL WORKFLOW
          ========================================================================= */}
      <section id="general-profile-section" style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', padding: '5.5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container" style={{ maxWidth: '840px' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--brand-green-500, #49A429)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
              <UserCheck size={14} />
              <span>GENERAL TALENT POOL</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.75rem 0', letterSpacing: '-0.02em' }}>
              Don't see the right role today?
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, maxWidth: '640px', margin: '0 auto' }}>
              Your next opportunity may not be open yet. Share your profile and areas of interest so we can consider your experience when relevant opportunities arise.
            </p>
          </div>

          <CareerForm
            mode="general_profile"
            onNavigate={onNavigate}
          />
        </div>
      </section>

      <style>{`
        .culture-connected-track-desktop {
          display: block;
        }

        .role-card-item:hover {
          transform: translateY(-3px) !important;
          box-shadow: 0 10px 30px rgba(0, 18, 56, 0.08) !important;
          border-color: rgba(73, 164, 41, 0.4) !important;
        }

        .role-card-item:hover .role-card-title-btn {
          color: var(--brand-green-500, #49A429) !important;
        }

        .role-card-item:hover .role-card-action-btn {
          background-color: var(--brand-green-500, #49A429) !important;
          color: #ffffff !important;
          border-color: var(--brand-green-500, #49A429) !important;
        }

        .role-card-item:hover .role-card-action-btn svg {
          color: #ffffff !important;
        }

        .practice-discipline-card:hover {
          transform: translateY(-3px) !important;
          box-shadow: 0 10px 30px rgba(0, 18, 56, 0.06) !important;
          border-color: rgba(73, 164, 41, 0.35) !important;
        }

        @media (max-width: 992px) {
          .trajectory-split-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .practices-row-three {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .practices-row-two {
            grid-template-columns: repeat(2, 1fr) !important;
            max-width: 100% !important;
          }
        }

        @media (max-width: 768px) {
          .practices-row-three,
          .practices-row-two {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .open-roles-card-grid {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .role-card-item {
            padding: 1.5rem 1.25rem !important;
          }
          .culture-connected-track-desktop {
            display: none !important;
          }
          .culture-cards-grid {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .culture-principle-card::after {
            content: '';
            position: absolute;
            bottom: -1.25rem;
            left: 24px;
            width: 2px;
            height: 1.25rem;
            background-color: var(--brand-green-400, #10b981);
            opacity: 0.5;
          }
          .culture-principle-card:last-child::after {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};
