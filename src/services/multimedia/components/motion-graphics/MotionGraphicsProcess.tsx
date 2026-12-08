
import React from 'react';
import {
  Workflow,
  CheckCircle2,
  ArrowUpRight,
  Clapperboard,
  Palette,
  Play,
  SlidersHorizontal,
  Film,
} from 'lucide-react';

export const MotionGraphicsProcess: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Brief',
      description:
        'Define the communication objective, target audience, delivery platforms, and brand guidelines.',
      label: 'Project definition',
      icon: Clapperboard,
    },
    {
      step: '02',
      title: 'Concept',
      description:
        'Establish the visual style, motion storyboard, color palette, and kinetic pacing direction.',
      label: 'Creative direction',
      icon: Palette,
    },
    {
      step: '03',
      title: 'Animate',
      description:
        'Develop fluid motion sequences, keyframe curves, visual effects, and synchronized sound design.',
      label: 'Motion production',
      icon: Play,
    },
    {
      step: '04',
      title: 'Refine',
      description:
        'Review timing, transitions, text readability, visual effects, and client feedback rounds.',
      label: 'Quality review',
      icon: SlidersHorizontal,
    },
    {
      step: '05',
      title: 'Deliver',
      description:
        'Export approved motion content according to required specifications in MP4, WebM, ProRes, or Lottie JSON.',
      label: 'Final delivery',
      icon: Film,
    },
  ];

  return (
    <section className="mg-process">
      <style>{`
        .mg-process {
          --mg-navy: #001238;
          --mg-deep: #000c22;
          --mg-green: #67C84A;
          --mg-cyan: #00D2D4;
          position: relative;
          width: 100%;
          overflow: hidden;
          padding: clamp(3.5rem, 5.5vw, 5rem) clamp(1rem, 3vw, 1.5rem);
          background: #fff;
          font-family: var(--font-sans, Inter, sans-serif);
        }

        .mg-process *,
        .mg-process *::before,
        .mg-process *::after {
          box-sizing: border-box;
        }

        .mg-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
        }

        /* HEADER */

        .mg-header {
          max-width: 840px;
          margin-bottom: 2.8rem;
        }

        .mg-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.35rem 0.85rem;
          border: 1px solid rgba(62, 143, 42, 0.18);
          border-radius: 9999px;
          background: rgba(103, 200, 74, 0.09);
          margin-bottom: 1rem;
          color: #3e8f2a;
          font-size: 0.8rem;
          line-height: 1.2;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .mg-header h2 {
          margin: 0 0 .85rem;
          color: var(--mg-navy);
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -.025em;
        }

        .mg-header p {
          max-width: 780px;
          margin: 0;
          color: #475569;
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
        }

        /* MAIN LAYOUT */

        .mg-workspace {
          display: grid;
          grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr);
          gap: clamp(2rem, 4vw, 4.5rem);
          align-items: stretch;
        }

        /* LEFT VISUAL PANEL */

        .mg-visual {
          position: relative;
          display: flex;
          min-height: 620px;
          flex-direction: column;
          justify-content: space-between;
          padding: clamp(1.5rem, 2.7vw, 2.4rem);
          overflow: hidden;
          isolation: isolate;
          border-radius: 22px;
          background:
            radial-gradient(ellipse at 80% 25%, rgba(0,210,212,.18), transparent 38%),
            radial-gradient(ellipse at 10% 90%, rgba(103,200,74,.15), transparent 38%),
            linear-gradient(145deg, #00263c 0%, #00152c 55%, #00091c 100%);
          box-shadow: 0 20px 55px rgba(0,18,56,.13);
        }

        .mg-visual::before {
          position: absolute;
          z-index: -1;
          inset: 0;
          content: "";
          opacity: .17;
          background-image:
            linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px);
          background-size: 34px 34px;
          mask-image: linear-gradient(145deg, black, transparent 90%);
        }

        .mg-visual-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .mg-visual-brand {
          color: rgba(255,255,255,.7);
          font-size: .67rem;
          font-weight: 800;
          letter-spacing: .13em;
          text-transform: uppercase;
        }

        .mg-visual-status {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #b4f4a1;
          font-size: .68rem;
          font-weight: 700;
        }

        .mg-status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--mg-green);
          box-shadow: 0 0 12px var(--mg-green);
          animation: mgPulse 1.8s ease-in-out infinite;
        }

        .mg-visual-copy {
          position: relative;
          z-index: 2;
          margin-top: 2.5rem;
        }

        .mg-visual-copy span {
          display: block;
          margin-bottom: .8rem;
          color: rgba(255,255,255,.48);
          font-size: .7rem;
          font-weight: 800;
          letter-spacing: .14em;
          text-transform: uppercase;
        }

        .mg-visual-copy h3 {
          margin: 0;
          color: #fff;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(2.4rem, 4vw, 3.8rem);
          font-weight: 800;
          
        }

        .mg-visual-copy h3 em {
          color: var(--mg-green);
          font-style: normal;
        }

        /* KEYFRAME GRAPHIC */

        .mg-animation {
          position: relative;
          display: grid;
          flex: 1;
          min-height: 260px;
          place-items: center;
          margin: 1rem -1rem;
          overflow: hidden;
        }

        .mg-animation svg {
          width: 100%;
          max-width: 480px;
          height: auto;
          overflow: visible;
        }

        .mg-frame {
          animation: mgFrameFloat 5s ease-in-out infinite;
          transform-origin: 240px 135px;
        }

        .mg-frame-back {
          animation: mgFrameBack 5s ease-in-out infinite;
          transform-origin: 240px 135px;
        }

        .mg-frame-line {
          stroke-dasharray: 7 8;
          animation: mgFrameDash 7s linear infinite;
        }

        .mg-frame-node {
          animation: mgNodePulse 2.4s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .mg-frame-node:nth-of-type(2) {
          animation-delay: -.8s;
        }

        .mg-frame-node:nth-of-type(3) {
          animation-delay: -1.4s;
        }

        .mg-visual-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding-top: 1.15rem;
          border-top: 1px solid rgba(255,255,255,.16);
        }

        .mg-visual-footer span {
          color: rgba(255,255,255,.6);
          font-size: .63rem;
          font-weight: 700;
          letter-spacing: .09em;
          text-transform: uppercase;
        }

        .mg-visual-footer strong {
          color: #b4f4a1;
          font-size: .65rem;
          font-weight: 800;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        /* RIGHT WORKFLOW */

        .mg-flow {
          position: relative;
          min-width: 0;
          padding: .25rem 0;
        }

        .mg-flow-line {
          position: absolute;
          top: 30px;
          bottom: 30px;
          left: 23px;
          width: 2px;
          overflow: hidden;
          background: #e2e9ee;
        }

        .mg-flow-line::after {
          position: absolute;
          top: -35%;
          left: 0;
          width: 100%;
          height: 35%;
          content: "";
          background: linear-gradient(
            180deg,
            transparent,
            var(--mg-green),
            var(--mg-cyan),
            transparent
          );
          animation: mgLineTravel 4.5s ease-in-out infinite;
        }

        .mg-step {
          position: relative;
          display: grid;
          grid-template-columns: 48px minmax(0, 1fr);
          gap: 17px;
          padding: 0 0 1.65rem;
        }

        .mg-step:last-child {
          padding-bottom: 0;
        }

        .mg-step-marker {
          position: relative;
          z-index: 2;
          display: grid;
          width: 48px;
          height: 48px;
          place-items: center;
          border: 1px solid #dce8df;
          border-radius: 50%;
          background: #fff;
          color: #32832c;
          box-shadow: 0 0 0 5px #fff;
          transition:
            background .25s ease,
            color .25s ease,
            border-color .25s ease;
        }

        .mg-step:hover .mg-step-marker {
          border-color: var(--mg-green);
          background: #328b31;
          color: #fff;
        }

        .mg-step-content {
          min-width: 0;
          padding: .1rem 0 1.35rem;
          border-bottom: 1px solid #e5ebf0;
        }

        .mg-step:last-child .mg-step-content {
          border-bottom: 0;
        }

        .mg-step-meta {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 9px;
          margin-bottom: .45rem;
        }

        .mg-step-number {
          color: #32832c;
          font-size: .68rem;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .mg-step-label {
          padding: 4px 8px;
          border-radius: 4px;
          background: #f0f8ed;
          color: #32832c;
          font-size: .65rem;
          font-weight: 700;
        }

        .mg-step-content h3 {
          margin: 0 0 .45rem;
          color: var(--mg-navy);
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(1.25rem, 1.8vw, 1.5rem);
          font-weight: 800;
          line-height: 1.3;
          letter-spacing: -.02em;
        }

        .mg-step-content p {
          max-width: 660px;
          margin: 0;
          color: #526174;
          font-size: .91rem;
          line-height: 1.65;
        }

        /* FINAL DELIVERY STRIP */

        .mg-delivery {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          padding: 1.15rem 1.35rem;
          margin-top: 2.2rem;
          border: 1px solid #dce8df;
          border-radius: 12px;
          background: linear-gradient(110deg, #f4faf1, #f6fbfc);
        }

        .mg-delivery-copy {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #334155;
          font-size: .85rem;
          font-weight: 600;
          line-height: 1.5;
        }

        .mg-delivery-icon {
          display: grid;
          width: 38px;
          height: 38px;
          flex: 0 0 auto;
          place-items: center;
          border-radius: 10px;
          background: #e7f5e2;
          color: #32832c;
        }

        .mg-delivery-formats {
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-end;
          gap: 6px;
        }

        .mg-delivery-formats span {
          padding: 6px 9px;
          border: 1px solid #dbe6df;
          border-radius: 5px;
          background: #fff;
          color: #475569;
          font-size: .68rem;
          font-weight: 800;
        }

        /* ANIMATIONS */

        @keyframes mgPulse {
          50% { opacity: .35; }
        }

        @keyframes mgFrameFloat {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-7px) rotate(2deg); }
        }

        @keyframes mgFrameBack {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(7px) rotate(-2deg); }
        }

        @keyframes mgFrameDash {
          to { stroke-dashoffset: -120; }
        }

        @keyframes mgNodePulse {
          0%, 100% { opacity: .45; transform: scale(.8); }
          50% { opacity: 1; transform: scale(1.25); }
        }

        @keyframes mgLineTravel {
          0% { transform: translateY(0); }
          100% { transform: translateY(380%); }
        }

        /* TABLET */

        @media (max-width: 1050px) {
          .mg-workspace {
            grid-template-columns: minmax(260px, .8fr) minmax(0, 1.2fr);
            gap: 2rem;
          }

          .mg-visual {
            min-height: 650px;
            padding: 1.5rem;
          }

          .mg-step {
            gap: 13px;
            padding-bottom: 1.35rem;
          }

          .mg-step-content p {
            font-size: .86rem;
          }
        }

        /* MOBILE */

        @media (max-width: 760px) {
          .mg-header {
            margin-bottom: 2rem;
          }

          .mg-workspace {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .mg-visual {
            min-height: 470px;
          }

          .mg-visual-copy {
            margin-top: 2rem;
          }

          .mg-visual-copy h3 {
            font-size: clamp(3rem, 10vw, 4rem);
          }

          .mg-animation {
            min-height: 210px;
          }

          .mg-flow {
            padding-top: .2rem;
          }

          .mg-delivery {
            align-items: flex-start;
            flex-direction: column;
            gap: 1rem;
          }

          .mg-delivery-formats {
            justify-content: flex-start;
          }
        }

        @media (max-width: 420px) {
          .mg-process {
            padding-right: .9rem;
            padding-left: .9rem;
          }

          .mg-visual {
            min-height: 420px;
            padding: 1.2rem;
            border-radius: 17px;
          }

          .mg-visual-copy h3 {
            font-size: 2.8rem;
          }

          .mg-visual-footer span,
          .mg-visual-footer strong {
            font-size: .54rem;
          }

          .mg-step {
            grid-template-columns: 40px minmax(0, 1fr);
            gap: 12px;
          }

          .mg-step-marker {
            width: 40px;
            height: 40px;
          }

          .mg-flow-line {
            left: 19px;
          }

          .mg-step-content h3 {
            font-size: 1.2rem;
          }

          .mg-step-content p {
            font-size: .85rem;
          }

          .mg-step-content {
            padding-bottom: 1.15rem;
          }

          .mg-delivery {
            padding: 1rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .mg-process *,
          .mg-process *::before,
          .mg-process *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div className="mg-container">

        {/* SECTION HEADER */}
        <header className="mg-header">
          <div className="mg-eyebrow">
            <Workflow size={14} />
            <span>PRODUCTION METHODOLOGY</span>
          </div>

          <h2>Five-stage governed creative delivery</h2>

          <p>
            Every engagement follows verified production checkpoints,
            ensuring creative quality, brand consistency, and predictable
            timelines.
          </p>
        </header>

        {/* WORKFLOW AND VISUAL */}
        <div className="mg-workspace">

          {/* LEFT: ANIMATED MOTION VISUAL */}
          <aside className="mg-visual">
            <div className="mg-visual-top">
              <span className="mg-visual-brand">
                HexaLearn / Production
              </span>

              <span className="mg-visual-status">
                <span className="mg-status-dot" />
                Creative workflow
              </span>
            </div>

            <div className="mg-visual-copy">
              <span>From first frame to final export</span>
              <h3>
                PLAN
                <br />
                CREATE
                <br />
                <em>MOVE</em>
              </h3>
            </div>

            <div className="mg-animation">
              <svg
                viewBox="0 0 480 270"
                fill="none"
                role="img"
                aria-label="Animated motion production graphic showing layered frames, keyframes and movement paths"
              >
                <defs>
                  <linearGradient id="mgFrameGradient" x1="80" y1="40" x2="400" y2="230">
                    <stop offset="0%" stopColor="#67C84A" />
                    <stop offset="100%" stopColor="#00D2D4" />
                  </linearGradient>

                  <radialGradient id="mgFrameGlow">
                    <stop offset="0%" stopColor="#00D2D4" stopOpacity=".3" />
                    <stop offset="100%" stopColor="#00D2D4" stopOpacity="0" />
                  </radialGradient>

                  <filter id="mgShadow">
                    <feGaussianBlur stdDeviation="10" />
                  </filter>
                </defs>

                <circle
                  cx="240"
                  cy="135"
                  r="120"
                  fill="url(#mgFrameGlow)"
                />

                {/* Guide paths */}
                <path
                  d="M24 135 H456 M240 12 V258"
                  stroke="#B4F4A1"
                  strokeOpacity=".15"
                  strokeDasharray="3 8"
                />

                {/* Back frame */}
                <g className="mg-frame-back">
                  <rect
                    x="115"
                    y="55"
                    width="210"
                    height="132"
                    rx="10"
                    transform="rotate(-10 220 121)"
                    fill="#062D43"
                    fillOpacity=".8"
                    stroke="#00D2D4"
                    strokeOpacity=".65"
                    strokeWidth="1.5"
                  />

                  <path
                    d="M160 90 L220 65 L285 102"
                    stroke="#00D2D4"
                    strokeOpacity=".65"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </g>

                {/* Main frame: Motion Design Viewport */}
                <g className="mg-frame">
                  <rect
                    x="112"
                    y="65"
                    width="210"
                    height="132"
                    rx="10"
                    fill="#092D43"
                    stroke="url(#mgFrameGradient)"
                    strokeWidth="1.8"
                  />

                  <rect
                    x="124"
                    y="77"
                    width="186"
                    height="108"
                    rx="5"
                    fill="#00182F"
                    stroke="#fff"
                    strokeOpacity=".12"
                  />

                  {/* Viewport Header Controls & Timecode */}
                  <circle cx="134" cy="87" r="3" fill="#67C84A" />
                  <circle cx="143" cy="87" r="3" fill="#FBBF24" />
                  <circle cx="152" cy="87" r="3" fill="#00D2D4" />
                  <text x="246" y="89" fill="#00D2D4" fontSize="8" fontWeight="800" fontFamily="monospace">00:02:14:18</text>

                  {/* Motion Easing Graph with Tangent Bezier Handles */}
                  <path
                    d="M136 148 C 160 148, 175 104, 217 104 C 255 104, 270 148, 298 148"
                    fill="none"
                    stroke="url(#mgFrameGradient)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />

                  {/* Tangent Handle Guide Lines */}
                  <line x1="160" y1="148" x2="195" y2="104" stroke="#00D2D4" strokeWidth="1.2" strokeDasharray="2 3" opacity="0.75" />
                  <line x1="240" y1="104" x2="270" y2="148" stroke="#67C84A" strokeWidth="1.2" strokeDasharray="2 3" opacity="0.75" />

                  {/* Tangent Knobs */}
                  <circle cx="195" cy="104" r="3" fill="#00D2D4" />
                  <circle cx="240" cy="104" r="3" fill="#67C84A" />

                  {/* Keyframe Diamonds */}
                  <polygon points="217,99 222,104 217,109 212,104" fill="#ffffff" stroke="#67C84A" strokeWidth="1.5" />
                  <polygon points="136,144 140,148 136,152 132,148" fill="#00D2D4" />
                  <polygon points="298,144 302,148 298,152 294,148" fill="#67C84A" />

                  {/* Scrubber Playhead */}
                  <line x1="217" y1="92" x2="217" y2="178" stroke="#FF5E7E" strokeWidth="1.4" />
                  <polygon points="213,92 221,92 217,97" fill="#FF5E7E" />

                  {/* Layer Sequencer Tracks */}
                  <rect x="132" y="162" width="60" height="6" rx="3" fill="#67C84A" opacity="0.85" />
                  <rect x="198" y="162" width="85" height="6" rx="3" fill="#00D2D4" opacity="0.85" />
                  <rect x="144" y="171" width="105" height="5" rx="2.5" fill="url(#mgFrameGradient)" opacity="0.7" />

                  {/* Frame corners */}
                  <path
                    d="M112 88 V65 H135 M299 65 H322 V88 M112 174 V197 H135 M299 197 H322 V174"
                    stroke="#B4F4A1"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </g>

                {/* Motion path */}
                <path
                  className="mg-frame-line"
                  d="M42 210 C100 160 105 236 180 216 S310 190 435 224"
                  stroke="url(#mgFrameGradient)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Keyframe nodes */}
                <g className="mg-frame-node">
                  <polygon points="42,204 48,210 42,216 36,210" fill="#67C84A" />
                  <circle cx="42" cy="210" r="12" stroke="#67C84A" strokeOpacity=".4" />
                </g>

                <g className="mg-frame-node">
                  <polygon points="180,210 186,216 180,222 174,216" fill="#00D2D4" />
                  <circle cx="180" cy="216" r="12" stroke="#00D2D4" strokeOpacity=".4" />
                </g>

                <g className="mg-frame-node">
                  <polygon points="435,218 441,224 435,230 429,224" fill="#67C84A" />
                  <circle cx="435" cy="224" r="12" stroke="#67C84A" strokeOpacity=".4" />
                </g>

                {/* Timeline ticks */}
                <path
                  d="M65 247 V255 M105 247 V252 M145 247 V255 M185 247 V252 M225 247 V255 M265 247 V252 M305 247 V255 M345 247 V252 M385 247 V255 M425 247 V252"
                  stroke="#B4F4A1"
                  strokeOpacity=".6"
                />
              </svg>
            </div>

            <div className="mg-visual-footer">
              <span>Storyboard/Keyframes/Export</span>
              <strong>One connected process</strong>
            </div>
          </aside>

          {/* RIGHT: FIVE PRODUCTION STAGES */}
          <div className="mg-flow">
            <div className="mg-flow-line" />

            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article className="mg-step" key={step.step}>
                  <div className="mg-step-marker">
                    <Icon size={19} strokeWidth={1.8} />
                  </div>

                  <div className="mg-step-content">
                    <div className="mg-step-meta">
                      <span className="mg-step-number">
                        {step.step}/STAGE
                      </span>

                      <span className="mg-step-label">
                        {step.label}
                      </span>
                    </div>

                    <h3>{step.title}</h3>

                    <p>{step.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* DELIVERY FORMATS */}
        <div className="mg-delivery">
          <div className="mg-delivery-copy">
            <div className="mg-delivery-icon">
              <CheckCircle2 size={19} />
            </div>

            <span>
              Final exports prepared for your required delivery platform.
            </span>
          </div>

          <div className="mg-delivery-formats">
            <span>MP4</span>
            <span>WebM</span>
            <span>ProRes</span>
            <span>Lottie JSON</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default MotionGraphicsProcess;
