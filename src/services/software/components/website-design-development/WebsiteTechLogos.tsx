import React from 'react';

export interface TechItem {
  name: string;
  category:
    | 'UI/UX & Creative Design'
    | 'Frontend Development'
    | 'CMS Platforms'
    | 'eCommerce Platforms'
    | 'Backend & Database'
    | 'SEO, Testing & Optimization';
  accent: string;
  renderLogo: () => React.ReactNode;
}

export const TECH_STACK_CATEGORIES = [
  {
    id: 'UI/UX & Creative Design',
    title: 'UI/UX & creative design',
    description: 'Interactive wireframing, component design systems, and high-craft visual assets.',
    accent: '#00D2D4'
  },
  {
    id: 'Frontend Development',
    title: 'Frontend development',
    description: 'Accessible, responsive interfaces engineered with modern frameworks and strict typing.',
    accent: '#38BDF8'
  },
  {
    id: 'CMS Platforms',
    title: 'CMS platforms',
    description: 'Flexible editorial workflows across monolithic and decoupled headless architectures.',
    accent: '#67C84A'
  },
  {
    id: 'eCommerce Platforms',
    title: 'eCommerce platforms',
    description: 'High-converting storefronts, custom themes, checkout flows, and inventory orchestration.',
    accent: '#49A429'
  },
  {
    id: 'Backend & Database',
    title: 'Backend & database',
    description: 'Resilient application servers, relational data modeling, and REST/API connectivity.',
    accent: '#004593'
  },
  {
    id: 'SEO, Testing & Optimization',
    title: 'SEO, testing & optimization',
    description: 'Telemetry instrumentation, Core Web Vitals tuning, and cross-browser verification.',
    accent: '#00D2D4'
  }
] as const;

export const TECH_STACK_ITEMS: TechItem[] = [
  // 1. UI/UX & Creative Design
  {
    name: 'Figma',
    category: 'UI/UX & Creative Design',
    accent: '#F24E1E',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 1 1 0-6.5Z" fill="#F24E1E" />
        <path d="M12 2h3.5a3.25 3.25 0 1 1 0 6.5H12V2Z" fill="#FF7262" />
        <path d="M12 11.75a3.25 3.25 0 1 1 6.5 0 3.25 3.25 0 0 1-6.5 0Z" fill="#1ABCFE" />
        <path d="M5.25 18.25A3.25 3.25 0 0 1 8.5 15H12v3.25a3.25 3.25 0 1 1-6.75 0Z" fill="#0ACF83" />
        <path d="M5.25 11.75A3.25 3.25 0 0 1 8.5 8.5H12V15H8.5a3.25 3.25 0 0 1-3.25-3.25Z" fill="#A259FF" />
      </svg>
    )
  },
  {
    name: 'Adobe XD',
    category: 'UI/UX & Creative Design',
    accent: '#FF61F6',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#470137" />
        <text x="12" y="15.5" textAnchor="middle" fill="#FF61F6" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">
          Xd
        </text>
      </svg>
    )
  },
  {
    name: 'Canva',
    category: 'UI/UX & Creative Design',
    accent: '#00C4CC',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="url(#canvaGrad)" />
        <defs>
          <linearGradient id="canvaGrad" x1="2" y1="2" x2="22" y2="22">
            <stop stopColor="#00C4CC" />
            <stop offset="1" stopColor="#7D2AE8" />
          </linearGradient>
        </defs>
        <path d="M15.4 14.3c-.7 1.1-1.9 1.8-3.3 1.8-2.3 0-3.9-1.7-3.9-4.1 0-2.5 1.8-4.3 4.2-4.3 1.5 0 2.6.7 3 1.7" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: 'Adobe Photoshop',
    category: 'UI/UX & Creative Design',
    accent: '#31A8FF',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#001E36" />
        <text x="12" y="15.5" textAnchor="middle" fill="#31A8FF" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">
          Ps
        </text>
      </svg>
    )
  },
  {
    name: 'Adobe Illustrator',
    category: 'UI/UX & Creative Design',
    accent: '#FF9A00',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#330000" />
        <text x="12" y="15.5" textAnchor="middle" fill="#FF9A00" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">
          Ai
        </text>
      </svg>
    )
  },
  {
    name: 'Sketch',
    category: 'UI/UX & Creative Design',
    accent: '#FDB300',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <polygon points="12,3 21,9.5 12,21 3,9.5" fill="#FDB300" />
        <polygon points="12,3 17,9.5 7,9.5" fill="#FFEA85" />
        <polygon points="7,9.5 17,9.5 12,21" fill="#EA6C00" />
      </svg>
    )
  },

  // 2. Frontend Development
  {
    name: 'HTML5',
    category: 'Frontend Development',
    accent: '#E34F26',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" fill="#E34F26" />
        <path d="M12 4.5v14.8l5-1.9L18.2 4.5H12Z" fill="#EF652A" />
        <path d="M7.5 7.5h9l-.3 2.3H10l.2 2.1h5.8l-.6 5-3.4 1.1-3.4-1.1-.2-2.2h2.2l.1 1 1.3.4 1.3-.4.2-1.8H8.1L7.5 7.5Z" fill="#ffffff" />
      </svg>
    )
  },
  {
    name: 'CSS3',
    category: 'Frontend Development',
    accent: '#1572B6',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" fill="#1572B6" />
        <path d="M12 4.5v14.8l5-1.9L18.2 4.5H12Z" fill="#33A9DC" />
        <path d="M7.5 7.5h9l-.3 2.2h-4.1l3.9 1.6-.4 4.5-3.6 1.2-3.5-1.2-.2-2h2.2l.1.9 1.4.5 1.4-.5.2-1.7H8.1l-.6-5.5Z" fill="#ffffff" />
      </svg>
    )
  },
  {
    name: 'JavaScript',
    category: 'Frontend Development',
    accent: '#F7DF1E',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
        <text x="15.5" y="18" textAnchor="middle" fill="#111827" fontSize="9.5" fontWeight="900" fontFamily="Inter, sans-serif">
          JS
        </text>
      </svg>
    )
  },
  {
    name: 'TypeScript',
    category: 'Frontend Development',
    accent: '#3178C6',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
        <text x="15" y="18" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="900" fontFamily="Inter, sans-serif">
          TS
        </text>
      </svg>
    )
  },
  {
    name: 'React',
    category: 'Frontend Development',
    accent: '#00D8FF',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" fill="#00B4D8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#00B4D8" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="#00B4D8" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="#00B4D8" strokeWidth="1.5" />
      </svg>
    )
  },
  {
    name: 'Next.js',
    category: 'Frontend Development',
    accent: '#0F172A',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#0F172A" />
        <path d="M8.5 16.5V8l8.8 10.7" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="15.5" y1="8" x2="15.5" y2="13.2" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: 'Bootstrap',
    category: 'Frontend Development',
    accent: '#7952B3',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#7952B3" />
        <text x="12" y="16.2" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="900" fontFamily="Inter, sans-serif">
          B
        </text>
      </svg>
    )
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend Development',
    accent: '#06B6D4',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 6c-2.67 0-4.33 1.33-5 4 1-.67 2.17-.92 3.5-.75.76.19 1.3.74 1.9 1.35.98 1 2.11 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 .67-2.17.92-3.5.75-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.49 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-.67 2.17-.92 3.5-.75.76.19 1.3.74 1.9 1.35.98 1 2.11 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 .67-2.17.92-3.5.75-.76-.19-1.3-.74-1.9-1.35-.98-1-2.11-2.15-4.6-2.15Z"
          fill="#06B6D4"
        />
      </svg>
    )
  },
  {
    name: 'jQuery',
    category: 'Frontend Development',
    accent: '#0769AD',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 7c1.8 5.2 6.8 9 13 9" stroke="#0769AD" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M9 5c1.5 4 5.2 6.8 10 6.8" stroke="#0769AD" strokeWidth="2.2" strokeLinecap="round" opacity="0.82" />
        <path d="M13.5 3.8c1 2.4 3.4 4.1 6.5 4.1" stroke="#0769AD" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      </svg>
    )
  },

  // 3. CMS Platforms
  {
    name: 'WordPress',
    category: 'CMS Platforms',
    accent: '#21759B',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" stroke="#21759B" strokeWidth="1.8" fill="#EBF6FA" />
        <path d="M6.2 9.2 9.5 17l2.5-6.5L14.5 17l3.2-7.8" stroke="#21759B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    name: 'Webflow',
    category: 'CMS Platforms',
    accent: '#146EF5',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#146EF5" />
        <path d="m6 9 2.4 6.5L11.2 10l2.1 5.5L17.8 9" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    name: 'Drupal',
    category: 'CMS Platforms',
    accent: '#0678BE',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2.8S6.5 9.2 6.5 14a5.5 5.5 0 0 0 11 0C17.5 9.2 12 2.8 12 2.8Z" fill="#0678BE" />
        <path d="M9.5 14.5c.8 1.2 2.1 1.6 3.5 1.2" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: 'Joomla',
    category: 'CMS Platforms',
    accent: '#F44321',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="3" stroke="#5091CD" strokeWidth="2" />
        <circle cx="16" cy="8" r="3" stroke="#F44321" strokeWidth="2" />
        <circle cx="16" cy="16" r="3" stroke="#7AC143" strokeWidth="2" />
        <circle cx="8" cy="16" r="3" stroke="#F9A51A" strokeWidth="2" />
        <path d="M10.2 10.2 13.8 13.8M13.8 10.2 10.2 13.8" stroke="#334155" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: 'Strapi',
    category: 'CMS Platforms',
    accent: '#4945FF',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 10h7V3h7v14h-7v-7H5V3h0" fill="#4945FF" />
        <rect x="12" y="3" width="7" height="7" rx="1.5" fill="#4945FF" />
        <path d="M5 10h7v7H5v-7Zm7 7h7v-7h-7v7Z" fill="#8E8BFF" />
      </svg>
    )
  },
  {
    name: 'Contentful',
    category: 'CMS Platforms',
    accent: '#2478CC',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="15.5" cy="7.2" r="2.8" fill="#F05751" />
        <circle cx="8" cy="12" r="2.8" fill="#2478CC" />
        <circle cx="15.5" cy="16.8" r="2.8" fill="#FFD149" />
        <path d="M15.5 7.2 8 12l7.5 4.8" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    )
  },

  // 4. eCommerce Platforms
  {
    name: 'Shopify',
    category: 'eCommerce Platforms',
    accent: '#95BF47',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6.5 7.5 5 19.5l12.5 1.5L19 7.5H6.5Z" fill="#95BF47" />
        <path d="M9.5 7.5a2.5 2.5 0 0 1 5 0" stroke="#5E8E3E" strokeWidth="1.8" strokeLinecap="round" />
        <text x="11.5" y="16" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="900" fontFamily="Inter, sans-serif">
          S
        </text>
      </svg>
    )
  },
  {
    name: 'WooCommerce',
    category: 'eCommerce Platforms',
    accent: '#7F54B3',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.5" y="5" width="19" height="12.5" rx="3.5" fill="#7F54B3" />
        <path d="m10 17.5 1.5 2.5 2-2.5" fill="#7F54B3" />
        <text x="12" y="13.5" textAnchor="middle" fill="#ffffff" fontSize="7.5" fontWeight="800" fontFamily="Inter, sans-serif">
          Woo
        </text>
      </svg>
    )
  },
  {
    name: 'Magento/Adobe Commerce',
    category: 'eCommerce Platforms',
    accent: '#EE672F',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2.5 4 7.1v9.2l2.4 1.4V8.5L12 5.3l5.6 3.2v9.2l2.4-1.4V7.1L12 2.5Z" fill="#EE672F" />
        <path d="M13.2 9.4v9.2L12 19.3l-1.2-.7V9.4l-2 1.2v8.2l3.2 1.9 3.2-1.9v-8.2l-2-1.2Z" fill="#F27E4E" />
      </svg>
    )
  },
  {
    name: 'BigCommerce',
    category: 'eCommerce Platforms',
    accent: '#121118',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 19 19 4v15H4Z" fill="#121118" />
        <text x="14.5" y="16.5" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="900" fontFamily="Inter, sans-serif">
          B
        </text>
      </svg>
    )
  },

  // 5. Backend & Database
  {
    name: 'PHP',
    category: 'Backend & Database',
    accent: '#777BB4',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="12" rx="10" ry="6.5" fill="#777BB4" />
        <text x="12" y="14.5" textAnchor="middle" fill="#ffffff" fontSize="7.5" fontWeight="900" fontFamily="Inter, sans-serif">
          php
        </text>
      </svg>
    )
  },
  {
    name: 'Laravel',
    category: 'Backend & Database',
    accent: '#FF2D20',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="m4 6 5-2.5 5 2.5v5l4.5-2.2 2.5 1.3v5L11.5 20 4 16.2V6Z" stroke="#FF2D20" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="m9 3.5v10l5 2.5M4 6l5 2.5 5-2.5" stroke="#FF2D20" strokeWidth="1.4" />
      </svg>
    )
  },
  {
    name: 'Node.js',
    category: 'Backend & Database',
    accent: '#539E43',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <polygon points="12,2.5 20,7 20,17 12,21.5 4,17 4,7" fill="#539E43" />
        <text x="12" y="14.8" textAnchor="middle" fill="#ffffff" fontSize="7.5" fontWeight="900" fontFamily="Inter, sans-serif">
          Node
        </text>
      </svg>
    )
  },
  {
    name: 'MySQL',
    category: 'Backend & Database',
    accent: '#00758F',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="6.5" rx="7.5" ry="2.8" fill="#00758F" />
        <path d="M4.5 6.5v10.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6.5" stroke="#00758F" strokeWidth="1.8" />
        <path d="M4.5 11.8c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8" stroke="#F29111" strokeWidth="1.8" />
      </svg>
    )
  },
  {
    name: 'PostgreSQL',
    category: 'Backend & Database',
    accent: '#336791',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="11" r="7.5" fill="#336791" />
        <path d="M9 10.5a1.5 1.5 0 1 1 3 0M12 10.5a1.5 1.5 0 1 1 3 0M12 13.5v6.2c0 1 .9 1.5 1.7 1" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: 'REST APIs',
    category: 'Backend & Database',
    accent: '#004593',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.5" y="4" width="19" height="16" rx="4" fill="#001238" />
        <path d="m8 9.5-2.5 2.5L8 14.5M16 9.5l2.5 2.5L16 14.5M13.2 8.5l-2.4 7" stroke="#00D2D4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },

  // 6. SEO, Testing & Optimization
  {
    name: 'Google Analytics 4',
    category: 'SEO, Testing & Optimization',
    accent: '#E37400',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="16" y="4" width="4" height="16" rx="2" fill="#F9AB00" />
        <rect x="10" y="10" width="4" height="10" rx="2" fill="#E37400" />
        <circle cx="6" cy="18" r="2.2" fill="#E37400" />
      </svg>
    )
  },
  {
    name: 'Google Search Console',
    category: 'SEO, Testing & Optimization',
    accent: '#4285F4',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5" stroke="#4285F4" strokeWidth="2.2" fill="#E8F0FE" />
        <path d="M8.5 13 10.5 10.5 12 12 14.5 9" stroke="#34A853" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="16" y1="16" x2="20" y2="20" stroke="#EA4335" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: 'Google Tag Manager',
    category: 'SEO, Testing & Optimization',
    accent: '#246FDB',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 4 4.5 11.5 12 19l7.5-7.5L12 4Z" stroke="#246FDB" strokeWidth="2.2" fill="#DBEAFE" />
        <circle cx="12" cy="11.5" r="2" fill="#4285F4" />
      </svg>
    )
  },
  {
    name: 'Google PageSpeed Insights',
    category: 'SEO, Testing & Optimization',
    accent: '#0F9D58',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="#E2E8F0" strokeWidth="2.5" />
        <path d="M12 3a9 9 0 1 1-7.8 4.5" stroke="#0F9D58" strokeWidth="2.5" strokeLinecap="round" />
        <text x="12" y="14.5" textAnchor="middle" fill="#0F9D58" fontSize="8" fontWeight="900" fontFamily="Outfit, sans-serif">
          99
        </text>
      </svg>
    )
  },
  {
    name: 'Lighthouse',
    category: 'SEO, Testing & Optimization',
    accent: '#F44B21',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="m9.5 10 1-5h3l1 5 1.5 10H8L9.5 10Z" fill="#F44B21" />
        <rect x="8.5" y="9.5" width="7" height="2" rx="1" fill="#F9AB00" />
        <path d="M15 6.5 21 4.5v5l-6-2v-1Z" fill="#FDE047" />
      </svg>
    )
  },
  {
    name: 'GTmetrix',
    category: 'SEO, Testing & Optimization',
    accent: '#2B7BBB',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4.5 16a8 8 0 1 1 15 0" stroke="#2B7BBB" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="12" y1="14" x2="16.2" y2="9.5" stroke="#67C84A" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="12" cy="14" r="1.8" fill="#001238" />
      </svg>
    )
  },
  {
    name: 'BrowserStack',
    category: 'SEO, Testing & Optimization',
    accent: '#EC5228',
    renderLogo: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#F97316" />
        <circle cx="13" cy="11" r="6" fill="#0EA5E9" />
        <circle cx="11.5" cy="12.5" r="3.2" fill="#22C55E" />
        <circle cx="12" cy="12" r="1.5" fill="#0F172A" />
      </svg>
    )
  }
];
