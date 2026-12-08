import React from 'react';
import { SignalVariation } from '../ExperimentalHomepage';

interface EnterpriseSignalThreadProps {
  variation: SignalVariation;
  location: 'problems-to-ecosystem' | 'solutions-to-technology' | 'technology-to-cases';
  label?: string;
}

export const EnterpriseSignalThread: React.FC<EnterpriseSignalThreadProps> = ({
  variation,
  location,
  label
}) => {
  if (variation === 'none') return null;

  return (
    <div 
      className={`enterprise-signal-thread-wrapper signal-${variation} signal-loc-${location}`}
      style={{
        position: 'relative',
        width: '100%',
        height: '48px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2,
        pointerEvents: 'none'
      }}
      aria-hidden="true"
    >
      {/* Variation A: Vertical Signal (Ultra-thin vertical transit thread with pulse beacon) */}
      {variation === 'vertical' && (
        <svg 
          viewBox="0 0 1200 48" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: '100%', height: '100%', maxWidth: '1200px' }}
        >
          {/* Subtle center vertical guide */}
          <line 
            x1="600" 
            y1="0" 
            x2="600" 
            y2="48" 
            stroke="url(#verticalGrad)" 
            strokeWidth="1.2" 
          />
          {/* Small precision center node */}
          <circle cx="600" cy="24" r="2.5" fill="var(--brand-accent)" />
          <circle cx="600" cy="24" r="6" stroke="var(--brand-accent)" strokeWidth="0.8" opacity="0.3" />

          {/* Directional Signal Beacon */}
          <circle cx="600" cy="24" r="1.5" fill="#ffffff">
            <animate 
              attributeName="cy" 
              values="0;48" 
              dur="4s" 
              repeatCount="indefinite" 
            />
            <animate 
              attributeName="opacity" 
              values="0;1;0" 
              dur="4s" 
              repeatCount="indefinite" 
            />
          </circle>

          <defs>
            <linearGradient id="verticalGrad" x1="600" y1="0" x2="600" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--brand-accent)" stopOpacity="0" />
              <stop offset="0.5" stopColor="var(--brand-accent)" stopOpacity="0.45" />
              <stop offset="1" stopColor="var(--brand-primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {/* Variation B: Curved Signal (Smooth S-curve connecting left narrative to right technical anchors) */}
      {variation === 'curved' && (
        <svg 
          viewBox="0 0 1200 48" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: '100%', height: '100%', maxWidth: '1200px' }}
        >
          {/* Subtle organic Bézier bridge */}
          <path 
            d="M 200 0 C 400 40, 800 8, 1000 48" 
            stroke="url(#curvedGrad)" 
            strokeWidth="1" 
            fill="none" 
          />
          
          {/* Anchor Nodes */}
          <circle cx="200" cy="0" r="2" fill="var(--brand-accent)" opacity="0.6" />
          <circle cx="600" cy="24" r="2" fill="var(--brand-accent)" opacity="0.8" />
          <circle cx="1000" cy="48" r="2" fill="var(--brand-primary)" opacity="0.6" />

          {/* Traveling Signal Pulse */}
          <circle r="2" fill="var(--brand-accent)">
            <animateMotion 
              path="M 200 0 C 400 40, 800 8, 1000 48" 
              dur="6s" 
              repeatCount="indefinite" 
            />
            <animate 
              attributeName="opacity" 
              values="0;0.9;0" 
              dur="6s" 
              repeatCount="indefinite" 
            />
          </circle>

          <defs>
            <linearGradient id="curvedGrad" x1="200" y1="0" x2="1000" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--brand-accent)" stopOpacity="0.1" />
              <stop offset="0.5" stopColor="var(--brand-accent)" stopOpacity="0.35" />
              <stop offset="1" stopColor="var(--brand-primary)" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {/* Variation C: Interrupted Signal (RECOMMENDED - Segmented precision fragments implying an underlying technological bus) */}
      {variation === 'interrupted' && (
        <svg 
          viewBox="0 0 1200 48" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: '100%', height: '100%', maxWidth: '1200px' }}
        >
          {/* Left Fragment */}
          <line x1="380" y1="24" x2="480" y2="24" stroke="var(--brand-accent)" strokeWidth="0.9" strokeOpacity="0.25" />
          <circle cx="480" cy="24" r="1.5" fill="var(--brand-accent)" opacity="0.7" />

          {/* Center Precision Transit Node & Label */}
          <g transform="translate(600, 24)">
            <line x1="-50" y1="0" x2="50" y2="0" stroke="var(--brand-accent)" strokeWidth="1" strokeOpacity="0.4" />
            <circle cx="0" cy="0" r="2.5" fill="var(--brand-accent)" />
            <circle cx="0" cy="0" r="6" stroke="var(--brand-accent)" strokeWidth="0.6" strokeOpacity="0.35" />

            {/* Subtle Pulse Core */}
            <circle cx="0" cy="0" r="1.2" fill="#ffffff">
              <animate 
                attributeName="opacity" 
                values="0.3;1;0.3" 
                dur="3s" 
                repeatCount="indefinite" 
              />
            </circle>

            {label && (
              <text 
                x="0" 
                y="-10" 
                textAnchor="middle" 
                fill="var(--brand-accent)" 
                fontSize="8" 
                fontWeight="700" 
                letterSpacing="0.12em"
                fontFamily="var(--font-heading)"
              >
                {label.toUpperCase()}
              </text>
            )}
          </g>

          {/* Right Fragment */}
          <circle cx="720" cy="24" r="1.5" fill="var(--brand-primary)" opacity="0.7" />
          <line x1="720" y1="24" x2="820" y2="24" stroke="var(--brand-primary)" strokeWidth="0.9" strokeOpacity="0.25" />
        </svg>
      )}

      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .enterprise-signal-thread-wrapper animate,
          .enterprise-signal-thread-wrapper animateMotion {
            display: none !important;
          }
        }
        @media (max-width: 768px) {
          .enterprise-signal-thread-wrapper {
            height: 28px !important;
          }
          .enterprise-signal-thread-wrapper text {
            font-size: 7px !important;
          }
        }
      `}</style>
    </div>
  );
};
