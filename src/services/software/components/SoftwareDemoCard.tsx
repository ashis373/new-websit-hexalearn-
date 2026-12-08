import React, { useState } from 'react';
import { 
  Play, 
  ExternalLink, 
  Server, 
  Layers, 
  Activity, 
  ArrowRight,
  Database,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  Code2
} from 'lucide-react';
import { SoftwareDemoItem } from '../data/softwareDemos';
import { getAppUrl } from '../../urlHelper';

interface SoftwareDemoCardProps {
  demo: SoftwareDemoItem;
  variant?: 'gallery' | 'compact' | 'featured';
  onLaunchDemo?: (demo: SoftwareDemoItem) => void;
  onOpenConsultation?: (topic: string) => void;
}

export const SoftwareDemoCard: React.FC<SoftwareDemoCardProps> = ({
  demo,
  variant = 'gallery',
  onLaunchDemo,
  onOpenConsultation
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const getIcon = (iconName?: string, size = 18) => {
    switch (iconName) {
      case 'Server': return <Server size={size} color={demo.accentColor} />;
      case 'Layers': return <Layers size={size} color={demo.accentColor} />;
      case 'Activity': return <Activity size={size} color={demo.accentColor} />;
      case 'Database': return <Database size={size} color={demo.accentColor} />;
      case 'Cpu': return <Cpu size={size} color={demo.accentColor} />;
      default: return <Code2 size={size} color={demo.accentColor} />;
    }
  };

  const handleCardClick = () => {
    if (onLaunchDemo) {
      onLaunchDemo(demo);
    } else if (demo.demoUrl) {
      window.open(demo.demoUrl, '_blank', 'noopener,noreferrer');
    }
  };

  // =========================================================================
  // 1. Compact Variant for Header Mega Menu
  // =========================================================================
  if (variant === 'compact') {
    return (
      <div
        onClick={handleCardClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          display: 'flex',
          gap: '0.85rem',
          padding: '0.75rem',
          borderRadius: '12px',
          backgroundColor: isHovered ? 'var(--bg-secondary, #f8fafc)' : '#ffffff',
          border: isHovered ? `1.5px solid ${demo.accentColor}` : '1.5px solid rgba(0, 69, 147, 0.08)',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          boxShadow: isHovered ? '0 8px 20px rgba(0, 18, 56, 0.08)' : 'none',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Compact Visual Thumbnail with Software Screenshot or Gradient Fallback */}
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
          {demo.imageUrl ? (
            <img
              src={getAppUrl(demo.imageUrl)}
              alt={demo.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
              onError={(e) => {
                const target = e.currentTarget;
                if (!target.dataset.triedFallback) {
                  target.dataset.triedFallback = 'true';
                  const raw = demo.imageUrl || '';
                  target.src = raw.startsWith('/') ? raw.slice(1) : `/${raw}`;
                  return;
                }
                target.style.display = 'none';
              }}
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                background: demo.thumbnailGradient || 'linear-gradient(135deg, #001238 0%, #004593 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {getIcon(demo.iconName, 26)}
            </div>
          )}

          {/* Bottom Right Play/External Icon Badge */}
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

        {/* Compact Metadata */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
            <span
              style={{
                fontSize: '0.65rem',
                fontWeight: 800,
                color: demo.accentColor,
                textTransform: 'uppercase',
                letterSpacing: '0.04em'
              }}
            >
              {demo.shortBadge || demo.category}
            </span>
            {demo.throughputOrScale && (
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted, #64748b)' }}>
                • {demo.throughputOrScale.split('·')[0].trim()}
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
            {demo.title}
          </h4>

          <div style={{ fontSize: '0.72rem', color: 'var(--brand-blue-600, #004593)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <span>Experience demo</span>
            <ExternalLink size={10} />
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. Full Gallery Card for Landing Page Showcase
  // =========================================================================
  return (
    <div
      onClick={handleCardClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#ffffff',
        borderRadius: '18px',
        border: isHovered ? `1.5px solid ${demo.accentColor}` : '1.5px solid rgba(0, 69, 147, 0.1)',
        boxShadow: isHovered
          ? `0 20px 40px rgba(0, 30, 80, 0.1), 0 0 30px ${demo.accentColor}20`
          : '0 4px 20px rgba(0, 30, 80, 0.04)',
        transform: isHovered ? 'translateY(-4px)' : 'none',
        transition: 'all 0.32s cubic-bezier(0.16, 1, 0.3, 1)',
        cursor: 'pointer',
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      <div>
        {/* Top Visual Frame */}
        <div
          style={{
            height: '180px',
            backgroundColor: '#001238',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {demo.imageUrl ? (
            <img
              src={getAppUrl(demo.imageUrl)}
              alt={demo.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                transition: 'transform 0.4s ease'
              }}
              onError={(e) => {
                const target = e.currentTarget;
                if (!target.dataset.triedFallback) {
                  target.dataset.triedFallback = 'true';
                  const raw = demo.imageUrl || '';
                  target.src = raw.startsWith('/') ? raw.slice(1) : `/${raw}`;
                  return;
                }
                target.style.display = 'none';
              }}
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                background: demo.thumbnailGradient || 'linear-gradient(135deg, #001238 0%, #0284c7 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {getIcon(demo.iconName, 48)}
            </div>
          )}

          {/* Top Category Badge */}
          <div
            style={{
              position: 'absolute',
              top: '12px',
              left: '12px',
              padding: '0.25rem 0.65rem',
              borderRadius: '6px',
              backgroundColor: 'rgba(0, 18, 56, 0.85)',
              backdropFilter: 'blur(6px)',
              border: `1px solid ${demo.accentColor}60`,
              color: '#ffffff',
              fontSize: '0.72rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.04em'
            }}
          >
            {demo.shortBadge || demo.category}
          </div>

          {/* Top Right Live Badge */}
          <div
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              padding: '0.2rem 0.55rem',
              borderRadius: '4px',
              backgroundColor: 'rgba(103, 200, 74, 0.95)',
              color: '#ffffff',
              fontSize: '0.68rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              boxShadow: '0 2px 6px rgba(0,0,0,0.25)'
            }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#ffffff' }} />
            <span>LIVE DEMO</span>
          </div>

          {/* Bottom Overlay Pill: Architecture Type */}
          <div
            style={{
              position: 'absolute',
              bottom: '10px',
              left: '12px',
              right: '12px',
              padding: '0.35rem 0.65rem',
              borderRadius: '6px',
              backgroundColor: 'rgba(0, 18, 56, 0.85)',
              backdropFilter: 'blur(6px)',
              fontSize: '0.72rem',
              color: '#e2e8f0',
              fontFamily: 'monospace',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
          >
            {demo.architectureType}
          </div>
        </div>

        {/* Content Body */}
        <div style={{ padding: '1.5rem' }}>
          {/* Card Title (H3) in Sentence case */}
          <h3
            style={{
              fontSize: 'clamp(1.2rem, 1.8vw, 1.45rem)',
              fontWeight: 800,
              color: 'var(--brand-navy-950, #001238)',
              margin: '0 0 0.5rem',
              lineHeight: 1.25
            }}
          >
            {demo.title}
          </h3>

          {/* Description */}
          <p
            style={{
              fontSize: '0.90rem',
              color: 'var(--text-secondary, #475569)',
              lineHeight: 1.6,
              margin: '0 0 1.25rem'
            }}
          >
            {demo.description}
          </p>

          {/* Scale Metric Highlight */}
          <div
            style={{
              backgroundColor: 'var(--bg-secondary, #f8fafc)',
              borderRadius: '8px',
              padding: '0.65rem 0.85rem',
              borderLeft: `3px solid ${demo.accentColor}`,
              marginBottom: '1.25rem',
              fontSize: '0.80rem',
              color: 'var(--brand-navy-950, #001238)',
              fontWeight: 600
            }}
          >
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted, #64748b)', textTransform: 'uppercase', fontWeight: 800 }}>
              VERIFIED SCALE:
            </div>
            {demo.throughputOrScale}
          </div>

          {/* Tech Stack Chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
            {demo.techStack.map((tech) => (
              <span
                key={tech}
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  padding: '0.2rem 0.5rem',
                  borderRadius: '4px',
                  backgroundColor: '#f1f5f9',
                  color: 'var(--brand-navy-950, #001238)',
                  border: '1px solid #e2e8f0'
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Action */}
      <div
        style={{
          padding: '1rem 1.5rem',
          borderTop: '1px solid #f1f5f9',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.85rem',
          fontWeight: 700,
          color: demo.accentColor
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
          <span>Launch interactive demo</span>
          <ExternalLink size={13} />
        </span>
        <ArrowRight size={15} />
      </div>
    </div>
  );
};
