
import React from 'react';
import { getAppUrl } from '../../../services/urlHelper';
import {
  GraduationCap,
  Code2,
  Palette,
  TrendingUp,
  ShieldCheck,
  ArrowUpRight,
  Users,
  CheckCircle2,
} from 'lucide-react';

const practices = [
  {
    id: 'learning',
    number: '01',
    name: 'eLearning & LXD',
    icon: GraduationCap,
    color: '#00aeb5',
  },
  {
    id: 'engineering',
    number: '02',
    name: 'Software Engineering',
    icon: Code2,
    color: '#3e8f2a',
  },
  {
    id: 'creative',
    number: '03',
    name: 'Multimedia',
    icon: Palette,
    color: '#8060d8',
  },
  {
    id: 'growth',
    number: '04',
    name: 'Digital Growth',
    icon: TrendingUp,
    color: '#b77916',
  },
  {
    id: 'quality',
    number: '05',
    name: 'Quality Assurance',
    icon: ShieldCheck,
    color: '#11966b',
  },
];

export const LifeAtHexaLearnCollaboration: React.FC = () => {
  return (
    <section className="hl-collab-visual" id="collaboration">
      <style>{`
        .hl-collab-visual {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: clamp(3.5rem, 5.5vw, 5rem) 0;
          background: #fff;
          color: var(--brand-navy-950, #000c22);
          font-family: Inter, sans-serif;
        }

        .hl-collab-visual *,
        .hl-collab-visual *::before,
        .hl-collab-visual *::after {
          box-sizing: border-box;
        }

        .hl-collab-visual .collab-wrap {
          width: min(1280px, calc(100% - 48px));
          margin: 0 auto;
        }

        /* Compact heading */

        .hl-collab-visual .collab-heading {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 30px;
          margin-bottom: 30px;
        }

        .hl-collab-visual .collab-heading-left {
          max-width: 660px;
        }

        .hl-collab-visual .collab-eyebrow {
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

        .hl-collab-visual .collab-eyebrow svg {
          color: var(--brand-primary, #3E8F2A);
        }

        .hl-collab-visual .collab-heading h2 {
          margin: 0;
          color: var(--brand-navy-950, #000c22);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          letter-spacing: -0.025em;
          line-height: 1.18;
        }

        .hl-collab-visual .collab-heading h2 span {
          color: #48a638;
        }

        .hl-collab-visual .collab-heading p {
          max-width: 480px;
          margin: 0 0 3px;
          color: var(--text-secondary, #334155);
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
        }

        /* Compact practice panel */

        .hl-collab-visual .collab-panel {
          position: relative;
          overflow: hidden;
          padding: 22px 22px 18px;
          border: 1px solid #e8eef1;
          border-radius: 17px;
          background:
            radial-gradient(circle at 50% 0%, rgba(103,200,74,.07), transparent 45%),
            #fbfcfd;
        }

        .hl-collab-visual .collab-panel::before {
          content: '';
          position: absolute;
          width: 260px;
          height: 260px;
          top: -190px;
          left: 50%;
          transform: translateX(-50%);
          border-radius: 50%;
          background: rgba(0,174,181,.07);
          filter: blur(35px);
          pointer-events: none;
        }

        /* Brand identity */

        .hl-collab-visual .collab-brand {
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: center;
          margin-bottom: 19px;
        }

        .hl-collab-visual .collab-brand-inner {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 7px 16px;
          border: 1px solid #dfe9e2;
          border-radius: 100px;
          background: #fff;
          box-shadow: 0 4px 15px rgba(0,18,56,.045);
        }

        .hl-collab-visual .collab-brand-inner img {
          width: 23px;
          height: 23px;
          object-fit: contain;
        }

        .hl-collab-visual .collab-brand-inner strong {
          color: #001238;
          font-size: 12px;
          font-weight: 800;
        }

        .hl-collab-visual .collab-brand-inner span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #67c84a;
          box-shadow: 0 0 0 4px rgba(103,200,74,.12);
        }

        /* Connected horizontal layout */

        .hl-collab-visual .collab-practices {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
        }

        .hl-collab-visual .collab-practice {
          --practice-color: #3e8f2a;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          min-width: 0;
          padding: 4px 12px 5px;
          text-decoration: none;
          transition: transform .25s ease;
        }

        /* Connection line */

        .hl-collab-visual .collab-practices::before {
          content: '';
          position: absolute;
          top: 24px;
          left: 10%;
          right: 10%;
          height: 1px;
          background: linear-gradient(
            90deg,
            #00aeb5,
            #3e8f2a,
            #8060d8,
            #b77916,
            #11966b
          );
          opacity: .45;
        }

        .hl-collab-visual .collab-icon {
          position: relative;
          z-index: 2;
          display: grid;
          place-items: center;
          width: 49px;
          height: 49px;
          margin-bottom: 11px;
          border: 1px solid color-mix(in srgb, var(--practice-color) 24%, white);
          border-radius: 14px;
          color: var(--practice-color);
          background: #fff;
          box-shadow: 0 5px 15px rgba(0,18,56,.055);
          transition:
            transform .3s ease,
            background .3s ease,
            box-shadow .3s ease;
        }

        .hl-collab-visual .collab-practice:hover .collab-icon {
          transform: translateY(-5px);
          background: color-mix(in srgb, var(--practice-color) 8%, white);
          box-shadow: 0 9px 22px rgba(0,18,56,.1);
        }

        .hl-collab-visual .collab-number {
          color: var(--practice-color);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .12em;
          margin-bottom: 5px;
        }

        .hl-collab-visual .collab-practice strong {
          max-width: 175px;
          color: var(--brand-navy-950, #000c22);
          font-size: 12px;
          font-weight: 750;
          line-height: 1.45;
        }

        .hl-collab-visual .collab-practice::after {
          content: '';
          position: absolute;
          top: 20px;
          right: -3px;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--practice-color);
          opacity: .8;
        }

        .hl-collab-visual .collab-practice:last-child::after {
          display: none;
        }

        /* Bottom message */

        .hl-collab-visual .collab-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 17px;
          padding-top: 14px;
          border-top: 1px solid #e9eef1;
          color: var(--text-secondary, #334155);
          font-size: 11px;
          font-weight: 650;
        }

        .hl-collab-visual .collab-footer svg {
          color: #4aa43b;
        }

        .hl-collab-visual .collab-footer .footer-arrow {
          margin-left: 3px;
        }

        /* Reveal animation */

        @keyframes collabReveal {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hl-collab-visual .collab-practice {
          animation: collabReveal .55s ease both;
        }

        .hl-collab-visual .collab-practice:nth-child(2) {
          animation-delay: .07s;
        }

        .hl-collab-visual .collab-practice:nth-child(3) {
          animation-delay: .14s;
        }

        .hl-collab-visual .collab-practice:nth-child(4) {
          animation-delay: .21s;
        }

        .hl-collab-visual .collab-practice:nth-child(5) {
          animation-delay: .28s;
        }

        /* Tablet */

        @media (max-width: 900px) {
          .hl-collab-visual .collab-heading {
            align-items: start;
            flex-direction: column;
            gap: 8px;
          }

          .hl-collab-visual .collab-heading p {
            max-width: 650px;
          }

          .hl-collab-visual .collab-practices {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            row-gap: 22px;
          }

          .hl-collab-visual .collab-practices::before,
          .hl-collab-visual .collab-practice::after {
            display: none;
          }
        }

        /* Mobile */

        @media (max-width: 560px) {
          .hl-collab-visual {
            padding: 35px 0;
          }

          .hl-collab-visual .collab-wrap {
            width: calc(100% - 32px);
          }

          .hl-collab-visual .collab-heading {
            margin-bottom: 20px;
          }

          .hl-collab-visual .collab-heading h2 {
            font-size: 26px;
          }

          .hl-collab-visual .collab-heading p {
            font-size: 13px;
          }

          .hl-collab-visual .collab-panel {
            padding: 17px 10px 13px;
          }

          .hl-collab-visual .collab-practices {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            row-gap: 18px;
          }

          .hl-collab-visual .collab-practice {
            padding: 3px 7px;
          }

          .hl-collab-visual .collab-icon {
            width: 43px;
            height: 43px;
            border-radius: 12px;
            margin-bottom: 8px;
          }

          .hl-collab-visual .collab-practice strong {
            font-size: 11px;
          }

          .hl-collab-visual .collab-footer {
            font-size: 10px;
            text-align: center;
            line-height: 1.5;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hl-collab-visual *,
          .hl-collab-visual *::before,
          .hl-collab-visual *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div className="collab-wrap">
        <header className="collab-heading">
          <div className="collab-heading-left">
            <div className="badge-pill collab-eyebrow">
              <Users size={14} />
              <span>ONE TEAM. FIVE PRACTICES.</span>
            </div>

            <h2>
              Different strengths,{' '}
              <span>one shared vision</span>
            </h2>
          </div>

          <p>
            Five specialist practices working as one connected team
            to turn complex ideas into real results.
          </p>
        </header>

        <div className="collab-panel">
          <div className="collab-brand">
            <div className="collab-brand-inner">
              <img
                src={getAppUrl('/hexalearn-favicon.png')}
                alt=""
                aria-hidden="true"
              />
              <strong style={{ color: 'var(--brand-navy-950, #000c22)' }}>HexaLearn</strong>
              <span />
              <small style={{ color: 'var(--text-secondary, #334155)' }}>One unified team</small>
            </div>
          </div>

          <div className="collab-practices">
            {practices.map((practice) => {
              const Icon = practice.icon;

              return (
                <div
                  key={practice.id}
                  className="collab-practice"
                  style={{
                    '--practice-color': practice.color,
                  } as React.CSSProperties}
                >
                  <div className="collab-icon">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <span className="collab-number">
                    {practice.number}
                  </span>

                  <strong>{practice.name}</strong>
                </div>
              );
            })}
          </div>

          <div className="collab-footer">
            <CheckCircle2 size={14} />
            <span>
              Connected teams. Shared ownership. Better results.
            </span>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default LifeAtHexaLearnCollaboration;
