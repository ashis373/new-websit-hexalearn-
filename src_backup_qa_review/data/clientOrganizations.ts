export interface ClientOrganization {
  id: string;
  name: string;
  category: string;
  tier: 1 | 2;
  accent: string;
  logoFile?: string; // Path inside /images/logos/
}

/**
 * CLIENT ORGANIZATIONS MASTER MAPPING
 * Directly connects to the 93+ uploaded high-resolution assets in /images/logos/
 */
export const APPROVED_CLIENT_ORGANIZATIONS: ClientOrganization[] = [
  // --- TIER 1: Prominent Global Enterprises (Curated & Distributed) ---
  // Page 1 Set (Diverse Global Anchors)
  { id: 'aws', name: 'AWS', category: 'Cloud & Infrastructure', tier: 1, accent: '#FF9900', logoFile: 'AWS.png' },
  { id: 'google', name: 'Google', category: 'Technology & Cloud', tier: 1, accent: '#4285F4', logoFile: 'Google.png' },
  { id: 'ikea', name: 'IKEA', category: 'Multinational Retail', tier: 1, accent: '#0058A3', logoFile: 'Ikea.png' },
  { id: 'goldman-sachs', name: 'Goldman Sachs', category: 'Investment Banking', tier: 1, accent: '#7399C6', logoFile: 'Goldman Sachs.png' },
  { id: 'hsbc', name: 'HSBC', category: 'Banking & Global Finance', tier: 1, accent: '#DB0011', logoFile: 'HSBC.png' },
  { id: 'mercedes', name: 'Mercedes-Benz', category: 'Automotive Engineering', tier: 1, accent: '#333333', logoFile: 'Mercedes-Benz.png' },
  { id: 'bofa', name: 'Bank of America', category: 'Financial Services', tier: 1, accent: '#012169', logoFile: 'Bank of America.png' },
  { id: 'jnj', name: 'Johnson & Johnson', category: 'Healthcare & Pharma', tier: 1, accent: '#D51900', logoFile: 'Johnson of Johnson.png' },

  // Page 2 Set (Enterprise & Institutional Depth - includes Amazon)
  { id: 'amazon', name: 'Amazon', category: 'Global Enterprise', tier: 1, accent: '#174092', logoFile: 'Amazon.png' },
  { id: 'snapchat', name: 'Snapchat', category: 'Digital Media & Tech', tier: 1, accent: '#FFFC00', logoFile: 'Snapchat.png' },
  { id: 'canon', name: 'Canon', category: 'Imaging & Optical Systems', tier: 1, accent: '#CC0000', logoFile: 'Canon.png' },
  { id: 'heineken', name: 'Heineken', category: 'Global Beverage', tier: 1, accent: '#007A33', logoFile: 'Heineken.png' },
  { id: 'gsk', name: 'GSK', category: 'Pharmaceuticals & Health', tier: 1, accent: '#F36633', logoFile: 'Gsk.png' },
  { id: 'medtronic', name: 'Medtronic', category: 'Medical Technology', tier: 1, accent: '#002554', logoFile: 'Medtronic.png' },
  { id: 'sanofi', name: 'Sanofi', category: 'Global Healthcare', tier: 1, accent: '#7A00E6', logoFile: 'Sanofi.png' },
  { id: 'iaea', name: 'IAEA', category: 'Global Standards & Energy', tier: 1, accent: '#006699', logoFile: 'IAEA.png' },
  { id: 'adb', name: 'Asian Development Bank', category: 'International Finance', tier: 1, accent: '#003366', logoFile: 'ADB.png' },
  { id: 'delta', name: 'Delta', category: 'Aviation & Transportation', tier: 1, accent: '#003366', logoFile: 'Delta.png' },
  { id: 'nissan', name: 'Nissan', category: 'Automotive Manufacturing', tier: 1, accent: '#C3002F', logoFile: 'Nissan.png' },
  { id: 'loreal', name: "L'Oréal", category: 'Consumer & Retail', tier: 1, accent: '#D4AF37', logoFile: 'Loreal Paris.png' },
  { id: 'wiley', name: 'Wiley', category: 'Publishing & EdTech', tier: 1, accent: '#3E8F2A', logoFile: 'Willey.png' },
  { id: 'maersk-training', name: 'Maersk Training', category: 'Maritime & Safety Training', tier: 1, accent: '#42B0D5', logoFile: 'Maersk Training.png' },
  { id: 'signify', name: 'Signify', category: 'Industrial Tech & IoT', tier: 1, accent: '#49A429', logoFile: 'Signify.png' },
  { id: 'dxc', name: 'DXC Technology', category: 'IT Modernization', tier: 1, accent: '#5F259F', logoFile: 'DXC Technology.png' },

  // --- TIER 2: Enterprise, Higher Ed, Healthcare & Institutions ---
  { id: 'hcl', name: 'HCLTech', category: 'Enterprise Technology', tier: 2, accent: '#004593', logoFile: 'HCL Tech.png' },
  { id: 'equifax', name: 'Equifax', category: 'Data Analytics & Credit', tier: 2, accent: '#C8102E', logoFile: 'Equifax.png' },
  { id: 'mphasis', name: 'Mphasis', category: 'Cloud & Cognitive Services', tier: 2, accent: '#E31B23', logoFile: 'Mphasis.png' },
  { id: 'contentful', name: 'Contentful', category: 'Composable Content Platform', tier: 2, accent: '#2478CC', logoFile: 'Contentful.png' },
  { id: 'kaplan', name: 'Kaplan', category: 'Higher Education & Test Prep', tier: 2, accent: '#5A2A82', logoFile: 'Kaplan.png' },
  { id: 'aacsb', name: 'AACSB', category: 'Business School Accreditation', tier: 2, accent: '#002B49', logoFile: 'AACSB.png' },
  { id: 'usc', name: 'University of Southern California', category: 'Higher Education Research', tier: 2, accent: '#990000', logoFile: 'USC - University of Southern California.png' },
  { id: 'wake-forest', name: 'Wake Forest University', category: 'Academic Medical & Education', tier: 2, accent: '#9E7E38', logoFile: 'Wake Forest University.png' },
  { id: 'morehouse', name: 'Morehouse School of Medicine', category: 'Medical Education & Training', tier: 2, accent: '#800000', logoFile: 'Morehouse School of Medicine.png' },
  { id: 'citi-program', name: 'CITI Program', category: 'Research Ethics & Compliance', tier: 2, accent: '#005A9C', logoFile: 'CITI Program.png' },
  { id: 'canadian-tire', name: 'Canadian Tire', category: 'Retail & Automotive Supply', tier: 2, accent: '#DA291C', logoFile: 'Canadian Tire.png' },
  { id: 'briggs-stratton', name: 'Briggs & Stratton', category: 'Power Equipment Manufacturing', tier: 2, accent: '#ED1B2D', logoFile: 'Briggs & Stratton.png' },
  { id: 'ecolab', name: 'Ecolab', category: 'Water & Hygiene Technologies', tier: 2, accent: '#0072CE', logoFile: 'Ecolab.png' },
  { id: 'convatec', name: 'ConvaTec', category: 'Advanced Medical Products', tier: 2, accent: '#00A3E0', logoFile: 'ConvaTec.png' },
  { id: 'owens-corning', name: 'Owens Corning', category: 'Building Materials & Composites', tier: 2, accent: '#EC008C', logoFile: 'Owens Corning.png' },
  { id: 'hogan-lovells', name: 'Hogan Lovells', category: 'Global Legal & Regulatory', tier: 2, accent: '#435363', logoFile: 'Hogan Lovells.png' },
  { id: 'un-habitat', name: 'UN-Habitat', category: 'Sustainable Urban Development', tier: 2, accent: '#009EDB', logoFile: 'Un Habitat for a better urban Future.png' },
  { id: 'dunkin', name: 'Dunkin', category: 'Global QSR & Retail', tier: 2, accent: '#FF671F', logoFile: 'Dunkin.png' },
  { id: 'pandora', name: 'Pandora', category: 'Consumer & Jewelry', tier: 2, accent: '#000000', logoFile: 'Pandora.png' },
  { id: 'sephora', name: 'Sephora', category: 'Prestige Beauty Retail', tier: 2, accent: '#000000', logoFile: 'Sephora.png' },
  { id: 'jaguar', name: 'Jaguar', category: 'Automotive & Mobility', tier: 2, accent: '#2B2B2B', logoFile: 'Jaguar.png' },
  { id: 'elemis', name: 'Elemis', category: 'Luxury Skincare', tier: 2, accent: '#111827', logoFile: 'Elemis.png' },
  { id: 'intellum', name: 'Intellum', category: 'Customer Education Platform', tier: 2, accent: '#3B82F6', logoFile: 'Intellum.png' },
  { id: 'ensono', name: 'Ensono', category: 'Hybrid IT & Cloud Solutions', tier: 2, accent: '#2563EB', logoFile: 'Ensono.png' },
  { id: 'great-minds', name: 'Great Minds', category: 'Curriculum & Education Tech', tier: 2, accent: '#0D9488', logoFile: 'Great Minds.png' },
  { id: 'singularity', name: 'Singularity University', category: 'Executive Innovation & AI', tier: 2, accent: '#7C3AED', logoFile: 'Singularity University.png' },
  { id: 'nrf', name: 'National Retail Federation', category: 'Industry Association', tier: 2, accent: '#0284C7', logoFile: 'NRF.png' },
  { id: 'ocha', name: 'UN OCHA', category: 'Humanitarian Coordination', tier: 2, accent: '#0284C7', logoFile: 'Ocha.png' },
  { id: 'crossmatch', name: 'Crossmatch', category: 'Biometric & Identity Management', tier: 2, accent: '#1E293B', logoFile: 'Crossmatch.png' },
  { id: 'viterra', name: 'Viterra', category: 'Agriculture & Global Supply', tier: 2, accent: '#059669', logoFile: 'Viterra.png' },
  { id: 'hussmann', name: 'Hussmann', category: 'Commercial Refrigeration & Tech', tier: 2, accent: '#0284C7', logoFile: 'Hussmann.png' },
  { id: 'committee-children', name: 'Committee for Children', category: 'Educational Social Learning', tier: 2, accent: '#F59E0B', logoFile: 'Committee for Children.png' },
  { id: 'eastwest-bank', name: 'EastWest Bank', category: 'Commercial & Retail Banking', tier: 2, accent: '#0D9488', logoFile: 'EastWest Bank.png' },
  { id: 'westchester', name: 'Westchester Publishing', category: 'Educational Content Production', tier: 2, accent: '#4F46E5', logoFile: 'Westchester Publishing Services.png' },
  { id: 'university-vaasa', name: 'University of Vaasa', category: 'Higher Education & Research', tier: 2, accent: '#1E40AF', logoFile: 'University of Vaasa.png' },
  { id: 'hollister', name: 'Hollister', category: 'Healthcare & Medical Devices', tier: 2, accent: '#0284C7', logoFile: 'Hollister.png' },
  { id: 'jeppesen', name: 'Jeppesen', category: 'Aviation Navigation & Software', tier: 2, accent: '#1E3A8A', logoFile: 'Jeppesen.png' },
  { id: 'caa-ama', name: 'CAA / AMA', category: 'Mobility & Automotive Services', tier: 2, accent: '#DC2626', logoFile: 'CAA AMA.png' },
  { id: 'rescare', name: 'ResCare', category: 'Healthcare & Community Services', tier: 2, accent: '#059669', logoFile: 'Res Care.png' },
  { id: 'bat', name: 'BAT', category: 'Global Consumer Products', tier: 2, accent: '#1E293B', logoFile: 'Bat.png' },
  { id: 'acg', name: 'ACG', category: 'Pharmaceutical Manufacturing Solutions', tier: 2, accent: '#7C3AED', logoFile: 'ACG.png' },
  { id: 'aaa', name: 'AAA', category: 'Automotive & Travel Services', tier: 2, accent: '#DC2626', logoFile: 'AAA.png' },
  { id: 'assist-asia', name: 'ASSIST Asia', category: 'International Capacity Building', tier: 2, accent: '#059669', logoFile: 'ASSIST Asia.png' },
  { id: 'agate', name: 'Agate', category: 'Game & Interactive Studio', tier: 2, accent: '#E11D48', logoFile: 'Agate.png' },
  { id: 'amee', name: 'AMEE', category: 'International Medical Education', tier: 2, accent: '#0284C7', logoFile: 'Amee.png' },
  { id: 'assisted-lifting', name: 'Assisted Lifting', category: 'Industrial Equipment & Safety', tier: 2, accent: '#D97706', logoFile: 'Assisted Lifting.png' },
  { id: 'boning', name: 'Böning', category: 'Marine Automation & Electronics', tier: 2, accent: '#004593', logoFile: 'Boning.png' },
  { id: 'brauns', name: "Braun's", category: 'Specialized Medical Systems', tier: 2, accent: '#059669', logoFile: 'Brauns.png' },
  { id: 'clermont-trust', name: 'Clermont Trust USA', category: 'Fiduciary & Wealth Governance', tier: 2, accent: '#1E3A8A', logoFile: 'Clermont trust USA.png' },
  { id: 'doh-philippines', name: 'Department of Health (Philippines)', category: 'Public Healthcare Governance', tier: 2, accent: '#047857', logoFile: 'Department of Health (Philippines).png' },
  { id: 'dominknow', name: 'dominKnow', category: 'Authoring & Learning Experience', tier: 2, accent: '#7C3AED', logoFile: 'Domin Know connect the thoughts.png' },
  { id: 'leading-re', name: 'Leading Real Estate Companies of the World', category: 'Global Real Estate Network', tier: 2, accent: '#0369A1', logoFile: 'Leading Real estate Companies of the World.png' },
  { id: 'navala', name: 'Navala', category: 'Enterprise Technology & Services', tier: 2, accent: '#4F46E5', logoFile: 'Navala.png' },
  { id: 'nfu', name: 'NFU', category: 'Agricultural & Industry Advocacy', tier: 2, accent: '#15803D', logoFile: 'NFU.png' },
  { id: 'nota-consulting', name: 'Nota Consulting Group', category: 'Management & Strategy Advisory', tier: 2, accent: '#334155', logoFile: 'Nota Consulting group.png' },
  { id: 'omniplex', name: 'Omniplex Learning', category: 'eLearning & Authoring Solutions', tier: 2, accent: '#E11D48', logoFile: 'Omniplex.png' },
  { id: 'paktolus', name: 'Paktolus', category: 'Digital Solutions & Innovation', tier: 2, accent: '#0284C7', logoFile: 'Paktolus.png' },
  { id: 'par', name: 'PAR Technology', category: 'Enterprise POS & Cloud Solutions', tier: 2, accent: '#B91C1C', logoFile: 'PAR.png' },
  { id: 'rachel-cho', name: 'Rachel Cho Design', category: 'Creative Commercial Design', tier: 2, accent: '#BE185D', logoFile: 'Rachel Cho Floral Design.png' },
  { id: 'sia', name: 'SIA', category: 'Financial Systems & Infrastructure', tier: 2, accent: '#1D4ED8', logoFile: 'Sia.png' },
  { id: 'steiner', name: 'Steiner Optics', category: 'High-Precision Optical Systems', tier: 2, accent: '#374151', logoFile: 'Steiner.png' },
  { id: 'strativa', name: 'Strativa', category: 'Management Consulting & IT Strategy', tier: 2, accent: '#0891B2', logoFile: 'Strativa.png' },
  { id: 'wgbh', name: 'WGBH', category: 'Public Educational Media', tier: 2, accent: '#4338CA', logoFile: 'WWGBH.png' },
  { id: 'xo-communications', name: 'XO Communications', category: 'Telecommunications & Cloud Networking', tier: 2, accent: '#C2410C', logoFile: 'Xo Communication.png' }
];

export const TOTAL_APPROVED_CLIENT_COUNT = 88;
