export type AssetCategory = 'BRAND' | 'CORPORATE' | 'COMPLIANCE' | 'MARKETING' | 'MULTIMEDIA';
export type AssetStatus = 'ACTIVE' | 'DRAFT' | 'UNDER_REVIEW' | 'APPROVED' | 'ARCHIVED' | 'EXPIRED';

export interface GovernedAssetItem {
  id: string;
  name: string;
  fileName: string;
  category: AssetCategory;
  description: string;
  fileType: string;
  fileSize: string;
  owner: string;
  version: number;
  status: AssetStatus;
  approvalStatus: 'APPROVED' | 'PENDING' | 'REJECTED';
  approvedBy?: string;
  uploadDate: string;
  lastReviewed: string;
  reviewDue: string;
  expiryDate?: string;
  usageCount: number;
  usedBy: { pageTitle: string; route: string; context: string }[];
}

export const INITIAL_ASSET_REGISTRY: GovernedAssetItem[] = [
  {
    id: 'asset-iso-9001-cert',
    name: 'ISO 9001:2015 Bureau Veritas Certificate',
    fileName: 'HexaLearn_ISO_9001_2015_Certificate.pdf',
    category: 'COMPLIANCE',
    description: 'Official Quality Management System accreditation certificate.',
    fileType: 'PDF Document',
    fileSize: '1.4 MB',
    owner: 'Compliance Lead',
    version: 3,
    status: 'ACTIVE',
    approvalStatus: 'APPROVED',
    approvedBy: 'Executive Leadership Board',
    uploadDate: '2024-05-15',
    lastReviewed: '2026-05-10',
    reviewDue: '2027-05-10',
    expiryDate: '2027-05-30',
    usageCount: 4,
    usedBy: [
      { pageTitle: 'Quality, Security & Compliance', route: '/quality-security-compliance', context: 'Certification Verification Badge' },
      { pageTitle: 'Why HexaLearn', route: '/why-hexalearn', context: 'Enterprise Standards Matrix' },
      { pageTitle: 'Homepage', route: '/', context: 'Credibility Strip Trust Tokens' },
      { pageTitle: 'Control Center Brand Standards', route: '/admin', context: 'Audit Evidence Archive' }
    ]
  },
  {
    id: 'asset-iso-27001-cert',
    name: 'ISO 27001:2022 Information Security Certificate',
    fileName: 'HexaLearn_ISO_27001_2022_Certificate.pdf',
    category: 'COMPLIANCE',
    description: 'Official Information Security Management System accreditation certificate.',
    fileType: 'PDF Document',
    fileSize: '1.6 MB',
    owner: 'Chief Information Security Officer',
    version: 2,
    status: 'ACTIVE',
    approvalStatus: 'APPROVED',
    approvedBy: 'Executive Leadership Board',
    uploadDate: '2025-11-20',
    lastReviewed: '2026-08-15',
    reviewDue: '2027-08-15',
    expiryDate: '2028-11-20',
    usageCount: 3,
    usedBy: [
      { pageTitle: 'Quality, Security & Compliance', route: '/quality-security-compliance', context: 'Data Protection & Security Section' },
      { pageTitle: 'Banking & Financial Services (BFSI) Industry Solution', route: '/industries/bfsi', context: 'Regulatory Safeguards Matrix' },
      { pageTitle: 'Control Center Brand Standards', route: '/admin', context: 'Audit Evidence Archive' }
    ]
  },
  {
    id: 'asset-brand-logo-primary',
    name: 'HexaLearn Master Primary Blue Logo Vector',
    fileName: 'hexalearn_brand_logo_master.svg',
    category: 'BRAND',
    description: 'Approved official corporate vector logo with #004593 brand blue.',
    fileType: 'SVG Vector',
    fileSize: '42 KB',
    owner: 'Brand Creative Lead',
    version: 4,
    status: 'ACTIVE',
    approvalStatus: 'APPROVED',
    approvedBy: 'Brand Director',
    uploadDate: '2026-01-10',
    lastReviewed: '2026-08-20',
    reviewDue: '2027-02-20',
    usageCount: 38,
    usedBy: [
      { pageTitle: 'Global Header Navigation', route: 'All 38 Live Public Routes', context: 'Header Brand Anchor' },
      { pageTitle: 'Global Footer Navigation', route: 'All 38 Live Public Routes', context: 'Footer Corporate Anchor' },
      { pageTitle: 'Admin Control Center Shell', route: '/admin', context: 'Sidebar Header' }
    ]
  },
  {
    id: 'asset-corp-capabilities-deck',
    name: 'HexaLearn Enterprise Capabilities Master Profile 2026',
    fileName: 'HexaLearn_Enterprise_Capabilities_Profile_2026.pdf',
    category: 'CORPORATE',
    description: 'Comprehensive 36-page multi-disciplinary capability and case study overview.',
    fileType: 'PDF Document',
    fileSize: '8.4 MB',
    owner: 'Corporate Strategy Lead',
    version: 5,
    status: 'ACTIVE',
    approvalStatus: 'APPROVED',
    approvedBy: 'Executive Leadership Board',
    uploadDate: '2026-06-01',
    lastReviewed: '2026-08-20',
    reviewDue: '2026-12-01',
    usageCount: 5,
    usedBy: [
      { pageTitle: 'Why HexaLearn', route: '/why-hexalearn', context: 'Download Executive Overview CTA' },
      { pageTitle: 'Case Studies Listing', route: '/case-studies', context: 'Corporate Portfolio Document' },
      { pageTitle: 'Contact Page', route: '/contact', context: 'Pre-Meeting Scoping Resource' }
    ]
  }
];
