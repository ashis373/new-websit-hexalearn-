/**
 * HexaLearn Enterprise Legal, Privacy & Compliance Content Repository
 * 
 * Accurately models the verified legal terms, privacy policy, and disclaimers for HexaLearn.
 * Sourced directly from docs/content/privacy-policy&terms.md.
 */

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  subsections?: {
    subtitle: string;
    points?: string[];
    text?: string;
  }[];
}

export interface LegalDocumentData {
  type: 'privacy-policy' | 'terms' | 'disclaimer';
  title: string;
  eyebrow: string;
  effectiveDate: string;
  lastUpdated: string;
  summary: string;
  sections: LegalSection[];
}

// =========================================================================
// 1. PRIVACY POLICY
// Sourced from docs/content/privacy-policy&terms.md
// =========================================================================
export const PRIVACY_POLICY_DATA: LegalDocumentData = {
  type: 'privacy-policy',
  title: 'Privacy policy',
  eyebrow: 'INFORMATION SECURITY & DATA GOVERNANCE',
  effectiveDate: 'November 2026',
  lastUpdated: 'November 2, 2026',
  summary:
    'At HexaLearn Solutions Private Limited, the privacy of our visitors is extremely important to us. This privacy policy document outlines the types of personal information received and collected by this site and how it is used.',
  sections: [
    {
      id: 'introduction-and-consent',
      number: '01',
      title: 'Introduction and consent',
      paragraphs: [
        'At HexaLearn Solutions Private Limited, the privacy of our visitors is extremely important to us. This privacy policy document outlines the types of personal information received and collected by this site and how it is used. The terms "you," "your" and "user" refer to the visitors or customers on our website. The terms "we," "us," and "our" refer to HexaLearn.',
        'By using this website, you consent to the data collection and use practices described in this privacy policy. This privacy policy may be modified from time to time to reflect changes in the law or our services. We encourage you to review this policy frequently and remain informed about any changes.'
      ]
    },
    {
      id: 'how-we-collect-personal-information',
      number: '02',
      title: 'How we collect personal information from visitors',
      paragraphs: [
        'Our website address is: www.hexalearn.com'
      ],
      subsections: [
        {
          subtitle: 'Information classification',
          points: [
            '"Visitor information" is any data that is not personally identifiable, including country, device used, referring/exit pages, time on page and other such information that allows us to improve our user experience and business services.',
            '"Personal information" includes any information which personally identifies or is connected to a specific person, such as name, email, phone number and photos/avatars.'
          ]
        },
        {
          subtitle: 'Personal information via our registration page and email',
          text: 'www.hexalearn.com collects visitor data in aggregate, but does not track personal data. You cannot be identified in this tracking. The exception to this is if you request information from us via email or use the registration page. We require the use of your personal information (name, email, etc.) to respond to your request and answer any questions or concerns. We do not store this information longer than is absolutely needed for customer service. The registration information you submit is transferred to our secure servers and is used in our candidate, customer, client, or prospect database.'
        },
        {
          subtitle: 'Your consent and storage rights',
          text: 'You have the right to learn how your personal information is being stored, update your contact information or have your information removed as outlined in the "What are Your Rights" section below. By contacting us, you are agreeing to allow HexaLearn to collect your personal information for the limited purposes of customer service, following the guidelines in this privacy policy.'
        }
      ]
    },
    {
      id: 'how-we-use-the-data',
      number: '03',
      title: 'How we use the data',
      paragraphs: [
        'If you are accessing the HexaLearn website, we automatically collect the same standard visitor information as most online businesses do it.'
      ],
      subsections: [
        {
          subtitle: 'Google Analytics',
          text: 'HexaLearn uses Google Analytics to track the flow of website visitors throughout the site, and other non-identifiable metrics in accordance with the Google Privacy and Terms found here: https://policies.google.com/technologies/partner-sites.'
        },
        {
          subtitle: 'Cookies and personalization',
          text: 'We use cookies to store information about visitors’ preferences, record user-specific information on which pages the user accesses or visits, customize webpage content based on visitor browser type, or other information that the visitor sends via their browser.'
        }
      ]
    },
    {
      id: 'cookies-and-log-files',
      number: '04',
      title: 'Cookies and log files',
      paragraphs: [
        'HexaLearn makes use of cookies and log files to analyze how you interact with our website and improve the way we offer our business services. This information is not personally identifiable, and includes internet protocol (IP) addresses, type of browser, Internet Service Provider (ISP), date/time stamp, referring/exit pages, and number of clicks to analyze trends, administer the site, track visitor movement around the site, and gather demographic information.',
        'If you would like to clear the cookies being stored on your browser, or access our website with third-party cookies disabled, please follow the instructions in your individual browser options.'
      ]
    },
    {
      id: 'sharing-of-information',
      number: '05',
      title: 'Sharing of information',
      paragraphs: [
        'We share certain aggregate, non-identifying information with our internal team to discuss how users are responding to our website layout, offers and events. We do not sell your personal information for monetary or other consideration or share it with third parties.'
      ]
    },
    {
      id: 'data-storage-and-security',
      number: '06',
      title: 'How long the data is stored and security',
      paragraphs: [],
      subsections: [
        {
          subtitle: 'Data storage',
          text: 'All Google Analytics data is non-identifiable and will be stored for up to 5 years. Your personal information provided to us from the Contact page on our website will be stored for 1 year from the last date of contact. Change in the duration of storage completely depends on HexaLearn business decisions. In the event of the sale or acquisition of HexaLearn, we will notify visitors on our website or through email and ensure the confidentiality of personal information in accordance with this policy.'
        },
        {
          subtitle: 'Data security',
          text: 'We use commercially reasonable measures to protect your data against unauthorized access, including shielding your personal data from non-essential employees. Our website uses secure SSL and the transmission of all site data is encrypted. In addition, we follow standard safety protocols regarding incident response and data breach notification processes.'
        }
      ]
    },
    {
      id: 'what-are-your-rights',
      number: '07',
      title: 'What are your rights?',
      paragraphs: [
        'Each country has a set of privacy laws that ensure members have control over the collection and usage of their personal information. HexaLearn takes these privacy and data protection rights very seriously.',
        'You can contact us at contact-us@hexalearn.com with any query.'
      ],
      subsections: [
        {
          subtitle: 'Contact and compliance inquiries',
          points: [
            'Email: contact-us@hexalearn.com',
            'Website: www.hexalearn.com',
            'Phone: +91-993-833-9054'
          ]
        }
      ]
    }
  ]
};

// =========================================================================
// 2. TERMS OF SERVICE
// Sourced from docs/content/privacy-policy&terms.md
// =========================================================================
export const TERMS_OF_SERVICE_DATA: LegalDocumentData = {
  type: 'terms',
  title: 'Terms of service',
  eyebrow: 'WEBSITE TERMS & ACCEPTABLE USE POLICY',
  effectiveDate: 'November 2026',
  lastUpdated: 'November 2, 2026',
  summary:
    'Welcome to www.hexalearn.com (the "Website"). These Website Terms of Service ("TOS") apply to HexaLearn website, eLearning modules, software applications, & marketing collaterals operated by HexaLearn Solutions Private Limited.',
  sections: [
    {
      id: 'scope-of-terms',
      number: '01',
      title: 'Scope of terms',
      paragraphs: [
        'Welcome to www.hexalearn.com (the "Website").',
        'This Website Terms of Service ("TOS") apply to HexaLearn website, eLearning modules, software applications, & marketing collaterals operated by HexaLearn Solutions Private Limited, including all webpages, portals, subdomains, and learning management system environments linked to or accessed through the HexaLearn platform (collectively, the "Site").',
        'Through the Site, we provide access to online training modules, learning content, assessments, reporting tools, and related customer support services (collectively, the "Services").',
        'By accessing the Site or using the Services, you agree to be bound by these TOS. If you do not agree, you must not access or use the Site or the Services.',
        'Certain Services may be subject to additional terms or service-specific conditions ("Service Terms"). In the event of a conflict between these TOS and any Service Terms, the Service Terms will control.',
        'We may update these TOS from time to time as required. If changes are material, we will post notice on the Site. Continued use of the Site or Services after such changes constitutes acceptance of the updated TOS.'
      ]
    },
    {
      id: 'use-terms-and-restrictions',
      number: '02',
      title: 'Use terms and restrictions',
      paragraphs: [
        'Unless otherwise expressly authorized in writing, the Site and Services are provided solely for internal business use purposes.'
      ],
      subsections: [
        {
          subtitle: 'You may not:',
          points: [
            'Modify, copy, distribute, transmit, display, perform, reproduce, publish, license, create derivative works from, transfer, or sell any portion of the Site or Services',
            'Share access credentials with unauthorized users',
            'Use the Services for the benefit of third parties outside your organization',
            'Reverse engineer, scrape, or attempt to extract source content or system logic'
          ]
        },
        {
          subtitle: 'You may not use the Site or Services in any manner whatsoever that:',
          points: [
            'Infringes and/or violates applicable laws or regulations',
            'Infringes and/or violates intellectual property rights (IPR)',
            'Disrupts or interferes with system integrity or availability',
            'Attempts to gain unauthorized access to accounts, data, or systems'
          ]
        }
      ]
    },
    {
      id: 'privacy-and-protection-of-personal-information',
      number: '03',
      title: 'Privacy and protection of personal information',
      paragraphs: [
        'Your privacy is important to us. Our collection and use of personal information is governed by the HexaLearn Privacy Policy, which is incorporated by reference into these TOS.'
      ]
    },
    {
      id: 'user-accounts-passwords-and-security',
      number: '04',
      title: 'User accounts, passwords, and security',
      paragraphs: [
        'Access to certain Services requires account registration.'
      ],
      subsections: [
        {
          subtitle: 'You agree to:',
          points: [
            'Provide accurate, current, and complete registration information',
            'Maintain the confidentiality of login credentials',
            'Accept responsibility for all activity under your account'
          ]
        },
        {
          subtitle: 'Security notification',
          text: 'You must immediately notify us of any unauthorized access or suspected security breach. We are not responsible for losses resulting from unauthorized use of your account.'
        }
      ]
    },
    {
      id: 'membership-terms-renewal-and-cancellation',
      number: '05',
      title: 'Membership terms, renewal, and cancellation',
      paragraphs: [],
      subsections: [
        {
          subtitle: 'Membership structure',
          text: 'HexaLearn eLearning is provided on a subscription membership basis on pre-defined terms & conditions.'
        },
        {
          subtitle: 'Automatic renewal',
          text: 'Unless properly cancelled, subscriptions automatically renew at the end of the current term at the then-current rate.'
        },
        {
          subtitle: 'Notice of non-renewal',
          points: [
            'To prevent renewal, you must provide written notice of intent not to renew at least ninety (90) days prior to the renewal date.',
            'Failure to provide timely notice will result in renewal and billing for the subsequent term.'
          ]
        },
        {
          subtitle: 'No refunds',
          text: 'All fees are non-refundable. No credits or refunds will be issued for unused access, early termination, or partial terms.'
        }
      ]
    },
    {
      id: 'proprietary-rights',
      number: '06',
      title: 'Proprietary rights',
      paragraphs: [
        'All content, courses, modules, videos, assessments, documentation, software, and other materials available through the Site or Services are the exclusive property of HexaLearn or its licensors and are protected by law.',
        'You are granted a limited, non-exclusive, non-transferable license to use the Services solely for internal training purposes during an active subscription term. Unauthorized use may result in immediate termination.'
      ]
    },
    {
      id: 'information-submitted-by-users',
      number: '07',
      title: 'Information submitted by users',
      paragraphs: [
        'You may submit feedback, comments, course-related information, or other materials ("User Content").',
        'You agree not to submit content that is unlawful, defamatory, invasive of privacy, or otherwise harmful.',
        'By submitting User Content, you grant HexaLearn a worldwide, royalty-free, non-exclusive, sublicensable license to use, reproduce, modify, distribute, and display such content in connection with providing and improving the Services.'
      ]
    },
    {
      id: 'third-party-sites-and-services',
      number: '08',
      title: 'Third-party sites and services',
      paragraphs: [
        'The Site may include links to third-party websites or integrations. These are provided for reference & convenience purposes.',
        'HexaLearn is not responsible for third-party content, services, policies, or practices. Your interactions with third parties are solely between you and that party.'
      ]
    },
    {
      id: 'linking-to-the-site',
      number: '09',
      title: 'Linking to the site',
      paragraphs: [
        'You may link to the Site provided that:'
      ],
      subsections: [
        {
          subtitle: 'Linking conditions',
          points: [
            'You do not imply endorsement or affiliation',
            'You do not frame or mirror HexaLearn content',
            'You cease linking upon request'
          ]
        },
        {
          subtitle: 'Brand assets authorization',
          text: 'Use of HexaLearn logos, trademarks, or branded assets requires prior written permission.'
        }
      ]
    },
    {
      id: 'disclaimers',
      number: '10',
      title: 'Disclaimers',
      paragraphs: [
        'The site and services are provided "as is," "as available," and "with all faults."',
        'HexaLearn makes no warranties, express or implied, including warranties of merchantability, fitness for a particular purpose, non-infringement, or regulatory compliance.',
        'Access & navigating through training modules does not guarantee competency, certification, or legal compliance. You remain solely responsible for implementation and supervision.'
      ]
    },
    {
      id: 'limitation-of-liability',
      number: '11',
      title: 'Limitation of liability',
      paragraphs: [
        'To the maximum extent permitted by law:'
      ],
      subsections: [
        {
          subtitle: 'Liability exclusions and caps',
          points: [
            'HexaLearn shall not be liable for indirect, incidental, special, consequential, or punitive damages',
            'Total liability shall not exceed the fees paid by you for the services in the twelve (12) months preceding the claim'
          ]
        }
      ]
    },
    {
      id: 'indemnification',
      number: '12',
      title: 'Indemnification',
      paragraphs: [
        'You agree to indemnify and hold harmless HexaLearn, its affiliates, officers, directors, employees, and licensors from any claims, losses, or damages arising from:'
      ],
      subsections: [
        {
          subtitle: 'Indemnification scope',
          points: [
            'Your use of the Site or Services',
            'Your violation of these TOS',
            'Your training decisions or workplace practices'
          ]
        }
      ]
    },
    {
      id: 'copyright-infringement',
      number: '13',
      title: 'Copyright infringement',
      paragraphs: [
        'HexaLearn complies with applicable copyright laws and maintains a policy for addressing infringement claims consistent with the prevailing industry standards.',
        'Designated Agent contact details (contact-us@hexalearn.com) will be provided on the Site.'
      ]
    },
    {
      id: 'governing-law-and-jurisdiction',
      number: '14',
      title: 'Governing law and jurisdiction',
      paragraphs: [
        'For customers located in India & across the world, these TOS are governed by the laws of India applicable therein, and disputes shall be brought in the courts of India.',
        'All disputes shall be brought in the state high court located in Cuttack, Odisha (India).'
      ]
    },
    {
      id: 'general-provisions',
      number: '15',
      title: 'General provisions',
      paragraphs: [],
      subsections: [
        {
          subtitle: 'Terms enforceability and assignment',
          points: [
            'If any provision is found unenforceable, the remaining provisions remain in effect',
            'These TOS constitute the entire agreement regarding Site use',
            'Failure to enforce a provision is not a waiver',
            'You may not assign these TOS without written consent'
          ]
        }
      ]
    }
  ]
};

// =========================================================================
// 3. DISCLAIMER
// =========================================================================
export const DISCLAIMER_DATA: LegalDocumentData = {
  type: 'disclaimer',
  title: 'Disclaimer',
  eyebrow: 'LEGAL & REGULATORY NOTICE',
  effectiveDate: 'September 1, 2024',
  lastUpdated: 'November 2, 2026',
  summary: 'This Disclaimer outlines the informational nature of content published on www.hexalearn.com, intellectual property acknowledgments, third-party trademarks, and context regarding case studies and interactive demonstrations.',
  sections: [
    {
      id: 'general-information',
      number: '01',
      title: 'General informational purpose',
      paragraphs: [
        'The information, articles, technical definitions, capabilities, and materials presented on this website are published solely for general informational, educational, and enterprise evaluation purposes.',
        'While HexaLearn makes reasonable efforts to ensure that the content is accurate and up-to-date, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, or timeliness of the information contained on the website.'
      ]
    },
    {
      id: 'no-professional-advice',
      number: '02',
      title: 'No professional or legal advice',
      paragraphs: [
        'Content published on this website, including insights articles, glossaries, architecture diagrams, compliance overviews (e.g., WCAG, ADA, and 508 compliance, ISO standards, SCORM, xAPI), and technology comparisons, does not constitute legal, regulatory, or formal procurement advice.',
        'Organizations should consult their own qualified legal, compliance, or technical advisors regarding specific regulatory obligations or software licensing requirements.'
      ]
    },
    {
      id: 'case-studies-and-metrics',
      number: '03',
      title: 'Case studies, results and performance metrics',
      paragraphs: [
        'Case studies, client proof summaries, project metrics (such as delivery velocity, conversion volumes, completion rates, or uptime benchmarks), and testimonials featured across this website reflect specific historical client engagements, project parameters, and defined operational scopes.',
        'Past performance on specific initiatives does not guarantee identical results for all future projects. Actual outcomes, timelines, and costs depend on project scope, complexity, client infrastructure, third-party dependencies, and governance requirements established in individual Statements of Work.'
      ]
    },
    {
      id: 'sample-demos',
      number: '04',
      title: 'Interactive demonstrations and sample work',
      paragraphs: [
        'The interactive digital learning modules, simulations, and courseware previews featured in our eLearning Demo Library are curated samples engineered to demonstrate technical capabilities, instructional design patterns, UI/UX aesthetics, and authoring framework versatility.',
        'These samples may incorporate sanitized, fictionalized, or conceptual scenarios created specifically for demonstration purposes. They do not necessarily represent confidential or proprietary material of individual client organizations.'
      ]
    },
    {
      id: 'third-party-trademarks',
      number: '05',
      title: 'Third-party trademarks, brands and logos',
      paragraphs: [
        'All third-party trademarks, service marks, trade names, brand names, product names, and logos displayed on this website are the property of their respective owners. Their inclusion on hexalearn.com does not constitute or imply an endorsement, sponsorship, affiliation, or direct recommendation by or of HexaLearn unless explicitly documented.',
        'References to industry authoring tools, LMS platforms, and technology ecosystems (such as Articulate Storyline, Adobe Captivate, Moodle, dominKnow, Canvas LMS, Blackboard, SCORM, xAPI, cmi5, AWS, Microsoft, Apple, Google, React, Node.js, and others) are used strictly for nominative identification of technological compatibility, integration experience, and standard development environments.'
      ]
    },
    {
      id: 'external-links-disclaimer',
      number: '06',
      title: 'External links disclaimer',
      paragraphs: [
        'This website may include hyperlinks to external websites, technical standards repositories, industry associations, or social media platforms that are not maintained or operated by HexaLearn. HexaLearn does not control or guarantee the accuracy, relevance, timeliness, or completeness of information on external sites, and does not accept responsibility for any content or loss arising from their use.'
      ]
    },
    {
      id: 'content-modifications',
      number: '07',
      title: 'Updates and right to modify',
      paragraphs: [
        'HexaLearn reserves the right to make additions, deletions, or modifications to the contents, capabilities, and resources on the website at any time without prior notice.'
      ]
    },
    {
      id: 'contact-disclaimer',
      number: '08',
      title: 'Contact for inquiries',
      paragraphs: [
        'If you have questions regarding this Disclaimer or wish to seek clarification regarding any information on this site, please contact us at:'
      ],
      subsections: [
        {
          subtitle: 'HexaLearn Solutions Private Limited',
          points: [
            'Email: contact-us@hexalearn.com',
            'Phone: +91-993-833-9054',
            'Corporate Location: Bhubaneswar, Odisha, India'
          ]
        }
      ]
    }
  ]
};
