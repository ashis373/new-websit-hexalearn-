import React, { useState } from 'react';
import {
  Palette,
  Film,
  Video,
  Layers,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Monitor,
  Box,
  Compass,
  Lightbulb,
  Workflow,
  ShieldCheck,
  Zap,
  TrendingUp,
  Cpu,
  Eye,
  Users,
  Award,
  Sliders,
  Check,
  ExternalLink,
  Lock,
  Layers as LayersIcon,
  CreativeCommons,
  MoveDiagonalIcon
} from 'lucide-react';
import { MultimediaMainHeroGraphic } from '../components/MultimediaMainHeroGraphic';
import { ConnectedDeliveryArchitecture } from '../../../components/ui/ConnectedDeliveryArchitecture';
import { useBusinessFact } from '../../../services/businessFacts';

interface MultimediaLandingPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation: (topic: string) => void;
}

export const MultimediaLandingPage: React.FC<MultimediaLandingPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  // Interactive state
  const [activeTriadIdx, setActiveTriadIdx] = useState<number>(0);
  const [activeClusterIdx, setActiveClusterIdx] = useState<number>(0);
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [activeSectorIdx, setActiveSectorIdx] = useState<number>(0);
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const iso27001Label = iso27001Fact.display || 'ISO/IEC 27001:2022';

  // Section 2: Creative Triad (Replaces generic cards)
  const creativeTriad = [
    {
      id: 'visual-storytelling',
      title: 'Visual design & storytelling',
      subtitle: 'Narrative clarity & graphic precision',
      desc: 'Translating technical ideas, business data, and strategic narratives into engaging visual communication that resonates with stakeholders.',
      icon: Palette,
      color: '#004593',
      accentColor: '#04d1d6',
      badge: 'NARRATIVE DESIGN',
      metrics: [
        '100% Brand consistency',
        'Scalable SVG & tokenized kits',
        'High-retention visual architecture'
      ],
      highlights: [
        'Custom vector illustrations & bespoke iconography',
        'Corporate visual storytelling & interactive infomediaries',
        'Executive data visualizations & strategic presentation decks'
      ],
      telemetry: 'Figma tokens · Scalable SVG · High-retention narrative architecture'
    },
    {
      id: 'multi-platform',
      title: 'Multi-platform production',
      subtitle: 'Coordinated digital media delivery',
      desc: 'Coordinated media delivery across web, mobile apps, video platforms, and modern enterprise learning management systems.',
      icon: Box,
      color: '#3E8F2A',
      accentColor: '#67C84A',
      badge: 'CROSS-PLATFORM PRODUCTION',
      metrics: [
        'SCORM/xAPI/HTML5 ready',
        '4K Cinema sensor mastering',
        'Responsive across 100+ screen formats'
      ],
      highlights: [
        'Cross-platform responsive motion assets & Lottie JSON',
        'Studio 4K video filming & multi-track sound mastering',
        'Lightweight, high-speed LMS, & web delivery encodings'
      ],
      telemetry: 'SCORM/xAPI/HTML5 ready · Apple ProRes 422 HQ · Responsive across 100+ devices'
    },
    {
      id: 'brand-governance',
      title: 'Enterprise brand governance',
      subtitle: 'Consistency & accessibility compliance',
      desc: 'Consistent brand identity guidelines, modular design systems, and WCAG, ADA, and 508 compliance built into every deliverable.',
      icon: ShieldCheck,
      color: '#002866',
      accentColor: '#04d1d6',
      badge: 'GOVERNANCE & ACCESSIBILITY',
      metrics: [
        'WCAG, ADA, and 508 compliance',
        `${iso27001Label} certified`,
        '100% Full source asset handover'
      ],
      highlights: [
        'Standardized Figma tokenized design system libraries',
        'Mandatory accessibility contrast & screen reader gates',
        'Strict enterprise information security & NDA protocols'
      ],
      telemetry: `WCAG, ADA, and 508 compliance · Zero contrast regression · ${iso27001Label} governance`
    }
  ];

  // Section 3: 3 Major Capability Clusters with 11 Canonical Child Services
  const capabilityClusters = [
    {
      id: 'creative-design',
      badge: '01 · DESIGN SYSTEMS & BRAND',
      title: 'Creative design & UI/UX',
      desc: 'Build distinctive visual identities and intuitive digital experiences through strategic design and user-focused thinking.',
      color: '#004593',
      accentColor: '#04d1d6',
      icon: Palette,
      primaryActionSlug: '/services/multimedia/graphic-design',
      actionLabel: 'Explore creative design & UI/UX',
      techStack: ['Figma Design Systems', 'Design Tokens', 'Rapid Prototyping', 'Design System Audits', 'Component Libraries'],
      items: [
        {
          index: '01',
          name: 'Graphic design & visual identity',
          desc: 'Create clear, professional visual communication for digital and corporate environments.',
          slug: '/services/multimedia/graphic-design',
          deliverables: ['Identity guidelines', 'Marketing collateral', 'Scalable vector sets', 'Typography systems']
        },
        {
          index: '02',
          name: 'Brand creative & digital assets',
          desc: 'Develop consistent brand identities and creative assets across digital touchpoints.',
          slug: '/services/multimedia/brand-identity',
          deliverables: ['Brand books', 'Digital asset kits', 'Iconography suites', 'Template ecosystems']
        },
        {
          index: '03',
          name: 'UI/UX design & rapid prototyping',
          desc: 'Design user-centered interfaces, interactive prototypes, and reusable design systems.',
          slug: '/services/multimedia/ui-ux',
          deliverables: ['Wireframes & flows', 'Interactive prototypes', 'Figma token libraries', 'Usability validation']
        }
      ]
    },
    {
      id: 'learning-media',
      badge: '02 · MOTION & VISUAL STORYTELLING',
      title: 'Learning media & animation',
      desc: 'Turn complex concepts and information into engaging visual stories that improve understanding and audience engagement.',
      color: '#3E8F2A',
      accentColor: '#67C84A',
      icon: Box,
      primaryActionSlug: '/services/multimedia/elearning-media',
      actionLabel: 'Explore learning media & animation',
      techStack: ['After Effects', 'Cinema 4D', 'Blender 3D', 'Lottie/JSON', 'SCORM/xAPI/HTML5', 'Character Rigging'],
      items: [
        {
          index: '01',
          name: 'eLearning media production',
          desc: 'Develop instructional graphics, visual learning assets, and multimedia content.',
          slug: '/services/multimedia/elearning-media',
          deliverables: ['Instructional diagrams', 'Courseware job aids', 'Screen walkthroughs', 'LMS media packs']
        },
        {
          index: '02',
          name: 'Motion graphics & visual FX',
          desc: 'Communicate ideas through animated visuals, motion design, and visual effects.',
          slug: '/services/multimedia/motion-graphics',
          deliverables: ['Kinetic typography', 'Data motion graphics', 'Broadcast title packages', 'Visual FX composites']
        },
        {
          index: '03',
          name: 'Animated explainer videos',
          desc: 'Simplify products, services, and processes through visual storytelling.',
          slug: '/services/multimedia/explainer-videos',
          deliverables: ['Narrative storyboards', 'Styleframes & voiceover', 'Dynamic 2D animation', 'Localized subtitles']
        },
        {
          index: '04',
          name: '2D character animation',
          desc: 'Bring characters, scenarios, and educational stories to life.',
          slug: '/services/multimedia/2d-animation',
          deliverables: ['Character model sheets', 'Rigged 2D character sets', 'Workplace scenario films', 'Full episodic assets']
        },
        {
          index: '05',
          name: '3D product & industrial animation',
          desc: 'Visualize products, mechanisms, and industrial processes through 3D animation.',
          slug: '/services/multimedia/3d-animation',
          deliverables: ['CAD-to-3D conversions', 'Exploded-view mechanics', 'Photorealistic renders', 'Interactive 3D turntables']
        }
      ]
    },
    {
      id: 'av-production',
      badge: '03 · BROADCAST & MULTI-TRACK AUDIO',
      title: 'AV production',
      desc: 'Create professional audio and video experiences that communicate your message with clarity and impact.',
      color: '#002866',
      accentColor: '#04d1d6',
      icon: Film,
      primaryActionSlug: '/services/multimedia/corporate-video',
      actionLabel: 'Explore AV production',
      techStack: ['4K Cinema Sensors', 'DaVinci Resolve ACES', 'Neural Video Frame Gen', 'EBU R128 Audio', 'Apple ProRes 422 HQ'],
      items: [
        {
          index: '01',
          name: 'Corporate video production',
          desc: "Present your organization's people, expertise, services, and culture.",
          slug: '/services/multimedia/corporate-video',
          deliverables: ['Corporate profile films', 'Executive keynotes', 'Customer case studies', 'Employee town halls']
        },
        {
          index: '02',
          name: 'AI-powered video production',
          desc: 'Explore AI-assisted creative workflows for faster and adaptable video production.',
          slug: '/services/multimedia/ai-video',
          deliverables: ['AI frame interpolation', 'Automated translation dubs', 'Smart footage cleanup', 'Rapid iteration cuts']
        },
        {
          index: '03',
          name: 'Audio/video post-production',
          desc: 'Refine footage, sound, color, and visual elements into polished final content.',
          slug: '/services/multimedia/post-production',
          deliverables: ['DaVinci color grading', 'Dialogue stem mastering', 'Sound design & foley', 'CEA-608 captioning']
        }
      ]
    }
  ];

  // Section 4: 5-Stage Governed Creative Production Methodology
  const processSteps = [
    {
      step: '01',
      title: 'Discover & understand',
      desc: 'Understand your business goals, audience, communication requirements, and creative direction.',
      timeline: 'Alignment',
      gate: 'Discovery sign-off & creative requirements baseline',
      deliverables: ['Stakeholder alignment audit', 'Target audience personas', 'Creative brief & requirements spec']
    },
    {
      step: '02',
      title: 'Concept & strategy',
      desc: 'Define the visual approach, content structure, experience design, and production plan.',
      timeline: 'Concepting',
      gate: 'Storyboard & creative direction approval',
      deliverables: ['Style boards & visual references', 'Narrative scripts & storyboards', 'Production timeline & milestones']
    },
    {
      step: '03',
      title: 'Design & develop',
      desc: 'Transform approved concepts into visual identities, interfaces, animations, and multimedia assets.',
      timeline: 'Execution',
      gate: 'Mid-production milestone verification',
      deliverables: ['Figma UI prototypes', '2D/3D motion graphics assets', 'Master AV production footage']
    },
    {
      step: '04',
      title: 'Review & refine',
      desc: 'Validate creative quality, consistency, usability, and alignment with the project requirements.',
      timeline: 'QA & Governance',
      gate: 'WCAG, ADA, and 508 compliance review & audit',
      deliverables: ['WCAG, ADA, and 508 compliance review', 'Brand integrity audit', 'Multi-device quality sign-off']
    },
    {
      step: '05',
      title: 'Deliver & optimize',
      desc: 'Prepare final assets for the intended platforms and identify opportunities for future improvements.',
      timeline: 'Handover',
      gate: 'Final asset validation & 100% full source file handover',
      deliverables: ['Platform-optimized renders', '100% full source file handover', 'Component documentation']
    }
  ];

  // Section 5: Why HexaLearn Differentiators (Editorial Advantage Model)
  const whyPoints = [
    {
      num: '01',
      title: 'Multidisciplinary expertise',
      desc: 'Design, animation, multimedia, and digital experience capabilities unified within single cross-functional delivery pods.',
      tag: 'Cross-Functional Squads',
      icon: Users
    },
    {
      num: '02',
      title: 'Business-focused creativity',
      desc: 'Every aesthetic decision is directly linked to communication objectives, audience comprehension, and tangible business outcomes.',
      tag: 'Measurable Outcomes',
      icon: TrendingUp
    },
    {
      num: '03',
      title: 'Consistent brand experiences',
      desc: 'Modular design systems and rigorous guidelines enforce uniform visual fidelity across platforms, geographies, and client touchpoints.',
      tag: 'Design System Governance',
      icon: ShieldCheck
    },
    {
      num: '04',
      title: 'Structured production',
      desc: 'Predictable, five-stage verified milestones eliminate scope drift and provide transparent weekly burn-down tracking.',
      tag: 'Predictable Timelines',
      icon: Workflow
    },
    {
      num: '05',
      title: 'Scalable creative support',
      desc: 'Seamlessly scale from standalone high-impact assets to dedicated continuous studio production pods without overhead.',
      tag: 'On-Demand Capacity',
      icon: Zap
    }
  ];

  // Section 6: Sector Matrix (Interactive Solutions Blueprint)
  const industryApplications = [
    {
      id: 'tech',
      name: 'Technology & software',
      desc: 'Product demonstrations, interface design, explainer videos, and technical animations.',
      slug: '/industries/technology-software',
      challenge: 'Explaining abstract cloud architectures and technical SaaS workflows to non-technical buyers.',
      deliverables: ['SaaS product demos', 'Figma UI design systems', '3D architecture visualizations', 'Technical onboarding videos'],
      impact: 'Accelerated enterprise sales cycles and reduced customer onboarding friction.'
    },
    {
      id: 'healthcare',
      name: 'Healthcare & life sciences',
      desc: 'Patient education, healthcare communication, instructional visuals, and medical learning media.',
      slug: '/industries/healthcare-life-sciences',
      challenge: 'Communicating complex biochemical mechanisms with absolute medical accuracy and patient empathy.',
      deliverables: ['Mechanism-of-action 3D animations', 'Patient education explainers', 'Clinical trial visual briefs', 'Compliant media assets'],
      impact: 'Improved patient comprehension and certified regulatory submission support.'
    },
    {
      id: 'education',
      name: 'Education & EdTech',
      desc: 'Digital learning content, educational animation, interactive experiences, and instructional graphics.',
      slug: '/industries/education-edtech',
      challenge: 'Maintaining high learner engagement in remote digital curricula while strictly ensuring accessibility.',
      deliverables: ['SCORM/xAPI course animations', 'Interactive simulations', 'Educational 2D character stories', 'Modular learning assets'],
      impact: 'Higher course completion rates with WCAG, ADA, and 508 compliance verification.'
    },
    {
      id: 'bfsi',
      name: 'BFSI',
      desc: 'Corporate communication, financial explainers, branded content, and digital experiences.',
      slug: '/industries/bfsi',
      challenge: 'Demystifying complex investment instruments and compliance mandates with high institutional trust.',
      deliverables: ['Executive town hall videos', 'Security policy explainers', 'Wealth portal UI design', 'Annual report motion infographics'],
      impact: 'Heightened brand trust and seamless regulatory policy adoption.'
    },
    {
      id: 'automotive',
      name: 'Automotive & manufacturing',
      desc: 'Product visualization, industrial animation, technical demonstrations, and training media.',
      slug: '/industries/automotive-manufacturing',
      challenge: 'Visualizing internal sub-assemblies, hazardous shop-floor procedures, and micro-mechanisms.',
      deliverables: ['CAD-to-3D mechanism simulations', 'Safety procedure walkthroughs', 'Assembly line explainers', 'Trade show sizzle reels'],
      impact: 'Zero-risk technician safety training and photorealistic pre-launch product showcases.'
    },
    {
      id: 'enterprise',
      name: 'Enterprise & professional services',
      desc: 'Brand identity, corporate videos, presentations, and digital communication assets.',
      slug: '/industries/professional-services',
      challenge: 'Unifying fragmented global sub-brands and positioning senior partners as leading industry authorities.',
      deliverables: ['Global brand identity guidelines', 'Executive leadership keynotes', 'Investor pitch decks', 'Client case study films'],
      impact: 'Unified global market presence and premium enterprise stakeholder positioning.'
    }
  ];

  const activeNode = creativeTriad[activeTriadIdx] || creativeTriad[0];
  const IconComp = activeNode.icon;

  return (
    <div className="multimedia-landing-page-root" style={{ backgroundColor: '#ffffff', color: 'var(--text-primary, #001738)' }}>
      {/* ========================================================================= */}
      {/* SECTION 1 - HERO (DARK AUTHORITY #000c22)                                 */}
      {/* ========================================================================= */}
      <section
        id="section-hero"
        style={{
          paddingTop: 'calc(var(--header-height) + 3.5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          backgroundColor: '#000c22',
          backgroundImage:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0, 69, 147, 0.45), transparent 70%), radial-gradient(ellipse 40% 40% at 85% 60%, rgba(4, 209, 214, 0.15), transparent 60%)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            opacity: 0.85,
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '2.5rem',
              position: 'relative',
              zIndex: 5
            }}
          >
            <ol
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                listStyle: 'none',
                padding: 0,
                margin: 0,
                gap: '0.5rem 0.7rem',
                fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif)",
                fontSize: '0.78rem',
                lineHeight: 1.45
              }}
            >
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('/');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'rgba(255, 255, 255, 0.72)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#67C84A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M3 10.5L12 3L21 10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M5.5 9.5V20H18.5V9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M9.5 20V14H14.5V20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>Home</span>
                </a>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)', flexShrink: 0 }} />

              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('/services');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'rgba(255, 255, 255, 0.72)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#67C84A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  <span>Services</span>
                </a>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)', flexShrink: 0 }} />

              <li
                aria-current="page"
                style={{
                  display: 'inline-flex',
                  alignItems: 'flex-start',
                  gap: '0.5rem',
                  color: '#ffffff',
                  fontWeight: 700,
                  letterSpacing: '0.02em',
                  textDecoration: 'none'
                ,
                  maxWidth: '100%'
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '5px',
                    height: '5px',
                    flexShrink: 0,
                    marginTop: '0.45em',
                    borderRadius: '50%',
                    background: '#67C84A',
                    display: 'inline-block',
                    boxShadow: '0 0 0 4px rgba(103,200,74,0.08)'
                  }}
                />
                <span>Multimedia</span>
              </li>
            </ol>
          </nav>

          {/* Two-Column Grid Layout */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.05fr 0.95fr',
              gap: '2.5rem',
              alignItems: 'center'
            }}
            className="multimedia-hero-grid"
          >
            <div>
              <h1
                style={{
                  fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                  fontWeight: 800,
                  lineHeight: 1.18,
                  letterSpacing: '-0.02em',
                  color: '#ffffff',
                  marginBottom: '1.25rem',
                  fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                }}
              >
                Creative experiences that
                <span
                  style={{
                    display: 'block',
                    background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginTop: '0.25rem'
                  }}
                >
                  Make ideas more powerful
                </span>
              </h1>

              <p
                style={{
                  fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                  color: 'rgba(255, 255, 255, 0.82)',
                  lineHeight: 1.65,
                  marginBottom: '2rem',
                  maxWidth: '48ch',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                Transform complex ideas, business messages, and learning content into compelling visual experiences. HexaLearn combines creative design, user experience, animation, and multimedia production to help organizations communicate clearly, strengthen their brand, and engage audiences across digital platforms.
              </p>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  onClick={() => onOpenConsultation('Multimedia & Creative Project')}
                  className="btn btn-primary"
                  style={{
                    padding: '0.85rem 1.85rem',
                    fontSize: '15.2px',
                    fontWeight: 700,
                    borderRadius: 'var(--radius-full)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    cursor: 'pointer'
                  }}
                >
                  <span>Discuss your creative project</span>
                  <ArrowRight size={16} color="#ffffff" />
                </button>

                <button
                  onClick={() => {
                    const el = document.getElementById('section-capabilities');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn btn-secondary"
                  style={{
                    padding: '0.85rem 1.65rem',
                    fontSize: '15.2px',
                    fontWeight: 700,
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    borderColor: 'rgba(255, 255, 255, 0.25)',
                    color: '#ffffff',
                    borderRadius: '50px',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <span>Explore our services</span>
                </button>
              </div>
            </div>

            {/* Interactive Hero Graphic Console */}
            <div>
              <MultimediaMainHeroGraphic
                onSelectTrack={() => {
                  const el = document.getElementById('section-capabilities');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2 - CREATIVE EXPERIENCE MATRIX (UNIQUE BESPOKE DESIGN)            */}
      {/* ========================================================================= */}

      <section
        id="section-intro"
        style={{
          padding: 'clamp(4rem, 6vw, 6rem) 0',
          background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
          borderBottom: '1px solid #e2e8f0',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Subtle Ambient Studio Glows */}
        <div
          style={{
            position: 'absolute',
            top: '10%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '800px',
            height: '400px',
            background: 'radial-gradient(ellipse, rgba(103, 200, 74, 0.08) 0%, rgba(0, 210, 212, 0.04) 50%, transparent 75%)',
            filter: 'blur(60px)',
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        <style>{`
          @keyframes studioVuPulse {
            0%, 100% { height: 6px; }
            50% { height: 22px; }
          }
          @keyframes studioDashFlow {
            to { stroke-dashoffset: -40; }
          }
          @keyframes studioFloatGlow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
          }
          .studio-main-grid {
            display: grid;
            grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.95fr);
            gap: 2rem;
            align-items: stretch;
          }
          .studio-mode-pill {
            padding: 0.65rem 1.25rem;
            border-radius: 9999px;
            font-size: 0.82rem;
            font-weight: 750;
            border: 1px solid #e2e8f0;
            background: #ffffff;
            color: #475569;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          }
          .studio-mode-pill:hover {
            border-color: #67C84A;
            color: #001238;
            transform: translateY(-2px);
            box-shadow: 0 4px 14px rgba(0, 18, 56, 0.06);
          }
          .studio-mode-pill.active {
            background: #001238;
            color: #ffffff;
            border-color: #001238;
            box-shadow: 0 6px 20px rgba(0, 18, 56, 0.18);
          }
          .studio-mode-pill.active .studio-pill-icon {
            color: #67C84A;
          }
          .studio-spec-chip {
            padding: 0.5rem 0.85rem;
            border-radius: 8px;
            background: #ffffff;
            border: 1px solid #e2e8f0;
            font-size: 0.78rem;
            font-weight: 600;
            color: #1e293b;
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            transition: all 0.2s ease;
          }
          .studio-spec-chip:hover {
            border-color: #3E8F2A;
            transform: translateY(-1px);
          }
          .studio-pipeline-step {
            flex: 1;
            padding: 1.15rem 1.25rem;
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            position: relative;
            transition: all 0.22s ease;
          }
          .studio-pipeline-step:hover {
            border-color: #67C84A;
            box-shadow: 0 6px 20px rgba(0, 18, 56, 0.06);
            transform: translateY(-2px);
          }
          @media (max-width: 1024px) {
            .multimedia-hero-grid {
              grid-template-columns: 1fr !important;
              gap: 2.5rem !important;
            }
            .studio-main-grid {
              grid-template-columns: 1fr;
              gap: 2rem;
            }
          }
          @media (max-width: 768px) {
            .studio-mode-selector {
              flex-direction: column;
              width: 100%;
            }
            .studio-mode-pill {
              width: 100%;
              justify-content: center;
            }
            .studio-pipeline-grid {
              grid-template-columns: 1fr !important;
            }
            .studio-chrome-header {
              padding: 0.85rem 1rem !important;
            }
            .studio-viewport-body {
              padding: 1.15rem !important;
            }
          }
        `}</style>

        <div className="container-wide" style={{ position: 'relative', zIndex: 2 }}>

          {/* ============================================================ */}
          {/* 1. TOP EDITORIAL HEADER & DISCIPLINE SWITCHER                */}
          {/* ============================================================ */}
          <div
            style={{
              textAlign: 'center',
              maxWidth: '820px',
              margin: '0 auto 3rem auto',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            {/* Global Design System Eyebrow Pill */}
            <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
              <Lightbulb size={14} color="var(--brand-primary, #3E8F2A)" strokeWidth={2.4} />
              <span>CREATIVE THINKING · DIGITAL EXPERIENCES</span>
            </div>

            {/* Main Section Headline */}
            <h1
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.2,
                letterSpacing: '-0.025em',
                color: 'var(--brand-navy-950, #001238)',
                margin: '0 0 1.25rem',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              Where creative thinking meets digital experiences
            </h1>

            {/* Description Paragraph */}
            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-secondary, #475467)',
                lineHeight: 1.65,
                margin: '0 0 2rem',
                maxWidth: '680px',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Effective communication starts with how information is structured, presented, and experienced. At HexaLearn, we bridge strategic visual storytelling, multi-format media production, and enterprise brand systems into memorable digital touchpoints that scale.
            </p>

            {/* 3 Interactive Discipline Switcher Pills */}
            <div
              className="studio-mode-selector"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.45rem',
                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                backdropFilter: 'blur(12px)',
                borderRadius: '9999px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 16px rgba(0, 18, 56, 0.05)'
              }}
              role="tablist"
            >
              {creativeTriad.map((tab, tIdx) => {
                const isActive = activeTriadIdx === tIdx;
                const TabIcon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTriadIdx(tIdx)}
                    className={`studio-mode-pill ${isActive ? 'active' : ''}`}
                    role="tab"
                    aria-selected={isActive}
                  >
                    <TabIcon className="studio-pill-icon" size={15} />
                    <span>0{tIdx + 1}. {tab.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ============================================================ */}
          {/* 2. GRAND INTERACTIVE STUDIO STAGE (BENTO MATRIX)             */}
          {/* ============================================================ */}
          <div className="studio-main-grid" style={{ marginBottom: '3.5rem' }}>

            {/* LEFT / CENTER: THE INTERACTIVE CREATIVE CANVAS WORKBENCH */}
            <div
              style={{
                backgroundColor: '#000f28',
                borderRadius: '24px',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                boxShadow: '0 25px 60px rgba(0, 15, 45, 0.28)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* Studio Window Chrome Header */}
              <div
                className="studio-chrome-header"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.6rem 0.85rem',
                  padding: '0.9rem 1.4rem',
                  backgroundColor: '#02163b',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
                }}
              >
                {/* Window Dots & Workspace Title */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0, flex: '1 1 200px' }}>
                  <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#ff5f56' }} />
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#ffbd2e' }} />
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#27c93f' }} />
                  </div>
                  <span style={{ fontSize: '0.82rem', color: '#f1f5f9', fontWeight: 750, letterSpacing: '0.04em', lineHeight: 1.35 }}>
                   HEXALEARN STUDIO WORKBENCH • {activeNode.badge}
                  </span>
                </div>

                {/* Workspace Spec Badge */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      whiteSpace: 'nowrap',
                      fontSize: '0.72rem',
                      lineHeight: 1,
                      color: '#67C84A',
                      backgroundColor: 'rgba(62, 143, 42, 0.2)',
                      padding: '0.32rem 0.72rem',
                      borderRadius: '9999px',
                      border: '1px solid rgba(103, 200, 74, 0.4)',
                      fontWeight: 750
                    }}
                  >
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#67C84A', flexShrink: 0 }} />
                    <span>Studio Live</span>
                  </span>
                </div>
              </div>

              {/* Central Viewport Display */}
              <div
                className="studio-viewport-body"
                style={{
                  flex: 1,
                  minHeight: '380px',
                  padding: '1.75rem',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  background: 'radial-gradient(ellipse at 50% 30%, rgba(0, 210, 212, 0.12) 0%, rgba(0, 15, 40, 0.98) 75%)'
                }}
              >
                {/* Tech Blueprint Grid Overlay */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `
                      linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
                    `,
                    backgroundSize: '36px 36px',
                    pointerEvents: 'none'
                  }}
                />

                {/* ============================================================ */}
                {/* DISCIPLINE 1: VISUAL STORYTELLING & VECTOR ARTBOARD          */}
                {/* ============================================================ */}
                {activeTriadIdx === 0 && (
                  <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {/* Artboard Top Bar with Studio Toolset */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: '0.35rem 0.65rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                        <span style={{ fontSize: '0.72rem', color: '#67C84A', fontWeight: 800 }}>TOOLS:</span>
                        <span style={{ fontSize: '0.72rem', color: '#ffffff', backgroundColor: 'rgba(103, 200, 74, 0.25)', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>Pen (P)</span>
                        <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Vector bezier</span>
                        <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Type scale</span>
                      </div>
                      <span style={{ fontSize: '0.74rem', color: '#00D2D4', fontWeight: 800, letterSpacing: '0.05em' }}>
                        SVG 300 DPI • SCALABLE TOKENS
                      </span>
                    </div>

                    {/* Vector Canvas Artboard Container */}
                    <div
                      style={{
                        backgroundColor: '#021a42',
                        borderRadius: '16px',
                        border: '1px solid rgba(0, 210, 212, 0.3)',
                        padding: '1.25rem',
                        boxShadow: '0 12px 30px rgba(0, 0, 0, 0.45)',
                        position: 'relative'
                      }}
                    >
                      {/* Color Tokens Strip */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700 }}>COLOR TOKENS:</span>
                          <span style={{ width: '20px', height: '20px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#001238', border: '1.5px solid rgba(255,255,255,0.4)', boxShadow: '0 2px 6px rgba(0,0,0,0.5)' }} title="#001238 Navy" />
                          <span style={{ width: '20px', height: '20px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#3E8F2A', border: '1.5px solid rgba(255,255,255,0.4)', boxShadow: '0 2px 6px rgba(0,0,0,0.5)' }} title="#3E8F2A Primary Green" />
                          <span style={{ width: '20px', height: '20px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#67C84A', border: '1.5px solid rgba(255,255,255,0.4)', boxShadow: '0 2px 6px rgba(0,0,0,0.5)' }} title="#67C84A Mint Accent" />
                          <span style={{ width: '20px', height: '20px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#00D2D4', border: '1.5px solid rgba(255,255,255,0.4)', boxShadow: '0 2px 6px rgba(0,0,0,0.5)' }} title="#00D2D4 Cyan" />
                        </div>
                        <span style={{ fontSize: '0.72rem', color: '#67C84A', fontWeight: 750 }}>
                          ✓ Figma tokens synced
                        </span>
                      </div>

                      {/* Interactive Bezier Vector Graphic Canvas */}
                      <svg viewBox="0 0 420 85" style={{ width: '100%', height: '72px', display: 'block' }}>
                        <defs>
                          <linearGradient id="vectorCurveGrad" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#00D2D4" />
                            <stop offset="50%" stopColor="#67C84A" />
                            <stop offset="100%" stopColor="#3E8F2A" />
                          </linearGradient>
                        </defs>
                        {/* Guide Grid */}
                        <line x1="0" y1="42" x2="420" y2="42" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                        {/* Tangent control lines */}
                        <line x1="70" y1="12" x2="120" y2="70" stroke="#00D2D4" strokeWidth="1" opacity="0.6" />
                        <line x1="280" y1="15" x2="340" y2="65" stroke="#67C84A" strokeWidth="1" opacity="0.6" />
                        {/* Main Bezier Wave */}
                        <path d="M 15,65 C 70,12 120,70 190,40 C 260,10 280,15 340,65 C 375,90 395,45 410,25" fill="none" stroke="url(#vectorCurveGrad)" strokeWidth="3" />
                        {/* Control Handles & Anchors */}
                        <circle cx="15" cy="65" r="5" fill="#67C84A" stroke="#001238" strokeWidth="2" />
                        <circle cx="70" cy="12" r="3.5" fill="#00D2D4" />
                        <circle cx="190" cy="40" r="5" fill="#67C84A" stroke="#001238" strokeWidth="2" />
                        <circle cx="280" cy="15" r="3.5" fill="#00D2D4" />
                        <circle cx="340" cy="65" r="5" fill="#67C84A" stroke="#001238" strokeWidth="2" />
                        <circle cx="410" cy="25" r="5" fill="#67C84A" stroke="#001238" strokeWidth="2" />
                      </svg>

                      {/* Typography Token Specimen */}
                      <div
                        style={{
                          marginTop: '0.85rem',
                          paddingTop: '0.85rem',
                          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          flexWrap: 'wrap',
                          gap: '0.5rem'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.6rem' }}>
                          <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-heading)' }}>Aa</span>
                          <span style={{ fontSize: '0.74rem', color: '#cbd5e1' }}>Plus Jakarta Sans (800) • Inter (400)</span>
                        </div>
                        <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                          Scale: 42.4px / 28px / 18px / 15.2px
                        </span>
                      </div>
                    </div>

                    {/* Multi-Device Responsive Vector Frame Layout SVG */}
                    <div
                      style={{
                        backgroundColor: '#021a42',
                        borderRadius: '16px',
                        border: '1px solid rgba(0, 210, 212, 0.25)',
                        padding: '1rem 1.25rem',
                        boxShadow: '0 12px 30px rgba(0, 0, 0, 0.35)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.35rem 0.75rem', marginBottom: '0.65rem' }}>
                        <span style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 800, letterSpacing: '0.08em' }}>
                          RESPONSIVE VECTOR ARTBOARD MATRIX
                        </span>
                        <span style={{ fontSize: '0.66rem', color: '#67C84A', fontWeight: 700, whiteSpace: 'nowrap' }}>
                          ● DPI agnostic • SVG fluid grid
                        </span>
                      </div>

                      <svg viewBox="0 0 500 152" style={{ width: '100%', height: '136px', display: 'block' }}>
                        <defs>
                          <linearGradient id="artboardGrad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="rgba(0, 210, 212, 0.2)" />
                            <stop offset="100%" stopColor="rgba(62, 143, 42, 0.15)" />
                          </linearGradient>
                          <linearGradient id="cardGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.1)" />
                            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.03)" />
                          </linearGradient>
                        </defs>

                        {/* Desktop Frame (16:9) */}
                        <g>
                          <rect x="10" y="6" width="220" height="110" rx="6" fill="#001238" stroke="rgba(0, 210, 212, 0.5)" strokeWidth="1.2" />
                          <rect x="18" y="12" width="204" height="11" rx="3" fill="rgba(255, 255, 255, 0.08)" />
                          <circle cx="25" cy="17.5" r="2.5" fill="#3E8F2A" />
                          <rect x="33" y="15.5" width="35" height="4" rx="2" fill="#67C84A" />
                          <rect x="18" y="28" width="125" height="38" rx="4" fill="url(#artboardGrad)" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="0.8" />
                          <rect x="25" y="35" width="70" height="6" rx="2" fill="#ffffff" />
                          <rect x="25" y="44" width="105" height="4" rx="2" fill="#94a3b8" />
                          <rect x="25" y="51" width="90" height="4" rx="2" fill="#94a3b8" />
                          <rect x="25" y="57" width="40" height="4" rx="2" fill="#3E8F2A" />
                          <rect x="150" y="28" width="72" height="38" rx="4" fill="rgba(0, 210, 212, 0.1)" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="0.8" />
                          <circle cx="186" cy="47" r="13" fill="none" stroke="#00D2D4" strokeWidth="1.5" strokeDasharray="3 2" />
                          <circle cx="186" cy="47" r="5.5" fill="#67C84A" />
                          <rect x="18" y="72" width="64" height="36" rx="4" fill="url(#cardGrad)" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.8" />
                          <rect x="24" y="78" width="30" height="4" rx="2" fill="#67C84A" />
                          <rect x="24" y="86" width="50" height="3" rx="1.5" fill="#94a3b8" />
                          <rect x="24" y="92" width="40" height="3" rx="1.5" fill="#94a3b8" />
                          <rect x="88" y="72" width="64" height="36" rx="4" fill="url(#cardGrad)" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.8" />
                          <rect x="94" y="78" width="30" height="4" rx="2" fill="#00D2D4" />
                          <rect x="94" y="86" width="50" height="3" rx="1.5" fill="#94a3b8" />
                          <rect x="94" y="92" width="40" height="3" rx="1.5" fill="#94a3b8" />
                          <rect x="158" y="72" width="64" height="36" rx="4" fill="url(#cardGrad)" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.8" />
                          <rect x="164" y="78" width="30" height="4" rx="2" fill="#67C84A" />
                          <rect x="164" y="86" width="50" height="3" rx="1.5" fill="#94a3b8" />
                          <rect x="164" y="92" width="40" height="3" rx="1.5" fill="#94a3b8" />
                          <text x="120" y="138" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontWeight="700">1920 × 1080 (Desktop 16:9)</text>
                        </g>

                        {/* Tablet Frame (4:3) */}
                        <g>
                          <rect x="250" y="10" width="130" height="106" rx="6" fill="#001238" stroke="rgba(103, 200, 74, 0.45)" strokeWidth="1.2" />
                          <rect x="256" y="16" width="118" height="9" rx="2.5" fill="rgba(255, 255, 255, 0.08)" />
                          <rect x="262" y="18.5" width="25" height="4" rx="2" fill="#67C84A" />
                          <rect x="256" y="29" width="118" height="32" rx="3" fill="url(#artboardGrad)" />
                          <rect x="262" y="35" width="60" height="5" rx="2" fill="#ffffff" />
                          <rect x="262" y="43" width="80" height="3" rx="1.5" fill="#94a3b8" />
                          <rect x="262" y="48" width="30" height="4" rx="2" fill="#3E8F2A" />
                          <rect x="256" y="66" width="56" height="42" rx="3" fill="url(#cardGrad)" />
                          <rect x="262" y="72" width="30" height="3" rx="1.5" fill="#67C84A" />
                          <rect x="318" y="66" width="56" height="42" rx="3" fill="url(#cardGrad)" />
                          <rect x="324" y="72" width="30" height="3" rx="1.5" fill="#00D2D4" />
                          <text x="315" y="138" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontWeight="700">768 × 1024 (Tablet)</text>
                        </g>

                        {/* Mobile Frame (9:16) */}
                        <g>
                          <rect x="400" y="6" width="88" height="110" rx="8" fill="#001238" stroke="rgba(0, 210, 212, 0.55)" strokeWidth="1.2" />
                          <rect x="432" y="10" width="24" height="3" rx="1.5" fill="rgba(255, 255, 255, 0.2)" />
                          <rect x="406" y="17" width="76" height="26" rx="3" fill="url(#artboardGrad)" />
                          <rect x="412" y="22" width="40" height="4" rx="2" fill="#ffffff" />
                          <rect x="412" y="28" width="55" height="3" rx="1.5" fill="#94a3b8" />
                          <rect x="412" y="33" width="25" height="4" rx="2" fill="#3E8F2A" />
                          <rect x="406" y="48" width="76" height="28" rx="3" fill="url(#cardGrad)" />
                          <rect x="412" y="54" width="35" height="3" rx="1.5" fill="#67C84A" />
                          <rect x="406" y="80" width="76" height="28" rx="3" fill="url(#cardGrad)" />
                          <rect x="412" y="86" width="35" height="3" rx="1.5" fill="#00D2D4" />
                          <text x="444" y="138" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontWeight="700">375 × 812 (Mobile)</text>
                        </g>
                      </svg>
                    </div>
                  </div>
                )}

                {/* ============================================================ */}
                {/* DISCIPLINE 2: MULTI-PLATFORM CINEMA 4K & MOTION TIMELINE     */}
                {/* ============================================================ */}
                {activeTriadIdx === 1 && (
                  <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {/* Cinema Studio Top Bar */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#ff5f56', boxShadow: '0 0 8px #ff5f56' }} />
                        <span style={{ fontSize: '0.74rem', color: '#f1f5f9', fontWeight: 800 }}>REC • 4K CINEMA MASTERING</span>
                        <span style={{ fontSize: '0.7rem', color: '#67C84A', backgroundColor: 'rgba(103, 200, 74, 0.2)', padding: '0.15rem 0.45rem', borderRadius: '4px' }}>
                          00:04:18:24
                        </span>
                      </div>
                      <span style={{ fontSize: '0.74rem', color: '#67C84A', fontWeight: 800 }}>
                        Apple ProRes 422 HQ • 60 FPS
                      </span>
                    </div>

                    {/* Multi-Track Timeline Console */}
                    <div
                      style={{
                        backgroundColor: '#021a42',
                        borderRadius: '16px',
                        border: '1px solid rgba(103, 200, 74, 0.3)',
                        padding: '1.25rem',
                        boxShadow: '0 12px 30px rgba(0, 0, 0, 0.45)'
                      }}
                    >
                      {/* Track 1: 4K Video A-Roll */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.65rem' }}>
                        <span style={{ fontSize: '0.68rem', color: '#94a3b8', width: '56px', fontWeight: 750 }}>A-ROLL</span>
                        <div style={{ flex: 1, height: '20px', borderRadius: '4px', backgroundColor: 'rgba(56, 189, 248, 0.15)', border: '1px solid rgba(56, 189, 248, 0.4)', position: 'relative', overflow: 'hidden' }}>
                          <div
                            style={{
                              position: 'absolute',
                              left: '8%',
                              right: '22%',
                              top: 0,
                              bottom: 0,
                              backgroundColor: 'rgba(56, 189, 248, 0.45)',
                              borderRadius: '3px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              padding: '0 0.5rem'
                            }}
                          >
                            <span style={{ fontSize: '0.65rem', color: '#ffffff', fontWeight: 700, letterSpacing: '0.02em', whiteSpace: 'nowrap' }}>
                              Interview 4K Raw
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Track 2: 2D/3D Kinetic Graphics */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.65rem' }}>
                        <span style={{ fontSize: '0.68rem', color: '#94a3b8', width: '56px', fontWeight: 750 }}>MOTION</span>
                        <div style={{ flex: 1, height: '20px', borderRadius: '4px', backgroundColor: 'rgba(103, 200, 74, 0.15)', border: '1px solid rgba(103, 200, 74, 0.4)', position: 'relative', overflow: 'hidden' }}>
                          <div
                            style={{
                              position: 'absolute',
                              left: '18%',
                              right: '18%',
                              top: 0,
                              bottom: 0,
                              backgroundColor: 'rgba(103, 200, 74, 0.45)',
                              borderRadius: '3px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              padding: '0 0.5rem'
                            }}
                          >
                            <span style={{ fontSize: '0.65rem', color: '#ffffff', fontWeight: 700, letterSpacing: '0.02em', whiteSpace: 'nowrap' }}>
                              Lottie 3D Kinetic Text
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Track 3: Audio Mastering & Waveform */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                        <span style={{ fontSize: '0.68rem', color: '#94a3b8', width: '56px', fontWeight: 750 }}>AUDIO</span>
                        <div style={{ flex: 1, height: '24px', backgroundColor: 'rgba(0, 10, 30, 0.65)', borderRadius: '4px', padding: '0 0.5rem', display: 'flex', alignItems: 'center', gap: '3px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                          {Array.from({ length: 36 }).map((_, i) => (
                            <span
                              key={i}
                              style={{
                                flex: 1,
                                height: `${5 + ((i * 11) % 15)}px`,
                                borderRadius: '2px',
                                backgroundColor: i % 3 === 0 ? '#00D2D4' : '#67C84A',
                                opacity: 0.85
                              }}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Format Export Tags */}
                      <div
                        style={{
                          marginTop: '0.85rem',
                          paddingTop: '0.85rem',
                          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          flexWrap: 'wrap',
                          gap: '0.5rem'
                        }}
                      >
                        <span style={{ fontSize: '0.72rem', color: '#67C84A', fontWeight: 750 }}>
                          ✓ SCORM 1.2/2004 &amp; xAPI Verified
                        </span>
                        <span style={{ fontSize: '0.72rem', color: '#cbd5e1' }}>
                          Responsive across 100+ screen ratios
                        </span>
                      </div>
                    </div>

                    {/* 4-Channel Encoding & Delivery Matrix SVG */}
                    <div
                      style={{
                        backgroundColor: '#021a42',
                        borderRadius: '16px',
                        border: '1px solid rgba(103, 200, 74, 0.3)',
                        padding: '1rem 1.25rem',
                        boxShadow: '0 12px 30px rgba(0, 0, 0, 0.35)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                        <span style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 800, letterSpacing: '0.08em' }}>
                          MULTI-CHANNEL ENCODING &amp; DELIVERY MATRIX
                        </span>
                        <span style={{ fontSize: '0.66rem', color: '#67C84A', fontWeight: 700 }}>
                          ● 4 Streams ready • Zero artifacts
                        </span>
                      </div>

                      <svg viewBox="0 0 500 120" style={{ width: '100%', height: '110px', display: 'block' }}>
                        {/* Stream 1: Cinema Master 4K */}
                        <g>
                          <rect x="10" y="8" width="112" height="104" rx="8" fill="#001238" stroke="rgba(56, 189, 248, 0.45)" strokeWidth="1" />
                          <circle cx="26" cy="24" r="5" fill="#38BDF8" />
                          <text x="38" y="27" fill="#ffffff" fontSize="9.5" fontWeight="800">Cinema 4K</text>
                          <text x="18" y="44" fill="#94a3b8" fontSize="7.5">ProRes 422 HQ</text>
                          <text x="18" y="56" fill="#67C84A" fontSize="7.5" fontWeight="700">3840×2160 • 60 FPS</text>
                          <rect x="18" y="68" width="96" height="5" rx="2.5" fill="rgba(255,255,255,0.08)" />
                          <rect x="18" y="68" width="88" height="5" rx="2.5" fill="#38BDF8" />
                          <text x="18" y="86" fill="#94a3b8" fontSize="7">Master Delivery</text>
                          <rect x="18" y="93" width="58" height="13" rx="3" fill="rgba(56, 189, 248, 0.15)" />
                          <text x="24" y="103" fill="#38BDF8" fontSize="7" fontWeight="750">220 Mbps</text>
                        </g>

                        {/* Stream 2: LMS Package */}
                        <g>
                          <rect x="132" y="8" width="112" height="104" rx="8" fill="#001238" stroke="rgba(103, 200, 74, 0.45)" strokeWidth="1" />
                          <circle cx="148" cy="24" r="5" fill="#67C84A" />
                          <text x="160" y="27" fill="#ffffff" fontSize="9.5" fontWeight="800">LMS Package</text>
                          <text x="140" y="44" fill="#94a3b8" fontSize="7.5">SCORM 1.2/xAPI</text>
                          <text x="140" y="56" fill="#67C84A" fontSize="7.5" fontWeight="700">Enterprise Verified</text>
                          <rect x="140" y="68" width="96" height="5" rx="2.5" fill="rgba(255,255,255,0.08)" />
                          <rect x="140" y="68" width="76" height="5" rx="2.5" fill="#67C84A" />
                          <text x="140" y="86" fill="#94a3b8" fontSize="7">100% LMS Passed</text>
                          <rect x="140" y="93" width="62" height="13" rx="3" fill="rgba(103, 200, 74, 0.15)" />
                          <text x="146" y="103" fill="#67C84A" fontSize="7" fontWeight="750">LMS Ready</text>
                        </g>

                        {/* Stream 3: Mobile Streaming */}
                        <g>
                          <rect x="254" y="8" width="112" height="104" rx="8" fill="#001238" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1" />
                          <circle cx="270" cy="24" r="5" fill="#00D2D4" />
                          <text x="282" y="27" fill="#ffffff" fontSize="9.5" fontWeight="800">Mobile Stream</text>
                          <text x="262" y="44" fill="#94a3b8" fontSize="7.5">H.265/AV1 (9:16)</text>
                          <text x="262" y="56" fill="#00D2D4" fontSize="7.5" fontWeight="700">1080×1920 Vertical</text>
                          <rect x="262" y="68" width="96" height="5" rx="2.5" fill="rgba(255,255,255,0.08)" />
                          <rect x="262" y="68" width="82" height="5" rx="2.5" fill="#00D2D4" />
                          <text x="262" y="86" fill="#94a3b8" fontSize="7">Adaptive Bitrate</text>
                          <rect x="262" y="93" width="58" height="13" rx="3" fill="rgba(0, 210, 212, 0.15)" />
                          <text x="268" y="103" fill="#00D2D4" fontSize="7" fontWeight="750">Ultra Fast</text>
                        </g>

                        {/* Stream 4: Interactive Web Lottie */}
                        <g>
                          <rect x="376" y="8" width="114" height="104" rx="8" fill="#001238" stroke="rgba(255, 189, 46, 0.45)" strokeWidth="1" />
                          <circle cx="392" cy="24" r="5" fill="#ffbd2e" />
                          <text x="404" y="27" fill="#ffffff" fontSize="9.5" fontWeight="800">Web Motion</text>
                          <text x="384" y="44" fill="#94a3b8" fontSize="7.5">Lottie JSON/SVG</text>
                          <text x="384" y="56" fill="#ffbd2e" fontSize="7.5" fontWeight="700">60 FPS Lightweight</text>
                          <rect x="384" y="68" width="98" height="5" rx="2.5" fill="rgba(255,255,255,0.08)" />
                          <rect x="384" y="68" width="90" height="5" rx="2.5" fill="#ffbd2e" />
                          <text x="384" y="86" fill="#94a3b8" fontSize="7">&lt; 150KB Asset Size</text>
                          <rect x="384" y="93" width="62" height="13" rx="3" fill="rgba(255, 189, 46, 0.15)" />
                          <text x="390" y="103" fill="#ffbd2e" fontSize="7" fontWeight="750">Web Native</text>
                        </g>
                      </svg>
                    </div>
                  </div>
                )}

                {/* ============================================================ */}
                {/* DISCIPLINE 3: ENTERPRISE BRAND GOVERNANCE & ACCESSIBILITY     */}
                {/* ============================================================ */}
                {activeTriadIdx === 2 && (
                  <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {/* Governance Top Bar */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <span style={{ fontSize: '0.74rem', color: '#00D2D4', fontWeight: 800, letterSpacing: '0.05em' }}>
                        SECURITY &amp; COMPLIANCE AUDIT SUITE
                      </span>
                      <span style={{ fontSize: '0.72rem', color: '#67C84A', backgroundColor: 'rgba(62, 143, 42, 0.25)', padding: '0.2rem 0.6rem', borderRadius: '4px', fontWeight: 750 }}>
                        AAA Compliant
                      </span>
                    </div>

                    {/* Governance Metrics Box */}
                    <div
                      style={{
                        backgroundColor: '#021a42',
                        borderRadius: '16px',
                        border: '1px solid rgba(0, 210, 212, 0.3)',
                        padding: '1.25rem',
                        boxShadow: '0 12px 30px rgba(0, 0, 0, 0.45)'
                      }}
                    >
                      {/* Metric Cards Row */}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', marginBottom: '1rem' }}>
                        <div style={{ padding: '0.75rem', borderRadius: '10px', backgroundColor: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                          <div style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 700 }}>CONTRAST AUDIT</div>
                          <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#67C84A', marginTop: '2px' }}>4.5:1 Ratio Passed</div>
                          <div style={{ fontSize: '0.68rem', color: '#38BDF8', marginTop: '2px' }}>Zero Color Regressions</div>
                        </div>
                        <div style={{ padding: '0.75rem', borderRadius: '10px', backgroundColor: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                          <div style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 700 }}>INFORMATION SECURITY</div>
                          <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#00D2D4', marginTop: '2px' }}>{iso27001Label}</div>
                          <div style={{ fontSize: '0.68rem', color: '#94a3b8', marginTop: '2px' }}>Certified Infrastructure</div>
                        </div>
                      </div>

                      {/* Strict Accessibility Standard Reference */}
                      <div style={{ fontSize: '0.76rem', color: '#f1f5f9', display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(62, 143, 42, 0.12)', padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid rgba(62, 143, 42, 0.25)' }}>
                        <span style={{ color: '#67C84A', fontWeight: 800 }}>✓</span>
                        <span>Built for <strong>WCAG, ADA, and 508 compliance</strong> across all screen readers</span>
                      </div>

                      {/* Source Handover Spec */}
                      <div
                        style={{
                          marginTop: '0.85rem',
                          paddingTop: '0.85rem',
                          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          flexWrap: 'wrap',
                          gap: '0.5rem'
                        }}
                      >
                        <span style={{ fontSize: '0.72rem', color: '#67C84A', fontWeight: 750 }}>
                          ✓ 100% Full Source Asset Ownership
                        </span>
                        <span style={{ fontSize: '0.72rem', color: '#cbd5e1' }}>
                          Modular Tokens Synchronized with Code
                        </span>
                      </div>
                    </div>

                    {/* Enterprise Brand Governance & Accessibility Architecture Pipeline SVG */}
                    <div
                      style={{
                        backgroundColor: '#021a42',
                        borderRadius: '16px',
                        border: '1px solid rgba(0, 210, 212, 0.3)',
                        padding: '1rem 1.25rem',
                        boxShadow: '0 12px 30px rgba(0, 0, 0, 0.35)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                        <span style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 800, letterSpacing: '0.08em' }}>
                          GOVERNANCE &amp; ACCESSIBILITY PIPELINE ARCHITECTURE
                        </span>
                        <span style={{ fontSize: '0.66rem', color: '#67C84A', fontWeight: 700 }}>
                          ● Continuous Verification Active
                        </span>
                      </div>

                      <svg viewBox="0 0 500 135" style={{ width: '100%', height: '125px', display: 'block' }}>
                        <defs>
                          <linearGradient id="govLineGrad" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#00D2D4" />
                            <stop offset="50%" stopColor="#67C84A" />
                            <stop offset="100%" stopColor="#3E8F2A" />
                          </linearGradient>
                          <filter id="nodeGlow" x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur stdDeviation="3" result="blur" />
                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                          </filter>
                        </defs>

                        {/* Connection Flow Lines Behind Nodes */}
                        <path
                          d="M 148,65 L 182,65"
                          stroke="url(#govLineGrad)"
                          strokeWidth="2.5"
                          strokeDasharray="4 3"
                          style={{ animation: 'studioDashFlow 2s linear infinite' }}
                        />
                        <polygon points="182,65 174,60 174,70" fill="#67C84A" />

                        <path
                          d="M 328,65 L 362,65"
                          stroke="url(#govLineGrad)"
                          strokeWidth="2.5"
                          strokeDasharray="4 3"
                          style={{ animation: 'studioDashFlow 2s linear infinite' }}
                        />
                        <polygon points="362,65 354,60 354,70" fill="#3E8F2A" />

                        {/* Node 1: Token Engine */}
                        <g>
                          <rect x="8" y="10" width="140" height="114" rx="8" fill="#001238" stroke="rgba(0, 210, 212, 0.5)" strokeWidth="1.2" />
                          <rect x="16" y="16" width="60" height="14" rx="3" fill="rgba(0, 210, 212, 0.15)" />
                          <text x="22" y="26" fill="#00D2D4" fontSize="7.5" fontWeight="800">01. TOKENS</text>
                          <text x="16" y="44" fill="#ffffff" fontSize="9.5" fontWeight="800">Token Engine</text>
                          <text x="16" y="58" fill="#94a3b8" fontSize="7.5">Color &amp; Type Tokens</text>
                          <text x="16" y="70" fill="#94a3b8" fontSize="7.5">Figma Code Sync</text>
                          <rect x="16" y="80" width="124" height="1" fill="rgba(255,255,255,0.08)" />
                          <circle cx="23" cy="95" r="3.5" fill="#67C84A" />
                          <text x="31" y="98" fill="#67C84A" fontSize="7.5" fontWeight="700">Zero Design Drift</text>
                          <text x="16" y="112" fill="#cbd5e1" fontSize="7">Automated CI Sync</text>
                        </g>

                        {/* Node 2: Compliance Gate (WCAG, ADA, and 508 compliance) */}
                        <g>
                          <rect x="182" y="10" width="146" height="114" rx="8" fill="#001238" stroke="rgba(103, 200, 74, 0.6)" strokeWidth="1.4" filter="url(#nodeGlow)" />
                          <rect x="190" y="16" width="68" height="14" rx="3" fill="rgba(103, 200, 74, 0.2)" />
                          <text x="196" y="26" fill="#67C84A" fontSize="7.5" fontWeight="800">02. AUDIT GATE</text>
                          <text x="190" y="44" fill="#ffffff" fontSize="9.5" fontWeight="800">Compliance Gate</text>
                          <circle cx="197" cy="58" r="3" fill="#67C84A" />
                          <text x="205" y="61" fill="#67C84A" fontSize="7.5" fontWeight="700">4.5:1 &amp; 7:1 AAA Passed</text>
                          <circle cx="197" cy="72" r="3" fill="#00D2D4" />
                          <text x="205" y="75" fill="#00D2D4" fontSize="7.5" fontWeight="700">Screen Reader ARIA Tree</text>
                          <rect x="190" y="84" width="130" height="1" fill="rgba(255,255,255,0.08)" />
                          <text x="190" y="98" fill="#ffffff" fontSize="7.5" fontWeight="700">WCAG, ADA, and 508</text>
                          <text x="190" y="112" fill="#94a3b8" fontSize="7">compliance validated</text>
                        </g>

                        {/* Node 3: Asset Vault & Handover */}
                        <g>
                          <rect x="362" y="10" width="130" height="114" rx="8" fill="#001238" stroke="rgba(62, 143, 42, 0.55)" strokeWidth="1.2" />
                          <rect x="370" y="16" width="60" height="14" rx="3" fill="rgba(62, 143, 42, 0.2)" />
                          <text x="376" y="26" fill="#67C84A" fontSize="7.5" fontWeight="800">03. VAULT</text>
                          <text x="370" y="44" fill="#ffffff" fontSize="9.5" fontWeight="800">Asset Vault</text>
                          <text x="370" y="58" fill="#94a3b8" fontSize="7.5">100% Full Source IP</text>
                          <text x="370" y="70" fill="#94a3b8" fontSize="7.5">SCORM/xAPI/Vector</text>
                          <rect x="370" y="80" width="114" height="1" fill="rgba(255,255,255,0.08)" />
                          <circle cx="377" cy="95" r="3.5" fill="#00D2D4" />
                          <text x="385" y="98" fill="#00D2D4" fontSize="7.5" fontWeight="700">{iso27001Label}</text>
                          <text x="370" y="112" fill="#cbd5e1" fontSize="7">Enterprise Protected</text>
                        </g>
                      </svg>
                    </div>
                  </div>
                )}

                {/* Bottom Canvas Status Line */}
                <div
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '1rem',
                    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                    color: '#94a3b8',
                    fontSize: '0.74rem'
                  }}
                >
                  <span>Architecture: <strong style={{ color: '#ffffff' }}>{activeNode.title}</strong></span>
                  <span style={{ color: '#67C84A', fontWeight: 700 }}>Telemetry: {activeNode.metrics[0]}</span>
                </div>
              </div>
            </div>

            {/* RIGHT: SPECIFICATIONS & HIGHLIGHTS BENTO PANEL */}
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '24px',
                border: '1px solid #e2e8f0',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 10px 30px rgba(0, 18, 56, 0.05)'
              }}
            >
              <div>
                {/* Discipline Title */}
                <h3
                  style={{
                    fontSize: 'clamp(1.35rem, 2vw, 1.65rem)',
                    fontWeight: 800,
                    color: '#001238',
                    lineHeight: 1.25,
                    marginBottom: '0.5rem',
                    fontFamily: 'var(--font-heading)'
                  }}
                >
                  {activeNode.title}
                </h3>

                {/* Subtitle */}
                <div style={{ fontSize: '0.92rem', color: '#3E8F2A', fontWeight: 700, marginBottom: '1rem' }}>
                  {activeNode.subtitle}
                </div>

                {/* Detailed Description */}
                <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                  {activeNode.desc}
                </p>

                {/* Key Metrics Strip */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#64748b', letterSpacing: '0.08em', marginBottom: '0.65rem' }}>
                    ENGINEERING METRICS
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {activeNode.metrics.map((m, mIdx) => (
                      <div
                        key={mIdx}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          fontSize: '0.84rem',
                          fontWeight: 700,
                          color: '#001238',
                          padding: '0.5rem 0.75rem',
                          backgroundColor: '#f8fafc',
                          borderRadius: '8px',
                          border: '1px solid #e2e8f0'
                        }}
                      >
                        <CheckCircle2 size={16} color="#3E8F2A" strokeWidth={2.5} />
                        <span>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Deliverables Pills */}
                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#64748b', letterSpacing: '0.08em', marginBottom: '0.65rem' }}>
                    CORE DELIVERABLES
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {activeNode.highlights.map((h, hIdx) => (
                      <span key={hIdx} className="studio-spec-chip">
                        <span>•</span> {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div style={{ paddingTop: '1.75rem', marginTop: '1.75rem', borderTop: '1px solid #e2e8f0' }}>
                <button
                  onClick={() => onOpenConsultation(`Multimedia Track: ${activeNode.title}`)}
                  className="btn btn-primary"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    fontSize: '15.2px',
                    fontWeight: 700,
                    padding: '0.85rem 1.5rem',
                    backgroundColor: '#3E8F2A',
                    color: '#ffffff',
                    borderRadius: '9999px',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    boxShadow: '0 4px 16px rgba(62, 143, 42, 0.28)',
                    transition: 'all 0.22s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#347823';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#3E8F2A';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <span>Consult with our creative team</span>
                  <ArrowRight size={16} strokeWidth={2.2} />
                </button>
              </div>
            </div>

          </div>

          {/* ============================================================ */}
          {/* 3. BOTTOM: 4-STAGE INTEGRATED CREATIVE LIFECYCLE STRIP      */}
          {/* ============================================================ */}
          <div>
            <div
              style={{
                textAlign: 'center',
                marginBottom: '1.5rem',
                fontSize: '0.76rem',
                fontWeight: 800,
                color: '#64748b',
                letterSpacing: '0.1em'
              }}
            >
              HEXALEARN INTEGRATED CREATIVE PRODUCTION PIPELINE
            </div>

            <div
              className="studio-pipeline-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '1rem'
              }}
            >
              {[
                { step: '01', title: 'Narrative blueprint', desc: 'Strategy, audience journeys, and conceptual storytelling.' },
                { step: '02', title: 'Visual art direction', desc: 'Vector design systems, bespoke illustration, and color tokenization.' },
                { step: '03', title: 'Production & motion', desc: 'Cinema 4K filming, 2D/3D animation, and multi-track audio.' },
                { step: '04', title: 'Quality & governance', desc: 'WCAG, ADA, and 508 compliance, SCORM/xAPI packaging, and launch.' }
              ].map((p, pIdx) => (
                <div key={p.step} className="studio-pipeline-step">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.45rem' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 850, color: '#3E8F2A', fontFamily: 'var(--font-heading)' }}>
                      STAGE {p.step}
                    </span>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: pIdx === 3 ? '#67C84A' : '#94a3b8' }} />
                  </div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 750, color: '#001238', marginBottom: '0.35rem', lineHeight: 1.3 }}>
                    {p.title}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.45 }}>
                    {p.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3 - PRACTICE EXPLORER STUDIO (REDESIGNED: NO REPETITIVE CARDS)   */}
      {/* ========================================================================= */}

      <section id="section-capabilities" className="creative-capabilities">
        <style>{`
    .creative-capabilities {
      position: relative;
      padding: clamp(65px, 7vw, 100px) 0;
      overflow: hidden;
      background: #f5f8fa;
      color: #001238;
    }

    .creative-capabilities * {
      box-sizing: border-box;
    }

    .creative-capabilities .cap-header {
      display: grid;
      grid-template-columns: 1fr .8fr;
      gap: 50px;
      align-items: end;
      margin-bottom: 42px;
    }

    .creative-capabilities .cap-heading {
      max-width: 650px;
      margin: 0 0 1rem;
      color: #001238;
      font-size: clamp(2rem, 3.5vw, 2.75rem);
      font-weight: 800;
      letter-spacing: -0.025em;
      line-height: 1.18;
      font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
    }

    .creative-capabilities .cap-heading span {
      color: #397d36;
    }

    .creative-capabilities .cap-intro {
      margin: 0 0 5px;
      max-width: 480px;
      color: var(--text-secondary, #475467);
      font-size: clamp(1rem, 1.2vw, 1.125rem);
      line-height: 1.65;
      font-family: var(--font-sans, "Inter", sans-serif);
    }

    /* Multimedia visual strip */

    .creative-capabilities .media-stage {
      position: relative;
      min-height: 195px;
      margin-bottom: 34px;
      padding: 23px 27px;
      overflow: hidden;
      border-radius: 17px;
      background:
        radial-gradient(ellipse at 78% 50%, rgba(0,210,212,.15), transparent 40%),
        linear-gradient(110deg, #000c22, #071d3c 65%, #001238);
      color: #fff;
    }

    .creative-capabilities .media-stage::before {
      content: "";
      position: absolute;
      width: 270px;
      height: 270px;
      right: 7%;
      top: -155px;
      border: 1px solid rgba(0,210,212,.18);
      border-radius: 50%;
      box-shadow:
        0 0 0 24px rgba(0,210,212,.025),
        0 0 0 50px rgba(0,210,212,.025);
    }

    .creative-capabilities .media-stage::after {
      content: "";
      position: absolute;
      right: 0;
      bottom: 0;
      width: 45%;
      height: 1px;
      background: linear-gradient(90deg, transparent, #00d2d4, #67c84a);
    }

    .creative-capabilities .media-stage-content {
      position: relative;
      z-index: 2;
      display: grid;
      grid-template-columns: .8fr 1.2fr;
      gap: 35px;
      align-items: center;
    }

    .creative-capabilities .media-stage-label {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #67c84a;
      font-size: 9px;
      font-weight: 800;
      letter-spacing: 1.8px;
      margin-bottom: 13px;
    }

    .creative-capabilities .media-stage-title {
      margin: 0;
      max-width: 290px;
      font-size: clamp(22px, 2.5vw, 30px);
      font-weight: 800;
      line-height: 1.2;
      letter-spacing: -.7px;
    }

    .creative-capabilities .media-stage-title span {
      color: #00d2d4;
    }

    .creative-capabilities .media-stage-note {
      margin-top: 10px;
      color: #9db2c9;
      font-size: 12px;
      line-height: 1.6;
    }

    .creative-capabilities .media-visual {
      display: grid;
      grid-template-columns: 1fr 1.35fr 1fr;
      gap: 11px;
      align-items: center;
      min-width: 0;
    }

    .creative-capabilities .media-visual-panel {
      position: relative;
      height: 112px;
      border: 1px solid rgba(0,210,212,.3);
      border-radius: 9px;
      overflow: hidden;
      background: linear-gradient(145deg, #173d61, #07162e);
    }

    .creative-capabilities .media-visual-panel:nth-child(2) {
      height: 143px;
      border-color: rgba(103,200,74,.55);
      background:
        radial-gradient(ellipse at 50% 55%, rgba(0,210,212,.28), transparent 60%),
        linear-gradient(145deg, #123d56, #06152f);
      box-shadow: 0 0 25px rgba(0,210,212,.1);
    }

    .creative-capabilities .visual-panel-label {
      position: absolute;
      top: 8px;
      left: 9px;
      z-index: 3;
      color: #dceefa;
      font-size: 7px;
      font-weight: 700;
      letter-spacing: 1px;
    }

    .creative-capabilities .visual-play {
      position: absolute;
      width: 32px;
      height: 32px;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      display: grid;
      place-items: center;
      border-radius: 50%;
      color: #001238;
      background: #67c84a;
      box-shadow: 0 0 20px rgba(103,200,74,.35);
    }

    .creative-capabilities .visual-shapes {
      position: absolute;
      inset: 30px 10px 10px;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      gap: 5px;
    }

    .creative-capabilities .visual-shapes span {
      width: 19%;
      height: 45%;
      border: 1px solid rgba(0,210,212,.65);
      background: linear-gradient(180deg, rgba(0,210,212,.4), rgba(0,210,212,.05));
    }

    .creative-capabilities .visual-shapes span:nth-child(2) {
      height: 85%;
      background: linear-gradient(180deg, rgba(103,200,74,.65), rgba(103,200,74,.08));
    }

    .creative-capabilities .visual-shapes span:nth-child(3) {
      height: 65%;
    }

    .creative-capabilities .visual-shapes span:nth-child(4) {
      height: 100%;
      background: linear-gradient(180deg, rgba(0,210,212,.6), rgba(0,210,212,.08));
    }

    .creative-capabilities .visual-wave {
      position: absolute;
      inset: 35px 8px 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 3px;
    }

    .creative-capabilities .visual-wave span {
      width: 3px;
      height: var(--bar-height);
      border-radius: 4px;
      background: #00d2d4;
      opacity: .8;
      animation: creative-wave 1.2s ease-in-out infinite alternate;
      animation-delay: var(--bar-delay);
    }

    .creative-capabilities .visual-film {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 10px;
      height: 16px;
      background: repeating-linear-gradient(
        90deg,
        rgba(103,200,74,.8) 0 15px,
        transparent 15px 21px
      );
      opacity: .65;
    }

    .creative-capabilities .media-orbit {
      position: absolute;
      right: 12%;
      top: 17%;
      width: 80px;
      height: 80px;
      border: 1px solid rgba(0,210,212,.3);
      border-radius: 50%;
      animation: creative-rotate 15s linear infinite;
    }

    .creative-capabilities .media-orbit::after {
      content: "";
      position: absolute;
      top: 5px;
      left: 10px;
      width: 6px;
      height: 6px;
      background: #67c84a;
      border-radius: 50%;
      box-shadow: 0 0 12px #67c84a;
    }

    /* Cluster selector */

    .creative-capabilities .cluster-switcher {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 22px;
    }

    .creative-capabilities .cluster-tab {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 12px 17px;
      border: 1px solid #d9e2e9;
      border-radius: 7px;
      background: #fff;
      color: #40516a;
      font-size: 13px;
      font-weight: 750;
      cursor: pointer;
      white-space: nowrap;
      transition: all .25s ease;
    }

    .creative-capabilities .cluster-tab:hover {
      border-color: #67c84a;
      color: #001238;
    }

    .creative-capabilities .cluster-tab.active {
      color: #fff;
      background: #001238;
      border-color: #001238;
      box-shadow: 0 7px 18px rgba(0,18,56,.13);
    }

    .creative-capabilities .cluster-tab-icon {
      display: flex;
      color: #397d36;
    }

    .creative-capabilities .cluster-tab.active .cluster-tab-icon {
      color: #67c84a;
    }

    .creative-capabilities .cluster-count {
      padding: 3px 6px;
      border-radius: 4px;
      color: #397d36;
      background: rgba(103,200,74,.12);
      font-size: 9px;
      font-weight: 800;
    }

    .creative-capabilities .cluster-tab.active .cluster-count {
      color: #00d2d4;
      background: rgba(0,210,212,.13);
    }

    /* Active cluster content */

    .creative-capabilities .cluster-showcase {
      display: grid;
      grid-template-columns: .85fr 1.4fr;
      gap: 24px;
      align-items: stretch;
    }

    .creative-capabilities .cluster-info {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 370px;
      padding: 30px;
      overflow: hidden;
      border-radius: 13px;
      background:
        radial-gradient(ellipse at 100% 0%, rgba(0,210,212,.15), transparent 48%),
        #000c22;
      color: #fff;
    }

    .creative-capabilities .cluster-info::after {
      content: "";
      position: absolute;
      right: -75px;
      bottom: 45px;
      width: 190px;
      height: 190px;
      border: 1px solid rgba(0,210,212,.14);
      border-radius: 50%;
      box-shadow:
        0 0 0 25px rgba(0,210,212,.025),
        0 0 0 50px rgba(0,210,212,.025);
      pointer-events: none;
    }

    .creative-capabilities .cluster-info-inner,
    .creative-capabilities .cluster-info-bottom {
      position: relative;
      z-index: 2;
    }

    .creative-capabilities .cluster-kicker {
      color: #67c84a;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 1.7px;
      margin-bottom: 15px;
    }

    .creative-capabilities .cluster-info h3 {
      max-width: 330px;
      margin: 0 0 14px;
      color: #fff;
      font-size: clamp(25px, 2.6vw, 34px);
      line-height: 1.2;
      font-weight: 800;
      letter-spacing: -.8px;
    }

    .creative-capabilities .cluster-info p {
      margin: 0;
      color: #b5c5d7;
      font-size: 14px;
      line-height: 1.8;
    }

    .creative-capabilities .stack-heading {
      margin-bottom: 12px;
      color: #7f98b2;
      font-size: 9px;
      font-weight: 800;
      letter-spacing: 1.4px;
    }

    .creative-capabilities .stack-list {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
    }

    .creative-capabilities .stack-item {
      padding: 6px 9px;
      border: 1px solid rgba(255,255,255,.14);
      border-radius: 4px;
      background: rgba(255,255,255,.055);
      color: #d6e4f2;
      font-size: 11px;
      font-weight: 600;
    }

    .creative-capabilities .cluster-action {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      width: 100%;
      margin-top: 26px;
      padding: 13px 18px;
      border: 0;
      border-radius: 6px;
      background: #67c84ad0;
      color: #ffffff;
      font-size: 13px;
      font-weight: 800;
      cursor: pointer;
      transition: all .25s ease;
    }

    .creative-capabilities .cluster-action:hover {
      background: #7cda5e;
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(103,200,74,.2);
    }

    /* Service directory */

    .creative-capabilities .service-directory {
      min-width: 0;
      display: flex;
      flex-direction: column;
      border-top: 1px solid #dce5eb;
    }

    .creative-capabilities .service-row {
      display: grid;
      grid-template-columns: 48px 1fr 30px;
      gap: 14px;
      align-items: start;
      padding: 22px 15px;
      border-bottom: 1px solid #dce5eb;
      cursor: pointer;
      transition: all .25s ease;
    }

    .creative-capabilities .service-row:hover {
      padding-left: 21px;
      background: #fff;
      border-bottom-color: #67c84a;
    }

    .creative-capabilities .service-index {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 38px;
      height: 38px;
      border-radius: 7px;
      background: #eaf4e7;
      color: #397d36;
      font-family: monospace;
      font-size: 13px;
      font-weight: 800;
    }

    .creative-capabilities .service-main {
      min-width: 0;
    }

    .creative-capabilities .service-title {
      margin: 1px 0 8px;
      color: #001238;
      font-size: 17px;
      font-weight: 800;
      line-height: 1.35;
    }

    .creative-capabilities .service-description {
      margin: 0;
      color: #68778a;
      font-size: 13px;
      line-height: 1.7;
    }

    .creative-capabilities .service-deliverables {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 12px;
    }

    .creative-capabilities .deliverable {
      padding: 5px 8px;
      border: 1px solid #e2e9ef;
      border-radius: 4px;
      background: #fff;
      color: #536277;
      font-size: 10px;
      font-weight: 650;
    }

    .creative-capabilities .service-arrow {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 29px;
      height: 29px;
      margin-top: 3px;
      border: 1px solid #dce5eb;
      border-radius: 50%;
      color: #001238;
      font-size: 15px;
      transition: all .25s ease;
    }

    .creative-capabilities .service-row:hover .service-arrow {
      color: #001238;
      background: #67c84a;
      border-color: #67c84a;
      transform: translate(2px,-2px);
    }

    .creative-capabilities .cap-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 15px;
      margin-top: 35px;
      padding-top: 19px;
      border-top: 1px solid #dce5eb;
      color: #738296;
      font-size: 10px;
      font-weight: 750;
      letter-spacing: 1.2px;
      text-transform: uppercase;
    }

    .creative-capabilities .cap-footer strong {
      color: #397d36;
    }

    @keyframes creative-wave {
      from { transform: scaleY(.45); opacity: .45; }
      to { transform: scaleY(1); opacity: 1; }
    }

    @keyframes creative-rotate {
      to { transform: rotate(360deg); }
    }

    @media (max-width: 900px) {
      .creative-capabilities .cap-header {
        grid-template-columns: 1fr;
        gap: 18px;
      }

      .creative-capabilities .cluster-showcase {
        grid-template-columns: 1fr;
      }

      .creative-capabilities .cluster-info {
        min-height: 0;
        gap: 35px;
      }
    }

    @media (max-width: 600px) {
      .creative-capabilities {
        padding: 55px 0;
      }

      .creative-capabilities .cap-heading {
        font-size: 2rem;
        letter-spacing: -0.02em;
        line-height: 1.2;
      }

      .creative-capabilities .media-stage {
        padding: 20px;
      }

      .creative-capabilities .media-stage-content {
        grid-template-columns: 1fr;
        gap: 20px;
      }

      .creative-capabilities .media-stage-title {
        max-width: 100%;
        font-size: 24px;
      }

      .creative-capabilities .media-visual {
        grid-template-columns: .8fr 1.2fr .8fr;
        gap: 7px;
      }

      .creative-capabilities .media-visual-panel {
        height: 85px;
      }

      .creative-capabilities .media-visual-panel:nth-child(2) {
        height: 108px;
      }

      .creative-capabilities .cluster-switcher {
        flex-wrap: nowrap;
        overflow-x: auto;
        padding-bottom: 9px;
        scrollbar-width: thin;
      }

      .creative-capabilities .cluster-tab {
        padding: 11px 13px;
        font-size: 12px;
      }

      .creative-capabilities .cluster-info {
        padding: 24px;
      }

      .creative-capabilities .service-row {
        grid-template-columns: 37px 1fr 25px;
        gap: 10px;
        padding: 18px 6px;
      }

      .creative-capabilities .service-index {
        width: 33px;
        height: 33px;
        font-size: 11px;
      }

      .creative-capabilities .service-title {
        font-size: 15px;
      }

      .creative-capabilities .service-description {
        font-size: 12px;
      }

      .creative-capabilities .cap-footer {
        flex-wrap: wrap;
        line-height: 1.6;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .creative-capabilities *,
      .creative-capabilities *::before,
      .creative-capabilities *::after {
        animation: none !important;
        transition: none !important;
      }
    }
  `}</style>

        <div className="container-wide">

          {/* Section introduction */}
          <div className="cap-header">
            <div>
              <div className="badge-pill" style={{ marginBottom: '1.25rem', width: 'fit-content' }}>
                <Layers size={14} color="var(--brand-primary, #3E8F2A)" strokeWidth={2.4} />
                <span>OUR CREATIVE CAPABILITIES</span>
              </div>

              <h2 className="cap-heading">
                Creative thinking
                <br />
                Multimedia that moves ideas
              </h2>
            </div>

            <p className="cap-intro">
              From visual storytelling and animation to digital production and
              brand experiences, we bring creative disciplines together to
              help enterprises communicate with clarity and impact.
            </p>
          </div>

          {/* Multimedia creative visual */}
          <div className="media-stage">
            <div className="media-orbit" />

            <div className="media-stage-content">
              <div>
                <div className="media-stage-label">
                  <span>✦</span>
                  THE CREATIVE PRODUCTION STUDIO
                </div>

                <h3 className="media-stage-title">
                  One creative vision.
                  <br />
                  <span>Multiple ways to experience it.</span>
                </h3>

                <div className="media-stage-note">
                  Design · Motion · Video · Digital Experiences
                </div>
              </div>

              <div className="media-visual">

                {/* Design visual */}
                <div className="media-visual-panel">
                  <div className="visual-panel-label">DESIGN</div>
                  <div className="visual-shapes">
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                </div>

                {/* Video visual */}
                <div className="media-visual-panel">
                  <div className="visual-panel-label">VIDEO PRODUCTION</div>
                  <div className="visual-play">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                      <path d="M8 5L19 12L8 19V5Z" fill="currentColor" />
                    </svg>
                  </div>
                  <div className="visual-film" />
                </div>

                {/* Audio visual */}
                <div className="media-visual-panel">
                  <div className="visual-panel-label">AUDIO</div>
                  <div className="visual-wave">
                    {Array.from({ length: 13 }).map((_, i) => (
                      <span
                        key={i}
                        style={{
                          '--bar-height': `${18 + ((i * 17) % 50)}px`,
                          '--bar-delay': `${i * 0.08}s`
                        } as React.CSSProperties}
                      />
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Interactive cluster switcher */}
          <div className="cluster-switcher">
            {capabilityClusters.map((cluster, cIdx) => {
              const isSelected = activeClusterIdx === cIdx;
              const IconComp = cluster.icon;

              return (
                <button
                  key={cluster.id}
                  type="button"
                  onClick={() => setActiveClusterIdx(cIdx)}
                  className={`cluster-tab ${isSelected ? 'active' : ''}`}
                  aria-pressed={isSelected}
                >
                  <span className="cluster-tab-icon">
                    <IconComp size={17} />
                  </span>

                  <span>{cluster.title}</span>
                </button>
              );
            })}
          </div>

          {/* Selected cluster showcase */}
          {(() => {
            const currentCluster = capabilityClusters[activeClusterIdx];

            if (!currentCluster) return null;

            return (
              <div className="cluster-showcase">

                {/* Cluster information */}
                <div className="cluster-info">
                  <div className="cluster-info-inner">
                    <div className="cluster-kicker">
                      {currentCluster.badge}
                    </div>

                    <h3>{currentCluster.title}</h3>

                    <p>{currentCluster.desc}</p>
                  </div>

                  <div className="cluster-info-bottom">
                    <div className="stack-heading">
                      PRODUCTION TOOLS &amp; PROTOCOLS
                    </div>

                    <div className="stack-list">
                      {currentCluster.techStack.map((tech, idx) => (
                        <span className="stack-item" key={idx}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="cluster-action"
                      onClick={() => onNavigate?.(currentCluster.primaryActionSlug)}
                    >
                      {currentCluster.actionLabel}
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>

                {/* Service directory */}
                <div className="service-directory">
                  {currentCluster.items.map((svc) => (
                    <div
                      key={svc.slug}
                      className="service-row"
                      role="link"
                      tabIndex={0}
                      onClick={() => onNavigate?.(svc.slug)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onNavigate?.(svc.slug);
                        }
                      }}
                    >
                      <div className="service-index">
                        {svc.index}
                      </div>

                      <div className="service-main">
                        <h4 className="service-title">
                          {svc.name}
                        </h4>

                        <p className="service-description">
                          {svc.desc}
                        </p>

                        <div className="service-deliverables">
                          {svc.deliverables.map((del, dIdx) => (
                            <span className="deliverable" key={dIdx}>
                              {del}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="service-arrow">
                        ↗
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            );
          })()}

          {/* Section footer */}
          <div className="cap-footer">
            <span>Creative strategy <strong>+</strong> Production expertise</span>
            <span>Built for enterprise experiences</span>
          </div>

        </div>
      </section>


      {/* ========================================================================= */}
      {/* SECTION 4 - GOVERNED 5-STAGE STUDIO PIPELINE (INTERACTIVE METHODOLOGY)    */}
      {/* ========================================================================= */}
      <section
        id="section-approach"
        style={{
          padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e2e8f0'
        }}
      >
        <div className="container-wide">
          <div style={{ maxWidth: '800px', margin: '0 auto clamp(2rem, 3.5vw, 3.25rem)', textAlign: 'center' }}>
            <div
              className="badge-pill"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.25rem 0.75rem',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'rgba(62, 143, 42, 0.08)',
                color: '#3E8F2A',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '1rem'
              }}
            >
              <Workflow size={13} color="#3E8F2A" />
              <span>OUR CREATIVE APPROACH</span>
            </div>

            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.2,
                color: 'var(--text-primary, #001738)',
                marginBottom: '1rem',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              From concept to compelling experience
            </h2>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-secondary, #475467)',
                lineHeight: 1.65,
                margin: '0 auto'
              }}
            >
              We unify creative direction, structured production, and strict quality governance to deliver multimedia experiences aligned with your business objectives.
            </p>
          </div>

          {/* Interactive Connected Pipeline Ribbon */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
              gap: '0.75rem',
              marginBottom: '2rem'
            }}
            className="multimedia-pipeline-ribbon"
          >
            {processSteps.map((step, idx) => {
              const isSelected = activeStepIdx === idx;
              return (
                <button
                  key={step.step}
                  onClick={() => setActiveStepIdx(idx)}
                  style={{
                    padding: '1rem 0.85rem',
                    borderRadius: '12px',
                    border: isSelected ? '1.5px solid #004593' : '1px solid #e2e8f0',
                    backgroundColor: isSelected ? '#001238' : '#f8fafc',
                    color: isSelected ? '#ffffff' : '#334155',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.2s ease',
                    boxShadow: isSelected ? '0 8px 20px rgba(0, 18, 56, 0.12)' : 'none'
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-sans, "Inter", -apple-system, BlinkMacSystemFont, sans-serif)',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      letterSpacing: '0.06em',
                      color: isSelected ? '#04d1d6' : '#3E8F2A',
                      marginBottom: '0.35rem'
                    }}
                  >
                    STAGE {step.step}
                  </div>
                  <div
                    style={{
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      lineHeight: 1.3
                    }}
                  >
                    {step.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Master Inspection Console */}
          {(() => {
            const currentStep = processSteps[activeStepIdx];
            return (
              <div
                style={{
                  backgroundColor: '#f8fafc',
                  border: '1.5px solid #dce8e9',
                  borderRadius: '20px',
                  padding: 'clamp(1.75rem, 3vw, 2.5rem)',
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.2fr)',
                  gap: '2.5rem',
                  alignItems: 'center'
                }}
                className="multimedia-stage-console"
              >
                {/* Left: Stage Overview & Navigation */}
                <div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      color: '#004593',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      marginBottom: '0.75rem'
                    }}
                  >
                    <span>{currentStep.timeline}</span>
                  </div>

                  <h3
                    style={{
                      fontSize: 'clamp(1.5rem, 2.2vw, 1.85rem)',
                      fontWeight: 800,
                      color: 'var(--text-primary, #001738)',
                      marginBottom: '1rem',
                      lineHeight: 1.25
                    }}
                  >
                    {currentStep.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '1rem',
                      color: 'var(--text-secondary, #475467)',
                      lineHeight: 1.65,
                      marginBottom: 0
                    }}
                  >
                    {currentStep.desc}
                  </p>
                </div>

                {/* Right: Inspection Gate & Deliverables */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {/* Governance Gate Card */}
                  <div
                    style={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '14px',
                      padding: '1.4rem',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.03)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <ShieldCheck size={18} color="#3E8F2A" />
                      <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#3E8F2A', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                        VERIFIED QUALITY GATE
                      </span>
                    </div>
                    <div style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-primary, #001738)' }}>
                      {currentStep.gate}
                    </div>
                  </div>

                  {/* Core Deliverables Checklist */}
                  <div
                    style={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '14px',
                      padding: '1.4rem',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.03)'
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: '#64748b',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        marginBottom: '0.75rem'
                      }}
                    >
                      CORE DELIVERABLES:
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {currentStep.deliverables.map((del, dIdx) => (
                        <li
                          key={dIdx}
                          style={{
                            fontSize: '0.88rem',
                            color: '#334155',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontWeight: 600
                          }}
                        >
                          <CheckCircle2 size={16} color="#67C84A" style={{ flexShrink: 0 }} />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5 - WHY HEXALEARN (ASYMMETRICAL ADVANTAGE ARCHITECTURE)           */}
      {/* ========================================================================= */}


      {/* ========================================================================= */}
      {/* SECTION 6 - INTEGRATED SQUAD ARCHITECTURE (CROSS-PRACTICE PODS)           */}
      {/* ========================================================================= */}


      {/* ========================================================================= */}
      {/* SECTION 7 - SECTOR APPLICATION MATRIX (INTERACTIVE SPLIT BLUEPRINT)       */}
      {/* ========================================================================= */}


      {/* ========================================================================= */}
      {/* SECTION 8 - CTA (HIGH IMPACT DARK AURA)                                   */}
      {/* ========================================================================= */}
      <section
        id="section-cta"
        style={{
          padding: 'clamp(4rem, 6vw, 5.5rem) 0',
          backgroundColor: '#000c22',
          backgroundImage:
            'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0, 69, 147, 0.4), transparent 70%), radial-gradient(ellipse 40% 40% at 85% 80%, rgba(4, 209, 214, 0.12), transparent 60%)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="container-wide" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div style={{ maxWidth: '780px', margin: '0 auto' }}>
            <div
              className="badge-pill"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.3rem 0.8rem',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'rgba(4, 209, 214, 0.12)',
                border: '1px solid rgba(4, 209, 214, 0.3)',
                marginBottom: '1.25rem'
              }}
            >
              <Zap size={13} color="#04d1d6" />
              <span
                style={{
                  fontSize: '0.725rem',
                  fontWeight: 800,
                  color: '#04d1d6',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase'
                }}
              >
                START A CREATIVE PARTNERSHIP
              </span>
            </div>

            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.2,
                color: '#ffffff',
                marginBottom: '1.25rem',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              Have a creative vision? Let's bring it to life
            </h2>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.15rem)',
                color: 'rgba(255, 255, 255, 0.82)',
                lineHeight: 1.65,
                marginBottom: '1.25rem'
              }}
            >
              From brand identity and user experience design to animation and multimedia production, HexaLearn helps turn your ideas into meaningful digital experiences.
            </p>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.15rem)',
                color: 'rgba(255, 255, 255, 0.82)',
                lineHeight: 1.65,
                marginBottom: '2.5rem'
              }}
            >
              Let's discuss your creative requirements and build a solution aligned with your business objectives.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
              <button
                onClick={() => onOpenConsultation('Creative Project Start')}
                className="btn btn-primary"
                style={{
                  padding: '0.85rem 2rem',
                  fontSize: '15.2px',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-full)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  cursor: 'pointer'
                }}
              >
                <span>Start a creative project</span>
                <ArrowRight size={16} color="#ffffff" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Responsive Breakpoint CSS */}
      <style>{`
        @media (max-width: 1024px) {
          .multimedia-intro-grid,
          .multimedia-cluster-grid,
          .multimedia-stage-console,
          .multimedia-why-grid,
          .multimedia-sector-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .multimedia-pipeline-ribbon {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          .multimedia-pipeline-ribbon {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
