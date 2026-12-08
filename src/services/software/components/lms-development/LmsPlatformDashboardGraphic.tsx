import React, { useState } from 'react';

interface LmsPlatformDashboardGraphicProps {
  className?: string;
}

export const LmsPlatformDashboardGraphic: React.FC<LmsPlatformDashboardGraphicProps> = ({
  className = ''
}) => {
  const [activeDeviceTab, setActiveDeviceTab] = useState<'both' | 'mobile' | 'desktop'>('both');

  return (
    <div
      className={`lms-platform-dashboard-graphic-root ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '980px',
        margin: '0 auto',
        userSelect: 'none'
      }}
    >
      <style>{`
        @keyframes lmsPulseGlow {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 0.9; }
        }
        @keyframes lmsPhoneFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        .lms-dash-card {
          transition: stroke 0.2s ease;
        }
        .lms-dash-card:hover {
          stroke: rgba(103, 200, 74, 0.45) !important;
        }
        .lms-phone-shell {
          transition: transform 0.25s ease, filter 0.25s ease;
        }
        .lms-phone-shell:hover {
          filter: drop-shadow(0 20px 45px rgba(0, 210, 212, 0.25)) drop-shadow(0 0 20px rgba(62, 143, 42, 0.2));
        }

        /* Responsive Switching: Desktop Dual View vs Mobile View */
        .lms-desktop-dual-svg {
          display: block;
          width: 100%;
          height: auto;
        }
        .lms-mobile-only-svg {
          display: none;
          width: 100%;
          max-width: 360px;
          height: auto;
          margin: 0 auto;
        }
        @media (max-width: 860px) {
          .lms-desktop-dual-svg {
            display: none !important;
          }
          .lms-mobile-only-svg {
            display: block !important;
          }
        }
      `}</style>

      {/* =========================================================================
          DESKTOP DUAL VIEW (viewBox="0 0 920 500")
          - Left & Center: Full LMS Executive Analytics Dashboard (5 modules)
          - Right: Floating Mobile LMS Smartphone with Learner Mobile Experience
      ========================================================================= */}
      <svg
        className="lms-desktop-dual-svg"
        viewBox="0 0 920 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(0, 8, 24, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.08)'
        }}
        aria-label="HexaLearn Next-Gen LMS Platform: Desktop Analytics & Mobile App"
      >
        <defs>
          {/* Main Canvas Background */}
          <linearGradient id="lmsDualBg" x1="0" y1="0" x2="920" y2="500" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#030A1C" />
            <stop offset="50%" stopColor="#05122B" />
            <stop offset="100%" stopColor="#020715" />
          </linearGradient>

          {/* Module Card Background */}
          <linearGradient id="lmsCardBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E1B36" />
            <stop offset="100%" stopColor="#0A152B" />
          </linearGradient>

          <linearGradient id="lmsCardBorder" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.14)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.04)" />
          </linearGradient>

          {/* Mobile Phone Screen Gradient */}
          <linearGradient id="phoneScreenBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B1A38" />
            <stop offset="40%" stopColor="#061229" />
            <stop offset="100%" stopColor="#02091A" />
          </linearGradient>

          {/* Phone Rim Sheen */}
          <linearGradient id="phoneRim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.28)" />
            <stop offset="50%" stopColor="rgba(56, 189, 248, 0.2)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.08)" />
          </linearGradient>

          {/* Sankey Ribbon Gradients */}
          <linearGradient id="ribbonPurple" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#818CF8" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#C084FC" stopOpacity="0.55" />
          </linearGradient>

          <linearGradient id="ribbonAmber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.5" />
          </linearGradient>

          <linearGradient id="ribbonGreen" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#34D399" stopOpacity="0.5" />
          </linearGradient>

          <linearGradient id="ribbonTeal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.5" />
          </linearGradient>

          <linearGradient id="perfGreenBar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#4ADE80" />
          </linearGradient>

          <linearGradient id="amberProgress" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#FBBF24" />
          </linearGradient>

          {/* Phone Drop Shadow */}
          <filter id="phoneShadow" x="-15%" y="-10%" width="130%" height="120%">
            <feDropShadow dx="-10" dy="16" stdDeviation="16" floodColor="#000000" floodOpacity="0.65" />
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#00D2D4" floodOpacity="0.12" />
          </filter>
        </defs>

        {/* 1. Base Canvas Background */}
        <rect width="920" height="500" rx="24" fill="url(#lmsDualBg)" />

        {/* Ambient Glows */}
        <circle cx="200" cy="100" r="140" fill="#38BDF8" opacity="0.05" filter="blur(60px)" />
        <circle cx="560" cy="140" r="150" fill="#C084FC" opacity="0.05" filter="blur(60px)" />
        <circle cx="780" cy="360" r="140" fill="#22C55E" opacity="0.07" filter="blur(70px)" />

        {/* =========================================================================
            SECTION A: DESKTOP LMS ANALYTICS DASHBOARD (Left & Center Area)
        ========================================================================= */}

        {/* CARD 1 (TOP-LEFT): ACTIVE LEARNING PROGRAMS
            x: 16, y: 16, width: 390, height: 185 */}
        <g id="cardActivePrograms" className="lms-dash-card">
          <rect x="16" y="16" width="390" height="185" rx="14" fill="url(#lmsCardBg)" stroke="url(#lmsCardBorder)" strokeWidth="1" />

          <text x="32" y="38" fill="#F8FAFC" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">
            Active Learning Programs
          </text>
          <circle cx="160" cy="34" r="5" stroke="#64748B" strokeWidth="1" fill="none" />
          <text x="160" y="37" fill="#94A3B8" fontSize="7" fontWeight="700" textAnchor="middle">i</text>
          <text x="390" y="38" fill="#94A3B8" fontSize="11" textAnchor="end">↗</text>

          {/* Table Headers */}
          <text x="32" y="58" fill="#64748B" fontSize="7.5" fontWeight="600">Course</text>
          <text x="156" y="58" fill="#64748B" fontSize="7.5" fontWeight="600">Participants</text>
          <text x="222" y="58" fill="#64748B" fontSize="7.5" fontWeight="600">Progress</text>
          <text x="306" y="58" fill="#64748B" fontSize="7.5" fontWeight="600">Due date</text>
          <text x="372" y="58" fill="#64748B" fontSize="7.5" fontWeight="600">Score</text>
          <line x1="32" y1="65" x2="390" y2="65" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />

          {/* Row 1 */}
          <g transform="translate(0, 72)">
            <text x="32" y="14" fill="#F1F5F9" fontSize="10" fontWeight="700">IT English</text>
            <text x="32" y="25" fill="#64748B" fontSize="7.5">for Tech Teams</text>

            <circle cx="162" cy="18" r="7" fill="#EC4899" stroke="#0E1B36" strokeWidth="1" />
            <circle cx="172" cy="18" r="7" fill="#06B6D4" stroke="#0E1B36" strokeWidth="1" />
            <circle cx="182" cy="18" r="7" fill="#8B5CF6" stroke="#0E1B36" strokeWidth="1" />
            <text x="198" y="21" fill="#94A3B8" fontSize="7.5" fontWeight="600">+32</text>

            {/* Segmented Progress: 96% */}
            <g transform="translate(222, 14)">
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <rect key={i} x={i * 5.5} y="0" width="4" height="8" rx="1.5" fill="#F59E0B" />
              ))}
              <rect x="38.5" y="0" width="4" height="8" rx="1.5" fill="rgba(255,255,255,0.12)" />
              <text x="48" y="7.5" fill="#F8FAFC" fontSize="8.5" fontWeight="700">96%</text>
            </g>

            <text x="306" y="19" fill="#94A3B8" fontSize="8">7 Jan 2026</text>
            <text x="374" y="19" fill="#FBBF24" fontSize="9" fontWeight="700">★ 4.8</text>
          </g>

          {/* Row 2 */}
          <g transform="translate(0, 110)">
            <text x="32" y="14" fill="#F1F5F9" fontSize="10" fontWeight="700">UX Research</text>
            <text x="32" y="25" fill="#64748B" fontSize="7.5">Fundamentals</text>

            <circle cx="162" cy="18" r="7" fill="#10B981" stroke="#0E1B36" strokeWidth="1" />
            <circle cx="172" cy="18" r="7" fill="#F59E0B" stroke="#0E1B36" strokeWidth="1" />
            <text x="188" y="21" fill="#94A3B8" fontSize="7.5" fontWeight="600">+6</text>

            <g transform="translate(222, 14)">
              {[0, 1].map((i) => (
                <rect key={i} x={i * 5.5} y="0" width="4" height="8" rx="1.5" fill="#F59E0B" />
              ))}
              {[2, 3, 4, 5, 6, 7].map((i) => (
                <rect key={i} x={i * 5.5} y="0" width="4" height="8" rx="1.5" fill="rgba(255,255,255,0.12)" />
              ))}
              <text x="48" y="7.5" fill="#F8FAFC" fontSize="8.5" fontWeight="700">24%</text>
            </g>

            <text x="306" y="19" fill="#94A3B8" fontSize="8">4 Jan 2026</text>
            <text x="374" y="19" fill="#FBBF24" fontSize="9" fontWeight="700">★ 4.4</text>
          </g>

          {/* Row 3 */}
          <g transform="translate(0, 148)">
            <text x="32" y="14" fill="#F1F5F9" fontSize="10" fontWeight="700">Soft Skills</text>
            <text x="32" y="25" fill="#64748B" fontSize="7.5">Engineering Teams</text>

            <circle cx="162" cy="18" r="7" fill="#6366F1" stroke="#0E1B36" strokeWidth="1" />
            <circle cx="172" cy="18" r="7" fill="#EC4899" stroke="#0E1B36" strokeWidth="1" />
            <text x="188" y="21" fill="#94A3B8" fontSize="7.5" fontWeight="600">+15</text>

            <g transform="translate(222, 14)">
              {[0, 1, 2, 3].map((i) => (
                <rect key={i} x={i * 5.5} y="0" width="4" height="8" rx="1.5" fill="#F59E0B" />
              ))}
              {[4, 5, 6, 7].map((i) => (
                <rect key={i} x={i * 5.5} y="0" width="4" height="8" rx="1.5" fill="rgba(255,255,255,0.12)" />
              ))}
              <text x="48" y="7.5" fill="#F8FAFC" fontSize="8.5" fontWeight="700">46%</text>
            </g>

            <text x="306" y="19" fill="#94A3B8" fontSize="8">26 Dec 2025</text>
            <text x="374" y="19" fill="#FBBF24" fontSize="9" fontWeight="700">★ 5.0</text>
          </g>
        </g>

        {/* CARD 2 (TOP-CENTER): GROW STATUS OVERVIEW
            x: 418, y: 16, width: 242, height: 185 */}
        <g id="cardGrowStatus" className="lms-dash-card">
          <rect x="418" y="16" width="242" height="185" rx="14" fill="url(#lmsCardBg)" stroke="url(#lmsCardBorder)" strokeWidth="1" />

          <text x="432" y="38" fill="#F8FAFC" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">
            Grow Status Overview
          </text>
          <text x="646" y="38" fill="#94A3B8" fontSize="11" textAnchor="end">↗</text>

          {/* Donut Chart */}
          <g transform="translate(480, 96)">
            <circle cx="0" cy="0" r="38" fill="none" stroke="#FBBF24" strokeWidth="6" strokeDasharray="46 240" strokeDashoffset="0" />
            <circle cx="0" cy="0" r="38" fill="none" stroke="#C084FC" strokeWidth="6" strokeDasharray="42 240" strokeDashoffset="-48" />
            <circle cx="0" cy="0" r="38" fill="none" stroke="#38BDF8" strokeWidth="6" strokeDasharray="56 240" strokeDashoffset="-92" />
            <circle cx="0" cy="0" r="38" fill="none" stroke="#4ADE80" strokeWidth="6" strokeDasharray="80 240" strokeDashoffset="-150" />

            <text x="0" y="-2" fill="#FFFFFF" fontSize="17" fontWeight="800" textAnchor="middle">154</text>
            <text x="0" y="10" fill="#94A3B8" fontSize="7.5" fontWeight="500" textAnchor="middle">Team member</text>
          </g>

          {/* Legend */}
          <g transform="translate(534, 56)">
            {/* Column 1 */}
            <circle cx="0" cy="6" r="2.5" fill="#38BDF8" />
            <text x="6" y="9" fill="#94A3B8" fontSize="7.5">Team lead</text>
            <text x="46" y="9" fill="#F8FAFC" fontSize="8" fontWeight="700">16</text>

            <circle cx="0" cy="20" r="2.5" fill="#C084FC" />
            <text x="6" y="23" fill="#94A3B8" fontSize="7.5">Senior</text>
            <text x="46" y="23" fill="#F8FAFC" fontSize="8" fontWeight="700">37</text>

            <circle cx="0" cy="34" r="2.5" fill="#4ADE80" />
            <text x="6" y="37" fill="#94A3B8" fontSize="7.5">Middle</text>
            <text x="46" y="37" fill="#F8FAFC" fontSize="8" fontWeight="700">61</text>

            {/* Column 2 */}
            <circle cx="64" cy="6" r="2.5" fill="#F43F5E" />
            <text x="70" y="9" fill="#94A3B8" fontSize="7.5">Junior</text>
            <text x="106" y="9" fill="#F8FAFC" fontSize="8" fontWeight="700">28</text>

            <circle cx="64" cy="20" r="2.5" fill="#FBBF24" />
            <text x="70" y="23" fill="#94A3B8" fontSize="7.5">Trainee</text>
            <text x="106" y="23" fill="#F8FAFC" fontSize="8" fontWeight="700">12</text>
          </g>

          {/* Bottom Slider: 84% */}
          <g transform="translate(432, 142)">
            <rect x="0" y="0" width="214" height="5" rx="2.5" fill="rgba(255,255,255,0.08)" />
            <rect x="0" y="0" width="180" height="5" rx="2.5" fill="#4ADE80" />
            <rect x="166" y="-7" width="26" height="14" rx="7" fill="#FFFFFF" />
            <text x="179" y="3" fill="#0E1B36" fontSize="7" fontWeight="800" textAnchor="middle">84%</text>

            <circle cx="3" cy="20" r="2" fill="#4ADE80" />
            <text x="9" y="23" fill="#94A3B8" fontSize="7">Undergoing training (+132)</text>
          </g>
        </g>

        {/* CARD 3 (BOTTOM-LEFT): TEAM PERFORMANCE
            x: 16, y: 215, width: 195, height: 268 */}
        <g id="cardTeamPerformance" className="lms-dash-card">
          <rect x="16" y="215" width="195" height="268" rx="14" fill="url(#lmsCardBg)" stroke="url(#lmsCardBorder)" strokeWidth="1" />

          <text x="32" y="238" fill="#F8FAFC" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">
            Team Performance
          </text>
          <text x="196" y="238" fill="#94A3B8" fontSize="11" textAnchor="end">↗</text>

          {/* Department Bars */}
          {[
            { dept: 'Marketing', score: '4.9', w: 160 },
            { dept: 'Development', score: '4.4', w: 142 },
            { dept: 'Design', score: '3.9', w: 124 },
            { dept: 'Management', score: '3.5', w: 110 },
            { dept: 'Finance', score: '1.8', w: 58 },
            { dept: 'HR Department', score: '0.9', w: 30 }
          ].map((item, idx) => (
            <g key={idx} transform={`translate(32, ${256 + idx * 29})`}>
              <text x="0" y="8" fill="#94A3B8" fontSize="7.5" fontWeight="600">{item.dept}</text>
              <text x="164" y="8" fill="#F8FAFC" fontSize="8.5" fontWeight="700" textAnchor="end">{item.score}</text>
              <rect x="0" y="13" width="164" height="4.5" rx="2" fill="rgba(255,255,255,0.08)" />
              <rect x="0" y="13" width={item.w} height="4.5" rx="2" fill="url(#perfGreenBar)" />
            </g>
          ))}

          <text x="32" y="445" fill="#64748B" fontSize="6.5">
            <tspan fill="#CBD5E1" fontWeight="700">Marketing</tspan> shows highest completion.
          </text>
        </g>

        {/* CARD 4 (BOTTOM-CENTER): SPENDING & LEARNING PATHWAYS (SANKEY)
            x: 223, y: 215, width: 240, height: 268 */}
        <g id="cardSpendingOverview" className="lms-dash-card">
          <rect x="223" y="215" width="240" height="268" rx="14" fill="url(#lmsCardBg)" stroke="url(#lmsCardBorder)" strokeWidth="1" />

          <text x="238" y="238" fill="#F8FAFC" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">
            Spending Overview
          </text>
          <text x="448" y="238" fill="#94A3B8" fontSize="11" textAnchor="end">↗</text>

          {/* Metric Headers */}
          <g transform="translate(238, 250)">
            <text x="0" y="7" fill="#64748B" fontSize="7">Total spending</text>
            <text x="0" y="20" fill="#F8FAFC" fontSize="10" fontWeight="800">$24 350.00</text>

            <text x="80" y="7" fill="#64748B" fontSize="7">Monthly avg</text>
            <text x="80" y="20" fill="#F8FAFC" fontSize="10" fontWeight="800">$1 260.00</text>

            <text x="150" y="7" fill="#64748B" fontSize="7">Annual budget</text>
            <text x="150" y="20" fill="#F8FAFC" fontSize="10" fontWeight="800">$30 000.00</text>
          </g>

          {/* Sankey Flow */}
          <g transform="translate(238, 286)">
            <text x="0" y="18" fill="#FFFFFF" fontSize="9" fontWeight="800">32%</text>
            <text x="22" y="18" fill="#CBD5E1" fontSize="7" fontWeight="600">Online courses</text>
            <text x="22" y="46" fill="#94A3B8" fontSize="7">Certifications</text>
            <text x="22" y="72" fill="#94A3B8" fontSize="7">Workshops</text>
            <text x="0" y="100" fill="#FFFFFF" fontSize="9" fontWeight="800">68%</text>
            <text x="22" y="100" fill="#CBD5E1" fontSize="7" fontWeight="600">LMS Platforms</text>

            {/* Braided Ribbons */}
            <path d="M 80 14 C 120 14, 125 58, 165 58 L 165 67 C 125 67, 120 23, 80 23 Z" fill="url(#ribbonPurple)" opacity="0.8" />
            <path d="M 80 43 C 120 43, 125 18, 165 18 L 165 27 C 125 27, 120 52, 80 52 Z" fill="url(#ribbonAmber)" opacity="0.8" />
            <path d="M 80 68 C 120 68, 125 96, 165 96 L 165 104 C 125 104, 120 76, 80 76 Z" fill="url(#ribbonGreen)" opacity="0.8" />
            <path d="M 80 94 C 120 94, 130 48, 165 48 L 165 55 C 130 55, 120 101, 80 101 Z" fill="url(#ribbonTeal)" opacity="0.8" />

            {/* Destination Badges */}
            <text x="194" y="24" fill="#F8FAFC" fontSize="8" fontWeight="700" textAnchor="end">$8,500</text>
            <circle cx="204" cy="21" r="5" fill="#F59E0B" />

            <text x="194" y="62" fill="#F8FAFC" fontSize="8" fontWeight="700" textAnchor="end">$12,500</text>
            <circle cx="204" cy="59" r="5" fill="#C084FC" />

            <text x="194" y="102" fill="#F8FAFC" fontSize="8" fontWeight="700" textAnchor="end">$3,350</text>
            <circle cx="204" cy="99" r="5" fill="#10B981" />
          </g>

          <text x="238" y="445" fill="#64748B" fontSize="6.5">
            Online courses hold 68% of engagement volume.
          </text>
        </g>

        {/* CARD 5 (BOTTOM-RIGHT MINI): ACHIEVEMENTS
            x: 475, y: 215, width: 185, height: 268 */}
        <g id="cardAchievements" className="lms-dash-card">
          <rect x="475" y="215" width="185" height="268" rx="14" fill="url(#lmsCardBg)" stroke="url(#lmsCardBorder)" strokeWidth="1" />

          <text x="490" y="238" fill="#F8FAFC" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">
            Achievements
          </text>
          <text x="646" y="238" fill="#94A3B8" fontSize="11" textAnchor="end">↗</text>

          {/* Badges */}
          {[
            { title: 'Learning Master', score: '4/5', color: '#FBBF24', fill: 'url(#amberProgress)', w: 90 },
            { title: 'Skill Builder', score: '1/5', color: '#CBD5E1', fill: 'url(#amberProgress)', w: 26 },
            { title: 'Leadership', score: '2/2', color: '#34D399', fill: 'url(#perfGreenBar)', w: 120 },
            { title: 'Communicator', score: '5/10', color: '#C084FC', fill: 'url(#amberProgress)', w: 60 },
            { title: 'UX Expert', score: '7/7', color: '#10B981', fill: 'url(#perfGreenBar)', w: 120 }
          ].map((badge, bIdx) => (
            <g key={bIdx} transform={`translate(490, ${252 + bIdx * 37})`}>
              <circle cx="10" cy="14" r="8" fill={badge.color} opacity="0.2" />
              <polygon points="10,8 12,12 16,12 13,15 14,19 10,17 6,19 7,15 4,12 8,12" fill={badge.color} />
              
              <text x="26" y="12" fill="#F8FAFC" fontSize="8" fontWeight="700">{badge.title}</text>
              <text x="156" y="12" fill="#94A3B8" fontSize="8" fontWeight="700" textAnchor="end">{badge.score}</text>
              
              <rect x="26" y="18" width="128" height="4" rx="2" fill="rgba(255,255,255,0.08)" />
              <rect x="26" y="18" width={badge.w} height="4" rx="2" fill={badge.fill} />
            </g>
          ))}
        </g>

        {/* =========================================================================
            SECTION B: SLEEK MOBILE LMS SMARTPHONE VIEW (Right Column Floating Device)
            x: 676, y: 16, width: 228, height: 468
        ========================================================================= */}
        <g id="lmsMobilePhone" className="lms-phone-shell" filter="url(#phoneShadow)">
          {/* Smartphone Outer Titanium Frame */}
          <rect
            x="676"
            y="16"
            width="228"
            height="468"
            rx="28"
            fill="#0A1326"
            stroke="url(#phoneRim)"
            strokeWidth="2.5"
          />

          {/* Smartphone Bezel */}
          <rect
            x="681"
            y="21"
            width="218"
            height="458"
            rx="24"
            fill="#010612"
          />

          {/* Active Screen Area */}
          <rect
            x="684"
            y="24"
            width="212"
            height="452"
            rx="21"
            fill="url(#phoneScreenBg)"
          />

          {/* Dynamic Island / Notch */}
          <rect x="765" y="30" width="50" height="12" rx="6" fill="#000000" />
          <circle cx="803" cy="36" r="2.5" fill="#1E293B" />

          {/* Phone Status Bar: 9:41, Signal, Battery */}
          <text x="702" y="39" fill="#F8FAFC" fontSize="7.5" fontWeight="700" fontFamily="sans-serif">9:41</text>
          {/* Battery */}
          <rect x="870" y="32" width="14" height="7" rx="2" fill="none" stroke="#F8FAFC" strokeWidth="0.8" />
          <rect x="872" y="34" width="9" height="3" rx="1" fill="#22C55E" />
          {/* Wifi */}
          <path d="M 856 38 A 5 5 0 0 1 862 38 M 858 36 A 3 3 0 0 1 860 36" stroke="#F8FAFC" strokeWidth="0.8" fill="none" />

          {/* Mobile LMS Header Greeting */}
          <g transform="translate(696, 54)">
            <circle cx="12" cy="12" r="11" fill="#3B82F6" stroke="#22C55E" strokeWidth="1.2" />
            <text x="12" y="16" fill="#FFFFFF" fontSize="8" fontWeight="800" textAnchor="middle">SJ</text>
            <circle cx="21" cy="21" r="3" fill="#22C55E" stroke="#061229" strokeWidth="1" />

            <text x="30" y="11" fill="#FFFFFF" fontSize="9.5" fontWeight="800">Welcome, Sarah</text>
            <text x="30" y="21" fill="#94A3B8" fontSize="7">HexaLearn Mobile LMS</text>

            {/* Notification Bell */}
            <circle cx="174" cy="12" r="10" fill="rgba(255,255,255,0.06)" />
            <text x="174" y="15" fill="#CBD5E1" fontSize="9" textAnchor="middle">🔔</text>
            <circle cx="180" cy="6" r="2.5" fill="#EF4444" />
          </g>

          {/* Streak & Daily Progress Pill */}
          <g transform="translate(696, 88)">
            <rect x="0" y="0" width="188" height="26" rx="8" fill="rgba(245, 158, 11, 0.12)" stroke="rgba(245, 158, 11, 0.3)" strokeWidth="0.8" />
            <text x="10" y="16" fill="#FBBF24" fontSize="8" fontWeight="700">🔥 14-Day Streak</text>
            <text x="180" y="16" fill="#A7F3D0" fontSize="7.5" fontWeight="700" textAnchor="end">Today: 45 min ✓</text>
          </g>

          {/* Section Label */}
          <text x="696" y="132" fill="#F8FAFC" fontSize="9" fontWeight="800">CONTINUE LEARNING</text>
          <text x="884" y="132" fill="#38BDF8" fontSize="7.5" fontWeight="700" textAnchor="end">See all</text>

          {/* Active Course Card on Mobile */}
          <g transform="translate(696, 140)">
            <rect x="0" y="0" width="188" height="114" rx="12" fill="#0E1B38" stroke="rgba(34, 197, 94, 0.3)" strokeWidth="1" />

            {/* Course Video Preview Thumbnail */}
            <rect x="8" y="8" width="172" height="52" rx="7" fill="#00142B" />
            <circle cx="94" cy="34" r="13" fill="rgba(34, 197, 94, 0.3)" />
            <polygon points="91,28 100,34 91,40" fill="#67C84A" />
            
            <rect x="14" y="14" width="62" height="12" rx="3" fill="rgba(0, 0, 0, 0.6)" />
            <text x="45" y="23" fill="#67C84A" fontSize="6.5" fontWeight="700" textAnchor="middle">● IN PROGRESS</text>

            {/* Course Title */}
            <text x="10" y="74" fill="#FFFFFF" fontSize="8.5" fontWeight="700">UX Design &amp; Architecture</text>
            <text x="10" y="84" fill="#94A3B8" fontSize="7">Lesson 12: Micro-interactions</text>

            {/* Progress Bar: 78% */}
            <rect x="10" y="94" width="96" height="4.5" rx="2" fill="rgba(255,255,255,0.1)" />
            <rect x="10" y="94" width="75" height="4.5" rx="2" fill="#22C55E" />
            <text x="112" y="98" fill="#67C84A" fontSize="7.5" fontWeight="700">78%</text>

            {/* Resume Button */}
            <rect x="146" y="88" width="32" height="16" rx="8" fill="#3E8F2A" />
            <text x="162" y="99" fill="#FFFFFF" fontSize="8" fontWeight="800" textAnchor="middle">▶</text>
          </g>

          {/* Second Mini Mobile Card: Next Assignment */}
          <g transform="translate(696, 264)">
            <rect x="0" y="0" width="188" height="54" rx="10" fill="#08142C" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            <circle cx="20" cy="27" r="11" fill="rgba(0, 210, 212, 0.15)" stroke="#00D2D4" strokeWidth="0.8" />
            <text x="20" y="31" fill="#00D2D4" fontSize="9" textAnchor="middle">📋</text>

            <text x="38" y="22" fill="#FFFFFF" fontSize="8" fontWeight="700">Micro-Quiz: SCORM 2004</text>
            <text x="38" y="33" fill="#94A3B8" fontSize="7">Due tomorrow • 10 Questions</text>
            <text x="38" y="44" fill="#FBBF24" fontSize="7" fontWeight="600">Avg. passing rate: 94%</text>

            <rect x="156" y="19" width="22" height="16" rx="4" fill="rgba(0, 210, 212, 0.15)" />
            <text x="167" y="30" fill="#38BDF8" fontSize="7.5" fontWeight="700" textAnchor="middle">Start</text>
          </g>

          {/* Third Mini Mobile Card: Offline Download Badge */}
          <g transform="translate(696, 328)">
            <rect x="0" y="0" width="188" height="34" rx="8" fill="rgba(34, 197, 94, 0.08)" stroke="rgba(34, 197, 94, 0.25)" strokeWidth="0.8" />
            <text x="10" y="15" fill="#34D399" fontSize="7.5" fontWeight="700">⚡ Offline Learning Mode</text>
            <text x="10" y="26" fill="#94A3B8" fontSize="6.5">3 Courses available without internet</text>
            <text x="176" y="21" fill="#67C84A" fontSize="9" textAnchor="end">✓</text>
          </g>

          {/* Achievements Summary Banner */}
          <g transform="translate(696, 372)">
            <rect x="0" y="0" width="188" height="42" rx="10" fill="#08142C" stroke="rgba(255,255,255,0.06)" />
            <text x="10" y="16" fill="#F8FAFC" fontSize="8" fontWeight="700">Recent Badge Earned</text>
            
            <circle cx="20" cy="28" r="7" fill="#F59E0B" opacity="0.25" />
            <text x="20" y="32" fill="#FBBF24" fontSize="8" textAnchor="middle">★</text>
            <text x="34" y="31" fill="#CBD5E1" fontSize="7.5">UX Expert Certification</text>
            <text x="178" y="31" fill="#34D399" fontSize="7" fontWeight="700" textAnchor="end">Verified</text>
          </g>

          {/* Mobile Bottom Navigation Bar */}
          <g transform="translate(684, 426)">
            <rect x="0" y="0" width="212" height="44" rx="14" fill="#040C1E" stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" />

            {/* Nav Icon 1: Home (Active) */}
            <g transform="translate(24, 8)">
              <circle cx="10" cy="10" r="10" fill="rgba(62, 143, 42, 0.2)" />
              <text x="10" y="14" fill="#67C84A" fontSize="8.5" textAnchor="middle">🏠</text>
              <text x="10" y="23" fill="#67C84A" fontSize="5.5" fontWeight="700" textAnchor="middle">Home</text>
            </g>

            {/* Nav Icon 2: Courses */}
            <g transform="translate(74, 8)">
              <text x="10" y="14" fill="#94A3B8" fontSize="8.5" textAnchor="middle">📚</text>
              <text x="10" y="23" fill="#94A3B8" fontSize="5.5" textAnchor="middle">Courses</text>
            </g>

            {/* Nav Icon 3: Stats */}
            <g transform="translate(124, 8)">
              <text x="10" y="14" fill="#94A3B8" fontSize="8.5" textAnchor="middle">📊</text>
              <text x="10" y="23" fill="#94A3B8" fontSize="5.5" textAnchor="middle">Stats</text>
            </g>

            {/* Nav Icon 4: Profile */}
            <g transform="translate(174, 8)">
              <text x="10" y="14" fill="#94A3B8" fontSize="8.5" textAnchor="middle">👤</text>
              <text x="10" y="23" fill="#94A3B8" fontSize="5.5" textAnchor="middle">Profile</text>
            </g>

            {/* iPhone Home Indicator Bar */}
            <rect x="74" y="36" width="64" height="2.5" rx="1.25" fill="#CBD5E1" opacity="0.6" />
          </g>
        </g>
      </svg>

      {/* =========================================================================
          MOBILE-ONLY SCREEN VIEW (< 860px)
          - Large, touch-friendly, high-contrast Mobile LMS Smartphone Device
      ========================================================================= */}
      <svg
        className="lms-mobile-only-svg"
        viewBox="0 0 340 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="HexaLearn Mobile LMS Smartphone View"
      >
        {/* Smartphone Shell */}
        <rect
          x="10"
          y="10"
          width="320"
          height="580"
          rx="32"
          fill="#0A1326"
          stroke="url(#phoneRim)"
          strokeWidth="3"
        />

        {/* Screen Background */}
        <rect
          x="18"
          y="18"
          width="304"
          height="564"
          rx="26"
          fill="url(#phoneScreenBg)"
        />

        {/* Dynamic Island Notch */}
        <rect x="125" y="26" width="90" height="18" rx="9" fill="#000000" />
        <circle cx="185" cy="35" r="3" fill="#1E293B" />

        {/* Status Bar */}
        <text x="36" y="38" fill="#F8FAFC" fontSize="11" fontWeight="700" fontFamily="sans-serif">9:41</text>
        <rect x="274" y="29" width="18" height="10" rx="3" fill="none" stroke="#F8FAFC" strokeWidth="1" />
        <rect x="276" y="31" width="12" height="6" rx="1.5" fill="#22C55E" />

        {/* User Profile Header */}
        <g transform="translate(36, 62)">
          <circle cx="18" cy="18" r="16" fill="#3B82F6" stroke="#22C55E" strokeWidth="2" />
          <text x="18" y="23" fill="#FFFFFF" fontSize="12" fontWeight="800" textAnchor="middle">SJ</text>
          <circle cx="28" cy="28" r="4.5" fill="#22C55E" stroke="#061229" strokeWidth="1.5" />

          <text x="44" y="15" fill="#FFFFFF" fontSize="14" fontWeight="800">Welcome, Sarah</text>
          <text x="44" y="30" fill="#94A3B8" fontSize="10.5">HexaLearn Mobile LMS</text>

          <circle cx="250" cy="18" r="14" fill="rgba(255,255,255,0.06)" />
          <text x="250" y="22" fill="#CBD5E1" fontSize="13" textAnchor="middle">🔔</text>
          <circle cx="258" cy="10" r="3.5" fill="#EF4444" />
        </g>

        {/* Streak Pill */}
        <g transform="translate(36, 110)">
          <rect x="0" y="0" width="268" height="34" rx="10" fill="rgba(245, 158, 11, 0.14)" stroke="rgba(245, 158, 11, 0.35)" strokeWidth="1" />
          <text x="14" y="21" fill="#FBBF24" fontSize="11" fontWeight="700">🔥 14-Day Streak</text>
          <text x="254" y="21" fill="#A7F3D0" fontSize="10.5" fontWeight="700" textAnchor="end">Today: 45 min ✓</text>
        </g>

        {/* Active Course Card */}
        <g transform="translate(36, 160)">
          <rect x="0" y="0" width="268" height="180" rx="16" fill="#0E1B38" stroke="rgba(34, 197, 94, 0.35)" strokeWidth="1.2" />

          <rect x="12" y="12" width="244" height="85" rx="10" fill="#00142B" />
          <circle cx="134" cy="54" r="20" fill="rgba(34, 197, 94, 0.35)" />
          <polygon points="129,45 143,54 129,63" fill="#67C84A" />

          <text x="14" y="118" fill="#FFFFFF" fontSize="13" fontWeight="800">UX Design &amp; Architecture</text>
          <text x="14" y="134" fill="#94A3B8" fontSize="10.5">Lesson 12: Micro-interactions &amp; State</text>

          <rect x="14" y="148" width="168" height="7" rx="3.5" fill="rgba(255,255,255,0.12)" />
          <rect x="14" y="148" width="132" height="7" rx="3.5" fill="#22C55E" />
          <text x="190" y="155" fill="#67C84A" fontSize="11" fontWeight="800">78%</text>

          <rect x="218" y="140" width="38" height="26" rx="13" fill="#3E8F2A" />
          <text x="237" y="157" fill="#FFFFFF" fontSize="13" fontWeight="800" textAnchor="middle">▶</text>
        </g>

        {/* Offline Badge */}
        <g transform="translate(36, 356)">
          <rect x="0" y="0" width="268" height="48" rx="12" fill="rgba(34, 197, 94, 0.1)" stroke="rgba(34, 197, 94, 0.3)" strokeWidth="1" />
          <text x="14" y="21" fill="#34D399" fontSize="11" fontWeight="700">⚡ Offline Learning Mode Active</text>
          <text x="14" y="37" fill="#94A3B8" fontSize="9.5">3 Modules downloaded for plane/transit</text>
          <text x="250" y="28" fill="#67C84A" fontSize="14" textAnchor="end">✓</text>
        </g>

        {/* Micro-Quiz Card */}
        <g transform="translate(36, 418)">
          <rect x="0" y="0" width="268" height="64" rx="12" fill="#08142C" stroke="rgba(255,255,255,0.08)" />
          <circle cx="28" cy="32" r="14" fill="rgba(0, 210, 212, 0.15)" />
          <text x="28" y="37" fill="#00D2D4" fontSize="12" textAnchor="middle">📋</text>

          <text x="50" y="26" fill="#FFFFFF" fontSize="11" fontWeight="700">Compliance Knowledge Check</text>
          <text x="50" y="40" fill="#94A3B8" fontSize="9.5">Due tomorrow • 10 Questions</text>
          <text x="50" y="53" fill="#38BDF8" fontSize="9" fontWeight="600">SCORM/xAPI compliant</text>

          <rect x="216" y="22" width="40" height="22" rx="6" fill="#00D2D4" />
          <text x="236" y="36" fill="#00142A" fontSize="10" fontWeight="800" textAnchor="middle">Start</text>
        </g>

        {/* Mobile Navigation */}
        <g transform="translate(18, 516)">
          <rect x="0" y="0" width="304" height="60" rx="18" fill="#040C1E" stroke="rgba(255,255,255,0.08)" />

          <g transform="translate(34, 12)">
            <text x="14" y="16" fill="#67C84A" fontSize="14" textAnchor="middle">🏠</text>
            <text x="14" y="29" fill="#67C84A" fontSize="8" fontWeight="700" textAnchor="middle">Home</text>
          </g>

          <g transform="translate(108, 12)">
            <text x="14" y="16" fill="#94A3B8" fontSize="14" textAnchor="middle">📚</text>
            <text x="14" y="29" fill="#94A3B8" fontSize="8" textAnchor="middle">Courses</text>
          </g>

          <g transform="translate(182, 12)">
            <text x="14" y="16" fill="#94A3B8" fontSize="14" textAnchor="middle">📊</text>
            <text x="14" y="29" fill="#94A3B8" fontSize="8" textAnchor="middle">Stats</text>
          </g>

          <g transform="translate(256, 12)">
            <text x="14" y="16" fill="#94A3B8" fontSize="14" textAnchor="middle">👤</text>
            <text x="14" y="29" fill="#94A3B8" fontSize="8" textAnchor="middle">Profile</text>
          </g>

          {/* iPhone Home Bar */}
          <rect x="112" y="48" width="80" height="3" rx="1.5" fill="#CBD5E1" opacity="0.6" />
        </g>
      </svg>
    </div>
  );
};
