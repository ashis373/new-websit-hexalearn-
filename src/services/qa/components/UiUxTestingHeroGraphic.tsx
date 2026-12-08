import React from 'react';
import { UiUxTestingHeroSvg } from './ui-ux-testing/UiUxTestingHeroSvg';

interface UiUxTestingHeroGraphicProps {
  className?: string;
  style?: React.CSSProperties;
}

export const UiUxTestingHeroGraphic: React.FC<UiUxTestingHeroGraphicProps> = ({
  className = '',
  style
}) => {
  return (
    <div
      className={`ui-ux-testing-hero-graphic ${className}`}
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
      <UiUxTestingHeroSvg />
    </div>
  );
};

export default UiUxTestingHeroGraphic;
