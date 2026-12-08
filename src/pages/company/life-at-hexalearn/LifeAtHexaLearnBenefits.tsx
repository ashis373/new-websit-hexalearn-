import React, { useState, useEffect } from 'react';
import { getAppUrl } from '../../../services/urlHelper';
import {
  Heart,
  Calendar,
  BookOpen,
  DollarSign,
  CheckCircle2,
  Smile,
  Laptop,
  Award,
  Plane,
  ArrowUpRight,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';

const benefits = [
  {
    id: 'health',
    number: '01',
    tabLabel: 'Health & medical',
    icon: Heart,
    badge: 'HEALTH & WELL-BEING',
    title: 'Your well-being matters.',
    lead: 'Creating a workplace that values health, security and peace of mind.',
    description:
      'At HexaLearn, we believe employee well-being goes beyond the workplace. We support our team through applicable ESIC benefits, a healthy work environment and a culture that encourages physical and mental well-being.',
    accent: '#3E8F2A',
    image: '/images/life%20at%20hexalearn/healthcare.jpg',
    pillText: '',
    items: [
      'ESIC benefits as per eligibility',
      'Support for employee health and medical needs',
      'A healthy, comfortable and supportive workplace',
      'Awareness of physical and mental well-being',
    ],
  },
  {
    id: 'flexibility',
    number: '02',
    tabLabel: 'Time off & balance',
    icon: Calendar,
    badge: 'TIME OFF & FLEXIBILITY',
    title: 'Time to recharge. Space to thrive.',
    lead: 'We value your time, both inside and outside the workplace.',
    description:
      'At HexaLearn, we understand the importance of personal time, family commitments and flexibility. Our leave provisions are designed to support employees through everyday needs, health-related situations and important family milestones.',
    accent: '#00AEB8',
    image: '/images/life%20at%20hexalearn/timeoff.jpg',
    pillText: '',
    items: [
      'Casual and sick leave',
      'Maternity and paternity leave',
      'Government holidays',
      'Time off for personal and family commitments',
    ],
  },
  {
    id: 'learning',
    number: '03',
    tabLabel: 'Mastery & learning',
    icon: BookOpen,
    badge: 'LEARNING & SKILL DEVELOPMENT',
    title: 'Keep growing. Keep exploring.',
    lead: 'Opportunities to learn, build new skills and stay ahead.',
    description:
      'At HexaLearn, we encourage continuous learning through hands-on project experiences, knowledge sharing and opportunities to explore emerging technologies. We believe every new skill and experience contributes to personal and professional growth.',
    accent: '#2463A5',
    image: '/images/life%20at%20hexalearn/learning.jpg',
    pillText: '',
    items: [
      'Access to online learning resources',
      'Knowledge sharing and peer learning',
      'Exposure to emerging tools and technologies',
      'Mentorship and career guidance from experienced colleagues and leaders',
    ],
  },
  {
    id: 'financial',
    number: '04',
    tabLabel: 'Compensation & rewards',
    icon: DollarSign,
    badge: 'COMPENSATION & RECOGNITION',
    title: 'Your contribution deserves recognition.',
    lead: 'Fair compensation, meaningful recognition and opportunities to grow.',
    description:
      'At HexaLearn, we value the contributions our people make. We believe in fair compensation, recognising individual efforts and providing benefits that support employees throughout their professional journey.',
    accent: '#C28B20',
    image: '/images/life%20at%20hexalearn/COMPENSATION.jpg',
    pillText: '',
    items: [
      'Competitive salary packages',
      'Performance-based rewards and recognition',
      'Provident Fund (PF) benefits',
      'Employee referral opportunities and rewards',
    ],
  },
];

const perks = [
  {
    icon: Laptop,
    text: 'Work with the technology that works best for you',
  },
  {
    icon: Plane,
    text: 'Shared experiences beyond everyday work',
  },
  {
    icon: Award,
    text: 'Recognition for project milestones and accomplishments',
  },
];

/* -------------------------------------------------------------
   BESPOKE SVG ILLUSTRATIONS FOR EACH BENEFIT
------------------------------------------------------------- */

const HealthIllustration: React.FC = () => (
  <svg
    viewBox="0 0 460 340"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="hl-svg-art"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="hlHealthBg" x1="0" y1="0" x2="460" y2="340" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f4faf2" />
        <stop offset="1" stopColor="#e7f6e4" />
      </linearGradient>
      <linearGradient id="hlShieldGrad" x1="160" y1="70" x2="300" y2="250" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4bb632" />
        <stop offset="1" stopColor="#2e7d1e" />
      </linearGradient>
      <filter id="hlHealthShadow" x="120" y="50" width="220" height="230" filterUnits="userSpaceOnUse">
        <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#3E8F2A" floodOpacity="0.22" />
      </filter>
      <filter id="hlCardGlow" x="0" y="0" width="200" height="100" filterUnits="userSpaceOnUse">
        <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#001238" floodOpacity="0.08" />
      </filter>
    </defs>
    <rect width="460" height="340" rx="20" fill="url(#hlHealthBg)" />
    <g opacity="0.32" stroke="#3E8F2A" strokeWidth="0.75" strokeDasharray="3 6">
      <line x1="40" y1="0" x2="40" y2="340" />
      <line x1="120" y1="0" x2="120" y2="340" />
      <line x1="230" y1="0" x2="230" y2="340" />
      <line x1="340" y1="0" x2="340" y2="340" />
      <line x1="420" y1="0" x2="420" y2="340" />
      <line x1="0" y1="80" x2="460" y2="80" />
      <line x1="0" y1="170" x2="460" y2="170" />
      <line x1="0" y1="260" x2="460" y2="260" />
    </g>
    <circle cx="230" cy="165" r="110" stroke="#3E8F2A" strokeWidth="1" strokeOpacity="0.18" />
    <circle cx="230" cy="165" r="85" stroke="#3E8F2A" strokeWidth="1.2" strokeOpacity="0.25" strokeDasharray="4 6" />
    <g filter="url(#hlHealthShadow)">
      <path
        d="M230 75C268 75 295 90 295 125C295 180 230 225 230 225C230 225 165 180 165 125C165 90 192 75 230 75Z"
        fill="url(#hlShieldGrad)"
      />
      <path
        d="M230 83C262 83 285 96 285 127C285 174 230 213 230 213C230 213 175 174 175 127C175 96 198 83 230 83Z"
        stroke="#ffffff"
        strokeOpacity="0.3"
        strokeWidth="1.5"
      />
      <rect x="223" y="112" width="14" height="42" rx="3" fill="#ffffff" />
      <rect x="209" y="126" width="42" height="14" rx="3" fill="#ffffff" />
      <path
        d="M198 133H214L221 118L229 146L237 124L243 133H262"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <g className="hl-float-item-1" transform="translate(275, 45)">
      <rect width="155" height="52" rx="12" fill="#ffffff" stroke="rgba(62,143,42,0.2)" strokeWidth="1" filter="url(#hlCardGlow)" />
      <circle cx="26" cy="26" r="14" fill="#eaf6e7" />
      <path d="M22 26L25 29L31 23" stroke="#3E8F2A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="48" y="23" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="800" fill="#001238">Family Coverage</text>
      <text x="48" y="37" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600" fill="#64748b">100% In-Patient</text>
    </g>
    <g className="hl-float-item-2" transform="translate(30, 215)">
      <rect width="165" height="54" rx="12" fill="#ffffff" stroke="rgba(62,143,42,0.2)" strokeWidth="1" filter="url(#hlCardGlow)" />
      <circle cx="26" cy="27" r="14" fill="#eaf6e7" />
      <path d="M21 27C21 24.2 23.2 22 26 22C28.8 22 31 24.2 31 27C31 29.8 28.8 32 26 32" stroke="#3E8F2A" strokeWidth="2" strokeLinecap="round" />
      <text x="48" y="24" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="800" fill="#001238">Mental Wellness</text>
      <text x="48" y="38" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600" fill="#64748b">Zero-Cost Therapy</text>
    </g>
    <g className="hl-float-item-3" transform="translate(285, 230)">
      <rect width="145" height="50" rx="12" fill="#ffffff" stroke="rgba(62,143,42,0.2)" strokeWidth="1" filter="url(#hlCardGlow)" />
      <circle cx="24" cy="25" r="13" fill="#eaf6e7" />
      <circle cx="24" cy="25" r="6" fill="#3E8F2A" />
      <text x="45" y="22" fontFamily="Inter, sans-serif" fontSize="10.5" fontWeight="800" fill="#001238">Annual Checkup</text>
      <text x="45" y="36" fontFamily="Inter, sans-serif" fontSize="9" fontWeight="600" fill="#64748b">Executive Screenings</text>
    </g>
    <circle cx="120" cy="90" r="4" fill="#67C84A" opacity="0.7" />
    <circle cx="360" cy="180" r="5" fill="#3E8F2A" opacity="0.6" />
    <circle cx="100" cy="160" r="3" fill="#00d2d4" opacity="0.8" />
  </svg>
);

const FlexibilityIllustration: React.FC = () => (
  <svg
    viewBox="0 0 460 340"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="hl-svg-art"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="hlFlexBg" x1="0" y1="0" x2="460" y2="340" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f2fafc" />
        <stop offset="1" stopColor="#e3f4f8" />
      </linearGradient>
      <linearGradient id="hlCalGrad" x1="160" y1="65" x2="300" y2="245" gradientUnits="userSpaceOnUse">
        <stop stopColor="#00b9c4" />
        <stop offset="1" stopColor="#007f87" />
      </linearGradient>
      <filter id="hlFlexShadow" x="120" y="55" width="220" height="230" filterUnits="userSpaceOnUse">
        <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#00AEB8" floodOpacity="0.22" />
      </filter>
      <filter id="hlCardGlowFlex" x="0" y="0" width="200" height="100" filterUnits="userSpaceOnUse">
        <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#001238" floodOpacity="0.08" />
      </filter>
    </defs>
    <rect width="460" height="340" rx="20" fill="url(#hlFlexBg)" />
    <g opacity="0.32" stroke="#00AEB8" strokeWidth="0.75" strokeDasharray="3 6">
      <line x1="40" y1="0" x2="40" y2="340" />
      <line x1="140" y1="0" x2="140" y2="340" />
      <line x1="230" y1="0" x2="230" y2="340" />
      <line x1="320" y1="0" x2="320" y2="340" />
      <line x1="420" y1="0" x2="420" y2="340" />
      <line x1="0" y1="90" x2="460" y2="90" />
      <line x1="0" y1="180" x2="460" y2="180" />
      <line x1="0" y1="270" x2="460" y2="270" />
    </g>
    <circle cx="230" cy="165" r="105" stroke="#00AEB8" strokeWidth="1" strokeOpacity="0.2" />
    <circle cx="230" cy="165" r="80" stroke="#00AEB8" strokeWidth="1.2" strokeOpacity="0.28" strokeDasharray="5 5" />
    <g filter="url(#hlFlexShadow)">
      <rect x="165" y="75" width="130" height="145" rx="16" fill="#ffffff" stroke="#e0f2f5" strokeWidth="1.5" />
      <path d="M165 91C165 82.1634 172.163 75 181 75H279C287.837 75 295 82.1634 295 91V105H165V91Z" fill="url(#hlCalGrad)" />
      <rect x="185" y="68" width="8" height="14" rx="4" fill="#006369" />
      <rect x="267" y="68" width="8" height="14" rx="4" fill="#006369" />
      <text x="230" y="94" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="800" fill="#ffffff" textAnchor="middle" letterSpacing="0.08em">FLEX SCHEDULE</text>
      <g fill="#94a3b8" fontSize="8" fontWeight="600" textAnchor="middle">
        <circle cx="188" cy="125" r="7" fill="#f0f8fa" />
        <text x="188" y="128" fill="#475569">M</text>
        <circle cx="209" cy="125" r="7" fill="#f0f8fa" />
        <text x="209" y="128" fill="#475569">T</text>
        <circle cx="230" cy="125" r="8" fill="#00AEB8" />
        <text x="230" y="128" fill="#ffffff" fontWeight="800">W</text>
        <circle cx="251" cy="125" r="7" fill="#f0f8fa" />
        <text x="251" y="128" fill="#475569">T</text>
        <circle cx="272" cy="125" r="8" fill="#00AEB8" />
        <text x="272" y="128" fill="#ffffff" fontWeight="800">F</text>
        <rect x="180" y="148" width="100" height="22" rx="11" fill="#e7f8fa" />
        <text x="205" y="162" fill="#007f87" fontSize="8.5" fontWeight="800">HYBRID</text>
        <rect x="235" y="150" width="42" height="18" rx="9" fill="#00AEB8" />
        <text x="256" y="162" fill="#ffffff" fontSize="8" fontWeight="800">ACTIVE</text>
        <rect x="180" y="184" width="100" height="7" rx="3.5" fill="#e2edf0" />
        <rect x="180" y="184" width="82" height="7" rx="3.5" fill="#00AEB8" />
        <text x="230" y="206" fill="#64748b" fontSize="8" fontWeight="700">Rest & Recharge: 100%</text>
      </g>
    </g>
    <g className="hl-float-item-1" transform="translate(30, 45)">
      <rect width="150" height="52" rx="12" fill="#ffffff" stroke="rgba(0,174,184,0.22)" strokeWidth="1" filter="url(#hlCardGlowFlex)" />
      <circle cx="26" cy="26" r="14" fill="#e7f8fa" />
      <path d="M21 29V23H31V29" stroke="#00AEB8" strokeWidth="2" strokeLinecap="round" />
      <text x="48" y="23" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="800" fill="#001238">Hybrid Rhythm</text>
      <text x="48" y="37" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600" fill="#64748b">Remote & Pod Flex</text>
    </g>
    <g className="hl-float-item-2" transform="translate(35, 215)">
      <rect width="165" height="54" rx="12" fill="#ffffff" stroke="rgba(0,174,184,0.22)" strokeWidth="1" filter="url(#hlCardGlowFlex)" />
      <circle cx="26" cy="27" r="14" fill="#e7f8fa" />
      <path d="M26 21C23 21 21 23 21 26C21 30 26 33 26 33C26 33 31 30 31 26C31 23 29 21 26 21Z" fill="#00AEB8" />
      <text x="48" y="24" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="800" fill="#001238">Parental Leave</text>
      <text x="48" y="38" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600" fill="#64748b">Mothers & Fathers</text>
    </g>
    <g className="hl-float-item-3" transform="translate(285, 225)">
      <rect width="145" height="50" rx="12" fill="#ffffff" stroke="rgba(0,174,184,0.22)" strokeWidth="1" filter="url(#hlCardGlowFlex)" />
      <circle cx="24" cy="25" r="13" fill="#e7f8fa" />
      <path d="M24 17V25L29 28" stroke="#00AEB8" strokeWidth="2" strokeLinecap="round" />
      <text x="45" y="22" fontFamily="Inter, sans-serif" fontSize="10.5" fontWeight="800" fill="#001238">Generous PTO</text>
      <text x="45" y="36" fontFamily="Inter, sans-serif" fontSize="9" fontWeight="600" fill="#64748b">Protected Rest Days</text>
    </g>
    <circle cx="365" cy="115" r="4" fill="#00AEB8" opacity="0.8" />
    <circle cx="105" cy="155" r="5" fill="#3E8F2A" opacity="0.6" />
  </svg>
);

const LearningIllustration: React.FC = () => (
  <svg
    viewBox="0 0 460 340"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="hl-svg-art"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="hlLearnBg" x1="0" y1="0" x2="460" y2="340" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f3f7fd" />
        <stop offset="1" stopColor="#e4edf8" />
      </linearGradient>
      <linearGradient id="hlBookGrad" x1="160" y1="80" x2="300" y2="240" gradientUnits="userSpaceOnUse">
        <stop stopColor="#2b75c4" />
        <stop offset="1" stopColor="#174982" />
      </linearGradient>
      <filter id="hlLearnShadow" x="120" y="55" width="220" height="230" filterUnits="userSpaceOnUse">
        <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#2463A5" floodOpacity="0.22" />
      </filter>
      <filter id="hlCardGlowLearn" x="0" y="0" width="200" height="100" filterUnits="userSpaceOnUse">
        <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#001238" floodOpacity="0.08" />
      </filter>
    </defs>
    <rect width="460" height="340" rx="20" fill="url(#hlLearnBg)" />
    <g opacity="0.32" stroke="#2463A5" strokeWidth="0.75" strokeDasharray="3 6">
      <line x1="50" y1="0" x2="50" y2="340" />
      <line x1="140" y1="0" x2="140" y2="340" />
      <line x1="230" y1="0" x2="230" y2="340" />
      <line x1="320" y1="0" x2="320" y2="340" />
      <line x1="410" y1="0" x2="410" y2="340" />
      <line x1="0" y1="85" x2="460" y2="85" />
      <line x1="0" y1="170" x2="460" y2="170" />
      <line x1="0" y1="255" x2="460" y2="255" />
    </g>
    <circle cx="230" cy="165" r="105" stroke="#2463A5" strokeWidth="1" strokeOpacity="0.18" />
    <circle cx="230" cy="165" r="82" stroke="#2463A5" strokeWidth="1.2" strokeOpacity="0.25" strokeDasharray="4 6" />
    <g filter="url(#hlLearnShadow)">
      <rect x="165" y="75" width="130" height="150" rx="16" fill="#ffffff" stroke="#dbe7f4" strokeWidth="1.5" />
      <path d="M165 91C165 82.1634 172.163 75 181 75H279C287.837 75 295 82.1634 295 91V108H165V91Z" fill="url(#hlBookGrad)" />
      <text x="230" y="96" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="800" fill="#ffffff" textAnchor="middle" letterSpacing="0.08em">CERTIFICATION</text>
      <circle cx="230" cy="138" r="20" fill="#f0f6fc" stroke="#2463A5" strokeWidth="2" />
      <path d="M220 138L227 145L240 132" stroke="#2463A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M222 154L216 172L226 167L234 172L228 154" fill="#2463A5" opacity="0.85" />
      <rect x="178" y="184" width="30" height="16" rx="4" fill="#e8f2fc" />
      <text x="193" y="195" fontFamily="Inter, sans-serif" fontSize="7.5" fontWeight="800" fill="#2463A5" textAnchor="middle">AWS</text>
      <rect x="214" y="184" width="32" height="16" rx="4" fill="#e8f2fc" />
      <text x="230" y="195" fontFamily="Inter, sans-serif" fontSize="7.5" fontWeight="800" fill="#2463A5" textAnchor="middle">SCRUM</text>
      <rect x="252" y="184" width="30" height="16" rx="4" fill="#e8f2fc" />
      <text x="267" y="195" fontFamily="Inter, sans-serif" fontSize="7.5" fontWeight="800" fill="#2463A5" textAnchor="middle">ISO</text>
      <text x="230" y="214" fontFamily="Inter, sans-serif" fontSize="8" fontWeight="700" fill="#64748b" textAnchor="middle">100% Fully Sponsored</text>
    </g>
    <g className="hl-float-item-1" transform="translate(30, 45)">
      <rect width="150" height="52" rx="12" fill="#ffffff" stroke="rgba(36,99,165,0.22)" strokeWidth="1" filter="url(#hlCardGlowLearn)" />
      <circle cx="26" cy="26" r="14" fill="#e8f2fc" />
      <path d="M21 28L25 22L29 28" stroke="#2463A5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="48" y="23" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="800" fill="#001238">Weekly R&D Labs</text>
      <text x="48" y="37" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600" fill="#64748b">Generative AI & Tech</text>
    </g>
    <g className="hl-float-item-2" transform="translate(35, 215)">
      <rect width="165" height="54" rx="12" fill="#ffffff" stroke="rgba(36,99,165,0.22)" strokeWidth="1" filter="url(#hlCardGlowLearn)" />
      <circle cx="26" cy="27" r="14" fill="#e8f2fc" />
      <path d="M21 27C21 24 23.5 22 26 22C28.5 22 31 24 31 27H21Z" fill="#2463A5" />
      <text x="48" y="24" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="800" fill="#001238">Tech Conferences</text>
      <text x="48" y="38" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600" fill="#64748b">Sponsored Passes</text>
    </g>
    <g className="hl-float-item-3" transform="translate(285, 225)">
      <rect width="145" height="50" rx="12" fill="#ffffff" stroke="rgba(36,99,165,0.22)" strokeWidth="1" filter="url(#hlCardGlowLearn)" />
      <circle cx="24" cy="25" r="13" fill="#e8f2fc" />
      <circle cx="24" cy="22" r="4" fill="#2463A5" />
      <path d="M18 30C18 27.5 20.5 26 24 26C27.5 26 30 27.5 30 30" stroke="#2463A5" strokeWidth="1.8" />
      <text x="45" y="22" fontFamily="Inter, sans-serif" fontSize="10.5" fontWeight="800" fill="#001238">1-on-1 Mentorship</text>
      <text x="45" y="36" fontFamily="Inter, sans-serif" fontSize="9" fontWeight="600" fill="#64748b">Practice Directors</text>
    </g>
    <circle cx="365" cy="115" r="4" fill="#2463A5" opacity="0.8" />
    <circle cx="110" cy="155" r="5" fill="#00d2d4" opacity="0.7" />
  </svg>
);

const FinancialIllustration: React.FC = () => (
  <svg
    viewBox="0 0 460 340"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="hl-svg-art"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="hlFinBg" x1="0" y1="0" x2="460" y2="340" gradientUnits="userSpaceOnUse">
        <stop stopColor="#fdfaf3" />
        <stop offset="1" stopColor="#f7efe1" />
      </linearGradient>
      <linearGradient id="hlVaultGrad" x1="160" y1="75" x2="300" y2="245" gradientUnits="userSpaceOnUse">
        <stop stopColor="#d99d26" />
        <stop offset="1" stopColor="#9a6911" />
      </linearGradient>
      <filter id="hlFinShadow" x="120" y="55" width="220" height="230" filterUnits="userSpaceOnUse">
        <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#C28B20" floodOpacity="0.22" />
      </filter>
      <filter id="hlCardGlowFin" x="0" y="0" width="200" height="100" filterUnits="userSpaceOnUse">
        <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#001238" floodOpacity="0.08" />
      </filter>
    </defs>
    <rect width="460" height="340" rx="20" fill="url(#hlFinBg)" />
    <g opacity="0.32" stroke="#C28B20" strokeWidth="0.75" strokeDasharray="3 6">
      <line x1="50" y1="0" x2="50" y2="340" />
      <line x1="140" y1="0" x2="140" y2="340" />
      <line x1="230" y1="0" x2="230" y2="340" />
      <line x1="320" y1="0" x2="320" y2="340" />
      <line x1="410" y1="0" x2="410" y2="340" />
      <line x1="0" y1="85" x2="460" y2="85" />
      <line x1="0" y1="170" x2="460" y2="170" />
      <line x1="0" y1="255" x2="460" y2="255" />
    </g>
    <circle cx="230" cy="165" r="105" stroke="#C28B20" strokeWidth="1" strokeOpacity="0.18" />
    <circle cx="230" cy="165" r="82" stroke="#C28B20" strokeWidth="1.2" strokeOpacity="0.25" strokeDasharray="4 6" />
    <g filter="url(#hlFinShadow)">
      <rect x="165" y="75" width="130" height="150" rx="16" fill="#ffffff" stroke="#f1e5cf" strokeWidth="1.5" />
      <path d="M165 91C165 82.1634 172.163 75 181 75H279C287.837 75 295 82.1634 295 91V108H165V91Z" fill="url(#hlVaultGrad)" />
      <text x="230" y="96" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="800" fill="#ffffff" textAnchor="middle" letterSpacing="0.08em">REWARDS & SECURITY</text>
      <circle cx="230" cy="140" r="22" fill="#fdf8ec" stroke="#C28B20" strokeWidth="2" />
      <text x="230" y="148" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="800" fill="#C28B20" textAnchor="middle">$</text>
      <rect x="185" y="182" width="14" height="22" rx="3" fill="#f1d69d" />
      <rect x="205" y="174" width="14" height="30" rx="3" fill="#e7be68" />
      <rect x="225" y="166" width="14" height="38" rx="3" fill="#dfa938" />
      <rect x="245" y="170" width="14" height="34" rx="3" fill="#e7be68" />
      <rect x="265" y="160" width="14" height="44" rx="3" fill="#C28B20" />
      <path d="M192 180L212 172L232 164L252 168L272 155" stroke="#001238" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="272" cy="155" r="3.5" fill="#3E8F2A" />
      <text x="230" y="217" fontFamily="Inter, sans-serif" fontSize="8" fontWeight="700" fill="#64748b" textAnchor="middle">Transparent Bonus Rubric</text>
    </g>
    <g className="hl-float-item-1" transform="translate(30, 45)">
      <rect width="150" height="52" rx="12" fill="#ffffff" stroke="rgba(194,139,32,0.22)" strokeWidth="1" filter="url(#hlCardGlowFin)" />
      <circle cx="26" cy="26" r="14" fill="#fcf3df" />
      <path d="M26 19L28 24H33L29 27L31 32L26 29L21 32L23 27L19 24H24L26 19Z" fill="#C28B20" />
      <text x="48" y="23" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="800" fill="#001238">Annual Bonus</text>
      <text x="48" y="37" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600" fill="#64748b">Quarterly Milestones</text>
    </g>
    <g className="hl-float-item-2" transform="translate(35, 215)">
      <rect width="165" height="54" rx="12" fill="#ffffff" stroke="rgba(194,139,32,0.22)" strokeWidth="1" filter="url(#hlCardGlowFin)" />
      <circle cx="26" cy="27" r="14" fill="#fcf3df" />
      <path d="M26 20C22.5 20 20 22.5 20 26C20 30 26 33 26 33C26 33 32 30 32 26C32 22.5 29.5 20 26 20Z" fill="#C28B20" />
      <text x="48" y="24" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="800" fill="#001238">Provident Fund</text>
      <text x="48" y="38" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600" fill="#64748b">100% Employer Match</text>
    </g>
    <g className="hl-float-item-3" transform="translate(285, 225)">
      <rect width="145" height="50" rx="12" fill="#ffffff" stroke="rgba(194,139,32,0.22)" strokeWidth="1" filter="url(#hlCardGlowFin)" />
      <circle cx="24" cy="25" r="13" fill="#fcf3df" />
      <circle cx="24" cy="25" r="5" fill="#C28B20" />
      <text x="45" y="22" fontFamily="Inter, sans-serif" fontSize="10.5" fontWeight="800" fill="#001238">Referral Bonus</text>
      <text x="45" y="36" fontFamily="Inter, sans-serif" fontSize="9" fontWeight="600" fill="#64748b">Generous Incentives</text>
    </g>
    <circle cx="365" cy="115" r="4" fill="#C28B20" opacity="0.8" />
    <circle cx="105" cy="155" r="5" fill="#3E8F2A" opacity="0.6" />
  </svg>
);

const illustrations = [
  HealthIllustration,
  FlexibilityIllustration,
  LearningIllustration,
  FinancialIllustration,
];

/* -------------------------------------------------------------
   MAIN COMPONENT WITH AUTO-ADVANCING CAROUSEL
------------------------------------------------------------- */

export const LifeAtHexaLearnBenefits: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const SLIDE_DURATION = 5000; // 5 seconds per slide
  const TICK_INTERVAL = 50;

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIndex((idx) => (idx + 1) % benefits.length);
          return 0;
        }
        return prev + (TICK_INTERVAL/SLIDE_DURATION) * 100;
      });
    }, TICK_INTERVAL);

    return () => clearInterval(timer);
  }, [isPaused]);

  const selectSlide = (index: number) => {
    setActiveIndex(index);
    setProgress(0);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % benefits.length);
    setProgress(0);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + benefits.length) % benefits.length);
    setProgress(0);
  };

  const activeBenefit = benefits[activeIndex];
  const ActiveIllustration = illustrations[activeIndex];

  return (
    <section className="hl-benefits" id="benefits">
      <style>{`
        .hl-benefits {
          --hl-navy: #001238;
          --hl-green: #3E8F2A;
          --hl-border: #e2e8f0;
          position: relative;
          isolation: isolate;
          overflow: hidden;
          background: #ffffff;
          padding: clamp(3.5rem, 5.5vw, 5rem) 0;
          font-family: Inter, sans-serif;
        }

        .hl-benefits * {
          box-sizing: border-box;
        }

        .hl-benefits .hl-container {
          width: min(1280px, calc(100% - 48px));
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* Decorative Background Lines */
        .hl-benefits .hl-bg-art {
          position: absolute;
          pointer-events: none;
          z-index: 0;
          opacity: .45;
        }

        .hl-benefits .hl-bg-art-one {
          width: 420px;
          top: 30px;
          right: -150px;
        }

        .hl-benefits .hl-bg-art-two {
          width: 350px;
          bottom: 60px;
          left: -180px;
        }

        .hl-benefits .hl-draw-line {
          stroke-dasharray: 8 10;
          animation: hlLineFlow 18s linear infinite;
        }

        @keyframes hlLineFlow {
          to { stroke-dashoffset: -180; }
        }

        /* Section Heading */
        .hl-benefits .hl-heading {
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: end;
          gap: 32px;
          margin-bottom: 36px;
        }

        .hl-benefits .hl-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          color: var(--brand-primary, #3E8F2A);
          font-size: 0.80rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 0.35rem 0.85rem;
          border-radius: var(--radius-full, 9999px);
          background-color: rgba(0, 69, 147, 0.08);
          border: 1px solid rgba(0, 69, 147, 0.18);
          margin-bottom: 0.85rem;
        }

        .hl-benefits .hl-title {
          max-width: 800px;
          color: var(--brand-navy-950, #000c22);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -0.025em;
          margin: 0;
        }

        .hl-benefits .hl-title span {
          color: var(--brand-primary, #3E8F2A);
          position: relative;
          display: inline-block;
        }

        .hl-benefits .hl-title span::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -5px;
          height: 3px;
          width: 100%;
          border-radius: 10px;
          background: linear-gradient(90deg, #67C84A, #00d2d4);
        }

        .hl-benefits .hl-intro {
          max-width: 780px;
          color: var(--text-secondary, #334155);
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
          margin: 16px 0 0;
        }

        /* Satisfaction Metric Card */
        .hl-benefits .hl-score {
          min-width: 250px;
          position: relative;
          overflow: hidden;
          padding: 20px 22px;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          background: linear-gradient(135deg, #f9fcf8, #ffffff);
          box-shadow: 0 4px 16px rgba(0, 18, 56, 0.04);
        }

        .hl-benefits .hl-score-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .hl-benefits .hl-score-label {
          color: var(--text-secondary, #334155);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .07em;
          text-transform: uppercase;
        }

        .hl-benefits .hl-score-icon {
          width: 32px;
          height: 32px;
          display: grid;
          place-items: center;
          color: #398b32;
          background: #eaf6e7;
          border-radius: 9px;
        }

        .hl-benefits .hl-score-number {
          display: flex;
          align-items: baseline;
          gap: 6px;
          margin-top: 10px;
          color: var(--brand-navy-950, #000c22);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 38px;
          font-weight: 800;
          letter-spacing: -.03em;
          line-height: 1;
        }

        .hl-benefits .hl-score-number small {
          color: #3E8F2A;
          font-size: 14px;
          font-weight: 700;
        }

        .hl-benefits .hl-score-note {
          color: var(--text-secondary, #334155);
          font-size: 11px;
          line-height: 1.5;
          margin-top: 6px;
        }

        .hl-benefits .hl-score-graph {
          display: block;
          width: 100%;
          height: 28px;
          margin-top: 8px;
        }

        /* Carousel Navigation Tabs */
        .hl-carousel-tabs {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 10px;
          margin-bottom: 20px;
        }

        .hl-tab-btn {
          position: relative;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 12px 14px 14px;
          text-align: left;
          cursor: pointer;
          transition: all 0.22s ease;
          display: flex;
          align-items: center;
          gap: 11px;
          overflow: hidden;
        }

        .hl-tab-btn:hover {
          border-color: #cbd5e1;
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(0, 18, 56, 0.05);
        }

        .hl-tab-btn.active {
          background: #f8fbf7;
          border-color: rgba(62, 143, 42, 0.5);
          box-shadow: 0 6px 20px rgba(62, 143, 42, 0.1);
        }

        .hl-tab-progress {
          position: absolute;
          bottom: 0;
          left: 0;
          height: 3px;
          background: #3E8F2A;
          transition: width 0.05s linear;
        }

        .hl-tab-num {
          flex-shrink: 0;
          width: 30px;
          height: 30px;
          border-radius: 8px;
          background: #f1f5f9;
          color: #475569;
          display: grid;
          place-items: center;
          font-size: 11.5px;
          font-weight: 800;
          transition: all 0.2s ease;
        }

        .hl-tab-btn.active .hl-tab-num {
          background: #3E8F2A;
          color: #ffffff;
        }

        .hl-tab-text {
          flex: 1;
          min-width: 0;
        }

        .hl-tab-text strong {
          display: block;
          font-size: 13px;
          font-weight: 800;
          color: var(--brand-navy-950, #000c22);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .hl-tab-text small {
          display: block;
          font-size: 10.5px;
          color: var(--text-secondary, #334155);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        /* Carousel Main Stage */
        .hl-carousel-card {
          position: relative;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 20px;
          padding: clamp(24px, 3.5vw, 42px);
          box-shadow: 0 16px 45px rgba(0, 18, 56, 0.06);
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(320px, 0.95fr);
          gap: clamp(24px, 3.5vw, 44px);
          align-items: center;
          transition: border-color 0.3s ease;
        }

        .hl-carousel-card:hover {
          border-color: rgba(62, 143, 42, 0.35);
        }

        /* Slide Content (Left) */
        .hl-slide-info {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .hl-slide-top-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 14px;
        }

        .hl-slide-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: 9999px;
          background: #f1f5f9;
        }

        .hl-slide-tag {
          font-size: 11px;
          font-weight: 700;
          color: var(--text-secondary, #334155);
          background: #f8fafc;
          padding: 4px 10px;
          border-radius: 6px;
          border: 1px solid #e2e8f0;
        }

        .hl-slide-info h3 {
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(1.25rem, 2vw, 1.5rem);
          font-weight: 800;
          letter-spacing: -0.025em;
          line-height: 1.22;
          color: var(--brand-navy-950, #000c22);
          margin: 0 0 8px;
        }

        .hl-slide-lead {
          font-size: 14.5px;
          font-weight: 700;
          line-height: 1.45;
          color: var(--brand-navy-950, #000c22);
          margin: 0 0 10px;
          max-width: 580px;
        }

        .hl-slide-info p {
          color: var(--text-secondary, #334155);
          font-size: 14.5px;
          line-height: 1.65;
          margin: 0 0 24px;
          max-width: 580px;
        }

        .hl-slide-items {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px 16px;
          padding-top: 20px;
          border-top: 1px solid #f1f5f9;
          margin-bottom: 26px;
        }

        .hl-slide-item {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          color: var(--brand-navy-950, #000c22);
          font-size: 12.5px;
          font-weight: 600;
          line-height: 1.45;
        }

        .hl-slide-item svg {
          flex-shrink: 0;
          margin-top: 1.5px;
        }

        /* Carousel Navigation Controls */
        .hl-carousel-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 16px;
          border-top: 1px solid #f1f5f9;
        }

        .hl-control-btns {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .hl-control-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          color: #001238;
          display: grid;
          place-items: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .hl-control-btn:hover {
          border-color: #3E8F2A;
          background: #3E8F2A;
          color: #ffffff;
          transform: scale(1.05);
        }

        .hl-pause-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid #e2e8f0;
          background: #f8fafc;
          color: var(--text-secondary, #334155);
          display: grid;
          place-items: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .hl-pause-btn:hover {
          background: var(--brand-navy-950, #000c22);
          color: #ffffff;
          border-color: var(--brand-navy-950, #000c22);
        }

        .hl-slide-counter {
          font-size: 12px;
          font-weight: 800;
          color: var(--text-secondary, #334155);
          letter-spacing: 0.05em;
        }

        .hl-slide-counter strong {
          color: var(--brand-navy-950, #000c22);
          font-size: 14px;
        }

        /* Slide Image (Right) */
        .hl-slide-visual {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 320px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hl-img-frame {
          position: relative;
          width: 100%;
          height: 340px;
          border-radius: 18px;
          overflow: hidden;
          background: #001238;
          box-shadow: 0 16px 40px rgba(0, 18, 56, 0.12);
          border: 1px solid rgba(0, 69, 147, 0.12);
          isolation: isolate;
        }

        .hl-slide-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 20%;
          display: block;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hl-img-frame:hover .hl-slide-img {
          transform: scale(1.04);
        }

        .hl-img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0, 18, 56, 0.05) 45%, rgba(0, 18, 56, 0.72) 100%);
          pointer-events: none;
          z-index: 1;
        }

        .hl-img-badge {
          position: absolute;
          top: 16px;
          right: 16px;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #ffffff;
          padding: 6px 13px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
        }

        .hl-img-tag {
          position: absolute;
          bottom: 16px;
          left: 16px;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #ffffff;
          background: rgba(0, 18, 56, 0.76);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.22);
          padding: 7px 15px;
          border-radius: 30px;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.02em;
        }

        .hl-svg-art {
          width: 100%;
          height: auto;
          max-height: 330px;
          border-radius: 18px;
          box-shadow: 0 12px 32px rgba(0, 18, 56, 0.08);
          border: 1px solid #e2e8f0;
          transition: transform 0.4s ease;
        }

        .hl-slide-visual:hover .hl-svg-art {
          transform: scale(1.015);
        }

        /* Floating Vector Elements Animation */
        @keyframes hlFloatSoft1 {
          0%, 100% { transform: translate(var(--tx, 0), var(--ty, 0)); }
          50% { transform: translate(var(--tx, 0), calc(var(--ty, 0) - 5px)); }
        }

        @keyframes hlFloatSoft2 {
          0%, 100% { transform: translate(var(--tx, 0), var(--ty, 0)); }
          50% { transform: translate(var(--tx, 0), calc(var(--ty, 0) + 5px)); }
        }

        .hl-float-item-1 {
          animation: hlFloatSoft1 4.5s ease-in-out infinite;
        }

        .hl-float-item-2 {
          animation: hlFloatSoft2 5s ease-in-out infinite 0.5s;
        }

        .hl-float-item-3 {
          animation: hlFloatSoft1 5.5s ease-in-out infinite 1s;
        }

        /* Bottom Perks Strip */
        .hl-benefits .hl-perks {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0;
          margin-top: 24px;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          background: #f9fbfd;
          overflow: hidden;
        }

        .hl-benefits .hl-perk {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 18px 22px;
          min-width: 0;
          transition: background 0.3s ease;
        }

        .hl-benefits .hl-perk + .hl-perk {
          border-left: 1px solid #e2e8f0;
        }

        .hl-benefits .hl-perk:hover {
          background: #ffffff;
        }

        .hl-benefits .hl-perk-icon {
          width: 36px;
          height: 36px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          border-radius: 10px;
          color: #398b32;
          background: #edf7e9;
        }

        .hl-benefits .hl-perk:nth-child(2) .hl-perk-icon {
          color: #009da9;
          background: #e7f8f8;
        }

        .hl-benefits .hl-perk:nth-child(3) .hl-perk-icon {
          color: #b47b17;
          background: #fbf3e4;
        }

        .hl-benefits .hl-perk span {
          color: var(--brand-navy-950, #000c22);
          font-size: 12px;
          font-weight: 700;
          line-height: 1.5;
        }

        .hl-benefits .hl-footer-note {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          margin-top: 22px;
          color: var(--text-secondary, #334155);
          font-size: 11px;
          font-weight: 600;
          text-align: center;
        }

        .hl-benefits .hl-footer-note svg {
          color: #3E8F2A;
        }

        /* Responsive Breakpoints */
        @media (max-width: 960px) {
          .hl-benefits .hl-heading {
            grid-template-columns: 1fr;
            align-items: start;
          }

          .hl-benefits .hl-score {
            min-width: auto;
            width: 100%;
          }

          .hl-carousel-tabs {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .hl-carousel-card {
            grid-template-columns: 1fr;
            padding: 24px;
          }

          .hl-slide-visual {
            min-height: auto;
          }
        }

        @media (max-width: 600px) {
          .hl-carousel-tabs {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
          }

          .hl-slide-items {
            grid-template-columns: 1fr;
            gap: 10px;
          }

          .hl-benefits .hl-perks {
            grid-template-columns: 1fr;
          }

          .hl-benefits .hl-perk + .hl-perk {
            border-left: 0;
            border-top: 1px solid #e2e8f0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hl-benefits *,
          .hl-benefits *::before,
          .hl-benefits *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* Decorative background SVG */}
      <svg
        className="hl-bg-art hl-bg-art-one"
        viewBox="0 0 420 330"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M420 25H330C280 25 280 85 230 85H175C130 85 130 145 85 145H0"
          stroke="#67C84A"
          strokeWidth="1.2"
          opacity=".45"
        />
        <path
          d="M420 65H350C300 65 300 125 250 125H195C150 125 150 185 105 185H0"
          stroke="#00d2d4"
          strokeWidth="1.2"
          opacity=".45"
        />
        <path
          className="hl-draw-line"
          d="M420 105H370C320 105 320 165 270 165H215C170 165 170 225 125 225H0"
          stroke="#004593"
          strokeWidth="1"
          opacity=".3"
        />
        <circle cx="230" cy="85" r="4" fill="#67C84A" />
        <circle cx="250" cy="125" r="4" fill="#00d2d4" />
        <circle cx="270" cy="165" r="4" fill="#004593" />
      </svg>

      <svg
        className="hl-bg-art hl-bg-art-two"
        viewBox="0 0 350 280"
        fill="none"
        aria-hidden="true"
      >
        <path d="M0 40H70C120 40 120 100 170 100H350" stroke="#67C84A" strokeWidth="1.2" />
        <path d="M0 80H90C140 80 140 140 190 140H350" stroke="#00d2d4" strokeWidth="1.2" />
        <path className="hl-draw-line" d="M0 120H110C160 120 160 180 210 180H350" stroke="#004593" strokeWidth="1" />
        <circle cx="170" cy="100" r="4" fill="#67C84A" />
        <circle cx="190" cy="140" r="4" fill="#00d2d4" />
        <circle cx="210" cy="180" r="4" fill="#004593" />
      </svg>

      <div className="hl-container">
        {/* Section Heading */}
        <div className="hl-heading">
          <div>
            <div className="badge-pill hl-eyebrow">
              <Smile size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>PERKS & WELLNESS</span>
            </div>

            <h2 className="hl-title">
              Benefits that <span>truly matter</span>
            </h2>

            <p className="hl-intro">
              Great work starts when people feel cared for. We support your
              health, time off, learning, and financial growth.
            </p>
          </div>

          {/* Satisfaction Metric */}
          <div className="hl-score">
            <div className="hl-score-top">
              <div className="hl-score-label">Employee satisfaction</div>
              <div className="hl-score-icon">
                <ShieldCheck size={18} />
              </div>
            </div>

            <div className="hl-score-number">
              96% <small>positive</small>
            </div>

            <div className="hl-score-note">
              Across health, flexibility, and growth.
            </div>

            <svg
              className="hl-score-graph"
              viewBox="0 0 220 30"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M2 25C20 24 23 15 40 18S64 23 78 12S104 19 119 10S143 16 157 6S184 10 218 2"
                stroke="#3E8F2A"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Carousel Tabs Strip */}
        <div className="hl-carousel-tabs" role="tablist">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            const isActive = activeIndex === index;

            return (
              <button
                type="button"
                key={benefit.id}
                role="tab"
                aria-selected={isActive}
                className={`hl-tab-btn ${isActive ? 'active' : ''}`}
                onClick={() => selectSlide(index)}
              >
                {isActive && (
                  <div
                    className="hl-tab-progress"
                    style={{
                      width: `${progress}%`,
                      background: benefit.accent,
                    }}
                  />
                )}
                <div
                  className="hl-tab-num"
                  style={{
                    background: isActive ? benefit.accent : undefined,
                    color: isActive ? '#ffffff' : undefined,
                  }}
                >
                  <Icon size={14} />
                </div>
                <div className="hl-tab-text">
                  <strong>{benefit.tabLabel}</strong>
                  <small>0{index + 1}/04</small>
                </div>
              </button>
            );
          })}
        </div>

        {/* Carousel Main Stage */}
        <div
          className="hl-carousel-card"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          aria-live="polite"
        >
          {/* Left: Benefit Details & Checklist */}
          <div className="hl-slide-info">
            <div className="hl-slide-top-row">
              <span
                className="hl-slide-badge"
                style={{
                  color: activeBenefit.accent,
                  background: `${activeBenefit.accent}14`,
                }}
              >
                {activeBenefit.badge}
              </span>
              {activeBenefit.pillText && (
                <span className="hl-slide-tag">{activeBenefit.pillText}</span>
              )}
            </div>

            <h3>{activeBenefit.title}</h3>
            {activeBenefit.lead && (
              <div className="hl-slide-lead">{activeBenefit.lead}</div>
            )}
            <p>{activeBenefit.description}</p>

            <div className="hl-slide-items">
              {activeBenefit.items.map((item) => (
                <div className="hl-slide-item" key={item}>
                  <CheckCircle2 size={16} color={activeBenefit.accent} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Navigation Controls */}
            <div className="hl-carousel-controls">
              <div className="hl-control-btns">
                <button
                  type="button"
                  className="hl-control-btn"
                  onClick={prevSlide}
                  aria-label="Previous benefit"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="hl-pause-btn"
                  onClick={() => setIsPaused(!isPaused)}
                  aria-label={isPaused ? 'Resume auto-advance' : 'Pause auto-advance'}
                  title={isPaused ? 'Resume autoplay' : 'Pause autoplay'}
                >
                  {isPaused ? <Play size={15} /> : <Pause size={15} />}
                </button>
                <button
                  type="button"
                  className="hl-control-btn"
                  onClick={nextSlide}
                  aria-label="Next benefit"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className="hl-slide-counter">
                <strong>0{activeIndex + 1}</strong>/04
              </div>
            </div>
          </div>

          {/* Right: Real Benefit Feature Image */}
          <div className="hl-slide-visual">
            <div className="hl-img-frame">
              <img
                src={getAppUrl(activeBenefit.image)}
                alt={activeBenefit.title}
                className="hl-slide-img"
                loading="lazy"
              />
              <div className="hl-img-overlay" />
              {/* <div
                className="hl-img-badge"
                style={{
                  background: activeBenefit.accent,
                }}
              >
                {activeBenefit.badge}
              </div>
              <div className="hl-img-tag">
                <ShieldCheck size={14} color="#67C84A" />
                <span>{activeBenefit.pillText}</span>
              </div> */}
            </div>
          </div>
        </div>

        {/* Additional Quick Perks Strip */}
        <div className="hl-perks">
          {perks.map((perk) => {
            const Icon = perk.icon;

            return (
              <div className="hl-perk" key={perk.text}>
                <div className="hl-perk-icon">
                  <Icon size={18} />
                </div>
                <span>{perk.text}</span>
              </div>
            );
          })}
        </div>

        <div className="hl-footer-note">
          <CheckCircle2 size={14} />
          <span>More than benefits—a workplace built around people.</span>
        </div>
      </div>
    </section>
  );
};

export default LifeAtHexaLearnBenefits;
