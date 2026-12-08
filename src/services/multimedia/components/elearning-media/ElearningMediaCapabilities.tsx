
import React from 'react';
import {
  Layers,
  CheckCircle2,
  Image,
  BarChart3,
  MonitorPlay,
  GitBranch,
  AudioLines,
  ArrowUpRight,
  Play,
  MousePointer2,
  Volume2,
  Clapperboard,
  PenTool,
  Palette,
  HelpCircle,
} from 'lucide-react';

interface ElearningMediaCapabilitiesProps {
  onStartProject?: () => void;
}

export const ElearningMediaCapabilities: React.FC<ElearningMediaCapabilitiesProps> = () => {
  const offerings = [
    {
      number: '01',
      title: 'Instructional graphics',
      desc: 'Custom vector illustrations and diagrams that clarify concepts, steps, relationships, and key information.',
      deliverables: ['Custom character libraries', 'Technical isometric schematics', 'Scalable SVG vector graphics'],
      milestone: 'Instructional graphics style sign-off',
      icon: Image,
      visual: 'graphics',
      className: 'media-tile-graphics',
    },
    {
      number: '02',
      title: 'Infographics & visual summaries',
      desc: 'Organize complex curriculum topics into accessible, high-retention visual explanations and job aids.',
      deliverables: ['Course summary infographics', 'Quick-reference job aids', 'Process flow summaries'],
      milestone: 'Visual summary layout approval',
      icon: BarChart3,
      visual: 'infographics',
      className: 'media-tile-infographics',
    },
    {
      number: '03',
      title: 'Screen demonstrations',
      desc: 'Show software workflows, technical procedures, and practical task sequences with clear visual callouts.',
      deliverables: ['Software capture walkthroughs', 'Interactive procedural overlays', 'Annotated software guides'],
      milestone: 'Screen capture accuracy sign-off',
      icon: MonitorPlay,
      visual: 'screen',
      className: 'media-tile-screen',
    },
    {
      number: '04',
      title: 'Scenario-based visuals',
      desc: 'Support workplace situations, decision-making branching, and applied practical training scenarios.',
      deliverables: ['Branching scenario character sets', 'Workplace context illustrations', 'Decision-point visual prompts'],
      milestone: 'Scenario visual fidelity verification',
      icon: GitBranch,
      visual: 'scenario',
      className: 'media-tile-scenario',
    },
    {
      number: '05',
      title: 'Audio & video assets',
      desc: 'Integrate native voice narration, sound effects, and supporting video into cohesive digital courseware.',
      deliverables: ['Studio-mastered voiceover tracks', 'Clean VTT/SRT subtitles', 'Background audio balancing'],
      milestone: 'Audio/video mastering approval',
      icon: AudioLines,
      visual: 'audio',
      className: 'media-tile-audio',
    },
  ];

  return (
    <section id="section-capabilities" className="learning-media-universe">
      <style>{`
        .learning-media-universe {
          padding: clamp(3.5rem, 5.5vw, 5rem) 1.5rem;
          background: #f8fafc;
          overflow: hidden;
          border-bottom: 1px solid #e2e8f0;
          font-family: var(--font-sans, "Inter", sans-serif);
        }

        .lmu-container {
          max-width: 1440px;
          margin: 0 auto;
        }

        .lmu-heading {
          max-width: 850px;
          margin: 0 auto 3.5rem;
          text-align: center;
        }

        .lmu-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          margin-bottom: 1rem;
          border: 1px solid #dcebd7;
          border-radius: 999px;
          background: #f1f8ed;
          color: #3e8f2a;
          font-size: 0.8rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .lmu-heading h2 {
          margin: 0 0 0.85rem;
          color: #001238;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -0.025em;
        }

        .lmu-heading p {
          max-width: 780px;
          margin: 0 auto;
          color: #475569;
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
        }

        /* Creative composition */

        .lmu-grid {
          display: grid;
          grid-template-columns: repeat(12, minmax(0, 1fr));
          gap: 18px;
        }

        .lmu-tile {
          --tile-accent: #67c84a;
          --tile-glow: rgba(103, 200, 74, 0.19);
          position: relative;
          min-width: 0;
          min-height: 345px;
          padding: 1.45rem;
          border-radius: 19px;
          overflow: hidden;
          background: radial-gradient(circle at 85% 85%, var(--tile-glow), transparent 58%), linear-gradient(145deg, #000000 0%, #000000 48%, #00142a 100%);
          border: 1px solid rgba(103, 200, 74, 0.3);
          box-shadow: 0 14px 38px rgba(0, 18, 56, 0.1);
          display: flex;
          flex-direction: column;
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .lmu-tile:hover {
          transform: translateY(-5px);
          border-color: rgba(103, 200, 74, 0.72);
          box-shadow: 0 22px 45px rgba(0, 18, 56, 0.17);
        }

        .lmu-tile::before {
          content: "";
          position: absolute;
          width: 260px;
          height: 260px;
          right: -150px;
          top: -155px;
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 50%;
          pointer-events: none;
        }

        .lmu-tile-graphics {
          --tile-accent: #8fe078;
          --tile-glow: rgba(103, 200, 74, 0.22);
        }

        .lmu-tile-infographics {
          --tile-accent: #00d2d4;
          --tile-glow: rgba(0, 210, 212, 0.2);
        }

        .lmu-tile-screen {
          --tile-accent: #80b5ff;
          --tile-glow: rgba(56, 130, 246, 0.2);
        }

        .lmu-tile-scenario {
          --tile-accent: #b8a3ff;
          --tile-glow: rgba(139, 114, 216, 0.2);
        }

        .lmu-tile-audio {
          --tile-accent: #8fe078;
          --tile-glow: rgba(103, 200, 74, 0.2);
        }

        .media-tile-graphics { grid-column: span 7; }
        .media-tile-infographics { grid-column: span 5; }
        .media-tile-screen { grid-column: span 4; }
        .media-tile-scenario { grid-column: span 4; }
        .media-tile-audio { grid-column: span 4; }

        .lmu-tile-top {
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .lmu-tile-index {
          display: flex;
          align-items: center;
          gap: 9px;
          color: rgba(255,255,255,0.66);
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.08em;
        }

        .lmu-tile-icon {
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(255,255,255,0.14);
          border-radius: 10px;
          background: rgba(255,255,255,0.07);
          color: var(--tile-accent);
        }

        .lmu-tile-arrow {
          color: rgba(255,255,255,0.55);
          transition: transform 0.25s ease, color 0.25s ease;
        }

        .lmu-tile:hover .lmu-tile-arrow {
          transform: translate(3px, -3px);
          color: var(--tile-accent);
        }

        /* Visual stage */

        .lmu-visual {
          position: relative;
          z-index: 1;
          min-height: 155px;
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        /* 01 Instructional graphics */

        .lmu-illustration {
          position: relative;
          width: 255px;
          height: 155px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .lmu-illustration-ring {
          position: absolute;
          width: 145px;
          height: 145px;
          border: 1px dashed rgba(143, 224, 120, 0.38);
          border-radius: 50%;
          animation: lmuSpin 24s linear infinite;
        }

        .lmu-illustration-ring::before,
        .lmu-illustration-ring::after {
          content: "";
          position: absolute;
          border: 1px solid rgba(143, 224, 120, 0.17);
          border-radius: 50%;
        }

        .lmu-illustration-ring::before {
          inset: 13px;
        }

        .lmu-illustration-ring::after {
          inset: 27px;
        }

        .lmu-character {
          position: relative;
          z-index: 2;
          width: 65px;
          height: 105px;
          animation: lmuFloat 4s ease-in-out infinite;
        }

        .lmu-character-head {
          position: absolute;
          width: 32px;
          height: 32px;
          top: 3px;
          left: 17px;
          border-radius: 50%;
          background: #e9b88f;
          border: 3px solid #f8e8d8;
        }

        .lmu-character-body {
          position: absolute;
          bottom: 0;
          left: 6px;
          width: 54px;
          height: 66px;
          border-radius: 24px 24px 8px 8px;
          background: linear-gradient(145deg, #8fe078, #279c83);
        }

        .lmu-character-body::after {
          content: "";
          position: absolute;
          top: 10px;
          left: 23px;
          width: 7px;
          height: 28px;
          border-radius: 5px;
          background: rgba(0, 35, 42, 0.3);
        }

        .lmu-graphic-node {
          position: absolute;
          z-index: 3;
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(143,224,120,0.45);
          border-radius: 12px;
          background: rgba(0, 48, 54, 0.95);
          color: #8fe078;
          box-shadow: 0 8px 20px rgba(0,0,0,0.2);
          animation: lmuFloat 4s ease-in-out infinite;
        }

        .lmu-graphic-node.one { left: 18px; top: 19px; }
        .lmu-graphic-node.two { right: 18px; top: 31px; animation-delay: .8s; }
        .lmu-graphic-node.three { right: 35px; bottom: 5px; animation-delay: 1.5s; }

        .lmu-graphic-line {
          position: absolute;
          width: 65px;
          height: 1px;
          background: rgba(143,224,120,0.55);
          transform-origin: left;
        }

        .lmu-graphic-line.one { left: 52px; top: 52px; transform: rotate(30deg); }
        .lmu-graphic-line.two { right: 45px; top: 66px; transform: rotate(140deg); }

        /* 02 Infographic visualization */

        .lmu-chart {
          width: min(100%, 340px);
          height: 145px;
          position: relative;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          gap: 13px;
          padding: 0 18px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.23);
          background: repeating-linear-gradient(
            to bottom,
            transparent 0,
            transparent 34px,
            rgba(255,255,255,0.08) 35px
          );
        }

        .lmu-chart-bar {
          position: relative;
          width: 29px;
          height: var(--bar-height);
          border-radius: 6px 6px 2px 2px;
          background: linear-gradient(180deg, #5fe4d6, #008c9b);
          transform-origin: bottom;
          animation: lmuGrow 1.3s ease both;
          animation-delay: var(--bar-delay);
          box-shadow: 0 0 18px rgba(0,210,212,0.12);
        }

        .lmu-chart-bar:nth-child(even) {
          background: linear-gradient(180deg, #a4e88c, #3e8f2a);
        }

        .lmu-chart-label {
          position: absolute;
          bottom: -17px;
          left: 0;
          right: 0;
          text-align: center;
          color: rgba(255,255,255,0.55);
          font-size: 0.52rem;
        }

        .lmu-chart-point {
          position: absolute;
          top: 18px;
          right: 8px;
          width: 54px;
          height: 54px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(0,210,212,0.45);
          border-radius: 50%;
          background: rgba(0,210,212,0.1);
          color: #83efdf;
          font-size: 0.75rem;
          font-weight: 800;
          animation: lmuPulse 3s ease-in-out infinite;
        }

        /* 03 Screen demonstration */

        .lmu-browser {
          width: min(100%, 310px);
          border: 1px solid rgba(128,181,255,0.4);
          border-radius: 11px;
          overflow: hidden;
          background: #f8fafc;
          box-shadow: 0 14px 35px rgba(0,0,0,0.24);
          transform: perspective(700px) rotateY(-5deg);
        }

        .lmu-browser-top {
          height: 25px;
          padding: 0 9px;
          display: flex;
          align-items: center;
          gap: 4px;
          background: #e2e8f0;
        }

        .lmu-browser-top span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #94a3b8;
        }

        .lmu-browser-body {
          display: grid;
          grid-template-columns: 56px 1fr;
          min-height: 112px;
        }

        .lmu-browser-side {
          padding: 12px 8px;
          background: #eaf0f7;
        }

        .lmu-browser-side span {
          display: block;
          height: 5px;
          margin-bottom: 9px;
          border-radius: 5px;
          background: #c2cfdd;
        }

        .lmu-browser-main {
          padding: 13px;
        }

        .lmu-browser-heading {
          width: 65%;
          height: 7px;
          border-radius: 5px;
          background: #16416b;
          margin-bottom: 10px;
        }

        .lmu-browser-line {
          width: 90%;
          height: 4px;
          margin-bottom: 6px;
          border-radius: 4px;
          background: #d4dde8;
        }

        .lmu-browser-button {
          width: 65px;
          height: 19px;
          margin-top: 11px;
          border-radius: 5px;
          background: #3e8f2a;
        }

        .lmu-cursor {
          position: absolute;
          z-index: 3;
          top: 48%;
          left: 58%;
          color: #ffffff;
          filter: drop-shadow(0 2px 5px rgba(0,0,0,0.5));
          animation: lmuCursor 4s ease-in-out infinite;
        }

        .lmu-click-ring {
          position: absolute;
          top: 61%;
          left: 63%;
          width: 27px;
          height: 27px;
          border: 2px solid #80b5ff;
          border-radius: 50%;
          animation: lmuClick 2.5s ease-out infinite;
        }

        /* 04 Scenario branching */

        .lmu-branch {
          width: 100%;
          max-width: 300px;
          height: 150px;
          position: relative;
        }

        .lmu-branch-line {
          position: absolute;
          height: 2px;
          background: rgba(184,163,255,0.4);
          transform-origin: left center;
        }

        .lmu-branch-line.a { width: 78px; top: 73px; left: 60px; }
        .lmu-branch-line.b { width: 70px; top: 73px; left: 128px; transform: rotate(-35deg); }
        .lmu-branch-line.c { width: 70px; top: 73px; left: 128px; transform: rotate(35deg); }

        .lmu-branch-node {
          position: absolute;
          display: grid;
          place-items: center;
          border: 1px solid rgba(184,163,255,0.5);
          background: #092f49;
          color: #c4b5fd;
          border-radius: 12px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.2);
        }

        .lmu-branch-node.root {
          width: 47px;
          height: 47px;
          left: 8px;
          top: 50px;
        }

        .lmu-branch-node.middle {
          width: 39px;
          height: 39px;
          left: 110px;
          top: 54px;
          animation: lmuPulse 3s infinite;
        }

        .lmu-branch-node.end {
          width: 43px;
          height: 43px;
          right: 12px;
        }

        .lmu-branch-node.end.top { top: 9px; }
        .lmu-branch-node.end.bottom { bottom: 8px; }

        .lmu-branch-label {
          position: absolute;
          color: rgba(255,255,255,0.65);
          font-size: 0.58rem;
          font-weight: 700;
        }

        .lmu-branch-label.left { left: 0; top: 104px; }
        .lmu-branch-label.top { right: 0; top: -5px; }
        .lmu-branch-label.bottom { right: 0; bottom: -7px; }

        /* 05 Audio and video */

        .lmu-audio-stage {
          width: 100%;
          max-width: 300px;
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .lmu-wave {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          height: 72px;
        }

        .lmu-wave span {
          display: block;
          width: 4px;
          height: var(--wave-height);
          border-radius: 6px;
          background: linear-gradient(180deg, #a5ee8c, #32a98c);
          animation: lmuWave 1s ease-in-out infinite alternate;
          animation-delay: var(--wave-delay);
        }

        .lmu-video-track {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 9px 10px;
          border: 1px solid rgba(255,255,255,0.16);
          border-radius: 9px;
          background: rgba(255,255,255,0.06);
        }

        .lmu-play {
          width: 27px;
          height: 27px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          border-radius: 7px;
          background: #67c84a;
          color: #002b38;
        }

        .lmu-track-bars {
          display: flex;
          gap: 3px;
          flex: 1;
          height: 21px;
          align-items: center;
        }

        .lmu-track-bars span {
          height: 5px;
          flex: 1;
          border-radius: 3px;
          background: rgba(143,224,120,0.7);
        }

        .lmu-track-bars span:nth-child(3n) {
          height: 13px;
          background: rgba(0,210,212,0.8);
        }

        .lmu-track-time {
          color: rgba(255,255,255,0.65);
          font-size: 0.58rem;
          font-weight: 700;
        }

        /* Tile text */

        .lmu-tile-copy {
          position: relative;
          z-index: 2;
          padding-top: 0.5rem;
        }

        .lmu-tile-copy h3 {
          margin: 0 0 0.5rem;
          color: #ffffff;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(1.2rem, 1.65vw, 1.5rem);
          font-weight: 800;
          line-height: 1.3;
          letter-spacing: -0.015em;
        }

        .lmu-tile-copy p {
          max-width: 600px;
          margin: 0;
          color: #c4d5df;
          font-size: 0.875rem;
          line-height: 1.6;
        }

        .lmu-deliverables {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 1rem;
        }

        .lmu-deliverables span {
          padding: 5px 8px;
          border: 1px solid rgba(255,255,255,0.13);
          border-radius: 6px;
          background: rgba(255,255,255,0.055);
          color: #d8e5eb;
          font-size: 0.68rem;
          font-weight: 600;
          line-height: 1.35;
        }

        .lmu-milestone {
          display: flex;
          align-items: center;
          gap: 7px;
          margin-top: 0.9rem;
          color: var(--tile-accent);
          font-size: 0.73rem;
          font-weight: 700;
          line-height: 1.45;
        }

        .lmu-milestone svg {
          flex-shrink: 0;
        }

        .lmu-footer {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 9px;
          margin-top: 2.25rem;
          color: #475569;
          font-size: 0.85rem;
          font-weight: 600;
          text-align: center;
        }

        .lmu-footer svg {
          color: #3e8f2a;
          flex-shrink: 0;
        }

        /* Animations */

        @keyframes lmuFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        @keyframes lmuSpin {
          to { transform: rotate(360deg); }
        }

        @keyframes lmuPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.08); opacity: 0.8; }
        }

        @keyframes lmuGrow {
          from { transform: scaleY(0.05); opacity: 0.4; }
          to { transform: scaleY(1); opacity: 1; }
        }

        @keyframes lmuCursor {
          0%, 15% { transform: translate(0, 0); }
          40%, 55% { transform: translate(22px, 10px); }
          75%, 100% { transform: translate(0, 0); }
        }

        @keyframes lmuClick {
          0% { transform: scale(0.3); opacity: 0.9; }
          75%, 100% { transform: scale(1.8); opacity: 0; }
        }

        @keyframes lmuWave {
          from { transform: scaleY(0.45); opacity: 0.7; }
          to { transform: scaleY(1); opacity: 1; }
        }

        /* Tablet */

        @media (max-width: 1000px) {
          .lmu-grid {
            grid-template-columns: repeat(6, minmax(0, 1fr));
          }

          .media-tile-graphics { grid-column: span 3; }
          .media-tile-infographics { grid-column: span 3; }
          .media-tile-screen { grid-column: span 3; }
          .media-tile-scenario { grid-column: span 3; }
          .media-tile-audio { grid-column: span 6; }

          .lmu-tile {
            min-height: 360px;
          }

          .media-tile-audio {
            min-height: 300px;
          }
        }

        /* Mobile */

        @media (max-width: 650px) {
          .learning-media-universe {
            padding-left: 1.1rem;
            padding-right: 1.1rem;
          }

          .lmu-heading {
            margin-bottom: 2.5rem;
          }

          .lmu-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 14px;
          }

          .media-tile-graphics,
          .media-tile-infographics,
          .media-tile-screen,
          .media-tile-scenario,
          .media-tile-audio {
            grid-column: 1 / -1;
          }

          .lmu-tile {
            min-height: 335px;
            padding: 1.25rem;
          }

          .lmu-visual {
            min-height: 155px;
          }

          .lmu-tile-copy h3 {
            font-size: 1.3rem;
          }

          .lmu-deliverables span {
            font-size: 0.67rem;
          }
        }

        @media (max-width: 380px) {
          .lmu-tile {
            min-height: 350px;
            padding: 1.05rem;
          }

          .lmu-illustration {
            transform: scale(0.9);
          }

          .lmu-chart {
            gap: 9px;
            padding-left: 8px;
            padding-right: 8px;
          }

          .lmu-chart-bar {
            width: 24px;
          }

          .lmu-tile-copy p {
            font-size: 0.84rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .lmu-illustration-ring,
          .lmu-character,
          .lmu-graphic-node,
          .lmu-chart-bar,
          .lmu-chart-point,
          .lmu-cursor,
          .lmu-click-ring,
          .lmu-branch-node,
          .lmu-wave span {
            animation: none !important;
          }

          .lmu-tile {
            transition: none;
          }
        }
      `}</style>

      <div className="lmu-container">
        <header className="lmu-heading">
          <div className="lmu-eyebrow">
            <Layers size={14} />
            <span>Practice capabilities</span>
          </div>

          <h2>Media designed for learning</h2>

          <p>
            Well-designed learning media supports the instructional message,
            helping learners interpret information, follow processes, and
            connect ideas through purposeful visual and audio experiences.
          </p>
        </header>

        <div className="lmu-grid">
          {offerings.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className={`lmu-tile ${item.className}`}
                key={item.number}
              >
                <div className="lmu-tile-top">
                  <div className="lmu-tile-index">
                    <span className="lmu-tile-icon">
                      <Icon size={17} />
                    </span>
                    <span>{item.number}/MEDIA CAPABILITY</span>
                  </div>
                </div>

                <div className="lmu-visual">
                  {item.visual === 'graphics' && (
                    <div className="lmu-illustration">
                      <div className="lmu-illustration-ring" />
                      <div className="lmu-graphic-line one" />
                      <div className="lmu-graphic-line two" />

                      <div className="lmu-graphic-node one">
                        <PenTool size={17} />
                      </div>

                      <div className="lmu-graphic-node two">
                        <Layers size={17} />
                      </div>

                      <div className="lmu-graphic-node three">
                        <Palette size={17} />
                      </div>

                      <div className="lmu-character">
                        <div className="lmu-character-head" />
                        <div className="lmu-character-body" />
                      </div>
                    </div>
                  )}

                  {item.visual === 'infographics' && (
                    <div className="lmu-chart">
                      {[35, 58, 43, 88, 66, 100, 75].map((height, index) => (
                        <div
                          className="lmu-chart-bar"
                          key={index}
                          style={{
                            '--bar-height': `${height}%`,
                            '--bar-delay': `${index * 0.12}s`,
                          } as React.CSSProperties}
                        >
                          <span className="lmu-chart-label">
                            {['A', 'B', 'C', 'D', 'E', 'F', 'G'][index]}
                          </span>
                        </div>
                      ))}
                      <div className="lmu-chart-point">84%</div>
                    </div>
                  )}

                  {item.visual === 'screen' && (
                    <>
                      <div className="lmu-browser">
                        <div className="lmu-browser-top">
                          <span /><span /><span />
                        </div>
                        <div className="lmu-browser-body">
                          <div className="lmu-browser-side">
                            <span /><span /><span /><span />
                          </div>
                          <div className="lmu-browser-main">
                            <div className="lmu-browser-heading" />
                            <div className="lmu-browser-line" />
                            <div className="lmu-browser-line" />
                            <div className="lmu-browser-line" />
                            <div className="lmu-browser-button" />
                          </div>
                        </div>
                      </div>
                      <div className="lmu-cursor">
                        <MousePointer2 size={25} fill="#80b5ff" />
                      </div>
                      <div className="lmu-click-ring" />
                    </>
                  )}

                  {item.visual === 'scenario' && (
                    <div className="lmu-branch">
                      <div className="lmu-branch-line a" />
                      <div className="lmu-branch-line b" />
                      <div className="lmu-branch-line c" />

                      <div className="lmu-branch-node root">
                        <GitBranch size={20} />
                      </div>

                      <div className="lmu-branch-node middle">
                        <HelpCircle size={17} />
                      </div>

                      <div className="lmu-branch-node end top">
                        <CheckCircle2 size={19} />
                      </div>

                      <div className="lmu-branch-node end bottom">
                        <ArrowUpRight size={19} />
                      </div>

                      <span className="lmu-branch-label left">Decision</span>
                      <span className="lmu-branch-label top">Outcome A</span>
                      <span className="lmu-branch-label bottom">Outcome B</span>
                    </div>
                  )}

                  {item.visual === 'audio' && (
                    <div className="lmu-audio-stage">
                      <div className="lmu-wave">
                        {Array.from({ length: 39 }).map((_, index) => (
                          <span
                            key={index}
                            style={{
                              '--wave-height': `${12 + Math.abs(Math.sin(index * 0.65)) * 53}px`,
                              '--wave-delay': `${index * 0.035}s`,
                            } as React.CSSProperties}
                          />
                        ))}
                      </div>

                      <div className="lmu-video-track">
                        <span className="lmu-play">
                          <Play size={13} fill="currentColor" />
                        </span>
                        <div className="lmu-track-bars">
                          {Array.from({ length: 18 }).map((_, index) => (
                            <span key={index} />
                          ))}
                        </div>
                        <span className="lmu-track-time">02:45</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="lmu-tile-copy">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>

                  <div className="lmu-deliverables">
                    {item.deliverables.map((deliverable) => (
                      <span key={deliverable}>{deliverable}</span>
                    ))}
                  </div>

                  <div className="lmu-milestone">
                    <CheckCircle2 size={14} />
                    <span>{item.milestone}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="lmu-footer">
          <CheckCircle2 size={16} />
          <span>Every media asset serves a clear instructional purpose.</span>
        </div>
      </div>
    </section>
  );
};
