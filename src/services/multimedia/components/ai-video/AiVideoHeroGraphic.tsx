
import React from 'react';
import {
  WandSparkles,
  Play,
  Video,
  BrainCircuit,
  ArrowUpRight,
  Clapperboard,
  AudioWaveform,
} from 'lucide-react';

export const AiVideoHeroGraphic: React.FC = () => {
  return (
    <div className="av-hero">
      <style>{`
        .av-hero {
          width: 100%;
          max-width: 660px;
          height: 420px;
          position: relative;
          overflow: hidden;
          border-radius: 18px;
          padding: 22px;
          box-sizing: border-box;
          color: #fff;
          font-family: Inter, Arial, sans-serif;
          background:
            radial-gradient(ellipse at 85% 10%, rgba(0,210,212,.13), transparent 38%),
            radial-gradient(ellipse at 10% 90%, rgba(103,200,74,.10), transparent 38%),
            #000c22;
          border: 1px solid rgba(0,210,212,.16);
        }

        .av-hero * {
          box-sizing: border-box;
        }

        .av-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 18px;
        }

        .av-brand {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.5px;
          color: #dcecff;
        }

        .av-brand-icon {
          width: 29px;
          height: 29px;
          display: grid;
          place-items: center;
          color: #67c84a;
          border: 1px solid rgba(103,200,74,.4);
          border-radius: 9px;
          background: rgba(103,200,74,.09);
        }

        .av-status {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #9bb3ca;
          font-size: 9px;
          letter-spacing: 1px;
        }

        .av-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #67c84a;
          box-shadow: 0 0 9px #67c84a;
        }

        .av-main {
          display: grid;
          grid-template-columns: 0.82fr 1.18fr;
          gap: 17px;
          height: 258px;
        }

        .av-prompt-panel {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 13px 0;
          min-width: 0;
        }

        .av-eyebrow {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #67c84a;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1.4px;
          margin-bottom: 12px;
        }

        .av-heading {
          font-size: clamp(22px, 3.6vw, 31px);
          line-height: 1.12;
          font-weight: 750;
          letter-spacing: -1.2px;
          margin: 0 0 10px;
          color: #f4f8ff;
        }

        .av-heading span {
          color: #67c84a;
        }

        .av-description {
          max-width: 210px;
          color: #91a9c3;
          font-size: 10px;
          line-height: 1.65;
          margin-bottom: 17px;
        }

        .av-prompt-box {
          padding: 12px;
          border-radius: 10px;
          background: rgba(12,34,67,.85);
          border: 1px solid rgba(0,210,212,.25);
          box-shadow: 0 8px 25px rgba(0,0,0,.16);
        }

        .av-prompt-label {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #00d2d4;
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }

        .av-prompt-text {
          color: #d6e6f7;
          font-size: 9px;
          line-height: 1.6;
        }

        .av-prompt-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 12px;
          padding-top: 9px;
          border-top: 1px solid rgba(255,255,255,.08);
        }

        .av-prompt-tags {
          display: flex;
          gap: 5px;
        }

        .av-prompt-tag {
          padding: 4px 6px;
          border-radius: 4px;
          background: rgba(0,210,212,.09);
          color: #9cebed;
          font-size: 7px;
        }

        .av-generate {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #001238;
          background: #67c84a;
          padding: 6px 8px;
          border-radius: 5px;
          font-size: 8px;
          font-weight: 800;
        }

        .av-preview-column {
          position: relative;
          min-width: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .av-preview-frame {
          height: 192px;
          position: relative;
          overflow: hidden;
          border-radius: 12px;
          border: 1px solid rgba(0,210,212,.4);
          background: #071a37;
          box-shadow: 0 12px 35px rgba(0,0,0,.35);
        }

        .av-city-scene {
          position: absolute;
          inset: 0;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 50% 64%, rgba(0,210,212,.24), transparent 45%),
            linear-gradient(180deg, #102d51 0%, #102546 43%, #001238 100%);
          isolation: isolate;
        }

        .av-city-glow {
          position: absolute;
          width: 80%;
          height: 70%;
          left: 10%;
          bottom: 0;
          background: radial-gradient(ellipse, rgba(0,210,212,.22), transparent 70%);
          filter: blur(15px);
        }

        .av-city-skyline {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 25%;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          gap: 4px;
        }

        .av-city-skyline span {
          display: block;
          position: relative;
          width: 12%;
          border: 1px solid rgba(0,210,212,.38);
          background: linear-gradient(180deg, #1a4166, #06152e);
          box-shadow: inset 0 0 13px rgba(0,210,212,.12);
        }

        .av-city-skyline span::after {
          content: "";
          position: absolute;
          inset: 9px 4px 7px;
          background: repeating-linear-gradient(
            180deg,
            rgba(103,200,74,.85) 0 2px,
            transparent 2px 9px
          );
          opacity: .6;
        }

        .av-city-back {
          opacity: .55;
          transform: scale(.82);
          transform-origin: bottom center;
        }

        .av-city-back span:nth-child(1) { height: 73px; }
        .av-city-back span:nth-child(2) { height: 100px; }
        .av-city-back span:nth-child(3) { height: 85px; }
        .av-city-back span:nth-child(4) { height: 112px; }
        .av-city-back span:nth-child(5) { height: 78px; }
        .av-city-back span:nth-child(6) { height: 94px; }

        .av-city-front span:nth-child(1) { height: 55px; }
        .av-city-front span:nth-child(2) { height: 88px; }
        .av-city-front span:nth-child(3) { height: 118px; width: 15%; }
        .av-city-front span:nth-child(4) { height: 83px; }
        .av-city-front span:nth-child(5) { height: 65px; }

        .av-city-front span:nth-child(3)::before {
          content: "";
          position: absolute;
          width: 2px;
          height: 22px;
          top: -22px;
          left: 50%;
          background: #00d2d4;
          box-shadow: 0 0 10px #00d2d4;
        }

        .av-city-road {
          position: absolute;
          bottom: -34%;
          left: 16%;
          width: 68%;
          height: 62%;
          transform: perspective(110px) rotateX(44deg);
          transform-origin: top center;
          background: linear-gradient(180deg, rgba(0,210,212,.13), rgba(0,18,56,.95));
          border-top: 1px solid rgba(0,210,212,.6);
        }

        .av-road-line {
          position: absolute;
          left: 50%;
          top: 0;
          height: 100%;
          width: 2px;
          background: repeating-linear-gradient(
            180deg,
            rgba(103,200,74,.95) 0 9px,
            transparent 9px 20px
          );
          animation: av-road-flow 1.8s linear infinite;
        }

        .av-road-light {
          position: absolute;
          width: 35%;
          height: 2px;
          background: #00d2d4;
          box-shadow: 0 0 12px #00d2d4;
          animation: av-light-pulse 2s ease-in-out infinite alternate;
        }

        .av-road-light-one {
          left: 7%;
          top: 36%;
        }

        .av-road-light-two {
          right: 7%;
          top: 65%;
          animation-delay: .8s;
        }

        .av-city-particle {
          position: absolute;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #67c84a;
          box-shadow: 0 0 10px #67c84a;
          animation: av-particle-float 3s ease-in-out infinite alternate;
        }

        .av-city-particle-one { left: 20%; top: 25%; }
        .av-city-particle-two { right: 22%; top: 35%; animation-delay: 1s; }
        .av-city-particle-three { left: 70%; top: 15%; animation-delay: 1.7s; }

        .av-scene-label {
          position: absolute;
          top: 10px;
          left: 10px;
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 8px;
          border: 1px solid rgba(0,210,212,.3);
          border-radius: 5px;
          background: rgba(0,18,56,.8);
          color: #e7faff;
          font-size: 7px;
          letter-spacing: 1px;
          z-index: 4;
        }

        .av-live-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #67c84a;
          box-shadow: 0 0 8px #67c84a;
        }

        .av-play-button {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          color: #001238;
          background: rgba(103,200,74,.95);
          box-shadow: 0 0 24px rgba(103,200,74,.35);
          z-index: 5;
          animation: av-play-pulse 2s ease-in-out infinite;
        }

        .av-preview-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 9px;
        }

        .av-preview-title {
          color: #dcecff;
          font-size: 9px;
          font-weight: 700;
        }

        .av-preview-meta {
          color: #7895b1;
          font-size: 8px;
          margin-top: 3px;
        }

        .av-quality {
          color: #67c84a;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1px;
          border: 1px solid rgba(103,200,74,.3);
          padding: 5px 7px;
          border-radius: 4px;
        }

        .av-scene-strip {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 7px;
          margin-top: 10px;
        }

        .av-scene-thumb {
          position: relative;
          height: 39px;
          overflow: hidden;
          border-radius: 5px;
          border: 1px solid rgba(255,255,255,.12);
          background: linear-gradient(135deg, #16385d, #07162f);
        }

        .av-scene-thumb::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, transparent, rgba(0,210,212,.25));
        }

        .av-scene-thumb:nth-child(2) {
          background: linear-gradient(135deg, #0d4052, #102446);
        }

        .av-scene-thumb:nth-child(3) {
          background: linear-gradient(135deg, #263b5d, #07152e);
        }

        .av-thumb-shape {
          position: absolute;
          bottom: 0;
          left: 12%;
          width: 22%;
          height: 38%;
          background: rgba(0,210,212,.55);
          border: 1px solid rgba(0,210,212,.7);
        }

        .av-thumb-shape.two {
          left: 44%;
          height: 48%;
          width: 25%;
          background: rgba(103,200,74,.3);
        }

        .av-thumb-shape.three {
          left: 73%;
          height: 35%;
          width: 17%;
        }

        .av-thumb-number {
          position: absolute;
          top: 3px;
          left: 4px;
          color: rgba(255,255,255,.9);
          font-size: 7px;
          font-weight: 700;
          z-index: 2;
          background: rgba(0, 18, 56, 0.75);
          padding: 1px 3px;
          border-radius: 2px;
          line-height: 1;
        }

        .av-workflow {
          position: absolute;
          left: 22px;
          right: 22px;
          bottom: 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 12px;
          border-top: 1px solid rgba(255,255,255,.09);
        }

        .av-workflow-step {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #91a9c3;
          font-size: 8px;
          white-space: nowrap;
        }

        .av-workflow-icon {
          width: 22px;
          height: 22px;
          display: grid;
          place-items: center;
          color: #00d2d4;
          border-radius: 6px;
          background: rgba(0,210,212,.09);
        }

        .av-workflow-arrow {
          color: #45627e;
          font-size: 12px;
        }

        .av-particle-stream {
          position: absolute;
          width: 90px;
          height: 90px;
          border: 1px solid rgba(0,210,212,.2);
          border-radius: 50%;
          right: 34%;
          top: 25%;
          transform: rotate(-30deg) scaleX(1.5);
          pointer-events: none;
          opacity: .5;
          animation: av-orbit 12s linear infinite;
        }

        .av-particle-stream::before,
        .av-particle-stream::after {
          content: "";
          position: absolute;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #00d2d4;
          box-shadow: 0 0 12px #00d2d4;
        }

        .av-particle-stream::before {
          left: 10px;
          top: 20px;
        }

        .av-particle-stream::after {
          right: 5px;
          bottom: 20px;
          background: #67c84a;
          box-shadow: 0 0 12px #67c84a;
        }

        @keyframes av-road-flow {
          to { background-position-y: 40px; }
        }

        @keyframes av-light-pulse {
          from { opacity: .3; }
          to { opacity: 1; }
        }

        @keyframes av-particle-float {
          from { transform: translateY(0); opacity: .4; }
          to { transform: translateY(-12px); opacity: 1; }
        }

        @keyframes av-play-pulse {
          0%, 100% { box-shadow: 0 0 15px rgba(103,200,74,.25); }
          50% { box-shadow: 0 0 28px rgba(103,200,74,.55); }
        }

        @keyframes av-orbit {
          to { transform: rotate(330deg) scaleX(1.5); }
        }

        @media (max-width: 520px) {
          .av-hero {
            height: auto;
            min-height: 520px;
            padding: 17px;
          }

          .av-main {
            grid-template-columns: 1fr;
            height: auto;
            gap: 13px;
          }

          .av-prompt-panel {
            padding: 0;
          }

          .av-heading {
            font-size: 25px;
          }

          .av-description {
            margin-bottom: 10px;
          }

          .av-preview-frame {
            height: 180px;
          }

          .av-workflow {
            position: relative;
            left: auto;
            right: auto;
            bottom: auto;
            margin-top: 16px;
            gap: 5px;
          }

          .av-workflow-step {
            font-size: 7px;
            gap: 4px;
          }

          .av-workflow-icon {
            width: 19px;
            height: 19px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .av-hero *,
          .av-hero *::before,
          .av-hero *::after {
            animation: none !important;
          }
        }
      `}</style>

      {/* Header */}
      <div className="av-topbar">
        <div className="av-brand">
          <div className="av-brand-icon">
            <WandSparkles size={16} />
          </div>
          HexaLearn Studio
        </div>

        <div className="av-status">
          <span className="av-status-dot" />
          AI engine active
        </div>
      </div>

      {/* Main composition */}
      <div className="av-main">

        {/* Prompt section */}
        <div className="av-prompt-panel">
          <div className="av-eyebrow">
            Text to video
          </div>

          <h2 className="av-heading">
            Imagine it
            <br />
            <span>AI creates it</span>
          </h2>

          <div className="av-description">
            Turn your ideas into cinematic video experiences with intelligent AI generation.
          </div>

          <div className="av-prompt-box">
            <div className="av-prompt-label">
              Your creative prompt
              <BrainCircuit size={12} />
            </div>

            <div className="av-prompt-text">
              A futuristic city at night, glowing architecture, cinematic camera movement, and atmospheric lighting...
            </div>

            <div className="av-prompt-footer">
              <div className="av-prompt-tags">
                <span className="av-prompt-tag">Cinematic</span>
                <span className="av-prompt-tag">4K</span>
              </div>

              <div className="av-generate">
                Generate
              </div>
            </div>
          </div>
        </div>

        {/* Generated video preview */}
        <div className="av-preview-column">
          <div className="av-preview-frame">
            <div className="av-city-scene">
              <div className="av-city-glow" />

              {/* Distant buildings */}
              <div className="av-city-skyline av-city-back">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>

              {/* Main city buildings */}
              <div className="av-city-skyline av-city-front">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>

              {/* Futuristic road */}
              <div className="av-city-road">
                <div className="av-road-line" />
                <div className="av-road-light av-road-light-one" />
                <div className="av-road-light av-road-light-two" />
              </div>

              {/* Floating particles */}
              <div className="av-city-particle av-city-particle-one" />
              <div className="av-city-particle av-city-particle-two" />
              <div className="av-city-particle av-city-particle-three" />

              <div className="av-scene-label">
                <span className="av-live-dot" />
                AI generated scene
              </div>

              <div className="av-play-button">
                <Play size={17} fill="currentColor" />
              </div>
            </div>
          </div>

          <div className="av-preview-bottom">
            <div>
              <div className="av-preview-title">Future City Experience</div>
              <div className="av-preview-meta">Generated video · Scene 01</div>
            </div>

            <div className="av-quality">4K UHD</div>
          </div>

          {/* Generated scene thumbnails */}
          <div className="av-scene-strip">
            {[1, 2, 3].map((scene) => (
              <div className="av-scene-thumb" key={scene}>
                <span className="av-thumb-number">0{scene}</span>
                <span className="av-thumb-shape" />
                <span className="av-thumb-shape two" />
                <span className="av-thumb-shape three" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle particle stream */}
      <div className="av-particle-stream" />

      {/* Creative workflow */}
      <div className="av-workflow">
        <div className="av-workflow-step">
          <span className="av-workflow-icon">
            <Video size={12} />
          </span>
          Prompt
        </div>

        <span className="av-workflow-arrow">→</span>

        <div className="av-workflow-step">
          <span className="av-workflow-icon">
            <BrainCircuit size={12} />
          </span>
          AI Generation
        </div>

        <span className="av-workflow-arrow">→</span>

        <div className="av-workflow-step">
          <span className="av-workflow-icon">
            <AudioWaveform size={12} />
          </span>
          Refinement
        </div>

        <span className="av-workflow-arrow">→</span>

        <div className="av-workflow-step">
          <span className="av-workflow-icon">
            <Clapperboard size={12} />
          </span>
          Final Video
        </div>
      </div>
    </div>
  );
};
