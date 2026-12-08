import React, { useState } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  Graticule,
  Marker,
  Line,
  Sphere,
} from "react-simple-maps";

import {
  Building2,
  ArrowRight,
  ChevronRight,
  Layers,
  ShieldCheck,
  TrendingUp,
  Landmark,
  Activity,
  Car,
  Cpu,
  GraduationCap,
  ShoppingBag,
  Truck,
  Zap,
  Briefcase,
  CheckCircle2,
  Globe2,
  MapPin,
  FileCheck2,
  Award,
  Layers3,
  Network,
  Clock,
  Check,
  Stethoscope,
  Pill,
  Factory,
  Code2,
  Plane
} from 'lucide-react';
import { INDUSTRIES_DATA, IndustryDetailData } from '../../data/industries';
import { IndustryHero } from '../../components/ui/IndustryHero';
import { IndustryEcosystemGraphic } from '../../components/ui/IndustryEcosystemGraphic';
import { IndustryContentBlueprintGraphic } from '../../components/ui/IndustryContentBlueprintGraphic';
import { useBusinessFact } from '../../services/businessFacts';

const WORLD_GEO_URL =
  "https://unpkg.com/world-atlas@2.0.2/countries-110m.json";

// =========================================================================
// 01. HERO VISUAL: Cross-Industry Delivery Nexus & Sector Ecosystem Hub
// =========================================================================
// =========================================================================
// 01. HERO VISUAL: Enterprise Cross-Sector 3D Digital Showcase
// =========================================================================
const IndustryHero3DShowcase: React.FC = () => {
  const sectorsFact = useBusinessFact('company.industry_sectors');
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '560px',
        margin: '0 auto',
        borderRadius: '24px',
        padding: '8px',
        background: 'linear-gradient(145deg, rgba(0, 210, 212, 0.4) 0%, rgba(0, 69, 147, 0.25) 50%, rgba(103, 200, 74, 0.4) 100%)',
        boxShadow: '0 25px 70px rgba(0, 4, 16, 0.95), 0 0 50px rgba(0, 210, 212, 0.18)',
        boxSizing: 'border-box'
      }}
      className="industry-hero-3d-showcase"
    >
      <div
        style={{
          position: 'relative',
          borderRadius: '18px',
          overflow: 'hidden',
          backgroundColor: '#000c22'
        }}
      >
        {/* The 3D Digital Enterprise Tech Render */}
        <img
          src="https://hexalearn.com/dev/website-transformation/images/marketing/industries-hero-3d.jpg"
          alt="HexaLearn Enterprise Cross-Sector Solutions Architecture"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            transform: 'scale(1.01)',
            transition: 'transform 0.5s ease'
          }}
          className="industry-hero-img"
        />

        {/* Floating Glassmorphic Pill: Top Left */}
        <div
          style={{
            position: 'absolute',
            top: '16px',
            left: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.35rem 0.75rem',
            borderRadius: '999px',
            backgroundColor: 'rgba(0, 12, 34, 0.85)',
            border: '1px solid rgba(0, 210, 212, 0.4)',
            backdropFilter: 'blur(10px)',
            color: '#ffffff',
            fontSize: '0.72rem',
            fontWeight: 800,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            fontFamily: 'monospace'
          }}
        >
          <span
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              backgroundColor: '#67C84A',
              boxShadow: '0 0 8px #67C84A'
            }}
          />
          <span>CROSS-SECTOR DELIVERY HUB</span>
        </div>

        {/* Floating Glassmorphic Pill: Top Right */}
        <div
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            padding: '0.32rem 0.7rem',
            borderRadius: '6px',
            backgroundColor: 'rgba(0, 23, 56, 0.85)',
            border: '1px solid rgba(103, 200, 74, 0.4)',
            backdropFilter: 'blur(10px)',
            color: 'var(--brand-accent-vibrant, #67C84A)',
            fontSize: '0.7rem',
            fontWeight: 800,
            letterSpacing: '0.04em',
            fontFamily: 'monospace'
          }}
        >
          ISO 9001 & 27001 ACCREDITED
        </div>

        {/* Bottom Floating Telemetry Ribbon */}
        <div
          style={{
            position: 'absolute',
            bottom: '0',
            left: '0',
            right: '0',
            background: 'linear-gradient(to top, rgba(0, 12, 34, 0.96) 0%, rgba(0, 12, 34, 0.82) 75%, transparent 100%)',
            padding: '1.25rem 1.25rem 0.85rem',
            backdropFilter: 'blur(8px)',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '0.5rem',
            textAlign: 'center',
            borderTop: '1px solid rgba(0, 210, 212, 0.2)'
          }}
        >
          <div>
            <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#ffffff' }}>{sectorsFact.display || '56+'}</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 800 }}>Sectors</div>
          </div>
          <div>
            <div style={{ fontSize: '1.2rem', fontWeight: 900, color: 'var(--brand-accent-vibrant, #67C84A)' }}>5-in-1</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-inverse-muted, #94a3b8)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 700 }}>Integrated Teams</div>
          </div>
          <div>
            <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#ffffff' }}>100%</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-inverse-muted, #94a3b8)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 700 }}>Client IP</div>
          </div>
          <div>
            <div style={{ fontSize: '1.2rem', fontWeight: 900, color: 'var(--brand-gold-400, #ffcd26)' }}>0</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-inverse-muted, #94a3b8)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 700 }}>Defects Gate</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 02. SECTION 02: International Client Reach & Global Delivery Section
// =========================================================================
interface GlobalDeliveryContinuumProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation: (topic: string) => void;
}

interface DeliveryLocation {
  name: string;
  region: 'North America' | 'EMEA' | 'APAC';
  coordinates: [number, number];
  waypoints?: [number, number][];
  labelDx: number;
  labelDy: number;
  textAnchor: 'start' | 'middle' | 'end';
  color: string;
}

const INDIA_DELIVERY_HUB = {
  name: 'India',
  label: 'India',
  sublabel: 'Bhubaneswar & Noida',
  coordinates: [78.9629, 20.5937] as [number, number],
  color: '#004593',
  pulseColor: '#3E8F2A'
};

const GLOBAL_DELIVERY_LOCATIONS: DeliveryLocation[] = [
  // North America (Sky/Blue: #008fe5 - Country-Specific)
  { name: 'Canada', region: 'North America', coordinates: [-90, 48], labelDx: 8, labelDy: -4, textAnchor: 'start', color: '#008fe5' },
  { name: 'USA', region: 'North America', coordinates: [-97, 38], labelDx: -8, labelDy: -4, textAnchor: 'end', color: '#008fe5' },
  { name: 'Mexico', region: 'North America', coordinates: [-99.1332, 19.4326], labelDx: -8, labelDy: 4, textAnchor: 'end', color: '#008fe5' },

  // EMEA (Emerald: #16a34a / UAE Amber: #f59e0b)
  { name: 'UK', region: 'EMEA', coordinates: [-1.1743, 52.3555], labelDx: -8, labelDy: -6, textAnchor: 'end', color: '#16a34a' },
  { name: 'Netherlands', region: 'EMEA', coordinates: [5.2913, 52.1326], labelDx: 8, labelDy: -6, textAnchor: 'start', color: '#16a34a' },
  { name: 'Luxembourg', region: 'EMEA', coordinates: [6.1296, 49.8153], labelDx: -8, labelDy: 8, textAnchor: 'end', color: '#16a34a' },
  { name: 'Italy', region: 'EMEA', coordinates: [12.5674, 41.8719], labelDx: 8, labelDy: 6, textAnchor: 'start', color: '#16a34a' },
  { name: 'UAE', region: 'EMEA', coordinates: [54.3773, 24.4539], labelDx: 8, labelDy: -4, textAnchor: 'start', color: '#f59e0b' },
  { name: 'Ghana', region: 'EMEA', coordinates: [-1.0232, 7.9465], labelDx: -8, labelDy: 4, textAnchor: 'end', color: '#16a34a' },
  { name: 'South Africa', region: 'EMEA', coordinates: [25.7479, -28.4793], labelDx: 8, labelDy: 4, textAnchor: 'start', color: '#16a34a' },

  // APAC (Violet: #8b5cf6)
  { name: 'Singapore', region: 'APAC', coordinates: [103.8198, 1.3521], labelDx: -8, labelDy: 8, textAnchor: 'end', color: '#8b5cf6' },
  { name: 'Philippines', region: 'APAC', coordinates: [121.774, 12.8797], labelDx: 8, labelDy: 4, textAnchor: 'start', color: '#8b5cf6' },
  { name: 'Japan', region: 'APAC', coordinates: [139.6917, 35.6895], labelDx: 8, labelDy: -4, textAnchor: 'start', color: '#8b5cf6' },
  { name: 'Australia', region: 'APAC', coordinates: [133.7751, -25.2744], labelDx: 8, labelDy: 3, textAnchor: 'start', color: '#8b5cf6' },
  { name: 'New Zealand', region: 'APAC', coordinates: [174.886, -40.9006], labelDx: 8, labelDy: 4, textAnchor: 'start', color: '#8b5cf6' },
];

const GlobalDeliveryContinuumSection: React.FC<GlobalDeliveryContinuumProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  return (
    <>
      <section className="gdn-section">
        <div className="gdn-container">

          {/* ============================================================
              STANDARDIZED SECTION HEADER & DELIVERY NETWORK SUMMARY
          ============================================================ */}
          <div className="section-header" style={{ maxWidth: '880px', margin: '0 auto 2.25rem', textAlign: 'center' }}>
            <div
              className="badge-pill"
              style={{
                margin: '0 auto 1.1rem',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'left'
              }}
            >
              <Globe2 size={14} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0 }} />
              <span>INTERNATIONAL CLIENT REACH & DELIVERY EXPERIENCE</span>
            </div>

            <h2 className="section-title" style={{ maxWidth: '920px', margin: '0 auto 1rem' }}>
              Capabilities built for enterprise transformation
            </h2>

            <p className="section-description" style={{ maxWidth: '820px', fontSize: '1.125rem', lineHeight: 1.7, color: 'var(--text-secondary, #334155)', margin: '0 auto' }}>
              HexaLearn brings together learning, digital, technology, and transformation capabilities from its delivery hubs in Bhubaneswar and Noida, supporting enterprise clients across North America, EMEA, and APAC.
            </p>

            {/* Regional Operational Hub Highlights Strip */}
            <div className="gdn-hub-pills">
              <div className="gdn-hub-pill">
                <span className="gdn-hub-pill-dot" style={{ backgroundColor: '#004593' }} />
                <strong>India</strong>
                {/* <span>Bhubaneswar & Noida (Delivery & R&D Hub)</span> */}
              </div>
              <div className="gdn-hub-pill">
                <span className="gdn-hub-pill-dot" style={{ backgroundColor: '#008fe5' }} />
                <strong>North America</strong>
                {/* <span>USA, Canada, Mexico</span> */}
              </div>
              <div className="gdn-hub-pill">
                <span className="gdn-hub-pill-dot" style={{ backgroundColor: '#16a34a' }} />
                <strong>EMEA</strong>
                {/* <span>UK, Italy, Netherlands, Luxembourg, UAE, South Africa, Ghana</span> */}
              </div>
              <div className="gdn-hub-pill">
                <span className="gdn-hub-pill-dot" style={{ backgroundColor: '#8b5cf6' }} />
                <strong>APAC</strong>
                {/* <span>Philippines, Japan</span> */}
              </div>
            </div>
          </div>

          {/* ============================================================
              GLOBAL NETWORK WORLD MAP
          ============================================================ */}
          <div className="gdn-network">
            <div className="gdn-world-map">
              <div className="gdn-map-glow" />

              <ComposableMap
                projection="geoEqualEarth"
                width={1000}
                height={480}
                projectionConfig={{
                  scale: 168,
                  center: [15, 2]
                }}
                className="gdn-map-svg"
              >
                <defs>
                  <filter id="gdnGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                  </filter>
                  <filter id="gdnDotShadow" x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="1.5" stdDeviation="2" floodColor="#00142A" floodOpacity="0.2" />
                  </filter>
                </defs>

                <Graticule
                  stroke="#B8D3B3"
                  strokeWidth={0.45}
                  opacity={0.65}
                  step={[20, 20]}
                />

                <Geographies geography={WORLD_GEO_URL}>
                  {({ geographies, projection }) => {
                    const pIndia = projection ? projection(INDIA_DELIVERY_HUB.coordinates) : [560, 240];

                    return (
                      <>
                        {geographies.map((geo) => (
                          <Geography
                            key={geo.rsmKey}
                            geography={geo}
                            fill="#CEE5CA"
                            stroke="#9FBE99"
                            strokeWidth={0.45}
                            style={{
                              default: {
                                fill: "#CEE5CA",
                                stroke: "#9FBE99",
                                strokeWidth: 0.45,
                                outline: "none",
                              },
                              hover: {
                                fill: "#bddfb8",
                                stroke: "#8fb888",
                                strokeWidth: 0.45,
                                outline: "none",
                              },
                              pressed: {
                                fill: "#CEE5CA",
                                stroke: "#9FBE99",
                                strokeWidth: 0.45,
                                outline: "none",
                              },
                            } as any}
                          />
                        ))}

                        {/* ======================================================
                            DIRECT VISUAL CONNECTOR CURVES (INDIA → DESTINATIONS)
                            Guarantees immediate visual connectivity across all regions
                        ====================================================== */}
                        {projection && GLOBAL_DELIVERY_LOCATIONS.map((loc) => {
                          const pTarget = projection(loc.coordinates);
                          if (!pTarget || !pIndia) return null;

                          const [x1, y1] = pIndia;
                          const [x2, y2] = pTarget;

                          // Midpoint coordinates
                          const mx = (x1 + x2) / 2;
                          const my = (y1 + y2) / 2;
                          const dx = x2 - x1;
                          const dy = y2 - y1;

                          // Compute customized control point offsets per region & destination
                          // to achieve natural arc curvature without overlapping labels or disappearing
                          let cpx = mx;
                          let cpy = my;

                          if (loc.region === 'North America') {
                            // North America curves upward through Europe/Atlantic toward Canada/USA/Mexico
                            if (loc.name === 'Canada') {
                              cpx = mx - 10;
                              cpy = my - 105;
                            } else if (loc.name === 'USA') {
                              cpx = mx - 15;
                              cpy = my - 85;
                            } else if (loc.name === 'Mexico') {
                              cpx = mx - 20;
                              cpy = my - 65;
                            } else {
                              cpx = mx;
                              cpy = my - 75;
                            }
                          } else if (loc.region === 'EMEA') {
                            if (loc.name === 'UK' || loc.name === 'Netherlands' || loc.name === 'Luxembourg') {
                              cpx = mx + 10;
                              cpy = my - 45;
                            } else if (loc.name === 'Italy') {
                              cpx = mx + 8;
                              cpy = my - 35;
                            } else if (loc.name === 'UAE') {
                              cpx = mx + 5;
                              cpy = my - 18;
                            } else if (loc.name === 'Ghana') {
                              cpx = mx - 15;
                              cpy = my - 30;
                            } else if (loc.name === 'South Africa') {
                              cpx = mx - 35;
                              cpy = my + 10;
                            } else {
                              cpx = mx;
                              cpy = my - 30;
                            }
                          } else if (loc.region === 'APAC') {
                            if (loc.name === 'Japan') {
                              cpx = mx - 5;
                              cpy = my - 40;
                            } else if (loc.name === 'Philippines') {
                              cpx = mx - 8;
                              cpy = my - 18;
                            } else if (loc.name === 'Singapore') {
                              cpx = mx - 12;
                              cpy = my - 8;
                            } else if (loc.name === 'Australia') {
                              cpx = mx - 30;
                              cpy = my + 20;
                            } else if (loc.name === 'New Zealand') {
                              cpx = mx - 25;
                              cpy = my + 35;
                            } else {
                              cpx = mx;
                              cpy = my - 15;
                            }
                          }

                          const pathData = `M ${x1} ${y1} Q ${cpx} ${cpy} ${x2} ${y2}`;

                          return (
                            <g key={`custom-route-${loc.name}`}>
                              {/* Ambient route glow underlay */}
                              <path
                                d={pathData}
                                fill="none"
                                stroke={loc.color}
                                strokeWidth={3.8}
                                opacity={0.16}
                                filter="url(#gdnGlow)"
                              />
                              {/* Sharp technical dashed connector wire */}
                              <path
                                d={pathData}
                                fill="none"
                                stroke={loc.color}
                                strokeWidth={1.35}
                                strokeDasharray="4 3"
                                opacity={0.82}
                                className="gdn-flow-wire"
                              />
                            </g>
                          );
                        })}
                      </>
                    );
                  }}
                </Geographies>

                {/* ======================================================
                    LOCATION PINPOINT MARKERS & LABELS
                ====================================================== */}
                {GLOBAL_DELIVERY_LOCATIONS.map((loc) => (
                  <Marker key={`marker-${loc.name}`} coordinates={loc.coordinates}>
                    {/* Radar pulse ring */}
                    <circle
                      r={9}
                      fill="none"
                      stroke={loc.color}
                      strokeWidth={1.2}
                      opacity={0.45}
                      className="gdn-radar-pulse"
                    />
                    {/* Glow aura */}
                    <circle r={5} fill={loc.color} opacity={0.25} />
                    {/* Pin center point */}
                    <circle
                      r={3.8}
                      fill={loc.color}
                      stroke="#ffffff"
                      strokeWidth={1.5}
                      filter="url(#gdnDotShadow)"
                    />

                    {/* Crisp Location Label */}
                    <text
                      x={loc.labelDx}
                      y={loc.labelDy}
                      textAnchor={loc.textAnchor}
                      fill="#001a3d"
                      fontSize={9.2}
                      fontWeight={700}
                      fontFamily="Inter, sans-serif"
                      style={{
                        paintOrder: 'stroke',
                        stroke: '#ffffff',
                        strokeWidth: '2.5px',
                        strokeLinecap: 'round',
                        strokeLinejoin: 'round',
                        letterSpacing: '0.01em'
                      }}
                    >
                      {loc.name}
                    </text>
                  </Marker>
                ))}

                {/* ======================================================
                    CENTRAL DELIVERY & R&D HUB: INDIA
                ====================================================== */}
                <Marker coordinates={INDIA_DELIVERY_HUB.coordinates}>
                  {/* Glowing Core Engine Pulses */}
                  <circle r={24} fill="#3E8F2A" opacity={0.08} />
                  <circle r={15} fill="#3E8F2A" opacity={0.16} />
                  <circle
                    r={9}
                    fill="none"
                    stroke="#004593"
                    strokeWidth={1.8}
                    className="gdn-radar-pulse"
                  />
                  <circle
                    r={5.5}
                    fill="#004593"
                    stroke="#ffffff"
                    strokeWidth={2}
                    filter="url(#gdnDotShadow)"
                  />

                  {/* Central Hub Main Label */}
                  <text
                    x={0}
                    y={24}
                    textAnchor="middle"
                    fill="#004593"
                    fontSize={10.5}
                    fontWeight={850}
                    fontFamily="Inter, sans-serif"
                    style={{
                      paintOrder: 'stroke',
                      stroke: '#ffffff',
                      strokeWidth: '3px',
                      strokeLinecap: 'round',
                      strokeLinejoin: 'round',
                      letterSpacing: '0.02em'
                    }}
                  >
                    India
                  </text>
                  <text
                    x={0}
                    y={34}
                    textAnchor="middle"
                    fill="#475569"
                    fontSize={8}
                    fontWeight={700}
                    fontFamily="Inter, sans-serif"
                    style={{
                      paintOrder: 'stroke',
                      stroke: '#ffffff',
                      strokeWidth: '2.2px',
                      strokeLinecap: 'round',
                      strokeLinejoin: 'round'
                    }}
                  >
                    Delivery Hub
                  </text>
                </Marker>

              </ComposableMap>
            </div>
          </div>

          {/* ============================================================
              REGIONAL COVERAGE DETAIL CARDS
          ============================================================ */}


        </div>
      </section>

      <style>{`
    /* ================================================================
       GDN BASE STYLES
    ================================================================ */
    .gdn-section {
      position: relative;
      width: 100%;
      overflow: hidden;
      background:
        radial-gradient(
          circle at 78% 26%,
          rgba(0,143,229,0.045),
          transparent 25%
        ),
        radial-gradient(
          circle at 45% 48%,
          rgba(103,200,74,0.045),
          transparent 30%
        ),
        linear-gradient(
          180deg,
          #ffffff 0%,
          #fbfdfc 100%
        );
      color: #001238;
      font-family: Inter, Arial, Helvetica, sans-serif;
    }

    .gdn-container {
      position: relative;
      width: min(1280px, calc(100% - 56px));
      margin: 0 auto;
      padding: 72px 0 45px;
    }

    /* ================================================================
       DELIVERY NETWORK REGIONAL HUB PILLS
    ================================================================ */
    .gdn-hub-pills {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.65rem;
      margin-top: 1.5rem;
      max-width: 980px;
      margin-left: auto;
      margin-right: auto;
    }

    .gdn-hub-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.4rem 0.85rem;
      border-radius: 999px;
      background: #ffffff;
      border: 1px solid #dce6ed;
      box-shadow: 0 2px 6px rgba(0, 18, 56, 0.04);
      font-size: 0.78rem;
      color: #334155;
      transition: all 0.2s ease;
    }

    .gdn-hub-pill:hover {
      border-color: #b9d3e5;
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 18, 56, 0.08);
    }

    .gdn-hub-pill strong {
      color: #001238;
      font-weight: 700;
    }

    .gdn-hub-pill-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    /* ================================================================
       NETWORK (CENTERED & RESPONSIVE WORLD MAP)
    ================================================================ */
    .gdn-network {
      position: relative;
      width: 100%;
      max-width: 1100px;
      margin: 1.75rem auto 0;
      height: 480px;
      background: radial-gradient(circle at 50% 50%, rgba(240, 248, 245, 0.75) 0%, transparent 70%);
      border-radius: 16px;
    }

    .gdn-world-map {
      position: absolute;
      inset: 0;
      overflow: visible;
    }

    .gdn-map-glow {
      position: absolute;
      width: 750px;
      height: 380px;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      background: radial-gradient(
        ellipse,
        rgba(103,200,74,0.09),
        transparent 68%
      );
      filter: blur(10px);
      pointer-events: none;
    }

    .gdn-map-svg {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
    }

    .gdn-map-svg path,
    .gdn-map-svg polygon {
      outline: none !important;
    }

    /* ================================================================
       RADAR PINPOINT PULSE & ROUTE ANIMATION
    ================================================================ */
    .gdn-radar-pulse {
      animation: gdnRadarPing 2.4s cubic-bezier(0, 0, 0.2, 1) infinite;
      transform-origin: center;
    }

    .gdn-flow-wire {
      animation: gdnWireFlow 3s linear infinite;
    }

    @keyframes gdnWireFlow {
      from {
        stroke-dashoffset: 28;
      }
      to {
        stroke-dashoffset: 0;
      }
    }

    @keyframes gdnRadarPing {
      0% {
        r: 4px;
        opacity: 0.8;
      }
      70%, 100% {
        r: 15px;
        opacity: 0;
      }
    }

    /* ================================================================
       REGIONAL COVERAGE MATRIX CARDS
    ================================================================ */
    .gdn-regions-matrix {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.25rem;
      margin-top: 2.5rem;
    }

    .gdn-region-box {
      background: #ffffff;
      border: 1px solid var(--border-light, #e2e8f0);
      border-radius: 12px;
      padding: 1.35rem 1.25rem;
      box-shadow: 0 2px 8px rgba(0, 18, 56, 0.03);
      transition: all 0.25s ease;
      display: flex;
      flex-direction: column;
    }

    .gdn-region-box:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(0, 18, 56, 0.07);
      border-color: #cbd5e1;
    }

    .gdn-region-box.hub-box {
      border-top: 3px solid #004593;
      background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
    }

    .gdn-region-box-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.75rem;
    }

    .gdn-region-box-badge {
      font-size: 0.68rem;
      font-weight: 800;
      letter-spacing: 0.05em;
      padding: 0.2rem 0.55rem;
      border-radius: 4px;
    }

    .gdn-region-box-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
    }

    .gdn-region-box-title {
      font-size: 1.05rem;
      font-weight: 800;
      color: #001238;
      margin: 0 0 0.4rem 0;
    }

    .gdn-region-box-hubs {
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--brand-primary, #3E8F2A);
      margin: 0 0 0.5rem 0;
    }

    .gdn-region-box-desc {
      font-size: 0.78rem;
      color: #64748b;
      line-height: 1.5;
      margin: 0;
    }

    .gdn-region-locations-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      margin-top: 0.35rem;
    }

    .gdn-region-loc-tag {
      font-size: 0.74rem;
      font-weight: 600;
      color: #1e293b;
      background: #f1f5f9;
      padding: 0.25rem 0.55rem;
      border-radius: 6px;
      border: 1px solid #e2e8f0;
      transition: all 0.15s ease;
    }

    .gdn-region-loc-tag:hover {
      background: #ffffff;
      border-color: #cbd5e1;
      color: #004593;
    }

    /* ================================================================
       RESPONSIVENESS
    ================================================================ */
    @media (max-width: 1100px) {
      .gdn-container {
        width: calc(100% - 44px);
        padding-top: 60px;
      }
      .gdn-network {
        height: 420px;
      }
      .gdn-regions-matrix {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .gdn-container {
        width: calc(100% - 28px);
        padding: 48px 0 35px;
      }
      .gdn-network {
        height: 320px;
      }
      .gdn-regions-matrix {
        grid-template-columns: 1fr;
      }
      .gdn-hub-pills {
        gap: 0.45rem;
      }
      .gdn-hub-pill {
        font-size: 0.72rem;
        padding: 0.32rem 0.65rem;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .gdn-radar-pulse,
      .gdn-flow-wire {
        animation: none;
      }
    }
  `}</style>
    </>
  );
};

// =========================================================================
// 03. SECTION 03 VISUAL: Multidisciplinary Convergence Pipeline Rail
// =========================================================================
const MultidisciplinaryConvergenceFlowRail: React.FC = () => {
  return (
    <div
      style={{
        backgroundColor: 'rgba(0, 23, 56, 0.65)',
        border: '1px solid rgba(0, 210, 212, 0.25)',
        borderRadius: '12px',
        padding: '1.15rem 1.4rem',
        marginBottom: '2rem',
        position: 'relative',
        overflow: 'hidden',
        backdropFilter: 'blur(8px)'
      }}
      className="convergence-flow-rail"
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--brand-cyan-300, #00d2d4)', boxShadow: '0 0 8px #00d2d4' }} />
          <span style={{ fontSize: '0.74rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'monospace' }}>
            SYNCHRONIZED SPRINT INTERLOCK
          </span>
        </div>
        <div style={{ fontSize: '0.74rem', color: 'var(--text-inverse-muted, #94a3b8)' }}>
          Continuous data handoff between all 5 practice domains without vendor boundary friction
        </div>
      </div>

      {/* SVG Connecting Flow Rail */}
      <div style={{ marginTop: '0.85rem', width: '100%', height: '36px' }}>
        <svg viewBox="0 0 900 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
          <defs>
            <linearGradient id="flowRailGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00d2d4" />
              <stop offset="25%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#49A429" />
              <stop offset="75%" stopColor="#ffcd26" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>

          {/* Background Rail Line */}
          <line x1="40" y1="18" x2="860" y2="18" stroke="rgba(255,255,255,0.12)" strokeWidth="2" strokeDasharray="6 6" />
          {/* Active Flowing Line */}
          <line x1="40" y1="18" x2="860" y2="18" stroke="url(#flowRailGradient)" strokeWidth="2.5" />

          {/* 5 Discipline Gate Nodes */}
          <circle cx="90" cy="18" r="7" fill="#001738" stroke="#00d2d4" strokeWidth="2" />
          <circle cx="90" cy="18" r="3" fill="#00d2d4" />

          <circle cx="270" cy="18" r="7" fill="#001738" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="270" cy="18" r="3" fill="#38bdf8" />

          <circle cx="450" cy="18" r="7" fill="#001738" stroke="#49A429" strokeWidth="2" />
          <circle cx="450" cy="18" r="3" fill="#49A429" />

          <circle cx="630" cy="18" r="7" fill="#001738" stroke="#ffcd26" strokeWidth="2" />
          <circle cx="630" cy="18" r="3" fill="#ffcd26" />

          <circle cx="810" cy="18" r="7" fill="#001738" stroke="#34d399" strokeWidth="2" />
          <circle cx="810" cy="18" r="3" fill="#34d399" />
        </svg>
      </div>
    </div>
  );
};



interface IndustriesListingProps {
  onSelectIndustry: (slug: string) => void;
  onOpenConsultation: (topic: string) => void;
  onNavigate?: (route: string) => void;
}

export const IndustriesListing: React.FC<IndustriesListingProps> = ({
  onSelectIndustry,
  onOpenConsultation,
  onNavigate
}) => {
  const industriesList = Object.values(INDUSTRIES_DATA);

  // Dynamic industry icon mapping
  const getIndustryIcon = (id: string, size = 19) => {
    switch (id) {
      case 'bfsi': return <Landmark size={size} color="var(--brand-primary, #3E8F2A)" strokeWidth={2.2} />;
      case 'healthcare-life-sciences': return <Stethoscope size={size} color="var(--brand-primary, #3E8F2A)" strokeWidth={2.2} />;
      case 'pharmaceuticals': return <Pill size={size} color="var(--brand-primary, #3E8F2A)" strokeWidth={2.2} />;
      case 'automotive-manufacturing': return <Factory size={size} color="var(--brand-primary, #3E8F2A)" strokeWidth={2.2} />;
      case 'technology-software': return <Code2 size={size} color="var(--brand-primary, #3E8F2A)" strokeWidth={2.2} />;
      case 'education-edtech': return <GraduationCap size={size} color="var(--brand-primary, #3E8F2A)" strokeWidth={2.2} />;
      case 'retail-consumer': return <ShoppingBag size={size} color="var(--brand-primary, #3E8F2A)" strokeWidth={2.2} />;
      case 'logistics-supply-chain': return <Truck size={size} color="var(--brand-primary, #3E8F2A)" strokeWidth={2.2} />;
      case 'energy-utilities': return <Zap size={size} color="var(--brand-primary, #3E8F2A)" strokeWidth={2.2} />;
      case 'professional-services': return <Briefcase size={size} color="var(--brand-primary, #3E8F2A)" strokeWidth={2.2} />;
      case 'aviation-aerospace': return <Plane size={size} color="var(--brand-primary, #3E8F2A)" strokeWidth={2.2} />;
      case 'real-estate-infrastructure': return <Building2 size={size} color="var(--brand-primary, #3E8F2A)" strokeWidth={2.2} />;
      default: return <Building2 size={size} color="var(--brand-primary, #3E8F2A)" strokeWidth={2.2} />;
    }
  };

  // Specific visual motif indicators for matrix cards (Incorporating 24 legacy industry sectors)
  const getIndustryDomainBadge = (id: string) => {
    switch (id) {
      case 'bfsi': return 'Finance, Securities, & Insurance';
      case 'healthcare-life-sciences': return 'Healthcare & Clinical Compliance';
      case 'pharmaceuticals': return 'Pharma, GxP, & Drug Safety';
      case 'automotive-manufacturing': return 'Automobile & Industrial Safety';
      case 'technology-software': return 'Electronics, IT, & BPM';
      case 'education-edtech': return 'K-12 & Higher Education';
      case 'retail-consumer': return 'Retail & Personal Care';
      case 'logistics-supply-chain': return 'Logistics & Fire/Safety SOPs';
      case 'energy-utilities': return 'Utilities & High-Hazard SOPs';
      case 'professional-services': return 'Legal, HR, & Soft Skills';
      case 'aviation-aerospace': return 'Aviation, Navigation, & Defence';
      case 'real-estate-infrastructure': return 'Real Estate & Infrastructure';
      default: return 'Enterprise Architecture';
    }
  };

  return (
    <div className="industries-listing-wrapper" style={{ backgroundColor: '#ffffff', color: 'var(--text-primary, #001738)', overflowX: 'clip' }}>

      {/* ========================================================================= */}
      {/* 01. SECTION 01: INDUSTRY AUTHORITY HERO                                  */}
      {/* ========================================================================= */}
      <IndustryHero
        motif="general"
        breadcrumbs={[
          { label: 'Home', route: '/' },
          { label: 'Industries' }
        ]}
        headline={
          <>
            Learning, technology, & digital experiences<br />
            <span
              className="expertise-hero-title-gradient"
              style={{
                display: 'block',
                background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                paddingBottom: '0.25em',
                marginBottom: '-0.25em',
                lineHeight: 1.28
              }}
            >
              Built around your industry
            </span></>
        }
        description={
          <>
            Every industry has its own operating models, regulatory demands, learner expectations, and technology landscape. HexaLearn aligns learning, technology, digital experiences, and quality assurance to those realities, helping enterprises build solutions that fulfils the business objectives & gives result.
          </>
        }
        primaryAction={{
          label: 'Consult with an industry lead',
          onClick: () => onOpenConsultation('Industry gateway consultation'),
          icon: <ArrowRight size={16} />
        }}
        secondaryAction={{
          label: 'Explore industry matrix',
          onClick: () => {
            document.getElementById('industries-directory')?.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        sideContent={<IndustryContentBlueprintGraphic onSelectPractice={(slug) => onSelectIndustry(slug)} />}
      />

      {/* ========================================================================= */}
      {/* 02. SECTION 02: THE 12-INDUSTRY MASTER MATRIX                             */}
      {/* ========================================================================= */}
      <section id="industries-directory" className="section" style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', padding: '5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div className="section-header" style={{ maxWidth: '820px', margin: '0 auto 3.5rem', textAlign: 'center' }}>
            <div className="badge-pill" style={{ margin: '0 auto 1rem' }}>
              <Layers size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>Industry Matrix</span>
            </div>
            <h2 className="section-title" style={{ margin: '0 0 0.75rem 0' }}>Specialized industry practices</h2>
            <p className="section-description" style={{ margin: '0 auto', maxWidth: '780px' }}>
              Explore industry-specific workflows, standards, capabilities, and delivery experience. Select any vertical to inspect detailed solution architecture.
            </p>
          </div>

          {/* 10 Industry Cards Matrix */}
          <div className="industries-directory-grid">
            {industriesList.map((industry, index) => {
              const numStr = (index + 1).toString().padStart(2, '0');
              const domainBadge = getIndustryDomainBadge(industry.id);

              return (
                <div
                  key={industry.id}
                  className="industry-dir-card"
                  onClick={() => onSelectIndustry(industry.slug)}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    padding: '1.65rem 1.45rem',
                    border: '1.5px solid var(--border-light, #e2e8f0)',
                    borderTop: '4px solid var(--brand-blue-600, #004593)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                    boxShadow: '0 4px 16px rgba(0, 18, 56, 0.03)',
                    position: 'relative',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--brand-blue-600, #004593)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = '0 12px 28px rgba(0, 18, 56, 0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 18, 56, 0.03)';
                  }}
                >
                  <div>
                    {/* Header: Icon, Number & Domain Badge */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.4rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <div style={{
                          width: '38px',
                          height: '38px',
                          borderRadius: '8px',
                          backgroundColor: 'rgba(62, 143, 42, 0.08)',
                          border: '1px solid rgba(62, 143, 42, 0.18)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 2px 6px rgba(62, 143, 42, 0.06)',
                          flexShrink: 0
                        }}>
                          {getIndustryIcon(industry.id, 19)}
                        </div>
                      </div>

                      <span style={{
                        fontSize: '0.68rem',
                        fontWeight: 800,
                        color: 'var(--brand-navy-950, #000c22)',
                        backgroundColor: 'var(--bg-secondary, #f8fafc)',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '4px',
                        border: '1px solid var(--border-light, #e2e8f0)',
                        letterSpacing: '0.01em'
                      }}>
                        {domainBadge}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.15rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, marginBottom: '0.5rem', lineHeight: 1.3 }}>
                      {industry.name}
                    </h3>

                    <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55, marginBottom: '1.25rem' }}>
                      {industry.shortDescription}
                    </p>
                  </div>

                  <div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectIndustry(industry.slug);
                      }}
                      className="btn btn-secondary"
                      style={{
                        width: '100%',
                        padding: '0.65rem 0.5rem',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        justifyContent: 'center',
                        backgroundColor: '#ffffff'
                      }}
                    >
                      <span>Explore solutions</span>
                      <ChevronRight size={13} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 03. SECTION 03: DARK EDITORIAL — CROSS-PRACTICE CONVERGENCE SYSTEM        */}
      {/* ========================================================================= */}


      {/* ========================================================================= */}
      {/* 04. SECTION 04: PROOF ACROSS COMPLEX INDUSTRIES (REAL CASE STUDIES)       */}
      {/* ========================================================================= */}
      <section style={{
        backgroundColor: '#ffffff',
        padding: 'clamp(4.5rem, 6vw, 6.5rem) 0',
        borderBottom: '1px solid var(--border-light, #e2e8f0)'
      }}>
        <div className="container-wide">
          <div className="section-header" style={{ maxWidth: '820px', margin: '0 auto 3rem auto', textAlign: 'center' }}>
            <div className="badge-pill" style={{ margin: '0 auto 0.85rem auto' }}>
              <Award size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>Client Evidence · Verified Case Studies</span>
            </div>
            <h2 className="section-title" style={{ margin: '0 auto 0.85rem auto' }}>Proven expertise across complex industries</h2>
            <p className="section-description" style={{ maxWidth: '780px', margin: '0 auto', fontSize: '1.125rem', lineHeight: 1.65 }}>
              Review verified results where HexaLearn's integrated practices delivered measurable learning, software engineering, and technology outcomes.
            </p>
          </div>

          {/* 4-Card Case Studies Grid (Matching Home Page Client Card Aesthetic) */}
          <div className="industry-case-studies-grid">

            {/* Case Study Card 01: Amazon (Global Technology & Retail) */}
            <div className="industry-case-card">
              {/* Top Meta Row */}
              <div className="industry-case-meta">
                <span className="industry-case-sector-pill">
                  Global Technology & Retail
                </span>
                <span className="industry-case-feat-badge">
                  ✓ Risk-free systems practice
                </span>
              </div>

              {/* Title */}
              <h3 className="industry-case-title">
                Systems training program for new employee onboarding
              </h3>

              {/* Enterprise Challenge Box */}
              <div className="industry-case-challenge-box">
                <div className="industry-case-label">Enterprise challenge:</div>
                <p className="industry-case-body">
                  Complex retail IT systems made it difficult for new employees to retain system knowledge within expected onboarding timelines, while inconsistent training approaches and limited engagement hindered real-world confidence.
                </p>
              </div>

              {/* HexaLearn Synthesized Delivery */}
              <div className="industry-case-solution-block">
                <div className="industry-case-solution-label">HexaLearn synthesized delivery:</div>
                <p className="industry-case-body">
                  Architected interactive, role-specific Storyline simulations with Bronze, Silver, and Gold certification pathways, enabling new hires to practice complex workflows in a risk-free environment.
                </p>
              </div>

              {/* Capability Tags */}
              <div className="industry-case-tags">
                <span className="industry-case-tag">Storyline simulation</span>
                <span className="industry-case-tag">Tiered certification</span>
                <span className="industry-case-tag">Role-based learning</span>
                <span className="industry-case-tag">QA verification</span>
              </div>

              {/* Audited Result Box */}
              <div className="industry-case-result-box">
                <CheckCircle2 size={18} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0 }} />
                <div>
                  <div className="industry-case-result-label">Audited result</div>
                  <div className="industry-case-result-text">
                    Enabled risk-free operational mastery before live deployment with zero critical defect release.
                  </div>
                </div>
              </div>

              {/* Action Link Button */}
              <div className="industry-case-action">
                <a
                  href="/case-studies/systems-training-employee-onboarding"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) {
                      onNavigate('/case-studies/systems-training-employee-onboarding');
                    } else {
                      window.history.pushState(null, '', '/case-studies/systems-training-employee-onboarding');
                      window.dispatchEvent(new PopStateEvent('popstate'));
                      window.scrollTo(0, 0);
                    }
                  }}
                  className="industry-case-btn"
                >
                  <span>View case study</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>

            {/* Case Study Card 02: IKEA (Multinational Retail) */}
            <div className="industry-case-card">
              {/* Top Meta Row */}
              <div className="industry-case-meta">
                <span className="industry-case-sector-pill">
                  Multinational Furniture Retail
                </span>
                <span className="industry-case-feat-badge">
                  ✓ 300 courses converted
                </span>
              </div>

              {/* Title */}
              <h3 className="industry-case-title">
                Simplifying 300-course conversions for a European retail company
              </h3>

              {/* Enterprise Challenge Box */}
              <div className="industry-case-challenge-box">
                <div className="industry-case-label">Enterprise challenge:</div>
                <p className="industry-case-body">
                  Approximately 300 legacy training courses required rapid conversion into modern, engaging HTML-based eLearning while preserving original instructional structure under an urgent timeline.
                </p>
              </div>

              {/* HexaLearn Synthesized Delivery */}
              <div className="industry-case-solution-block">
                <div className="industry-case-solution-label">HexaLearn synthesized delivery:</div>
                <p className="industry-case-body">
                  Rapidly scaled dedicated authoring pods and deployed a centralized Kanban dashboard, converting all 300 courses with 100% brand consistency and continuous multi-device QA testing.
                </p>
              </div>

              {/* Capability Tags */}
              <div className="industry-case-tags">
                <span className="industry-case-tag">Course modernization</span>
                <span className="industry-case-tag">Kanban governance</span>
                <span className="industry-case-tag">HTML5 authoring</span>
                <span className="industry-case-tag">SCORM validation</span>
              </div>

              {/* Audited Result Box */}
              <div className="industry-case-result-box">
                <CheckCircle2 size={18} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0 }} />
                <div>
                  <div className="industry-case-result-label">Audited result</div>
                  <div className="industry-case-result-text">
                    300 courses delivered 100% on schedule and within budget with zero content distortion.
                  </div>
                </div>
              </div>

              {/* Action Link Button */}
              <div className="industry-case-action">
                <a
                  href="/case-studies/300-course-conversion-retail"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) {
                      onNavigate('/case-studies/300-course-conversion-retail');
                    } else {
                      window.history.pushState(null, '', '/case-studies/300-course-conversion-retail');
                      window.dispatchEvent(new PopStateEvent('popstate'));
                      window.scrollTo(0, 0);
                    }
                  }}
                  className="industry-case-btn"
                >
                  <span>View case study</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>

            {/* Case Study Card 03: USC (Higher Education & Research) */}
            <div className="industry-case-card">
              {/* Top Meta Row */}
              <div className="industry-case-meta">
                <span className="industry-case-sector-pill">
                  Higher Education & Research
                </span>
                <span className="industry-case-feat-badge">
                  ✓ 100% multi-device reflow
                </span>
              </div>

              {/* Title */}
              <h3 className="industry-case-title">
                Transitioning to fully responsive courses with dominKnow | One
              </h3>

              {/* Enterprise Challenge Box */}
              <div className="industry-case-challenge-box">
                <div className="industry-case-label">Enterprise challenge:</div>
                <p className="industry-case-body">
                  The university needed truly responsive multi-device coursework, but existing tools forced a tradeoff between mobile reflow fluidity and complex pedagogical interactivity.
                </p>
              </div>

              {/* HexaLearn Synthesized Delivery */}
              <div className="industry-case-solution-block">
                <div className="industry-case-solution-label">HexaLearn synthesized delivery:</div>
                <p className="industry-case-body">
                  Conducted comprehensive authoring platform evaluations, engineered an interactive dominKnow | One proof of concept, and transitioned course production to unlock complete mobile reflow.
                </p>
              </div>

              {/* Capability Tags */}
              <div className="industry-case-tags">
                <span className="industry-case-tag">dominKnow | One</span>
                <span className="industry-case-tag">Responsive reflow</span>
                <span className="industry-case-tag">WCAG, ADA, and 508 compliance</span>
                <span className="industry-case-tag">POC evaluation</span>
              </div>

              {/* Audited Result Box */}
              <div className="industry-case-result-box">
                <CheckCircle2 size={18} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0 }} />
                <div>
                  <div className="industry-case-result-label">Audited result</div>
                  <div className="industry-case-result-text">
                    Seamless multi-device reflow and interactive parity across smartphones, tablets, and desktops.
                  </div>
                </div>
              </div>

              {/* Action Link Button */}
              <div className="industry-case-action">
                <a
                  href="/case-studies/responsive-courses-dominknow-one"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) {
                      onNavigate('/case-studies/responsive-courses-dominknow-one');
                    } else {
                      window.history.pushState(null, '', '/case-studies/responsive-courses-dominknow-one');
                      window.dispatchEvent(new PopStateEvent('popstate'));
                      window.scrollTo(0, 0);
                    }
                  }}
                  className="industry-case-btn"
                >
                  <span>View case study</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>

            {/* Case Study Card 04: Enterprise Software (Custom Application Engineering) */}
            <div className="industry-case-card">
              {/* Top Meta Row */}
              <div className="industry-case-meta">
                <span className="industry-case-sector-pill">
                  Enterprise Software
                </span>
                <span className="industry-case-feat-badge">
                  ✓ Custom application engineering
                </span>
              </div>

              {/* Title */}
              <h3 className="industry-case-title">
                Building a scalable web application for complex business workflows
              </h3>

              {/* Enterprise Challenge Box */}
              <div className="industry-case-challenge-box">
                <div className="industry-case-label">Enterprise challenge:</div>
                <p className="industry-case-body">
                  Complex operational workflows, multiple user roles, and critical data management were fragmented across disparate tools and manual handoffs, causing operational friction and limited visibility.
                </p>
              </div>

              {/* HexaLearn Synthesized Delivery */}
              <div className="industry-case-solution-block">
                <div className="industry-case-solution-label">HexaLearn synthesized delivery:</div>
                <p className="industry-case-body">
                  Designed and developed a custom web application featuring role-based workflows, centralized data management, and a modular architecture structured for maintainability, responsive access, and future expansion.
                </p>
              </div>

              {/* Capability Tags */}
              <div className="industry-case-tags">
                <span className="industry-case-tag">Custom web app</span>
                <span className="industry-case-tag">Role-based access control (RBAC)</span>
                <span className="industry-case-tag">Centralized data</span>
                <span className="industry-case-tag">Modular architecture</span>
              </div>

              {/* Audited Result Box */}
              <div className="industry-case-result-box">
                <CheckCircle2 size={18} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0 }} />
                <div>
                  <div className="industry-case-result-label">Audited result</div>
                  <div className="industry-case-result-text">
                    Unified fragmented business operations into a single scalable platform with role-based governance.
                  </div>
                </div>
              </div>

              {/* Action Link Button */}
              <div className="industry-case-action">
                <a
                  href="/case-studies/enterprise-workflow-platform"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) {
                      onNavigate('/case-studies/enterprise-workflow-platform');
                    } else {
                      window.history.pushState(null, '', '/case-studies/enterprise-workflow-platform');
                      window.dispatchEvent(new PopStateEvent('popstate'));
                      window.scrollTo(0, 0);
                    }
                  }}
                  className="industry-case-btn"
                >
                  <span>View case study</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 05. SECTION 05: INTERNATIONAL CLIENT REACH & DELIVERY EXPERIENCE           */}
      {/* ========================================================================= */}
      <GlobalDeliveryContinuumSection
        onNavigate={onNavigate}
        onOpenConsultation={onOpenConsultation}
      />

      {/* ========================================================================= */}
      {/* 06. SECTION 06: CONSULTATIVE FINAL CTA                                    */}
      {/* ========================================================================= */}
      <section style={{ backgroundColor: 'var(--brand-navy-950, #000c22)', color: '#ffffff', padding: '5.5rem 0' }}>
        <div className="container" style={{ maxWidth: '780px', textAlign: 'center' }}>
          <div className="badge-pill dark" style={{ margin: '0 auto 1.25rem' }}>
            <Zap size={14} color="#67C84A" />
            <span>ACCELERATE YOUR INDUSTRY INITIATIVES</span>
          </div>

          <h2 className="section-title" style={{ color: '#ffffff', marginBottom: '1rem' }}>
            Looking for an integrated approach tailored to your industry?
          </h2>

          <p className="section-description" style={{ color: 'var(--text-inverse-muted, #94a3b8)', maxWidth: '720px', margin: '0 auto 2.5rem', fontSize: '1.125rem', lineHeight: 1.65 }}>
            Our industry practice leaders will review your regulatory, technology, learning, and operational requirements and provide a guaranteed response within 24 hours.
          </p>

          <button
            onClick={() => onOpenConsultation('Industry Solutions Scoping')}
            className="btn btn-primary"
            style={{ padding: '0.85rem 1.85rem', fontSize: '15.2px', fontWeight: 700, margin: '0 auto' }}
          >
            <span>Talk to an industry expert</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      <style>{`
        /* ================================================================
           INDUSTRY CASE STUDIES GRID & CARDS (HOMEPAGE DESIGN LOOK)
        ================================================================ */
        .industry-case-studies-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.75rem;
        }

        .industry-case-card {
          background-color: #ffffff;
          border: 1.5px solid var(--border-light, #e2e8f0);
          border-radius: var(--radius-xl, 16px);
          padding: 1.85rem 1.75rem;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 20px rgba(0, 45, 120, 0.05);
          position: relative;
          transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;
        }

        .industry-case-card:hover {
          border-color: var(--brand-blue-600, #004593);
          box-shadow: 0 12px 32px rgba(0, 45, 120, 0.1);
          transform: translateY(-3px);
        }

        .industry-case-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 0.95rem;
        }

        .industry-case-sector-pill {
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-full, 9999px);
          background-color: rgba(0, 69, 147, 0.08);
          color: var(--brand-blue-600, #004593);
          font-size: 0.74rem;
          font-weight: 750;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          display: inline-block;
        }

        .industry-case-feat-badge {
          font-size: 0.73rem;
          font-weight: 700;
          color: var(--brand-navy-950, #000c22);
          background-color: #ffffff;
          padding: 0.2rem 0.6rem;
          border-radius: 6px;
          border: 1px solid var(--border-light, #e2e8f0);
        }

        .industry-case-title {
          font-size: 1.2rem;
          color: var(--brand-navy-950, #000c22);
          margin-bottom: 1rem;
          line-height: 1.38;
          font-weight: 800;
        }

        .industry-case-challenge-box {
          background-color: var(--bg-secondary, #f8fafc);
          border-radius: var(--radius-md, 8px);
          padding: 0.9rem 1.05rem;
          margin-bottom: 1rem;
          border: 1px solid var(--border-light, #e2e8f0);
        }

        .industry-case-label {
          font-size: 0.7rem;
          font-weight: 800;
          color: var(--brand-blue-600, #004593);
          text-transform: uppercase;
          letter-spacing: 0.03em;
          margin-bottom: 0.3rem;
        }

        .industry-case-body {
          font-size: 0.865rem;
          color: var(--text-secondary, #334155);
          margin: 0;
          line-height: 1.52;
        }

        .industry-case-solution-block {
          margin-bottom: 1.15rem;
        }

        .industry-case-solution-label {
          font-size: 0.7rem;
          font-weight: 800;
          color: var(--brand-navy-900, #001738);
          text-transform: uppercase;
          letter-spacing: 0.03em;
          margin-bottom: 0.35rem;
        }

        .industry-case-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-bottom: 1.35rem;
        }

        .industry-case-tag {
          padding: 0.22rem 0.6rem;
          border-radius: var(--radius-sm, 4px);
          background-color: var(--bg-secondary, #f8fafc);
          font-size: 0.74rem;
          font-weight: 600;
          color: var(--text-muted, #64748b);
          border: 1px solid var(--border-light, #e2e8f0);
        }

        .industry-case-result-box {
          padding: 0.95rem 1.15rem;
          border-radius: var(--radius-lg, 12px);
          background: linear-gradient(135deg, rgba(73, 164, 41, 0.08) 0%, rgba(0, 69, 147, 0.05) 100%);
          border: 1px solid rgba(73, 164, 41, 0.25);
          margin-bottom: 1.25rem;
          margin-top: auto;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .industry-case-result-label {
          font-size: 0.68rem;
          font-weight: 800;
          color: var(--brand-primary, #3E8F2A);
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .industry-case-result-text {
          font-size: 0.88rem;
          font-weight: 700;
          color: var(--brand-navy-950, #000c22);
          line-height: 1.35;
        }

        .industry-case-action {
          margin-top: 0.25rem;
        }

        .industry-case-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 0.75rem 0 0 0;
          border-top: 1px solid var(--border-light, #e2e8f0);
          color: var(--brand-blue-600, #004593);
          font-size: 0.875rem;
          font-weight: 700;
          text-decoration: none;
          background: transparent;
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .industry-case-btn:hover {
          color: var(--brand-primary, #3E8F2A);
        }

        @media (max-width: 1024px) {
          .industry-case-studies-grid {
            grid-template-columns: 1fr;
          }
        }

        .industries-directory-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.25rem;
        }

        .convergence-practices-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 1.25rem;
        }

        .convergence-card:hover {
          transform: translateY(-4px);
          border-color: rgba(0, 210, 212, 0.5) !important;
          box-shadow: 0 16px 35px rgba(0, 4, 16, 0.4);
        }

        .industry-dir-card:hover {
          transform: translateY(-3px);
          border-color: var(--brand-blue-600, #004593);
          box-shadow: 0 12px 28px rgba(0, 18, 56, 0.08);
        }

        .proof-cases-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        @media (max-width: 1280px) {
          .industries-directory-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }

        @media (max-width: 1100px) {
          .convergence-practices-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .global-metrics-strip {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .global-facility-cards-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }

        @media (max-width: 900px) {
          .global-delivery-grid {
            grid-template-columns: 1fr !important;
          }
          .industries-directory-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }

        @media (max-width: 680px) {
          .industries-directory-grid {
            grid-template-columns: 1fr !important;
          }
          .convergence-practices-grid {
            grid-template-columns: 1fr !important;
          }
          .global-metrics-strip {
            grid-template-columns: 1fr !important;
          }
          .global-facility-cards-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
