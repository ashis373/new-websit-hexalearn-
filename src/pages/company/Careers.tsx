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
import { CareersHeroGraphic } from '../../components/ui/CareersHeroGraphic';
import { JOB_OPENINGS_DATA, JobOpening } from '../../data/careersData';
import { fetchCimsJobs } from '../../services/cimsJobs';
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
    tagline: 'Direct responsibility',
    description: 'We encourage practitioners to understand the problem, take direct responsibility for their work, and follow solutions through to successful delivery without multi-layered bureaucracy.',
    icon: <Target size={20} color="var(--brand-green-400, #10b981)" />,
    highlights: ['End-to-end accountability', 'Autonomous problem solving', 'Delivery focus']
  },
  {
    num: '02',
    title: 'Learn by doing',
    tagline: 'Hands-on evolution',
    description: 'Real client projects, modern technologies, and multidisciplinary squads create continuous opportunities to develop practical, high-value skills that advance your career.',
    icon: <GraduationCap size={20} color="var(--brand-green-400, #10b981)" />,
    highlights: ['Modern tech & toolchains', 'Real enterprise challenges', 'Practical skill expansion']
  },
  {
    num: '03',
    title: 'Work across disciplines',
    tagline: 'Collaborative squads',
    description: 'eLearning specialists, full-stack engineers, visual designers, 3D artists, and QA practitioners contribute directly in integrated teams to build cohesive digital products.',
    icon: <Layers size={20} color="var(--brand-green-400, #10b981)" />,
    highlights: ['Cross-functional teams', 'Direct peer collaboration', 'Zero departmental silos']
  },
  {
    num: '04',
    title: 'Care about the craft',
    tagline: 'Excellence as standard',
    description: 'Quality, accessibility conformance, usability, maintainability, and measurable client outcomes matter equally alongside execution speed.',
    icon: <BadgeCheck size={20} color="var(--brand-green-400, #10b981)" />,
    highlights: ['WCAG AA compliance focus', 'Clean, scalable architectures', 'Pride in execution quality']
  }
];

// 04. Practice Areas (5 Core Disciplines)
const PRACTICE_AREAS = [
  {
    id: 'elearning',
    discipline: 'eLearning & LXD',
    category: 'Pedagogy, branching scenarios, and enterprise learning architectures.',
    badge: 'LXD & Pedagogy',
    icon: <GraduationCap size={20} color="#0284c7" />,
    summary: 'We build structured instructional frameworks, engaging branching scenarios, and high-impact digital learning programs for global enterprise organizations.',
    focusAreas: [
      'Instructional design & storyboarding',
      'SCORM, cmi5, & xAPI telemetry',
      'Articulate 360 (Storyline & Rise)',
      'Gamified & microlearning pathways'
    ]
  },
  {
    id: 'software',
    discipline: 'Software Engineering',
    category: 'Full-stack web applications, microservices, and cloud architectures.',
    badge: 'React · Node.js · Cloud',
    icon: <Code2 size={20} color="#0284c7" />,
    summary: 'Architect resilient web applications, custom learning platforms, and high-throughput enterprise APIs built on modern React, Node.js, and cloud ecosystems.',
    focusAreas: [
      'React & TypeScript frontend systems',
      'Node.js & scalable microservices',
      'Enterprise REST & GraphQL APIs',
      'Secure SDLC & CI/CD workflows'
    ]
  },
  {
    id: 'multimedia',
    discipline: 'Multimedia',
    category: '3D simulation, WebGL, motion design, and interactive visual craft.',
    badge: '3D Simulation & Motion',
    icon: <Palette size={20} color="#0284c7" />,
    summary: 'Produce photorealistic 3D machinery models, kinetic motion graphics, and interactive WebGL assets for immersive technical simulation and training.',
    focusAreas: [
      '3D modeling, rigging & rendering',
      'Real-time WebGL & Three.js',
      'Motion design & kinetic typography',
      'Interactive industrial simulations'
    ]
  },
  {
    id: 'marketing',
    discipline: 'Digital Growth',
    category: 'Search strategy, content optimization, technical audits, and analytics.',
    badge: 'Search & Performance',
    icon: <TrendingUp size={20} color="#0284c7" />,
    summary: 'Build digital growth engines through high-precision SEO, authoritative technical content, data analytics, and conversion-focused experiences.',
    focusAreas: [
      'Technical SEO & website audits',
      'Content strategy & optimization',
      'Analytics & performance tracking',
      'Digital campaigns & growth'
    ]
  },
  {
    id: 'qa',
    discipline: 'Quality Assurance',
    category: 'Automated test suites, accessibility compliance, and package verification.',
    badge: 'Automation & Audits',
    icon: <ShieldCheck size={20} color="#0284c7" />,
    summary: 'Rigorous end-to-end automation, screen reader accessibility audits, and cross-platform verification to ensure defect-free, compliant enterprise solutions.',
    focusAreas: [
      'Automated E2E testing (Playwright)',
      'WCAG, ADA, and 508 compliance auditing',
      'SCORM, cmi5, & xAPI package testing',
      'Cross-browser & multi-LMS audits'
    ]
  }
];

// 05. Growth & Learning Pillars
const GROWTH_PILLARS = [
  {
    title: 'Learn',
    subtitle: 'Continuous evolution',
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
    subtitle: 'Meaningful ownership',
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
    subtitle: 'Long-term trajectory',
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
    title: 'Discuss the work',
    icon: <FileSearch size={20} color="var(--brand-green-500, #49A429)" />,
    desc: 'Participate in a role-specific practical, portfolio review, or technical discussion with practice leads who do the actual work.'
  },
  {
    step: '04',
    title: 'Next steps',
    icon: <CheckCircle2 size={20} color="var(--brand-green-500, #49A429)" />,
    desc: 'Candidates who progress through the discussions receive timely next-step communications and formal onboarding alignment.'
  }
];

export const CareersPage: React.FC<CareersPageProps> = ({
  onNavigate
}) => {
  const [jobsList, setJobsList] = useState(Object.values(JOB_OPENINGS_DATA));
  const activeJobsCount = jobsList.filter(j => j.status === 'ACTIVE').length || jobsList.length;
  const [selectedDepartmentFilter, setSelectedDepartmentFilter] = useState<string>('ALL');

  React.useEffect(() => {
    Telemetry.trackPageView('/company/careers');
    let mounted = true;
    fetchCimsJobs().then((liveJobs) => {
      if (!mounted || !liveJobs.length) return;
      setJobsList(
        liveJobs.map((j) => ({
          ...j,
          jobType: j.type || 'Full-Time',
          status: 'ACTIVE' as const
        })) as any
      );
    });
    return () => {
      mounted = false;
    };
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

  return (<div className="careers-wrapper" style={{ backgroundColor: '#ffffff', color: 'var(--text-primary, #001738)' }}>

    {/* =========================================================================
          01. HERO SECTION (With Bespoke Hero Career Blueprint Artwork)
          ========================================================================= */}
    <div style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--brand-navy-950, #000c22)' }}>
      <CompanyHero
        variant="authority"
        motif="talent"
        breadcrumbs={[
          { label: 'Home', route: '/' },
          { label: 'Company', route: '/about-hexalearn' },
          { label: 'Careers & culture' }
        ]}
        headline={
          <>
            Build work that matters<br />
            <span style={{
              background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Grow with high-impact teams
            </span>
          </>
        }
        description={
          <>
            HexaLearn brings together instructional designers, full-stack software engineers, multimedia artists, digital growth specialists, and QA engineers to build mission-critical learning and technology solutions for global enterprise organizations.
          </>
        }
        primaryAction={{
          label: 'View open roles',
          onClick: scrollToOpenings,
          icon: <ArrowRight size={15} />
        }}
        secondaryAction={{
          label: 'Share your profile',
          onClick: scrollToGeneralProfile
        }}
        onNavigate={onNavigate}
        sideContent={
          <CareersHeroGraphic
            onSelectDepartment={(dept) => {
              setSelectedDepartmentFilter(dept);
              scrollToOpenings();
            }}
            onNavigateToJobs={scrollToOpenings}
          />
        }
      />
    </div>

    {/* =========================================================================
          02. CURRENT OPPORTUNITIES (OPEN ROLES CARD DESIGN)
          ========================================================================= */}
    <section id="current-opportunities" className="section" style={{ backgroundColor: '#ffffff', padding: '5rem 0' }}>
      <div className="container-wide">
        <div style={{ maxWidth: '820px', margin: '0 auto 3rem auto', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '0.35rem 0.85rem', borderRadius: '999px', backgroundColor: 'rgba(0, 69, 147, 0.06)', border: '1px solid rgba(0, 69, 147, 0.15)', color: 'var(--brand-primary, #3E8F2A)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
            <Briefcase size={14} color="var(--brand-primary, #3E8F2A)" />
            <span style={{ color: 'var(--brand-primary, #3E8F2A)' }}>OPEN ROLES</span>
            <span style={{
              fontSize: '0.7rem',
              fontWeight: 700,
              padding: '0.1rem 0.5rem',
              borderRadius: '999px',
              backgroundColor: 'rgba(62, 143, 42, 0.12)',
              color: 'var(--brand-primary, #3E8F2A)',
              border: '1px solid rgba(62, 143, 42, 0.25)',
              marginLeft: '0.25rem'
            }}>
              {filteredJobs.length} {filteredJobs.length === 1 ? 'role' : 'roles'}
            </span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 2.9vw, 2.75rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.5rem 0', letterSpacing: '-0.02em' }}>Find your next opportunity</h2>
          <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: '0 auto 1.75rem auto', maxWidth: '640px' }}>
            Explore current openings across our learning, engineering, multimedia, and quality teams.
          </p>

          {/* Lightweight Accessible Category Filter Matching HexaLearn Services */}
          <div role="tablist" aria-label="Job department filters" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {[
              { label: 'All roles', value: 'ALL' },
              { label: 'eLearning & LXD', value: 'eLearning' },
              { label: 'Multimedia', value: 'Multimedia' },
              { label: 'Quality Assurance', value: 'QA' },
              { label: 'Digital Marketing', value: 'Digital' },
              { label: 'Business Development', value: 'Business' }
            ].map(tab => {
              const isActive = selectedDepartmentFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedDepartmentFilter(tab.value)}
                  style={{
                    padding: '0.5rem 1.1rem',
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
            <button onClick={() => setSelectedDepartmentFilter('ALL')} className="btn btn-secondary" style={{ fontSize: '0.85rem' }}>View all openings</button>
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
                <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-light, #f1f5f9)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', color: 'var(--text-secondary, #334155)', fontWeight: 700 }}>
                    <MapPin size={14} color="var(--brand-green-500, #49A429)" />
                    {job.location}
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
                    <ArrowRight size={14} className="role-card-arrow" />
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
        padding: '5rem 0',
        position: 'relative',
        overflow: 'hidden'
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
        <div style={{ maxWidth: '780px', margin: '0 auto 4rem auto', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '0.35rem 0.85rem', borderRadius: '999px', backgroundColor: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.35)', color: 'var(--brand-green-400, #10b981)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
            <Users size={14} color="var(--brand-green-400, #10b981)" />
            <span style={{ color: 'var(--brand-green-400, #10b981)' }}>LIFE AT HexaLearn</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)', color: '#ffffff', fontWeight: 800, margin: '0 0 0.75rem 0', letterSpacing: '-0.02em' }}>A culture built around the work</h2>
          <p style={{ fontSize: '1.125rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: '0 auto', maxWidth: '720px' }}>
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
          04. EXPLORE OUR PRACTICE AREAS (DELIVERY PRACTICE BLUEPRINT GRID CARDS)
          ========================================================================= */}
    <section className="section" style={{ backgroundColor: '#ffffff', padding: '5rem 0' }}>
      <div className="container-wide">
        {/* Centered Section Header */}
        <div style={{ maxWidth: '780px', margin: '0 auto 3.5rem auto', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '0.35rem 0.85rem', borderRadius: '999px', backgroundColor: 'rgba(0, 69, 147, 0.06)', border: '1px solid rgba(0, 69, 147, 0.15)', color: 'var(--brand-primary, #3E8F2A)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
            <GraduationCap size={14} color="var(--brand-primary, #3E8F2A)" />
            <span style={{ color: 'var(--brand-primary, #3E8F2A)' }}>OUR DISCIPLINES</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.75rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.75rem 0', letterSpacing: '-0.02em' }}>
            Explore our practice areas
          </h2>
          <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: '0 auto', maxWidth: '720px' }}>
            Whether your expertise is in pedagogy, software engineering, 3D visualization, digital growth, or quality assurance, HexaLearn offers structured environments to practice and grow in your specialty.
          </p>
        </div>

        {/* Blueprint Grid Layout (3 + 2 Practice Disciplines) */}
        <div className="practice-areas-editorial-container" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Row 1: 3 Primary Disciplines */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1.5rem'
            }}
            className="practices-row-three"
          >
            {PRACTICE_AREAS.slice(0, 3).map((practice, idx) => (
              <div
                key={practice.id}
                className="practice-discipline-card"
                style={{
                  backgroundColor: '#ffffff',
                  backgroundImage: 'radial-gradient(circle at 95% 10%, rgba(0, 210, 212, 0.16) 0%, rgba(56, 189, 248, 0.08) 35%, transparent 65%), linear-gradient(to right, rgba(0, 69, 147, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 69, 147, 0.05) 1px, transparent 1px)',
                  backgroundSize: '100% 100%, 20px 20px, 20px 20px',
                  borderRadius: '16px',
                  border: '1.5px solid #cbd5e1',
                  padding: '1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 10px 30px -10px rgba(0, 69, 147, 0.08)',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease'
                }}
              >
                <div>
                  {/* Top Eyebrow Tag Row */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      minHeight: '26px',
                      marginBottom: '0.45rem'
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: '#0284c7',
                        fontFamily: 'monospace',
                        letterSpacing: '0.08em'
                      }}
                    >
                      DISCIPLINE 0{idx + 1}
                    </span>
                    <span
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        color: 'var(--brand-navy-950, #000c22)',
                        backgroundColor: 'rgba(0, 210, 212, 0.12)',
                        border: '1px solid rgba(0, 210, 212, 0.3)',
                        padding: '0.18rem 0.55rem',
                        borderRadius: '999px'
                      }}
                    >
                      {practice.badge}
                    </span>
                  </div>

                  {/* Discipline Title */}
                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      color: '#0f172a',
                      margin: '0.2rem 0 0.45rem 0',
                      lineHeight: 1.3
                    }}
                  >
                    {practice.discipline}
                  </h3>

                  {/* Discipline Category / Scope */}
                  <p style={{ fontSize: '0.86rem', lineHeight: 1.55, color: '#475569', margin: '0 0 1rem 0' }}>
                    {practice.category}
                  </p>
                </div>

                {/* Card Bottom Details & Focus Capabilities */}
                <div
                  style={{
                    fontSize: '0.82rem',
                    color: '#64748b',
                    borderTop: '1px solid #e2e8f0',
                    paddingTop: '0.9rem',
                    marginTop: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.6rem'
                  }}
                >
                  <p style={{ fontSize: '0.82rem', lineHeight: 1.55, color: '#64748b', margin: 0 }}>
                    {practice.summary}
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.25rem' }}>
                    {practice.focusAreas.map((area, aIdx) => (
                      <div key={aIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: '#334155' }}>
                        <CheckCircle2 size={12} color="var(--brand-green-500, #49A429)" style={{ flexShrink: 0 }} />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2: 2 Strategic Disciplines */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1.5rem',
              maxWidth: '920px',
              width: '100%',
              margin: '0 auto'
            }}
            className="practices-row-two"
          >
            {PRACTICE_AREAS.slice(3, 5).map((practice, idx) => (
              <div
                key={practice.id}
                className="practice-discipline-card"
                style={{
                  backgroundColor: '#ffffff',
                  backgroundImage: 'radial-gradient(circle at 95% 10%, rgba(0, 210, 212, 0.16) 0%, rgba(56, 189, 248, 0.08) 35%, transparent 65%), linear-gradient(to right, rgba(0, 69, 147, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 69, 147, 0.05) 1px, transparent 1px)',
                  backgroundSize: '100% 100%, 20px 20px, 20px 20px',
                  borderRadius: '16px',
                  border: '1.5px solid #cbd5e1',
                  padding: '1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 10px 30px -10px rgba(0, 69, 147, 0.08)',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease'
                }}
              >
                <div>
                  {/* Top Eyebrow Tag Row */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      minHeight: '26px',
                      marginBottom: '0.45rem'
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: '#0284c7',
                        fontFamily: 'monospace',
                        letterSpacing: '0.08em'
                      }}
                    >
                      DISCIPLINE 0{idx + 4}
                    </span>
                    <span
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        color: 'var(--brand-navy-950, #000c22)',
                        backgroundColor: 'rgba(0, 210, 212, 0.12)',
                        border: '1px solid rgba(0, 210, 212, 0.3)',
                        padding: '0.18rem 0.55rem',
                        borderRadius: '999px'
                      }}
                    >
                      {practice.badge}
                    </span>
                  </div>

                  {/* Discipline Title */}
                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      color: '#0f172a',
                      margin: '0.2rem 0 0.45rem 0',
                      lineHeight: 1.3
                    }}
                  >
                    {practice.discipline}
                  </h3>

                  {/* Discipline Category / Scope */}
                  <p style={{ fontSize: '0.86rem', lineHeight: 1.55, color: '#475569', margin: '0 0 1rem 0' }}>
                    {practice.category}
                  </p>
                </div>

                {/* Card Bottom Details & Focus Capabilities */}
                <div
                  style={{
                    fontSize: '0.82rem',
                    color: '#64748b',
                    borderTop: '1px solid #e2e8f0',
                    paddingTop: '0.9rem',
                    marginTop: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.6rem'
                  }}
                >
                  <p style={{ fontSize: '0.82rem', lineHeight: 1.55, color: '#64748b', margin: 0 }}>
                    {practice.summary}
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.25rem' }}>
                    {practice.focusAreas.map((area, aIdx) => (
                      <div key={aIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: '#334155' }}>
                        <CheckCircle2 size={12} color="var(--brand-green-500, #49A429)" style={{ flexShrink: 0 }} />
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

    {/* =========================================================================
          06. WHAT TO EXPECT WHEN YOU APPLY (HIRING JOURNEY)
          ========================================================================= */}
    {/* <section className="section" style={{ backgroundColor: '#ffffff', padding: '5rem 0' }}>
      <div className="container-wide">
        <div style={{ maxWidth: '720px', marginBottom: '3.5rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-green-500, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
            TRANSPARENT PROCESS
          </div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.65rem 0', letterSpacing: '-0.02em' }}>What to expect when you apply</h2>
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
    </section> */}

    {/* =========================================================================
          07. FUTURE OPPORTUNITIES/TALENT POOL WORKFLOW
          ========================================================================= */}
    <section id="general-profile-section" style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', padding: '5rem 0' }}>
      <div className="container" style={{ maxWidth: '840px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '0.35rem 0.85rem', borderRadius: '999px', backgroundColor: 'rgba(0, 69, 147, 0.06)', border: '1px solid rgba(0, 69, 147, 0.15)', color: 'var(--brand-primary, #3E8F2A)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
            <UserCheck size={14} color="var(--brand-primary, #3E8F2A)" />
            <span style={{ color: 'var(--brand-primary, #3E8F2A)' }}>GENERAL TALENT POOL</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.75rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.75rem 0', letterSpacing: '-0.02em' }}>
            Don't see the right role today?
          </h2>
          <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, maxWidth: '640px', margin: '0 auto' }}>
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

        .role-card-action-btn .role-card-arrow,
        .role-card-action-btn svg {
          stroke: var(--brand-green-500, #49A429) !important;
          color: var(--brand-green-500, #49A429) !important;
          transition: transform 0.2s ease, stroke 0.2s ease, color 0.2s ease;
        }

        .role-card-action-btn:hover,
        .role-card-item:hover .role-card-action-btn {
          background-color: var(--brand-green-500, #49A429) !important;
          color: #ffffff !important;
          border-color: var(--brand-green-500, #49A429) !important;
        }

        .role-card-action-btn:hover .role-card-arrow,
        .role-card-item:hover .role-card-action-btn .role-card-arrow,
        .role-card-action-btn:hover svg,
        .role-card-item:hover .role-card-action-btn svg {
          stroke: #ffffff !important;
          color: #ffffff !important;
          transform: translateX(3px);
        }

        .practice-discipline-card:hover {
          transform: translateY(-3px) !important;
          box-shadow: 0 14px 34px -8px rgba(0, 69, 147, 0.16), 0 4px 16px rgba(0, 210, 212, 0.2) !important;
          border-color: rgba(0, 210, 212, 0.7) !important;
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
