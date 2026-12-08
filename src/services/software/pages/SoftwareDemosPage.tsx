import React, { useState, useMemo } from 'react';
import { 
  Search, 
  ArrowRight, 
  Play, 
  Layers, 
  ShieldCheck, 
  Award,
  ChevronRight,
  Mail,
  Phone,
  CheckCircle2,
  Server,
  Cpu,
  Activity,
  Globe,
  FileCheck,
  Share2,
  Zap,
  Smartphone,
  ExternalLink,
  Code2,
  Terminal,
  Check,
  X,
  Database,
  Cloud,
  TerminalSquare
} from 'lucide-react';
import { 
  SOFTWARE_DEMOS_DATA, 
  SOFTWARE_DEMO_CATEGORIES, 
  SoftwareDemoItem,
  FEATURED_SOFTWARE_DEMOS 
} from '../data/softwareDemos';
import { getAppUrl } from '../../urlHelper';
import { useBusinessFact } from '../../../services/businessFacts';

interface SoftwareDemosPageProps {
  onOpenConsultation?: (topic: string) => void;
  onNavigate?: (route: string) => void;
}

interface TechStackItem {
  id: string;
  name: string;
  category: 'Frontend & UI' | 'Backend & CMS' | 'Cloud & DevOps' | 'Mobile Apps';
  color: string;
  bgColor: string;
  role: string;
  experienceYears: string;
  svgIcon: React.ReactNode;
}

export const SoftwareDemosPage: React.FC<SoftwareDemosPageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const [selectedCategory, setSelectedCategory] = useState<string>('All Solutions');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDemoModal, setSelectedDemoModal] = useState<SoftwareDemoItem | null>(null);

  // Section 1 Tech Ecosystem Interactive States
  const [techCategoryFilter, setTechCategoryFilter] = useState<string>('All');
  const [hoveredTech, setHoveredTech] = useState<TechStackItem | null>(null);
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const iso27001Label = iso27001Fact.display || 'ISO/IEC 27001:2022';

  // Full 20 Technologies Requested by User
  const allTechnologies: TechStackItem[] = [
    // 1. Frontend & UI
    {
      id: 'react',
      name: 'React',
      category: 'Frontend & UI',
      color: '#00D8FF',
      bgColor: 'rgba(0, 216, 255, 0.08)',
      role: 'Declarative component UI library & SPA state engine',
      experienceYears: '10+ yrs',
      svgIcon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#00D8FF" strokeWidth="1.8">
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(0 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="2" fill="#00D8FF" />
        </svg>
      )
    },
    {
      id: 'nextjs',
      name: 'Next.js',
      category: 'Frontend & UI',
      color: '#000000',
      bgColor: 'rgba(0, 0, 0, 0.08)',
      role: 'Enterprise SSR, App Router & static site generation',
      experienceYears: '7+ yrs',
      svgIcon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="#000000">
          <circle cx="12" cy="12" r="10" fill="#000000" />
          <path d="M7 17V7h2.2l5.6 7.6V7h2.2v10h-2.2L9.2 9.4V17H7z" fill="#ffffff" />
        </svg>
      )
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      category: 'Frontend & UI',
      color: '#3178C6',
      bgColor: 'rgba(49, 120, 198, 0.08)',
      role: 'Strict compile-time type safety for scalable architecture',
      experienceYears: '9+ yrs',
      svgIcon: (
        <svg viewBox="0 0 24 24" width="22" height="22">
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <path d="M5 10h6m-3 0v8M14 12c1-1 3.5-1 4 0s-.5 2-2 2.5 1.5 1 2 2.5c.5 1.5-1.5 2-3 2h-2v-7" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      )
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      category: 'Frontend & UI',
      color: '#D97706',
      bgColor: 'rgba(217, 119, 6, 0.08)',
      role: 'Modern ES2024 dynamic client-side web scripting',
      experienceYears: '15+ yrs',
      svgIcon: (
        <svg viewBox="0 0 24 24" width="22" height="22">
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <text x="6" y="17" fill="#000000" fontSize="11" fontWeight="800" fontFamily="sans-serif">JS</text>
        </svg>
      )
    },
    {
      id: 'tailwindcss',
      name: 'Tailwind CSS',
      category: 'Frontend & UI',
      color: '#06B6D4',
      bgColor: 'rgba(6, 182, 212, 0.08)',
      role: 'Utility-first tokens and fluid responsive UI styling',
      experienceYears: '6+ yrs',
      svgIcon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="#06B6D4">
          <path d="M12 6c-3 0-4.5 1.5-5 3.5 1-1 2.2-1.4 3.5-1 1 .3 1.8 1.1 2.5 2 1.3 1.4 2.8 3 6 3 3 0 4.5-1.5 5-3.5-1 1-2.2 1.4-3.5 1-1-.3-1.8-1.1-2.5-2-1.3-1.4-2.8-3-6-3zm-7 6c-3 0-4.5 1.5-5 3.5 1-1 2.2-1.4 3.5-1 1 .3 1.8 1.1 2.5 2 1.3 1.4 2.8 3 6 3 3 0 4.5-1.5 5-3.5-1 1-2.2 1.4-3.5 1-1-.3-1.8-1.1-2.5-2-1.3-1.4-2.8-3-6-3z" />
        </svg>
      )
    },
    {
      id: 'vite',
      name: 'Vite',
      category: 'Frontend & UI',
      color: '#646CFF',
      bgColor: 'rgba(100, 108, 255, 0.08)',
      role: 'Ultra-fast ESM build pipeline & instant Hot Module Reload',
      experienceYears: '4+ yrs',
      svgIcon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
          <path d="M12 2L2 6l10 16L22 6 12 2z" stroke="#646CFF" strokeWidth="2" fill="rgba(100,108,255,0.2)" />
          <path d="M13 5L8 13h5l-2 6 7-9h-5l2-5z" fill="#FFD62E" />
        </svg>
      )
    },

    // 2. Backend & CMS
    {
      id: 'nodejs',
      name: 'Node.js',
      category: 'Backend & CMS',
      color: '#339933',
      bgColor: 'rgba(51, 153, 51, 0.08)',
      role: 'Asynchronous event-driven I/O for high-concurrency microservices',
      experienceYears: '11+ yrs',
      svgIcon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="#339933">
          <path d="M12 2l9 5v10l-9 5-9-5V7l9-5zm0 2.2L4.5 8.4v7.2l7.5 4.2 7.5-4.2V8.4L12 4.2z" />
          <circle cx="12" cy="12" r="3" fill="#339933" />
        </svg>
      )
    },
    {
      id: 'php',
      name: 'PHP',
      category: 'Backend & CMS',
      color: '#777BB4',
      bgColor: 'rgba(119, 123, 180, 0.08)',
      role: 'High-performance PHP 8.3 server-side APIs & micro-frameworks',
      experienceYears: '14+ yrs',
      svgIcon: (
        <svg viewBox="0 0 24 24" width="22" height="22">
          <ellipse cx="12" cy="12" rx="10" ry="7" fill="#777BB4" />
          <text x="5" y="15" fill="#ffffff" fontSize="9" fontWeight="800" fontFamily="sans-serif">PHP</text>
        </svg>
      )
    },
    {
      id: 'laravel',
      name: 'Laravel',
      category: 'Backend & CMS',
      color: '#FF2D20',
      bgColor: 'rgba(255, 45, 32, 0.08)',
      role: 'Robust MVC architecture, Eloquent ORM & queue workers',
      experienceYears: '8+ yrs',
      svgIcon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
          <path d="M12 2l8 4.5v9L12 20l-8-4.5v-9L12 2z" stroke="#FF2D20" strokeWidth="2" fill="rgba(255,45,32,0.15)" />
          <path d="M12 6.5l4 2.2v4.6l-4 2.2-4-2.2V8.7l4-2.2z" fill="#FF2D20" />
        </svg>
      )
    },
    {
      id: 'wordpress',
      name: 'WordPress',
      category: 'Backend & CMS',
      color: '#21759B',
      bgColor: 'rgba(33, 117, 155, 0.08)',
      role: 'Enterprise headless CMS, decoupled REST APIs & custom plugins',
      experienceYears: '12+ yrs',
      svgIcon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="#21759B">
          <circle cx="12" cy="12" r="10" fill="none" stroke="#21759B" strokeWidth="2" />
          <path d="M7 16l3-8 2 5 2-5 3 8m-5-2l1 2" stroke="#21759B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      id: 'moodle',
      name: 'Moodle',
      category: 'Backend & CMS',
      color: '#F98012',
      bgColor: 'rgba(249, 128, 18, 0.08)',
      role: 'Scalable LMS platform engineering, SCORM plugins & multi-tenancy',
      experienceYears: '9+ yrs',
      svgIcon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="#F98012">
          <path d="M12 3L2 8l10 5 10-5-10-5zm0 7.5L5 8v6c0 3.9 3.1 7 7 7s7-3.1 7-7V8l-7 2.5z" />
        </svg>
      )
    },

    // 3. Database & Cloud Hosting
    {
      id: 'mysql',
      name: 'MySQL',
      category: 'Cloud & DevOps',
      color: '#00758F',
      bgColor: 'rgba(0, 117, 143, 0.08)',
      role: 'ACID-compliant relational transactional DB with replication',
      experienceYears: '14+ yrs',
      svgIcon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#00758F" strokeWidth="2">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
          <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
        </svg>
      )
    },
    {
      id: 'mongodb',
      name: 'MongoDB',
      category: 'Cloud & DevOps',
      color: '#47A248',
      bgColor: 'rgba(71, 162, 72, 0.08)',
      role: 'High-throughput document NoSQL store with sharding',
      experienceYears: '8+ yrs',
      svgIcon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="#47A248">
          <path d="M12 2C8 7 6 12 12 22c6-10 4-15 0-20zm0 18c-3-5-2-9 0-14 2 5 3 9 0 14z" />
        </svg>
      )
    },
    {
      id: 'aws',
      name: 'AWS',
      category: 'Cloud & DevOps',
      color: '#FF9900',
      bgColor: 'rgba(255, 153, 0, 0.08)',
      role: 'Multi-AZ cloud compute (EC2, EKS), S3 storage, Lambda & RDS',
      experienceYears: '10+ yrs',
      svgIcon: (
        <svg viewBox="0 0 32 32" width="24" height="24" fill="none">
          <text
            x="16"
            y="14"
            textAnchor="middle"
            fill="#232F3E"
            fontSize="10"
            fontWeight="900"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="-0.5px"
          >
            aws
          </text>
          <path
            d="M 7 18.5 C 12 22 20 22 24.5 18.5"
            stroke="#FF9900"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 23 17 L 25.5 18.5 L 23.5 21"
            stroke="#FF9900"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      )
    },
    {
      id: 'docker',
      name: 'Docker',
      category: 'Cloud & DevOps',
      color: '#2496ED',
      bgColor: 'rgba(36, 150, 237, 0.08)',
      role: 'Containerized virtualization, Docker Compose & image registry',
      experienceYears: '9+ yrs',
      svgIcon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="#2496ED">
          <rect x="2" y="10" width="3" height="3" rx="0.5" />
          <rect x="6" y="10" width="3" height="3" rx="0.5" />
          <rect x="10" y="10" width="3" height="3" rx="0.5" />
          <rect x="6" y="6" width="3" height="3" rx="0.5" />
          <rect x="10" y="6" width="3" height="3" rx="0.5" />
          <path d="M1 14c1 4 4.5 7 11 7 8 0 11-5 11-7-1 0-2 .5-3 0-1-.5-2-.5-3 0-2 1-4-1-6 0-2 1-4 0-5 0s-3 0-4 0z" />
        </svg>
      )
    },
    {
      id: 'github',
      name: 'GitHub',
      category: 'Cloud & DevOps',
      color: '#24292e',
      bgColor: 'rgba(36, 41, 46, 0.08)',
      role: 'Automated CI/CD GitHub Actions, branch gating & security scanning',
      experienceYears: '12+ yrs',
      svgIcon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="#24292e">
          <path d="M12 2C6.47 2 2 6.48 2 12.01c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02.8-.22 1.65-.33 2.5-.33.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10.02 10.02 0 0022 12.01C22 6.48 17.52 2 12 2z" />
        </svg>
      )
    },

    // 4. Mobile Apps
    {
      id: 'flutter',
      name: 'Flutter',
      category: 'Mobile Apps',
      color: '#02569B',
      bgColor: 'rgba(2, 86, 155, 0.08)',
      role: 'Cross-platform native compilation for iOS & Android via Dart',
      experienceYears: '6+ yrs',
      svgIcon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="#02569B">
          <path d="M14 2L3 13l3.5 3.5L20 4l-6-2zm0 8l-6 6 3.5 3.5 6-6-3.5-3.5z" />
        </svg>
      )
    },
    {
      id: 'react-native',
      name: 'React Native',
      category: 'Mobile Apps',
      color: '#00D8FF',
      bgColor: 'rgba(0, 216, 255, 0.08)',
      role: 'Native mobile components powered by React & JavaScript core',
      experienceYears: '8+ yrs',
      svgIcon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#00D8FF" strokeWidth="2">
          <rect x="5" y="2" width="14" height="20" rx="3" />
          <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.5" />
          <circle cx="12" cy="10" r="3" fill="#00D8FF" />
        </svg>
      )
    },
    {
      id: 'android',
      name: 'Android',
      category: 'Mobile Apps',
      color: '#3DDC84',
      bgColor: 'rgba(61, 220, 132, 0.08)',
      role: 'Native Android SDK, Kotlin, Jetpack Compose & Google Play deployment',
      experienceYears: '11+ yrs',
      svgIcon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="#3DDC84">
          <path d="M5 10v8a1 1 0 001 1h12a1 1 0 001-1v-8H5zm2.5-3l-2-2.5 1-1 2.2 2.7A8 8 0 0112 5.5c1 0 2 .2 2.8.7l2.2-2.7 1 1-2 2.5C18.5 7.5 20 8.5 20 10H4c0-1.5 1.5-2.5 3.5-3z" />
          <circle cx="8.5" cy="8.5" r="1" fill="#ffffff" />
          <circle cx="15.5" cy="8.5" r="1" fill="#ffffff" />
        </svg>
      )
    },
    {
      id: 'ios',
      name: 'iOS',
      category: 'Mobile Apps',
      color: '#111827',
      bgColor: 'rgba(17, 24, 39, 0.08)',
      role: 'Native Swift, SwiftUI, Xcode & Apple App Store enterprise deployment',
      experienceYears: '11+ yrs',
      svgIcon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="#111827">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.89c.66-.82 1.11-1.96.99-3.1-.96.04-2.11.64-2.79 1.45-.59.69-1.11 1.83-.97 2.95 1.07.08 2.14-.56 2.77-1.3z" />
        </svg>
      )
    }
  ];

  // Filtered Tech Items
  const filteredTechList = useMemo(() => {
    if (techCategoryFilter === 'All') return allTechnologies;
    return allTechnologies.filter(t => t.category === techCategoryFilter);
  }, [techCategoryFilter]);

  // Filtered Demos Calculation for Section 2
  const filteredDemos = useMemo(() => {
    return SOFTWARE_DEMOS_DATA.filter((demo) => {
      const matchesCategory = 
        selectedCategory === 'All Solutions' || demo.category === selectedCategory;
      const matchesSearch = 
        searchQuery.trim() === '' ||
        demo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        demo.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        demo.techStack.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
        demo.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Outer Orbit: 10 Flagship Enterprise Technologies (Web, Cloud, Cross-Platform)
  const outerOrbitTools = useMemo(() => [
    allTechnologies.find(t => t.id === 'react')!,
    allTechnologies.find(t => t.id === 'nextjs')!,
    allTechnologies.find(t => t.id === 'typescript')!,
    allTechnologies.find(t => t.id === 'nodejs')!,
    allTechnologies.find(t => t.id === 'laravel')!,
    allTechnologies.find(t => t.id === 'aws')!,
    allTechnologies.find(t => t.id === 'docker')!,
    allTechnologies.find(t => t.id === 'mongodb')!,
    allTechnologies.find(t => t.id === 'flutter')!,
    allTechnologies.find(t => t.id === 'tailwindcss')!
  ].filter(Boolean), [allTechnologies]);

  // Inner Orbit: 10 Core Engines, Databases & Native SDKs (Staggered by 18° for zero overlap)
  const innerOrbitTools = useMemo(() => [
    allTechnologies.find(t => t.id === 'javascript')!,
    allTechnologies.find(t => t.id === 'vite')!,
    allTechnologies.find(t => t.id === 'php')!,
    allTechnologies.find(t => t.id === 'wordpress')!,
    allTechnologies.find(t => t.id === 'moodle')!,
    allTechnologies.find(t => t.id === 'mysql')!,
    allTechnologies.find(t => t.id === 'github')!,
    allTechnologies.find(t => t.id === 'react-native')!,
    allTechnologies.find(t => t.id === 'android')!,
    allTechnologies.find(t => t.id === 'ios')!
  ].filter(Boolean), [allTechnologies]);

  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh' }}>
      {/* ========================================================================= */}
      {/* 01. HERO SHOWCASE HEADER                                                  */}
      {/* ========================================================================= */}
      <section
        id="hero"
        style={{
          backgroundColor: 'var(--brand-navy-950, #000c22)',
          backgroundImage: `
            radial-gradient(circle at 85% 15%, rgba(14, 165, 233, 0.25) 0%, transparent 60%),
            radial-gradient(circle at 15% 85%, rgba(73, 164, 41, 0.15) 0%, transparent 50%),
            linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 100% 100%, 32px 32px, 32px 32px',
          color: '#ffffff',
          paddingTop: 'calc(100px + clamp(1.5rem, 3vw, 2.5rem))',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="container-wide">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '2rem',
              fontSize: '0.82rem'
            }}
          >
            <ol
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                listStyle: 'none',
                padding: 0,
                margin: 0,
                flexWrap: 'wrap'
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
                    e.currentTarget.style.color = '#38bdf8';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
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
                    e.currentTarget.style.color = '#38bdf8';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  <span>Services</span>
                </a>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)', flexShrink: 0 }} />

              <li>
                <a
                  href="/services/software"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('/services/software');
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
                    e.currentTarget.style.color = '#38bdf8';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  <span>Software Engineering</span>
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
                      background: 'var(--brand-accent-vibrant, #67C84A)',
                    display: 'inline-block',
                    boxShadow: '0 0 8px rgba(103, 200, 74, 0.7)'
                  }}
                />
                <span>Interactive demos</span>
              </li>
            </ol>
          </nav>

          {/* Hero 2-Column Split Architecture */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: 'clamp(2rem, 4vw, 3.5rem)',
              alignItems: 'center'
            }}
          >
            {/* Left Narrative Column */}
            <div>
              {/* Hero H1 (Strict clamp(1.75rem, 2.75vw, 2.65rem) -> 42.4px desktop standard, NO trailing period) */}
              <h1
                style={{
                  fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                  fontWeight: 800,
                  lineHeight: 1.18,
                  letterSpacing: '-0.035em',
                  color: '#ffffff',
                  margin: '0 0 1.25rem'
                }}
              >
                Live software solutions
                <span
                  style={{
                    background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    display: 'block',
                    marginTop: '0.25rem'
                  }}
                >
                  Engineered for cloud scale
                </span>
              </h1>

              {/* Hero Description (Strict clamp(0.95rem, 1.35vw, 1.2rem) -> 19.2px, max-width 65ch) */}
              <p
                style={{
                  fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.85)',
                  lineHeight: 1.65,
                  maxWidth: '65ch',
                  margin: '0 0 2rem'
                }}
              >
                Inspect real-world microservices architectures, multi-tenant SaaS backbones, enterprise ERPs, and high-performance cloud applications built by HexaLearn.
              </p>

              {/* Authority Metrics Bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.5rem',
                  flexWrap: 'wrap',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                  fontSize: '0.85rem',
                  color: 'rgba(255, 255, 255, 0.85)'
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <ShieldCheck size={16} color="#38bdf8" />
                  <span>{iso27001Label}</span>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Award size={16} color="var(--brand-accent-vibrant, #67C84A)" />
                  <span>99.99% Availability SLAs</span>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Layers size={16} color="#38bdf8" />
                  <span>100% Repository IP ownership</span>
                </span>
              </div>
            </div>

            {/* Right Hero Graphic: High-Tech Protected herodemo.png with Outside Floating Telemetry Badges */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              {/* Scoped Keyframes for Slow Floating Up/Down Animation */}
              <style>{`
                @keyframes heroBadgeFloatUp {
                  0%, 100% {
                    transform: translateY(0px);
                  }
                  50% {
                    transform: translateY(-9px);
                  }
                }
                @keyframes heroBadgeFloatDown {
                  0%, 100% {
                    transform: translateY(0px);
                  }
                  50% {
                    transform: translateY(9px);
                  }
                }
                @keyframes heroGlowPulseCyan {
                  0%, 100% {
                    box-shadow: 0 12px 28px rgba(0, 4, 20, 0.8), 0 0 16px rgba(56, 189, 248, 0.2);
                  }
                  50% {
                    box-shadow: 0 16px 36px rgba(0, 4, 20, 0.9), 0 0 28px rgba(56, 189, 248, 0.45);
                  }
                }
                @keyframes heroGlowPulseGreen {
                  0%, 100% {
                    box-shadow: 0 12px 28px rgba(0, 4, 20, 0.8), 0 0 16px rgba(16, 185, 129, 0.2);
                  }
                  50% {
                    box-shadow: 0 16px 36px rgba(0, 4, 20, 0.9), 0 0 28px rgba(16, 185, 129, 0.45);
                  }
                }
              `}</style>

              {/* Outer Graphic Wrapper (overflow: visible allows badges to float outside of the image) */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: '560px',
                  margin: '1.5rem 0.75rem'
                }}
              >
                {/* 1. Floating Badge: TOP-RIGHT (Floating OUTSIDE the image frame) */}
                <div
                  style={{
                    position: 'absolute',
                    top: '-16px',
                    right: '-10px',
                    zIndex: 10,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.45rem 1rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(2, 8, 23, 0.94)',
                    backdropFilter: 'blur(12px)',
                    border: '1.5px solid rgba(56, 189, 248, 0.55)',
                    color: '#38bdf8',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    letterSpacing: '0.05em',
                    animation: 'heroBadgeFloatUp 4.8s ease-in-out infinite, heroGlowPulseCyan 4.8s ease-in-out infinite',
                    whiteSpace: 'nowrap',
                    userSelect: 'none'
                  }}
                >
                  <ShieldCheck size={14} color="#38bdf8" />
                  <span>ZERO-TRUST ENFORCED</span>
                </div>

                {/* 2. Floating Badge: BOTTOM-LEFT (Floating OUTSIDE the image frame) */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '-16px',
                    left: '-10px',
                    zIndex: 10,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    padding: '0.5rem 1.05rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(2, 8, 23, 0.94)',
                    backdropFilter: 'blur(12px)',
                    border: '1.5px solid rgba(16, 185, 129, 0.55)',
                    color: '#ffffff',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    animation: 'heroBadgeFloatDown 5.2s ease-in-out infinite 0.6s, heroGlowPulseGreen 5.2s ease-in-out infinite 0.6s',
                    whiteSpace: 'nowrap',
                    userSelect: 'none'
                  }}
                >
                  <span
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                        flexShrink: 0,
                      backgroundColor: '#10b981',
                      boxShadow: '0 0 8px #10b981',
                      display: 'inline-block'
                    }}
                  />
                  <span>45,000 req/sec · 99.999% SLA</span>
                </div>

                {/* High-Tech Protected herodemo.png Image Frame */}
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    borderRadius: '18px',
                    backgroundColor: '#02081704',
                    border: '1.5px solid rgba(56, 189, 248, 0.35)',
                    boxShadow: '0 25px 65px rgba(0, 4, 20, 0.75), 0 0 45px rgba(56, 189, 248, 0.18)',
                    overflow: 'hidden',
                    userSelect: 'none',
                    WebkitUserSelect: 'none'
                  }}
                  onContextMenu={(e) => e.preventDefault()}
                >
                  {/* Protected Image Tag (selection and drag disabled) */}
                  <img
                    src={getAppUrl('images/software/herodemo.png')}
                    alt="HexaLearn Enterprise Software Architecture"
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                    style={{
                      width: '100%',
                      height: 'auto',
                      display: 'block',
                      userSelect: 'none',
                      WebkitUserSelect: 'none',
                      pointerEvents: 'none'
                    }}
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.dataset.triedFallback) {
                        target.dataset.triedFallback = 'true';
                        target.src = `${cleanBaseUrl}images/software/herodemo.png`;
                      }
                    }}
                  />

                  {/* Protective Glass Shield Overlay - Prevents Drag & Selection */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      zIndex: 4,
                      userSelect: 'none',
                      WebkitUserSelect: 'none',
                      pointerEvents: 'none'
                    }}
                    aria-hidden="true"
                  />

                  {/* SVG Circuit & HUD Tech Overlay Line Graphics */}
                  <svg
                    viewBox="0 0 560 334"
                    preserveAspectRatio="none"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      pointerEvents: 'none',
                      zIndex: 5
                    }}
                    aria-hidden="true"
                  >
                    {/* Subtle Grid Lines */}
                    <line x1="0" y1="50" x2="560" y2="50" stroke="rgba(56, 189, 248, 0.12)" strokeDasharray="4 6" />
                    <line x1="0" y1="284" x2="560" y2="284" stroke="rgba(56, 189, 248, 0.12)" strokeDasharray="4 6" />
                    
                    {/* Top-Left Tech Corner Bracket */}
                    <path d="M 12 36 L 12 12 L 36 12" stroke="#38bdf8" strokeWidth="2.5" fill="none" />
                    {/* Top-Right Tech Corner Bracket */}
                    <path d="M 524 12 L 548 12 L 548 36" stroke="#38bdf8" strokeWidth="2.5" fill="none" />
                    {/* Bottom-Left Tech Corner Bracket */}
                    <path d="M 12 298 L 12 322 L 36 322" stroke="#38bdf8" strokeWidth="2.5" fill="none" />
                    {/* Bottom-Right Tech Corner Bracket */}
                    <path d="M 524 322 L 548 322 L 548 298" stroke="#38bdf8" strokeWidth="2.5" fill="none" />

                    {/* High-Tech Circuit Traces */}
                    <circle cx="50" cy="12" r="3" fill="#38bdf8" />
                    <circle cx="510" cy="322" r="3" fill="#10b981" />
                  </svg>

                  {/* Vignette Gradient Layer */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(2, 8, 23, 0.45) 0%, transparent 45%), linear-gradient(to right, rgba(2, 8, 23, 0.25) 0%, transparent 20%, transparent 80%, rgba(2, 8, 23, 0.25) 100%)',
                      pointerEvents: 'none',
                      zIndex: 3
                    }}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 1: DEVELOPING THE FUTURE · ORBITAL TECH ECOSYSTEM SHOWCASE        */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#ffffff',
          paddingTop: 'clamp(4rem, 6vw, 5.5rem)',
          paddingBottom: 'clamp(4rem, 6vw, 5.5rem)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="container-wide">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: 'clamp(2.5rem, 5vw, 4.5rem)',
              alignItems: 'center'
            }}
          >
            {/* Left Column: Orbital Tech Ecosystem Visualization (All 20 Technologies Displayed) */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              {/* Scoped Keyframes for Auto Line Animations Only (No spinning icons/text) */}
              <style>{`
                @keyframes orbitSpiralRotate {
                  from { transform: rotate(0deg); }
                  to { transform: rotate(360deg); }
                }
                @keyframes orbitDashFlow {
                  from { stroke-dashoffset: 0; }
                  to { stroke-dashoffset: 360; }
                }
                @keyframes orbitDashFlowRev {
                  from { stroke-dashoffset: 360; }
                  to { stroke-dashoffset: 0; }
                }
                @keyframes spokeLinePulse {
                  0%, 100% { stroke-opacity: 0.12; }
                  50% { stroke-opacity: 0.38; }
                }
                @keyframes centerLinePulse {
                  0% { r: 32px; stroke-opacity: 0.7; }
                  100% { r: 52px; stroke-opacity: 0; }
                }
                @keyframes centerGlowBreathe {
                  0%, 100% { box-shadow: 0 8px 24px rgba(0, 18, 56, 0.08); }
                  50% { box-shadow: 0 12px 28px rgba(62, 143, 42, 0.18); }
                }
              `}</style>

              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: '520px',
                  aspectRatio: '1 / 1',
                  margin: '0 auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {/* SVG Auto-Animated Line Graphics (Lines only animate, icons remain stationary) */}
                <svg
                  viewBox="0 0 520 520"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'none'
                  }}
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="orbitLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#004593" stopOpacity="0.4" />
                      <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#3E8F2A" stopOpacity="0.4" />
                    </linearGradient>
                  </defs>

                  {/* Auto-Animated Spirograph Wave Geometric Lines (Rotates slowly & smoothly) */}
                  <g
                    style={{
                      transformOrigin: '260px 260px',
                      animation: 'orbitSpiralRotate 65s linear infinite'
                    }}
                  >
                    {[...Array(18)].map((_, i) => (
                      <ellipse
                        key={`spiral-${i}`}
                        cx="260"
                        cy="260"
                        rx={185 - (i % 6) * 5}
                        ry={88 + (i % 5) * 9}
                        transform={`rotate(${i * 10} 260 260)`}
                        fill="none"
                        stroke="url(#orbitLineGrad)"
                        strokeWidth="0.85"
                        strokeOpacity={0.22 + (i % 3) * 0.08}
                      />
                    ))}
                  </g>

                  {/* Radiating Connector Lines to Outer Orbit Nodes */}
                  {outerOrbitTools.map((tech, idx) => {
                    const angle = (idx * (360 / outerOrbitTools.length)) - 90;
                    const rad = (angle * Math.PI) / 180;
                    const x2 = 260 + 215 * Math.cos(rad);
                    const y2 = 260 + 215 * Math.sin(rad);
                    const isHovered = hoveredTech?.id === tech.id;

                    return (
                      <line
                        key={`spoke-outer-${tech.id}`}
                        x1="260"
                        y1="260"
                        x2={x2}
                        y2={y2}
                        stroke={isHovered ? tech.color : 'rgba(0, 69, 147, 0.12)'}
                        strokeWidth={isHovered ? 2 : 1}
                        strokeDasharray={isHovered ? 'none' : '4 6'}
                        style={{
                          animation: isHovered ? 'none' : 'spokeLinePulse 4s ease-in-out infinite',
                          transition: 'stroke 0.25s ease, stroke-width 0.25s ease'
                        }}
                      />
                    );
                  })}

                  {/* Radiating Connector Lines to Inner Orbit Nodes */}
                  {innerOrbitTools.map((tech, idx) => {
                    const angle = (idx * (360 / innerOrbitTools.length) + 18) - 90;
                    const rad = (angle * Math.PI) / 180;
                    const x2 = 260 + 140 * Math.cos(rad);
                    const y2 = 260 + 140 * Math.sin(rad);
                    const isHovered = hoveredTech?.id === tech.id;

                    return (
                      <line
                        key={`spoke-inner-${tech.id}`}
                        x1="260"
                        y1="260"
                        x2={x2}
                        y2={y2}
                        stroke={isHovered ? tech.color : 'rgba(62, 143, 42, 0.15)'}
                        strokeWidth={isHovered ? 2 : 1}
                        strokeDasharray={isHovered ? 'none' : '3 5'}
                        style={{
                          animation: isHovered ? 'none' : 'spokeLinePulse 4s ease-in-out infinite',
                          transition: 'stroke 0.25s ease, stroke-width 0.25s ease'
                        }}
                      />
                    );
                  })}

                  {/* Outer Concentric Orbit Track with Auto-Animated Dash Flow */}
                  <circle
                    cx="260"
                    cy="260"
                    r="215"
                    fill="none"
                    stroke="#004593"
                    strokeOpacity="0.20"
                    strokeWidth="1.5"
                    strokeDasharray="6 8"
                    style={{
                      animation: 'orbitDashFlow 28s linear infinite'
                    }}
                  />

                  {/* Inner Concentric Orbit Track with Auto-Animated Reverse Flow */}
                  <circle
                    cx="260"
                    cy="260"
                    r="140"
                    fill="none"
                    stroke="#3E8F2A"
                    strokeOpacity="0.22"
                    strokeWidth="1.5"
                    strokeDasharray="5 7"
                    style={{
                      animation: 'orbitDashFlowRev 24s linear infinite'
                    }}
                  />

                  {/* Center Expanding Pulse Line Ring */}
                  <circle
                    cx="260"
                    cy="260"
                    r="34"
                    fill="none"
                    stroke="var(--brand-primary, #3E8F2A)"
                    strokeWidth="1.5"
                    style={{
                      animation: 'centerLinePulse 2.8s cubic-bezier(0.2, 0.8, 0.2, 1) infinite'
                    }}
                  />
                </svg>

                {/* Outer Orbit Tech Badges (10 Flagship Tools, Balanced & Stationary) */}
                {outerOrbitTools.map((tech, idx) => {
                  const angle = (idx * (360 / outerOrbitTools.length)) - 90;
                  const rad = (angle * Math.PI) / 180;
                  const radiusPercent = 41.35; // 215 / 520
                  const x = 50 + radiusPercent * Math.cos(rad);
                  const y = 50 + radiusPercent * Math.sin(rad);

                  const isHovered = hoveredTech?.id === tech.id;

                  return (
                    <div
                      key={tech.id}
                      onMouseEnter={() => setHoveredTech(tech)}
                      onMouseLeave={() => setHoveredTech(null)}
                      title={`${tech.name} · ${tech.role}`}
                      style={{
                        position: 'absolute',
                        left: `${x}%`,
                        top: `${y}%`,
                        transform: `translate(-50%, -50%) scale(${isHovered ? 1.22 : 1})`,
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        backgroundColor: '#ffffff',
                        border: isHovered ? `2px solid ${tech.color}` : '1.5px solid #e2e8f0',
                        boxShadow: isHovered
                          ? `0 12px 28px ${tech.color}45, 0 4px 12px rgba(0, 18, 56, 0.12)`
                          : '0 6px 18px rgba(0, 18, 56, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                        zIndex: isHovered ? 25 : 10
                      }}
                    >
                      {tech.svgIcon}
                    </div>
                  );
                })}

                {/* Inner Orbit Tech Badges (10 Foundation Engines, Staggered at 18° for Zero Overlap) */}
                {innerOrbitTools.map((tech, idx) => {
                  const angle = (idx * (360 / innerOrbitTools.length) + 18) - 90;
                  const rad = (angle * Math.PI) / 180;
                  const radiusPercent = 26.92; // 140 / 520
                  const x = 50 + radiusPercent * Math.cos(rad);
                  const y = 50 + radiusPercent * Math.sin(rad);

                  const isHovered = hoveredTech?.id === tech.id;

                  return (
                    <div
                      key={tech.id}
                      onMouseEnter={() => setHoveredTech(tech)}
                      onMouseLeave={() => setHoveredTech(null)}
                      title={`${tech.name} · ${tech.role}`}
                      style={{
                        position: 'absolute',
                        left: `${x}%`,
                        top: `${y}%`,
                        transform: `translate(-50%, -50%) scale(${isHovered ? 1.22 : 1})`,
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        backgroundColor: '#ffffff',
                        border: isHovered ? `2px solid ${tech.color}` : '1.5px solid #e2e8f0',
                        boxShadow: isHovered
                          ? `0 10px 24px ${tech.color}40, 0 4px 10px rgba(0, 18, 56, 0.1)`
                          : '0 4px 14px rgba(0, 18, 56, 0.06)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                        zIndex: isHovered ? 25 : 9
                      }}
                    >
                      {tech.svgIcon}
                    </div>
                  );
                })}

                {/* Sleek Minimal Central Hub with HexaLearn Favicon Logo */}
                <div
                  style={{
                    position: 'relative',
                    zIndex: 15,
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    backgroundColor: '#ffffff',
                    border: hoveredTech
                      ? `2.5px solid ${hoveredTech.color}`
                      : '2px solid rgba(0, 69, 147, 0.16)',
                    boxShadow: hoveredTech
                      ? `0 12px 30px ${hoveredTech.color}40, 0 4px 12px rgba(0, 18, 56, 0.1)`
                      : '0 8px 24px rgba(0, 18, 56, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    animation: 'centerGlowBreathe 3s ease-in-out infinite'
                  }}
                >
                  {hoveredTech ? (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {hoveredTech.svgIcon}
                    </div>
                  ) : (
                    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img
                        src={getAppUrl('hexalearn-favicon.png')}
                        alt="HexaLearn Technology Core"
                        style={{
                          width: '36px',
                          height: '36px',
                          objectFit: 'contain',
                          display: 'block'
                        }}
                      />
                      {/* Active Status Beacon */}
                      <span
                        style={{
                          position: 'absolute',
                          top: -3,
                          right: -3,
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          backgroundColor: '#10b981',
                          boxShadow: '0 0 6px #10b981'
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Floating Context Tooltip on Hover */}
                {hoveredTech && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 'calc(50% + 46px)',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      zIndex: 20,
                      backgroundColor: 'rgba(2, 8, 23, 0.92)',
                      backdropFilter: 'blur(8px)',
                      color: '#ffffff',
                      padding: '0.35rem 0.85rem',
                      borderRadius: 'var(--radius-full, 9999px)',
                      border: `1px solid ${hoveredTech.color}60`,
                      boxShadow: '0 8px 22px rgba(0, 0, 0, 0.25)',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      whiteSpace: 'nowrap',
                      pointerEvents: 'none'
                    }}
                  >
                    <span style={{ color: hoveredTech.color, marginRight: '0.35rem' }}>●</span>
                    {hoveredTech.name} · {hoveredTech.category}
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: "Developing the future" & Full Tech Stack (Matching Reference) */}
            <div>
              {/* Eyebrow Badge Pill */}
              <div
                className="badge-pill"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontWeight: 800,
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-full, 9999px)',
                  backgroundColor: 'rgba(0, 69, 147, 0.08)',
                  color: 'var(--brand-primary, #3E8F2A)',
                  border: '1px solid rgba(0, 69, 147, 0.18)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '1rem'
                }}
              >
                <Cpu size={14} color="var(--brand-primary, #3E8F2A)" />
                <span>TECHNOLOGY ECOSYSTEM</span>
              </div>

              {/* Heading (Exact match with reference image: "Developing the future") */}
              <h2
                style={{
                  fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                  fontWeight: 800,
                  color: 'var(--brand-navy-950, #001238)',
                  lineHeight: 1.2,
                  letterSpacing: '-0.025em',
                  margin: '0 0 1.25rem'
                }}
              >
                Developing the{' '}
               
                  future
                
              </h2>

              {/* Description Paragraph (Exact match with reference image content & style) */}
              <p
                style={{
                  fontSize: 'clamp(0.95rem, 1.25vw, 1.08rem)',
                  color: 'var(--text-secondary, #475569)',
                  lineHeight: 1.65,
                  margin: '0 0 1.75rem',
                  maxWidth: '680px'
                }}
              >
                Top class front-end technology, to build frictionless, custom web and mobile applications which create extensive capabilities and cover all needs. Remarkable back-end development services are designed with the best industry standards and people with huge knowledge to build tailored and flexible solutions.
              </p>

              {/* Tech Category Filter Tabs */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  flexWrap: 'wrap',
                  marginBottom: '1.25rem'
                }}
              >
                {['All', 'Frontend & UI', 'Backend & CMS', 'Cloud & DevOps', 'Mobile Apps'].map((cat) => {
                  const isActive = techCategoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setTechCategoryFilter(cat)}
                      style={{
                        padding: '0.35rem 0.85rem',
                        borderRadius: 'var(--radius-full, 9999px)',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        border: isActive ? '1.5px solid var(--brand-primary, #3E8F2A)' : '1px solid var(--border-light, #e2e8f0)',
                        backgroundColor: isActive ? 'var(--brand-primary, #3E8F2A)' : '#ffffff',
                        color: isActive ? '#ffffff' : 'var(--text-secondary, #475569)',
                        cursor: 'pointer',
                        transition: 'all 0.18s ease'
                      }}
                    >
                      {cat} {cat === 'All' ? `(${allTechnologies.length})` : ''}
                    </button>
                  );
                })}
              </div>

              {/* Interactive Technology Chips Grid (All 20 Technologies) */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(135px, 1fr))',
                  gap: '0.65rem',
                  marginBottom: '2rem'
                }}
              >
                {filteredTechList.map((tech) => {
                  const isHovered = hoveredTech?.id === tech.id;
                  return (
                    <div
                      key={tech.id}
                      onMouseEnter={() => setHoveredTech(tech)}
                      onMouseLeave={() => setHoveredTech(null)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        padding: '0.55rem 0.75rem',
                        borderRadius: '10px',
                        backgroundColor: isHovered ? tech.bgColor : 'var(--bg-secondary, #f8fafc)',
                        border: isHovered ? `1px solid ${tech.color}` : '1px solid var(--border-light, #e2e8f0)',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        transform: isHovered ? 'translateY(-2px)' : 'none',
                        boxShadow: isHovered ? '0 6px 14px rgba(0, 18, 56, 0.08)' : 'none'
                      }}
                    >
                      <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center' }}>
                        {tech.svgIcon}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', lineHeight: 1.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {tech.name}
                        </div>
                        <div style={{ fontSize: '0.68rem', color: 'var(--text-muted, #64748b)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {tech.experienceYears}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CTA Action Button (Matching Reference: "see our technology stack") */}
              <div>
                {/* <button
                  onClick={() => onOpenConsultation?.('Full-Stack Enterprise Technology Consultation')}
                  className="btn btn-primary"
                  style={{
                    fontSize: '15.2px',
                    fontWeight: 700,
                    borderRadius: 'var(--radius-full, 9999px)',
                    padding: '0.75rem 1.85rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    backgroundColor: 'var(--brand-primary, #3E8F2A)',
                    borderColor: 'var(--brand-primary, #3E8F2A)',
                    color: '#ffffff',
                    cursor: 'pointer',
                    boxShadow: '0 8px 20px rgba(62, 143, 42, 0.25)',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 12px 25px rgba(62, 143, 42, 0.35)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(62, 143, 42, 0.25)';
                  }}
                >
                  <span>see our technology stack</span>
                  <ArrowRight size={15} />
                </button> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: FILTERABLE SOFTWARE SOLUTIONS DIRECTORY (CATALOG)             */}
      {/* ========================================================================= */}
      <section
        style={{
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)'
        }}
      >
        <div className="container-wide">
          {/* Controls Bar: Search Input + Result Counter */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              marginBottom: 'clamp(2rem, 3.5vw, 3.25rem)'
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1.25rem'
              }}
            >
              <div>
                <div
                  className="badge-pill"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    fontWeight: 800,
                    padding: '0.35rem 0.85rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(0, 69, 147, 0.08)',
                    color: 'var(--brand-primary, #3E8F2A)',
                    border: '1px solid rgba(0, 69, 147, 0.18)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: '0.85rem'
                  }}
                >
                  <Server size={14} color="var(--brand-primary, #3E8F2A)" />
                  <span>PRODUCTION REPOSITORY</span>
                </div>
                <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', lineHeight: 1.2, letterSpacing: '-0.025em', margin: 0 }}>
                  Live software solutions catalog ({filteredDemos.length} builds)
                </h2>
              </div>

              {/* Search Bar */}
              <div
                style={{
                  position: 'relative',
                  minWidth: '280px',
                  maxWidth: '380px',
                  width: '100%'
                }}
              >
                <Search
                  size={18}
                  color="var(--text-muted, #94a3b8)"
                  style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type="text"
                  placeholder="Filter by tech stack, pattern, or keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem 1rem 0.65rem 2.65rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    border: '1.5px solid var(--border-light, #cbd5e1)',
                    backgroundColor: '#ffffff',
                    fontSize: '0.85rem',
                    color: 'var(--brand-navy-950, #001238)',
                    outline: 'none',
                    transition: 'border-color 0.2s ease'
                  }}
                  onFocus={(e) => e.currentTarget.style.borderColor = 'var(--brand-blue-600, #004593)'}
                  onBlur={(e) => e.currentTarget.style.borderColor = 'var(--border-light, #cbd5e1)'}
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                flexWrap: 'wrap'
              }}
            >
              {SOFTWARE_DEMO_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    style={{
                      padding: '0.45rem 1rem',
                      borderRadius: 'var(--radius-full, 9999px)',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      border: isSelected ? '1.5px solid var(--brand-blue-600, #004593)' : '1.5px solid var(--border-light, #e2e8f0)',
                      backgroundColor: isSelected ? 'var(--brand-blue-600, #004593)' : '#ffffff',
                      color: isSelected ? '#ffffff' : 'var(--text-secondary, #475569)',
                      cursor: 'pointer',
                      transition: 'all 0.18s ease'
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Demos Responsive Grid */}
          {filteredDemos.length > 0 ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
                gap: '1.75rem'
              }}
            >
              {filteredDemos.map((demo) => (
                <div
                  key={demo.id}
                  // onClick={() => setSelectedDemoModal(demo)}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    border: '1.5px solid var(--border-light, #e2e8f0)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    position: 'relative',
                    boxShadow: '0 4px 16px rgba(0, 18, 56, 0.04)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = demo.accentColor;
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 16px 32px rgba(0, 18, 56, 0.10)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 18, 56, 0.04)';
                  }}
                >
                  {/* Card Image Banner */}
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      height: '200px',
                      backgroundColor: '#030a1c',
                      overflow: 'hidden'
                    }}
                  >
                    {demo.imageUrl ? (
                      <img
                        src={getAppUrl(demo.imageUrl)}
                        alt={demo.title}
                        loading="lazy"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block',
                          transition: 'transform 0.4s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'scale(1.05)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'scale(1)';
                        }}
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (!target.dataset.triedFallback) {
                            target.dataset.triedFallback = 'true';
                            const raw = demo.imageUrl || '';
                            const fallbackUrl = raw.startsWith('/') ? raw.slice(1) : `/${raw}`;
                            target.src = fallbackUrl;
                            return;
                          }
                          // Fallback to stylized abstract background if image path fails
                          target.style.display = 'none';
                          const parent = target.parentElement;
                          if (parent) {
                            parent.style.background = demo.thumbnailGradient || 'linear-gradient(135deg, #001238 0%, #0369a1 100%)';
                          }
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          width: '100%',
                          height: '100%',
                          background: demo.thumbnailGradient || 'linear-gradient(135deg, #001238 0%, #0369a1 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <Server size={38} color="rgba(255, 255, 255, 0.35)" />
                      </div>
                    )}

                    {/* Gradient Overlay for visual polish */}
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(0, 12, 34, 0.6) 0%, transparent 60%)',
                        pointerEvents: 'none'
                      }}
                    />

                    {/* Concise Clean Badge on top-left (Zero Overlap Guaranteed) */}
                    <span
                      style={{
                        position: 'absolute',
                        top: '0.85rem',
                        left: '0.85rem',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        padding: '0.25rem 0.65rem',
                        borderRadius: 'var(--radius-full, 9999px)',
                        backgroundColor: 'rgba(0, 12, 34, 0.88)',
                        backdropFilter: 'blur(6px)',
                        color: '#ffffff',
                        border: '1px solid rgba(255, 255, 255, 0.25)',
                        letterSpacing: '0.04em'
                      }}
                    >
                      {demo.shortBadge}
                    </span>

                    {/* Sleek Live Indicator on top-right (Zero Overlap Guaranteed) */}
                    <span
                      style={{
                        position: 'absolute',
                        top: '0.85rem',
                        right: '0.85rem',
                        fontSize: '0.70rem',
                        fontWeight: 700,
                        padding: '0.22rem 0.55rem',
                        borderRadius: 'var(--radius-full, 9999px)',
                        backgroundColor: 'rgba(2, 8, 23, 0.85)',
                        backdropFilter: 'blur(6px)',
                        border: '1px solid rgba(16, 185, 129, 0.4)',
                        color: '#ffffff',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem'
                      }}
                    >
                      <span
                        style={{
                          width: '5px',
                          height: '5px',
                          borderRadius: '50%',
                        flexShrink: 0,
                          backgroundColor: '#10b981',
                          boxShadow: '0 0 6px #10b981',
                          display: 'inline-block'
                        }}
                      />
                      <span>Live</span>
                    </span>
                  </div>

                  {/* Card Content Body */}
                  <div
                    style={{
                      padding: '1.4rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      flex: 1
                    }}
                  >
                    <div>
                      {/* Non-overlapping Metadata Row */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: '0.55rem',
                          gap: '0.5rem',
                          flexWrap: 'nowrap'
                        }}
                      >
                        <span
                          style={{
                            fontSize: '0.74rem',
                            fontWeight: 700,
                            color: demo.accentColor,
                            letterSpacing: '0.02em',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}
                        >
                          {demo.category}
                        </span>
                        <span
                          style={{
                            fontSize: '0.72rem',
                            fontFamily: 'monospace',
                            color: 'var(--text-muted, #64748b)',
                            whiteSpace: 'nowrap',
                            flexShrink: 0
                          }}
                        >
                          {demo.throughputOrScale}
                        </span>
                      </div>

                      {/* Card Title (Sentence case) */}
                      <h3
                        style={{
                          fontSize: 'clamp(1.15rem, 1.8vw, 1.35rem)',
                          fontWeight: 700,
                          color: 'var(--brand-navy-950, #001238)',
                          lineHeight: 1.3,
                          margin: '0 0 0.65rem'
                        }}
                      >
                        {demo.title}
                      </h3>

                      {/* Description */}
                      <p
                        style={{
                          fontSize: '0.88rem',
                          color: 'var(--text-secondary, #475569)',
                          lineHeight: 1.6,
                          margin: '0 0 1.15rem'
                        }}
                      >
                        {demo.description}
                      </p>
                    </div>

                    <div>
                      {/* Tech Stack Pills */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.25rem' }}>
                        {demo.techStack.map((tech) => (
                          <span
                            key={tech}
                            style={{
                              fontSize: '0.72rem',
                              fontWeight: 600,
                              padding: '0.2rem 0.5rem',
                              borderRadius: '4px',
                              backgroundColor: 'var(--bg-secondary, #f1f5f9)',
                              color: 'var(--brand-navy-950, #001238)',
                              border: '1px solid var(--border-light, #e2e8f0)'
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action Buttons Row */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          paddingTop: '0.85rem',
                          borderTop: '1px solid var(--border-light, #e2e8f0)',
                          gap: '0.75rem',
                          flexWrap: 'wrap'
                        }}
                      >
                        {/* Direct Play Live Demo Button */}
                        {demo.demoUrl ? (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(demo.demoUrl, '_blank', 'noopener,noreferrer');
                            }}
                            className="btn btn-primary"
                            style={{
                              fontSize: '13.5px',
                              fontWeight: 700,
                              borderRadius: 'var(--radius-full, 9999px)',
                              padding: '0.45rem 1rem',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.45rem',
                              backgroundColor: 'var(--brand-primary, #3E8F2A)',
                              borderColor: 'var(--brand-primary, #3E8F2A)',
                              color: '#ffffff',
                              cursor: 'pointer'
                            }}
                          >
                            <Play size={13} fill="#ffffff" />
                            <span>Launch demo</span>
                            <ExternalLink size={12} />
                          </button>
                        ) : null}

                        {/* Inspect Details Button */}
                        {/* <button
                          onClick={() => setSelectedDemoModal(demo)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            fontSize: '0.82rem',
                            fontWeight: 700,
                            color: 'var(--brand-blue-600, #004593)',
                            background: 'none',
                            border: 'none',
                            padding: '0.45rem 0.2rem',
                            cursor: 'pointer'
                          }}
                        >
                          <span>Inspect details</span>
                          <ArrowRight size={13} />
                        </button> */}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              style={{
                textAlign: 'center',
                padding: '4rem 2rem',
                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                borderRadius: '16px',
                border: '1px solid var(--border-light, #e2e8f0)'
              }}
            >
              <Server size={36} color="var(--brand-blue-600, #004593)" style={{ margin: '0 auto 1rem' }} />
              <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', marginBottom: '0.5rem' }}>
                No software builds found
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #475569)', margin: '0 0 1.5rem' }}>
                Try selecting another category or clear your search terms.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All Solutions');
                  setSearchQuery('');
                }}
                className="btn btn-secondary"
                style={{ fontSize: '15.2px', fontWeight: 700, borderRadius: 'var(--radius-full, 9999px)', padding: '0.65rem 1.45rem' }}
              >
                Reset all filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: ENGINEERING RIGOR & SLA BENCHMARK MATRIX                       */}
      {/* ========================================================================= */}
    
<section className="engineering-visual-section">
  <style>{`
    .engineering-visual-section {
      padding: clamp(3.5rem, 5.5vw, 5rem) 0;
      background: #ffffff;
      border-top: 1px solid #edf0f4;
      border-bottom: 1px solid #edf0f4;
      overflow: hidden;
    }

    .ev-layout {
      display: grid;
      grid-template-columns: minmax(0, .88fr) minmax(0, 1.12fr);
      gap: clamp(35px, 5vw, 75px);
      align-items: center;
    }

    .ev-copy { min-width: 0; }

    .ev-copy h2 {
      font-size: clamp(2rem, 3.5vw, 2.75rem);
      line-height: 1.18;
      letter-spacing: -0.025em;
      font-weight: 800;
      color: var(--brand-navy-950, #001238);
      margin: 0 0 1rem;
    }

    .ev-copy > p {
      font-size: clamp(1rem, 1.2vw, 1.125rem);
      line-height: 1.65;
      color: var(--text-secondary, #475569);
      margin: 0 0 2rem;
      max-width: 580px;
    }

    .ev-metrics {
      border-top: 1px solid #e7ecf2;
    }

    .ev-metric {
      display: grid;
      grid-template-columns: 90px minmax(0, 1fr) 25px;
      align-items: center;
      gap: 13px;
      padding: 17px 0;
      border-bottom: 1px solid #e7ecf2;
    }

    .ev-value {
      color: #001238;
      font-family: var(--font-display, Outfit);
      font-size: 25px;
      font-weight: 800;
      letter-spacing: -.04em;
      white-space: nowrap;
    }

    .ev-metric-title {
      font-size: 12px;
      color: #001238;
      font-weight: 800;
      margin-bottom: 4px;
    }

    .ev-metric-desc {
      font-size: 11px;
      color: #8290a4;
      line-height: 1.5;
    }

    .ev-check {
      color: #67C84A;
      display: flex;
      justify-content: flex-end;
    }

    .ev-illustration {
      position: relative;
      min-width: 0;
      background: #f7fafc;
      border: 1px solid #e6edf3;
      border-radius: 18px;
      overflow: hidden;
      padding: 16px;
      box-shadow: 0 15px 45px rgba(0,18,56,.055);
    }

    .ev-illustration:before {
      content: "";
      position: absolute;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(103,200,74,.12), transparent 70%);
      top: 50%;
      left: 50%;
      transform: translate(-50%,-50%);
      pointer-events: none;
    }

    .ev-svg {
      display: block;
      position: relative;
      width: 100%;
      height: auto;
    }

    .ev-svg .ev-dash {
      stroke-dasharray: 6 7;
      animation: ev-flow 22s linear infinite;
    }

    .ev-svg .ev-pulse {
      transform-box: fill-box;
      transform-origin: center;
      animation: ev-pulse 3s ease-in-out infinite;
    }

    .ev-svg .ev-float {
      animation: ev-float 4s ease-in-out infinite;
    }

    @keyframes ev-flow {
      to { stroke-dashoffset: -150; }
    }

    @keyframes ev-pulse {
      50% { opacity: .45; }
    }

    @keyframes ev-float {
      50% { transform: translateY(-5px); }
    }

    .ev-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
      border-top: 1px solid #e7ecf2;
      margin-top: 26px;
      padding-top: 20px;
    }

    .ev-bottom-label {
      color: #7b899e;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: .08em;
    }

    .ev-bottom-items {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }

    .ev-bottom-items span {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: #34445b;
      font-size: 11px;
      font-weight: 700;
    }

    .ev-bottom-items i {
      width: 6px;
      height: 6px;
      background: #67C84A;
      border-radius: 50%;
    }

    @media(max-width: 850px) {
      .ev-layout {
        grid-template-columns: 1fr;
        gap: 35px;
      }

      .ev-copy > p {
        max-width: 650px;
      }

      .ev-illustration {
        max-width: 650px;
        width: 100%;
        margin: auto;
      }
    }

    @media(max-width: 500px) {
      .ev-metric {
        grid-template-columns: 78px minmax(0,1fr) 20px;
        gap: 9px;
      }

      .ev-value { font-size: 21px; }

      .ev-metric-title { font-size: 11px; }

      .ev-metric-desc { font-size: 10px; }

      .ev-illustration { padding: 8px; }

      .ev-bottom-items { gap: 10px; }
    }

    @media(prefers-reduced-motion: reduce) {
      .ev-svg .ev-dash,
      .ev-svg .ev-pulse,
      .ev-svg .ev-float {
        animation: none;
      }
    }
  `}</style>

  <div className="container-wide">

    <div className="ev-layout">

      {/* LEFT: ENGINEERING PERFORMANCE */}
      <div className="ev-copy">

        <div
          className="badge-pill"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            fontWeight: 800,
            padding: '0.35rem 0.85rem',
            borderRadius: 'var(--radius-full, 9999px)',
            backgroundColor: 'rgba(0, 69, 147, 0.08)',
            color: 'var(--brand-primary, #3E8F2A)',
            border: '1px solid rgba(0, 69, 147, 0.18)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '1rem'
          }}
        >
          <Activity size={14} color="var(--brand-primary, #3E8F2A)" />
          <span>ENGINEERING EXCELLENCE</span>
        </div>

        <h2>
          Engineering rigor &amp; enterprise SLAs
        </h2>

        <p>
          Every layer of enterprise software is engineered
          with measurable performance standards, rigorous
          testing and security-focused delivery practices.
        </p>

        <div className="ev-metrics">

          <div className="ev-metric">
            <div className="ev-value">&lt;12ms</div>
            <div>
              <div className="ev-metric-title">API response time</div>
              <div className="ev-metric-desc">
                P99 latency across distributed services
              </div>
            </div>
            <div className="ev-check">
              <CheckCircle2 size={18}/>
            </div>
          </div>

          <div className="ev-metric">
            <div className="ev-value">&gt;94%</div>
            <div>
              <div className="ev-metric-title">Automated test coverage</div>
              <div className="ev-metric-desc">
                Unit, integration and contract testing
              </div>
            </div>
            <div className="ev-check">
              <CheckCircle2 size={18}/>
            </div>
          </div>

          <div className="ev-metric">
            <div className="ev-value">99.99%</div>
            <div>
              <div className="ev-metric-title">Availability target</div>
              <div className="ev-metric-desc">
                Designed for resilient service delivery
              </div>
            </div>
            <div className="ev-check">
              <CheckCircle2 size={18}/>
            </div>
          </div>

          <div className="ev-metric">
            <div className="ev-value">SOC 2</div>
            <div>
              <div className="ev-metric-title">Security governance</div>
              <div className="ev-metric-desc">
                SOC 2 and {iso27001Label} practices
              </div>
            </div>
            <div className="ev-check">
              <ShieldCheck size={19}/>
            </div>
          </div>

        </div>
      </div>

      {/* RIGHT: CUSTOM PURE SVG ILLUSTRATION */}
      <div className="ev-illustration">

        <svg
          className="ev-svg"
          viewBox="0 0 620 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Enterprise software performance, security and engineering architecture illustration"
        >
          <defs>
            <linearGradient id="ev-shield" x1="235" y1="115" x2="385" y2="330" gradientUnits="userSpaceOnUse">
              <stop stopColor="#67C84A"/>
              <stop offset="1" stopColor="#2D923C"/>
            </linearGradient>

            <linearGradient id="ev-line" x1="100" y1="200" x2="510" y2="300" gradientUnits="userSpaceOnUse">
              <stop stopColor="#67C84A"/>
              <stop offset="1" stopColor="#00D2D4"/>
            </linearGradient>

            <linearGradient id="ev-panel" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#ffffff"/>
              <stop offset="1" stopColor="#edf4f9"/>
            </linearGradient>

            <filter id="ev-shadow" x="-30%" y="-30%" width="160%" height="170%">
              <feDropShadow dx="0" dy="8" stdDeviation="9" floodColor="#001238" floodOpacity=".10"/>
            </filter>

            <pattern id="ev-dots" width="17" height="17" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#b9cbd9"/>
            </pattern>
          </defs>

          {/* BACKGROUND DETAILS */}
          <circle cx="310" cy="232" r="180" fill="url(#ev-dots)" opacity=".42"/>
          <circle cx="310" cy="232" r="164" stroke="#dce8ed" strokeWidth="1" strokeDasharray="3 8"/>
          <circle cx="310" cy="232" r="126" stroke="#dce8ed" strokeWidth="1.5"/>

          {/* CONNECTED SYSTEM PATHS */}
          <g stroke="url(#ev-line)" strokeWidth="2" strokeLinecap="round">
            <path className="ev-dash" d="M310 222 L115 105 L78 105"/>
            <path className="ev-dash" d="M310 222 L505 105 L545 105"/>
            <path className="ev-dash" d="M310 255 L115 365 L78 365"/>
            <path className="ev-dash" d="M310 255 L505 365 L545 365"/>
          </g>

          {/* NODE CONNECTION DOTS */}
          <g fill="#67C84A">
            <circle cx="115" cy="105" r="5"/>
            <circle cx="505" cy="105" r="5"/>
            <circle cx="115" cy="365" r="5"/>
            <circle cx="505" cy="365" r="5"/>
          </g>

          {/* CENTRAL SHIELD */}
          <g filter="url(#ev-shadow)">
            <circle cx="310" cy="235" r="105" fill="#eaf6e6" stroke="#d5ebcc" strokeWidth="1.5"/>
            <circle cx="310" cy="235" r="89" fill="#ffffff" stroke="#dbe9d4" strokeWidth="2"/>
            <path
              d="M310 153 L367 177 V224 C367 271 343 303 310 322 C277 303 253 271 253 224 V177 L310 153Z"
              fill="url(#ev-shield)"
            />
            {/* HexaLearn Brand Icon Emblem inside Central Security Shield */}
            <circle cx="310" cy="235" r="38" fill="#ffffff" stroke="rgba(255, 255, 255, 0.95)" strokeWidth="2"/>
            <image
              href={getAppUrl('hexalearn-favicon.png')}
              xlinkHref={getAppUrl('hexalearn-favicon.png')}
              x="287"
              y="209"
              width="52"
              height="52"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>

          {/* CENTRAL TEXT */}
          <text x="310" y="344" textAnchor="middle" fill="#001238" fontSize="12" fontWeight="800" letterSpacing="1.5">
            ENGINEERED FOR TRUST
          </text>

          {/* TOP LEFT: LATENCY */}
          <g className="ev-float" filter="url(#ev-shadow)">
            <rect x="13" y="46" width="168" height="108" rx="12" fill="url(#ev-panel)" stroke="#dce7ef"/>
            <rect x="27" y="60" width="31" height="31" rx="8" fill="#eaf6e6"/>
            <path d="M42 67 V75 L48 80" stroke="#3b972f" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="42" cy="76" r="11" stroke="#3b972f" strokeWidth="2"/>
            <text x="27" y="113" fill="#8290a4" fontSize="10" fontWeight="700" letterSpacing=".8">API LATENCY</text>
            <text x="27" y="139" fill="#001238" fontSize="24" fontWeight="800">&lt;12ms</text>
          </g>

          {/* TOP RIGHT: TESTING */}
          <g className="ev-float" style={{animationDelay:".6s"}} filter="url(#ev-shadow)">
            <rect x="439" y="46" width="168" height="108" rx="12" fill="url(#ev-panel)" stroke="#dce7ef"/>
            <rect x="453" y="60" width="31" height="31" rx="8" fill="#e4f6f6"/>
            <path d="M461 76 L468 83 L478 68" stroke="#00999f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <text x="453" y="113" fill="#8290a4" fontSize="10" fontWeight="700" letterSpacing=".8">TEST COVERAGE</text>
            <text x="453" y="139" fill="#001238" fontSize="24" fontWeight="800">&gt;94%</text>
          </g>

          {/* BOTTOM LEFT: UPTIME */}
          <g className="ev-float" style={{animationDelay:"1s"}} filter="url(#ev-shadow)">
            <rect x="13" y="329" width="168" height="108" rx="12" fill="url(#ev-panel)" stroke="#dce7ef"/>
            <rect x="27" y="343" width="31" height="31" rx="8" fill="#eaf6e6"/>
            <path d="M33 358 L39 364 L51 351" stroke="#3b972f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <text x="27" y="396" fill="#8290a4" fontSize="10" fontWeight="700" letterSpacing=".8">AVAILABILITY</text>
            <text x="27" y="422" fill="#001238" fontSize="24" fontWeight="800">99.99%</text>
          </g>

          {/* BOTTOM RIGHT: SECURITY */}
          <g className="ev-float" style={{animationDelay:"1.5s"}} filter="url(#ev-shadow)">
            <rect x="439" y="329" width="168" height="108" rx="12" fill="url(#ev-panel)" stroke="#dce7ef"/>
            <rect x="453" y="343" width="31" height="31" rx="8" fill="#eaf6e6"/>
            <path d="M468 348 L477 352 V359 C477 366 472 370 468 372 C463 370 459 366 459 359 V352Z" stroke="#3b972f" strokeWidth="2" fill="none"/>
            <text x="453" y="396" fill="#8290a4" fontSize="10" fontWeight="700" letterSpacing=".8">GOVERNANCE</text>
            <text x="453" y="422" fill="#001238" fontSize="24" fontWeight="800">SOC 2</text>
          </g>

          {/* ORBITING PULSE MARKERS */}
          <circle className="ev-pulse" cx="310" cy="71" r="5" fill="#00D2D4"/>
          <circle className="ev-pulse" cx="310" cy="71" r="11" stroke="#00D2D4" opacity=".4"/>
          <circle className="ev-pulse" cx="310" cy="400" r="5" fill="#67C84A"/>
          <circle className="ev-pulse" cx="310" cy="400" r="11" stroke="#67C84A" opacity=".4"/>

          {/* SMALL TECHNICAL LABELS */}
          <text x="310" y="24" textAnchor="middle" fill="#8290a4" fontSize="9" fontWeight="700" letterSpacing="1.6">
            PERFORMANCE MONITORING
          </text>

          <text x="310" y="465" textAnchor="middle" fill="#8290a4" fontSize="9" fontWeight="700" letterSpacing="1.5">
            QUALITY · RELIABILITY · SECURITY
          </text>
        </svg>

      </div>
    </div>

    {/* BOTTOM ENGINEERING PRINCIPLES */}
    <div className="ev-bottom">
      <div className="ev-bottom-label">
        ENGINEERING PRIORITIES
      </div>

      <div className="ev-bottom-items">
        <span><i/> Performance</span>
        <span><i/> Quality assurance</span>
        <span><i/> Reliability</span>
        <span><i/> Security governance</span>
      </div>
    </div>

  </div>
</section>


      {/* ========================================================================= */}
      {/* 04. CONVERSION CTA: PROTOTYPE DISCOVERY SPRINT                            */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: 'var(--brand-navy-950, #000c22)',
          backgroundImage: `
            radial-gradient(circle at 50% 50%, rgba(14, 165, 233, 0.15) 0%, transparent 60%),
            linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 32px 32px, 32px 32px',
          color: '#ffffff',
          paddingTop: 'clamp(4rem, 6vw, 6rem)',
          paddingBottom: 'clamp(4rem, 6vw, 6rem)',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative'
        }}
      >
        <div className="container-wide">
          <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>
            {/* Eyebrow Badge Pill */}
            <div
              className="badge-pill dark"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontWeight: 800,
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: 'rgba(73, 164, 41, 0.14)',
                color: 'var(--brand-accent-vibrant, #67C84A)',
                border: '1px solid rgba(73, 164, 41, 0.35)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '1rem'
              }}
            >
              <Cpu size={14} color="var(--brand-accent-vibrant, #67C84A)" />
              <span>RAPID ENGINEERING DISCOVERY POD</span>
            </div>

            {/* Section H2 Heading (Strict clamp(2rem, 3.5vw, 2.75rem), Sentence case) */}
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                color: '#ffffff',
                marginBottom: '1rem',
                lineHeight: 1.18,
                fontWeight: 800
              }}
            >
              Need a proof-of-concept software prototype for your enterprise?
            </h2>

            {/* Section Description */}
            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-inverse-muted, #94a3b8)',
                marginBottom: '2.5rem',
                lineHeight: 1.65,
                maxWidth: '720px',
                marginLeft: 'auto',
                marginRight: 'auto'
              }}
            >
              Our dedicated engineering squads can deliver a containerized architecture proof-of-concept with interactive API contracts in 5 business days.
            </p>

            {/* Direct Conversion Actions */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1.25rem'
              }}
            >
              {/* Primary Action Button (Strict 15.2px standard, radius-full, Sentence case) */}
              <button
                onClick={() => onOpenConsultation?.('Software Architecture & Prototype Discovery')}
                className="btn btn-primary"
                style={{
                  padding: '0.85rem 2.25rem',
                  fontSize: '15.2px',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-full, 9999px)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  cursor: 'pointer'
                }}
              >
                <span>Request custom software scope</span>
                <ArrowRight size={16} />
              </button>

              {/* Secondary Communication Channels */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '1rem',
                  flexWrap: 'wrap'
                }}
              >
                <a
                  href="mailto:contact-us@hexalearn.com"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.8rem 1.6rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1.5px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Mail size={16} color="#38bdf8" />
                  <span>contact-us@hexalearn.com</span>
                </a>

                <a
                  href="tel:+919938339054"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.8rem 1.6rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1.5px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Phone size={16} color="#38bdf8" />
                  <span>+91-993-833-9054</span>
                </a>
              </div>
            </div>

            {/* Trust and Governance Guarantee */}
            <div
              style={{
                marginTop: '2.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1.5rem',
                flexWrap: 'wrap',
                fontSize: '0.82rem',
                color: 'rgba(255, 255, 255, 0.72)'
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle2 size={15} color="var(--brand-accent-vibrant, #67C84A)" />
                <span>Zero lock-in</span>
              </span>
              <span style={{ color: 'rgba(255, 255, 255, 0.25)' }}>•</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <ShieldCheck size={15} color="var(--brand-accent-vibrant, #67C84A)" />
                <span>Full NDA protected</span>
              </span>
              <span style={{ color: 'rgba(255, 255, 255, 0.25)' }}>•</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Award size={15} color="var(--brand-accent-vibrant, #67C84A)" />
                <span>100% Client IP</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Detail Modal with Direct Launch & Architecture Deep Dive */}
      {selectedDemoModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 12, 34, 0.75)',
            backdropFilter: 'blur(6px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
          onClick={() => setSelectedDemoModal(null)}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '20px',
              maxWidth: '680px',
              width: '100%',
              overflow: 'hidden',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.35)',
              position: 'relative',
              maxHeight: '90vh',
              display: 'flex',
              flexDirection: 'column'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Image Header Banner */}
            {selectedDemoModal.imageUrl && (
              <div
                style={{
                  width: '100%',
                  height: '220px',
                  position: 'relative',
                  backgroundColor: '#030a1c',
                  overflow: 'hidden',
                  flexShrink: 0
                }}
              >
                <img
                  src={getAppUrl(selectedDemoModal.imageUrl)}
                  alt={selectedDemoModal.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block'
                  }}
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.dataset.triedFallback) {
                      target.dataset.triedFallback = 'true';
                      const raw = selectedDemoModal.imageUrl || '';
                      target.src = raw.startsWith('/') ? raw.slice(1) : `/${raw}`;
                      return;
                    }
                    target.style.display = 'none';
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(0, 12, 34, 0.8) 0%, transparent 60%)'
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    bottom: '1rem',
                    left: '1.25rem',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    padding: '0.25rem 0.65rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(0, 12, 34, 0.85)',
                    backdropFilter: 'blur(6px)',
                    color: '#ffffff',
                    border: '1px solid rgba(255, 255, 255, 0.25)'
                  }}
                >
                  {selectedDemoModal.category}
                </span>

                <span
                  style={{
                    position: 'absolute',
                    bottom: '1rem',
                    right: '1.25rem',
                    fontSize: '0.72rem',
                    fontFamily: 'monospace',
                    fontWeight: 700,
                    padding: '0.25rem 0.6rem',
                    borderRadius: '4px',
                    backgroundColor: 'rgba(16, 185, 129, 0.95)',
                    color: '#ffffff'
                  }}
                >
                  {selectedDemoModal.throughputOrScale}
                </span>
              </div>
            )}

            {/* Close Button */}
            <button
              onClick={() => setSelectedDemoModal(null)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                color: '#ffffff',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10
              }}
            >
              <X size={18} />
            </button>

            {/* Modal Body */}
            <div style={{ padding: 'clamp(1.25rem, 2.5vw, 1.75rem)', overflowY: 'auto' }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', margin: '0 0 0.85rem' }}>
                {selectedDemoModal.title}
              </h3>

              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.65, margin: '0 0 1.25rem' }}>
                {selectedDemoModal.description}
              </p>

              <div style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', borderRadius: '12px', padding: '1rem', marginBottom: '1.25rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', marginBottom: '0.35rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  KEY ARCHITECTURAL HIGHLIGHT:
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5 }}>
                  {selectedDemoModal.keyHighlight}
                </div>
              </div>

              {/* Tech Stack Chips */}
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted, #64748b)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                  TECHNOLOGY STACK:
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {selectedDemoModal.techStack.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        padding: '0.25rem 0.6rem',
                        borderRadius: '6px',
                        backgroundColor: '#e2e8f0',
                        color: '#0f172a'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons (Strict 15.2px standard, radius-full, Sentence case) */}
              <div style={{ display: 'flex', gap: '0.85rem', justifyContent: 'flex-end', flexWrap: 'wrap', paddingTop: '1rem', borderTop: '1px solid var(--border-light, #e2e8f0)' }}>
                {selectedDemoModal.demoUrl && (
                  <button
                    onClick={() => {
                      window.open(selectedDemoModal.demoUrl, '_blank', 'noopener,noreferrer');
                    }}
                    className="btn btn-primary"
                    style={{
                      fontSize: '15.2px',
                      fontWeight: 700,
                      borderRadius: 'var(--radius-full, 9999px)',
                      padding: '0.65rem 1.45rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      backgroundColor: 'var(--brand-primary, #3E8F2A)',
                      borderColor: 'var(--brand-primary, #3E8F2A)',
                      color: '#ffffff'
                    }}
                  >
                    <Play size={14} fill="#ffffff" />
                    <span>Launch live demo</span>
                    <ExternalLink size={13} />
                  </button>
                )}

                <button
                  onClick={() => {
                    setSelectedDemoModal(null);
                    onOpenConsultation?.(`Software Scope: ${selectedDemoModal.title}`);
                  }}
                  className="btn btn-secondary"
                  style={{
                    fontSize: '15.2px',
                    fontWeight: 700,
                    borderRadius: 'var(--radius-full, 9999px)',
                    padding: '0.65rem 1.45rem'
                  }}
                >
                  Request custom scope
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
