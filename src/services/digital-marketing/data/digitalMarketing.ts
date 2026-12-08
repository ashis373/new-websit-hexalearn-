import { ServicePageData } from '../../../components/templates/ServicePageTemplate';

/**
 * Digital Marketing & Growth Practice — 7 Enterprise Services Data Registry
 * Master Document Reference: docs/content/digital growth sevices.md
 * Discipline Standard: Digital Marketing & Growth
 */
export const DIGITAL_MARKETING_SERVICES_DATA: Record<string, ServicePageData> = {
  'enterprise-seo': {
    slug: 'enterprise-seo',
    title: 'Enterprise Technical SEO',
    heroHeading: 'Enterprise technical SEO services for scalable search performance',
    category: 'Digital Marketing & Growth',
    tagline: 'Technical enterprise search engine optimization, Core Web Vitals, and organic growth.',
    heroDescription: 'Enterprise websites require more than basic SEO optimization. Complex site structures, large URL inventories, international targeting, and performance challenges can affect how search engines discover, crawl, and understand website content. HexaLearn delivers enterprise technical SEO solutions that address these challenges through comprehensive audits, structured optimization, and ongoing technical improvements.',
    businessProblem: {
      heading: 'Solving complex technical SEO challenges for enterprise websites',
      description: 'Search visibility starts with a website that search engines can efficiently discover, understand, and index. Poor crawl budgets, render-blocking scripts, and indexing bloat suppress organic discoverability.',
      painPoints: [
        'Crawl budget waste and indexation bloat on complex multi-thousand page sites.',
        'Core Web Vitals failures suppressing mobile rankings and user conversions.',
        'Missing structured data and canonical confusion across multi-region architectures.'
      ]
    },
    whatWeProvide: {
      heading: 'Enterprise technical SEO capabilities for complex websites',
      description: 'We combine technical analysis with structured optimization to improve your website\'s search readiness.',
      offerings: [
        {
          title: 'Technical SEO audits',
          desc: 'Identify crawlability, indexation, site architecture, and technical performance issues.',
          deliverables: ['Crawl depth & status code remediation', 'Indexation bloat & canonical tag audits', 'Robots.txt & XML sitemap orchestration', 'Server-side rendering & JS crawl checks'],
          milestone: 'Architecture Audit'
        },
        {
          title: 'Site architecture & internal linking',
          desc: 'Improve content organization and connections between important pages.',
          deliverables: ['Topic cluster & hub-and-spoke topologies', 'Automated contextual internal linking protocols', 'Orphan page detection & link equity distribution', 'Faceted navigation & parameter control'],
          milestone: 'Link Hierarchy'
        },
        {
          title: 'On-page SEO',
          desc: 'Optimize page titles, headings, metadata, URLs, and content structure.',
          deliverables: ['Title tag & meta description precision testing', 'Heading tag hierarchy (H1-H4) semantic review', 'Clean slug & URL taxonomy standardization', 'Targeted search intent and content mapping'],
          milestone: 'Semantic Optimization'
        },
        {
          title: 'Core Web Vitals & performance',
          desc: 'Identify opportunities to improve loading speed, responsiveness, and visual stability.',
          deliverables: ['Largest Contentful Paint (LCP) reduction', 'Interaction to Next Paint (INP) responsiveness tuning', 'Cumulative Layout Shift (CLS) stabilization', 'Image compression, modern formats & caching'],
          milestone: 'Vitals Score'
        },
        {
          title: 'Structured data & schema',
          desc: 'Implement suitable structured data to help search engines interpret website content.',
          deliverables: ['Schema.org JSON-LD structured markup', 'Organization, Service, Article & Breadcrumb schema', 'Rich snippet validation in Google Search Console', 'Entity disambiguation for knowledge graphs'],
          milestone: 'Schema.org'
        },
        {
          title: 'International & multi-region SEO',
          desc: 'Support search optimization across languages, regions, and target markets.',
          deliverables: ['hreflang tag implementation & validation', 'Regional ccTLD, subdomain & subfolder routing', 'Localized search engine crawling optimization', 'Currency, geo-targeting & language alignment'],
          milestone: 'Global Visibility'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Audit', description: 'Assess technical health, search visibility, indexation, and existing performance.', deliverable: 'Technical crawl audit & Core Web Vitals report' },
      { step: '02', title: 'Identify', description: 'Prioritize technical issues and opportunities based on business impact.', deliverable: 'Remediation backlog weighted by impact' },
      { step: '03', title: 'Optimize', description: 'Improve site structure, metadata, content signals, and technical implementation.', deliverable: 'Schema.org JSON-LD & internal link restructuring' },
      { step: '04', title: 'Validate', description: 'Review changes, monitor indexation, and evaluate search performance.', deliverable: 'Google Search Console verification' },
      { step: '05', title: 'Improve', description: 'Use ongoing analysis to refine the SEO strategy and identify new opportunities.', deliverable: 'Ongoing keyword growth & search telemetry' }
    ],
    standardsAndTech: {
      standards: ['Google Search Essentials', 'Schema.org JSON-LD', 'Core Web Vitals (LCP, INP, CLS)', 'W3C HTML5 Validation'],
      platforms: ['Google Search Console', 'Screaming Frog SEO Spider', 'Ahrefs', 'Semrush', 'Google Analytics 4']
    },
    useCases: [
      { sector: 'Enterprise B2B SaaS', scenario: 'Global Platform Technical SEO Architecture', impact: '248% increase in organic search traffic and 100/100 Core Web Vitals.' }
    ],
    relatedServices: [
      { name: 'AI search & GEO optimization', slug: '/services/marketing/ai-search-geo', category: 'Digital Marketing & Growth' },
      { name: 'Content & thought leadership', slug: '/services/marketing/content-strategy', category: 'Digital Marketing & Growth' }
    ],
    faqs: [
      { question: 'What is enterprise technical SEO?', answer: 'Enterprise technical SEO focuses on improving the technical foundations of large or complex websites, including crawlability, indexation, site architecture, performance, and structured data.' },
      { question: 'How do you identify SEO issues on a website?', answer: 'We assess technical health, indexing behavior, page structure, metadata, internal links, performance signals, and other relevant search factors.' },
      { question: 'Can you optimize websites with thousands of pages?', answer: 'Yes. We can develop scalable optimization approaches for large websites, subject to the site\'s technology, structure, and access requirements.' },
      { question: 'Do you support international SEO?', answer: 'Yes. We can help structure SEO for multiple regions and languages, including appropriate localization and international targeting signals.' },
      { question: 'How do you measure SEO performance?', answer: 'Performance can be evaluated through organic visibility, rankings, qualified organic traffic, indexation, conversions, and other agreed business KPIs.' }
    ]
  },

  'ai-search-geo': {
    slug: 'ai-search-geo',
    title: 'AI Search & GEO Optimization',
    heroHeading: 'Optimizing your brand for AI search engines',
    category: 'Digital Marketing & Growth',
    tagline: 'Generative Engine Optimization (GEO), knowledge graphs, and multi-model citations.',
    heroDescription: 'Win the future of search with Generative Engine Optimization (GEO). HexaLearn helps your organization get discovered, understood, and cited across emerging AI search assistants and generative answer engines. By combining content clarity, schema architecture, entity consistency, and advanced search optimization, we ensure your brand remains visible, trusted, and referenced in an evolving discovery landscape.',
    businessProblem: {
      heading: 'Navigating conversational search disruption and LLM zero-click answers',
      description: 'Search behavior is expanding beyond traditional ten blue links. If your brand is not recognized as a structured entity by generative engines (ChatGPT, Google AI Overviews, Perplexity), you lose enterprise discovery.',
      painPoints: [
        'Absence from generative AI answer summaries and citations.',
        'Unstructured content preventing LLMs from understanding company capabilities.',
        'Inconsistent entity signals across corporate web touchpoints and external registries.'
      ]
    },
    whatWeProvide: {
      heading: 'Prepare your content for the next generation of search',
      description: 'We help organizations structure digital information so search engines and AI-powered discovery systems can better interpret their expertise and offerings.',
      offerings: [
        {
          title: 'GEO strategy',
          desc: 'Develop a Generative Engine Optimization approach aligned with your brand and audience.',
          deliverables: ['Multi-model LLM citation footprint audit', 'Topical authority boundary definition', 'Competitive AI visibility benchmarking', 'Quarterly generative search roadmap'],
          milestone: 'GEO Framework'
        },
        {
          title: 'Content structure & clarity',
          desc: 'Organize information around clear questions, topics, and authoritative explanations.',
          deliverables: ['Q&A conversational content architecture', 'Direct answer synthesis formatting', 'Digestible executive definitions & takeaways', 'Semantic paragraph tagging for retrieval models'],
          milestone: 'Information Design'
        },
        {
          title: 'Entity & brand consistency',
          desc: 'Strengthen consistency across company information, services, products, and digital references.',
          deliverables: ['Wikidata & Google Knowledge Graph alignment', 'Canonical entity naming standardization', 'Third-party directory & corporate registry sync', 'Executive bio & leadership attribution modeling'],
          milestone: 'Knowledge Graph'
        },
        {
          title: 'Structured content',
          desc: 'Improve the organization of important information through suitable semantic and structured markup.',
          deliverables: ['Nested JSON-LD knowledge schemas', 'Dataset, TechArticle & HowTo markup', 'Table and list semantic HTML parsing optimization', 'Robots metadata for LLM ingestion controls'],
          milestone: 'Semantic Markup'
        },
        {
          title: 'AI search visibility analysis',
          desc: 'Assess how your brand and content appear across selected AI search experiences.',
          deliverables: ['Prompt monitoring across ChatGPT, Perplexity & Gemini', 'Citation share & primary source attribution rates', 'Brand sentiment & accuracy tracking in AI answers', 'Competitive recommendation gap reports'],
          milestone: 'Prompt Analytics'
        },
        {
          title: 'Authority & content signals',
          desc: 'Strengthen supporting content and credible references that communicate subject expertise.',
          deliverables: ['Original research & proprietary data citations', 'Peer-reviewed case evidence & telemetry proofs', 'Academic & industry body co-citation references', 'E-E-A-T signals'],
          milestone: 'Domain Authority'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Assess', description: 'Review existing content, brand visibility, search presence, and target topics.', deliverable: 'LLM citation baseline audit' },
      { step: '02', title: 'Map', description: 'Identify important entities, questions, audience needs, and content opportunities.', deliverable: 'Semantic entity relationship matrix' },
      { step: '03', title: 'Structure', description: 'Improve content organization, semantic clarity, and relevant structured data.', deliverable: 'Conversational schema formatting' },
      { step: '04', title: 'Strengthen', description: 'Develop useful supporting content and consistent brand information.', deliverable: 'Authoritative data proofs' },
      { step: '05', title: 'Monitor', description: 'Review visibility across selected platforms and refine the strategy as discovery behavior evolves.', deliverable: 'Continuous prompt testing & reporting' }
    ],
    standardsAndTech: {
      standards: ['Schema.org JSON-LD Entities', 'E-E-A-T Content Guidelines', 'LLM Retrieval Augmented Ingestion'],
      platforms: ['Perplexity Copilot', 'Google AI Overviews', 'ChatGPT Search', 'Proficonf Entity Explorer']
    },
    useCases: [
      { sector: 'Enterprise EdTech Provider', scenario: 'Generative Engine Brand Authority Overhaul', impact: '98% citation share across target buyer prompts in Google AI Overviews and Perplexity.' }
    ],
    relatedServices: [
      { name: 'Enterprise technical SEO', slug: '/services/marketing/enterprise-seo', category: 'Digital Marketing & Growth' },
      { name: 'Content & thought leadership', slug: '/services/marketing/content-strategy', category: 'Digital Marketing & Growth' }
    ],
    faqs: [
      { question: 'What is Generative Engine Optimization (GEO)?', answer: 'GEO focuses on improving how brand information and content can be understood, surfaced, and referenced by generative AI-powered search and discovery systems.' },
      { question: 'How is GEO different from traditional SEO?', answer: 'Traditional SEO primarily focuses on visibility in search engine results. GEO also considers how content is interpreted and presented within AI-generated answers and discovery experiences.' },
      { question: 'Can you guarantee that our brand will appear in AI-generated answers?', answer: 'No. AI search results depend on platform algorithms, available sources, query context, and other changing factors. We focus on improving discoverability and content quality rather than guaranteeing placement.' },
      { question: 'Does GEO replace traditional SEO?', answer: 'No. GEO complements traditional SEO. Strong technical foundations, useful content, clear information architecture, and brand consistency remain important.' },
      { question: 'How do you measure AI search visibility?', answer: 'Depending on platform availability, we can monitor brand mentions, citations, relevant query coverage, referral traffic, and changes in visibility across selected AI search experiences.' }
    ]
  },

  'content-strategy': {
    slug: 'content-strategy',
    title: 'Content & Thought Leadership',
    heroHeading: 'Building brand trust via thought leadership content',
    category: 'Digital Marketing & Growth',
    tagline: 'Strategic research reports, executive whitepapers, and industry thought leadership.',
    heroDescription: 'Create meaningful content that informs your audience, communicates your expertise, and supports business growth. HexaLearn develops content strategies and thought leadership programs that connect industry knowledge with audience needs across the customer journey.',
    businessProblem: {
      heading: 'Cutting through digital noise with high-credibility executive content',
      description: 'The web is flooded with shallow automated posts. High-level B2B decision-makers ignore generic marketing and seek out rigorous original research, peer benchmarks, and deep technical commentary.',
      painPoints: [
        'Low consultation attribution from superficial blog posts.',
        'Difficulty translating internal engineering expertise into compelling content.',
        'Lack of systematic omnichannel repurposing for high-value research assets.'
      ]
    },
    whatWeProvide: {
      heading: 'Create content that educates, engages, and influences',
      description: 'Effective content connects the right message with the right audience at the right stage of their decision-making journey.',
      offerings: [
        {
          title: 'Content strategy & planning',
          desc: 'Define content priorities, themes, audience segments, and publishing direction.',
          deliverables: ['Editorial calendar & publishing governance', 'Audience persona & journey stage mapping', 'Topical pillar & cluster taxonomy', 'Content audit & gap identification'],
          milestone: 'Editorial Planning'
        },
        {
          title: 'Thought leadership',
          desc: 'Transform organizational expertise into valuable industry perspectives and insights.',
          deliverables: ['C-suite executive perspective pieces', 'Original research & industry benchmark surveys', 'Keynote & webinar companion papers', 'Category-defining manifesto documentation'],
          milestone: 'Industry Authority'
        },
        {
          title: 'Website & landing page content',
          desc: 'Develop clear, search-informed content that communicates your services and value.',
          deliverables: ['High-converting enterprise service copy', 'Value proposition clarity & feature translation', 'Search-intent optimized page blueprints', 'Interactive solution walkthrough narratives'],
          milestone: 'Web Copywriting'
        },
        {
          title: 'Blogs & articles',
          desc: 'Create informative content around relevant topics, industry challenges, and customer questions.',
          deliverables: ['Technical deep-dives & architecture explainers', 'Regulatory & compliance advisory digests', 'Search-informed instructional guides', 'Executive interview Q&A features'],
          milestone: 'Technical Editorial'
        },
        {
          title: 'Case studies & whitepapers',
          desc: 'Present business outcomes, research, and expertise through structured content.',
          deliverables: ['Data-verified enterprise case study reports', 'Gated PDF whitepapers with lead capture', 'Methodology briefs & architectural diagrams', 'Client quote synthesis & outcome metrics'],
          milestone: 'Research Reports'
        },
        {
          title: 'Content repurposing',
          desc: 'Adapt existing material into multiple formats and distribution-ready assets.',
          deliverables: ['Long-form reports into LinkedIn carousels', 'Webinars into serialized article digests', 'Whitepaper executive summary infographics', 'Email nurture sequences & quote cards'],
          milestone: 'Omnichannel Reuse'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Discover', description: 'Understand your audience, industry, subject expertise, and business goals.', deliverable: 'Stakeholder briefing & intelligence brief' },
      { step: '02', title: 'Strategize', description: 'Define content themes, formats, messaging, and editorial priorities.', deliverable: 'Editorial roadmap & pillar architecture' },
      { step: '03', title: 'Develop', description: 'Create content using approved inputs, research, and subject matter expertise.', deliverable: 'SME-reviewed long-form content & assets' },
      { step: '04', title: 'Optimize', description: 'Refine content for readability, search relevance, consistency, and audience value.', deliverable: 'Search-intent polish & executive sign-off' },
      { step: '05', title: 'Distribute & improve', description: 'Support content distribution and evaluate engagement and performance.', deliverable: 'Omnichannel distribution queue & lead analytics' }
    ],
    standardsAndTech: {
      standards: ['Associated Press (AP) Stylebook', 'Search Intent Semantic Optimization', 'Primary Research Verification'],
      platforms: ['HubSpot CMS', 'WordPress VIP', 'Clearscope', 'Adobe InDesign', 'Grammarly Business']
    },
    useCases: [
      { sector: 'Global Learning Consultancy', scenario: 'Flagship State of Enterprise Learning Benchmark', impact: '1,400+ executive downloads and 48 enterprise consultation inquiries in 60 days.' }
    ],
    relatedServices: [
      { name: 'Enterprise technical SEO', slug: '/services/marketing/enterprise-seo', category: 'Digital Marketing & Growth' },
      { name: 'Social & digital engagement', slug: '/services/marketing/social-marketing', category: 'Digital Marketing & Growth' }
    ],
    faqs: [
      { question: 'What types of content do you develop?', answer: 'We develop website content, blogs, articles, whitepapers, case studies, thought leadership pieces, landing pages, and other business communication assets.' },
      { question: 'What is thought leadership content?', answer: 'Thought leadership content communicates an organization\'s expertise, insights, and perspectives to help audiences understand important industry topics and challenges.' },
      { question: 'Can you work with our subject matter experts?', answer: 'Yes. We can collaborate with internal experts to gather knowledge, validate information, and develop content that reflects your organization\'s expertise.' },
      { question: 'Can you optimize content for SEO?', answer: 'Yes. We can incorporate search intent, relevant keywords, content structure, metadata, and internal linking into the content development process.' },
      { question: 'Can existing content be refreshed or repurposed?', answer: 'Yes. We can review existing material, identify improvement opportunities, and adapt suitable content into new formats and channels.' }
    ]
  },

  'paid-search': {
    slug: 'paid-search',
    title: 'Paid Search & B2B/B2C Performance',
    heroHeading: 'Turn paid campaigns into measurable business opportunities',
    category: 'Digital Marketing & Growth',
    tagline: 'High-intent search advertising, ABM campaigns, and target ROAS optimization.',
    heroDescription: 'Reach the right audience with performance-driven paid campaigns designed to generate qualified traffic, leads, and conversions. HexaLearn helps organizations plan, launch, and optimize paid media across search and digital advertising channels with a focus on measurable business outcomes.',
    businessProblem: {
      heading: 'Eliminating wasted media spend and untargeted ad clicks',
      description: 'Without rigorous intent tiering and smart bidding structures, digital advertising budgets get consumed by irrelevant consumer queries and high-cost bidding wars.',
      painPoints: [
        'Skyrocketing Cost Per Acquisition (CPA) with stagnant lead quality.',
        'Disconnected ad copy and landing page messaging causing high bounce rates.',
        'Lack of multi-touch attribution clarity on revenue contributions.'
      ]
    },
    whatWeProvide: {
      heading: 'Connect with high-intent buyers via paid search precision',
      description: 'Successful paid campaigns combine audience understanding, relevant messaging, effective targeting, and continuous performance analysis.',
      offerings: [
        {
          title: 'Paid search campaigns',
          desc: 'Build campaigns around relevant search intent and business offerings.',
          deliverables: ['High-intent commercial keyword structure', 'Single-keyword ad groups (SKAGs) & thematic tiers', 'Negative keyword lists to prevent spend wastage', 'Dynamic search ads & responsive search ads (RSAs)'],
          milestone: 'Google & Bing Ads'
        },
        {
          title: 'B2B lead generation',
          desc: 'Reach decision-makers and business audiences with focused campaign strategies.',
          deliverables: ['LinkedIn Sponsored Content & Message Ads', 'Account-based marketing (ABM) audience lists', 'Job title, company size & seniority targeting', 'Lead gen forms with CRM routing integration'],
          milestone: 'B2B Acquisition'
        },
        {
          title: 'B2C acquisition campaigns',
          desc: 'Support customer acquisition through targeted promotional campaigns.',
          deliverables: ['Multi-channel social advertising (Meta, YouTube, Display)', 'Shopping feed optimization & catalog ads', 'Lookalike & in-market interest targeting', 'Seasonal promotional campaigns & flash sale workflows'],
          milestone: 'Customer Acquisition'
        },
        {
          title: 'Campaign & audience strategy',
          desc: 'Define audience segments, targeting approaches, and campaign objectives.',
          deliverables: ['Full-funnel audience tiering (Top/Mid/Bottom)', 'First-party customer match list segmentation', 'Competitor conquesting search campaigns', 'Multi-touch conversion attribution models'],
          milestone: 'Audience Targeting'
        },
        {
          title: 'Landing page alignment',
          desc: 'Connect advertising messages with relevant landing page experiences.',
          deliverables: ['1:1 ad-to-landing-page copy continuity testing', 'Message match & quality score optimization', 'Lightweight landing page variant creation', 'Frictionless lead form UX and tracking tags'],
          milestone: 'Quality Score'
        },
        {
          title: 'Budget & bid optimization',
          desc: 'Evaluate campaign performance and optimize spend based on agreed goals.',
          deliverables: ['Smart bidding (Target CPA, Target ROAS, Max Conversions)', 'Dayparting, device & geographical bid adjustments', 'Real-time pacing monitors to prevent budget exhaustion', 'Weekly search query reports & budget reallocation'],
          milestone: 'ROAS Management'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Define', description: 'Establish campaign objectives, audience segments, budget, and KPIs.', deliverable: 'CAC targets & ROAS modeling' },
      { step: '02', title: 'Plan', description: 'Select channels, search themes, targeting, and campaign structure.', deliverable: 'Audience tiers & commercial keyword taxonomy' },
      { step: '03', title: 'Launch', description: 'Develop advertising assets, configure campaigns, and validate tracking.', deliverable: 'Ad copy & GA4 conversion tags' },
      { step: '04', title: 'Optimize', description: 'Review targeting, creative performance, search terms, and conversion data.', deliverable: 'Negative keyword expansion & bid tuning' },
      { step: '05', title: 'Scale', description: 'Identify successful approaches and refine investment based on results.', deliverable: 'Budget reallocation to top-performing cohorts' }
    ],
    standardsAndTech: {
      standards: ['Google Ads Smart Bidding Framework', 'IAB Digital Advertising Standards', 'GDPR/CCPA Consent Mode v2'],
      platforms: ['Google Ads', 'Microsoft Advertising', 'LinkedIn Campaign Manager', 'Meta Ads Manager', 'GA4']
    },
    useCases: [
      { sector: 'Enterprise SaaS Solutions', scenario: 'High-Intent B2B Paid Search Re-architecture', impact: '4.82x average ROAS with a 42% decrease in cost per qualified lead.' }
    ],
    relatedServices: [
      { name: 'Conversion & growth optimization', slug: '/services/marketing/cro', category: 'Digital Marketing & Growth' },
      { name: 'Lifecycle & marketing automation', slug: '/services/marketing/automation', category: 'Digital Marketing & Growth' }
    ],
    faqs: [
      { question: 'Which paid advertising channels do you support?', answer: 'We can support paid search and selected digital advertising channels based on your audience, objectives, and campaign requirements.' },
      { question: 'Do you manage both B2B and B2C campaigns?', answer: 'Yes. We can develop campaign strategies for business lead generation as well as consumer acquisition, with different audience and conversion approaches.' },
      { question: 'Can you work with our existing advertising accounts?', answer: 'Yes. We can review and work with existing accounts, subject to the access permissions and platform requirements.' },
      { question: 'How do you measure paid campaign performance?', answer: 'We can track agreed KPIs such as impressions, clicks, cost per click, qualified leads, conversion rates, acquisition costs, and return on advertising spend where applicable.' },
      { question: 'Can you improve underperforming campaigns?', answer: 'Yes. We can review targeting, keywords, creative assets, landing pages, tracking, and budget allocation to identify improvement opportunities.' }
    ]
  },

  'social-marketing': {
    slug: 'social-marketing',
    title: 'Social & Digital Engagement',
    heroHeading: 'Build meaningful connections across digital channels',
    category: 'Digital Marketing & Growth',
    tagline: 'Multi-platform social strategy, creative campaigns, and community advocacy.',
    heroDescription: 'Strengthen your brand presence and engage the audiences that matter to your business. HexaLearn combines social media strategy, creative content, campaign planning, and performance insights to support consistent digital engagement.',
    businessProblem: {
      heading: 'Transforming passive social accounts into active enterprise advocacy communities',
      description: 'Sporadic posting without thematic governance fails to build audience relationships. Brands require consistent messaging, engaging formats, and rapid community interaction to foster loyalty.',
      painPoints: [
        'Low organic reach and stagnant follower growth across primary channels.',
        'Fragmented brand voice and inconsistent visual design.',
        'Delayed response times to community comments and customer inquiries.'
      ]
    },
    whatWeProvide: {
      heading: 'Turn digital interactions into stronger brand relationships',
      description: 'A consistent digital presence helps organizations communicate their value, share useful information, and build stronger connections with their audiences.',
      offerings: [
        {
          title: 'Social media strategy',
          desc: 'Define platform priorities, audience segments, messaging, and engagement objectives.',
          deliverables: ['Platform role definition (LinkedIn, X, YouTube, Meta)', 'Executive voice & brand tone guidelines', 'Competitor social footprint benchmarking', 'Audience interest & engagement matrix'],
          milestone: 'Channel Strategy'
        },
        {
          title: 'Content planning & calendars',
          desc: 'Organize campaigns, publishing schedules, and recurring content themes.',
          deliverables: ['Monthly thematic content calendars', 'Peak engagement time distribution scheduling', 'Real-time cultural & industry moment reactivity', 'Cross-platform asset preparation timelines'],
          milestone: 'Editorial Calendar'
        },
        {
          title: 'Creative content development',
          desc: 'Produce social graphics, short-form videos, and campaign assets.',
          deliverables: ['High-resolution carousel slides & data infographics', 'Vertical short-form video snippets (Reels, Shorts)', 'Animated motion graphics & quote cards', 'Interactive poll & survey creative design'],
          milestone: 'Creative Assets'
        },
        {
          title: 'Community engagement',
          desc: 'Support audience interaction, response planning, and brand communication.',
          deliverables: ['Rapid comment monitoring & SLA-based responses', 'Escalation protocols for technical inquiries', 'Peer discussion initiation in enterprise groups', 'Sentiment moderation & brand safety compliance'],
          milestone: 'Community Care'
        },
        {
          title: 'Social campaigns',
          desc: 'Develop organic and paid social initiatives aligned with business objectives.',
          deliverables: ['Product launch & corporate milestone campaigns', 'Employee advocacy & brand ambassador programs', 'Influencer & industry analyst co-promotions', 'Event & conference live social amplification'],
          milestone: 'Campaign Growth'
        },
        {
          title: 'Performance reporting',
          desc: 'Evaluate reach, engagement, traffic, and other relevant campaign indicators.',
          deliverables: ['Weekly & monthly engagement telemetry dashboards', 'Referral traffic attribution in Google Analytics 4', 'Audience growth velocity & demographic reports', 'Top-performing content format post-mortems'],
          milestone: 'Social Telemetry'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Understand', description: 'Review your brand, audience, existing channels, and communication goals.', deliverable: 'Brand voice audit & audience profiling' },
      { step: '02', title: 'Strategize', description: 'Select relevant platforms, content themes, and engagement priorities.', deliverable: 'Platform role framework & calendar schedule' },
      { step: '03', title: 'Create', description: 'Develop channel-specific content and creative assets.', deliverable: 'Carousels, infographics & short-form video' },
      { step: '04', title: 'Publish & engage', description: 'Coordinate publishing and agreed audience engagement activities.', deliverable: 'Scheduled distribution & community moderation' },
      { step: '05', title: 'Analyze', description: 'Review performance and refine the content and channel strategy.', deliverable: 'Monthly engagement analytics & sentiment report' }
    ],
    standardsAndTech: {
      standards: ['Enterprise Brand Safety Standards', 'Platform Creative Aspect Ratios', 'Community SLA Protocols'],
      platforms: ['LinkedIn Creator Studio', 'Hootsuite', 'Sprout Social', 'Meta Business Suite', 'Canva Enterprise']
    },
    useCases: [
      { sector: 'Technology & Cloud Solutions', scenario: 'Executive B2B Social Presence & Community Build', impact: '310% increase in qualified reach and 48,000+ active quarterly interactions.' }
    ],
    relatedServices: [
      { name: 'Content & thought leadership', slug: '/services/marketing/content-strategy', category: 'Digital Marketing & Growth' },
      { name: 'Paid search & performance', slug: '/services/marketing/paid-search', category: 'Digital Marketing & Growth' }
    ],
    faqs: [
      { question: 'Which social media platforms can you support?', answer: 'Platform selection depends on your target audience and business goals. We can support relevant professional, social, and content-sharing channels.' },
      { question: 'Do you create social media content?', answer: 'Yes. We can develop social graphics, short-form videos, campaign creatives, captions, and content calendars.' },
      { question: 'Can you manage both organic and paid social campaigns?', answer: 'Yes. We can support organic engagement strategies and paid social campaigns based on the agreed scope.' },
      { question: 'How do you measure social media performance?', answer: 'We can evaluate reach, impressions, engagement, audience growth, website traffic, leads, and other agreed KPIs.' },
      { question: 'Can you work with our existing brand voice and social accounts?', answer: 'Yes. We can align content with your brand guidelines, existing communication style, and approved account access.' }
    ]
  },

  'automation': {
    slug: 'automation',
    title: 'Lifecycle & Marketing Automation',
    heroHeading: 'Turn customer journeys into connected marketing experiences',
    category: 'Digital Marketing & Growth',
    tagline: 'Automated lifecycle journeys, behavioral triggers, and CRM workflows.',
    heroDescription: 'Create more relevant and consistent customer interactions through lifecycle marketing and automation. HexaLearn helps organizations design communication journeys, automate repetitive marketing activities, and deliver timely messages based on customer behavior, preferences, and engagement.',
    businessProblem: {
      heading: 'Bridging the disconnect between marketing touchpoints and sales pipelines',
      description: 'Without automated nurturing workflows, valuable leads slip through the cracks. Fragmented customer data results in generic, mistimed communications that frustrate prospective buyers.',
      painPoints: [
        'Manual email follow-ups resulting in high lead drop-off and delayed outreach.',
        'Siloed customer data across CRM and marketing automation platforms.',
        'Lack of event-driven communication triggered by actual user platform behavior.'
      ]
    },
    whatWeProvide: {
      heading: 'Deliver the right message at the right moment',
      description: 'Marketing automation helps organizations coordinate communication across the customer lifecycle, from initial interest to conversion, retention, and re-engagement.',
      offerings: [
        {
          title: 'Email marketing automation',
          desc: 'Develop automated email campaigns and communication sequences.',
          deliverables: ['Dynamic template design & responsive rendering', 'Personalized token & dynamic content blocks', 'Spam filter scoring & inbox deliverability audits', 'Automated re-send logic for non-openers'],
          milestone: 'Email Workflows'
        },
        {
          title: 'Lead nurturing workflows',
          desc: 'Guide prospects through relevant communication based on their interests and engagement.',
          deliverables: ['Multi-stage drip sequences by industry vertical', 'Lead qualification & engagement scoring models', 'Automated hand-off routing to sales directors', 'Content re-engagement for stalled opportunities'],
          milestone: 'Lead Nurture'
        },
        {
          title: 'Customer lifecycle campaigns',
          desc: 'Design onboarding, retention, renewal, and re-engagement journeys.',
          deliverables: ['Automated client onboarding sequence blueprints', 'Contract renewal reminder triggers (90/60/30 days)', 'Product adoption milestone celebrations', 'Inactive account win-back & revival tracks'],
          milestone: 'Lifecycle Tracks'
        },
        {
          title: 'Behavior-based triggers',
          desc: 'Use defined customer actions and events to initiate relevant communications.',
          deliverables: ['Page visit & high-intent resource download triggers', 'Cart & demo request form abandonment flows', 'Feature inactivity & drop-off notification webhooks', 'Real-time account alerting for sales development'],
          milestone: 'Event Triggers'
        },
        {
          title: 'Audience segmentation',
          desc: 'Organize audiences using agreed attributes, interests, and engagement signals.',
          deliverables: ['Dynamic smart lists updated by behavioral telemetry', 'Account-based marketing (ABM) tier groupings', 'Engagement velocity & lifecycle stage tags', 'Suppression list & compliance governance'],
          milestone: 'Smart Segmentation'
        },
        {
          title: 'CRM & platform integration',
          desc: 'Connect suitable marketing systems and customer data workflows.',
          deliverables: ['Bi-directional sync with HubSpot, Salesforce & Marketo', 'Custom webhook receivers & Zapier/Make automations', 'Data hygiene, deduplication & field mapping', 'Closed-loop revenue attribution reporting'],
          milestone: 'CRM Connectivity'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Map', description: 'Understand customer touchpoints, lifecycle stages, and communication gaps.', deliverable: 'Customer journey blueprint & touchpoint map' },
      { step: '02', title: 'Segment', description: 'Define audience groups and relevant engagement conditions.', deliverable: 'Dynamic smart lists & behavioral criteria' },
      { step: '03', title: 'Design', description: 'Plan automated journeys, triggers, messages, and communication rules.', deliverable: 'Workflow logic diagrams & email templates' },
      { step: '04', title: 'Integrate', description: 'Configure suitable platforms, data connections, and workflow logic.', deliverable: 'CRM schema mapping & webhook testing' },
      { step: '05', title: 'Optimize', description: 'Monitor engagement and refine journeys based on performance and feedback.', deliverable: 'Deliverability tuning & cohort conversion review' }
    ],
    standardsAndTech: {
      standards: ['CAN-SPAM / GDPR / CASL Email Compliance', 'DKIM / SPF / DMARC Deliverability', 'Closed-Loop Attribution Modeling'],
      platforms: ['HubSpot Marketing Hub', 'Salesforce Marketing Cloud / Pardot', 'ActiveCampaign', 'Marketo', 'Customer.io']
    },
    useCases: [
      { sector: 'Global SaaS Provider', scenario: 'Automated Lifecycle Nurturing & MQL Acceleration', impact: '54.8% average journey open rate and a 35-day reduction in enterprise sales cycle length.' }
    ],
    relatedServices: [
      { name: 'Paid search & performance', slug: '/services/marketing/paid-search', category: 'Digital Marketing & Growth' },
      { name: 'Conversion & growth optimization', slug: '/services/marketing/cro', category: 'Digital Marketing & Growth' }
    ],
    faqs: [
      { question: 'What is lifecycle marketing automation?', answer: 'It uses automated communication workflows to engage customers at different stages, including awareness, onboarding, conversion, retention, and re-engagement.' },
      { question: 'Which marketing activities can be automated?', answer: 'Depending on the platform, workflows can include email campaigns, lead nurturing, audience segmentation, customer onboarding, reminders, and follow-up communication.' },
      { question: 'Can you integrate marketing automation with our CRM?', answer: 'Yes. We can assess suitable CRM and marketing platform integrations based on your existing systems and technical requirements.' },
      { question: 'Can automated messages be personalized?', answer: 'Yes. Where data and platform capabilities permit, messages can be tailored using customer attributes, preferences, behavior, and lifecycle stages.' },
      { question: 'How do you measure automation performance?', answer: 'We can evaluate delivery, open rates, click-through rates, conversions, lead progression, retention, and other agreed lifecycle KPIs.' }
    ]
  },

  'cro': {
    slug: 'cro',
    title: 'Conversion & Growth Optimization',
    heroHeading: 'Turn more digital visits into meaningful conversions',
    category: 'Digital Marketing & Growth',
    tagline: 'Full-funnel UX audits, multivariate A/B testing, and conversion engineering.',
    heroDescription: 'Improve the performance of your digital experiences by understanding user behavior, reducing conversion barriers, and making data-informed improvements. HexaLearn combines conversion rate optimization, user experience analysis, experimentation, and performance insights to help organizations achieve more value from their existing traffic.',
    businessProblem: {
      heading: 'Eliminating friction points and high drop-off on enterprise landing portals',
      description: 'Driving expensive traffic to confusing, high-friction landing pages wastes marketing budget. Small points of friction in page structure or form design dramatically reduce completed consultation requests.',
      painPoints: [
        'High visitor traffic resulting in disappointing conversion rates.',
        'Confusing CTA hierarchy and form abandonment on mobile screens.',
        'Lack of statistically verified experimentation to guide product and marketing decisions.'
      ]
    },
    whatWeProvide: {
      heading: 'Remove friction from the customer journey',
      description: 'Getting visitors to your website is only one part of growth. The experience must also help them understand your offering, build confidence, and take the next step.',
      offerings: [
        {
          title: 'Conversion funnel analysis',
          desc: 'Identify where visitors leave or disengage during key journeys.',
          deliverables: ['Multi-step drop-off tracking in GA4 & Mixpanel', 'Visitor flow & exit path diagnostics', 'Micro-conversion and high-intent action mapping', 'Heuristic evaluation of funnel bottlenecks'],
          milestone: 'Funnel Audit'
        },
        {
          title: 'Landing page optimization',
          desc: 'Improve page structure, messaging, content hierarchy, and calls to action.',
          deliverables: ['Above-the-fold value proposition clarity', 'Social proof & trust signal placement audits', 'Sticky CTA & mobile scroll velocity tuning', 'Cognitive load reduction across layouts'],
          milestone: 'Page Optimization'
        },
        {
          title: 'User behavior analysis',
          desc: 'Understand navigation patterns and potential usability barriers.',
          deliverables: ['Click, move & scroll heatmaps via Clarity/Hotjar', 'Session replay reviews & rage click telemetry', 'Form interaction analytics & field dwell timing', 'Customer hesitation pattern identification'],
          milestone: 'Behavioral Insights'
        },
        {
          title: 'A/B & multivariate testing',
          desc: 'Compare suitable variations to evaluate their impact on conversion outcomes.',
          deliverables: ['ICE (Impact, Confidence, Ease) test roadmap', 'Zero-flicker frontend test variant engineering', 'Frequentist & Bayesian statistical significance models', 'Post-experiment promotion to production code'],
          milestone: 'A/B Experimentation'
        },
        {
          title: 'Form & checkout optimization',
          desc: 'Reduce unnecessary friction in important lead generation and purchase journeys.',
          deliverables: ['Field reduction & progressive profiling logic', 'Inline validation & error message clarity', 'Autofill & single-column mobile input UX', 'Payment gateway & calendar booking streamlining'],
          milestone: 'Form Friction'
        },
        {
          title: 'UX & conversion improvements',
          desc: 'Align interface design and content with user expectations and business goals.',
          deliverables: ['WCAG, ADA, and 508 compliance accessibility checks', 'Typography hierarchy & visual contrast refinement', 'Device-responsive parity across mobile & desktop', 'Continuous sprint-based conversion iteration'],
          milestone: 'UX Alignment'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Analyze', description: 'Review website performance, conversion funnels, and user journeys.', deliverable: 'Funnel drop-off audit & session heatmap diagnostics' },
      { step: '02', title: 'Diagnose', description: 'Identify friction points, usability issues, and conversion opportunities.', deliverable: 'UX friction matrix & form abandonment autopsy' },
      { step: '03', title: 'Prioritize', description: 'Define improvements based on potential impact and implementation effort.', deliverable: 'ICE score prioritized experimentation backlog' },
      { step: '04', title: 'Experiment', description: 'Develop and test suitable variations where traffic and platform capabilities allow.', deliverable: 'Statistical A/B testing with 95%+ confidence index' },
      { step: '05', title: 'Optimize', description: 'Evaluate results and apply validated improvements to support ongoing growth.', deliverable: 'Winning variant deployment to production codebase' }
    ],
    standardsAndTech: {
      standards: ['Bayesian / Frequentist Statistics', 'WCAG, ADA, and 508 compliance', 'Zero-Flicker Script Execution'],
      platforms: ['VWO', 'Optimizely', 'Hotjar', 'Microsoft Clarity', 'Google Analytics 4']
    },
    useCases: [
      { sector: 'Enterprise SaaS Portal', scenario: 'Demo Request Funnel Re-engineering & Form Optimization', impact: '64% increase in completed enterprise consultation bookings.' }
    ],
    relatedServices: [
      { name: 'Paid search & performance', slug: '/services/marketing/paid-search', category: 'Digital Marketing & Growth' },
      { name: 'Lifecycle & marketing automation', slug: '/services/marketing/automation', category: 'Digital Marketing & Growth' }
    ],
    faqs: [
      { question: 'What is conversion rate optimization (CRO)?', answer: 'CRO is the process of improving digital experiences to increase the percentage of visitors who complete a desired action, such as submitting a form, requesting a demo, or making a purchase.' },
      { question: 'What areas of a website can be optimized?', answer: 'Common areas include landing pages, navigation, calls to action, forms, checkout flows, content hierarchy, and important user journeys.' },
      { question: 'Do you use A/B testing?', answer: 'Yes. Where traffic levels and technical capabilities permit, we can compare page or experience variations to evaluate their effect on conversions.' },
      { question: 'How do you identify conversion problems?', answer: 'We review analytics, conversion funnels, user journeys, page performance, and available behavioral insights to identify potential barriers.' },
      { question: 'Can CRO support both B2B and B2C websites?', answer: 'Yes. CRO can support B2B lead generation, demo requests, enquiry forms, ecommerce purchases, subscriptions, and other business-specific conversion goals.' }
    ]
  }
};
