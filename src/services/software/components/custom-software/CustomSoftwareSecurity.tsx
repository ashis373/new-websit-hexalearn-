import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useBusinessFact } from '../../../../services/businessFacts';

const renderSecurity3DIcon = (number: string) => {
  switch (number) {
    case '01':
      // 01 Security by Design: 3D Architectural Blueprint Shield & Cube
      return (
        <svg width="42" height="42" viewBox="0 0 48 48" fill="none" style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))' }}>
          <defs>
            <linearGradient id="sbd-grad1" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
            <linearGradient id="sbd-plate" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>
          {/* Isometric Blueprint Base */}
          <path d="M24 6 L40 14 L24 22 L8 14 Z" fill="url(#sbd-plate)" stroke="#475569" strokeWidth="1" />
          <path d="M8 14 L24 22 V36 L8 28 Z" fill="#0F172A" stroke="#334155" strokeWidth="1" />
          <path d="M40 14 L24 22 V36 L40 28 Z" fill="#1E293B" stroke="#334155" strokeWidth="1" />
          {/* Blueprint Drafting Lines */}
          <path d="M16 18 L32 26" stroke="#22C55E" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.8" />
          <path d="M24 10 V32" stroke="#22C55E" strokeWidth="1.2" opacity="0.7" />
          {/* Floating 3D Shield */}
          <path d="M24 11 C24 11 34 13 35 22 C35 30 24 36 24 36 C24 36 13 30 13 22 C14 13 24 11 24 11 Z"
                fill="url(#sbd-grad1)" fillOpacity="0.25" stroke="url(#sbd-grad1)" strokeWidth="2" strokeLinejoin="round" />
          {/* Central Architectural Pivot Core */}
          <rect x="20.5" y="19" width="7" height="7" rx="1.5" transform="rotate(45 24 22.5)" fill="url(#sbd-grad1)" />
          <circle cx="24" cy="22.5" r="1.5" fill="#FFFFFF" />
          <path d="M24 26 V32" stroke="#4ADE80" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case '02':
      // 02 Application Protection: 3D Shield with Code Tags < / >
      return (
        <svg width="42" height="42" viewBox="0 0 48 48" fill="none" style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))' }}>
          <defs>
            <linearGradient id="app-shield-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0B1329" />
            </linearGradient>
            <linearGradient id="app-accent" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="60%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>
          {/* 3D Shield Outer Shell */}
          <path d="M24 4 L40 10 C40 25 24 42 24 42 C24 42 8 25 8 10 L24 4 Z"
                fill="url(#app-shield-bg)" stroke="#334155" strokeWidth="1.5" />
          {/* Inner Protective Layer */}
          <path d="M24 8 L36 13 C36 24 24 37 24 37 C24 37 12 24 12 13 L24 8 Z"
                fill="#0A0F1D" stroke="url(#app-accent)" strokeWidth="1.8" />
          {/* 3D Code Brackets with Emerald Neon Glow */}
          <path d="M18 20 L14 23.5 L18 27" stroke="#4ADE80" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M30 20 L34 23.5 L30 27" stroke="#4ADE80" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 18 L22 29" stroke="#22C55E" strokeWidth="2.4" strokeLinecap="round" />
          {/* Top Armor Pip */}
          <circle cx="24" cy="13" r="2" fill="#4ADE80" />
        </svg>
      );
    case '03':
      // 03 Data Protection: 3D Encrypted Database Vault
      return (
        <svg width="42" height="42" viewBox="0 0 48 48" fill="none" style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))' }}>
          <defs>
            <linearGradient id="db-rim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="50%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
            <linearGradient id="db-glow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#16A34A" />
            </linearGradient>
          </defs>
          {/* Top Storage Cylinder */}
          <ellipse cx="24" cy="11" rx="16" ry="6" fill="#1E293B" stroke="#475569" strokeWidth="1.2" />
          <ellipse cx="24" cy="11" rx="11" ry="3.8" fill="#0A0F1D" stroke="#22C55E" strokeWidth="1" opacity="0.8" />
          {/* Cylinder Body Layers */}
          <path d="M8 11 V20 C8 23.5 15.2 26 24 26 C32.8 26 40 23.5 40 20 V11" fill="none" stroke="url(#db-rim)" strokeWidth="1.5" />
          <path d="M8 20 V29 C8 32.5 15.2 35 24 35 C32.8 35 40 32.5 40 29 V20" fill="none" stroke="url(#db-rim)" strokeWidth="1.5" />
          {/* Active Data Indicators */}
          <circle cx="13" cy="20" r="1.5" fill="#22C55E" />
          <circle cx="13" cy="29" r="1.5" fill="#22C55E" />
          {/* 3D Vault Lock Unit */}
          <rect x="20" y="24" width="16" height="13" rx="2.5" fill="#0A0F1D" stroke="url(#db-glow)" strokeWidth="1.8" />
          <path d="M23 24 V20 C23 17.2 25.2 15 28 15 C30.8 15 33 17.2 33 20 V24" stroke="url(#db-glow)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="28" cy="29.5" r="1.8" fill="#FFFFFF" />
          <path d="M28 31.3 V34" stroke="#4ADE80" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case '04':
    default:
      // 04 Continuous Governance: 3D Gyroscopic Audit Radar / Orbital Compliance Ring
      return (
        <svg width="42" height="42" viewBox="0 0 48 48" fill="none" style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))' }}>
          <defs>
            <linearGradient id="gov-ring1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="70%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            <linearGradient id="gov-core" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
          </defs>
          {/* 3D Outer Gyroscopic Ring */}
          <ellipse cx="24" cy="24" rx="19" ry="8" transform="rotate(-30 24 24)" stroke="#334155" strokeWidth="1.4" strokeDasharray="3 2" />
          {/* Intersecting 3D Orbital Ring */}
          <ellipse cx="24" cy="24" rx="19" ry="8" transform="rotate(35 24 24)" stroke="url(#gov-ring1)" strokeWidth="2" />
          {/* Orbiting Sensor Node */}
          <circle cx="39" cy="16" r="2.5" fill="#4ADE80" />
          {/* Central 3D Compliance Core */}
          <circle cx="24" cy="24" r="10" fill="url(#gov-core)" stroke="#334155" strokeWidth="1.5" />
          {/* Center 3D Checkmark Shield */}
          <path d="M20 23.5 L22.8 26.5 L28.5 20" stroke="#4ADE80" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Radar Scanner Ring */}
          <circle cx="24" cy="24" r="13" stroke="#22C55E" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="2 3" />
        </svg>
      );
  }
};

export const CustomSoftwareSecurity: React.FC = () => {
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const securityLayers = [
    {
      number: '01',
      title: 'Security by Design',
      description:
        'Security requirements are defined during architecture and development—not added after the product is built.',
      accent: '#16A34A',
      items: ['Threat Modeling', 'Secure Architecture', 'Code Review'],
    },
    {
      number: '02',
      title: 'Application Protection',
      description:
        'Continuous testing and secure coding practices protect applications against common vulnerabilities.',
      accent: '#16A34A',
      items: ['OWASP Practices', 'SAST/DAST', 'Dependency Scanning'],
    },
    {
      number: '03',
      title: 'Data Protection',
      description:
        'Sensitive business and customer data is protected through encryption, access controls, and isolation.',
      accent: '#16A34A',
      items: ['AES-256 Encryption', 'TLS Protection', 'Role-Based Access'],
    },
    {
      number: '04',
      title: 'Continuous Governance',
      description:
        'Monitoring, audit trails, and controlled deployments provide visibility throughout the software lifecycle.',
      accent: '#16A34A',
      items: ['Audit Logging', 'CI/CD Controls', 'Security Monitoring'],
    },
  ];

  return (
    <section
      id="section-security"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#ffffff',
        color: '#000000',
        padding: '76px 24px 82px',
        borderBottom: '1px solid #e8edf3',
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: 0.45,
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.035) 1px, transparent 1px)',
          backgroundSize: '46px 46px',
          maskImage:
            'linear-gradient(to bottom, black 0%, black 60%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, black 0%, black 60%, transparent 100%)',
        }}
      />

      {/* Decorative dark glow */}
      <div
        style={{
          position: 'absolute',
          width: '420px',
          height: '420px',
          borderRadius: '50%',
          right: '-180px',
          top: '-180px',
          background:
            'radial-gradient(circle, rgba(15, 23, 42, 0.03), transparent 68%)',
          pointerEvents: 'none',
        }}
      />

      {/* Decorative subtle green glow */}
      <div
        style={{
          position: 'absolute',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          left: '-160px',
          bottom: '-150px',
          background:
            'radial-gradient(circle, rgba(34, 197, 94, 0.05), transparent 68%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
        }}
      >
        {/* =====================================================
            HEADER
        ===================================================== */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '0.9fr 1.1fr',
            gap: '70px',
            alignItems: 'end',
            marginBottom: '52px',
          }}
          className="security-header"
        >
          {/* Left */}
          <div>
            <div className="badge-pill" style={{ marginBottom: '15px' }}>
              <ShieldCheck size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>ENTERPRISE SECURITY</span>
            </div>

            <h2
              style={{
                margin: 0,
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                lineHeight: 1.18,
                letterSpacing: '-0.025em',
                fontWeight: 800,
                color: 'var(--brand-navy-950, #000c22)',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)',
                maxWidth: '560px',
              }}
            >
              Security engineered
              <br />
              <span
                style={{
                  background:
                    'linear-gradient(135deg, var(--brand-navy-950, #000c22) 30%, var(--brand-primary, #3E8F2A) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                into every layer.
              </span>
            </h2>
          </div>

          {/* Right */}
          <div>
            <p
              style={{
                margin: 0,
                maxWidth: '580px',
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)',
                lineHeight: 1.65,
                fontWeight: 400,
                color: 'var(--text-secondary, #334155)',
              }}
            >
              We build security into the complete software lifecycle—from
              architecture and application code to data, infrastructure, and
              deployment. This creates a stronger foundation without slowing
              product delivery.
            </p>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '8px',
                marginTop: '18px',
              }}
            >
              {[iso27001Fact.display || 'ISO/IEC 27001:2022', 'OWASP Top 10', 'AES-256', 'Zero Trust'].map(
                (item) => (
                  <span
                    key={item}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '6px 12px',
                      borderRadius: '999px',
                      border: '1px solid #E2E8F0',
                      background: '#F8FAFC',
                      color: '#0F172A',
                      fontSize: '12px',
                      fontWeight: 800,
                      letterSpacing: '0.03em',
                    }}
                  >
                    <span
                      style={{
                        width: '5px',
                        height: '5px',
                        borderRadius: '50%',
                        flexShrink: 0,
                        background: '#22C55E',
                      }}
                    />
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>

        {/* =====================================================
            SECURITY FLOW
        ===================================================== */}
        <div
          style={{
            position: 'relative',
            borderTop: '1px solid #E2E8F0',
            borderBottom: '1px solid #E2E8F0',
            padding: '28px 0 30px',
          }}
        >
          {/* Connecting line */}
          <div
            className="security-connection"
            style={{
              position: 'absolute',
              left: '8%',
              right: '8%',
              top: '66px',
              height: '1px',
              background:
                'linear-gradient(90deg, transparent, #E2E8F0 15%, #22C55E 50%, #E2E8F0 85%, transparent)',
              opacity: 0.65,
            }}
          />

          {/* Animated line */}
          <div
            className="security-flow-line"
            style={{
              position: 'absolute',
              left: '8%',
              top: '65px',
              width: '14%',
              height: '3px',
              background:
                'linear-gradient(90deg, transparent, #22C55E, transparent)',
              animation: 'securityFlow 3.5s linear infinite',
              opacity: 0.8,
            }}
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              position: 'relative',
              zIndex: 2,
            }}
            className="security-grid"
          >
            {securityLayers.map((layer, index) => (
              <div
                key={layer.number}
                className="security-layer"
                style={{
                  position: 'relative',
                  padding: '0 25px',
                  borderRight:
                    index !== securityLayers.length - 1
                      ? '1px solid #E3EAF0'
                      : 'none',
                }}
              >
                {/* 3D Animated Icon Vessel Pod */}
                <div
                  className="security-3d-node-wrapper"
                  style={{
                    position: 'relative',
                    width: '76px',
                    height: '76px',
                    margin: '0 auto 24px',
                    perspective: '800px',
                  }}
                >
                  <div
                    className={`security-3d-pod security-3d-pod-${index}`}
                    style={{
                      width: '76px',
                      height: '76px',
                      borderRadius: '22px',
                      background:
                        'radial-gradient(circle at 35% 25%, #1E293B 0%, #0A0F1D 60%, #020617 100%)',
                      border: '1.5px solid rgba(255,255,255,0.12)',
                      boxShadow:
                        '0 12px 28px -4px rgba(0,0,0,0.35), 0 0 0 1.5px rgba(34,197,94,0.3), 0 0 18px rgba(34,197,94,0.12), inset 0 2px 4px rgba(255,255,255,0.2), inset 0 -3px 6px rgba(0,0,0,0.8)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    }}
                  >
                    {/* 3D Glass Light Sheen */}
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '46%',
                        background:
                          'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.01) 100%)',
                        borderTopLeftRadius: '20px',
                        borderTopRightRadius: '20px',
                        pointerEvents: 'none',
                      }}
                    />

                    {/* Ambient emerald radial glow behind icon */}
                    <div
                      style={{
                        position: 'absolute',
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        background:
                          'radial-gradient(circle, rgba(34,197,94,0.28) 0%, transparent 70%)',
                        pointerEvents: 'none',
                      }}
                    />

                    {/* The Content-wise 3D Icon */}
                    <div
                      style={{
                        position: 'relative',
                        zIndex: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {renderSecurity3DIcon(layer.number)}
                    </div>
                  </div>

                  {/* 3D Floating Stage Pill Badge */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '-7px',
                      right: '-6px',
                      background:
                        'linear-gradient(135deg, #0A0F1D 0%, #000000 100%)',
                      border: '1px solid #22C55E',
                      boxShadow:
                        '0 4px 10px rgba(0,0,0,0.4), 0 0 10px rgba(34,197,94,0.3)',
                      borderRadius: '999px',
                      padding: '2px 7px',
                      fontSize: '10.5px',
                      fontWeight: 900,
                      color: '#4ADE80',
                      letterSpacing: '0.04em',
                      zIndex: 5,
                    }}
                  >
                    {layer.number}
                  </div>

                  {/* Connection dot */}
                  {index < securityLayers.length - 1 && (
                    <span
                      className="security-dot"
                      style={{
                        position: 'absolute',
                        right: '-30px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        background: '#22C55E',
                        boxShadow: '0 0 0 4px rgba(34,197,94,0.18)',
                        zIndex: 1,
                      }}
                    />
                  )}
                </div>

                <div style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      fontSize: '16px',
                      lineHeight: 1.25,
                      fontWeight: 850,
                      color: '#000000',
                      marginBottom: '7px',
                    }}
                  >
                    {layer.title}
                  </div>

                  <p
                    style={{
                      margin: '0 auto',
                      maxWidth: '240px',
                      fontSize: '13px',
                      lineHeight: 1.65,
                      color: '#64748B',
                    }}
                  >
                    {layer.description}
                  </p>

                  {/* Feature list */}
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                      marginTop: '17px',
                      alignItems: 'center',
                    }}
                  >
                    {layer.items.map((item) => (
                      <div
                        key={item}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '12px',
                          fontWeight: 750,
                          color: '#334155',
                        }}
                      >
                        <span
                          style={{
                            width: '5px',
                            height: '5px',
                            borderRadius: '50%',
                            background: '#22C55E',
                            flexShrink: 0,
                          }}
                        />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* =====================================================
            SECURITY SIGNAL BAR
        ===================================================== */}
        <div
          style={{
            marginTop: '30px',
            display: 'grid',
            gridTemplateColumns: '1.4fr repeat(3, 1fr)',
            alignItems: 'center',
            border: '1px solid #E2E8F0',
            borderRadius: '12px',
            overflow: 'hidden',
            background: '#FBFCFD',
          }}
          className="security-stats"
        >
          <div
            style={{
              padding: '18px 22px',
              borderRight: '1px solid #E2E8F0',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '9px',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                        flexShrink: 0,
                  background: '#22C55E',
                  boxShadow: '0 0 0 5px rgba(34,197,94,0.12)',
                }}
              />

              <span
                style={{
                  fontSize: '13px',
                  fontWeight: 800,
                  color: '#000000',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                }}
              >
                Continuous Security
              </span>
            </div>

            <div
              style={{
                marginTop: '5px',
                fontSize: '12px',
                color: '#718096',
              }}
            >
              Protect → Monitor → Detect → Respond
            </div>
          </div>

          <SecurityStat value="24/7" label="Monitoring" accent="#000000" />
          <SecurityStat value="AES-256" label="Data Encryption" accent="#000000" />
          <SecurityStat value="Zero Trust" label="Access Control" accent="#000000" />
        </div>

        {/* =====================================================
            BOTTOM STATEMENT
        ===================================================== */}
        <div
          style={{
            marginTop: '28px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '25px',
          }}
          className="security-bottom"
        >
          <div>
            <div
              style={{
                fontSize: '13px',
                fontWeight: 800,
                letterSpacing: '0.14em',
                color: '#000000',
                textTransform: 'uppercase',
                marginBottom: '5px',
                fontFamily: 'system-ui, -apple-system, sans-serif',
              }}
            >
              Built for enterprise confidence
            </div>

            <div
              style={{
                fontSize: '20px',
                fontWeight: 850,
                color: '#000000',
                letterSpacing: '-0.025em',
              }}
            >
              Secure foundations. Safer software.{' '}
              <span style={{ color: '#16A34A' }}>Built to scale.</span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '9px',
              whiteSpace: 'nowrap',
              fontSize: '13px',
              fontWeight: 800,
              letterSpacing: '0.1em',
              color: '#000000',
              textTransform: 'uppercase',
              fontFamily: 'system-ui, -apple-system, sans-serif',
            }}
          >
            <span
              style={{
                width: '25px',
                height: '1px',
                background: '#22C55E',
              }}
            />
            SECURITY BY DESIGN
          </div>
        </div>
      </div>

      {/* =====================================================
          RESPONSIVE + ANIMATION
      ===================================================== */}
      <style>
        {`
          @keyframes securityFlow {
            0% {
              transform: translateX(-100%);
              opacity: 0;
            }

            15% {
              opacity: 1;
            }

            85% {
              opacity: 1;
            }

            100% {
              transform: translateX(700%);
              opacity: 0;
            }
          }

          @keyframes float3D {
            0%, 100% {
              transform: translateY(0px) rotateX(0deg) rotateY(0deg);
              box-shadow: 0 12px 28px -4px rgba(0,0,0,0.35), 0 0 0 1.5px rgba(34,197,94,0.3), 0 0 18px rgba(34,197,94,0.12), inset 0 2px 4px rgba(255,255,255,0.2), inset 0 -3px 6px rgba(0,0,0,0.8);
            }
            50% {
              transform: translateY(-6px) rotateX(4deg) rotateY(-3deg);
              box-shadow: 0 18px 32px -4px rgba(0,0,0,0.45), 0 0 0 1.5px rgba(74,222,128,0.55), 0 0 24px rgba(34,197,94,0.25), inset 0 2px 4px rgba(255,255,255,0.25), inset 0 -3px 6px rgba(0,0,0,0.8);
            }
          }

          .security-3d-pod-0 {
            animation: float3D 4.4s ease-in-out infinite 0s;
          }
          .security-3d-pod-1 {
            animation: float3D 4.4s ease-in-out infinite 0.7s;
          }
          .security-3d-pod-2 {
            animation: float3D 4.4s ease-in-out infinite 1.4s;
          }
          .security-3d-pod-3 {
            animation: float3D 4.4s ease-in-out infinite 2.1s;
          }

          .security-layer {
            transition:
              transform 0.35s ease,
              background 0.35s ease;
          }

          .security-layer:hover {
            transform: translateY(-6px);
          }

          .security-layer:hover .security-3d-pod {
            transform: translateY(-10px) rotateX(8deg) rotateY(-6deg) scale(1.08) !important;
            box-shadow: 0 22px 40px -6px rgba(0,0,0,0.55), 0 0 0 2px #22C55E, 0 0 32px rgba(34,197,94,0.45), inset 0 2px 4px rgba(255,255,255,0.3), inset 0 -3px 6px rgba(0,0,0,0.8) !important;
            border-color: rgba(74,222,128,0.5) !important;
          }

          @media (max-width: 950px) {
            .security-header {
              grid-template-columns: 1fr !important;
              gap: 30px !important;
            }

            .security-grid {
              grid-template-columns: repeat(2, 1fr) !important;
              row-gap: 40px;
            }

            .security-layer {
              border-right: none !important;
            }

            .security-layer:nth-child(odd) {
              border-right: 1px solid #E3EAF0 !important;
            }

            .security-connection,
            .security-flow-line,
            .security-dot {
              display: none !important;
            }

            .security-stats {
              grid-template-columns: repeat(3, 1fr) !important;
            }

            .security-stats > div:first-child {
              grid-column: 1 / -1;
              border-right: none !important;
              border-bottom: 1px solid #E2E8F0;
            }
          }

          @media (max-width: 650px) {
            .security-grid {
              grid-template-columns: 1fr !important;
              row-gap: 35px;
            }

            .security-layer {
              border-right: none !important;
              padding: 0 10px !important;
            }

            .security-stats {
              grid-template-columns: 1fr !important;
            }

            .security-stats > div {
              border-right: none !important;
              border-bottom: 1px solid #E2E8F0;
            }

            .security-stats > div:last-child {
              border-bottom: none;
            }

            .security-bottom {
              flex-direction: column !important;
              align-items: flex-start !important;
            }
          }

          @media (max-width: 480px) {
            #section-security {
              padding-left: 18px !important;
              padding-right: 18px !important;
            }
          }
        `}
      </style>
    </section>
  );
};

/* =========================================================
   SECURITY STAT
========================================================= */

const SecurityStat: React.FC<{
  value: string;
  label: string;
  accent: string;
}> = ({ value, label, accent }) => {
  return (
    <div
      style={{
        padding: '18px 16px',
        textAlign: 'center',
        borderRight: '1px solid #E2E8F0',
      }}
    >
      <div
        style={{
          fontSize: '16px',
          lineHeight: 1,
          fontWeight: 900,
          color: accent,
          letterSpacing: '-0.02em',
        }}
      >
        {value}
      </div>

      <div
        style={{
          marginTop: '6px',
          fontSize: '11px',
          fontWeight: 800,
          color: '#718096',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
        }}
      >
        {label}
      </div>
    </div>
  );
};