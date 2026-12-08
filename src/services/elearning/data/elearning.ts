import { ServicePageData } from '../../../components/templates/ServicePageTemplate';

/**
 * eLearning Practice — 8 Priority Services Data
 * Domain: eLearning & LXD
 * Maintained by: Developer 2 (eLearning Specialist)
 */
export const ELEARNING_SERVICES_DATA: Record<string, ServicePageData> = {
  'custom-elearning': {
    slug: 'custom-elearning',
    title: 'Custom learning',
    heroHeading: 'Custom learning',
    heroSubheading: 'That turns knowledge into impact',
    heroSubheadingStyle: {
      display: 'block',
      background:
        'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    category: 'eLearning & LXD',
    tagline: 'Instructional design, interactive course development, and technical delivery tailored to your organization.',
    heroDescription: 'Turn your organization\'s processes, products, and performance requirements into digital learning built around the way your people work. HexaLearn combines instructional design, interactive development, and technical delivery to create learning experiences tailored to your requirements.',
    businessProblem: {
      heading: 'Training built around your work, not a generic syllabus',
      description: 'Standard courses can cover common topics, but they may not reflect your systems, internal procedures, products, or customer situations. Custom learning gives you control over the content, examples, interactions, and assessments learners need for their roles.',
      painPoints: [
        'Off-the-shelf courses lack alignment with internal standard operating procedures and workflows.',
        'Generic training fails to reflect proprietary systems, tools, and operational environments.',
        'One-size-fits-all modules do not provide meaningful practice for organization-specific roles.',
        'Difficulties adapting commercial off-the-shelf courses to target LMS environments and compliance requirements.'
      ]
    },
    whatWeProvide: {
      heading: 'From learning objectives to working courses',
      description: 'HexaLearn provides end-to-end design and delivery to transform institutional knowledge into working digital courses.',
      offerings: [
        {
          title: 'Instructional design and storyboarding',
          desc: 'Define learning objectives, organize content, and plan how learners will practise and demonstrate understanding.',
          deliverables: ['Learning objective definitions', 'Modular content blueprints', 'Storyboards and interaction wireframes'],
          milestone: 'Instructional blueprint sign-off'
        },
        {
          title: 'Interactive course development',
          desc: 'Turn approved content into engaging digital experiences using scenarios, assessments, multimedia, and custom interactions where appropriate.',
          deliverables: ['Responsive HTML5 Course', 'Scenario-based activities', 'Custom assessments and practice exercises'],
          milestone: 'Responsive HTML5 & media sign-off'
        },
        {
          title: 'Technical delivery and testing',
          desc: 'Prepare and test course packages against the agreed delivery format, target devices, and LMS requirements.',
          deliverables: ['SCORM 1.2, 2004 and xAPI packages', 'LMS test environment validation', 'WCAG, ADA, and 508 compliance verification'],
          milestone: 'SCORM/xAPI/WCAG sandbox verified'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Understand the requirement', description: 'Identify the audience, business goal, source content, and learning objectives.' },
      { step: '02', title: 'Plan the learning experience', description: 'Agree on the learning structure, storyboard, and interaction approach.' },
      { step: '03', title: 'Develop and test', description: 'Build the course and test the agreed functionality and accessibility requirements.' },
      { step: '04', title: 'Review and deliver', description: "Review it with the client's Subject Matter Expert and deliver the package." }
    ],
    standardsAndTech: {
      standards: ['SCORM 1.2 and 2004', 'xAPI support', 'WCAG, ADA, and 508 compliance verification', 'ISO 9001:2015 & ISO/IEC 27001:2022'],
      platforms: ['Articulate Storyline 360', 'Adobe Captivate', 'Hexa Studio', 'Responsive HTML5']
    },
    useCases: [
      { sector: 'Banking & Financial Services (BFSI)', scenario: 'Anti-money laundering and compliance training', impact: 'Aligned training with internal operating procedures and compliance audit requirements.' },
      { sector: 'Healthcare & Life Sciences', scenario: 'Clinical workflow and equipment procedures', impact: 'Clear procedure simulations and reduced operational onboarding time for clinical staff.' },
      { sector: 'Manufacturing & Automotive', scenario: 'Technical workforce skills development', impact: 'Interactive equipment walkthroughs and standardized technical certification pathways.' }
    ],
    relatedServices: [
      { name: 'Learning Experience Design (LXD)', slug: '/services/elearning/learning-experience-design', category: 'eLearning & LXD' },
      { name: 'Scenario-based eLearning', slug: '/services/elearning/scenario-based', category: 'eLearning & LXD' },
      { name: 'SCORM & xAPI telemetry', slug: '/services/elearning/scorm-xapi', category: 'eLearning & LXD' },
      { name: 'Accessibility & WCAG compliance', slug: '/services/elearning/accessibility', category: 'eLearning & LXD' }
    ],
    faqDescription: 'Key technical and delivery considerations for planning, developing, and deploying custom enterprise courses.',
    faqBadge: 'VERIFIED DELIVERY STANDARDS',
    hideFaqReadyToScope: true,
    faqs: [
      { question: 'Can you work with our existing content and Subject Matter Expert?', answer: 'Yes. HexaLearn regularly works with raw source materials—including internal SOPs, slide decks, policy documents, system recordings, and technical manuals. Our instructional designers lead structured discovery sessions that respect and minimize your Subject Matter Expert\' time, turning complex organizational knowledge into clear, engaging courses.' },
      { question: 'Can the course use our brand and internal terminology?', answer: 'Yes. The visual treatment, language, examples, and learning activities can be aligned with your approved requirements.' },
      { question: 'Can you deliver courses for our LMS?', answer: 'Yes. Delivery formats and tracking requirements are agreed during scoping and tested against the intended environment.' },
      { question: 'Who owns the finished course?', answer: 'HexaLearn\'s stated model is 100% client IP ownership. The contract should define the deliverables and the source files included in the handover.' }
    ]
  },

  'learning-experience-design': {
    slug: 'learning-experience-design',
    title: 'Learning Experience Design (LXD)',
    heroHeading: 'Purposeful learning',
    heroSubheading: 'Meaningful experiences',
    heroSubheadingStyle: {
      display: 'block',
      background:
        'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    category: 'eLearning & LXD',
    tagline: 'Connect learning objectives, practice, and feedback into relevant learner experiences.',
    heroDescription: 'Design learning around what people need to achieve, how they work, and the challenges they face. HexaLearn connects learning objectives, content, practice, and feedback to create experiences that are relevant to the learner and the business.',
    businessProblem: {
      heading: 'Start with the learner and the outcome',
      description: 'Effective learning design begins by understanding the audience, their current knowledge, the required performance, and the context in which they will apply what they learn. Attractive screens or interactive features alone do not make learning effective without clear alignment to workplace performance.',
      painPoints: [
        'Training built without learner and task analysis often fails to address actual performance needs.',
        'Heavy content presentations cause cognitive overload and low practical retention.',
        'Interactive elements that do not reinforce learning objectives create distraction rather than understanding.',
        'Generic navigation structures frustrate learners trying to apply skills in their day-to-day work.'
      ]
    },
    whatWeProvide: {
      heading: 'Shape the experience around the objective',
      description: 'HexaLearn provides end-to-end design capabilities that can be scoped to project requirements, connecting learning objectives directly to working Course.',
      offerings: [
        {
          title: 'Learner and task analysis',
          desc: 'Understand the audience, job responsibilities, existing knowledge, and performance needs.',
          deliverables: ['Learner context profiles', 'Task and competency analysis', 'Performance goal alignment']
        },
        {
          title: 'Learning structure and flow',
          desc: 'Organize content into a logical sequence with appropriate explanations, examples, and practice.',
          deliverables: ['Curriculum blueprints', 'Logical content sequences', 'Scaffolded practice outlines']
        },
        {
          title: 'Interaction and assessment design',
          desc: 'Select activities, questions, scenarios, and feedback that support the learning objectives.',
          deliverables: ['Practice activity frameworks', 'Formative scenario wireframes', 'Objective-aligned rubrics']
        },
        {
          title: 'Interface and experience design',
          desc: 'Plan navigation, visual hierarchy, readability, and responsive behaviour.',
          deliverables: ['Clear interface navigation', 'Visual hierarchy specifications', 'Responsive layout testing']
        },
        {
          title: 'Evaluation and refinement',
          desc: 'Review the learning experience against agreed objectives, usability, and accessibility requirements.',
          deliverables: ['Usability walkthroughs', 'Objective alignment reviews', 'Accessibility and feedback checks']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Understand the audience and goal', description: 'Understand the audience, business goal, and performance gap.' },
      { step: '02', title: 'Define objectives and structure', description: 'Define the learning objectives and experience structure.' },
      { step: '03', title: 'Plan content and interactions', description: 'Plan content, practice, interactions, and assessment.' },
      { step: '04', title: 'Review with Subject Matter Expert', description: 'Review the design with relevant Subject Matter Expert.' },
      { step: '05', title: 'Refine for development', description: 'Refine the design and prepare it for development.' }
    ],
    standardsAndTech: {
      standards: ['Learner-centered design principles', 'Cognitive load management', 'WCAG, ADA, and 508 compliance verification', 'ISO 9001:2015 & ISO/IEC 27001:2022'],
      platforms: ['Articulate Storyline 360', 'Adobe Captivate', 'Hexa Studio', 'Responsive HTML5']
    },
    useCases: [
      { sector: 'Employee Onboarding', scenario: 'New hire role preparation and workplace culture immersion', impact: 'Structured journey that accelerates time to productivity and clarifies responsibilities.' },
      { sector: 'Product & Process Training', scenario: 'Complex operational procedures and equipment workflows', impact: 'Clear step-by-step guidance that reduces procedural errors on the job.' },
      { sector: 'Compliance Learning', scenario: 'Regulatory policy understanding and behavioral adherence', impact: 'Realistic scenarios that help staff recognize obligations and make sound decisions.' },
      { sector: 'Software Adoption', scenario: 'Enterprise system rollout and digital workflow transition', impact: 'Role-based walkthroughs that reduce user friction and support daily adoption.' },
      { sector: 'Professional Skills Development', scenario: 'Communication, client advisory, and leadership growth', impact: 'Reflective practice activities that support genuine behavioral change.' }
    ],
    relatedServices: [
      { name: 'Custom learning', slug: '/services/elearning/custom-elearning', category: 'eLearning & LXD' },
      { name: 'Scenario-based eLearning', slug: '/services/elearning/scenario-based', category: 'eLearning & LXD' },
      { name: 'Blended learning solutions', slug: '/services/elearning/blended-learning', category: 'eLearning & LXD' },
      { name: 'Microlearning & bite-sized content', slug: '/services/elearning/microlearning', category: 'eLearning & LXD' }
    ],
    faqs: [
      { question: 'How does learning experience design differ from converting existing content into an online course?', answer: 'Converting content typically transfers documents or slides directly into digital slides. Learning experience design begins with the learner, organizing content, practice activities, and feedback around what people need to accomplish in their roles.' },
      { question: 'What information should a client provide to start a project?', answer: 'Helpful starting information includes current training materials, standard operating procedures, audience profiles, business goals, and any delivery constraints or technology requirements.' },
      { question: 'How do instructional designers collaborate with Subject Matter Expert?', answer: 'Instructional designers work with Subject Matter Expert to clarify technical content, validate real-world examples, and review storyboards at agreed review milestones to maintain technical accuracy without unnecessary time demand.' },
      { question: 'How does the design account for different devices, accessibility, and learner needs?', answer: 'Designs are structured with responsive layouts, clear visual hierarchy, legible typography, and verified accessibility standards so learners can navigate courses effectively across agreed devices and environments.' }
    ]
  },

  'blended-learning': {
    slug: 'blended-learning',
    title: 'Blended learning solutions',
    heroHeading: 'Flexible learning',
    heroSubheading: 'Connected experiences',
    heroSubheadingStyle: {
      display: 'block',
      background:
        'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    category: 'eLearning & LXD',
    tagline: 'Connect digital learning, facilitated sessions, and practical application into a cohesive journey.',
    heroDescription: 'Combine digital learning, instructor-led sessions, and practical activities to support learning before, during, and after training. HexaLearn helps structure these elements into a connected learning journey based on the audience, learning objectives, and delivery requirements.',
    businessProblem: {
      heading: 'Connect learning across different formats',
      description: 'Blended learning is not simply a collection of online courses and classroom sessions. The formats should complement one another, with each activity serving a clear purpose across the learning journey.',
      painPoints: [
        'Disjointed online and classroom sessions leave learners confused about how concepts connect.',
        'Facilitators spend limited workshop time presenting basic information rather than guiding practical application.',
        'Without structured follow-up exercises, knowledge retention drops sharply once classroom sessions conclude.',
        'Inconsistent tracking across digital modules and facilitated events makes programme evaluation difficult.'
      ]
    },
    whatWeProvide: {
      heading: 'Build the right learning mix',
      description: 'HexaLearn helps organizations balance digital coursework, facilitated collaboration, and workplace application based on their specific delivery context.',
      offerings: [
        {
          title: 'Learning journey design',
          desc: 'Define how online and facilitated activities fit together into a cohesive structure.',
          deliverables: ['Blended curriculum architecture', 'Activity mapping across stages', 'Learner journey pathways']
        },
        {
          title: 'Digital learning development',
          desc: 'Create online modules, preparation materials, practice activities, and assessments as required.',
          deliverables: ['Pre-session digital modules', 'Interactive self-paced exercises', 'Knowledge checks and assessments']
        },
        {
          title: 'Facilitator and learner resources',
          desc: 'Develop supporting guides, activities, and materials when included in project scope.',
          deliverables: ['Facilitator session guides', 'Participant workbooks', 'Discussion prompts and job aids']
        },
        {
          title: 'Reinforcement and follow-up',
          desc: 'Plan refreshers, follow-up activities, or knowledge checks where appropriate.',
          deliverables: ['Post-training micro-refreshers', 'Workplace application assignments', 'Follow-up knowledge checks']
        },
        {
          title: 'Platform and delivery coordination',
          desc: 'Consider LMS delivery, access, scheduling, and the relationship between digital and instructor-led components.',
          deliverables: ['LMS trackable packages', 'Delivery schedule mapping', 'Access and technical verification']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Understand constraints and goals', description: 'Understand the audience, objectives, and delivery constraints.' },
      { step: '02', title: 'Determine delivery formats', description: 'Decide which objectives are best served by digital, facilitated, or practical learning.' },
      { step: '03', title: 'Sequence the learning journey', description: 'Sequence the activities into a coherent learning journey.' },
      { step: '04', title: 'Develop content and resources', description: 'Develop the agreed digital content and supporting resources.' },
      { step: '05', title: 'Test and confirm delivery', description: 'Test the learner journey and confirm delivery requirements.' }
    ],
    standardsAndTech: {
      standards: ['Blended curriculum mapping', 'SCORM tracking', 'WCAG, ADA, and 508 compliance verification', 'ISO 9001:2015 & ISO/IEC 27001:2022'],
      platforms: ['Hexa Studio', 'Articulate Storyline 360', 'LMS and virtual classroom platforms']
    },
    useCases: [
      { sector: 'Employee Onboarding', scenario: 'New hire onboarding programme', impact: 'Digital pre-boarding modules combined with cohort discussions and practical role coaching.' },
      { sector: 'System Implementation', scenario: 'Enterprise system rollout and adoption', impact: 'Self-paced software simulations paired with hands-on practice labs and quick-reference guides.' },
      { sector: 'Product Training', scenario: 'Technical sales and product education', impact: 'Foundational product knowledge delivered online, followed by facilitated customer pitch scenarios.' },
      { sector: 'Leadership Development', scenario: 'Management and coaching skills development', impact: 'Theoretical leadership principles explored digitally with peer practice workshops and workplace exercises.' },
      { sector: 'Process Changes', scenario: 'Operational workflow and safety updates', impact: 'Digital briefing of updated standards followed by on-site team walkthroughs and practical verification.' }
    ],
    relatedServices: [
      { name: 'Custom learning', slug: '/services/elearning/custom-elearning', category: 'eLearning & LXD' },
      { name: 'Learning Experience Design (LXD)', slug: '/services/elearning/learning-experience-design', category: 'eLearning & LXD' },
      { name: 'Scenario-based eLearning', slug: '/services/elearning/scenario-based', category: 'eLearning & LXD' },
      { name: 'Microlearning & bite-sized content', slug: '/services/elearning/microlearning', category: 'eLearning & LXD' }
    ],
    faqs: [
      { question: 'When is Blended learning more appropriate?', answer: 'Blended learning is ideal when training involves interpersonal skills, complex problem-solving, or practical hands-on tasks that benefit from discussion and guidance alongside independent digital study.' },
      { question: 'Can existing digital courses be incorporated into a blended programme?', answer: 'Yes. Existing digital modules, reference documents, or webinars can be reviewed and integrated into the learning journey alongside new activities.' },
      { question: 'How do digital learning and instructor-led sessions complement one another?', answer: 'Digital modules can introduce core concepts and background information beforehand, allowing instructor-led time to focus on questions, collaborative discussions, and realistic practice.' },
      { question: 'How can the programme be delivered through an LMS or other agreed channels?', answer: 'Digital modules can be published as SCORM packages for LMS delivery, while facilitator resources, session schedules, and supplementary guides can be hosted on agreed enterprise portals.' }
    ]
  },

  'scenario-based': {
    slug: 'scenario-based',
    title: 'Scenario-based eLearning',
    heroHeading: 'Realistic workplace scenarios',
    heroSubheading: 'Practice decisions, build confidence',
    heroSubheadingStyle: {
      display: 'block',
      background:
        'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    category: 'eLearning & LXD',
    tagline: 'Practice complex workplace decisions and evaluate consequences in safe branching environments.',
    heroDescription: 'Help employees practise difficult workplace decisions before they face them on the job. HexaLearn develops branching learning experiences around realistic situations, meaningful choices, and feedback that helps learners understand the consequences of their decisions.',
    businessProblem: {
      heading: 'Move beyond questions with obvious answers',
      description: 'Some workplace challenges require judgement, not just recall. Scenario-based learning puts learners in realistic situations where they must assess information, choose a response, and learn from the outcome.',
      painPoints: [
        'Multiple-choice questions test recall but fail to prepare employees for ambiguous workplace decisions.',
        'On-the-job trial and error carries high financial, safety, or operational risks.',
        'Learners lack opportunities to explore the consequences of suboptimal decisions in a safe setting.',
        'Standard training struggles to measure critical thinking and situational judgment.'
      ]
    },
    whatWeProvide: {
      heading: 'Build practice around real decisions',
      description: 'HexaLearn designs and develops branching scenarios that reflect genuine workplace situations, choices, and consequences.',
      offerings: [
        {
          title: 'Branching decisions',
          desc: 'Let learners choose different responses and follow relevant paths through a situation.',
          deliverables: ['Branching logic maps', 'Decision path scripts', 'Consequence outlines'],
          milestone: 'Branching logic & path sign-off'
        },
        {
          title: 'Realistic workplace situations',
          desc: 'Build scenarios around approved processes, customer interactions, compliance situations, or operational decisions.',
          deliverables: ['Authentic workplace context', 'Contextual dialogue and assets', 'Role-specific scenarios'],
          milestone: 'Authentic context & storyboard sign-off'
        },
        {
          title: 'Feedback and assessment',
          desc: 'Explain why a decision matters and assess understanding against agreed learning objectives.',
          deliverables: ['Constructive outcome feedback', 'Remediation guidance', 'Formative decision rubrics'],
          milestone: 'Decision rubric & feedback sign-off'
        },
        {
          title: 'Learning data',
          desc: 'Where the chosen authoring and delivery technology supports it, capture assessment results, and selected interactions.',
          deliverables: ['LMS completion tracking', 'Score and attempt metrics', 'Interaction reporting where supported'],
          milestone: 'LMS telemetry & tracking verified'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Identify key decisions', description: 'Determine what learners need to recognize, assess, or decide.' },
      { step: '02', title: 'Gather real situations', description: 'Work with Subject Matter Expert to gather realistic situations and common mistakes.' },
      { step: '03', title: 'Map the scenario', description: 'Plan the decision paths, feedback, and learning outcomes.' },
      { step: '04', title: 'Develop and test', description: 'Build and review the scenario, including its branching logic and agreed tracking behaviour.' }
    ],
    standardsAndTech: {
      standards: ['Branching scenario design', 'SCORM tracking', 'WCAG, ADA, and 508 compliance verification', 'ISO 9001:2015 & ISO/IEC 27001:2022'],
      platforms: ['Articulate Storyline 360', 'Hexa Studio', 'Responsive HTML5']
    },
    useCases: [
      { sector: 'Customer Service', scenario: 'Customer service and complaint handling', impact: 'Practical decision paths for resolving complex client disputes without frontline risk.' },
      { sector: 'Compliance & Ethics', scenario: 'Compliance, ethics, and information security', impact: 'Simulated breach identification and practical guidance for regulatory escalation.' },
      { sector: 'Workplace Safety', scenario: 'Workplace safety and operational procedures', impact: 'Safe practice of high-consequence operational protocols and emergency safety checks.' },
      { sector: 'Sales & Advisory', scenario: 'Sales conversations and product recommendations', impact: 'Realistic customer need analysis, objection handling, and consultative recommendations.' },
      { sector: 'Leadership & Management', scenario: 'Leadership, coaching, and people-management decisions', impact: 'Nuanced team leadership conversations with constructive feedback on communication choices.' }
    ],
    relatedServices: [
      { name: 'Custom learning', slug: '/services/elearning/custom-elearning', category: 'eLearning & LXD' },
      { name: 'Learning Experience Design (LXD)', slug: '/services/elearning/learning-experience-design', category: 'eLearning & LXD' },
      { name: 'SCORM & xAPI telemetry', slug: '/services/elearning/scorm-xapi', category: 'eLearning & LXD' },
      { name: '3D product & industrial animation', slug: '/services/multimedia/3d-animation', category: 'Multimedia & Creative' }
    ],
    faqs: [
      { question: 'How complex can a scenario be?', answer: 'Complexity depends on the learning objective, the number of decisions, and the time available. The branching structure is agreed during design.' },
      { question: 'Do we need to provide real examples?', answer: 'Subject Matter Expert can provide situations, approved procedures, and common challenges. Sensitive details can be adapted for the learning experience.' },
      { question: 'Can decisions be tracked in an LMS?', answer: 'Completion and assessment tracking depend on the course format and target LMS. More detailed interaction tracking requires compatible technology and should be confirmed during scoping.' }
    ]
  },

  'microlearning': {
    slug: 'microlearning',
    title: 'Microlearning and bite-sized content',
    heroHeading: 'Focused content &',
    heroSubheading: 'Faster learning',
    heroSubheadingStyle: {
      display: 'block',
      background:
        'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    category: 'eLearning & LXD',
    tagline: 'Focused, single-objective learning units designed for targeted practice and point-of-need support.',
    heroDescription: 'Break complex topics into focused learning units that help employees build knowledge around specific tasks, concepts, or decisions. HexaLearn develops short digital learning experiences that fit into a broader training programme or support targeted learning needs.',
    businessProblem: {
      heading: 'Focus on one learning need at a time',
      description: 'Microlearning organizes content around a clear learning objective, such as understanding a process, practising a decision, refreshing knowledge, or learning a specific feature. Microlearning is not simply cutting a long course into smaller screens; each unit has a defined purpose and an appropriate level of explanation, practice, or assessment.',
      painPoints: [
        'Lengthy, monolithic courses make it difficult for employees to locate specific answers during daily work.',
        'Arbitrarily cutting existing slide decks into short screens without instructional focus creates fragmented learning.',
        'Employees struggle to retain critical compliance, product, or operational details without targeted refreshers.',
        'Dense desktop training formats create friction for mobile, deskless, and field-based teams.'
      ]
    },
    whatWeProvide: {
      heading: 'Create short learning experiences with a clear purpose',
      description: 'HexaLearn provides modular capabilities that can be selected according to project scope, transforming complex subjects into purposeful micro-units.',
      offerings: [
        {
          title: 'Content analysis and segmentation',
          desc: 'Identify meaningful learning units within existing material, documentation, or operational guidelines.',
          deliverables: ['Curriculum breakdown maps', 'Single-objective unit outlines', 'Modular topic blueprints']
        },
        {
          title: 'Focused instructional design',
          desc: 'Give each unit a clear objective, logical instructional flow, and practical relevance.',
          deliverables: ['Concise storyboards', 'Action-oriented scriptwriting', 'Focused interaction wireframes']
        },
        {
          title: 'Interactive practice and knowledge checks',
          desc: 'Use suitable questions, examples, short scenarios, or interactions to reinforce comprehension.',
          deliverables: ['Formative decision checks', 'Interactive knowledge widgets', 'Immediate feedback rubrics']
        },
        {
          title: 'Responsive digital development',
          desc: 'Design learning for the agreed devices, screen resolutions, and delivery environments.',
          deliverables: ['Responsive HTML5 modules', 'Mobile-friendly micro-assets', 'Optimized lightweight packages']
        },
        {
          title: 'Learning sequence and reinforcement',
          desc: 'Connect individual units into a structured pathway or use them as targeted refreshers where appropriate.',
          deliverables: ['Curated learning tracks', 'Refresher scheduling maps', 'Quick-reference digital job aids']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Identify need and objective', description: 'Identify the learner need, workplace context, and specific learning objective.' },
      { step: '02', title: 'Review and separate topics', description: 'Review source content and separate distinct topics into focused learning units.' },
      { step: '03', title: 'Design unit flow', description: 'Design each unit around its objective with appropriate explanation and practice.' },
      { step: '04', title: 'Develop content and interactions', description: 'Develop the agreed digital content, interactive elements, and assessments.' },
      { step: '05', title: 'Review and confirm delivery', description: 'Review the units with stakeholders and confirm technical delivery requirements.' }
    ],
    standardsAndTech: {
      standards: ['Modular curriculum mapping', 'SCORM tracking', 'WCAG, ADA, and 508 compliance verification', 'ISO 9001:2015 & ISO/IEC 27001:2022'],
      platforms: ['Hexa Studio', 'Articulate Storyline 360', 'Responsive HTML5']
    },
    useCases: [
      { sector: 'Employee Onboarding', scenario: 'Onboarding refreshers and procedural orientation', impact: 'Structured bite-sized units that help new hires revisit core workflows during their first weeks.' },
      { sector: 'Product & Process Updates', scenario: 'Product feature guidance and operational updates', impact: 'Concise briefings that help staff adopt updated specifications and standard operating procedures.' },
      { sector: 'Software Adoption', scenario: 'Enterprise software feature walkthroughs and tips', impact: 'Targeted visual guides that support end users through specific digital tasks at the point of need.' },
      { sector: 'Compliance & Ethics', scenario: 'Compliance reminders and regulatory knowledge checks', impact: 'Regular short reminders that keep critical policies and ethical expectations top of mind.' },
      { sector: 'Sales & Advisory', scenario: 'Sales enablement and product knowledge reinforcement', impact: 'Accessible product comparisons and consultative talking points available before customer meetings.' },
      { sector: 'Performance Support', scenario: 'Recurring operational tasks and safety checks', impact: 'On-demand checklists that guide field personnel through multi-step procedures accurately.' }
    ],
    relatedServices: [
      { name: 'Custom learning', slug: '/services/elearning/custom-elearning', category: 'eLearning & LXD' },
      { name: 'Learning Experience Design (LXD)', slug: '/services/elearning/learning-experience-design', category: 'eLearning & LXD' },
      { name: 'Blended learning solutions', slug: '/services/elearning/blended-learning', category: 'eLearning & LXD' },
      { name: 'Gamified learning & serious games', slug: '/services/elearning/gamified-learning', category: 'eLearning & LXD' }
    ],
    faqs: [
      { question: 'How does microlearning differ from a conventional eLearning course?', answer: 'Conventional eLearning courses typically cover broad topics across multiple learning objectives in a single linear session. Microlearning focuses on one specific objective per unit so learners can review key concepts quickly and apply them directly on the job.' },
      { question: 'How long should a microlearning unit be?', answer: 'The duration depends on the specific learning objective and task complexity, typically ranging between two to seven minutes. The goal is to provide sufficient explanation and practice without unnecessary content.' },
      { question: 'Can existing courses or documents be converted into focused units?', answer: 'Yes. Existing manuals, presentations, and lengthy course catalogs can be analyzed, segmented, and redesigned into structured microlearning modules with clear objectives.' },
      { question: 'How can microlearning content be organized and delivered through an LMS?', answer: 'Units can be packaged as SCORM or xAPI modules, grouped into curriculum tracks, or delivered as standalone learning objects and searchable job aids depending on LMS capabilities.' }
    ]
  },

  'gamified-learning': {
    slug: 'gamified-learning',
    title: 'Gamified learning and serious games',
    heroHeading: 'Interactive challenges &',
    heroSubheading: 'Measurable learning',
    heroSubheadingStyle: {
      display: 'block',
      background:
        'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    category: 'eLearning & LXD',
    tagline: 'Connect meaningful challenges, decisions, feedback, and progression to clear learning objectives.',
    heroDescription: 'Make learning more participatory by connecting meaningful challenges, decisions, feedback, and progress to clear learning objectives. HexaLearn designs gamified learning experiences and serious games around the skills, knowledge, and workplace behaviours learners need to practise.',
    businessProblem: {
      heading: 'Make participation serve the learning objective',
      description: 'Gamification applies selected game elements, such as progress, challenges, feedback, or rewards, to a learning experience. Serious games use a more game-like structure in which learners practise, make decisions, or solve problems to achieve a defined learning purpose. Points, badges, and leaderboards are not automatically effective; the design must support the learning objective rather than distract from it.',
      painPoints: [
        'Superficial game mechanics like arbitrary points or badges fail to improve comprehension or performance.',
        'Overly complex gameplay distracts learners from the underlying core learning objectives.',
        'Passive training formats fail to build decision-making confidence in complex, high-stakes environments.',
        'Difficulty integrating game scores and decision data into existing enterprise LMS reporting systems.'
      ]
    },
    whatWeProvide: {
      heading: 'Build meaningful challenges into learning',
      description: 'HexaLearn scopes gamification and serious games to project requirements, aligning interactive mechanics directly with required workplace competencies.',
      offerings: [
        {
          title: 'Learning challenge design',
          desc: 'Define the objective, challenge, rules, and expected learner actions.',
          deliverables: ['Challenge definition frameworks', 'Learning goal alignment maps', 'Rule and constraint guidelines']
        },
        {
          title: 'Game mechanics and progression',
          desc: 'Select appropriate rules, levels, progress indicators, rewards, or feedback.',
          deliverables: ['Progression system designs', 'Scoring and feedback models', 'Mastery milestones']
        },
        {
          title: 'Scenario and decision-based activities',
          desc: 'Let learners apply knowledge through choices and consequences where appropriate.',
          deliverables: ['Branching decision trees', 'Realistic consequence paths', 'Reflective feedback sequences']
        },
        {
          title: 'Visual and interactive development',
          desc: 'Create the agreed game-like interactions, interface, and supporting media.',
          deliverables: ['Custom UI and challenge boards', 'Interactive scenario widgets', 'Responsive visual assets']
        },
        {
          title: 'Assessment and delivery',
          desc: 'Align feedback and assessment with learning objectives, then confirm agreed technical delivery requirements.',
          deliverables: ['Competency-aligned scoring', 'LMS tracking integration', 'Handover and delivery packages']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Identify objective and behaviour', description: 'Identify the learning objective and intended learner behaviour.' },
      { step: '02', title: 'Define challenge and rules', description: 'Define the challenge, rules, constraints, and feedback mechanisms.' },
      { step: '03', title: 'Map journey and progression', description: 'Map the learner journey, difficulty progression, and assessment criteria.' },
      { step: '04', title: 'Develop interactions and assets', description: 'Develop the agreed interactions, visual interfaces, and game elements.' },
      { step: '05', title: 'Test and confirm delivery', description: 'Test the experience, review with stakeholders, and confirm delivery requirements.' }
    ],
    standardsAndTech: {
      standards: ['Challenge-based learning design', 'SCORM tracking', 'WCAG, ADA, and 508 compliance verification', 'ISO 9001:2015 & ISO/IEC 27001:2022'],
      platforms: ['Hexa Studio', 'Articulate Storyline 360', 'Responsive HTML5']
    },
    useCases: [
      { sector: 'Product & Process Knowledge', scenario: 'Product specifications and operational workflows', impact: 'Interactive simulation challenges that reinforce recall and accurate procedural execution.' },
      { sector: 'Employee Onboarding', scenario: 'New hire immersion and organizational discovery', impact: 'Guided mission-based journeys that familiarize employees with company culture and key teams.' },
      { sector: 'Compliance & Information Security', scenario: 'Threat awareness and regulatory escalation protocols', impact: 'Simulated phishing and security dilemma games that build practical risk-recognition habits.' },
      { sector: 'Customer Service & Sales', scenario: 'Consultative client conversations and objection handling', impact: 'Branching dialogue challenges where learners explore optimal customer responses safely.' },
      { sector: 'Safety & Operational Decisions', scenario: 'Emergency protocols and hazard response procedures', impact: 'Timed decision challenges that build confidence in high-consequence operational protocols.' },
      { sector: 'Leadership & Professional Skills', scenario: 'Team coaching and conflict resolution scenarios', impact: 'Nuanced roleplay challenges providing constructive feedback on communication styles.' }
    ],
    relatedServices: [
      { name: 'Custom learning', slug: '/services/elearning/custom-elearning', category: 'eLearning & LXD' },
      { name: 'Scenario-based eLearning', slug: '/services/elearning/scenario-based', category: 'eLearning & LXD' },
      { name: 'Learning Experience Design (LXD)', slug: '/services/elearning/learning-experience-design', category: 'eLearning & LXD' },
      { name: 'Microlearning & bite-sized content', slug: '/services/elearning/microlearning', category: 'eLearning & LXD' }
    ],
    faqs: [
      { question: 'What is the difference between gamification and serious games?', answer: 'Gamification adds game elements such as progress bars, challenges, and feedback to a conventional learning experience. Serious games use a structured game environment where gameplay itself serves a specific educational or training goal.' },
      { question: 'Can gamified elements be added to an existing course?', answer: 'Yes. Existing courses can often be enhanced by introducing meaningful decision points, challenge activities, progress tracking, and constructive feedback without rebuilding the entire curriculum.' },
      { question: 'Are points, badges, and leaderboards necessary for effective gamification?', answer: 'No. Effective gamification focuses on meaningful challenges, realistic practice, and timely feedback. Leaderboards or points are only included when they align with the culture and learning objective.' },
      { question: 'How can gamified courses be delivered and tracked in an LMS?', answer: 'Courses are packaged using standard SCORM or xAPI protocols. LMS tracking typically captures completion status, scores, attempts, and time spent, with detailed telemetry agreed during project scoping.' }
    ]
  },

  '360-degree': {
    slug: '360-degree',
    title: '360-degree interactive eLearning',
    heroHeading: 'Interactive hotspots &',
    heroSubheading: 'Custom delivery',
    heroSubheadingStyle: {
      display: 'block',
      background:
        'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    category: 'eLearning & LXD',
    tagline: 'Explore physical environments, equipment, and workflows through interactive panoramic scenes.',
    heroDescription: 'Use panoramic environments and interactive hotspots to help learners explore places, equipment, or processes from different viewpoints. HexaLearn develops 360-degree learning experiences around your content, learning objectives, and agreed delivery requirements.',
    businessProblem: {
      heading: 'Explore from different viewpoints',
      description: 'Panoramic scenes and interactive elements help learners explore physical environments, notice relevant operational details, and understand spatial relationships without on-site travel risk. 360-degree learning provides valuable spatial context, but effective instruction depends on pairing exploration with clear learning objectives.',
      painPoints: [
        'Physical site tours are expensive, logistically complex, and disruptive to daily workplace operations.',
        'Static photos and linear videos fail to convey spatial orientation and equipment relationships.',
        'Learners arriving at hazardous or regulated facilities lack advance familiarization with layout and safety zones.',
        'Immersive content built without clear instructional focus creates wandering rather than structured skill acquisition.'
      ]
    },
    whatWeProvide: {
      heading: 'What can be included',
      description: 'HexaLearn designs and develops browser-based 360-degree learning experiences that integrate structured exploration, interactive callouts, and formative checks.',
      offerings: [
        {
          title: 'Panoramic scene preparation and integration',
          desc: 'Prepare and structure spherical or panoramic scenes for digital delivery.',
          deliverables: ['Panoramic asset optimization', 'Scene orientation mapping', 'Web-ready environment staging']
        },
        {
          title: 'Interactive hotspots and media',
          desc: 'Position interactive hotspots with labels, supporting information, or media.',
          deliverables: ['Contextual information callouts', 'Audio narration overlays', 'Detail zoom and image popups']
        },
        {
          title: 'Guided exploration and navigation',
          desc: 'Connect multiple scenes with intuitive navigation markers and logical pathways.',
          deliverables: ['Multi-scene navigation maps', 'Floorplan and orientation aids', 'Guided tour pathways']
        },
        {
          title: 'Knowledge checks and feedback',
          desc: 'Embed formative questions, identification tasks, and feedback to reinforce learning objectives.',
          deliverables: ['Hotspot discovery tasks', 'Scenario decision questions', 'Formative feedback rubrics']
        },
        {
          title: 'Responsive behaviour and delivery testing',
          desc: 'Test interactions and navigation performance across agreed desktop and mobile devices.',
          deliverables: ['Cross-device usability testing', 'Touch and click event validation', 'Delivery package handover']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Define objective and review media', description: 'Define the learning objective, target audience, and review available source media.' },
      { step: '02', title: 'Plan scenes and hotspots', description: 'Plan scenes, navigation pathways, and meaningful interactive hotspots.' },
      { step: '03', title: 'Develop interactive experience', description: 'Develop the interactive panoramic experience and supporting learning elements.' },
      { step: '04', title: 'Review and refine content', description: 'Review the experience with stakeholders and refine instructional content.' },
      { step: '05', title: 'Test and confirm delivery', description: 'Test on agreed devices and delivery environments, then hand over agreed outputs.' }
    ],
    standardsAndTech: {
      standards: ['Panoramic scene mapping', 'SCORM tracking', 'WCAG, ADA, and 508 compliance verification', 'ISO 9001:2015 & ISO/IEC 27001:2022'],
      platforms: ['Hexa Studio', 'Articulate Storyline 360', 'Responsive HTML5']
    },
    useCases: [
      { sector: 'Workplace & Site Familiarization', scenario: 'Remote onboarding and facility familiarization', impact: 'Realistic walkthroughs that help new team members navigate physical campuses and emergency exits before day one.' },
      { sector: 'Facility & Environment Tours', scenario: 'Healthcare, lab, and cleanroom orientation', impact: 'Structured tours that introduce sterile zones, access controls, and procedural protocols safely.' },
      { sector: 'Equipment & Process Orientation', scenario: 'Industrial machinery and plant equipment', impact: 'Detailed inspection of machinery panels, safety valves, and operational controls without equipment downtime.' },
      { sector: 'Pre-Visit Preparation', scenario: 'Field operations and infrastructure inspections', impact: 'Visual reconnaissance of physical locations prior to scheduled in-person audits or maintenance visits.' },
      { sector: 'Scenario Context Setting', scenario: 'Operational case study and safety training', impact: 'Spatial immersion that grounds learners in an authentic workplace situation before working through a scenario.' }
    ],
    relatedServices: [
      { name: 'Custom learning', slug: '/services/elearning/custom-elearning', category: 'eLearning & LXD' },
      { name: 'Scenario-based eLearning', slug: '/services/elearning/scenario-based', category: 'eLearning & LXD' },
      { name: 'Learning Experience Design (LXD)', slug: '/services/elearning/learning-experience-design', category: 'eLearning & LXD' },
      { name: 'Gamified learning & serious games', slug: '/services/elearning/gamified-learning', category: 'eLearning & LXD' }
    ],
    faqs: [
      { question: 'What is 360-degree interactive eLearning?', answer: 'It is a web-based learning experience that uses panoramic photography or video to allow learners to pan across a full 360-degree scene. Interactive hotspots, guided questions, and audio callouts are layered over the scene to highlight key details and support learning goals.' },
      { question: 'Can HexaLearn work with existing 360-degree photos or videos?', answer: 'Yes. HexaLearn can review and optimize your approved 360-degree panoramic photos or pre-recorded footage, integrating navigation, hotspots, and instructional assessments into the existing imagery.' },
      { question: 'Can learners interact with hotspots and knowledge checks?', answer: 'Yes. Hotspots can display text descriptions, close-up images, audio narration, and interactive questions that require learners to locate equipment, identify hazards, or confirm procedures before progressing.' },
      { question: 'Will the experience work on mobile devices?', answer: 'Yes. Experiences are built with responsive HTML5 standards, enabling touch-based panning and hotspot interaction across modern smartphones, tablets, and desktop browsers without requiring specialized headsets or apps.' },
      { question: 'Can it be delivered through an LMS?', answer: 'Yes. The completed 360-degree experience can be packaged as a trackable SCORM package for delivery and completion recording within your learning management system.' }
    ]
  },

  'scorm-xapi': {
    slug: 'scorm-xapi',
    title: 'SCORM & xAPI telemetry',
    heroHeading: 'Learning integration &',
    heroSubheading: 'Progress monitoring',
    heroSubheadingStyle: {
      display: 'block',
      background:
        'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    category: 'eLearning & LXD',
    tagline: 'Configure, validate, and test course packages for LMS tracking and xAPI event reporting.',
    heroDescription: 'Prepare digital learning for the tracking and reporting environment your organization uses. HexaLearn helps configure and test course packages against agreed SCORM requirements and xAPI event reporting, where supported by your delivery environment.',
    businessProblem: {
      heading: 'Course tracking that fits your delivery environment',
      description: 'Package requirements, LMS runtime behavior, and reporting expectations should be clarified before deployment. SCORM and xAPI serve different tracking roles: SCORM packages communicate runtime status to an LMS, while xAPI captures activity statements sent to a Learning Record Store (LRS). Tracking fidelity depends on aligning course architecture with your specific platform capabilities.',
      painPoints: [
        'Mismatched SCORM manifest versions can cause course completion or scoring records to fail within the host LMS.',
        'Standard SCORM tracking records only course-level milestones, offering limited visibility into specific internal decisions.',
        'Deploying courses without pre-validation across staging environments leads to learner bookmarking and launch errors.',
        'Implementing xAPI without clear statement mapping and endpoint validation results in incomplete or disordered data.'
      ]
    },
    whatWeProvide: {
      heading: 'SCORM & xAPI configuration capabilities',
      description: 'HexaLearn configures and verifies course packages to ensure consistent delivery, completion reporting, and scoped event telemetry.',
      offerings: [
        {
          title: 'SCORM package configuration & testing',
          desc: 'Confirm the required SCORM version, configure package manifests, test launch, completion, progress, and scores.',
          deliverables: ['SCORM 1.2/2004 packages', 'Manifest schema configuration', 'Completion and score validation']
        },
        {
          title: 'xAPI statement mapping and reporting',
          desc: 'Identify learning activities to record, map them to standard xAPI statement structures, and validate delivery to a configured LRS.',
          deliverables: ['xAPI activity mapping profiles', 'Statement payload validation', 'LRS endpoint connection testing']
        },
        {
          title: 'Cross-platform LMS validation',
          desc: 'Test packages in SCORM Cloud and staging LMS environments to confirm runtime stability, bookmarking, and score capture before rollout.',
          deliverables: ['SCORM Cloud diagnostic reports', 'Staging LMS test execution', 'Package remediation and verification']
        },
        {
          title: 'Delivery documentation and handover',
          desc: 'Document tracking variables, event coverage, known limitations, and deployment guidelines for LMS administrators.',
          deliverables: ['LMS administrator setup guides', 'Tracking field specifications', 'Production handover packages']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Confirm standards and expectations', description: 'Confirm the LMS, required standard, and tracking expectations.' },
      { step: '02', title: 'Review source and requirements', description: 'Review the course source, package structure, and reporting requirements.' },
      { step: '03', title: 'Configure package and tracking', description: 'Configure or export the package and implement agreed tracking.' },
      { step: '04', title: 'Test in agreed environment', description: 'Test in the agreed environment and validate expected tracking behaviour.' },
      { step: '05', title: 'Document results and handover', description: 'Document results, limitations, and handover requirements.' }
    ],
    standardsAndTech: {
      standards: ['SCORM 1.2/2004', 'xAPI IEEE 9274.1.1', 'WCAG, ADA, and 508 compliance verification', 'ISO 9001:2015 & ISO/IEC 27001:2022'],
      platforms: ['Rustici SCORM Cloud', 'Enterprise LMS platforms', 'Configured LRS endpoints']
    },
    useCases: [
      { sector: 'Compliance Reporting', scenario: 'Mandatory regulatory training records', impact: 'Accurate SCORM completion and mastery score capture to maintain verifiable audit trails within the client LMS.' },
      { sector: 'Legacy Course Modernization', scenario: 'Packaging legacy course catalogs for modern LMS platforms', impact: 'Re-packaging and testing older course libraries to ensure smooth launch and reliable bookmarking across updated LMS instances.' },
      { sector: 'Scenario Telemetry', scenario: 'Granular tracking of complex simulation choices', impact: 'Mapping critical decision paths to xAPI statements so instructional teams can review common decision patterns in an LRS.' },
      { sector: 'Multi-Tenant LMS Distribution', scenario: 'Standardizing packages for diverse client portals', impact: 'Validating SCORM packages against multiple LMS engines to confirm consistent launch and completion behavior across external partner systems.' },
      { sector: 'Assessment and Certification', scenario: 'High-stakes technical certification exams', impact: 'Rigorous verification of score reporting, attempt limits, and completion flags in enterprise learning environments.' }
    ],
    relatedServices: [
      { name: 'Custom learning', slug: '/services/elearning/custom-elearning', category: 'eLearning & LXD' },
      { name: 'Scenario-based eLearning', slug: '/services/elearning/scenario-based', category: 'eLearning & LXD' },
      { name: 'LMS selection & integration', slug: '/services/elearning/lms-integration', category: 'eLearning & LXD' },
      { name: 'Microlearning & bite-sized content', slug: '/services/elearning/microlearning', category: 'eLearning & LXD' }
    ],
    faqs: [
      { question: 'What is the difference between SCORM & xAPI?', answer: 'SCORM is an established standard designed primarily for courses running inside a web browser and communicating directly with an LMS. xAPI is a flexible data specification that records learning activities as statements (actor-verb-object) and sends them to a Learning Record Store (LRS), whether the learning happens inside or outside an LMS.' },
      { question: 'What can an LMS track from a SCORM course?', answer: 'Depending on the SCORM version and package configuration, an LMS can track launch status, completion status, time spent, score, bookmarking (suspend data), and pass/fail states. Detailed interactions within the course require specific configuration.' },
      { question: 'Does xAPI require an LRS?', answer: 'Yes. To receive, store, and report on xAPI statements, you must have access to a configured Learning Record Store (LRS), either embedded within a modern LMS or hosted as a separate enterprise service.' },
      { question: 'Can an existing course be checked for SCORM compatibility?', answer: 'Yes. HexaLearn can inspect existing course packages, test them in diagnostic tools like SCORM Cloud, and review manifest files to identify why completion or scoring issues may be occurring.' },
      { question: 'Will a package work with every LMS?', answer: 'While SCORM is an industry standard, different LMS platforms interpret specific tracking fields and runtime scripts differently. Compatibility should always be confirmed through testing against the target LMS environment rather than assumed.' }
    ]
  },

  'lms-integration': {
    slug: 'lms-integration',
    title: 'LMS selection & integration',
    heroHeading: 'Learning systems &',
    heroSubheading: ' Seamless integration',
    heroSubheadingStyle: {
      display: 'block',
      background:
        'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    category: 'eLearning & LXD',
    tagline: 'End-to-end LMS evaluation, deployment, data migration, and enterprise HR system synchronization.',
    heroDescription: 'HexaLearn helps global organizations select, deploy, configure, and integrate modern Learning Management Systems-ensuring seamless user provisioning, SSO, and compliance reporting.',
    businessProblem: {
      heading: 'Navigating LMS vendor lock-in, complex migrations & integration failure',
      description: 'Selecting the wrong LMS or poorly executing migration results in hundreds of hours of manual user provisioning, lost historical compliance records, and employee frustration.',
      painPoints: [
        'Exorbitant per-user saas license fees with rigid, uncustomizable workflows.',
        'Data corruption when migrating millions of historical transcript records.',
        'Disconnected HR systems and active directory systems requiring manual roster updates.'
      ]
    },
    whatWeProvide: {
      heading: 'Enterprise LMS advisory & implementation',
      description: 'Independent evaluation, turnkey migration, and deep API integrations.',
      offerings: [
        {
          title: 'LMS vendor evaluation & RFP advisory',
          desc: 'Objective gap analysis comparing Canvas, Moodle Workplace, Cornerstone, Docebo, and Workday.',
          deliverables: ['RFP matrix & feature scoring', 'Total cost of ownership (TCO) Models', 'Architecture roadmap']
        },
        {
          title: 'Zero-downtime data & transcript migration',
          desc: 'Automated ETL pipelines extracting, sanitizing, and migrating historical learning records.',
          deliverables: ['Data mapping scripts', 'Historical transcript migration', 'Pre/post migration audit reports']
        },
        {
          title: 'Enterprise SSO & HR system sync pipelines',
          desc: 'Automating user lifecycle management with Okta, Azure AD, Workday, SAP SuccessFactors, and BambooHR.',
          deliverables: ['SAML 2.0/OAuth2 SSO setup', 'Automated SCIM user provisioning', 'Custom webhook bridges']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Requirements & architecture audit', description: 'Mapping organizational hierarchies, compliance rules, and API endpoints.' },
      { step: '02', title: 'Instance setup & customization', description: 'Deploying multi-tenant sub-portals, custom branding, and role permissions.' },
      { step: '03', title: 'Data migration & pipeline build', description: 'Running automated ETL scripts on historical data with strict checksum audits.' },
      { step: '04', title: 'UAT & administrator enablement', description: 'Executive training, administrator handover, and 24/7 post-launch monitoring.' }
    ],
    standardsAndTech: {
      standards: ['SAML 2.0/OIDC', 'SCIM 2.0', 'REST/GraphQL APIs', 'ISO/IEC 27001:2022 data privacy'],
      platforms: ['Custom LMS Architectures', 'Moodle Workplace', 'Canvas', 'Cornerstone', 'SuccessFactors', 'Workday']
    },
    useCases: [
      { sector: 'Healthcare Network', scenario: '45,000-User Enterprise LMS Migration', impact: 'Zero downtime during cutover and 100% transcript preservation.' },
      { sector: 'Global Retail', scenario: 'Workday HR System Automated Role Provisioning', impact: 'Eliminated 35 hours per week of manual IT user administration.' }
    ],
    relatedServices: [
      { name: 'LMS development & multi-tenant', slug: '/services/software/lms-development', category: 'Software Engineering' },
      { name: 'SCORM & xAPI telemetry', slug: '/services/elearning/scorm-xapi', category: 'eLearning & LXD' },
      { name: 'API development & integration', slug: '/services/software/apis', category: 'Software Engineering' }
    ],
    faqHeading: 'LMS selection, integration scoping & delivery FAQs',
    faqs: [
      { question: 'Does HexaLearn support third-party platforms as well as custom builds?', answer: 'We are vendor-neutral. We implement and customize Moodle Workplace, Canvas, Totara, custom cloud portals, and commercial enterprise suites like Cornerstone and Docebo based on your technical and budget requirements.' }
    ]
  },

  'content-conversion': {
    slug: 'content-conversion',
    title: 'Content & Flash modernization',
    heroHeading: 'Legacy content modernization &',
    heroSubheading: 'Accessible HTML5 transformation',
    heroSubheadingStyle: {
      display: 'block',
      background:
        'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    category: 'eLearning & LXD',
    tagline: 'High-velocity transformation of legacy Flash, PPT, and PDF catalogs into responsive HTML5.',
    heroDescription: 'HexaLearn modernizes legacy training portfolios, converting defunct Flash animations, monolithic authoring packages, and dense PDF manuals into mobile-ready, WCAG, ADA, and 508 compliance interactive HTML5 Course.',
    businessProblem: {
      heading: 'Unlocking high-value corporate knowledge trapped in obsolete or static formats',
      description: 'Thousands of hours of mission-critical institutional knowledge remain trapped in unplayable Flash packages, discontinued desktop authoring builds, or flat static PDFs that modern learners avoid and modern browsers actively block.',
      painPoints: [
        'Defunct Flash plugins and NPAPI deprecation causing total course failure in modern enterprise browsers.',
        'Zero mobile responsiveness-rigid 800x600 desktop player canvases forcing awkward pinching and scrolling on phones.',
        'High cost and multi-year delays of manually re-authoring thousands of modules from scratch.',
        'Accessibility compliance liabilities with screen-reader barriers violating ADA Title III and Section 508 requirements.',
        'Inability to integrate legacy completion data into modern cloud LMS platforms and enterprise HR systems.'
      ]
    },
    whatWeProvide: {
      heading: 'Industrialized catalog modernization pipelines',
      description: 'Preserving core instructional integrity and pedagogical rigor while modernizing visuals, interactions, and codebase.',
      offerings: [
        {
          title: 'Automated Flash-to-HTML5 re-engineering',
          desc: 'Extracting source vector artwork, audio, and scripts directly from compiled packages and rebuilding them into lightweight HTML5 Canvas, SVG, and clean ES6 code.',
          deliverables: ['Clean semantic HTML5 codebase', 'Scalable vector SVG asset library', 'Preserved branching logic & simulation pathways'],
          milestone: 'Decompilation & HTML5 re-architecture sign-off'
        },
        {
          title: 'Static PDF and PPT to interactive microlearning',
          desc: 'Transforming dense, passive slide presentations and operational manuals into modern, card-based responsive digital learning modules with active knowledge checks.',
          deliverables: ['Interactive HTML5 micro-modules', 'Formative decision checks & knowledge widgets', 'Mobile-first fluid responsive layouts'],
          milestone: 'Instructional chunking & prototype review'
        },
        {
          title: 'WCAG, ADA, and 508 compliance remediation',
          desc: 'Injecting semantic HTML5 landmarks, logical screen-reader ARIA labels, keyboard focus management, closed captions, and calibrated high-contrast color schemes.',
          deliverables: ['WCAG, ADA, and 508 compliance validation audit', 'Full keyboard navigation certification', 'Updated VPAT documentation'],
          milestone: 'Accessibility gate sign-off'
        },
        {
          title: 'Multi-LMS packaging & enterprise telemetry',
          desc: 'Repackaging modernized Course into certified SCORM 1.2, SCORM 2004, and xAPI specifications tested across enterprise learning management platforms and HR systems.',
          deliverables: ['Certified multi-standard SCORM packages', 'xAPI statement telemetry verification', 'Sandbox LMS deployment clearance'],
          milestone: 'LMS production staging clearance'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Portfolio asset audit & triage', description: 'Systematic inventory of legacy source packages, identifying missing media assets, categorizing technical complexity, and establishing batch priorities.' },
      { step: '02', title: 'Standardized design system architecture', description: 'Establishing consistent corporate UI tokens, reusable interaction components, and responsive grid layouts aligned with current brand guidelines.' },
      { step: '03', title: 'High-velocity factory build', description: 'Dedicated conversion pods processing parallel batches of 20–50 modules simultaneously using HexaLearn accelerated asset extraction tools.' },
      { step: '04', title: 'Multi-device QA & production staging', description: 'Cross-browser testing across desktop, tablet, and mobile operating systems with automated verification in client production LMS portals.' }
    ],
    standardsAndTech: {
      standards: ['HTML5/CSS3/ES6+', 'WCAG, ADA, and 508 compliance', 'SCORM 1.2 & SCORM 2004', 'xAPI Experience API', 'ISO 9001:2015 & ISO/IEC 27001:2022 certified factory'],
      platforms: ['HexaLearn Studio Automated Pipeline', 'Adobe Animate HTML5 Canvas', 'Articulate Storyline 360', 'Custom Native Web Components']
    },
    useCases: [
      { sector: 'Telecommunications', scenario: '450-Course Legacy Flash Catalog Modernization', impact: 'Completed complete catalog migration to responsive HTML5 in 90 days with 45% cost savings versus re-authoring from scratch.' },
      { sector: 'Financial Services', scenario: 'Underwriting PDF Manuals to Responsive Microlearning', impact: '3.4x surge in voluntary employee course completions and zero accessibility audit defects.' },
      { sector: 'Healthcare & Pharma', scenario: 'Clinical Compliance Portfolio Modernization', impact: 'Full regulatory compliance restored across 180 modules with verified SCORM telemetry synchronization into enterprise HR systems.' }
    ],
    relatedServices: [
      { name: 'Custom learning', slug: '/services/elearning/custom-elearning', category: 'eLearning & LXD' },
      { name: 'Course rebranding & restyling', slug: '/services/elearning/course-rebranding', category: 'eLearning & LXD' },
      { name: 'Accessibility & WCAG compliance', slug: '/services/elearning/accessibility', category: 'eLearning & LXD' },
      { name: 'LMS development & multi-tenant', slug: '/services/software/lms-development', category: 'Software Engineering' }
    ],
    faqs: [
      {
        question: 'What if we lost our original Flash source files (.FLA)?',
        answer: 'Our specialized engineering team can decompile and extract visual assets, audio tracks, and scripts directly from compiled .SWF, .EXE, or packaged SCORM zip bundles. We rebuild clean, uncompiled HTML5 source repositories from the extracted elements.'
      },
      {
        question: 'How does HexaLearn guarantee instructional fidelity during automated extraction?',
        answer: 'We pair our technical decompilation tooling with experienced instructional designers who verify that learning objectives, branch points, and cognitive assessments remain 100% faithful to the original approved curricula while modernizing presentation aesthetics.'
      },
      {
        question: 'How do you handle courses that require WCAG, ADA, and 508 compliance?',
        answer: 'Accessibility is engineered into every modernized component. We replace inaccessible vector bitmaps with accessible SVG code, provide closed captions and transcripts for media, enforce strict color-contrast ratios, and test with NVDA, JAWS, and VoiceOver screen readers.'
      },
      {
        question: 'What delivery formats and LMS standards are produced?',
        answer: 'We produce standard SCORM 1.2, SCORM 2004 (2nd, 3rd, and 4th Edition), AICC, cmi5, or xAPI (Tin Can) packages, as well as standalone responsive web application bundles that seamlessly interface with enterprise HR systems and LMS portals.'
      }
    ]
  },

  'accessibility': {
    slug: 'accessibility',
    title: 'Accessibility & WCAG compliance',
    heroHeading: 'Inclusive design &',
    heroSubheading: 'Digital compliance',
    heroSubheadingStyle: {
      display: 'block',
      background:
        'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    category: 'eLearning & LXD',
    tagline: 'Enterprise WCAG, ADA, and 508 compliance digital learning solutions for inclusive global organizations.',
    heroDescription: 'HexaLearn audits, remediates, and engineers courses for WCAG, ADA, and 508 compliance - ensuring learners of all abilities experience digital learning parity without barriers.',
    businessProblem: {
      heading: 'Eliminating digital barriers & mitigating legal compliance liabilities',
      description: 'Inaccessible corporate training and Course exclude valuable team members, limit knowledge transfer, and expose global enterprises to costly legal challenges under ADA Title III, Section 508, and European EN 301 549 mandates. Many organizations rely on automated scanners that miss over 65% of critical accessibility barriers.',
      painPoints: [
        'Automated scanners catching only ~35% of WCAG criteria, leaving severe screen-reader traps unnoticed in production.',
        'Complex interactive branching, drag-and-drops, and tabbed layouts lacking semantic keyboard focus management.',
        'Inadequate color contrast ratios and color-only visual indicators hindering low-vision and color-blind learners.',
        'Audio and video content lacking synchronized captions, transcripts, and alternative descriptive narrations.',
        'Legacy SCORM packages built in obsolete authoring tools failing modern LMS accessibility audits.'
      ]
    },
    whatWeProvide: {
      heading: 'Full-lifecycle accessibility engineering & compliance certification',
      description: 'HexaLearn delivers full-lifecycle accessibility auditing, remediation, and compliance verification across Course, web applications, and LMS platforms-backed by certified accessibility specialists.',
      offerings: [
        {
          title: 'WCAG, ADA, and 508 compliance audits',
          desc: 'Automated axe-core regression scanning combined with disciplined manual code inspections across every screen, interaction, and manifest.',
          deliverables: [
            'Certified VPAT 2.4/ACR statements',
            'Prioritized code remediation backlog',
            'Automated axe-core scan matrices'
          ],
          milestone: 'VPAT 2.4/ACR conformance audit'
        },
        {
          title: 'Screen reader & non-visual navigation optimization',
          desc: 'Refactoring semantic HTML5 DOM hierarchy, ARIA 1.2 landmark regions, and descriptive alt text verified across JAWS, NVDA, and Apple VoiceOver.',
          deliverables: [
            'JAWS & NVDA manual verification scripts',
            'Dynamic ARIA live-region announcements',
            'Contextual non-visual audio readouts'
          ],
          milestone: 'JAWS & NVDA screen reader parity'
        },
        {
          title: 'Keyboard-only traversal & focus trap elimination',
          desc: 'Engineering persistent high-contrast visible focus rings, logical tab order, and accessible keyboard substitutes for complex interactions.',
          deliverables: [
            'Zero-trap tabindex navigation flows',
            'Accessible keyboard drag-and-drop alternatives',
            'High-contrast visible focus rings'
          ],
          milestone: 'Zero focus traps & full tabindex flow'
        },
        {
          title: 'Color contrast spectrum & visual accessibility',
          desc: 'Modernizing palettes to exceed WCAG AAA contrast ratios (7:1 normal text, 4.5:1 large text) with support for up to 400% zoom without loss of function.',
          deliverables: [
            'AAA contrast compliant color palettes',
            'Responsive 400% viewport zoom refactoring',
            'Dual-channel visual cue indicators'
          ],
          milestone: 'WCAG AAA color contrast compliance'
        },
        {
          title: 'Closed captions, audio descriptions & transcripts',
          desc: 'Producing 99.9% accurate synchronized WebVTT/SRT subtitles, secondary audio description tracks, and downloadable accessible transcripts.',
          deliverables: [
            'Timecoded WebVTT & SRT subtitle files',
            'Secondary descriptive narration tracks',
            'Accessible structured PDF & HTML transcripts'
          ],
          milestone: 'Timecoded captions & media transcripts'
        },
        {
          title: 'Authoring tool & LMS packaging remediation',
          desc: 'Remediating native source files and compiled packages across Storyline 360, Rise, Lectora, Captivate, and HTML5 without breaking SCORM/xAPI tracking.',
          deliverables: [
            'Remediated course source files (.story & HTML5)',
            'SCORM 1.2/2004 & xAPI regression testing',
            'LMS accessibility verification approval'
          ],
          milestone: 'SCORM & xAPI LMS accessibility sign-off'
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Automated & manual accessibility audit', description: 'Executing comprehensive axe-core scanning combined with certified manual inspection across assistive technologies.' },
      { step: '02', title: 'Architectural remediation roadmap', description: 'Classifying issues by WCAG POUR criteria, impact severity, and technical effort into an actionable backlog.' },
      { step: '03', title: 'Code & content remediation engineering', description: 'Refactoring DOM structure, color contrast ratios, focus rings, ARIA landmarks, and media transcripts.' },
      { step: '04', title: 'Assistive technology user verification', description: 'Conducting real-world validation with native assistive technology users navigating JAWS, NVDA, and VoiceOver.' },
      { step: '05', title: 'VPAT 2.4 & ACR statement delivery', description: 'Issuing legally defensible Voluntary Product Accessibility Template (VPAT) documentation with 100% compliance guarantee.' }
    ],
    standardsAndTech: {
      standards: ['WCAG, ADA, and 508 compliance', 'Section 508 & ADA Title III', 'EN 301 549 European Mandate', 'WAI-ARIA 1.2 Standards', 'ISO 9001:2015 & ISO/IEC 27001:2022', 'VPAT 2.4/ACR Certification'],
      platforms: ['axe DevTools Pro', 'JAWS Screen Reader', 'NVDA Screen Reader', 'Apple VoiceOver', 'PAC 2024 (PDF Accessibility)', 'Colour Contrast Analyser', 'WAVE Evaluation Tool']
    },
    useCases: [
      { sector: 'Federal & Public Sector', scenario: 'Mandatory Section 508 Compliance Across 120 Interactive Learning Modules', impact: '100% VPAT compliance approval with zero findings in federal oversight audit.' },
      { sector: 'Banking & Financial Services', scenario: 'Enterprise-Wide ADA Title III Course Remediation for 50,000 Staff', impact: 'Remediated 85 legacy Storyline courses to AAA contrast and full keyboard navigation with zero downtime.' },
      { sector: 'Healthcare & Hospital Systems', scenario: 'Clinical Care Credentialing Portal Accessibility & Assistive Tech Optimization', impact: 'Achieved full JAWS/NVDA screen reader parity and 99.9% caption accuracy across 200+ hours of video.' },
      { sector: 'Higher Education', scenario: 'Campus-Wide Student Learning Experience & Course Accessibility Overhaul', impact: 'Passed state regulatory audit with zero accessibility violations and eliminated 10,000+ LMS barrier flags.' }
    ],
    relatedServices: [
      { name: 'Custom learning', slug: '/services/elearning/custom-elearning', category: 'eLearning & LXD' },
      { name: 'QA accessibility & compliance testing', slug: '/services/qa/accessibility-testing', category: 'QA & Quality Engineering' },
      { name: 'UI/UX design & prototyping', slug: '/services/multimedia/ui-ux', category: 'Multimedia & Creative' }
    ],
    faqHeading: 'Accessibility, WCAG compliance scoping & delivery FAQs',
    faqs: [
      { question: 'What is the difference between a VPAT and an ACR?', answer: 'A VPAT (Voluntary Product Accessibility Template) is the standardized evaluation template developed by ITI. Once filled out and validated by certified accessibility engineers, the completed document becomes an ACR (Accessibility Conformance Report)-the legally defensible evidence required by procurement and compliance teams.' },
      { question: 'Why is automated accessibility scanning insufficient on its own?', answer: 'Automated scanners (such as axe-core or WAVE) reliably detect only 30% to 40% of WCAG criteria - primarily structural tags and basic contrast. Critical issues like logical tab sequence, meaningful alt text, screen-reader focus traps, and interactive ARIA live-regions require skilled manual testing by certified accessibility engineers.' },
      { question: 'Can HexaLearn remediate legacy courses if the original source files are lost?', answer: 'Yes. If original source files (.story, .cpt, and .flp) are no longer available, our engineering squads can extract compiled assets, rebuild the DOM using clean semantic HTML5, and integrate accessible navigation overlays while preserving existing SCORM 1.2, SCORM 2004, or xAPI tracking data.' },
      { question: 'How do you test Course for screen-reader users?', answer: 'We perform hands-on manual verification using native screen readers including JAWS on Windows, NVDA on Windows, VoiceOver on macOS and iOS, and TalkBack on Android. We test with real assistive technology workflows to ensure an intuitive, equitable auditory experience.' },
      { question: 'Which accessibility standards does HexaLearn audit and certify against?', answer: 'HexaLearn provides end-to-end audits and remediation for WCAG, ADA, and 508 compliance, as well as European EN 301 549 requirements, WAI-ARIA 1.2 specifications, and ISO 9001:2015 & ISO/IEC 27001:2022 quality and security protocols.' }
    ]
  },

  'ai-assisted': {
    slug: 'ai-assisted',
    title: 'AI-assisted eLearning authoring',
    heroHeading: 'Smarter content creation &',
    heroSubheading: 'Better learning experiences',
    heroSubheadingStyle: {
      display: 'block',
      background:
        'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    category: 'eLearning & LXD',
    tagline: 'Accelerate course development workflows while keeping human review and instructional quality central.',
    heroDescription: 'Use AI-assisted workflows to develop digital learning content efficiently across early outlines, draft learning content, assessment ideas, and course-production support. HexaLearn combines these tools with instructional design, subject-matter review, and quality checks to keep the final learning experience aligned with your objectives.',
    businessProblem: {
      heading: 'Put AI to work across the authoring workflow',
      description: 'AI-assisted authoring serves as an effective aid to course production when paired with disciplined human oversight. While automated tools can draft outlines and suggest activities quickly, instructional design, Subject-Matter Expert validation, and pedagogical quality remain essential to deliver accurate, engaging learning experiences.',
      painPoints: [
        'Unverified AI outputs can introduce factual inaccuracies, misaligned tone, or hallucinated procedural details.',
        'Converting complex technical documentation into training requires instructional structuring, not just automated summarization.',
        'Relying solely on automated generators risks violating corporate privacy, compliance, and intellectual property standards.',
        'L&D teams face production backlogs when manually drafting initial curriculum outlines and formative assessments.'
      ]
    },
    whatWeProvide: {
      heading: 'Where AI assistance can help',
      description: 'HexaLearn applies AI-assisted workflows across defined production stages, accelerating draft generation while maintaining strict human-in-the-loop quality controls.',
      offerings: [
        {
          title: 'Content analysis and draft generation',
          desc: 'Structure and organize initial draft learning content from approved source documents, manuals, and policy guides.',
          deliverables: ['Source document breakdown', 'Draft lesson text and summaries', 'Terminology alignment sheets']
        },
        {
          title: 'Outlines and storyboarding options',
          desc: 'Generate curriculum outlines, modular lesson structures, and alternative storyboarding pathways for review.',
          deliverables: ['Modular curriculum structures', 'Storyboarding options', 'Instructional sequence blueprints']
        },
        {
          title: 'Assessment and practice ideas',
          desc: 'Suggest formative questions, scenario prompts, and knowledge-check interactions aligned with learning objectives.',
          deliverables: ['Formative question banks', 'Scenario prompt ideas', 'Knowledge-check answer rationales']
        },
        {
          title: 'Content rewriting and adaptation',
          desc: 'Refine language, simplify complex phrasing, and adapt reading levels for specific learner audiences.',
          deliverables: ['Audience-adapted content drafts', 'Simplified technical explanations', 'Tone and style adjustments']
        },
        {
          title: 'Production and review workflows',
          desc: 'Support repetitive course-production tasks while keeping human validation central to accuracy and tone.',
          deliverables: ['Course staging assets', 'Subject-matter review worksheets', 'Quality audit checklists']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Confirm objectives and constraints', description: 'Confirm learning objectives, source material, privacy requirements, and delivery constraints.' },
      { step: '02', title: 'Identify assisted tasks and checkpoints', description: 'Identify appropriate AI-assisted authoring tasks and establish human review checkpoints.' },
      { step: '03', title: 'Generate and refine drafts', description: 'Generate and refine drafts, outlines, or assessment options using agreed guidelines.' },
      { step: '04', title: 'Review with experts and stakeholders', description: 'Review the content with relevant Subject-Matter Experts and organizational stakeholders.' },
      { step: '05', title: 'Validate and finalize package', description: 'Validate the final course against quality standards and prepare agreed delivery outputs.' }
    ],
    standardsAndTech: {
      standards: ['Human-in-the-loop authoring', 'SCORM tracking', 'WCAG, ADA, and 508 compliance verification', 'ISO 9001:2015 & ISO/IEC 27001:2022'],
      platforms: ['Hexa Studio', 'Articulate Storyline 360', 'Responsive HTML5']
    },
    useCases: [
      { sector: 'Policy & Process Training', scenario: 'Rapid drafting of standard operating procedure modules', impact: 'Accelerated initial content structuring from dense operational manuals with SME verification.' },
      { sector: 'Product Knowledge', scenario: 'New product feature orientation and release notes', impact: 'Fast generation of modular feature breakdowns and quick-reference knowledge checks.' },
      { sector: 'Employee Onboarding', scenario: 'General corporate orientation curriculum development', impact: 'Efficient adaptation of company handbook material into interactive onboarding lessons.' },
      { sector: 'Internal Procedures', scenario: 'Departmental workflow and administrative guidelines', impact: 'Simplified procedural walkthroughs reviewed by internal process owners before release.' },
      { sector: 'Existing-Content Adaptation', scenario: 'Modernizing legacy text documents into digital drafts', impact: 'Structured conversion of static documents into draft interactive modules with human review.' }
    ],
    relatedServices: [
      { name: 'Custom learning', slug: '/services/elearning/custom-elearning', category: 'eLearning & LXD' },
      { name: 'Learning Experience Design (LXD)', slug: '/services/elearning/learning-experience-design', category: 'eLearning & LXD' },
      { name: 'Microlearning & bite-sized content', slug: '/services/elearning/microlearning', category: 'eLearning & LXD' },
      { name: 'Course rebranding & restyling', slug: '/services/elearning/course-rebranding', category: 'eLearning & LXD' }
    ],
    faqs: [
      { question: 'Does AI replace instructional designers or Subject Matter Expert?', answer: 'No. AI tools assist by drafting initial text, suggesting structures, and speeding up repetitive tasks, but instructional designers and Subject Matter Expert remain responsible for pedagogy, accuracy, tone, and final approval.' },
      { question: 'Can AI help convert existing documents into learning content?', answer: 'Yes. Approved manuals, policy documents, and slide presentations can be processed to extract core themes, suggest lesson outlines, and generate draft practice questions for review.' },
      { question: 'How is factual accuracy reviewed?', answer: 'All AI-generated text, scenarios, and assessment options undergo mandatory review by instructional designers and designated Subject Matter Expert to verify factual alignment with approved source material.' },
      { question: 'Can generated content match our brand and terminology?', answer: 'Yes. Authoring workflows are guided by project-specific style guides, terminology glossaries, and brand guidelines to ensure consistent voice and accurate industry terminology.' },
      { question: 'How are confidential source materials handled?', answer: 'Before using confidential or proprietary material, approved tools, enterprise data-handling protocols, and project boundaries must be agreed upon to ensure compliance with organizational security and privacy policies.' }
    ]
  },

  'course-rebranding': {
    slug: 'course-rebranding',
    title: 'eLearning course rebranding and restyling',
    heroHeading: 'Modern design transformation &',
    heroSubheading: 'Preserved learning content',
    heroSubheadingStyle: {
      display: 'block',
      background:
        'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    category: 'eLearning & LXD',
    tagline: 'Refresh course visual systems, typography, and learner interfaces while preserving core instructional content.',
    heroDescription: 'Modernize legacy Course to match your current brand identity, typography, and learner experience standards-preserving existing instructional content and LMS tracking.',
    businessProblem: {
      heading: 'Give existing courses a consistent look and feel',
      description: 'Organizations frequently update their visual identity, merge business units,adopt modern design standards,and leaving existing course libraries looking dated or inconsistent. Rebranding updates the presentation and learner interface across your course catalog without automatically requiring an expensive complete rebuild.',
      painPoints: [
        'Outdated visual themes, legacy logos, and deprecated color palettes weaken credibility with learners.',
        'Inconsistent learner interfaces across modules built over several years create navigation confusion.',
        'Rebuilding entire course libraries from scratch to update visual styles is cost-prohibitive and time-consuming.',
        'Fear of breaking existing SCORM completion tracking or interactive branching logic during visual updates.'
      ]
    },
    whatWeProvide: {
      heading: 'What can be refreshed',
      description: 'HexaLearn restyles existing Course based on available source files and authoring tools, updating the visual layer while safeguarding instructional content, and interactions.',
      offerings: [
        {
          title: 'Brand colors, typography, and logos',
          desc: 'Apply approved corporate color palettes, modernized font pairings, and current logos across course slides.',
          deliverables: ['Updated color token palettes', 'Accessible typography hierarchies', 'Approved vector logo placements']
        },
        {
          title: 'Layouts and navigation styling',
          desc: 'Modernize slide layouts, player frames, menu bars, and progress indicators for a cohesive learner experience.',
          deliverables: ['Custom slide master templates', 'Restyled player navigation', 'Cohesive layout structures']
        },
        {
          title: 'Approved visual assets and icons',
          desc: 'Replace dated clip art, obsolete diagrams, and low-resolution graphics with modern approved visual assets.',
          deliverables: ['Modernized icon libraries', 'High-resolution imagery updates', 'Brand-aligned vector illustrations']
        },
        {
          title: 'Interface and interaction restyling',
          desc: 'Update buttons, tabs, callout boxes, and quiz interfaces to reflect contemporary UI standards.',
          deliverables: ['Restyled interaction components', 'Modernized feedback callouts', 'Polished assessment interfaces']
        },
        {
          title: 'Quality review and behavior testing',
          desc: 'Verify that styling modifications preserve responsive behavior, interaction triggers, and course navigation.',
          deliverables: ['Cross-device visual QA audits', 'Interaction trigger verification', 'Delivery package handover']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Review courses and brand guidelines', description: 'Review existing courses, available source files, and current corporate brand guidelines.' },
      { step: '02', title: 'Identify changes and preserved logic', description: 'Identify required visual modifications and specific instructional functionality that must be preserved.' },
      { step: '03', title: 'Develop and approve course prototype', description: 'Apply the updated visual design to a representative course sample for stakeholder approval.' },
      { step: '04', title: 'Apply design across course set', description: 'Batch update approved layouts, assets, and styling across the agreed library of courses.' },
      { step: '05', title: 'Test presentation and delivery', description: 'Test visual presentation, interactions, and agreed LMS delivery requirements before handover.' }
    ],
    standardsAndTech: {
      standards: ['Brand identity mapping', 'SCORM tracking', 'WCAG, ADA, and 508 compliance verification', 'ISO 9001:2015 & ISO/IEC 27001:2022'],
      platforms: ['Articulate Storyline 360', 'Adobe Captivate', 'Hexa Studio', 'Responsive HTML5']
    },
    useCases: [
      { sector: 'Corporate Brand Refreshes', scenario: 'Updating training catalogs following enterprise rebranding', impact: 'Aligned legacy course portfolios with current corporate visual identity and modern typography.' },
      { sector: 'Mergers & Acquisitions', scenario: 'Harmonizing acquired training libraries under a unified brand', impact: 'Unified disparate training libraries under common styling, logos, and player interfaces.' },
      { sector: 'Interface Modernization', scenario: 'Refreshing dated course players and navigation frames', impact: 'Replaced clunky legacy desktop frames with streamlined, borderless modern interfaces.' },
      { sector: 'Course Library Consistency', scenario: 'Standardizing styling across courses built by multiple vendors', impact: 'Established consistent visual standards, color tokens, and navigation buttons across the catalog.' },
      { sector: 'Digital Learning Alignment', scenario: 'Aligning Course aesthetics with modern enterprise LMS portals', impact: 'Seamless visual transition between host LMS portals and launched digital Course.' }
    ],
    relatedServices: [
      { name: 'Custom learning', slug: '/services/elearning/custom-elearning', category: 'eLearning & LXD' },
      { name: 'Content & Flash modernization', slug: '/services/elearning/content-conversion', category: 'eLearning & LXD' },
      { name: 'Accessibility & WCAG compliance', slug: '/services/elearning/accessibility', category: 'eLearning & LXD' },
      { name: 'AI-assisted eLearning authoring', slug: '/services/elearning/ai-assisted', category: 'eLearning & LXD' }
    ],
    faqs: [
      { question: 'Can existing courses be rebranded without rebuilding them?', answer: 'Yes, provided that editable source files (such as Storyline or Captivate project files) are available. Visual masters, colors, and assets can be updated while preserving existing instructional sequences.' },
      { question: 'Can HexaLearn work with existing source files?', answer: 'Yes. HexaLearn works directly with approved source project files, slide decks, media assets, and corporate brand kits to apply updated design standards.' },
      { question: 'Can existing assessments and interactions be retained?', answer: 'Yes. Standard rebranding focuses on visual presentation, player framing, styling, keeping existing question banks, scoring logic, and branching paths functional.' },
      { question: 'Will rebranding affect SCORM or xAPI tracking?', answer: 'Rebranding visual layers generally does not alter tracking scripts, but re-publishing courses requires validation in a test LMS environment to confirm completion and scoring behavior.' },
      { question: 'Can courses be updated in stages?', answer: 'Yes. Large course libraries can be prioritized by audience reach or business criticality, with courses updated in phased batches to manage review cycles efficiently.' }
    ]
  },
  'localization': {
    slug: 'localization',
    title: 'eLearning localization and translation',
    heroHeading: 'Content localization &',
    heroSubheading: 'LMS validation',
    heroSubheadingStyle: {
      display: 'block',
      background:
        'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    category: 'eLearning & LXD',
    tagline: 'Adapt Course for global workforces with disciplined translation workflows, cultural relevance, and interface validation.',
    heroDescription: 'Adapt digital learning for global audiences with certified translation, culturally aligned media, and rigorous LMS interface validation.',
    businessProblem: {
      heading: 'Translation and localization in digital learning',
      description: "Translating digital learning requires more than word-for-word text replacement. While translation preserves the meaning of course text in another language, localization adapts the complete learning experience to suit the target audience's regional conventions, technical constraints, visual layouts, and cultural context.",
      painPoints: [
        'Direct literal translations often fail to convey nuanced workplace scenarios or idiomatic expressions.',
        'Target language text expansion frequently breaks fixed-width buttons, navigation menus, and screen layouts.',
        'Unchecked date, currency, measurement, and formatting differences confuse international learners.',
        'Localized audio narration, video subtitles, and on-screen captions require precise synchronization to match revised screen timings.'
      ]
    },
    whatWeProvide: {
      heading: 'What can be adapted across your courses',
      description: 'HexaLearn structures course adaptation around your target audiences, project requirements, from core text translation to comprehensive multimedia, and functional validation.',
      offerings: [
        {
          title: 'Course text and on-screen content',
          desc: 'Translate core instructional copy, navigation labels, button text, and system messages while preserving meaning and pedagogical intent.',
          deliverables: ['Extracted source text catalogs', 'Approved bilingual glossaries', 'Localized on-screen copy']
        },
        {
          title: 'Terminology and style guide management',
          desc: 'Establish approved glossaries, terminology databases, and regional style guides to maintain consistency across modules and authoring teams.',
          deliverables: ['Project terminology sheets', 'Regional style guides', 'Brand tone references']
        },
        {
          title: 'Interface layouts and text expansion',
          desc: 'Adjust player layouts, text container widths, font sizes, and alignment to accommodate natural language expansion without clipping.',
          deliverables: ['Layout reflow adjustments', 'Font rendering checks', 'Navigation button resizing']
        },
        {
          title: 'Multimedia, narration, and captions',
          desc: 'Update audio voiceover, video subtitles, localized closed captions, and localized graphic callouts according to agreed project scope.',
          deliverables: ['Localized audio voiceover', 'Synchronized subtitle tracks', 'Translated graphic callouts']
        },
        {
          title: 'Assessments, interactions, and feedback',
          desc: 'Review quiz questions, scenario choices, drag-and-drop interactions, and remediation feedback for linguistic accuracy and cultural relevance.',
          deliverables: ['Localized assessment banks', 'Culturally adapted scenario prompts', 'Remediation feedback strings']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Review source courses and scope', description: 'Review editable source project files, media assets, target languages, and delivery constraints to define the project scope.' },
      { step: '02', title: 'Establish glossaries and guidelines', description: 'Agree on approved terminology, preferred phrasing, and regional style guidelines before translation begins.' },
      { step: '03', title: 'Translate and review linguistically', description: 'Translate on-screen text and media scripts, followed by linguistic review for accuracy, context, and tone.' },
      { step: '04', title: 'Reintegrate assets and adjust layouts', description: 'Import translated assets back into authoring tools, adjusting layouts, text expansion, and media synchronization.' },
      { step: '05', title: 'Validate functionality and test LMS packages', description: 'Test interactions, quiz scoring, and LMS completion tracking across every localized package prior to handover.' }
    ],
    standardsAndTech: {
      standards: ['WCAG, ADA, and 508 compliance verification', 'ISO 9001:2015 & ISO/IEC 27001:2022', 'SCORM & xAPI packaging', 'Unicode & UTF-8 standards'],
      platforms: ['Articulate Storyline 360', 'Adobe Captivate', 'Hexa Studio', 'LMS platforms']
    },
    useCases: [
      { sector: 'Global Workforce Onboarding', scenario: 'Rolling out core company onboarding across international regional offices', impact: 'Consistent employee induction experience adapted to regional office languages and local operating procedures.' },
      { sector: 'Corporate Policy & Ethics', scenario: 'Delivering annual compliance training to international teams', impact: 'Accurate terminology alignment and verified completion tracking across regional workforces.' },
      { sector: 'Technical & Product Training', scenario: 'Adapting technical maintenance courses for regional field engineers', impact: 'Accurate technical nomenclature, localized measurements, and clear procedural instructions.' },
      { sector: 'Health & Safety Protocols', scenario: 'Localizing high-consequence safety and hazard awareness modules', impact: 'Clear comprehension of critical safety warnings without language barriers or cultural ambiguity.' },
      { sector: 'Customer Service Academies', scenario: 'Deploying service excellence training for multilingual contact center teams', impact: 'Culturally relevant scenario dialogues and localized customer interaction practice.' }
    ],
    relatedServices: [
      { name: 'Custom learning', slug: '/services/elearning/custom-elearning', category: 'eLearning & LXD' },
      { name: 'Course rebranding and restyling', slug: '/services/elearning/course-rebranding', category: 'eLearning & LXD' },
      { name: 'SCORM & xAPI telemetry', slug: '/services/elearning/scorm-xapi', category: 'eLearning & LXD' },
      { name: 'Accessibility & WCAG compliance', slug: '/services/elearning/accessibility', category: 'eLearning & LXD' }
    ],
    faqs: [
      { question: 'What is the difference between translation and localization?', answer: 'Translation focuses on converting text from one language to another while preserving its meaning. Localization goes further by adapting the complete learning experience to the target audience, adjusting visual layouts for text expansion, localizing media, aligning date, measurement, or cultural conventions.' },
      { question: 'What factors affect the scope of an eLearning localization project?', answer: 'Project scope depends on the availability of editable source files, the number of target languages, multimedia volume, text expansion requirements, right-to-left layout needs, and specific LMS tracking standards.' },
      { question: 'How is text expansion handled in course layouts?', answer: 'Languages often expand by 15% to 35% compared to English source text. Our team reviews text containers, button widths, and slide margins. We adjust font sizing, container padding, and layout reflow so text remains readable without clipping or awkward line breaks.' },
      { question: 'Can audio narration and video subtitles be localized?', answer: 'Yes, when included in the agreed project scope. We can adapt voiceover scripts, record localized narration, generate synchronized subtitle files (such as VTT or SRT), and adjust on-screen caption timings to match localized speech pace.' },
      { question: 'How are localized courses tested before delivery?', answer: 'Every localized package undergoes linguistic verification in context and functional QA testing. We validate layout presentation, interactive triggers, quiz scoring, and SCORM tracking behavior in a test LMS environment prior to final delivery.' }
    ]
  }
};

