import React, { useState, useMemo } from 'react';
import {
  Search,
  BookOpen,
  ChevronRight,
  ExternalLink,
  Sparkles,
  ArrowRight,
  Layers,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  FileCheck,
  X,
  Compass,
  Building2,
  Lock,
  Network,
  ArrowUpDown,
  SlidersHorizontal
} from 'lucide-react';
import {
  GLOSSARY_TERMS_DATA,
  GLOSSARY_CATEGORIES,
  GlossaryTerm,
  GlossaryCategory
} from '../../data/glossaryData';

interface GlossaryPageProps {
  onOpenConsultation: (topic: string) => void;
  onNavigate?: (slug: string) => void;
}

export const GlossaryPage: React.FC<GlossaryPageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedLetter, setSelectedLetter] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'AZ' | 'ZA' | 'CATEGORY'>('AZ');
  const [activeModalTerm, setActiveModalTerm] = useState<GlossaryTerm | null>(null);

  // Alphabet letter list for quick-index navigation
  const alphabet = useMemo(() => {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    return letters;
  }, []);

  // Compute letters that actually have entries
  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    GLOSSARY_TERMS_DATA.forEach((item) => {
      const firstChar = (item.acronym || item.term).charAt(0).toUpperCase();
      if (/[A-Z]/.test(firstChar)) {
        set.add(firstChar);
      }
    });
    return set;
  }, []);

  // Filtered and sorted terms computation
  const filteredTerms = useMemo(() => {
    const matched = GLOSSARY_TERMS_DATA.filter((item) => {
      // 1. Search Query match
      const query = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !query ||
        item.term.toLowerCase().includes(query) ||
        (item.acronym && item.acronym.toLowerCase().includes(query)) ||
        item.shortDefinition.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      // 2. Category match
      const matchesCategory =
        selectedCategory === 'ALL' || item.category === selectedCategory;

      // 3. Letter match
      const firstChar = (item.acronym || item.term).charAt(0).toUpperCase();
      const matchesLetter =
        selectedLetter === 'ALL' || firstChar === selectedLetter;

      return matchesQuery && matchesCategory && matchesLetter;
    });

    // Apply Sorting (default: Alphabetical A-Z)
    return matched.sort((a, b) => {
      const keyA = (a.acronym || a.term).toLowerCase();
      const keyB = (b.acronym || b.term).toLowerCase();

      if (sortBy === 'AZ') {
        return keyA.localeCompare(keyB);
      } else if (sortBy === 'ZA') {
        return keyB.localeCompare(keyA);
      } else if (sortBy === 'CATEGORY') {
        const catCompare = a.category.localeCompare(b.category);
        if (catCompare !== 0) return catCompare;
        return keyA.localeCompare(keyB);
      }
      return 0;
    });
  }, [searchQuery, selectedCategory, selectedLetter, sortBy]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('ALL');
    setSelectedLetter('ALL');
    setSortBy('AZ');
  };

  return (
    <div className="glossary-page-wrapper">
      {/* ========================================================================= */}
      {/* SECTION 01 — ENTERPRISE DARK HERO WITH MULTI-LAYER PROTOCOL STACK SVG    */}
      {/* ========================================================================= */}
      <section
        style={{
          paddingTop: 'calc(var(--header-height) + 4.5rem)',
          paddingBottom: '5rem',
          backgroundColor: '#001238',
          backgroundImage: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0, 69, 147, 0.45), transparent 70%), radial-gradient(ellipse 40% 40% at 85% 60%, rgba(73, 164, 41, 0.15), transparent 60%)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Subtle Background Circuit Grid Effect */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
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
              marginBottom: '1.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.825rem',
              color: 'rgba(255, 255, 255, 0.6)'
            }}
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('/');
              }}
              style={{ color: 'rgba(255, 255, 255, 0.6)', textDecoration: 'none', transition: 'color 0.15s ease' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)')}
            >
              Home
            </a>
            <ChevronRight size={13} color="rgba(255, 255, 255, 0.4)" />
            <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Resources</span>
            <ChevronRight size={13} color="rgba(255, 255, 255, 0.4)" />
            <span style={{ color: '#ffffff', fontWeight: 700 }}>
              Industry Glossary & Standards
            </span>
          </nav>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.15fr 0.85fr',
              gap: '4rem',
              alignItems: 'center'
            }}
            className="glossary-hero-grid"
          >
            {/* Left Column: Dark Editorial Typography */}
            <div>
              <div
                className="badge-pill dark"
                style={{
                  marginBottom: '1.35rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.35rem 0.9rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'rgba(73, 164, 41, 0.12)',
                  border: '1px solid rgba(73, 164, 41, 0.35)',
                  color: 'var(--brand-accent-vibrant, #67C84A)',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase'
                }}
              >
                <Layers size={14} color="var(--brand-accent-vibrant, #67C84A)" />
                <span>TECHNICAL SPECIFICATIONS & ARCHITECTURE</span>
              </div>

              <h1
                style={{
                  fontSize: 'clamp(2.4rem, 4.2vw, 3.75rem)',
                  color: '#ffffff',
                  marginBottom: '1.4rem',
                  lineHeight: 1.15,
                  letterSpacing: '-0.025em',
                  fontWeight: 800
                }}
              >
                The language behind{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #ffffff 0%, var(--brand-accent-vibrant, #67C84A) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  modern enterprise
                </span>{' '}
                learning systems.
              </h1>

              <p
                style={{
                  fontSize: 'clamp(1.1rem, 2vw, 1.25rem)',
                  color: 'rgba(255, 255, 255, 0.82)',
                  lineHeight: 1.65,
                  marginBottom: '2.25rem',
                  maxWidth: '660px'
                }}
              >
                Authoritative reference definitions, protocol mechanics, and architectural context
                for the technologies powering enterprise learning, cloud software, accessibility,
                identity, and governed AI.
              </p>

              {/* Quick Metrics Bar */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1.5rem',
                  alignItems: 'center',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.12)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--brand-accent-vibrant, #67C84A)' }}>46+</span>
                  <span style={{ fontSize: '0.825rem', color: 'rgba(255, 255, 255, 0.75)', fontWeight: 600 }}>Standard Definitions</span>
                </div>
                <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>|</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#00d2d4' }}>5</span>
                  <span style={{ fontSize: '0.825rem', color: 'rgba(255, 255, 255, 0.75)', fontWeight: 600 }}>Domain Clusters</span>
                </div>
                <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>|</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#ffffff' }}>100%</span>
                  <span style={{ fontSize: '0.825rem', color: 'rgba(255, 255, 255, 0.75)', fontWeight: 600 }}>Vendor-Neutral Reference</span>
                </div>
              </div>
            </div>

            {/* Right Column: Isometric Multi-Layer Enterprise Protocol Stack */}
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                padding: '2rem',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.45)',
                position: 'relative',
                overflow: 'hidden'
              }}
              className="glossary-hero-visual"
            >
              {/* Header Label inside Graphic Box */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1.25rem',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                  paddingBottom: '0.75rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Cpu size={14} color="#00d2d4" />
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#ffffff', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    Enterprise Interoperability Stack
                  </span>
                </div>
                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    color: 'var(--brand-accent-vibrant, #67C84A)',
                    backgroundColor: 'rgba(73, 164, 41, 0.15)',
                    padding: '0.15rem 0.5rem',
                    borderRadius: 'var(--radius-sm)'
                  }}
                >
                  LIVE SPEC v2.4
                </span>
              </div>

              {/* Dynamic Interactive-Feeling SVG Architecture Graphic */}
              <svg
                viewBox="0 0 420 300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                aria-label="Enterprise Learning Protocol Stack Diagram"
                role="img"
              >
                <defs>
                  {/* Gradients */}
                  <linearGradient id="layerGradAI" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#004593" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#001845" stopOpacity="0.95" />
                  </linearGradient>
                  <linearGradient id="layerGradSec" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0f766e" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#001845" stopOpacity="0.95" />
                  </linearGradient>
                  <linearGradient id="layerGradLrn" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#0284c7" stopOpacity="0.7" />
                  </linearGradient>
                  <linearGradient id="accentGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#67C84A" />
                    <stop offset="50%" stopColor="#00d2d4" />
                    <stop offset="100%" stopColor="#004593" />
                  </linearGradient>
                  <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Vertical Data Bus Lines (Left & Right) */}
                <line x1="45" y1="30" x2="45" y2="270" stroke="url(#accentGlow)" strokeWidth="2" strokeDasharray="4 4" opacity="0.6" />
                <line x1="375" y1="30" x2="375" y2="270" stroke="url(#accentGlow)" strokeWidth="2" strokeDasharray="4 4" opacity="0.6" />

                {/* Layer 4 (Top): Applied AI & Governance Layer */}
                <g transform="translate(60, 20)">
                  <rect width="300" height="52" rx="10" fill="url(#layerGradAI)" stroke="#00d2d4" strokeWidth="1.5" />
                  <rect x="12" y="14" width="24" height="24" rx="6" fill="rgba(0, 210, 212, 0.15)" stroke="#00d2d4" strokeWidth="1" />
                  <text x="24" y="30" textAnchor="middle" fill="#00d2d4" fontSize="11" fontWeight="800">AI</text>
                  <text x="48" y="27" fill="#ffffff" fontSize="12" fontWeight="800">GOVERNED AI & DATA PIPELINE</text>
                  <text x="48" y="42" fill="#94a3b8" fontSize="9.5" fontWeight="500">RAG · Faithfulness · Guardrails · Telemetry</text>
                  <circle cx="280" cy="26" r="4" fill="#67C84A" filter="url(#glowFilter)" />
                </g>

                {/* Data Flow Indicator between Layer 4 and 3 */}
                <path d="M 210 72 L 210 88" stroke="#00d2d4" strokeWidth="2" strokeDasharray="2 2" />
                <polygon points="207,86 210,92 213,86" fill="#00d2d4" />

                {/* Layer 3: Security, IAM & Identity Federation */}
                <g transform="translate(60, 92)">
                  <rect width="300" height="52" rx="10" fill="url(#layerGradSec)" stroke="#67C84A" strokeWidth="1.5" />
                  <rect x="12" y="14" width="24" height="24" rx="6" fill="rgba(103, 200, 74, 0.15)" stroke="#67C84A" strokeWidth="1" />
                  <text x="24" y="30" textAnchor="middle" fill="#67C84A" fontSize="10" fontWeight="800">ID</text>
                  <text x="48" y="27" fill="#ffffff" fontSize="12" fontWeight="800">IDENTITY & ACCESS CONTROL</text>
                  <text x="48" y="42" fill="#94a3b8" fontSize="9.5" fontWeight="500">SAML 2.0 · SCIM 2.0 · OIDC · RBAC · SOC 2</text>
                  <circle cx="280" cy="26" r="4" fill="#00d2d4" filter="url(#glowFilter)" />
                </g>

                {/* Data Flow Indicator between Layer 3 and 2 */}
                <path d="M 210 144 L 210 160" stroke="#67C84A" strokeWidth="2" strokeDasharray="2 2" />
                <polygon points="207,158 210,164 213,158" fill="#67C84A" />

                {/* Layer 2: Interoperability & Learning Telemetry */}
                <g transform="translate(60, 164)">
                  <rect width="300" height="52" rx="10" fill="url(#layerGradLrn)" stroke="#38bdf8" strokeWidth="1.5" />
                  <rect x="12" y="14" width="24" height="24" rx="6" fill="rgba(56, 189, 248, 0.15)" stroke="#38bdf8" strokeWidth="1" />
                  <text x="24" y="30" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="800">API</text>
                  <text x="48" y="27" fill="#ffffff" fontSize="12" fontWeight="800">LEARNING INTEROPERABILITY</text>
                  <text x="48" y="42" fill="#94a3b8" fontSize="9.5" fontWeight="500">SCORM · xAPI · cmi5 · LTI 1.3 · Caliper</text>
                  <circle cx="280" cy="26" r="4" fill="#38bdf8" filter="url(#glowFilter)" />
                </g>

                {/* Data Flow Indicator between Layer 2 and 1 */}
                <path d="M 210 216 L 210 232" stroke="#38bdf8" strokeWidth="2" strokeDasharray="2 2" />
                <polygon points="207,230 210,236 213,230" fill="#38bdf8" />

                {/* Layer 1 (Bottom): Compliance, Accessibility & ISO Quality Foundation */}
                <g transform="translate(60, 236)">
                  <rect width="300" height="50" rx="10" fill="#001e4d" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.3" />
                  <rect x="12" y="13" width="24" height="24" rx="6" fill="rgba(255, 255, 255, 0.08)" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.4" />
                  <text x="24" y="29" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">QA</text>
                  <text x="48" y="26" fill="#ffffff" fontSize="12" fontWeight="800">STANDARDS & ACCESSIBILITY</text>
                  <text x="48" y="40" fill="#94a3b8" fontSize="9.5" fontWeight="500">WCAG 2.1/2.2 AA · Sec 508 · VPAT · ISO 9001</text>
                </g>

                {/* Ambient Glowing Circuit Nodes */}
                <circle cx="45" cy="46" r="5" fill="#00d2d4" filter="url(#glowFilter)" />
                <circle cx="45" cy="118" r="5" fill="#67C84A" filter="url(#glowFilter)" />
                <circle cx="45" cy="190" r="5" fill="#38bdf8" filter="url(#glowFilter)" />
                <circle cx="45" cy="261" r="5" fill="#ffffff" />

                <circle cx="375" cy="46" r="5" fill="#00d2d4" filter="url(#glowFilter)" />
                <circle cx="375" cy="118" r="5" fill="#67C84A" filter="url(#glowFilter)" />
                <circle cx="375" cy="190" r="5" fill="#38bdf8" filter="url(#glowFilter)" />
                <circle cx="375" cy="261" r="5" fill="#ffffff" />
              </svg>

              {/* Bottom Subtle Status Ticker */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: '0.85rem',
                  fontSize: '0.72rem',
                  color: 'rgba(255, 255, 255, 0.55)',
                  fontWeight: 500
                }}
              >
                <span>IEEE · ADL · 1EdTech · W3C · ISO Alignment</span>
                <span style={{ color: '#00d2d4', fontWeight: 700 }}>Continuous Telemetry</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 02 & 03 — SEARCH, A–Z INDEX, CATEGORY FILTERS & GLOSSARY RESULTS */}
      {/* ========================================================================= */}
      <section
        className="section"
        style={{
          backgroundColor: '#ffffff',
          paddingTop: '3.5rem',
          paddingBottom: '5rem'
        }}
      >
        <div className="container-wide">
          {/* Search Bar & Discovery Controls */}
          <div
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: 'var(--radius-xl)',
              padding: '2rem',
              border: '1.5px solid var(--border-light)',
              marginBottom: '2.5rem'
            }}
          >
            {/* Prominent Search Input */}
            <div
              style={{
                position: 'relative',
                marginBottom: '1.5rem'
              }}
            >
              <Search
                size={18}
                color="var(--brand-blue-600)"
                style={{
                  position: 'absolute',
                  left: '1.15rem',
                  top: '50%',
                  transform: 'translateY(-50%)'
                }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by standard, acronym, or concept (e.g. SCORM, xAPI, WCAG, RAG, SAML)..."
                style={{
                  width: '100%',
                  padding: '1rem 3rem 1rem 3rem',
                  fontSize: '1rem',
                  borderRadius: 'var(--radius-lg)',
                  border: '1.5px solid var(--border-light)',
                  backgroundColor: '#ffffff',
                  color: 'var(--brand-navy-950)',
                  outline: 'none',
                  boxShadow: '0 4px 12px rgba(0, 18, 56, 0.03)',
                  transition: 'border-color 0.15s ease'
                }}
                onFocus={(e) => (e.target.style.borderColor = 'var(--brand-blue-600)')}
                onBlur={(e) => (e.target.style.borderColor = 'var(--border-light)')}
                aria-label="Search industry glossary terms"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  style={{
                    position: 'absolute',
                    right: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-muted)'
                  }}
                  aria-label="Clear search input"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                alignItems: 'center',
                marginBottom: '1.5rem'
              }}
            >
              <span
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  color: 'var(--brand-navy-950)',
                  marginRight: '0.5rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em'
                }}
              >
                Category:
              </span>
              {['ALL', ...GLOSSARY_CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '0.45rem 0.95rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    border: '1px solid',
                    borderColor:
                      selectedCategory === cat ? 'var(--brand-blue-600)' : 'var(--border-light)',
                    backgroundColor:
                      selectedCategory === cat ? 'var(--brand-blue-600)' : '#ffffff',
                    color: selectedCategory === cat ? '#ffffff' : 'var(--brand-navy-950)',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {cat === 'ALL' ? 'All Categories' : cat}
                </button>
              ))}
            </div>

            {/* A–Z Index Navigation */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                overflowX: 'auto',
                paddingBottom: '0.5rem',
                borderTop: '1px solid var(--border-light)',
                paddingTop: '1.25rem'
              }}
              className="az-index-bar"
            >
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  color: 'var(--text-muted)',
                  marginRight: '0.5rem',
                  textTransform: 'uppercase'
                }}
              >
                Index:
              </span>
              <button
                onClick={() => setSelectedLetter('ALL')}
                style={{
                  padding: '0.35rem 0.7rem',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  border: '1px solid',
                  borderColor:
                    selectedLetter === 'ALL' ? 'var(--brand-blue-600)' : 'transparent',
                  backgroundColor:
                    selectedLetter === 'ALL' ? 'rgba(0, 69, 147, 0.08)' : 'transparent',
                  color:
                    selectedLetter === 'ALL' ? 'var(--brand-blue-600)' : 'var(--brand-navy-950)',
                  cursor: 'pointer'
                }}
              >
                ALL
              </button>

              {alphabet.map((letter) => {
                const hasEntries = availableLetters.has(letter);
                const isSelected = selectedLetter === letter;

                return (
                  <button
                    key={letter}
                    disabled={!hasEntries}
                    onClick={() => setSelectedLetter(letter)}
                    style={{
                      minWidth: '28px',
                      height: '28px',
                      borderRadius: 'var(--radius-md)',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      border: '1px solid',
                      borderColor: isSelected ? 'var(--brand-blue-600)' : 'transparent',
                      backgroundColor: isSelected
                        ? 'var(--brand-blue-600)'
                        : hasEntries
                        ? 'transparent'
                        : 'rgba(0, 0, 0, 0.03)',
                      color: isSelected
                        ? '#ffffff'
                        : hasEntries
                        ? 'var(--brand-navy-950)'
                        : 'var(--text-muted)',
                      cursor: hasEntries ? 'pointer' : 'default',
                      opacity: hasEntries ? 1 : 0.4,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Filter Status, Count & Sort Controls */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '1.5rem',
              paddingBottom: '0.75rem',
              borderBottom: '1px solid var(--border-light)'
            }}
          >
            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              Showing <strong>{filteredTerms.length}</strong> of{' '}
              <strong>{GLOSSARY_TERMS_DATA.length}</strong> verified standards and technical definitions
              {selectedCategory !== 'ALL' && <span> in <strong>{selectedCategory}</strong></span>}
              {selectedLetter !== 'ALL' && <span> starting with <strong>"{selectedLetter}"</strong></span>}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              {/* Sort By Dropdown Control */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <ArrowUpDown size={14} color="var(--brand-blue-600)" />
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    color: 'var(--brand-navy-950)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em'
                  }}
                >
                  Sort By:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'AZ' | 'ZA' | 'CATEGORY')}
                  style={{
                    padding: '0.35rem 0.75rem',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-light)',
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--brand-navy-950)',
                    cursor: 'pointer',
                    outline: 'none'
                  }}
                  aria-label="Sort glossary terms"
                >
                  <option value="AZ">Alphabetical (A → Z)</option>
                  <option value="ZA">Alphabetical (Z → A)</option>
                  <option value="CATEGORY">By Technical Category</option>
                </select>
              </div>

              {(searchQuery || selectedCategory !== 'ALL' || selectedLetter !== 'ALL' || sortBy !== 'AZ') && (
                <button
                  onClick={clearFilters}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--brand-blue-600)',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}
                >
                  <span>Reset Filters</span>
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Glossary Results List */}
          {filteredTerms.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {filteredTerms.map((item) => (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.75rem 2rem',
                    border: '1.5px solid var(--border-light)',
                    display: 'grid',
                    gridTemplateColumns: '260px 1fr auto',
                    gap: '2rem',
                    alignItems: 'center',
                    transition: 'all 0.18s ease'
                  }}
                  className="glossary-term-card"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--brand-blue-600)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 10px 24px rgba(0, 18, 56, 0.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-light)';
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {/* Left Column: Term & Acronym */}
                  <div>
                    <span
                      style={{
                        display: 'inline-block',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: 'var(--brand-blue-600)',
                        padding: '0.15rem 0.5rem',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: '#ffffff',
                        border: '1px solid var(--border-light)',
                        marginBottom: '0.45rem',
                        textTransform: 'uppercase'
                      }}
                    >
                      {item.category}
                    </span>
                    <h2
                      style={{
                        fontSize: '1.2rem',
                        color: 'var(--brand-navy-950)',
                        fontWeight: 800,
                        lineHeight: 1.25,
                        margin: 0
                      }}
                    >
                      {item.acronym ? `${item.acronym}` : item.term}
                    </h2>
                    {item.acronym && item.term !== item.acronym && (
                      <div
                        style={{
                          fontSize: '0.8rem',
                          color: 'var(--text-muted)',
                          lineHeight: 1.3,
                          marginTop: '0.2rem'
                        }}
                      >
                        {item.term}
                      </div>
                    )}
                  </div>

                  {/* Middle Column: Short Definition */}
                  <div>
                    <p
                      style={{
                        fontSize: '0.925rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.55,
                        margin: 0
                      }}
                    >
                      {item.shortDefinition}
                    </p>
                    {item.standardsBody && (
                      <div
                        style={{
                          fontSize: '0.75rem',
                          color: 'var(--text-muted)',
                          marginTop: '0.45rem',
                          fontWeight: 600
                        }}
                      >
                        Governing Body: <strong>{item.standardsBody}</strong>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Interactive Detail Trigger */}
                  <div>
                    <button
                      onClick={() => setActiveModalTerm(item)}
                      style={{
                        padding: '0.6rem 1.15rem',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: '#ffffff',
                        border: '1px solid var(--border-light)',
                        color: 'var(--brand-navy-950)',
                        fontWeight: 700,
                        fontSize: '0.825rem',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        whiteSpace: 'nowrap',
                        transition: 'all 0.15s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--brand-blue-600)';
                        e.currentTarget.style.color = '#ffffff';
                        e.currentTarget.style.borderColor = 'var(--brand-blue-600)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#ffffff';
                        e.currentTarget.style.color = 'var(--brand-navy-950)';
                        e.currentTarget.style.borderColor = 'var(--border-light)';
                      }}
                    >
                      <span>Explore Definition</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Clean Empty State */
            <div
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-xl)',
                padding: '4rem 2rem',
                textAlign: 'center',
                border: '1px dashed var(--border-light)'
              }}
            >
              <BookOpen size={36} color="var(--brand-blue-600)" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{ fontSize: '1.35rem', color: 'var(--brand-navy-950)', marginBottom: '0.5rem' }}>
                No glossary terms found
              </h3>
              <p
                style={{
                  fontSize: '0.95rem',
                  color: 'var(--text-secondary)',
                  maxWidth: '460px',
                  margin: '0 auto 1.5rem'
                }}
              >
                No technical standards or definitions match your search "{searchQuery}". Try searching
                for related acronyms like SCORM, xAPI, WCAG, or SAML.
              </p>
              <button onClick={clearFilters} className="btn btn-secondary" style={{ padding: '0.65rem 1.35rem' }}>
                <span>Clear Filters & Reset</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 04 — FEATURED ARCHITECTURAL VISUALS (STANDARDS IN CONTEXT)       */}
      {/* ========================================================================= */}
      <section
        className="section section-dark"
        style={{
          backgroundColor: 'var(--brand-navy-950)',
          color: '#ffffff',
          paddingTop: '5rem',
          paddingBottom: '5rem'
        }}
      >
        <div className="container-wide">
          <div style={{ maxWidth: '800px', marginBottom: '3.5rem' }}>
            <div
              className="badge-pill dark"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                marginBottom: '1rem'
              }}
            >
              <Layers size={14} color="var(--brand-cyan-300)" />
              <span style={{ color: '#ffffff', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.08em' }}>
                STANDARDS IN CONTEXT
              </span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.2vw, 2.75rem)',
                color: '#ffffff',
                marginBottom: '1rem',
                lineHeight: 1.2,
                fontWeight: 800
              }}
            >
              Understand the architecture, not just the acronym.
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-inverse-muted)', lineHeight: 1.6, margin: 0 }}>
              Enterprise standards only become useful when their role in the wider learning, software,
              and security ecosystem is clear.
            </p>
          </div>

          {/* 3 Lightweight SVG Architecture Reference Panels */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2rem'
            }}
          >
            {/* Graphic A — SCORM Runtime Architecture */}
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '2.25rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '0.725rem',
                    fontWeight: 800,
                    color: 'var(--brand-cyan-300)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: '0.5rem'
                  }}
                >
                  GRAPHIC A · PACKAGE RUNTIME
                </div>
                <h3 style={{ fontSize: '1.25rem', color: '#ffffff', marginBottom: '0.75rem', fontWeight: 700 }}>
                  SCORM Package & Runtime Loop
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-inverse-muted)', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                  Standardized client-side handshake exchanging completion and score status via browser API adapters.
                </p>
              </div>

              <svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto' }} aria-label="SCORM Architecture Diagram" role="img">
                {/* Steps */}
                <rect x="10" y="20" width="80" height="40" rx="6" fill="#004593" />
                <text x="50" y="44" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700">SCORM ZIP</text>

                <line x1="90" y1="40" x2="130" y2="40" stroke="#00d2d4" strokeWidth="1.5" />
                <polygon points="128,37 136,40 128,43" fill="#00d2d4" />

                <rect x="135" y="20" width="80" height="40" rx="6" fill="#001238" stroke="#00d2d4" strokeWidth="1.5" />
                <text x="175" y="44" textAnchor="middle" fill="#00d2d4" fontSize="9" fontWeight="700">LMS Host</text>

                <line x1="215" y1="40" x2="255" y2="40" stroke="#00d2d4" strokeWidth="1.5" />
                <polygon points="253,37 261,40 253,43" fill="#00d2d4" />

                <rect x="260" y="20" width="50" height="40" rx="6" fill="#004593" />
                <text x="285" y="44" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700">Course</text>

                {/* Return Loop */}
                <path d="M 285 60 L 285 130 L 50 130 L 50 80" stroke="#00d2d4" strokeWidth="1.5" strokeDasharray="3 3" />
                <polygon points="47,82 50,74 53,82" fill="#00d2d4" />

                <rect x="100" y="115" width="140" height="30" rx="6" fill="rgba(0, 210, 212, 0.1)" stroke="#00d2d4" />
                <text x="170" y="134" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="600">Runtime API (cmi.core)</text>
              </svg>
            </div>

            {/* Graphic B — Modern Learning Telemetry */}
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '2.25rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '0.725rem',
                    fontWeight: 800,
                    color: 'var(--brand-cyan-300)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: '0.5rem'
                  }}
                >
                  GRAPHIC B · TELEMETRY STREAM
                </div>
                <h3 style={{ fontSize: '1.25rem', color: '#ffffff', marginBottom: '0.75rem', fontWeight: 700 }}>
                  xAPI Statement Pipeline & LRS
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-inverse-muted)', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                  Decoupled event streaming recording activity statements across simulations, mobile, and VR.
                </p>
              </div>

              <svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto' }} aria-label="xAPI Telemetry Pipeline Diagram" role="img">
                <rect x="10" y="30" width="85" height="45" rx="6" fill="rgba(255, 255, 255, 0.08)" stroke="#ffffff" strokeWidth="1" />
                <text x="52" y="52" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700">Experience</text>
                <text x="52" y="64" textAnchor="middle" fill="#64748b" fontSize="7">Web · VR · Mobile</text>

                <line x1="95" y1="52" x2="135" y2="52" stroke="#00d2d4" strokeWidth="1.5" />
                <polygon points="133,49 141,52 133,55" fill="#00d2d4" />

                <rect x="140" y="30" width="80" height="45" rx="6" fill="#004593" />
                <text x="180" y="52" textAnchor="middle" fill="#00d2d4" fontSize="8" fontWeight="800">xAPI JSON</text>
                <text x="180" y="64" textAnchor="middle" fill="#ffffff" fontSize="7">Actor-Verb-Object</text>

                <line x1="220" y1="52" x2="255" y2="52" stroke="#00d2d4" strokeWidth="1.5" />
                <polygon points="253,49 261,52 253,55" fill="#00d2d4" />

                <rect x="260" y="30" width="50" height="45" rx="6" fill="#001238" stroke="#00d2d4" strokeWidth="1.5" />
                <text x="285" y="57" textAnchor="middle" fill="#00d2d4" fontSize="9" fontWeight="800">LRS</text>

                {/* BI Forwarding */}
                <line x1="285" y1="75" x2="285" y2="125" stroke="#00d2d4" strokeWidth="1.5" strokeDasharray="3 3" />
                <rect x="210" y="125" width="100" height="30" rx="6" fill="rgba(0, 210, 212, 0.1)" stroke="#00d2d4" />
                <text x="260" y="144" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="600">Analytics Data Lake</text>
              </svg>
            </div>

            {/* Graphic C — Enterprise Identity & Provisioning */}
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '2.25rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '0.725rem',
                    fontWeight: 800,
                    color: 'var(--brand-cyan-300)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: '0.5rem'
                  }}
                >
                  GRAPHIC C · FEDERATED IDENTITY
                </div>
                <h3 style={{ fontSize: '1.25rem', color: '#ffffff', marginBottom: '0.75rem', fontWeight: 700 }}>
                  SAML Auth & SCIM Sync
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-inverse-muted)', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                  Federated authentication paired with automated account lifecycle provisioning across tenants.
                </p>
              </div>

              <svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto' }} aria-label="SAML and SCIM Architecture Diagram" role="img">
                <rect x="10" y="45" width="85" height="50" rx="6" fill="#001238" stroke="#ffffff" strokeWidth="1.5" />
                <text x="52" y="68" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="800">Identity Provider</text>
                <text x="52" y="80" textAnchor="middle" fill="#64748b" fontSize="7">Okta / Azure AD</text>

                {/* SAML Flow */}
                <path d="M 95 60 L 155 60" stroke="#00d2d4" strokeWidth="1.5" />
                <polygon points="153,57 161,60 153,63" fill="#00d2d4" />
                <text x="128" y="52" textAnchor="middle" fill="#00d2d4" fontSize="7" fontWeight="700">SAML 2.0 Auth</text>

                {/* SCIM Flow */}
                <path d="M 95 85 L 155 85" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 3" />
                <polygon points="153,82 161,85 153,88" fill="#ffffff" />
                <text x="128" y="99" textAnchor="middle" fill="#ffffff" fontSize="7" fontWeight="700">SCIM 2.0 Sync</text>

                <rect x="165" y="35" width="145" height="70" rx="8" fill="#004593" />
                <text x="237" y="62" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">Multi-Tenant LMS</text>
                <text x="237" y="78" textAnchor="middle" fill="#00d2d4" fontSize="8">Role-Based Access (RBAC)</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 05 — EXTERNAL BLOG RELATIONSHIP BRIDGE (GO DEEPER)                */}
      {/* ========================================================================= */}
      <section
        style={{
          paddingTop: '4.5rem',
          paddingBottom: '4.5rem',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid var(--border-light)'
        }}
      >
        <div className="container-wide">
          <div
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: 'var(--radius-xl)',
              padding: '2.75rem 3rem',
              border: '1.5px solid var(--border-light)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '2rem'
            }}
            className="glossary-blog-bridge"
          >
            <div style={{ maxWidth: '680px' }}>
              <div
                style={{
                  fontSize: '0.725rem',
                  fontWeight: 800,
                  color: 'var(--brand-blue-600)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '0.5rem'
                }}
              >
                GO DEEPER
              </div>
              <h2
                style={{
                  fontSize: 'clamp(1.5rem, 2.5vw, 1.85rem)',
                  color: 'var(--brand-navy-950)',
                  marginBottom: '0.75rem',
                  fontWeight: 800
                }}
              >
                Looking for implementation guidance?
              </h2>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                For practical tutorials, authoring workflows, SCORM/xAPI troubleshooting, LMS
                administration, and engineering playbooks, visit the HexaLearn Enterprise Learning Blog.
              </p>
            </div>

            <div>
              <a
                href="https://blog.hexalearn.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{
                  padding: '0.85rem 1.75rem',
                  fontSize: '0.9rem',
                  backgroundColor: '#ffffff',
                  border: '1.5px solid var(--border-light)',
                  color: 'var(--brand-navy-950)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  textDecoration: 'none',
                  fontWeight: 700
                }}
              >
                <span>Visit the Enterprise Learning Blog</span>
                <ExternalLink size={15} color="var(--brand-blue-600)" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 06 — FINAL ENTERPRISE CTA                                         */}
      {/* ========================================================================= */}
      <section
        className="section section-dark"
        style={{
          backgroundColor: 'var(--brand-navy-950)',
          color: '#ffffff',
          textAlign: 'center',
          paddingTop: '5rem',
          paddingBottom: '5rem'
        }}
      >
        <div className="container" style={{ maxWidth: '780px' }}>
          <div
            className="badge-pill dark"
            style={{
              margin: '0 auto 1.5rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}
          >
            <Compass size={14} color="var(--brand-cyan-300)" />
            <span style={{ color: '#ffffff', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.06em' }}>
              FROM REFERENCE TO IMPLEMENTATION
            </span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              color: '#ffffff',
              marginBottom: '1.25rem',
              lineHeight: 1.2,
              fontWeight: 800
            }}
          >
            Need help applying the standard?
          </h2>

          <p
            style={{
              fontSize: '1.1rem',
              color: 'var(--text-inverse-muted)',
              lineHeight: 1.6,
              marginBottom: '2.5rem'
            }}
          >
            Our learning, software, multimedia, and QA specialists can help translate standards into an
            enterprise-ready implementation.
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem'
            }}
          >
            <button
              onClick={() => onOpenConsultation('Standards & Technical Architecture Inquiry')}
              className="btn btn-primary"
              style={{ padding: '0.95rem 2.25rem', fontSize: '1.05rem' }}
            >
              <span>Talk to HexaLearn Leadership</span>
              <ArrowRight size={18} />
            </button>

            <button
              onClick={() => {
                if (onNavigate) {
                  onNavigate('/our-expertise');
                } else {
                  window.location.href = '/our-expertise';
                }
              }}
              className="btn btn-secondary"
              style={{
                padding: '0.95rem 2rem',
                fontSize: '1.05rem',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#ffffff'
              }}
            >
              <span>Explore Our Expertise</span>
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* DEFINITION DETAIL MODAL INTERACTION                                      */}
      {/* ========================================================================= */}
      {activeModalTerm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="glossary-term-modal-title"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 12, 34, 0.75)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1.5rem'
          }}
          onClick={() => setActiveModalTerm(null)}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 'var(--radius-xl)',
              maxWidth: '720px',
              width: '100%',
              padding: '2.5rem',
              boxShadow: '0 30px 60px rgba(0, 18, 56, 0.25)',
              border: '1.5px solid var(--border-light)',
              maxHeight: '90vh',
              overflowY: 'auto'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header / Category Badge */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <span
                  style={{
                    fontSize: '0.725rem',
                    fontWeight: 800,
                    color: 'var(--brand-blue-600)',
                    padding: '0.2rem 0.6rem',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'rgba(0, 69, 147, 0.08)',
                    textTransform: 'uppercase'
                  }}
                >
                  {activeModalTerm.category}
                </span>
                {activeModalTerm.standardsBody && (
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Standards Body: <strong>{activeModalTerm.standardsBody}</strong>
                  </span>
                )}
              </div>

              <button
                onClick={() => setActiveModalTerm(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                  lineHeight: 1
                }}
                aria-label="Close glossary detail modal"
              >
                ×
              </button>
            </div>

            {/* Term Title */}
            <h2
              id="glossary-term-modal-title"
              style={{
                fontSize: '1.6rem',
                color: 'var(--brand-navy-950)',
                marginBottom: '0.4rem',
                fontWeight: 800,
                lineHeight: 1.25
              }}
            >
              {activeModalTerm.acronym ? `${activeModalTerm.acronym} — ${activeModalTerm.term}` : activeModalTerm.term}
            </h2>

            {/* Short Definition */}
            <div
              style={{
                fontSize: '1rem',
                color: 'var(--brand-navy-950)',
                fontWeight: 600,
                lineHeight: 1.55,
                marginBottom: '1.25rem',
                paddingBottom: '1rem',
                borderBottom: '1px solid var(--border-light)'
              }}
            >
              {activeModalTerm.shortDefinition}
            </div>

            {/* Full Explanation */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  color: 'var(--brand-blue-600)',
                  textTransform: 'uppercase',
                  marginBottom: '0.4rem'
                }}
              >
                Enterprise Architecture Context:
              </div>
              <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                {activeModalTerm.fullExplanation}
              </p>
            </div>

            {/* Key Features */}
            {activeModalTerm.keyFeatures && activeModalTerm.keyFeatures.length > 0 && (
              <div
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.25rem',
                  marginBottom: '1.5rem',
                  border: '1px solid var(--border-light)'
                }}
              >
                <div
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    color: 'var(--brand-navy-950)',
                    textTransform: 'uppercase',
                    marginBottom: '0.75rem'
                  }}
                >
                  Key Architectural Characteristics:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  {activeModalTerm.keyFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.5rem',
                        fontSize: '0.85rem',
                        color: 'var(--brand-navy-950)'
                      }}
                    >
                      <CheckCircle2 size={15} color="var(--brand-blue-600)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Terms & Connected Capabilities */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              {activeModalTerm.relatedTerms && (
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    Related Standards & Concepts:{' '}
                  </span>
                  <div style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.35rem' }}>
                    {activeModalTerm.relatedTerms.map((t, i) => (
                      <span
                        key={i}
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          padding: '0.2rem 0.5rem',
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: '#ffffff',
                          border: '1px solid var(--border-light)',
                          color: 'var(--brand-navy-950)'
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {activeModalTerm.relatedServices && (
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600)', textTransform: 'uppercase' }}>
                    Related HexaLearn Capabilities:{' '}
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.35rem' }}>
                    {activeModalTerm.relatedServices.map((srv, i) => (
                      <a
                        key={i}
                        href={srv.slug}
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveModalTerm(null);
                          if (onNavigate) {
                            onNavigate(srv.slug);
                          } else {
                            window.location.href = srv.slug;
                          }
                        }}
                        style={{
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          padding: '0.3rem 0.65rem',
                          borderRadius: 'var(--radius-md)',
                          backgroundColor: 'rgba(0, 69, 147, 0.06)',
                          color: 'var(--brand-blue-600)',
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem'
                        }}
                      >
                        <span>{srv.name}</span>
                        <ChevronRight size={12} />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
              <button
                onClick={() => setActiveModalTerm(null)}
                style={{
                  padding: '0.65rem 1.25rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light)',
                  backgroundColor: '#ffffff',
                  color: 'var(--text-secondary)',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  cursor: 'pointer'
                }}
              >
                Close
              </button>

              <button
                onClick={() => {
                  const t = activeModalTerm.term;
                  setActiveModalTerm(null);
                  onOpenConsultation(`Standards Consultation: ${t}`);
                }}
                className="btn btn-primary"
                style={{ padding: '0.65rem 1.35rem', fontSize: '0.875rem' }}
              >
                <span>Consult on this Standard</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Scoped Responsive Styles */}
      <style>{`
        @media (max-width: 960px) {
          .glossary-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .glossary-term-card {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .glossary-blog-bridge {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
        }
      `}</style>
    </div>
  );
};
