import React, { useState } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  Graticule,
  Marker
} from 'react-simple-maps';
import {
  MapPin,
  Clock,
  ExternalLink,
  Building2
} from 'lucide-react';

const WORLD_GEO_URL = 'https://unpkg.com/world-atlas@2.0.2/countries-110m.json';

interface ContactHubsMapProps {
  className?: string;
}

interface HubInfo {
  id: 'bhubaneswar' | 'noida';
  city: string;
  state: string;
  role: string;
  tag: string;
  coordinates: [number, number]; // [lon, lat]
  address: string;
  latLongText: string;
  mapUrl: string;
  badge: string;
  color: string;
  capabilities: string[];
}

const HUBS_DATA: HubInfo[] = [
  {
    id: 'bhubaneswar',
    city: 'Bhubaneswar, India',
    state: 'Odisha, India',
    role: 'Global Delivery & Production Center',
    tag: 'GLOBAL PRODUCTION CENTER',
    coordinates: [85.8245, 20.2961],
    address: 'Bhubaneswar, Odisha 751024, India',
    latLongText: '20.2961° N, 85.8245° E',
    mapUrl: 'https://maps.app.goo.gl/zVxKNm9Faw1LTyBX6',
    badge: '200+ Engineers & LXDs',
    color: '#004593',
    capabilities: []
  },
  {
    id: 'noida',
    city: 'Noida, India',
    state: 'Uttar Pradesh, India',
    role: 'Strategic Solutions & Innovation Center',
    tag: 'STRATEGIC INNOVATION CENTER',
    coordinates: [77.3910, 28.5355],
    address: 'Noida, India',
    latLongText: '28.5355° N, 77.3910° E',
    mapUrl: '',
    badge: 'Creative Media Suite',
    color: '#008fe5',
    capabilities: []
  }
];

export const ContactHubsMap: React.FC<ContactHubsMapProps> = ({ className = '' }) => {
  const [selectedHub, setSelectedHub] = useState<'bhubaneswar' | 'noida'>('bhubaneswar');

  const currentHub = HUBS_DATA.find((h) => h.id === selectedHub) || HUBS_DATA[0];

  return (
    <div
      className={`contact-hubs-map-card ${className}`}
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '14px',
        border: '1.5px solid var(--border-light, #e2e8f0)',
        overflow: 'hidden',
        boxShadow: '0 4px 18px rgba(0, 18, 56, 0.04)',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* ------------------------------------------------------------- */}
      {/* 01. TOP HEADER                                                 */}
      {/* ------------------------------------------------------------- */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.75rem 1rem',
          backgroundColor: 'var(--bg-secondary, #f8fafc)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)',
          flexWrap: 'wrap',
          gap: '0.5rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: 'var(--brand-primary, #3E8F2A)',
              boxShadow: '0 0 0 3px rgba(62, 143, 42, 0.2)'
            }}
          />
          <span
            style={{
              fontSize: '0.76rem',
              fontWeight: 800,
              color: 'var(--text-primary, #001738)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em'
            }}
          >
            HexaLearn Delivery Centers
          </span>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 02. HIGH-PRECISION GEOMETRIC MAP CANVAS                        */}
      {/* ------------------------------------------------------------- */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '210px',
          background: 'linear-gradient(180deg, #f0f8f4 0%, #e8f4ec 100%)',
          overflow: 'hidden',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        {/* Soft Radial Ambient Glow */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 50% 50%, rgba(62, 143, 42, 0.08) 0%, transparent 70%)',
            pointerEvents: 'none'
          }}
        />

          <ComposableMap
            projection="geoMercator"
            width={400}
            height={210}
            projectionConfig={{
              center: [81.5, 23.8],
              scale: 640
            }}
            style={{ width: '100%', height: '100%', outline: 'none' }}
          >
            <defs>
              <filter id="chmGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="blur" />
              </filter>
              <filter id="chmPinShadow" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="1.5" stdDeviation="2" floodColor="#00142A" floodOpacity="0.25" />
              </filter>
            </defs>

            <Graticule stroke="#B8D3B3" strokeWidth={0.5} opacity={0.6} step={[10, 10]} />

            <Geographies geography={WORLD_GEO_URL}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="#CEE5CA"
                    stroke="#9FBE99"
                    strokeWidth={0.5}
                    style={{
                      default: { fill: '#CEE5CA', stroke: '#9FBE99', strokeWidth: 0.5, outline: 'none' },
                      hover: { fill: '#bddfb8', stroke: '#8fb888', strokeWidth: 0.5, outline: 'none' },
                      pressed: { fill: '#CEE5CA', stroke: '#9FBE99', strokeWidth: 0.5, outline: 'none' }
                    } as any}
                  />
                ))
              }
            </Geographies>

            {/* Hub 1: Bhubaneswar HQ Marker */}
            <Marker
              coordinates={[85.8245, 20.2961]}
              onClick={() => setSelectedHub('bhubaneswar')}
              style={{ outline: 'none', cursor: 'pointer' }}
            >
              {/* Radar pulse ring */}
              <circle r={14} fill="none" stroke="#3E8F2A" strokeWidth={1} opacity={0.4} className="chm-pulse" />
              <circle r={8} fill="rgba(62, 143, 42, 0.25)" />
              <circle r={4.5} fill="#004593" stroke="#ffffff" strokeWidth={1.8} filter="url(#chmPinShadow)" />

              {/* Callout Label */}
              <g transform="translate(10, -9)" style={{ outline: 'none' }}>
                <rect x="0" y="0" width="108" height="18" rx="4" fill="#ffffff" stroke={selectedHub === 'bhubaneswar' ? '#004593' : '#d5e3ea'} strokeWidth={selectedHub === 'bhubaneswar' ? 1.5 : 1} filter="url(#chmPinShadow)" />
                <rect x="0" y="0" width="3" height="18" rx="1.5" fill="#004593" />
                <text x="7" y="12" fill="#004593" fontSize="7.5" fontWeight="850" fontFamily="Inter, sans-serif">BHUBANESWAR, INDIA</text>
              </g>
            </Marker>

            {/* Hub 2: Noida Studio Marker */}
            <Marker
              coordinates={[77.3910, 28.5355]}
              onClick={() => setSelectedHub('noida')}
              style={{ outline: 'none', cursor: 'pointer' }}
            >
              {/* Radar pulse ring */}
              <circle r={12} fill="none" stroke="#008fe5" strokeWidth={1} opacity={0.4} className="chm-pulse" />
              <circle r={7} fill="rgba(0, 143, 229, 0.25)" />
              <circle r={4.2} fill="#008fe5" stroke="#ffffff" strokeWidth={1.8} filter="url(#chmPinShadow)" />

              {/* Callout Label */}
              <g transform="translate(-108, -9)" style={{ outline: 'none' }}>
                <rect x="0" y="0" width="98" height="18" rx="4" fill="#ffffff" stroke={selectedHub === 'noida' ? '#008fe5' : '#d5e3ea'} strokeWidth={selectedHub === 'noida' ? 1.5 : 1} filter="url(#chmPinShadow)" />
                <rect x="95" y="0" width="3" height="18" rx="1.5" fill="#008fe5" />
                <text x="8" y="12" fill="#0284c7" fontSize="7.5" fontWeight="850" fontFamily="Inter, sans-serif">NOIDA, INDIA</text>
              </g>
            </Marker>
          </ComposableMap>

        {/* Live IST Telemetry Capsule */}
        <div
          style={{
            position: 'absolute',
            bottom: '8px',
            left: '10px',
            backgroundColor: 'rgba(255, 255, 255, 0.94)',
            backdropFilter: 'blur(6px)',
            border: '1px solid #d0e2db',
            borderRadius: '20px',
            padding: '0.22rem 0.55rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            fontSize: '0.68rem',
            color: '#1e293b',
            fontWeight: 700,
            boxShadow: '0 2px 6px rgba(0, 18, 56, 0.06)'
          }}
        >
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: '#16a34a',
              boxShadow: '0 0 6px #16a34a'
            }}
          />
          <Clock size={11} color="#0284c7" />
          <span>IST (UTC+5:30)</span>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 03. HUB SELECTION SWITCHER & DETAIL CARD                       */}
      {/* ------------------------------------------------------------- */}
      <div style={{ padding: '0.9rem 1rem 1rem' }}>
        {/* Hub Selector Strip */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '0.85rem' }}>
          {HUBS_DATA.map((hub) => {
            const isSelected = selectedHub === hub.id;
            return (
              <button
                key={hub.id}
                type="button"
                onClick={() => {
                  setSelectedHub(hub.id);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.5rem 0.65rem',
                  borderRadius: '8px',
                  backgroundColor: isSelected ? 'rgba(0, 69, 147, 0.06)' : '#f8fafc',
                  border: isSelected ? '1.5px solid var(--brand-blue-600, #004593)' : '1px solid var(--border-light, #e2e8f0)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.15s ease'
                }}
              >
                <div
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '6px',
                    backgroundColor: isSelected ? '#004593' : '#e2e8f0',
                    color: isSelected ? '#ffffff' : '#64748b',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Building2 size={13} />
                </div>
                <div style={{ overflow: 'hidden' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 800, color: isSelected ? '#004593' : '#1e293b', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                    {hub.city}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Hub Highlights */}
        <div
          style={{
            backgroundColor: '#f8fafc',
            borderRadius: '10px',
            border: '1px solid var(--border-light, #e2e8f0)',
            padding: '0.75rem 0.85rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem', flexWrap: 'wrap', gap: '0.35rem' }}>
            <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#001738' }}>
              {currentHub.role}
            </div>

            {selectedHub === 'bhubaneswar' && currentHub.mapUrl && (
              <a
                href={currentHub.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: 'var(--brand-blue-600, #004593)',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}
              >
                <span>Get Directions</span>
                <ExternalLink size={11} />
              </a>
            )}
          </div>

          <p style={{ fontSize: '0.74rem', color: '#475569', margin: 0, lineHeight: 1.45 }}>
            {currentHub.address}
          </p>
        </div>
      </div>

      <style>{`
        .contact-hubs-map-card svg,
        .contact-hubs-map-card svg *,
        .contact-hubs-map-card svg:focus,
        .contact-hubs-map-card svg *:focus,
        .contact-hubs-map-card svg *:focus-visible,
        .contact-hubs-map-card svg *:active,
        .rsm-svg,
        .rsm-svg *,
        .rsm-marker,
        .rsm-marker:focus,
        .rsm-marker:focus-visible,
        .rsm-marker:active,
        .rsm-geography,
        .rsm-geography:focus,
        .rsm-geography:focus-visible,
        .rsm-geography:active {
          outline: none !important;
          box-shadow: none !important;
          -webkit-tap-highlight-color: transparent !important;
        }

        .chm-pulse {
          animation: chmPing 2.4s cubic-bezier(0, 0, 0.2, 1) infinite;
          transform-origin: center;
        }

        @keyframes chmPing {
          0% {
            r: 4px;
            opacity: 0.8;
          }
          70%, 100% {
            r: 16px;
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .chm-pulse {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};
