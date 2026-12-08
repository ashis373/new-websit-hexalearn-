import React from 'react';
import { Home, ArrowRight, Compass, HelpCircle } from 'lucide-react';
import { useRouteSEO } from '../../services/seo';

interface NotFoundPageProps {
  onNavigate: (route: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  useRouteSEO('/404');

  return (
    <div
      style={{
        minHeight: '75vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(4rem, 8vw, 6rem) 1.5rem',
        background: 'linear-gradient(180deg, #070e1b 0%, #0b1528 50%, #050a14 100%)',
        color: '#f8fafc',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        textAlign: 'center'
      }}
    >
      <div
        style={{
          maxWidth: '680px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem'
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.375rem 1rem',
            borderRadius: '9999px',
            backgroundColor: 'rgba(239, 68, 68, 0.12)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            color: '#f87171',
            fontSize: '0.8125rem',
            fontWeight: 700,
            letterSpacing: '0.05em',
            textTransform: 'uppercase'
          }}
        >
          <HelpCircle size={15} />
          PAGE NOT FOUND &bull; 404
        </div>

        <h1
          style={{
            fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: '-0.025em',
            margin: 0,
            background: 'linear-gradient(135deg, #ffffff 40%, #94a3b8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          Page not found
        </h1>

        <p
          style={{
            fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
            lineHeight: 1.65,
            color: '#94a3b8',
            margin: 0,
            maxWidth: '580px'
          }}
        >
          The page you are looking for doesn't exist, has been moved, or the link may be outdated. Return to the HexaLearn homepage or explore our enterprise solutions.
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            justifyContent: 'center',
            marginTop: '1rem'
          }}
        >
          <button
            onClick={() => onNavigate('/')}
            className="btn btn-primary"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.85rem 1.75rem',
              borderRadius: '9999px',
              backgroundColor: '#2563eb',
              color: '#ffffff',
              border: 'none',
              fontWeight: 700,
              fontSize: '15.2px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              boxShadow: '0 4px 14px rgba(37, 99, 235, 0.35)'
            }}
          >
            <Home size={18} />
            Return to homepage
          </button>

          <button
            onClick={() => onNavigate('/our-expertise')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.85rem 1.75rem',
              borderRadius: '9999px',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              color: '#e2e8f0',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              fontWeight: 700,
              fontSize: '15.2px',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            <Compass size={18} />
            Explore capabilities
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
