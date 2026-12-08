
import React from 'react';

interface SoftwareHeroEcosystemProps {
  className?: string;
  onSelectPractice?: (slug: string) => void;
}

const PRACTICE_ROUTES: Record<string, string> = {
  'web-mobile': '/services/software/web-applications',
  'enterprise-platforms': '/services/software/enterprise-applications',
  'api-integrations': '/services/software/apis',
  'data-services': '/services/software/ai-applications',
  'cloud-devops': '/services/software/aws-cloud',
  'custom-software': '/services/software/custom-software'
};

export const SoftwareHeroEcosystem: React.FC<SoftwareHeroEcosystemProps> = ({
  className = '',
  onSelectPractice
}) => {
  const select = (slug: string) => {
    const targetRoute = PRACTICE_ROUTES[slug] || slug;
    if (onSelectPractice) {
      onSelectPractice(targetRoute);
    } else {
      window.location.href = targetRoute;
    }
  };

  return (
    <div className={`software-motion-hero ${className}`}>
      <svg
        viewBox="0 0 720 570"
        role="img"
        aria-label="Animated enterprise software ecosystem with connected applications, APIs, cloud infrastructure and data services"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="swm-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00D2D4" />
            <stop offset="50%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>

          <linearGradient id="swm-panel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#102B50" />
            <stop offset="100%" stopColor="#07182F" />
          </linearGradient>

          <linearGradient id="swm-screen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#122D50" />
            <stop offset="100%" stopColor="#091A34" />
          </linearGradient>

          <linearGradient id="swm-accent" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#00D2D4" />
          </linearGradient>

          <radialGradient id="swm-glow">
            <stop offset="0%" stopColor="#00D2D4" stopOpacity=".22" />
            <stop offset="100%" stopColor="#00D2D4" stopOpacity="0" />
          </radialGradient>

          <filter id="swm-blur">
            <feGaussianBlur stdDeviation="18" />
          </filter>

          <filter id="swm-shadow">
            <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#000814" floodOpacity=".5" />
          </filter>

          <filter id="swm-soft-glow">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <pattern id="swm-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" fill="none" stroke="#6A91B8" strokeOpacity=".10" strokeWidth=".7" />
          </pattern>
        </defs>

        {/* Background atmosphere */}
        <ellipse cx="360" cy="280" rx="280" ry="220" fill="url(#swm-glow)" filter="url(#swm-blur)" />

        <rect x="10" y="10" width="700" height="550" rx="26" fill="url(#swm-grid)" opacity=".65" />

        <circle cx="360" cy="270" r="210" fill="none" stroke="#3E8FAD" strokeOpacity=".10" strokeDasharray="3 9" />
        <circle cx="360" cy="270" r="250" fill="none" stroke="#3E8FAD" strokeOpacity=".08" strokeDasharray="2 12" />

        {/* Orbit rings */}
        <g className="swm-orbit">
          <ellipse cx="360" cy="270" rx="285" ry="105" transform="rotate(-24 360 270)"
            fill="none" stroke="#00D2D4" strokeOpacity=".20" strokeWidth="1" strokeDasharray="5 12" />
          <ellipse cx="360" cy="270" rx="255" ry="150" transform="rotate(31 360 270)"
            fill="none" stroke="#67C84A" strokeOpacity=".15" strokeWidth="1" strokeDasharray="3 13" />
        </g>

        {/* Connection lines behind interface */}
        <g fill="none" strokeLinecap="round">
          <path className="swm-flow-line" d="M360 115 V78 H145 V126" stroke="url(#swm-line)" strokeWidth="1.7" />
          <path className="swm-flow-line delay-1" d="M360 115 V65 H570 V126" stroke="url(#swm-line)" strokeWidth="1.7" />
          <path className="swm-flow-line delay-2" d="M160 260 H83 V365 H143" stroke="#00D2D4" strokeWidth="1.5" />
          <path className="swm-flow-line delay-3" d="M560 260 H637 V365 H577" stroke="#67C84A" strokeWidth="1.5" />
          <path className="swm-flow-line delay-2" d="M360 415 V475 H190 V450" stroke="url(#swm-line)" strokeWidth="1.7" />
          <path className="swm-flow-line delay-1" d="M360 415 V475 H530 V450" stroke="url(#swm-line)" strokeWidth="1.7" />
        </g>

        {/* Animated connection points */}
        <g filter="url(#swm-soft-glow)">
          <circle className="swm-pulse" cx="145" cy="126" r="4" fill="#00D2D4" />
          <circle className="swm-pulse delay-1" cx="570" cy="126" r="4" fill="#67C84A" />
          <circle className="swm-pulse delay-2" cx="143" cy="365" r="4" fill="#00D2D4" />
          <circle className="swm-pulse delay-3" cx="577" cy="365" r="4" fill="#67C84A" />
          <circle className="swm-pulse delay-1" cx="190" cy="450" r="4" fill="#67C84A" />
          <circle className="swm-pulse delay-2" cx="530" cy="450" r="4" fill="#00D2D4" />
        </g>

        {/* Top left: Web and mobile */}
        <g
          className="swm-node swm-float-a"
          role="button"
          tabIndex={0}
          aria-label="Web and mobile applications"
          onClick={() => select('web-mobile')}
          onKeyDown={(e) => e.key === 'Enter' && select('web-mobile')}
        >
          <rect x="22" y="65" width="135" height="94" rx="13" fill="url(#swm-panel)" stroke="#00D2D4" strokeOpacity=".55" />
          <rect x="35" y="79" width="108" height="57" rx="6" fill="#07162C" stroke="#315B79" />
          <rect x="35" y="88" width="38" height="5" rx="2.5" fill="#67C84A" />
          <rect x="35" y="100" width="87" height="3" rx="1.5" fill="#6386A6" opacity=".8" />
          <rect x="35" y="109" width="65" height="3" rx="1.5" fill="#6386A6" opacity=".6" />
          <rect x="99" y="119" width="24" height="9" rx="3" fill="#00D2D4" opacity=".8" />
          <text x="80" y="149" textAnchor="middle" fill="#D7EAF7" fontSize="9" fontWeight="600" letterSpacing="1.1">WEB &amp; MOBILE</text>
        </g>

        {/* Top right: Enterprise portal */}
        <g
          className="swm-node swm-float-b"
          role="button"
          tabIndex={0}
          aria-label="Enterprise platforms"
          onClick={() => select('enterprise-platforms')}
          onKeyDown={(e) => e.key === 'Enter' && select('enterprise-platforms')}
        >
          <rect x="561" y="65" width="135" height="94" rx="13" fill="url(#swm-panel)" stroke="#67C84A" strokeOpacity=".55" />
          <rect x="574" y="82" width="28" height="28" rx="7" fill="#67C84A" fillOpacity=".14" stroke="#67C84A" strokeOpacity=".7" />
          {/* <path d="M531 103V93L538 88L545 93V103M534 103V97H542V103" fill="none" stroke="#91E86C" strokeWidth="1.5" strokeLinecap="round" /> */}
          <rect x="620" y="85" width="64" height="4" rx="2" fill="#8BAAC3" />
          <rect x="620" y="95" width="49" height="3" rx="1.5" fill="#547590" />
          <rect x="600" y="121" width="80" height="5" rx="2.5" fill="#26415C" />
          <rect x="580" y="121" width="66" height="5" rx="2.5" fill="#67C84A" />
          <text x="629" y="149" textAnchor="middle" fill="#D7EAF7" fontSize="9" fontWeight="600" letterSpacing="1">ENTERPRISE</text>
        </g>

        {/* Left: API integrations */}
        <g
          className="swm-node swm-float-b"
          role="button"
          tabIndex={0}
          aria-label="API and integrations"
          onClick={() => select('api-integrations')}
          onKeyDown={(e) => e.key === 'Enter' && select('api-integrations')}
        >
          <rect x="22" y="324" width="137" height="83" rx="12" fill="url(#swm-panel)" stroke="#00D2D4" strokeOpacity=".55" />
          <circle cx="49" cy="351" r="11" fill="#00D2D4" fillOpacity=".12" stroke="#00D2D4" />
          <path d="M44 351H54M49 346V356" stroke="#6BE8E7" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M71 343H135M71 352H124M71 361H131" stroke="#5B7C9B" strokeWidth="3" strokeLinecap="round" />
          <text x="90" y="390" textAnchor="middle" fill="#D7EAF7" fontSize="9" fontWeight="600" letterSpacing=".8">API INTEGRATIONS</text>
        </g>

        {/* Right: Data services */}
        <g
          className="swm-node swm-float-a"
          role="button"
          tabIndex={0}
          aria-label="Data services"
          onClick={() => select('data-services')}
          onKeyDown={(e) => e.key === 'Enter' && select('data-services')}
        >
          <rect x="561" y="324" width="137" height="83" rx="12" fill="url(#swm-panel)" stroke="#67C84A" strokeOpacity=".55" />
          <ellipse cx="593" cy="345" rx="14" ry="5" fill="#67C84A" fillOpacity=".2" stroke="#8DE66D" />
          <path d="M579 345V365C579 372 607 372 607 365V345" fill="#67C84A" fillOpacity=".08" stroke="#8DE66D" />
          <path d="M579 355C579 362 607 362 607 355" fill="none" stroke="#8DE66D" strokeOpacity=".7" />
          <path d="M619 346H680M619 355H668M619 364H675" stroke="#5B7C9B" strokeWidth="3" strokeLinecap="round" />
          <text x="630" y="390" textAnchor="middle" fill="#D7EAF7" fontSize="9" fontWeight="600" letterSpacing="1">DATA SERVICES</text>
        </g>

        {/* Central live software interface */}
        <g 
          filter="url(#swm-shadow)"
          role="button"
          tabIndex={0}
          aria-label="Software ecosystem - Explore engineering capabilities"
          style={{ cursor: 'pointer' }}
          onClick={() => {
            const el = document.getElementById('section-specialist-disciplines') || document.getElementById('section-complexity-response');
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            } else if (onSelectPractice) {
              onSelectPractice('/services/software/custom-software');
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              const el = document.getElementById('section-specialist-disciplines') || document.getElementById('section-complexity-response');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }
          }}
        >
          <rect x="148" y="132" width="424" height="294" rx="18" fill="#07162D" stroke="#5D89A8" strokeOpacity=".65" strokeWidth="1.2" />

          {/* Browser top bar */}
          <path d="M166 132H554A18 18 0 0 1 572 150V169H148V150A18 18 0 0 1 166 132Z" fill="#122A49" />
          <circle cx="168" cy="151" r="4" fill="#F17A77" />
          <circle cx="182" cy="151" r="4" fill="#E8BC5E" />
          <circle cx="196" cy="151" r="4" fill="#67C84A" />
          <rect x="246" y="144" width="225" height="14" rx="7" fill="#07172F" stroke="#31516E" />
          <circle cx="257" cy="151" r="2.5" fill="#67C84A" />
          <rect x="266" y="149" width="85" height="3" rx="1.5" fill="#547590" />
          <path d="M535 148H550" stroke="#7899B5" strokeWidth="1.5" strokeLinecap="round" />

          {/* App sidebar */}
          <rect x="149" y="170" width="88" height="255" fill="#0B1E39" />
          <rect x="163" y="187" width="42" height="5" rx="2.5" fill="#D8E8F4" opacity=".85" />
          <rect x="163" y="202" width="57" height="3" rx="1.5" fill="#537590" />

          <rect x="159" y="224" width="68" height="27" rx="6" fill="#67C84A" fillOpacity=".13" stroke="#67C84A" strokeOpacity=".4" />
          <rect x="169" y="234" width="7" height="7" rx="2" fill="#67C84A" />
          <rect x="183" y="236" width="32" height="3" rx="1.5" fill="#D1E6D1" />

          <g fill="#537590">
            <rect x="169" y="270" width="8" height="8" rx="2" />
            <rect x="183" y="272" width="32" height="3" rx="1.5" />
            <rect x="169" y="294" width="8" height="8" rx="2" />
            <rect x="183" y="296" width="28" height="3" rx="1.5" />
            <rect x="169" y="318" width="8" height="8" rx="2" />
            <rect x="183" y="320" width="36" height="3" rx="1.5" />
            <rect x="169" y="342" width="8" height="8" rx="2" />
            <rect x="183" y="344" width="30" height="3" rx="1.5" />
          </g>

          {/* Main content */}
          <text x="258" y="193" fill="#F1F7FC" fontSize="14" fontWeight="700">Software ecosystem</text>
          <text x="258" y="208" fill="#7899B5" fontSize="8">Connected systems. Intelligent workflows.</text>

          <rect x="498" y="181" width="57" height="18" rx="9" fill="#67C84A" fillOpacity=".12" stroke="#67C84A" strokeOpacity=".55" />
          <circle cx="508" cy="190" r="3" fill="#67C84A" />
          <text x="527" y="193" textAnchor="middle" fill="#A9EC8E" fontSize="7" fontWeight="700">LIVE</text>

          {/* Main data panels */}
          <rect x="258" y="225" width="137" height="91" rx="9" fill="url(#swm-screen)" stroke="#294968" />
          <text x="271" y="243" fill="#91ABC2" fontSize="8" fontWeight="600">SYSTEM ACTIVITY</text>
          <path d="M270 294L287 282L300 286L317 264L333 271L350 250L365 258L382 246" fill="none" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M270 294L287 282L300 286L317 264L333 271L350 250L365 258L382 246V303H270Z" fill="#67C84A" fillOpacity=".07" />
          <path d="M270 303H383" stroke="#42617D" strokeOpacity=".5" />

          <rect x="407" y="225" width="148" height="91" rx="9" fill="url(#swm-screen)" stroke="#294968" />
          <text x="420" y="243" fill="#91ABC2" fontSize="8" fontWeight="600">SERVICE HEALTH</text>
          <circle cx="435" cy="270" r="12" fill="none" stroke="#294968" strokeWidth="4" />
          <circle cx="435" cy="270" r="12" fill="none" stroke="#67C84A" strokeWidth="4" strokeDasharray="67 9" strokeLinecap="round" transform="rotate(-90 435 270)" />
          <text x="435" y="273" textAnchor="middle" fill="#EAF8E4" fontSize="7" fontWeight="700">OK</text>
          <rect x="457" y="261" width="75" height="4" rx="2" fill="#385773" />
          <rect x="457" y="261" width="62" height="4" rx="2" fill="#00D2D4" />
          <rect x="457" y="274" width="60" height="3" rx="1.5" fill="#385773" />
          <rect x="457" y="284" width="71" height="3" rx="1.5" fill="#385773" />

          {/* Lower workflow section */}
          <rect x="258" y="329" width="297" height="78" rx="9" fill="#0C203C" stroke="#294968" />
          <text x="272" y="347" fill="#91ABC2" fontSize="8" fontWeight="600">CONNECTED WORKFLOW</text>

          <g>
            <rect x="272" y="359" width="66" height="32" rx="6" fill="#122E4A" stroke="#3C6A80" />
            <circle cx="285" cy="375" r="5" fill="#00D2D4" fillOpacity=".2" stroke="#00D2D4" />
            <path d="M282 375H288M285 372V378" stroke="#8DEDEC" strokeWidth="1" />
            <rect x="296" y="373" width="32" height="3" rx="1.5" fill="#9BB5CA" />

            <path d="M340 375H354" stroke="#67C84A" strokeWidth="1.5" strokeDasharray="3 3" />

            <rect x="356" y="359" width="76" height="32" rx="6" fill="#122E4A" stroke="#3C6A80" />
            <circle cx="369" cy="375" r="5" fill="#67C84A" fillOpacity=".2" stroke="#67C84A" />
            <path d="M366 375L368 377L372 373" fill="none" stroke="#A4EA88" strokeWidth="1.2" />
            <rect x="380" y="373" width="42" height="3" rx="1.5" fill="#9BB5CA" />

            <path d="M434 375H448" stroke="#00D2D4" strokeWidth="1.5" strokeDasharray="3 3" />

            <rect x="450" y="359" width="91" height="32" rx="6" fill="#122E4A" stroke="#3C6A80" />
            <circle cx="464" cy="375" r="5" fill="#00D2D4" fillOpacity=".2" stroke="#00D2D4" />
            <path d="M461 375H467M464 372V378" stroke="#8DEDEC" strokeWidth="1" />
            <rect x="476" y="373" width="53" height="3" rx="1.5" fill="#9BB5CA" />
          </g>
        </g>

        {/* Bottom infrastructure nodes */}
        <g
          className="swm-node swm-float-a"
          role="button"
          tabIndex={0}
          aria-label="Cloud and DevOps infrastructure"
          onClick={() => select('cloud-devops')}
          onKeyDown={(e) => e.key === 'Enter' && select('cloud-devops')}
        >
          <rect x="116" y="438" width="148" height="66" rx="12" fill="url(#swm-panel)" stroke="#67C84A" strokeOpacity=".55" />
          <path d="M139 469C139 463 144 459 150 459C152 451 164 449 170 457C177 455 184 460 184 467C184 472 180 476 174 476H149C143 476 139 473 139 469Z"
            fill="#67C84A" fillOpacity=".12" stroke="#86DF69" strokeWidth="1.3" />
          <path d="M160 461V473M155 468L160 473L165 468" stroke="#A4EA88" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          <text x="210" y="466" fill="#E1EFF8" fontSize="9" fontWeight="700" textAnchor="middle">CLOUD</text>
          <text x="210" y="480" fill="#83A3BC" fontSize="8" textAnchor="middle">DEVOPS</text>
        </g>

        <g
          className="swm-node swm-float-b"
          role="button"
          tabIndex={0}
          aria-label="Custom software development"
          onClick={() => select('custom-software')}
          onKeyDown={(e) => e.key === 'Enter' && select('custom-software')}
        >
          <rect x="456" y="438" width="148" height="66" rx="12" fill="url(#swm-panel)" stroke="#00D2D4" strokeOpacity=".55" />
          <rect x="474" y="455" width="31" height="28" rx="5" fill="#00D2D4" fillOpacity=".1" stroke="#00D2D4" />
          <path d="M483 463L478 469L483 475M496 463L501 469L496 475M492 461L487 477" stroke="#81E6E7" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <text x="547" y="466" fill="#E1EFF8" fontSize="9" fontWeight="700" textAnchor="middle">CUSTOM</text>
          <text x="547" y="480" fill="#83A3BC" fontSize="8" textAnchor="middle">SOFTWARE</text>
        </g>

        {/* Moving data particles */}
        <circle className="swm-particle swm-particle-1" r="3" fill="#67C84A" filter="url(#swm-soft-glow)">
          <animateMotion dur="4s" repeatCount="indefinite" path="M360 115 V78 H145 V126" />
        </circle>
        <circle className="swm-particle swm-particle-2" r="3" fill="#00D2D4" filter="url(#swm-soft-glow)">
          <animateMotion dur="4.8s" repeatCount="indefinite" path="M360 115 V65 H570 V126" />
        </circle>
        <circle className="swm-particle swm-particle-3" r="3" fill="#67C84A" filter="url(#swm-soft-glow)">
          <animateMotion dur="4.5s" repeatCount="indefinite" path="M560 260 H637 V365 H577" />
        </circle>
        <circle className="swm-particle swm-particle-4" r="3" fill="#00D2D4" filter="url(#swm-soft-glow)">
          <animateMotion dur="4.2s" repeatCount="indefinite" path="M160 260 H83 V365 H143" />
        </circle>

        {/* Decorative signal points */}
        <g fill="#67C84A">
          <circle cx="75" cy="215" r="2" className="swm-twinkle" />
          <circle cx="650" cy="205" r="2" className="swm-twinkle delay-1" />
          <circle cx="315" cy="45" r="2" className="swm-twinkle delay-2" />
          <circle cx="400" cy="525" r="2" className="swm-twinkle delay-3" />
        </g>

        {/* Footer caption */}
        <text x="360" y="540" textAnchor="middle" fill="#789BB6" fontSize="9" fontWeight="600" letterSpacing="2.2">
          ENGINEERED TO CONNECT. BUILT TO SCALE.
        </text>
      </svg>

      <style>{`
        .software-motion-hero {
          width: 100%;
          max-width: 720px;
          margin: 0 auto;
          position: relative;
          overflow: hidden;
          border-radius: 24px;
          background:
            radial-gradient(ellipse at 50% 45%, rgba(0,210,212,.09), transparent 55%),
            linear-gradient(145deg, #07182f 0%, #000c22 70%, #06172b 100%);
          border: 1px solid rgba(93,137,168,.18);
          box-shadow: 0 24px 70px rgba(0,12,34,.24);
        }

        .software-motion-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(115deg, transparent 20%, rgba(103,200,74,.035) 50%, transparent 80%);
          animation: swm-sweep 9s ease-in-out infinite;
        }

        .software-motion-hero svg {
          display: block;
          width: 100%;
          height: auto;
          position: relative;
          z-index: 1;
        }

        .software-motion-hero .swm-flow-line {
          stroke-dasharray: 7 9;
          animation: swm-line-flow 3s linear infinite;
        }

        .software-motion-hero .delay-1 { animation-delay: .7s; }
        .software-motion-hero .delay-2 { animation-delay: 1.4s; }
        .software-motion-hero .delay-3 { animation-delay: 2.1s; }

        .software-motion-hero .swm-orbit {
          transform-origin: 360px 270px;
          animation: swm-orbit 36s linear infinite;
        }

        .software-motion-hero .swm-pulse {
          animation: swm-pulse 2.4s ease-in-out infinite;
        }

        .software-motion-hero .swm-particle {
          opacity: 0;
        }

        .software-motion-hero .swm-particle-1 { animation: swm-particle 4s linear infinite; }
        .software-motion-hero .swm-particle-2 { animation: swm-particle 4.8s linear infinite .7s; }
        .software-motion-hero .swm-particle-3 { animation: swm-particle 4.5s linear infinite 1.2s; }
        .software-motion-hero .swm-particle-4 { animation: swm-particle 4.2s linear infinite 1.8s; }

        .software-motion-hero .swm-float-a {
          animation: swm-float 5s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .software-motion-hero .swm-float-b {
          animation: swm-float 6s ease-in-out infinite reverse;
          transform-box: fill-box;
          transform-origin: center;
        }

        .software-motion-hero .swm-node {
          cursor: pointer;
          outline: none;
          transition: filter .25s ease;
        }

        .software-motion-hero .swm-node:hover,
        .software-motion-hero .swm-node:focus-visible {
          filter: drop-shadow(0 0 9px rgba(0,210,212,.55));
        }

        .software-motion-hero .swm-twinkle {
          animation: swm-twinkle 2.5s ease-in-out infinite;
        }

        @keyframes swm-line-flow {
          to { stroke-dashoffset: -32; }
        }

        @keyframes swm-pulse {
          0%, 100% { opacity: .5; r: 3; }
          50% { opacity: 1; r: 5; }
        }

        @keyframes swm-particle {
          0% { opacity: 0; }
          12%, 80% { opacity: 1; }
          100% { opacity: 0; }
        }

        @keyframes swm-orbit {
          to { transform: rotate(360deg); }
        }

        @keyframes swm-float {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 -6px; }
        }

        @keyframes swm-twinkle {
          0%, 100% { opacity: .25; }
          50% { opacity: 1; }
        }

        @keyframes swm-sweep {
          0%, 100% { transform: translateX(-25%); opacity: .3; }
          50% { transform: translateX(25%); opacity: .8; }
        }

        @media (max-width: 600px) {
          .software-motion-hero {
            border-radius: 16px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .software-motion-hero *,
          .software-motion-hero *::before {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
};
