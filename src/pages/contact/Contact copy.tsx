import React, { useState, useRef } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Globe2,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  Handshake,
  Lightbulb,
  Layers,
  Building2,
  Clock,
  ChevronRight,
  FileCheck2,
  Users,
  Sparkles,
  Zap,
  Lock,
  Award,
  Check,
  SlidersHorizontal,
  Compass,
  Cpu,
  Server,
  TrendingUp,
  ArrowUpRight,
  KeyRound,
  GraduationCap,
  Code2,
  Palette
} from 'lucide-react';
import { Telemetry } from '../../services/telemetry';
import { EnterpriseConversionForm } from '../../components/forms/EnterpriseConversionForm';
import { FormKey } from '../../data/formTypes';
import { ContactHeroEngagementGraphic } from '../../components/ui/ContactHeroEngagementGraphic';
import { GlobeSignalConversationGraphic } from '../../components/ui/GlobeSignalConversationGraphic';
import { ContactHubsMap } from '../../components/ui/ContactHubsMap';

interface ContactPageProps {
  onNavigate: (route: string) => void;
  onOpenConsultation?: (topic: string) => void;
}

// ============================================================================
// 02. INQUIRY PATHWAYS (Configured Consultation Tracks - Matching Uploaded Design)
// ============================================================================
interface InquiryPathway {
  id: string;
  stepNumber: string;
  primaryTitle: string;
  subTitle: string;
  icon: React.ElementType;
  description: string;
  formKey: FormKey;
  topicLabel: string;
  scopePoints: string[];
  actionLabel: string;
  accentColor: string;
  iconBg: string;
}

const INQUIRY_PATHWAYS: InquiryPathway[] = [
  {
    id: 'project',
    stepNumber: '01',
    primaryTitle: 'Initiative Scoping',
    subTitle: 'Turn your business challenge into a clear, actionable technology roadmap.',
    icon: Compass,
    description: 'Turn your business challenge into a clear, actionable technology roadmap.',
    formKey: 'GENERAL_INQUIRY' as FormKey,
    topicLabel: 'Initiative Scoping',
    scopePoints: [
      'Clarify goals and solution requirements',
      'Assess technical architecture and feasibility',
      'Define clear milestones, roadmap, and estimate'
    ],
    actionLabel: 'Start a discussion',
    accentColor: '#3E8F2A',
    iconBg: '#eef7ec'
  },
  {
    id: 'partnership',
    stepNumber: '02',
    primaryTitle: 'Technology Partnerships',
    subTitle: 'Extend your capabilities through flexible co-development and delivery alliances.',
    icon: Handshake,
    description: 'Extend your capabilities through flexible co-development and delivery alliances.',
    formKey: 'PARTNERSHIP_INQUIRY' as FormKey,
    topicLabel: 'Technology Partnerships',
    scopePoints: [
      'ISV and platform integration partnerships',
      'Co-development and white-label delivery',
      'Dedicated engineering and creative capacity'
    ],
    actionLabel: 'Explore partnerships',
    accentColor: '#0084d1',
    iconBg: '#edf6fc'
  },
  {
    id: 'consultation',
    stepNumber: '03',
    primaryTitle: 'Solutions Consultation',
    subTitle: 'Get direct advice from technical and learning architects on complex initiatives.',
    icon: Lightbulb,
    description: 'Get direct advice from technical and learning architects on complex initiatives.',
    formKey: 'STRATEGIC_CONSULTATION' as FormKey,
    topicLabel: 'Solutions Consultation',
    scopePoints: [
      'Review existing learning and software systems',
      'Plan content and platform modernization',
      'Guidance on cloud, AI, and new standards'
    ],
    actionLabel: 'Book a consultation',
    accentColor: '#6366f1',
    iconBg: '#f3f0fd'
  },
  {
    id: 'general',
    stepNumber: '04',
    primaryTitle: 'Enterprise Engagement',
    subTitle: 'Establish secure, compliant, and scalable engagement across your organization.',
    icon: Building2,
    description: 'Establish secure, compliant, and scalable engagement across your organization.',
    formKey: 'GENERAL_INQUIRY' as FormKey,
    topicLabel: 'Enterprise Engagement',
    scopePoints: [
      'Vendor onboarding and security reviews',
      'WCAG, ADA, and 508 compliance validation',
      'Multi-division delivery and enterprise agreements'
    ],
    actionLabel: 'Contact us',
    accentColor: '#d97706',
    iconBg: '#fef7ec'
  }
];

// ============================================================================
// 04. WHAT HAPPENS NEXT PROCESS STEPS
// ============================================================================
const PROCESS_STEPS = [
  {
    step: '01',
    phase: 'INTAKE',
    title: 'Share the initiative context',
    description: 'Submit your requirement, technical stack specifications, or learning objectives through our structured enterprise console.',
    deliverable: 'Contextual briefing logged with ISO/IEC 27001 data governance',
    icon: FileCheck2,
    timeline: 'Within 2 Hours'
  },
  {
    step: '02',
    phase: 'ROUTING',
    title: 'Review & expertise matching',
    description: 'Delivery operations team coordinates with practice directors in software, LXD, creative, or QA to assign dedicated subject specialists.',
    deliverable: 'Domain specialist & practice leadership assignment',
    icon: Compass,
    timeline: 'Same Business Day'
  },
  {
    step: '03',
    phase: 'SCOPING',
    title: 'Collaborative scoping dialogue',
    description: 'Direct discussion with architectural and instructional specialists to explore feasibility, constraints, integrations, and milestones.',
    deliverable: 'Structured technical, instructional, and delivery roadmap',
    icon: Zap,
    timeline: 'Scheduled At Your Convenience'
  },
  {
    step: '04',
    phase: 'ALIGNMENT',
    title: 'Define roadmap & next steps',
    description: 'Mutual agreement on a transparent engagement blueprint, whether a focused proof-of-concept milestone, fixed-bid project, or dedicated team.',
    deliverable: 'Formal commercial proposal, NDA, and milestone blueprint',
    icon: ShieldCheck,
    timeline: 'FINAL PROJECT PROPOSAL'
  }
];

// ============================================================================
// 05. GLOBAL DELIVERY HUBS SPECIFICATIONS
// ============================================================================
const DELIVERY_HUBS = [
  {
    id: 'bhubaneswar',
    city: 'Bhubaneswar',
    country: 'India',
    region: 'Odisha',
    timezone: 'IST (UTC+5:30)',
    role: 'HEADQUARTERS & CENTRAL R&D',
    capabilities: [
      'Enterprise software & web application engineering',
      'Advanced LXD, curriculum & LMS architecture',
      '3D simulation & multimedia creative labs',
      'Dedicated QA automation & performance engineering'
    ],
    facilities: 'Primary Campus · 200+ Engineering & LXD Workstations · High-Security ODC Labs'
  },
  {
    id: 'noida',
    city: 'Noida (NCR)',
    country: 'India',
    region: 'National Capital Region',
    timezone: 'IST (UTC+5:30)',
    role: 'DEVELOPMENT & CREATIVE STUDIO',
    capabilities: [
      'Instructional design studio & rapid course authoring',
      'Enterprise video production & visual arts',
      'Digital marketing & brand experience engineering',
      'Cross-functional client delivery pods'
    ],
    facilities: 'Creative Media Suite · Collaborative Sprint War-Rooms · ISO 9001/27001 Facility'
  }
];

// ============================================================================
// ANIMATED LINE GRAPHIC CONSULTATION & TELEMETRY TERMINAL (MATCHING USER SPEC)
// ============================================================================
const ContactCartoonGraphic: React.FC = () => {
  return (
    <div
      className="contact-cartoon-graphic-wrap"
      style={{
        position: 'relative',
        zIndex: 1,
        width: '100%',
        maxWidth: '550px',
        height: 'auto',
        aspectRatio: '540 / 240',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }}
    >
      <svg
        viewBox="0 0 540 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          aspectRatio: '540 / 240',
          display: 'block',
          overflow: 'visible',
          filter: 'drop-shadow(0 12px 28px rgba(0, 12, 34, 0.22))'
        }}
        aria-label="HexaLearn Client Engagement & Direct Inquiry Telemetry Terminal"
        role="img"
      >
        <defs>
          {/* Glowing Green Filter */}
          <filter id="ctGreenGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Interactive Screen Aura Filter */}
          <filter id="ctScreenGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#4ade80" floodOpacity="0.45" />
          </filter>

          {/* Screen Surface Gradient */}
          <linearGradient id="ctScreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(74, 222, 128, 0.18)" />
            <stop offset="45%" stopColor="rgba(0, 36, 75, 0.92)" />
            <stop offset="100%" stopColor="rgba(0, 12, 32, 0.98)" />
          </linearGradient>

          {/* Pod Inner Ambient Radial Glow */}
          <radialGradient id="ctPodGlow" cx="65%" cy="50%" r="65%">
            <stop offset="0%" stopColor="rgba(74, 222, 128, 0.22)" />
            <stop offset="45%" stopColor="rgba(0, 69, 147, 0.15)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>

          {/* Area Fills for Line Graphs */}
          <linearGradient id="ctAreaCyan" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#00d2d4" stopOpacity="0.0" />
          </linearGradient>

          <linearGradient id="ctAreaGreen" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4ade80" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#4ade80" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* 1. Dark Tech Canvas Pod */}
        <rect
          width="540"
          height="240"
          rx="22"
          fill="#000c22"
          stroke="rgba(74, 222, 128, 0.35)"
          strokeWidth="1.5"
        />

        {/* Subtle Ambient Radial Lighting */}
        <rect
          width="540"
          height="240"
          rx="22"
          fill="url(#ctPodGlow)"
        />

        {/* 2. Floor Baseline */}
        <line
          x1="14"
          y1="216"
          x2="526"
          y2="216"
          stroke="rgba(255, 255, 255, 0.2)"
          strokeWidth="1.3"
        />

        {/* 3. Floating Cloud Outline Overhead */}
        <g className="ct-cloud-wrap">
          <path
            d="M 66 26 C 66 20, 72 16, 78 17 C 81 12, 89 11, 94 14 C 99 11, 107 12, 110 17 C 115 18, 119 23, 117 27 C 117 29, 115 30, 112 30 L 70 30 C 68 30, 66 28, 66 26 Z"
            stroke="rgba(255, 255, 255, 0.38)"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>

        {/* 4. Glowing Neon Question Mark */}
        <g className="ct-qmark-wrap">
          <path
            d="M 85 41 C 85 34, 98 32, 98 40 C 98 45, 91 47, 91 51"
            stroke="#4ade80"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
            filter="url(#ctGreenGlow)"
          />
          <circle
            cx="91"
            cy="57"
            r="1.8"
            fill="#4ade80"
            filter="url(#ctGreenGlow)"
          />
        </g>

        {/* 5. Animated Line Graphic Character Assembly */}
        <g className="ct-character-root">
          {/* Back Leg (Reaching Back with Foot Extending) */}
          <polyline
            points="76,160 48,186 18,216 4,217"
            stroke="#ffffff"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Front Leg (Stepping Forward with Bent Knee) */}
          <polyline
            points="88,160 108,186 100,216 118,216"
            stroke="#ffffff"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Torso (Angled Deep Navy Block with Neon Green Outline) */}
          <polygon
            points="81,100 99,97 91,160 73,162"
            fill="#003566"
            stroke="#4ade80"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />

          {/* Head (Dark Navy Circle with Neon Green Border & Accent Visor) */}
          <circle
            cx="91"
            cy="82"
            r="14"
            fill="#001838"
            stroke="#4ade80"
            strokeWidth="2.4"
          />
          {/* Green Visor / Hairline Accent Arc */}
          <path
            d="M 81 77 Q 91 69 104 79 A 14 14 0 0 0 81 77 Z"
            fill="#67C84A"
          />

          {/* Upper Arm (Pushing Against Screen) */}
          <polyline
            points="91,110 114,116 138,112"
            stroke="#4ade80"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Lower Arm (Pushing Against Screen) */}
          <polyline
            points="87,120 111,130 135,124"
            stroke="#4ade80"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>

        {/* 6. Glowing Telemetry Terminal Console */}
        <g className="ct-screen-group">
          {/* Main Terminal Frame */}
          <rect
            x="138"
            y="20"
            width="386"
            height="196"
            rx="16"
            fill="url(#ctScreenGrad)"
            stroke="#4ade80"
            strokeWidth="2"
            filter="url(#ctScreenGlow)"
          />

          {/* Active Contact Touch Waves (Radiating from Hands on Screen) */}
          <circle cx="138" cy="118" r="5" stroke="#4ade80" strokeWidth="1.5" fill="none" className="ct-touch-ripple-1" />
          <circle cx="138" cy="118" r="11" stroke="#67C84A" strokeWidth="1.2" fill="none" className="ct-touch-ripple-2" />

          {/* Terminal Header Strip */}
          <text x="156" y="42" fill="#ffffff" fontSize="13" fontWeight="800" fontFamily="Inter, sans-serif" letterSpacing="-0.01em">
            Better conversations.
          </text>
          <text x="296" y="42" fill="#94a3b8" fontSize="11.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Greater impact.
          </text>

          {/* Top-Right Glowing CONTACT US Badge */}
          <g className="ct-contact-pill">
            <rect x="424" y="28" width="86" height="20" rx="10" fill="rgba(74, 222, 128, 0.12)" stroke="rgba(74, 222, 128, 0.4)" strokeWidth="1" />
            <circle cx="436" cy="38" r="3" fill="#4ade80" className="ct-live-pulse" />
            <text x="444" y="41.5" fill="#4ade80" fontSize="8.5" fontWeight="800" letterSpacing="0.05em">CONTACT US</text>
          </g>

          {/* Header Divider Wire */}
          <line x1="156" y1="52" x2="508" y2="52" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" />

          {/* ============================================================ */}
          {/* 3 Metric Modules with Dynamic Line Graphs                     */}
          {/* ============================================================ */}

          {/* Stat 1: 1000+ Happy Clients with Line Graph */}
          <g transform="translate(156, 62)">
            <rect width="112" height="74" rx="8" fill="rgba(0, 20, 48, 0.7)" stroke="rgba(0, 210, 212, 0.28)" strokeWidth="1" />
            <text x="10" y="19" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="Inter, sans-serif">120+</text>
            <text x="10" y="31" fill="#94a3b8" fontSize="8.5" fontWeight="600" fontFamily="Inter, sans-serif">Happy Clients</text>
            {/* Shaded Area under Line Graph */}
            <polygon points="10,63 26,58 42,60 58,52 74,56 92,44 102,46 102,68 10,68" fill="url(#ctAreaCyan)" />
            {/* Line Graph Curve */}
            <path d="M 10 63 L 26 58 L 42 60 L 58 52 L 74 56 L 92 44 L 102 46" fill="none" stroke="#00d2d4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="58" cy="52" r="2" fill="#00d2d4" />
            <circle cx="102" cy="46" r="2.5" fill="#00d2d4" filter="url(#ctGreenGlow)" />
          </g>

          {/* Stat 2: 98% Response Rate with Upward Line Graph */}
          <g transform="translate(276, 62)">
            <rect width="112" height="74" rx="8" fill="rgba(0, 20, 48, 0.7)" stroke="rgba(74, 222, 128, 0.28)" strokeWidth="1" />
            <text x="10" y="19" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="Inter, sans-serif">98%</text>
            <text x="10" y="31" fill="#94a3b8" fontSize="8.5" fontWeight="600" fontFamily="Inter, sans-serif">Response Rate</text>
            {/* Shaded Area under Line Graph */}
            <polygon points="10,63 26,59 42,53 58,55 74,47 90,43 102,37 102,68 10,68" fill="url(#ctAreaGreen)" />
            {/* Upward Growth Line Graph */}
            <path d="M 10 63 L 26 59 L 42 53 L 58 55 L 74 47 L 90 43 L 102 37" fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="74" cy="47" r="2" fill="#4ade80" />
            <circle cx="102" cy="37" r="2.8" fill="#4ade80" filter="url(#ctGreenGlow)" />
          </g>

          {/* Stat 3: 24h Avg. Response Time with Telemetry Wave */}
          <g transform="translate(396, 62)">
            <rect width="112" height="74" rx="8" fill="rgba(0, 20, 48, 0.7)" stroke="rgba(56, 189, 248, 0.28)" strokeWidth="1" />
            <text x="10" y="19" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="Inter, sans-serif">24h</text>
            <text x="10" y="31" fill="#94a3b8" fontSize="8.5" fontWeight="600" fontFamily="Inter, sans-serif">Avg. Response Time</text>
            {/* Heartbeat Telemetry Waveform */}
            <path d="M 10 56 L 26 56 L 34 46 L 42 66 L 50 50 L 58 56 L 102 56" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ct-pulse-line" />
            <circle cx="58" cy="56" r="2.5" fill="#38bdf8" filter="url(#ctGreenGlow)" />
          </g>

          {/* Bottom Live Consultation Pathway Bar */}
          <g transform="translate(156, 144)">
            <rect width="352" height="58" rx="10" fill="rgba(0, 16, 40, 0.88)" stroke="rgba(74, 222, 128, 0.3)" strokeWidth="1" />
            {/* Checkmark Icon Circle */}
            <circle cx="20" cy="29" r="10" fill="rgba(74, 222, 128, 0.15)" stroke="#4ade80" strokeWidth="1.2" />
            <path d="M 16 29 L 19 32 L 25 26" stroke="#4ade80" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            {/* Consultation Text */}
            <text x="38" y="24" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="Inter, sans-serif">
              Direct Solution Scoping Consultation
            </text>
            <text x="38" y="39" fill="#94a3b8" fontSize="9" fontWeight="500" fontFamily="Inter, sans-serif">
              Direct access to practice leaders & enterprise solution architects
            </text>
            {/* Connect Action Button */}
            <g className="ct-connect-btn">
              <rect x="272" y="15" width="70" height="28" rx="6" fill="#3E8F2A" />
              <text x="284" y="32.5" fill="#ffffff" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">CONNECT</text>
              <path d="M 329 29 L 334 29 M 332 26 L 335 29 L 332 32" stroke="#ffffff" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </g>
          </g>
        </g>

        {/* 7. Cyan & Green Data Sparks */}
        <circle cx="148" cy="168" r="1.6" fill="#38bdf8" className="ct-spark-1" />
        <circle cx="152" cy="182" r="1.4" fill="#4ade80" className="ct-spark-2" />
        <circle cx="142" cy="194" r="1.4" fill="#38bdf8" className="ct-spark-3" />
      </svg>

      {/* Page Scoped Micro-Animations */}
      <style>{`
        @keyframes ctQMarkFloat {
          0%, 100% {
            transform: translateY(0px);
            filter: drop-shadow(0 0 5px rgba(74, 222, 128, 0.8));
          }
          50% {
            transform: translateY(-5px);
            filter: drop-shadow(0 0 10px rgba(74, 222, 128, 1));
          }
        }

        @keyframes ctCloudDrift {
          0%, 100% {
            transform: translateX(0px);
          }
          50% {
            transform: translateX(4px);
          }
        }

        @keyframes ctCharacterPush {
          0%, 100% {
            transform: translateX(0px) rotate(0deg);
          }
          50% {
            transform: translateX(1.5px) rotate(0.4deg);
          }
        }

        @keyframes ctScreenPulse {
          0%, 100% {
            opacity: 0.96;
            filter: drop-shadow(0 0 5px rgba(74, 222, 128, 0.4));
          }
          50% {
            opacity: 1;
            filter: drop-shadow(0 0 11px rgba(74, 222, 128, 0.7));
          }
        }

        @keyframes ctTouchPulse {
          0% {
            r: 3px;
            opacity: 1;
          }
          100% {
            r: 16px;
            opacity: 0;
          }
        }

        @keyframes ctLivePulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.4;
            transform: scale(1.3);
          }
        }

        @keyframes ctSparkGlow {
          0%, 100% {
            opacity: 0.3;
            transform: translateY(0);
          }
          50% {
            opacity: 1;
            transform: translateY(-3px);
          }
        }

        .ct-qmark-wrap {
          transform-origin: 91px 48px;
          animation: ctQMarkFloat 3s ease-in-out infinite;
        }

        .ct-cloud-wrap {
          transform-origin: 91px 24px;
          animation: ctCloudDrift 5s ease-in-out infinite;
        }

        .ct-character-root {
          transform-origin: 88px 216px;
          animation: ctCharacterPush 3.5s ease-in-out infinite;
        }

        .ct-screen-group {
          animation: ctScreenPulse 3s ease-in-out infinite;
        }

        .ct-touch-ripple-1 {
          animation: ctTouchPulse 2s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }

        .ct-touch-ripple-2 {
          animation: ctTouchPulse 2s cubic-bezier(0.16, 1, 0.3, 1) infinite 0.65s;
        }

        .ct-live-pulse {
          animation: ctLivePulse 1.8s ease-in-out infinite;
        }

        .ct-connect-btn {
          cursor: pointer;
          transition: transform 0.2s ease;
        }
        .ct-connect-btn:hover {
          transform: translateX(2px);
        }

        .ct-spark-1 {
          animation: ctSparkGlow 2.4s ease-in-out infinite;
        }

        .ct-spark-2 {
          animation: ctSparkGlow 2.8s ease-in-out infinite 0.6s;
        }

        .ct-spark-3 {
          animation: ctSparkGlow 2.2s ease-in-out infinite 1.2s;
        }
      `}</style>
    </div>
  );
};

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [selectedPathway, setSelectedPathway] = useState<string>('project');
  const [activeFormKey, setActiveFormKey] = useState<FormKey>('GENERAL_INQUIRY');
  const [activeTopic, setActiveTopic] = useState<string>('Project Discussion');
  const formSectionRef = useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    Telemetry.trackPageView('/contact');
  }, []);

  const handleSelectPathway = (pathwayId: string, formKey: FormKey, topic: string) => {
    setSelectedPathway(pathwayId);
    setActiveFormKey(formKey);
    setActiveTopic(topic);
    if (formSectionRef.current) {
      formSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToForm = () => {
    if (formSectionRef.current) {
      formSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="contact-page-root" style={{ backgroundColor: 'var(--bg-primary, #ffffff)', color: 'var(--text-primary, #001738)', minHeight: '100vh', fontFamily: 'var(--font-sans)' }}>

      {/* =========================================================================
          01. SECTION 01: ENTERPRISE CONTACT HERO
          ========================================================================= */}
      <section
        className="contact-hero-section"
        style={{
          backgroundColor: 'var(--brand-navy-950, #000c22)',
          color: '#ffffff',
          position: 'relative',
          overflow: 'hidden',
          paddingTop: 'calc(118px + clamp(1.25rem, 2.5vw, 2.5rem))',
          paddingBottom: 'clamp(3.5rem, 5vw, 4.5rem)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}
      >
        {/* Subtle Ambient Lighting */}
        <div
          style={{
            position: 'absolute',
            top: '-20%',
            right: '-10%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(73, 164, 41, 0.18) 0%, rgba(0, 69, 147, 0.15) 50%, transparent 75%)',
            filter: 'blur(80px)',
            pointerEvents: 'none',
            zIndex: 0
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>

          {/* Premium Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '.75rem',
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
                gap: '0.7rem',
                fontFamily: 'Lato, sans-serif',
                fontSize: '0.78rem',
                lineHeight: 1
              }}
            >
              {/* Home */}
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) onNavigate('/');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'rgba(255,255,255,0.72)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#67C84A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.72)';
                  }}
                >
                  {/* Home Icon */}
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10.5L12 3L21 10.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M5.5 9.5V20H18.5V9.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.5 20V14H14.5V20"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <span>Home</span>
                </a>
              </li>

              {/* Bold Separator */}
              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)' }} />

              {/* Current Page */}
              <li
                aria-current="page"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: '#ffffff',
                  fontWeight: 700,
                  letterSpacing: '0.02em',
                  textDecoration: 'none'
                }}
              >
                {/* Green Indicator */}
                <span
                  aria-hidden="true"
                  style={{
                    width: '5px',
                    height: '5px',
                    borderRadius: '50%',
                    background: '#67C84A',
                    display: 'inline-block',
                    boxShadow: '0 0 0 4px rgba(103,200,74,0.08)'
                  }}
                />

                <span>Contact HexaLearn</span>
              </li>
            </ol>
          </nav>

          {/* 2-Column Responsive Hero Grid */}
          <div
            className="contact-hero-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.05fr 1fr',
              gap: 'clamp(2rem, 4vw, 3.5rem)',
              alignItems: 'center'
            }}
          >

            {/* Left Column: Direct Practice Engagement Narrative */}
            <div>

              {/* Main Headline */}
              <h1
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.35rem, 4.2vw, 2.65rem)',
                  fontWeight: 800,
                  lineHeight: 1.15,
                  letterSpacing: '-0.03em',
                  color: '#ffffff',
                  margin: '0 0 1.35rem 0'
                }}
              >
                Let's talk about{' '}<br></br>
                <span
                  style={{
                    background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}

                >
                  what you're building
                </span>
              </h1>

              {/* Narrative Paragraph */}
              <div
                style={{
                  fontSize: 'clamp(1.02rem, 1.25vw, 1.12rem)',
                  lineHeight: 1.65,
                  color: 'var(--text-inverse-muted, #94a3b8)',
                  maxWidth: '640px',
                  margin: '0 0 2rem 0',
                  fontWeight: 400,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem'
                }}
              >
                <p style={{ margin: 0, color: "#ffffff" }}>
                  Whether you&apos;re planning a new learning platform, modernizing an existing solution, developing engaging digital learning experiences, or exploring a broader technology partnership, HexaLearn is here to help.
                </p>
                <p style={{ margin: 0, color: "#ffffff" }}>
                  Connect with our practice leaders and domain experts to discuss your goals, explore the right solutions, and turn your ideas into meaningful outcomes.
                </p>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                <button
                  onClick={scrollToForm}
                  className="btn btn-primary"
                  style={{
                    padding: '0.85rem 1.85rem',
                    fontSize: '15.2px',
                    fontWeight: 700,
                    borderRadius: 'var(--radius-full, 9999px)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.6rem'
                  }}
                >
                  <span>Start a conversation</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  onClick={() => onNavigate('/our-expertise')}
                  className="btn btn-secondary"
                  style={{
                    padding: '0.85rem 1.65rem',
                    fontSize: '15.2px',
                    fontWeight: 700,
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    color: '#ffffff',
                    borderColor: 'rgba(255, 255, 255, 0.2)'
                  }}
                >
                  <span>Explore our capabilities</span>
                </button>
              </div>

              {/* Direct Touchpoint Indicators */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.75rem',
                  marginTop: '2.5rem',
                  paddingTop: '1.5rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                  flexWrap: 'wrap'
                }}
              >
                <a
                  href="tel:+919938339054"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    color: '#ffffff',
                    textDecoration: 'none',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    transition: 'color 0.2s'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--brand-accent, #49A429)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#ffffff')}
                >
                  <Phone size={15} color="var(--brand-accent, #49A429)" />
                  <span>+91-993-833-9054</span>
                </a>

                <a
                  href="mailto:contact-us@hexalearn.com"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    color: '#ffffff',
                    textDecoration: 'none',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    transition: 'color 0.2s'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--brand-accent, #49A429)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#ffffff')}
                >
                  <Mail size={15} color="var(--brand-accent, #49A429)" />
                  <span>contact-us@hexalearn.com</span>
                </a>


              </div>
            </div>

            {/* Right Column: Interactive Line Graphics Human & Technical Engagement Schematic */}
            <div style={{ position: 'relative', width: '100%' }}>
              <ContactHeroEngagementGraphic onOpenConsultation={() => scrollToForm()} />
            </div>

          </div>

        </div>
      </section >

      {/* =========================================================================
          02. SECTION 02: ENGAGEMENT CHANNELS (COMPACT ASYMMETRIC GRID)
          ========================================================================= */}
      <section
        className="section contact-pathways-section"
        style={{
          backgroundColor: '#ffffff',
          paddingTop: 'clamp(2.5rem, 5vw, 5rem)',
          paddingBottom: 'clamp(2.5rem, 3.8vw, 3.5rem)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>

          {/* Asymmetric 2-Column Master Layout: Left Header & Context + Right 2x2 Compact Cards Grid */}
          <div
            className="contact-channels-asymmetric-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.65fr)',
              gap: 'clamp(2rem, 3.5vw, 3.25rem)',
              alignItems: 'center'
            }}
          >
            {/* Left Column: Heading, Narrative, Centered with Right Cards Grid */}
            <div
              className="contact-channels-left-col"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: '0.85rem'
              }}
            >
              {/* Header Block */}
              <div>
                {/* Eyebrow Badge Pill */}
                <div className="badge-pill" style={{ marginBottom: '0.65rem' }}>
                  <Layers size={13} color="var(--brand-primary, #3E8F2A)" />
                  <span>ENGAGEMENT CHANNELS</span>
                </div>

                {/* Section Title with Primary Green Accent */}
                <h2
                  className="section-title"
                  style={{
                    margin: '0 0 0.85rem 0',
                    fontSize: 'clamp(1.95rem, 3vw, 2.75rem)',
                    lineHeight: 1.15,
                    letterSpacing: '-0.025em',
                    color: 'var(--brand-navy-950, #000c22)'
                  }}
                >
                  How can we help<br />
                  <span style={{ color: 'var(--brand-primary, #3E8F2A)' }}>your organization?</span>
                </h2>

                {/* Narrative Description */}
                <div
                  className="section-description"
                  style={{
                    fontSize: '0.94rem',
                    lineHeight: 1.65,
                    color: 'var(--text-secondary, #475569)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem'
                  }}
                >
                  <p style={{ margin: 0 }}>
                    Every organization has different goals, challenges, and delivery needs. Share what you are working on, and our team will connect you with the right HexaLearn specialists to understand your requirements and explore the best way forward.
                  </p>
                  <p style={{ margin: 0 }}>
                    Choose the area that best matches your needs, or scroll down and submit your requirements directly through the contact form.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Blueprint Grid 2x2 Cards Matching Design Sample */}
            <div
              className="contact-pathways-2x2-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '1.15rem',

              }}
            >
              {INQUIRY_PATHWAYS.map((p) => {
                const isSelected = selectedPathway === p.id;
                const IconComponent = p.icon;

                return (
                  <div
                    key={p.id}
                    onClick={() => handleSelectPathway(p.id, p.formKey, p.topicLabel)}
                    className={`contact-pathway-card ${isSelected ? 'is-selected' : ''}`}
                    style={{
                      position: 'relative',
                      backgroundColor: '#ffffff',
                      backgroundImage: `
                        radial-gradient(circle at 92% 10%, rgba(56, 189, 248, 0.22) 0%, rgba(255, 255, 255, 0) 58%),
                        linear-gradient(to right, rgba(2, 132, 199, 0.08) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(2, 132, 199, 0.08) 1px, transparent 1px)
                      `,
                      backgroundSize: '100% 100%, 18px 18px, 18px 18px',
                      borderRadius: '16px',
                      border: isSelected ? '2px solid #3E8F2A' : '1.5px solid rgba(2, 132, 199, 0.24)',
                      boxShadow: isSelected
                        ? '0 14px 32px -6px rgba(62, 143, 42, 0.28), 0 4px 16px rgba(62, 143, 42, 0.12)'
                        : '0 4px 18px rgba(0, 24, 60, 0.03)',
                      padding: '1.45rem 1.45rem 1.35rem',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                      transform: isSelected ? 'translateY(-3px)' : 'none',
                      overflow: 'hidden'
                    }}
                  >
                    <div>
                      {/* Top Monospace Tag & Icon Row */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: '0.45rem'
                        }}
                      >
                        <span
                          style={{
                            fontSize: '0.74rem',
                            fontWeight: 800,
                            color: '#0284c7',
                            fontFamily: 'monospace',
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase'
                          }}
                        >
                          DISCIPLINE {p.stepNumber}
                        </span>

                        <div
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '8px',
                            backgroundColor: 'rgba(62, 143, 42, 0.08)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '1px solid rgba(62, 143, 42, 0.25)'
                          }}
                        >
                          <IconComponent size={16} color="#3E8F2A" />
                        </div>
                      </div>

                      {/* Primary Title */}
                      <h3
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.2rem',
                          fontWeight: 800,
                          color: '#001738',
                          margin: '0 0 0.35rem 0',
                          lineHeight: 1.25,
                          letterSpacing: '-0.02em'
                        }}
                      >
                        {p.primaryTitle}
                      </h3>

                      {/* Subtitle / Scope Summary */}
                      <p
                        style={{
                          fontSize: '0.85rem',
                          color: '#475569',
                          lineHeight: 1.5,
                          margin: '0 0 0.85rem 0',
                          fontWeight: 500
                        }}
                      >
                        {p.subTitle}
                      </p>

                      {/* Subtle Blueprint Divider */}
                      <div
                        style={{
                          height: '1px',
                          background: 'linear-gradient(90deg, rgba(2, 132, 199, 0.2) 0%, rgba(2, 132, 199, 0.04) 100%)',
                          marginBottom: '0.85rem'
                        }}
                      />

                      {/* Scope Points Checklist (0.85rem font size) */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                        {p.scopePoints.map((pt, i) => (
                          <div
                            key={i}
                            style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: '0.5rem',
                              fontSize: '0.85rem',
                              color: '#334155',
                              lineHeight: 1.45
                            }}
                          >
                            <Check size={13} color="#3E8F2A" style={{ marginTop: '3px', flexShrink: 0 }} />
                            <span>{pt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          03. SECTION 03: CONSULTATION INTAKE CONSOLE (HOME PAGE MATCHED DESIGN)
          ========================================================================= */}
      < section
        ref={formSectionRef}
        id="enquiry-form-section"
        className="section contact-form-section"
        style={{
          backgroundColor: 'var(--bg-primary, #ffffff)',
          paddingTop: 'clamp(2rem, 3vw, 2.5rem)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">

          {/* Section Header Centered with Premium Design */}
          <div
            className="section-header text-center"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              marginBottom: '3rem',
              maxWidth: '740px',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}
          >
            <div className="badge-pill" style={{ marginBottom: '0.85rem' }}>
              <MessageSquare size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>START A CONVERSATION</span>
            </div>
            <h2 className="section-title" style={{ margin: '0 0 0.85rem 0' }}>
              Tell us what you're building
            </h2>
            <p className="section-description" style={{ maxWidth: '620px', margin: '0 auto', lineHeight: 1.65 }}>
              Share your project requirements, technical goals, or business challenges, and our experts will connect you with the right technology, learning, and delivery expertise at HexaLearn.
            </p>
          </div>

          {/* 2-Column Responsive Layout: Left Form / Right Executive Panels */}
          <div
            className="contact-main-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.35fr 0.85fr',
              gap: 'clamp(2rem, 4vw, 3.5rem)',
              alignItems: 'flex-start'
            }}
          >

            {/* Left: Enterprise Conversion Form Wrapper with Home Page Standard Styling */}
            <div>
              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '14px',
                  border: '1px solid var(--border-light, #e2e8f0)',
                  padding: 'clamp(1.5rem, 3vw, 2.5rem)',
                  boxShadow: '0 4px 20px rgba(0, 18, 56, 0.03)'
                }}
              >
                <EnterpriseConversionForm
                  formKey={activeFormKey}
                  initialTopic={activeTopic}
                  sourceRoute="/contact"
                  sourceSection="Dedicated Contact Page"
                  onSuccess={() => {
                    // Handled internally by EnterpriseConversionForm success screen
                  }}
                  isModal={false}
                />
              </div>
            </div>

            {/* Right: Dual Executive Direct Panels */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

              {/* Panel 1: Interactive Delivery Centers & Global Reach Map */}
              <ContactHubsMap />

              {/* Panel 2: Enterprise Governance & Compliance Ledger */}
              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '14px',
                  border: '1px solid var(--border-light, #e2e8f0)',
                  padding: '1.35rem 1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem',
                  boxShadow: '0 4px 14px rgba(0, 18, 56, 0.02)'
                }}
              >
                <div
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    color: 'var(--text-primary, #001738)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem'
                  }}
                >
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(62, 143, 42, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '1px solid rgba(62, 143, 42, 0.25)',
                      flexShrink: 0
                    }}
                  >
                    <ShieldCheck size={20} color="var(--brand-primary, #3E8F2A)" />
                  </div>
                  <span>ENTERPRISE STANDARDS</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>

                  {/* Standard 1: ISO Compliance / Certification */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        backgroundColor: 'rgba(62, 143, 42, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid rgba(62, 143, 42, 0.2)',
                        flexShrink: 0
                      }}
                    >
                      <Award size={20} color="var(--brand-primary, #3E8F2A)" />
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.35 }}>
                      <strong style={{ color: 'var(--text-primary, #001738)' }}>ISO 9001:2015 &amp; ISO/IEC 27001:2022</strong> certified
                    </div>
                  </div>

                  {/* Standard 2: Mutual NDA */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        backgroundColor: 'rgba(62, 143, 42, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid rgba(62, 143, 42, 0.2)',
                        flexShrink: 0
                      }}
                    >
                      <FileCheck2 size={20} color="var(--brand-primary, #3E8F2A)" />
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.35 }}>
                      <strong style={{ color: 'var(--text-primary, #001738)' }}>Mutual NDA</strong> upon requirement
                    </div>
                  </div>

                  {/* Standard 3: Direct Practice Access */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        backgroundColor: 'rgba(62, 143, 42, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid rgba(62, 143, 42, 0.2)',
                        flexShrink: 0
                      }}
                    >
                      <Layers size={20} color="var(--brand-primary, #3E8F2A)" />
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.35 }}>
                      <strong style={{ color: 'var(--text-primary, #001738)' }}>Direct practice access</strong> with solution leads
                    </div>
                  </div>

                  {/* Standard 4: 100% Client IP Ownership */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        backgroundColor: 'rgba(62, 143, 42, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid rgba(62, 143, 42, 0.2)',
                        flexShrink: 0
                      }}
                    >
                      <KeyRound size={20} color="var(--brand-primary, #3E8F2A)" />
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.35 }}>
                      <strong style={{ color: 'var(--text-primary, #001738)' }}>100% Client IP ownership</strong> guaranteed
                    </div>
                  </div>

                </div>
              </div>

            </div>

          </div>

        </div>
      </section >

      {/* =========================================================================
          04. SECTION 04: WHAT HAPPENS NEXT? (COLLABORATION ROADMAP TIMELINE)
          ========================================================================= */}
      < section
        className="section section-dark contact-roadmap-section"
        style={{
          backgroundColor: 'var(--brand-navy-950, #000c22)',
          color: '#ffffff',
          position: 'relative',
          overflow: 'hidden',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}
      >
        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>

          {/* Section Header */}
          <div className="section-header text-left" style={{ marginBottom: '3.5rem', maxWidth: '740px' }}>
            <div className="badge-pill dark" style={{ marginBottom: '0.65rem' }}>
              <Sparkles size={14} color="var(--brand-accent, #49A429)" />
              <span>COLLABORATION ROADMAP</span>
            </div>
            <h2 className="section-title" style={{ color: '#ffffff' }}>
              What happens after reaching out
            </h2>
            <p className="section-description" style={{ color: 'var(--text-inverse-muted, #94a3b8)' }}>
              A transparent, predictable four-stage progression from your initial requirement sharing to focused scoping, technical discussion, and collaborative execution.
            </p>
          </div>

          {/* 4 Connected Architectural Step Cards */}
          <div
            className="contact-process-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1.5rem',
              position: 'relative'
            }}
          >
            {PROCESS_STEPS.map((step, idx) => {
              const StepIcon = step.icon;

              return (
                <div
                  key={step.step}
                  className="contact-process-card"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    borderRadius: '14px',
                    padding: '2rem 1.65rem',
                    border: '1px solid rgba(255, 255, 255, 0.09)',
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1.35rem',
                    transition: 'all 0.25s ease'
                  }}
                >
                  {/* Horizontal Step Connector Line for Desktop */}
                  {idx < 3 && (
                    <div
                      className="contact-step-connector"
                      style={{
                        position: 'absolute',
                        right: '-14px',
                        top: '2.5rem',
                        width: '28px',
                        height: '2px',
                        background: 'linear-gradient(90deg, var(--brand-accent, #49A429), rgba(73, 164, 41, 0.2))',
                        zIndex: 2
                      }}
                      aria-hidden="true"
                    />
                  )}

                  <div>
                    {/* Step Numeral + Phase */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '1.25rem'
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.78rem',
                          fontWeight: 800,
                          color: 'var(--brand-accent, #49A429)',
                          fontFamily: 'monospace',
                          backgroundColor: 'rgba(73, 164, 41, 0.12)',
                          padding: '0.25rem 0.6rem',
                          borderRadius: '6px',
                          border: '1px solid rgba(73, 164, 41, 0.3)'
                        }}
                      >
                        STAGE {step.step}
                      </span>

                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          color: 'rgba(255, 255, 255, 0.55)',
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase'
                        }}
                      >
                        {step.phase}
                      </span>
                    </div>

                    {/* Icon & Title */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.65rem' }}>
                      <StepIcon size={18} color="var(--brand-accent, #49A429)" />
                      <h3
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.18rem',
                          color: '#ffffff',
                          fontWeight: 800,
                          margin: 0,
                          lineHeight: 1.3
                        }}
                      >
                        {step.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p
                      style={{
                        fontSize: '0.88rem',
                        color: 'var(--text-inverse-muted, #94a3b8)',
                        lineHeight: 1.6,
                        margin: 0
                      }}
                    >
                      {step.description}
                    </p>
                  </div>

                  {/* Deliverable Outcome */}
                  <div
                    style={{
                      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                      paddingTop: '0.95rem'
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '0.5rem',
                        fontSize: '0.7rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '0.45rem'
                      }}
                    >
                      <span
                        style={{
                          whiteSpace: 'nowrap',
                          flexShrink: 0,
                          color: 'var(--brand-accent, #49A429)',
                          fontWeight: 800
                        }}
                      >
                        KEY OUTCOME
                      </span>
                      <span
                        style={{
                          color: 'rgba(255, 255, 255, 0.55)',
                          textAlign: 'right',
                          fontWeight: 700,
                          lineHeight: 1.3
                        }}
                      >
                        {step.timeline}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: '0.82rem',
                        color: '#ffffff',
                        lineHeight: 1.45
                      }}
                    >
                      {step.deliverable}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Process Note */}
          <div
            style={{
              marginTop: '2.75rem',
              padding: '1.25rem 1.75rem',
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderRadius: '10px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.85rem',
              flexWrap: 'wrap'
            }}
          >
            <CheckCircle2 size={18} color="var(--brand-accent, #49A429)" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '0.88rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.5 }}>
              HexaLearn brings the right practice expertise together to understand your project’s complexity, timelines, and technical needs without high-pressure sales handoffs.
            </span>
          </div>

        </div>
      </section >

      {/* =========================================================================
          05. SECTION 05: GLOBAL DELIVERY CENTERS & DIRECT ACCESS
          ========================================================================= */}
      {/* <section
        className="section contact-hubs-section"
        style={{
          backgroundColor: 'var(--bg-primary, #ffffff)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">

         
          <div className="section-header text-left" style={{ marginBottom: '3rem', maxWidth: '720px' }}>
            <div className="badge-pill" style={{ marginBottom: '0.65rem' }}>
              <Globe2 size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>DELIVERY HUBS &amp; GLOBAL FOOTPRINT</span>
            </div>
            <h2 className="section-title">
              Where we build &amp; deliver
            </h2>
            <p className="section-description">
              Primary engineering, instructional design, and quality delivery facilities located in India, serving enterprise client relationships worldwide.
            </p>
          </div>

          
          <div
            className="contact-hubs-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '1.75rem'
            }}
          >
            {DELIVERY_HUBS.map((hub) => (
              <div
                key={hub.id}
                style={{
                  background: 'radial-gradient(circle at 85% 85%, rgba(34, 197, 94, 0.22), transparent 65%), linear-gradient(145deg, rgb(0, 60, 69) 0%, rgb(0, 43, 56) 48%, rgb(0, 20, 42) 100%)',
                  borderRadius: '14px',
                  padding: '2rem',
                  border: '1px solid rgba(103, 200, 74, 0.38)',
                  boxShadow: 'rgba(0, 0, 0, 0.18) 0px 18px 50px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.5rem',
                  color: '#ffffff',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease'
                }}
              >
                <div>
                
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '1rem'
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          color: 'var(--brand-accent, #49A429)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em'
                        }}
                      >
                        {hub.role}
                      </span>
                      <h3
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.45rem',
                          color: '#ffffff',
                          fontWeight: 800,
                          margin: '0.2rem 0 0 0'
                        }}
                      >
                        {hub.city}
                      </h3>
                      <div style={{ fontSize: '0.82rem', color: 'rgba(255, 255, 255, 0.72)', fontWeight: 600 }}>
                        {hub.region}, {hub.country}
                      </div>
                    </div>

                    <div
                      style={{
                        padding: '0.35rem 0.65rem',
                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                        borderRadius: '6px',
                        border: '1px solid rgba(255, 255, 255, 0.15)',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem'
                      }}
                    >
                      <Clock size={12} color="var(--brand-accent, #49A429)" />
                      <span>{hub.timezone}</span>
                    </div>
                  </div>

                 
                  <div style={{ marginBottom: '1.25rem' }}>
                    <div
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: 'rgba(255, 255, 255, 0.65)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        marginBottom: '0.5rem'
                      }}
                    >
                      FACILITY CAPABILITIES:
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {hub.capabilities.map((cap, i) => (
                        <div
                          key={i}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.45rem',
                            fontSize: '0.82rem',
                            color: '#f1f5f9',
                            lineHeight: 1.45
                          }}
                        >
                          <Check size={13} color="var(--brand-accent, #49A429)" style={{ marginTop: '2px', flexShrink: 0 }} />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

            
                <div
                  style={{
                    borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                    paddingTop: '0.85rem',
                    fontSize: '0.78rem',
                    color: 'rgba(255, 255, 255, 0.72)',
                    lineHeight: 1.4
                  }}
                >
                  <strong style={{ color: '#ffffff' }}>Infrastructure:</strong> {hub.facilities}
                </div>
              </div>
            ))}

           
            <div
              style={{
                background: 'radial-gradient(circle at 85% 85%, rgba(34, 197, 94, 0.22), transparent 65%), linear-gradient(145deg, rgb(0, 60, 69) 0%, rgb(0, 43, 56) 48%, rgb(0, 20, 42) 100%)',
                borderRadius: '14px',
                padding: '2rem',
                color: '#ffffff',
                border: '1px solid rgba(103, 200, 74, 0.38)',
                boxShadow: 'rgba(0, 0, 0, 0.18) 0px 18px 50px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.5rem',
                position: 'relative',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease'
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    color: 'var(--brand-accent, #49A429)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em'
                  }}
                >
                  COORDINATED DELIVERY
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.45rem',
                    color: '#ffffff',
                    fontWeight: 800,
                    margin: '0.35rem 0 0.65rem 0'
                  }}
                >
                  Global client reach
                </h3>
                <p
                  style={{
                    fontSize: '0.88rem',
                    color: 'rgba(255, 255, 255, 0.78)',
                    lineHeight: 1.6,
                    margin: '0 0 1.25rem 0'
                  }}
                >
                  Serving enterprise client organizations across North America, Europe, the Middle East, and the Asia-Pacific region.
                </p>

               
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.25rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#ffffff', backgroundColor: 'rgba(255, 255, 255, 0.08)', padding: '0.25rem 0.6rem', borderRadius: '4px', border: '1px solid rgba(255, 255, 255, 0.15)' }}>
                    North America (EST · CST · PST)
                  </span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#ffffff', backgroundColor: 'rgba(255, 255, 255, 0.08)', padding: '0.25rem 0.6rem', borderRadius: '4px', border: '1px solid rgba(255, 255, 255, 0.15)' }}>
                    Europe &amp; UK (GMT · CET · EET)
                  </span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#ffffff', backgroundColor: 'rgba(255, 255, 255, 0.08)', padding: '0.25rem 0.6rem', borderRadius: '4px', border: '1px solid rgba(255, 255, 255, 0.15)' }}>
                    Middle East (GST)
                  </span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#ffffff', backgroundColor: 'rgba(255, 255, 255, 0.08)', padding: '0.25rem 0.6rem', borderRadius: '4px', border: '1px solid rgba(255, 255, 255, 0.15)' }}>
                    Asia-Pacific (IST · SGT)
                  </span>
                </div>
              </div>

              <button
                onClick={() => onNavigate('/global-reach')}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: 'var(--brand-accent, #49A429)',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'gap 0.2s'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.gap = '0.75rem')}
                onMouseLeave={(e) => (e.currentTarget.style.gap = '0.5rem')}
              >
                <span>Learn about global delivery</span>
                <ArrowRight size={15} />
              </button>
            </div>

          </div>

        </div>
      </section> */}

      {/* =========================================================================
          06. SECTION 06: CAREERS & CULTURE PATHWAY SEPARATION
          ========================================================================= */}
      <section
        style={{
          backgroundColor: 'var(--bg-secondary, #f8fafc)',
          padding: '3.5rem 0',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          <div
            className="careers-pathway-banner"
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '12px',
              border: '1px solid var(--border-light, #e2e8f0)',
              padding: 'clamp(1.75rem, 3vw, 2.5rem)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1.75rem',
              boxShadow: '0 4px 18px rgba(0, 18, 56, 0.02)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', maxWidth: '720px' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(73, 164, 41, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <Users size={24} color="var(--brand-primary, #3E8F2A)" />
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.2rem',
                    color: 'var(--text-primary, #001738)',
                    fontWeight: 800,
                    margin: '0 0 0.25rem 0'
                  }}
                >
                  Looking for a career opportunity?
                </h3>
                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary, #334155)',
                    margin: 0,
                    lineHeight: 1.55
                  }}
                >
                  If you're an instructional designer, engineer, 3D artist, marketer, or QA specialist interested in joining HexaLearn, explore open roles on our dedicated careers &amp; culture page.
                </p>
              </div>
            </div>

            <button
              onClick={() => onNavigate('/company/careers')}
              className="btn btn-secondary"
              style={{
                padding: '0.75rem 1.4rem',
                fontSize: '0.88rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                whiteSpace: 'nowrap'
              }}
            >
              <span>Explore careers &amp; culture</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          07. SECTION 07: FINAL CONCISE CONVERSION CTA
          ========================================================================= */}
      {/* <section
        style={{
          backgroundColor: 'var(--bg-primary, #ffffff)',
          padding: 'clamp(4.5rem, 6vw, 6rem) 0',
          position: 'relative'
        }}
      >
        <div className="container" style={{ maxWidth: '820px', textAlign: 'center' }}>
          <div
            className="badge-pill"
            style={{
              marginBottom: '0.75rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem'
            }}
          >
            <Zap size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>READY TO ENGAGE</span>
          </div>

          <h2
            className="section-title"
            style={{
              margin: '0 0 1rem 0'
            }}
          >
            Have an initiative in mind?
          </h2>

          <p
            className="section-description"
            style={{
              maxWidth: '620px',
              margin: '0 auto 2.25rem auto'
            }}
          >
            Start with the context. Our practice leadership will review your requirements and coordinate the appropriate technical discussion.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              onClick={scrollToForm}
              className="btn btn-primary"
              style={{
                padding: '0.95rem 2.25rem',
                fontSize: '0.98rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem'
              }}
            >
              <span>Start a conversation</span>
              <ArrowRight size={16} />
            </button>

            <a
              href="tel:+919938339054"
              className="btn btn-secondary"
              style={{
                padding: '0.95rem 1.85rem',
                fontSize: '0.98rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem'
              }}
            >
              <Phone size={15} color="var(--brand-primary, #3E8F2A)" />
              <span>Call +91-993-833-9054</span>
            </a>
          </div>
        </div>
      </section> */}

      {/* Page-Scoped CSS for Responsive Flow & Micro-Interactions */}
      <style>{`
        .contact-pathway-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 28px rgba(0, 18, 56, 0.08) !important;
        }

        .contact-column-card {
          transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .contact-column-card:hover {
          background-color: #fafbfd !important;
        }

        .contact-column-card:hover .card-action-bar {
          width: 100% !important;
        }

        .contact-column-card:hover .lucide-arrow-right {
          transform: translateX(4px);
        }

        .contact-column-card .lucide-arrow-right {
          transition: transform 0.2s ease;
        }

        .contact-process-card:hover {
          background-color: rgba(255, 255, 255, 0.06) !important;
          border-color: rgba(73, 164, 41, 0.4) !important;
          transform: translateY(-2px);
        }

        .direct-channel-btn:hover {
          border-color: var(--brand-primary, #3E8F2A) !important;
          transform: translateX(3px);
          box-shadow: 0 4px 14px rgba(73, 164, 41, 0.1);
        }

        .contact-route-pod:hover {
          background-color: rgba(255, 255, 255, 0.08) !important;
          border-color: rgba(73, 164, 41, 0.4) !important;
        }

        @media (max-width: 1100px) {
          .contact-channels-header-row {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .contact-channels-visual-cluster {
            justify-content: center !important;
            width: 100% !important;
            min-height: auto !important;
          }
          .contact-channels-wavy-bg {
            display: none !important;
          }
          .contact-pathways-image-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .contact-column-card {
            border-bottom: 1px solid #f1f5f9;
          }
          .contact-process-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.75rem !important;
          }
          .contact-step-connector {
            display: none !important;
          }
        }

        @media (max-width: 992px) {
          .contact-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .contact-main-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }

        @media (max-width: 768px) {
          .contact-channels-wavy-bg {
            display: none !important;
          }
          .contact-channels-visual-cluster {
            display: flex !important;
            justify-content: center !important;
            align-items: center !important;
            width: 100% !important;
            min-height: auto !important;
            margin-top: 0.5rem !important;
          }
          .contact-cartoon-graphic-wrap {
            width: 100% !important;
            max-width: 100% !important;
            height: auto !important;
            display: flex !important;
            justify-content: center !important;
          }
          .contact-cartoon-graphic-wrap svg {
            display: block !important;
            width: 100% !important;
            max-width: 100% !important;
            height: auto !important;
          }
          .contact-pathways-image-grid {
            grid-template-columns: 1fr !important;
          }
          .contact-column-card {
            border-right: none !important;
            border-bottom: 1px solid #f1f5f9;
            padding: 1.5rem 0.5rem !important;
          }
          .contact-process-grid {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .careers-pathway-banner {
            flex-direction: column !important;
            align-items: flex-start !important;
            padding: 1.5rem !important;
          }
          .careers-pathway-banner button {
            width: 100% !important;
            justify-content: center !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-pathway-card,
          .contact-process-card,
          .direct-channel-btn {
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>

    </div >
  );
};
