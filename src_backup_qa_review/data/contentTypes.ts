export type ContentCategoryType = 
  | 'COMPANY_FACT'
  | 'SERVICE_CONTENT'
  | 'INDUSTRY_CONTENT'
  | 'CASE_STUDY'
  | 'RESOURCE'
  | 'CERTIFICATION'
  | 'SEO_METADATA'
  | 'CTA_CONFIGURATION'
  | 'PAGE_CONFIGURATION';

export type GovernanceFieldClassification = 
  | 'EDITABLE_CONTENT'
  | 'CONTROLLED_CONFIGURATION'
  | 'DEVELOPER_CONTROLLED';

export interface GovernedFieldDefinition {
  fieldName: string;
  classification: GovernanceFieldClassification;
  dataType: 'STRING' | 'TEXT' | 'ARRAY' | 'URL' | 'IMAGE_REF';
  description: string;
  approvalRequired: boolean;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

export interface GovernedContentTypeDefinition {
  id: string;
  type: ContentCategoryType;
  title: string;
  description: string;
  defaultOwner: string;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  fields: GovernedFieldDefinition[];
}

export const CANONICAL_CONTENT_TYPES: GovernedContentTypeDefinition[] = [
  {
    id: 'ct-seo',
    type: 'SEO_METADATA',
    title: 'Page SEO & Social Metadata',
    description: 'Governed metadata for search engines and OpenGraph social previews.',
    defaultOwner: 'SEO_MANAGER',
    riskLevel: 'MEDIUM',
    fields: [
      { fieldName: 'meta_title', classification: 'EDITABLE_CONTENT', dataType: 'STRING', description: 'Primary page title (< 60 chars)', approvalRequired: true, riskLevel: 'MEDIUM' },
      { fieldName: 'meta_description', classification: 'EDITABLE_CONTENT', dataType: 'TEXT', description: 'SERP description snippet (< 160 chars)', approvalRequired: true, riskLevel: 'MEDIUM' },
      { fieldName: 'canonical_url', classification: 'CONTROLLED_CONFIGURATION', dataType: 'URL', description: 'Canonical URL reference', approvalRequired: true, riskLevel: 'HIGH' },
      { fieldName: 'og_image', classification: 'EDITABLE_CONTENT', dataType: 'IMAGE_REF', description: 'OpenGraph sharing image asset reference', approvalRequired: false, riskLevel: 'LOW' }
    ]
  },
  {
    id: 'ct-case-study',
    type: 'CASE_STUDY',
    title: 'Enterprise Case Study Narrative',
    description: 'Client proof, challenges, architecture solutions, and outcome metrics.',
    defaultOwner: 'CONTENT_MANAGER',
    riskLevel: 'HIGH',
    fields: [
      { fieldName: 'title', classification: 'EDITABLE_CONTENT', dataType: 'STRING', description: 'Case study title', approvalRequired: true, riskLevel: 'MEDIUM' },
      { fieldName: 'challenge', classification: 'EDITABLE_CONTENT', dataType: 'TEXT', description: 'Business & technical challenge', approvalRequired: true, riskLevel: 'MEDIUM' },
      { fieldName: 'solution', classification: 'EDITABLE_CONTENT', dataType: 'TEXT', description: 'Solution design & technical delivery', approvalRequired: true, riskLevel: 'MEDIUM' },
      { fieldName: 'outcomes', classification: 'EDITABLE_CONTENT', dataType: 'ARRAY', description: 'Verified outcome bullet points', approvalRequired: true, riskLevel: 'HIGH' },
      { fieldName: 'template_layout', classification: 'DEVELOPER_CONTROLLED', dataType: 'STRING', description: 'Engineered template layout in React', approvalRequired: false, riskLevel: 'CRITICAL' }
    ]
  },
  {
    id: 'ct-industry',
    type: 'INDUSTRY_CONTENT',
    title: 'Vertical Industry Narrative',
    description: 'Sector challenges, compliance mandates, and solution capabilities.',
    defaultOwner: 'CONTENT_MANAGER',
    riskLevel: 'MEDIUM',
    fields: [
      { fieldName: 'headline', classification: 'EDITABLE_CONTENT', dataType: 'STRING', description: 'Vertical hero headline', approvalRequired: true, riskLevel: 'MEDIUM' },
      { fieldName: 'overview', classification: 'EDITABLE_CONTENT', dataType: 'TEXT', description: 'Strategic sector overview', approvalRequired: true, riskLevel: 'MEDIUM' },
      { fieldName: 'challenges', classification: 'EDITABLE_CONTENT', dataType: 'ARRAY', description: 'Industry pain points', approvalRequired: true, riskLevel: 'MEDIUM' },
      { fieldName: 'hero_visualizer', classification: 'DEVELOPER_CONTROLLED', dataType: 'STRING', description: 'Engineered Canvas / SVG graphic', approvalRequired: false, riskLevel: 'CRITICAL' }
    ]
  }
];
