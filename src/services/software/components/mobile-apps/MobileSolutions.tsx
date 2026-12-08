import React from 'react';
import { Smartphone, Layers, ShieldCheck, BellRing } from 'lucide-react';

export const MobileSolutions: React.FC = () => {
  const solutions = [
    {
      title: 'Customer and employee applications',
      description: 'Engineer high-engagement mobile applications for enterprise employees on the move, field workforce teams, customer loyalty programs, and digital service portals.',
      deliverables: [
        'Employee field operations & inspection tools',
        'Customer service, booking, and loyalty apps',
        'WCAG, ADA, and 508 compliance mobile interfaces',
        'Real-time chat & helpdesk ticket synchronization'
      ],
      iconBg: '#eff6ff',
      iconColor: '#0284c7',
      iconBorder: '#bfdbfe',
      icon: Smartphone
    },
    {
      title: 'Cross-platform and native development',
      description: 'Leverage React Native and Flutter for single-codebase efficiency across iOS and Android without sacrificing 60 FPS animations, native gestures, or platform UX conventions.',
      deliverables: [
        'React Native & Flutter high-performance apps',
        'Native Swift/Kotlin modules when hardware requires',
        'Shared business logic across web and mobile',
        'Tablet-optimized adaptive layouts (iPad/Android)'
      ],
      iconBg: '#f0fdf4',
      iconColor: '#3E8F2A',
      iconBorder: '#bbf7d0',
      icon: Layers
    },
    {
      title: 'Authentication and user profiles',
      description: 'Implement seamless biometric authentication (Apple Face ID, Touch ID, Android Biometrics), corporate enterprise SSO, and secure offline-first credential vaults.',
      deliverables: [
        'Face ID & fingerprint biometric login',
        'Enterprise SSO (Okta, Azure AD, and Google) via OAuth2',
        'Secure keychain & encrypted local profile caching',
        'Multi-Factor Authentication (MFA) SMS/OTP gates'
      ],
      iconBg: '#fef3c7',
      iconColor: '#d97706',
      iconBorder: '#fde68a',
      icon: ShieldCheck
    },
    {
      title: 'Notifications, media, and device features',
      description: 'Harness native hardware capabilities: rich push notifications with deep linking, background GPS location services, camera capture with OCR, and Bluetooth IoT pairing.',
      deliverables: [
        'Targeted push notifications via Apple APNs & Google FCM',
        'Camera barcode/QR code scanning & media capture',
        'Background geofencing & location tracking',
        'Offline video caching & background download managers'
      ],
      iconBg: '#eff6ff',
      iconColor: '#0284c7',
      iconBorder: '#bfdbfe',
      icon: BellRing
    }
  ];

  return (
    <section
      id="section-capabilities"
      style={{
        backgroundColor: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative'
      }}
    >
      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          boxSizing: 'border-box'
        }}
      >
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 3.5vw, 3.25rem)' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Layers size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>MOBILE SOLUTIONS</span>
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.18,
              color: '#001738',
              letterSpacing: '-0.02em',
              marginBottom: '1rem',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            From concept to connected app
          </h2>
          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: '#475569',
              maxWidth: '800px',
              margin: '0 auto',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            HexaLearn builds mobile applications that bridge digital customer touchpoints and enterprise operations with fluid UI, robust security, and reliable performance.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
            gap: '1.75rem'
          }}
        >
          {solutions.map((sol, idx) => {
            const Icon = sol.icon;
            return (
              <div
                key={idx}
                style={{
                  borderRadius: '20px',
                  border: '1px solid #e2e8f0',
                  backgroundColor: '#ffffff',
                  padding: '2.25rem 2rem',
                  boxShadow: '0 4px 20px rgba(0, 23, 56, 0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease'
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1.5rem'
                    }}
                  >
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '12px',
                        backgroundColor: sol.iconBg,
                        color: sol.iconColor,
                        border: `1px solid ${sol.iconBorder}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Icon size={24} strokeWidth={2.2} />
                    </div>
                    <span
                      style={{
                        fontSize: '0.82rem',
                        fontWeight: 800,
                        color: '#94a3b8',
                        fontFamily: 'var(--font-sans, "Inter", sans-serif)',
                        letterSpacing: '0.05em'
                      }}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
                      fontWeight: 700,
                      color: '#001738',
                      marginBottom: '0.85rem',
                      lineHeight: 1.3,
                      minHeight: '3.4rem',
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                    }}
                  >
                    {sol.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.95rem',
                      color: '#475569',
                      lineHeight: 1.65,
                      marginBottom: '1.75rem',
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                    }}
                  >
                    {sol.description}
                  </p>
                </div>

                <div>
                  <div
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#94a3b8',
                      marginBottom: '0.85rem',
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                    }}
                  >
                    CORE DELIVERABLES:
                  </div>
                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.65rem'
                    }}
                  >
                    {sol.deliverables.map((deliv, dIdx) => (
                      <li
                        key={dIdx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.65rem',
                          fontSize: '0.9rem',
                          color: '#334155',
                          lineHeight: 1.5,
                          fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                        }}
                      >
                        <span style={{ color: '#3E8F2A', fontWeight: 800, flexShrink: 0 }}>✓</span>
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
