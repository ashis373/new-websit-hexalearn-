
import React, { useState } from 'react';
import { getAppUrl } from '../../../services/urlHelper';
import {
  Award, Trophy, ArrowUpRight, ChevronLeft, ChevronRight
} from 'lucide-react';

type Moment = {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  badge: string;
  accentColor: string;
  highlights: string[];
  images: { src: string; alt: string; caption: string }[];
};

const moments: Moment[] = [
  {
    id: 'gala',
    title: 'Celebrations & recognitions',
    category: 'Team tradition',
    tagline: 'Celebrating great work and shared wins.',
    description:
      'An evening where the whole team comes together for awards, dinner, and celebration.',
    badge: 'CELEBRATIONS & RECOGNITIONS',
    accentColor: '#00d2d4',
    highlights: [
      'Team excellence awards',
      'Leadership updates',
      'Dinner & entertainment'
    ],
    images: [
      {
        src: '/images/life%20at%20hexalearn/Events/P-01.png',
        alt: 'HexaLearn Corporate Gala Gathering',
        caption: 'Team gala celebration'
      },
      {
        src: '/images/life%20at%20hexalearn/Awards/Pic-02.png',
        alt: 'HexaLearn Leadership Award Presentation',
        caption: 'Celebrating dedicated work'
      },
      {
        src: '/images/life%20at%20hexalearn/Events/P-02.png',
        alt: 'HexaLearn Team Excellence Honors',
        caption: 'Team honors and awards'
      },
      {
        src: '/images/life%20at%20hexalearn/Awards/Pic-04.png',
        alt: 'HexaLearn Gala Celebration Stage',
        caption: 'Gala evening celebration'
      },
      {
        src: '/images/life%20at%20hexalearn/Events/P-04.png',
        alt: 'HexaLearn Team Felicitation & Dinner',
        caption: 'Proud milestone moments'
      },
      {
        src: '/images/life%20at%20hexalearn/Events/P-06.png',
        alt: 'HexaLearn Corporate Event Ceremony',
        caption: 'Team celebration evening'
      }
    ]
  },
  {
    id: 'hackathons',
    title: 'Workshops & knowledge exchange',
    category: 'Technical R&D',
    tagline: 'Turning fresh ideas into working prototypes.',
    description:
      'Focused team sessions where engineers, designers, and creators test new ideas and build fast.',
    badge: 'WORKSHOPS & KNOWLEDGE EXCHANGE',
    accentColor: '#67C84A',
    highlights: [
      'Cross-team collaboration',
      'Creative problem solving',
      'Prototype demos'
    ],
    images: [
      { src: '/images/life%20at%20hexalearn/Workplace/Attentive-Team-in-a-Modern-Office.png', alt: 'HexaLearn Engineering Discovery Session', caption: 'Focused problem solving' },
      { src: '/images/life%20at%20hexalearn/Workplace/Bright-Indian-Office-Team-Brainstorming--01.png', alt: 'HexaLearn Cross-Practice Brainstorming', caption: 'Cross-team brainstorming' },
      { src: '/images/life%20at%20hexalearn/Workplace/Collaborative-Office-Laptop-Moment.png', alt: 'HexaLearn Agile Pair Programming', caption: 'Pair programming & building' },
      { src: '/images/life%20at%20hexalearn/Workplace/Collaborative-Training-Session-in-a-Modern-Classroom.png', alt: 'HexaLearn Technical Workshop & Sprint', caption: 'Hands-on tech learning' },
      { src: '/images/life%20at%20hexalearn/Workplace/Smiling-Team-Meeting-Around-the-Table.png', alt: 'HexaLearn Sprint Retrospective & Review', caption: 'Sprint review and planning' },
      { src: '/images/life%20at%20hexalearn/Workplace/Team-Reviewing-Laptop-Together.png', alt: 'HexaLearn Code Review & UX Audit', caption: 'UI/UX and peer review' }
    ]
  },
  {
    id: 'retreats',
    title: 'Team outings & retreats',
    category: 'Team bonding',
    tagline: 'Stepping away from screens to recharge.',
    description:
      'Outdoor trips and group activities that help us relax, connect, and build lasting friendships.',
    badge: 'TEAM OUTINGS & RETREATS',
    accentColor: '#f59e0b',
    highlights: [
      'Scenic getaways',
      'Group activities',
      'Shared memories'
    ],
    images: [
      { src: '/images/life%20at%20hexalearn/Offsite%20visits/shared-image.png', alt: 'HexaLearn Team Outdoor Offsite', caption: 'Reconnecting outdoors' },
      { src: '/images/life%20at%20hexalearn/Offsite%20visits/shared-image-(3).png', alt: 'HexaLearn Offsite Group Activity', caption: 'Team adventure and bonding' },
      { src: '/images/life%20at%20hexalearn/Offsite%20visits/shared-image-(5).png', alt: 'HexaLearn Team Gathering and Exploration', caption: 'Exploring together' },
      { src: '/images/life%20at%20hexalearn/Offsite%20visits/ov2.png', alt: 'HexaLearn Offsite Group Expedition', caption: 'Offsite wellness & fun' },
      { src: '/images/life%20at%20hexalearn/Offsite%20visits/ov8.jpeg', alt: 'HexaLearn Team Retreat Experience', caption: 'Shared journeys' },
      { src: '/images/life%20at%20hexalearn/Offsite%20visits/ov14.png', alt: 'HexaLearn Team Offsite Celebration', caption: 'Team offsite memories' }
    ]
  },
  {
    id: 'festivals',
    title: 'Festivals & togetherness',
    category: 'Community',
    tagline: 'Sharing traditions and festive joy.',
    description:
      'From traditional outfits and decor to shared meals, we celebrate the cultures that unite us.',
    badge: 'FESTIVALS & TOGETHERNESS',
    accentColor: '#ec4899',
    highlights: [
      'Festival gatherings',
      'Traditional themes',
      'Family moments'
    ],
    images: [
      { src: '/images/life%20at%20hexalearn/Fun%20moment/Picture-01.png', alt: 'HexaLearn Festive & Fun Moments', caption: 'Joyful team celebrations' },
      { src: '/images/life%20at%20hexalearn/other%20activities/P-002.png', alt: 'HexaLearn Holi Festival of Colors', caption: 'Holi festival of colors' },
      { src: '/images/life%20at%20hexalearn/Fun%20moment/Picture-07.png', alt: 'HexaLearn Team Dance & Celebration', caption: 'Festive dance & music' },
      { src: '/images/life%20at%20hexalearn/other%20activities/P-003.jpeg', alt: 'HexaLearn Milestone Office Celebrations', caption: 'Milestone celebrations' },
      { src: '/images/life%20at%20hexalearn/other%20activities/P-004.png', alt: 'HexaLearn Shared Festive Feasts', caption: 'Shared festive lunches' },
      { src: '/images/life%20at%20hexalearn/other%20activities/P-001.png', alt: 'HexaLearn Cultural Rangoli Art', caption: 'Cultural festivities' }
    ]
  }
];

export const LifeAtHexaLearnMoments: React.FC = () => {
  const [activeMomentIdx, setActiveMomentIdx] = useState(0);
  const [activeImage, setActiveImage] = useState(0);

  const active = moments[activeMomentIdx];

  const selectMoment = (idx: number) => {
    setActiveMomentIdx(idx);
    setActiveImage(0);
  };

  const changeImage = (direction: number) => {
    setActiveImage((current) =>
      (current + direction + active.images.length) % active.images.length
    );
  };

  return (
    <section className="hl-moments" id="culture-moments">
      <style>{`
        .hl-moments {
          background: #fff;
          padding: clamp(3.5rem, 5.5vw, 5rem) 0;
          overflow: hidden;
          font-family: Inter, sans-serif;
        }
        .hl-moments * { box-sizing: border-box; }
        .hl-moments .container-wide {
          width: min(1440px, calc(100% - 48px));
          margin: 0 auto;
        }
        .hl-moments .section-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 32px;
          margin-bottom: clamp(2rem, 3.5vw, 3.25rem);
        }
        .hl-moments .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          color: var(--brand-primary, #3E8F2A);
          font-size: 0.80rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 0.85rem;
          padding: 0.35rem 0.85rem;
          border-radius: var(--radius-full, 9999px);
          background-color: rgba(0, 69, 147, 0.08);
          border: 1px solid rgba(0, 69, 147, 0.18);
        }
        .hl-moments .section-head h2 {
          color: var(--brand-navy-950, #000c22);
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          line-height: 1.18;
          letter-spacing: -0.025em;
          font-weight: 800;
          max-width: 650px;
          margin: 0;
        }
        .hl-moments .section-head > p {
          max-width: 520px;
          color: var(--text-secondary, #334155);
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
          margin: 0 0 3px;
        }
        .hl-moments .showcase {
          display: grid;
          grid-template-columns: minmax(0, 1.65fr) minmax(280px, .85fr);
          gap: 24px;
          align-items: stretch;
        }
        .hl-moments .gallery-main {
          position: relative;
          height: clamp(540px, 44vw, 590px);
          min-height: 540px;
          max-height: 620px;
          border-radius: 20px;
          overflow: hidden;
          background: #001238;
          isolation: isolate;
        }
        .hl-moments .gallery-main > img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 20%;
          transition: transform .8s cubic-bezier(.2,.7,.2,1);
        }
        .hl-moments .gallery-main:hover > img {
          transform: scale(1.035);
        }
        .hl-moments .gallery-main:after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0,12,34,.02) 20%, rgba(0,12,34,.35) 60%, rgba(0,12,34,.92) 100%);
          z-index: 1;
          pointer-events: none;
        }
        .hl-moments .main-top {
          position: absolute;
          z-index: 2;
          top: 20px;
          left: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(0,18,56,.75);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,.25);
          color: #ffffff !important;
          padding: 8px 13px;
          border-radius: 30px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.4);
        }
        .hl-moments .main-bottom {
          position: absolute;
          z-index: 2;
          bottom: 26px;
          left: 28px;
          right: 95px;
          color: #ffffff !important;
          pointer-events: none;
        }
        .hl-moments .main-bottom .counter {
          color: #8ce9e9 !important;
          font-size: 11px;
          letter-spacing: .14em;
          font-weight: 800;
          text-transform: uppercase;
          margin-bottom: 7px;
          text-shadow: 0 1px 4px rgba(0,0,0,0.8);
        }
        .hl-moments .main-bottom h3 {
          font-family: var(--font-heading, "Plus Jakarta Sans", Inter, sans-serif);
          font-size: clamp(22px, 2.5vw, 28px);
          letter-spacing: -.025em;
          line-height: 1.2;
          margin: 0 0 8px;
          font-weight: 800;
          color: #ffffff !important;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.85);
        }
        .hl-moments .main-bottom p {
          font-size: 13.5px;
          color: rgba(255,255,255,.94) !important;
          line-height: 1.55;
          max-width: 540px;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-shadow: 0 1px 6px rgba(0, 0, 0, 0.8);
        }
        .hl-moments .gallery-controls {
          position: absolute;
          z-index: 3;
          right: 24px;
          bottom: 24px;
          display: flex;
          gap: 8px;
        }
        .hl-moments .gallery-controls button {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,.4);
          background: rgba(0,18,56,.65);
          backdrop-filter: blur(8px);
          color: #fff;
          display: grid;
          place-items: center;
          cursor: pointer;
          transition: .2s ease;
        }
        .hl-moments .gallery-controls button:hover {
          background: #67c84a;
          border-color: #67c84a;
          color: #001238;
        }
        .hl-moments .gallery-side {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          grid-template-rows: repeat(3, minmax(0, 1fr));
          gap: 12px;
          height: clamp(540px, 44vw, 590px);
          min-height: 540px;
          max-height: 620px;
        }
        .hl-moments .photo-tile {
          min-width: 0;
          min-height: 0;
          position: relative;
          overflow: hidden;
          border-radius: 12px;
          padding: 0;
          border: 2px solid transparent;
          background: #e8edf3;
          cursor: pointer;
          text-align: left;
        }
        .hl-moments .photo-tile.selected {
          border-color: #00aeb5;
          box-shadow: 0 0 0 2px rgba(0,210,212,.14);
        }
        .hl-moments .photo-tile img {
          display: block;
          width: 100%;
          height: 100%;
          min-height: 0;
          object-fit: cover;
          object-position: center 20%;
          transition: transform .5s ease;
        }
        .hl-moments .photo-tile:hover img {
          transform: scale(1.08);
        }
        .hl-moments .photo-tile:after {
          content: "";
          position: absolute;
          inset: 35% 0 0;
          background: linear-gradient(transparent, rgba(0,12,34,.65));
          pointer-events: none;
        }
        .hl-moments .photo-tile span {
          position: absolute;
          bottom: 11px;
          left: 11px;
          right: 8px;
          z-index: 1;
          color: white;
          font-size: 11px;
          font-weight: 700;
          line-height: 1.3;
        }
        .hl-moments .showcase-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-top: clamp(1.25rem, 2vw, 1.75rem);
          padding: 18px 0;
          border-top: 1px solid #e8edf2;
        }
        .hl-moments .meta-intro {
          max-width: 570px;
        }
        .hl-moments .meta-intro span {
          display: block;
          color: #3e8f2a;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .12em;
          text-transform: uppercase;
          margin-bottom: 7px;
        }
        .hl-moments .meta-intro strong {
          display: block;
          color: var(--brand-navy-950, #000c22);
          font-size: 18px;
          line-height: 1.35;
          font-weight: 800;
        }
        .hl-moments .highlights {
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-end;
          gap: 8px;
        }
        .hl-moments .highlight {
          border: 1px solid #e1e8ef;
          color: var(--text-secondary, #334155);
          border-radius: 30px;
          padding: 8px 13px;
          font-size: 11px;
          font-weight: 700;
          background: #fff;
        }
        .hl-moments .moment-nav {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
          margin-top: 0;
          margin-bottom: clamp(1.25rem, 2vw, 1.75rem);
        }
        .hl-moments .moment-button {
          position: relative;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 10px 14px 10px 12px;
          background: #ffffff;
          text-align: left;
          cursor: pointer;
          transition: all .22s cubic-bezier(.16, 1, .3, 1);
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 12px;
          overflow: hidden;
        }
        .hl-moments .moment-button:hover {
          border-color: #cbd5e1;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0,18,56,.06);
        }
        .hl-moments .moment-button.active {
          background: #f7faf5;
          border-color: #3e8f2a;
          box-shadow: 0 6px 20px rgba(62,143,42,.12);
        }
        .hl-moments .moment-button .btn-accent-bar {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: transparent;
          transition: background .2s ease;
        }
        .hl-moments .moment-button.active .btn-accent-bar {
          background: #3e8f2a;
        }
        .hl-moments .moment-button .btn-num-chip {
          flex-shrink: 0;
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: #f1f5f9;
          color: #475569;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .02em;
          border: 1px solid #e2e8f0;
          transition: all .2s ease;
        }
        .hl-moments .moment-button.active .btn-num-chip {
          background: #3e8f2a;
          color: #ffffff;
          border-color: #3e8f2a;
          box-shadow: 0 2px 8px rgba(62,143,42,.28);
        }
        .hl-moments .moment-button .btn-text-col {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .hl-moments .moment-button .btn-title {
          display: block;
          color: var(--brand-navy-950, #000c22);
          font-size: 13.5px;
          line-height: 1.25;
          font-weight: 800;
          
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .hl-moments .moment-button .btn-tagline {
          display: block;
          color: var(--text-secondary, #334155);
          font-size: 11px;
          line-height: 1.35;
          
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .hl-moments .moment-button .btn-arrow-chip {
          flex-shrink: 0;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #94a3b8;
          transition: all .2s ease;
        }
        .hl-moments .moment-button:hover .btn-arrow-chip {
          color: #3e8f2a;
          transform: translate(2px, -2px);
        }
        .hl-moments .moment-button.active .btn-arrow-chip {
          color: #3e8f2a;
          background: rgba(62,143,42,.1);
        }
        @media (max-width: 900px) {
          .hl-moments .section-head {
            align-items: flex-start;
            flex-direction: column;
          }
          .hl-moments .showcase {
            grid-template-columns: 1fr;
          }
          .hl-moments .gallery-main {
            height: 440px;
            min-height: 440px;
            max-height: 480px;
          }
          .hl-moments .gallery-side {
            height: 280px;
            min-height: 280px;
            grid-template-rows: repeat(2, minmax(110px, 1fr));
          }
          .hl-moments .moment-nav {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }
        }
        @media (max-width: 560px) {
          .hl-moments .container-wide {
            width: min(100% - 30px, 1440px);
          }
          .hl-moments .gallery-main {
            height: 360px;
            min-height: 360px;
            border-radius: 15px;
          }
          .hl-moments .main-top {
            top: 15px;
            left: 15px;
          }
          .hl-moments .main-bottom {
            bottom: 16px;
            left: 16px;
            right: 16px;
            padding-right: 0;
          }
          .hl-moments .main-bottom h3 {
            font-size: 20px;
          }
          .hl-moments .main-bottom p {
            font-size: 12px;
            max-width: 100%;
          }
          .hl-moments .gallery-controls {
            top: 15px;
            right: 15px;
            bottom: auto;
          }
          .hl-moments .gallery-controls button {
            width: 35px;
            height: 35px;
          }
          .hl-moments .gallery-side {
            gap: 8px;
            height: 220px;
            min-height: 220px;
          }
          .hl-moments .photo-tile span {
            font-size: 10px;
            bottom: 7px;
            left: 7px;
          }
          .hl-moments .showcase-meta {
            align-items: flex-start;
            flex-direction: column;
          }
          .hl-moments .highlights {
            justify-content: flex-start;
          }
          .hl-moments .moment-nav {
            grid-template-columns: 1fr;
            gap: 8px;
          }
          .hl-moments .moment-button {
            padding: 8px 12px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .hl-moments *,
          .hl-moments *:before,
          .hl-moments *:after {
            transition-duration: .01ms !important;
            animation-duration: .01ms !important;
          }
        }
      `}</style>

      <div className="container-wide">
        <div className="section-head">
          <div>
            <div className="eyebrow badge-pill">
              <Award size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>LIFE AT HEXALEARN</span>
            </div>
            <h2>More than work <br />Moments that bring us together</h2>
          </div>
          <p>
            Great teams grow through shared experiences.
            Explore the celebrations, creative sessions, and
            connections that shape our culture.
          </p>
        </div>

        {/* Category Navigation Cards on TOP of Image Gallery */}
        <div className="moment-nav">
          {moments.map((moment, index) => (
            <button
              type="button"
              key={moment.id}
              className={`moment-button ${activeMomentIdx === index ? 'active' : ''}`}
              onClick={() => selectMoment(index)}
              aria-pressed={activeMomentIdx === index}
            >
              <span className="btn-accent-bar" style={{ background: activeMomentIdx === index ? moment.accentColor : 'transparent' }} />
              <span className="btn-num-chip" style={{
                background: activeMomentIdx === index ? moment.accentColor : undefined,
                borderColor: activeMomentIdx === index ? moment.accentColor : undefined,
                color: activeMomentIdx === index ? '#ffffff' : undefined
              }}>
                0{index + 1}
              </span>
              <div className="btn-text-col">
                <strong className="btn-title" title={moment.title}>{moment.title}</strong>
                <small className="btn-tagline" title={moment.tagline}>{moment.tagline}</small>
              </div>
              <span className="btn-arrow-chip" style={{
                color: activeMomentIdx === index ? moment.accentColor : undefined,
                background: activeMomentIdx === index ? `${moment.accentColor}18` : undefined
              }}>
                <ArrowUpRight size={15} />
              </span>
            </button>
          ))}
        </div>

        <div className="showcase">
          <div className="gallery-main" aria-live="polite">
            <img
              key={active.images[activeImage].src}
              src={getAppUrl(active.images[activeImage].src)}
              alt={active.images[activeImage].alt}
              loading="lazy"
            />
            <div className="main-top">
              <Trophy size={14} color="#67c84a" />
              {active.badge}
            </div>
            <div className="main-bottom">
              <div className="counter">
                MOMENT {String(activeImage + 1).padStart(2, '0')}/06
              </div>
              <h3>{active.title}</h3>
              <p>{active.description}</p>
            </div>
            <div className="gallery-controls">
              <button
                type="button"
                aria-label="Previous photograph"
                onClick={() => changeImage(-1)}
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                aria-label="Next photograph"
                onClick={() => changeImage(1)}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="gallery-side" aria-label="Event photo gallery">
            {active.images.map((img, index) => (
              <button
                type="button"
                key={img.src + index}
                className={`photo-tile ${activeImage === index ? 'selected' : ''}`}
                onClick={() => setActiveImage(index)}
                aria-label={`Show ${img.caption}`}
                aria-pressed={activeImage === index}
              >
                <img src={getAppUrl(img.src)} alt={img.alt} loading="lazy" />
                {/* <span>{img.caption}</span> */}
              </button>
            ))}
          </div>
        </div>

        {/* <div className="showcase-meta">
          <div className="meta-intro">
            <span>{active.category}</span>
            <strong>{active.tagline}</strong>
          </div>
          <div className="highlights">
            {active.highlights.map((item) => (
              <span className="highlight" key={item}>{item}</span>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
};
