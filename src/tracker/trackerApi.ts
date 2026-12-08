import { TrackerApiResponse, TrackerPage } from './types';

const API_URLS = [
  '/dev/website-transformation/backend/api/tracker.php',
  'https://hexalearn.com/dev/website-transformation/backend/api/tracker.php',
  '/backend/api/tracker.php',
  'http://localhost/NEW%20WEBSITE%20REDESGIN/backend/api/tracker.php',
  'http://localhost:80/NEW%20WEBSITE%20REDESGIN/backend/api/tracker.php',
  '/NEW%20WEBSITE%20REDESGIN/backend/api/tracker.php',
  import.meta.env?.BASE_URL ? `${import.meta.env.BASE_URL}backend/api/tracker.php` : ''
].filter(Boolean);

export async function fetchTrackerData(): Promise<TrackerApiResponse> {
  let lastError: any = null;

  for (const url of API_URLS) {
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Cache-Control': 'no-cache'
        }
      });
      if (response.ok) {
        const contentType = response.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const data = await response.json();
          if (data && data.pages && Array.isArray(data.pages)) {
            try {
              localStorage.setItem('hexaTrackerData', JSON.stringify(data));
            } catch (e) {}
            return data as TrackerApiResponse;
          }
        }
      }
    } catch (err) {
      lastError = err;
    }
  }

  // Fallback to local memory / mock if backend PHP server is offline
  console.warn('Backend API not responding, using offline cached data', lastError);
  return getOfflineFallbackData();
}

export async function updateTrackerPage(payload: Partial<TrackerPage> & { id: number }): Promise<boolean> {
  for (const url of API_URLS) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        const contentType = response.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const data = await response.json();
          if (data && data.status === 'success') {
            try {
              const cached = localStorage.getItem('hexaTrackerData');
              if (cached) {
                const localData = JSON.parse(cached) as TrackerApiResponse;
                const idx = localData.pages.findIndex(p => p.id === payload.id);
                if (idx !== -1) {
                  localData.pages[idx] = { ...localData.pages[idx], ...payload };
                  localStorage.setItem('hexaTrackerData', JSON.stringify(localData));
                }
              }
            } catch (e) {}
            return true;
          }
        }
      }
    } catch (err) {
      // try next URL
    }
  }
  
  // Fallback: update localStorage
  try {
    const cached = localStorage.getItem('hexaTrackerData');
    if (cached) {
      const data = JSON.parse(cached) as TrackerApiResponse;
      const index = data.pages.findIndex(p => p.id === payload.id);
      if (index !== -1) {
        data.pages[index] = { ...data.pages[index], ...payload };
        localStorage.setItem('hexaTrackerData', JSON.stringify(data));
        return true;
      }
    }
  } catch (e) {
    console.warn('Failed to update local storage', e);
  }

  return false;
}

export async function addTrackerPage(payload: Omit<TrackerPage, 'id'>): Promise<{ success: boolean; id?: number }> {
  for (const url of API_URLS) {
    try {
      const response = await fetch(`${url}?action=add_page`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        const contentType = response.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const data = await response.json();
          if (data && data.status === 'success') {
            return { success: true, id: data.id };
          }
        }
      }
    } catch (err) {
      // try next URL
    }
  }
  
  // Fallback: update localStorage
  try {
    let data: TrackerApiResponse;
    const cached = localStorage.getItem('hexaTrackerData');
    if (cached) {
      data = JSON.parse(cached);
    } else {
      data = getOfflineFallbackData(true);
    }
    
    const maxId = data.pages.reduce((max, p) => Math.max(max, p.id), 0);
    const newId = maxId + 1;
    const newPage = { ...payload, id: newId } as TrackerPage;
    data.pages.push(newPage);
    localStorage.setItem('hexaTrackerData', JSON.stringify(data));
    return { success: true, id: newId };
  } catch (e) {
    console.warn('Failed to add to local storage', e);
  }

  return { success: false };
}

export async function resetTrackerDemo(): Promise<boolean> {
  for (const url of API_URLS) {
    try {
      const response = await fetch(`${url}?action=reset_demo`, {
        method: 'POST'
      });
      if (response.ok) {
        const contentType = response.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const data = await response.json();
          if (data && data.status === 'success') {
            localStorage.removeItem('hexaTrackerData');
            return true;
          }
        }
      }
    } catch (err) {
      // try next
    }
  }
  
  // Fallback: clear local storage
  localStorage.removeItem('hexaTrackerData');
  return true;
}

function getOfflineFallbackData(ignoreCache = false): TrackerApiResponse {
  if (!ignoreCache) {
    try {
      const cached = localStorage.getItem('hexaTrackerData');
      if (cached) {
        return JSON.parse(cached);
      }
    } catch (e) {
      console.warn('Failed to parse cached tracker data', e);
    }
  }

  const pages: TrackerPage[] = [
    // ─── CORE PAGES ───────────────────────────────────────────────────────────
    { id: 1,  page_name: 'Home',                              route_path: '/',                                           page_type: 'Core',     content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 2,  page_name: 'About HexaLearn',                   route_path: '/company/about-hexalearn',                   page_type: 'Core',     content_status: 'completed',  multimedia_status: 'in_progress', development_status: 'completed',  qa_status: 'not_started', overall_status: 'QA',          owner: 'Anup',        next_action: 'QA review',          attention_note: 'Content revision',       attention_team: 'Content Team', attention_time: 'Today' },
    { id: 3,  page_name: 'Why HexaLearn',                     route_path: '/why-hexalearn',                             page_type: 'Core',     content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 4,  page_name: 'Our Expertise',                     route_path: '/our-expertise',                             page_type: 'Core',     content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 5,  page_name: 'Contact',                           route_path: '/contact',                                   page_type: 'Core',     content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 6,  page_name: 'Industries Overview',               route_path: '/industries',                                page_type: 'Core',     content_status: 'completed',  multimedia_status: 'in_progress', development_status: 'in_progress', qa_status: 'not_started', overall_status: 'Development', owner: 'Anup',        next_action: 'Finalize layouts' },
    { id: 7,  page_name: 'Careers & Culture',                 route_path: '/company/careers',                           page_type: 'Core',     content_status: 'completed',  multimedia_status: 'in_progress', development_status: 'in_progress', qa_status: 'not_started', overall_status: 'Development', owner: 'Anup',        next_action: 'QA review',          attention_note: 'QA review pending',      attention_team: 'QA Team',      attention_time: '1 day ago' },
    { id: 8,  page_name: 'Global Presence',                   route_path: '/company/global-presence',                   page_type: 'Core',     content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 9,  page_name: 'How We Work',                       route_path: '/company/how-we-work',                       page_type: 'Core',     content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 10, page_name: 'Quality & Security',                route_path: '/company/quality-security',                  page_type: 'Core',     content_status: 'completed',  multimedia_status: 'in_progress', development_status: 'completed',  qa_status: 'not_started', overall_status: 'QA',          owner: 'Priyaranjan', next_action: 'QA testing',         attention_note: 'QA sign-off pending',    attention_team: 'QA Team',      attention_time: '1 day ago' },

    // ─── SERVICES — eLEARNING & LXD ──────────────────────────────────────────
    { id: 11, page_name: 'eLearning & LXD — Landing',         route_path: '/services/elearning',                        page_type: 'Service',  content_status: 'in_progress', multimedia_status: 'not_started', development_status: 'not_started', qa_status: 'blocked',    overall_status: 'Blocked',     owner: 'Content',     next_action: 'Finalize content',   attention_note: 'Content pending',        attention_team: 'Content Team', attention_time: '2 days ago' },
    { id: 12, page_name: 'Custom learning Courseware',        route_path: '/services/elearning/custom-elearning',       page_type: 'Service',  content_status: 'completed',  multimedia_status: 'completed',   development_status: 'in_progress', qa_status: 'not_started', overall_status: 'Development', owner: 'Anup',        next_action: 'Interactive demos' },
    { id: 13, page_name: 'Microlearning & Rapid Content',      route_path: '/services/elearning/microlearning',          page_type: 'Service',  content_status: 'completed',  multimedia_status: 'in_progress', development_status: 'not_started', qa_status: 'not_started', overall_status: 'Content',     owner: 'Soumya',      next_action: 'Draft script' },
    { id: 14, page_name: 'Mobile Learning Solutions',          route_path: '/services/elearning/mobile-learning',        page_type: 'Service',  content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'in_progress', overall_status: 'QA',          owner: 'Priyaranjan', next_action: 'Device testing' },
    { id: 15, page_name: 'Gamification & Scenarios',           route_path: '/services/elearning/gamification',           page_type: 'Service',  content_status: 'in_progress', multimedia_status: 'in_progress', development_status: 'not_started', qa_status: 'not_started', overall_status: 'Content',     owner: 'Soumya',      next_action: 'Game mechanics' },
    { id: 16, page_name: 'Translation & Localization',         route_path: '/services/elearning/localization',           page_type: 'Service',  content_status: 'completed',  multimedia_status: 'in_progress', development_status: 'in_progress', qa_status: 'not_started', overall_status: 'Development', owner: 'Anup',        next_action: 'RTL layout test' },
    { id: 17, page_name: 'Accessibility & 508 Remediation',    route_path: '/services/elearning/accessibility',          page_type: 'Service',  content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Priyaranjan', next_action: '—' },
    { id: 18, page_name: 'LMS Migration & Architecture',       route_path: '/services/elearning/lms-integration',        page_type: 'Service',  content_status: 'completed',  multimedia_status: 'completed',   development_status: 'in_progress', qa_status: 'not_started', overall_status: 'Development', owner: 'Anup',        next_action: 'API hooks' },
    { id: 19, page_name: 'Interactive Video & VR',             route_path: '/services/elearning/interactive-video',      page_type: 'Service',  content_status: 'completed',  multimedia_status: 'in_progress', development_status: 'not_started', qa_status: 'not_started', overall_status: 'Content',     owner: 'Multimedia',  next_action: 'Video encode' },
    { id: 20, page_name: 'eLearning Demos',                    route_path: '/elearning/demos',                           page_type: 'Service',  content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'in_progress', overall_status: 'QA',          owner: 'Priyaranjan', next_action: 'Final QA pass' },

    // ─── SERVICES — SOFTWARE ENGINEERING ─────────────────────────────────────
    { id: 21, page_name: 'Software Engineering — Landing',     route_path: '/services/software',                         page_type: 'Service',  content_status: 'completed',  multimedia_status: 'in_progress', development_status: 'completed',  qa_status: 'completed',   overall_status: 'Development', owner: 'Anup',        next_action: 'Fix responsive issues', attention_note: 'Responsive QA pending', attention_team: 'Anup',         attention_time: 'Today' },
    { id: 22, page_name: 'Custom Software Solutions',          route_path: '/services/software/custom-software',         page_type: 'Service',  content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 23, page_name: 'Web Application Development',        route_path: '/services/software/web-application-development', page_type: 'Service', content_status: 'completed', multimedia_status: 'completed', development_status: 'completed', qa_status: 'completed', overall_status: 'Complete', owner: 'Anup', next_action: '—' },
    { id: 24, page_name: 'Enterprise Cloud Architecture',      route_path: '/services/software/cloud-architecture',      page_type: 'Service',  content_status: 'completed',  multimedia_status: 'completed',   development_status: 'in_progress', qa_status: 'not_started', overall_status: 'Development', owner: 'Anup',        next_action: 'Terraform blueprint' },
    { id: 25, page_name: 'API & System Integration',           route_path: '/services/software/api-integration',         page_type: 'Service',  content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'in_progress', overall_status: 'QA',          owner: 'Anup',        next_action: 'Postman validation' },
    { id: 26, page_name: 'Legacy Code Modernization',          route_path: '/services/software/legacy-modernization',    page_type: 'Service',  content_status: 'completed',  multimedia_status: 'in_progress', development_status: 'in_progress', qa_status: 'not_started', overall_status: 'Development', owner: 'Anup',        next_action: 'Refactor routes' },

    // ─── SERVICES — MULTIMEDIA ────────────────────────────────────────────────
    { id: 27, page_name: 'Multimedia Studio — Landing',        route_path: '/services/multimedia',                       page_type: 'Service',  content_status: 'completed',  multimedia_status: 'in_progress', development_status: 'in_progress', qa_status: 'not_started', overall_status: 'Development', owner: 'Multimedia',  next_action: 'Upload assets' },
    { id: 28, page_name: '3D Animation & Simulation',          route_path: '/services/multimedia/3d-animation',          page_type: 'Service',  content_status: 'completed',  multimedia_status: 'in_progress', development_status: 'in_progress', qa_status: 'not_started', overall_status: 'Development', owner: 'Multimedia',  next_action: '3D renders upload' },
    { id: 29, page_name: 'Video Production',                   route_path: '/services/multimedia/video-production',      page_type: 'Service',  content_status: 'completed',  multimedia_status: 'in_progress', development_status: 'in_progress', qa_status: 'not_started', overall_status: 'Development', owner: 'Multimedia',  next_action: 'Encode & compress' },
    { id: 30, page_name: 'Motion Graphics & VFX',              route_path: '/services/multimedia/motion-graphics',       page_type: 'Service',  content_status: 'completed',  multimedia_status: 'not_started', development_status: 'not_started', qa_status: 'not_started', overall_status: 'Not Started', owner: 'Multimedia',  next_action: 'Script & storyboard' },

    // ─── SERVICES — DIGITAL GROWTH ────────────────────────────────────────────
    { id: 31, page_name: 'Digital Growth — Landing',           route_path: '/services/digital-marketing',                page_type: 'Service',  content_status: 'completed',  multimedia_status: 'in_progress', development_status: 'in_progress', qa_status: 'not_started', overall_status: 'Development', owner: 'Anup',        next_action: 'QA setup' },
    { id: 32, page_name: 'Enterprise SEO',                     route_path: '/services/digital-marketing/seo',            page_type: 'Service',  content_status: 'completed',  multimedia_status: 'not_started', development_status: 'in_progress', qa_status: 'not_started', overall_status: 'Development', owner: 'Soumya',      next_action: 'Schema markup' },
    { id: 33, page_name: 'Content Marketing',                  route_path: '/services/digital-marketing/content',        page_type: 'Service',  content_status: 'in_progress', multimedia_status: 'not_started', development_status: 'not_started', qa_status: 'not_started', overall_status: 'Content',     owner: 'Soumya',      next_action: 'Publish editorial' },

    // ─── SERVICES — QUALITY ASSURANCE ────────────────────────────────────────
    { id: 34, page_name: 'QA & Testing Services — Landing',    route_path: '/services/qa',                               page_type: 'Service',  content_status: 'completed',  multimedia_status: 'in_progress', development_status: 'in_progress', qa_status: 'not_started', overall_status: 'QA',          owner: 'Priyaranjan', next_action: 'QA testing',         attention_note: 'QA issues open',         attention_team: 'QA Team',      attention_time: '1 day ago' },

    // ─── INDUSTRY PAGES ───────────────────────────────────────────────────────
    { id: 35, page_name: 'Industry: Banking & Financial Services', route_path: '/industries/bfsi',                       page_type: 'Industry', content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 36, page_name: 'Industry: Healthcare & Life Sciences',   route_path: '/industries/healthcare-life-sciences',   page_type: 'Industry', content_status: 'completed',  multimedia_status: 'in_progress', development_status: 'in_progress', qa_status: 'not_started', overall_status: 'Development', owner: 'Multimedia',  next_action: '3D asset review',    attention_note: 'Images required',        attention_team: 'Multimedia',   attention_time: '1 day ago' },
    { id: 37, page_name: 'Industry: Pharmaceuticals & Clinical',   route_path: '/industries/pharmaceuticals',            page_type: 'Industry', content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 38, page_name: 'Industry: Automotive & Manufacturing',   route_path: '/industries/automotive-manufacturing',   page_type: 'Industry', content_status: 'completed',  multimedia_status: 'in_progress', development_status: 'in_progress', qa_status: 'not_started', overall_status: 'Development', owner: 'Anup',        next_action: 'Responsive QA' },
    { id: 39, page_name: 'Industry: Technology & Software',        route_path: '/industries/technology-software',        page_type: 'Industry', content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 40, page_name: 'Industry: Education & EdTech',           route_path: '/industries/education-edtech',           page_type: 'Industry', content_status: 'completed',  multimedia_status: 'completed',   development_status: 'in_progress', qa_status: 'not_started', overall_status: 'Development', owner: 'Anup',        next_action: 'Connect database' },
    { id: 41, page_name: 'Industry: Retail & Consumer Goods',      route_path: '/industries/retail-consumer',            page_type: 'Industry', content_status: 'completed',  multimedia_status: 'completed',   development_status: 'in_progress', qa_status: 'not_started', overall_status: 'Development', owner: 'Anup',        next_action: 'Catalog sync' },
    { id: 42, page_name: 'Industry: Logistics & Supply Chain',     route_path: '/industries/logistics-supply-chain',     page_type: 'Industry', content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 43, page_name: 'Industry: Energy & Utilities',           route_path: '/industries/energy-utilities',           page_type: 'Industry', content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 44, page_name: 'Industry: Professional Services',        route_path: '/industries/professional-services',      page_type: 'Industry', content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 45, page_name: 'Industry: Aviation & Aerospace',         route_path: '/industries/aviation-aerospace',         page_type: 'Industry', content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 46, page_name: 'Industry: Real Estate & Infrastructure', route_path: '/industries/real-estate-infrastructure', page_type: 'Industry', content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },

    // ─── RESOURCES ────────────────────────────────────────────────────────────
    { id: 47, page_name: 'Insights & Articles',                route_path: '/resources/insights',                        page_type: 'Resource', content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 48, page_name: 'Glossary & Standards',               route_path: '/resources/glossary',                        page_type: 'Resource', content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Soumya',      next_action: 'Verify terms' },
    { id: 49, page_name: 'Case Studies Library',               route_path: '/case-studies',                              page_type: 'Resource', content_status: 'completed',  multimedia_status: 'in_progress', development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 50, page_name: 'Case Study: Enterprise Onboarding',    route_path: '/case-studies/systems-training-employee-onboarding', page_type: 'Resource', content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 51, page_name: 'Case Study: Financial Compliance',   route_path: '/case-studies/global-fintech-security',      page_type: 'Resource', content_status: 'completed',  multimedia_status: 'completed',   development_status: 'completed',  qa_status: 'in_progress', overall_status: 'QA',          owner: 'Priyaranjan', next_action: 'Review gating' },
    { id: 52, page_name: 'Case Study: Healthcare Simulation',  route_path: '/case-studies/healthcare-clinical-training', page_type: 'Resource', content_status: 'completed',  multimedia_status: 'in_progress', development_status: 'completed',  qa_status: 'in_progress', overall_status: 'QA',          owner: 'Anup',        next_action: 'Client review' },

    // ─── LEGAL & OTHER ────────────────────────────────────────────────────────
    { id: 53, page_name: 'Privacy Policy',                     route_path: '/privacy-policy',                            page_type: 'Other',    content_status: 'completed',  multimedia_status: 'not_started', development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 54, page_name: 'Terms of Service',                   route_path: '/terms',                                     page_type: 'Other',    content_status: 'completed',  multimedia_status: 'not_started', development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 55, page_name: 'Disclaimer',                         route_path: '/disclaimer',                                page_type: 'Other',    content_status: 'completed',  multimedia_status: 'not_started', development_status: 'completed',  qa_status: 'completed',   overall_status: 'Complete',    owner: 'Anup',        next_action: '—' },
    { id: 56, page_name: 'Sitemap',                            route_path: '/sitemap',                                   page_type: 'Other',    content_status: 'completed',  multimedia_status: 'not_started', development_status: 'not_started', qa_status: 'not_started', overall_status: 'Not Started', owner: 'Anup',        next_action: 'Generate XML' },
  ];

  // ─── Auto-compute stats from actual page data ──────────────────────────────
  let fullyCompleted = 0, contentReady = 0, devDone = 0, qaDone = 0;
  let inProgress = 0, blocked = 0, notStarted = 0;

  pages.forEach((p) => {
    if (p.content_status === 'completed') contentReady++;
    if (p.development_status === 'completed') devDone++;
    if (p.qa_status === 'completed') qaDone++;
    const o = (p.overall_status || '').toLowerCase();
    if (o === 'complete') fullyCompleted++;
    else if (o === 'blocked') blocked++;
    else if (o === 'not started') notStarted++;
    else inProgress++;
  });

  const total = pages.length;
  const progressPercent = total > 0 ? Math.round((fullyCompleted / total) * 100) : 0;

  // ─── Auto-derive Attention Required from pages with attention_note ──────────
  const attentionItems = pages
    .filter((p) => p.attention_note)
    .map((p) => ({
      id: p.id,
      page_name: p.page_name,
      note: p.attention_note || '',
      team: p.attention_team || 'Team',
      time: p.attention_time || 'Recently'
    }));

  const now = new Date();
  const formatted = now.toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });

  const result: TrackerApiResponse = {
    status: 'success',
    data_source: 'json_fallback' as const,
    last_updated: formatted,
    stats: {
      total_pages: total,
      content_ready: contentReady,
      dev_done: devDone,
      qa_done: qaDone,
      fully_completed: fullyCompleted,
      in_progress: inProgress,
      blocked: blocked,
      not_started: notStarted,
      progress_percent: progressPercent
    },
    attention_required: attentionItems,
    pages
  };

  // Only seed the cache if it didn't exist
  if (!ignoreCache) {
    try {
      const cached = localStorage.getItem('hexaTrackerData');
      if (!cached) {
        localStorage.setItem('hexaTrackerData', JSON.stringify(result));
      }
    } catch (e) {
      console.warn('Could not cache fallback data', e);
    }
  }

  return result;
}

