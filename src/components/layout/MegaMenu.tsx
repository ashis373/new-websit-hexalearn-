import React, { useState } from 'react';
import { 
  GraduationCap, 
  Code2, 
  Palette, 
  TrendingUp, 
  ShieldCheck, 
  ChevronRight, 
  ArrowRight,
  Shield,
  Layers,
  CheckCircle2,
  ExternalLink,
  Play,
  Film,
  Search
} from 'lucide-react';
import { NAV_SERVICES_ARCHITECTURE, NavServiceCategory } from '../../data/navigation';
import { FEATURED_ELEARNING_DEMOS } from '../../services/elearning/data/elearningDemos';
import { LearningDemoCard } from '../../services/elearning/components/LearningDemoCard';
import { FEATURED_SOFTWARE_DEMOS } from '../../services/software/data/softwareDemos';
import { SoftwareDemoCard } from '../../services/software/components/SoftwareDemoCard';
import { FEATURED_MULTIMEDIA_DEMOS } from '../../services/multimedia/data/multimediaDemos';
import { FEATURED_DIGITAL_MARKETING_DEMOS } from '../../services/digital-marketing/data/digitalMarketingDemos';
import { FEATURED_QA_DEMOS } from '../../services/qa/data/qaDemos';
import { getAppUrl, getAssetUrl } from '../../services/urlHelper';

interface MegaMenuProps {
  onClose: () => void;
  onSelectService?: (serviceSlug: string) => void;
  onOpenConsultation?: (topic: string) => void;
}

const MegaMenuCompactCard: React.FC<{
  title: string;
  badge: string;
  metric?: string;
  accentColor: string;
  imageUrl?: string;
  thumbnailGradient?: string;
  icon?: React.ReactNode;
  onClick: () => void;
}> = ({ title, badge, metric, accentColor, imageUrl, thumbnailGradient, icon, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'flex',
        gap: '0.85rem',
        padding: '0.75rem',
        borderRadius: '12px',
        backgroundColor: isHovered ? 'var(--bg-secondary, #f8fafc)' : '#ffffff',
        border: isHovered ? `1.5px solid ${accentColor}` : '1.5px solid rgba(0, 69, 147, 0.08)',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        boxShadow: isHovered ? '0 8px 20px rgba(0, 18, 56, 0.08)' : 'none',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          width: '68px',
          height: '68px',
          borderRadius: '10px',
          backgroundColor: 'var(--brand-navy-950, #001238)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          position: 'relative',
          overflow: 'hidden',
          boxShadow: 'inset 0 0 12px rgba(0,0,0,0.4)',
          border: '1px solid rgba(255,255,255,0.1)'
        }}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              background: thumbnailGradient || 'linear-gradient(135deg, #001238 0%, #004593 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {icon}
          </div>
        )}
        <div
          style={{
            position: 'absolute',
            bottom: '4px',
            right: '4px',
            width: '18px',
            height: '18px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 6px rgba(0,0,0,0.35)',
            zIndex: 2
          }}
        >
          <Play size={10} color="var(--brand-navy-950, #001238)" fill="var(--brand-navy-950, #001238)" />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
          <span
            style={{
              fontSize: '0.65rem',
              fontWeight: 800,
              color: accentColor,
              textTransform: 'uppercase',
              letterSpacing: '0.04em'
            }}
          >
            {badge}
          </span>
          {metric && (
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted, #64748b)' }}>
              • {metric}
            </span>
          )}
        </div>
        <h4
          style={{
            fontSize: '0.85rem',
            fontWeight: 800,
            color: 'var(--brand-navy-950, #001238)',
            margin: '0 0 0.25rem',
            lineHeight: 1.25,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}
        >
          {title}
        </h4>
        <div style={{ fontSize: '0.72rem', color: 'var(--brand-blue-600, #004593)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <span>Experience demo</span>
          <ExternalLink size={10} />
        </div>
      </div>
    </div>
  );
};

export const MegaMenu: React.FC<MegaMenuProps> = ({ 
  onClose, 
  onSelectService,
  onOpenConsultation 
}) => {
  const [activeTabId, setActiveTabId] = useState<string>('elearning');

  const getCategoryIcon = (iconName: string, color: string, size = 20) => {
    switch (iconName) {
      case 'GraduationCap': return <GraduationCap size={size} color={color} />;
      case 'Code2': return <Code2 size={size} color={color} />;
      case 'Palette': return <Palette size={size} color={color} />;
      case 'TrendingUp': return <TrendingUp size={size} color={color} />;
      case 'ShieldCheck': return <ShieldCheck size={size} color={color} />;
      default: return <Layers size={size} color={color} />;
    }
  };

  const activeCategory: NavServiceCategory = 
    NAV_SERVICES_ARCHITECTURE.find(cat => cat.id === activeTabId) || NAV_SERVICES_ARCHITECTURE[0];

  return (
    <div 
      className="mega-menu-overlay"
      style={{
        position: 'absolute',
        top: '100%',
        left: 0,
        width: '100%',
        backgroundColor: '#ffffff',
        boxShadow: '0 20px 40px -10px rgba(0, 18, 56, 0.16)',
        borderBottom: '1.5px solid var(--border-light)',
        borderTop: '1px solid var(--border-light)',
        zIndex: 999,
        animation: 'fadeInUp 0.16s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      <div className="container-wide" style={{ padding: '1.15rem 1.5rem 1rem' }}>
        {/* Top Header Banner in Mega Menu - Compact Strip */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: '0.65rem',
          marginBottom: '0.85rem',
          borderBottom: '1px solid var(--border-light)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-blue-600)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Capability directory
            </span>
            <span style={{ width: '3px', height: '3px', borderRadius: '50%', backgroundColor: 'var(--border-light)' }} />
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--brand-navy-950)' }}>
              Five specialized disciplines · One synchronized delivery partner
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', fontSize: '0.75rem', color: 'var(--text-muted)' }} className="mega-menu-trust-strip">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Layers size={13} color="var(--brand-blue-600)" />
              Dedicated pods
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Shield size={13} color="var(--brand-blue-600)" />
              100% Client IP
            </span>
          </div>
        </div>

        {/* Mega Menu Two-Column Layout: Left Category Selector + Right Structured Service Tree */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '260px 1fr',
          gap: '1.75rem',
          minHeight: 'auto'
        }}>
          {/* Left: 5 Enterprise Practice Categories */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.25rem',
            borderRight: '1px solid var(--border-light)',
            paddingRight: '1.15rem'
          }}>
            {NAV_SERVICES_ARCHITECTURE.map((category) => {
              const isActive = activeTabId === category.id;
              return (
                <div
                  key={category.id}
                  onMouseEnter={() => setActiveTabId(category.id)}
                  onClick={() => {
                    setActiveTabId(category.id);
                    onSelectService?.(category.slug);
                  }}
                  style={{
                    padding: '0.55rem 0.75rem',
                    borderRadius: 'var(--radius-md, 8px)',
                    backgroundColor: isActive ? 'var(--bg-secondary)' : 'transparent',
                    borderLeft: isActive ? `3.5px solid ${category.accentColor}` : '3.5px solid transparent',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '6px',
                      backgroundColor: isActive ? '#ffffff' : 'rgba(0, 69, 147, 0.05)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: isActive ? '0 1px 4px rgba(0,0,0,0.06)' : 'none'
                    }}>
                      {getCategoryIcon(category.icon, category.accentColor, 15)}
                    </div>
                    <div>
                      <div style={{
                        fontSize: '0.825rem',
                        fontWeight: 700,
                        color: isActive ? 'var(--brand-navy-950)' : 'var(--text-primary)'
                      }}>
                        {category.name}
                      </div>
                    </div>
                  </div>

                  <ChevronRight 
                    size={14} 
                    color={isActive ? 'var(--brand-blue-600)' : 'var(--text-muted)'} 
                    style={{ transform: isActive ? 'translateX(2px)' : 'none', transition: 'transform 0.15s' }}
                  />
                </div>
              );
            })}
          </div>

          {/* Right: Active Category Service Architecture Tree */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              {/* Category Header Banner - Compact */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <h3 style={{ fontSize: '1.05rem', color: 'var(--brand-navy-950)', margin: 0, fontWeight: 800 }}>
                    {activeCategory.name}
                  </h3>
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    lineHeight: 1,
                    padding: '0.22rem 0.55rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: `${activeCategory.accentColor}18`,
                    color: 'var(--brand-navy-950)'
                  }}>Enterprise practice</span>
                </div>

                <a
                  href={getAppUrl(activeCategory.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectService?.(activeCategory.slug);
                    onClose();
                  }}
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--brand-blue-600)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    padding: '0.25rem 0.65rem',
                    borderRadius: 'var(--radius-sm, 6px)',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-light)',
                    textDecoration: 'none',
                    flexShrink: 0
                  }}
                >
                  <span>{activeCategory.viewAllLabel}</span>
                  <ArrowRight size={11} />
                </a>
              </div>

              {/* Service Groups Grid (2 or 3 Columns of Categorized Services) */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${activeCategory.groups.length}, minmax(0, 1fr))`,
                gap: '1.25rem'
              }}>
                {activeCategory.groups.map((group, gIdx) => (
                  <div key={gIdx} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <div style={{
                      fontSize: '0.675rem',
                      fontWeight: 800,
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      paddingBottom: '0.2rem',
                      borderBottom: '1px solid var(--border-light)'
                    }}>
                      {group.groupName}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                      {group.items.map((service) => (
                        <a
                          key={service.id}
                          href={getAppUrl(service.slug)}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectService?.(service.slug);
                            onClose();
                          }}
                          style={{
                            padding: '0.3rem 0.45rem',
                            borderRadius: 'var(--radius-sm, 6px)',
                            fontSize: '0.785rem',
                            lineHeight: 1.35,
                            color: 'var(--text-primary)',
                            fontWeight: 600,
                            textDecoration: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '0.5rem',
                            transition: 'all 0.15s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = 'var(--bg-secondary)';
                            e.currentTarget.style.color = 'var(--brand-blue-600)';
                            e.currentTarget.style.transform = 'translateX(2px)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                            e.currentTarget.style.color = 'var(--text-primary)';
                            e.currentTarget.style.transform = 'none';
                          }}
                        >
                          <span style={{ flex: 1 }}>{service.name}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* SPECIAL ELEARNING DEMO SHOWCASE (Exactly 3 Featured Demos) - Compact Strip */}
              {activeCategory.id === 'elearning' && (
                <div
                  style={{
                    marginTop: '0.85rem',
                    padding: '0.65rem 0.85rem',
                    backgroundColor: 'var(--bg-secondary, #f8fafc)',
                    borderRadius: 'var(--radius-md, 8px)',
                    border: '1px solid rgba(0, 69, 147, 0.09)'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.5rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.685rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        FEATURED EXPERIENCES
                      </span>
                    </div>

                    <a
                      href={getAppUrl('/elearning/demos')}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectService?.('/elearning/demos');
                        onClose();
                      }}
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: 'var(--brand-blue-600, #004593)',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.2rem'
                      }}
                    >
                      <span>Explore 30+ experiences</span>
                      <ArrowRight size={11} />
                    </a>
                  </div>

                  {/* 3 Compact Featured Demo Cards */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: '0.65rem'
                    }}
                  >
                    {FEATURED_ELEARNING_DEMOS.map((demo) => (
                      <LearningDemoCard
                        key={demo.id}
                        demo={demo}
                        variant="compact"
                        onLaunchDemo={() => {
                          onSelectService?.('/elearning/demos');
                          onClose();
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* SPECIAL SOFTWARE DEMO SHOWCASE (Exactly 3 Featured Demos) - Compact Strip */}
              {activeCategory.id === 'software' && (
                <div
                  style={{
                    marginTop: '0.85rem',
                    padding: '0.65rem 0.85rem',
                    backgroundColor: 'var(--bg-secondary, #f8fafc)',
                    borderRadius: 'var(--radius-md, 8px)',
                    border: '1px solid rgba(0, 69, 147, 0.09)'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.5rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.685rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        FEATURED EXPERIENCES
                      </span>
                    </div>

                    <a
                      href={getAppUrl('/software/demos')}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectService?.('/software/demos');
                        onClose();
                      }}
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: 'var(--brand-blue-600, #004593)',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.2rem'
                      }}
                    >
                      <span>Explore software builds</span>
                      <ArrowRight size={11} />
                    </a>
                  </div>

                  {/* 3 Compact Featured Software Demo Cards */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: '0.65rem'
                    }}
                  >
                    {FEATURED_SOFTWARE_DEMOS.slice(0, 3).map((demo) => (
                      <SoftwareDemoCard
                        key={demo.id}
                        demo={demo}
                        variant="compact"
                        onLaunchDemo={() => {
                          onSelectService?.('/software/demos');
                          onClose();
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* SPECIAL MULTIMEDIA DEMO SHOWCASE - Compact Strip */}
              {activeCategory.id === 'multimedia' && (
                <div
                  style={{
                    marginTop: '0.85rem',
                    padding: '0.65rem 0.85rem',
                    backgroundColor: 'var(--bg-secondary, #f8fafc)',
                    borderRadius: 'var(--radius-md, 8px)',
                    border: '1px solid rgba(0, 69, 147, 0.09)'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.5rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.685rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        FEATURED EXPERIENCES
                      </span>
                    </div>

                    <a
                      href={getAppUrl('/multimedia/demos')}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectService?.('/multimedia/demos');
                        onClose();
                      }}
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: 'var(--brand-blue-600, #004593)',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.2rem'
                      }}
                    >
                      <span>Explore creative experiences</span>
                      <ArrowRight size={11} />
                    </a>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: '0.65rem'
                    }}
                  >
                    {FEATURED_MULTIMEDIA_DEMOS.slice(0, 3).map((demo) => (
                      <MegaMenuCompactCard
                        key={demo.id}
                        title={demo.title}
                        badge={demo.category}
                        metric={demo.duration}
                        accentColor={demo.accentColor}
                        thumbnailGradient={demo.thumbnailGradient}
                        imageUrl={getAppUrl(demo.imageUrl)}
                        icon={<Film size={24} color={demo.accentColor} />}
                        onClick={() => {
                          onSelectService?.('/multimedia/demos');
                          onClose();
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* SPECIAL DIGITAL MARKETING DEMO SHOWCASE - Compact Strip */}
              {activeCategory.id === 'digital-marketing' && (
                <div
                  style={{
                    marginTop: '0.85rem',
                    padding: '0.65rem 0.85rem',
                    backgroundColor: 'var(--bg-secondary, #f8fafc)',
                    borderRadius: 'var(--radius-md, 8px)',
                    border: '1px solid rgba(0, 69, 147, 0.09)'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.5rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.685rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        FEATURED EXPERIENCES
                      </span>
                    </div>

                    <a
                      href={getAppUrl('/digital-marketing/demos')}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectService?.('/digital-marketing/demos');
                        onClose();
                      }}
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: 'var(--brand-blue-600, #004593)',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.2rem'
                      }}
                    >
                      <span>Explore growth playbooks</span>
                      <ArrowRight size={11} />
                    </a>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: '0.65rem'
                    }}
                  >
                    {FEATURED_DIGITAL_MARKETING_DEMOS.slice(0, 3).map((demo) => (
                      <MegaMenuCompactCard
                        key={demo.id}
                        title={demo.title}
                        badge={demo.category}
                        metric={demo.kpiMetric}
                        accentColor={demo.accentColor}
                        thumbnailGradient={demo.thumbnailGradient}
                        imageUrl={getAppUrl(demo.imageUrl)}
                        icon={<Search size={24} color={demo.accentColor} />}
                        onClick={() => {
                          onSelectService?.('/digital-marketing/demos');
                          onClose();
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* SPECIAL QA DEMO SHOWCASE - Compact Strip */}
              {activeCategory.id === 'qa-testing' && (
                <div
                  style={{
                    marginTop: '0.85rem',
                    padding: '0.65rem 0.85rem',
                    backgroundColor: 'var(--bg-secondary, #f8fafc)',
                    borderRadius: 'var(--radius-md, 8px)',
                    border: '1px solid rgba(0, 69, 147, 0.09)'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.5rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.685rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        FEATURED EXPERIENCES
                      </span>
                    </div>

                    <a
                      href={getAppUrl('/qa/demos')}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectService?.('/qa/demos');
                        onClose();
                      }}
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: 'var(--brand-blue-600, #004593)',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.2rem'
                      }}
                    >
                      <span>Explore QA test suites</span>
                      <ArrowRight size={11} />
                    </a>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: '0.65rem'
                    }}
                  >
                    {FEATURED_QA_DEMOS.slice(0, 3).map((demo) => (
                      <MegaMenuCompactCard
                        key={demo.id}
                        title={demo.title}
                        badge={demo.category}
                        metric={demo.testCoverage}
                        accentColor={demo.accentColor}
                        thumbnailGradient={demo.thumbnailGradient}
                        imageUrl={getAssetUrl(demo.imageUrl)}
                        icon={<ShieldCheck size={24} color={demo.accentColor} />}
                        onClick={() => {
                          onSelectService?.('/qa/demos');
                          onClose();
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Strategic Engagement Bar - Ultra-Slim */}
            <div style={{
              marginTop: '0.75rem',
              paddingTop: '0.5rem',
              borderTop: '1px solid var(--border-light)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>
                Need enterprise scoping or RFP response?
              </div>
              <button
                onClick={() => {
                  onOpenConsultation?.(`${activeCategory.name} Scoping`);
                  onClose();
                }}
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: 'var(--brand-blue-600)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  padding: 0
                }}
              >
                <span>{activeCategory.name === 'Software Engineering' ? 'Request Technical Architecture Scope' : `Request ${activeCategory.name} Technical Scope`}</span>
                <ChevronRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
