import { ServicePageData } from '../../../components/templates/ServicePageTemplate';

/**
 * QA & Quality Engineering Practice — 8 Core Services Data
 * Conforms to HexaLearn Brand & Global Architecture Rules
 */
export const QA_SERVICES_DATA: Record<string, ServicePageData> = {
  'test-automation': {
    title: 'Automated regression testing',
    category: 'QA & Quality Engineering',
    tagline: 'End-to-end automated test suites, CI/CD regression gates, and multi-platform validation.',
    heroDescription: 'HexaLearn builds robust automated testing frameworks using Playwright, Cypress, and Selenium—accelerating software release cycles while ensuring zero regressions across web, mobile, and LMS portals.',
    businessProblem: {
      heading: 'Eliminating manual testing bottlenecks & late-stage production bugs',
      description: 'Relying exclusively on manual testing creates release bottlenecks, burns budget, and allows critical regression bugs to slip into enterprise production environments.',
      painPoints: [
        'Slow release cycles delayed by days of repetitive manual regression testing.',
        'High cost of fixing defects discovered late in production rather than during build.',
        'Flaky automated scripts that deliver false positives and waste engineering time.'
      ]
    },
    whatWeProvide: {
      heading: 'Enterprise test automation frameworks',
      description: 'Robust, maintainable test architectures integrated directly into CI/CD.',
      offerings: [
        {
          title: 'End-to-end (E2E) browser & UI automation',
          desc: 'Playwright and Cypress frameworks testing complex user journeys across Chrome, Safari, Firefox, and Edge.',
          deliverables: ['Maintainable page object model (POM) code', 'Parallel test execution config', 'Visual regression snapshot tests']
        },
        {
          title: 'API & microservice test automation',
          desc: 'Automated REST and GraphQL integration tests verifying response schemas, status codes, and latency.',
          deliverables: ['Postman/Newman CI suites', 'REST-assured automation scripts', 'Mock API test servers']
        },
        {
          title: 'CI/CD pipeline integration & quality gates',
          desc: 'Embedding automated tests into GitHub Actions, GitLab CI, and Jenkins with automated Slack alerts.',
          deliverables: ['Automated PR quality gates', 'Allure HTML test reports', 'Failed test video & screenshot artifacts']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Test automation assessment', description: 'Evaluating application architecture, stable selectors, and high-ROI test paths.' },
      { step: '02', title: 'Framework architecture & setup', description: 'Building the modular Page Object Model framework with environment parameterization.' },
      { step: '03', title: 'Automated script authoring', description: 'Writing clean, deterministic test scripts covering critical business happy and edge paths.' },
      { step: '04', title: 'CI/CD pipeline integration', description: 'Configuring parallel execution on pull requests with automated test report generation.' }
    ],
    standardsAndTech: {
      standards: ['ISO 9001:2015 & ISO/IEC 27001:2022', 'ISTQB Automation Standards', 'Page Object Model (POM)', 'Shift-Left QA'],
      platforms: ['Playwright', 'Cypress', 'Selenium WebDriver', 'Appium (Mobile)', 'Postman/Newman', 'GitHub Actions']
    },
    useCases: [
      { sector: 'Global SaaS LMS', scenario: 'Automated Regression Suite (1,200 Tests)', impact: 'Cut regression cycle from 4 days to 28 minutes with 99.4% test stability.' }
    ],
    relatedServices: [
      { name: 'Functional & exploratory testing', slug: '/services/qa/functional-testing', category: 'QA' },
      { name: 'Mobile & web application testing', slug: '/services/qa/app-testing', category: 'QA' },
      { name: 'Custom software development', slug: '/services/software/custom-software', category: 'Software' }
    ],
    faqs: [
      { question: 'Do you build test frameworks that our internal team can maintain?', answer: 'Yes. We build clean, documented frameworks using industry standards like TypeScript and Playwright, and provide complete documentation and training for your internal QA team.' }
    ]
  },

  'functional-testing': {
    title: 'Functional & exploratory testing',
    category: 'QA & Quality Engineering',
    tagline: 'Comprehensive manual testing, edge-case discovery, and user journey validation.',
    heroDescription: 'HexaLearn provides deep functional and exploratory testing led by certified quality engineers—uncovering complex usability defects and business-logic flaws that automated scripts miss.',
    businessProblem: {
      heading: 'Catching critical business-logic errors before your users do',
      description: 'Automated tests only check for what they are programmed to find. Complex enterprise workflows, permission boundaries, and real-world user behaviors require nuanced human analytical testing.',
      painPoints: [
        'Nuanced edge-case bugs causing data corruption in multi-step enterprise workflows.',
        'Inconsistent behavior across different user permission tiers and custom roles.',
        'Poor defect documentation that causes friction between QA and development squads.'
      ]
    },
    whatWeProvide: {
      heading: 'Meticulous functional QA rigor',
      description: 'Systematic test plan coverage combined with creative exploratory testing.',
      offerings: [
        {
          title: 'Structured test case authoring & execution',
          desc: 'Comprehensive test suites covering positive, negative, boundary-value, and edge-case scenarios.',
          deliverables: ['Detailed test plans in Jira/TestRail', 'Requirements traceability matrix (RTM)', 'Step-by-step defect reports']
        },
        {
          title: 'Risk-based exploratory testing charters',
          desc: 'Unscripted, analytical testing focused on stress-testing complex logic and user session interruptions.',
          deliverables: ['Exploratory session charters', 'Edge-case discovery logs', 'Usability friction reports']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Requirements & user story analysis', description: 'Reviewing functional specifications to identify ambiguous acceptance criteria.' },
      { step: '02', title: 'Test case & matrix development', description: 'Drafting comprehensive test matrices mapping all user roles and permissions.' },
      { step: '03', title: 'Rigorous execution & defect triage', description: 'Executing tests, logging reproduction steps with video evidence, and triaging with devs.' },
      { step: '04', title: 'Sign-off & ISO release audit', description: 'Generating final QA sign-off metrics and ISO 9001:2015 & ISO/IEC 27001:2022 compliance documentation.' }
    ],
    standardsAndTech: {
      standards: ['ISTQB Certified Methodologies', 'ISO 9001:2015 & ISO/IEC 27001:2022', 'Requirements Traceability (RTM)'],
      platforms: ['Jira/Xray', 'TestRail', 'Zephyr', 'BrowserStack', 'Charles Proxy']
    },
    useCases: [
      { sector: 'Banking & Financial Software', scenario: 'Core Transaction Engine Functional Testing', impact: 'Zero critical defects identified during UAT by client executive stakeholders.' }
    ],
    relatedServices: [
      { name: 'Automated regression testing', slug: '/services/qa/test-automation', category: 'QA' },
      { name: 'Mobile & web application testing', slug: '/services/qa/app-testing', category: 'QA' }
    ],
    faqs: [
      { question: 'How quickly can your QA team integrate into our development sprints?', answer: 'Our QA squads can onboard and begin sprint test authoring within 48 to 72 hours, integrating seamlessly into your Jira, Slack, and agile standup cadences.' }
    ]
  },

  'app-testing': {
    title: 'Mobile & web application testing',
    category: 'QA & Quality Engineering',
    tagline: 'Multi-device real-hardware testing across iOS, Android, macOS, and Windows platforms.',
    heroDescription: 'HexaLearn tests mobile and responsive web applications across a vast laboratory of real physical devices, operating systems, and network conditions—guaranteeing flawless performance everywhere.',
    businessProblem: {
      heading: 'Overcoming device fragmentation & environmental flaws',
      description: 'With thousands of unique mobile device models, screen resolutions, and OS versions, testing on simulators alone leads to frequent mobile crashes and store review rejections.',
      painPoints: [
        'App store rejection due to unexpected crashes on specific OS versions or tablet sizes.',
        'Touch gesture responsiveness and layout breakage on smaller mobile screens.',
        'Data loss when mobile network switches between Wi-Fi and intermittent cellular data.'
      ]
    },
    whatWeProvide: {
      heading: 'Comprehensive real-device testing lab',
      description: 'Physical hardware verification across all major operating systems.',
      offerings: [
        {
          title: 'Real physical device matrix testing',
          desc: 'Testing across flagship, mid-tier, and budget iOS and Android smartphones and tablets.',
          deliverables: ['50+ physical device coverage matrix', 'Crash log analysis (Xcode/Android Studio)', 'OS fragmentation audit']
        },
        {
          title: 'Network interruption & battery impact testing',
          desc: 'Simulating 3G/4G/5G latency, offline caching recovery, background sync, and power drain.',
          deliverables: ['Network simulation benchmark', 'Battery & memory profiling report', 'Offline data integrity audit']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Target audience hardware profiling', description: 'Identifying the exact device and OS market share of your user base.' },
      { step: '02', title: 'Device matrix execution', description: 'Running structured test cycles on physical hardware and cloud device farms.' },
      { step: '03', title: 'Performance & crash diagnostics', description: 'Capturing memory leaks, CPU spikes, and stack traces.' },
      { step: '04', title: 'App store submission readiness check', description: 'Auditing against Apple App Store and Google Play compliance guidelines.' }
    ],
    standardsAndTech: {
      standards: ['Apple App Store Review Guidelines', 'Google Play Quality Guidelines', 'ISO 9001:2015 & ISO/IEC 27001:2022'],
      platforms: ['BrowserStack Real Device Cloud', 'Sauce Labs', 'Xcode Instruments', 'Android Studio Profiler']
    },
    useCases: [
      { sector: 'Field Service Logistics', scenario: 'Offline Mobile Inspection App Testing', impact: 'Achieved 100% data sync accuracy across 8,000 field technicians in low-signal areas.' }
    ],
    relatedServices: [
      { name: 'Mobile app development', slug: '/services/software/mobile-apps', category: 'Software' },
      { name: 'Automated regression testing', slug: '/services/qa/test-automation', category: 'QA' }
    ],
    faqs: [
      { question: 'Do you test on real physical devices or just emulators?', answer: 'We test on physical hardware devices and certified real-device cloud grids (BrowserStack, Sauce Labs) to accurately catch real-world camera, battery, and sensor behaviors.' }
    ]
  },

  'ai-testing': {
    title: 'AI model & RAG output testing',
    category: 'QA & Quality Engineering',
    tagline: 'Hallucination testing, prompt injection security, and semantic output accuracy validation.',
    heroDescription: 'HexaLearn evaluates and stress-tests enterprise generative AI and RAG applications—measuring retrieval precision, toxicity, prompt injection vulnerabilities, and factual accuracy with human rigor.',
    businessProblem: {
      heading: 'Protecting enterprise integrity against AI hallucination & security breaches',
      description: 'Deploying generative AI without systematic testing exposes organizations to fabricated factual statements, reputational damage, toxic responses, and jailbreak security exploits.',
      painPoints: [
        'AI assistants hallucinating false technical data in customer-facing portals.',
        'Prompt injection vulnerabilities allowing bad actors to bypass safety filters.',
        'Lack of quantitative metrics to evaluate whether prompt updates improved accuracy.'
      ]
    },
    whatWeProvide: {
      heading: 'Rigorous enterprise AI quality engineering',
      description: 'Quantitative benchmarks and adversarial red-teaming for LLM systems.',
      offerings: [
        {
          title: 'Semantic accuracy & hallucination benchmarking',
          desc: 'Evaluating RAG output against ground-truth datasets using Ragas, BERTScore, and human grading.',
          deliverables: ['Faithfulness & answer relevance scores', 'Ground-truth test datasets', 'Retrieval context precision audit']
        },
        {
          title: 'Adversarial prompt injection & red-teaming',
          desc: 'Systematic penetration testing against jailbreaks, system prompt extraction, and PII leakage.',
          deliverables: ['AI vulnerability audit report', 'Toxicity & bias assessment', 'Guardrail hardening rules']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Ground-truth dataset construction', description: 'Curating verified question-and-answer pairs across domain knowledge.' },
      { step: '02', title: 'Automated evaluation suite run', description: 'Measuring context precision, recall, and answer faithfulness across LLM iterations.' },
      { step: '03', title: 'Adversarial red-team testing', description: 'Simulating deliberate prompt attacks and jailbreak attempts.' },
      { step: '04', title: 'Guardrail calibration', description: 'Refining confidence thresholds and fallback handoffs to human experts.' }
    ],
    standardsAndTech: {
      standards: ['OWASP Top 10 for LLM Applications', 'NIST AI Risk Management Framework', 'ISO 9001:2015 & ISO/IEC 27001:2022'],
      platforms: ['Ragas Framework', 'DeepEval', 'Promptfoo', 'LangSmith', 'TruLens', 'Python Custom Test Suites']
    },
    useCases: [
      { sector: 'Pharmaceutical Enterprise', scenario: 'Clinical Trial RAG Knowledge Bot Audit', impact: 'Reduced hallucination rate from 7.4% to 0.08% with 100% citation verification.' }
    ],
    relatedServices: [
      { name: 'AI application & RAG development', slug: '/services/software/ai-applications', category: 'Software' },
      { name: 'Automated regression testing', slug: '/services/qa/test-automation', category: 'QA' }
    ],
    faqs: [
      { question: 'What metrics do you use to evaluate RAG systems?', answer: 'We evaluate using industry standards including Context Precision, Context Recall, Faithfulness (groundedness in source document), and Answer Relevance using automated frameworks combined with SME spot-checking.' }
    ]
  },

  'performance-testing': {
    title: 'Performance & high-load testing',
    category: 'QA & Quality Engineering',
    tagline: 'High-concurrency load testing, stress benchmarks, and bottleneck profiling.',
    heroDescription: 'HexaLearn assesses application performance under high-concurrency workloads to help teams understand system behavior, identify bottlenecks, and make informed scalability decisions.',
    businessProblem: {
      heading: 'Preventing downtime and latency spikes during high traffic',
      description: 'Slow responses, resource bottlenecks, and unexpected crashes under heavy load damage user trust and cause critical business disruptions.',
      painPoints: [
        'Sudden traffic spikes causing server crashes and database connection timeouts.',
        'Undetected memory leaks causing application degradation over extended runs.',
        'Lack of empirical visibility into maximum concurrent user capacity.'
      ]
    },
    whatWeProvide: {
      heading: 'Enterprise load & scalability profiling',
      description: 'Full-spectrum performance modeling covering APIs, databases, and user workflows.',
      offerings: [
        {
          title: 'High-concurrency load & stress simulations',
          desc: 'Simulating hundreds of thousands of concurrent users across peak business transactions.',
          deliverables: ['Load test execution curves', 'Response time SLA benchmarks', 'System saturation limits']
        },
        {
          title: 'Database & API latency profiling',
          desc: 'Evaluating query performance, index utilization, connection pool saturation, and API latency.',
          deliverables: ['Slow query analysis report', 'API latency breakdown', 'Infrastructure optimization recommendations']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Workload profiling & SLA definition', description: 'Agreeing on target concurrency, transaction throughput, and response-time SLAs.' },
      { step: '02', title: 'Test scenario modeling', description: 'Developing distributed load scripts and dynamic test datasets in JMeter or k6.' },
      { step: '03', title: 'Distributed test execution', description: 'Running ramp-up, steady-state, spike, and endurance test passes.' },
      { step: '04', title: 'Bottleneck isolation & tuning', description: 'Correlating latency metrics with server telemetry and providing tuning recommendations.' }
    ],
    standardsAndTech: {
      standards: ['ISO 9001:2015 & ISO/IEC 27001:2022', 'APM Telemetry Standards', 'REST/GraphQL Performance SLAs'],
      platforms: ['k6', 'Apache JMeter', 'Gatling', 'Datadog', 'New Relic', 'Grafana/Prometheus']
    },
    useCases: [
      { sector: 'Healthcare & Benefits Portal', scenario: 'Open Enrollment Concurrency Stress Testing', impact: 'Maintained sub-800ms response times across 150,000 simultaneous user sessions.' }
    ],
    relatedServices: [
      { name: 'Automated regression testing', slug: '/services/qa/test-automation', category: 'QA' },
      { name: 'Cloud application development', slug: '/services/software/cloud-apps', category: 'Software' }
    ],
    faqs: [
      { question: 'What tools do you use for performance testing?', answer: 'We primarily utilize modern distributed load engines like k6, Apache JMeter, and Gatling, coupled with APM observability tools like Datadog, Dynatrace, and Grafana.' }
    ]
  },

  'ui-ux-testing': {
    title: 'UI/UX usability & pixel audits',
    category: 'QA & Quality Engineering',
    tagline: 'Design token inspection, sub-pixel visual regression, and interaction audits.',
    heroDescription: 'HexaLearn inspects implemented digital experiences against approved Figma design systems—eliminating visual discrepancies, responsive layout flaws, and interaction friction.',
    businessProblem: {
      heading: 'Bridging the divide between design intent and frontend implementation',
      description: 'Even polished interfaces often launch with subtle alignment errors, incorrect typography scales, broken responsive reflow, and frustrating interaction states.',
      painPoints: [
        'Visual inconsistencies between Figma design systems and production web interfaces.',
        'Broken layouts, overlapping text, and unreadable viewports on specific tablet or mobile screens.',
        'Confusing navigation and missing interactive feedback states that frustrate end users.'
      ]
    },
    whatWeProvide: {
      heading: 'Pixel-accurate usability & visual engineering',
      description: 'Exacting visual and interactive inspection across all responsive breakpoints.',
      offerings: [
        {
          title: 'Design token & sub-pixel visual comparison',
          desc: 'Inspecting spacing, typography, colors, radii, and component tokens against Figma specifications.',
          deliverables: ['Sub-pixel difference overlays', 'Design token alignment audit', 'Color contrast validation']
        },
        {
          title: 'Interaction & responsive journey evaluation',
          desc: 'Testing buttons, menus, modals, feedback animations, and input forms across all breakpoints.',
          deliverables: ['Responsive breakpoint matrix audit', 'Interaction friction log', 'Usability recommendation report']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Design system baseline import', description: 'Cataloging approved Figma component variants, tokens, and responsive breakpoint rules.' },
      { step: '02', title: 'Cross-viewport inspection', description: 'Inspecting production DOM elements against design tokens across desktop, tablet, and mobile.' },
      { step: '03', title: 'Defect logging & severity tagging', description: 'Documenting visual and interactive issues with side-by-side screenshot comparisons.' },
      { step: '04', title: 'Remediation verification', description: 'Rechecking updated codebases to confirm perfect alignment with design specifications.' }
    ],
    standardsAndTech: {
      standards: ['Design Token Specifications (W3C)', 'ISO 9001:2015 & ISO/IEC 27001:2022', 'Heuristic Usability Principles'],
      platforms: ['Figma Inspect', 'Percy by BrowserStack', 'Applitools Eyes', 'Chrome DevTools', 'PixelParallel']
    },
    useCases: [
      { sector: 'Global Retail & eCommerce', scenario: 'Design System Migration Visual QA', impact: 'Eliminated 100% of visual discrepancies across 45 shared eCommerce UI components.' }
    ],
    relatedServices: [
      { name: 'UI/UX design & rapid prototyping', slug: '/services/multimedia/ui-ux-design', category: 'Multimedia' },
      { name: 'Mobile & web application testing', slug: '/services/qa/app-testing', category: 'QA' }
    ],
    faqs: [
      { question: 'Do you require Figma design files for a UI/UX audit?', answer: 'Figma files or approved style guides are ideal for exact token comparisons, but we can also audit against approved screenshots or brand guidelines.' }
    ]
  },

  'accessibility-testing': {
    title: 'Accessibility & WCAG auditing',
    category: 'QA & Quality Engineering',
    tagline: 'Certified evaluations ensuring strict WCAG, ADA, and 508 compliance.',
    heroDescription: 'HexaLearn conducts comprehensive accessibility audits across websites, web applications, and LMS portals—delivering actionable remediation and documentation for WCAG, ADA, and 508 compliance.',
    businessProblem: {
      heading: 'Ensuring digital inclusion and WCAG, ADA, and 508 compliance',
      description: 'Inaccessible digital products prevent individuals with disabilities from navigating workflows, while exposing enterprises to legal risks under ADA Title III and Section 508 requirements.',
      painPoints: [
        'Automated accessibility scanners catch only ~30-40% of real accessibility barriers.',
        'Keyboard navigation traps and missing ARIA landmarks blocking assistive technology users.',
        'Need for verified VPAT/ACR reports to qualify for enterprise and government procurement.'
      ]
    },
    whatWeProvide: {
      heading: 'Comprehensive accessibility audits & VPAT documentation',
      description: 'Combining automated scans with deep manual assistive technology evaluation.',
      offerings: [
        {
          title: 'Manual assistive technology evaluation',
          desc: 'Hands-on auditing with JAWS, NVDA, VoiceOver, keyboard-only navigation, and screen magnifiers.',
          deliverables: ['Screen reader compatibility audit', 'Keyboard tab order mapping', 'Color contrast & focus indicator log']
        },
        {
          title: 'VPAT & accessibility conformance reporting',
          desc: 'Authoritative documentation verifying WCAG, ADA, and 508 compliance audits.',
          deliverables: ['Official VPAT 2.4/ACR documentation', 'Code remediation snippets', 'Validation retest sign-off']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Automated scan & baseline audit', description: 'Running automated scans with axe-core to identify high-volume code and contrast barriers.' },
      { step: '02', title: 'Manual screen reader & keyboard testing', description: 'Evaluating key user journeys with JAWS, NVDA, and VoiceOver without mouse input.' },
      { step: '03', title: 'Remediation guidance delivery', description: 'Delivering detailed defect reports with exact HTML, CSS, and ARIA code remediation guidance.' },
      { step: '04', title: 'Retesting & compliance sign-off', description: 'Verifying code fixes and issuing formal VPAT documentation for WCAG, ADA, and 508 compliance.' }
    ],
    standardsAndTech: {
      standards: ['WCAG, ADA, and 508 compliance', 'EN 301 549 Conformance', 'VPAT 2.4/ACR Format', 'ISO 9001:2015 & ISO/IEC 27001:2022'],
      platforms: ['axe-core DevTools', 'JAWS', 'NVDA', 'Apple VoiceOver', 'WAVE', 'Lighthouse Accessibility']
    },
    useCases: [
      { sector: 'Global EdTech Provider', scenario: 'Enterprise LMS Portal Compliance Audit', impact: 'Achieved full WCAG, ADA, and 508 compliance verification to qualify for a multi-million state RFP.' }
    ],
    relatedServices: [
      { name: 'Functional & exploratory testing', slug: '/services/qa/functional-testing', category: 'QA' },
      { name: 'UAT & ISO release governance', slug: '/services/qa/uat-governance', category: 'QA' }
    ],
    faqs: [
      { question: 'Why is automated scanning not enough for full accessibility compliance?', answer: 'Automated tools detect only 30-40% of accessibility issues. Critical requirements like meaningful tab sequence, accessible names, dynamic ARIA announcements, and screen-reader context require expert manual testing.' }
    ]
  },

  'uat-governance': {
    title: 'UAT & ISO release governance',
    category: 'QA & Quality Engineering',
    tagline: 'Stakeholder acceptance testing, release readiness gates, and ISO quality documentation.',
    heroDescription: 'HexaLearn orchestrates structured user acceptance testing (UAT) and release readiness reviews—providing documented evidence aligned with ISO 9001:2015 & ISO/IEC 27001:2022 quality processes.',
    businessProblem: {
      heading: 'Transforming subjective release decisions into documented quality evidence',
      description: 'Releasing software without structured user acceptance testing and formal governance creates release anxiety, misalignment with business owners, and unmanaged production risks.',
      painPoints: [
        'Unclear acceptance criteria leading to disputed release sign-offs between business and tech.',
        'Lack of formal defect triage leading to unresolved high-priority bugs reaching production.',
        'Absence of traceable quality records required for enterprise ISO audits.'
      ]
    },
    whatWeProvide: {
      heading: 'Traceable acceptance testing & release governance',
      description: 'Structured UAT execution, defect triage cadences, and ISO quality evidence.',
      offerings: [
        {
          title: 'Structured UAT scenario design & management',
          desc: 'Translating business requirements into clear acceptance test scripts executed with business stakeholders.',
          deliverables: ['UAT execution master plan', 'Role-based scenario test cards', 'Stakeholder sign-off logs']
        },
        {
          title: 'Release readiness reviews & ISO audit evidence',
          desc: 'Documenting defect resolution velocity, residual risk summaries, and formal go/no-go gates.',
          deliverables: ['Release readiness scorecard', 'Defect triage audit trails', 'ISO 9001:2015 & ISO/IEC 27001:2022 compliance evidence']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'UAT charter & criteria agreement', description: 'Defining business scenarios, participating user roles, and measurable acceptance criteria.' },
      { step: '02', title: 'Business-led scenario validation', description: 'Guiding business stakeholders through end-to-end workflow execution and recording results.' },
      { step: '03', title: 'Defect triage & risk prioritization', description: 'Classifying issues by business impact, coordinating engineering fixes, and retesting.' },
      { step: '04', title: 'Formal sign-off & release audit', description: 'Compiling acceptance evidence and formal sign-offs for ISO 9001:2015 & ISO/IEC 27001:2022 governance.' }
    ],
    standardsAndTech: {
      standards: ['ISO 9001:2015 & ISO/IEC 27001:2022', 'ISTQB Acceptance Testing Standards', 'Enterprise Release Gates'],
      platforms: ['Jira Service Management', 'Confluence Quality Portals', 'TestRail', 'Smartsheet Governance Dashboards']
    },
    useCases: [
      { sector: 'Enterprise Financial Services', scenario: 'Core Banking Modernization UAT Sign-Off', impact: 'Coordinated 45 business stakeholders across 12 countries with 100% acceptance sign-off before go-live.' }
    ],
    relatedServices: [
      { name: 'Functional & exploratory testing', slug: '/services/qa/functional-testing', category: 'QA' },
      { name: 'Accessibility & WCAG auditing', slug: '/services/qa/accessibility-testing', category: 'QA' }
    ],
    faqs: [
      { question: 'How do you support ISO-aligned quality documentation?', answer: 'We structure all test plans, execution records, defect logs, and sign-off approvals to directly feed into your ISO 9001:2015 & ISO/IEC 27001:2022 quality-management workflows.' }
    ]
  }
};
