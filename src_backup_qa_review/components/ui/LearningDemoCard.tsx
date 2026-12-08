import React, { useState } from 'react';
import { 
  Play, 
  ExternalLink, 
  Sparkles, 
  Target, 
  Gamepad2, 
  Server, 
  Code2, 
  Clock, 
  Eye, 
  ShieldCheck, 
  ShieldAlert, 
  RefreshCw, 
  Lock, 
  Globe2, 
  FileCheck, 
  TrendingUp, 
  Compass,
  CheckCircle2,
  X
} from 'lucide-react';
import { ElearningDemoItem } from '../../data/elearningDemos';

interface LearningDemoCardProps {
  demo: ElearningDemoItem;
  variant?: 'gallery' | 'compact' | 'featured';
  onLaunchDemo?: (demo: ElearningDemoItem) => void;
  onOpenConsultation?: (topic: string) => void;
}

export const LearningDemoCard: React.FC<LearningDemoCardProps> = ({
  demo,
  variant = 'gallery',
  onLaunchDemo,
  onOpenConsultation
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getIcon = (iconName: string, size = 18) => {
    switch (iconName) {
      case 'Server': return <Server size={size} color={demo.accentColor} />;
      case 'Target': return <Target size={size} color={demo.accentColor} />;
      case 'Gamepad2': return <Gamepad2 size={size} color={demo.accentColor} />;
      case 'Code2': return <Code2 size={size} color={demo.accentColor} />;
      case 'Clock': return <Clock size={size} color={demo.accentColor} />;
      case 'Eye': return <Eye size={size} color={demo.accentColor} />;
      case 'ShieldCheck': return <ShieldCheck size={size} color={demo.accentColor} />;
      case 'ShieldAlert': return <ShieldAlert size={size} color={demo.accentColor} />;
      case 'RefreshCw': return <RefreshCw size={size} color={demo.accentColor} />;
      case 'Lock': return <Lock size={size} color={demo.accentColor} />;
      case 'Globe2': return <Globe2 size={size} color={demo.accentColor} />;
      case 'FileCheck': return <FileCheck size={size} color={demo.accentColor} />;
      case 'TrendingUp': return <TrendingUp size={size} color={demo.accentColor} />;
      default: return <Compass size={size} color={demo.accentColor} />;
    }
  };

  const handleCardClick = () => {
    if (onLaunchDemo) {
      onLaunchDemo(demo);
    } else {
      setIsModalOpen(true);
    }
  };

  // 1. Compact Variant for Header Mega Menu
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
        {/* Compact Visual Thumbnail */}
        <div
          style={{
            width: '68px',
            height: '68px',
            borderRadius: '8px',
            background: demo.thumbnailGradient,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            position: 'relative',
            boxShadow: 'inset 0 0 12px rgba(0,0,0,0.3)'
          }}
        >
          {getIcon(demo.iconName, 22)}
          <div
            style={{
              position: 'absolute',
              bottom: '4px',
              right: '4px',
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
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
              {demo.category}
            </span>
            {demo.duration && (
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted, #64748b)' }}>
                • {demo.duration}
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
            <span>Experience Demo</span>
            <ExternalLink size={10} />
          </div>
        </div>
      </div>
    );
  }

  // 2. Full Gallery Visual Experience Card (Dedicated Showcase /elearning/demos)
  return (
    <>
      <div
        onClick={handleCardClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          display: 'flex',
          flexDirection: 'column',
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
        {/* Large Visual Screen Header with Holographic Grid Artwork */}
        <div
          style={{
            height: '190px',
            background: demo.thumbnailGradient,
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
        >
          {/* Cyber Micro-Matrix Grid */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
              opacity: isHovered ? 0.9 : 0.6,
              transition: 'opacity 0.3s ease',
              pointerEvents: 'none'
            }}
          />

          {/* Ambient Glow Orb behind icon */}
          <div
            style={{
              position: 'absolute',
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              background: `radial-gradient(circle, ${demo.accentColor} 0%, transparent 70%)`,
              opacity: isHovered ? 0.6 : 0.3,
              filter: 'blur(25px)',
              transition: 'all 0.35s ease'
            }}
          />

          {/* Top Badges (Category & Duration) */}
          <div
            style={{
              position: 'absolute',
              top: '1rem',
              left: '1rem',
              right: '1rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              zIndex: 2
            }}
          >
            <span
              style={{
                fontSize: '0.7rem',
                fontWeight: 800,
                padding: '0.25rem 0.65rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: 'rgba(0, 18, 56, 0.75)',
                backdropFilter: 'blur(8px)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                letterSpacing: '0.04em'
              }}
            >
              {demo.category}
            </span>

            {demo.duration && (
              <span
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  padding: '0.2rem 0.55rem',
                  borderRadius: 'var(--radius-full, 9999px)',
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(8px)',
                  color: '#ffffff'
                }}
              >
                ⏱ {demo.duration}
              </span>
            )}
          </div>

          {/* Center Playable Visual Token */}
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '16px',
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              boxShadow: '0 12px 28px rgba(0, 0, 0, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: isHovered ? 'scale(1.12)' : 'scale(1)',
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              position: 'relative',
              zIndex: 2
            }}
          >
            {getIcon(demo.iconName, 26)}
          </div>

          {/* Hover Play Button Overlay Pill */}
          <div
            style={{
              position: 'absolute',
              bottom: '1rem',
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-full, 9999px)',
              backgroundColor: 'rgba(0, 18, 56, 0.85)',
              backdropFilter: 'blur(8px)',
              color: '#ffffff',
              fontSize: '0.72rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              opacity: isHovered ? 1 : 0.8,
              transform: isHovered ? 'translateY(0)' : 'translateY(4px)',
              transition: 'all 0.25s ease',
              zIndex: 2,
              border: `1px solid ${demo.accentColor}88`
            }}
          >
            <Play size={12} color="var(--brand-accent-vibrant, #67C84A)" fill="var(--brand-accent-vibrant, #67C84A)" />
            <span>INTERACTIVE PREVIEW</span>
          </div>
        </div>

        {/* Card Body */}
        <div style={{ padding: '1.65rem 1.5rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
          <div>
            <h3
              style={{
                fontSize: '1.15rem',
                fontWeight: 800,
                color: 'var(--brand-navy-950, #001238)',
                margin: '0 0 0.65rem',
                lineHeight: 1.35
              }}
            >
              {demo.title}
            </h3>

            <p
              style={{
                fontSize: '0.875rem',
                color: 'var(--text-secondary, #475569)',
                lineHeight: 1.55,
                margin: '0 0 1.15rem'
              }}
            >
              {demo.description}
            </p>
          </div>

          <div>
            {/* Tech / Format Specification Chip */}
            <div
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: 'var(--brand-navy-950, #001238)',
                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                padding: '0.45rem 0.75rem',
                borderRadius: '8px',
                border: '1px solid var(--border-light, #e2e8f0)',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: demo.accentColor }} />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {demo.formatOrTech}
              </span>
            </div>

            {/* Launch Action Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleCardClick();
              }}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '10px',
                backgroundColor: isHovered ? 'var(--brand-blue-600, #004593)' : '#ffffff',
                color: isHovered ? '#ffffff' : 'var(--brand-navy-950, #001238)',
                border: isHovered ? '1px solid var(--brand-blue-600, #004593)' : '1px solid var(--border-light, #e2e8f0)',
                fontSize: '0.85rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.45rem',
                transition: 'all 0.2s ease'
              }}
            >
              <span>Launch Interactive Demo</span>
              <Play size={13} fill={isHovered ? '#ffffff' : 'var(--brand-blue-600, #004593)'} color={isHovered ? '#ffffff' : 'var(--brand-blue-600, #004593)'} />
            </button>
          </div>
        </div>
      </div>

      {/* Standalone Interactive Sandbox Modal */}
      {isModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 18, 56, 0.85)',
            backdropFilter: 'blur(10px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
            animation: 'fadeIn 0.2s ease'
          }}
          onClick={() => setIsModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              maxWidth: '840px',
              width: '100%',
              overflow: 'hidden',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.35)',
              border: '1.5px solid rgba(255, 255, 255, 0.2)',
              position: 'relative'
            }}
          >
            {/* Modal Header */}
            <div
              style={{
                background: demo.thumbnailGradient,
                padding: '2rem 2.5rem',
                color: '#ffffff',
                position: 'relative'
              }}
            >
              <button
                onClick={() => setIsModalOpen(false)}
                style={{
                  position: 'absolute',
                  top: '1.25rem',
                  right: '1.25rem',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  border: 'none',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={20} />
              </button>

              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.5rem', color: '#38bdf8' }}>
                <Sparkles size={14} color="var(--brand-accent-vibrant, #67C84A)" />
                <span>INTERACTIVE ELEARNING DEMO</span>
              </div>

              <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 1.85rem)', fontWeight: 800, margin: '0 0 0.75rem', lineHeight: 1.25 }}>
                {demo.title}
              </h2>

              <p style={{ fontSize: '0.95rem', color: 'rgba(255, 255, 255, 0.85)', margin: 0, maxWidth: '640px', lineHeight: 1.55 }}>
                {demo.description}
              </p>
            </div>

            {/* Modal Content Sandbox */}
            <div style={{ padding: '2rem 2.5rem' }}>
              <div
                style={{
                  backgroundColor: 'var(--bg-secondary, #f8fafc)',
                  borderRadius: '16px',
                  padding: '2rem',
                  border: '1.5px dashed var(--border-light, #cbd5e1)',
                  textAlign: 'center',
                  marginBottom: '1.75rem'
                }}
              >
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '16px',
                    backgroundColor: '#ffffff',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.25rem'
                  }}
                >
                  {getIcon(demo.iconName, 30)}
                </div>

                <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', marginBottom: '0.35rem' }}>
                  Interactive Live Experience Ready
                </div>
                <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary, #475569)', maxWidth: '480px', margin: '0 auto 1.25rem', lineHeight: 1.5 }}>
                  This interactive module is engineered in <strong>{demo.formatOrTech}</strong>. It demonstrates verified pedagogy:
                  <div style={{ fontWeight: 600, color: 'var(--brand-navy-950, #001238)', marginTop: '0.35rem' }}>
                    "{demo.learningObjective}"
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => {
                      alert(`Launching interactive demonstration: ${demo.title}`);
                    }}
                    className="btn btn-primary"
                    style={{ padding: '0.75rem 1.65rem', fontSize: '0.875rem', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                  >
                    <Play size={15} fill="#ffffff" />
                    <span>Launch Fullscreen Player</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsModalOpen(false);
                      onOpenConsultation?.(`eLearning Demo: ${demo.title}`);
                    }}
                    className="btn btn-secondary"
                    style={{ padding: '0.75rem 1.45rem', fontSize: '0.875rem', fontWeight: 800 }}
                  >
                    Request Custom Build Like This
                  </button>
                </div>
              </div>

              {/* Learning Highlights */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                <div style={{ padding: '0.85rem', borderRadius: '10px', backgroundColor: 'var(--bg-secondary, #f8fafc)', border: '1px solid var(--border-light, #e2e8f0)' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase' }}>
                    CATEGORY
                  </div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--brand-navy-950, #001238)' }}>
                    {demo.category}
                  </div>
                </div>
                <div style={{ padding: '0.85rem', borderRadius: '10px', backgroundColor: 'var(--bg-secondary, #f8fafc)', border: '1px solid var(--border-light, #e2e8f0)' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase' }}>
                    ARCHITECTURE
                  </div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--brand-navy-950, #001238)' }}>
                    {demo.level || 'Interactive'}
                  </div>
                </div>
                <div style={{ padding: '0.85rem', borderRadius: '10px', backgroundColor: 'var(--bg-secondary, #f8fafc)', border: '1px solid var(--border-light, #e2e8f0)' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase' }}>
                    STANDARDS
                  </div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--brand-navy-950, #001238)' }}>
                    SCORM / xAPI / WCAG
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
