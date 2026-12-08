import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
  height?: number;
}

export const HexaLearnLogo: React.FC<LogoProps> = ({
  variant = 'dark',
  className = '',
  height = 52
}) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const logoSrc = `${cleanBaseUrl}hexalearn-logo.png`;
  const srcSet = `
    ${cleanBaseUrl}images/logos/hexalearn-logo-250w.png 250w,
    ${cleanBaseUrl}images/logos/hexalearn-logo-350w.png 350w,
    ${cleanBaseUrl}images/logos/hexalearn-logo-450w.png 450w,
    ${cleanBaseUrl}images/logos/hexalearn-logo-550w.png 550w,
    ${cleanBaseUrl}images/logos/hexalearn-logo-650w.png 650w
  `.trim();

  return (
    <div className={`hexalearn-brand-logo-wrap ${className}`} style={{ display: 'inline-flex', alignItems: 'center' }}>
      {/* Official HexaLearn Brand Logo - Ultra High Resolution & Retina Ready */}
      <img
        src={logoSrc}
        srcSet={srcSet}
        sizes="(max-width: 640px) 160px, 200px"
        alt="HexaLearn - Partnering growth"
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
  );
};


