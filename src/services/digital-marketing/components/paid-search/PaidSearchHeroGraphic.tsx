
import React from 'react';
import {
  TrendingUp,
  Target,
  MousePointer2,
  BarChart3,
  ArrowUpRight,
  CheckCircle2,
  Zap
} from 'lucide-react';

export const PaidSearchHeroGraphic: React.FC = () => {
  return (
    <div className="paid-search-visual">
      <style>{`
        .paid-search-visual {
          --ps-navy: #000c22;
          --ps-panel: #071a32;
          --ps-green: #67C84A;
          --ps-green-dark: #3E8F2A;
          --ps-cyan: #00D2D4;
          position: relative;
          width: 100%;
          max-width: 620px;
          aspect-ratio: 1.35 / 1;
          margin: 0 auto;
          color: #fff;
          font-family: var(--font-sans, "Inter", sans-serif);
          isolation: isolate;
        }

        .paid-search-visual *,
        .paid-search-visual *::before,
        .paid-search-visual *::after {
          box-sizing: border-box;
        }

        .ps-ambient {
          position: absolute;
          inset: 8% 4%;
          z-index: -2;
          background:
            radial-gradient(ellipse at 25% 35%, rgba(103,200,74,.14), transparent 45%),
            radial-gradient(ellipse at 80% 70%, rgba(0,210,212,.13), transparent 48%);
          filter: blur(24px);
        }

        .ps-orbit {
          position: absolute;
          border: 1px solid rgba(0,210,212,.14);
          border-radius: 50%;
          pointer-events: none;
        }

        .ps-orbit-one {
          width: 90%;
          height: 72%;
          left: 5%;
          top: 13%;
          transform: rotate(-19deg);
        }

        .ps-orbit-two {
          width: 105%;
          height: 55%;
          left: -2%;
          top: 25%;
          transform: rotate(16deg);
          border-color: rgba(103,200,74,.12);
        }

        .ps-dashboard {
          position: absolute;
          inset: 7% 3% 8%;
          padding: 17px;
          border: 1px solid rgba(0,210,212,.36);
          border-radius: 18px;
          background: linear-gradient(145deg, rgba(8,27,51,.98), rgba(0,12,34,.98));
          box-shadow:
            0 28px 65px rgba(0,0,0,.34),
            inset 0 1px rgba(255,255,255,.07),
            0 0 35px rgba(0,210,212,.06);
          overflow: hidden;
        }

        .ps-dashboard::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.025) 1px, transparent 1px);
          background-size: 28px 28px;
          pointer-events: none;
          mask-image: linear-gradient(to bottom, black, transparent 90%);
        }

        .ps-topbar {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 2px 2px 14px;
          border-bottom: 1px solid rgba(255,255,255,.09);
        }

        .ps-brand {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #dbeafe;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .12em;
        }

        .ps-brand-icon {
          width: 27px;
          height: 27px;
          display: grid;
          place-items: center;
          color: var(--ps-green);
          border: 1px solid rgba(103,200,74,.35);
          border-radius: 8px;
          background: rgba(103,200,74,.1);
        }

        .ps-live {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 6px 10px;
          border-radius: 30px;
          border: 1px solid rgba(103,200,74,.25);
          background: rgba(103,200,74,.08);
          color: #9ce77e;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: .07em;
          white-space: nowrap;
        }

        .ps-live-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--ps-green);
          box-shadow: 0 0 10px rgba(103,200,74,.9);
          animation: psPulse 1.8s ease-in-out infinite;
        }

        .ps-heading {
          position: relative;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 12px;
          padding: 17px 2px 15px;
        }

        .ps-heading-label {
          color: #8da5bf;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: .13em;
          margin-bottom: 5px;
        }

        .ps-heading h3 {
          margin: 0;
          color: #fff;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(16px, 2vw, 22px);
          line-height: 1.2;
          font-weight: 800;
          letter-spacing: -.04em;
        }

        .ps-heading p {
          margin: 5px 0 0;
          color: #91a8c1;
          font-size: 10px;
        }

        .ps-period {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 6px 9px;
          border: 1px solid rgba(255,255,255,.1);
          border-radius: 6px;
          color: #a9bdd2;
          font-size: 9px;
          white-space: nowrap;
        }

        /* KPI strip */

        .ps-kpis {
          position: relative;
          display: grid;
          grid-template-columns: repeat(4, minmax(0,1fr));
          gap: 8px;
          margin-bottom: 12px;
        }

        .ps-kpi {
          min-width: 0;
          padding: 11px 10px;
          border: 1px solid rgba(255,255,255,.08);
          border-radius: 9px;
          background: rgba(255,255,255,.035);
          transition: transform .25s ease, border-color .25s ease;
        }

        .ps-kpi:hover {
          transform: translateY(-3px);
          border-color: rgba(103,200,74,.4);
        }

        .ps-kpi-label {
          color: #829bb6;
          font-size: 8px;
          font-weight: 700;
          letter-spacing: .07em;
          white-space: nowrap;
        }

        .ps-kpi-value {
          margin-top: 7px;
          color: #fff;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(17px, 2.3vw, 24px);
          line-height: 1;
          font-weight: 800;
          letter-spacing: -.04em;
        }

        .ps-kpi-value.green { color: var(--ps-green); }
        .ps-kpi-value.cyan { color: var(--ps-cyan); }

        .ps-kpi-change {
          display: flex;
          align-items: center;
          gap: 3px;
          margin-top: 6px;
          color: #86d96a;
          font-size: 8px;
          font-weight: 600;
        }

        /* Main content */

        .ps-main-grid {
          position: relative;
          display: grid;
          grid-template-columns: .9fr 1.1fr;
          gap: 10px;
        }

        .ps-module {
          min-width: 0;
          padding: 13px;
          border: 1px solid rgba(255,255,255,.09);
          border-radius: 10px;
          background: rgba(0,8,25,.65);
        }

        .ps-module-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 12px;
        }

        .ps-module-title {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #e2edf8;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .04em;
        }

        .ps-module-title svg {
          color: var(--ps-cyan);
        }

        .ps-module-tag {
          padding: 4px 6px;
          border-radius: 4px;
          background: rgba(103,200,74,.1);
          color: #9ce77e;
          font-size: 8px;
          font-weight: 700;
        }

        /* Channel performance */

        .ps-channel {
          display: flex;
          flex-direction: column;
          gap: 11px;
        }

        .ps-channel-row {
          display: grid;
          grid-template-columns: 25px minmax(0,1fr) auto;
          align-items: center;
          gap: 8px;
        }

        .ps-channel-icon {
          width: 25px;
          height: 25px;
          display: grid;
          place-items: center;
          border-radius: 6px;
          background: rgba(255,255,255,.07);
          color: var(--ps-cyan);
        }

        .ps-channel-name {
          color: #cbd8e8;
          font-size: 9px;
          font-weight: 600;
          white-space: nowrap;
        }

        .ps-channel-value {
          color: #9ce77e;
          font-size: 9px;
          font-weight: 800;
          white-space: nowrap;
        }

        .ps-bar {
          height: 4px;
          margin-top: 6px;
          overflow: hidden;
          border-radius: 5px;
          background: rgba(255,255,255,.1);
        }

        .ps-bar-fill {
          display: block;
          height: 100%;
          width: var(--bar-width);
          border-radius: inherit;
          background: linear-gradient(90deg, var(--ps-green-dark), var(--ps-green));
          transform-origin: left;
          animation: psBarReveal 1.5s ease-out both;
        }

        .ps-channel-row:nth-child(2) .ps-bar-fill {
          background: linear-gradient(90deg, #087da4, var(--ps-cyan));
          animation-delay: .15s;
        }

        .ps-channel-row:nth-child(3) .ps-bar-fill {
          background: linear-gradient(90deg, #398e36, #9cdb55);
          animation-delay: .3s;
        }

        .ps-channel-foot {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 5px;
          margin-top: 13px;
          padding-top: 10px;
          border-top: 1px solid rgba(255,255,255,.08);
          color: #829bb6;
          font-size: 8px;
        }

        .ps-channel-foot strong {
          color: var(--ps-green);
          font-size: 9px;
        }

        /* Conversion chart */

        .ps-chart {
          position: relative;
          min-height: 132px;
          padding-top: 4px;
        }

        .ps-chart svg {
          display: block;
          width: 100%;
          height: 126px;
          overflow: visible;
        }

        .ps-chart-grid {
          stroke: rgba(255,255,255,.09);
          stroke-width: 1;
          stroke-dasharray: 3 4;
        }

        .ps-chart-line {
          stroke-dasharray: 420;
          stroke-dashoffset: 420;
          animation: psDrawLine 2s ease-out .3s forwards;
        }

        .ps-chart-point {
          animation: psPointAppear .5s ease-out both;
          transform-box: fill-box;
          transform-origin: center;
        }

        .ps-chart-point:nth-of-type(1) { animation-delay: .5s; }
        .ps-chart-point:nth-of-type(2) { animation-delay: .8s; }
        .ps-chart-point:nth-of-type(3) { animation-delay: 1.1s; }
        .ps-chart-point:nth-of-type(4) { animation-delay: 1.4s; }

        .ps-chart-caption {
          display: flex;
          justify-content: space-between;
          color: #7890aa;
          font-size: 8px;
          margin-top: -2px;
        }

        .ps-chart-result {
          position: absolute;
          top: 1px;
          right: 15px;
          display: flex;
          align-items: center;
          gap: 4px;
          color: var(--ps-cyan);
          font-size: 9px;
          font-weight: 800;
        }

        /* Bottom status */

        .ps-bottom {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: 11px;
          padding: 10px 12px;
          border: 1px solid rgba(103,200,74,.22);
          border-radius: 8px;
          background: linear-gradient(90deg, rgba(103,200,74,.09), rgba(0,210,212,.045));
        }

        .ps-bottom-status {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #d8e8f4;
          font-size: 9px;
          font-weight: 700;
        }

        .ps-bottom-status svg {
          color: var(--ps-green);
          flex-shrink: 0;
        }

        .ps-bottom-note {
          color: #8da5bf;
          font-size: 8px;
          white-space: nowrap;
        }

        /* Floating elements */

        .ps-float {
          position: absolute;
          z-index: 4;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 10px 13px;
          border: 1px solid rgba(0,210,212,.35);
          border-radius: 10px;
          background: linear-gradient(135deg, #102944, #07182e);
          box-shadow: 0 12px 30px rgba(0,0,0,.35);
          animation: psFloat 4s ease-in-out infinite;
        }

        .ps-float-icon {
          width: 30px;
          height: 30px;
          display: grid;
          place-items: center;
          border-radius: 8px;
          background: rgba(0,210,212,.12);
          color: var(--ps-cyan);
        }

        .ps-float-label {
          color: #8ca5bf;
          font-size: 8px;
          font-weight: 600;
          margin-bottom: 3px;
        }

        .ps-float-value {
          color: #fff;
          font-size: 12px;
          font-weight: 800;
        }

        .ps-float-one {
          top: -8px;
          right: 8px;
          animation-delay: -.5s;
        }

        .ps-float-two {
          bottom: -22px;
          left: 8px;
          border-color: rgba(103,200,74,.35);
          animation-delay: -2s;
        }

        .ps-float-two .ps-float-icon {
          background: rgba(103,200,74,.12);
          color: var(--ps-green);
        }

        @keyframes psPulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 10px rgba(103,200,74,.8); }
          50% { opacity: .45; box-shadow: 0 0 3px rgba(103,200,74,.2); }
        }

        @keyframes psFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        @keyframes psBarReveal {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }

        @keyframes psDrawLine {
          to { stroke-dashoffset: 0; }
        }

        @keyframes psPointAppear {
          from { opacity: 0; transform: scale(.3); }
          to { opacity: 1; transform: scale(1); }
        }

        @media (max-width: 600px) {
          .paid-search-visual {
            max-width: 490px;
            aspect-ratio: 1 / 1.08;
          }

          .ps-dashboard {
            inset: 8% 1% 9%;
            padding: 12px;
            border-radius: 14px;
          }

          .ps-heading {
            padding: 13px 1px;
          }

          .ps-heading h3 {
            font-size: 16px;
          }

          .ps-heading p {
            font-size: 9px;
          }

          .ps-period {
            display: none;
          }

          .ps-kpis {
            grid-template-columns: repeat(2, minmax(0,1fr));
            gap: 6px;
          }

          .ps-kpi {
            padding: 9px;
          }

          .ps-kpi-value {
            font-size: 18px;
          }

          .ps-main-grid {
            grid-template-columns: 1fr;
            gap: 7px;
          }

          .ps-module {
            padding: 10px;
          }

          .ps-channel {
            gap: 8px;
          }

          .ps-chart {
            min-height: 105px;
          }

          .ps-chart svg {
            height: 105px;
          }

          .ps-bottom {
            margin-top: 8px;
            padding: 8px;
          }

          .ps-bottom-note {
            display: none;
          }

          .ps-float {
            padding: 7px 9px;
            gap: 6px;
          }

          .ps-float-icon {
            width: 25px;
            height: 25px;
          }

          .ps-float-one {
            right: -1%;
            top: -2%;
          }

          .ps-float-two {
            left: -1%;
            bottom: -2%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .paid-search-visual *,
          .paid-search-visual *::before,
          .paid-search-visual *::after {
            animation: none !important;
            transition: none !important;
          }

          .ps-chart-line {
            stroke-dashoffset: 0;
          }

          .ps-bar-fill {
            transform: scaleX(1);
          }
        }
      `}</style>

      <div className="ps-ambient" />
      <div className="ps-orbit ps-orbit-one" />
      <div className="ps-orbit ps-orbit-two" />

      {/* Main campaign dashboard */}
      <div className="ps-dashboard">

        {/* Top navigation */}
        <div className="ps-topbar">
          <div className="ps-brand">
            <span className="ps-brand-icon">
              <Target size={15} />
            </span>
            <span>CAMPAIGN INTELLIGENCE</span>
          </div>

          <div className="ps-live">
            <span className="ps-live-dot" />
            PERFORMANCE ACTIVE
          </div>
        </div>

        {/* Dashboard title */}
        <div className="ps-heading">
          <div>
            <div className="ps-heading-label">
              PAID SEARCH & PERFORMANCE MARKETING
            </div>
            <h3>Campaign performance</h3>
            <p>Smarter acquisition. Measurable growth.</p>
          </div>

          <div className="ps-period">
            <BarChart3 size={12} />
            Performance overview
          </div>
        </div>

        {/* KPI metrics */}
        <div className="ps-kpis">

          <div className="ps-kpi">
            <div className="ps-kpi-label">AVERAGE ROAS</div>
            <div className="ps-kpi-value green">4.82x</div>
            <div className="ps-kpi-change">
              <TrendingUp size={11} />
              +38% growth
            </div>
          </div>

          <div className="ps-kpi">
            <div className="ps-kpi-label">QUALIFIED LEADS</div>
            <div className="ps-kpi-value">1,280+</div>
            <div className="ps-kpi-change">
              <TrendingUp size={11} />
              Lead generation
            </div>
          </div>

          <div className="ps-kpi">
            <div className="ps-kpi-label">CONVERSION RATE</div>
            <div className="ps-kpi-value green">8.4%</div>
            <div className="ps-kpi-change">
              <TrendingUp size={11} />
              Higher efficiency
            </div>
          </div>

          <div className="ps-kpi">
            <div className="ps-kpi-label">COST PER LEAD</div>
            <div className="ps-kpi-value cyan">-42%</div>
            <div className="ps-kpi-change">
              <TrendingUp size={11} />
              Lower acquisition cost
            </div>
          </div>

        </div>

        {/* Main dashboard modules */}
        <div className="ps-main-grid">

          {/* Channel performance */}
          <div className="ps-module">
            <div className="ps-module-heading">
              <div className="ps-module-title">
                <MousePointer2 size={14} />
                CHANNEL PERFORMANCE
              </div>
              <span className="ps-module-tag">3 CHANNELS</span>
            </div>

            <div className="ps-channel">

              <div className="ps-channel-row">
                <div className="ps-channel-icon">
                  <Target size={15} />
                </div>
                <div>
                  <div className="ps-channel-name">Google Search</div>
                  <div className="ps-bar">
                    <span className="ps-bar-fill" style={{ '--bar-width': '86%' } as React.CSSProperties} />
                  </div>
                </div>
                <div className="ps-channel-value">5.2x</div>
              </div>

              <div className="ps-channel-row">
                <div className="ps-channel-icon">
                  <TrendingUp size={15} />
                </div>
                <div>
                  <div className="ps-channel-name">LinkedIn B2B</div>
                  <div className="ps-bar">
                    <span className="ps-bar-fill" style={{ '--bar-width': '72%' } as React.CSSProperties} />
                  </div>
                </div>
                <div className="ps-channel-value">4.4x</div>
              </div>

              <div className="ps-channel-row">
                <div className="ps-channel-icon">
                  <Zap size={15} />
                </div>
                <div>
                  <div className="ps-channel-name">Retargeting</div>
                  <div className="ps-bar">
                    <span className="ps-bar-fill" style={{ '--bar-width': '79%' } as React.CSSProperties} />
                  </div>
                </div>
                <div className="ps-channel-value">4.9x</div>
              </div>

            </div>

            <div className="ps-channel-foot">
              <span>Campaign return</span>
              <strong>Above target</strong>
            </div>
          </div>

          {/* Conversion performance */}
          <div className="ps-module">
            <div className="ps-module-heading">
              <div className="ps-module-title">
                <TrendingUp size={14} />
                CONVERSION GROWTH
              </div>
              <span className="ps-module-tag">TRENDING UP</span>
            </div>

            <div className="ps-chart">
              <div className="ps-chart-result">
                +42% growth
              </div>

              <svg viewBox="0 0 270 125" fill="none">
                <defs>
                  <linearGradient id="ps-chart-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00D2D4" stopOpacity=".3" />
                    <stop offset="100%" stopColor="#00D2D4" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="ps-chart-stroke" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#67C84A" />
                    <stop offset="100%" stopColor="#00D2D4" />
                  </linearGradient>
                </defs>

                <line className="ps-chart-grid" x1="4" y1="22" x2="265" y2="22" />
                <line className="ps-chart-grid" x1="4" y1="58" x2="265" y2="58" />
                <line className="ps-chart-grid" x1="4" y1="94" x2="265" y2="94" />

                <path
                  d="M5 104 C34 98 42 87 75 83 S119 62 145 58 S195 29 218 25 S248 14 264 8 L264 112 L5 112 Z"
                  fill="url(#ps-chart-fill)"
                />

                <path
                  className="ps-chart-line"
                  d="M5 104 C34 98 42 87 75 83 S119 62 145 58 S195 29 218 25 S248 14 264 8"
                  stroke="url(#ps-chart-stroke)"
                  strokeWidth="2.7"
                  strokeLinecap="round"
                />

                <circle className="ps-chart-point" cx="5" cy="104" r="3.5" fill="#67C84A" />
                <circle className="ps-chart-point" cx="75" cy="83" r="3.5" fill="#67C84A" />
                <circle className="ps-chart-point" cx="145" cy="58" r="3.5" fill="#00D2D4" />
                <circle className="ps-chart-point" cx="218" cy="25" r="3.5" fill="#00D2D4" />
                <circle className="ps-chart-point" cx="264" cy="8" r="4.5" fill="#00D2D4" />
              </svg>

              <div className="ps-chart-caption">
                <span>Week 01</span>
                <span>Week 02</span>
                <span>Week 03</span>
                <span>Week 04</span>
              </div>
            </div>

            <div className="ps-channel-foot">
              <span>Lead acquisition efficiency</span>
              <strong>Improving</strong>
            </div>
          </div>

        </div>

        {/* Optimization status */}
        <div className="ps-bottom">
          <div className="ps-bottom-status">
            <CheckCircle2 size={15} />
            <span>Campaign optimization & conversion tracking active</span>
          </div>
          <span className="ps-bottom-note">DATA-DRIVEN PERFORMANCE</span>
        </div>

      </div>

      {/* Floating optimization indicator */}
      <div className="ps-float ps-float-one">
        <div className="ps-float-icon">
          <Zap size={17} />
        </div>
        <div>
          <div className="ps-float-label">SMART BIDDING</div>
          <div className="ps-float-value">Optimized</div>
        </div>
      </div>

      {/* Floating acquisition indicator */}
      <div className="ps-float ps-float-two">
        <div className="ps-float-icon">
          <Target size={17} />
        </div>
        <div>
          <div className="ps-float-label">LEAD ACQUISITION</div>
          <div className="ps-float-value">Quality focused</div>
        </div>
      </div>

    </div>
  );
};
