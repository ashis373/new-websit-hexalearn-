import React from 'react';

interface SectionConnectorProps {
  variant?: 'light-to-subtle' | 'subtle-to-white' | 'white-to-dark' | 'dark-to-white';
}

/**
 * SectionConnector
 * A subtle, architectural section-to-section connector line element.
 * Visually communicates continuous knowledge pathways and systemic integration between narrative phases.
 */
export const SectionConnector: React.FC<SectionConnectorProps> = ({
  variant = 'light-to-subtle'
}) => {
  const isDark = variant === 'white-to-dark';
  const lineColor = isDark ? 'var(--border-accent, rgba(0, 210, 212, 0.3))' : 'rgba(0, 69, 147, 0.15)';
  const nodeColor = isDark ? 'var(--brand-accent)' : 'var(--brand-primary)';

  return (
    <div 
      style={{
        position: 'relative',
        width: '100%',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 2,
        margin: '-20px 0'
      }}
      aria-hidden="true"
    >
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: 'var(--container-wide)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {/* Horizontal Guide */}
        <div style={{
          position: 'absolute',
          left: '10%',
          right: '10%',
          height: '1px',
          background: `linear-gradient(90deg, transparent, ${lineColor}, transparent)`
        }} />

        {/* Central Intersecting Junction Node */}
        <div style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '0 16px',
          backgroundColor: isDark ? '#000c22' : '#ffffff',
          borderRadius: '9999px',
          border: `1px solid ${lineColor}`,
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
        }}>
          <span style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: nodeColor,
            display: 'inline-block'
          }} />
          <span style={{
            fontSize: '0.65rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: isDark ? 'var(--brand-cyan-300)' : 'var(--brand-blue-600)'
          }}>
            Integrated Pathway
          </span>
          <span style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: nodeColor,
            display: 'inline-block'
          }} />
        </div>
      </div>
    </div>
  );
};
