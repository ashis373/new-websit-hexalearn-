import React, { useState, useEffect } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  Graticule,
  Marker
} from 'react-simple-maps';
import {
  RotateCcw
} from 'lucide-react';

const WORLD_GEO_URL = 'https://unpkg.com/world-atlas@2.0.2/countries-110m.json';

interface HexaLearnGlobalReachGraphicProps {
  className?: string;
  onSelectRegion?: (regionId: string) => void;
  selectedRegionId?: string;
}

interface DeliveryLocation {
  name: string;
  region: 'North America' | 'EMEA' | 'APAC';
  coordinates: [number, number];
  // Target position offset for label container [offsetX, offsetY] relative to point
  labelOffset: [number, number];
  color: string;
}

const INDIA_DELIVERY_HUB = {
  name: 'India',
  label: 'India Delivery Hub',
  coordinates: [78.9629, 20.5937] as [number, number],
  color: '#67C84A'
};

const GLOBAL_DELIVERY_LOCATIONS: DeliveryLocation[] = [
  // --- NORTH AMERICA (Country-Specific) ---
  { name: 'Canada', region: 'North America', coordinates: [-90, 48], labelOffset: [-24, -28], color: '#38bdf8' },
  { name: 'USA', region: 'North America', coordinates: [-97, 38], labelOffset: [-16, 16], color: '#00d2d4' },
  { name: 'Mexico', region: 'North America', coordinates: [-99.1332, 19.4326], labelOffset: [-16, 16], color: '#00d2d4' },

  // --- EMEA (Distributed around Western Europe, Mediterranean, Middle East, and Africa) ---
  { name: 'UK', region: 'EMEA', coordinates: [-1.1743, 52.3555], labelOffset: [-18, -28], color: '#67C84A' },
  { name: 'Netherlands', region: 'EMEA', coordinates: [5.2913, 52.1326], labelOffset: [24, -28], color: '#67C84A' },
  { name: 'Luxembourg', region: 'EMEA', coordinates: [6.1296, 49.8153], labelOffset: [-55, 0], color: '#67C84A' },
  { name: 'Italy', region: 'EMEA', coordinates: [12.5674, 41.8719], labelOffset: [16, 44], color: '#67C84A' },
  { name: 'UAE', region: 'EMEA', coordinates: [54.3773, 24.4539], labelOffset: [16, -10], color: '#ffcd26' },
  { name: 'Ghana', region: 'EMEA', coordinates: [-1.0232, 7.9465], labelOffset: [-16, 12], color: '#4ade80' },
  { name: 'South Africa', region: 'EMEA', coordinates: [25.7479, -28.4793], labelOffset: [16, 12], color: '#4ade80' },

  // --- APAC ---
  { name: 'Japan', region: 'APAC', coordinates: [139.6917, 35.6895], labelOffset: [16, -16], color: '#a78bfa' },
  { name: 'Philippines', region: 'APAC', coordinates: [121.774, 12.8797], labelOffset: [20, 14], color: '#a78bfa' },
  { name: 'Singapore', region: 'APAC', coordinates: [103.8198, 1.3521], labelOffset: [-14, 24], color: '#a78bfa' },
  { name: 'Australia', region: 'APAC', coordinates: [133.7751, -25.2744], labelOffset: [16, -8], color: '#a78bfa' },
  { name: 'New Zealand', region: 'APAC', coordinates: [174.886, -40.9006], labelOffset: [-16, 12], color: '#a78bfa' },
];

export const HexaLearnGlobalReachGraphic: React.FC<HexaLearnGlobalReachGraphicProps> = ({
  className = '',
  onSelectRegion,
  selectedRegionId
}) => {
  const [activeRegion, setActiveRegion] = useState<string>(selectedRegionId || 'all');
  const [hoveredLoc, setHoveredLoc] = useState<string | null>(null);
  const [animKey, setAnimKey] = useState<number>(0);

  useEffect(() => {
    if (selectedRegionId) {
      if (selectedRegionId === 'north-america') setActiveRegion('North America');
      else if (selectedRegionId === 'emea') setActiveRegion('EMEA');
      else if (selectedRegionId === 'apac') setActiveRegion('APAC');
      else if (selectedRegionId === 'india') setActiveRegion('India');
      else setActiveRegion(selectedRegionId);
    }
  }, [selectedRegionId]);

  const handleReplay = () => {
    setAnimKey((prev) => prev + 1);
  };

  return (
    <div
      key={`global-map-canvas-${animKey}`}
      className={`hexalearn-global-reach-graphic ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '980px',
        margin: '0 auto',
        borderRadius: '20px',
        background: 'radial-gradient(ellipse at 50% 50%, #00173d 0%, #000a1f 65%, #000412 100%)',
        border: '1px solid rgba(0, 210, 212, 0.3)',
        boxShadow:
          '0 25px 70px -15px rgba(0, 4, 18, 0.95), 0 0 45px rgba(0, 210, 212, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
        padding: '0.85rem 1rem 0.9rem',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
    >
      {/* Header Command Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.5rem',
          marginBottom: '0.65rem',
          position: 'relative',
          zIndex: 5
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.25rem 0.75rem',
            borderRadius: '20px',
            backgroundColor: 'rgba(103, 200, 74, 0.14)',
            border: '1px solid rgba(103, 200, 74, 0.35)',
            fontSize: '0.72rem',
            fontWeight: 800,
            color: '#67C84A',
            letterSpacing: '0.04em'
          }}
        >
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: '#67C84A',
              boxShadow: '0 0 8px #67C84A'
            }}
          />
          <span>LIVE GLOBAL DELIVERY NETWORK</span>
        </div>

        {/* Action Replay Button */}
        <button
          onClick={handleReplay}
          style={{
            background: 'rgba(255, 255, 255, 0.06)',
            border: '1px solid rgba(255, 255, 255, 0.18)',
            borderRadius: '6px',
            padding: '0.25rem 0.65rem',
            color: '#e2e8f0',
            fontSize: '0.7rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(0, 210, 212, 0.2)';
            e.currentTarget.style.borderColor = 'rgba(0, 210, 212, 0.5)';
            e.currentTarget.style.color = '#ffffff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.06)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.18)';
            e.currentTarget.style.color = '#e2e8f0';
          }}
          title="Replay Network Arcs"
        >
          <RotateCcw size={11} color="#00d2d4" />
          <span>Replay</span>
        </button>
      </div>

      {/* World Map Canvas */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '470px',
          borderRadius: '14px',
          overflow: 'hidden',
          backgroundColor: 'rgba(0, 7, 20, 0.82)',
          border: '1px solid rgba(0, 210, 212, 0.2)'
        }}
      >
        <ComposableMap
          projection="geoEqualEarth"
          width={1000}
          height={470}
          projectionConfig={{
            center: [10, 6],
            scale: 218
          }}
          style={{ width: '100%', height: '100%', display: 'block', outline: 'none' }}
        >
          <defs>
            <filter id="mapGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
            </filter>
          </defs>

          {/* World Continents & Projected Map Overlay */}
          <Geographies geography={WORLD_GEO_URL}>
            {({ geographies, projection }) => {
              const pIndia = projection ? projection(INDIA_DELIVERY_HUB.coordinates) : [560, 240];

              return (
                <>
                  {geographies.map((geo) => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill="rgba(1, 26, 62, 0.88)"
                      stroke="rgba(0, 210, 212, 0.3)"
                      strokeWidth={0.45}
                      style={{
                        default: {
                          fill: 'rgba(1, 26, 62, 0.88)',
                          stroke: 'rgba(0, 210, 212, 0.3)',
                          strokeWidth: 0.45,
                          outline: 'none',
                          transition: 'all 0.2s ease'
                        },
                        hover: {
                          fill: 'rgba(0, 44, 105, 0.95)',
                          stroke: '#00d2d4',
                          strokeWidth: 0.7,
                          outline: 'none'
                        },
                        pressed: {
                          fill: 'rgba(1, 26, 62, 0.88)',
                          stroke: 'rgba(0, 210, 212, 0.3)',
                          strokeWidth: 0.45,
                          outline: 'none'
                        }
                      } as any}
                    />
                  ))}

                  {/* ======================================================
                      DIRECT VISUAL CONNECTOR CURVES (INDIA → DESTINATIONS)
                      Gracefully curved supporting routes
                  ====================================================== */}
                  {projection && GLOBAL_DELIVERY_LOCATIONS.map((loc) => {
                    const pTarget = projection(loc.coordinates);
                    if (!pTarget || !pIndia) return null;

                    const [x1, y1] = pIndia;
                    const [x2, y2] = pTarget;

                    const mx = (x1 + x2) / 2;
                    const my = (y1 + y2) / 2;

                    let cpx = mx;
                    let cpy = my;

                    if (loc.region === 'North America') {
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
                        cpy = my - 80;
                      }
                    } else if (loc.region === 'EMEA') {
                      if (loc.name === 'UK' || loc.name === 'Netherlands' || loc.name === 'Luxembourg') {
                        cpx = mx + 10;
                        cpy = my - 50;
                      } else if (loc.name === 'Italy') {
                        cpx = mx + 8;
                        cpy = my - 38;
                      } else if (loc.name === 'UAE') {
                        cpx = mx + 5;
                        cpy = my - 20;
                      } else if (loc.name === 'Ghana') {
                        cpx = mx - 15;
                        cpy = my - 32;
                      } else if (loc.name === 'South Africa') {
                        cpx = mx - 35;
                        cpy = my + 10;
                      } else {
                        cpx = mx;
                        cpy = my - 32;
                      }
                    } else if (loc.region === 'APAC') {
                      if (loc.name === 'Japan') {
                        cpx = mx - 5;
                        cpy = my - 45;
                      } else if (loc.name === 'Philippines') {
                        cpx = mx - 8;
                        cpy = my - 20;
                      } else if (loc.name === 'Singapore') {
                        cpx = mx - 12;
                        cpy = my - 10;
                      } else if (loc.name === 'Australia') {
                        cpx = mx - 30;
                        cpy = my + 22;
                      } else if (loc.name === 'New Zealand') {
                        cpx = mx - 25;
                        cpy = my + 38;
                      } else {
                        cpx = mx;
                        cpy = my - 16;
                      }
                    }

                    const pathData = `M ${x1} ${y1} Q ${cpx} ${cpy} ${x2} ${y2}`;
                    const isHovered = hoveredLoc === loc.name;
                    const isFocal = activeRegion === loc.region || isHovered;

                    return (
                      <g key={`custom-route-${loc.name}`}>
                        {/* Ambient glow underlay */}
                        <path
                          d={pathData}
                          fill="none"
                          stroke={loc.color}
                          strokeWidth={isFocal ? 3.5 : 2.0}
                          opacity={isFocal ? 0.35 : 0.12}
                          filter="url(#mapGlow)"
                        />
                        {/* Sharp technical connector wire */}
                        <path
                          d={pathData}
                          fill="none"
                          stroke={loc.color}
                          strokeWidth={isFocal ? 1.5 : 0.95}
                          strokeDasharray={isFocal ? 'none' : '3 3'}
                          opacity={isFocal ? 0.95 : 0.6}
                        />
                      </g>
                    );
                  })}

                  {/* 19 Destination Markers, Clamped Leader Lines & Collision-Free Label Pills */}
                  {projection && GLOBAL_DELIVERY_LOCATIONS.map((loc) => {
                    const isHovered = hoveredLoc === loc.name;
                    const isFocal = activeRegion === loc.region || isHovered;

                    const regionIdMap: Record<string, string> = {
                      'North America': 'north-america',
                      'EMEA': 'emea',
                      'APAC': 'apac'
                    };

                    const pt = projection(loc.coordinates);
                    if (!pt) return null;
                    const [px, py] = pt;

                    const [dx, dy] = loc.labelOffset;
                    const textWidth = Math.round(loc.name.length * 8.2 + 20);
                    const pillHeight = 28;

                    // Compute raw absolute SVG coordinates of pill top-left
                    let rawAbsX = px + dx;
                    let rawAbsY = py + dy - pillHeight / 2;

                    // Dynamic Left/Right anchor handling
                    if (dx < 0) {
                      rawAbsX = px + dx - textWidth;
                    }

                    // Strict SVG Canvas Boundary Clamping (Canvas size: 1000 x 470, safe margins: 10px)
                    const minX = 10;
                    const maxX = 1000 - textWidth - 10;
                    const minY = 10;
                    const maxY = 470 - pillHeight - 10;

                    const clampedAbsX = Math.max(minX, Math.min(maxX, rawAbsX));
                    const clampedAbsY = Math.max(minY, Math.min(maxY, rawAbsY));

                    // Convert clamped absolute position back to local marker relative coordinates
                    const pillX = clampedAbsX - px;
                    const pillY = clampedAbsY - py;

                    // Target connection point on pill border closest to dot (0,0)
                    let targetX = 0;
                    let targetY = 0;
                    if (pillX > 0) {
                      targetX = pillX;
                      targetY = Math.max(pillY, Math.min(pillY + pillHeight, pillY + pillHeight / 2));
                    } else if (pillX + textWidth < 0) {
                      targetX = pillX + textWidth;
                      targetY = Math.max(pillY, Math.min(pillY + pillHeight, pillY + pillHeight / 2));
                    } else {
                      targetX = 0;
                      targetY = pillY > 0 ? pillY : (pillY + pillHeight);
                    }

                    return (
                      <Marker
                        key={`geo-marker-${loc.name}`}
                        coordinates={loc.coordinates}
                        onClick={() => {
                          if (onSelectRegion) onSelectRegion(regionIdMap[loc.region] || loc.region);
                        }}
                        onMouseEnter={() => setHoveredLoc(loc.name)}
                        onMouseLeave={() => setHoveredLoc(null)}
                        style={{ cursor: 'pointer', outline: 'none' }}
                      >
                        {/* Clean Technical Leader Line connecting dot to clamped label pill */}
                        <line
                          x1={0}
                          y1={0}
                          x2={targetX}
                          y2={targetY}
                          stroke={isFocal ? loc.color : 'rgba(255, 255, 255, 0.45)'}
                          strokeWidth={isFocal ? 1.8 : 1.2}
                          strokeDasharray="2 2"
                        />

                        {/* Crisp Destination Dot (Enhanced Size & Visibility) */}
                        <circle
                          r={isFocal ? 7 : 5.5}
                          fill={loc.color}
                          stroke="#ffffff"
                          strokeWidth={2}
                        />

                        {/* Rounded Rectangular Label Container */}
                        <rect
                          x={pillX}
                          y={pillY}
                          width={textWidth}
                          height={pillHeight}
                          rx={7}
                          fill="rgba(0, 10, 28, 0.96)"
                          stroke={isFocal ? loc.color : 'rgba(255, 255, 255, 0.4)'}
                          strokeWidth={isFocal ? 1.8 : 1.2}
                        />

                        {/* Location Name inside Pill Container (Enlarged, Bold & Crisp) */}
                        <text
                          x={pillX + textWidth / 2}
                          y={pillY + pillHeight / 2}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill="#ffffff"
                          fontSize={13.5}
                          fontWeight={800}
                          fontFamily="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
                          letterSpacing="0.02em"
                          style={{
                            pointerEvents: 'none',
                            textRendering: 'optimizeLegibility',
                            WebkitFontSmoothing: 'antialiased',
                            filter: 'none',
                            textShadow: 'none'
                          }}
                        >
                          {loc.name}
                        </text>
                      </Marker>
                    );
                  })}

                  {/* Central Delivery Engine Hub in India (Prominent & Highly Readable) */}
                  <Marker
                    coordinates={INDIA_DELIVERY_HUB.coordinates}
                    onClick={() => {
                      if (onSelectRegion) onSelectRegion('india');
                    }}
                    style={{ cursor: 'pointer', outline: 'none' }}
                  >
                    {/* Crisp Hub Marker Dot */}
                    <circle
                      r={11}
                      fill="none"
                      stroke="#67C84A"
                      strokeWidth={2}
                    />
                    <circle
                      r={6.5}
                      fill="#67C84A"
                      stroke="#ffffff"
                      strokeWidth={2}
                    />

                    {/* India Hub Prominent Label Container */}
                    <rect
                      x={-78}
                      y={18}
                      width={156}
                      height={34}
                      rx={8}
                      fill="rgba(0, 14, 38, 0.96)"
                      stroke="#67C84A"
                      strokeWidth={2}
                    />
                    <text
                      x={0}
                      y={35}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#67C84A"
                      fontSize={15}
                      fontWeight={900}
                      fontFamily="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
                      letterSpacing="0.03em"
                      style={{
                        pointerEvents: 'none',
                        textRendering: 'geometricPrecision',
                        WebkitFontSmoothing: 'antialiased'
                      }}
                    >
                      India Delivery Hub
                    </text>
                  </Marker>
                </>
              );
            }}
          </Geographies>
        </ComposableMap>
      </div>

      {/* Scoped CSS for Crisp High-Legibility Typography and Complete Outline Suppression on Click */}
      <style>{`
        .hexalearn-global-reach-graphic *:focus,
        .hexalearn-global-reach-graphic *:focus-visible,
        .hexalearn-global-reach-graphic *:active,
        .hexalearn-global-reach-graphic svg,
        .hexalearn-global-reach-graphic svg *:focus,
        .hexalearn-global-reach-graphic svg *:focus-visible,
        .hexalearn-global-reach-graphic svg *:active,
        .rsm-svg,
        .rsm-svg *:focus,
        .rsm-svg *:focus-visible,
        .rsm-svg *:active,
        .rsm-geographies,
        .rsm-geography,
        .rsm-geography:focus,
        .rsm-geography:focus-visible,
        .rsm-geography:active,
        .rsm-marker,
        .rsm-marker:focus,
        .rsm-marker:focus-visible,
        .rsm-marker:active {
          outline: none !important;
          box-shadow: none !important;
          -webkit-tap-highlight-color: transparent !important;
          user-select: none !important;
        }

        .hexalearn-global-reach-graphic text {
          text-rendering: optimizeLegibility !important;
          -webkit-font-smoothing: antialiased !important;
          -moz-osx-font-smoothing: grayscale !important;
          filter: none !important;
          text-shadow: none !important;
        }
      `}</style>
    </div>
  );
};

