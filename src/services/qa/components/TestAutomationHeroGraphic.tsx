import React from 'react';
import { AutomatedRegressionTestingSvg } from './test-automation/AutomatedRegressionTestingSvg';

interface TestAutomationHeroGraphicProps {
  className?: string;
  style?: React.CSSProperties;
}

export const TestAutomationHeroGraphic: React.FC<TestAutomationHeroGraphicProps> = ({
  className = '',
  style
}) => {
  return (
    <div
      className={`test-automation-hero-graphic ${className}`}
      style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        ...style
      }}
    >
      <AutomatedRegressionTestingSvg />
    </div>
  );
};
