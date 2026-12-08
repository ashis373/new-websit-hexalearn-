import { ServicePageData } from '../../../components/templates/ServicePageTemplate';

/**
 * Multimedia & Creative Practice - Complete 11 Services Data Registry
 * Master Reference: docs/content/multimedia.md
 * Global Design & Typography Standard: docs/GLOBAL_DESIGN_SYSTEM_AND_TYPOGRAPHY_GUIDE.md
 * Practice Discipline: Multimedia & Creative
 */
export const MULTIMEDIA_SERVICES_DATA: Record<string, ServicePageData> = {
  // =========================================================================
  // 1. GRAPHIC DESIGN & VISUAL IDENTITY
  // =========================================================================
  'graphic-design': {
    slug: 'graphic-design',
    title: 'Graphic design & visual identity',
    category: 'Multimedia & Creative',
    tagline: 'Clear, purposeful visual communication that clarifies complex ideas and strengthens brand identity.',
    heroHeading: 'Graphic design that makes complex ideas clear',
    heroSubheading: 'Purposeful visual communication for digital and corporate environments',
    heroDescription: 'Create purposeful visual communication that helps your audience understand information, recognize your brand, and engage with your message. HexaLearn combines design thinking, visual storytelling, and brand consistency to produce creative assets for digital and corporate environments.',
    businessProblem: {
      heading: 'Bridging the communication gap between dense data and audience engagement',
      description: 'Complex technical concepts, fragmented presentation decks, and uncoordinated graphics confuse decision-makers, dilute corporate authority, and reduce message retention.',
      painPoints: [
        'Unstructured corporate presentations that fail to communicate strategic priorities to executive boards.',
        'Dense data tables and complex workflows that overwhelm stakeholders without visual explanation.',
        'Inconsistent marketing and campaign collateral that weakens enterprise brand recognition across channels.',
        'Unstandardized editorial layouts that reduce reader engagement in annual reports and whitepapers.'
      ]
    },
    whatWeProvide: {
      heading: 'Visual communication capabilities',
      description: 'Every visual element serves a clear objective, transforming ideas and business messages into well-structured designs.',
      offerings: [
        {
          title: 'Corporate presentations',
          desc: 'Executive presentations, business proposals, and stakeholder communication materials designed for maximum clarity.',
          deliverables: ['Executive pitch decks', 'Boardroom presentation systems', 'Custom master slide templates'],
          milestone: 'Presentation narrative & layout sign-off'
        },
        {
          title: 'Infographics & data visualization',
          desc: 'Visual explanations of complex technical information, industrial processes, and multi-dimensional business data.',
          deliverables: ['Vector process infographics', 'Interactive data visualizations', 'Statistical summary charts'],
          milestone: 'Data accuracy & taxonomy verification'
        },
        {
          title: 'Marketing & campaign creatives',
          desc: 'Digital banners, promotional graphics, brochures, and cross-channel campaign assets aligned with business objectives.',
          deliverables: ['Multi-channel digital ad kits', 'Print and digital brochures', 'Campaign social media graphics'],
          milestone: 'Cross-channel brand consistency check'
        },
        {
          title: 'Editorial & information design',
          desc: 'Structured layouts for corporate annual reports, technical whitepapers, employee handbooks, and research publications.',
          deliverables: ['Whitepaper & report layouts', 'Executive summary one-pagers', 'Interactive digital publications'],
          milestone: 'Editorial typography & grid sign-off'
        },
        {
          title: 'Digital & print assets',
          desc: 'Consistent creative outputs engineered for their intended platforms, color spaces, and technical print or web resolutions.',
          deliverables: ['High-resolution print packages', 'Optimized web and mobile assets', 'Brand asset library'],
          milestone: 'Pre-flight technical production approval'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Discover', description: 'Understand your audience, communication objectives, source content, and corporate brand guidelines.' },
      { step: '02', title: 'Conceptualize', description: 'Establish the visual direction, layout grids, typography hierarchy, and creative storytelling approach.' },
      { step: '03', title: 'Create', description: 'Develop the selected concepts into polished creative assets using industry-standard design tools.' },
      { step: '04', title: 'Refine', description: 'Incorporate stakeholder feedback and rigorously check visual consistency, readability, and contrast accuracy.' },
      { step: '05', title: 'Deliver', description: 'Supply approved assets in agreed digital and print-ready formats with complete source file packages.' }
    ],
    standardsAndTech: {
      standards: ['WCAG, ADA, and 508 compliance', 'CMYK 300 DPI Pre-Flight', 'SVG/Vector Standards', 'High-DPI Retina Ready', 'ISO 9001:2015 & ISO/IEC 27001:2022'],
      platforms: ['Adobe Illustrator', 'Figma', 'Adobe InDesign', 'Photoshop', 'Canva Enterprise']
    },
    useCases: [
      { sector: 'Global Investment Firm', scenario: 'Executive Boardroom Strategy Decks & Annual ESG Report', impact: 'Unified reporting design delivered across 14 global divisions with 100% brand adherence.' },
      { sector: 'Technology Enterprise', scenario: 'Data Architecture Infographic & Product Launch Collateral', impact: '3.5x higher document downloads and 62% faster onboarding comprehension.' }
    ],
    relatedServices: [
      { name: 'Brand creative & digital assets', slug: '/services/multimedia/brand-identity', category: 'Multimedia & Creative' },
      { name: 'UI/UX design & rapid prototyping', slug: '/services/multimedia/ui-ux', category: 'Multimedia & Creative' },
      { name: 'eLearning media production', slug: '/services/multimedia/elearning-media', category: 'Multimedia & Creative' }
    ],
    faqs: [
      { question: 'What types of graphic design do you provide?', answer: 'We create corporate presentations, infographics, brochures, reports, digital banners, marketing creatives, and other digital or print design assets.' },
      { question: 'Can you follow our existing brand guidelines?', answer: 'Yes. We use your approved logo, colors, typography, and visual standards to maintain consistency across your materials.' },
      { question: 'Do you provide both digital and print designs?', answer: 'Yes. We prepare assets for websites, presentations, digital campaigns, and print applications according to the project requirements.' },
      { question: 'Can you redesign our existing materials?', answer: 'Yes. We can refresh existing designs to improve clarity, readability, visual hierarchy, and alignment with your current brand.' },
      { question: 'What do you need to start a design project?', answer: 'A project brief, target audience, objectives, source content, brand guidelines, required formats, and preferred timeline help us define the scope.' }
    ]
  },

  // =========================================================================
  // 2. BRAND CREATIVE & DIGITAL ASSETS
  // =========================================================================
  'brand-identity': {
    slug: 'brand-identity',
    title: 'Brand creative & digital assets',
    category: 'Multimedia & Creative',
    tagline: 'Distinctive, memorable brand systems and cohesive visual guidelines for enterprise growth.',
    heroHeading: 'Build a brand people recognize and remember',
    heroSubheading: 'Cohesive visual identity and digital assets across every customer touchpoint',
    heroDescription: 'Create a distinctive and consistent brand presence across every customer touchpoint. HexaLearn develops brand identities and digital creative assets that help organizations communicate their values, establish recognition, and present a cohesive visual experience.',
    businessProblem: {
      heading: 'Eliminating brand dilution across fragmented regional and digital channels',
      description: 'Without centralized design tokens and documented brand rules, enterprise materials diverge rapidly, eroding trust and confusing customers across international markets.',
      painPoints: [
        'Inconsistent logo variations, colors, and fonts used across internal teams and partner agencies.',
        'Lack of formal brand guidelines resulting in ad-hoc, off-brand collateral production.',
        'Outdated brand elements that fail to reflect modern cloud or digital business capabilities.',
        'Difficulty scaling digital creative output for ongoing campaigns without sacrificing quality.'
      ]
    },
    whatWeProvide: {
      heading: 'Brand identity & creative development',
      description: 'A coordinated visual language that shapes how your organization is recognized, respected, and remembered.',
      offerings: [
        {
          title: 'Logo & identity design',
          desc: 'Create or refine the core visual elements of your brand, establishing strong recognition and modern relevance.',
          deliverables: ['Primary & secondary logo marks', 'Monochrome & responsive logo lockups', 'Favicons & app icons'],
          milestone: 'Core identity symbol & wordmark approval'
        },
        {
          title: 'Color & typography systems',
          desc: 'Establish consistent, accessible visual rules for communication across digital and physical mediums.',
          deliverables: ['Color palettes with WCAG, ADA, and 508 compliance', 'Web & desktop typography pairings', 'CSS design token sheets'],
          milestone: 'Color hierarchy & accessibility verification'
        },
        {
          title: 'Brand guidelines',
          desc: 'Document practical standards and clear usage rules for correct brand application across global teams.',
          deliverables: ['Comprehensive brand guidelines PDF', 'Interactive online design manual', 'Do-and-don\'t usage matrices'],
          milestone: 'Brand standards documentation sign-off'
        },
        {
          title: 'Digital brand assets',
          desc: 'Develop graphics for websites, marketing campaigns, leadership presentations, and social media channels.',
          deliverables: ['Social media branding kit', 'Email newsletter templates', 'Digital banner system'],
          milestone: 'Digital asset suite validation'
        },
        {
          title: 'Campaign creative',
          desc: 'Extend your identity into multi-format marketing initiatives, business communications, and recruitment drives.',
          deliverables: ['Campaign concept boards', 'Event & exhibition visuals', 'Recruitment branding collateral'],
          milestone: 'Campaign launch readiness sign-off'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Understand', description: 'Review your brand positioning, target audience, business objectives, and existing corporate materials.' },
      { step: '02', title: 'Define', description: 'Establish the visual direction, design principles, moodboards, and creative storytelling approach.' },
      { step: '03', title: 'Develop', description: 'Create identity elements, logo marks, typography scales, color hierarchies, and supporting digital assets.' },
      { step: '04', title: 'Standardize', description: 'Document visual rules, accessibility requirements, and clear brand usage guidelines.' },
      { step: '05', title: 'Apply', description: 'Prepare approved assets for intended marketing channels, presentations, and enterprise applications.' }
    ],
    standardsAndTech: {
      standards: ['WCAG, ADA, and 508 compliance', 'Vector SVG/EPS Formats', 'Pantone/CMYK/RGB Color Systems', 'Design Tokens (W3C Standard)'],
      platforms: ['Figma', 'Adobe Illustrator', 'Photoshop', 'Frontify', 'Zeroheight']
    },
    useCases: [
      { sector: 'Healthcare & Life Sciences', scenario: 'Comprehensive Brand Refresh & Multi-Brand Architecture', impact: 'Unified 6 regional healthcare service brands into a cohesive parent identity.' },
      { sector: 'B2B SaaS Provider', scenario: 'Brand Guidelines & Digital Campaign Asset Library', impact: 'Reduced marketing asset turnaround time by 55% across distributed teams.' }
    ],
    relatedServices: [
      { name: 'Graphic design & visual identity', slug: '/services/multimedia/graphic-design', category: 'Multimedia & Creative' },
      { name: 'UI/UX design & rapid prototyping', slug: '/services/multimedia/ui-ux', category: 'Multimedia & Creative' },
      { name: 'Corporate video production', slug: '/services/multimedia/corporate-video', category: 'Multimedia & Creative' }
    ],
    faqs: [
      { question: 'What is included in brand identity development?', answer: 'Depending on scope, it can include logo design, color palettes, typography, supporting graphics, brand guidelines, and digital assets.' },
      { question: 'Can you refresh an existing brand?', answer: 'Yes. We can modernize your visual identity while preserving the recognizable elements that matter to your organization.' },
      { question: 'Do you create brand guidelines?', answer: 'Yes. We can document logo usage, colors, typography, graphic styles, and practical application standards.' },
      { question: 'Can you create assets for different digital channels?', answer: 'Yes. We can prepare coordinated assets for websites, social media, campaigns, presentations, and other agreed channels.' },
      { question: 'What should we provide before starting?', answer: 'Share your brand objectives, target audience, current identity assets, reference examples, and intended applications.' }
    ]
  },

  // =========================================================================
  // 3. UI/UX DESIGN & RAPID PROTOTYPING
  // =========================================================================
  'ui-ux': {
    slug: 'ui-ux',
    title: 'UI/UX design & rapid prototyping',
    category: 'Multimedia & Creative',
    tagline: 'Human-centered digital interfaces, interactive prototypes, and scalable design systems.',
    heroHeading: 'Design digital experiences around real user needs',
    heroSubheading: 'Intuitive user journeys, interactive prototypes, and scalable design systems',
    heroDescription: 'Create intuitive digital experiences that connect user needs with business objectives. HexaLearn transforms product ideas into structured user journeys, polished interfaces, interactive prototypes, and reusable design systems that support efficient development.',
    businessProblem: {
      heading: 'Mitigating development rework caused by untested user flows and clunky interfaces',
      description: 'Building software without validated UI/UX leads to high abandonment, low user adoption, and costly engineering rewrites during late development phases.',
      painPoints: [
        'Complex enterprise portals with confusing information architecture that frustrates daily users.',
        'High development costs and delays resulting from changing requirements after coding begins.',
        'Inconsistent UI components across fragmented web and mobile applications.',
        'Inaccessible digital interfaces that fail accessibility compliance standards.'
      ]
    },
    whatWeProvide: {
      heading: 'User-centered experience design',
      description: 'Making every digital interaction more intuitive, reducing friction, and connecting business goals with seamless usability.',
      offerings: [
        {
          title: 'User journeys & information architecture',
          desc: 'Organize content, functional tasks, and navigation flows around real user mental models.',
          deliverables: ['User journey maps', 'Sitemaps & taxonomy blueprints', 'Task flow diagrams'],
          milestone: 'Information architecture sign-off'
        },
        {
          title: 'Wireframes & interface design',
          desc: 'Establish page layout, visual hierarchy, responsive structure, and high-fidelity UI presentation.',
          deliverables: ['Low-fidelity wireframe flows', 'High-fidelity UI mockups', 'Responsive screen layouts'],
          milestone: 'Interface visual design approval'
        },
        {
          title: 'Interactive prototypes',
          desc: 'Demonstrate complex workflows and tactile interactions before writing a single line of production code.',
          deliverables: ['Clickable Figma prototypes', 'Micro-interaction animations', 'Stakeholder validation demos'],
          milestone: 'Prototype interaction sign-off'
        },
        {
          title: 'Responsive web & mobile design',
          desc: 'Adapt user experiences seamlessly across desktop, tablet, mobile viewports, and specialized devices.',
          deliverables: ['Mobile-first design specifications', 'Tablet breakpoint layouts', 'Touch-target ergonomics specs'],
          milestone: 'Multi-device responsive validation'
        },
        {
          title: 'Design systems',
          desc: 'Build reusable UI components, visual design tokens, and comprehensive interface documentation for development squads.',
          deliverables: ['Component library (Figma)', 'Design tokens (JSON/CSS)', 'UI component documentation'],
          milestone: 'Design system handoff complete'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Discover', description: 'Understand users, stakeholder objectives, user personas, and core functional requirements.' },
      { step: '02', title: 'Structure', description: 'Map user flows, information architecture, and organize content hierarchies for clarity.' },
      { step: '03', title: 'Design', description: 'Develop wireframes and transition into polished, high-fidelity interface design concepts.' },
      { step: '04', title: 'Prototype', description: 'Connect key screens into interactive user journeys to validate workflows with stakeholders.' },
      { step: '05', title: 'Refine & handoff', description: 'Incorporate user feedback and prepare pixel-perfect design specifications for development teams.' }
    ],
    standardsAndTech: {
      standards: ['WCAG, ADA, and 508 compliance', 'Design Tokens (W3C Community Group)', 'Atomic Design Principles', 'ISO 9241-210 Ergonomics'],
      platforms: ['Figma', 'FigJam', 'Adobe XD', 'InVision', 'Storybook', 'Zeplin']
    },
    useCases: [
      { sector: 'FinTech Banking', scenario: 'Corporate Treasury Portal UI/UX Redesign & Prototype', impact: 'Reduced user task completion time by 44% and eliminated usability errors in fund transfers.' },
      { sector: 'Enterprise EdTech', scenario: 'Global Student Assessment Dashboard & Design System', impact: 'Unified 12 educational web apps under one scalable design system.' }
    ],
    relatedServices: [
      { name: 'Custom software development', slug: '/services/software/custom-software', category: 'Software Engineering' },
      { name: 'Web application development', slug: '/services/software/web-applications', category: 'Software Engineering' },
      { name: 'Graphic design & visual identity', slug: '/services/multimedia/graphic-design', category: 'Multimedia & Creative' }
    ],
    faqs: [
      { question: 'What is included in UI/UX design?', answer: 'Services can include user journeys, information architecture, wireframes, interface design, interactive prototypes, and developer handoff.' },
      { question: 'Why use rapid prototyping?', answer: 'Prototypes help teams validate concepts, explore interactions, and identify usability concerns before development begins.' },
      { question: 'Can you design both web and mobile applications?', answer: 'Yes. We can design responsive websites, mobile applications, enterprise portals, and SaaS interfaces.' },
      { question: 'Do you create reusable design systems?', answer: 'Yes. Depending on scope, we can develop reusable components, typography and color tokens, interaction patterns, and design documentation.' },
      { question: 'Can you hand designs over to our development team?', answer: 'Yes. We can provide organized design files, component specifications, interaction guidance, and supporting assets.' }
    ]
  },

  // =========================================================================
  // 4. eLEARNING MEDIA PRODUCTION
  // =========================================================================
  'elearning-media': {
    slug: 'elearning-media',
    title: 'eLearning media production',
    category: 'Multimedia & Creative',
    tagline: 'Custom vector illustration, rich interactive media, and engaging educational graphics.',
    heroHeading: 'Turn learning content into engaging digital experiences',
    heroSubheading: 'Instructional graphics, screen demonstrations, and multimedia designed for retention',
    heroDescription: 'Transform instructional content into meaningful visual experiences that support understanding, retention, and learner engagement. HexaLearn creates learning media aligned with instructional objectives, learner needs, and the intended delivery environment.',
    businessProblem: {
      heading: 'Replacing generic stock visuals with purpose-built learning graphics',
      description: 'Generic stock photography and amateur illustrations dilute enterprise credibility, fail to communicate proprietary processes, and alienate global learners.',
      painPoints: [
        'Stock imagery looks generic, unnatural, and disconnected from corporate reality.',
        'Inconsistent visual styles across different training modules create learner confusion.',
        'Overly heavy image and media files that slow down mobile course loading speeds.',
        'Visuals that distract from learning outcomes rather than reinforcing instructional goals.'
      ]
    },
    whatWeProvide: {
      heading: 'Media designed for learning',
      description: 'Well-designed learning media supports the instructional message, helping learners interpret information, follow processes, and connect ideas.',
      offerings: [
        {
          title: 'Instructional graphics',
          desc: 'Custom vector illustrations and diagrams that clarify concepts, steps, relationships, and key information.',
          deliverables: ['Custom character libraries', 'Technical isometric schematics', 'Scalable SVG vector graphics'],
          milestone: 'Instructional graphics style sign-off'
        },
        {
          title: 'Infographics & visual summaries',
          desc: 'Organize complex curriculum topics into accessible, high-retention visual explanations and job aids.',
          deliverables: ['Course summary infographics', 'Quick-reference job aids', 'Process flow summaries'],
          milestone: 'Visual summary layout approval'
        },
        {
          title: 'Screen demonstrations',
          desc: 'Show software workflows, technical procedures, and practical task sequences with clear visual callouts.',
          deliverables: ['Software capture walkthroughs', 'Interactive procedural overlays', 'Annotated software guides'],
          milestone: 'Screen capture accuracy sign-off'
        },
        {
          title: 'Scenario-based visuals',
          desc: 'Support workplace situations, decision-making branching, and applied practical training scenarios.',
          deliverables: ['Branching scenario character sets', 'Workplace context illustrations', 'Decision-point visual prompts'],
          milestone: 'Scenario visual fidelity verification'
        },
        {
          title: 'Audio & video assets',
          desc: 'Integrate native voice narration, sound effects, and supporting video into cohesive digital courseware.',
          deliverables: ['Studio-mastered voiceover tracks', 'Clean VTT/SRT subtitles', 'Background audio balancing'],
          milestone: 'Audio/video mastering approval'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Understand', description: 'Review learning objectives, target learner demographics, course structure, and LMS delivery environments.' },
      { step: '02', title: 'Plan', description: 'Identify the most appropriate media types, visual styles, and asset requirements aligned with instructional goals.' },
      { step: '03', title: 'Produce', description: 'Develop vector graphics, screen demonstrations, voiceover narration, and supporting interactive assets.' },
      { step: '04', title: 'Review', description: 'Validate technical accuracy, WCAG, ADA, and 508 compliance, and visual consistency with the course.' },
      { step: '05', title: 'Deliver', description: 'Supply approved media in optimized, lightweight formats engineered for the target learning platform.' }
    ],
    standardsAndTech: {
      standards: ['SCORM 1.2/2004 & xAPI', 'WCAG, ADA, and 508 compliance', 'Audio EBU R128 Standards', 'SVG Vector Optimization'],
      platforms: ['Adobe Illustrator', 'Figma', 'Adobe Audition', 'Camtasia', 'Articulate Storyline', 'Adobe After Effects']
    },
    useCases: [
      { sector: 'Global Retail Enterprise', scenario: 'Brand Identity & Custom Character Library for 80 Modules', impact: 'Unified visual branding across 4 geographic regions with 40% reduction in course asset sizes.' },
      { sector: 'Automotive Manufacturing', scenario: 'Technical Procedural Graphics & Screen Demonstrations', impact: 'Achieved 96% first-time pass rate on assembly floor equipment certification.' }
    ],
    relatedServices: [
      { name: 'Custom learning development', slug: '/services/elearning/custom-elearning', category: 'eLearning & LXD' },
      { name: 'Motion graphics & visual FX', slug: '/services/multimedia/motion-graphics', category: 'Multimedia & Creative' },
      { name: '2D character animation', slug: '/services/multimedia/2d-animation', category: 'Multimedia & Creative' }
    ],
    faqs: [
      { question: 'What types of eLearning media do you produce?', answer: 'We produce instructional graphics, infographics, screen demonstrations, scenario visuals, narration, and other learning media.' },
      { question: 'Can you work with existing course content?', answer: 'Yes. We can work from approved scripts, storyboards, presentations, subject matter content, and existing learning materials.' },
      { question: 'Can media be aligned with instructional objectives?', answer: 'Yes. We align visual and multimedia choices with learning outcomes, learner profiles, and course structure.' },
      { question: 'Can you support localization?', answer: 'Yes. Depending on scope, we can support language adaptations, subtitles, narration, and visual adjustments for different audiences.' },
      { question: 'What do you need to begin?', answer: 'We typically need learning objectives, target audience details, source content, preferred formats, platform requirements, and timelines.' }
    ]
  },

  // =========================================================================
  // 5. MOTION GRAPHICS & VISUAL FX
  // =========================================================================
  'motion-graphics': {
    slug: 'motion-graphics',
    title: 'Motion graphics & visual FX',
    category: 'Multimedia & Creative',
    tagline: 'Dynamic kinetic typography, UI animations, and high-impact visual storytelling.',
    heroHeading: 'Bring ideas to life through motion and visual effects',
    heroSubheading: 'Purposeful animation, kinetic typography, and motion-led storytelling',
    heroDescription: 'Make information more dynamic through purposeful animation, kinetic typography, visual effects, and motion-led storytelling. HexaLearn creates motion content that strengthens communication, clarifies concepts, and brings visual identities to life.',
    businessProblem: {
      heading: 'Simplifying complex, abstract data and technical concepts through motion',
      description: 'Static slides and dry voiceovers fail to explain intricate business models, data flows, and abstract technical concepts to busy stakeholders and learners.',
      painPoints: [
        'High cognitive drop-off during data-heavy executive presentations.',
        'Difficulty explaining multi-step cloud data flows or financial algorithms with static diagrams.',
        'Lack of dynamic visual polish in digital product marketing and software demos.',
        'Inability to repurpose corporate messages across high-engagement social and web channels.'
      ]
    },
    whatWeProvide: {
      heading: 'Motion that makes an impact',
      description: 'Motion can direct attention, reveal relationships, and help audiences understand ideas that are difficult to communicate through static visuals alone.',
      offerings: [
        {
          title: 'Motion graphics',
          desc: 'Animate complex concepts, business processes, architecture diagrams, and visual narratives with fluid pacing.',
          deliverables: ['4K/1080p rendered motion videos', 'Transparent Lottie JSON animations', 'Modular video graphic packages'],
          milestone: 'Motion design & animation sign-off'
        },
        {
          title: 'Kinetic typography',
          desc: 'Bring key corporate messages, executive quotes, and text-led storytelling to life through dynamic type movement.',
          deliverables: ['Kinetic typography promos', 'Keynote animated title sequences', 'Social media kinetic quotes'],
          milestone: 'Typography pacing & easing approval'
        },
        {
          title: 'Logo & brand animation',
          desc: 'Create animated brand identifiers, video bumpers, lower-thirds, and branded transition packages.',
          deliverables: ['Animated brand idents', 'Broadcast lower-thirds templates', 'Seamless branded video transitions'],
          milestone: 'Brand motion identity approval'
        },
        {
          title: 'Visual effects & compositing',
          desc: 'Integrate and enhance visual elements within filmed footage, adding polish, tracking, and graphic callouts.',
          deliverables: ['Screen replacements & HUD overlays', 'Motion tracking & callout pins', 'Color grading and visual polish'],
          milestone: 'VFX compositing review complete'
        },
        {
          title: 'Data & process animation',
          desc: 'Explain complex information and multi-step workflows through structured movement and clear visual sequencing.',
          deliverables: ['Animated process flow diagrams', 'Interactive financial data sequences', 'Infographic motion charts'],
          milestone: 'Process animation validation sign-off'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Brief', description: 'Define the communication objective, target audience, delivery platforms, and brand guidelines.' },
      { step: '02', title: 'Concept', description: 'Establish the visual style, motion storyboard, color palette, and kinetic pacing direction.' },
      { step: '03', title: 'Animate', description: 'Develop fluid motion sequences, keyframe curves, visual effects, and synchronized sound design.' },
      { step: '04', title: 'Refine', description: 'Review timing, transitions, text readability, visual effects, and client feedback rounds.' },
      { step: '05', title: 'Deliver', description: 'Export approved motion content according to required specifications in MP4, WebM, ProRes, or Lottie JSON.' }
    ],
    standardsAndTech: {
      standards: ['4K/60 FPS Master Quality', 'Lottie Web Animation Standards', 'Apple ProRes 422/H.264/H.265', 'WCAG, ADA, and 508 compliance'],
      platforms: ['Adobe After Effects', 'Cinema 4D', 'Lottie / Bodymovin', 'Adobe Premiere Pro', 'DaVinci Resolve']
    },
    useCases: [
      { sector: 'Cybersecurity Enterprise', scenario: 'Zero-Trust Architecture Explainer Motion Graphic', impact: 'Achieved 4x higher social engagement and 85% full-video completion rate.' },
      { sector: 'FinTech Platform', scenario: 'Web Lottie Animations for Mobile App Onboarding', impact: 'Reduced app onboarding drop-off by 32% with sub-100KB vector animation files.' }
    ],
    relatedServices: [
      { name: 'Animated explainer videos', slug: '/services/multimedia/explainer-videos', category: 'Multimedia & Creative' },
      { name: '3D product & industrial animation', slug: '/services/multimedia/3d-animation', category: 'Multimedia & Creative' },
      { name: 'Graphic design & visual identity', slug: '/services/multimedia/graphic-design', category: 'Multimedia & Creative' }
    ],
    faqs: [
      { question: 'What are motion graphics used for?', answer: 'They can explain concepts, animate typography, visualize data, introduce brands, and enhance marketing, corporate, or learning videos.' },
      { question: 'Can you animate our logo and brand elements?', answer: 'Yes. We can create logo animations, branded transitions, animated titles, and supporting motion assets.' },
      { question: 'Do you provide visual effects and compositing?', answer: 'Yes. Depending on the brief, we can integrate visual elements, enhance footage, and create composited effects.' },
      { question: 'Can motion graphics support eLearning?', answer: 'Yes. Animated diagrams, workflows, and technical concepts can help learners follow information more clearly.' },
      { question: 'Which formats can you deliver?', answer: 'We can deliver agreed video formats and digital assets based on the intended platform and production requirements.' }
    ]
  },

  // =========================================================================
  // 6. ANIMATED EXPLAINER VIDEOS
  // =========================================================================
  'explainer-videos': {
    slug: 'explainer-videos',
    title: 'Animated explainer videos',
    category: 'Multimedia & Creative',
    tagline: 'Compelling 60–90 second animated videos that drive rapid comprehension and buy-in.',
    heroHeading: 'Explain complex ideas with stories people understand',
    heroSubheading: 'Structured scripting, visual storytelling, and animation for rapid comprehension',
    heroDescription: 'Turn complex products, services, processes, and concepts into clear visual stories. HexaLearn combines structured scripting, visual storytelling, animation, and narration to help audiences understand your message quickly and confidently.',
    businessProblem: {
      heading: 'Engaging busy decision-makers and learners in under 90 seconds',
      description: 'Long technical whitepapers and complex slide decks rarely get read. Enterprises need concise, memorable visual stories to explain new initiatives, products, and organizational changes.',
      painPoints: [
        'Low prospect engagement with dense text-heavy marketing and product pages.',
        'Confusion among employees regarding new internal transformation initiatives and software rollouts.',
        'High cost and scheduling complexity of coordinating multi-city live-action video shoots.',
        'Difficulty demonstrating digital software workflows and abstract business value propositions.'
      ]
    },
    whatWeProvide: {
      heading: 'Explainer videos for every message',
      description: 'The right story helps audiences understand what matters, why it matters, and what to do next.',
      offerings: [
        {
          title: 'Product explainers',
          desc: 'Communicate product features, operational benefits, and practical use cases with punchy storytelling.',
          deliverables: ['Two-column production script', 'Illustrated visual storyboard', 'Broadcast-quality 4K/1080p video'],
          milestone: 'Product narrative & script approval'
        },
        {
          title: 'Service explainers',
          desc: 'Show how your enterprise services work and illustrate the concrete business value they deliver.',
          deliverables: ['Service workflow animations', 'Customer value journey cuts', 'Social media teaser clips'],
          milestone: 'Service workflow storyboard sign-off'
        },
        {
          title: 'Process & workflow videos',
          desc: 'Break down complex corporate steps, SOPs, and system integrations into understandable visual sequences.',
          deliverables: ['Step-by-step process animations', 'Software walkthrough sequences', 'Job-aid companion video cuts'],
          milestone: 'Process accuracy verification'
        },
        {
          title: 'Learning explainers',
          desc: 'Reinforce educational concepts, compliance principles, and workplace skills through memorable animated stories.',
          deliverables: ['Curriculum-aligned explainers', 'Interactive LMS video modules', 'Multi-language subtitle tracks'],
          milestone: 'Pedagogical alignment approval'
        },
        {
          title: 'Corporate & brand stories',
          desc: 'Communicate strategic organizational vision, annual milestones, and culture through engaging visual narratives.',
          deliverables: ['Brand vision animated films', 'Investor & stakeholder summaries', 'Internal launch announcement videos'],
          milestone: 'Executive narrative sign-off'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Discover', description: 'Define the target audience, communication objective, key value proposition, and distribution channels.' },
      { step: '02', title: 'Script', description: 'Organize the narrative structure around Hook → Problem → Solution → Call to Action.' },
      { step: '03', title: 'Storyboard', description: 'Plan scenes, character actions, visual metaphors, transitions, and voiceover pacing.' },
      { step: '04', title: 'Animate & produce', description: 'Develop bespoke vector visuals, character movement, voice talent recording, and sound design.' },
      { step: '05', title: 'Review & deliver', description: 'Refine the animation based on feedback and deliver final master video files in required aspect ratios.' }
    ],
    standardsAndTech: {
      standards: ['1080p & 4K Master Exports', 'Stereo & 5.1 Surround Sound', 'Closed Captioning CEA-608 & VTT', 'WCAG, ADA, and 508 compliance'],
      platforms: ['Adobe After Effects', 'Illustrator', 'Adobe Audition', 'DaVinci Resolve', 'Frame.io']
    },
    useCases: [
      { sector: 'Enterprise SaaS', scenario: 'Product Launch Explainer Video for Homepage & Demo', impact: '48% increase in demo request conversions within 60 days of launch.' },
      { sector: 'Insurance & BFSI', scenario: 'Policyholder Digital Claims Process Explainer Video', impact: '38% reduction in customer support call inquiries regarding claims filing.' }
    ],
    relatedServices: [
      { name: 'Motion graphics & visual FX', slug: '/services/multimedia/motion-graphics', category: 'Multimedia & Creative' },
      { name: '2D character animation', slug: '/services/multimedia/2d-animation', category: 'Multimedia & Creative' },
      { name: 'Corporate video production', slug: '/services/multimedia/corporate-video', category: 'Multimedia & Creative' }
    ],
    faqs: [
      { question: 'What is an animated explainer video?', answer: 'It is a visual narrative that uses animation, narration, and storytelling to explain a product, service, process, or concept.' },
      { question: 'Can you help develop the script?', answer: 'Yes. We can help structure the message and develop a script based on your objectives, source information, and audience.' },
      { question: 'Which animation styles can you provide?', answer: 'Options may include 2D animation, motion graphics, character animation, and 3D visualization, depending on the project.' },
      { question: 'Can explainer videos support sales and training?', answer: 'Yes. They can communicate product value, explain workflows, introduce services, and support learning or onboarding.' },
      { question: 'Can videos be adapted for different platforms?', answer: 'Yes. We can prepare agreed versions with suitable aspect ratios, durations, captions, and export specifications.' }
    ]
  },

  // =========================================================================
  // 7. 2D CHARACTER ANIMATION
  // =========================================================================
  '2d-animation': {
    slug: '2d-animation',
    title: '2D character animation',
    category: 'Multimedia & Creative',
    tagline: 'Expressive character design, relatable storytelling, and fluid frame-by-frame animation.',
    heroHeading: 'Create memorable stories with 2D character animation',
    heroSubheading: 'Expressive characters, crafted movement, and scenario-driven storytelling',
    heroDescription: 'Bring ideas, scenarios, and stories to life through expressive characters and carefully crafted movement. HexaLearn develops character-driven animation for learning, product communication, workplace scenarios, and brand storytelling.',
    businessProblem: {
      heading: 'Making technical, legal, and compliance content relatable and human',
      description: 'Abstract policies and technical guidelines often feel impersonal and dry. Relatable characters allow organizations to humanize challenging workplace situations and drive empathy.',
      painPoints: [
        'Learners disengaging from text-heavy compliance policies and HR guidelines.',
        'Difficulty illustrating nuanced human conflicts and ethical workplace dilemmas.',
        'High cost of hiring live actors and location crews for recurring scenario videos.',
        'Inconsistent character art styles that look disconnected from the corporate brand identity.'
      ]
    },
    whatWeProvide: {
      heading: 'Characters that connect with audiences',
      description: 'Characters help audiences connect with unfamiliar concepts, understand situations, and follow stories in an engaging, memorable way.',
      offerings: [
        {
          title: 'Custom character design',
          desc: 'Develop original character model sheets, poses, wardrobe variations, and expressive facial palettes.',
          deliverables: ['Turnaround model sheets', 'Expression & gesture sheets', 'Brand-aligned character rigs'],
          milestone: 'Character design & style approval'
        },
        {
          title: 'Character animation',
          desc: 'Animate gestures, lip-sync, expressive eyes, and dynamic physical interactions with fluid easing.',
          deliverables: ['Phoneme-accurate lip-sync', 'Fluid character walk/action cycles', 'Full-scene character animation'],
          milestone: 'Animation pencil test & blocking sign-off'
        },
        {
          title: 'Scenario-based animation',
          desc: 'Illustrate real workplace situations, branching choices, customer service interactions, and compliance scenarios.',
          deliverables: ['Branching decision video clips', 'Realistic dialogue animations', 'Workplace environment art'],
          milestone: 'Scenario realism & dialogue approval'
        },
        {
          title: 'Educational animation',
          desc: 'Explain academic concepts and corporate training modules through character-led visual demonstrations.',
          deliverables: ['Educational character sequences', 'Concept demonstration vignettes', 'LMS-compatible video assets'],
          milestone: 'Instructional accuracy sign-off'
        },
        {
          title: 'Branded character content',
          desc: 'Create recurring mascot characters and animated asset libraries for continuous enterprise communication.',
          deliverables: ['Brand mascot animation library', 'Stickers and UI reaction assets', 'Social media animated loops'],
          milestone: 'Mascot branding suite delivery'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Concept', description: 'Define the narrative arc, target audience demographics, emotional tone, and character roles.' },
      { step: '02', title: 'Design', description: 'Establish character appearance, wardrobe, color palette, expressions, and model turnarounds.' },
      { step: '03', title: 'Storyboard', description: 'Plan scene-by-scene framing, character blocking, voice dialogue timing, and transitions.' },
      { step: '04', title: 'Animate', description: 'Rig characters, animate fluid movements, keyframe expressions, and synchronize phoneme lip-sync.' },
      { step: '05', title: 'Finalize', description: 'Integrate studio narration and background sound design, perform quality review, and deliver master files.' }
    ],
    standardsAndTech: {
      standards: ['1080p & 4K Animation Standards', '24/30/60 FPS Framing', 'WCAG Subtitle Compliance', 'Broadcast Audio Standards'],
      platforms: ['Adobe Animate', 'After Effects', 'Toon Boom Harmony', 'Illustrator', 'Adobe Audition']
    },
    useCases: [
      { sector: 'Global Banking & BFSI', scenario: 'Anti-Money Laundering (AML) Compliance Branching Scenarios', impact: '92% course completion rate and zero compliance audit violations across 15,000 employees.' },
      { sector: 'Hospitality & Travel', scenario: 'Customer Conflict De-escalation Animated Training Series', impact: '24% drop in customer escalations within 3 months of frontline rollout.' }
    ],
    relatedServices: [
      { name: 'Animated explainer videos', slug: '/services/multimedia/explainer-videos', category: 'Multimedia & Creative' },
      { name: 'eLearning media production', slug: '/services/multimedia/elearning-media', category: 'Multimedia & Creative' },
      { name: 'Motion graphics & visual FX', slug: '/services/multimedia/motion-graphics', category: 'Multimedia & Creative' }
    ],
    faqs: [
      { question: 'What is 2D character animation used for?', answer: 'It can support eLearning, explainer videos, workplace scenarios, product education, and branded storytelling.' },
      { question: 'Can you create custom characters?', answer: 'Yes. We can develop original character designs, expressions, poses, and visual styles based on your project brief.' },
      { question: 'Can characters match our brand identity?', answer: 'Yes. Character appearance, colors, tone, and presentation can be aligned with your brand guidelines and target audience.' },
      { question: 'Can you animate dialogue and workplace scenarios?', answer: 'Yes. We can coordinate character movement, expressions, gestures, and dialogue timing around an approved script.' },
      { question: 'What do you need to start?', answer: 'A script or concept, target audience, preferred visual style, character references, and intended video format help define the production direction.' }
    ]
  },

  // =========================================================================
  // 8. 3D PRODUCT & INDUSTRIAL ANIMATION
  // =========================================================================
  '3d-animation': {
    slug: '3d-animation',
    title: '3D product & industrial animation',
    category: 'Multimedia & Creative',
    tagline: 'High-precision 3D CAD modeling, exploded assemblies, and industrial simulation.',
    heroHeading: 'Visualize products and industrial processes in 3D',
    heroSubheading: 'Reveal internal mechanisms, component relationships, and complex workflows',
    heroDescription: 'Reveal the details behind products, machinery, and complex processes through high-quality 3D visualization and animation. HexaLearn helps organizations communicate product design, component relationships, assembly sequences, and technical workflows through clear visual demonstrations.',
    businessProblem: {
      heading: 'Visualizing internal mechanisms, plant machinery, and hazardous operations',
      description: 'Physical equipment cannot always be safely filmed, disassembled, or transported for client demos or workforce training without shutting down production lines.',
      painPoints: [
        'Impossible to film internal fluid dynamics, engine combustion, or microscopic components physically.',
        'High financial risk and plant downtime required to stage live training on heavy industrial equipment.',
        'CAD files that are too dense and unrendered for non-engineering stakeholders to understand.',
        'Need to demonstrate unreleased physical products before commercial manufacturing begins.'
      ]
    },
    whatWeProvide: {
      heading: 'See beyond the surface',
      description: '3D animation makes it possible to present internal views, micro-mechanisms, and hazardous workflows that cannot be captured with conventional cameras.',
      offerings: [
        {
          title: 'Product visualization',
          desc: 'Present product form, ergonomic features, material finishes, and functional utility in photorealistic detail.',
          deliverables: ['Photorealistic 3D product renders', '360-degree interactive product spins', 'Marketing launch video sequences'],
          milestone: '3D model topology & material approval'
        },
        {
          title: 'Exploded-view animation',
          desc: 'Illustrate component hierarchies, internal parts, fasteners, and assembly sequences with cinematic clarity.',
          deliverables: ['Exploded assembly animations', 'Component callout renders', 'Interactive parts catalog videos'],
          milestone: 'Assembly sequence & parts verification'
        },
        {
          title: 'Industrial process animation',
          desc: 'Visualize heavy machinery operation, automated robotic cells, pipeline flows, and factory production lines.',
          deliverables: ['Factory floor process simulations', 'Material handling animations', 'Safety zone visual walkthroughs'],
          milestone: 'Process engineering accuracy sign-off'
        },
        {
          title: 'Technical demonstrations',
          desc: 'Explain internal gearboxes, electronic schematics, hydraulic circuits, and engineering concepts clearly.',
          deliverables: ['Cross-section cutaway animations', 'Fluid & airflow dynamic simulations', 'Technical feature deep-dives'],
          milestone: 'Cross-section cutaway review complete'
        },
        {
          title: 'Training & instructional animation',
          desc: 'Support maintenance training, troubleshooting procedures, and EHS protocols with risk-free 3D simulations.',
          deliverables: ['Procedural maintenance animations', 'LMS interactive 3D video cuts', 'Hazard warning visual guides'],
          milestone: 'Training procedural sign-off'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Assess', description: 'Review CAD files (STEP, IGES, SolidWorks), technical drawings, reference photography, and project objectives.' },
      { step: '02', title: 'Plan', description: 'Define the shot list, level of mechanical detail, camera trajectories, and animation timeline.' },
      { step: '03', title: 'Model & prepare', description: 'Clean geometry, optimize polygons, rig mechanical linkages, and apply physically based rendering (PBR) materials.' },
      { step: '04', title: 'Animate & render', description: 'Animate movements, configure realistic studio lighting, and render final sequences in 4K resolution.' },
      { step: '05', title: 'Validate & deliver', description: 'Review technical engineering details with SMEs and deliver master video files and web-ready assets.' }
    ],
    standardsAndTech: {
      standards: ['CAD/STEP/IGES Conversion', 'Physically Based Rendering (PBR)', '4K/UHD Master Quality', 'ACES Color Management'],
      platforms: ['Autodesk Maya', 'Cinema 4D', 'Blender', 'KeyShot', 'Adobe After Effects', 'Redshift / Octane']
    },
    useCases: [
      { sector: 'Automotive & Heavy Equipment', scenario: '3D Exploded View Engine Assembly & Transmission Animation', impact: 'Trained 4,200 technicians globally before physical equipment delivery with zero training injuries.' },
      { sector: 'Medical Device Manufacturing', scenario: 'Micro-Surgical Device 3D Mechanism Demonstration Video', impact: 'Accelerated hospital procurement review cycles by 40% with clear anatomical visualization.' }
    ],
    relatedServices: [
      { name: 'Motion graphics & visual FX', slug: '/services/multimedia/motion-graphics', category: 'Multimedia & Creative' },
      { name: 'Animated explainer videos', slug: '/services/multimedia/explainer-videos', category: 'Multimedia & Creative' },
      { name: 'Corporate video production', slug: '/services/multimedia/corporate-video', category: 'Multimedia & Creative' }
    ],
    faqs: [
      { question: 'What is 3D product and industrial animation used for?', answer: 'It can demonstrate product features, visualize machinery, explain assembly, illustrate industrial processes, and support technical training.' },
      { question: 'Can you work from CAD files or technical drawings?', answer: 'Yes. We can assess available CAD files, drawings, reference images, and technical documentation to determine the modeling requirements.' },
      { question: 'Can you create exploded-view animations?', answer: 'Yes. Where the source geometry and technical information permit, we can animate components separating and reassembling to explain product structure.' },
      { question: 'Can 3D animation support industrial training?', answer: 'Yes. It can visualize equipment operation, procedures, component relationships, and processes that may be difficult to film directly.' },
      { question: 'What affects project time and cost?', answer: 'Model complexity, accuracy requirements, animation duration, scene detail, rendering needs, and revision scope all influence the estimate.' }
    ]
  },

  // =========================================================================
  // 9. CORPORATE VIDEO PRODUCTION
  // =========================================================================
  'corporate-video': {
    slug: 'corporate-video',
    title: 'Corporate video production',
    category: 'Multimedia & Creative',
    tagline: 'Broadcast-quality executive interviews, company culture films, and live-action training.',
    heroHeading: 'Tell your corporate story with confidence and clarity',
    heroSubheading: 'High-end executive keynotes, authentic culture films, and live-action production',
    heroDescription: 'Communicate your organization\'s expertise, people, culture, and capabilities through purposeful corporate video. HexaLearn supports video development from concept and scripting through production and final delivery, helping businesses communicate consistently with employees, customers, and stakeholders.',
    businessProblem: {
      heading: 'Communicating executive vision and authentic workplace reality with high production value',
      description: 'Authentic human leadership communication requires professional production. Poor lighting, muddy audio, and amateur editing undermine enterprise authority and brand perception.',
      painPoints: [
        'Low-quality video production undermining internal executive town halls and client trust.',
        'High cost and logistical complexity of coordinating multi-city filming shoots across global hubs.',
        'Inefficient post-production editing cycles delaying critical product and policy announcements.',
        'Inability to produce localized subtitle and language variations for global workforces.'
      ]
    },
    whatWeProvide: {
      heading: 'Video content for business communication',
      description: 'Corporate video makes business messages more personal, accessible, and engaging across internal and external communication channels.',
      offerings: [
        {
          title: 'Corporate profile videos',
          desc: 'Cinematic company overview videos presenting your mission, global scale, capabilities, and values.',
          deliverables: ['Main corporate brand film', 'Website hero video loops', 'Shortened investor summary cuts'],
          milestone: 'Corporate narrative & storyboard approval'
        },
        {
          title: 'Leadership & executive videos',
          desc: 'Executive keynotes, strategic town hall messages, and CEO communications filmed with multi-camera authority.',
          deliverables: ['4K executive interviews', 'Teleprompter-assisted speeches', 'B-roll workplace footage integration'],
          milestone: 'Executive filming & message approval'
        },
        {
          title: 'Product & service videos',
          desc: 'Demonstrate physical products, digital software, and service solutions with compelling real-world customer stories.',
          deliverables: ['Client testimonial case studies', 'Product capability walkthroughs', 'Sales enablement video assets'],
          milestone: 'Customer testimonial edit sign-off'
        },
        {
          title: 'Employee communication videos',
          desc: 'Support corporate announcements, company restructuring, HR policies, and new employee onboarding programs.',
          deliverables: ['Onboarding welcome videos', 'Internal transformation briefings', 'Company policy visual summaries'],
          milestone: 'Internal communications review sign-off'
        },
        {
          title: 'Event & culture videos',
          desc: 'Capture international business conferences, corporate culture milestones, awards, and employee celebrations.',
          deliverables: ['Event highlight sizzle reels', 'Recruitment culture films', 'Social media recap videos'],
          milestone: 'Event recap delivery approval'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Brief', description: 'Define the communication purpose, target audience, core messages, filming logistics, and timeline.' },
      { step: '02', title: 'Plan', description: 'Develop the concept, script, storyboard, shoot schedule, crew coordination, and location call sheets.' },
      { step: '03', title: 'Produce', description: 'Execute professional 4K cinema filming with certified directors, lighting technicians, and audio engineers.' },
      { step: '04', title: 'Edit', description: 'Refine footage with precision pacing, DaVinci Resolve color grading, motion lower-thirds, and sound design.' },
      { step: '05', title: 'Deliver', description: 'Prepare approved videos in required broadcast formats, aspect ratios, and web/LMS encodings.' }
    ],
    standardsAndTech: {
      standards: ['4K ProRes 422 HQ / H.264 / H.265', 'ACES / Rec.709 Color Science', 'EBU R128 Broadcast Audio Standards', 'CEA-608 & VTT Captions'],
      platforms: ['Blackmagic Cinema / Sony FX', 'DaVinci Resolve Studio', 'Adobe Premiere Pro', 'Frame.io', 'Sennheiser Wireless Audio']
    },
    useCases: [
      { sector: 'Global Financial Services', scenario: 'Annual Executive Leadership Global Keynote & Town Hall', impact: 'Broadcasted to 35,000 employees globally across 18 time zones with 94% positive rating.' },
      { sector: 'Healthcare Systems', scenario: 'Workplace Culture & Physician Recruitment Film Series', impact: '42% increase in qualified clinical applicant inquiries within 6 months.' }
    ],
    relatedServices: [
      { name: 'Animated explainer videos', slug: '/services/multimedia/explainer-videos', category: 'Multimedia & Creative' },
      { name: 'Audio/video post-production', slug: '/services/multimedia/post-production', category: 'Multimedia & Creative' },
      { name: 'AI-powered video production', slug: '/services/multimedia/ai-video', category: 'Multimedia & Creative' }
    ],
    faqs: [
      { question: 'What types of corporate videos do you produce?', answer: 'We support corporate profiles, leadership messages, employee communication, product demonstrations, training videos, and event highlights.' },
      { question: 'Can you help with scripting and pre-production?', answer: 'Yes. Depending on scope, we can support concept development, scripting, storyboarding, scheduling, and production planning.' },
      { question: 'Can you work with existing footage?', answer: 'Yes. Existing footage can be assessed for editing, enhancement, graphics, audio refinement, and final delivery.' },
      { question: 'Can videos follow our corporate brand guidelines?', answer: 'Yes. We can align graphics, titles, colors, typography, and other visual elements with your approved brand standards.' },
      { question: 'What should we prepare before starting?', answer: 'Share the communication objective, target audience, key messages, available footage, filming requirements, and expected timeline.' }
    ]
  },

  // =========================================================================
  // 10. AI-POWERED VIDEO PRODUCTION
  // =========================================================================
  'ai-video': {
    slug: 'ai-video',
    title: 'AI-powered video production',
    category: 'Multimedia & Creative',
    tagline: 'AI-accelerated video synthesis, rapid visual generation, and governed human review.',
    heroHeading: 'Accelerate video production with AI-enabled creativity',
    heroSubheading: 'Emerging technologies combined with human creative direction and quality control',
    heroDescription: 'Explore new possibilities in video production with AI-assisted workflows that support creative development, visual generation, narration, and content adaptation. HexaLearn combines emerging technologies with human creative direction to produce video content aligned with your objectives, audience, and brand standards.',
    businessProblem: {
      heading: 'Scaling video asset production while controlling costs and maintaining brand safety',
      description: 'Producing large volumes of video content for varied audiences, languages, and regional markets using traditional methods is slow and resource-intensive.',
      painPoints: [
        'Prohibitive production costs when creating hundreds of micro-video variations for multi-market campaigns.',
        'Lengthy production timelines delaying fast-moving internal communications and training updates.',
        'Ungoverned AI generation creating hallucinated visual artifacts, copyright risks, and off-brand outputs.',
        'Difficulty localizing video narration across 20+ languages efficiently and authentically.'
      ]
    },
    whatWeProvide: {
      heading: 'AI-assisted video capabilities',
      description: 'Combine production efficiency with human creative control, using AI where it adds measurable value while retaining rigorous quality oversight.',
      offerings: [
        {
          title: 'AI-assisted concept development',
          desc: 'Explore visual directions, storyboard options, script variations, and rapid creative treatments.',
          deliverables: ['AI-assisted script variations', 'Visual moodboards & style options', 'Rapid storyboard concepts'],
          milestone: 'Creative direction & script sign-off'
        },
        {
          title: 'AI-generated visuals',
          desc: 'Develop suitable background visual elements, synthetic scenery, and illustrative b-roll for approved creative concepts.',
          deliverables: ['High-resolution synthetic visuals', 'AI-generated background plates', 'Visual b-roll library'],
          milestone: 'Visual consistency & licensing review'
        },
        {
          title: 'AI-assisted narration',
          desc: 'Explore studio-grade neural voice generation and narration workflows for rapid updates and high-volume modules.',
          deliverables: ['Multi-accent voice generation', 'Dynamic text-to-speech audio tracks', 'Emotion-calibrated voice pacing'],
          milestone: 'Voice fidelity & pronunciation check'
        },
        {
          title: 'Content localization',
          desc: 'Translate video scripts, generate accurate multilingual subtitles, and adapt narration for international workforces.',
          deliverables: ['Automated multilingual subtitles (SRT/VTT)', 'Lip-sync adjusted localized cuts', 'Regionalized screen text graphics'],
          milestone: 'Linguistic review & compliance approval'
        },
        {
          title: 'Video variations',
          desc: 'Develop targeted variations for different audiences, social channels, or personalized communication needs.',
          deliverables: ['Multi-format social cuts (16:9, 9:16, 1:1)', 'Persona-customized video versions', 'A/B test creative variations'],
          milestone: 'Multi-variation export verification'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Define', description: 'Establish the audience, communication purpose, key messaging, compliance parameters, and delivery specifications.' },
      { step: '02', title: 'Select', description: 'Identify suitable AI-assisted tools and workflows that enhance production while safeguarding brand standards.' },
      { step: '03', title: 'Create', description: 'Develop scripts, generate visuals, synthesize narration, and composite sequences under expert art direction.' },
      { step: '04', title: 'Review', description: 'Human-in-the-loop review for factual accuracy, visual continuity, copyright licensing, and brand fidelity.' },
      { step: '05', title: 'Deliver', description: 'Finalize approved master video content in agreed high-resolution broadcast and digital formats.' }
    ],
    standardsAndTech: {
      standards: ['Human-in-the-Loop Quality Review', 'Copyright & Commercial IP Clearance', 'WCAG, ADA, and 508 compliance', 'ISO 9001:2015 & ISO/IEC 27001:2022'],
      platforms: ['Runway Gen-3', 'Midjourney Enterprise', 'ElevenLabs Neural Audio', 'Adobe Premiere Pro', 'After Effects', 'Frame.io']
    },
    useCases: [
      { sector: 'Global Technology Enterprise', scenario: 'Multilingual Product Feature Videos Across 16 Languages', impact: 'Reduced video localization turnaround from 6 weeks to 8 days with 60% budget savings.' },
      { sector: 'Professional Services', scenario: 'Automated Microlearning Video Generation from Policy Docs', impact: 'Produced 85 compliance video modules in 3 weeks with verified human accuracy checks.' }
    ],
    relatedServices: [
      { name: 'Corporate video production', slug: '/services/multimedia/corporate-video', category: 'Multimedia & Creative' },
      { name: 'Audio/video post-production', slug: '/services/multimedia/post-production', category: 'Multimedia & Creative' },
      { name: 'AI application engineering', slug: '/services/software/ai-applications', category: 'Software Engineering' }
    ],
    faqs: [
      { question: 'How is AI used in video production?', answer: 'AI can assist with selected tasks such as script development, visual generation, narration, subtitles, localization, and content variations.' },
      { question: 'Can AI-generated videos match our brand?', answer: 'We can guide production using approved brand standards and review outputs for consistency. Results depend on the tools, source materials, and production requirements.' },
      { question: 'Does AI replace human creative review?', answer: 'No. Human oversight remains important for factual accuracy, storytelling, quality, brand suitability, and rights management.' },
      { question: 'Can AI support multilingual video production?', answer: 'Yes. Suitable workflows can support subtitles, translated content, and AI-assisted narration, subject to language quality and review requirements.' },
      { question: 'Is AI-powered video suitable for every project?', answer: 'Not always. Suitability depends on visual accuracy, content sensitivity, licensing, audience expectations, and required production quality.' }
    ]
  },

  // =========================================================================
  // 11. AUDIO/VIDEO POST-PRODUCTION
  // =========================================================================
  'post-production': {
    slug: 'post-production',
    title: 'Audio/video post-production',
    category: 'Multimedia & Creative',
    tagline: 'Precision editing, DaVinci Resolve color science, sound design, and master formatting.',
    heroHeading: 'Turn raw footage into a polished final production',
    heroSubheading: 'Precise video editing, sound refinement, color grading, and broadcast mastering',
    heroDescription: 'Transform recorded footage and audio into cohesive, professional content through precise editing, sound refinement, color correction, and visual enhancement. HexaLearn helps bring every production together with a consistent finish suited to your audience and delivery platform.',
    businessProblem: {
      heading: 'Overcoming raw footage defects, audio imbalances, and disjointed pacing',
      description: 'Raw footage often suffers from inconsistent lighting, muffled dialogue, background hiss, and rambling pacing that dulls stakeholder interest and damages perceived enterprise quality.',
      painPoints: [
        'Muffled executive audio and background room echo that makes dialogue hard to understand.',
        'Mismatched colors and exposure across different cameras during multi-camera shoots.',
        'Slow, disjointed editorial pacing that causes viewer drop-off in the first 30 seconds.',
        'Lack of branded motion graphics, captions, and professional broadcast-grade export standards.'
      ]
    },
    whatWeProvide: {
      heading: 'Refine every element',
      description: 'Post-production shapes the final viewer experience by improving narrative flow, strengthening dialogue clarity, and creating visual consistency.',
      offerings: [
        {
          title: 'Video editing',
          desc: 'Organize raw footage, trim redundant sequences, refine pacing, and build a tight, coherent corporate narrative.',
          deliverables: ['Assembly and fine-cut edits', 'Multi-camera angle switching', 'Pacing and narrative optimization'],
          milestone: 'Editorial picture lock sign-off'
        },
        {
          title: 'Audio cleanup & mixing',
          desc: 'Eliminate background hum, clarify voice frequencies, master sound levels, and blend music beds seamlessly.',
          deliverables: ['Dialogue isolation & de-noise mastering', 'Bespoke music & sound effects mixing', 'EBU R128 broadcast audio master'],
          milestone: 'Audio mix & master sign-off'
        },
        {
          title: 'Color correction & grading',
          desc: 'Establish visual consistency across cameras, balance skin tones, and apply cinematic color grade profiles.',
          deliverables: ['ACES color-managed grading', 'Shot-to-shot exposure matching', 'Custom corporate color LUTs'],
          milestone: 'Color grading pass approval'
        },
        {
          title: 'Titles & motion graphics',
          desc: 'Add branded lower-thirds, animated chapter headers, kinetic title cards, transitions, and on-screen graphics.',
          deliverables: ['Branded lower-third templates', 'Animated chart & callout overlays', 'Closing title and credits sequence'],
          milestone: 'Graphic integration sign-off'
        },
        {
          title: 'Final formatting & delivery',
          desc: 'Prepare approved master files for their intended broadcast, web, LMS, social media, and internal hosting platforms.',
          deliverables: ['4K ProRes 422 HQ archive master', 'Web-optimized MP4/WebM encodings', 'CEA-608 and VTT closed captions'],
          milestone: 'Master file technical validation'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Review', description: 'Ingest raw footage, audio tracks, and project assets, logging media and establishing the narrative roadmap.' },
      { step: '02', title: 'Edit', description: 'Assemble scenes, eliminate unnecessary pauses, coordinate b-roll coverage, and achieve picture lock.' },
      { step: '03', title: 'Enhance', description: 'Master dialogue, eliminate noise, grade color in DaVinci Resolve, and integrate motion graphics.' },
      { step: '04', title: 'Review & revise', description: 'Conduct frame-accurate stakeholder review rounds and incorporate feedback precisely.' },
      { step: '05', title: 'Export & deliver', description: 'Encode approved files according to required broadcast specifications, aspect ratios, and LMS constraints.' }
    ],
    standardsAndTech: {
      standards: ['EBU R128 / ITU-R BS.1770 Audio Loudness', 'ACES Color Management', 'ProRes 422 HQ / H.264 / H.265', 'WCAG, ADA, and 508 compliance'],
      platforms: ['DaVinci Resolve Studio', 'Adobe Premiere Pro', 'Adobe Audition', 'iZotope RX Advanced', 'After Effects', 'Frame.io']
    },
    useCases: [
      { sector: 'Global Manufacturing', scenario: 'Multi-Plant Safety Training Video Post-Production (40 Modules)', impact: 'Color-matched footage across 6 manufacturing plants with 100% audio clarity compliance.' },
      { sector: 'Executive Leadership Consulting', scenario: 'Annual Executive Summit Video Highlights & Master Suite', impact: 'Delivered broadcast-quality keynote cuts within 24 hours of event wrap.' }
    ],
    relatedServices: [
      { name: 'Corporate video production', slug: '/services/multimedia/corporate-video', category: 'Multimedia & Creative' },
      { name: 'Motion graphics & visual FX', slug: '/services/multimedia/motion-graphics', category: 'Multimedia & Creative' },
      { name: 'AI-powered video production', slug: '/services/multimedia/ai-video', category: 'Multimedia & Creative' }
    ],
    faqs: [
      { question: 'What does audio/video post-production include?', answer: 'It can include video editing, color correction, audio cleanup, sound mixing, titles, subtitles, graphics, and final export.' },
      { question: 'Can you improve existing video footage?', answer: 'Yes. We can assess the source footage and apply appropriate editing, color, audio, and visual refinements based on its quality.' },
      { question: 'Do you provide audio cleanup and mixing?', answer: 'Yes. We can refine dialogue, reduce certain types of unwanted noise, and balance audio elements where the source permits.' },
      { question: 'Can you create multiple versions of one video?', answer: 'Yes. We can prepare agreed versions for different platforms, aspect ratios, durations, subtitle requirements, and delivery specifications.' },
      { question: 'What files should we provide?', answer: 'Provide the source video and audio, project assets where available, brand guidelines, editing instructions, reference examples, and final delivery requirements.' }
    ]
  }
};
