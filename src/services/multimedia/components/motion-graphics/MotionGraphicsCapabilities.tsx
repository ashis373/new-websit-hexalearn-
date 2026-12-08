
import React from 'react';
import {
  Layers,
  CheckCircle2,
  Play,
} from 'lucide-react';

interface MotionGraphicsCapabilitiesProps {
  onStartProject?: () => void;
}

const offerings = [
  {
    number: '01',
    title: 'Motion graphics',
    desc: 'Animate complex concepts, business processes, architecture diagrams, and visual narratives with fluid pacing.',
    deliverables: [
      '4K/1080p rendered motion videos',
      'Transparent Lottie JSON animations',
      'Modular video graphic packages',
    ],
    milestone: 'Motion design & animation sign-off',
  },
  {
    number: '02',
    title: 'Kinetic typography',
    desc: 'Bring key corporate messages, executive quotes, and text-led storytelling to life through dynamic type movement.',
    deliverables: [
      'Kinetic typography promos',
      'Keynote animated title sequences',
      'Social media kinetic quotes',
    ],
    milestone: 'Typography pacing & easing approval',
  },
  {
    number: '03',
    title: 'Logo & brand animation',
    desc: 'Create animated brand identifiers, video bumpers, lower-thirds, and branded transition packages.',
    deliverables: [
      'Animated brand idents',
      'Broadcast lower-thirds templates',
      'Seamless branded video transitions',
    ],
    milestone: 'Brand motion identity approval',
  },
  {
    number: '04',
    title: 'Visual effects & compositing',
    desc: 'Integrate and enhance visual elements within filmed footage, adding polish, tracking, and graphic callouts.',
    deliverables: [
      'Screen replacements & HUD overlays',
      'Motion tracking & callout pins',
      'Color grading and visual polish',
    ],
    milestone: 'VFX compositing review complete',
  },
  {
    number: '05',
    title: 'Data & process animation',
    desc: 'Explain complex information and multi-step workflows through structured movement and clear visual sequencing.',
    deliverables: [
      'Animated process flow diagrams',
      'Interactive financial data sequences',
      'Infographic motion charts',
    ],
    milestone: 'Process animation validation sign-off',
  },
];

export const MotionGraphicsCapabilities: React.FC<MotionGraphicsCapabilitiesProps> = ({
  onStartProject,
}) => {
  return (
    <section id="section-capabilities" className="motion-studio">
      <style>{`
        .motion-studio {
          --ms-navy: #001238;
          --ms-deep: #000a1d;
          --ms-green: #67c84a;
          --ms-cyan: #00d2d4;
          position: relative;
          width: 100%;
          overflow: hidden;
          padding: clamp(3.5rem, 5.5vw, 5rem) clamp(1rem, 3vw, 1.5rem);
          background: #f7f9fc;
          font-family: var(--font-sans, Inter, sans-serif);
        }

        .motion-studio *,
        .motion-studio *::before,
        .motion-studio *::after {
          box-sizing: border-box;
        }

        .ms-container {
          max-width: 1440px;
          width: 100%;
          margin: 0 auto;
        }

        .ms-header {
          max-width: 830px;
          margin-bottom: 2.7rem;
        }

        .ms-eyebrow {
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

        .ms-header h2 {
          margin: 0 0 .85rem;
          color: var(--ms-navy);
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -0.025em;
        }

        .ms-header p {
          max-width: 780px;
          margin: 0;
          color: #475569;
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
        }

        /* MAIN CREATIVE CANVAS */

        .ms-canvas {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1.55fr) minmax(280px, .85fr);
          gap: 14px;
          min-height: 480px;
          padding: 60px 16px 52px 16px;
          overflow: hidden;
          border: 1px solid rgba(0,210,212,.2);
          border-radius: 23px;
          background:
            radial-gradient(ellipse at 45% 35%, rgba(0,210,212,.13), transparent 42%),
            radial-gradient(ellipse at 100% 100%, rgba(103,200,74,.10), transparent 40%),
            linear-gradient(135deg, #001b35, #000a1d 70%, #001629);
          box-shadow: 0 25px 65px rgba(0,18,56,.15);
        }

        .ms-canvas::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: .18;
          background-image:
            linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px);
          background-size: 38px 38px;
          mask-image: linear-gradient(135deg, black, transparent 90%);
        }

        .ms-canvas-top {
          position: absolute;
          top: 18px;
          left: 24px;
          right: 24px;
          z-index: 4;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          color: rgba(255,255,255,.58);
          font-size: .68rem;
          font-weight: 800;
          letter-spacing: .13em;
          text-transform: uppercase;
        }

        .ms-live {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #b4f4a1;
          white-space: nowrap;
        }

        .ms-live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--ms-green);
          box-shadow: 0 0 12px var(--ms-green);
          animation: msPulse 1.7s ease-in-out infinite;
        }

        /* HERO VISUAL */

        .ms-feature {
          position: relative;
          min-width: 0;
          min-height: 405px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.10);
          border-radius: 16px;
          background:
            radial-gradient(ellipse at 50% 48%, rgba(0,210,212,.11), transparent 46%),
            linear-gradient(145deg, rgba(255,255,255,.045), rgba(255,255,255,.01));
        }

        .ms-feature-art {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          overflow: hidden;
        }

        .ms-feature-svg {
          width: min(100%, 650px);
          height: 100%;
          max-height: 400px;
          overflow: visible;
        }

        .ms-orbit-a {
          transform-origin: 300px 190px;
          animation: msRotate 24s linear infinite;
        }

        .ms-orbit-b {
          transform-origin: 300px 190px;
          animation: msRotateReverse 32s linear infinite;
        }

        .ms-orbit-c {
          transform-origin: 300px 190px;
          animation: msRotate 17s linear infinite;
        }

        .ms-core {
          transform-origin: 300px 190px;
          animation: msCoreFloat 5s ease-in-out infinite;
        }

        .ms-core-glow {
          transform-origin: 300px 190px;
          animation: msGlow 3.5s ease-in-out infinite;
        }

        .ms-flow-line {
          stroke-dasharray: 8 12;
          animation: msDash 8s linear infinite;
        }

        .ms-signal {
          transform-box: fill-box;
          transform-origin: center;
          animation: msSignal 2.5s ease-in-out infinite;
        }

        .ms-signal:nth-of-type(2n) {
          animation-delay: -1.2s;
        }

        .ms-feature-caption {
          position: absolute;
          left: 25px;
          bottom: 22px;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 10px;
          color: rgba(255,255,255,.72);
          font-size: .7rem;
          font-weight: 800;
          letter-spacing: .1em;
          text-transform: uppercase;
        }

        .ms-feature-caption::before {
          content: "";
          width: 22px;
          height: 2px;
          background: var(--ms-green);
        }

        .ms-feature-index {
          position: absolute;
          top: 23px;
          right: 24px;
          color: rgba(255,255,255,.25);
          font-family: var(--font-heading, sans-serif);
          font-size: 2.2rem;
          font-weight: 800;
          letter-spacing: -.06em;
        }

        /* SUPPORTING VISUALS */

        .ms-side {
          display: grid;
          grid-template-rows: repeat(4, minmax(0, 1fr));
          gap: 10px;
          min-width: 0;
        }

        .ms-mini {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1fr) 112px;
          align-items: center;
          min-height: 91px;
          padding: 12px 15px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.11);
          border-radius: 13px;
          background: linear-gradient(120deg, rgba(255,255,255,.075), rgba(255,255,255,.018));
          transition: border-color .25s ease, background .25s ease;
        }

        .ms-mini:hover {
          border-color: rgba(0,210,212,.48);
          background: linear-gradient(120deg, rgba(0,210,212,.10), rgba(255,255,255,.025));
        }

        .ms-mini-copy {
          position: relative;
          z-index: 2;
          min-width: 0;
        }

        .ms-mini-number {
          display: block;
          margin-bottom: 5px;
          color: var(--ms-green);
          font-size: .62rem;
          font-weight: 800;
          letter-spacing: .12em;
        }

        .ms-mini h3 {
          margin: 0;
          color: #fff;
          font-family: var(--font-heading, sans-serif);
          font-size: .93rem;
          font-weight: 800;
          line-height: 1.3;
        }

        .ms-mini-art {
          position: relative;
          display: grid;
          place-items: center;
          height: 68px;
          min-width: 0;
        }

        /* MINI 01: TYPOGRAPHY */

        .ms-type-art {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          gap: 2px;
          width: 100%;
          padding-left: 5px;
        }

        .ms-type-word {
          color: #fff;
          font-family: var(--font-heading, sans-serif);
          font-size: 1.22rem;
          font-weight: 900;
          line-height: 1;
          letter-spacing: -.08em;
          animation: msTypeMove 3.5s ease-in-out infinite;
        }

        .ms-type-word:nth-child(2) {
          color: var(--ms-green);
          animation-delay: .25s;
        }

        .ms-type-line {
          width: 72%;
          height: 2px;
          margin-top: 5px;
          background: linear-gradient(90deg, var(--ms-green), var(--ms-cyan), transparent);
          transform-origin: left;
          animation: msLineReveal 3.5s ease-in-out infinite;
        }

        /* MINI 02: BRAND */

        .ms-brand-art svg {
          width: 65px;
          height: 65px;
          overflow: visible;
        }

        .ms-brand-ring {
          transform-origin: 32px 32px;
          animation: msRotate 12s linear infinite;
        }

        .ms-brand-path {
          stroke-dasharray: 180;
          stroke-dashoffset: 180;
          animation: msDraw 4s ease-in-out infinite;
        }

        /* MINI 03: VFX */

        .ms-vfx-frame {
          position: relative;
          width: 88px;
          height: 57px;
          border: 1px solid rgba(0,210,212,.45);
          background:
            linear-gradient(rgba(0,210,212,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,210,212,.08) 1px, transparent 1px);
          background-size: 10px 10px;
        }

        .ms-vfx-frame::before {
          content: "";
          position: absolute;
          inset: 10px 26px;
          border: 1px solid var(--ms-cyan);
          transform: rotate(45deg);
          animation: msVfxShape 4s ease-in-out infinite;
        }

        .ms-vfx-frame::after {
          content: "";
          position: absolute;
          top: 50%;
          left: 0;
          width: 100%;
          height: 1px;
          background: var(--ms-green);
          box-shadow: 0 0 8px var(--ms-green);
          animation: msVfxScan 2.8s ease-in-out infinite;
        }

        .ms-vfx-corner {
          position: absolute;
          width: 8px;
          height: 8px;
          border-color: var(--ms-green);
          border-style: solid;
        }

        .ms-vfx-corner.tl { top: 3px; left: 3px; border-width: 1px 0 0 1px; }
        .ms-vfx-corner.tr { top: 3px; right: 3px; border-width: 1px 1px 0 0; }
        .ms-vfx-corner.bl { bottom: 3px; left: 3px; border-width: 0 0 1px 1px; }
        .ms-vfx-corner.br { bottom: 3px; right: 3px; border-width: 0 1px 1px 0; }

        /* MINI 04: DATA */

        .ms-data-art {
          display: flex;
          align-items: flex-end;
          justify-content: center;
          gap: 6px;
          width: 100%;
          height: 60px;
          padding: 0 8px 5px;
        }

        .ms-data-bar {
          width: 10px;
          height: var(--bar);
          border-radius: 3px 3px 0 0;
          background: linear-gradient(to top, #3e8f2a, #67c84a, #00d2d4);
          transform-origin: bottom;
          animation: msBar 2s ease-in-out infinite alternate;
        }

        .ms-data-bar:nth-child(2) { animation-delay: -.5s; }
        .ms-data-bar:nth-child(3) { animation-delay: -.9s; }
        .ms-data-bar:nth-child(4) { animation-delay: -1.3s; }
        .ms-data-bar:nth-child(5) { animation-delay: -.3s; }

        /* CANVAS FOOTER */

        .ms-canvas-footer {
          position: absolute;
          right: 24px;
          bottom: 18px;
          left: 24px;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          color: rgba(255,255,255,.48);
          font-size: .63rem;
          font-weight: 700;
          letter-spacing: .1em;
          text-transform: uppercase;
        }

        .ms-canvas-footer span:last-child {
          color: rgba(165,243,178,.75);
        }

        /* DETAILS */

        .ms-details {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: clamp(1rem, 1.8vw, 1.5rem);
          padding: 2.2rem .35rem 0;
          align-items: stretch;
        }

        .ms-detail {
          min-width: 0;
          padding: 0 .2rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .ms-detail-top {
          display: flex;
          flex-direction: column;
        }

        .ms-detail-number {
          display: block;
          margin-bottom: .7rem;
          color: #3e8f2a;
          font-size: .7rem;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .ms-detail h3 {
          margin: 0 0 .7rem;
          color: var(--ms-navy);
          font-family: var(--font-heading, sans-serif);
          font-size: clamp(1.15rem, 1.5vw, 1.4rem);
          font-weight: 800;
          line-height: 1.3;
          letter-spacing: -.01em;
          min-height: 2.7em;
        }

        .ms-detail p {
          margin: 0 0 1.25rem;
          color: #475569;
          font-size: .875rem;
          line-height: 1.65;
          min-height: 5.2em;
        }

        .ms-detail-bottom {
          display: flex;
          flex-direction: column;
          flex: 1;
          justify-content: space-between;
        }

        .ms-deliverables-label {
          margin-bottom: .65rem;
          color: #64748b;
          font-size: .69rem;
          font-weight: 800;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .ms-deliverables {
          display: flex;
          flex-direction: column;
          gap: .55rem;
          padding: 0;
          margin: 0;
          list-style: none;
          min-height: 4.8rem;
        }

        .ms-deliverables li {
          display: flex;
          align-items: flex-start;
          gap: 7px;
          color: #334155;
          font-size: .825rem;
          font-weight: 600;
          line-height: 1.45;
        }

        .ms-deliverables svg {
          flex: 0 0 auto;
          margin-top: 2px;
          color: #3e8f2a;
        }

        .ms-milestone {
          display: flex;
          align-items: flex-start;
          gap: 7px;
          padding-top: 1rem;
          margin-top: 1.1rem;
          border-top: 1px solid #e2e8f0;
          color: #287d3d;
          font-size: .76rem;
          font-weight: 700;
          line-height: 1.45;
          min-height: 3.2rem;
        }

        .ms-milestone svg {
          flex: 0 0 auto;
          margin-top: 1px;
        }

        /* FOOTER */

        .ms-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          padding: 1.1rem 1.25rem;
          margin-top: 2rem;
          border: 1px solid #e1e8f0;
          border-radius: 14px;
          background: #fff;
        }

        .ms-footer-copy {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #334155;
          font-size: .86rem;
          font-weight: 600;
          line-height: 1.5;
        }

        .ms-footer-icon {
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          flex: 0 0 auto;
          border-radius: 11px;
          color: #287d3d;
          background: #eff9ec;
        }

        .ms-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.85rem 2.25rem;
          border: 0;
          border-radius: 9999px;
          background: #67C84A;
          color: #ffffff;
          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: 15.2px;
          font-weight: 700;
          cursor: pointer;
          transition: transform .2s ease, box-shadow .2s ease;
        }

        .ms-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(103, 200, 74, 0.35);
        }
          white-space: nowrap;
          box-shadow: 0 0 25px rgba(103, 200, 74, 0.35);
          transition: all 0.25s ease;
        }

        .ms-button:hover {
          background-color: #58b23e;
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(103, 200, 74, 0.45);
        }

        /* ANIMATIONS */

        @keyframes msPulse {
          50% { opacity: .35; box-shadow: 0 0 3px var(--ms-green); }
        }

        @keyframes msRotate {
          to { transform: rotate(360deg); }
        }

        @keyframes msRotateReverse {
          to { transform: rotate(-360deg); }
        }

        @keyframes msCoreFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-7px) rotate(3deg); }
        }

        @keyframes msGlow {
          0%, 100% { opacity: .45; transform: scale(.92); }
          50% { opacity: .9; transform: scale(1.08); }
        }

        @keyframes msDash {
          to { stroke-dashoffset: -160; }
        }

        @keyframes msSignal {
          0%, 100% { opacity: .4; transform: scale(.75); }
          50% { opacity: 1; transform: scale(1.35); }
        }

        @keyframes msTypeMove {
          0%, 15% { opacity: 0; transform: translateY(9px); }
          30%, 75% { opacity: 1; transform: translateY(0); }
          90%, 100% { opacity: 0; transform: translateY(-7px); }
        }

        @keyframes msLineReveal {
          0%, 15% { transform: scaleX(0); }
          40%, 75% { transform: scaleX(1); }
          90%, 100% { transform: scaleX(0); }
        }

        @keyframes msDraw {
          0% { stroke-dashoffset: 180; opacity: .3; }
          55%, 75% { stroke-dashoffset: 0; opacity: 1; }
          100% { stroke-dashoffset: -180; opacity: .3; }
        }

        @keyframes msVfxShape {
          0%, 100% { transform: rotate(45deg) scale(.85); }
          50% { transform: rotate(135deg) scale(1.1); }
        }

        @keyframes msVfxScan {
          0%, 100% { transform: translateY(-22px); opacity: .25; }
          50% { transform: translateY(22px); opacity: 1; }
        }

        @keyframes msBar {
          from { transform: scaleY(.55); }
          to { transform: scaleY(1); }
        }

        /* LARGE TABLET */

        @media (max-width: 1050px) {
          .ms-canvas {
            grid-template-columns: minmax(0, 1.25fr) minmax(245px, .85fr);
            min-height: 390px;
          }

          .ms-feature {
            min-height: 355px;
          }

          .ms-mini {
            grid-template-columns: minmax(0, 1fr) 90px;
          }

          .ms-details {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            row-gap: 2.2rem;
          }
        }

        /* TABLET AND MOBILE */

        @media (max-width: 720px) {
          .ms-header {
            margin-bottom: 2rem;
          }

          .ms-canvas {
            grid-template-columns: 1fr;
            gap: 10px;
            padding: 10px;
            border-radius: 18px;
          }

          .ms-feature {
            min-height: 330px;
          }

          .ms-feature-svg {
            max-height: 330px;
          }

          .ms-side {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-template-rows: auto;
            gap: 9px;
          }

          .ms-mini {
            grid-template-columns: minmax(0, 1fr) 78px;
            min-height: 91px;
            padding: 10px;
          }

          .ms-mini h3 {
            font-size: .82rem;
          }

          .ms-mini-art {
            height: 60px;
          }

          .ms-canvas-footer {
            position: relative;
            right: auto;
            bottom: auto;
            left: auto;
            padding: 7px 5px 3px;
          }

          .ms-details {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0 1.2rem;
            padding-top: 1.7rem;
          }

          .ms-detail {
            padding: 1.2rem .1rem;
            border-bottom: 1px solid #e2e8f0;
          }

          .ms-detail:last-child {
            grid-column: 1 / -1;
            border-bottom: 0;
          }
        }

        /* SMALL MOBILE */

        @media (max-width: 420px) {
          .motion-studio {
            padding-right: .85rem;
            padding-left: .85rem;
          }

          .ms-canvas {
            padding: 8px;
          }

          .ms-feature {
            min-height: 270px;
          }

          .ms-canvas-top {
            top: 17px;
            left: 17px;
            right: 17px;
            font-size: .56rem;
            letter-spacing: .08em;
          }

          .ms-feature-index {
            top: 16px;
            right: 17px;
            font-size: 1.7rem;
          }

          .ms-feature-caption {
            left: 16px;
            bottom: 15px;
            font-size: .58rem;
          }

          .ms-side {
            gap: 7px;
          }

          .ms-mini {
            grid-template-columns: minmax(0, 1fr) 55px;
            min-height: 83px;
            padding: 8px;
          }

          .ms-mini h3 {
            font-size: .73rem;
          }

          .ms-mini-number {
            font-size: .55rem;
          }

          .ms-mini-art {
            height: 53px;
          }

          .ms-type-word {
            font-size: .95rem;
          }

          .ms-brand-art svg {
            width: 51px;
            height: 51px;
          }

          .ms-vfx-frame {
            width: 52px;
            height: 43px;
          }

          .ms-data-bar {
            width: 7px;
          }

          .ms-canvas-footer {
            font-size: .52rem;
            letter-spacing: .06em;
          }

          .ms-details {
            grid-template-columns: 1fr;
            gap: 0;
            padding-top: 1.1rem;
          }

          .ms-detail,
          .ms-detail:last-child {
            grid-column: auto;
            padding: 1.3rem .1rem;
            border-bottom: 1px solid #e2e8f0;
          }

          .ms-detail:last-child {
            border-bottom: 0;
          }

          .ms-detail h3 {
            font-size: 1.2rem;
          }

          .ms-footer {
            align-items: stretch;
            flex-direction: column;
            gap: 1rem;
            padding: 1rem;
          }

          .ms-button {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .motion-studio *,
          .motion-studio *::before,
          .motion-studio *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div className="ms-container">
        <header className="ms-header">
          <div className="ms-eyebrow">
            <Layers size={14} />
            <span>PRACTICE CAPABILITIES</span>
          </div>

          <h2>Motion that makes an impact</h2>

          <p>
            Motion can direct attention, reveal relationships, and help
            audiences understand ideas that are difficult to communicate
            through static visuals alone.
          </p>
        </header>

        {/* UNIFIED MOTION STUDIO */}
        <div className="ms-canvas">
          <div className="ms-canvas-top">
            <span>HexaLearn/Motion studio</span>
            <span className="ms-live">
              <span className="ms-live-dot" />
              Motion preview
            </span>
          </div>

          {/* FEATURED MOTION GRAPHIC */}
          <div className="ms-feature">
            <span className="ms-feature-index">01</span>

            <div className="ms-feature-art">
              <svg
                className="ms-feature-svg"
                viewBox="0 0 600 380"
                fill="none"
                role="img"
                aria-label="Abstract animated motion design composition with orbital paths and geometric forms"
              >
                <defs>
                  <radialGradient id="msCoreGradient">
                    <stop offset="0%" stopColor="#B4F4A1" />
                    <stop offset="45%" stopColor="#67C84A" />
                    <stop offset="100%" stopColor="#087D91" />
                  </radialGradient>

                  <radialGradient id="msHaloGradient">
                    <stop offset="0%" stopColor="#00D2D4" stopOpacity=".27" />
                    <stop offset="100%" stopColor="#00D2D4" stopOpacity="0" />
                  </radialGradient>

                  <linearGradient id="msRibbonGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#67C84A" />
                    <stop offset="100%" stopColor="#00D2D4" />
                  </linearGradient>

                  <filter id="msGlow">
                    <feGaussianBlur stdDeviation="9" />
                  </filter>
                </defs>

                {/* Ambient light */}
                <circle cx="300" cy="190" r="160" fill="url(#msHaloGradient)" />

                {/* Background construction lines */}
                <path
                  d="M70 190 H530 M300 45 V335"
                  stroke="#8BE9E9"
                  strokeOpacity=".12"
                  strokeDasharray="3 9"
                />

                <path
                  d="M110 95 L490 285 M110 285 L490 95"
                  stroke="#8BE9E9"
                  strokeOpacity=".08"
                />

                {/* Outer orbital system */}
                <g className="ms-orbit-a">
                  <ellipse
                    cx="300"
                    cy="190"
                    rx="210"
                    ry="76"
                    stroke="#00D2D4"
                    strokeOpacity=".58"
                    strokeWidth="1.3"
                  />
                  <circle cx="510" cy="190" r="5" fill="#00D2D4" />
                  <circle cx="90" cy="190" r="3" fill="#67C84A" />
                </g>

                <g className="ms-orbit-b">
                  <ellipse
                    cx="300"
                    cy="190"
                    rx="164"
                    ry="116"
                    transform="rotate(56 300 190)"
                    stroke="#67C84A"
                    strokeOpacity=".55"
                    strokeWidth="1.2"
                    strokeDasharray="4 8"
                  />
                  <circle cx="300" cy="26" r="4" fill="#67C84A" />
                </g>

                <g className="ms-orbit-c">
                  <ellipse
                    cx="300"
                    cy="190"
                    rx="120"
                    ry="166"
                    transform="rotate(-43 300 190)"
                    stroke="#00D2D4"
                    strokeOpacity=".26"
                    strokeWidth="1"
                  />
                  <circle cx="454" cy="90" r="3" fill="#00D2D4" />
                </g>

                {/* Flowing paths */}
                <path
                  className="ms-flow-line"
                  d="M73 255 C155 145 195 290 282 205 S432 75 525 130"
                  stroke="url(#msRibbonGradient)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                <path
                  className="ms-flow-line"
                  d="M80 125 C170 230 222 85 305 160 S425 295 522 235"
                  stroke="#00D2D4"
                  strokeOpacity=".48"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />

                {/* Central dimensional object */}
                <g className="ms-core">
                  <circle
                    className="ms-core-glow"
                    cx="300"
                    cy="190"
                    r="67"
                    fill="#67C84A"
                    opacity=".2"
                    filter="url(#msGlow)"
                  />

                  <path
                    d="M300 119 L359 153 L359 223 L300 257 L241 223 L241 153 Z"
                    fill="#062D43"
                    stroke="#00D2D4"
                    strokeOpacity=".75"
                    strokeWidth="1.5"
                  />

                  <path
                    d="M300 119 L359 153 L300 188 L241 153 Z"
                    fill="#67C84A"
                    fillOpacity=".78"
                  />

                  <path
                    d="M241 153 L300 188 L300 257 L241 223 Z"
                    fill="#087D91"
                  />

                  <path
                    d="M359 153 L300 188 L300 257 L359 223 Z"
                    fill="#0B6577"
                  />

                  <path
                    d="M300 119 L300 188 M241 153 L300 188 L359 153"
                    stroke="#D8FFF0"
                    strokeOpacity=".75"
                    strokeWidth="1.2"
                  />

                  <path
                    d="M300 188 V257"
                    stroke="#D8FFF0"
                    strokeOpacity=".35"
                  />

                  <circle cx="300" cy="188" r="5" fill="#E5FFF0" />
                </g>

                {/* Floating nodes */}
                <g className="ms-signal">
                  <circle cx="177" cy="91" r="5" fill="#67C84A" />
                  <circle cx="177" cy="91" r="12" stroke="#67C84A" strokeOpacity=".3" />
                </g>

                <g className="ms-signal">
                  <circle cx="428" cy="270" r="5" fill="#00D2D4" />
                  <circle cx="428" cy="270" r="12" stroke="#00D2D4" strokeOpacity=".3" />
                </g>

                <g className="ms-signal">
                  <circle cx="125" cy="220" r="3" fill="#00D2D4" />
                </g>

                <g className="ms-signal">
                  <circle cx="470" cy="115" r="3" fill="#67C84A" />
                </g>

                {/* Fine registration marks */}
                <path
                  d="M300 35 V49 M300 331 V345 M55 190 H69 M531 190 H545"
                  stroke="#B4F4A1"
                  strokeOpacity=".55"
                  strokeWidth="1.5"
                />

                <circle cx="300" cy="190" r="4" fill="#fff" opacity=".8" />
              </svg>
            </div>

            <div className="ms-feature-caption">
              Dimensional motion design
            </div>
          </div>

          {/* SUPPORTING CREATIVE PREVIEWS */}
          <div className="ms-side">
            <div className="ms-mini">
              <div className="ms-mini-copy">
                <span className="ms-mini-number">02/TYPE</span>
                <h3>Kinetic typography</h3>
              </div>

              <div className="ms-mini-art ms-type-art">
                <span className="ms-type-word">IDEAS</span>
                <span className="ms-type-word">MOVE.</span>
                <span className="ms-type-line" />
              </div>
            </div>

            <div className="ms-mini">
              <div className="ms-mini-copy">
                <span className="ms-mini-number">03/IDENTITY</span>
                <h3>Brand animation</h3>
              </div>

              <div className="ms-mini-art ms-brand-art">
                <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
                  <g className="ms-brand-ring">
                    <circle cx="32" cy="32" r="26" stroke="#00D2D4" strokeOpacity=".5" strokeDasharray="3 5" />
                    <circle cx="32" cy="6" r="3" fill="#67C84A" />
                  </g>
                  <path
                    className="ms-brand-path"
                    d="M32 12 L50 22 L50 42 L32 52 L14 42 L14 22 Z"
                    stroke="#67C84A"
                    strokeWidth="2"
                  />
                  <path
                    className="ms-brand-path"
                    d="M22 32 L29 39 L43 25"
                    stroke="#fff"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ animationDelay: '.35s' }}
                  />
                </svg>
              </div>
            </div>

            <div className="ms-mini">
              <div className="ms-mini-copy">
                <span className="ms-mini-number">04/COMPOSITING</span>
                <h3>Visual effects</h3>
              </div>

              <div className="ms-mini-art">
                <div className="ms-vfx-frame">
                  <span className="ms-vfx-corner tl" />
                  <span className="ms-vfx-corner tr" />
                  <span className="ms-vfx-corner bl" />
                  <span className="ms-vfx-corner br" />
                </div>
              </div>
            </div>

            <div className="ms-mini">
              <div className="ms-mini-copy">
                <span className="ms-mini-number">05/INFORMATION</span>
                <h3>Data storytelling</h3>
              </div>

              <div className="ms-mini-art ms-data-art">
                <span className="ms-data-bar" style={{ '--bar': '38%' } as React.CSSProperties} />
                <span className="ms-data-bar" style={{ '--bar': '68%' } as React.CSSProperties} />
                <span className="ms-data-bar" style={{ '--bar': '52%' } as React.CSSProperties} />
                <span className="ms-data-bar" style={{ '--bar': '88%' } as React.CSSProperties} />
                <span className="ms-data-bar" style={{ '--bar': '72%' } as React.CSSProperties} />
              </div>
            </div>
          </div>

          <div className="ms-canvas-footer">
            <span>Creative direction/Motion systems/Visual storytelling</span>
            <span>Designed to communicate</span>
          </div>
        </div>

        {/* CAPABILITY DETAILS */}
        <div className="ms-details">
          {offerings.map((item) => (
            <article className="ms-detail" key={item.number}>
              <div className="ms-detail-top">
                <span className="ms-detail-number">{item.number}/CAPABILITY</span>

                <h3>{item.title}</h3>

                <p>{item.desc}</p>
              </div>

              <div className="ms-detail-bottom">
                <div className="ms-deliverables-label">Key deliverables</div>

                <ul className="ms-deliverables">
                  {item.deliverables.map((deliverable) => (
                    <li key={deliverable}>
                      <CheckCircle2 size={14} />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>

                <div className="ms-milestone">
                  <CheckCircle2 size={14} />
                  <span>{item.milestone}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* FOOTER */}
        <div className="ms-footer">
          <div className="ms-footer-copy">
            <div className="ms-footer-icon">
              <Play size={17} />
            </div>
            <span>
              Every frame has a purpose. Every movement tells a story.
            </span>
          </div>

          {onStartProject && (
            <button
              type="button"
              className="ms-button"
              onClick={onStartProject}
            >
              Start a project
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
