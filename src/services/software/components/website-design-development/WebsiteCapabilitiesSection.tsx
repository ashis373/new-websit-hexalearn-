import React from 'react';
import {
  Smartphone,
  Code2,
  Database,
  ShoppingCart,
  Network,
  Search,
  Accessibility,
  ShieldCheck,
  Gauge,
  Cpu
} from 'lucide-react';
import { useFactFormatter } from '../../../../services/businessFacts';

interface CapabilityPillar {
  title: string;
  tag: string;
  description: string;
  icon: React.FC<{ size?: number; color?: string }>;
  accent: string;
}

const CAPABILITIES: CapabilityPillar[] = [
  {
    title: 'Responsive design & design systems',
    tag: 'FLUID VIEWPORTS',
    description:
      'Breakpoint-tested component libraries engineered cleanly for mobile, tablet, laptop, and ultra-wide displays without layout shift.',
    icon: Smartphone,
    accent: '#00D2D4'
  },
  {
    title: 'Custom frontend & backend code',
    tag: 'BESPOKE STACK',
    description:
      'React, Next.js, TypeScript, PHP, Laravel, and Node.js architectures written for long-term maintainability and 100% client IP ownership.',
    icon: Code2,
    accent: '#67C84A'
  },
  {
    title: 'Enterprise CMS integration',
    tag: 'EDITORIAL CONTROL',
    description:
      'Role-governed publishing workflows on WordPress, Webflow, Drupal, Joomla, Strapi, and Contentful with reusable content blocks.',
    icon: Database,
    accent: '#38BDF8'
  },
  {
    title: 'Shopify & eCommerce platforms',
    tag: 'COMMERCE ENGINE',
    description:
      'Custom themes, catalog synchronization, payment gateway security, and conversion-focused cart and checkout architecture.',
    icon: ShoppingCart,
    accent: '#67C84A'
  },
  {
    title: 'REST/API & database engineering',
    tag: 'CONNECTED SYSTEMS',
    description:
      'Reliable CRM, ERP, analytics, and third-party webhook integrations backed by indexed MySQL and PostgreSQL schemas.',
    icon: Network,
    accent: '#00D2D4'
  },
  {
    title: 'Technical SEO architecture',
    tag: 'SEARCH READY',
    description:
      'Clean semantic markup, SSR/SSG rendering, structured schema, canonical governance, XML sitemaps, and clean URL routing.',
    icon: Search,
    accent: '#38BDF8'
  },
  {
    title: 'WCAG, ADA, and 508 compliance',
    tag: 'INCLUSIVE DESIGN',
    description:
      'Keyboard-navigable DOM hierarchy, ARIA landmarks, verified contrast ratios, and screen-reader validation across core user flows.',
    icon: Accessibility,
    accent: '#67C84A'
  },
  {
    title: 'Application security & governance',
    tag: 'ISO/IEC 27001:2022',
    description:
      'Hardened headers, SSL/TLS enforcement, input sanitization, dependency audits, and disciplined role access controls.',
    icon: ShieldCheck,
    accent: '#00D2D4'
  },
  {
    title: 'Performance & Core Web Vitals',
    tag: 'SPEED ENGINEERING',
    description:
      'Asset bundling, edge caching, image optimization, and code splitting verified through Google PageSpeed Insights, Lighthouse, and GTmetrix.',
    icon: Gauge,
    accent: '#38BDF8'
  }
];

export const WebsiteCapabilitiesSection: React.FC = () => {
  const formatFacts = useFactFormatter();
  return (
    <section
      id="section-capabilities"
      style={{
        backgroundColor: '#000c22',
        backgroundImage:
          'radial-gradient(ellipse 60% 50% at 85% 20%, rgba(0, 210, 212, 0.10), transparent 65%), radial-gradient(ellipse 50% 45% at 15% 85%, rgba(103, 200, 74, 0.08), transparent 65%)',
        color: '#ffffff',
        paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
        paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        position: 'relative'
      }}
    >
      <style>{`
        .wd-capabilities-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.35rem;
        }
        @media (max-width: 1024px) {
          .wd-capabilities-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
        @media (max-width: 640px) {
          .wd-capabilities-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <div style={{ maxWidth: 'var(--container-max, 1280px)', margin: '0 auto', padding: '0 1.5rem' }}>
        {/* Header */}
        <div style={{ maxWidth: '800px', marginBottom: 'clamp(2rem, 3.5vw, 3.25rem)' }}>
          <div
            className="badge-pill dark"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontWeight: 800,
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-full, 9999px)',
              backgroundColor: 'rgba(73, 164, 41, 0.14)',
              color: 'var(--brand-accent-vibrant, #67C84A)',
              border: '1px solid rgba(73, 164, 41, 0.35)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '0.85rem',
              textAlign: 'left'
            }}
          >
            <Cpu size={14} color="var(--brand-accent-vibrant, #67C84A)" style={{ flexShrink: 0 }} />
            <span>ENGINEERING CAPABILITIES</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              margin: '0 0 1rem 0',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            Built for accessibility, speed, security, and growth
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: 'var(--text-inverse-muted, #94a3b8)',
              lineHeight: 1.65,
              maxWidth: '800px',
              margin: 0,
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            Every HexaLearn website combines clean visual design with production software
            standards—covering integrations, search readiness, governance, and continuous uptime.
          </p>
        </div>

        {/* 3x3 Capabilities Grid */}
        <div className="wd-capabilities-grid">
          {CAPABILITIES.map((cap) => {
            const IconComp = cap.icon;
            return (
              <div
                key={cap.title}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.10)',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      flexShrink: 0,
                      borderRadius: '10px',
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <IconComp size={19} color={cap.accent} />
                  </div>
                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      color: cap.accent,
                      letterSpacing: '0.07em',
                      textTransform: 'uppercase'
                    }}
                  >
                    {formatFacts(cap.tag)}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: 'clamp(1.15rem, 1.6vw, 1.28rem)',
                    fontWeight: 700,
                    color: '#ffffff',
                    lineHeight: 1.3,
                    margin: 0,
                    fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                  }}
                >
                  {cap.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.9rem',
                    color: '#94a3b8',
                    lineHeight: 1.6,
                    margin: 0,
                    fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                  }}
                >
                  {cap.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
