import React from 'react';

interface CompanyLogoProps {
  name: string;
  logoFile?: string;
  className?: string;
  monochrome?: boolean;
  isDark?: boolean;
}

/**
 * Helper to safely resolve asset URLs with Vite base path (e.g. /dev/website-transformation/)
 */
const getLogoUrl = (file: string) => {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  return `${cleanBase}images/logos/${encodeURIComponent(file)}`;
};

/**
 * CompanyLogo
 * Renders verified high-res enterprise logos from /images/logos/ with responsive auto-contain,
 * optical height normalization, and vibrant full-color brand SVG fallbacks.
 */
export const CompanyLogo: React.FC<CompanyLogoProps> = ({ name, logoFile, className = '', isDark = false }) => {
  const [hasError, setHasError] = React.useState(false);

  if (logoFile && !hasError) {
    const isRasterImage = logoFile.endsWith('.jpg') || logoFile.endsWith('.jfif') || logoFile.endsWith('.jpeg');
    const logoSrc = getLogoUrl(logoFile);

    // In dark mode, JPG/non-transparent logos get a clean frosted pill badge so their brand background doesn't create a dark square artifact
    if (isDark && isRasterImage) {
      return (
        <div style={{
          backgroundColor: '#ffffff',
          padding: '8px 18px',
          borderRadius: '10px',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)'
        }}>
          <img
            src={logoSrc}
            alt={`${name} logo`}
            className={className}
            onError={() => setHasError(true)}
            style={{
              maxHeight: '52px',
              maxWidth: '175px',
              width: 'auto',
              height: 'auto',
              objectFit: 'contain'
            }}
          />
        </div>
      );
    }

    return (
      <img
        src={logoSrc}
        alt={`${name} logo`}
        className={className}
        onError={() => setHasError(true)}
        style={{
          maxHeight: '62px',
          maxWidth: '190px',
          width: 'auto',
          height: 'auto',
          objectFit: 'contain',
          filter: isDark 
            ? 'brightness(0) invert(1) drop-shadow(0 2px 8px rgba(255,255,255,0.15))' 
            : 'none',
          transition: 'all 0.25s ease'
        }}
      />
    );
  }

  // Authentic Colorful SVG Fallbacks
  switch (name) {
    case 'AWS':
      return (
        <svg viewBox="0 0 120 44" height="52" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="AWS logo">
          <text x="18" y="26" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="30" fill={isDark ? '#ffffff' : '#232F3E'} letterSpacing="0.05em">aws</text>
          <path d="M 12 34 Q 54 47 100 32" stroke="#FF9900" strokeWidth="3.8" strokeLinecap="round" fill="none" />
          <polygon points="98,28 106,33 100,39" fill="#FF9900" />
        </svg>
      );

    case 'Amazon':
      return (
        <svg viewBox="0 0 145 44" height="50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Amazon logo">
          <text x="4" y="27" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="29" fill={isDark ? '#ffffff' : '#146EB4'} letterSpacing="-0.03em">amazon</text>
          <path d="M 24 34 Q 72 46 120 33" stroke="#FF9900" strokeWidth="3.4" strokeLinecap="round" fill="none" />
          <polygon points="117,29 125,34 119,40" fill="#FF9900" />
        </svg>
      );

    case 'Google':
      return (
        <svg viewBox="0 0 125 44" height="50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Google logo">
          <text x="2" y="32" fontFamily="Product Sans, Inter, sans-serif" fontWeight="800" fontSize="32" letterSpacing="-0.03em">
            <tspan fill="#4285F4">G</tspan>
            <tspan fill="#EA4335">o</tspan>
            <tspan fill="#FBBC05">o</tspan>
            <tspan fill="#4285F4">g</tspan>
            <tspan fill="#34A853">l</tspan>
            <tspan fill="#EA4335">e</tspan>
          </text>
        </svg>
      );

    case 'Citi':
      return (
        <svg viewBox="0 0 100 44" height="52" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Citi logo">
          <path d="M 24 12 Q 52 -3 82 15" stroke="#ED1C24" strokeWidth="4.8" strokeLinecap="round" fill="none" opacity="0.95" />
          <text x="4" y="36" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="35" fill={isDark ? '#ffffff' : '#003B70'} letterSpacing="-0.02em">citi</text>
        </svg>
      );

    case 'IKEA':
      return (
        <svg viewBox="0 0 115 44" height="50" xmlns="http://www.w3.org/2000/svg" aria-label="IKEA logo">
          <rect width="115" height="44" rx="4" fill="#0058A3" />
          <ellipse cx="57.5" cy="22" rx="52" ry="18" fill="#FFCC00" />
          <text x="57.5" y="31" fontFamily="Impact, Arial Black, sans-serif" fontWeight="900" fontSize="28" fill="#0058A3" textAnchor="middle" letterSpacing="0.08em">IKEA</text>
        </svg>
      );

    case 'Mercedes-Benz':
      return (
        <svg viewBox="0 0 175 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Mercedes-Benz logo">
          <circle cx="18" cy="22" r="16" stroke={isDark ? '#ffffff' : '#00263E'} strokeWidth="2.2" />
          <path d="M 18 6 L 18 22 M 18 22 L 6 30 M 18 22 L 30 30" stroke={isDark ? '#ffffff' : '#00263E'} strokeWidth="2.2" strokeLinecap="round" />
          <text x="40" y="28" fontFamily="Georgia, serif" fontWeight="800" fontSize="16.5" fill={isDark ? '#ffffff' : '#00263E'} letterSpacing="0.05em">Mercedes-Benz</text>
        </svg>
      );

    case 'HSBC':
      return (
        <svg viewBox="0 0 135 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="HSBC logo">
          <polygon points="12,22 22,12 22,32" fill="#DB0011" />
          <polygon points="32,22 22,12 22,32" fill="none" stroke="#DB0011" strokeWidth="1.2" />
          <polygon points="32,22 42,12 42,32" fill="#DB0011" />
          <polygon points="22,12 32,22 42,12 32,7" fill="#DB0011" />
          <polygon points="22,32 32,22 42,32 32,37" fill="#DB0011" />
          <text x="50" y="30" fontFamily="Times New Roman, serif" fontWeight="900" fontSize="25" fill={isDark ? '#ffffff' : '#333333'} letterSpacing="0.08em">HSBC</text>
        </svg>
      );

    case 'Goldman Sachs':
      return (
        <svg viewBox="0 0 160 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Goldman Sachs logo">
          <text x="80" y="19" fontFamily="Georgia, serif" fontWeight="900" fontSize="15" fill={isDark ? '#ffffff' : '#7399C6'} textAnchor="middle" letterSpacing="0.05em">Goldman</text>
          <text x="80" y="36" fontFamily="Georgia, serif" fontWeight="900" fontSize="15" fill={isDark ? '#ffffff' : '#7399C6'} textAnchor="middle" letterSpacing="0.05em">Sachs</text>
        </svg>
      );

    case 'Bank of America':
      return (
        <svg viewBox="0 0 170 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Bank of America logo">
          <path d="M 4 10 L 14 10 L 9 32 L 0 32 Z" fill="#E31837" />
          <path d="M 16 10 L 26 10 L 21 32 L 11 32 Z" fill="#012169" />
          <text x="30" y="28" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="16" fill={isDark ? '#ffffff' : '#012169'} letterSpacing="-0.02em">Bank of America</text>
        </svg>
      );

    case 'Johnson & Johnson':
      return (
        <svg viewBox="0 0 180 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Johnson & Johnson logo">
          <text x="2" y="30" fontFamily="Brush Script MT, cursive, Georgia" fontWeight="800" fontSize="24" fill="#D51900" letterSpacing="0.02em">Johnson & Johnson</text>
        </svg>
      );

    case 'Snapchat':
      return (
        <svg viewBox="0 0 135 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Snapchat logo">
          <rect x="2" y="6" width="30" height="30" rx="7" fill="#FFFC00" stroke="#000000" strokeWidth="1.5" />
          <circle cx="17" cy="21" r="5" fill="#ffffff" stroke="#000000" strokeWidth="1.5" />
          <text x="40" y="28" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="19" fill={isDark ? '#ffffff' : '#000000'} letterSpacing="-0.02em">Snapchat</text>
        </svg>
      );

    case 'Canon':
      return (
        <svg viewBox="0 0 120 44" height="50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Canon logo">
          <text x="2" y="33" fontFamily="Arial Black, Impact, sans-serif" fontWeight="900" fontSize="30" fill="#CC0000" letterSpacing="0.08em">Canon</text>
        </svg>
      );

    case 'Heineken':
      return (
        <svg viewBox="0 0 140 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Heineken logo">
          <polygon points="14,10 17,17 25,17 19,22 21,30 14,25 7,30 9,22 3,17 11,17" fill="#FF0000" />
          <text x="32" y="29" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="21" fill="#007A33" letterSpacing="0.04em">Heineken</text>
        </svg>
      );

    case 'GSK':
      return (
        <svg viewBox="0 0 110 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="GSK logo">
          <rect width="110" height="42" rx="6" fill="#F36633" />
          <text x="55" y="30" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="25" fill="#ffffff" textAnchor="middle" letterSpacing="0.06em">GSK</text>
        </svg>
      );

    case 'Medtronic':
      return (
        <svg viewBox="0 0 145 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Medtronic logo">
          <circle cx="16" cy="22" r="12" stroke="#002554" strokeWidth="2.4" fill="none" />
          <path d="M 10 22 L 22 22 M 16 16 L 16 28" stroke="#00857C" strokeWidth="2.4" strokeLinecap="round" />
          <text x="36" y="28" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="20" fill={isDark ? '#ffffff' : '#002554'} letterSpacing="-0.02em">Medtronic</text>
        </svg>
      );

    case 'Sanofi':
      return (
        <svg viewBox="0 0 130 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Sanofi logo">
          <text x="2" y="31" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="28" fill="#7A00E6" letterSpacing="-0.03em">sanofi</text>
        </svg>
      );

    case 'IAEA':
      return (
        <svg viewBox="0 0 120 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="IAEA logo">
          <ellipse cx="16" cy="22" rx="12" ry="5" stroke="#006699" strokeWidth="1.8" transform="rotate(30 16 22)" />
          <ellipse cx="16" cy="22" rx="12" ry="5" stroke="#006699" strokeWidth="1.8" transform="rotate(-30 16 22)" />
          <circle cx="16" cy="22" r="3" fill="#006699" />
          <text x="38" y="30" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="23" fill={isDark ? '#ffffff' : '#006699'} letterSpacing="0.08em">IAEA</text>
        </svg>
      );

    case 'Asian Development Bank':
      return (
        <svg viewBox="0 0 150 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Asian Development Bank logo">
          <circle cx="16" cy="22" r="13" stroke="#003366" strokeWidth="2.4" fill="#003366" />
          <text x="16" y="27" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="10.5" fill="#ffffff" textAnchor="middle">ADB</text>
          <text x="36" y="19" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="9.5" fill={isDark ? '#ffffff' : '#003366'} letterSpacing="0.02em">ASIAN DEVELOPMENT</text>
          <text x="36" y="31" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="9.5" fill={isDark ? '#ffffff' : '#003366'} letterSpacing="0.02em">BANK</text>
        </svg>
      );

    case 'Delta':
      return (
        <svg viewBox="0 0 125 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Delta logo">
          <polygon points="14,7 26,31 2,31" fill="#E01933" />
          <polygon points="14,14 21,28 7,28" fill="#003366" />
          <text x="32" y="28" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="21" fill={isDark ? '#ffffff' : '#003366'} letterSpacing="0.08em">DELTA</text>
        </svg>
      );

    case 'Nissan':
      return (
        <svg viewBox="0 0 130 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Nissan logo">
          <circle cx="18" cy="22" r="16" stroke="#C3002F" strokeWidth="2.2" />
          <rect x="2" y="16" width="32" height="12" fill="#C3002F" stroke="#C3002F" strokeWidth="1.8" />
          <text x="18" y="25" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="9" fill="#ffffff" textAnchor="middle">NISSAN</text>
          <text x="44" y="29" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="20" fill={isDark ? '#ffffff' : '#C3002F'} letterSpacing="0.05em">NISSAN</text>
        </svg>
      );

    case "L'Oréal":
      return (
        <svg viewBox="0 0 130 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="L'Oréal logo">
          <text x="2" y="28" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="25" fill={isDark ? '#ffffff' : '#D4AF37'} letterSpacing="0.12em">L'ORÉAL</text>
          <text x="2" y="39" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="8" fill={isDark ? '#cbd5e1' : '#333333'} letterSpacing="0.25em">PARIS</text>
        </svg>
      );

    case 'Wiley':
      return (
        <svg viewBox="0 0 125 44" height="50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Wiley logo">
          <text x="4" y="32" fontFamily="Georgia, serif" fontWeight="900" fontSize="30" fill={isDark ? '#ffffff' : '#3E8F2A'} letterSpacing="0.04em">WILEY</text>
        </svg>
      );

    case 'Maersk':
    case 'Maersk Training':
      return (
        <svg viewBox="0 0 135 44" height="50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Maersk logo">
          <rect x="2" y="7" width="30" height="30" rx="4" fill="#42B0D5" />
          <polygon points="17,11 20,20 29,20 22,26 25,35 17,29 9,35 12,26 5,20 14,20" fill="#ffffff" />
          <text x="40" y="30" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="22" fill={isDark ? '#ffffff' : '#1F2937'} letterSpacing="0.03em">MAERSK</text>
        </svg>
      );

    case 'Signify':
      return (
        <svg viewBox="0 0 130 44" height="50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Signify logo">
          <circle cx="23" cy="8" r="4" fill="#49A429" />
          <circle cx="83" cy="8" r="4" fill="#49A429" />
          <text x="2" y="30" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="28" fill={isDark ? '#ffffff' : '#49A429'} letterSpacing="-0.02em">signify</text>
        </svg>
      );

    case 'DXC Technology':
      return (
        <svg viewBox="0 0 140 44" height="50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="DXC Technology logo">
          <text x="2" y="27" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="27" fill="#5F259F" letterSpacing="0.05em">DXC</text>
          <text x="2" y="38" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="8.5" fill={isDark ? '#ffffff' : '#111827'} letterSpacing="0.18em">TECHNOLOGY</text>
        </svg>
      );

    case 'HCLTech':
      return (
        <svg viewBox="0 0 130 44" height="50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="HCLTech logo">
          <text x="2" y="30" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="26" fill="#004593" letterSpacing="-0.02em">HCLTech</text>
        </svg>
      );

    case 'Equifax':
      return (
        <svg viewBox="0 0 130 44" height="50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Equifax logo">
          <text x="2" y="30" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="26" fill="#C8102E" letterSpacing="-0.02em">EQUIFAX</text>
        </svg>
      );

    case 'Contentful':
      return (
        <svg viewBox="0 0 140 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Contentful logo">
          <circle cx="14" cy="22" r="8" stroke="#2478CC" strokeWidth="2.2" fill="none" />
          <circle cx="25" cy="22" r="8" fill="#2478CC" opacity="0.8" />
          <text x="40" y="28" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="20" fill={isDark ? '#ffffff' : '#2478CC'} letterSpacing="-0.02em">contentful</text>
        </svg>
      );

    case 'Kaplan':
      return (
        <svg viewBox="0 0 125 44" height="50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Kaplan logo">
          <text x="2" y="30" fontFamily="Georgia, serif" fontWeight="900" fontSize="27" fill="#5A2A82" letterSpacing="0.04em">KAPLAN</text>
        </svg>
      );

    case 'AACSB':
      return (
        <svg viewBox="0 0 115 44" height="50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="AACSB logo">
          <text x="2" y="30" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="27" fill="#002B49" letterSpacing="0.06em">AACSB</text>
        </svg>
      );

    case 'Wake Forest University':
      return (
        <svg viewBox="0 0 150 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Wake Forest University logo">
          <text x="2" y="19" fontFamily="Georgia, serif" fontWeight="900" fontSize="14" fill="#9E7E38" letterSpacing="0.04em">WAKE FOREST</text>
          <text x="2" y="34" fontFamily="Georgia, serif" fontWeight="800" fontSize="10.5" fill={isDark ? '#ffffff' : '#111827'} letterSpacing="0.1em">UNIVERSITY</text>
        </svg>
      );

    case 'University of Southern California':
      return (
        <svg viewBox="0 0 120 44" height="50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="USC logo">
          <text x="2" y="32" fontFamily="Georgia, serif" fontWeight="900" fontSize="30" fill="#990000" letterSpacing="0.08em">USC</text>
        </svg>
      );

    case 'Morehouse School of Medicine':
      return (
        <svg viewBox="0 0 150 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Morehouse School of Medicine logo">
          <text x="2" y="19" fontFamily="Georgia, serif" fontWeight="900" fontSize="13" fill="#800000">MOREHOUSE</text>
          <text x="2" y="34" fontFamily="system-ui, sans-serif" fontWeight="700" fontSize="9.5" fill={isDark ? '#cbd5e1' : '#333333'} letterSpacing="0.04em">SCHOOL OF MEDICINE</text>
        </svg>
      );

    case 'CITI Program':
      return (
        <svg viewBox="0 0 135 44" height="50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="CITI Program logo">
          <text x="2" y="27" fontFamily="Arial Black, Impact, sans-serif" fontWeight="900" fontSize="24" fill="#005A9C">CITI</text>
          <text x="60" y="27" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="13" fill={isDark ? '#ffffff' : '#334155'} letterSpacing="0.05em">PROGRAM</text>
        </svg>
      );

    case 'Canadian Tire':
      return (
        <svg viewBox="0 0 145 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Canadian Tire logo">
          <polygon points="14,7 26,31 2,31" fill="#DA291C" />
          <text x="30" y="19" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="12" fill="#DA291C">CANADIAN</text>
          <text x="30" y="32" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="12" fill={isDark ? '#ffffff' : '#111827'}>TIRE</text>
        </svg>
      );

    case 'Briggs & Stratton':
      return (
        <svg viewBox="0 0 155 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Briggs & Stratton logo">
          <rect x="2" y="7" width="28" height="28" fill="#ED1B2D" rx="2" />
          <text x="16" y="27" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="16" fill="#ffffff" textAnchor="middle">&</text>
          <text x="36" y="19" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="12" fill="#ED1B2D">BRIGGS &</text>
          <text x="36" y="33" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="12" fill={isDark ? '#ffffff' : '#111827'}>STRATTON</text>
        </svg>
      );

    case 'Ecolab':
      return (
        <svg viewBox="0 0 130 44" height="50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Ecolab logo">
          <circle cx="16" cy="22" r="12" fill="#0072CE" />
          <text x="16" y="29" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="17" fill="#ffffff" textAnchor="middle">e</text>
          <text x="34" y="29" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="25" fill="#0072CE" letterSpacing="-0.02em">ECOLAB</text>
        </svg>
      );

    case 'ConvaTec':
      return (
        <svg viewBox="0 0 135 44" height="50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="ConvaTec logo">
          <text x="2" y="30" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="26" fill="#00A3E0" letterSpacing="-0.02em">ConvaTec</text>
        </svg>
      );

    case 'Owens Corning':
      return (
        <svg viewBox="0 0 150 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Owens Corning logo">
          <text x="2" y="19" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="13" fill="#EC008C">OWENS</text>
          <text x="2" y="34" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="13" fill="#EC008C">CORNING</text>
        </svg>
      );

    case 'Hogan Lovells':
      return (
        <svg viewBox="0 0 145 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Hogan Lovells logo">
          <text x="2" y="28" fontFamily="Georgia, serif" fontWeight="800" fontSize="20" fill={isDark ? '#ffffff' : '#435363'} letterSpacing="0.04em">Hogan Lovells</text>
        </svg>
      );

    case 'UN-Habitat':
      return (
        <svg viewBox="0 0 140 44" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="UN-Habitat logo">
          <circle cx="14" cy="22" r="11" fill="#009EDB" />
          <text x="14" y="27" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="10" fill="#ffffff" textAnchor="middle">UN</text>
          <text x="30" y="28" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="19" fill={isDark ? '#ffffff' : '#009EDB'} letterSpacing="0.02em">UN-HABITAT</text>
        </svg>
      );

    default:
      return (
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          maxWidth: '190px',
          textAlign: 'center',
          lineHeight: 1.15
        }}>
          <span style={{ 
            fontSize: name.length > 18 ? '1.05rem' : '1.3rem', 
            fontWeight: 900, 
            color: isDark ? '#ffffff' : 'var(--brand-navy-950)',
            letterSpacing: '-0.02em',
            fontFamily: 'var(--font-heading)'
          }}>
            {name}
          </span>
        </div>
      );
  }
};
