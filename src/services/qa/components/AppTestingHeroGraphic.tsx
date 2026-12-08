import React from 'react';
import { MobileWebApplicationTestingSvg } from './app-testing/MobileWebApplicationTestingSvg';

interface AppTestingHeroGraphicProps {
  className?: string;
  style?: React.CSSProperties;
}

export const AppTestingHeroGraphic: React.FC<AppTestingHeroGraphicProps> = ({
  className = '',
  style
}) => {
  return (
    <div
      className={`app-testing-hero-graphic ${className}`}
      style={{
        width: '100%',
        maxWidth: '820px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
        boxSizing: 'border-box',
        ...style
      }}
    >
      <MobileWebApplicationTestingSvg />
    </div>
  );
};

export default AppTestingHeroGraphic;
