import React from 'react';
import { UatIsoGovernanceSvg } from './uat-governance/UatIsoGovernanceSvg';

interface UatGovernanceHeroGraphicProps {
  className?: string;
  style?: React.CSSProperties;
}

export const UatGovernanceHeroGraphic: React.FC<UatGovernanceHeroGraphicProps> = ({
  className = '',
  style
}) => {
  return (
    <div
      className={`uat-governance-hero-graphic ${className}`}
      style={{
        width: '100%',
        maxWidth: '580px',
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
      <style>{`
        .uat-governance-hero-graphic {
          margin: 0 auto;
        }
        @media (min-width: 992px) {
          .uat-governance-hero-graphic {
            margin: 0 0 0 auto;
            transform: translateX(24px);
          }
        }
        @media (min-width: 1320px) {
          .uat-governance-hero-graphic {
            transform: translateX(46px);
          }
        }
      `}</style>
      <UatIsoGovernanceSvg />
    </div>
  );
};

export default UatGovernanceHeroGraphic;
