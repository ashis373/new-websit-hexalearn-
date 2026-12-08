import React, { useState, useMemo } from 'react';
import { 
  Home,
  Search, 
  ArrowRight, 
  Play, 
  Layers, 
  ShieldCheck, 
  Award,
  ChevronRight,
  ChevronLeft,
  Mail,
  Phone,
  CheckCircle2,
  TrendingUp,
  Zap,
  Target,
  Share2,
  FileText,
  Globe,
  Activity,
  Check,
  X,
  BarChart3,
  MinusCircle, FlaskConical, Network, Code2,
  PieChart,
  Percent,
  Sliders,
  Sparkles,
  RefreshCw,
  Eye,
  MousePointer
} from 'lucide-react';
import { 
  DIGITAL_MARKETING_DEMOS_DATA, 
  DIGITAL_MARKETING_DEMO_CATEGORIES, 
  DigitalMarketingDemoItem,
  FEATURED_DIGITAL_MARKETING_DEMOS 
} from '../data/digitalMarketingDemos';
import { getAssetUrl } from '../../urlHelper';

interface EngineGraphicProps {
  demoId: string;
}

const EngineGraphic: React.FC<EngineGraphicProps> = ({ demoId }) => {
  switch (demoId) {
    case 'seo-ai-optimisation-engine':
      return (
        <svg viewBox="0 0 340 136" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ display: 'block' }}>
          <defs>
            <linearGradient id="seoGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
            <linearGradient id="seoAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Background Grid Lines */}
          <line x1="20" y1="98" x2="320" y2="98" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
          <line x1="20" y1="58" x2="320" y2="58" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />

          {/* Search Query Mockup Bar */}
          <rect x="20" y="16" width="176" height="26" rx="6" fill="#091838" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="1" />
          <circle cx="34" cy="29" r="4.5" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
          <line x1="37" y1="32" x2="41" y2="36" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
          <text x="47" y="32" fill="#cbd5e1" fontSize="9" fontFamily="monospace">"cloud enterprise lms"</text>
          <line x1="160" y1="23" x2="160" y2="35" stroke="#38bdf8" strokeWidth="1.5" style={{ animation: 'cursorBlink 1s step-end infinite' }} />

          {/* SERP Rank Pill */}
          <rect x="208" y="16" width="112" height="26" rx="6" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1.2" />
          <circle cx="221" cy="29" r="4" fill="#10b981" style={{ animation: 'pulseGlow 2s ease-in-out infinite' }} />
          <text x="232" y="32.5" fill="#34d399" fontSize="9" fontWeight="800">SERP #1 CITATION</text>

          {/* Area Chart Gradient Fill */}
          <path d="M 24 98 Q 80 94, 140 76 T 240 52 L 305 38 L 305 98 Z" fill="url(#seoAreaGrad)" />

          {/* Main Growth Trajectory Curve */}
          <path d="M 24 98 Q 80 94, 140 76 T 240 52 L 305 38" fill="none" stroke="url(#seoGrad1)" strokeWidth="2.6" strokeLinecap="round" />

          {/* Streaming Beam Animation */}
          <path
            d="M 24 98 Q 80 94, 140 76 T 240 52 L 305 38"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.6"
            strokeDasharray="8 60"
            style={{ animation: 'dashStream 2.5s linear infinite' }}
          />

          {/* Schema Entity Nodes */}
          <circle cx="140" cy="76" r="4.5" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />
          <text x="140" y="65" textAnchor="middle" fill="#94a3b8" fontSize="7" fontWeight="700">Schema Graph</text>

          <circle cx="240" cy="52" r="4.5" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
          <text x="240" y="43" textAnchor="middle" fill="#34d399" fontSize="7" fontWeight="700">AI Grounding</text>

          <circle cx="305" cy="38" r="5.5" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" style={{ animation: 'pulseGlow 1.8s ease-in-out infinite' }} />

          {/* Telemetry Strip */}
          <text x="24" y="120" fill="#64748b" fontSize="8" fontWeight="700">ORGANIC REACH:</text>
          <text x="108" y="120" fill="#34d399" fontSize="8.5" fontWeight="800">+340% LIFT</text>
          <text x="195" y="120" fill="#64748b" fontSize="8" fontWeight="700">SCHEMA AUDIT:</text>
          <text x="276" y="120" fill="#38bdf8" fontSize="8.5" fontWeight="800">100% HEALTH</text>
        </svg>
      );

    case 'content-marketing-strategy-planner':
      return (
        <svg viewBox="0 0 340 136" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ display: 'block' }}>
          <defs>
            <linearGradient id="contentLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
          </defs>

          {/* Central Pillar Core Hub */}
          <circle cx="170" cy="54" r="23" fill="#0c1f44" stroke="#38bdf8" strokeWidth="1.8" />
          <circle cx="170" cy="54" r="28" fill="none" stroke="rgba(56, 189, 248, 0.3)" strokeDasharray="3 3" style={{ animation: 'radarPing 3s ease-out infinite' }} />
          <text x="170" y="52" textAnchor="middle" fill="#38bdf8" fontSize="8" fontWeight="900">CORE</text>
          <text x="170" y="62" textAnchor="middle" fill="#ffffff" fontSize="7" fontWeight="700">PILLAR</text>

          {/* Orbiting Satellite Cluster 1: TOFU Guide */}
          <line x1="170" y1="54" x2="60" y2="34" stroke="url(#contentLineGrad)" strokeWidth="1.5" strokeDasharray="4 3" style={{ animation: 'dashStream 3s linear infinite' }} />
          <rect x="20" y="22" width="80" height="24" rx="6" fill="#091936" stroke="#0ea5e9" strokeWidth="1.2" />
          <circle cx="32" cy="34" r="3" fill="#38bdf8" />
          <text x="64" y="37" textAnchor="middle" fill="#cbd5e1" fontSize="7.5" fontWeight="800">TOFU GUIDE</text>

          {/* Orbiting Satellite Cluster 2: MOFU Proof */}
          <line x1="170" y1="54" x2="280" y2="34" stroke="url(#contentLineGrad)" strokeWidth="1.5" strokeDasharray="4 3" style={{ animation: 'dashStream 3s linear infinite' }} />
          <rect x="240" y="22" width="80" height="24" rx="6" fill="#091936" stroke="#818cf8" strokeWidth="1.2" />
          <circle cx="252" cy="34" r="3" fill="#818cf8" />
          <text x="284" y="37" textAnchor="middle" fill="#cbd5e1" fontSize="7.5" fontWeight="800">MOFU PROOF</text>

          {/* Orbiting Satellite Cluster 3: BOFU ROI Engine */}
          <line x1="170" y1="54" x2="170" y2="92" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="116" y="82" width="108" height="22" rx="6" fill="#062b21" stroke="#10b981" strokeWidth="1.2" />
          <circle cx="128" cy="93" r="3" fill="#10b981" style={{ animation: 'pulseGlow 2s infinite' }} />
          <text x="174" y="96" textAnchor="middle" fill="#34d399" fontSize="7.5" fontWeight="800">BOFU ROI ENGINE</text>

          {/* Authority Badges */}
          <rect x="20" y="68" width="82" height="18" rx="4" fill="rgba(56, 189, 248, 0.1)" stroke="rgba(56, 189, 248, 0.3)" />
          <text x="61" y="80" textAnchor="middle" fill="#38bdf8" fontSize="7" fontWeight="700">AUTHORITY 84</text>

          <rect x="238" y="68" width="82" height="18" rx="4" fill="rgba(16, 185, 129, 0.1)" stroke="rgba(16, 185, 129, 0.3)" />
          <text x="279" y="80" textAnchor="middle" fill="#34d399" fontSize="7" fontWeight="700">100% ATTRIBUTION</text>

          {/* Editorial Timeline Strip */}
          <line x1="20" y1="120" x2="320" y2="120" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <circle cx="60" cy="120" r="3" fill="#38bdf8" />
          <text x="60" y="131" textAnchor="middle" fill="#94a3b8" fontSize="6.5">WEEK 1</text>
          <circle cx="135" cy="120" r="3" fill="#38bdf8" />
          <text x="135" y="131" textAnchor="middle" fill="#94a3b8" fontSize="6.5">WEEK 2</text>
          <circle cx="210" cy="120" r="3" fill="#818cf8" />
          <text x="210" y="131" textAnchor="middle" fill="#94a3b8" fontSize="6.5">WEEK 3</text>
          <circle cx="285" cy="120" r="3.5" fill="#10b981" style={{ animation: 'pulseGlow 2s infinite' }} />
          <text x="285" y="131" textAnchor="middle" fill="#34d399" fontSize="6.5" fontWeight="700">WEEK 4 (LIVE)</text>
        </svg>
      );

    case 'performance-marketing-lead-gen-simulator':
      return (
        <svg viewBox="0 0 340 136" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ display: 'block' }}>
          {/* Left Funnel Stages */}
          <path d="M 20 22 L 150 22 L 132 46 L 38 46 Z" fill="rgba(245, 158, 11, 0.18)" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="85" y="36" textAnchor="middle" fill="#fbbf24" fontSize="8" fontWeight="800">CLICKS: 48,200</text>

          <path d="M 40 50 L 130 50 L 116 74 L 54 74 Z" fill="rgba(56, 189, 248, 0.18)" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="85" y="64" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontWeight="800">MQLs: 3,420</text>

          <path d="M 56 78 L 114 78 L 102 102 L 68 102 Z" fill="rgba(16, 185, 129, 0.25)" stroke="#10b981" strokeWidth="1.2" />
          <text x="85" y="92" textAnchor="middle" fill="#34d399" fontSize="8" fontWeight="800">SQLs: 840</text>

          {/* Falling Lead Particles */}
          <circle cx="85" cy="48" r="2.5" fill="#f59e0b" />
          <circle cx="85" cy="76" r="2.5" fill="#38bdf8" />
          <circle cx="85" cy="104" r="3.5" fill="#10b981" style={{ animation: 'pulseGlow 2s infinite' }} />

          {/* Divider Line */}
          <line x1="168" y1="18" x2="168" y2="118" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Right Speedometer Arc */}
          <path d="M 194 88 A 46 46 0 0 1 316 88" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="6" strokeLinecap="round" />
          <path d="M 194 88 A 46 46 0 0 1 298 54" fill="none" stroke="#10b981" strokeWidth="6" strokeLinecap="round" />

          {/* Speedometer Center Value */}
          <text x="255" y="76" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="900">4.8x</text>
          <text x="255" y="88" textAnchor="middle" fill="#10b981" fontSize="7.5" fontWeight="800">TARGET ROAS</text>

          {/* Metrics Badges */}
          <rect x="188" y="100" width="62" height="18" rx="4" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1" />
          <text x="219" y="112" textAnchor="middle" fill="#34d399" fontSize="7.5" fontWeight="800">-38% CAC</text>

          <rect x="258" y="100" width="65" height="18" rx="4" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="1" />
          <text x="290.5" y="112" textAnchor="middle" fill="#fbbf24" fontSize="7.5" fontWeight="800">$180k REV</text>
        </svg>
      );

    case 'social-media-engagement-studio':
      return (
        <svg viewBox="0 0 340 136" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ display: 'block' }}>
          {/* Radar Sonar Ping Sweep */}
          <circle cx="85" cy="65" r="48" fill="none" stroke="rgba(139, 92, 246, 0.15)" strokeWidth="1" />
          <circle cx="85" cy="65" r="32" fill="none" stroke="rgba(139, 92, 246, 0.25)" strokeWidth="1" />
          <circle cx="85" cy="65" r="16" fill="rgba(139, 92, 246, 0.15)" stroke="#8b5cf6" strokeWidth="1" />
          <circle cx="85" cy="65" r="8" fill="none" stroke="#a78bfa" strokeWidth="1.5" style={{ animation: 'radarPing 2.5s ease-out infinite' }} />

          {/* Crosshairs */}
          <line x1="37" y1="65" x2="133" y2="65" stroke="rgba(139, 92, 246, 0.18)" strokeWidth="1" />
          <line x1="85" y1="17" x2="85" y2="113" stroke="rgba(139, 92, 246, 0.18)" strokeWidth="1" />

          {/* Platform Nodes */}
          <circle cx="68" cy="42" r="4.5" fill="#0284c7" stroke="#ffffff" strokeWidth="1.2" />
          <text x="68" y="34" textAnchor="middle" fill="#38bdf8" fontSize="6.5" fontWeight="800">LinkedIn</text>

          <circle cx="112" cy="50" r="4.5" fill="#ef4444" stroke="#ffffff" strokeWidth="1.2" />
          <text x="112" y="42" textAnchor="middle" fill="#f87171" fontSize="6.5" fontWeight="800">YouTube</text>

          <circle cx="95" cy="90" r="4.5" fill="#10b981" stroke="#ffffff" strokeWidth="1.2" style={{ animation: 'pulseGlow 2s infinite' }} />
          <text x="95" y="102" textAnchor="middle" fill="#34d399" fontSize="6.5" fontWeight="800">X / Meta</text>

          <circle cx="85" cy="65" r="3" fill="#ffffff" />

          {/* Sentiment Spectrum Container */}
          <rect x="158" y="16" width="168" height="50" rx="8" fill="#0c112e" stroke="rgba(139, 92, 246, 0.35)" strokeWidth="1" />
          <text x="170" y="32" fill="#a78bfa" fontSize="8" fontWeight="800">SENTIMENT SPECTRUM</text>
          <text x="296" y="32" fill="#10b981" fontSize="9" fontWeight="900">94% +VE</text>

          {/* Equalizer Frequency Wave Bars */}
          <rect x="170" y="42" width="6" height="16" rx="2" fill="#8b5cf6" style={{ animation: 'wavePulse 1.2s ease-in-out infinite' }} />
          <rect x="181" y="38" width="6" height="20" rx="2" fill="#a78bfa" style={{ animation: 'wavePulse 1.6s ease-in-out infinite 0.2s' }} />
          <rect x="192" y="36" width="6" height="22" rx="2" fill="#38bdf8" style={{ animation: 'wavePulse 1.4s ease-in-out infinite 0.4s' }} />
          <rect x="203" y="40" width="6" height="18" rx="2" fill="#10b981" style={{ animation: 'wavePulse 1.8s ease-in-out infinite 0.1s' }} />
          <rect x="214" y="34" width="6" height="24" rx="2" fill="#34d399" style={{ animation: 'wavePulse 1.5s ease-in-out infinite 0.3s' }} />
          <rect x="225" y="40" width="6" height="18" rx="2" fill="#10b981" style={{ animation: 'wavePulse 1.3s ease-in-out infinite 0.5s' }} />
          <rect x="236" y="38" width="6" height="20" rx="2" fill="#a78bfa" style={{ animation: 'wavePulse 1.7s ease-in-out infinite 0.2s' }} />
          <rect x="247" y="42" width="6" height="16" rx="2" fill="#8b5cf6" style={{ animation: 'wavePulse 1.4s ease-in-out infinite 0.4s' }} />
          <rect x="258" y="39" width="6" height="19" rx="2" fill="#38bdf8" style={{ animation: 'wavePulse 1.6s ease-in-out infinite 0.1s' }} />
          <rect x="269" y="41" width="6" height="17" rx="2" fill="#10b981" style={{ animation: 'wavePulse 1.5s ease-in-out infinite 0.3s' }} />
          <rect x="280" y="37" width="6" height="21" rx="2" fill="#34d399" style={{ animation: 'wavePulse 1.8s ease-in-out infinite 0.2s' }} />
          <rect x="291" y="42" width="6" height="16" rx="2" fill="#a78bfa" style={{ animation: 'wavePulse 1.3s ease-in-out infinite 0.4s' }} />
          <rect x="302" y="40" width="6" height="18" rx="2" fill="#8b5cf6" style={{ animation: 'wavePulse 1.5s ease-in-out infinite 0.1s' }} />

          {/* Bottom Acceleration Box */}
          <rect x="158" y="74" width="168" height="44" rx="8" fill="rgba(16, 185, 129, 0.1)" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1" />
          <text x="170" y="92" fill="#cbd5e1" fontSize="7.5" fontWeight="700">VIRAL REACH VELOCITY</text>
          <text x="170" y="107" fill="#34d399" fontSize="10.5" fontWeight="900">+320% ACCELERATION</text>
          <circle cx="305" cy="96" r="5" fill="#10b981" style={{ animation: 'pulseGlow 2s infinite' }} />
        </svg>
      );

    case 'marketing-automation-email-lifecycle-engine':
      return (
        <svg viewBox="0 0 340 136" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ display: 'block' }}>
          {/* Flowchart Node 1: Event Trigger */}
          <rect x="15" y="24" width="82" height="34" rx="6" fill="#1e1035" stroke="#ec4899" strokeWidth="1.2" />
          <circle cx="27" cy="41" r="4" fill="#ec4899" />
          <text x="36" y="38" fill="#f472b6" fontSize="7" fontWeight="800">TRIGGER:</text>
          <text x="36" y="48" fill="#ffffff" fontSize="7.5" fontWeight="700">Demo Exit</text>

          {/* Arrow 1 */}
          <path d="M 97 41 L 126 41" fill="none" stroke="#ec4899" strokeWidth="2" strokeDasharray="3 3" style={{ animation: 'dashStream 2s linear infinite' }} />
          <polygon points="126,38 132,41 126,44" fill="#ec4899" />

          {/* Flowchart Node 2: Decision Rhombus */}
          <polygon points="170,22 206,41 170,60 134,41" fill="#161b3d" stroke="#818cf8" strokeWidth="1.4" />
          <text x="170" y="39" textAnchor="middle" fill="#c7d2fe" fontSize="7" fontWeight="800">LEAD SCORE</text>
          <text x="170" y="48" textAnchor="middle" fill="#38bdf8" fontSize="8" fontWeight="900">&gt; 80 ?</text>

          {/* Branch A: YES -> CRM Instant Alert (Up-Right) */}
          <path d="M 188 32 Q 220 18, 238 18" fill="none" stroke="#10b981" strokeWidth="1.8" />
          <rect x="238" y="8" width="88" height="24" rx="5" fill="#062b21" stroke="#10b981" strokeWidth="1.2" />
          <circle cx="249" cy="20" r="3" fill="#10b981" style={{ animation: 'pulseGlow 1.8s infinite' }} />
          <text x="256" y="23.5" fill="#34d399" fontSize="7.5" fontWeight="800">SDR ALERT (SLACK)</text>

          {/* Branch B: NO -> Automated Nurture Drip (Down-Right) */}
          <path d="M 188 50 Q 220 62, 238 62" fill="none" stroke="#ec4899" strokeWidth="1.8" />
          <rect x="238" y="50" width="88" height="24" rx="5" fill="#2d1033" stroke="#f472b6" strokeWidth="1.2" />
          <circle cx="249" cy="62" r="3" fill="#ec4899" />
          <text x="256" y="65.5" fill="#fbcfe8" fontSize="7.5" fontWeight="800">DRIP CAMPAIGN</text>

          {/* Bottom Lifecycle Retention Metric Strip */}
          <rect x="15" y="88" width="310" height="34" rx="7" fill="rgba(236, 72, 153, 0.08)" stroke="rgba(236, 72, 153, 0.25)" strokeWidth="1" />
          <circle cx="30" cy="105" r="4.5" fill="#10b981" style={{ animation: 'pulseGlow 2s infinite' }} />
          <text x="42" y="102" fill="#cbd5e1" fontSize="7.5" fontWeight="700">LIFECYCLE RETENTION:</text>
          <text x="42" y="113" fill="#94a3b8" fontSize="7">DYNAMIC BEHAVIORAL TRIGGERS</text>
          <text x="268" y="109" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="900">+65% RETENTION</text>
        </svg>
      );

    case 'website-optimisation-analytics-suite':
      return (
        <svg viewBox="0 0 340 136" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ display: 'block' }}>
          <defs>
            <radialGradient id="heatHotspot" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.9" />
              <stop offset="40%" stopColor="#f59e0b" stopOpacity="0.7" />
              <stop offset="80%" stopColor="#06b6d4" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
            </radialGradient>
          </defs>

          {/* Mini Browser Window Wireframe */}
          <rect x="18" y="16" width="152" height="104" rx="6" fill="#061226" stroke="rgba(6, 182, 212, 0.35)" strokeWidth="1.2" />
          {/* Browser Header Bar */}
          <rect x="18" y="16" width="152" height="16" rx="6" fill="#091b38" />
          <circle cx="26" cy="24" r="2.5" fill="#ef4444" />
          <circle cx="33" cy="24" r="2.5" fill="#f59e0b" />
          <circle cx="40" cy="24" r="2.5" fill="#10b981" />
          <rect x="48" y="20" width="102" height="8" rx="3" fill="#040e24" />
          <text x="52" y="26.5" fill="#94a3b8" fontSize="5.5" fontFamily="monospace">hexalearn.com/solutions</text>

          {/* Webpage Hero Layout Wireframe */}
          <rect x="26" y="40" width="68" height="6" rx="2" fill="#1e3a5f" />
          <rect x="26" y="50" width="48" height="4" rx="1.5" fill="#172b47" />

          {/* Primary CTA Button with Thermal Heatmap Glow */}
          <rect x="26" y="62" width="55" height="18" rx="4" fill="#0284c7" />
          <text x="53.5" y="74" textAnchor="middle" fill="#ffffff" fontSize="6.5" fontWeight="800">GET STARTED</text>

          {/* Thermal Glow Ripple on CTA */}
          <circle cx="53.5" cy="71" r="24" fill="url(#heatHotspot)" />
          <circle cx="53.5" cy="71" r="14" fill="none" stroke="#ef4444" strokeWidth="1.5" style={{ animation: 'radarPing 2s ease-out infinite' }} />

          {/* Secondary Wireframe Cards */}
          <rect x="26" y="88" width="38" height="20" rx="3" fill="#0e2444" />
          <rect x="70" y="88" width="38" height="20" rx="3" fill="#0e2444" />
          <rect x="114" y="88" width="45" height="20" rx="3" fill="#0e2444" />

          {/* Right Side: A/B Split Test Comparison */}
          <rect x="182" y="16" width="144" height="104" rx="8" fill="#07132b" stroke="rgba(52, 211, 153, 0.3)" strokeWidth="1.2" />
          <text x="254" y="32" textAnchor="middle" fill="#38bdf8" fontSize="8" fontWeight="800">A/B CONVERSION TEST</text>

          {/* Variant A (Control) */}
          <text x="194" y="49" fill="#94a3b8" fontSize="7.5" fontWeight="700">A: Control</text>
          <text x="312" y="49" textAnchor="end" fill="#94a3b8" fontSize="7.5" fontWeight="700">2.1% CR</text>
          <rect x="194" y="54" width="120" height="6" rx="3" fill="#1e293b" />
          <rect x="194" y="54" width="42" height="6" rx="3" fill="#64748b" />

          {/* Variant B (HexaLearn Variant - Winner) */}
          <text x="194" y="75" fill="#34d399" fontSize="8" fontWeight="900">B: HexaLearn</text>
          <text x="312" y="75" textAnchor="end" fill="#34d399" fontSize="8.5" fontWeight="900">4.8% CR</text>
          <rect x="194" y="80" width="120" height="6" rx="3" fill="#1e293b" />
          <rect x="194" y="80" width="98" height="6" rx="3" fill="#10b981" />

          {/* Winner Banner */}
          <rect x="194" y="94" width="120" height="16" rx="4" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="1" />
          <circle cx="206" cy="102" r="3.5" fill="#10b981" style={{ animation: 'pulseGlow 2s infinite' }} />
          <text x="258" y="105" textAnchor="middle" fill="#34d399" fontSize="7.5" fontWeight="900">+128% STATISTICAL LIFT</text>
        </svg>
      );

    default:
      return null;
  }
};

interface DigitalMarketingDemosPageProps {
  onOpenConsultation?: (topic: string) => void;
  onNavigate?: (route: string) => void;
}

export const DigitalMarketingDemosPage: React.FC<DigitalMarketingDemosPageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const seoAnalyticsSvg = `${cleanBaseUrl}images/marketing/Seo%20Analytics%20Team.svg`;

  const [selectedCategory, setSelectedCategory] = useState<string>('All Growth Engines');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeSimulatorIndex, setActiveSimulatorIndex] = useState<number>(0);
  const [selectedPlaybookModal, setSelectedPlaybookModal] = useState<DigitalMarketingDemoItem | null>(null);

  // Interactive Simulation Modal State
  const [simMonthlySpend, setSimMonthlySpend] = useState<number>(25000);
  const [simActivePersona, setSimActivePersona] = useState<string>('Enterprise CTO');
  const [simCroVariant, setSimCroVariant] = useState<'control' | 'variantB'>('variantB');
  const [simSocialTab, setSimSocialTab] = useState<'linkedin' | 'youtube' | 'x'>('linkedin');
  const [simAutomationStep, setSimAutomationStep] = useState<number>(2);
  const [simSchemaVerified, setSimSchemaVerified] = useState<boolean>(true);

  // Filtered Demos Calculation
  const filteredDemos = useMemo(() => {
    return DIGITAL_MARKETING_DEMOS_DATA.filter((demo) => {
      const matchesCategory = 
        selectedCategory === 'All Growth Engines' || demo.category === selectedCategory;
      const matchesSearch = 
        searchQuery.trim() === '' ||
        demo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        demo.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        demo.platformsOrTools.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
        demo.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Growth Simulator Models for Section 1 (Carousel Scenarios)
  const growthModels = [
    {
      id: 'b2b-abm',
      shortTitle: 'Enterprise ABM',
      title: 'Enterprise ABM revenue engine',
      timeframe: '90-Day Sprint',
      pipeline: '$4.2M SQLs',
      cacReduction: '-38% CAC',
      roas: '4.2x ROAS',
      accentColor: '#3E8F2A',
      channels: [
        { name: 'Targeted LinkedIn & 6sense ABM', share: '45%', color: '#3E8F2A' },
        { name: 'Executive Whitepaper Thought Leadership', share: '30%', color: '#00d2d4' },
        { name: 'High-Intent Search Gating', share: '25%', color: '#004593' }
      ],
      description: 'Synchronized multi-channel account-based marketing campaign aligning digital ad targeting with sales outreach sequences for Tier-1 enterprise accounts.',
      keyTactic: 'Dynamic account landing pages personalized by industry vertical, company size, and tech stack.',
      paybackPeriod: '< 75 Days',
      conversionVelocity: '2.8x Faster'
    },
    {
      id: 'plg-saas',
      shortTitle: 'Product-Led SaaS',
      title: 'Product-led SaaS conversion loop',
      timeframe: '45-Day Sprint',
      pipeline: '+48% Conversion',
      cacReduction: '-26% CAC',
      roas: '5.1x LTV:CAC',
      accentColor: '#00d2d4',
      channels: [
        { name: 'In-App Behavioral Milestones', share: '50%', color: '#00d2d4' },
        { name: 'Lifecycle Nurture & Re-Engagement', share: '30%', color: '#004593' },
        { name: 'Self-Serve Checkout Optimization', share: '20%', color: '#3E8F2A' }
      ],
      description: 'Removing activation friction and guiding free-tier users to their "aha!" moment within 3 minutes of initial sign-up to maximize organic customer expansion.',
      keyTactic: 'Multi-variant onboarding wizard tests driving instant feature adoption and frictionless checkout.',
      paybackPeriod: '< 30 Days',
      conversionVelocity: '3.4x Faster'
    },
    {
      id: 'seo-geo-dominance',
      shortTitle: 'Generative SEO & GEO',
      title: 'Generative SEO & knowledge graph engine',
      timeframe: '6-Month Sprint',
      pipeline: '+240% Inbound',
      cacReduction: '-64% Organic CAC',
      roas: '8.4x Long-Term',
      accentColor: '#67C84A',
      channels: [
        { name: 'AI Search & GEO Schema Layer', share: '55%', color: '#67C84A' },
        { name: 'Programmatic Pillar Pages', share: '30%', color: '#00d2d4' },
        { name: 'Technical Edge Sitemaps & Speed', share: '15%', color: '#004593' }
      ],
      description: 'Structured JSON-LD and semantic entity graphs optimized for Google AI Overviews, ChatGPT Search, and Gemini answering engines.',
      keyTactic: 'Automated entity alignment indexing 1,200 commercial solution queries with zero duplicate content.',
      paybackPeriod: 'Compound ROI',
      conversionVelocity: 'Continuous'
    },
    {
      id: 'lifecycle-automation',
      shortTitle: 'Lifecycle Automation',
      title: 'Omnichannel retention & automated lifecycle loop',
      timeframe: '60-Day Sprint',
      pipeline: '+65% Retention',
      cacReduction: '-32% Churn',
      roas: '5.8x LTV:CAC',
      accentColor: '#004593',
      channels: [
        { name: 'Triggered Event Workflows (Klaviyo/Marketo)', share: '40%', color: '#004593' },
        { name: 'Predictive Churn Interventions', share: '35%', color: '#00d2d4' },
        { name: 'Automated VIP Upsell Triggers', share: '25%', color: '#3E8F2A' }
      ],
      description: 'Behavioral event-driven lifecycle automation delivering personalized messaging at key customer retention milestones.',
      keyTactic: 'Predictive scoring model triggering proactive account management alerts 14 days before license renewal.',
      paybackPeriod: '< 45 Days',
      conversionVelocity: '2.1x Faster'
    }
  ];

  const handlePrevSimulator = () => {
    setActiveSimulatorIndex((prev) => (prev === 0 ? growthModels.length - 1 : prev - 1));
  };

  const handleNextSimulator = () => {
    setActiveSimulatorIndex((prev) => (prev === growthModels.length - 1 ? 0 : prev + 1));
  };

  const activeModel = growthModels[activeSimulatorIndex];

  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh' }}>
      {/* ========================================================================= */}
      {/* 01. HERO SHOWCASE HEADER                                                  */}
      {/* ========================================================================= */}
      <section
        id="hero"
        style={{
          backgroundColor: '#020b1e',
          backgroundImage: `
            radial-gradient(circle at 85% 15%, rgba(16, 185, 129, 0.22) 0%, transparent 55%),
            radial-gradient(circle at 15% 85%, rgba(14, 165, 233, 0.15) 0%, transparent 50%),
            linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 100% 100%, 32px 32px, 32px 32px',
          color: '#ffffff',
          paddingTop: 'calc(100px + clamp(1.5rem, 3vw, 2.5rem))',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="container-wide">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '2rem',
              position: 'relative',
              zIndex: 5
            }}
          >
            <ol
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                listStyle: 'none',
                padding: 0,
                margin: 0,
                gap: '0.5rem 0.7rem',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)',
                fontSize: '0.78rem',
                lineHeight: 1.45
              }}
            >
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('/');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'rgba(255, 255, 255, 0.72)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#34d399';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  <Home size={13} />
                  <span>Home</span>
                </a>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)', flexShrink: 0 }} />

              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('/services');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'rgba(255, 255, 255, 0.72)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#34d399';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  <span>Services</span>
                </a>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)', flexShrink: 0 }} />

              <li>
                <a
                  href="/services/digital-marketing"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('/services/digital-marketing');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'rgba(255, 255, 255, 0.72)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#34d399';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  <span>Digital Growth</span>
                </a>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)', flexShrink: 0 }} />

              <li
                aria-current="page"
                style={{
                  display: 'inline-flex',
                  alignItems: 'flex-start',
                  gap: '0.5rem',
                  color: '#ffffff',
                  fontWeight: 700,
                  letterSpacing: '0.02em',
                  textDecoration: 'none'
                ,
                  maxWidth: '100%'
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '6px',
                    height: '6px',
                    flexShrink: 0,
                    marginTop: '0.45em',
                    borderRadius: '50%',
                    background: '#67C84A',
                    display: 'inline-block',
                    boxShadow: '0 0 8px #67C84A'
                  }}
                />
                <span>Interactive demos</span>
              </li>
            </ol>
          </nav>

          {/* Hero 2-Column Split Architecture */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: 'clamp(2rem, 4vw, 3.5rem)',
              alignItems: 'center'
            }}
          >
            {/* Left Narrative Column */}
            <div>
              {/* Hero H1 */}
              <h1
                style={{
                  fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                  fontWeight: 800,
                  lineHeight: 1.18,
                  letterSpacing: '-0.035em',
                  color: '#ffffff',
                  margin: '0 0 1.25rem'
                }}
              >
                Interactive marketing simulations<br />
                <span
                  style={{
                    display: 'inline',
                    background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  Engineered for measurable growth
                </span>
              </h1>

              {/* Hero Description */}
              <p
                style={{
                  fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.85)',
                  lineHeight: 1.65,
                  maxWidth: '65ch',
                  margin: '0 0 2rem'
                }}
              >
                Explore performance-driven marketing experiences across AI search optimisation, paid acquisition, content strategy, marketing automation, and conversion analytics built by HexaLearn.
              </p>

              {/* Feature Trust Pills */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.25rem',
                  flexWrap: 'wrap',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                  fontSize: '0.85rem',
                  color: 'rgba(255, 255, 255, 0.9)'
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <TrendingUp size={16} color="#34d399" />
                  <span>Full-funnel growth &amp; revenue telemetry</span>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <ShieldCheck size={16} color="#38bdf8" />
                  <span>AI-ready SEO &amp; schema architecture</span>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Award size={16} color="var(--brand-accent-vibrant, #67C84A)" />
                  <span>100% Full campaign &amp; data ownership</span>
                </span>
              </div>
            </div>

            {/* Right SEO Analytics Team SVG Showcase */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <div
                style={{
                  width: '100%',
                  maxWidth: '560px',
                  position: 'relative',
                  borderRadius: '24px',
                  background: 'radial-gradient(ellipse at 50% 50%, rgba(0, 210, 212, 0.12) 0%, rgba(103, 200, 74, 0.08) 50%, rgba(2, 11, 30, 0.85) 100%)',
                  border: '1px solid rgba(0, 210, 212, 0.35)',
                  boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65), 0 0 45px rgba(0, 210, 212, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
                  padding: '1.5rem',
                  overflow: 'hidden'
                }}
              >
                {/* Ambient Glows */}
                <div
                  style={{
                    position: 'absolute',
                    top: '-20%',
                    right: '-10%',
                    width: '260px',
                    height: '260px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(103, 200, 74, 0.25) 0%, transparent 70%)',
                    filter: 'blur(40px)',
                    pointerEvents: 'none'
                  }}
                  aria-hidden="true"
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '-20%',
                    left: '-10%',
                    width: '260px',
                    height: '260px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(0, 210, 212, 0.22) 0%, transparent 70%)',
                    filter: 'blur(40px)',
                    pointerEvents: 'none'
                  }}
                  aria-hidden="true"
                />

                {/* Top Cockpit Header Bar */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingBottom: '0.85rem',
                    marginBottom: '0.75rem',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                    position: 'relative',
                    zIndex: 2
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#67C84A', boxShadow: '0 0 10px #67C84A' }} />
                    <span style={{ fontSize: '0.74rem', fontFamily: 'monospace', fontWeight: 700, color: '#e2e8f0', letterSpacing: '0.04em' }}>
                      SEO_INTELLIGENCE :: LIVE ENGINE
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontFamily: 'monospace',
                      fontWeight: 800,
                      padding: '0.22rem 0.65rem',
                      borderRadius: 'var(--radius-full, 9999px)',
                      backgroundColor: 'rgba(0, 210, 212, 0.15)',
                      color: '#00d2d4',
                      border: '1px solid rgba(0, 210, 212, 0.4)',
                      letterSpacing: '0.05em'
                    }}
                  >
                    AI SEARCH OPTIMIZED
                  </span>
                </div>

                {/* SVG Illustration */}
                <div
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: '0.2rem 0'
                  }}
                >
                  <img
                    src={seoAnalyticsSvg}
                    alt="SEO Analytics &amp; Marketing Intelligence Team - HexaLearn"
                    style={{
                      width: '100%',
                      height: 'auto',
                      maxHeight: '380px',
                      display: 'block',
                      objectFit: 'contain',
                      filter: 'drop-shadow(0 14px 28px rgba(0, 18, 56, 0.55)) drop-shadow(0 0 20px rgba(0, 210, 212, 0.2))'
                    }}
                  />
                </div>

                {/* Bottom Telemetry Metrics Strip */}
                
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 1: LIVE CAMPAIGN SIMULATOR & GROWTH CALCULATOR                    */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: 'var(--bg-secondary, #f8fafc)',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)',
          position: 'relative'
        }}
      >
        <div className="container-wide">
          {/* Centered Section Header */}
          <div
            style={{
              textAlign: 'center',
              maxWidth: '820px',
              margin: '0 auto clamp(2rem, 3.5vw, 3.25rem)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            <div
              className="badge-pill"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontWeight: 800,
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: 'rgba(73, 164, 41, 0.10)',
                color: 'var(--brand-primary, #3E8F2A)',
                border: '1px solid rgba(73, 164, 41, 0.25)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.85rem'
              }}
            >
              <TrendingUp size={13} color="var(--brand-primary, #3E8F2A)" />
              <span>GROWTH SCENARIO SIMULATOR</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                color: 'var(--brand-navy-950, #001238)',
                lineHeight: 1.2,
                letterSpacing: '-0.025em',
                margin: '0 0 0.75rem'
              }}
            >
              Live campaign revenue modeler
            </h2>
            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-secondary, #475569)',
                lineHeight: 1.65,
                maxWidth: '800px',
                margin: 0
              }}
            >
              Simulate full-funnel customer acquisition sprints and evaluate projected pipeline acceleration across core channels.
            </p>
          </div>

          {/* Scoped CSS for full-width grid and slick slide animation */}
          <style>{`
            .growth-scenario-tabs-grid {
              display: grid;
              grid-template-columns: repeat(4, 1fr);
              gap: 0.85rem;
              width: 100%;
              margin: 0 0 1.75rem 0;
            }
            @media (max-width: 1024px) {
              .growth-scenario-tabs-grid {
                grid-template-columns: repeat(2, 1fr);
              }
            }
            @media (max-width: 580px) {
              .growth-scenario-tabs-grid {
                grid-template-columns: 1fr;
              }
            }
            @keyframes simulatorSlideIn {
              from {
                opacity: 0.25;
                transform: translateY(4px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
            .simulator-slide-content {
              animation: simulatorSlideIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
          `}</style>

          {/* Full-Width Carousel Scenario Selector Bar (Aligned with Container Edges) */}
          <div className="growth-scenario-tabs-grid">
            {growthModels.map((model, idx) => {
              const isActive = activeSimulatorIndex === idx;
              return (
                <button
                  key={model.id}
                  onClick={() => setActiveSimulatorIndex(idx)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.65rem',
                    padding: '0.75rem 1.15rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.75)',
                    border: isActive
                      ? `2px solid ${model.accentColor}`
                      : '1.5px solid var(--border-light, #e2e8f0)',
                    color: isActive ? 'var(--brand-navy-950, #001238)' : 'var(--text-secondary, #475569)',
                    boxShadow: isActive
                      ? `0 8px 24px rgba(0, 18, 56, 0.08), 0 0 0 3px ${model.accentColor}18`
                      : 'none',
                    cursor: 'pointer',
                    transition: 'all 0.22s ease',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    boxSizing: 'border-box'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = '#ffffff';
                      e.currentTarget.style.borderColor = 'var(--border-dark, #cbd5e1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.75)';
                      e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                    }
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', minWidth: 0 }}>
                    <span
                      style={{
                        width: '22px',
                        height: '22px',
                        minWidth: '22px',
                        borderRadius: '50%',
                        backgroundColor: isActive ? model.accentColor : 'rgba(100, 116, 139, 0.15)',
                        color: isActive ? '#ffffff' : 'var(--text-muted, #64748b)',
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {model.shortTitle}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: '0.7rem',
                      padding: '0.2rem 0.55rem',
                      borderRadius: '4px',
                      backgroundColor: isActive ? `${model.accentColor}18` : 'rgba(0, 0, 0, 0.04)',
                      color: isActive ? model.accentColor : 'var(--text-muted, #64748b)',
                      fontWeight: 700,
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {model.timeframe}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Full-Width Carousel Stage (Aligned Flush with Container Grid, Fixed Height Across All Slides) */}
          <div style={{ width: '100%', position: 'relative' }}>
            {/* Active Carousel Card */}
            <div
              key={activeModel.id}
              className="simulator-slide-content"
              style={{
                width: '100%',
                backgroundColor: '#ffffff',
                borderRadius: '20px',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                padding: 'clamp(1.75rem, 3.2vw, 2.75rem)',
                boxShadow: '0 16px 40px rgba(0, 18, 56, 0.07)',
                position: 'relative',
                overflow: 'hidden',
                minHeight: '520px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxSizing: 'border-box'
              }}
            >
              {/* Decorative Accent Glow in Top-Right Corner */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '280px',
                  height: '280px',
                  background: `radial-gradient(circle at 100% 0%, ${activeModel.accentColor}18 0%, transparent 70%)`,
                  pointerEvents: 'none'
                }}
              />

              {/* Top Section: Header + Description + 2-Column Details */}
              <div>
                {/* Top Header Row of the Card */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    marginBottom: '1.25rem',
                    position: 'relative'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          padding: '0.25rem 0.65rem',
                          borderRadius: 'var(--radius-full, 9999px)',
                          backgroundColor: `${activeModel.accentColor}15`,
                          color: activeModel.accentColor,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase'
                        }}
                      >
                        {activeModel.timeframe}
                      </span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted, #64748b)', fontWeight: 700 }}>
                        SCENARIO {String(activeSimulatorIndex + 1).padStart(2, '0')} / {String(growthModels.length).padStart(2, '0')}
                      </span>
                    </div>
                    <h3
                      style={{
                        fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)',
                        fontWeight: 800,
                        color: 'var(--brand-navy-950, #001238)',
                        lineHeight: 1.25,
                        margin: 0,
                        minHeight: '2.4rem',
                        display: 'flex',
                        alignItems: 'center'
                      }}
                    >
                      {activeModel.title}
                    </h3>
                  </div>

                  {/* KPI Metric Triad Pills - Official Brand Palette */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      flexWrap: 'wrap'
                    }}
                  >
                    <div
                      style={{
                        padding: '0.45rem 0.85rem',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(62, 143, 42, 0.08)',
                        border: '1px solid rgba(62, 143, 42, 0.25)',
                        textAlign: 'center',
                        minWidth: '85px'
                      }}
                    >
                      <div style={{ fontSize: '0.68rem', color: '#3E8F2A', fontWeight: 800 }}>PIPELINE</div>
                      <div style={{ fontSize: '1rem', fontWeight: 800, color: '#3E8F2A' }}>{activeModel.pipeline}</div>
                    </div>
                    <div
                      style={{
                        padding: '0.45rem 0.85rem',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(0, 210, 212, 0.08)',
                        border: '1px solid rgba(0, 210, 212, 0.25)',
                        textAlign: 'center',
                        minWidth: '85px'
                      }}
                    >
                      <div style={{ fontSize: '0.68rem', color: '#008b8d', fontWeight: 800 }}>CAC IMPACT</div>
                      <div style={{ fontSize: '1rem', fontWeight: 800, color: '#008b8d' }}>{activeModel.cacReduction}</div>
                    </div>
                    <div
                      style={{
                        padding: '0.45rem 0.85rem',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(0, 69, 147, 0.08)',
                        border: '1px solid rgba(0, 69, 147, 0.25)',
                        textAlign: 'center',
                        minWidth: '85px'
                      }}
                    >
                      <div style={{ fontSize: '0.68rem', color: '#004593', fontWeight: 800 }}>TARGET ROAS</div>
                      <div style={{ fontSize: '1rem', fontWeight: 800, color: '#004593' }}>{activeModel.roas}</div>
                    </div>
                  </div>
                </div>

                {/* Description (Locked min-height for zero slide shift) */}
                <p
                  style={{
                    fontSize: '0.96rem',
                    color: 'var(--text-secondary, #475569)',
                    lineHeight: 1.65,
                    margin: '0 0 1.75rem',
                    maxWidth: '85ch',
                    minHeight: '3.6rem',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                >
                  {activeModel.description}
                </p>

                {/* 2-Column Split: Channel Attribution Velocity vs Sprint Playbook */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                    gap: '1.5rem',
                    marginBottom: '1.75rem'
                  }}
                >
                  {/* Channel Attribution Breakdown (Uniform 210px min-height) */}
                  <div
                    style={{
                      backgroundColor: 'var(--bg-secondary, #f8fafc)',
                      borderRadius: '14px',
                      padding: '1.25rem',
                      border: '1px solid var(--border-light, #e2e8f0)',
                      minHeight: '210px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      boxSizing: 'border-box'
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        color: 'var(--brand-navy-950, #001238)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        marginBottom: '0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem'
                      }}
                    >
                      <BarChart3 size={14} color={activeModel.accentColor} />
                      <span>ATTRIBUTION CHANNEL CONTRIBUTION:</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                      {activeModel.channels.map((chan, idx) => (
                        <div key={idx}>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              fontSize: '0.82rem',
                              color: 'var(--brand-navy-950, #001238)',
                              marginBottom: '0.35rem',
                              fontWeight: 600
                            }}
                          >
                            <span>{chan.name}</span>
                            <strong style={{ color: chan.color, fontWeight: 800 }}>{chan.share}</strong>
                          </div>
                          <div
                            style={{
                              height: '7px',
                              backgroundColor: 'rgba(0, 0, 0, 0.06)',
                              borderRadius: '4px',
                              overflow: 'hidden'
                            }}
                          >
                            <div
                              style={{
                                width: chan.share,
                                height: '100%',
                                backgroundColor: chan.color,
                                borderRadius: '4px',
                                transition: 'width 0.6s ease'
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Execution Playbook & Sprint Milestones (Uniform 210px min-height) */}
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      minHeight: '210px',
                      boxSizing: 'border-box'
                    }}
                  >
                    {/* Key Tactic Highlight Card */}
                    <div
                      style={{
                        backgroundColor: `${activeModel.accentColor}0e`,
                        borderRadius: '14px',
                        padding: '1.25rem',
                        border: `1.5px solid ${activeModel.accentColor}33`,
                        flex: 1,
                        minHeight: '115px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        boxSizing: 'border-box'
                      }}
                    >
                      <div
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          color: activeModel.accentColor,
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          marginBottom: '0.5rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem'
                        }}
                      >
                        <Target size={14} color={activeModel.accentColor} />
                        <span>EXECUTION PLAYBOOK &amp; TACTIC:</span>
                      </div>
                      <p
                        style={{
                          fontSize: '0.88rem',
                          color: 'var(--brand-navy-950, #001238)',
                          lineHeight: 1.6,
                          margin: 0,
                          fontWeight: 500
                        }}
                      >
                        {activeModel.keyTactic}
                      </p>
                    </div>

                    {/* 2 Micro KPI Badges */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', minHeight: '75px' }}>
                      <div
                        style={{
                          backgroundColor: 'var(--bg-secondary, #f8fafc)',
                          borderRadius: '10px',
                          padding: '0.75rem 1rem',
                          border: '1px solid var(--border-light, #e2e8f0)',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center'
                        }}
                      >
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted, #64748b)', fontWeight: 700 }}>
                          PAYBACK PERIOD
                        </div>
                        <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', marginTop: '0.15rem' }}>
                          {activeModel.paybackPeriod}
                        </div>
                      </div>
                      <div
                        style={{
                          backgroundColor: 'var(--bg-secondary, #f8fafc)',
                          borderRadius: '10px',
                          padding: '0.75rem 1rem',
                          border: '1px solid var(--border-light, #e2e8f0)',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center'
                        }}
                      >
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted, #64748b)', fontWeight: 700 }}>
                          CONVERSION VELOCITY
                        </div>
                        <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', marginTop: '0.15rem' }}>
                          {activeModel.conversionVelocity}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Carousel Footer Bar: Pagination Dots + Circular Arrow Buttons + Primary CTA */}
              <div
                style={{
                  paddingTop: '1.25rem',
                  borderTop: '1px solid var(--border-light, #e2e8f0)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '1.25rem'
                }}
              >
                {/* Interactive Dots Pagination */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    {growthModels.map((_, dotIdx) => {
                      const isDotActive = activeSimulatorIndex === dotIdx;
                      return (
                        <button
                          key={dotIdx}
                          onClick={() => setActiveSimulatorIndex(dotIdx)}
                          aria-label={`Go to scenario ${dotIdx + 1}`}
                          style={{
                            width: isDotActive ? '28px' : '9px',
                            height: '9px',
                            borderRadius: 'var(--radius-full, 9999px)',
                            backgroundColor: isDotActive ? activeModel.accentColor : 'var(--border-light, #cbd5e1)',
                            border: 'none',
                            cursor: 'pointer',
                            padding: 0,
                            transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
                          }}
                        />
                      );
                    })}
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted, #64748b)', fontWeight: 600 }}>
                    Scenario {activeSimulatorIndex + 1} of {growthModels.length}
                  </span>
                </div>

                {/* Right Action Cluster: Circular Arrows (<-) (->) + Primary CTA */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  {/* Circular Prev/Next Controls */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                      onClick={handlePrevSimulator}
                      aria-label="Previous scenario"
                      style={{
                        width: '40px',
                        height: '40px',
                        minWidth: '40px',
                        borderRadius: '50%',
                        backgroundColor: '#ffffff',
                        border: '1.5px solid var(--border-light, #e2e8f0)',
                        boxShadow: '0 2px 8px rgba(0, 18, 56, 0.05)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        color: 'var(--brand-navy-950, #001238)',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = activeModel.accentColor;
                        e.currentTarget.style.borderColor = activeModel.accentColor;
                        e.currentTarget.style.color = '#ffffff';
                        e.currentTarget.style.transform = 'scale(1.08)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#ffffff';
                        e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                        e.currentTarget.style.color = 'var(--brand-navy-950, #001238)';
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      <ChevronLeft size={18} />
                    </button>

                    <button
                      onClick={handleNextSimulator}
                      aria-label="Next scenario"
                      style={{
                        width: '40px',
                        height: '40px',
                        minWidth: '40px',
                        borderRadius: '50%',
                        backgroundColor: '#ffffff',
                        border: '1.5px solid var(--border-light, #e2e8f0)',
                        boxShadow: '0 2px 8px rgba(0, 18, 56, 0.05)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        color: 'var(--brand-navy-950, #001238)',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = activeModel.accentColor;
                        e.currentTarget.style.borderColor = activeModel.accentColor;
                        e.currentTarget.style.color = '#ffffff';
                        e.currentTarget.style.transform = 'scale(1.08)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#ffffff';
                        e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                        e.currentTarget.style.color = 'var(--brand-navy-950, #001238)';
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>

                  {/* Primary CTA Button */}
                  <button
                    onClick={() => onOpenConsultation?.(`Growth Strategy Consultation: ${activeModel.title}`)}
                    className="btn btn-primary"
                    style={{
                      fontSize: '15.2px',
                      fontWeight: 700,
                      borderRadius: 'var(--radius-full, 9999px)',
                      padding: '0.62rem 1.45rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem'
                    }}
                  >
                    <span>Request growth audit</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: FILTERABLE GROWTH ENGINES & PLAYBOOKS DIRECTORY               */}
      {/* ========================================================================= */}
      <section
        style={{
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)'
        }}
      >
        <div className="container-wide">
          {/* Controls Bar: Search Input + Result Counter */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              marginBottom: 'clamp(2rem, 3.5vw, 3.25rem)'
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1.25rem'
              }}
            >
              <div>
                <div
                  className="badge-pill"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    fontWeight: 800,
                    padding: '0.35rem 0.85rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(73, 164, 41, 0.10)',
                    color: 'var(--brand-primary, #3E8F2A)',
                    border: '1px solid rgba(73, 164, 41, 0.25)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: '0.85rem'
                  }}
                >
                  <Target size={13} color="var(--brand-primary, #3E8F2A)" />
                  <span>VERIFIED PLAYBOOKS</span>
                </div>
                <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', lineHeight: 1.2, letterSpacing: '-0.025em', margin: 0 }}>
                  Growth engines &amp; playbooks 
                </h2>
              </div>

              {/* Search Bar */}
              <div
                style={{
                  position: 'relative',
                  minWidth: '280px',
                  maxWidth: '380px',
                  width: '100%'
                }}
              >
                <Search
                  size={18}
                  color="var(--text-muted, #94a3b8)"
                  style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type="text"
                  placeholder="Filter by tool, channel, or metric..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem 1rem 0.65rem 2.65rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    border: '1.5px solid var(--border-light, #cbd5e1)',
                    backgroundColor: '#ffffff',
                    fontSize: '0.85rem',
                    color: 'var(--brand-navy-950, #001238)',
                    outline: 'none',
                    transition: 'border-color 0.2s ease'
                  }}
                  onFocus={(e) => e.currentTarget.style.borderColor = 'var(--brand-primary, #3E8F2A)'}
                  onBlur={(e) => e.currentTarget.style.borderColor = 'var(--border-light, #cbd5e1)'}
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                flexWrap: 'wrap'
              }}
            >
              {DIGITAL_MARKETING_DEMO_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    style={{
                      padding: '0.45rem 1rem',
                      borderRadius: 'var(--radius-full, 9999px)',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      border: isSelected ? '1.5px solid var(--brand-primary, #3E8F2A)' : '1.5px solid var(--border-light, #e2e8f0)',
                      backgroundColor: isSelected ? 'var(--brand-primary, #3E8F2A)' : '#ffffff',
                      color: isSelected ? '#ffffff' : 'var(--text-secondary, #475569)',
                      cursor: 'pointer',
                      transition: 'all 0.18s ease'
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Demos Responsive Grid */}
          {filteredDemos.length > 0 ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
                gap: '1.75rem'
              }}
            >
              {filteredDemos.map((demo) => (
                <div
                  key={demo.id}
                  onClick={() => {
                    if (demo.demoUrl) {
                      window.open(demo.demoUrl, '_blank', 'noopener,noreferrer');
                    }
                  }}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    border: '1.5px solid var(--border-light, #e2e8f0)',
                    padding: '1.75rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    transition: 'all 0.22s ease',
                    position: 'relative',
                    boxShadow: '0 4px 12px rgba(0, 18, 56, 0.03)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = demo.accentColor;
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 14px 28px rgba(0, 18, 56, 0.09)';
                    const img = e.currentTarget.querySelector('img');
                    if (img) img.style.transform = 'scale(1.04)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 18, 56, 0.03)';
                    const img = e.currentTarget.querySelector('img');
                    if (img) img.style.transform = 'scale(1)';
                  }}
                >
                  <div>
                    {/* Top Meta Line: Category Badge + KPI Metric */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          padding: '0.25rem 0.65rem',
                          borderRadius: '4px',
                          backgroundColor: 'rgba(16, 185, 129, 0.1)',
                          color: demo.accentColor,
                          letterSpacing: '0.04em'
                        }}
                      >
                        {demo.category}
                      </span>
                      <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)' }}>
                        {demo.kpiMetric}
                      </span>
                    </div>

                    {/* Image Preview Banner */}
                    <div
                      style={{
                        width: '100%',
                        height: '185px',
                        borderRadius: '12px',
                        backgroundColor: '#030a1c',
                        border: `1px solid ${demo.accentColor}33`,
                        overflow: 'hidden',
                        position: 'relative',
                        marginBottom: '1.25rem',
                        boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 8px 20px rgba(0, 18, 56, 0.14)',
                        transition: 'border-color 0.25s ease'
                      }}
                    >
                      <img
                        src={getAssetUrl(demo.imageUrl)}
                        alt={demo.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: 'center',
                          display: 'block',
                          transition: 'transform 0.4s ease'
                        }}
                        loading="lazy"
                      />
                    </div>

                    {/* Card Title */}
                    <h3
                      style={{
                        fontSize: 'clamp(1.25rem, 2vw, 1.45rem)',
                        fontWeight: 700,
                        color: 'var(--brand-navy-950, #001238)',
                        lineHeight: 1.3,
                        margin: '0 0 0.75rem'
                      }}
                    >
                      {demo.title}
                    </h3>

                    {/* Tech / Tool Tag Pill */}
                    {demo.techToolTagPill && (
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.45rem',
                          fontSize: '0.76rem',
                          fontWeight: 700,
                          padding: '0.35rem 0.8rem',
                          borderRadius: 'var(--radius-full, 9999px)',
                          backgroundColor: 'rgba(103, 200, 74, 0.12)',
                          color: '#2e7d32',
                          border: '1px solid rgba(103, 200, 74, 0.35)',
                          marginBottom: '0.95rem'
                        }}
                      >
                        <span
                          style={{
                            width: '6px',
                            height: '6px',
                            borderRadius: '50%',
                        flexShrink: 0,
                            backgroundColor: '#67C84A',
                            boxShadow: '0 0 6px rgba(103, 200, 74, 0.6)'
                          }}
                        />
                        <span>{demo.techToolTagPill.replace(/^•\s*/, '')}</span>
                      </div>
                    )}

                    {/* Description */}
                    <p
                      style={{
                        fontSize: '0.9rem',
                        color: 'var(--text-secondary, #475569)',
                        lineHeight: 1.6,
                        margin: '0 0 1.25rem'
                      }}
                    >
                      {demo.description}
                    </p>
                  </div>

                  <div>
                    {/* Toolset Pills */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.25rem' }}>
                      {demo.platformsOrTools.map((tool) => (
                        <span
                          key={tool}
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            padding: '0.2rem 0.5rem',
                            borderRadius: '4px',
                            backgroundColor: 'var(--bg-secondary, #f1f5f9)',
                            color: 'var(--brand-navy-950, #001238)',
                            border: '1px solid var(--border-light, #e2e8f0)'
                          }}
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    {/* Footer Action Trigger */}
                    <a
                      href={demo.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingTop: '0.85rem',
                        borderTop: '1px solid var(--border-light, #e2e8f0)',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        color: 'var(--brand-primary, #3E8F2A)',
                        textDecoration: 'none',
                        transition: 'color 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#2d6d1e';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = 'var(--brand-primary, #3E8F2A)';
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                        <Play size={13} fill="currentColor" />
                        <span>Launch live simulation</span>
                      </span>
                      <ArrowRight size={15} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              style={{
                textAlign: 'center',
                padding: '4rem 2rem',
                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                borderRadius: '16px',
                border: '1px solid var(--border-light, #e2e8f0)'
              }}
            >
              <TrendingUp size={36} color="var(--brand-primary, #3E8F2A)" style={{ margin: '0 auto 1rem' }} />
              <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', marginBottom: '0.5rem' }}>
                No growth playbooks found
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #475569)', margin: '0 0 1.5rem' }}>
                Try selecting another category or clear your search terms.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All Growth Engines');
                  setSearchQuery('');
                }}
                className="btn btn-secondary"
                style={{ fontSize: '15.2px', fontWeight: 700, borderRadius: 'var(--radius-full, 9999px)', padding: '0.65rem 1.45rem' }}
              >
                Reset all filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: GROWTH ENGINEERING VS TRADITIONAL AGENCY MATRIX                */}
      {/* ========================================================================= */}
      <section className="growth-comparison-section">
  <style>{`
    .growth-comparison-section {
      background: #ffffff;
      color: #001238;
      padding: clamp(3.5rem, 5.5vw, 5rem) 0;
      border-top: 1px solid #e8edf2;
      border-bottom: 1px solid #e8edf2;
    }

    .growth-comparison-section .container-wide {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 24px;
    }

    .growth-comparison-section .section-heading {
      max-width: 820px;
      margin: 0 auto 44px;
      text-align: center;
    }

    .growth-comparison-section .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 13px;
      border-radius: 30px;
      background: #f0f8ed;
      border: 1px solid #d7ebd0;
      color: #398d30;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1px;
      margin-bottom: 18px;
    }

    .growth-comparison-section h2 {
      font-size: clamp(2rem, 3.5vw, 2.75rem);
      line-height: 1.2;
      letter-spacing: -1px;
      font-weight: 800;
      color: #001238;
      margin: 0 0 15px;
    }

    .growth-comparison-section h2 span {
      color: #4eae39;
    }

    .growth-comparison-section .section-heading p {
      color: #64748b;
      font-size: 16px;
      line-height: 1.75;
      margin: 0;
    }

    .growth-comparison-section .comparison-table {
      border: 1px solid #e2e8f0;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 12px 35px rgba(0,18,56,.05);
    }

    .growth-comparison-section .comparison-header,
    .growth-comparison-section .comparison-row {
      display: grid;
      grid-template-columns: .85fr 1.65fr 1.25fr;
    }

    .growth-comparison-section .comparison-header {
      background: #f5f8fb;
      border-bottom: 1px solid #e2e8f0;
    }

    .growth-comparison-section .comparison-header > div {
      padding: 20px 24px;
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: .6px;
    }

    .growth-comparison-section .dimension-heading {
      color: #64748b;
    }

    .growth-comparison-section .hexalearn-heading {
      color: #347f2c;
      background: #f0f8ed;
      border-left: 1px solid #dcebd7;
      border-right: 1px solid #dcebd7;
    }

    .growth-comparison-section .traditional-heading {
      color: #64748b;
    }

    .growth-comparison-section .comparison-row {
      border-bottom: 1px solid #edf1f5;
      transition: background .2s ease;
    }

    .growth-comparison-section .comparison-row:last-child {
      border-bottom: 0;
    }

    .growth-comparison-section .comparison-row:hover {
      background: #fbfdfb;
    }

    .growth-comparison-section .comparison-row > div {
      padding: 26px 24px;
      min-width: 0;
    }

    .growth-comparison-section .dimension-cell {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 10px;
    }

    .growth-comparison-section .dimension-number {
      color: #67b94a;
      font-size: 27px;
      font-weight: 800;
    }

    .growth-comparison-section .dimension-label {
      color: #64748b;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 1px;
      line-height: 1.5;
    }

    .growth-comparison-section .hexalearn-cell {
      background: rgba(103,200,74,.045);
      border-left: 1px solid #e1eddd;
      border-right: 1px solid #e1eddd;
    }

    @keyframes dashStream {
      to {
        stroke-dashoffset: -32;
      }
    }

    @keyframes pulseGlow {
      0%, 100% {
        transform: scale(1);
        filter: drop-shadow(0 0 3px #10b981);
      }
      50% {
        transform: scale(1.14);
        filter: drop-shadow(0 0 8px #34d399);
      }
    }

    @keyframes radarPing {
      0% {
        r: 6;
        opacity: 0.85;
      }
      100% {
        r: 16;
        opacity: 0;
      }
    }

    @keyframes cursorBlink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }

    @keyframes wavePulse {
      0%, 100% {
        transform: scaleY(0.4);
        transform-origin: bottom;
      }
      50% {
        transform: scaleY(1);
        transform-origin: bottom;
      }
    }

    .growth-comparison-section .approach-title {
      display: flex;
      align-items: center;
      gap: 10px;
      color: #001238;
      font-size: 16px;
      font-weight: 800;
      line-height: 1.4;
      margin-bottom: 10px;
    }

    .growth-comparison-section .approach-icon {
      width: 34px;
      height: 34px;
      flex: 0 0 34px;
      display: grid;
      place-items: center;
      border-radius: 9px;
      background: #eaf6e6;
      color: #398f2e;
    }

    .growth-comparison-section .approach-description {
      color: #526176;
      font-size: 13px;
      line-height: 1.75;
      margin: 0;
    }

    .growth-comparison-section .traditional-cell {
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .growth-comparison-section .traditional-title {
      display: flex;
      align-items: center;
      gap: 7px;
      color: #64748b;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: .5px;
      margin-bottom: 10px;
    }

    .growth-comparison-section .traditional-description {
      color: #778397;
      font-size: 13px;
      line-height: 1.75;
      margin: 0;
    }

    .growth-comparison-section .closing-note {
      margin-top: 24px;
      padding: 17px 22px;
      background: #f5f8fb;
      border: 1px solid #e6edf3;
      border-radius: 11px;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 10px;
      color: #526176;
      font-size: 13px;
      line-height: 1.6;
      text-align: center;
    }

    .growth-comparison-section .closing-note strong {
      color: #001238;
    }

    @media(max-width: 960px) {
      .growth-comparison-section .hexalearn-flex-layout {
        flex-direction: column;
        align-items: flex-start;
      }
      .growth-comparison-section .approach-svg-box {
        width: 100%;
        max-width: 240px;
        height: 125px;
        margin-top: 14px;
      }
    }

    @media(max-width: 760px) {
      .growth-comparison-section .comparison-header {
        display: none;
      }

      .growth-comparison-section .comparison-row {
        grid-template-columns: 1fr;
        padding: 18px;
      }

      .growth-comparison-section .comparison-row > div {
        padding: 12px 0;
      }

      .growth-comparison-section .dimension-cell {
        display: grid;
        grid-template-columns: 38px 1fr;
        align-items: center;
      }

      .growth-comparison-section .hexalearn-cell {
        padding: 17px !important;
        border: 1px solid #e1eddd;
        border-radius: 10px;
        margin: 8px 0;
      }

      .growth-comparison-section .traditional-cell {
        padding: 14px 2px 2px !important;
      }

      .growth-comparison-section .closing-note {
        text-align: left;
        align-items: flex-start;
      }
    }

    @media(prefers-reduced-motion: reduce) {
      .growth-comparison-section .comparison-row {
        transition: none;
      }
    }
  `}</style>

  <div className="container-wide">
    <div className="section-heading">
      <div className="eyebrow">
        <BarChart3 size={14} />
        THE GROWTH ENGINEERING ADVANTAGE
      </div>

      <h2>
        Growth engineering vs <span>traditional marketing</span>
      </h2>

      <p>
        Enterprise growth requires more than campaign execution.
        HexaLearn combines marketing intelligence, engineering
        capabilities and rigorous measurement to turn acquisition
        strategies into measurable business outcomes.
      </p>
    </div>

    <div className="comparison-table">
      <div className="comparison-header">
        <div className="dimension-heading">GROWTH DIMENSIONS</div>
        <div className="hexalearn-heading">
          <CheckCircle2 size={17} /> HEXALEARN APPROACH
        </div>
        <div className="traditional-heading">
          <MinusCircle size={16} /> TRADITIONAL APPROACH
        </div>
      </div>

      {[
        {
          number: '01',
          label: 'EXPERIMENT VELOCITY',
          title: 'Continuous experimentation',
          description: 'Structured testing cycles for landing pages, conversion journeys and campaign performance. Experiments are evaluated against defined objectives and statistical significance where sample sizes permit.',
          traditional: 'Periodic creative refreshes with limited continuous testing and optimisation.',
          Icon: FlaskConical
        },
        {
          number: '02',
          label: 'DATA ATTRIBUTION',
          title: 'Connected multi-touch intelligence',
          description: 'Unified measurement across CRM systems, website analytics and customer data platforms to understand customer journeys and identify valuable marketing touchpoints.',
          traditional: 'Fragmented reporting and heavy reliance on last-click attribution.',
          Icon: Network
        },
        {
          number: '03',
          label: 'TECHNICAL DEPTH',
          title: 'Marketing powered by engineering',
          description: 'Full-stack development capabilities for high-performance landing pages, custom tracking infrastructure, analytics integrations and automated API-driven workflows.',
          traditional: 'Dependence on generic page builders and disconnected third-party tools.',
          Icon: Code2
        },
        {
          number: '04',
          label: 'BUSINESS OUTCOMES',
          title: 'Performance tied to revenue',
          description: 'Focus on qualified leads, Sales Qualified Leads (SQLs), customer acquisition cost, pipeline contribution and measurable revenue performance.',
          traditional: 'Reporting centred primarily on impressions, clicks and engagement metrics.',
          Icon: Target
        }
      ].map((item) => (
        <div className="comparison-row" key={item.number}>
          <div className="dimension-cell">
            <span className="dimension-number">{item.number}</span>
            <span className="dimension-label">{item.label}</span>
          </div>

          <div className="hexalearn-cell">
            <div className="approach-title">
              <span className="approach-icon">
                <item.Icon size={17} />
              </span>
              {item.title}
            </div>
            <p className="approach-description">{item.description}</p>
          </div>

          <div className="traditional-cell">
            <div className="traditional-title">
              <MinusCircle size={14} />
              Traditional agencies
            </div>
            <p className="traditional-description">{item.traditional}</p>
          </div>
        </div>
      ))}
    </div>

    <div className="closing-note">
      <Target size={19} color="#4baf37" />
      <span>
        <strong>Beyond campaign metrics.</strong>{' '}
        A connected approach to experimentation, technology,
        attribution and sustainable business growth.
      </span>
    </div>
  </div>
</section>

      {/* ========================================================================= */}
      {/* 04. ENTERPRISE SCOPING & CUSTOM GROWTH AUDIT CTA                          */}
      {/* ========================================================================= */}
      <section
        id="contact"
        aria-label="Request Custom Growth Audit"
        style={{
          padding: 'clamp(4.5rem, 6.5vw, 6.5rem) 0',
          backgroundColor: '#020b1e',
          color: '#ffffff',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Ambient Glow */}
        <div
          style={{
            position: 'absolute',
            top: '-15%',
            right: '-5%',
            width: '550px',
            height: '550px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, #10b981 0%, transparent 65%)',
            opacity: 0.15,
            filter: 'blur(75px)',
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              maxWidth: '820px',
              margin: '0 auto',
              textAlign: 'center'
            }}
          >
            {/* Practice Eyebrow Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.80rem',
                fontWeight: 800,
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: 'rgba(16, 185, 129, 0.18)',
                color: '#34d399',
                border: '1px solid rgba(52, 211, 153, 0.35)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '1.25rem'
              }}
            >
              <BarChart3 size={14} />
              <span>BESPOKE GROWTH SPRINT POD</span>
            </div>

            {/* Section H2 Heading */}
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                color: '#ffffff',
                marginBottom: '1rem',
                lineHeight: 1.18,
                fontWeight: 800
              }}
            >
              Need a custom marketing engine or pipeline audit for your enterprise?
            </h2>

            {/* Section Description */}
            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-inverse-muted, #94a3b8)',
                marginBottom: '2.5rem',
                lineHeight: 1.65,
                maxWidth: '720px',
                marginLeft: 'auto',
                marginRight: 'auto'
              }}
            >
              Our growth engineering squad will audit your entire customer acquisition funnel and deliver a validated 90-day pipeline sprint in 5 business days.
            </p>

            {/* Direct Conversion Actions */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1.25rem'
              }}
            >
              {/* Primary Action Button */}
              <button
                onClick={() => onOpenConsultation?.('Digital Marketing & Growth Sprint Audit')}
                className="btn btn-primary"
                style={{
                  padding: '0.85rem 2.25rem',
                  fontSize: '15.2px',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-full, 9999px)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  cursor: 'pointer'
                }}
              >
                <span>Request custom growth scope</span>
                <ArrowRight size={16} />
              </button>

              {/* Secondary Communication Channels */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '1rem',
                  flexWrap: 'wrap'
                }}
              >
                <a
                  href="mailto:contact-us@hexalearn.com"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.8rem 1.6rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1.5px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Mail size={16} color="#34d399" />
                  <span>contact-us@hexalearn.com</span>
                </a>

                <a
                  href="tel:+919938339054"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.8rem 1.6rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1.5px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Phone size={16} color="#34d399" />
                  <span>+91-993-833-9054</span>
                </a>
              </div>
            </div>

            {/* Trust and Governance Guarantee */}
            <div
              style={{
                marginTop: '2.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1.5rem',
                flexWrap: 'wrap',
                fontSize: '0.82rem',
                color: 'rgba(255, 255, 255, 0.72)'
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle2 size={15} color="var(--brand-accent-vibrant, #67C84A)" />
                <span>Zero lock-in</span>
              </span>
              <span style={{ color: 'rgba(255, 255, 255, 0.25)' }}>•</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <ShieldCheck size={15} color="var(--brand-accent-vibrant, #67C84A)" />
                <span>Full NDA protected</span>
              </span>
              <span style={{ color: 'rgba(255, 255, 255, 0.25)' }}>•</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Award size={15} color="var(--brand-accent-vibrant, #67C84A)" />
                <span>100% Client IP</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Playbook Detail Modal */}
      {selectedPlaybookModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(2, 11, 30, 0.85)',
            backdropFilter: 'blur(8px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem'
          }}
          onClick={() => setSelectedPlaybookModal(null)}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '20px',
              maxWidth: '820px',
              width: '100%',
              maxHeight: '92vh',
              overflowY: 'auto',
              padding: 'clamp(1.5rem, 3vw, 2.25rem)',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.45)',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedPlaybookModal(null)}
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-muted, #94a3b8)',
                padding: '0.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.05)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <X size={20} />
            </button>

            {/* Top Category Badge & KPI Metric */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  padding: '0.25rem 0.65rem',
                  borderRadius: '4px',
                  backgroundColor: 'rgba(16, 185, 129, 0.1)',
                  color: selectedPlaybookModal.accentColor,
                  letterSpacing: '0.04em',
                  display: 'inline-block'
                }}
              >
                {selectedPlaybookModal.category}
              </span>
              <span style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)' }}>
                {selectedPlaybookModal.kpiMetric}
              </span>
            </div>

            {/* Modal Title */}
            <h3 style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.7rem)', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', margin: '0 0 0.5rem' }}>
              {selectedPlaybookModal.title}
            </h3>

            {/* Tech / Tool Tag Pill */}
            {selectedPlaybookModal.techToolTagPill && (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  padding: '0.3rem 0.75rem',
                  borderRadius: 'var(--radius-full, 9999px)',
                  backgroundColor: 'rgba(103, 200, 74, 0.12)',
                  color: '#2e7d32',
                  border: '1px solid rgba(103, 200, 74, 0.35)',
                  marginBottom: '1rem'
                }}
              >
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                        flexShrink: 0,
                    backgroundColor: '#67C84A',
                    boxShadow: '0 0 6px rgba(103, 200, 74, 0.6)'
                  }}
                />
                <span>{selectedPlaybookModal.techToolTagPill.replace(/^•\s*/, '')}</span>
              </div>
            )}

            {/* Description */}
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.65, margin: '0 0 1.5rem' }}>
              {selectedPlaybookModal.description}
            </p>

            {/* ============================================================= */}
            {/* INTERACTIVE SIMULATION SANDBOX BY TILE                        */}
            {/* ============================================================= */}
            <div
              style={{
                backgroundColor: '#0a1428',
                borderRadius: '14px',
                border: '1.5px solid rgba(52, 211, 153, 0.28)',
                padding: 'clamp(1.25rem, 2.5vw, 1.75rem)',
                color: '#ffffff',
                marginBottom: '1.5rem',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.25)'
              }}
            >
              {/* Simulation HUD Bar */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '0.85rem', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#10b981', boxShadow: '0 0 8px #10b981' }} />
                  <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: '#94a3b8', letterSpacing: '0.06em' }}>
                    INTERACTIVE SANDBOX :: {selectedPlaybookModal.id.toUpperCase().replace(/-/g, '_')}
                  </span>
                </div>
                <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#34d399', fontWeight: 700 }}>
                  LIVE SIMULATION
                </span>
              </div>

              {/* TILE 1: SEO & AI OPTIMISATION ENGINE */}
              {selectedPlaybookModal.id === 'seo-ai-optimisation-engine' && (
                <div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '10px', padding: '1rem', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginBottom: '0.25rem' }}>AI OVERVIEW INCLUSION</div>
                      <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#34d399' }}>94.8%</div>
                      <div style={{ fontSize: '0.72rem', color: '#cbd5e1' }}>Top generative citation status</div>
                    </div>
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '10px', padding: '1rem', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginBottom: '0.25rem' }}>SCHEMA ACCURACY SCORE</div>
                      <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#38bdf8' }}>100 / 100</div>
                      <div style={{ fontSize: '0.72rem', color: '#cbd5e1' }}>Zero structured markup errors</div>
                    </div>
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '10px', padding: '1rem', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginBottom: '0.25rem' }}>KEYWORD GAP CAPTURED</div>
                      <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fbbf24' }}>+48 Terms</div>
                      <div style={{ fontSize: '0.72rem', color: '#cbd5e1' }}>High-intent commercial keywords</div>
                    </div>
                  </div>

                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', padding: '0.85rem 1rem', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.75rem', color: '#94a3b8' }}>
                      <span>SERP Query Simulation: <em>"Enterprise custom software &amp; LMS engineering"</em></span>
                      <span style={{ color: '#34d399', fontWeight: 700 }}>Google AI Verified</span>
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#e2e8f0', lineHeight: 1.5 }}>
                      "HexaLearn is cited as the leading authority for enterprise-grade digital learning platforms, scalable software engineering, and multi-cloud architectural compliance."
                    </div>
                  </div>
                </div>
              )}

              {/* TILE 2: CONTENT MARKETING & STRATEGY PLANNER */}
              {selectedPlaybookModal.id === 'content-marketing-strategy-planner' && (
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8', marginRight: '0.25rem' }}>Select Target Persona:</span>
                    {['Enterprise CTO', 'VP of Marketing', 'Chief Learning Officer'].map((persona) => {
                      const isActive = simActivePersona === persona;
                      return (
                        <button
                          key={persona}
                          onClick={() => setSimActivePersona(persona)}
                          style={{
                            padding: '0.3rem 0.75rem',
                            borderRadius: 'var(--radius-full, 9999px)',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            backgroundColor: isActive ? '#ec4899' : 'rgba(255, 255, 255, 0.06)',
                            color: '#ffffff',
                            border: isActive ? '1px solid #f472b6' : '1px solid rgba(255, 255, 255, 0.1)',
                            cursor: 'pointer',
                            transition: 'all 0.18s ease'
                          }}
                        >
                          {persona}
                        </button>
                      );
                    })}
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: '0.85rem' }}>
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '8px', padding: '0.85rem', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      <div style={{ fontSize: '0.7rem', color: '#ec4899', fontWeight: 800, marginBottom: '0.25rem' }}>01. TOFU (AWARENESS)</div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.2rem' }}>
                        {simActivePersona === 'Enterprise CTO' ? 'Engineering Speed & Legacy Tech Debt' : simActivePersona === 'VP of Marketing' ? 'Full-Funnel CAC Telemetry & ROAS' : 'Workforce Skill Velocity in 2026'}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>High-traffic pillar whitepaper</div>
                    </div>
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '8px', padding: '0.85rem', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      <div style={{ fontSize: '0.7rem', color: '#38bdf8', fontWeight: 800, marginBottom: '0.25rem' }}>02. MOFU (EVALUATION)</div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.2rem' }}>
                        {simActivePersona === 'Enterprise CTO' ? 'Microservices vs Monolith Architecture' : simActivePersona === 'VP of Marketing' ? 'Attribution Models: Last-Click vs Multi-Touch' : 'SCORM/xAPI Architecture Comparison'}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Technical evaluation matrix</div>
                    </div>
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '8px', padding: '0.85rem', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      <div style={{ fontSize: '0.7rem', color: '#34d399', fontWeight: 800, marginBottom: '0.25rem' }}>03. BOFU (DECISION)</div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.2rem' }}>
                        HexaLearn Dedicated Squad Blueprint
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Direct scope calculator &amp; SLA</div>
                    </div>
                  </div>
                </div>
              )}

              {/* TILE 3: PERFORMANCE MARKETING & LEAD GENERATION SIMULATOR */}
              {selectedPlaybookModal.id === 'performance-marketing-lead-gen-simulator' && (
                <div>
                  <div style={{ marginBottom: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Adjust Monthly Paid Acquisition Budget:</span>
                      <strong style={{ fontSize: '1.1rem', color: '#34d399', fontFamily: 'monospace' }}>
                        ${simMonthlySpend.toLocaleString()} / month
                      </strong>
                    </div>
                    <input
                      type="range"
                      min={10000}
                      max={100000}
                      step={5000}
                      value={simMonthlySpend}
                      onChange={(e) => setSimMonthlySpend(Number(e.target.value))}
                      style={{
                        width: '100%',
                        accentColor: '#10b981',
                        cursor: 'pointer'
                      }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: '#64748b', marginTop: '0.25rem' }}>
                      <span>$10,000 (Emerging)</span>
                      <span>$50,000 (Growth)</span>
                      <span>$100,000+ (Scale)</span>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '0.85rem' }}>
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '8px', padding: '0.85rem', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>PROJECTED PIPELINE</div>
                      <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#34d399' }}>
                        ${((simMonthlySpend * 4.8) / 1000).toFixed(0)}k/mo
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>
                        ${((simMonthlySpend * 4.8 * 12) / 1000000).toFixed(2)}M annual run-rate
                      </div>
                    </div>
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '8px', padding: '0.85rem', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>HIGH-INTENT LEADS</div>
                      <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#38bdf8' }}>
                        {Math.round(simMonthlySpend / 74)} accounts
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>$74 average qualified CPL</div>
                    </div>
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '8px', padding: '0.85rem', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>TARGET ROAS</div>
                      <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#fbbf24' }}>4.8x ROAS</div>
                      <div style={{ fontSize: '0.7rem', color: '#34d399' }}>-38% CAC reduction</div>
                    </div>
                  </div>
                </div>
              )}

              {/* TILE 4: SOCIAL MEDIA MARKETING & ENGAGEMENT STUDIO */}
              {selectedPlaybookModal.id === 'social-media-engagement-studio' && (
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8', marginRight: '0.25rem' }}>Channel Telemetry:</span>
                    {[
                      { id: 'linkedin', label: 'LinkedIn B2B' },
                      { id: 'youtube', label: 'YouTube Tech' },
                      { id: 'x', label: 'X / Tech Industry' }
                    ].map((tab) => {
                      const isActive = simSocialTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setSimSocialTab(tab.id as any)}
                          style={{
                            padding: '0.3rem 0.75rem',
                            borderRadius: 'var(--radius-full, 9999px)',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            backgroundColor: isActive ? '#8b5cf6' : 'rgba(255, 255, 255, 0.06)',
                            color: '#ffffff',
                            border: isActive ? '1px solid #a78bfa' : '1px solid rgba(255, 255, 255, 0.1)',
                            cursor: 'pointer',
                            transition: 'all 0.18s ease'
                          }}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '8px', padding: '1rem', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginBottom: '0.3rem' }}>AUDIENCE SENTIMENT SCORE</div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#34d399' }}>89% Positive</div>
                      <div style={{ display: 'flex', gap: '4px', height: '6px', borderRadius: '3px', overflow: 'hidden', marginTop: '0.5rem' }}>
                        <div style={{ width: '89%', backgroundColor: '#10b981' }} />
                        <div style={{ width: '9%', backgroundColor: '#64748b' }} />
                        <div style={{ width: '2%', backgroundColor: '#f43f5e' }} />
                      </div>
                    </div>
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '8px', padding: '1rem', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginBottom: '0.3rem' }}>VIRAL REACH MULTIPLIER</div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#a78bfa' }}>+320%</div>
                      <div style={{ fontSize: '0.72rem', color: '#cbd5e1', marginTop: '0.2rem' }}>Organic share amplification</div>
                    </div>
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '8px', padding: '1rem', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginBottom: '0.3rem' }}>PRIME PUBLISHING WINDOW</div>
                      <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fbbf24' }}>Tue &amp; Thu 08:30 AM</div>
                      <div style={{ fontSize: '0.72rem', color: '#cbd5e1' }}>Peak executive dwell time</div>
                    </div>
                  </div>
                </div>
              )}

              {/* TILE 5: MARKETING AUTOMATION & EMAIL LIFECYCLE ENGINE */}
              {selectedPlaybookModal.id === 'marketing-automation-email-lifecycle-engine' && (
                <div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.75rem' }}>
                    Simulate Workflow Sequence Branching (Click step to inspect):
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.5rem', marginBottom: '1.25rem' }}>
                    {[
                      { step: 1, title: '01. Behavior Trigger', desc: 'Pricing page visit' },
                      { step: 2, title: '02. Score Validation', desc: 'Score >= 75 points' },
                      { step: 3, title: '03. Dynamic Branch', desc: 'CTO technical kit' },
                      { step: 4, title: '04. Instant SDR Alert', desc: 'Calendar sync sent' }
                    ].map((item) => {
                      const isStep = simAutomationStep === item.step;
                      return (
                        <div
                          key={item.step}
                          onClick={() => setSimAutomationStep(item.step)}
                          style={{
                            padding: '0.75rem',
                            borderRadius: '8px',
                            backgroundColor: isStep ? 'rgba(103, 200, 74, 0.15)' : 'rgba(255, 255, 255, 0.04)',
                            border: isStep ? '1.5px solid #67C84A' : '1px solid rgba(255, 255, 255, 0.08)',
                            cursor: 'pointer',
                            transition: 'all 0.18s ease'
                          }}
                        >
                          <div style={{ fontSize: '0.72rem', fontWeight: 800, color: isStep ? '#67C84A' : '#cbd5e1' }}>
                            {item.title}
                          </div>
                          <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                            {item.desc}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 1rem', borderRadius: '8px', backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                    <div style={{ fontSize: '0.78rem', color: '#cbd5e1' }}>
                      Lifecycle Impact: <strong>+65% Retention Lift</strong> across active cohorts
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#67C84A', fontWeight: 700 }}>
                      2.4x Velocity Acceleration
                    </div>
                  </div>
                </div>
              )}

              {/* TILE 6: WEBSITE OPTIMISATION & ANALYTICS SUITE */}
              {selectedPlaybookModal.id === 'website-optimisation-analytics-suite' && (
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8', marginRight: '0.25rem' }}>A/B Split Test Simulation:</span>
                    <button
                      onClick={() => setSimCroVariant('control')}
                      style={{
                        padding: '0.35rem 0.85rem',
                        borderRadius: 'var(--radius-full, 9999px)',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        backgroundColor: simCroVariant === 'control' ? '#f59e0b' : 'rgba(255, 255, 255, 0.06)',
                        color: '#ffffff',
                        border: simCroVariant === 'control' ? '1px solid #fbbf24' : '1px solid rgba(255, 255, 255, 0.1)',
                        cursor: 'pointer'
                      }}
                    >
                      Control (Legacy Form)
                    </button>
                    <button
                      onClick={() => setSimCroVariant('variantB')}
                      style={{
                        padding: '0.35rem 0.85rem',
                        borderRadius: 'var(--radius-full, 9999px)',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        backgroundColor: simCroVariant === 'variantB' ? '#10b981' : 'rgba(255, 255, 255, 0.06)',
                        color: '#ffffff',
                        border: simCroVariant === 'variantB' ? '1px solid #34d399' : '1px solid rgba(255, 255, 255, 0.1)',
                        cursor: 'pointer'
                      }}
                    >
                      Variant B (HexaLearn Interactive)
                    </button>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '8px', padding: '1rem', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginBottom: '0.25rem' }}>CONVERSION RATE</div>
                      <div style={{ fontSize: '1.6rem', fontWeight: 800, color: simCroVariant === 'variantB' ? '#34d399' : '#94a3b8' }}>
                        {simCroVariant === 'variantB' ? '3.8%' : '2.1%'}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: simCroVariant === 'variantB' ? '#34d399' : '#f43f5e' }}>
                        {simCroVariant === 'variantB' ? '+48% conversion lift' : 'Baseline control performance'}
                      </div>
                    </div>
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '8px', padding: '1rem', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginBottom: '0.25rem' }}>SESSION FRICTION SCORE</div>
                      <div style={{ fontSize: '1.6rem', fontWeight: 800, color: simCroVariant === 'variantB' ? '#38bdf8' : '#f59e0b' }}>
                        {simCroVariant === 'variantB' ? '18 / 100' : '74 / 100'}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#cbd5e1' }}>
                        {simCroVariant === 'variantB' ? '-62% form abandonment' : 'High bounce on field 3'}
                      </div>
                    </div>
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '8px', padding: '1rem', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginBottom: '0.25rem' }}>STATISTICAL SIGNIFICANCE</div>
                      <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fbbf24' }}>
                        {simCroVariant === 'variantB' ? '99.4%' : 'N/A'}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#cbd5e1' }}>p &lt; 0.001 verified data sample</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Validated Outcome Summary */}
            <div style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', borderRadius: '12px', padding: '1.15rem', marginBottom: '1.25rem', border: '1px solid var(--border-light, #e2e8f0)' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', marginBottom: '0.35rem', letterSpacing: '0.04em' }}>
                VALIDATED OUTCOME &amp; HYPOTHESIS:
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55 }}>
                {selectedPlaybookModal.experimentSummary}
              </div>
            </div>

            {/* Platforms & Tools */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', marginBottom: '0.5rem', letterSpacing: '0.04em' }}>
                PRODUCTION INTEGRATED TOOLCHAIN:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {selectedPlaybookModal.platformsOrTools.map((tool) => (
                  <span
                    key={tool}
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      padding: '0.25rem 0.65rem',
                      borderRadius: '6px',
                      backgroundColor: 'var(--bg-secondary, #f1f5f9)',
                      color: 'var(--brand-navy-950, #001238)',
                      border: '1px solid var(--border-light, #e2e8f0)'
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', flexWrap: 'wrap', paddingTop: '1rem', borderTop: '1px solid var(--border-light, #e2e8f0)' }}>
              <button
                onClick={() => setSelectedPlaybookModal(null)}
                className="btn btn-secondary"
                style={{
                  fontSize: '15.2px',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-full, 9999px)',
                  padding: '0.65rem 1.4rem'
                }}
              >
                Close simulation
              </button>
              <button
                onClick={() => {
                  setSelectedPlaybookModal(null);
                  onOpenConsultation?.(`Growth Scope: ${selectedPlaybookModal.title}`);
                }}
                className="btn btn-primary"
                style={{
                  fontSize: '15.2px',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-full, 9999px)',
                  padding: '0.65rem 1.6rem'
                }}
              >
                Request custom demo scope
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
