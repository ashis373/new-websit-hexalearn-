import React from 'react';
import { PerformanceHighLoadTestingSvg } from './performance-testing/PerformanceHighLoadTestingSvg';

interface PerformanceTestingHeroGraphicProps {
  className?: string;
  style?: React.CSSProperties;
}

export const PerformanceTestingHeroGraphic: React.FC<PerformanceTestingHeroGraphicProps> = ({
  className = '',
  style
}) => {
  return (
    <div
      className={`performance-testing-hero-graphic ${className}`}
      style={{
        width: '100%',
        maxWidth: '820px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
        boxSizing: 'border-box',
        overflow: 'visible',
        ...style
      }}
    >
      <PerformanceHighLoadTestingSvg />
    </div>
  );
};

export default PerformanceTestingHeroGraphic;
