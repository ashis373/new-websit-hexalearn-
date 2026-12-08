import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
  height?: number;
}

export const HexaLearnLogo: React.FC<LogoProps> = ({
  variant = 'dark',
  className = '',
  height = 70
}) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const logoSrc = `${baseUrl.endsWith('/') ? baseUrl : baseUrl + '/'}hexalearn-logo.png`;

  return (
    <a href="#hero" className={`hexalearn-brand-link ${className}`} aria-label="HexaLearn Home">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
        {/* Official HexaLearn Brand Logo */}
        <img
          src={logoSrc}
          alt="HexaLearn - Partnering Growth"
          height={height}
          style={{
            height: `${height}px`,
            width: 'auto',
            maxWidth: '100%',
            display: 'block',
            filter: variant === 'light' ? 'brightness(0) invert(1)' : 'none',
            objectFit: 'contain'
          }}
          loading="eager"
          decoding="async"
        />
      </div>
    </a>
  );
};


