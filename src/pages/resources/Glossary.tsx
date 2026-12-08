import React, { useState, useMemo } from 'react';
import {
  Search,
  BookOpen,
  ChevronRight,
  ExternalLink,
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
import { GlossaryProtocolBlueprint } from '../../components/ui/GlossaryProtocolBlueprint';
import { useBusinessFact, useFactFormatter } from '../../services/businessFacts';

// =========================================================================
// INTERACTION FLAGS
// Set to true to re-activate the definition detail modal popup on card click
// =========================================================================
export const ENABLE_GLOSSARY_POPUP_MODAL = false;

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
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const formatFacts = useFactFormatter();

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
                fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif)",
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
                    onNavigate?.('/');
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

              {/* Resources Parent */}
              <li>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    color: 'rgba(255, 255, 255, 0.72)',
                    fontWeight: 600,
                    letterSpacing: '0.02em'
                  }}
                >
                  Resources
                </span>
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

                <span>Industry standards glossary</span>
              </li>
            </ol>
          </nav>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.25fr 1fr',
              gap: '2.5rem',
              alignItems: 'center'
            }}
            className="glossary-hero-grid"
          >
            {/* Left Column: Dark Editorial Typography */}
            <div>


              <h1
                style={{
                  fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                  color: '#ffffff',
                  marginBottom: '1.35rem',
                  lineHeight: 1.18,
                  letterSpacing: '-0.035em',
                  fontWeight: 800,
                }}
              >
                <span style={{ display: 'block', marginBottom: '0.25rem' }}>
                  The language behind modern enterprise
                </span>
                <span
                  style={{
                    display: 'block',
                    background:
                      'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Learning systems
                </span>
              </h1>

              <p
                style={{
                  fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                  color: 'var(--text-inverse-muted, #94a3b8)',
                  lineHeight: 1.65,
                  marginBottom: '2.25rem',
                  maxWidth: '65ch'
                }}
              >
                Authoritative definitions, protocol mechanics, and architectural insights into the
                technologies, standards, and frameworks that power enterprise learning, cloud software,
                digital accessibility, identity management, and governed AI.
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
                  <span style={{ fontSize: '0.825rem', color: 'rgba(255, 255, 255, 0.75)', fontWeight: 600 }}>Standard definitions</span>
                </div>
                <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>|</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#00d2d4' }}>5</span>
                  <span style={{ fontSize: '0.825rem', color: 'rgba(255, 255, 255, 0.75)', fontWeight: 600 }}>Domain clusters</span>
                </div>
                <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>|</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#ffffff' }}>100%</span>
                  <span style={{ fontSize: '0.825rem', color: 'rgba(255, 255, 255, 0.75)', fontWeight: 600 }}>Vendor-neutral reference</span>
                </div>
              </div>
            </div>

            {/* Right Column: High-Density Standards & Protocol Blueprint */}
            <div>
              <GlossaryProtocolBlueprint />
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
          paddingTop: '5rem',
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
                placeholder="Search by standard, acronym, or concept (e.g. SCORM, xAPI, WCAG, RAG, SAML)"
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
                  transition: 'all 0.18s ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--brand-primary, #3E8F2A)';
                  e.target.style.boxShadow = '0 0 0 3px rgba(73, 164, 41, 0.15)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'var(--border-light)';
                  e.target.style.boxShadow = '0 4px 12px rgba(0, 18, 56, 0.03)';
                }}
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
                    padding: '0.45rem 1rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    border: '1px solid',
                    borderColor:
                      selectedCategory === cat ? 'transparent' : 'var(--border-light)',
                    background:
                      selectedCategory === cat
                        ? 'linear-gradient(135deg, var(--brand-primary, #3E8F2A) 0%, var(--brand-accent, #49A429) 100%)'
                        : '#ffffff',
                    color: selectedCategory === cat ? '#ffffff' : 'var(--brand-navy-950)',
                    boxShadow: selectedCategory === cat ? '0 4px 12px rgba(62, 143, 42, 0.28)' : 'none',
                    cursor: 'pointer',
                    transition: 'all 0.18s ease'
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
                  padding: '0.35rem 0.75rem',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  border: '1px solid',
                  borderColor:
                    selectedLetter === 'ALL' ? 'transparent' : 'var(--border-light)',
                  background:
                    selectedLetter === 'ALL'
                      ? 'linear-gradient(135deg, var(--brand-primary, #3E8F2A) 0%, var(--brand-accent, #49A429) 100%)'
                      : 'transparent',
                  color:
                    selectedLetter === 'ALL' ? '#ffffff' : 'var(--brand-navy-950)',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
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
                      borderColor: isSelected ? 'transparent' : 'transparent',
                      background: isSelected
                        ? 'var(--brand-primary, #3E8F2A)'
                        : hasEntries
                          ? 'transparent'
                          : 'rgba(0, 0, 0, 0.03)',
                      color: isSelected
                        ? '#ffffff'
                        : hasEntries
                          ? 'var(--brand-navy-950)'
                          : 'var(--text-muted)',
                      boxShadow: isSelected ? '0 2px 8px rgba(62, 143, 42, 0.3)' : 'none',
                      cursor: hasEntries ? 'pointer' : 'default',
                      opacity: hasEntries ? 1 : 0.4,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.15s ease'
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
              {selectedLetter !== 'ALL' && <span>Starting with<strong>"{selectedLetter}"</strong></span>}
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
                >Sort by:</span>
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
                  <option value="CATEGORY">By technical category</option>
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
                  <span>Reset filters</span>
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
                  onClick={ENABLE_GLOSSARY_POPUP_MODAL ? () => setActiveModalTerm(item) : undefined}
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.75rem 2rem',
                    border: '1.5px solid var(--border-light)',
                    display: 'grid',
                    gridTemplateColumns: '260px 1fr',
                    gap: '2rem',
                    alignItems: 'center',
                    cursor: ENABLE_GLOSSARY_POPUP_MODAL ? 'pointer' : 'default',
                    transition: 'all 0.18s ease'
                  }}
                  className="glossary-term-card"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--brand-primary, #3E8F2A)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 12px 28px rgba(0, 18, 56, 0.08)';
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
                        color: 'var(--brand-primary, #3E8F2A)',
                        padding: '0.18rem 0.55rem',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'rgba(73, 164, 41, 0.08)',
                        border: '1px solid rgba(73, 164, 41, 0.2)',
                        marginBottom: '0.45rem',
                        textTransform: 'uppercase'
                      }}
                    >
                      {item.category}
                    </span>
                    <h3
                      style={{
                        fontSize: '1.25rem',
                        color: 'var(--brand-navy-950)',
                        fontWeight: 800,
                        lineHeight: 1.25,
                        margin: 0
                      }}
                    >
                      {item.acronym ? `${item.acronym}` : item.term}
                    </h3>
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

                  {/* Right Column: Short Definition */}
                  <div>
                    <p
                      style={{
                        fontSize: '0.925rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.55,
                        margin: 0
                      }}
                    >
                      {formatFacts(item.shortDefinition)}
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
                        Governing body: <strong>{formatFacts(item.standardsBody)}</strong>
                      </div>
                    )}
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
                <span>Clear filters & reset</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 04 — FEATURED ARCHITECTURAL VISUALS (STANDARDS IN CONTEXT)       */}
      {/* ========================================================================= */}
      <section
        className="section"
        style={{
          backgroundColor: '#f8fafc',
          backgroundImage: 'linear-gradient(180deg, #f8fafc 0%, #edf2f7 100%)',
          borderTop: '1px solid var(--border-light)',
          borderBottom: '1px solid var(--border-light)',
          paddingTop: '5rem',
          paddingBottom: '5.5rem'
        }}
      >
        <div className="container-wide">
          <div style={{ maxWidth: '820px', margin: '0 auto 3.5rem auto', textAlign: 'center' }}>
            <div className="badge-pill" style={{ margin: '0 auto 1.25rem' }}>
              <Layers size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>STANDARDS IN CONTEXT</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                color: 'var(--brand-navy-950, #001238)',
                marginBottom: '1rem',
                lineHeight: 1.18,
                letterSpacing: '-0.025em',
                fontWeight: 800
              }}
            >
              How technical standards power modern digital solutions
            </h2>
            <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-secondary, #475569)', lineHeight: 1.65, maxWidth: '800px', margin: '0 auto' }}>
              From connected cloud systems and accessibility compliance to interactive media and analytics, here is how technical standards bring value across our services.
            </p>
          </div>

          {/* 3 Architecture Blueprint Reference Panels */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: '2rem'
            }}
          >
            {/* Card 1 — Software & Cloud Integration */}
            <div
              style={{
                backgroundColor: '#ffffff',
                backgroundImage: `
                  radial-gradient(circle at 92% 10%, rgba(0, 210, 212, 0.18) 0%, transparent 55%),
                  linear-gradient(to right, rgba(0, 180, 216, 0.12) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(0, 180, 216, 0.12) 1px, transparent 1px)
                `,
                backgroundSize: '100% 100%, 20px 20px, 20px 20px',
                borderRadius: '20px',
                border: '1.5px solid rgba(0, 180, 216, 0.28)',
                padding: '2.25rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 10px 30px rgba(0, 18, 56, 0.04)',
                position: 'relative',
                overflow: 'hidden'
              }}
              className="standards-context-card"
            >
              <div>
                <div
                  style={{
                    fontSize: '0.76rem',
                    fontWeight: 800,
                    color: '#0284c7',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: '0.65rem'
                  }}
                >
                  STANDARDS 01 · SOFTWARE & CLOUD
                </div>
                <h3 style={{ fontSize: '1.35rem', color: '#000c22', marginBottom: '0.5rem', fontWeight: 800, lineHeight: 1.25 }}>
                  Connecting systems & data smoothly
                </h3>
                <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.55, margin: 0 }}>
                  Safe APIs and login systems that keep your tools working together.
                </p>

                <div style={{ borderBottom: '1px solid rgba(0, 180, 216, 0.18)', margin: '1.25rem 0' }} />

                <p style={{ fontSize: '0.88rem', color: '#64748b', lineHeight: 1.6, margin: '0 0 1.5rem 0' }}>
                  We connect your web apps, mobile portals, and cloud databases using safe, standard APIs and single sign-on (SSO). This helps your platforms exchange information reliably without manual errors.
                </p>
              </div>

              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.85)',
                  backdropFilter: 'blur(8px)',
                  borderRadius: '12px',
                  border: '1px solid rgba(0, 180, 216, 0.2)',
                  padding: '1rem'
                }}
              >
                <svg viewBox="0 0 320 170" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-label="API architecture diagram" role="img">
                  {/* User Apps */}
                  <rect x="8" y="24" width="86" height="46" rx="8" fill="#ffffff" stroke="#004593" strokeWidth="1.5" />
                  <text x="51" y="44" textAnchor="middle" fill="#001238" fontSize="9.5" fontWeight="800">User Apps</text>
                  <text x="51" y="58" textAnchor="middle" fill="#64748b" fontSize="7.5" fontWeight="600">Web · Mobile · Portal</text>

                  {/* Arrow 1 */}
                  <line x1="94" y1="47" x2="132" y2="47" stroke="#0084d1" strokeWidth="1.8" />
                  <polygon points="130,44 138,47 130,50" fill="#0084d1" />

                  {/* API Gateway */}
                  <rect x="138" y="24" width="84" height="46" rx="8" fill="#004593" />
                  <text x="180" y="44" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="800">API Gateway</text>
                  <text x="180" y="58" textAnchor="middle" fill="#ffffff" fontSize="7.5" fontWeight="600">Auth & Security</text>

                  {/* Arrow 2 */}
                  <line x1="222" y1="47" x2="258" y2="47" stroke="#0084d1" strokeWidth="1.8" />
                  <polygon points="256,44 264,47 256,50" fill="#0084d1" />

                  {/* Cloud Backend */}
                  <rect x="264" y="24" width="48" height="46" rx="8" fill="#001238" stroke="#3E8F2A" strokeWidth="1.5" />
                  <text x="288" y="45" textAnchor="middle" fill="#67C84A" fontSize="8.5" fontWeight="900">Cloud</text>
                  <text x="288" y="58" textAnchor="middle" fill="#cbd5e1" fontSize="7" fontWeight="600">Servers</text>

                  {/* Data Sync Loop */}
                  <path d="M 288 70 L 288 122 L 51 122 L 51 70" stroke="#3E8F2A" strokeWidth="1.6" strokeDasharray="3 3" />
                  <polygon points="48,72 51,62 54,72" fill="#3E8F2A" />

                  <rect x="90" y="106" width="165" height="32" rx="6" fill="#ffffff" stroke="#3E8F2A" strokeWidth="1.5" />
                  <text x="172" y="126" textAnchor="middle" fill="#001238" fontSize="8.5" fontWeight="800">Enterprise Data & SSO Sync</text>
                </svg>
              </div>
            </div>

            {/* Card 2 — Accessibility & Quality Standards */}
            <div
              style={{
                backgroundColor: '#ffffff',
                backgroundImage: `
                  radial-gradient(circle at 92% 10%, rgba(0, 210, 212, 0.18) 0%, transparent 55%),
                  linear-gradient(to right, rgba(0, 180, 216, 0.12) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(0, 180, 216, 0.12) 1px, transparent 1px)
                `,
                backgroundSize: '100% 100%, 20px 20px, 20px 20px',
                borderRadius: '20px',
                border: '1.5px solid rgba(0, 180, 216, 0.28)',
                padding: '2.25rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 10px 30px rgba(0, 18, 56, 0.04)',
                position: 'relative',
                overflow: 'hidden'
              }}
              className="standards-context-card"
            >
              <div>
                <div
                  style={{
                    fontSize: '0.76rem',
                    fontWeight: 800,
                    color: '#0284c7',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: '0.65rem'
                  }}
                >
                  STANDARDS 02 · QUALITY & ACCESSIBILITY
                </div>
                <h3 style={{ fontSize: '1.35rem', color: '#000c22', marginBottom: '0.5rem', fontWeight: 800, lineHeight: 1.25 }}>
                  Accessible & reliable for everyone
                </h3>
                <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.55, margin: 0 }}>
                  Products tested to work smoothly for every user on any device.
                </p>

                <div style={{ borderBottom: '1px solid rgba(0, 180, 216, 0.18)', margin: '1.25rem 0' }} />

                <p style={{ fontSize: '0.88rem', color: '#64748b', lineHeight: 1.6, margin: '0 0 1.5rem 0' }}>
                  We test every build for WCAG, ADA, and 508 compliance and follow certified quality practices. This makes sure your websites, apps, and media are bug-free, secure, and easy for everyone to use.
                </p>
              </div>

              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.85)',
                  backdropFilter: 'blur(8px)',
                  borderRadius: '12px',
                  border: '1px solid rgba(0, 180, 216, 0.2)',
                  padding: '1rem'
                }}
              >
                <svg viewBox="0 0 320 170" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-label="Accessibility & quality diagram" role="img">
                  {/* Digital Deliverable */}
                  <rect x="8" y="24" width="86" height="46" rx="8" fill="#004593" />
                  <text x="51" y="44" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800">Digital Product</text>
                  <text x="51" y="58" textAnchor="middle" fill="#93c5fd" fontSize="7.5" fontWeight="600">App · Site · Media</text>

                  {/* Arrow 1 */}
                  <line x1="94" y1="47" x2="132" y2="47" stroke="#10b981" strokeWidth="1.8" />
                  <polygon points="130,44 138,47 130,50" fill="#10b981" />

                  {/* Quality Gate */}
                  <rect x="138" y="24" width="84" height="46" rx="8" fill="#001238" stroke="#10b981" strokeWidth="1.5" />
                  <text x="180" y="44" textAnchor="middle" fill="#10b981" fontSize="9" fontWeight="800">Testing Gate</text>
                  <text x="180" y="58" textAnchor="middle" fill="#cbd5e1" fontSize="7.5" fontWeight="600">Screen Readers</text>

                  {/* Arrow 2 */}
                  <line x1="222" y1="47" x2="258" y2="47" stroke="#10b981" strokeWidth="1.8" />
                  <polygon points="256,44 264,47 256,50" fill="#10b981" />

                  {/* Compliance */}
                  <rect x="264" y="24" width="48" height="46" rx="8" fill="#3E8F2A" />
                  <text x="288" y="45" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="900">WCAG</text>
                  <text x="288" y="58" textAnchor="middle" fill="#ffffff" fontSize="7" fontWeight="600">Verified</text>

                  {/* ISO Standard Loop */}
                  <path d="M 288 70 L 288 122 L 51 122 L 51 70" stroke="#0084d1" strokeWidth="1.6" strokeDasharray="3 3" />
                  <polygon points="48,72 51,62 54,72" fill="#0084d1" />

                  <rect x="68" y="106" width="205" height="32" rx="6" fill="#ffffff" stroke="#0084d1" strokeWidth="1.5" />
                  <text x="170" y="126" textAnchor="middle" fill="#001238" fontSize="8" fontWeight="800">{iso9001Fact.display || 'ISO 9001:2015'} &amp; {iso27001Fact.display || 'ISO/IEC 27001:2022'} Audited</text>
                </svg>
              </div>
            </div>

            {/* Card 3 — Interactive Content & Performance Tracking */}
            <div
              style={{
                backgroundColor: '#ffffff',
                backgroundImage: `
                  radial-gradient(circle at 92% 10%, rgba(0, 210, 212, 0.18) 0%, transparent 55%),
                  linear-gradient(to right, rgba(0, 180, 216, 0.12) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(0, 180, 216, 0.12) 1px, transparent 1px)
                `,
                backgroundSize: '100% 100%, 20px 20px, 20px 20px',
                borderRadius: '20px',
                border: '1.5px solid rgba(0, 180, 216, 0.28)',
                padding: '2.25rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 10px 30px rgba(0, 18, 56, 0.04)',
                position: 'relative',
                overflow: 'hidden'
              }}
              className="standards-context-card"
            >
              <div>
                <div
                  style={{
                    fontSize: '0.76rem',
                    fontWeight: 800,
                    color: '#0284c7',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: '0.65rem'
                  }}
                >
                  STANDARDS 03 · MEDIA & ANALYTICS
                </div>
                <h3 style={{ fontSize: '1.35rem', color: '#000c22', marginBottom: '0.5rem', fontWeight: 800, lineHeight: 1.25 }}>
                  Interactive media & smart tracking
                </h3>
                <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.55, margin: 0 }}>
                  Engaging user experiences with clear, real-time activity reports.
                </p>

                <div style={{ borderBottom: '1px solid rgba(0, 180, 216, 0.18)', margin: '1.25rem 0' }} />

                <p style={{ fontSize: '0.88rem', color: '#64748b', lineHeight: 1.6, margin: '0 0 1.5rem 0' }}>
                  We build interactive digital simulations, 3D media, and web tools that automatically record user activity. You get clear numbers and real-time reports directly inside your main dashboard.
                </p>
              </div>

              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.85)',
                  backdropFilter: 'blur(8px)',
                  borderRadius: '12px',
                  border: '1px solid rgba(0, 180, 216, 0.2)',
                  padding: '1rem'
                }}
              >
                <svg viewBox="0 0 320 170" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-label="Interactive content and analytics diagram" role="img">
                  {/* Interactive Media */}
                  <rect x="8" y="24" width="86" height="46" rx="8" fill="#ffffff" stroke="#6366f1" strokeWidth="1.5" />
                  <text x="51" y="44" textAnchor="middle" fill="#001238" fontSize="9.5" fontWeight="800">Interactive Media</text>
                  <text x="51" y="58" textAnchor="middle" fill="#64748b" fontSize="7.5" fontWeight="600">3D · Simulation · Web</text>

                  {/* Arrow 1 */}
                  <line x1="94" y1="47" x2="132" y2="47" stroke="#6366f1" strokeWidth="1.8" />
                  <polygon points="130,44 138,47 130,50" fill="#6366f1" />

                  {/* Activity Stream */}
                  <rect x="138" y="24" width="84" height="46" rx="8" fill="#6366f1" />
                  <text x="180" y="44" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="800">Activity Data</text>
                  <text x="180" y="58" textAnchor="middle" fill="#e0e7ff" fontSize="7.5" fontWeight="600">User Interactions</text>

                  {/* Arrow 2 */}
                  <line x1="222" y1="47" x2="258" y2="47" stroke="#6366f1" strokeWidth="1.8" />
                  <polygon points="256,44 264,47 256,50" fill="#6366f1" />

                  {/* Analytics Hub */}
                  <rect x="264" y="24" width="48" height="46" rx="8" fill="#001238" stroke="#3E8F2A" strokeWidth="1.5" />
                  <text x="288" y="45" textAnchor="middle" fill="#67C84A" fontSize="8.5" fontWeight="900">Live</text>
                  <text x="288" y="58" textAnchor="middle" fill="#cbd5e1" fontSize="7" fontWeight="600">Metrics</text>

                  {/* Reporting Flow */}
                  <line x1="288" y1="70" x2="288" y2="120" stroke="#3E8F2A" strokeWidth="1.6" strokeDasharray="3 3" />
                  <rect x="145" y="118" width="167" height="32" rx="6" fill="#ffffff" stroke="#004593" strokeWidth="1.5" />
                  <text x="228" y="138" textAnchor="middle" fill="#001238" fontSize="8.5" fontWeight="800">Central Analytics Dashboard</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 05 — EXTERNAL BLOG RELATIONSHIP BRIDGE (GO DEEPER)                */}
      {/* ========================================================================= */}
      <section
        style={{
          paddingTop: '5rem',
          paddingBottom: '5rem',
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
              <div className="badge-pill" style={{ marginBottom: '0.75rem' }}>
                <BookOpen size={14} color="var(--brand-primary, #3E8F2A)" />
                <span>GO DEEPER</span>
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
              <p style={{ fontSize: 'clamp(0.95rem, 1.15vw, 1.125rem)', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                For practical tutorials, authoring workflows, SCORM/xAPI troubleshooting, LMS
                administration, and engineering playbooks visit the HexaLearn enterprise learning blog.
              </p>
            </div>

            <div style={{ width: 'auto' }} className="glossary-blog-bridge-btn-wrap">
              <a
                href="https://blog.hexalearn.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary glossary-blog-bridge-btn"
                style={{
                  padding: '0.85rem 1.75rem',
                  fontSize: '15.2px',
                  backgroundColor: '#ffffff',
                  border: '1.5px solid var(--border-light)',
                  color: 'var(--brand-navy-950)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  textDecoration: 'none',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-full)'
                }}
              >
                <span>Visit the enterprise learning blog</span>
                <ExternalLink size={15} color="var(--brand-primary, #3E8F2A)" />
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
          <div className="badge-pill dark" style={{ margin: '0 auto 1.25rem', display: 'inline-flex' }}>
            <ShieldCheck size={14} color="var(--brand-accent, #49A429)" />
            <span>DIRECT PRACTICE ALIGNMENT</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              color: '#ffffff',
              marginBottom: '1.25rem',
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              fontWeight: 800
            }}
          >
            Need assistance applying the standard?
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: 'var(--text-inverse-muted)',
              lineHeight: 1.65,
              marginBottom: '2.5rem'
            }}
          >
            Our eLearning & LXD, software engineering, multimedia, digital growth, and quality assurance specialists can help translate
            standards into an enterprise-ready implementation.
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
              style={{
                padding: '0.85rem 2rem',
                fontSize: '15.2px',
                fontWeight: 700,
                gap: '0.65rem'
              }}
            >
              <span>Connect with our experts</span>
              <ArrowRight size={18} color="#ffffff" strokeWidth={2.2} />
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
                padding: '0.85rem 1.75rem',
                fontSize: '15.2px',
                fontWeight: 700,
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                borderColor: 'rgba(255, 255, 255, 0.25)',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.14)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.45)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.06)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <span>Explore our expertise</span>
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* DEFINITION DETAIL MODAL INTERACTION (Temporarily deactivated)            */}
      {/* Set ENABLE_GLOSSARY_POPUP_MODAL = true at the top of the file to activate*/}
      {/* ========================================================================= */}
      {ENABLE_GLOSSARY_POPUP_MODAL && activeModalTerm && (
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
            {/* Header/Category Badge */}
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
                    color: 'var(--brand-primary, #3E8F2A)',
                    padding: '0.2rem 0.6rem',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'rgba(73, 164, 41, 0.08)',
                    border: '1px solid rgba(73, 164, 41, 0.2)',
                    textTransform: 'uppercase'
                  }}
                >
                  {activeModalTerm.category}
                </span>
                {activeModalTerm.standardsBody && (
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Standards body: <strong>{activeModalTerm.standardsBody}</strong>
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
              {activeModalTerm.acronym ? `${formatFacts(activeModalTerm.acronym)} — ${formatFacts(activeModalTerm.term)}` : formatFacts(activeModalTerm.term)}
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
                  color: 'var(--brand-primary, #3E8F2A)',
                  textTransform: 'uppercase',
                  marginBottom: '0.4rem'
                }}
              >Enterprise architecture context:</div>
              <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                {formatFacts(activeModalTerm.fullExplanation)}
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
                >Key architectural characteristics:</div>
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
                      <CheckCircle2 size={15} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0, marginTop: '2px' }} />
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
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', textTransform: 'uppercase' }}>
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
                          backgroundColor: 'rgba(73, 164, 41, 0.08)',
                          color: 'var(--brand-primary, #3E8F2A)',
                          border: '1px solid rgba(73, 164, 41, 0.2)',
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
                <span>Consult on this standard</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Scoped Responsive Styles */}
      <style>{`
        .standards-context-card {
          transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .standards-context-card:hover {
          transform: translateY(-4px) !important;
          border-color: rgba(0, 180, 216, 0.7) !important;
          box-shadow: 0 16px 36px rgba(0, 180, 216, 0.12), 0 4px 12px rgba(0, 18, 56, 0.04) !important;
        }
        .glossary-hero-grid > div {
          min-width: 0;
          width: 100%;
        }
        @media (max-width: 1024px) {
          .glossary-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.25rem !important;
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
        @media (max-width: 768px) {
          .glossary-blog-bridge {
            padding: 1.75rem 1.25rem !important;
            gap: 1.5rem !important;
            flex-direction: column !important;
            align-items: stretch !important;
            box-sizing: border-box !important;
            width: 100% !important;
          }
          .glossary-blog-bridge > div:first-child {
            max-width: 100% !important;
          }
          .glossary-blog-bridge-btn-wrap {
            width: 100% !important;
          }
          .glossary-blog-bridge-btn {
            width: 100% !important;
            max-width: 100% !important;
            justify-content: center !important;
            text-align: center !important;
            box-sizing: border-box !important;
            white-space: normal !important;
            padding: 0.85rem 1.25rem !important;
            font-size: 0.92rem !important;
          }
          .glossary-term-card {
            padding: 1.25rem 1rem !important;
            gap: 1rem !important;
          }
        }
      `}</style>
    </div>
  );
};
