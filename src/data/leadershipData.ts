/**
 * HexaLearn Executive Leadership & Practice Heads Data
 * Mapped to the 5 Core Enterprise Practices and verified local portraits
 */

export interface LeaderProfile {
  id: string;
  name: string;
  title: string;
  category: 'executive' | 'practice';
  practiceArea?: string;
  practiceSlug?: string;
  image: string;
  linkedinUrl?: string;
  shortBio: string;
  fullBio: string[];
  highlights: string[];
  passions?: string;
  quote?: string;
}

export const LEADERS_DATA: LeaderProfile[] = [
  {
    id: 'satyabrata-das',
    name: 'Satyabrata Das',
    title: 'Founder & CEO',
    category: 'executive',
    image: '/images/ledership photo/Satya-Sir.png',
    linkedinUrl: 'https://www.linkedin.com/in/satyabratadas/',
    shortBio:
      "Satya founded HexaLearn in 2011 to give back extensively through learning and technology, guiding the company's overall direction across learning technology, custom software, and digital solutions for enterprise clients worldwide.",
    fullBio: [
      "Satya founded HexaLearn in 2011 to give back extensively through learning and technology, driven by deep experience as he guides the company's overall direction across learning technology, custom software, and digital solutions for enterprise clients around the world.",
      'Drawing on his background as former Senior Vice President at Kaplan India, he brings practical experience in business development, strategic policy, and organizational growth to how HexaLearn partners with clients, builds global delivery models, and scales its teams.',
      'He stays closely involved in shaping how different functions collaborate and mentoring people across the company as priorities evolve.',
      'Away from daily business responsibilities, he enjoys playing cricket and table tennis, spending time on creative thinking, and getting involved in CSR activities that support wider community efforts.'
    ],
    highlights: [
      'Founder & CEO at HexaLearn',
      'Founded HexaLearn in 2011 and set its long-term direction across technology and learning',
      'Former Senior Vice President at Kaplan India focused on business development and policy',
      'Shapes global learning technology delivery models for enterprise clients',
      'Supports executive digital transformation and leadership mentoring across teams'
    ],
    passions: 'Cricket, table tennis, creative thinking & CSR community initiatives',
    quote:
      'Integrating deep technology mastery with pedagogical innovation empowers global organizations to unlock human potential.'
  },
  {
    id: 'rachna-m-das',
    name: 'Rachna M. Das',
    title: 'Co-Founder & CFO',
    category: 'executive',
    image: '/images/ledership photo/Rachna-Mam.png',
    linkedinUrl: 'https://www.linkedin.com/in/rachna-maini-das-a4482a1/',
    shortBio:
      'Rachna serves as Co-Founder and Chief Financial Officer at HexaLearn, where she focuses on financial planning, capital allocation, governance, and steady long-term growth.',
    fullBio: [
      'Rachna serves as Co-Founder and Chief Financial Officer at HexaLearn, where she focuses on financial planning, capital allocation, governance, and steady long-term growth.',
      'She works to keep the business on a disciplined, debt-free footing while supporting enterprise operations and governance standards as the company expands.',
      'Before her work at HexaLearn, she gained hands-on experience in content development at NIIT Knowledge Solutions, which gives her a practical appreciation for clear structure, thoughtful communication, and creative craft.',
      'In her leisure time, she likes reading, visiting historic monuments and looking closely at architecture, and putting together creative interior design ideas.'
    ],
    highlights: [
      'Co-Founder & CFO at HexaLearn',
      'Oversees financial planning, capital allocation, and governance',
      "Guides HexaLearn's debt-free, steady growth approach",
      'Brings international financial consultancy and compliance experience',
      'Previously worked in content development at NIIT Knowledge Solutions'
    ],
    passions: 'Reading, historic architecture & creative interior design',
    quote:
      'Prudent financial stewardship combined with targeted reinvestment in human talent creates an enduring foundation for enterprise innovation.'
  },
  {
    id: 'rajan-bisla',
    name: 'Rajan Bisla',
    title: 'Associate Vice President',
    category: 'executive',
    image: '/images/ledership photo/Rajan-Sir.png',
    linkedinUrl: 'https://www.linkedin.com/in/bisla/',
    shortBio:
      'Rajan brings extensive experience in enterprise eLearning and digital operations, helping HexaLearn coordinate dependable delivery across North America, EMEA, and APAC.',
    fullBio: [
      'Rajan brings extensive experience in enterprise eLearning and digital operations, helping HexaLearn coordinate delivery across North America, EMEA, and APAC. Working closely with regional leads and multicultural teams, he focuses on clear communication, dependable day-to-day execution, and steady mentorship so distributed groups can work together smoothly across regions and time zones.',
      'He also helps align regional delivery workflows with client expectations so teams can respond reliably as project needs shift.',
      'When he steps away from work calls and delivery schedules, he puts that same hands-on energy into cooking, baking, making wine, watching movies, and traveling to new places.'
    ],
    highlights: [
      'Associate Vice President',
      'Cross-geography delivery across North America, EMEA, and APAC',
      'Extensive background in enterprise eLearning and digital operations',
      'Multicultural team leadership and day-to-day mentorship',
      'Alignment of regional delivery workflows with client expectations'
    ],
    passions: 'Cooking, baking, winemaking, movies & traveling to new places',
    quote:
      'Precision operations and authentic human empathy are the twin engines that turn ambitious enterprise concepts into seamless reality.'
  },
  {
    id: 'priyaranjan-samantaray',
    name: 'Priyaranjan Samantaray',
    title: 'Head – Strategy',
    category: 'executive',
    image: '/images/ledership photo/Priya-Sir.png',
    linkedinUrl: 'https://www.linkedin.com/in/priyaranjan-samantaray-52172533/',
    shortBio:
      'Priya leads strategic expansion and enterprise market positioning at HexaLearn, bringing together experience across business development, operations, and eLearning.',
    fullBio: [
      'Priya leads strategic expansion and enterprise market positioning at HexaLearn, bringing together experience across business development, operations, and eLearning.',
      'He works on client partnership frameworks, international delivery roadmaps, and business diversification so the organization can enter new markets and adapt to changing client needs in a measured way.',
      'He also helps connect strategic planning with day-to-day execution across teams as HexaLearn grows.',
      'Outside work, he likes to play and watch cricket and is an avid traveler who enjoys discovering new destinations.'
    ],
    highlights: [
      'Head – Strategy',
      'Strategic expansion and enterprise market positioning',
      'Cross-functional experience across business development, operations, and eLearning',
      'Client partnership frameworks and international delivery roadmaps',
      'Agile governance and business diversification'
    ],
    passions: 'Playing & watching cricket and discovering new travel destinations',
    quote:
      'Strategy is the art of aligning deep operational capability with emergent client opportunities to deliver compounding long-term value.'
  },
  {
    id: 'soumyaranjan-sahoo',
    name: 'Soumyaranjan Sahoo',
    title: 'Head – eLearning',
    category: 'practice',
    practiceArea: 'eLearning & LXD',
    practiceSlug: '/services/elearning',
    image: '/images/ledership photo/Soumya-Sir.png',
    linkedinUrl: 'https://www.linkedin.com/in/soumya-ranjan-sahoo-pmp%C2%AE-028694140/',
    shortBio:
      'Soumya oversees eLearning and Learning Experience Design across global sectors, helping organizations create clear, engaging, and accessible learning programs for diverse workforces.',
    fullBio: [
      'Soumya oversees eLearning and Learning Experience Design across global sectors, helping organizations create clear, engaging, and accessible learning programs for diverse workforces.',
      'His work spans authoring tools like Articulate 360, Storyline, Rise, Lectora, and custom HTML5, as well as building courseware that meets SCORM, xAPI, cmi5, and WCAG, ADA, and 508 compliance standards.',
      'Over the course of his work, he has helped shape more than 500 custom courseware modules for Fortune 500 enterprises while keeping learner experience practical and relevant.',
      'When he is away from learning projects, he enjoys following sports and watching movies.'
    ],
    highlights: [
      'Head – eLearning',
      'Practice Head for eLearning and Learning Experience Design (LXD)',
      'Authoring in Articulate 360 (Storyline, Rise), Lectora, and custom HTML5',
      'Standards-compliant builds across SCORM, xAPI, cmi5, and WCAG, ADA, and 508 compliance',
      'Designed 500+ custom courseware modules for Fortune 500 enterprises'
    ],
    passions: 'Following sports & watching movies',
    quote:
      'Modern learning succeeds when intuitive instructional design effortlessly converges with robust digital standards.'
  },
  {
    id: 'arup-bhusan-panda',
    name: 'Arup Bhusan Panda',
    title: 'Sr. Manager – Software',
    category: 'practice',
    practiceArea: 'Software Engineering',
    practiceSlug: '/services/software-engineering',
    image: '/images/ledership photo/Arup-Sir.png',
    linkedinUrl: 'https://www.linkedin.com/in/arup-panda-1506a3a5/',
    shortBio:
      'Arup leads enterprise software engineering and LMS architecture at HexaLearn, focusing on dependable cloud systems, microservices, and multi-tenant SaaS platforms.',
    fullBio: [
      'Arup leads enterprise software engineering and LMS architecture at HexaLearn, focusing on dependable cloud systems, microservices, and multi-tenant SaaS platforms.',
      'He partners with engineering teams on HR system integrations, REST and GraphQL APIs, and custom Moodle builds using steady Agile practices that support consistent sprint delivery.',
      'Along the way, he focuses on practical technical problem-solving so software and learning platforms stay reliable for enterprise users.',
      'When he is off the clock, he likes to unwind with music, play or follow cricket, and experiment with cooking.'
    ],
    highlights: [
      'Sr. Manager – Software',
      'Lead for Enterprise Software Engineering and LMS Architecture',
      'Full-stack cloud systems, microservices, and multi-tenant SaaS builds',
      'HR system integrations, REST/GraphQL APIs, and custom Moodle development',
      'Certified Agile practitioner focused on steady, reliable sprint delivery'
    ],
    passions: 'Music, playing & following cricket, and cooking experiments',
    quote:
      'Engineering elegance is measured by how seamlessly complex backend distributed architectures serve clean, human-centered user experiences.'
  },
  {
    id: 'anil-sethi',
    name: 'Anil Sethi',
    title: 'Sr. Manager – Creative Design',
    category: 'practice',
    practiceArea: 'Multimedia & Creative',
    practiceSlug: '/services/multimedia-creative',
    image: '/images/ledership photo/Anil-Sir.png',
    linkedinUrl: 'https://www.linkedin.com/in/anil-kumar-b8b8a03a6/',
    shortBio:
      'Anil leads multimedia and visual storytelling at HexaLearn, shaping 2D and 3D animations, kinetic infographics, audio, and UI/UX prototypes for enterprise training and brand initiatives.',
    fullBio: [
      'Anil leads multimedia and visual storytelling at HexaLearn, shaping 2D and 3D animations, kinetic infographics, audio, and UI/UX prototypes for enterprise training and brand initiatives.',
      "Working across tools like Adobe Creative Cloud, Vyond, and Camtasia, he helps turn complex technical or learning material into clear, engaging visuals that hold learners' attention.",
      'He also spends time mentoring digital designers and guiding creative direction across brand visuals and training media.',
      'Outside work, he stays drawn to other creative outlets, whether tapping his feet to different music or taking part in short story dramas.'
    ],
    highlights: [
      'Sr. Manager – Creative Design',
      'Lead for Multimedia and Creative Storytelling',
      'Hands-on work in Adobe Creative Cloud (After Effects, Premiere, Illustrator), Vyond, and Camtasia',
      '3D industrial animations, kinetic infographics, and UI/UX prototyping',
      'Creative direction for enterprise brand visuals and training media'
    ],
    passions: 'Dancing to music & performing in short story dramas',
    quote:
      'Visual design is visual emotion — when craft and storytelling align, complex engineering becomes instantly accessible and memorable.'
  },
  {
    id: 'pravat-rout',
    name: 'Pravat Rout',
    title: 'Sr. Manager – Digital Marketing',
    category: 'practice',
    practiceArea: 'Digital Marketing & Growth',
    practiceSlug: '/services/digital-marketing',
    image: '/images/ledership photo/Pravat-Sir.png',
    linkedinUrl: 'https://www.linkedin.com/in/pravat-rout-a3490318/',
    shortBio:
      'Pravat leads digital marketing and growth engineering at HexaLearn, pairing search strategy, campaign execution, and content structure to connect with enterprise buyers.',
    fullBio: [
      'Pravat leads digital marketing and growth engineering at HexaLearn, pairing search strategy, campaign execution, and content structure to connect with enterprise buyers.',
      'His day-to-day work spans B2B performance campaigns, technical SEO, conversion optimization, Generative Engine Optimization (GEO) for AI search discovery, and multi-touch attribution analytics.',
      'He works closely with marketing and content teams to align demand-generation campaigns with measurable audience and conversion goals.',
      'Away from campaigns and dashboards, he enjoys cycling around town and listening to music.'
    ],
    highlights: [
      'Sr. Manager – Digital Marketing',
      'Lead for Digital Marketing and Growth Engineering',
      'Full-funnel B2B campaigns, technical SEO, conversion optimization, and Generative Engine Optimization (GEO) for AI search',
      'Multi-touch enterprise attribution and analytics',
      'Content and campaign alignment for B2B demand generation'
    ],
    passions: 'Cycling around town & listening to music',
    quote:
      'Modern search is no longer about matching keywords; it is about establishing authentic, authoritative context that answers user intent.'
  },
  {
    id: 'purusottam-jayasingh',
    name: 'Purusottam Jayasingh',
    title: 'Sr. Manager – Operations & QA',
    category: 'practice',
    practiceArea: 'QA & Quality Engineering',
    practiceSlug: '/services/qa-quality-engineering',
    image: '/images/ledership photo/Puru-Sir.png',
    linkedinUrl: 'https://www.linkedin.com/in/purusottam-jayasingh-6737b663/',
    shortBio:
      'Guarantees operational excellence and uncompromising quality standards across eLearning, software test automation, and ISO compliance release pipelines.',
    fullBio: [
      'Purusottam is a seasoned member of HexaLearn, bringing extensive experience across eLearning, quality assurance, and operations.',
      'He adeptly utilizes modern tools and technologies such as course authoring tools, testing software, and operational management platforms to ensure seamless operations at HexaLearn.',
      'His meticulous attention to detail ensures high standards are consistently met across ISO 9001:2015 and ISO/IEC 27001:2022 release management and security auditing, automated test suites, cross-browser matrix validation, regression coverage, and WCAG, ADA, and Section 508 compliance testing using JAWS, NVDA, and screen readers.',
      'Beyond his professional endeavors, Purusottam is passionate about football and exploring new destinations with friends.'
    ],
    highlights: [
      'Practice Lead for QA & Quality Engineering and Operations Governance',
      'ISO 9001:2015 & ISO/IEC 27001:2022 release management & security auditing',
      'Automated test suites, cross-browser matrix validation & regression coverage',
      'WCAG, ADA, and 508 compliance testing with JAWS, NVDA & screen-readers'
    ],
    passions: 'Competitive football & outdoor exploration with close friends',
    quote:
      'Quality is never an afterthought; it is the discipline of validating every user touchpoint against exacting standards before release.'
  }
];
