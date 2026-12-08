
import React from 'react';
import {
  Layers,
  CheckCircle2,
  ArrowUpRight,
  Play,
  Star,
} from 'lucide-react';

interface TwoDAnimationCapabilitiesProps {
  onStartProject?: () => void;
}

const offerings = [
  {
    number: '01',
    title: 'Custom character design',
    desc: 'Develop original character model sheets, poses, wardrobe variations, and expressive facial palettes.',
    deliverables: [
      'Turnaround model sheets',
      'Expression & gesture sheets',
      'Brand-aligned character rigs',
    ],
    milestone: 'Character design & style approval',
    type: 'character',
  },
  {
    number: '02',
    title: 'Character animation',
    desc: 'Animate gestures, lip-sync, expressive eyes, and dynamic physical interactions with fluid easing.',
    deliverables: [
      'Phoneme-accurate lip-sync',
      'Fluid character walk/action cycles',
      'Full-scene character animation',
    ],
    milestone: 'Animation pencil test & blocking sign-off',
    type: 'animation',
  },
  {
    number: '03',
    title: 'Scenario-based animation',
    desc: 'Illustrate real workplace situations, branching choices, customer service interactions, and compliance scenarios.',
    deliverables: [
      'Branching decision video clips',
      'Realistic dialogue animations',
      'Workplace environment art',
    ],
    milestone: 'Scenario realism & dialogue approval',
    type: 'scenario',
  },
  {
    number: '04',
    title: 'Educational animation',
    desc: 'Explain academic concepts and corporate training modules through character-led visual demonstrations.',
    deliverables: [
      'Educational character sequences',
      'Concept demonstration vignettes',
      'LMS-compatible video assets',
    ],
    milestone: 'Instructional accuracy sign-off',
    type: 'education',
  },
  {
    number: '05',
    title: 'Branded character content',
    desc: 'Create recurring mascot characters and animated asset libraries for continuous enterprise communication.',
    deliverables: [
      'Brand mascot animation library',
      'Stickers and UI reaction assets',
      'Social media animated loops',
    ],
    milestone: 'Mascot branding suite delivery',
    type: 'brand',
  },
];

const Illustration: React.FC<{ type: string }> = ({ type }) => {
  const common = {
    stroke: '#001238',
    strokeWidth: 2.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  return (
    <svg
      viewBox="0 0 440 290"
      role="img"
      aria-label={`${type} 2D animation illustration`}
      className="tdc-illustration"
    >
      <defs>
        <linearGradient id={`tdc-bg-${type}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EAF4FF" />
          <stop offset="100%" stopColor="#F4F9F3" />
        </linearGradient>
        <linearGradient id={`tdc-green-${type}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#83DB64" />
          <stop offset="100%" stopColor="#3E8F2A" />
        </linearGradient>
      </defs>

      <rect x="8" y="8" width="424" height="274" rx="22" fill={`url(#tdc-bg-${type})`} />

      <circle cx="365" cy="54" r="35" fill="#D7F1D0" />
      <circle cx="65" cy="225" r="28" fill="#D9ECFA" />

      {type === 'character' && (
        <g {...common}>
          {/* Character model sheet */}
          <rect x="35" y="35" width="370" height="220" rx="15" fill="#FFFFFF" stroke="#D6E3EF" />
          <path d="M160 52V236 M280 52V236" stroke="#E1EAF1" strokeDasharray="5 6" />
          <text x="55" y="62" fill="#64748B" stroke="none" fontSize="10" fontWeight="700">CHARACTER STUDY</text>

          {/* Main character */}
          <circle cx="220" cy="115" r="38" fill="#F5C99F" />
          <path d="M184 107Q181 63 220 69Q259 66 257 108Q240 89 216 91Q198 91 184 107" fill="#263D57" />
          <circle cx="207" cy="117" r="3.5" fill="#001238" stroke="none" />
          <circle cx="234" cy="117" r="3.5" fill="#001238" stroke="none" />
          <path d="M210 135Q220 145 231 135" fill="none" />
          <path d="M184 165Q220 145 256 165L269 222H171Z" fill="#67C84A" />
          <path d="M195 164L220 189L245 164" fill="none" />
          <path d="M184 174L160 210 M256 174L280 210" fill="none" strokeWidth="9" />
          <path d="M193 222L190 238 M247 222L250 238" strokeWidth="9" />

          {/* Expression samples */}
          <circle cx="95" cy="120" r="19" fill="#F5C99F" />
          <path d="M77 115Q77 94 96 99Q111 99 114 114" fill="#263D57" />
          <circle cx="89" cy="120" r="2" fill="#001238" stroke="none" />
          <circle cx="101" cy="120" r="2" fill="#001238" stroke="none" />
          <path d="M90 130Q96 134 102 130" fill="none" />
          <circle cx="345" cy="120" r="19" fill="#F5C99F" />
          <path d="M327 115Q327 94 346 99Q361 99 364 114" fill="#263D57" />
          <circle cx="339" cy="120" r="2" fill="#001238" stroke="none" />
          <circle cx="351" cy="120" r="2" fill="#001238" stroke="none" />
          <path d="M338 132Q346 124 354 132" fill="none" />
          <path d="M74 166H116 M324 166H366" stroke="#67C84A" strokeWidth="3" />
          <text x="76" y="187" fill="#64748B" stroke="none" fontSize="9">EXPRESSION A</text>
          <text x="326" y="187" fill="#64748B" stroke="none" fontSize="9">EXPRESSION B</text>
          <path d="M205 247H235" stroke="#67C84A" strokeWidth="3" />
        </g>
      )}

      {type === 'animation' && (
        <g {...common}>
          {/* Animation preview */}
          <rect x="28" y="28" width="280" height="200" rx="14" fill="#FFFFFF" stroke="#D6E3EF" />
          <rect x="40" y="40" width="256" height="148" rx="9" fill="#E9F3FC" stroke="none" />
          <path d="M53 166H283" stroke="#B6D0E2" />
          <path d="M65 149Q102 105 139 149T213 149T278 149" fill="none" stroke="#A5D5EF" strokeWidth="3" strokeDasharray="5 5" />
          {/* Character */}
          <circle cx="155" cy="91" r="22" fill="#F5C99F" />
          <path d="M134 87Q133 62 156 66Q178 64 178 87" fill="#263D57" />
          <circle cx="148" cy="93" r="2.5" fill="#001238" stroke="none" />
          <circle cx="163" cy="93" r="2.5" fill="#001238" stroke="none" />
          <path d="M149 103Q156 109 164 103" fill="none" />
          <path d="M135 121Q156 110 176 121L184 162H127Z" fill="#67C84A" />
          <path d="M135 129L111 145 M176 129L200 115" strokeWidth="8" />
          <path d="M139 162L134 177 M171 162L177 177" strokeWidth="8" />
          {/* Motion marks */}
          <path d="M98 87L84 76 M95 103L78 103 M205 88L220 78" stroke="#3E8F2A" strokeWidth="3" />
          <rect x="45" y="197" width="246" height="19" rx="6" fill="#F1F5F9" stroke="none" />
          <rect x="54" y="203" width="48" height="7" rx="3" fill="#67C84A" stroke="none" />
          <rect x="108" y="203" width="72" height="7" rx="3" fill="#38BDF8" stroke="none" />
          <rect x="186" y="203" width="47" height="7" rx="3" fill="#A5B4FC" stroke="none" />
          {/* Play control */}
          <circle cx="352" cy="126" r="43" fill="#001238" stroke="none" />
          <path d="M343 105L369 126L343 147Z" fill="#FFFFFF" stroke="none" />
          <circle cx="352" cy="126" r="54" fill="none" stroke="#67C84A" strokeWidth="2" strokeDasharray="4 7" />
          <text x="323" y="202" fill="#64748B" stroke="none" fontSize="10" fontWeight="700">MOTION PREVIEW</text>
        </g>
      )}

      {type === 'scenario' && (
        <g {...common}>
          {/* Workplace scenario */}
          <rect x="28" y="32" width="384" height="218" rx="15" fill="#FFFFFF" stroke="#D6E3EF" />
          <rect x="42" y="46" width="356" height="19" rx="5" fill="#EAF1F7" stroke="none" />
          <circle cx="54" cy="55" r="3" fill="#F59E0B" stroke="none" />
          <circle cx="65" cy="55" r="3" fill="#67C84A" stroke="none" />
          <circle cx="76" cy="55" r="3" fill="#38BDF8" stroke="none" />
          {/* Office scene */}
          <rect x="48" y="78" width="348" height="125" rx="8" fill="#EAF4FC" stroke="none" />
          <rect x="69" y="96" width="77" height="55" rx="5" fill="#FFFFFF" stroke="#B9D3E5" />
          <path d="M107 96V151 M69 123H146" stroke="#B9D3E5" />
          <path d="M53 180H390" stroke="#B9D3E5" />
          {/* Person 1 */}
          <circle cx="198" cy="119" r="17" fill="#D9A47E" />
          <path d="M182 117Q179 94 199 98Q216 98 215 116" fill="#253D56" />
          <circle cx="192" cy="121" r="2" fill="#001238" stroke="none" />
          <circle cx="204" cy="121" r="2" fill="#001238" stroke="none" />
          <path d="M192 130Q199 135 205 130" fill="none" />
          <path d="M177 145Q198 135 219 145L225 180H171Z" fill="#38BDF8" />
          {/* Person 2 */}
          <circle cx="302" cy="119" r="17" fill="#F5C99F" />
          <path d="M285 115Q286 95 304 99Q320 100 320 117" fill="#6A4B3B" />
          <circle cx="296" cy="121" r="2" fill="#001238" stroke="none" />
          <circle cx="308" cy="121" r="2" fill="#001238" stroke="none" />
          <path d="M296 130Q302 135 309 130" fill="none" />
          <path d="M282 145Q302 135 322 145L329 180H275Z" fill="#67C84A" />
          {/* Conversation */}
          <path d="M218 93Q234 76 256 88L260 109H224Z" fill="#FFFFFF" stroke="#C8D8E5" />
          <circle cx="236" cy="96" r="2" fill="#67C84A" stroke="none" />
          <circle cx="244" cy="96" r="2" fill="#67C84A" stroke="none" />
          <circle cx="252" cy="96" r="2" fill="#67C84A" stroke="none" />
          {/* Decision choices */}
          <rect x="65" y="216" width="132" height="22" rx="11" fill="#E5F6DF" stroke="#B9E3AC" />
          <text x="131" y="231" textAnchor="middle" fontSize="9" fill="#286C1E" stroke="none" fontWeight="700">POSITIVE RESPONSE</text>
          <rect x="207" y="216" width="132" height="22" rx="11" fill="#EFF4F8" stroke="#D6E3EF" />
          <text x="273" y="231" textAnchor="middle" fontSize="9" fill="#526579" stroke="none" fontWeight="700">ALTERNATE PATH</text>
        </g>
      )}

      {type === 'education' && (
        <g {...common}>
          {/* Learning board */}
          <rect x="28" y="32" width="384" height="218" rx="15" fill="#FFFFFF" stroke="#D6E3EF" />
          <text x="49" y="58" fill="#64748B" stroke="none" fontSize="10" fontWeight="700">VISUAL LEARNING SEQUENCE</text>
          {/* Central learning diagram */}
          <circle cx="219" cy="137" r="57" fill="#E9F7E4" stroke="#B8E3AA" />
          <circle cx="219" cy="137" r="37" fill="#67C84A" stroke="none" />
          <path d="M207 137L216 146L234 125" fill="none" stroke="#FFFFFF" strokeWidth="5" />
          {/* Nodes */}
          <rect x="48" y="88" width="102" height="52" rx="9" fill="#EAF4FC" stroke="#C8DDED" />
          <circle cx="67" cy="105" r="7" fill="#38BDF8" stroke="none" />
          <path d="M83 105H137 M61 124H133" stroke="#8AAAC1" strokeWidth="3" />
          <rect x="288" y="88" width="102" height="52" rx="9" fill="#F0F8EC" stroke="#CDE5C4" />
          <circle cx="307" cy="105" r="7" fill="#67C84A" stroke="none" />
          <path d="M323 105H377 M301 124H373" stroke="#8FB98A" strokeWidth="3" />
          <path d="M150 113L173 126 M288 113L265 126" stroke="#67C84A" strokeWidth="2.5" strokeDasharray="4 4" />
          {/* Character educator */}
          <circle cx="220" cy="74" r="12" fill="#F5C99F" />
          <path d="M208 72Q207 57 220 58Q234 58 232 74" fill="#263D57" />
          <path d="M208 88L198 105 M232 88L242 105" strokeWidth="6" />
          {/* Learning progress */}
          <rect x="73" y="178" width="294" height="12" rx="6" fill="#EDF2F7" stroke="none" />
          <rect x="73" y="178" width="214" height="12" rx="6" fill="#67C84A" stroke="none" />
          <text x="73" y="210" fill="#64748B" stroke="none" fontSize="10" fontWeight="700">CONCEPT EXPLAINED</text>
          <text x="367" y="210" textAnchor="end" fill="#3E8F2A" stroke="none" fontSize="10" fontWeight="700">73%</text>
          <path d="M191 226H247" stroke="#38BDF8" strokeWidth="3" />
        </g>
      )}

      {type === 'brand' && (
        <g {...common}>
          {/* Brand mascot studio */}
          <rect x="28" y="32" width="384" height="218" rx="15" fill="#FFFFFF" stroke="#D6E3EF" />
          <text x="49" y="58" fill="#64748B" stroke="none" fontSize="10" fontWeight="700">BRAND MASCOT COLLECTION</text>
          {/* Main mascot */}
          <circle cx="218" cy="137" r="54" fill="#E8F5E3" stroke="#B9E3AC" />
          <path d="M178 137Q173 92 218 88Q264 91 259 137L250 178H186Z" fill="#67C84A" />
          <circle cx="201" cy="131" r="6" fill="#FFFFFF" stroke="none" />
          <circle cx="235" cy="131" r="6" fill="#FFFFFF" stroke="none" />
          <circle cx="202" cy="132" r="2.5" fill="#001238" stroke="none" />
          <circle cx="236" cy="132" r="2.5" fill="#001238" stroke="none" />
          <path d="M204 151Q218 165 233 151" fill="none" stroke="#001238" strokeWidth="3" />
          <path d="M188 100L174 83 M248 100L263 83" stroke="#3E8F2A" strokeWidth="6" />
          {/* Floating brand icons */}
          <rect x="61" y="92" width="48" height="48" rx="13" fill="#EAF4FC" stroke="#C8DDED" />
          <path d="M75 116L84 125L98 106" stroke="#38BDF8" strokeWidth="4" />
          <rect x="331" y="92" width="48" height="48" rx="13" fill="#F0F8EC" stroke="#CDE5C4" />
          <path d="M355 103L360 115L373 116L363 125L366 137L355 130L344 137L347 125L337 116L350 115Z" fill="#67C84A" stroke="none" />
          <rect x="76" y="177" width="42" height="31" rx="9" fill="#FFF4E5" stroke="#F4D5AA" />
          <circle cx="97" cy="192" r="7" fill="#F5B75B" stroke="none" />
          <path d="M91 193Q97 200 103 193" fill="none" stroke="#001238" strokeWidth="1.5" />
          <rect x="319" y="177" width="42" height="31" rx="9" fill="#EEF0FF" stroke="#D2D5F9" />
          <path d="M331 190Q340 178 349 190Q340 202 331 190Z" fill="#8B9CF5" stroke="none" />
          <circle cx="340" cy="190" r="3" fill="#FFFFFF" stroke="none" />
          <rect x="167" y="213" width="103" height="20" rx="10" fill="#E5F6DF" stroke="#B9E3AC" />
          <text x="218" y="227" textAnchor="middle" fill="#286C1E" stroke="none" fontSize="9" fontWeight="700">BRAND CHARACTER</text>
        </g>
      )}
    </svg>
  );
};

export const TwoDAnimationCapabilities: React.FC<
  TwoDAnimationCapabilitiesProps
> = ({ onStartProject }) => {
  return (
    <section className="tdc-section" id="section-capabilities">
      <style>{`
        .tdc-section {
          position: relative;
          padding: clamp(3.5rem, 5.5vw, 5rem) 0;
          background: #f8fafc;
          border-bottom: 1px solid #e8edf3;
          overflow: hidden;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .tdc-container {
          width: min(1280px, calc(100% - 48px));
          margin: 0 auto;
        }

        .tdc-header {
          max-width: 800px;
          margin: 0 auto clamp(2rem, 3.5vw, 3.25rem);
          text-align: center;
        }

        .tdc-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.35rem 0.85rem;
          margin-bottom: 1rem;
          border: 1px solid rgba(62, 143, 42, 0.18);
          border-radius: 9999px;
          background: rgba(103, 200, 74, 0.09);
          color: #3e8f2a;
          font-size: 0.8rem;
          line-height: 1.2;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .tdc-heading {
          margin: 0 auto 1rem;
          color: var(--brand-navy-950, #001238);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -0.025em;
        }

        .tdc-intro {
          max-width: 780px;
          margin: 0 auto;
          color: var(--text-secondary, #536477);
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
        }

        .tdc-list {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .tdc-item {
          display: grid;
          grid-template-columns: minmax(min(100%, 280px), 0.95fr) minmax(0, 1.05fr);
          align-items: center;
          gap: clamp(2rem, 5vw, 5rem);
          padding: 34px 24px;
          border-top: 1px solid #dfe7ef;
          transition: background .25s ease, padding .25s ease;
        }

        .tdc-item:last-child {
          border-bottom: 1px solid #dfe7ef;
        }

        .tdc-item:hover {
          padding-left: 30px;
          padding-right: 30px;
          background: #ffffff;
        }

        .tdc-visual {
          position: relative;
          min-width: 0;
        }

        .tdc-visual-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .tdc-number {
          color: #3e8f2a;
          font-size: .76rem;
          font-weight: 800;
          letter-spacing: .08em;
        }

        .tdc-visual-label {
          color: #8391a2;
          font-size: .68rem;
          font-weight: 800;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .tdc-illustration {
          display: block;
          width: 100%;
          height: auto;
          overflow: visible;
          filter: drop-shadow(0 12px 18px rgba(0, 18, 56, .045));
          transition: transform .35s ease;
        }

        .tdc-item:hover .tdc-illustration {
          transform: translateY(-4px);
        }

        .tdc-content {
          min-width: 0;
          padding: 12px 0;
        }

        .tdc-content-top {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 13px;
        }

        .tdc-index {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          flex: 0 0 32px;
          border-radius: 50%;
          background: #eaf5e6;
          color: #3e8f2a;
          font-size: .76rem;
          font-weight: 800;
        }

        .tdc-overline {
          color: #718096;
          font-size: .72rem;
          font-weight: 800;
          letter-spacing: .075em;
          text-transform: uppercase;
        }

        .tdc-title {
          margin: 0 0 12px;
          color: #001238;
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: clamp(1.25rem, 2vw, 1.5rem);
          font-weight: 800;
          line-height: 1.3;
          letter-spacing: -.01em;
        }

        .tdc-description {
          max-width: 590px;
          margin: 0 0 22px;
          color: #536477;
          font-size: .96rem;
          line-height: 1.7;
        }

        .tdc-deliverables {
          margin-bottom: 20px;
        }

        .tdc-deliverables-heading {
          margin-bottom: 11px;
          color: #738196;
          font-size: .69rem;
          font-weight: 800;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .tdc-deliverables-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px 18px;
          padding: 0;
          margin: 0;
          list-style: none;
        }

        .tdc-deliverable {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          color: #34465c;
          font-size: .825rem;
          font-weight: 600;
          line-height: 1.5;
        }

        .tdc-check {
          flex: 0 0 auto;
          margin-top: 2px;
          color: #3e8f2a;
        }

        .tdc-milestone {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          max-width: 100%;
          padding: 9px 13px;
          border: 1px solid #dce8d8;
          border-radius: 999px;
          background: #f1f8ee;
          color: #286c1e;
          font-size: .76rem;
          font-weight: 700;
          line-height: 1.4;
        }

        .tdc-milestone-dot {
          width: 7px;
          height: 7px;
          flex: 0 0 7px;
          border-radius: 50%;
          background: #67c84a;
        }

        @media (max-width: 900px) {
          .tdc-item {
            grid-template-columns: minmax(min(100%, 230px), .85fr) minmax(0, 1.15fr);
            gap: 28px;
            padding: 28px 10px;
          }

          .tdc-item:hover {
            padding-left: 14px;
            padding-right: 14px;
          }

          .tdc-deliverables-list {
            grid-template-columns: 1fr;
            gap: 8px;
          }
        }

        @media (max-width: 640px) {
          .tdc-section {
            padding: 3.25rem 0;
          }

          .tdc-container {
            width: min(100% - 32px, 480px);
          }

          .tdc-header {
            margin-bottom: 2rem;
          }

          .tdc-heading {
            font-size: clamp(1.8rem, 8vw, 2.25rem);
          }

          .tdc-item,
          .tdc-item:hover {
            grid-template-columns: 1fr;
            gap: 18px;
            padding: 24px 0;
          }

          .tdc-visual {
            width: 100%;
          }

          .tdc-visual-top {
            margin-bottom: 8px;
          }

          .tdc-illustration {
            max-width: 440px;
            margin: 0 auto;
          }

          .tdc-content {
            padding: 0 2px 4px;
          }

          .tdc-description {
            margin-bottom: 18px;
            font-size: .92rem;
          }

          .tdc-deliverables-list {
            grid-template-columns: 1fr;
          }

          .tdc-milestone {
            border-radius: 12px;
            align-items: flex-start;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .tdc-item,
          .tdc-illustration {
            transition: none;
          }
        }
      `}</style>

      <div className="tdc-container">
        <header className="tdc-header">
          <div className="tdc-badge">
            <Layers size={14} color="#3e8f2a" />
            <span>PRACTICE CAPABILITIES</span>
          </div>

          <h2 className="tdc-heading">
            Characters that connect with audiences
          </h2>

          <p className="tdc-intro">
            Characters help audiences connect with unfamiliar concepts,
            understand situations, and follow stories in an engaging,
            memorable way.
          </p>
        </header>

        <div className="tdc-list">
          {offerings.map((item) => (
            <article className="tdc-item" key={item.number}>
              <div className="tdc-visual">
                <div className="tdc-visual-top">
                  <span className="tdc-number">{item.number} / 05</span>
                  <span className="tdc-visual-label">2D animation studio</span>
                </div>

                <Illustration type={item.type} />
              </div>

              <div className="tdc-content">
                <div className="tdc-content-top">
                  <span className="tdc-index">{item.number}</span>
                  <span className="tdc-overline">Our capabilities</span>
                </div>

                <h3 className="tdc-title">{item.title}</h3>

                <p className="tdc-description">{item.desc}</p>

                <div className="tdc-deliverables">
                  <div className="tdc-deliverables-heading">
                    What we deliver
                  </div>

                  <ul className="tdc-deliverables-list">
                    {item.deliverables.map((deliverable) => (
                      <li className="tdc-deliverable" key={deliverable}>
                        <CheckCircle2 className="tdc-check" size={15} />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="tdc-milestone">
                  <span className="tdc-milestone-dot" />
                  <span>{item.milestone}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TwoDAnimationCapabilities;
