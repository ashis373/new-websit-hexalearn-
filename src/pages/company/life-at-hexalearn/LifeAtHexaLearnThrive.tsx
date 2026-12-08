import React, { useRef, useState } from 'react';
import { Award, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { getAppUrl } from '../../../services/urlHelper';

interface PhotoItem {
  url: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

interface Pillar {
  num: string;
  badge: string;
  tabLabel: string;
  title: string;
  lead: string;
  description: string;
  accentColor: string;
  layoutStyle: 'landscape-triad' | 'portrait-triad' | 'quad-16x10' | 'quad-4x3' | 'single-featured';
  photos: PhotoItem[];
  highlights: string[];
}

export const LifeAtHexaLearnThrive: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const pillars: Pillar[] = [
    {
      num: '01',
      badge: 'LEARNING & DEVELOPMENT',
      tabLabel: 'Learning',
      title: 'Grow your skills. Expand your possibilities.',
      lead: 'A workplace that encourages curiosity, growth and continuous improvement.',
      description:
        'We believe learning is an ongoing journey. From exploring new technologies and developing professional skills to sharing knowledge and learning from experienced colleagues, we create opportunities for everyone to grow.',
      accentColor: '#00d2d4',
      layoutStyle: 'portrait-triad',
      photos: [
        {
          url: '/images/life%20at%20hexalearn/Workplace/Collaborative-Training-Session-in-a-Modern-Classroom.png',
          alt: 'HexaLearn Technical Mastery Workshop',
          caption: 'Team learning workshop',
          objectPosition: 'center 15%'
        },
        {
          url: '/images/life%20at%20hexalearn/Workplace/Three-Men-Working-in-a-Modern-Office.png',
          alt: 'HexaLearn Engineering Lab Session',
          caption: 'Hands-on engineering work',
          objectPosition: 'center 12%'
        },
        {
          url: '/images/life%20at%20hexalearn/Workplace/PXL_20261015_084812013.png',
          alt: 'HexaLearn Architecture and Focus',
          caption: 'Focused project work',
          objectPosition: 'center 20%'
        }
      ],
      highlights: [
        'Continuous learning & skill development',
        'Exploration of AI & emerging technologies',
        'Knowledge sharing & peer mentoring'
      ]
    },
    {
      num: '02',
      badge: 'TEAMWORK & COLLABORATION',
      tabLabel: 'Teamwork',
      title: 'Better together, every step of the way.',
      lead: 'Great things happen when people work together.',
      description:
        'We bring together diverse skills, ideas and perspectives across development, instructional design, multimedia and QA. By working collaboratively, sharing knowledge and supporting one another, we achieve more as a team.',
      accentColor: '#A78BFA',
      layoutStyle: 'quad-4x3',
      photos: [
        {
          url: '/images/life%20at%20hexalearn/Workplace/Bright-Indian-Office-Team-Brainstorming--01.png',
          alt: 'HexaLearn Cross-Discipline Ideation',
          caption: 'Cross-team brainstorming',
          objectPosition: 'center 15%'
        },
        {
          url: '/images/life%20at%20hexalearn/Workplace/Collaborative-Office-Laptop-Moment.png',
          alt: 'HexaLearn Eng and LXD Co-Creation',
          caption: 'Engineering & LXD teamwork',
          objectPosition: 'center 18%'
        },
        {
          url: '/images/life%20at%20hexalearn/Workplace/Smiling-Team-Meeting-Around-the-Table.png',
          alt: 'HexaLearn Multidisciplinary Pod Sync',
          caption: 'Daily team sync',
          objectPosition: 'center 20%'
        },
        {
          url: '/images/life%20at%20hexalearn/Workplace/Team-Reviewing-Laptop-Together.png',
          alt: 'HexaLearn Peer Design Review',
          caption: 'Peer design review',
          objectPosition: 'center 18%'
        }
      ],
      highlights: [
        'Cross-functional collaboration',
        'Open communication & knowledge sharing',
        'A friendly, inclusive and supportive culture'
      ]
    },
    {
      num: '03',
      badge: 'RECOGNITION & GROWTH',
      tabLabel: 'Recognition',
      title: 'Your contributions make a difference.',
      lead: 'Recognising effort, celebrating achievements and encouraging growth.',
      description:
        'At HexaLearn, we value the dedication, ideas and contributions of every team member. We believe in acknowledging good work, encouraging new responsibilities and creating opportunities for individuals to grow in their careers.',
      accentColor: '#10B981',
      layoutStyle: 'portrait-triad',
      photos: [
        {
          url: '/images/life%20at%20hexalearn/Awards/Pic-01.png',
          alt: 'HexaLearn Annual Excellence Award',
          caption: 'Annual excellence award',
          objectPosition: 'center 10%'
        },
        {
          url: '/images/life%20at%20hexalearn/Awards/Pic-02.png',
          alt: 'HexaLearn Leadership Recognition',
          caption: 'Team recognition',
          objectPosition: 'center 10%'
        },
        {
          url: '/images/life%20at%20hexalearn/Awards/Pic-04.png',
          alt: 'HexaLearn Gala Stage Celebration',
          caption: 'Gala stage celebration',
          objectPosition: 'center 10%'
        }
      ],
      highlights: [
        'Appreciation of individual contributions',
        'Opportunities to take on new responsibilities',
        'Encouragement for professional growth'
      ]
    },
    {
      num: '04',
      badge: 'CLIENT CALL',
      tabLabel: 'Client call',
      title: 'Take initiative. Make an impact.',
      lead: 'We value people who think independently, take responsibility and bring ideas to life.',
      description:
        'At HexaLearn, team members are encouraged to take ownership of their work, contribute ideas and approach challenges with confidence. We foster a culture of trust, accountability and collaboration where everyone has the opportunity to make a meaningful contribution.',
      accentColor: '#67C84A',
      layoutStyle: 'landscape-triad',
      photos: [
        {
          url: '/images/life%20at%20hexalearn/Client%20call/1.png',
          alt: 'HexaLearn Client Architecture Review',
          caption: 'Direct client sprint review',
          objectPosition: 'center center'
        },
        {
          url: '/images/life%20at%20hexalearn/Client%20call/2.png',
          alt: 'HexaLearn Autonomous Squad Collaboration',
          caption: 'Design & product alignment',
          objectPosition: 'center center'
        },
        {
          url: '/images/life%20at%20hexalearn/Client%20call/3.png',
          alt: 'HexaLearn Technical Review Session',
          caption: 'Team sprint walkthrough',
          objectPosition: 'center center'
        }
      ],
      highlights: [
        'Responsibility and accountability in every role',
        'Freedom to share ideas and explore solutions',
        'Opportunities to contribute and make decisions'
      ]
    },
    {
      num: '05',
      badge: 'WORK-LIFE BALANCE',
      tabLabel: 'Work-life balance',
      title: 'Make time for work. Make time for life.',
      lead: 'We believe people do their best work when there is room for life beyond work.',
      description:
        'At HexaLearn, we value a healthy balance between professional commitments and personal well-being. We encourage thoughtful planning, teamwork and a supportive environment where people can do meaningful work while making time for what matters outside the workplace.',
      accentColor: '#F5A623',
      layoutStyle: 'landscape-triad',
      photos: [
        {
          url: '/images/life%20at%20hexalearn/other%20activities/P-001.png',
          alt: 'HexaLearn Relaxing Team Lunch',
          caption: 'Relaxing lunch & recharge',
          objectPosition: 'center center'
        },
        {
          url: '/images/life%20at%20hexalearn/Workplace/WhatsApp-Image-2026-10-08.png',
          alt: 'HexaLearn Casual Team Conversation',
          caption: 'Casual team conversations',
          objectPosition: 'center 20%'
        },
        {
          url: '/images/life%20at%20hexalearn/other%20activities/P-002.png',
          alt: 'HexaLearn Recharging Between Sprints',
          caption: 'Recharging between sprints',
          objectPosition: 'center 20%'
        }
      ],
      highlights: [
        'Respect for personal time and commitments',
        'Thoughtful planning and manageable workloads',
        'A supportive and people-first work environment'
      ]
    },
    {
      num: '06',
      badge: 'GLOBAL EXPOSURE & IMPACT',
      tabLabel: 'Global impact',
      title: 'Be part of work that makes a difference.',
      lead: 'Contribute to projects that connect businesses, teams and learners across the world.',
      description:
        'At HexaLearn, you get opportunities to work on diverse projects for international organisations across industries. From digital learning experiences to software solutions, your work contributes to addressing real-world business needs and creating meaningful impact.',
      accentColor: '#4B91E8',
      layoutStyle: 'single-featured',
      photos: [
        {
          url: '/images/life%20at%20hexalearn/Global-impact.png',
          alt: 'HexaLearn Global Impact & Client Collaborations',
          caption: 'Global exposure & impact',
          objectPosition: 'center center'
        }
      ],
      highlights: [
        'Exposure to international clients and projects',
        'Work across diverse industries and technologies',
        'Contribute to solutions for global organisations'
      ]
    }
  ];

  const selectPillar = (index: number) => {
    const next = ((index % pillars.length) + pillars.length) % pillars.length;
    setActiveIndex(next);
  };

  const prevPillar = () => selectPillar(activeIndex - 1);
  const nextPillar = () => selectPillar(activeIndex + 1);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 40) {
      if (deltaX < 0) nextPillar();
      else prevPillar();
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const activePillar = pillars[activeIndex];

  const renderPhotoCard = (photo: PhotoItem, extraClass: string) => (
    <figure className={`thrive-photo-card ${extraClass}`} key={photo.url}>
      <div className="thrive-photo-frame">
        <img
          src={getAppUrl(photo.url)}
          alt={photo.alt}
          loading="lazy"
          style={{ objectPosition: photo.objectPosition || 'center 18%' }}
        />
      </div>
    </figure>
  );

  const renderPhotoComposition = (pillar: Pillar) => {
    switch (pillar.layoutStyle) {
      case 'landscape-triad':
        return (
          <div className="thrive-grid-landscape-triad">
            {renderPhotoCard(pillar.photos[0], 'thrive-card-featured')}
            {renderPhotoCard(pillar.photos[1], 'thrive-card-sub')}
            {renderPhotoCard(pillar.photos[2], 'thrive-card-sub')}
          </div>
        );

      case 'portrait-triad':
        return (
          <div className="thrive-grid-portrait-triad">
            {renderPhotoCard(pillar.photos[0], 'thrive-card-tall')}
            {renderPhotoCard(pillar.photos[1], 'thrive-card-side')}
            {renderPhotoCard(pillar.photos[2], 'thrive-card-side')}
          </div>
        );

      case 'quad-16x10':
        return (
          <div className="thrive-grid-quad thrive-quad-wide">
            {pillar.photos.map((photo) => renderPhotoCard(photo, 'thrive-card-quad'))}
          </div>
        );

      case 'quad-4x3':
        return (
          <div className="thrive-grid-quad thrive-quad-4x3">
            {pillar.photos.map((photo) => renderPhotoCard(photo, 'thrive-card-quad'))}
          </div>
        );

      case 'single-featured':
        return (
          <div className="thrive-grid-single">
            {renderPhotoCard(pillar.photos[0], 'thrive-card-single')}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section
      id="why-thrive"
      className="thrive-section"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <style>{`
        .thrive-section {
          position: relative;
          background:
            radial-gradient(circle at 85% 15%, rgba(103, 200, 74, 0.08), transparent 32%),
            linear-gradient(135deg, #f8fafc 0%, #ffffff 55%, #f1f5f9 100%);
          padding: clamp(3.5rem, 5.5vw, 5rem) 0;
          scroll-margin-top: 80px;
          box-sizing: border-box;
        }

        .thrive-section * {
          box-sizing: border-box;
        }

        .thrive-inner {
          width: min(1320px, calc(100% - 48px));
          margin: 0 auto;
        }

        .thrive-heading {
          text-align: center;
          margin: 0 auto clamp(1.75rem, 3vw, 2.5rem);
          max-width: 800px;
        }

        .thrive-eyebrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          color: var(--brand-primary, #3E8F2A);
          font-size: 0.80rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 0.35rem 0.85rem;
          border-radius: var(--radius-full, 9999px);
          background-color: rgba(0, 69, 147, 0.08);
          border: 1px solid rgba(0, 69, 147, 0.18);
          margin-bottom: 0.85rem;
        }

        .thrive-heading h2 {
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          line-height: 1.18;
          font-weight: 800;
          letter-spacing: -0.025em;
          color: var(--brand-navy-950, #000c22);
          margin: 0 0 0.65rem;
        }

        .thrive-heading p {
          color: var(--text-secondary, #334155);
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
          margin: 0;
        }

        /* Pillar Selector Pills */
        .thrive-tabs {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 10px;
          margin-bottom: clamp(1.5rem, 2.5vw, 2.25rem);
        }

        .thrive-tab-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px 12px;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          color: var(--brand-navy-950, #000c22);
          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: 0.84rem;
          font-weight: 700;
          cursor: pointer;
          transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
          min-width: 0;
        }

        .thrive-tab-btn:hover {
          border-color: #cbd5e1;
          box-shadow: 0 4px 12px rgba(0, 12, 34, 0.06);
        }

        .thrive-tab-btn.active {
          background: #f8fbf7;
          border-color: var(--tab-accent, #3E8F2A);
          box-shadow: 0 6px 18px rgba(0, 12, 34, 0.08);
        }

        .thrive-tab-num {
          font-size: 0.72rem;
          font-weight: 800;
          padding: 2px 7px;
          border-radius: 6px;
          background: #f1f5f9;
          color: var(--text-secondary, #334155);
          flex-shrink: 0;
        }

        .thrive-tab-btn.active .thrive-tab-num {
          background: var(--tab-accent, #3E8F2A);
          color: #ffffff;
        }

        .thrive-tab-label {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        /* Main Two-Column Content Grid (Fixed min-height prevents vertical layout jerk between tabs) */
        .thrive-main {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
          align-items: center;
          gap: clamp(1.75rem, 3.5vw, 3.5rem);
          min-height: 540px;
        }

        .thrive-visual {
          width: 100%;
          max-width: 520px;
          margin: 0 auto;
          min-width: 0;
        }

        /* Clean Image-Only Photo Cards */
        .thrive-photo-card {
          margin: 0;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 0 8px 24px rgba(0, 12, 34, 0.07);
          display: flex;
          flex-direction: column;
        }

        .thrive-photo-frame {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
          background: #0f172a;
        }

        .thrive-photo-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .thrive-photo-card:hover .thrive-photo-frame img {
          transform: scale(1.03);
        }

        /* Layout 1: Landscape Triad (1 wide top + 2 bottom) */
        .thrive-grid-landscape-triad {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        .thrive-card-featured {
          grid-column: 1 / -1;
        }

        .thrive-card-featured .thrive-photo-frame {
          aspect-ratio: 16 / 9;
        }

        .thrive-card-sub .thrive-photo-frame {
          aspect-ratio: 16 / 10;
        }

        /* Layout 2: Portrait Triad (1 tall left + 2 stacked right) */
        .thrive-grid-portrait-triad {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
          grid-template-rows: auto auto;
          gap: 12px;
          align-items: stretch;
        }

        .thrive-card-tall {
          grid-row: 1 / span 2;
          height: 100%;
        }

        .thrive-card-tall .thrive-photo-frame {
          flex: 1;
          aspect-ratio: 4 / 5;
        }

        .thrive-card-side .thrive-photo-frame {
          aspect-ratio: 4 / 3;
        }

        /* Layout 3 & 4: Clean 2x2 Quad Grids */
        .thrive-grid-quad {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        .thrive-quad-wide .thrive-photo-frame {
          aspect-ratio: 16 / 10;
        }

        .thrive-quad-4x3 .thrive-photo-frame {
          aspect-ratio: 4 / 3;
        }

        /* Layout 5: Single Featured Showcase */
        .thrive-grid-single {
          display: grid;
          grid-template-columns: 1fr;
        }

        .thrive-card-single .thrive-photo-frame {
          aspect-ratio: 16 / 10;
        }

        /* Right Content Panel */
        .thrive-content {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .thrive-content-badge {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: var(--pillar-accent);
          font-size: 0.76rem;
          font-weight: 800;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          margin-bottom: 0.85rem;
        }

        .thrive-content-badge::before {
          content: "";
          width: 25px;
          height: 2px;
          background: var(--pillar-accent);
        }

        .thrive-content h3 {
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(1.25rem, 2vw, 1.5rem);
          font-weight: 800;
          line-height: 1.25;
          letter-spacing: -0.025em;
          color: var(--brand-navy-950, #000c22);
          margin: 0 0 0.85rem;
        }

        .thrive-lead {
          color: var(--brand-navy-950, #000c22);
          font-size: 0.98rem;
          font-weight: 700;
          line-height: 1.55;
          margin-bottom: 0.85rem;
        }

        .thrive-description {
          color: var(--text-secondary, #334155);
          font-size: 0.95rem;
          line-height: 1.65;
          margin: 0 0 1.25rem;
        }

        .thrive-highlights {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .thrive-highlight {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          color: var(--brand-navy-950, #000c22);
          font-size: 0.9rem;
          font-weight: 600;
          line-height: 1.45;
        }

        .thrive-highlight svg {
          flex-shrink: 0;
          margin-top: 2px;
        }

        .thrive-navigation-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.85rem;
          margin-top: clamp(1.75rem, 3vw, 2.5rem);
        }

        .thrive-nav-arrow {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: var(--brand-navy-950, #000c22);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(0, 12, 34, 0.06);
          flex-shrink: 0;
        }

        .thrive-nav-arrow:hover {
          border-color: var(--brand-primary, #3E8F2A);
          color: var(--brand-primary, #3E8F2A);
        }

        .thrive-navigation {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 0.65rem;
        }

        .thrive-nav-dot {
          width: 26px;
          height: 6px;
          border: 0;
          border-radius: 20px;
          background: #cbd5e1;
          padding: 0;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .thrive-nav-dot.active {
          width: 44px;
          background: #67c84a;
        }

        /* Small Laptops & Tablets */
        @media (max-width: 1180px) {
          .thrive-tabs {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 960px) {
          .thrive-inner {
            width: min(100% - 40px, 820px);
          }

          .thrive-main {
            grid-template-columns: 1fr;
            gap: 1.75rem;
            min-height: 0;
          }

          .thrive-visual {
            max-width: 680px;
          }
        }

        /* Mobile */
        @media (max-width: 640px) {
          .thrive-inner {
            width: min(100% - 32px, 560px);
          }

          .thrive-tabs {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
          }

          .thrive-tab-btn {
            justify-content: flex-start;
            padding: 8px 10px;
            font-size: 0.8rem;
          }

          .thrive-grid-portrait-triad {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-template-rows: auto auto;
          }

          .thrive-card-tall {
            grid-column: 1 / -1;
            grid-row: auto;
          }

          .thrive-card-tall .thrive-photo-frame {
            aspect-ratio: 4 / 3;
          }

          .thrive-grid-quad {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .thrive-photo-caption {
            font-size: 0.74rem;
            padding: 7px 10px;
          }
        }

        @media (max-width: 460px) {
          .thrive-grid-landscape-triad,
          .thrive-grid-portrait-triad {
            grid-template-columns: 1fr;
          }

          .thrive-card-featured .thrive-photo-frame,
          .thrive-card-sub .thrive-photo-frame,
          .thrive-card-tall .thrive-photo-frame,
          .thrive-card-side .thrive-photo-frame {
            aspect-ratio: 16 / 10;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .thrive-photo-frame img,
          .thrive-nav-dot {
            transition: none !important;
          }
        }
      `}</style>

      <div className="thrive-inner">
        <div className="thrive-heading">
          <div className="badge-pill thrive-eyebrow">
            <Award size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>THE VALUES BEHIND OUR WORK</span>
          </div>

          <h2>Why people thrive at HexaLearn</h2>

          <p>
            Six core values that help our teams do meaningful work in a
            supportive, high-trust workplace.
          </p>
        </div>

        {/* Pillar Navigation Tabs */}
        <div className="thrive-tabs" role="tablist" aria-label="Core work values">
          {pillars.map((pillar, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={pillar.num}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectPillar(index)}
                className={`thrive-tab-btn ${isActive ? 'active' : ''}`}
                style={{ '--tab-accent': pillar.accentColor } as React.CSSProperties}
              >
                <span className="thrive-tab-num">{pillar.num}</span>
                <span className="thrive-tab-label">{pillar.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Visual + Content */}
        <div
          className="thrive-main"
          style={{ '--pillar-accent': activePillar.accentColor } as React.CSSProperties}
        >
          <div className="thrive-visual">{renderPhotoComposition(activePillar)}</div>

          <div className="thrive-content">
            <div className="thrive-content-badge">{activePillar.badge}</div>
            <h3>{activePillar.title}</h3>
            <div className="thrive-lead">{activePillar.lead}</div>
            <p className="thrive-description">{activePillar.description}</p>

            <div className="thrive-highlights">
              {activePillar.highlights.map((highlight, index) => (
                <div className="thrive-highlight" key={index}>
                  <CheckCircle2 size={17} color={activePillar.accentColor} />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Prev/Next & Dots */}
        <div className="thrive-navigation-wrap">
          <button
            type="button"
            className="thrive-nav-arrow"
            onClick={prevPillar}
            aria-label="Previous value pillar"
          >
            <ChevronLeft size={16} />
          </button>

          <div
            className="thrive-navigation"
            aria-label={`Value ${activeIndex + 1} of ${pillars.length}`}
          >
            {pillars.map((pillar, index) => (
              <button
                key={pillar.num}
                type="button"
                onClick={() => selectPillar(index)}
                className={`thrive-nav-dot ${index === activeIndex ? 'active' : ''}`}
                aria-label={`Jump to ${pillar.title}`}
              />
            ))}
          </div>

          <button
            type="button"
            className="thrive-nav-arrow"
            onClick={nextPillar}
            aria-label="Next value pillar"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};
