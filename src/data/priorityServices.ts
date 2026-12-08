import { ServicePageData } from '../components/templates/ServicePageTemplate';
import { ELEARNING_SERVICES_DATA } from '../services/elearning/data/elearning';
import { SOFTWARE_SERVICES_DATA } from '../services/software/data/software';
import { MULTIMEDIA_SERVICES_DATA } from '../services/multimedia/data/multimedia';
import { DIGITAL_MARKETING_SERVICES_DATA } from '../services/digital-marketing/data/digitalMarketing';
import { QA_SERVICES_DATA } from '../services/qa/data/qa';

/**
 * Enterprise Service Registry — Central Aggregator & Compatibility Layer
 * 28 Canonical Priority Services across all 5 Practices:
 * - eLearning (8) -> src/data/services/elearning.ts
 * - Software Engineering (8) -> src/data/services/software.ts
 * - Multimedia & Creative (4) -> src/data/services/multimedia.ts
 * - Digital Marketing & Growth (3) -> src/data/services/digitalMarketing.ts
 * - QA & Quality Engineering (5) -> src/data/services/qa.ts
 */
export const PRIORITY_SERVICES_DATA: Record<string, ServicePageData> = {
  ...ELEARNING_SERVICES_DATA,
  ...SOFTWARE_SERVICES_DATA,
  ...MULTIMEDIA_SERVICES_DATA,
  ...DIGITAL_MARKETING_SERVICES_DATA,
  ...QA_SERVICES_DATA
};

// Re-export domain collections for direct service consumption if needed
export {
  ELEARNING_SERVICES_DATA,
  SOFTWARE_SERVICES_DATA,
  MULTIMEDIA_SERVICES_DATA,
  DIGITAL_MARKETING_SERVICES_DATA,
  QA_SERVICES_DATA
};
