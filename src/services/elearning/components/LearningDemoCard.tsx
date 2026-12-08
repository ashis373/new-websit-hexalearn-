import React, { useState } from 'react';
import { 
  Play, 
  ExternalLink, 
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
  CheckCircle2
} from 'lucide-react';
import { ElearningDemoItem } from '../data/elearningDemos';
import { DemoSmallSvg } from './DemoSmallSvg';
import { getAssetUrl } from '../../urlHelper';

interface LearningDemoCardProps {
  demo: ElearningDemoItem;
  variant?: 'gallery' | 'compact' | 'featured';
  onLaunchDemo?: (demo: ElearningDemoItem) => void;
  onOpenConsultation?: (topic: string) => void;
}

export const LearningDemoCard: React.FC<LearningDemoCardProps> = ({
  demo,
  variant = 'gallery',
  onLaunchDemo
}) => {
  const [isHovered, setIsHovered] = useState(false);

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

  const handleLaunchDemo = () => {
    if (onLaunchDemo) {
      onLaunchDemo(demo);
    } else if (demo.demoUrl) {
      window.open(demo.demoUrl, '_blank', 'noopener,noreferrer');
    }
  };

  // 1. Compact Variant for Header Mega Menu
  if (variant === 'compact') {
    return (
      <div
        onClick={handleLaunchDemo}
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
        {/* Compact Visual Thumbnail with Demo Image or Small SVG */}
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
              src={getAssetUrl(demo.imageUrl)}
              alt={demo.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          ) : (
            <div style={{ width: '120px', height: '68px', position: 'absolute', top: 0, left: '-26px' }}>
              <DemoSmallSvg
                categorySlug={demo.categorySlug}
                category={demo.category}
                demoId={demo.id}
                accentColor={demo.accentColor}
                isHovered={isHovered}
              />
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
            <span>Experience demo</span>
            <ExternalLink size={10} />
          </div>
        </div>
      </div>
    );
  }

  // 2. Full Gallery Visual Experience Card (Dedicated Showcase /elearning/demos)
  return (
    <div
      onClick={handleLaunchDemo}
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
        {/* Visual Screen Header with Small Demo SVG Preview */}
        <div
          style={{
            height: '210px',
            backgroundColor: '#010c22',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderBottom: '1px solid rgba(0, 69, 147, 0.08)'
          }}
        >
          {demo.imageUrl ? (
            <img
              src={getAssetUrl(demo.imageUrl)}
              alt={demo.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                transition: 'transform 0.4s ease'
              }}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                transform: isHovered ? 'scale(1.02)' : 'scale(1)',
                transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              <DemoSmallSvg
                categorySlug={demo.categorySlug}
                category={demo.category}
                demoId={demo.id}
                accentColor={demo.accentColor}
                isHovered={isHovered}
              />
            </div>
          )}

          {/* Top Badges (Category & Duration) */}
          <div
            style={{
              position: 'absolute',
              top: '0.65rem',
              left: '0.75rem',
              right: '0.75rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              zIndex: 3,
              pointerEvents: 'none'
            }}
          >
            <span
              style={{
                fontSize: '0.68rem',
                fontWeight: 800,
                padding: '0.22rem 0.65rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: 'rgba(0, 14, 38, 0.78)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                letterSpacing: '0.04em'
              }}
            >
              {demo.category}
            </span>

            {demo.duration && (
              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  padding: '0.22rem 0.6rem',
                  borderRadius: 'var(--radius-full, 9999px)',
                  backgroundColor: 'rgba(0, 14, 38, 0.78)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  color: 'rgba(255, 255, 255, 0.92)',
                  border: '1px solid rgba(255, 255, 255, 0.14)'
                }}
              >
                ⏱ {demo.duration}
              </span>
            )}
          </div>

          {/* Hover Play Button Overlay Pill (Reveals smoothly on hover) */}
          <div
            style={{
              position: 'absolute',
              bottom: '0.85rem',
              padding: '0.4rem 1rem',
              borderRadius: 'var(--radius-full, 9999px)',
              backgroundColor: 'rgba(0, 14, 42, 0.92)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              color: '#ffffff',
              fontSize: '0.72rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              opacity: isHovered ? 1 : 0,
              transform: isHovered ? 'translateY(0)' : 'translateY(8px)',
              transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
              zIndex: 3,
              border: `1px solid ${demo.accentColor}`,
              boxShadow: `0 8px 24px rgba(0, 0, 0, 0.5), 0 0 16px ${demo.accentColor}44`,
              pointerEvents: 'none'
            }}
          >
            <Play size={11} color="#67C84A" fill="#67C84A" />
            <span>INTERACTIVE PREVIEW</span>
          </div>
        </div>

        {/* Card Body */}
        <div style={{ padding: '1.65rem 1.5rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
          <div>
            <h3
              style={{
                fontSize: 'clamp(1.25rem, 2vw, 1.45rem)',
                fontWeight: 800,
                color: 'var(--brand-navy-950, #001238)',
                margin: '0 0 0.65rem',
                lineHeight: 1.3
              }}
            >
              {demo.title}
            </h3>

            <p
              style={{
                fontSize: '0.925rem',
                color: 'var(--text-secondary, #475569)',
                lineHeight: 1.65,
                margin: '0 0 1.15rem'
              }}
            >
              {demo.description}
            </p>
          </div>

          <div>
            {/* Tech/Format Specification Chip */}
            <div
              style={{
                fontSize: '0.76rem',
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
              <span style={{ width: '6px', height: '6px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: demo.accentColor }} />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {demo.formatOrTech}
              </span>
            </div>

            {/* Launch Action Button (Strict 15.2px standard, radius-full) */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleLaunchDemo();
              }}
              style={{
                width: '100%',
                padding: '0.75rem 1.25rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: isHovered ? 'var(--brand-blue-600, #004593)' : '#ffffff',
                color: isHovered ? '#ffffff' : 'var(--brand-navy-950, #001238)',
                border: isHovered ? '1.5px solid var(--brand-blue-600, #004593)' : '1.5px solid var(--border-light, #cbd5e1)',
                fontSize: '15.2px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.45rem',
                transition: 'all 0.2s ease',
                boxShadow: isHovered ? '0 4px 14px rgba(0, 69, 147, 0.25)' : 'none'
              }}
            >
              <span>Play interactive demo</span>
              <Play size={13} fill={isHovered ? '#ffffff' : 'var(--brand-blue-600, #004593)'} color={isHovered ? '#ffffff' : 'var(--brand-blue-600, #004593)'} />
            </button>
          </div>
        </div>
      </div>
  );
};
