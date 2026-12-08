/**
 * HexaLearn Enterprise Website Quality Gate — Central Rules Configuration
 * Single Source of Truth for Automated Technical & Content Governance
 */
import { ALL_APPROVED_WORDS, APPROVED_PHRASES } from './contentTerminology';


export interface FontRule {
  family: string[];
  weights?: number[];
  sizes?: Record<string, string>;
}

export interface WebsiteQualityRules {
  fonts: {
    heading: string[];
    sans: string[];
    handwritten: string[];
    editorial: string[];
    allApproved: string[];
  };
  typography: {
    h1: {
      expectedFont: string[];
      minWeight: number;
      maxCountPerPage: number;
      minCountPerPage: number;
    };
    h2: {
      expectedFont: string[];
      minWeight: number;
    };
    h3: {
      expectedFont: string[];
      minWeight: number;
    };
    h4: {
      expectedFont: string[];
      minWeight: number;
    };
  };
  sentenceCase: {
    enabled: boolean;
    targetTags: string[];
    targetSelectors: string[];
    whitelistWords: string[];
    whitelistPhrases: string[];
  };
  content: {
    forbiddenCharacters: {
      char: string;
      code: string;
      name: string;
      reason: string;
    }[];
    forbiddenPatterns: {
      pattern: RegExp;
      code: string;
      description: string;
    }[];
    forbiddenFragments: string[];
  };
  responsive: {
    viewports: {
      name: string;
      width: number;
      height: number;
      deviceType: 'desktop' | 'tablet' | 'mobile';
    }[];
    detectHorizontalOverflow: boolean;
  };
  designTokens: {
    approvedColors: string[];
    corePalette: {
      brandPrimary: string;
      brandAccent: string;
      brandAccentVibrant: string;
      brandSecondary: string;
      brandDark: string;
      navy950: string;
      navy900: string;
      navy800: string;
      navy700: string;
      gold500: string;
      gold400: string;
      cyan500: string;
      cyan400: string;
      cyan300: string;
      bgPrimary: string;
      bgSecondary: string;
      bgTertiary: string;
    };
  };
  buttons: {
    targetSelectors: string[];
    requireAccessibleName: boolean;
    requireVisibleText: boolean;
    forbidEmpty: boolean;
    checkFocusRing: boolean;
  };
  accessibility: {
    wcagStandard: string;
    impactLevels: ('minor' | 'moderate' | 'serious' | 'critical')[];
    requireImageAlt: boolean;
    requireFormLabels: boolean;
    requireSemanticHeadingStructure: boolean;
  };
  seo: {
    requireTitle: boolean;
    requireMetaDescription: boolean;
    requireCanonical: boolean;
    requireSingleH1: boolean;
    requireOpenGraph: boolean;
    requireTwitterCard: boolean;
    requireRobots: boolean;
  };
  runtime: {
    forbidUncaughtExceptions: boolean;
    forbidConsoleErrors: boolean;
    ignoreHarmlessConsolePatterns: RegExp[];
  };
}

export const WEBSITE_QUALITY_RULES: WebsiteQualityRules = {
  // 1. Approved Fonts
  fonts: {
    heading: ['Plus Jakarta Sans', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
    sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
    handwritten: ['Caveat', 'cursive', 'sans-serif'],
    editorial: ['Playfair Display', 'Georgia', 'serif'],
    allApproved: [
      'Plus Jakarta Sans',
      'Inter',
      'Caveat',
      'Playfair Display',
      '-apple-system',
      'BlinkMacSystemFont',
      'Segoe UI',
      'Roboto',
      'Helvetica',
      'Arial',
      'sans-serif',
      'cursive',
      'serif',
      'system-ui',
      'ui-sans-serif'
    ]
  },

  // 2. Typography Rules
  typography: {
    h1: {
      expectedFont: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      minWeight: 700,
      minCountPerPage: 1,
      maxCountPerPage: 1
    },
    h2: {
      expectedFont: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      minWeight: 600
    },
    h3: {
      expectedFont: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      minWeight: 500
    },
    h4: {
      expectedFont: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      minWeight: 500
    }
  },

  // 3. Sentence Case Rules
  sentenceCase: {
    enabled: true,
    targetTags: ['h1', 'h2', 'h3', 'h4'],
    targetSelectors: ['.badge-pill', '.eyebrow', '.section-eyebrow', '.tab-button', '.card-title', '.btn'],
    whitelistWords: ALL_APPROVED_WORDS as unknown as string[],
    whitelistPhrases: APPROVED_PHRASES as unknown as string[]
  },

  // 4. Content Rules (Hard Em Dash Ban + Broken Entities/Placeholders)
  content: {
    forbiddenCharacters: [
      {
        char: '—', // \u2014 Em Dash
        code: 'CONTENT-DASH-001',
        name: 'Em dash (—)',
        reason: 'Em dash is strictly prohibited in HexaLearn web copy per brand content standards.'
      }
    ],
    forbiddenPatterns: [
      {
        pattern: /lorem\s+ipsum/i,
        code: 'CONTENT-PLACEHOLDER-001',
        description: 'Unintended Lorem Ipsum placeholder text detected.'
      },
      {
        pattern: /\bTODO\b|\bTBD\b|\bFIXME\b/i,
        code: 'CONTENT-PLACEHOLDER-002',
        description: 'Developer placeholder (TODO/TBD/FIXME) detected in rendered content.'
      },
      {
        pattern: /\bundefined\b|\bnull\b|\bNaN\b|\[object Object\]/,
        code: 'CONTENT-FRAGMENT-001',
        description: 'JavaScript data serialization artifact (undefined/null/NaN/[object Object]) rendered in page text.'
      },
      {
        pattern: /&amp;amp;|&lt;script|&gt;|<script/i,
        code: 'CONTENT-FRAGMENT-002',
        description: 'Broken entity or raw unescaped HTML tag rendered as text.'
      },
      {
        pattern: /[ \t]{4,}/,
        code: 'CONTENT-FORMAT-001',
        description: 'Excessive consecutive whitespace in rendered text block.'
      }
    ],
    forbiddenFragments: [
      'temp text',
      'dummy text',
      'placeholder content',
      'sample text here'
    ]
  },

  // 5. Responsive Breakpoints to Validate
  responsive: {
    viewports: [
      { name: 'Desktop Ultra-Wide', width: 1440, height: 900, deviceType: 'desktop' },
      { name: 'Desktop Standard', width: 1280, height: 800, deviceType: 'desktop' },
      { name: 'Tablet Landscape / Small Desktop', width: 1024, height: 768, deviceType: 'tablet' },
      { name: 'Tablet Portrait', width: 768, height: 1024, deviceType: 'tablet' },
      { name: 'Large Mobile / Phablet', width: 640, height: 900, deviceType: 'mobile' },
      { name: 'Medium Mobile', width: 480, height: 800, deviceType: 'mobile' },
      { name: 'Standard Modern Mobile (iPhone 14/15/16)', width: 390, height: 844, deviceType: 'mobile' },
      { name: 'Compact Mobile (iPhone SE)', width: 375, height: 667, deviceType: 'mobile' },
      { name: 'Minimum Supported Mobile (Android Compact)', width: 360, height: 640, deviceType: 'mobile' }
    ],
    detectHorizontalOverflow: true
  },

  // 6. Design Tokens (Brand Colors & CSS Variables)
  designTokens: {
    approvedColors: [
      '#3e8f2a', '#49a429', '#67c84a', '#2b6d1b', '#123d20', '#98e882', '#ebfbeb', '#327521',
      '#000c22', '#001738', '#00224f', '#002f81', '#004593',
      '#ffcd26', '#e5b315', '#fed766', '#f59e0b',
      '#00d2d4', '#00b4d8', '#10b981',
      '#ffffff', '#f8fafc', '#f0f4f8', '#f4f8fd', '#334155', '#475569', '#64748b', '#94a3b8', '#1e293b', '#0f172a', '#cbd5e1', '#e2e8f0', '#edf2f7'
    ],
    corePalette: {
      brandPrimary: '#3E8F2A',
      brandAccent: '#49A429',
      brandAccentVibrant: '#67C84A',
      brandSecondary: '#123D20',
      brandDark: '#000c22',
      navy950: '#000c22',
      navy900: '#001738',
      navy800: '#00224f',
      navy700: '#002f81',
      gold500: '#e5b315',
      gold400: '#ffcd26',
      cyan500: '#3E8F2A',
      cyan400: '#67C84A',
      cyan300: '#49A429',
      bgPrimary: '#ffffff',
      bgSecondary: '#f8fafc',
      bgTertiary: '#f0f4f8'
    }
  },

  // 7. Buttons and CTA Rules
  buttons: {
    targetSelectors: ['button', 'a.btn', 'a.btn-primary', 'a.btn-secondary', 'a.btn-cyan', 'a.cta-button', '.btn'],
    requireAccessibleName: true,
    requireVisibleText: true,
    forbidEmpty: true,
    checkFocusRing: true
  },

  // 8. Accessibility Rules
  accessibility: {
    wcagStandard: 'WCAG 2.1 AA',
    impactLevels: ['critical', 'serious', 'moderate'],
    requireImageAlt: true,
    requireFormLabels: true,
    requireSemanticHeadingStructure: true
  },

  // 9. SEO Validation Rules
  seo: {
    requireTitle: true,
    requireMetaDescription: true,
    requireCanonical: true,
    requireSingleH1: true,
    requireOpenGraph: true,
    requireTwitterCard: true,
    requireRobots: true
  },

  // 10. Runtime and Console Governance
  runtime: {
    forbidUncaughtExceptions: true,
    forbidConsoleErrors: true,
    ignoreHarmlessConsolePatterns: [
      /Download the React DevTools/i,
      /vite:connecting/i,
      /favicon\.ico/i,
      /\[vite\] connected/i
    ]
  }
};
