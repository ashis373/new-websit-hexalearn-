import { JOB_OPENINGS_DATA, JobOpening } from '../data/careersData';

const CIMS_BASE_URL = 'https://cims.hexalearn.com/api/public';

const normalizeArray = (val: unknown): string[] => {
  if (Array.isArray(val)) return val.map(String).filter(Boolean);
  if (typeof val === 'string') {
    return val
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
};

const toSlug = (title: string): string =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const mapCimsJob = (raw: any): JobOpening => {
  const fallback = Object.values(JOB_OPENINGS_DATA);
  const resolvedSlug = String(raw.slug || toSlug(String(raw.title || '')));
  const matched = fallback.find((j) => j.slug === resolvedSlug);
  const rawId = raw.id ?? raw.ref ?? '';
  const formattedId = /^\d+$/.test(String(rawId))
    ? `HEXA-JOB-${String(rawId).padStart(2, '0')}`
    : String(rawId || resolvedSlug || 'HEXA-JOB');
  return {
    id: formattedId,
    slug: resolvedSlug,
    title: String(raw.title || matched?.title || ''),
    department: String(raw.department || matched?.department || 'Enterprise Practice'),
    location: String(raw.location || matched?.location || 'Bhubaneswar'),
    experience: String(raw.experience || matched?.experience || ''),
    type: String(raw.type || matched?.type || 'Full-Time'),
    summary: String(raw.summary || raw.description || matched?.summary || ''),
    aboutRole: String(raw.description || raw.aboutRole || raw.summary || matched?.aboutRole || ''),
    responsibilities: normalizeArray(raw.responsibilities),
    requirements: undefined as any,
    requiredSkills: normalizeArray(raw.requirements || raw.requiredSkills),
    preferredSkills: normalizeArray(raw.preferredSkills),
    whatWeOffer: normalizeArray(raw.whatWeOffer),
    status: 'ACTIVE'
  } as JobOpening;
};

export const fetchCimsJobs = async (): Promise<JobOpening[]> => {
  try {
    const res = await fetch(`${CIMS_BASE_URL}/jobs.php`, {
      method: 'GET',
      headers: { Accept: 'application/json' }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const list = Array.isArray(data) ? data : Array.isArray(data?.jobs) ? data.jobs : Array.isArray(data?.data) ? data.data : [];
    if (list.length > 0) {
      return list.map(mapCimsJob);
    }
    return Object.values(JOB_OPENINGS_DATA);
  } catch {
    return Object.values(JOB_OPENINGS_DATA);
  }
};

export const fetchCimsJobBySlug = async (slug: string): Promise<JobOpening | undefined> => {
  try {
    const res = await fetch(`${CIMS_BASE_URL}/jobs.php?slug=${encodeURIComponent(slug)}`, {
      method: 'GET',
      headers: { Accept: 'application/json' }
    });
    if (res.ok) {
      const data = await res.json();
      const raw = data?.job || data?.data || (data?.slug ? data : null);
      if (raw && (raw.slug || raw.title)) {
        return mapCimsJob(raw);
      }
    }
  } catch {
    // Fallback to full list
  }
  const all = await fetchCimsJobs();
  return all.find((j) => j.slug === slug) || Object.values(JOB_OPENINGS_DATA).find((j) => j.slug === slug);
};

export const submitCimsApplication = async (formData: FormData): Promise<{ success: boolean; error?: string }> => {
  try {
    const res = await fetch(`${CIMS_BASE_URL}/apply.php`, {
      method: 'POST',
      body: formData
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success === false) {
      return { success: false, error: data.error || `HTTP ${res.status}` };
    }
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to submit application' };
  }
};
