import React, { useState } from 'react';
import { 
  Globe2, 
  MapPin, 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  ChevronRight,
  ShieldCheck,
  Compass,
  MessageSquare,
  Lock,
  FileText,
  Phone,
  Mail,
  Users
} from 'lucide-react';
import { Telemetry } from '../../services/telemetry';
import { CompanyHero } from '../../components/ui/CompanyHero';
import { CompanyLogo } from '../../components/ui/CompanyLogo';
import { APPROVED_CLIENT_ORGANIZATIONS } from '../../data/clientOrganizations';

interface GlobalPresencePageProps {
  onOpenConsultation: (topic: string) => void;
  onNavigate: (route: string) => void;
}

interface RegionalMarket {
  id: string;
  region: string;
  focus: string;
  description: string;
  collaborationPoints: string[];
  keySectors: string[];
  clientIds: string[];
}

const REGIONAL_MARKETS: RegionalMarket[] = [
  {
    id: 'north-america',
    region: 'North America',
    focus: 'Enterprise Scale & Platform Architecture',
    description: 'Extensive delivery track record working with enterprise leaders, instructional teams, and technology executives across the United States and Canada.',
    collaborationPoints: [
      'Dedicated overlap windows aligned to EST, CST, and PST business hours.',
      'Custom learning platform development, courseware modernization, and system integrations.',
      'Compliance with US data security, ISO 27001 data isolation, and accessibility standards (WCAG 2.1 AA / Section 508).'
    ],
    keySectors: ['Healthcare & Medical Technology', 'Higher Education & Publishing', 'Financial Services & SaaS'],
    clientIds: ['aws', 'google', 'bofa', 'amazon', 'snapchat', 'canon', 'usc', 'wake-forest', 'citi-program', 'canadian-tire', 'contentful', 'equifax', 'dxc', 'medtronic', 'wiley', 'jnj', 'delta', 'briggs-stratton', 'ecolab', 'convatec', 'owens-corning', 'intellum', 'ensono', 'great-minds', 'singularity', 'dominknow', 'par', 'wgbh', 'xo-communications', 'crossmatch']
  },
  {
    id: 'europe',
    region: 'Europe & UK',
    focus: 'Multi-Language Rollouts & Digital Media',
    description: 'Multi-year relationships with European organizations requiring structured instructional design, localized multi-language learning, and strict data governance.',
    collaborationPoints: [
      'Synchronous morning and afternoon collaboration windows with UK and European project leads.',
      'High-impact 3D animations, interactive simulations, and custom digital courseware.',
      'Full compliance with GDPR privacy guidelines and international learning standards (SCORM / xAPI).'
    ],
    keySectors: ['Global Retail & Consumer Goods', 'Pharmaceuticals & Health', 'Automotive & Logistics'],
    clientIds: ['ikea', 'heineken', 'gsk', 'sanofi', 'maersk-training', 'signify', 'university-vaasa', 'elemis', 'bat', 'mercedes', 'hsbc', 'loreal', 'pandora', 'sephora', 'jaguar', 'boning', 'omniplex', 'steiner', 'sia', 'hogan-lovells']
  },
  {
    id: 'middle-east',
    region: 'Middle East',
    focus: 'Digital Transformation & Bilingual Learning',
    description: 'Collaborating with regional organizations, educational institutions, and public sector entities across the GCC on bilingual digital learning and custom software.',
    collaborationPoints: [
      'Bilingual right-to-left (RTL) Arabic/English interface engineering and cultural localization.',
      'Learning platform customization, Moodle LMS optimization, and workforce onboarding.',
      'Coordinated project governance and scheduled communications with regional stakeholders.'
    ],
    keySectors: ['Government & International Agencies', 'Banking & Finance', 'Operations & Energy'],
    clientIds: ['iaea', 'un-habitat', 'ocha', 'clermont-trust']
  },
  {
    id: 'apac',
    region: 'Asia-Pacific',
    focus: 'High-Scale Learning & Modernization',
    description: 'Supporting high-volume courseware conversion, mobile-first learning applications, and quality assurance for distributed workforces across the Asia-Pacific region.',
    collaborationPoints: [
      'High-velocity production workflows for large-scale enterprise training catalogs.',
      'Multi-device, cross-browser, and accessible learning design for diverse learner bases.',
      'Direct coordination with regional L&D and technology teams across Singapore, Australia, Japan, Philippines, and India.'
    ],
    keySectors: ['Technology & Software', 'Commercial Banking', 'Automotive & Manufacturing'],
    clientIds: ['hcl', 'mphasis', 'nissan', 'eastwest-bank', 'adb', 'assist-asia', 'doh-philippines', 'agate', 'amee', 'acg', 'viterra']
  }
];

export const GlobalPresencePage: React.FC<GlobalPresencePageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const [activeRegion, setActiveRegion] = useState<string>('north-america');

  React.useEffect(() => {
    window.scrollTo(0, 0);
    Telemetry.trackPageView('/global-reach');
  }, []);

  const selectedRegion = REGIONAL_MARKETS.find(r => r.id === activeRegion) || REGIONAL_MARKETS[0];
  
  // Find verified client logos for the active region
  const regionClients = APPROVED_CLIENT_ORGANIZATIONS.filter(c => 
    selectedRegion.clientIds.includes(c.id)
  );

  return (
    <div className="global-presence-wrapper" style={{ backgroundColor: '#ffffff', color: 'var(--text-primary, #001738)' }}>
      
      {/* ========================================================================= */}
      {/* 01. HERO: GLOBAL CLIENT REACH & INTERNATIONAL EXPERIENCE                  */}
      {/* ========================================================================= */}
      <CompanyHero
        variant="light"
        motif="global"
        breadcrumbs={[
          { label: 'Home', route: '/' },
          { label: 'Company', route: '/about-hexalearn' },
          { label: 'Global Client Reach' }
        ]}
        eyebrow={{
          text: 'GLOBAL CLIENT REACH & INTERNATIONAL EXPERIENCE',
          icon: <Compass size={14} color="var(--brand-blue-600, #004593)" />
        }}
        headline={
          <>
            Enterprise learning technology delivered across international markets.
          </>
        }
        description={
          <>
            HexaLearn is headquartered in India, with specialized engineering and delivery facilities in Bhubaneswar and Noida. For over 15 years, we have partnered with organizations across North America, Europe, the Middle East, and Asia-Pacific.
          </>
        }
        primaryAction={{
          label: 'Discuss Your Project',
          onClick: () => onOpenConsultation('Global Project Inquiry'),
          icon: <ArrowRight size={16} />
        }}
        secondaryAction={{
          label: 'View Case Studies',
          onClick: () => onNavigate('/case-studies')
        }}
        onNavigate={onNavigate}
        sideContent={
          <div style={{
            backgroundColor: 'var(--bg-secondary, #f8fafc)',
            borderRadius: '12px',
            border: '1px solid var(--border-light, #e2e8f0)',
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            boxShadow: '0 4px 20px rgba(0, 18, 56, 0.04)'
          }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              INTERNATIONAL AT A GLANCE
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem' }}>
              <div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)' }}>15+</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #334155)', marginTop: '0.2rem' }}>Years Continuous Delivery</div>
              </div>
              <div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)' }}>120+</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #334155)', marginTop: '0.2rem' }}>Global Enterprise Clients</div>
              </div>
              <div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)' }}>4 Regions</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #334155)', marginTop: '0.2rem' }}>US · Europe · UAE · APAC</div>
              </div>
              <div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)' }}>100%</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #334155)', marginTop: '0.2rem' }}>Client IP & Source Ownership</div>
              </div>
            </div>

            <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-light, #e2e8f0)', fontSize: '0.8rem', color: 'var(--text-muted, #64748b)', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <ShieldCheck size={16} color="var(--brand-blue-600, #004593)" />
              <span>Certified ISO 9001:2015 & ISO 27001:2022 Quality Management</span>
            </div>
          </div>
        }
      />

      {/* ========================================================================= */}
      {/* 02. POSITIONING: CENTRALIZED IN INDIA. DELIVERING GLOBALLY.               */}
      {/* ========================================================================= */}
      <section style={{ padding: 'clamp(3.5rem, 5vw, 5rem) 0', backgroundColor: '#ffffff' }}>
        <div className="container-wide">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.3fr',
            gap: 'clamp(2rem, 4vw, 4rem)',
            alignItems: 'center'
          }} className="truth-narrative-grid">
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
                CENTRALIZED ADVANTAGE
              </div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, lineHeight: 1.2, margin: '0 0 1.25rem 0', letterSpacing: '-0.02em' }}>
                Centralized in India.<br />Engineered for global standards.
              </h2>
              <div style={{ height: '3px', width: '50px', backgroundColor: 'var(--brand-cyan-300, #00d2d4)', marginBottom: '1.5rem' }} />
              <p style={{ fontSize: '1rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.7, margin: 0 }}>
                We believe true international capability is built through disciplined execution, clear communication, and the ability to align with complex enterprise workflows across time zones.
              </p>
            </div>

            <div style={{
              backgroundColor: 'var(--bg-secondary, #f8fafc)',
              borderRadius: '12px',
              border: '1px solid var(--border-light, #e2e8f0)',
              padding: 'clamp(1.5rem, 2.5vw, 2.25rem)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'rgba(0, 69, 147, 0.08)', color: 'var(--brand-blue-600, #004593)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 800, flexShrink: 0 }}>01</div>
                <div>
                  <strong style={{ color: 'var(--brand-navy-950, #000c22)', fontSize: '0.95rem' }}>Timezone-Aligned Collaboration</strong>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: '0.2rem 0 0 0' }}>
                    Scheduled overlap hours ensure regular standups, requirements workshops, and project reviews take place during your normal working day.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'rgba(0, 69, 147, 0.08)', color: 'var(--brand-blue-600, #004593)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 800, flexShrink: 0 }}>02</div>
                <div>
                  <strong style={{ color: 'var(--brand-navy-950, #000c22)', fontSize: '0.95rem' }}>Direct Communication</strong>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: '0.2rem 0 0 0' }}>
                    You communicate directly with the instructional designers, software engineers, and project leads building your solution—without unnecessary layers.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'rgba(0, 69, 147, 0.08)', color: 'var(--brand-blue-600, #004593)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 800, flexShrink: 0 }}>03</div>
                <div>
                  <strong style={{ color: 'var(--brand-navy-950, #000c22)', fontSize: '0.95rem' }}>Consistent Quality & Security</strong>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: '0.2rem 0 0 0' }}>
                    All work is developed in our ISO 9001 and ISO 27001 certified facilities, ensuring strict data confidentiality, IP protection, and uniform testing standards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 03. HOW WE COLLABORATE ACROSS BORDERS (INTERACTIVE LINE GRAPHIC FLOW)     */}
      {/* ========================================================================= */}
      <section style={{
        padding: 'clamp(4rem, 6vw, 6rem) 0',
        backgroundColor: '#000c22',
        color: '#ffffff',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle background circuit grid */}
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

        {/* Ambient Top Aurora Glow */}
        <div style={{
          position: 'absolute',
          top: '-120px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '800px',
          height: '350px',
          background: 'radial-gradient(ellipse at center, rgba(0, 210, 212, 0.15) 0%, rgba(0, 69, 147, 0.25) 45%, transparent 75%)',
          filter: 'blur(50px)',
          pointerEvents: 'none'
        }} />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '780px', marginBottom: '3.5rem' }}>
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
              <span>COLLABORATION ARCHITECTURE</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', color: '#ffffff', fontWeight: 800, margin: '0 0 0.85rem 0', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              How We Collaborate Across Borders
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0 }}>
              Distance becomes invisible through structured communication cadences, shared engineering workspaces, and direct practitioner accountability.
            </p>
          </div>

          {/* Desktop & Tablet: Continuous Interconnected Line Graphic Architecture */}
          <div className="collaboration-graphic-container" style={{ position: 'relative' }}>
            {/* SVG Connecting Circuit Wave Thread */}
            <div className="collaboration-svg-track" style={{ position: 'relative', width: '100%', marginBottom: '2rem' }}>
              <svg
                viewBox="0 0 1100 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="collabTrackGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#004593" stopOpacity="0.3" />
                    <stop offset="33%" stopColor="#00d2d4" stopOpacity="0.9" />
                    <stop offset="66%" stopColor="#49A429" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#ffcd26" stopOpacity="0.9" />
                  </linearGradient>
                  <filter id="cyanNodeGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Base Architecture Line */}
                <path
                  d="M 50 60 Q 200 20 350 60 T 650 60 T 950 60 L 1050 60"
                  stroke="rgba(255, 255, 255, 0.12)"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                />

                {/* Active Dynamic Energy Gradient Wave */}
                <path
                  d="M 50 60 Q 200 20 350 60 T 650 60 T 950 60 L 1050 60"
                  stroke="url(#collabTrackGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Flowing Signal Pulse */}
                <circle r="4.5" fill="#ffffff" filter="url(#cyanNodeGlow)">
                  <animateMotion
                    path="M 50 60 Q 200 20 350 60 T 650 60 T 950 60 L 1050 60"
                    dur="5s"
                    repeatCount="indefinite"
                  />
                </circle>

                {/* Station 01 Node: Overlap (x: 140, y: 35) */}
                <circle cx="140" cy="35" r="16" fill="rgba(0, 69, 147, 0.4)" stroke="#00d2d4" strokeWidth="2" />
                <circle cx="140" cy="35" r="6" fill="#00d2d4" />

                {/* Station 02 Node: Async Updates (x: 430, y: 70) */}
                <circle cx="430" cy="70" r="16" fill="rgba(0, 69, 147, 0.4)" stroke="#00d2d4" strokeWidth="2" />
                <circle cx="430" cy="70" r="6" fill="#00d2d4" />

                {/* Station 03 Node: Single Contact (x: 720, y: 48) */}
                <circle cx="720" cy="48" r="16" fill="rgba(73, 164, 41, 0.4)" stroke="#49A429" strokeWidth="2" />
                <circle cx="720" cy="48" r="6" fill="#49A429" />

                {/* Station 04 Node: Specialist Access (x: 980, y: 60) */}
                <circle cx="980" cy="60" r="16" fill="rgba(255, 205, 38, 0.3)" stroke="#ffcd26" strokeWidth="2" />
                <circle cx="980" cy="60" r="6" fill="#ffcd26" />
              </svg>
            </div>

            {/* 4 Connected Station Blocks (Integrated Line Architecture) */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1.25rem'
            }} className="collab-stations-grid">
              
              {/* Station 01 */}
              <div style={{
                backgroundColor: 'rgba(0, 23, 56, 0.65)',
                border: '1.5px solid rgba(0, 210, 212, 0.25)',
                borderRadius: '12px',
                padding: '1.5rem',
                position: 'relative',
                backdropFilter: 'blur(10px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.3s ease'
              }}
              className="collab-station-card"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.borderColor = 'var(--brand-cyan-300, #00d2d4)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 210, 212, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.borderColor = 'rgba(0, 210, 212, 0.25)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(0, 210, 212, 0.15)',
                      color: 'var(--brand-cyan-300, #00d2d4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Clock size={18} />
                    </div>
                    <span style={{ fontSize: '0.72rem', fontFamily: 'monospace', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', backgroundColor: 'rgba(0, 210, 212, 0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                      PHASE 01
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.5rem 0' }}>
                    Scheduled Overlap Hours
                  </h3>

                  <p style={{ fontSize: '0.86rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.55, margin: 0 }}>
                    Tailored daily overlap windows aligned to EST, CST, GMT, or APAC time zones for real-time standups, sprint reviews, and live discussions.
                  </p>
                </div>

                <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', marginTop: '1.25rem', paddingTop: '0.75rem', fontSize: '0.75rem', color: 'var(--brand-cyan-300, #00d2d4)', fontWeight: 700 }}>
                  ✓ Real-time sync windows
                </div>
              </div>

              {/* Station 02 */}
              <div style={{
                backgroundColor: 'rgba(0, 23, 56, 0.65)',
                border: '1.5px solid rgba(0, 69, 147, 0.35)',
                borderRadius: '12px',
                padding: '1.5rem',
                position: 'relative',
                backdropFilter: 'blur(10px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.3s ease'
              }}
              className="collab-station-card"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.borderColor = 'var(--brand-blue-400, #38bdf8)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(56, 189, 248, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.borderColor = 'rgba(0, 69, 147, 0.35)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(56, 189, 248, 0.15)',
                      color: 'var(--brand-blue-400, #38bdf8)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <MessageSquare size={18} />
                    </div>
                    <span style={{ fontSize: '0.72rem', fontFamily: 'monospace', fontWeight: 800, color: 'var(--brand-blue-400, #38bdf8)', backgroundColor: 'rgba(56, 189, 248, 0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                      PHASE 02
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.5rem 0' }}>
                    Clear Project Updates
                  </h3>

                  <p style={{ fontSize: '0.86rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.55, margin: 0 }}>
                    Structured asynchronous status summaries, shared sprint boards, and recorded video demos keep all stakeholders aligned without meeting fatigue.
                  </p>
                </div>

                <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', marginTop: '1.25rem', paddingTop: '0.75rem', fontSize: '0.75rem', color: 'var(--brand-blue-400, #38bdf8)', fontWeight: 700 }}>
                  ✓ Transparent sprint boards
                </div>
              </div>

              {/* Station 03 */}
              <div style={{
                backgroundColor: 'rgba(0, 23, 56, 0.65)',
                border: '1.5px solid rgba(73, 164, 41, 0.3)',
                borderRadius: '12px',
                padding: '1.5rem',
                position: 'relative',
                backdropFilter: 'blur(10px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.3s ease'
              }}
              className="collab-station-card"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.borderColor = 'var(--brand-green-500, #49A429)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(73, 164, 41, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.borderColor = 'rgba(73, 164, 41, 0.3)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(73, 164, 41, 0.15)',
                      color: 'var(--brand-green-500, #49A429)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Users size={18} />
                    </div>
                    <span style={{ fontSize: '0.72rem', fontFamily: 'monospace', fontWeight: 800, color: 'var(--brand-green-500, #49A429)', backgroundColor: 'rgba(73, 164, 41, 0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                      PHASE 03
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.5rem 0' }}>
                    One Accountable Contact
                  </h3>

                  <p style={{ fontSize: '0.86rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.55, margin: 0 }}>
                    Every engagement is anchored by an experienced project director who owns schedule fidelity, quality governance, and client communication.
                  </p>
                </div>

                <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', marginTop: '1.25rem', paddingTop: '0.75rem', fontSize: '0.75rem', color: 'var(--brand-green-500, #49A429)', fontWeight: 700 }}>
                  ✓ Dedicated project owner
                </div>
              </div>

              {/* Station 04 */}
              <div style={{
                backgroundColor: 'rgba(0, 23, 56, 0.65)',
                border: '1.5px solid rgba(255, 205, 38, 0.3)',
                borderRadius: '12px',
                padding: '1.5rem',
                position: 'relative',
                backdropFilter: 'blur(10px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.3s ease'
              }}
              className="collab-station-card"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.borderColor = 'var(--brand-gold-400, #ffcd26)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(255, 205, 38, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.borderColor = 'rgba(255, 205, 38, 0.3)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(255, 205, 38, 0.15)',
                      color: 'var(--brand-gold-400, #ffcd26)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <FileText size={18} />
                    </div>
                    <span style={{ fontSize: '0.72rem', fontFamily: 'monospace', fontWeight: 800, color: 'var(--brand-gold-400, #ffcd26)', backgroundColor: 'rgba(255, 205, 38, 0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                      PHASE 04
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.5rem 0' }}>
                    Direct Specialist Access
                  </h3>

                  <p style={{ fontSize: '0.86rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.55, margin: 0 }}>
                    When technical or instructional nuances arise, your team can collaborate directly with our instructional architects, software engineers, and QA leads.
                  </p>
                </div>

                <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', marginTop: '1.25rem', paddingTop: '0.75rem', fontSize: '0.75rem', color: 'var(--brand-gold-400, #ffcd26)', fontWeight: 700 }}>
                  ✓ Direct engineering channel
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 04. INTERNATIONAL CLIENT EXPERIENCE (REGIONAL TABS + VERIFIED PROOF)     */}
      {/* ========================================================================= */}
      <section style={{ padding: 'clamp(3.5rem, 5vw, 5.5rem) 0', backgroundColor: '#ffffff' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '720px', marginBottom: '3rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>
              MARKET EXPERIENCE
            </div>
            <h2 style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.3rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.6rem 0', letterSpacing: '-0.02em' }}>
              Experience Across Global Markets
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: 0 }}>
              Practical delivery experience supporting the communication habits, working hours, and industry standards of each region.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '2.5rem',
            alignItems: 'flex-start'
          }} className="regional-matrix-grid">
            {/* Left: Region Selection List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {REGIONAL_MARKETS.map((reg) => {
                const isSelected = reg.id === activeRegion;
                return (
                  <button
                    key={reg.id}
                    onClick={() => setActiveRegion(reg.id)}
                    style={{
                      padding: '1.15rem 1.25rem',
                      borderRadius: '8px',
                      backgroundColor: isSelected ? 'var(--brand-navy-950, #000c22)' : 'var(--bg-secondary, #f8fafc)',
                      color: isSelected ? '#ffffff' : 'var(--brand-navy-950, #000c22)',
                      border: isSelected ? '1px solid var(--brand-navy-950, #000c22)' : '1px solid var(--border-light, #e2e8f0)',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '1rem', fontWeight: 800 }}>{reg.region}</div>
                      <div style={{ fontSize: '0.78rem', color: isSelected ? 'var(--brand-cyan-300, #00d2d4)' : 'var(--text-muted, #64748b)', marginTop: '0.2rem' }}>
                        {reg.focus}
                      </div>
                    </div>
                    <ChevronRight size={16} color={isSelected ? 'var(--brand-cyan-300, #00d2d4)' : 'var(--text-muted, #64748b)'} />
                  </button>
                );
              })}
            </div>

            {/* Right: Selected Region Deep Dive Detail */}
            <div style={{
              backgroundColor: 'var(--bg-secondary, #f8fafc)',
              borderRadius: '12px',
              border: '1.5px solid var(--border-light, #e2e8f0)',
              padding: 'clamp(1.5rem, 2.5vw, 2.25rem)'
            }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
                REGIONAL DELIVERY FOCUS
              </div>

              <h3 style={{ fontSize: '1.6rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.85rem 0' }}>
                {selectedRegion.region}
              </h3>

              <p style={{ fontSize: '0.98rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, marginBottom: '1.75rem' }}>
                {selectedRegion.description}
              </p>

              <div style={{ marginBottom: '1.75rem' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.75rem' }}>
                  Collaboration & Delivery Practices:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {selectedRegion.collaborationPoints.map((point, pIdx) => (
                    <div key={pIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5 }}>
                      <CheckCircle2 size={15} color="var(--brand-blue-600, #004593)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Client Logos / Evidence for this Region */}
              {regionClients.length > 0 && (
                <div style={{
                  borderTop: '1px solid var(--border-light, #e2e8f0)',
                  paddingTop: '1.75rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    marginBottom: '1rem'
                  }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      Verified Client Organizations in {selectedRegion.region}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted, #64748b)', fontWeight: 600 }}>
                      {regionClients.length} Enterprise Organizations
                    </div>
                  </div>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
                    gap: '0.85rem'
                  }}>
                    {regionClients.map((client) => {
                      const accentColor = client.accent || '#004593';
                      return (
                        <div
                          key={client.id}
                          style={{
                            backgroundColor: '#ffffff',
                            borderRadius: '10px',
                            border: '1.5px solid rgba(0, 69, 147, 0.1)',
                            padding: '0.85rem 0.75rem',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            minHeight: '80px',
                            position: 'relative',
                            overflow: 'hidden',
                            boxShadow: '0 2px 8px rgba(0, 18, 56, 0.03)',
                            transition: 'all 0.25s ease'
                          }}
                          className="regional-client-card"
                          title={client.name}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-3px)';
                            e.currentTarget.style.borderColor = accentColor;
                            e.currentTarget.style.boxShadow = `0 8px 20px rgba(0, 45, 120, 0.08), 0 0 12px ${accentColor}20`;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'none';
                            e.currentTarget.style.borderColor = 'rgba(0, 69, 147, 0.1)';
                            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 18, 56, 0.03)';
                          }}
                        >
                          {/* Logo container with strict containment */}
                          <div style={{
                            width: '100%',
                            height: '42px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                            zIndex: 1,
                            padding: '0 0.25rem'
                          }}>
                            <CompanyLogo
                              name={client.name}
                              logoFile={client.logoFile}
                              className="regional-logo-img"
                            />
                          </div>

                          {/* Subtle Brand Name Baseline */}
                          <div style={{
                            fontSize: '0.68rem',
                            fontWeight: 700,
                            color: 'var(--text-secondary, #334155)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            maxWidth: '100%',
                            textAlign: 'center',
                            marginTop: '0.35rem',
                            paddingTop: '0.3rem',
                            borderTop: '1px solid rgba(0, 18, 56, 0.05)',
                            width: '100%'
                          }}>
                            {client.name}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div style={{ borderTop: '1px solid var(--border-light, #e2e8f0)', paddingTop: '1.25rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted, #64748b)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                  Key Industry Sectors:
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {selectedRegion.keySectors.map((sec, sIdx) => (
                    <span key={sIdx} style={{ fontSize: '0.78rem', fontWeight: 700, padding: '0.25rem 0.65rem', borderRadius: '4px', backgroundColor: '#ffffff', border: '1px solid var(--border-light, #e2e8f0)', color: 'var(--brand-navy-950, #000c22)' }}>
                      {sec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 05. ENTERPRISE ASSURANCE (COMPACT TRUST & GOVERNANCE)                     */}
      {/* ========================================================================= */}
      <section style={{ padding: 'clamp(3.5rem, 5vw, 4.5rem) 0', backgroundColor: 'var(--bg-secondary, #f8fafc)', borderTop: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '720px', marginBottom: '2.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>
              ASSURANCE & GOVERNANCE
            </div>
            <h2 style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.3rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.6rem 0', letterSpacing: '-0.02em' }}>
              Enterprise Assurance for Global Clients
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: 0 }}>
              Straightforward quality, security, and intellectual property terms designed to satisfy global procurement standards.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.25rem'
          }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', padding: '1.5rem', border: '1px solid var(--border-light, #e2e8f0)' }}>
              <div style={{ fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', fontSize: '1rem', marginBottom: '0.25rem' }}>
                ISO 9001:2015
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--brand-green-500, #49A429)', fontWeight: 800, marginBottom: '0.5rem' }}>
                QUALITY MANAGEMENT CERTIFIED
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                Audited processes governing courseware development, custom software engineering, and multi-tier QA testing.
              </p>
            </div>

            <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', padding: '1.5rem', border: '1px solid var(--border-light, #e2e8f0)' }}>
              <div style={{ fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', fontSize: '1rem', marginBottom: '0.25rem' }}>
                ISO 27001:2022
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--brand-green-500, #49A429)', fontWeight: 800, marginBottom: '0.5rem' }}>
                INFORMATION SECURITY CERTIFIED
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                Secure development environments, encrypted data handling, and strict confidentiality safeguards for all client data.
              </p>
            </div>

            <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', padding: '1.5rem', border: '1px solid var(--border-light, #e2e8f0)' }}>
              <div style={{ fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', fontSize: '1rem', marginBottom: '0.25rem' }}>
                100% Client Ownership
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--brand-blue-600, #004593)', fontWeight: 800, marginBottom: '0.5rem' }}>
                FULL SOURCE CODE & IP TRANSFER
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                You own all deliverables, source code, and design assets upon milestone completion with zero licensing lock-in.
              </p>
            </div>

            <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', padding: '1.5rem', border: '1px solid var(--border-light, #e2e8f0)' }}>
              <div style={{ fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', fontSize: '1rem', marginBottom: '0.25rem' }}>
                Responsive Communication
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--brand-blue-600, #004593)', fontWeight: 800, marginBottom: '0.5rem' }}>
                24-HOUR BUSINESS RESPONSE
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                Guaranteed business-day response windows for inquiries, project requests, and ongoing support tickets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 06. CLOSING CTA SECTION                                                   */}
      {/* ========================================================================= */}
      <section style={{ backgroundColor: 'var(--brand-navy-950, #000c22)', color: '#ffffff', padding: 'clamp(4rem, 6vw, 5.5rem) 0' }}>
        <div className="container" style={{ maxWidth: '780px', textAlign: 'center' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.85rem' }}>
            START A CONVERSATION
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', color: '#ffffff', marginBottom: '1.25rem', lineHeight: 1.2, fontWeight: 800 }}>
            Looking for an experienced international delivery partner?
          </h2>

          <p style={{ fontSize: '1.05rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, marginBottom: '2.5rem' }}>
            Tell us about your learning technology, custom software, or digital content initiative. We can discuss working schedules, team setups, and delivery approaches tailored to your organization.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            <button
              onClick={() => onOpenConsultation('Global Client Reach Consultation')}
              className="btn btn-primary"
              style={{ padding: '0.95rem 2.25rem', fontSize: '1rem', fontWeight: 800 }}
            >
              <span>Schedule a Consultation</span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => onNavigate('/case-studies')}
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
              Explore Case Studies
            </button>
          </div>

          {/* Verified Direct Contact Bar */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '1.5rem',
            padding: '1rem 1.75rem',
            borderRadius: 'var(--radius-full)',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            <a href="tel:+916742596874" style={{ color: '#ffffff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.88rem', fontWeight: 700 }}>
              <Phone size={14} color="var(--brand-cyan-300, #00d2d4)" />
              <span>Call: +91-674-2596874</span>
            </a>
            <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>|</span>
            <a href="mailto:contact-us@hexalearn.com" style={{ color: '#ffffff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.88rem', fontWeight: 700 }}>
              <Mail size={14} color="var(--brand-cyan-300, #00d2d4)" />
              <span>Email: contact-us@hexalearn.com</span>
            </a>
          </div>
        </div>
      </section>

      {/* Responsive Grid Helpers & Logo Containment */}
      <style>{`
        .regional-logo-img {
          max-height: 36px !important;
          max-width: 115px !important;
          width: auto !important;
          height: auto !important;
          object-fit: contain !important;
        }
        .regional-client-card svg {
          max-height: 34px !important;
          max-width: 110px !important;
          width: auto !important;
          height: auto !important;
        }
        @media (max-width: 1024px) {
          .collab-stations-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 1.25rem !important; }
          .collaboration-svg-track { display: none !important; }
        }
        @media (max-width: 992px) {
          .truth-narrative-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .regional-matrix-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
        @media (max-width: 640px) {
          .collab-stations-grid { grid-template-columns: 1fr !important; gap: 1rem !important; }
          .regional-client-card { min-height: 72px !important; }
          .regional-logo-img { max-height: 30px !important; max-width: 95px !important; }
        }
      `}</style>
    </div>
  );
};

