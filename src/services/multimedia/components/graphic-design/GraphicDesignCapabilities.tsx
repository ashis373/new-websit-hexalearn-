
import React from 'react';
import { Layers, CheckCircle2 } from 'lucide-react';

interface GraphicDesignCapabilitiesProps {
  onStartProject?: () => void;
}

const GraphicDesignStudioGraphic: React.FC = () => {
  return (
    <div className="gd-studio-graphic">
      <svg
        viewBox="0 0 560 390"
        role="img"
        aria-label="Graphic design workspace showing presentation, infographic, and campaign creative layouts"
      >
        <defs>
          <linearGradient id="gd-main-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#00D2D4" />
          </linearGradient>

          <linearGradient id="gd-panel-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F0F8F5" />
          </linearGradient>

          <linearGradient id="gd-screen-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#001238" />
            <stop offset="100%" stopColor="#12345A" />
          </linearGradient>

          <filter id="gd-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow
              dx="0"
              dy="9"
              stdDeviation="11"
              floodColor="#001238"
              floodOpacity="0.12"
            />
          </filter>

          <pattern id="gd-dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="#B7D7CD" opacity="0.65" />
          </pattern>
        </defs>

        {/* Background */}
        <rect x="8" y="8" width="544" height="374" rx="26" fill="#F2F8F5" />
        <rect x="8" y="8" width="544" height="374" rx="26" fill="url(#gd-dots)" />

        <circle cx="468" cy="75" r="54" fill="#67C84A" opacity="0.07" />
        <circle cx="85" cy="315" r="75" fill="#00D2D4" opacity="0.07" />

        {/* Connector lines */}
        <g fill="none" stroke="url(#gd-main-gradient)" strokeWidth="1.7" opacity="0.8">
          <path className="gd-dash" d="M130 113 C175 113 173 151 216 151" />
          <path className="gd-dash" d="M405 105 C370 105 375 143 344 143" />
          <path className="gd-dash" d="M405 280 C365 280 377 243 345 243" />
          <path className="gd-dash" d="M140 286 C175 286 175 250 215 250" />
        </g>

        {/* Main presentation canvas */}
        <g filter="url(#gd-shadow)">
          <rect x="146" y="65" width="272" height="240" rx="15" fill="#FFFFFF" />

          {/* Window header */}
          <rect x="146" y="65" width="272" height="30" rx="15" fill="#EAF2EF" />
          <path d="M146 80 V95 H418 V80" fill="#EAF2EF" />

          <circle cx="164" cy="80" r="4" fill="#67C84A" />
          <circle cx="178" cy="80" r="4" fill="#F3BE55" />
          <circle cx="192" cy="80" r="4" fill="#9BB6C9" />

          <rect x="210" y="76" width="95" height="7" rx="3.5" fill="#C9D9D3" />

          {/* Main slide */}
          <rect x="163" y="109" width="238" height="144" rx="8" fill="url(#gd-screen-gradient)" />

          <circle cx="351" cy="158" r="44" fill="#67C84A" opacity="0.14" />
          <circle cx="351" cy="158" r="30" fill="none" stroke="#67C84A" strokeWidth="1.2" opacity="0.8" />
          <circle cx="351" cy="158" r="19" fill="none" stroke="#00D2D4" strokeWidth="1.5" />

          <path d="M340 158 L348 166 L365 146" fill="none" stroke="#67C84A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

          <rect x="183" y="132" width="111" height="8" rx="4" fill="#FFFFFF" opacity="0.95" />
          <rect x="183" y="149" width="87" height="5" rx="2.5" fill="#FFFFFF" opacity="0.45" />
          <rect x="183" y="160" width="98" height="5" rx="2.5" fill="#FFFFFF" opacity="0.3" />

          <rect x="183" y="189" width="65" height="22" rx="5" fill="#67C84A" />
          <rect x="256" y="189" width="49" height="22" rx="5" fill="#FFFFFF" opacity="0.14" />

          {/* Bottom slide thumbnails */}
          <rect x="164" y="266" width="67" height="25" rx="4" fill="#EAF3EF" stroke="#C9DDD4" />
          <rect x="172" y="273" width="24" height="4" rx="2" fill="#001238" opacity="0.75" />
          <rect x="172" y="281" width="42" height="3" rx="1.5" fill="#A8C6B8" />

          <rect x="240" y="266" width="67" height="25" rx="4" fill="#EAF3EF" stroke="#C9DDD4" />
          <rect x="248" y="273" width="21" height="4" rx="2" fill="#67C84A" />
          <rect x="248" y="281" width="42" height="3" rx="1.5" fill="#A8C6B8" />

          <rect x="316" y="266" width="84" height="25" rx="4" fill="#EAF3EF" stroke="#C9DDD4" />
          <rect x="324" y="273" width="29" height="4" rx="2" fill="#00AEB5" />
          <rect x="324" y="281" width="59" height="3" rx="1.5" fill="#A8C6B8" />
        </g>

        {/* Floating infographic panel */}
        <g className="gd-float-a" filter="url(#gd-shadow)">
          <rect x="25" y="104" width="112" height="104" rx="12" fill="url(#gd-panel-gradient)" stroke="#DCEBE4" />

          <text x="39" y="124" fontSize="8" fontWeight="700" fill="#001238">
            DATA INSIGHTS
          </text>

          <path d="M43 177 L57 159 L72 168 L89 141 L111 151" fill="none" stroke="#67C84A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          <path d="M43 183 H117" stroke="#DCE8E2" strokeWidth="1" />
          <path d="M43 145 V183" stroke="#DCE8E2" strokeWidth="1" />

          <circle cx="57" cy="159" r="3" fill="#67C84A" />
          <circle cx="72" cy="168" r="3" fill="#00D2D4" />
          <circle cx="89" cy="141" r="3" fill="#67C84A" />
          <circle cx="111" cy="151" r="3" fill="#00D2D4" />

          <rect x="39" y="190" width="43" height="4" rx="2" fill="#BDD5C9" />
          <rect x="87" y="190" width="27" height="4" rx="2" fill="#67C84A" />
        </g>

        {/* Floating campaign panel */}
        <g className="gd-float-b" filter="url(#gd-shadow)">
          <rect x="422" y="91" width="112" height="125" rx="12" fill="#FFFFFF" stroke="#DCEBE4" />

          <rect x="434" y="103" width="88" height="55" rx="7" fill="#001238" />
          <circle cx="493" cy="129" r="20" fill="#67C84A" opacity="0.2" />
          <path d="M478 137 L488 121 L501 135" stroke="#67C84A" strokeWidth="2" fill="none" />
          <circle cx="487" cy="119" r="4" fill="#00D2D4" />

          <rect x="434" y="169" width="68" height="6" rx="3" fill="#001238" />
          <rect x="434" y="181" width="82" height="4" rx="2" fill="#C5D9D0" />
          <rect x="434" y="191" width="54" height="4" rx="2" fill="#C5D9D0" />

          <rect x="434" y="201" width="38" height="7" rx="3.5" fill="#67C84A" />
        </g>

        {/* Floating colour palette */}
        <g className="gd-float-a" filter="url(#gd-shadow)">
          <rect x="34" y="257" width="126" height="72" rx="12" fill="#FFFFFF" stroke="#DCEBE4" />

          <text x="47" y="275" fontSize="8" fontWeight="700" fill="#001238">
            BRAND PALETTE
          </text>

          <rect x="47" y="285" width="18" height="18" rx="5" fill="#001238" />
          <rect x="70" y="285" width="18" height="18" rx="5" fill="#67C84A" />
          <rect x="93" y="285" width="18" height="18" rx="5" fill="#00D2D4" />
          <rect x="116" y="285" width="18" height="18" rx="5" fill="#DCEBE4" />
        </g>

        {/* Approval marker */}
        <g className="gd-float-b" filter="url(#gd-shadow)">
          <rect x="425" y="260" width="109" height="63" rx="12" fill="#FFFFFF" stroke="#DCEBE4" />
          <circle cx="447" cy="281" r="11" fill="#EAF8E7" />
          <path d="M441 281 L445 285 L453 276" stroke="#3E8F2A" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="465" y="275" width="54" height="5" rx="2.5" fill="#001238" />
          <rect x="465" y="285" width="39" height="4" rx="2" fill="#B7CEC3" />
          <rect x="439" y="301" width="80" height="5" rx="2.5" fill="#DCEBE4" />
        </g>

        {/* Animated signal points */}
        <g fill="url(#gd-main-gradient)">
          <circle className="gd-pulse" cx="216" cy="151" r="4" />
          <circle className="gd-pulse delay-1" cx="344" cy="143" r="4" />
          <circle className="gd-pulse delay-2" cx="345" cy="243" r="4" />
          <circle className="gd-pulse delay-3" cx="215" cy="250" r="4" />
        </g>

        {/* Bottom caption */}
        <g>
          <rect x="183" y="333" width="194" height="28" rx="14" fill="#FFFFFF" stroke="#DCEBE4" />
          <circle cx="199" cy="347" r="4" fill="#67C84A" />
          <text x="211" y="350" fontSize="9" fontWeight="700" letterSpacing="0.7" fill="#001238">
            CREATIVE DESIGN WORKSPACE
          </text>
        </g>
      </svg>
    </div>
  );
};

export const GraphicDesignCapabilities: React.FC<
  GraphicDesignCapabilitiesProps
> = ({ onStartProject }) => {
  const offerings = [
    {
      num: '02',
      title: 'Infographics & data visualization',
      description:
        'Visual explanations of complex technical information, industrial processes, and multi-dimensional business data.',
      deliverables: [
        'Vector process infographics',
        'Interactive data visualizations',
        'Statistical summary charts',
      ],
      milestone: 'Data accuracy & taxonomy verification',
    },
    {
      num: '03',
      title: 'Marketing & campaign creatives',
      description:
        'Digital banners, promotional graphics, brochures, and cross-channel campaign assets aligned with business objectives.',
      deliverables: [
        'Multi-channel digital ad kits',
        'Print and digital brochures',
        'Campaign social media graphics',
      ],
      milestone: 'Cross-channel brand consistency check',
    },
    {
      num: '04',
      title: 'Editorial & information design',
      description:
        'Structured layouts for corporate annual reports, technical whitepapers, employee handbooks, and research publications.',
      deliverables: [
        'Whitepaper & report layouts',
        'Executive summary one-pagers',
        'Interactive digital publications',
      ],
      milestone: 'Editorial typography & grid sign-off',
    },
    {
      num: '05',
      title: 'Digital & print assets',
      description:
        'Consistent creative outputs engineered for their intended platforms, color spaces, and technical print or web resolutions.',
      deliverables: [
        'High-resolution print packages',
        'Optimized web and mobile assets',
        'Brand asset library',
      ],
      milestone: 'Pre-flight technical production approval',
    },
  ];

  return (
    <section id="section-capabilities" className="gd-capabilities">
      <div className="gd-container">
        <div className="gd-heading">
          <div className="gd-eyebrow">
            <span className="gd-eyebrow-icon">
              <Layers size={15} />
            </span>
            DESIGN & CREATIVE SERVICES
          </div>

          <h2>Visual communication capabilities</h2>

          <p>
            Creative design solutions that transform complex information into
            clear, engaging, and consistent visual experiences.
          </p>
        </div>

        <div className="gd-layout">
          {/* LEFT: FEATURED CAPABILITY + GRAPHIC */}
          <article className="gd-featured">
            <div className="gd-featured-top-line" />

            <div className="gd-featured-content">
              <div className="gd-featured-label">
                <span className="gd-featured-number">01</span>
                <span>FEATURED CAPABILITY</span>
              </div>

              <div className="gd-featured-icon">
                <Layers size={23} strokeWidth={1.8} />
              </div>

              <h3>Corporate presentations</h3>

              <p className="gd-featured-description">
                Executive presentations, business proposals, and stakeholder
                communication materials designed for maximum clarity.
              </p>

              <div className="gd-milestone">
                <span className="gd-milestone-dot" />
                <span>Presentation narrative & layout sign-off</span>
              </div>
            </div>

            {/* Graphic fills the empty space below sign-off */}
            <div className="gd-featured-graphic">
              <GraphicDesignStudioGraphic />
            </div>
          </article>

          {/* RIGHT: REMAINING CAPABILITIES */}
          <div className="gd-right-column">
            <div className="gd-right-heading">
              <span>OUR DESIGN CAPABILITIES</span>
              <span className="gd-right-heading-line" />
            </div>

            <div className="gd-right-offerings">
              {offerings.map((item) => (
                <article className="gd-offering" key={item.num}>
                  <div className="gd-offering-number">{item.num}</div>

                  <div className="gd-offering-content">
                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <div className="gd-deliverables">
                      {item.deliverables.map((deliverable) => (
                        <div className="gd-deliverable" key={deliverable}>
                          <CheckCircle2 size={14} />
                          <span>{deliverable}</span>
                        </div>
                      ))}
                    </div>

                    <div className="gd-offering-milestone">
                      <span className="gd-milestone-dot" />
                      {item.milestone}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .gd-capabilities {
          position: relative;
          overflow: hidden;
          padding: clamp(3.5rem, 5.5vw, 5rem) 1.5rem;
          background: #f8fafc;
          color: #001238;
          font-family: var(--font-sans, 'Inter', sans-serif);
        }

        .gd-container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
        }

        .gd-heading {
          max-width: 780px;
          margin: 0 auto clamp(2rem, 3.5vw, 3.25rem);
          text-align: center;
        }

        .gd-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 8px 14px;
          border: 1px solid #dcebdd;
          border-radius: 9999px;
          background: #f0f8ee;
          color: #3e8f2a;
          font-size: 0.8rem;
          font-weight: 800;
          letter-spacing: 0.06em;
        }

        .gd-eyebrow-icon {
          display: flex;
          align-items: center;
        }

        .gd-heading h2 {
          margin: 19px 0 13px;
          color: #001238;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -0.025em;
        }

        .gd-heading > p {
          max-width: 780px;
          margin: 0 auto;
          color: var(--text-secondary, #64748b);
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
        }

        .gd-layout {
          display: grid;
          grid-template-columns: 0.96fr 1.04fr;
          align-items: stretch;
          gap: 36px;
        }

        /* FEATURED LEFT PANEL */

        .gd-featured {
          position: relative;
          display: flex;
          flex-direction: column;
          min-width: 0;
          min-height: 680px;
          overflow: hidden;
          border: 1px solid #e0e9e5;
          border-radius: 19px;
          background: #ffffff;
          box-shadow: 0 14px 40px rgba(0, 18, 56, 0.045);
        }

        .gd-featured-top-line {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg, #67c84a, #00d2d4);
        }

        .gd-featured-content {
          position: relative;
          z-index: 2;
          padding: 35px 35px 0;
        }

        .gd-featured-label {
          display: flex;
          align-items: center;
          gap: 11px;
          color: #3e8f2a;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .gd-featured-number {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 9px;
          background: #eff8ec;
          color: #3e8f2a;
          font-size: 12px;
          letter-spacing: 0;
        }

        .gd-featured-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 49px;
          height: 49px;
          margin-top: 30px;
          border: 1px solid #dcebdd;
          border-radius: 13px;
          background: #f3f9f1;
          color: #3e8f2a;
        }

        .gd-featured h3 {
          margin: 18px 0 12px;
          color: #001238;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(23px, 2.5vw, 29px);
          font-weight: 750;
          line-height: 1.3;
          letter-spacing: -0.7px;
        }

        .gd-featured-description {
          max-width: 440px;
          margin: 0;
          color: #64748b;
          font-size: 13px;
          line-height: 1.85;
        }

        .gd-milestone {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-top: 22px;
          color: #3e8f2a;
          font-size: 11px;
          font-weight: 700;
          line-height: 1.6;
        }

        .gd-milestone-dot {
          flex: 0 0 7px;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #67c84a;
          box-shadow: 0 0 0 4px rgba(103, 200, 74, 0.12);
        }

        .gd-featured-graphic {
          display: flex;
          flex: 1;
          align-items: center;
          justify-content: center;
          width: 100%;
          min-height: 280px;
          margin-top: auto;
          padding: 18px 12px 14px;
        }

        .gd-studio-graphic {
          width: 100%;
          max-width: 510px;
          margin: 0 auto;
        }

        .gd-studio-graphic svg {
          display: block;
          width: 100%;
          height: auto;
          overflow: visible;
        }

        /* RIGHT EDITORIAL COLUMN */

        .gd-right-column {
          display: flex;
          flex-direction: column;
          min-width: 0;
          padding: 7px 0;
        }

        .gd-right-heading {
          display: flex;
          align-items: center;
          gap: 18px;
          margin: 0 0 10px;
          color: #3e8f2a;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.6px;
        }

        .gd-right-heading-line {
          flex: 1;
          height: 1px;
          background: #dce8e2;
        }

        .gd-right-offerings {
          display: flex;
          flex-direction: column;
        }

        .gd-offering {
          display: grid;
          grid-template-columns: 43px minmax(0, 1fr);
          gap: 17px;
          padding: 25px 0;
          border-bottom: 1px solid #e1e9e6;
        }

        .gd-offering:last-child {
          border-bottom: 0;
        }

        .gd-offering-number {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border: 1px solid #dcebdd;
          border-radius: 10px;
          background: #f0f8ee;
          color: #3e8f2a;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 12px;
          font-weight: 800;
        }

        .gd-offering-content h3 {
          margin: 2px 0 9px;
          color: #001238;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 18px;
          font-weight: 750;
          line-height: 1.4;
          letter-spacing: -0.3px;
        }

        .gd-offering-content > p {
          margin: 0;
          color: #64748b;
          font-size: 12px;
          line-height: 1.75;
        }

        .gd-deliverables {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 9px 13px;
          margin-top: 16px;
        }

        .gd-deliverable {
          display: flex;
          align-items: flex-start;
          gap: 7px;
          color: #40516a;
          font-size: 10.5px;
          line-height: 1.55;
        }

        .gd-deliverable svg {
          flex: 0 0 14px;
          margin-top: 1px;
          color: #67a947;
        }

        .gd-offering-milestone {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-top: 14px;
          color: #3e8f2a;
          font-size: 10px;
          font-weight: 700;
          line-height: 1.5;
        }

        /* SVG ANIMATIONS */

        .gd-dash {
          stroke-dasharray: 5 6;
          animation: gd-dash-flow 8s linear infinite;
        }

        .gd-float-a {
          transform-origin: center;
          animation: gd-float 5s ease-in-out infinite;
        }

        .gd-float-b {
          transform-origin: center;
          animation: gd-float 6s ease-in-out infinite;
          animation-delay: -2s;
        }

        .gd-pulse {
          animation: gd-pulse 2.5s ease-in-out infinite;
        }

        .gd-pulse.delay-1 {
          animation-delay: 0.5s;
        }

        .gd-pulse.delay-2 {
          animation-delay: 1s;
        }

        .gd-pulse.delay-3 {
          animation-delay: 1.5s;
        }

        @keyframes gd-dash-flow {
          to {
            stroke-dashoffset: -44;
          }
        }

        @keyframes gd-float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-7px);
          }
        }

        @keyframes gd-pulse {
          0%, 100% {
            opacity: 0.45;
            transform: scale(0.85);
          }
          50% {
            opacity: 1;
            transform: scale(1.25);
          }
        }

        /* RESPONSIVE */

        @media (max-width: 950px) {
          .gd-layout {
            grid-template-columns: 1fr 1fr;
            gap: 24px;
          }

          .gd-featured {
            min-height: 650px;
          }

          .gd-featured-content {
            padding-right: 25px;
            padding-left: 25px;
          }

          .gd-offering {
            grid-template-columns: 35px minmax(0, 1fr);
            gap: 12px;
          }

          .gd-deliverables {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 700px) {
          .gd-capabilities {
            padding: 70px 18px;
          }

          .gd-heading {
            margin-bottom: 36px;
          }

          .gd-layout {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .gd-featured {
            min-height: 0;
          }

          .gd-featured-content {
            padding: 27px 25px 0;
          }

          .gd-featured-graphic {
            min-height: 0;
            padding: 15px 12px 20px;
          }

          .gd-studio-graphic {
            max-width: 480px;
          }

          .gd-right-column {
            padding: 0;
          }

          .gd-offering {
            padding: 22px 0;
          }

          .gd-deliverables {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 480px) {
          .gd-capabilities {
            padding: 55px 15px;
          }

          .gd-heading h2 {
            font-size: 29px;
          }

          .gd-heading > p {
            font-size: 13px;
          }

          .gd-featured-content {
            padding: 24px 20px 0;
          }

          .gd-featured h3 {
            font-size: 23px;
          }

          .gd-offering {
            grid-template-columns: 32px minmax(0, 1fr);
            gap: 11px;
          }

          .gd-offering-number {
            width: 31px;
            height: 31px;
            font-size: 11px;
          }

          .gd-offering-content h3 {
            font-size: 16px;
          }

          .gd-deliverables {
            grid-template-columns: 1fr;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .gd-dash,
          .gd-float-a,
          .gd-float-b,
          .gd-pulse {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
};
