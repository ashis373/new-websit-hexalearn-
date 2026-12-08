import React from 'react';

export interface ThreeDAnimationHeroGraphicProps {
  imageSrc?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const ThreeDAnimationHeroGraphic: React.FC<ThreeDAnimationHeroGraphicProps> = ({
  imageSrc,
  className = '',
  style
}) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const defaultImage = `${cleanBaseUrl}images/multimedia/Industrial%20Innovation%20Infographic.png`;
  const resolvedSrc = imageSrc || defaultImage;

  return (
    <div
      className={`three-d-animation-graphic ${className}`}
      style={style}
      role="img"
      aria-label="HexaLearn 3D Product and Industrial Innovation Infographic"
    >
      <img
        src={resolvedSrc}
        alt="HexaLearn 3D Product and Industrial Innovation Infographic"
        loading="eager"
      />

      <style>{`
        .three-d-animation-graphic {
          --navy: #001238;
          --deep: #000c22;
          --green: #67C84A;
          --cyan: #00D2D4;
          position: relative;
          width: 100%;
          max-width: 640px;
          aspect-ratio: 1514 / 1039;
          overflow: hidden;
          border-radius: 20px;
          background: radial-gradient(circle at 50% 50%, rgba(0, 24, 60, 0.75) 0%, rgba(0, 12, 34, 0.95) 100%);
          border: 1.5px solid rgba(0, 210, 212, 0.35);
          box-shadow: 0 25px 65px rgba(0, 4, 16, 0.9), 0 0 40px rgba(0, 210, 212, 0.15);
          display: flex;
          align-items: center;
          justifyContent: center;
          padding: 0.75rem;
          box-sizing: border-box;
          backdrop-filter: blur(12px);
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .three-d-animation-graphic:hover {
          border-color: rgba(103, 200, 74, 0.6);
          box-shadow: 0 28px 70px rgba(0, 4, 16, 0.95), 0 0 45px rgba(103, 200, 74, 0.22);
          transform: translateY(-2px);
        }

        .three-d-animation-graphic img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: contain;
          border-radius: 12px;
          filter: drop-shadow(0 10px 25px rgba(0, 0, 0, 0.5));
        }

        @media (max-width: 600px) {
          .three-d-animation-graphic {
            border-radius: 16px;
            padding: 0.5rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .three-d-animation-graphic {
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ThreeDAnimationHeroGraphic;
