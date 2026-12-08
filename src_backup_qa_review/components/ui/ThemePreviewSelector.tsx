import React, { useState, useEffect } from 'react';
import { Palette, Check, Sparkles, FileText, AlignLeft, BookOpen, Layers } from 'lucide-react';
import { ContentMode } from '../../data/homepageContent';

/**
 * TEMPORARY DESIGN REVIEW CONTROL
 * Phase 3AXG.8A — Theme & Content Preview Selector
 * 
 * Allows the team to dynamically test:
 * 1. Color Palette: Green (Default #49A429), Blue/Cyan (#00d2d4), Cerulean (#46C2FE)
 * 2. Content Complexity Mode: Simple (~90/10), Balanced (~80/20 Default), Technical (~50/50)
 * 
 * Note: Strictly for internal team review. Will be removed once content & theme are signed off.
 */

interface ThemePreviewSelectorProps {
  contentMode: ContentMode;
  onContentModeChange: (mode: ContentMode) => void;
}

export const ThemePreviewSelector: React.FC<ThemePreviewSelectorProps> = ({
  contentMode,
  onContentModeChange
}) => {
  const [activeTheme, setActiveTheme] = useState<'default' | 'blue' | 'cerulean'>('default');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (activeTheme === 'blue') {
      document.documentElement.setAttribute('data-theme', 'blue');
    } else if (activeTheme === 'cerulean') {
      document.documentElement.setAttribute('data-theme', 'cerulean');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [activeTheme]);

  return (
    <aside
      aria-label="Theme & Content Preview Control"
      style={{
        position: 'fixed',
        right: '18px',
        bottom: '88px',
        zIndex: 998,
        fontFamily: 'var(--font-sans)'
      }}
    >
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="Toggle Theme & Content Preview"
        style={{
          width: '46px',
          height: '46px',
          borderRadius: '50%',
          backgroundColor: 'var(--brand-dark, #001738)',
          color: 'var(--brand-accent)',
          border: '1.5px solid var(--border-accent)',
          boxShadow: '0 8px 24px rgba(0, 12, 34, 0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.25s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.08)';
          e.currentTarget.style.borderColor = 'var(--brand-accent)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.borderColor = 'var(--border-accent)';
        }}
      >
        <Palette size={20} />
      </button>

      {/* Floating Preview Card */}
      {isOpen && (
        <div
          style={{
            position: 'absolute',
            bottom: '56px',
            right: '0',
            width: '260px',
            backgroundColor: 'var(--brand-dark, #001738)',
            border: '1px solid var(--border-accent)',
            borderRadius: '14px',
            padding: '1.15rem',
            boxShadow: '0 20px 45px rgba(0, 12, 34, 0.75)',
            backdropFilter: 'blur(16px)',
            zIndex: 999
          }}
        >
          {/* SECTION 1: THEME / COLOR PREVIEW */}
          <div style={{ marginBottom: '1.15rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '0.65rem' }}>
              <Palette size={13} color="var(--brand-accent)" />
              <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--brand-accent)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Theme / Color
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {/* 1. Green Theme Palette (Active Default) */}
              <button
                onClick={() => setActiveTheme('default')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '7px 10px',
                  borderRadius: '6px',
                  backgroundColor: activeTheme === 'default' ? 'rgba(73, 164, 41, 0.25)' : 'rgba(255, 255, 255, 0.04)',
                  border: activeTheme === 'default' ? '1.5px solid #49A429' : '1px solid rgba(255, 255, 255, 0.08)',
                  color: '#ffffff',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.18s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ display: 'flex', gap: '3px' }}>
                    <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#3E8F2A' }} />
                    <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#49A429' }} />
                  </div>
                  <span style={{ fontSize: '11.5px', fontWeight: 600 }}>Green (Default)</span>
                </div>
                {activeTheme === 'default' && <Check size={13} color="#49A429" />}
              </button>

              {/* 2. Alternative Palette: Blue / Cyan */}
              <button
                onClick={() => setActiveTheme('blue')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '7px 10px',
                  borderRadius: '6px',
                  backgroundColor: activeTheme === 'blue' ? 'rgba(0, 69, 147, 0.5)' : 'rgba(255, 255, 255, 0.04)',
                  border: activeTheme === 'blue' ? '1.5px solid #00d2d4' : '1px solid rgba(255, 255, 255, 0.08)',
                  color: '#ffffff',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.18s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ display: 'flex', gap: '3px' }}>
                    <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#004593' }} />
                    <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#00d2d4' }} />
                  </div>
                  <span style={{ fontSize: '11.5px', fontWeight: 600 }}>Blue / Cyan (#00d2d4)</span>
                </div>
                {activeTheme === 'blue' && <Check size={13} color="#00d2d4" />}
              </button>

              {/* 3. Alternative Palette: Cerulean Sky Blue */}
              <button
                onClick={() => setActiveTheme('cerulean')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '7px 10px',
                  borderRadius: '6px',
                  backgroundColor: activeTheme === 'cerulean' ? 'rgba(30, 158, 219, 0.25)' : 'rgba(255, 255, 255, 0.04)',
                  border: activeTheme === 'cerulean' ? '1.5px solid #1e9edb' : '1px solid rgba(255, 255, 255, 0.08)',
                  color: '#ffffff',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.18s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ display: 'flex', gap: '3px' }}>
                    <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#026ca8' }} />
                    <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#46C2FE' }} />
                  </div>
                  <span style={{ fontSize: '11.5px', fontWeight: 600 }}>Cerulean (#46C2FE)</span>
                </div>
                {activeTheme === 'cerulean' && <Check size={13} color="#1e9edb" />}
              </button>
            </div>
          </div>

          {/* SECTION 2: CONTENT PREVIEW SELECTOR (Independent Control) */}
          <div style={{ paddingTop: '0.85rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '0.65rem' }}>
              <FileText size={13} color="var(--brand-accent)" />
              <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--brand-accent)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Content Preview
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {/* Option A: Simple Mode (~90/10) */}
              <button
                onClick={() => onContentModeChange('simple')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '7px 10px',
                  borderRadius: '6px',
                  backgroundColor: contentMode === 'simple' ? 'rgba(73, 164, 41, 0.25)' : 'rgba(255, 255, 255, 0.04)',
                  border: contentMode === 'simple' ? '1.5px solid var(--brand-accent)' : '1px solid rgba(255, 255, 255, 0.08)',
                  color: '#ffffff',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.18s ease'
                }}
              >
                <div>
                  <div style={{ fontSize: '11.5px', fontWeight: 600 }}>Simple</div>
                  <div style={{ fontSize: '9.5px', color: 'rgba(255, 255, 255, 0.55)' }}>90% Plain English / 10% Proof</div>
                </div>
                {contentMode === 'simple' && <Check size={13} color="var(--brand-accent)" />}
              </button>

              {/* Option B: Balanced Mode (~80/20 Default Target) */}
              <button
                onClick={() => onContentModeChange('balanced')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '7px 10px',
                  borderRadius: '6px',
                  backgroundColor: contentMode === 'balanced' ? 'rgba(73, 164, 41, 0.25)' : 'rgba(255, 255, 255, 0.04)',
                  border: contentMode === 'balanced' ? '1.5px solid var(--brand-accent)' : '1px solid rgba(255, 255, 255, 0.08)',
                  color: '#ffffff',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.18s ease'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <span style={{ fontSize: '11.5px', fontWeight: 600 }}>Balanced</span>
                    <span style={{ fontSize: '8.5px', padding: '1px 5px', borderRadius: '3px', backgroundColor: 'var(--brand-accent)', color: '#000c22', fontWeight: 800 }}>
                      DEFAULT
                    </span>
                  </div>
                  <div style={{ fontSize: '9.5px', color: 'rgba(255, 255, 255, 0.55)' }}>80% Business / 20% Proof</div>
                </div>
                {contentMode === 'balanced' && <Check size={13} color="var(--brand-accent)" />}
              </button>

              {/* Option C: Technical Mode (~50/50) */}
              <button
                onClick={() => onContentModeChange('technical')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '7px 10px',
                  borderRadius: '6px',
                  backgroundColor: contentMode === 'technical' ? 'rgba(73, 164, 41, 0.25)' : 'rgba(255, 255, 255, 0.04)',
                  border: contentMode === 'technical' ? '1.5px solid var(--brand-accent)' : '1px solid rgba(255, 255, 255, 0.08)',
                  color: '#ffffff',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.18s ease'
                }}
              >
                <div>
                  <div style={{ fontSize: '11.5px', fontWeight: 600 }}>Technical</div>
                  <div style={{ fontSize: '9.5px', color: 'rgba(255, 255, 255, 0.55)' }}>50% Business / 50% Technical</div>
                </div>
                {contentMode === 'technical' && <Check size={13} color="var(--brand-accent)" />}
              </button>
            </div>
          </div>

          <div style={{ marginTop: '0.85rem', paddingTop: '0.5rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)', fontSize: '9.5px', color: 'rgba(255, 255, 255, 0.45)', lineHeight: 1.4, textAlign: 'center' }}>
            TEMPORARY DESIGN REVIEW CONTROL
          </div>
        </div>
      )}
    </aside>
  );
};

