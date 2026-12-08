
import React from 'react';
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';

interface ThreeDAnimationCapabilitiesProps {
  onStartProject?: () => void;
}

const offerings = [
  {
    number: '01',
    label: 'PRODUCT VISUALIZATION',
    title: 'Product visualization',
    description:
      'Present product form, ergonomic features, material finishes, and functional utility in photorealistic detail.',
    deliverables: [
      'Photorealistic 3D product renders',
      '360-degree interactive product spins',
      'Marketing launch video sequences',
    ],
    milestone: '3D model topology & material approval',
    type: 'product',
  },
  {
    number: '02',
    label: 'COMPONENT ENGINEERING',
    title: 'Exploded-view animation',
    description:
      'Illustrate component hierarchies, internal parts, fasteners, and assembly sequences with cinematic clarity.',
    deliverables: [
      'Exploded assembly animations',
      'Component callout renders',
      'Interactive parts catalog videos',
    ],
    milestone: 'Assembly sequence & parts verification',
    type: 'exploded',
  },
  {
    number: '03',
    label: 'INDUSTRIAL SIMULATION',
    title: 'Industrial process animation',
    description:
      'Visualize heavy machinery operation, automated robotic cells, pipeline flows, and factory production lines.',
    deliverables: [
      'Factory floor process simulations',
      'Material handling animations',
      'Safety zone visual walkthroughs',
    ],
    milestone: 'Process engineering accuracy sign-off',
    type: 'industrial',
  },
  {
    number: '04',
    label: 'TECHNICAL EXPLANATION',
    title: 'Technical demonstrations',
    description:
      'Explain internal gearboxes, electronic schematics, hydraulic circuits, and engineering concepts clearly.',
    deliverables: [
      'Cross-section cutaway animations',
      'Fluid & airflow dynamic simulations',
      'Technical feature deep-dives',
    ],
    milestone: 'Cross-section cutaway review complete',
    type: 'technical',
  },
  {
    number: '05',
    label: 'LEARNING & DEVELOPMENT',
    title: 'Training & instructional animation',
    description:
      'Support maintenance training, troubleshooting procedures, and EHS protocols with risk-free 3D simulations.',
    deliverables: [
      'Procedural maintenance animations',
      'LMS interactive 3D video cuts',
      'Hazard warning visual guides',
    ],
    milestone: 'Training procedural sign-off',
    type: 'training',
  },
] as const;

type VisualType = (typeof offerings)[number]['type'];

const CapabilityVisual: React.FC<{ type: VisualType }> = ({ type }) => {
  const common = (
    <>
      <defs>
        <linearGradient id={`cap-metal-${type}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F8FCFF" />
          <stop offset="45%" stopColor="#9DB4C9" />
          <stop offset="100%" stopColor="#49647F" />
        </linearGradient>
        <linearGradient id={`cap-green-${type}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A4F078" />
          <stop offset="100%" stopColor="#3E8F2A" />
        </linearGradient>
        <linearGradient id={`cap-blue-${type}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5CE6ED" />
          <stop offset="100%" stopColor="#168BAE" />
        </linearGradient>
        <filter id={`cap-shadow-${type}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
    </>
  );

  return (
    <svg
      className="threeD-capability-art"
      viewBox="0 0 240 160"
      role="img"
      aria-label={`${type} 3D animation illustration`}
    >
      {common}

      <ellipse cx="120" cy="137" rx="73" ry="10" fill="#001027" opacity=".16" />

      {type === 'product' && (
        <g className="threeD-product-model">
          <ellipse cx="119" cy="124" rx="48" ry="9" fill="#001238" opacity=".2" filter={`url(#cap-shadow-${type})`} />
          <path d="M78 72 119 49 163 73 121 97Z" fill="#DCE9F2" />
          <path d="M78 72 121 97 121 127 78 102Z" fill="#7893AC" />
          <path d="M121 97 163 73 163 103 121 127Z" fill="#3E5A75" />
          <path d="M91 75 119 60 148 76 120 92Z" fill="#F7FBFF" />
          <path d="M98 76 119 65 140 77 120 88Z" fill="#A7C0D5" />
          <path d="M107 54 119 47 132 54 120 62Z" fill={`url(#cap-green-${type})`} />
          <path d="M120 97V127" stroke="#C7D7E4" strokeWidth="1.5" />
          <path d="M78 72 121 97 163 73" fill="none" stroke="#FFFFFF" strokeOpacity=".8" />
          <path d="M84 107 121 128 157 108" fill="none" stroke="#8DDC65" strokeWidth="2" />
          <circle cx="120" cy="75" r="3" fill="#3E8F2A" />
          <path d="M170 54 187 44" stroke="#3E8F2A" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="189" cy="43" r="4" fill="#67C84A" />
        </g>
      )}

      {type === 'exploded' && (
        <g className="threeD-exploded-model">
          <path d="M120 23V130" stroke="#67C84A" strokeWidth="1.5" strokeDasharray="4 5" opacity=".8" />
          <path d="M91 53 120 37 149 53 120 69Z" fill="#DCE9F2" />
          <path d="M91 53 120 69 120 81 91 65Z" fill="#7893AC" />
          <path d="M120 69 149 53 149 65 120 81Z" fill="#3E5A75" />
          <path d="M99 89 120 77 141 89 120 102Z" fill={`url(#cap-green-${type})`} />
          <path d="M99 89 120 102 120 109 99 96Z" fill="#397D2B" />
          <path d="M120 102 141 89 141 96 120 109Z" fill="#286322" />
          <path d="M90 116 120 99 150 116 120 133Z" fill="#C7D8E7" />
          <path d="M90 116 120 133 120 143 90 126Z" fill="#7893AC" />
          <path d="M120 133 150 116 150 126 120 143Z" fill="#405E7A" />
          <path d="M156 53H183M145 91H185M154 118H183" stroke="#168BAE" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="185" cy="53" r="3" fill="#168BAE" />
          <circle cx="187" cy="91" r="3" fill="#67C84A" />
          <circle cx="185" cy="118" r="3" fill="#168BAE" />
        </g>
      )}

      {type === 'industrial' && (
        <g className="threeD-industrial-model">
          <path d="M48 110 120 69 193 110 120 151Z" fill="#C8D9E8" opacity=".75" />
          <path d="M70 99 120 70 170 99 120 128Z" fill="#EDF5FA" />
          <path d="M70 99 120 128 120 139 70 110Z" fill="#7994AB" />
          <path d="M120 128 170 99 170 110 120 139Z" fill="#425D78" />
          <path d="M87 83 112 69 112 104 87 118Z" fill="#496782" />
          <path d="M112 69 137 83 137 118 112 104Z" fill="#7896AE" />
          <path d="M112 69 137 83 112 98 87 83Z" fill="#D9E6EF" />
          <path d="M87 83 112 98 112 104 87 89Z" fill="#2F4B66" />
          <path d="M112 98 137 83 137 89 112 104Z" fill="#3E8F2A" />
          <path d="M145 92 159 84 159 111 145 119Z" fill="#168BAE" />
          <path d="M145 92 159 100 159 127 145 119Z" fill="#0B6787" />
          <path d="M145 92 159 84 173 92 159 100Z" fill="#6ADCE4" />
          <path d="M75 124 90 115 105 124 90 133Z" fill="#67C84A" />
          <path d="M90 133V141" stroke="#3E8F2A" strokeWidth="3" />
          <path d="M153 64 172 53" stroke="#67C84A" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx="174" cy="52" r="4" fill="#67C84A" />
        </g>
      )}

      {type === 'technical' && (
        <g className="threeD-technical-model">
          <path d="M120 26 172 56 172 112 120 142 68 112 68 56Z" fill="#D9E6EF" opacity=".2" stroke="#8CA9C0" strokeDasharray="4 4" />
          <path d="M84 66 120 45 156 66 120 87Z" fill="#E7F0F6" />
          <path d="M84 66 120 87 120 127 84 106Z" fill="#7591AA" />
          <path d="M120 87 156 66 156 106 120 127Z" fill="#3D5873" />
          <circle cx="120" cy="87" r="18" fill="#A8C2D5" stroke="#EAF5FC" strokeWidth="2" />
          <circle cx="120" cy="87" r="10" fill="#36536F" />
          <circle cx="120" cy="87" r="4" fill="#67C84A" />
          <path d="M120 69V105M102 87H138M107 74 133 100M133 74 107 100" stroke="#E5F1F8" strokeWidth="2" opacity=".8" />
          <path d="M156 66 177 54M156 106 181 119M84 106 60 120" stroke="#168BAE" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="179" cy="53" r="3" fill="#168BAE" />
          <circle cx="183" cy="120" r="3" fill="#67C84A" />
        </g>
      )}

      {type === 'training' && (
        <g className="threeD-training-model">
          <path d="M120 32 171 61 171 113 120 142 69 113 69 61Z" fill="#DCE8F1" opacity=".25" stroke="#8CA9C0" strokeDasharray="4 4" />
          <path d="M83 73 120 52 157 73 120 94Z" fill="#E9F3F8" />
          <path d="M83 73 120 94 120 125 83 104Z" fill="#819BB2" />
          <path d="M120 94 157 73 157 104 120 125Z" fill="#435E79" />
          <path d="M101 72 120 61 139 72 120 83Z" fill={`url(#cap-green-${type})`} />
          <path d="M101 72 120 83 120 106 101 95Z" fill="#397D2B" />
          <path d="M120 83 139 72 139 95 120 106Z" fill="#286322" />
          <path d="M111 106 120 101 129 106 120 111Z" fill="#BCECA5" />
          <path d="M120 111V126" stroke="#DDF6D0" strokeWidth="2" />
          <path d="M158 53 178 42" stroke="#67C84A" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="181" cy="40" r="4" fill="#67C84A" />
          <path d="M80 115 63 125" stroke="#168BAE" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="60" cy="127" r="4" fill="#168BAE" />
        </g>
      )}
    </svg>
  );
};



export const ThreeDAnimationCapabilities: React.FC<
  ThreeDAnimationCapabilitiesProps
> = ({ onStartProject }) => {
  return (
    <section className="threeD-capabilities-section" id="section-capabilities">
      <style>{`
        .threeD-capabilities-section {
          --td-navy: #001238;
          --td-deep: #000c22;
          --td-green: #67C84A;
          --td-cyan: #00D2D4;
          --td-text: #24364b;
          --td-muted: #64748b;
          width: 100%;
          padding: clamp(64px, 7vw, 100px) 24px;
          background: #fff;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          color: var(--td-navy);
          overflow: hidden;
        }

        .threeD-capabilities-inner {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
        }

        .threeD-intro-layout {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: 100%;
          margin: 0 auto clamp(2rem, 3.5vw, 3.25rem);
        }

        .threeD-intro-copy {
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .threeD-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.35rem 0.85rem;
          border: 1px solid rgba(62, 143, 42, 0.18);
          border-radius: 9999px;
          background: rgba(103, 200, 74, 0.09);
          margin-bottom: 1rem;
          color: #3E8F2A;
          font-size: 0.8rem;
          line-height: 1.2;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .threeD-intro-copy h2 {
          margin: 0 auto;
          max-width: 780px;
          color: var(--brand-navy-950, #001238);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -0.025em;
          text-align: center;
        }

        .threeD-intro-copy h2 span {
          display: block;
          color: inherit;
        }

        .threeD-intro-copy p {
          max-width: 780px;
          margin: 1.25rem auto 0;
          color: var(--text-secondary, #52647a);
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
          text-align: center;
          font-family: var(--font-sans, 'Inter', sans-serif);
        }

        .threeD-intro-note {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin: 1.5rem auto 0;
          padding: 8px 18px;
          border: 1px solid #dce8e0;
          border-radius: 9999px;
          background: #f8faf6;
          color: #42566c;
          font-size: 13px;
          font-weight: 600;
        }

        .threeD-intro-note-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          color: #3E8F2A;
        }

        .threeD-showcase {
          position: relative;
          min-height: 410px;
          isolation: isolate;
          overflow: hidden;
          border: 1px solid rgba(119, 158, 187, .2);
          border-radius: 24px;
          background:
            radial-gradient(ellipse at 52% 48%, rgba(20, 76, 105, .62), transparent 47%),
            linear-gradient(145deg, #092747 0%, #001b37 50%, #000c22 100%);
          box-shadow: 0 28px 70px rgba(0, 18, 56, .16);
        }

        .threeD-showcase-grid {
          position: absolute;
          z-index: -1;
          inset: 0;
          opacity: .17;
          background-image:
            linear-gradient(rgba(132, 190, 212, .22) 1px, transparent 1px),
            linear-gradient(90deg, rgba(132, 190, 212, .22) 1px, transparent 1px);
          background-size: 34px 34px;
          mask-image: linear-gradient(to bottom, transparent, #000 25%, #000 80%, transparent);
        }

        .threeD-showcase-orbit {
          position: absolute;
          z-index: -1;
          left: 50%;
          top: 51%;
          width: 330px;
          height: 112px;
          border: 1px solid rgba(92, 230, 237, .22);
          border-radius: 50%;
          transform: translate(-50%, -50%) rotate(-25deg);
        }

        .threeD-orbit-two {
          width: 420px;
          height: 150px;
          border-color: rgba(103, 200, 74, .18);
          transform: translate(-50%, -50%) rotate(30deg);
        }

        .threeD-showcase-top {
          position: absolute;
          z-index: 2;
          top: 22px;
          right: 24px;
          left: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #9DB7CA;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .12em;
        }

        .threeD-showcase-top > span:first-child {
          display: inline-flex;
          align-items: center;
          gap: 9px;
        }

        .threeD-live-dot,
        .threeD-tag-dot {
          display: inline-block;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #83DF5C;
          box-shadow: 0 0 12px rgba(131, 223, 92, .7);
        }

        .threeD-main-object {
          position: absolute;
          top: 45%;
          left: 50%;
          width: min(100%, 560px);
          height: auto;
          overflow: visible;
          transform: translate(-50%, -50%);
        }

        .threeD-main-float {
          transform-box: fill-box;
          transform-origin: center;
          animation: threeD-model-float 6s ease-in-out infinite;
        }

        .threeD-floating-component {
          transform-box: fill-box;
          transform-origin: center;
          animation: threeD-component-float 5s ease-in-out infinite;
        }

        .threeD-marker-one {
          animation: threeD-marker-pulse 3.5s ease-in-out infinite;
        }

        .threeD-marker-two {
          animation: threeD-marker-pulse 3.5s ease-in-out infinite 1.2s;
        }

        .threeD-showcase-caption {
          position: absolute;
          right: 25px;
          bottom: 23px;
          left: 25px;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          padding-top: 17px;
          border-top: 1px solid rgba(183, 210, 228, .18);
        }

        .threeD-showcase-caption > div:first-child {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .threeD-showcase-caption span {
          color: #83DF5C;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .13em;
        }

        .threeD-showcase-caption strong {
          color: #fff;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 16px;
          font-weight: 750;
        }

        .threeD-showcase-caption-icon {
          display: grid;
          width: 38px;
          height: 38px;
          place-items: center;
          border: 1px solid rgba(92, 230, 237, .3);
          border-radius: 12px;
          color: #71E3E7;
          background: rgba(92, 230, 237, .08);
        }

        .threeD-floating-tag {
          position: absolute;
          z-index: 3;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 9px 12px;
          border: 1px solid rgba(174, 208, 224, .2);
          border-radius: 8px;
          color: #E5F2FA;
          background: rgba(3, 28, 53, .82);
          box-shadow: 0 8px 22px rgba(0, 0, 0, .16);
          font-size: 10px;
          font-weight: 650;
          backdrop-filter: blur(10px);
        }

        .threeD-tag-left {
          top: 37%;
          left: 16px;
        }

        .threeD-tag-right {
          right: 16px;
          bottom: 34%;
        }

        .threeD-tag-dot.cyan {
          background: #5CE6ED;
          box-shadow: 0 0 12px rgba(92, 230, 237, .7);
        }

        .threeD-capabilities-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: 20px;
        }

        .threeD-capabilities-heading h3 {
          margin: 0;
          color: var(--td-navy);
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: clamp(1.4rem, 2.2vw, 1.8rem);
          font-weight: 800;
          letter-spacing: -.025em;
        }

        .threeD-capabilities-heading p {
          max-width: 350px;
          margin: 0;
          color: #718096;
          font-size: 13px;
          line-height: 1.6;
          text-align: right;
        }

        .threeD-capability-list {
          border-top: 1px solid #dfe7ed;
        }

        .threeD-capability-row {
          display: grid;
          grid-template-columns: 54px minmax(160px, .85fr) minmax(min(100%, 250px), 1.35fr) minmax(min(100%, 220px), 1fr);
          align-items: center;
          gap: clamp(16px, 2.5vw, 34px);
          padding: 27px 18px;
          border-bottom: 1px solid #dfe7ed;
          border-radius: 12px;
          transition: background .25s ease, box-shadow .25s ease;
        }

        .threeD-capability-row:hover {
          background: linear-gradient(90deg, #f5faf3 0%, #f8fbfd 100%);
        }

        .threeD-row-number {
          align-self: start;
          padding-top: 7px;
          color: #3E8F2A;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: .04em;
        }

        .threeD-row-title {
          display: flex;
          align-items: center;
          gap: 13px;
          min-width: 0;
        }

        .threeD-row-art {
          display: grid;
          width: 76px;
          height: 70px;
          flex: 0 0 76px;
          place-items: center;
          overflow: hidden;
          border: 1px solid #e0e9ed;
          border-radius: 12px;
          background:
            radial-gradient(circle at 50% 42%, #fff 0%, #eef5f7 80%);
        }

        .threeD-capability-art {
          display: block;
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        .threeD-row-title h4 {
          margin: 0;
          color: var(--td-navy);
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(1rem, 1.3vw, 1.12rem);
          font-weight: 800;
          line-height: 1.35;
          letter-spacing: -.02em;
        }

        .threeD-row-title span {
          display: block;
          margin-bottom: 6px;
          color: #3E8F2A;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .08em;
        }

        .threeD-row-description {
          margin: 0;
          color: #5B6C80;
          font-size: 13px;
          line-height: 1.65;
        }

        .threeD-row-deliverables {
          min-width: 0;
        }

        .threeD-deliverables-label {
          display: block;
          margin-bottom: 9px;
          color: #8795A5;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .threeD-deliverables-list {
          display: grid;
          gap: 6px;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .threeD-deliverables-list li {
          display: flex;
          align-items: flex-start;
          gap: 7px;
          color: #33485d;
          font-size: 11px;
          font-weight: 600;
          line-height: 1.45;
        }

        .threeD-deliverables-list svg {
          flex: 0 0 13px;
          margin-top: 1px;
          color: #3E8F2A;
        }

        .threeD-row-milestone {
          grid-column: 2 / -1;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: -8px;
          padding-top: 11px;
          border-top: 1px dashed #e0e8ed;
          color: #63758A;
          font-size: 11px;
          line-height: 1.5;
        }

        .threeD-row-milestone strong {
          color: #3E8F2A;
          font-weight: 750;
        }

        .threeD-row-milestone svg {
          flex: 0 0 14px;
          color: #3E8F2A;
        }

        @keyframes threeD-model-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        @keyframes threeD-component-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes threeD-marker-pulse {
          0%, 100% { opacity: .65; }
          50% { opacity: 1; }
        }

        @media (max-width: 1000px) {
          .threeD-showcase {
            min-height: 360px;
          }

          .threeD-capability-row {
            grid-template-columns: 40px minmax(150px, .9fr) minmax(min(100%, 220px), 1.1fr);
            gap: 20px;
          }

          .threeD-row-deliverables {
            grid-column: 2 / -1;
            padding-left: 90px;
          }

          .threeD-row-milestone {
            grid-column: 2 / -1;
          }
        }

        @media (max-width: 680px) {
          .threeD-capabilities-section {
            padding: 55px 18px;
          }

          .threeD-intro-layout {
            margin-bottom: 2rem;
          }

          .threeD-intro-copy h2 {
            font-size: clamp(2rem, 8vw, 2.5rem);
          }

          .threeD-intro-copy p {
            margin-top: 16px;
          }

          .threeD-showcase {
            min-height: 340px;
            border-radius: 18px;
          }

          .threeD-main-object {
            top: 46%;
            width: 112%;
            max-width: 520px;
          }

          .threeD-showcase-orbit {
            width: 260px;
            height: 90px;
          }

          .threeD-orbit-two {
            width: 320px;
            height: 110px;
          }

          .threeD-floating-tag {
            padding: 7px 9px;
            font-size: 9px;
          }

          .threeD-tag-left {
            top: 35%;
            left: 9px;
          }

          .threeD-tag-right {
            right: 9px;
            bottom: 34%;
          }

          .threeD-showcase-caption {
            right: 17px;
            bottom: 17px;
            left: 17px;
          }

          .threeD-capabilities-heading {
            display: block;
            margin-bottom: 18px;
          }

          .threeD-capabilities-heading p {
            margin-top: 9px;
            text-align: left;
          }

          .threeD-capability-row {
            grid-template-columns: 34px minmax(0, 1fr);
            gap: 12px;
            padding: 22px 2px;
          }

          .threeD-row-number {
            grid-row: 1;
            padding-top: 8px;
          }

          .threeD-row-title {
            grid-column: 2;
            align-items: center;
          }

          .threeD-row-art {
            width: 70px;
            height: 64px;
            flex-basis: 70px;
          }

          .threeD-row-description {
            grid-column: 2;
            margin-top: 2px;
          }

          .threeD-row-deliverables {
            grid-column: 2;
            padding-left: 0;
          }

          .threeD-row-milestone {
            grid-column: 2;
            margin-top: 0;
          }
        }

        @media (max-width: 390px) {
          .threeD-capabilities-section {
            padding-right: 14px;
            padding-left: 14px;
          }

          .threeD-showcase {
            min-height: 305px;
          }

          .threeD-showcase-top {
            right: 15px;
            left: 15px;
            font-size: 8px;
          }

          .threeD-floating-tag {
            font-size: 8px;
          }

          .threeD-row-title h4 {
            font-size: 15px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .threeD-capabilities-section *,
          .threeD-capabilities-section *::before,
          .threeD-capabilities-section *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div className="threeD-capabilities-inner">
        <header className="threeD-intro-layout">
          <div className="threeD-intro-copy">
            <div className="threeD-eyebrow">
              <Layers size={14} />
              <span>PRACTICE CAPABILITIES</span>
            </div>

            <h2>
              See beyond the surface
              <span>with 3D animation</span>
            </h2>

            <p>
              3D animation makes it possible to present internal views,
              micro-mechanisms, and hazardous workflows that cannot be
              captured with conventional cameras.
            </p>

            <div className="threeD-intro-note">
              <span className="threeD-intro-note-icon">
                <Layers size={15} />
              </span>
              <span>Detailed modelling. Realistic motion. Clear communication.</span>
            </div>
          </div>
        </header>

        <div className="threeD-capabilities-heading">
          <h3>What we bring to life</h3>
          <p>
            From individual product details to complex industrial workflows,
            every animation is built around its purpose.
          </p>
        </div>

        <div className="threeD-capability-list">
          {offerings.map((item) => (
            <article className="threeD-capability-row" key={item.number}>
              <div className="threeD-row-number">{item.number}</div>

              <div className="threeD-row-title">
                <div className="threeD-row-art">
                  <CapabilityVisual type={item.type} />
                </div>
                <div>
                  <span>{item.label}</span>
                  <h4>{item.title}</h4>
                </div>
              </div>

              <p className="threeD-row-description">{item.description}</p>

              <div className="threeD-row-deliverables">
                <span className="threeD-deliverables-label">KEY DELIVERABLES</span>
                <ul className="threeD-deliverables-list">
                  {item.deliverables.map((deliverable) => (
                    <li key={deliverable}>
                      <CheckCircle2 size={13} strokeWidth={2.2} />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="threeD-row-milestone">
                <CheckCircle2 size={14} />
                <span><strong>Approval milestone:</strong> {item.milestone}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThreeDAnimationCapabilities;
