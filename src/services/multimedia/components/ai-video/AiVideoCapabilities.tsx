
import React from 'react';
import {
  Layers,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
  AudioWaveform,
  Languages,
  Clapperboard,
  Network,
  WandSparkles,
  Video,
  Orbit,
  Cpu,
  Bot,
} from 'lucide-react';

interface AiVideoCapabilitiesProps {
  onStartProject?: () => void;
}

export const AiVideoCapabilities: React.FC<AiVideoCapabilitiesProps> = ({
  onStartProject,
}) => {
  const offerings = [
    {
      number: '01',
      title: 'AI-assisted concept development',
      desc: 'Explore visual directions, storyboard options, script variations, and rapid creative treatments.',
      deliverables: [
        'AI-assisted script variations',
        'Visual moodboards & style options',
        'Rapid storyboard concepts',
      ],
      milestone: 'Creative direction & script sign-off',
      tag: 'AI IDEATION',
      visual: 'network',
    },
    {
      number: '02',
      title: 'AI-generated visuals',
      desc: 'Develop suitable background visual elements, synthetic scenery, and illustrative b-roll for approved creative concepts.',
      deliverables: [
        'High-resolution synthetic visuals',
        'AI-generated background plates',
        'Visual b-roll library',
      ],
      milestone: 'Visual consistency & licensing review',
      tag: 'GENERATIVE VISUALS',
      visual: 'visual',
    },
    {
      number: '03',
      title: 'AI-assisted narration',
      desc: 'Explore studio-grade neural voice generation and narration workflows for rapid updates and high-volume modules.',
      deliverables: [
        'Multi-accent voice generation',
        'Dynamic text-to-speech audio tracks',
        'Emotion-calibrated voice pacing',
      ],
      milestone: 'Voice fidelity & pronunciation check',
      tag: 'VOICE SYNTHESIS',
      visual: 'voice',
    },
    {
      number: '04',
      title: 'Content localization',
      desc: 'Translate video scripts, generate accurate multilingual subtitles, and adapt narration for international workforces.',
      deliverables: [
        'Automated multilingual subtitles (SRT/VTT)',
        'Lip-sync adjusted localized cuts',
        'Regionalized screen text graphics',
      ],
      milestone: 'Linguistic review & compliance approval',
      tag: 'MULTILINGUAL AI',
      visual: 'language',
    },
    {
      number: '05',
      title: 'Video variations',
      desc: 'Develop targeted variations for different audiences, social channels, or personalized communication needs.',
      deliverables: [
        'Multi-format social cuts (16:9, 9:16, 1:1)',
        'Persona-customized video versions',
        'A/B test creative variations',
      ],
      milestone: 'Multi-variation export verification',
      tag: 'VIDEO GENERATION',
      visual: 'video',
    },
  ];

  const renderVisual = (type: string) => {
    if (type === 'network') {
      return (
        <div className="aiv-network">
          <div className="aiv-network-ring ring-one" />
          <div className="aiv-network-ring ring-two" />
          <div className="aiv-network-core"><Network size={34} /></div>
          <span className="network-node node-one" title="AI Model"><Bot size={15} /></span>
          <span className="network-node node-two"><WandSparkles size={15} /></span>
          <span className="network-node node-three"><Orbit size={15} /></span>
          <span className="network-node node-four"><Layers size={15} /></span>
          <div className="network-caption">GENERATIVE AI ENGINE</div>
        </div>
      );
    }

    if (type === 'visual') {
      return (
        <div className="aiv-visual-demo">
          <div className="visual-frame">
            <div className="visual-sun" />
            <div className="visual-mountain mountain-one" />
            <div className="visual-mountain mountain-two" />
            <div className="visual-ground" />
            <span className="visual-ai-label"><Bot size={12} /> AI RENDER</span>
          </div>
          <div className="visual-controls">
            <span>STYLE TRANSFER</span>
            <div className="visual-control-line"><i /></div>
            <span>4K OUTPUT</span>
          </div>
        </div>
      );
    }

    if (type === 'voice') {
      return (
        <div className="aiv-voice-demo">
          <div className="voice-orb"><AudioWaveform size={32} /></div>
          <div className="voice-wave">
            {Array.from({ length: 25 }).map((_, i) => (
              <i key={i} style={{ height: `${12 + Math.abs(Math.sin(i * 0.75)) * 47}px` }} />
            ))}
          </div>
          <span>NEURAL VOICE SYNTHESIS</span>
        </div>
      );
    }

    if (type === 'language') {
      return (
        <div className="aiv-language-demo">
          <div className="language-box">
            <span>EN</span>
            <strong>Hello, world.</strong>
          </div>
          <div className="language-connector"><ArrowUpRight size={18} /></div>
          <div className="language-box translated">
            <span>ES</span>
            <strong>Hola, mundo.</strong>
          </div>
          <div className="language-caption"><Languages size={14} /> AI LANGUAGE ADAPTATION</div>
        </div>
      );
    }

    return (
      <div className="aiv-video-demo">
        <div className="video-screen">
          <div className="video-screen-shape" />
          <div className="video-play"><Video size={23} /></div>
          <span>AI VIDEO OUTPUT</span>
        </div>
        <div className="video-format-list">
          <span>16:9</span><span>9:16</span><span>1:1</span>
        </div>
      </div>
    );
  };

  return (
    <section className="aiv-capabilities" id="section-capabilities">
      <div className="aiv-container">
        <header className="aiv-header">
          <div className="badge-pill aiv-eyebrow">
            <Layers size={14} />
            <span>OUR CAPABILITIES</span>
          </div>

          <div className="aiv-heading-layout">
            <div>
              <h2>AI-assisted video capabilities</h2>
              <p>
                Combine production efficiency with human creative control,
                using AI where it adds measurable value while retaining
                rigorous quality oversight.
              </p>
            </div>

            <div className="aiv-header-decoration" aria-label="AI-powered video production">
              <div className="aiv-ai-chip">
                <Cpu size={25} />
                <span className="aiv-chip-node chip-node-one" />
                <span className="aiv-chip-node chip-node-two" />
                <span className="aiv-chip-node chip-node-three" />
                <span className="aiv-chip-node chip-node-four" />
              </div>
              <span>AI-POWERED<br />VIDEO PRODUCTION</span>
            </div>
          </div>
        </header>

        <div className="aiv-grid">
          {offerings.map((item, index) => (
            <article
              key={item.number}
              className={`aiv-card ${index === 0 ? 'aiv-card-featured' : ''}`}
            >
              <div className="aiv-card-top">
                <span className="aiv-card-number">{item.number}</span>
                <span className="aiv-card-tag">{item.tag}</span>
              </div>

              <div className="aiv-card-visual">
                {renderVisual(item.visual)}
              </div>

              <div className="aiv-card-content">
                <h3>{item.title}</h3>
                <p className="aiv-card-description">{item.desc}</p>

                <div className="aiv-deliverables">
                  <span className="aiv-deliverables-title">Key deliverables</span>
                  {item.deliverables.map((deliverable) => (
                    <div className="aiv-deliverable" key={deliverable}>
                      <CheckCircle2 size={15} />
                      <span>{deliverable}</span>
                    </div>
                  ))}
                </div>

                <div className="aiv-milestone">
                  <span className="aiv-milestone-dot" />
                  <div>
                    <small>Quality checkpoint</small>
                    <strong>{item.milestone}</strong>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {onStartProject && (
          <div className="aiv-footer">
            <div>
              <span>AI-ENABLED. HUMAN-LED.</span>
              <p>Creative technology with production quality at every stage.</p>
            </div>
            <button type="button" onClick={onStartProject}>
              Discuss your project <ArrowUpRight size={17} />
            </button>
          </div>
        )}
      </div>

      <style>{`
        .aiv-capabilities {
          padding: clamp(3.5rem, 5.5vw, 5rem) 1.5rem;
          background: #ffffff;
          border-bottom: 1px solid #e2e8f0;
          overflow: hidden;
        }

        .aiv-container {
          max-width: 1280px;
          margin: 0 auto;
        }

        .aiv-header {
          margin-bottom: 2.5rem;
        }

        /* Keep the original badge appearance */
        .aiv-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin: 0 0 1rem;
          color: var(--brand-blue-600, #004593);
          font-size: 0.8rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .aiv-heading-layout {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 2rem;
        }

        .aiv-heading-layout > div:first-child {
          max-width: 790px;
        }

        .aiv-heading-layout h2 {
          margin: 0 0 0.85rem;
          color: #001238;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -0.025em;
        }

        .aiv-heading-layout p {
          max-width: 780px;
          margin: 0;
          color: #475569;
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
        }

        /* AI chip graphic */
        .aiv-header-decoration {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          gap: 12px;
          padding: 0;
          border: 0;
          border-radius: 0;
          background: transparent;
        }

        .aiv-ai-chip {
          position: relative;
          display: grid;
          place-items: center;
          width: 48px;
          height: 48px;
          border: 1px solid #b9dcae;
          border-radius: 12px;
          background: #f2f9ee;
          color: #3E8F2A;
        }

        .aiv-ai-chip::before,
        .aiv-ai-chip::after {
          content: "";
          position: absolute;
          background: #67C84A;
        }

        .aiv-ai-chip::before {
          top: -5px;
          bottom: -5px;
          left: 50%;
          width: 1px;
          opacity: 0.6;
        }

        .aiv-ai-chip::after {
          top: 50%;
          right: -5px;
          left: -5px;
          height: 1px;
          opacity: 0.6;
        }

        .aiv-chip-node {
          position: absolute;
          z-index: 2;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #00D2D4;
        }

        .chip-node-one { top: -3px; left: 9px; }
        .chip-node-two { top: -3px; right: 9px; }
        .chip-node-three { bottom: -3px; left: 9px; }
        .chip-node-four { right: 9px; bottom: -3px; }

        .aiv-header-decoration > span:last-child {
          color: #001238;
          font-size: 0.66rem;
          font-weight: 800;
          line-height: 1.5;
          letter-spacing: 0.05em;
        }

        /* Three columns: featured card occupies the first column and two rows */
        .aiv-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          grid-template-rows: repeat(2, minmax(0, auto));
          gap: 18px;
          align-items: stretch;
        }

        .aiv-card {
          position: relative;
          display: flex;
          flex-direction: column;
          min-width: 0;
          overflow: hidden;
          border: 1px solid #17365a;
          border-radius: 13px;
          background: linear-gradient(150deg, #092747 0%, #001238 65%, #000c22 100%);
          color: #ffffff;
          box-shadow: 0 8px 22px rgba(0, 18, 56, 0.09);
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }

        .aiv-card:first-child {
          grid-column: 1;
          grid-row: 1 / span 2;
        }

        .aiv-card:nth-child(2) { grid-column: 2; grid-row: 1; }
        .aiv-card:nth-child(3) { grid-column: 3; grid-row: 1; }
        .aiv-card:nth-child(4) { grid-column: 2; grid-row: 2; }
        .aiv-card:nth-child(5) { grid-column: 3; grid-row: 2; }

        .aiv-card:hover {
          transform: translateY(-5px);
          border-color: #67C84A;
          box-shadow: 0 17px 36px rgba(0, 18, 56, 0.16);
        }

        .aiv-card-featured {
          border-color: rgba(103, 200, 74, 0.65);
          background: linear-gradient(145deg, #103b43, #001b39 65%, #000c22);
        }

        .aiv-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          padding: 1.2rem 1.3rem 0;
        }

        .aiv-card-number {
          color: #67C84A;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 1.25rem;
          font-weight: 800;
        }

        .aiv-card-tag {
          padding: 6px 9px;
          border: 1px solid rgba(0, 210, 212, 0.25);
          border-radius: 4px;
          background: rgba(0, 210, 212, 0.07);
          color: #72e1df;
          font-size: 0.58rem;
          font-weight: 800;
          letter-spacing: 0.07em;
        }

        .aiv-card-visual {
          display: grid;
          place-items: center;
          min-height: 180px;
          margin: 0.2rem 1rem 0;
          border-bottom: 1px solid rgba(148, 163, 184, 0.17);
        }

        .aiv-card-featured .aiv-card-visual {
          min-height: 250px;
          flex: 1;
        }

        .aiv-network,
        .aiv-visual-demo,
        .aiv-voice-demo,
        .aiv-language-demo,
        .aiv-video-demo {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          height: 165px;
        }

        .aiv-card-featured .aiv-network {
          height: 250px;
        }

        .aiv-network-ring {
          position: absolute;
          border: 1px solid rgba(0, 210, 212, 0.3);
          border-radius: 50%;
          transform: rotate(-25deg);
        }

        .ring-one { width: 150px; height: 85px; }
        .ring-two {
          width: 175px;
          height: 110px;
          transform: rotate(55deg);
          border-color: rgba(103, 200, 74, 0.4);
        }

        .aiv-network-core {
          display: grid;
          place-items: center;
          width: 66px;
          height: 66px;
          border: 1px solid rgba(103, 200, 74, 0.6);
          border-radius: 18px;
          background: #123c45;
          color: #67C84A;
          box-shadow: 0 0 35px rgba(103, 200, 74, 0.17);
          animation: aivGlow 3s ease-in-out infinite;
        }

        .network-node {
          position: absolute;
          display: grid;
          place-items: center;
          width: 31px;
          height: 31px;
          border: 1px solid rgba(0, 210, 212, 0.4);
          border-radius: 9px;
          background: #0b2a48;
          color: #00D2D4;
        }

        .node-one { top: 15px; left: calc(50% - 100px); }
        .node-two { top: 20px; right: calc(50% - 100px); }
        .node-three { bottom: 18px; left: calc(50% - 95px); }
        .node-four { bottom: 15px; right: calc(50% - 95px); }

        .network-caption {
          position: absolute;
          bottom: 0;
          color: #8fa9bd;
          font-size: 0.57rem;
          font-weight: 800;
          letter-spacing: 0.12em;
        }

        .visual-frame {
          position: relative;
          width: 190px;
          height: 115px;
          overflow: hidden;
          border: 1px solid rgba(0, 210, 212, 0.45);
          border-radius: 7px;
          background: linear-gradient(150deg, #164f61, #122b50 60%, #1c3550);
        }

        .visual-sun {
          position: absolute;
          top: 17px;
          right: 35px;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #67C84A;
          box-shadow: 0 0 22px rgba(103, 200, 74, 0.5);
        }

        .visual-mountain {
          position: absolute;
          bottom: 14px;
          width: 130px;
          height: 80px;
          border-radius: 12px 12px 0 0;
          transform: rotate(45deg);
        }

        .mountain-one {
          left: 3px;
          background: linear-gradient(135deg, #3E8F2A, #0c443d);
        }

        .mountain-two {
          right: -30px;
          bottom: 2px;
          background: linear-gradient(135deg, #00a6aa, #164e68);
        }

        .visual-ground {
          position: absolute;
          right: 0;
          bottom: 0;
          left: 0;
          height: 25px;
          background: linear-gradient(90deg, #0a483f, #0d756e);
        }

        .visual-ai-label {
          position: absolute;
          top: 8px;
          left: 8px;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 5px;
          color: white;
          font-size: 0.56rem;
          font-weight: 800;
        }

        .visual-controls {
          position: absolute;
          right: 10%;
          bottom: 2px;
          left: 10%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #8fa9bd;
          font-size: 0.55rem;
          font-weight: 800;
          letter-spacing: 0.05em;
        }

        .visual-control-line {
          width: 45px;
          height: 3px;
          border-radius: 10px;
          background: #23425d;
        }

        .visual-control-line i {
          display: block;
          width: 70%;
          height: 100%;
          border-radius: inherit;
          background: #67C84A;
        }

        .aiv-voice-demo { flex-direction: column; gap: 15px; }

        .voice-orb {
          display: grid;
          place-items: center;
          width: 52px;
          height: 52px;
          border: 1px solid rgba(0, 210, 212, 0.5);
          border-radius: 50%;
          background: rgba(0, 210, 212, 0.09);
          color: #00D2D4;
          box-shadow: 0 0 28px rgba(0, 210, 212, 0.1);
        }

        .voice-wave {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 3px;
          height: 50px;
        }

        .voice-wave i {
          display: block;
          width: 3px;
          border-radius: 5px;
          background: linear-gradient(to top, #3E8F2A, #00D2D4);
          opacity: 0.85;
        }

        .aiv-voice-demo > span {
          color: #8fa9bd;
          font-size: 0.57rem;
          font-weight: 800;
          letter-spacing: 0.1em;
        }

        .aiv-language-demo {
          gap: 10px;
          flex-wrap: wrap;
          align-content: center;
        }

        .language-box {
          display: flex;
          flex-direction: column;
          gap: 8px;
          width: 105px;
          padding: 12px;
          border: 1px solid rgba(0, 210, 212, 0.35);
          border-radius: 8px;
          background: rgba(0, 210, 212, 0.06);
        }

        .language-box span {
          color: #00D2D4;
          font-size: 0.62rem;
          font-weight: 800;
        }

        .language-box strong {
          color: #ffffff;
          font-size: 0.73rem;
        }

        .language-box.translated {
          border-color: rgba(103, 200, 74, 0.4);
          background: rgba(103, 200, 74, 0.07);
        }

        .language-box.translated span { color: #67C84A; }
        .language-connector { color: #67C84A; }

        .language-caption {
          position: absolute;
          bottom: 0;
          display: flex;
          align-items: center;
          gap: 6px;
          color: #8fa9bd;
          font-size: 0.56rem;
          font-weight: 800;
          letter-spacing: 0.08em;
        }

        .aiv-video-demo { flex-direction: column; gap: 12px; }

        .video-screen {
          position: relative;
          display: grid;
          place-items: center;
          width: 165px;
          height: 95px;
          overflow: hidden;
          border: 1px solid rgba(103, 200, 74, 0.4);
          border-radius: 7px;
          background: linear-gradient(135deg, #16445a, #0d2445 65%, #152c4c);
        }

        .video-screen-shape {
          position: absolute;
          top: 6px;
          left: calc(50% - 60px);
          width: 120px;
          height: 48px;
          border: 1px solid rgba(0, 210, 212, 0.35);
          border-radius: 50%;
          transform: rotate(-15deg);
          pointer-events: none;
        }

        .video-play {
          position: relative;
          z-index: 1;
          display: grid;
          place-items: center;
          width: 40px;
          height: 40px;
          border: 1px solid rgba(103, 200, 74, 0.7);
          border-radius: 50%;
          background: rgba(0, 18, 56, 0.85);
          color: #67C84A;
        }

        .video-screen > span {
          position: absolute;
          bottom: 5px;
          left: 9px;
          color: #b8c7d9;
          font-size: 0.52rem;
          font-weight: 800;
          letter-spacing: 0.04em;
          z-index: 2;
        }

        .video-format-list { display: flex; gap: 7px; }

        .video-format-list span {
          padding: 5px 10px;
          border: 1px solid rgba(0, 210, 212, 0.25);
          border-radius: 4px;
          color: #b8c7d9;
          font-size: 0.6rem;
          font-weight: 800;
        }

        .aiv-card-content {
          display: flex;
          flex-direction: column;
          flex: 1;
          padding: 1.3rem;
        }

        .aiv-card-content h3 {
          margin: 0 0 0.65rem;
          color: #ffffff;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 1.2rem;
          font-weight: 800;
          line-height: 1.3;
        }

        .aiv-card-description {
          margin: 0 0 1.2rem;
          color: #c1cede;
          font-size: 0.88rem;
          line-height: 1.65;
        }

        .aiv-deliverables {
          display: grid;
          gap: 0.7rem;
          padding-top: 1.1rem;
          border-top: 1px solid rgba(148, 163, 184, 0.2);
        }

        .aiv-deliverables-title {
          margin-bottom: 0.2rem;
          color: #91a4ba;
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .aiv-deliverable {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          color: #e1eaf3;
          font-size: 0.81rem;
          font-weight: 600;
          line-height: 1.5;
        }

        .aiv-deliverable svg {
          flex-shrink: 0;
          margin-top: 2px;
          color: #67C84A;
        }

        .aiv-milestone {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-top: auto;
          padding: 1rem 0 0;
        }

        .aiv-milestone-dot {
          width: 7px;
          height: 7px;
          flex-shrink: 0;
          margin-top: 5px;
          border-radius: 50%;
          background: #67C84A;
          box-shadow: 0 0 0 4px rgba(103, 200, 74, 0.12);
        }

        .aiv-milestone > div {
          display: grid;
          gap: 4px;
        }

        .aiv-milestone small {
          color: #67C84A;
          font-size: 0.62rem;
          font-weight: 800;
          letter-spacing: 0.07em;
          text-transform: uppercase;
        }

        .aiv-milestone strong {
          color: #dce8f4;
          font-size: 0.76rem;
          line-height: 1.5;
        }

        .aiv-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1.5rem;
          margin-top: 1.5rem;
          padding: 1.35rem 1.5rem;
          border: 1px solid #dbe3ec;
          border-radius: 12px;
          background: #f8fafc;
        }

        .aiv-footer > div > span {
          color: #3E8F2A;
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.07em;
        }

        .aiv-footer p {
          margin: 6px 0 0;
          color: #475569;
          font-size: 0.88rem;
          line-height: 1.5;
        }

        /* Keep existing site button styles */
        .aiv-footer button {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          flex-shrink: 0;
          cursor: pointer;
        }

        @keyframes aivGlow {
          0%, 100% { box-shadow: 0 0 20px rgba(103, 200, 74, 0.12); }
          50% { box-shadow: 0 0 38px rgba(0, 210, 212, 0.23); }
        }

        @media (max-width: 1000px) {
          .aiv-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-template-rows: auto;
          }

          .aiv-card:first-child,
          .aiv-card:nth-child(n) {
            grid-column: auto;
            grid-row: auto;
          }

          .aiv-card:first-child {
            grid-column: 1 / -1;
          }

          .aiv-card-featured .aiv-card-visual {
            min-height: 220px;
          }

          .aiv-header-decoration {
            display: none;
          }
        }

        @media (max-width: 620px) {
          .aiv-capabilities {
            padding: 3.5rem 1rem;
          }

          .aiv-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .aiv-card:first-child {
            grid-column: auto;
          }

          .aiv-heading-layout {
            display: block;
          }

          .aiv-heading-layout p {
            font-size: 0.96rem;
          }

          .aiv-card-visual,
          .aiv-card-featured .aiv-card-visual {
            min-height: 180px;
          }

          .aiv-footer {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .aiv-card,
          .aiv-network-core {
            transition: none;
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};
