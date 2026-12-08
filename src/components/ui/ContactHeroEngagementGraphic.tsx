import React, { useState, useEffect } from 'react';
import {
  PhoneCall,
  Mail,
  MessageSquare,
  Video,
  Sparkles,
  Code2,
  Compass,
  ShieldCheck,
  Clock,
  Lock,
  UserCheck
} from 'lucide-react';

interface ContactHeroEngagementGraphicProps {
  className?: string;
  onOpenConsultation?: () => void;
}

/**
 * ContactHeroEngagementGraphic
 * Bespoke Vector Line Graphics schematic illustrating real-world Contact Channels
 * (Voice Call, WhatsApp, Email, Video Consultation) connecting Clients with HexaLearn Practice Leads.
 * Clean, spacious layout with wide rightward placement for practice leads and zero overlaps.
 * Expanded 540px height with enhanced bottom guarantee pill matrix.
 */
export const ContactHeroEngagementGraphic: React.FC<ContactHeroEngagementGraphicProps> = ({
  className = '',
  onOpenConsultation
}) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

  const [animTime, setAnimTime] = useState<number>(0);

  useEffect(() => {
    let animId: number;
    let lastTime: number | null = null;

    const loop = (time: number) => {
      if (!lastTime) lastTime = time;
      const delta = (time - lastTime) / 1000;
      setAnimTime((prev) => prev + delta);
      lastTime = time;
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, []);

  const cx = 330;
  const cy = 245;

  // 4 Iconic Communication Channel Nodes
  const channels = [
    {
      id: 'voice',
      label: 'Direct Voice Call',
      icon: PhoneCall,
      color: '#25D366',
      x: 230,
      y: 92,
      labelPos: 'top' as const
    },
    {
      id: 'whatsapp',
      label: 'Instant WhatsApp',
      icon: MessageSquare,
      color: '#34d399',
      x: 430,
      y: 92,
      labelPos: 'top' as const
    },
    {
      id: 'email',
      label: 'Architecture Brief',
      icon: Mail,
      color: '#00d2d4',
      x: 230,
      y: 395,
      labelPos: 'bottom' as const
    },
    {
      id: 'video',
      label: '1:1 Video Discovery',
      icon: Video,
      color: '#38bdf8',
      x: 430,
      y: 395,
      labelPos: 'bottom' as const
    }
  ];

  return (
    <div
      className={`contact-hero-line-graphic-wrap ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '760px',
        margin: '0 auto',
        borderRadius: '24px',
        background: 'radial-gradient(ellipse at 50% 50%, #001942 0%, #000c22 65%, #000511 100%)',
        border: '1.5px solid rgba(0, 210, 212, 0.35)',
        boxShadow: '0 30px 90px rgba(0, 4, 16, 0.95), 0 0 50px rgba(0, 210, 212, 0.12)',
        padding: '1.15rem 0.95rem 0.95rem',
        boxSizing: 'border-box',
        overflow: 'hidden',
        cursor: 'default'
      }}
    >
      {/* Background Ambient Flare */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: `${440 + 30 * Math.sin(animTime * 1.6)}px`,
          height: `${440 + 30 * Math.sin(animTime * 1.6)}px`,
          background: 'radial-gradient(circle, rgba(0, 210, 212, 0.15) 0%, rgba(103, 200, 74, 0.08) 45%, transparent 70%)',
          filter: 'blur(55px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      {/* Main Vector SVG Canvas - 800px Width × 540px Height (+50px height) */}
      <svg
        viewBox="0 0 800 540"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          position: 'relative',
          zIndex: 2,
          overflow: 'visible'
        }}
        aria-label="HexaLearn Direct Contact Channels & Human Leadership Schematic"
      >
        <defs>
          {/* Laser Glow Filter (Only for lines, never text) */}
          <filter id="cLineGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Core Nucleus Glow Filter */}
          <filter id="cCoreGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5" result="coreBlur" />
            <feMerge>
              <feMergeNode in="coreBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Diode Glow Filter */}
          <filter id="cDiodeGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="diodeBlur" />
            <feMerge>
              <feMergeNode in="diodeBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Solid High-Contrast Card Glass Gradient */}
          <linearGradient id="cGlassGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(0, 30, 70, 0.95)" />
            <stop offset="100%" stopColor="rgba(0, 12, 34, 0.98)" />
          </linearGradient>
        </defs>

        {/* =========================================================================
            01. BACKGROUND TECHNICAL RADAR & CALIBRATION RINGS
        ========================================================================= */}
        <g transform={`translate(${cx}, ${cy})`}>
          <circle cx="0" cy="0" r="230" fill="rgba(0, 40, 95, 0.08)" stroke="rgba(0, 210, 212, 0.14)" strokeWidth="1" strokeDasharray="3 4" />
          <circle cx="0" cy="0" r="155" fill="none" stroke="rgba(103, 200, 74, 0.2)" strokeWidth="1" strokeDasharray="4 4">
            <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="40s" repeatCount="indefinite" />
          </circle>
          <circle cx="0" cy="0" r="82" fill="rgba(0, 24, 60, 0.5)" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1.2" />

          {/* Crosshairs */}
          <line x1="-240" y1="0" x2="240" y2="0" stroke="rgba(0, 210, 212, 0.12)" strokeWidth="1" strokeDasharray="2 4" />
          <line x1="0" y1="-200" x2="0" y2="200" stroke="rgba(0, 210, 212, 0.12)" strokeWidth="1" strokeDasharray="2 4" />
        </g>

        {/* =========================================================================
            02. MULTI-CHANNEL LASER CONDUITS & SIGNAL CONVERGENCE
        ========================================================================= */}
        {/* Conduits from Client (100, 245) to Top/Bottom Channels */}
        <path d="M 100 245 C 150 125, 190 92, 230 92" fill="none" stroke="#25D366" strokeWidth="1.6" strokeDasharray="4 3" opacity="0.85" />
        <path d="M 100 245 C 150 365, 190 395, 230 395" fill="none" stroke="#00d2d4" strokeWidth="1.6" strokeDasharray="4 3" opacity="0.85" />

        {/* Conduits from Channels to Center Nexus (330, 245) */}
        <path d="M 230 92 C 275 92, 305 165, 330 245" fill="none" stroke="#25D366" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.75" />
        <path d="M 230 395 C 275 395, 305 325, 330 245" fill="none" stroke="#00d2d4" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.75" />
        <path d="M 430 92 C 385 92, 355 165, 330 245" fill="none" stroke="#34d399" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.75" />
        <path d="M 430 395 C 385 395, 355 325, 330 245" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.75" />

        {/* Direct Horizontal Central Trunk connecting Enterprise Client (100, 245) -> Center Nexus (330, 245) -> Software Lead (680, 245) */}
        <line x1="100" y1="245" x2="330" y2="245" stroke="#38bdf8" strokeWidth="2.2" filter="url(#cLineGlow)" opacity="0.9" />
        <line x1="330" y1="245" x2="680" y2="245" stroke="#38bdf8" strokeWidth="2.2" filter="url(#cLineGlow)" opacity="0.9" />

        {/* Conduits from Center Nexus (330, 245) to LXD Lead (680, 95) and QA Lead (680, 395) */}
        <line x1="330" y1="245" x2="680" y2="95" stroke="#00d2d4" strokeWidth="1.6" strokeDasharray="4 3" opacity="0.85" />
        <line x1="330" y1="245" x2="680" y2="395" stroke="#34d399" strokeWidth="1.6" strokeDasharray="4 3" opacity="0.85" />

        {/* Traveling Laser Photons through Center Nexus (330, 245) */}
        {(() => {
          const tClient = (animTime * 0.65) % 1;
          const tLead = (animTime * 0.65) % 1;
          const tReturn = ((animTime * 0.55) + 0.5) % 1;

          // Client to Center Nexus (100 -> 330)
          const pxClient = 100 + (330 - 100) * tClient;
          // Center Nexus to Software Lead (330 -> 680)
          const pxLead = 330 + (680 - 330) * tLead;
          // Return signal Software Lead to Center Nexus (680 -> 330)
          const pxReturn = 680 - (680 - 330) * tReturn;

          return (
            <>
              {/* Photon from Enterprise Client to Center Nexus */}
              <circle cx={pxClient} cy={245} r="3.8" fill="#ffffff" stroke="#25D366" strokeWidth="1.5" filter="url(#cLineGlow)" />
              {/* Photon from Center Nexus to Software & Cloud Lead */}
              <circle cx={pxLead} cy={245} r="3.8" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.5" filter="url(#cLineGlow)" />
              {/* Return Photon from Software & Cloud Lead back to Center Nexus */}
              <circle cx={pxReturn} cy={245} r="3.2" fill="#00d2d4" stroke="#ffffff" strokeWidth="1" filter="url(#cLineGlow)" />
            </>
          );
        })()}

        {/* =========================================================================
            03. LEFT NODE: ENTERPRISE CLIENT (LINE GRAPHIC HUMAN)
        ========================================================================= */}
        <g transform="translate(100, 245)">
          {/* Pulsing Concentric Radar Rings */}
          <circle cx="0" cy="0" r={52 + 2.5 * Math.sin(animTime * 2)} fill="none" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="0" cy="0" r="44" fill="url(#cGlassGrad)" stroke="#00d2d4" strokeWidth="2.2" filter="url(#cLineGlow)" />

          {/* Line Graphic Human Figure with Headset */}
          <circle cx="0" cy="-11" r="11.5" fill="none" stroke="#ffffff" strokeWidth="2.2" />
          <path d="M -11.5 -11 A 11.5 11.5 0 0 1 11.5 -11" fill="none" stroke="#25D366" strokeWidth="2.2" />
          <path d="M 11.5 -11 L 11.5 -5 L 5 -2" fill="none" stroke="#25D366" strokeWidth="2" strokeLinecap="round" />
          <circle cx="5" cy="-2" r="2" fill="#25D366" />
          <path d="M -19 20 C -19 5, -11 1, 0 1 C 11 1, 19 5, 19 20" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M -3 5 L 0 13 L 3 5" fill="none" stroke="#00d2d4" strokeWidth="1.4" />

          {/* Online Active Indicator Diode */}
          <circle cx="31" cy="-31" r="5" fill="#25D366" filter="url(#cDiodeGlow)" />
          <circle cx="31" cy="-31" r="8" fill="none" stroke="#25D366" strokeWidth="1.2" opacity="0.8" />

          {/* Client Title Badge */}
          <rect x="-75" y="54" width="150" height="24" rx="6" fill="#001438" stroke="#00d2d4" strokeWidth="1.5" />
          <text x="0" y="66" textAnchor="middle" dominantBaseline="central" fill="#ffffff" fontSize="12" fontWeight="700" fontFamily="'Inter', sans-serif">
            Enterprise Client
          </text>
        </g>

        {/* =========================================================================
            04. 4 ICONIC COMMUNICATION CHANNEL NODES
        ========================================================================= */}
        {channels.map((chan) => {
          const IconComp = chan.icon;
          const isTop = chan.labelPos === 'top';
          const labelY = isTop ? -54 : 32;
          const textY = isTop ? -42 : 44;

          return (
            <g key={`chan-node-${chan.id}`} transform={`translate(${chan.x}, ${chan.y})`}>
              {/* Outer Dashed Orbit Ring */}
              <circle cx="0" cy="0" r="30" fill="none" stroke={chan.color} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.8" />

              {/* Node Badge Body */}
              <circle cx="0" cy="0" r="24" fill="#001438" stroke={chan.color} strokeWidth="2" filter="url(#cLineGlow)" />

              {/* Icon (24px, Bold, Crisp) */}
              <g transform="translate(-12, -12)">
                <IconComp size={24} color={chan.color} strokeWidth={2.4} />
              </g>

              {/* Label Pill (Positioned above node for top channels, below node for bottom channels) */}
              <rect x="-75" y={labelY} width="150" height="24" rx="6" fill="#001438" stroke={chan.color} strokeWidth="1.2" />
              <text x="0" y={textY} textAnchor="middle" dominantBaseline="central" fill="#ffffff" fontSize="12" fontWeight="700" fontFamily="'Inter', sans-serif">
                {chan.label}
              </text>
            </g>
          );
        })}

        {/* =========================================================================
            05. CENTER: DYNAMIC COLLABORATION NEXUS & ANIMATED LIVE TICKER
        ========================================================================= */}
        <g transform={`translate(${cx}, ${cy})`}>
          {/* Double Hexagon Core */}
          <polygon
            points="0,-45 39,-22.5 39,22.5 0,45 -39,22.5 -39,-22.5"
            fill="url(#cGlassGrad)"
            stroke="#67C84A"
            strokeWidth="2.2"
            filter="url(#cLineGlow)"
          />
          <polygon
            points="0,-34 29.4,-17 29.4,17 0,34 -29.4,17 -29.4,-17"
            fill="none"
            stroke="#00d2d4"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />

          {/* Central HexaLearn Favicon Emblem */}
          <circle cx="0" cy="0" r="20" fill="rgba(0, 210, 212, 0.15)" filter="url(#cCoreGlow)" />
          <image
            href={`${cleanBaseUrl}hexalearn-favicon.png`}
            x="-20"
            y="-20"
            width="40"
            height="40"
            preserveAspectRatio="xMidYMid meet"
            style={{ filter: 'drop-shadow(0 0 10px rgba(0, 210, 212, 0.6))' }}
          />

          {/* Orbiting Satellite Dots */}
          <circle
            cx={47 * Math.cos(animTime * 2.2)}
            cy={47 * Math.sin(animTime * 2.2)}
            r="3.2"
            fill="#25D366"
            filter="url(#cDiodeGlow)"
          />
          <circle
            cx={47 * Math.cos(animTime * 2.2 + Math.PI)}
            cy={47 * Math.sin(animTime * 2.2 + Math.PI)}
            r="3.2"
            fill="#00d2d4"
            filter="url(#cDiodeGlow)"
          />

          {/* Top Live Gateway Badge */}
          <rect x="-85" y="-72" width="170" height="24" rx="12" fill="#001438" stroke="rgba(103, 200, 74, 0.85)" strokeWidth="1.4" />
          <text x="0" y="-60" textAnchor="middle" dominantBaseline="central" fill="#67C84A" fontSize="12" fontWeight="700" fontFamily="'Inter', sans-serif">
            DIRECT SME ROUTING
          </text>
        </g>

        {/* =========================================================================
            06. RIGHT SIDE: 3 HEXALEARN HUMAN PRACTICE LEADS (x=680)
        ========================================================================= */}

        {/* Lead 01: LXD & Learning Architect (Top Right, x=680, y=95) */}
        <g transform="translate(680, 95)">
          <circle cx="0" cy="0" r="33" fill="url(#cGlassGrad)" stroke="#00d2d4" strokeWidth="2" filter="url(#cLineGlow)" />

          {/* Line Graphic Specialist Human */}
          <circle cx="0" cy="-8" r="9" fill="none" stroke="#ffffff" strokeWidth="1.8" />
          <path d="M -15 15 C -15 3, -7 0, 0 0 C 7 0, 15 3, 15 15" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="-5" y1="-8" x2="5" y2="-8" stroke="#00d2d4" strokeWidth="1.2" />

          {/* Tool Emblem */}
          <circle cx="24" cy="-19" r="10" fill="#001d4a" stroke="#00d2d4" strokeWidth="1.2" />
          <g transform="translate(18, -25)">
            <Compass size={12} color="#00d2d4" strokeWidth={2.4} />
          </g>

          {/* Bold, Clear Title Card */}
          <rect x="-75" y="40" width="150" height="24" rx="6" fill="#001438" stroke="rgba(0, 210, 212, 0.6)" strokeWidth="1.2" />
          <text x="0" y="52" textAnchor="middle" dominantBaseline="central" fill="#ffffff" fontSize="12" fontWeight="700" fontFamily="'Inter', sans-serif">
            LXD &amp; Architect
          </text>
        </g>

        {/* Lead 02: Software & Cloud Lead (Middle Right, x=680, y=245) */}
        <g transform="translate(680, 245)">
          <circle cx="0" cy="0" r="36" fill="url(#cGlassGrad)" stroke="#38bdf8" strokeWidth="2.2" filter="url(#cLineGlow)" />

          {/* Line Graphic Specialist Human */}
          <circle cx="0" cy="-9" r="10" fill="none" stroke="#ffffff" strokeWidth="2" />
          <path d="M -16 16 C -16 4, -8 0, 0 0 C 8 0, 16 4, 16 16" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <path d="M -4 6 L -1 8 L -4 10" fill="none" stroke="#38bdf8" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M 4 6 L 1 8 L 4 10" fill="none" stroke="#38bdf8" strokeWidth="1.2" strokeLinecap="round" />

          {/* Tool Emblem */}
          <circle cx="26" cy="-21" r="10.5" fill="#001d4a" stroke="#38bdf8" strokeWidth="1.4" />
          <g transform="translate(20, -27)">
            <Code2 size={13} color="#38bdf8" strokeWidth={2.4} />
          </g>

          {/* Bold, Clear Title Card */}
          <rect x="-75" y="43" width="150" height="24" rx="6" fill="#001438" stroke="rgba(56, 189, 248, 0.7)" strokeWidth="1.2" />
          <text x="0" y="55" textAnchor="middle" dominantBaseline="central" fill="#ffffff" fontSize="12" fontWeight="700" fontFamily="'Inter', sans-serif">
            Software &amp; Cloud Lead
          </text>
        </g>

        {/* Lead 03: QA & Compliance Director (Bottom Right, x=680, y=395) */}
        <g transform="translate(680, 395)">
          <circle cx="0" cy="0" r="33" fill="url(#cGlassGrad)" stroke="#34d399" strokeWidth="2" filter="url(#cLineGlow)" />

          {/* Line Graphic Specialist Human */}
          <circle cx="0" cy="-8" r="9" fill="none" stroke="#ffffff" strokeWidth="1.8" />
          <path d="M -15 15 C -15 3, -7 0, 0 0 C 7 0, 15 3, 15 15" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 0 2 L 4 5 L 4 9 L 0 12 L -4 9 L -4 5 Z" fill="none" stroke="#34d399" strokeWidth="1.2" />

          {/* Tool Emblem */}
          <circle cx="24" cy="-19" r="10" fill="#001d4a" stroke="#34d399" strokeWidth="1.2" />
          <g transform="translate(18, -25)">
            <ShieldCheck size={12} color="#34d399" strokeWidth={2.4} />
          </g>

          {/* Bold, Clear Title Card */}
          <rect x="-75" y="40" width="150" height="24" rx="6" fill="#001438" stroke="rgba(52, 211, 153, 0.6)" strokeWidth="1.2" />
          <text x="0" y="52" textAnchor="middle" dominantBaseline="central" fill="#ffffff" fontSize="12" fontWeight="700" fontFamily="'Inter', sans-serif">
            QA &amp; ISO Lead
          </text>
        </g>

        {/* =========================================================================
            07. BOTTOM TECHNICAL GUARANTEE BADGES (WELL SPACED AT Y = 495)
        ========================================================================= */}

      </svg>
    </div>
  );
};
