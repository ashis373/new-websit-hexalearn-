import React from 'react';
import {
  ShieldCheck,
  Search,
  ScanSearch,
  ListOrdered,
  FlaskConical,
  Workflow,
  TrendingUp,
  RotateCw
} from 'lucide-react';

export const CroProcess: React.FC = () => {
  const steps = [
    { num: '01', title: 'Analyze', icon: Search },
    { num: '02', title: 'Diagnose', icon: ScanSearch },
    { num: '03', title: 'Prioritize', icon: ListOrdered },
    { num: '04', title: 'Experiment', icon: FlaskConical },
    { num: '05', title: 'Optimize', icon: TrendingUp }
  ];

  return (
    <section
      style={{
        backgroundColor: '#000c22',
        color: '#ffffff',
        padding: 'clamp(3.5rem, 6vw, 5.5rem) 0',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <style>{`
        .cro-cycle-stage {
          position: relative;
          width: min(100%, 760px);
          aspect-ratio: 1.65 / 1;
          margin: 0 auto;
        }

        .cro-cycle-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        .cro-cycle-node {
          position: absolute;
          width: 120px;
          height: 120px;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 8px;
          gap: 6px;
          background: linear-gradient(145deg, #102747, #07162d);
          border: 1px solid rgba(103,200,74,.42);
          box-shadow: 0 0 28px rgba(103,200,74,.08);
          transform: translate(-50%, -50%);
          transition: all .3s ease;
          z-index: 2;
        }

        .cro-cycle-node:hover {
          transform: translate(-50%, -50%) scale(1.08);
          border-color: #67C84A;
          box-shadow: 0 0 35px rgba(103,200,74,.22);
        }

        .cro-cycle-node svg {
          color: #67C84A;
        }

        .cro-cycle-node strong {
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: 12.5px;
          font-weight: 700;
          color: #fff;
          text-align: center;
          max-width: 96px;
        }

        .cro-cycle-node small {
          position: absolute;
          top: -16px;
          right: -10px;
          width: 27px;
          height: 27px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #67C84A;
          color: #001238;
          font-size: 9px;
          font-weight: 800;
          border: 3px solid #000c22;
          box-shadow: 0 0 10px rgba(103, 200, 74, 0.4);
          z-index: 3;
        }

        .cro-cycle-node.n1 { left: 50%; top: 10.9%; }
        .cro-cycle-node.n2 { left: 72.5%; top: 38%; }
        .cro-cycle-node.n3 { left: 63.9%; top: 81.6%; }
        .cro-cycle-node.n4 { left: 36.1%; top: 81.6%; }
        .cro-cycle-node.n5 { left: 27.5%; top: 38%; }

        .cro-cycle-path {
          stroke-dasharray: 8 10;
          animation: croCycleFlow 2.5s linear infinite;
        }

        .cro-cycle-path-reverse {
          stroke-dasharray: 5 9;
          animation: croCycleFlowReverse 3s linear infinite;
        }

        .cro-cycle-pulse {
          animation: croCyclePulse 2s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .cro-cycle-pulse.delay1 { animation-delay: .5s; }
        .cro-cycle-pulse.delay2 { animation-delay: 1s; }
        .cro-cycle-pulse.delay3 { animation-delay: 1.5s; }

        .cro-cycle-core {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 205px;
          height: 205px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(103,200,74,.13), rgba(0,12,34,.05) 70%);
          border: 1px dashed rgba(103,200,74,.3);
          z-index: 1;
        }

        .cro-cycle-core::before,
        .cro-cycle-core::after {
          content: '';
          position: absolute;
          inset: 13px;
          border-radius: 50%;
          border: 1px solid rgba(56,189,248,.15);
          animation: croCycleRotate 18s linear infinite;
        }

        .cro-cycle-core::after {
          inset: 25px;
          border-color: rgba(103,200,74,.2);
          animation-direction: reverse;
          animation-duration: 24s;
        }

        .cro-cycle-core svg {
          color: #67C84A;
          margin-bottom: 8px;
        }

        .cro-cycle-core strong {
          color: #fff;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: 14px;
          letter-spacing: .04em;
        }

        .cro-cycle-core span {
          color: #94a3b8;
          font-size: 8.5px;
          letter-spacing: .08em;
          margin-top: 4px;
        }

        .cro-cycle-signal {
          position: absolute;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #67C84A;
          box-shadow: 0 0 14px #67C84A;
          animation: croCyclePulse 1.8s ease-in-out infinite;
        }

        .cro-cycle-signal.s1 { left: 31%; top: 20%; }
        .cro-cycle-signal.s2 { right: 28%; top: 20%; }
        .cro-cycle-signal.s3 { right: 18%; bottom: 28%; }
        .cro-cycle-signal.s4 { left: 18%; bottom: 28%; }

        @keyframes croCycleFlow {
          to { stroke-dashoffset: -72; }
        }

        @keyframes croCycleFlowReverse {
          to { stroke-dashoffset: 70; }
        }

        @keyframes croCyclePulse {
          0%, 100% { opacity: .4; transform: scale(.8); }
          50% { opacity: 1; transform: scale(1.35); }
        }

        @keyframes croCycleRotate {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 650px) {
          .cro-cycle-stage {
            width: min(100%, 430px);
            aspect-ratio: 1 / 1.3;
          }

          .cro-cycle-node {
            width: 88px;
            height: 88px;
            gap: 5px;
          }

          .cro-cycle-node svg {
            width: 23px;
            height: 23px;
          }

          .cro-cycle-node strong {
            font-size: 11px;
          }

          .cro-cycle-node.n1 { left: 50%; top: 9%; }
          .cro-cycle-node.n2 { left: 84%; top: 33%; }
          .cro-cycle-node.n3 { left: 70%; top: 83%; }
          .cro-cycle-node.n4 { left: 30%; top: 83%; }
          .cro-cycle-node.n5 { left: 16%; top: 33%; }

          .cro-cycle-core {
            width: 140px;
            height: 140px;
            top: 47%;
          }

          .cro-cycle-core strong {
            font-size: 12px;
          }

          .cro-cycle-core span {
            font-size: 8px;
          }

          .cro-cycle-core svg {
            width: 25px;
            height: 25px;
          }
        }

        @media (max-width: 380px) {
          .cro-cycle-node {
            width: 78px;
            height: 78px;
          }

          .cro-cycle-node strong {
            font-size: 10px;
          }

          .cro-cycle-core {
            width: 120px;
            height: 120px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cro-cycle-stage *,
          .cro-cycle-stage *::before,
          .cro-cycle-stage *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          width: '650px',
          height: '650px',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(103,200,74,.09) 0%, transparent 70%)',
          pointerEvents: 'none'
        }}
      />

      <div
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          position: 'relative',
          zIndex: 2,
          boxSizing: 'border-box'
        }}
      >
        {/* Minimal heading */}
        <div
          style={{
            textAlign: 'center',
            margin: '0 auto clamp(2rem, 4vw, 3rem)'
          }}
        >
          <div className="badge-pill dark" style={{ marginBottom: '1.25rem' }}>
            <ShieldCheck size={14} color="var(--brand-accent, #49A429)" />
            <span>EXECUTION METHODOLOGY</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.18,
              letterSpacing: '-.025em',
              color: '#ffffff',
              margin: 0,
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            Test, learn, and improve with confidence
          </h2>
        </div>

        {/* Circular process graphic */}
        <div className="cro-cycle-stage">
          <svg
            className="cro-cycle-svg"
            viewBox="0 0 760 460"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Outer true circular orbit */}
            <circle
              cx="380"
              cy="230"
              r="180"
              stroke="#67C84A"
              strokeOpacity=".15"
              strokeWidth="1.2"
              strokeDasharray="3 9"
            />

            {/* Connecting process circular arcs */}
            <path
              d="M380 50 A 180 180 0 0 1 551 174"
              stroke="#67C84A"
              strokeWidth="2"
              strokeOpacity=".65"
              className="cro-cycle-path"
            />

            <path
              d="M551 174 A 180 180 0 0 1 486 376"
              stroke="#38BDF8"
              strokeWidth="2"
              strokeOpacity=".65"
              className="cro-cycle-path"
            />

            <path
              d="M486 376 A 180 180 0 0 1 274 376"
              stroke="#67C84A"
              strokeWidth="2"
              strokeOpacity=".65"
              className="cro-cycle-path"
            />

            <path
              d="M274 376 A 180 180 0 0 1 209 174"
              stroke="#38BDF8"
              strokeWidth="2"
              strokeOpacity=".65"
              className="cro-cycle-path"
            />

            <path
              d="M209 174 A 180 180 0 0 1 380 50"
              stroke="#67C84A"
              strokeWidth="2"
              strokeOpacity=".65"
              className="cro-cycle-path"
            />

            {/* Direction indicators */}
            <path
              d="M542 162 L551 174 L538 182"
              stroke="#67C84A"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path
              d="M495 363 L486 376 L500 379"
              stroke="#38BDF8"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path
              d="M288 379 L274 376 L280 363"
              stroke="#67C84A"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path
              d="M222 182 L209 174 L218 162"
              stroke="#38BDF8"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path
              d="M366 52 L380 50 L372 63"
              stroke="#67C84A"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Inner connection network */}
            <path
              d="M380 80 V150"
              stroke="#67C84A"
              strokeOpacity=".3"
              strokeDasharray="4 7"
              className="cro-cycle-path-reverse"
            />
            <path
              d="M515 188 L450 210"
              stroke="#38BDF8"
              strokeOpacity=".3"
              strokeDasharray="4 7"
              className="cro-cycle-path-reverse"
            />
            <path
              d="M460 340 L425 290"
              stroke="#67C84A"
              strokeOpacity=".3"
              strokeDasharray="4 7"
              className="cro-cycle-path-reverse"
            />
            <path
              d="M300 340 L335 290"
              stroke="#38BDF8"
              strokeOpacity=".3"
              strokeDasharray="4 7"
              className="cro-cycle-path-reverse"
            />
            <path
              d="M245 188 L310 210"
              stroke="#67C84A"
              strokeOpacity=".3"
              strokeDasharray="4 7"
              className="cro-cycle-path-reverse"
            />

            {/* Moving signal nodes */}
            <circle cx="488" cy="98" r="4" fill="#67C84A" className="cro-cycle-pulse" />
            <circle cx="538" cy="290" r="4" fill="#38BDF8" className="cro-cycle-pulse delay1" />
            <circle cx="380" cy="410" r="4" fill="#67C84A" className="cro-cycle-pulse delay2" />
            <circle cx="222" cy="290" r="4" fill="#38BDF8" className="cro-cycle-pulse delay3" />
            <circle cx="272" cy="98" r="4" fill="#67C84A" className="cro-cycle-pulse delay1" />
            <circle cx="145" cy="270" r="4" fill="#38BDF8" className="cro-cycle-pulse delay3" />
          </svg>

          {/* Central engine */}
          <div className="cro-cycle-core">
            <RotateCw size={30} strokeWidth={1.5} />
            <strong>CRO engine</strong>
            <span>Continuous growth</span>
          </div>

          {/* Process nodes */}
          {steps.map((step, index) => {
            const Icon = step.icon;
            const positions = ['n1', 'n2', 'n3', 'n4', 'n5'];

            return (
              <div
                key={step.num}
                className={`cro-cycle-node ${positions[index]}`}
              >
                <small>{step.num}</small>
                <Icon size={28} strokeWidth={1.7} />
                <strong>{step.title}</strong>
              </div>
            );
          })}

          {/* Floating signal details */}
          <span className="cro-cycle-signal s1" />
          <span className="cro-cycle-signal s2" />
          <span className="cro-cycle-signal s3" />
          <span className="cro-cycle-signal s4" />
        </div>
      </div>
    </section>
  );
};