import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, Cpu } from 'lucide-react';

interface LearningTechSolutionsProps {
  onStartProject?: () => void;
}

/* =========================================================================
   BLOCK 01 SVG: Digital Learning Portals Illustration
========================================================================= */
const PortalsIllustration: React.FC = () => (
  <svg viewBox="0 0 460 300" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }}>
    <defs>
      <linearGradient id="pCanvas" x1="0" y1="0" x2="460" y2="300" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00102e" />
        <stop offset="100%" stopColor="#000818" />
      </linearGradient>
      <linearGradient id="pCard" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="rgba(255, 255, 255, 0.08)" />
        <stop offset="100%" stopColor="rgba(255, 255, 255, 0.02)" />
      </linearGradient>
    </defs>

    {/* Frame */}
    <rect width="460" height="300" rx="14" fill="url(#pCanvas)" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="1" />

    {/* Window Header */}
    <rect width="460" height="32" rx="14" fill="#001844" />
    <circle cx="18" cy="16" r="3.5" fill="#EF4444" />
    <circle cx="30" cy="16" r="3.5" fill="#F59E0B" />
    <circle cx="42" cy="16" r="3.5" fill="#10B981" />
    <rect x="130" y="8" width="200" height="16" rx="8" fill="rgba(255, 255, 255, 0.08)" />
    <text x="230" y="20" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">learn.enterprise.portal/dashboard</text>

    {/* Hero User Banner */}
    <g transform="translate(18, 44)">
      <rect width="424" height="66" rx="10" fill="url(#pCard)" stroke="rgba(255, 255, 255, 0.08)" />
      {/* Avatar */}
      <circle cx="36" cy="33" r="18" fill="rgba(62, 143, 42, 0.25)" stroke="#67C84A" strokeWidth="1.5" />
      <circle cx="36" cy="27" r="7" fill="#67C84A" />
      <path d="M24 43c0-6.5 5.5-8 12-8s12 1.5 12 8" fill="#67C84A" />

      {/* Greeting */}
      <text x="68" y="28" fill="#ffffff" fontSize="12" fontWeight="800" fontFamily="sans-serif">Executive Leadership Portal</text>
      <text x="68" y="44" fill="#94a3b8" fontSize="9" fontWeight="500">SSO Active &bull; Role: Global Engineering Lead</text>

      {/* Progress Gauge */}
      <g transform="translate(350, 10)">
        <circle cx="23" cy="23" r="18" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="3" fill="none" />
        <circle cx="23" cy="23" r="18" stroke="#00D2D4" strokeWidth="3" strokeDasharray="113" strokeDashoffset="18" strokeLinecap="round" fill="none" transform="rotate(-90 23 23)" />
        <text x="23" y="27" fill="#ffffff" fontSize="9" fontWeight="800" textAnchor="middle">92%</text>
      </g>
    </g>

    {/* Two Active Course Cards */}
    <g transform="translate(18, 122)">
      {/* Card 1 */}
      <g transform="translate(0, 0)">
        <rect width="204" height="114" rx="10" fill="url(#pCard)" stroke="rgba(0, 210, 212, 0.25)" />
        <rect x="12" y="12" width="60" height="14" rx="4" fill="rgba(0, 210, 212, 0.2)" />
        <text x="42" y="22" fill="#00D2D4" fontSize="7.5" fontWeight="700" textAnchor="middle">MODULE 01</text>
        <text x="12" y="44" fill="#ffffff" fontSize="10.5" fontWeight="800">Advanced Systems Architecture</text>
        <text x="12" y="60" fill="#94a3b8" fontSize="8">Interactive simulation &bull; 45 mins</text>
        <rect x="12" y="76" width="180" height="4" rx="2" fill="rgba(255, 255, 255, 0.1)" />
        <rect x="12" y="76" width="144" height="4" rx="2" fill="#67C84A" />
        <text x="12" y="96" fill="#67C84A" fontSize="8" fontWeight="700">&bull; SCORM 2004 Verified</text>
      </g>

      {/* Card 2 */}
      <g transform="translate(220, 0)">
        <rect width="204" height="114" rx="10" fill="url(#pCard)" stroke="rgba(103, 200, 74, 0.25)" />
        <rect x="12" y="12" width="60" height="14" rx="4" fill="rgba(103, 200, 74, 0.2)" />
        <text x="42" y="22" fill="#67C84A" fontSize="7.5" fontWeight="700" textAnchor="middle">MODULE 02</text>
        <text x="12" y="44" fill="#ffffff" fontSize="10.5" fontWeight="800">Cloud Security &amp; Compliance</text>
        <text x="12" y="60" fill="#94a3b8" fontSize="8">Case study branching &bull; 30 mins</text>
        <rect x="12" y="76" width="180" height="4" rx="2" fill="rgba(255, 255, 255, 0.1)" />
        <rect x="12" y="76" width="108" height="4" rx="2" fill="#00D2D4" />
        <text x="12" y="96" fill="#00D2D4" fontSize="8" fontWeight="700">&bull; LTI 1.3 Advantage Ready</text>
      </g>
    </g>

    {/* Bottom Accessibility Strip */}
    <g transform="translate(18, 248)">
      <rect width="424" height="38" rx="8" fill="rgba(0, 18, 44, 0.7)" stroke="rgba(255, 255, 255, 0.08)" />
      <circle cx="20" cy="19" r="6" fill="#22C55E" opacity="0.2" />
      <circle cx="20" cy="19" r="3" fill="#22C55E" />
      <text x="34" y="23" fill="#cbd5e1" fontSize="9" fontWeight="600">
        Strict accessibility parity: <tspan fill="#67C84A" fontWeight="700">WCAG, ADA, and 508 compliance</tspan> &bull; Screen reader tested
      </text>
    </g>
  </svg>
);

/* =========================================================================
   BLOCK 02 SVG: Personalized Learning Journeys Illustration
========================================================================= */
const AdaptiveIllustration: React.FC = () => (
  <svg viewBox="0 0 460 300" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }}>
    <defs>
      <linearGradient id="aCanvas" x1="0" y1="0" x2="460" y2="300" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00102e" />
        <stop offset="100%" stopColor="#000818" />
      </linearGradient>
    </defs>

    <rect width="460" height="300" rx="14" fill="url(#aCanvas)" stroke="rgba(103, 200, 74, 0.25)" strokeWidth="1" />

    {/* Header */}
    <g transform="translate(20, 20)">
      <rect width="420" height="24" rx="6" fill="rgba(255, 255, 255, 0.04)" />
      <text x="14" y="16" fill="#00D2D4" fontSize="9" fontWeight="700" letterSpacing="0.06em">
        ADAPTIVE ENGINE &bull; DYNAMIC BRANCHING LOGIC
      </text>
      <text x="406" y="16" textAnchor="end" fill="#67C84A" fontSize="8.5" fontWeight="700">
        AI-DRIVEN PATHWAY
      </text>
    </g>

    {/* Pre-Assessment Diagnostic Node */}
    <g transform="translate(24, 115)">
      <rect width="110" height="70" rx="10" fill="rgba(0, 20, 50, 0.85)" stroke="#00D2D4" strokeWidth="1.2" />
      <text x="12" y="22" fill="#00D2D4" fontSize="8" fontWeight="800">DIAGNOSTIC</text>
      <text x="12" y="38" fill="#ffffff" fontSize="9.5" fontWeight="700">Pre-Assessment</text>
      <text x="12" y="52" fill="#94a3b8" fontSize="8">Score: 84% Baseline</text>
      <circle cx="95" cy="50" r="4" fill="#22C55E" />
    </g>

    {/* Routing Decision Diamond */}
    <g transform="translate(162, 130)">
      <polygon points="20,0 40,20 20,40 0,20" fill="rgba(103, 200, 74, 0.2)" stroke="#67C84A" strokeWidth="1.5" />
      <text x="20" y="23" textAnchor="middle" fill="#ffffff" fontSize="7" fontWeight="800">EVAL</text>
    </g>

    {/* Connector Lines */}
    <path d="M134 150 L162 150" stroke="#00D2D4" strokeWidth="1.5" strokeDasharray="3 3" />
    <path d="M202 140 C225 140, 225 90, 248 90" stroke="#67C84A" strokeWidth="1.8" fill="none" />
    <path d="M202 160 C225 160, 225 210, 248 210" stroke="#38BDF8" strokeWidth="1.8" fill="none" />

    {/* Branch A: Accelerated Pathway */}
    <g transform="translate(248, 62)">
      <rect width="188" height="56" rx="8" fill="rgba(0, 26, 40, 0.85)" stroke="#67C84A" strokeWidth="1" />
      <text x="12" y="18" fill="#67C84A" fontSize="7.5" fontWeight="800">PATHWAY A &bull; ACCELERATED</text>
      <text x="12" y="34" fill="#ffffff" fontSize="9.5" fontWeight="700">Mastery Branch (Deep-Dive)</text>
      <text x="12" y="47" fill="#cbd5e1" fontSize="8">Skips fundamentals &bull; 3 Modules</text>
    </g>

    {/* Branch B: Targeted Remediation */}
    <g transform="translate(248, 182)">
      <rect width="188" height="56" rx="8" fill="rgba(0, 20, 50, 0.85)" stroke="#38BDF8" strokeWidth="1" />
      <text x="12" y="18" fill="#38BDF8" fontSize="7.5" fontWeight="800">PATHWAY B &bull; TARGETED</text>
      <text x="12" y="34" fill="#ffffff" fontSize="9.5" fontWeight="700">Competency Remediation</text>
      <text x="12" y="47" fill="#cbd5e1" fontSize="8">Focuses on skill gaps &bull; 2 Modules</text>
    </g>

    {/* Converging Lines to Certification Milestone */}
    <path d="M342 118 L342 140" stroke="#67C84A" strokeWidth="1.2" strokeDasharray="2 3" />
    <path d="M342 182 L342 160" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="2 3" />

    {/* Bottom Telemetry Status */}
    <g transform="translate(20, 256)">
      <rect width="420" height="28" rx="6" fill="rgba(0, 14, 34, 0.75)" stroke="rgba(255, 255, 255, 0.08)" />
      <circle cx="16" cy="14" r="3" fill="#67C84A" />
      <text x="26" y="17" fill="#94a3b8" fontSize="8">
        Learner State Engine: <tspan fill="#ffffff" fontWeight="600">Dynamic prerequisite logic active</tspan> &bull; Auto-cert dispatch enabled
      </text>
    </g>
  </svg>
);

/* =========================================================================
   BLOCK 03 SVG: Assessments & Learner Engagement Illustration
========================================================================= */
const AssessmentsIllustration: React.FC = () => (
  <svg viewBox="0 0 460 300" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }}>
    <defs>
      <linearGradient id="asCanvas" x1="0" y1="0" x2="460" y2="300" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00102e" />
        <stop offset="100%" stopColor="#000818" />
      </linearGradient>
    </defs>

    <rect width="460" height="300" rx="14" fill="url(#asCanvas)" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="1" />

    {/* Exam Header */}
    <g transform="translate(20, 18)">
      <rect width="420" height="36" rx="8" fill="rgba(0, 22, 54, 0.85)" stroke="rgba(255, 255, 255, 0.08)" />
      <circle cx="18" cy="18" r="4" fill="#22C55E" />
      <text x="30" y="21" fill="#ffffff" fontSize="10.5" fontWeight="800">Adaptive Compliance Evaluation</text>
      <rect x="290" y="9" width="118" height="18" rx="5" fill="rgba(239, 68, 68, 0.15)" stroke="rgba(239, 68, 68, 0.3)" />
      <text x="349" y="21" fill="#EF4444" fontSize="8" fontWeight="800" textAnchor="middle">PROCTORED &bull; 18:42 REMAINING</text>
    </g>

    {/* Main Question Simulation Box */}
    <g transform="translate(20, 64)">
      <rect width="270" height="170" rx="10" fill="rgba(0, 16, 44, 0.75)" stroke="rgba(0, 210, 212, 0.2)" />
      <text x="14" y="22" fill="#00D2D4" fontSize="8" fontWeight="800">QUESTION 14 OF 20</text>
      <text x="14" y="42" fill="#ffffff" fontSize="10" fontWeight="700">Which authentication protocol enforces</text>
      <text x="14" y="56" fill="#ffffff" fontSize="10" fontWeight="700">strict mutual zero-trust validation?</text>

      {/* Answer Choice A */}
      <g transform="translate(14, 72)">
        <rect width="242" height="26" rx="5" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" />
        <circle cx="14" cy="13" r="5" stroke="#94a3b8" strokeWidth="1" fill="none" />
        <text x="28" y="16" fill="#cbd5e1" fontSize="8.5">SAML 2.0 Web Browser SSO profile</text>
      </g>

      {/* Answer Choice B (Selected & Verified) */}
      <g transform="translate(14, 104)">
        <rect width="242" height="26" rx="5" fill="rgba(103, 200, 74, 0.15)" stroke="#67C84A" strokeWidth="1.2" />
        <circle cx="14" cy="13" r="5" fill="#67C84A" />
        <text x="28" y="16" fill="#ffffff" fontSize="8.5" fontWeight="700">Mutual TLS with PKI certificate chain</text>
        <text x="230" y="16" textAnchor="end" fill="#67C84A" fontSize="7.5" fontWeight="800">CORRECT</text>
      </g>

      {/* Anti-Cheat Verification Tag */}
      <g transform="translate(14, 140)">
        <text x="0" y="16" fill="#94a3b8" fontSize="8">Anti-cheat: Randomized question pool &bull; No retake leak</text>
      </g>
    </g>

    {/* Right Score Gauge & Credential */}
    <g transform="translate(304, 64)">
      {/* Score Dial Card */}
      <rect width="136" height="170" rx="10" fill="rgba(0, 16, 44, 0.75)" stroke="rgba(103, 200, 74, 0.25)" />

      {/* Radial Meter */}
      <circle cx="68" cy="55" r="32" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="5" fill="none" />
      <circle cx="68" cy="55" r="32" stroke="#67C84A" strokeWidth="5" strokeDasharray="201" strokeDashoffset="26" strokeLinecap="round" fill="none" transform="rotate(-90 68 55)" />
      <text x="68" y="54" fill="#ffffff" fontSize="14" fontWeight="800" textAnchor="middle">94%</text>
      <text x="68" y="68" fill="#67C84A" fontSize="7" fontWeight="700" textAnchor="middle">PASS THRESHOLD</text>

      {/* Certificate Box */}
      <rect x="12" y="104" width="112" height="52" rx="6" fill="rgba(0, 210, 212, 0.1)" stroke="rgba(0, 210, 212, 0.3)" />
      <text x="68" y="122" fill="#00D2D4" fontSize="7.5" fontWeight="800" textAnchor="middle">TAMPER-PROOF VERIFIED</text>
      <text x="68" y="136" fill="#ffffff" fontSize="7" textAnchor="middle">Cryptographic Cert Issued</text>
      <text x="68" y="148" fill="#94a3b8" fontSize="6.5" textAnchor="middle">SHA-256 Validated</text>
    </g>

    {/* Bottom Status */}
    <g transform="translate(20, 248)">
      <rect width="420" height="36" rx="8" fill="rgba(0, 18, 44, 0.7)" stroke="rgba(255, 255, 255, 0.08)" />
      <circle cx="18" cy="18" r="3" fill="#67C84A" />
      <text x="28" y="21" fill="#cbd5e1" fontSize="8.5">
        Evaluation Security: <tspan fill="#67C84A" fontWeight="700">Tamper-proof verification</tspan> &bull; Instant PDF &amp; badge dispatch
      </text>
    </g>
  </svg>
);

/* =========================================================================
   BLOCK 04 SVG: Learning Analytics & Integrations Illustration
========================================================================= */
const AnalyticsIllustration: React.FC = () => (
  <svg viewBox="0 0 460 300" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }}>
    <defs>
      <linearGradient id="anCanvas" x1="0" y1="0" x2="460" y2="300" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00102e" />
        <stop offset="100%" stopColor="#000818" />
      </linearGradient>
      <linearGradient id="anStreamGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#3E8F2A" />
        <stop offset="50%" stopColor="#00D2D4" />
        <stop offset="100%" stopColor="#67C84A" />
      </linearGradient>
    </defs>

    <rect width="460" height="300" rx="14" fill="url(#anCanvas)" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="1" />

    {/* Header */}
    <g transform="translate(20, 18)">
      <rect width="420" height="26" rx="6" fill="rgba(0, 20, 50, 0.85)" stroke="rgba(255, 255, 255, 0.08)" />
      <circle cx="16" cy="13" r="3.5" fill="#22C55E" />
      <text x="28" y="16" fill="#00D2D4" fontSize="8.5" fontWeight="800">REAL-TIME LRS TELEMETRY &bull; xAPI STREAMING BUS</text>
      <text x="406" y="16" textAnchor="end" fill="#67C84A" fontSize="8" fontWeight="700">28ms LATENCY</text>
    </g>

    {/* Left Ingestion Feed */}
    <g transform="translate(20, 56)">
      <rect width="210" height="175" rx="10" fill="rgba(0, 16, 44, 0.75)" stroke="rgba(0, 210, 212, 0.2)" />
      <text x="12" y="20" fill="#94a3b8" fontSize="8" fontWeight="800" letterSpacing="0.04em">INCOMING xAPI STATEMENTS</text>

      {/* Row 1 */}
      <g transform="translate(10, 30)">
        <rect width="190" height="26" rx="5" fill="rgba(255, 255, 255, 0.04)" />
        <circle cx="8" cy="13" r="2.5" fill="#67C84A" />
        <text x="16" y="16" fill="#cbd5e1" fontSize="7.5" fontFamily="monospace">learner.attempted(Quiz_03)</text>
        <text x="180" y="16" textAnchor="end" fill="#67C84A" fontSize="7" fontWeight="700">OK</text>
      </g>

      {/* Row 2 */}
      <g transform="translate(10, 62)">
        <rect width="190" height="26" rx="5" fill="rgba(255, 255, 255, 0.04)" />
        <circle cx="8" cy="13" r="2.5" fill="#00D2D4" />
        <text x="16" y="16" fill="#cbd5e1" fontSize="7.5" fontFamily="monospace">learner.passed(Module_04)</text>
        <text x="180" y="16" textAnchor="end" fill="#00D2D4" fontSize="7" fontWeight="700">SYNC</text>
      </g>

      {/* Row 3 */}
      <g transform="translate(10, 94)">
        <rect width="190" height="26" rx="5" fill="rgba(255, 255, 255, 0.04)" />
        <circle cx="8" cy="13" r="2.5" fill="#38BDF8" />
        <text x="16" y="16" fill="#cbd5e1" fontSize="7.5" fontFamily="monospace">cert.issued(Security_L3)</text>
        <text x="180" y="16" textAnchor="end" fill="#38BDF8" fontSize="7" fontWeight="700">LRS</text>
      </g>

      {/* Row 4 */}
      <g transform="translate(10, 126)">
        <rect width="190" height="26" rx="5" fill="rgba(255, 255, 255, 0.04)" />
        <circle cx="8" cy="13" r="2.5" fill="#22C55E" />
        <text x="16" y="16" fill="#cbd5e1" fontSize="7.5" fontFamily="monospace">hr.synced(Employee_DB)</text>
        <text x="180" y="16" textAnchor="end" fill="#22C55E" fontSize="7" fontWeight="700">DONE</text>
      </g>

      <text x="12" y="166" fill="#67C84A" fontSize="7.5" fontWeight="700">&bull; Ingest throughput: 1,420 stmts/sec</text>
    </g>

    {/* Right Connected Ecosystem Sync Nodes */}
    <g transform="translate(242, 56)">
      <rect width="198" height="175" rx="10" fill="rgba(0, 16, 44, 0.75)" stroke="rgba(103, 200, 74, 0.25)" />
      <text x="14" y="20" fill="#67C84A" fontSize="8" fontWeight="800" letterSpacing="0.04em">ENTERPRISE CONNECTORS</text>

      {/* Node A: Central LRS */}
      <g transform="translate(12, 30)">
        <rect width="174" height="38" rx="6" fill="rgba(0, 210, 212, 0.12)" stroke="#00D2D4" strokeWidth="0.8" />
        <circle cx="16" cy="19" r="7" fill="#00D2D4" opacity="0.3" />
        <text x="30" y="18" fill="#ffffff" fontSize="9" fontWeight="700">Learning Record Store (LRS)</text>
        <text x="30" y="30" fill="#00D2D4" fontSize="7.5">PostgreSQL &bull; Multi-Tenant Bus</text>
      </g>

      {/* Connecting Arrow */}
      <path d="M99 68 L99 80" stroke="#00D2D4" strokeWidth="1.5" />

      {/* Node B: HR Systems Sync */}
      <g transform="translate(12, 80)">
        <rect width="174" height="38" rx="6" fill="rgba(103, 200, 74, 0.12)" stroke="#67C84A" strokeWidth="0.8" />
        <circle cx="16" cy="19" r="7" fill="#67C84A" opacity="0.3" />
        <text x="30" y="18" fill="#ffffff" fontSize="9" fontWeight="700">HR Systems &amp; LMS Sync</text>
        <text x="30" y="30" fill="#67C84A" fontSize="7.5">Workday &bull; SAP &bull; Canvas API</text>
      </g>

      {/* Connecting Arrow */}
      <path d="M99 118 L99 130" stroke="#67C84A" strokeWidth="1.5" />

      {/* Node C: BI & Analytics */}
      <g transform="translate(12, 130)">
        <rect width="174" height="34" rx="6" fill="rgba(56, 189, 248, 0.12)" stroke="#38BDF8" strokeWidth="0.8" />
        <text x="12" y="16" fill="#ffffff" fontSize="9" fontWeight="700">Executive BI &amp; Compliance</text>
        <text x="12" y="27" fill="#38BDF8" fontSize="7.5">Real-time completion dashboards</text>
      </g>
    </g>

    {/* Bottom Status */}
    <g transform="translate(20, 246)">
      <rect width="420" height="36" rx="8" fill="rgba(0, 18, 44, 0.7)" stroke="rgba(255, 255, 255, 0.08)" />
      <circle cx="18" cy="18" r="3" fill="#67C84A" />
      <text x="28" y="21" fill="#cbd5e1" fontSize="8.5">
        Ecosystem Sync: <tspan fill="#67C84A" fontWeight="700">Automated HR systems sync</tspan> &bull; Zero data loss architecture
      </text>
    </g>
  </svg>
);

export const LearningTechSolutions: React.FC<LearningTechSolutionsProps> = ({ onStartProject }) => {
  const [activeBlock, setActiveBlock] = useState<number>(0);

  const blocks = [
    {
      step: '01',
      title: 'Digital learning portals',
      subtitle: 'Experience & delivery layer',
      tagline: 'Learner engagement, white-label portals & device accessibility',
      description: 'Build modern, branded web and mobile learning experiences that engage learners with intuitive navigation, single sign-on, and seamless accessibility across devices.',
      deliverables: [
        'Custom white-label LMS frontends & student portals',
        'WCAG, ADA, and 508 compliance accessible interfaces',
        'Single sign-on (SSO) with enterprise identity providers'
      ],
      standardsBadge: 'SCORM 1.2/2004 & cmi5 certified',
      graphic: <PortalsIllustration />
    },
    {
      step: '02',
      title: 'Personalized learning journeys',
      subtitle: 'Adaptive engine layer',
      tagline: 'Dynamic skill trees, diagnostic benchmarks & adaptive pathways',
      description: 'Deliver adaptive learning tracks tailored to individual job roles, competency gaps, and assessment benchmarks with dynamic prerequisites and automated recertifications.',
      deliverables: [
        'Rule-based & AI-driven adaptive learning pathways',
        'Branching scenario logic & skill milestones',
        'Automated recertification schedules & expiry alerts'
      ],
      standardsBadge: 'Dynamic prerequisite logic',
      graphic: <AdaptiveIllustration />
    },
    {
      step: '03',
      title: 'Assessments and learner engagement',
      subtitle: 'Evaluation & validation layer',
      tagline: 'Proctored evaluations, anti-cheat question banks & verifiable credentials',
      description: 'Engineered testing engines supporting formative quizzes, randomized question banks, interactive simulations, and proctored compliance evaluations with instant certification.',
      deliverables: [
        'Rich question banks with anti-cheating randomization',
        'Instant scoring, diagnostic feedback & remediation',
        'Automated verifiable PDF certificates with secure URLs'
      ],
      standardsBadge: 'Tamper-proof verification',
      graphic: <AssessmentsIllustration />
    },
    {
      step: '04',
      title: 'Learning analytics and integrations',
      subtitle: 'Telemetry & enterprise ecosystem',
      tagline: 'Real-time LRS telemetry, xAPI ingestion & HR systems synchronization',
      description: 'Capture every learner micro-interaction through xAPI (Experience API) and cmi5 pipelines to generate actionable skill-gap reports and populate enterprise HR systems automatically.',
      deliverables: [
        'Learning Record Store (LRS) setup and ingest pipelines',
        'Automated HR systems & enterprise database sync',
        'Real-time completion, retention, and ROI telemetry'
      ],
      standardsBadge: 'Automated HR systems sync',
      graphic: <AnalyticsIllustration />
    }
  ];

  const currentBlock = blocks[activeBlock];

  return (
    <section
      id="section-capabilities"
      style={{
        backgroundColor: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative',
        borderTop: '1px solid #e2e8f0',
        borderBottom: '1px solid #e2e8f0',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      <style>{`
        /* Stage Selector Navigation Tabs */
        .lb-tabs-container {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0.85rem;
          margin-bottom: 2rem;
        }
        @media (max-width: 900px) {
          .lb-tabs-container {
            grid-template-columns: repeat(2, 1fr);
            gap: 0.75rem;
          }
        }
        @media (max-width: 520px) {
          .lb-tabs-container {
            grid-template-columns: 1fr;
            gap: 0.5rem;
          }
        }
        .lb-tab-button {
          background-color: #f8fafc;
          border: 1.5px solid #e2e8f0;
          border-radius: 12px;
          padding: 0.9rem 1rem;
          text-align: left;
          cursor: pointer;
          transition: all 0.22s ease;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .lb-tab-button:hover {
          background-color: #ffffff;
          border-color: #3E8F2A;
          box-shadow: 0 4px 14px rgba(62, 143, 42, 0.1);
        }
        .lb-tab-button.is-active {
          background-color: #ffffff;
          border-color: #3E8F2A;
          box-shadow: 0 6px 18px rgba(62, 143, 42, 0.15);
        }
        .lb-tab-badge {
          font-size: 0.75rem;
          font-weight: 800;
          font-family: monospace;
          padding: 0.25rem 0.55rem;
          border-radius: 6px;
          background-color: #e2e8f0;
          color: #475569;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }
        .lb-tab-button.is-active .lb-tab-badge {
          background-color: #3E8F2A;
          color: #ffffff;
        }
        .lb-tab-title {
          font-size: 0.88rem;
          font-weight: 700;
          color: #0f172a;
          margin: 0;
          line-height: 1.3;
          font-family: var(--font-heading, "Inter", sans-serif);
        }
        .lb-tab-button.is-active .lb-tab-title {
          color: #001738;
        }

        /* 2-Column Inspector Showcase Card */
        .lb-showcase-card {
          background: linear-gradient(135deg, #00102b 0%, #001940 100%);
          border: 1.5px solid rgba(0, 210, 212, 0.35);
          border-radius: 20px;
          padding: clamp(1.75rem, 3.5vw, 2.75rem);
          color: #ffffff;
          box-shadow: 0 20px 50px rgba(0, 12, 34, 0.35);
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.15fr);
          gap: clamp(2rem, 3.5vw, 3rem);
          align-items: center;
        }
        @media (max-width: 960px) {
          .lb-showcase-card {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>

      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 clamp(1rem, 3vw, 1.5rem)',
          boxSizing: 'border-box'
        }}
      >
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Cpu size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>MODULAR EDTECH ARCHITECTURE</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              color: '#001738',
              letterSpacing: '-0.025em',
              fontFamily: 'var(--font-heading, "Inter", sans-serif)',
              margin: '0 0 1rem 0'
            }}
          >
            The building blocks of digital learning
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: '#475569',
              maxWidth: '820px',
              margin: '0 auto'
            }}
          >
            HexaLearn combines instructional engineering with robust software development to build connected learning technology ecosystems that increase completion rates and simplify compliance.
          </p>
        </div>

        {/* Interactive Block Navigation Tabs */}
        <div className="lb-tabs-container">
          {blocks.map((blk, idx) => {
            const isActive = activeBlock === idx;
            return (
              <button
                key={idx}
                type="button"
                className={`lb-tab-button ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveBlock(idx)}
                aria-pressed={isActive}
              >
                <span className="lb-tab-badge">0{idx + 1}</span>
                <span className="lb-tab-title">{blk.title}</span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Showcase Box (Content on Left, Relevant SVG on Right) */}
        <div className="lb-showcase-card" style={{ marginBottom: '3rem' }}>
          {/* Left Column: Narrative Details & Deliverable Bullets */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem' }}>
              <span
                style={{
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  padding: '0.2rem 0.6rem',
                  borderRadius: '6px',
                  backgroundColor: '#3E8F2A',
                  color: '#ffffff',
                  fontFamily: 'monospace'
                }}
              >
                BLOCK {currentBlock.step}
              </span>
              <span
                style={{
                  fontSize: '0.82rem',
                  color: '#00D2D4',
                  fontWeight: 700,
                  letterSpacing: '0.04em'
                }}
              >
                {currentBlock.subtitle.toUpperCase()}
              </span>
            </div>

            <h3
              style={{
                fontSize: 'clamp(1.4rem, 2.2vw, 1.75rem)',
                fontWeight: 800,
                color: '#ffffff',
                margin: '0 0 0.85rem 0',
                fontFamily: 'var(--font-heading, "Inter", sans-serif)'
              }}
            >
              {currentBlock.title}
            </h3>

            <p style={{ fontSize: '0.94rem', color: '#cbd5e1', lineHeight: 1.65, margin: '0 0 1.25rem 0' }}>
              {currentBlock.description}
            </p>

            {/* Key Deliverables Bullet Points */}
            <div style={{ marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {currentBlock.deliverables.map((item, dIdx) => (
                <div
                  key={dIdx}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.65rem',
                    fontSize: '0.88rem',
                    color: '#e2e8f0',
                    lineHeight: 1.5
                  }}
                >
                  <span style={{ color: '#22C55E', fontWeight: 800, flexShrink: 0, marginTop: '1px' }}>✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Standards & Logic Chip (Replacing Star Symbol with ShieldCheck) */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.4rem 0.85rem',
                borderRadius: '8px',
                backgroundColor: 'rgba(0, 210, 212, 0.12)',
                border: '1px solid rgba(0, 210, 212, 0.35)'
              }}
            >
              <ShieldCheck size={14} color="#00D2D4" style={{ flexShrink: 0 }} />
              <span style={{ color: '#38BDF8', fontSize: '0.82rem', fontWeight: 700 }}>
                {currentBlock.standardsBadge}
              </span>
            </div>
          </div>

          {/* Right Column: Relevant Section-Specific SVG Illustration */}
          <div style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {currentBlock.graphic}
          </div>
        </div>

        {/* Section Action CTA Button */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={onStartProject}
            style={{
              fontSize: '15.2px',
              fontWeight: 700,
              borderRadius: '9999px',
              padding: '0.9rem 2.25rem',
              backgroundColor: '#3E8F2A',
              color: '#ffffff',
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              boxShadow: '0 4px 16px rgba(62, 143, 42, 0.35)',
              transition: 'background-color 0.2s ease, box-shadow 0.2s ease',
              fontFamily: 'var(--font-heading, "Inter", sans-serif)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#347823';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(62, 143, 42, 0.45)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#3E8F2A';
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(62, 143, 42, 0.35)';
            }}
          >
            <span>Discuss your learning solution</span>
            <ArrowRight size={18} color="#ffffff" strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </section>
  );
};
