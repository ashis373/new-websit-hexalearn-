export interface JobOpening {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  summary: string;
  aboutRole: string;
  responsibilities: string[];
  requiredSkills: string[];
  preferredSkills: string[];
  whatWeOffer: string[];
  status: 'ACTIVE' | 'CLOSED';
}

export const JOB_OPENINGS_DATA: Record<string, JobOpening> = {
  'instructional-designer': {
    id: 'HEXA-JOB-01',
    slug: 'instructional-designer',
    title: 'Instructional designer',
    department: 'eLearning & LXD',
    location: 'Noida (U.P.) & Bhubaneswar (Odisha)',
    type: 'Full-Time',
    experience: '2–5 Years',
    summary: 'Create engaging learning activities, compelling course content, and instructional architectures for enterprise learners.',
    aboutRole: 'Join our Content Development & LXD practice to architect engaging learning frameworks, interactive scenario scripts, and capability curricula. You will work directly with subject matter experts (SMEs) to translate complex domain knowledge into intuitive, high-retention instructional experiences.',
    responsibilities: [
      'Create engaging learning activities and compelling course content that enhances retention and transfer.',
      'Work with subject matter experts (SMEs) and identify training needs of the audience.',
      'State instructional end goals and create content that matches them.',
      'Visualize instructional graphics, (UI) user interface, and the finished product.',
      'Conduct instructional research and analysis on learners and contexts.',
      'Apply tested instructional design theories, practices, and methods.',
      'Provide exercises and activities that enhance the learning process.',
      'Help create supporting material/media (audio, video, simulations, role plays, games, etc.).',
      'Decide on the criteria used to judge learner performance and develop assessment instruments.',
      'Maintain project documentation and course folders.'
    ],
    requiredSkills: [
      'Graduate in English Literature, Instructional Design, Educational Technology, or similar disciplines.',
      'Excellent written and oral communication skills in English is mandatory.',
      'Proven working experience in instructional design and instructional technology.',
      'Excellent knowledge of learning theories and instructional design models.',
      'Lesson and curriculum planning skills with exceptional storyboarding capabilities.',
      'Ability to write effective copy, instructional text, audio scripts, and video scripts.',
      'Good knowledge of course development software and at least one LMS.'
    ],
    preferredSkills: [
      'Basic knowledge of Captivate/Storyline/Lectora/Rise is highly desirable.',
      'Knowledge of eLearning compliance and standards (SCORM, xAPI, and WCAG, ADA, and 508 compliance).'
    ],
    whatWeOffer: [
      'Direct collaboration on enterprise-grade learning products for global organizations.',
      'Competitive compensation as per industry standards.',
      'Structured mentorship, modern authoring tools, and collaborative team pods.'
    ],
    status: 'ACTIVE'
  },
  'junior-elearning-developer': {
    id: 'HEXA-JOB-02',
    slug: 'junior-elearning-developer',
    title: 'Jr. eLearning developer',
    department: 'eLearning & LXD',
    location: 'Bhubaneswar (Odisha, India)',
    type: 'Full-Time',
    experience: 'Fresher/0–1 Year',
    summary: 'Create and revise interactive, SCORM-compliant digital learning courses using leading course authoring software.',
    aboutRole: 'Join our eLearning development squad in Bhubaneswar to build, test, and package interactive digital courseware. You will collaborate with instructional designers and QA engineers to transform storyboards into responsive, high-performing eLearning courses.',
    responsibilities: [
      'Creates/Revises eLearning courses using course authoring tools.',
      'Works with project team to design and develop SCORM-compliant eLearning.',
      'Critical thinking skills with the ability to challenge and ask questions in relation to learning design & technology.',
      'Should have a positive attitude and should be very competitive in nature.',
      'Willing to support and help others/great team player.',
      'Test and debug course functionality across web browsers and learning management systems.'
    ],
    requiredSkills: [
      'Candidate should have excellent verbal and written communication skills in English.',
      'This position requires fresher candidate having at least B.Tech, BCA, B.Sc (IT), or MCA background.',
      'Basic understanding of web technologies and digital learning media.',
      'Positive attitude, eagerness to learn, and strong competitive spirit.'
    ],
    preferredSkills: [
      'Familiarity with course authoring software such as Articulate Storyline, Rise 360, or Adobe Captivate.',
      'Basic awareness of LMS platforms and SCORM/xAPI packaging standards.'
    ],
    whatWeOffer: [
      'Structured training program in enterprise eLearning development and authoring tools.',
      'Supportive, high-growth environment with clear career progression.',
      'Competitive compensation as per industry standards.'
    ],
    status: 'ACTIVE'
  },
  'graphic-designer': {
    id: 'HEXA-JOB-03',
    slug: 'graphic-designer',
    title: 'Graphic designer',
    department: 'Multimedia',
    location: 'Bhubaneswar (Odisha, India)',
    type: 'Full-Time',
    experience: 'Fresher/0–1 Year',
    summary: 'Design visually engaging course graphics, layouts, UI components, and infographics for enterprise learning solutions.',
    aboutRole: 'Join our Multimedia Studio to craft visually stunning, pedagogical graphic assets, UI layouts, and interactive illustrations. You will collaborate with Instructional Designers, SMEs, and Developers to transform learning concepts into effective visual solutions.',
    responsibilities: [
      'Design visually engaging eLearning course graphics, including layouts, templates, icons, and illustrations aligned with instructional content.',
      'Create UI designs and interactive elements that enhance learner engagement and understanding.',
      'Collaborate with Instructional Designers, SMEs, and Developers to transform learning concepts into effective visual solutions.',
      'Develop graphics, infographics, and animations for online training modules, simulations, and assessments.',
      'Ensure that all visual elements follow eLearning standards (SCORM/AICC/xAPI) and accessibility guidelines.',
      'Adapt designs for responsive learning content (Desktop, Tablet, Mobile).',
      'Maintain brand consistency across all eLearning deliverables.',
      'Stay updated on eLearning design trends, tools, and technologies to continuously improve course aesthetics and usability.'
    ],
    requiredSkills: [
      'Bachelor’s degree/Diploma in Graphic Design, Fine Arts, or a related field.',
      'Experience required: 2+ Years.',
      'Proficiency in design software such as Adobe Photoshop, Illustrator, InDesign, Figma, or similar tools.',
      'Strong portfolio showcasing creative design work across different mediums.',
      'Excellent sense of typography, color theory, and layout design.',
      'Ability to take feedback constructively and adapt designs accordingly.',
      'Strong attention to detail and a problem-solving mindset.'
    ],
    preferredSkills: [
      'Experience in digital learning, EdTech, or interactive media production.',
      'Familiarity with accessibility guidelines (WCAG, ADA, and 508 compliance).'
    ],
    whatWeOffer: [
      'Creative freedom across flagship international corporate accounts.',
      'Modern design infrastructure and high-performance workstations.',
      'Collaborative studio environment with clear growth paths.'
    ],
    status: 'ACTIVE'
  },
  'motion-graphic-designer': {
    id: 'HEXA-JOB-04',
    slug: 'motion-graphic-designer',
    title: 'Motion graphic designer',
    department: 'Multimedia',
    location: 'Bhubaneswar (Odisha, India)',
    type: 'Full-Time',
    experience: 'Fresher/0–1 Year',
    summary: 'Produce high-impact motion graphics, 2D/3D animations, and video content for enterprise learning, explainer videos, and product showcases.',
    aboutRole: 'Join our creative Multimedia studio to design and produce kinetic motion graphics, character animations, explainer videos, and interactive visual effects that captivate global enterprise learners.',
    responsibilities: [
      'Design and produce engaging motion graphics, animations, and video content for eLearning modules, explainer videos, product demos, and promotional assets.',
      'Create visually appealing storyboards and style frames to plan motion sequences.',
      'Collaborate with Instructional Designers, SMEs, and Developers to convert learning concepts into compelling animated visuals.',
      'Develop 2D/3D animations, transitions, and interactive visual effects that enhance learner engagement.',
      'Edit video/audio content and integrate motion graphics seamlessly with other multimedia elements.',
      'Ensure all motion graphics align with eLearning standards (SCORM/AICC/xAPI) and accessibility guidelines.',
      'Optimize animations for multi-device delivery (desktop, tablet, mobile).',
      'Maintain brand consistency and visual quality across all deliverables.',
      'Stay updated with motion design trends, tools, and technologies to improve creativity and efficiency.'
    ],
    requiredSkills: [
      'Education: Bachelor’s degree/Diploma in Animation, Motion Graphics, Multimedia Design, Fine Arts, or related field.',
      'Experience: 2+ Years.',
      'Proficiency in motion design and animation tools such as Adobe After Effects, Adobe Premiere Pro, Adobe Animate, and relevant plug-ins.',
      'Knowledge of graphic design tools (Adobe Photoshop, Illustrator) for asset creation.',
      'Strong portfolio showcasing motion graphics, animations, and video-based design work.',
      'Excellent understanding of timing, pacing, visual storytelling, typography in motion, and color theory.',
      'Ability to translate concepts into impactful animated visuals.',
      'Strong attention to detail, constructive approach to feedback, and good communication skills.'
    ],
    preferredSkills: [
      'Experience with 3D animation software (Blender, Cinema 4D).',
      'Familiarity with audio editing software (Adobe Audition or similar).'
    ],
    whatWeOffer: [
      'High-performance editing workstations with dedicated GPU rendering.',
      'Diverse animation projects spanning industrial simulations, explainers, and branding.',
      'Structured mentoring from senior art directors.'
    ],
    status: 'ACTIVE'
  },
  'content-writer': {
    id: 'HEXA-JOB-05',
    slug: 'content-writer',
    title: 'Content writer',
    department: 'Digital Growth & Marketing',
    location: 'Bhubaneswar (Odisha)',
    type: 'Full-Time',
    experience: '1+ Years',
    summary: 'Author compelling, informative content for blogs, websites, social media, and digital marketing campaigns.',
    aboutRole: 'Join our Digital Growth & Marketing team to craft informative, high-impact written content that powers our digital presence. You will write SEO-optimized articles, website narratives, and promotional copy, collaborating with digital marketers and designers.',
    responsibilities: [
      'Create compelling and informative content for the company blog, website, social media, and marketing materials.',
      'Work collaboratively with the SEO team to develop content that is optimized for search engines.',
      'Support link-building efforts through creation of valuable and shareable content.',
      'Conduct industry research and stay updated with trends and best practices.',
      'Ensure clarity, consistency, and quality across all written content.',
      'Maintain and update existing content to improve relevance and engagement.',
      'Collaborate with designers and subject matter experts to produce integrated marketing campaigns.',
      'Meet project timelines and manage priorities effectively.'
    ],
    requiredSkills: [
      'Bachelor’s degree in English, Journalism, Communications, or a related field.',
      'Minimum of 1 year of experience in SEO and content writing, preferably for digital marketing.',
      'Excellent written and spoken communication skills in English.',
      'Strong editing, grammar, and proofreading skills.',
      'Solid research and analytical abilities.',
      'Familiarity with SEO principles and keyword optimization techniques.',
      'Ability to manage multiple content projects and meet tight deadlines.'
    ],
    preferredSkills: [
      'Familiarity with WordPress or CMS management.',
      'Basic understanding of social media marketing and B2B tech/eLearning terminology.'
    ],
    whatWeOffer: [
      'High brand visibility and thought leadership authoring opportunities.',
      'Collaborative, creative marketing squad with modern digital toolchains.',
      'Competitive compensation as per industry standards.'
    ],
    status: 'ACTIVE'
  },
  'qa-executive': {
    id: 'HEXA-JOB-06',
    slug: 'qa-executive',
    title: 'QA executive',
    department: 'QA & Quality Engineering',
    location: 'Bhubaneswar (Odisha, India)',
    type: 'Full-Time',
    experience: '1–3 Years',
    summary: 'Perform manual testing, storyboard verification, regression audits, and release sign-offs for software and eLearning products.',
    aboutRole: 'As a QA Executive at HexaLearn, you will ensure our software and eLearning products adhere to strict quality benchmarks. You will write comprehensive test cases, debug courseware and applications against requirements, track defects, and collaborate with developers on quality improvements.',
    responsibilities: [
      'Works with software and eLearning team to understand the quality requirements.',
      'Debugging the software and eLearning products vis-a-vis requirements documents & storyboards.',
      'Writing test cases and scenarios.',
      'Reporting bugs through different web-based bug tracking tools.',
      'Verification of fixes (regression) and signing off the product for release.',
      'Create trend analysis data based on bug-report and development team’s comments.',
      'Initiate discussion on improving existing processes/standards or creating new processes/standards to augment quality.',
      'Work closely with software and eLearning product development team to ensure delivery of quality product.',
      'Regular tracking & reporting of tasks and maintain timesheets.'
    ],
    requiredSkills: [
      'Sound knowledge in QA process & manual testing.',
      'Graduate in any discipline (B.Tech, BCA, B.Sc IT, or MCA strongly preferred).',
      'Hands-on experience on bug tracking tools.',
      'Knowledge in any testing tools.',
      'Good verbal and written communication skills in English.',
      'High attention to detail, analytical mindset, and methodical verification approach.'
    ],
    preferredSkills: [
      'Foundation level ISTQB Certification is a plus.',
      'Familiarity with SCORM, xAPI, and WCAG, ADA, and 508 compliance validation.'
    ],
    whatWeOffer: [
      'Hands-on exposure to both modern web applications and complex interactive eLearning courseware.',
      'Sponsorship for relevant professional certifications (ISTQB, IAAP).',
      'Competitive compensation as per industry standards.'
    ],
    status: 'ACTIVE'
  },
  'market-research-analyst': {
    id: 'HEXA-JOB-07',
    slug: 'market-research-analyst',
    title: 'Market research analyst',
    department: 'Strategic Initiatives & Growth',
    location: 'Bhubaneswar (Odisha, India)',
    type: 'Full-Time',
    experience: '1–3 Years',
    summary: 'Gather statistical data, analyze competitive landscapes, maintain market databases, and deliver strategic business intelligence.',
    aboutRole: 'Join our Strategic Initiatives team to provide market intelligence that drives HexaLearn’s commercial strategy. You will analyze statistical data, evaluate competitor moves, track industry pricing, and build databases to empower sales and executive leadership.',
    responsibilities: [
      'Gather and analyze statistical data using modern and traditional methods.',
      'Interpret data, formulate reports, and make business recommendations.',
      'Identify and collect relevant data points: demographics, buying habits, needs/pain areas, and price points.',
      'Analyze competitors: pricing structures, current tactics, and sales channels.',
      'Construct and maintain a central database for recording market data, monitoring data quality, and continually implementing improvements.',
      'Consistently exercise independent judgment and discretion in research matters.',
      'Deploy statistical modeling techniques to analyze data and forecast future trends.',
      'Use integrity measures to check quality of recorded data.',
      'Prepare and submit regular reports to the team summarizing intelligence in a digestible, graphical, and actionable manner.',
      'Attend sales meetings and present your research.',
      'Build out internal communication channels to keep the wider business updated with market news.',
      'Work with the teams to devise future commercial strategies based upon your findings.'
    ],
    requiredSkills: [
      'Bachelor’s degree in Business Management, Economics, Marketing, or related field.',
      'Proven experience as a Market Analyst or in a similar analytical role (at least 1–3 years within similar roles).',
      'Skilled on using search engines, web analytics, and business research tools.',
      'Strong analytical skills with proficiency in statistical analysis tools and data visualization.',
      'Excellent written and verbal communication skills.',
      'Ability to work independently and collaboratively in a fast-paced environment.',
      'Proficiency in Microsoft Office Suite; experience with data analysis tools/software is a plus.'
    ],
    preferredSkills: [
      'Knowledge of eLearning, software, digital marketing/information and technology trends, competitors, and market dynamics.',
      'Experience with CRM tools and data visualization software.'
    ],
    whatWeOffer: [
      'High strategic visibility and direct interaction with practice leadership.',
      'Data-driven culture encouraging initiative and autonomous analytical exploration.',
      'Competitive compensation as per industry standards.'
    ],
    status: 'ACTIVE'
  },
  'lead-generation-manager': {
    id: 'HEXA-JOB-08',
    slug: 'lead-generation-manager',
    title: 'Lead generation manager',
    department: 'Business Development',
    location: 'Noida (U.P.) & Bhubaneswar (Odisha)',
    type: 'Full-Time',
    experience: '3–5 Years',
    summary: 'Design and drive multi-channel lead generation strategies, qualify enterprise prospects, and expand our sales pipeline.',
    aboutRole: 'We are looking for an experienced Lead Generation Manager to spearhead our prospect acquisition pipeline. You will identify target audiences, design outbound prospecting sequences, manage CRM databases, and qualify leads for the business development team.',
    responsibilities: [
      'Conduct market research to identify potential leads and target audiences.',
      'Develop and implement lead generation strategies across multiple channels.',
      'Qualify leads and pass them to the business development team.',
      'Maintain and update the lead database in the CRM system.',
      'Analyze campaign performance and optimize for better conversion.',
      'Collaborate with marketing to align campaigns with sales goals.',
      'Monitor industry trends to refine targeting and outreach strategies.',
      'Provide regular reports on lead generation KPIs and metrics.'
    ],
    requiredSkills: [
      'Bachelor’s degree in Marketing, Business, or a related field.',
      '3–5 years of experience in lead generation, preferably in eLearning or related industries.',
      'Proficiency in using lead generation tools (LinkedIn Sales Navigator, ZoomInfo, etc.).',
      'Experience with CRM systems (e.g., HubSpot, Salesforce).',
      'Strong research and prospecting skills.',
      'Excellent written and verbal communication.',
      'Ability to meet deadlines and work in a target-driven environment.'
    ],
    preferredSkills: [
      'Knowledge of digital marketing strategies is a plus.',
      'Understanding of cold email deliverability and outreach cadences.'
    ],
    whatWeOffer: [
      'Attractive compensation with lucrative pipeline performance incentives.',
      'Collaborative team environment with leadership support.',
      'Flexible work options across our Noida and Bhubaneswar delivery hubs.'
    ],
    status: 'ACTIVE'
  },
  'business-development-manager': {
    id: 'HEXA-JOB-09',
    slug: 'business-development-manager',
    title: 'Business development manager',
    department: 'Business Development',
    location: 'Noida (U.P.) & Bhubaneswar (Odisha)',
    type: 'Full-Time',
    experience: '3–5 Years',
    summary: 'Identify and secure new business partnerships, pitch enterprise solutions, and achieve company revenue targets.',
    aboutRole: 'Join HexaLearn as Business Development Manager to expand our enterprise client base globally. You will pursue new commercial opportunities, build strong consultative relationships with corporate leaders, prepare proposals, and drive deal closures across international markets.',
    responsibilities: [
      'Identify and pursue new business opportunities in target markets.',
      'Develop and maintain strong relationships with clients and stakeholders.',
      'Prepare and deliver compelling business presentations and proposals.',
      'Achieve revenue targets and contribute to company growth.',
      'Monitor industry trends and competitor activities to identify growth opportunities.',
      'Collaborate with internal teams to tailor solutions for client needs.',
      'Represent the company at industry events, conferences, and networking opportunities.',
      'Provide regular sales reports and forecasts to senior management.'
    ],
    requiredSkills: [
      'Bachelor’s degree in Business Administration, Marketing, or a related field. MBA preferred.',
      '3–5 years of experience in business development, preferably in eLearning, EdTech, L&D, or digital industries.',
      'Strong network and industry knowledge in online education and training sectors.',
      'Excellent verbal and written communication skills in English.',
      'Strong negotiation and presentation abilities.',
      'Proficient in CRM tools and sales tracking software.',
      'Ability to work independently and as part of a team.',
      'Willingness to travel as required.'
    ],
    preferredSkills: [
      'Track record of securing contracts with North American, European, or APAC enterprise accounts.',
      'Understanding of custom learning development, LMS solutions, and software engineering services.'
    ],
    whatWeOffer: [
      'Competitive base salary with uncapped performance incentives.',
      'Direct leadership collaboration on flagship enterprise accounts.',
      'High-impact career trajectory in a fast-scaling global delivery firm.'
    ],
    status: 'ACTIVE'
  },
  'marketing-executive-field': {
    id: 'HEXA-JOB-10',
    slug: 'marketing-executive-field',
    title: 'Marketing executive (Field)',
    department: 'Sales & Marketing',
    location: 'Bhubaneswar (Odisha)',
    type: 'Full-Time',
    experience: '0–2 Years',
    summary: 'Promote HexaLearn services, conduct client field visits, generate local leads, and build business relationships.',
    aboutRole: 'We are hiring a Field Marketing Executive in Bhubaneswar to promote HexaLearn’s digital services (SEO, Social Media, Website Development, Multimedia, and eLearning). You will conduct field visits, engage with businesses and institutions, generate leads, and secure client projects.',
    responsibilities: [
      'Conduct market research and identify new business prospects.',
      'Promote HexaLearn’s services (SEO, SMO, Website Development, Multimedia, etc.) to businesses and institutions.',
      'Generate leads and secure projects through field visits and client meetings.',
      'Build and maintain relationships with clients for long-term business opportunities.',
      'Collaborate with internal teams to ensure smooth delivery of client projects.',
      'Provide regular updates and reports on client meetings and market trends.',
      'Meet monthly and quarterly targets and contribute to company growth.',
      'Suggest creative marketing strategies and improve brand awareness.'
    ],
    requiredSkills: [
      'Minimum 10+2/Diploma/Graduate in any discipline.',
      'Experience in sales, marketing, or business development preferred (Freshers may also apply).',
      'Good communication, interpersonal, and negotiation skills.',
      'Willingness to travel locally for client visits.',
      'Must be self-motivated, result-oriented, and able to work independently.',
      'Owning a vehicle is preferable.'
    ],
    preferredSkills: [
      'Basic knowledge of digital marketing and web development services is a plus.',
      'Strong local networking and client relationship-building abilities.'
    ],
    whatWeOffer: [
      'Competitive fixed salary plus attractive project-based sales incentives.',
      'Travel allowances and field expense reimbursements.',
      'Comprehensive sales enablement and digital service domain training.'
    ],
    status: 'ACTIVE'
  }
};
