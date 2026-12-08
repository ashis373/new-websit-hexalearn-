import React from 'react';
import { AiModelRagTestingSvg } from './ai-testing/AiModelRagTestingSvg';

interface AiTestingHeroGraphicProps {
  className?: string;
  style?: React.CSSProperties;
}

export const AiTestingHeroGraphic: React.FC<AiTestingHeroGraphicProps> = ({
  className = '',
  style
}) => {
  return (
    <div
      className={`ai-testing-hero-graphic ${className}`}
      style={{
        width: '100%',
        maxWidth: '840px',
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
      <AiModelRagTestingSvg />
    </div>
  );
};

export default AiTestingHeroGraphic;
