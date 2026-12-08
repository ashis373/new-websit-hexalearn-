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
 * Aligned with the official 12-sector taxonomy and assets in /images/logos/
 */
export const APPROVED_CLIENT_ORGANIZATIONS: ClientOrganization[] = [
  // --- TIER 1: Prominent Global Enterprises (Curated & Distributed) ---
  // Page 1 Set (Diverse Global Anchors)
  { id: 'aws', name: 'AWS', category: 'Business & Technology Services', tier: 1, accent: '#FF9900', logoFile: 'AWS.png' },
  { id: 'google', name: 'Google', category: 'Business & Technology Services', tier: 1, accent: '#4285F4', logoFile: 'Google.png' },
  { id: 'ikea', name: 'IKEA', category: 'eCommerce & Retail', tier: 1, accent: '#0058A3', logoFile: 'Ikea.png' },
  { id: 'goldman-sachs', name: 'Goldman Sachs', category: 'Banking, Finances & Insurance Services', tier: 1, accent: '#7399C6', logoFile: 'Goldman Sachs.png' },
  { id: 'hsbc', name: 'HSBC', category: 'Banking, Finances & Insurance Services', tier: 1, accent: '#DB0011', logoFile: 'HSBC.png' },
  { id: 'mercedes', name: 'Mercedes-Benz', category: 'Automobile', tier: 1, accent: '#333333', logoFile: 'Mercedes-Benz.png' },
  { id: 'bofa', name: 'Bank of America', category: 'Banking, Finances & Insurance Services', tier: 1, accent: '#012169', logoFile: 'Bank of America.png' },
  { id: 'jnj', name: 'Johnson & Johnson', category: 'Healthcare, Pharmaceutical & Medical Devices', tier: 1, accent: '#D51900', logoFile: 'Johnson of Johnson.png' },

  // Page 2 Set (Enterprise & Institutional Depth - includes Amazon)
  { id: 'amazon', name: 'Amazon', category: 'eCommerce & Retail', tier: 1, accent: '#174092', logoFile: 'Amazon.png' },
  { id: 'snapchat', name: 'Snapchat', category: 'Social Media', tier: 1, accent: '#FFFC00', logoFile: 'Snapchat.png' },
  { id: 'canon', name: 'Canon', category: 'Electronics & Manufacturing', tier: 1, accent: '#CC0000', logoFile: 'Canon.png' },
  { id: 'heineken', name: 'Heineken', category: 'FMCG (Fast-Moving Consumer Goods)', tier: 1, accent: '#007A33', logoFile: 'Heineken.png' },
  { id: 'gsk', name: 'GSK', category: 'Healthcare, Pharmaceutical & Medical Devices', tier: 1, accent: '#F36633', logoFile: 'Gsk.png' },
  { id: 'medtronic', name: 'Medtronic', category: 'Healthcare, Pharmaceutical & Medical Devices', tier: 1, accent: '#002554', logoFile: 'Medtronic.png' },
  { id: 'sanofi', name: 'Sanofi', category: 'Healthcare, Pharmaceutical & Medical Devices', tier: 1, accent: '#7A00E6', logoFile: 'Sanofi.png' },
  { id: 'iaea', name: 'IAEA', category: 'Non-Profit Organizations', tier: 1, accent: '#006699', logoFile: 'IAEA.png' },
  { id: 'adb', name: 'Asian Development Bank', category: 'Banking, Finances & Insurance Services', tier: 1, accent: '#003366', logoFile: 'ADB.png' },
  { id: 'delta', name: 'Delta', category: 'Education & Publishing', tier: 1, accent: '#003366', logoFile: 'Delta.png' },
  { id: 'nissan', name: 'Nissan', category: 'Automobile', tier: 1, accent: '#C3002F', logoFile: 'Nissan.png' },
  { id: 'loreal', name: "L'Oréal", category: 'Personal Care & Beauty Products', tier: 1, accent: '#D4AF37', logoFile: 'Loreal Paris.png' },
  { id: 'wiley', name: 'Wiley', category: 'Education & Publishing', tier: 1, accent: '#3E8F2A', logoFile: 'Willey.png' },
  { id: 'maersk-training', name: 'Maersk Training', category: 'Education & Publishing', tier: 1, accent: '#42B0D5', logoFile: 'Maersk Training.png' },
  { id: 'signify', name: 'Signify', category: 'Electronics & Manufacturing', tier: 1, accent: '#49A429', logoFile: 'Signify.png' },
  { id: 'dxc', name: 'DXC Technology', category: 'Business & Technology Services', tier: 1, accent: '#5F259F', logoFile: 'DXC Technology.png' },

  // --- TIER 2: Enterprise, Higher Ed, Healthcare & Institutions ---
  { id: 'hcl', name: 'HCLTech', category: 'Business & Technology Services', tier: 2, accent: '#004593', logoFile: 'HCL Tech.png' },
  { id: 'equifax', name: 'Equifax', category: 'Banking, Finances & Insurance Services', tier: 2, accent: '#C8102E', logoFile: 'Equifax.png' },
  { id: 'mphasis', name: 'Mphasis', category: 'Banking, Finances & Insurance Services', tier: 2, accent: '#E31B23', logoFile: 'Mphasis.png' },
  { id: 'contentful', name: 'Contentful', category: 'Business & Technology Services', tier: 2, accent: '#2478CC', logoFile: 'Contentful.png' },
  { id: 'kaplan', name: 'Kaplan', category: 'Education & Publishing', tier: 2, accent: '#5A2A82', logoFile: 'Kaplan.png' },
  { id: 'aacsb', name: 'AACSB', category: 'Education & Publishing', tier: 2, accent: '#002B49', logoFile: 'AACSB.png' },
  { id: 'usc', name: 'University of Southern California', category: 'Education & Publishing', tier: 2, accent: '#990000', logoFile: 'USC - University of Southern California.png' },
  { id: 'wake-forest', name: 'Wake Forest University', category: 'Education & Publishing', tier: 2, accent: '#9E7E38', logoFile: 'Wake Forest University.png' },
  { id: 'morehouse', name: 'Morehouse School of Medicine', category: 'Education & Publishing', tier: 2, accent: '#800000', logoFile: 'Morehouse School of Medicine.png' },
  { id: 'citi-program', name: 'CITI Program', category: 'Education & Publishing', tier: 2, accent: '#005A9C', logoFile: 'CITI Program.png' },
  { id: 'canadian-tire', name: 'Canadian Tire', category: 'eCommerce & Retail', tier: 2, accent: '#DA291C', logoFile: 'Canadian Tire.png' },
  { id: 'big-5', name: 'Big 5 Sporting Goods', category: 'eCommerce & Retail', tier: 2, accent: '#0052A5', logoFile: 'Big 5 Sporting Goods.png' },
  { id: 'briggs-stratton', name: 'Briggs & Stratton', category: 'Electronics & Manufacturing', tier: 2, accent: '#ED1B2D', logoFile: 'Briggs & Stratton.png' },
  { id: 'ecolab', name: 'Ecolab', category: 'FMCG (Fast-Moving Consumer Goods)', tier: 2, accent: '#0072CE', logoFile: 'Ecolab.png' },
  { id: 'convatec', name: 'ConvaTec', category: 'Healthcare, Pharmaceutical & Medical Devices', tier: 2, accent: '#00A3E0', logoFile: 'ConvaTec.png' },
  { id: 'owens-corning', name: 'Owens Corning', category: 'Business & Technology Services', tier: 2, accent: '#EC008C', logoFile: 'Owens Corning.png' },
  { id: 'hogan-lovells', name: 'Hogan Lovells', category: 'Education & Publishing', tier: 2, accent: '#435363', logoFile: 'Hogan Lovells.png' },
  { id: 'un-habitat', name: 'UN-Habitat', category: 'Non-Profit Organizations', tier: 2, accent: '#009EDB', logoFile: 'Un Habitat for a better urban Future.png' },
  { id: 'incred', name: 'InCred', category: 'Non-Profit Organizations', tier: 2, accent: '#F97316', logoFile: 'In cred Borrow Confidence.png' },
  { id: 'dunkin', name: 'Dunkin', category: 'FMCG (Fast-Moving Consumer Goods)', tier: 2, accent: '#FF671F', logoFile: 'Dunkin.png' },
  { id: 'pandora', name: 'Pandora', category: 'eCommerce & Retail', tier: 2, accent: '#000000', logoFile: 'Pandora.png' },
  { id: 'sephora', name: 'Sephora', category: 'Personal Care & Beauty Products', tier: 2, accent: '#000000', logoFile: 'Sephora.png' },
  { id: 'jaguar', name: 'Jaguar', category: 'Automobile', tier: 2, accent: '#2B2B2B', logoFile: 'Jaguar.png' },
  { id: 'elemis', name: 'Elemis', category: 'Personal Care & Beauty Products', tier: 2, accent: '#111827', logoFile: 'Elemis.png' },
  { id: 'intellum', name: 'Intellum', category: 'Education & Publishing', tier: 2, accent: '#3B82F6', logoFile: 'Intellum.png' },
  { id: 'ensono', name: 'Ensono', category: 'Business & Technology Services', tier: 2, accent: '#2563EB', logoFile: 'Ensono.png' },
  { id: 'great-minds', name: 'Great Minds', category: 'Business & Technology Services', tier: 2, accent: '#0D9488', logoFile: 'Great Minds.png' },
  { id: 'singularity', name: 'Singularity University', category: 'Education & Publishing', tier: 2, accent: '#7C3AED', logoFile: 'Singularity University.png' },
  { id: 'nrf', name: 'Norton Rose Fulbright', category: 'Business & Technology Services', tier: 2, accent: '#8B1A1A', logoFile: 'norton rose fulbright logo.png' },
  { id: 'ocha', name: 'UN OCHA', category: 'Non-Profit Organizations', tier: 2, accent: '#0284C7', logoFile: 'Ocha.png' },
  { id: 'crossmatch', name: 'Crossmatch', category: 'Electronics & Manufacturing', tier: 2, accent: '#1E293B', logoFile: 'Crossmatch.png' },
  { id: 'viterra', name: 'Viterra', category: 'Agriculture', tier: 2, accent: '#059669', logoFile: 'Viterra.png' },
  { id: 'hussmann', name: 'Hussmann', category: 'Electronics & Manufacturing', tier: 2, accent: '#0284C7', logoFile: 'Hussmann.png' },
  { id: 'committee-children', name: 'Committee for Children', category: 'Education & Publishing', tier: 2, accent: '#F59E0B', logoFile: 'Committee for Children.png' },
  { id: 'eastwest-bank', name: 'EastWest Bank', category: 'Banking, Finances & Insurance Services', tier: 2, accent: '#0D9488', logoFile: 'EastWest Bank.png' },
  { id: 'westchester', name: 'Westchester Publishing', category: 'Education & Publishing', tier: 2, accent: '#4F46E5', logoFile: 'Westchester Publishing Services.png' },
  { id: 'university-vaasa', name: 'University of Vaasa', category: 'Education & Publishing', tier: 2, accent: '#1E40AF', logoFile: 'University of Vaasa.png' },
  { id: 'hollister', name: 'Hollister', category: 'Healthcare, Pharmaceutical & Medical Devices', tier: 2, accent: '#0284C7', logoFile: 'Hollister.png' },
  { id: 'jeppesen', name: 'Jeppesen', category: 'Business & Technology Services', tier: 2, accent: '#1E3A8A', logoFile: 'Jeppesen.png' },
  { id: 'caa-ama', name: 'CAA/AMA', category: 'Automobile', tier: 2, accent: '#DC2626', logoFile: 'CAA AMA.png' },
  { id: 'rescare', name: 'ResCare', category: 'Healthcare, Pharmaceutical & Medical Devices', tier: 2, accent: '#059669', logoFile: 'Res Care.png' },
  { id: 'bat', name: 'BAT', category: 'eCommerce & Retail', tier: 2, accent: '#1E293B', logoFile: 'Bat.png' },
  { id: 'acg', name: 'ACG', category: 'Healthcare, Pharmaceutical & Medical Devices', tier: 2, accent: '#7C3AED', logoFile: 'ACG.png' },
  { id: 'aaa', name: 'AAA', category: 'Automobile', tier: 2, accent: '#DC2626', logoFile: 'AAA.png' },
  { id: 'assist-asia', name: 'ASSIST Asia', category: 'Non-Profit Organizations', tier: 2, accent: '#059669', logoFile: 'ASSIST Asia.png' },
  { id: 'agate', name: 'Agate', category: 'Education & Publishing', tier: 2, accent: '#E11D48', logoFile: 'Agate.png' },
  { id: 'amee', name: 'AMEE', category: 'Education & Publishing', tier: 2, accent: '#0284C7', logoFile: 'Amee.png' },
  { id: 'assisted-lifting', name: 'Assisted Lifting', category: 'Business & Technology Services', tier: 2, accent: '#D97706', logoFile: 'Assisted Lifting.png' },
  { id: 'boning', name: 'Boeing', category: 'Electronics & Manufacturing', tier: 2, accent: '#004593', logoFile: 'Boning.png' },
  { id: 'brauns', name: "Braum's", category: 'FMCG (Fast-Moving Consumer Goods)', tier: 2, accent: '#059669', logoFile: 'Brauns.png' },
  { id: 'clermont-trust', name: 'Clermont Trust USA', category: 'Business & Technology Services', tier: 2, accent: '#1E3A8A', logoFile: 'Clermont trust USA.png' },
  { id: 'doh-philippines', name: 'Department of Health (Philippines)', category: 'Healthcare, Pharmaceutical & Medical Devices', tier: 2, accent: '#047857', logoFile: 'Department of Health (Philippines).png' },
  { id: 'dominknow', name: 'dominKnow', category: 'Business & Technology Services', tier: 2, accent: '#7C3AED', logoFile: 'Domin Know connect the thoughts.png' },
  { id: 'leading-re', name: 'Leading Real Estate Companies of the World', category: 'Business & Technology Services', tier: 2, accent: '#0369A1', logoFile: 'Leading Real estate Companies of the World.png' },
  { id: 'navala', name: 'Navala', category: 'Healthcare, Pharmaceutical & Medical Devices', tier: 2, accent: '#4F46E5', logoFile: 'Navala.png' },
  { id: 'nfu', name: 'NFU', category: 'Agriculture', tier: 2, accent: '#15803D', logoFile: 'NFU.png' },
  { id: 'nota-consulting', name: 'Nota Consulting Group', category: 'Business & Technology Services', tier: 2, accent: '#0284C7', logoFile: 'Nota Consulting group.png' },
  { id: 'omniplex', name: 'Omniplex Learning', category: 'Education & Publishing', tier: 2, accent: '#E11D48', logoFile: 'Omniplex.png' },
  { id: 'paktolus', name: 'Paktolus', category: 'Business & Technology Services', tier: 2, accent: '#0284C7', logoFile: 'Paktolus.png' },
  { id: 'par', name: 'PAR Pharmaceutical', category: 'Healthcare, Pharmaceutical & Medical Devices', tier: 2, accent: '#B91C1C', logoFile: 'PAR.png' },
  { id: 'rachel-cho', name: 'Rachel Cho Floral Design', category: 'eCommerce & Retail', tier: 2, accent: '#BE185D', logoFile: 'Rachel Cho Floral Design.png' },
  { id: 'safenet', name: 'SafeNet', category: 'Business & Technology Services', tier: 2, accent: '#B91C1C', logoFile: 'Safe Net.png' },
  { id: 'sia', name: 'SIA', category: 'Business & Technology Services', tier: 2, accent: '#1D4ED8', logoFile: 'Sia.png' },
  { id: 'steiner', name: 'Steiner', category: 'Electronics & Manufacturing', tier: 2, accent: '#374151', logoFile: 'Steiner.png' },
  { id: 'strativa', name: 'Strativa', category: 'Business & Technology Services', tier: 2, accent: '#0891B2', logoFile: 'Strativa.png' },
  { id: 'wgbh', name: 'WGBH', category: 'Electronics & Manufacturing', tier: 2, accent: '#4338CA', logoFile: 'WWGBH.png' },
  { id: 'xo-communications', name: 'XO Communications', category: 'Business & Technology Services', tier: 2, accent: '#C2410C', logoFile: 'Xo Communication.png' }
];

export const TOTAL_APPROVED_CLIENT_COUNT = APPROVED_CLIENT_ORGANIZATIONS.length;
