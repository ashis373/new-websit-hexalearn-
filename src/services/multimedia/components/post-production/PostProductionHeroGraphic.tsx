
import React from 'react';
import {
  Film,
  AudioWaveform,
  SlidersHorizontal,
  Play,
  FileVideo2,
  CheckCircle2,
  Sparkles,
  Clapperboard,
  Volume2,
  Palette,
} from 'lucide-react';

export const PostProductionHeroGraphic: React.FC = () => {
  const tracks = [
    { label: 'VIDEO 01', type: 'video', color: '#67C84A', width: '82%' },

    { label: 'AUDIO 01', type: 'audio', color: '#4ac8a2ff', width: '91%' },
  ];

  return (
    <div className="pp-hero">
      <style>{`
        .pp-hero {
          width: 100%;
          max-width: 660px;
          height: 420px;
          margin: auto;
          position: relative;
          overflow: hidden;
          border-radius: 20px;
          background:
            radial-gradient(ellipse at 48% 38%, rgba(0,210,212,.10), transparent 43%),
            linear-gradient(145deg, #0b1d35, #001024 72%);
          border: 1px solid rgba(103,200,74,.22);
          color: #eef6ff;
          font-family: Inter, Arial, sans-serif;
          box-shadow: 0 24px 65px rgba(0,18,56,.22);
        }

        .pp-hero * { box-sizing: border-box; }

        .pp-topbar {
          height: 49px;
          padding: 0 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255,255,255,.08);
          background: rgba(255,255,255,.025);
        }

        .pp-brand {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.7px;
        }

        .pp-brand-icon {
          width: 27px;
          height: 27px;
          display: grid;
          place-items: center;
          color: #67C84A;
          background: rgba(103,200,74,.12);
          border: 1px solid rgba(103,200,74,.28);
          border-radius: 8px;
        }

        .pp-status {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 9px;
          color: #a9c2d7;
          letter-spacing: .8px;
        }

        .pp-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #67C84A;
          box-shadow: 0 0 10px #67C84A;
        }

        .pp-workspace {
          height: 239px;
          padding: 13px 15px 10px;
          display: grid;
          grid-template-columns: 1.35fr .85fr;
          gap: 12px;
        }

        .pp-panel {
          min-width: 0;
          background: rgba(255,255,255,.045);
          border: 1px solid rgba(255,255,255,.09);
          border-radius: 11px;
          overflow: hidden;
        }

        .pp-panel-head {
          height: 31px;
          padding: 0 10px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255,255,255,.07);
          color: #a9bfd2;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .pp-preview {
          height: 164px;
          margin: 10px;
          position: relative;
          overflow: hidden;
          border-radius: 7px;
          background:
            linear-gradient(180deg, rgba(5,15,30,.02), rgba(5,15,30,.55)),
            linear-gradient(145deg, #244d62 0%, #547b80 36%, #d0a77b 66%, #293b43 100%);
        }

        .pp-sun {
          position: absolute;
          width: 39px;
          height: 39px;
          border-radius: 50%;
          top: 28px;
          right: 46px;
          background: #f2d39a;
          box-shadow: 0 0 32px rgba(255,215,150,.55);
        }

        .pp-mountain {
          position: absolute;
          bottom: 0;
          width: 0;
          height: 0;
          border-left: 100px solid transparent;
          border-right: 100px solid transparent;
        }

        .pp-mountain.back {
          left: -28px;
          border-bottom: 105px solid #284e59;
        }

        .pp-mountain.front {
          right: -35px;
          border-left-width: 125px;
          border-right-width: 125px;
          border-bottom: 80px solid #142f3d;
        }

        .pp-play {
          position: absolute;
          z-index: 2;
          top: 50%;
          left: 50%;
          transform: translate(-50%,-50%);
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          color: #001238;
          background: #67C84A;
          box-shadow: 0 0 25px rgba(103,200,74,.3);
        }

        .pp-preview-caption {
          position: absolute;
          left: 10px;
          bottom: 9px;
          z-index: 3;
          font-size: 8px;
          letter-spacing: 1px;
          color: #fff;
          font-weight: 700;
        }

        .pp-preview-time {
          position: absolute;
          right: 9px;
          bottom: 9px;
          z-index: 3;
          font-size: 8px;
          color: #fff;
        }

        .pp-controls {
          display: flex;
          justify-content: space-between;
          padding: 0 11px 9px;
          color: #8ea7bc;
          font-size: 8px;
        }

        .pp-side {
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .pp-grade {
          padding: 10px;
          flex: 1;
        }

        .pp-grade-title {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 9px;
          color: #dce9f5;
          font-weight: 800;
          letter-spacing: .7px;
        }

        .pp-wheels {
          display: flex;
          justify-content: space-around;
          align-items: center;
          margin-top: 13px;
        }

        .pp-wheel {
          width: 43px;
          height: 43px;
          border-radius: 50%;
          position: relative;
          background: conic-gradient(
            #e6cb72, #e47b5d, #9a6ac4,
            #4e9bd0, #65b88b, #e6cb72
          );
          box-shadow: inset 0 0 0 8px #10253b;
        }

        .pp-wheel:after {
          content: '';
          position: absolute;
          width: 5px;
          height: 5px;
          top: 50%;
          left: 50%;
          transform: translate(-50%,-50%);
          border-radius: 50%;
          background: white;
        }

        .pp-wheel-label {
          text-align: center;
          margin-top: 5px;
          font-size: 7px;
          color: #8fa9bd;
        }

        .pp-audio {
          padding: 9px 10px;
          height: 78px;
        }

        .pp-audio-bars {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 34px;
          margin-top: 5px;
          gap: 2px;
        }

        .pp-audio-bars span {
          flex: 1;
          min-width: 2px;
          border-radius: 3px;
          background: linear-gradient(180deg,#00D2D4,#67C84A);
          animation: pp-wave 1.2s ease-in-out infinite alternate;
        }

        .pp-audio-bars span:nth-child(3n) { animation-delay: -.5s; }
        .pp-audio-bars span:nth-child(2n) { animation-delay: -.8s; }

        @keyframes pp-wave {
          from { transform: scaleY(.45); opacity: .65; }
          to { transform: scaleY(1); opacity: 1; }
        }

        .pp-timeline {
          margin: 0 15px;
          height: 76px;
          padding: 8px 10px;
          border-radius: 10px;
          background: rgba(255,255,255,.035);
          border: 1px solid rgba(255,255,255,.08);
        }

        .pp-timeline-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 7px;
          font-size: 8px;
          color: #a8bfd3;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .pp-track {
          height: 9px;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 4px;
        }

        .pp-track-label {
          width: 57px;
          flex-shrink: 0;
          font-size: 6px;
          color: #7791a8;
          letter-spacing: .5px;
        }

        .pp-track-line {
          height: 6px;
          flex: 1;
          position: relative;
          border-radius: 3px;
          background: rgba(255,255,255,.07);
          overflow: hidden;
        }

        .pp-track-fill {
          height: 100%;
          border-radius: 3px;
          position: relative;
        }

        .pp-track-fill:after {
          content: '';
          position: absolute;
          right: 0;
          top: 0;
          width: 2px;
          height: 100%;
          background: rgba(255,255,255,.8);
        }

        .pp-bottom {
          height: 42px;
          padding: 7px 15px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .pp-quality {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #9db4c8;
          font-size: 8px;
          letter-spacing: .7px;
        }

        .pp-quality svg { color: #67C84A; }

        .pp-export {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 220px;
          padding: 8px 12px;
          border-radius: 9px;
          border: 1px solid rgba(103,200,74,.48);
          background: linear-gradient(105deg,rgba(103,200,74,.17),rgba(0,210,212,.09));
          box-shadow: 0 0 22px rgba(103,200,74,.08);
        }

        .pp-export-icon {
          width: 30px;
          height: 30px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          border-radius: 7px;
          color: #001238;
          background: #67C84A;
        }

        .pp-export-copy {
          flex: 1;
          min-width: 0;
        }

        .pp-export-title {
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1.2px;
          color: #dfffd3;
        }

        .pp-export-sub {
          margin-top: 3px;
          font-size: 7px;
          color: #9bb7c7;
          letter-spacing: .5px;
        }

        .pp-export-check {
          color: #67C84A;
        }

        @media (max-width: 520px) {
          .pp-hero {
            height: auto;
            min-height: 420px;
            border-radius: 14px;
          }
          .pp-workspace {
            grid-template-columns: 1.2fr .8fr;
            gap: 7px;
            padding: 10px;
          }
          .pp-preview { height: 150px; margin: 7px; }
          .pp-timeline { margin: 0 10px; }
          .pp-bottom { padding: 7px 10px; }
          .pp-export { min-width: 0; padding: 7px; gap: 6px; }
          .pp-export-title { font-size: 8px; }
          .pp-export-sub { font-size: 6px; }
          .pp-quality { font-size: 7px; }
        }

        @media (max-width: 360px) {
          .pp-workspace { grid-template-columns: 1fr; height: auto; }
          .pp-side { display: grid; grid-template-columns: 1fr 1fr; }
          .pp-grade { min-height: 105px; }
          .pp-audio { height: auto; }
          .pp-timeline { margin-top: 10px; }
          .pp-bottom { height: auto; flex-wrap: wrap; }
          .pp-export { width: 100%; }
        }

        @media (prefers-reduced-motion: reduce) {
          .pp-audio-bars span { animation: none; }
        }
      `}</style>

      {/* Header */}
      <div className="pp-topbar">
        <div className="pp-brand">
          <span className="pp-brand-icon"><Clapperboard size={15} /></span>
          POST PRODUCTION STUDIO
        </div>
        <div className="pp-status">
          <span className="pp-dot" />
          PROJECT ACTIVE
        </div>
      </div>

      {/* Editing workspace */}
      <div className="pp-workspace">
        <div className="pp-panel">
          <div className="pp-panel-head">
            <span>01/CINEMATIC PREVIEW</span>
            <Film size={13} color="#67C84A" />
          </div>

          <div className="pp-preview">
            <div className="pp-sun" />
            <div className="pp-mountain back" />
            <div className="pp-mountain front" />
            <div className="pp-play"><Play size={17} fill="currentColor" /></div>
            <div className="pp-preview-caption">VISUAL STORYTELLING</div>
            <div className="pp-preview-time">00:42/02:18</div>
          </div>

          <div className="pp-controls">
            <span>4K PREVIEW</span>
            <span>24 FPS</span>
            <span>16:9 FORMAT</span>
          </div>
        </div>

        <div className="pp-side">
          <div className="pp-panel pp-grade">
            <div className="pp-grade-title">
              <Palette size={13} color="#67C84A" />
              COLOUR GRADING
            </div>
            <div className="pp-wheels">
              {['SHADOWS', 'MIDTONES', 'HIGHLIGHTS'].map((item) => (
                <div key={item}>
                  <div className="pp-wheel" />
                  <div className="pp-wheel-label">{item}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="pp-panel pp-audio">
            <div className="pp-grade-title">
              <Volume2 size={13} color="#00D2D4" />
              AUDIO MASTERING
              <span style={{ marginLeft: 'auto', color: '#67C84A' }}>-6.2 DB</span>
            </div>
            <div className="pp-audio-bars">
              {Array.from({ length: 28 }).map((_, i) => (
                <span
                  key={i}
                  style={{ height: `${9 + ((i * 17 + 13) % 25)}px` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Multitrack timeline */}
      <div className="pp-timeline">
        <div className="pp-timeline-head">
          <span><SlidersHorizontal size={10} style={{ verticalAlign: 'middle' }} /> MULTITRACK TIMELINE</span>
          <span>4 LAYERS · SYNCED</span>
        </div>

        {tracks.map((track) => (
          <div className="pp-track" key={track.label}>
            <span className="pp-track-label">{track.label}</span>
            <div className="pp-track-line">
              <div
                className="pp-track-fill"
                style={{
                  width: track.width,
                  background: track.color,
                  opacity: track.type === 'audio' ? 0.8 : 0.95,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Final delivery */}
      <div className="pp-bottom">
        <div className="pp-quality">
          <CheckCircle2 size={13} />
          BROADCAST READY
        </div>

        <div className="pp-export">
          <div className="pp-export-icon">
            <FileVideo2 size={19} />
          </div>
          <div className="pp-export-copy">
            <div className="pp-export-title">FINAL EXPORT</div>
            <div className="pp-export-sub">4K UHD · H.264 · READY TO DELIVER</div>
          </div>
          <div className="pp-export-check">
            <CheckCircle2 size={18} />
          </div>
        </div>
      </div>
    </div>
  );
};
