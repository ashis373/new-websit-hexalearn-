import React from 'react';
import { AccessibilityWcagAuditingSvg } from './accessibility-testing/AccessibilityWcagAuditingSvg';

interface AccessibilityTestingHeroGraphicProps {
  className?: string;
  style?: React.CSSProperties;
}

export const AccessibilityTestingHeroGraphic: React.FC<AccessibilityTestingHeroGraphicProps> = ({
  className = '',
  style
}) => {
  return (
    <div
      className={`accessibility-testing-hero-graphic ${className}`}
      style={{
        width: '100%',
        maxWidth: '920px',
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
      <AccessibilityWcagAuditingSvg />
    </div>
  );
};

export default AccessibilityTestingHeroGraphic;
