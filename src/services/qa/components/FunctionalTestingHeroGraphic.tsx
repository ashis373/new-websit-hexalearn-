import React from 'react';
import { FunctionalExploratoryTestingSvg } from './functional-testing/FunctionalExploratoryTestingSvg';

interface FunctionalTestingHeroGraphicProps {
  className?: string;
  style?: React.CSSProperties;
}

export const FunctionalTestingHeroGraphic: React.FC<FunctionalTestingHeroGraphicProps> = ({
  className = '',
  style
}) => {
  return (
    <div
      className={`functional-testing-hero-graphic ${className}`}
      style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        ...style
      }}
    >
      <FunctionalExploratoryTestingSvg />
    </div>
  );
};
