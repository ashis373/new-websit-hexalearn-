import React from 'react';
import { 
  ChevronRight, 
  MapPin, 
  Clock, 
  Briefcase, 
  Building2, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  ArrowLeft,
  Share2,
  Users
} from 'lucide-react';
import { JobOpening } from '../../data/careersData';
import { fetchCimsJobBySlug } from '../../services/cimsJobs';
import { CareerForm } from '../../components/forms/CareerForm';
import { Telemetry } from '../../services/telemetry';

interface JobDetailPageProps {
  job: JobOpening;
  isApplying?: boolean;
  onNavigate: (route: string) => void;
  onOpenConsultation?: (topic: string) => void;
}

export const JobDetailPage: React.FC<JobDetailPageProps> = ({
  job: initialJob,
  isApplying = false,
  onNavigate
}) => {
  const [job, setJob] = React.useState<JobOpening>(initialJob);
  const [showApplyForm, setShowApplyForm] = React.useState<boolean>(isApplying);

  React.useEffect(() => {
    setJob(initialJob);
    let mounted = true;
    fetchCimsJobBySlug(initialJob.slug).then((live) => {
      if (mounted && live) {
        setJob(live);
      }
    });
    return () => {
      mounted = false;
    };
  }, [initialJob]);

  React.useEffect(() => {
    Telemetry.trackPageView(`/company/careers/${job.slug}`);

    // Safe JobPosting Schema
    const scriptId = `jobposting-schema-${job.id}`;
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const jobPostingSchema = {
      '@context': 'https://schema.org',
      '@type': 'JobPosting',
      'title': job.title,
      'description': `${job.summary} ${job.aboutRole}`,
      'identifier': {
        '@type': 'PropertyValue',
        'name': 'HexaLearn Solutions',
        'value': job.id
      },
      'hiringOrganization': {
        '@type': 'Organization',
        'name': 'HexaLearn Solutions',
        'sameAs': 'https://hexalearn.com'
      },
      'employmentType': job.type === 'Full-Time' ? 'FULL_TIME' : 'OTHER',
      'jobLocation': {
        '@type': 'Place',
        'address': {
          '@type': 'PostalAddress',
          'addressLocality': job.location.includes('Bhubaneswar') ? 'Bhubaneswar' : (job.location.includes('Noida') ? 'Noida' : 'India'),
          'addressCountry': 'IN'
        }
      }
    };

    script.textContent = JSON.stringify(jobPostingSchema, null, 2);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [job]);

  return (
    <div className="job-detail-page" style={{ backgroundColor: '#ffffff', minHeight: '100vh', color: 'var(--text-primary, #001738)' }}>
      {/* 01. HEADER BREADCRUMB & CONTEXT */}
      <section style={{
        paddingTop: 'calc(var(--header-height, 88px) + 3rem)',
        paddingBottom: '3.5rem',
        backgroundColor: 'var(--bg-secondary, #f8fafc)',
        borderBottom: '1px solid var(--border-light, #e2e8f0)',
        position: 'relative'
      }}>
        <div className="container-wide">
          {/* Accessible Breadcrumb - Standardized Enterprise Header */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '1.6rem',
              position: 'relative',
              zIndex: 5
            }}
          >
            <ol
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                listStyle: 'none',
                padding: 0,
                margin: 0,
                gap: '0.7rem',
                fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif)",
                fontSize: '0.78rem',
                lineHeight: 1
              }}
            >
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'var(--text-secondary, #475569)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#67C84A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-secondary, #475569)';
                  }}
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10.5L12 3L21 10.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M5.5 9.5V20H18.5V9.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.5 20V14H14.5V20"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Home</span>
                </a>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(0, 23, 56, 0.35)' }} />

              <li>
                <a
                  href="/about-hexalearn"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about-hexalearn');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    color: 'var(--text-secondary, #475569)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#67C84A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-secondary, #475569)';
                  }}
                >
                  Company
                </a>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(0, 23, 56, 0.35)' }} />

              <li>
                <a
                  href="/company/careers"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/company/careers');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    color: 'var(--text-secondary, #475569)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#67C84A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-secondary, #475569)';
                  }}
                >
                  Careers &amp; culture
                </a>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(0, 23, 56, 0.35)' }} />

              <li
                aria-current="page"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: 'var(--brand-navy-950, #000c22)',
                  fontWeight: 700,
                  letterSpacing: '0.02em',
                  textDecoration: 'none'
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '5px',
                    height: '5px',
                    borderRadius: '50%',
                    background: '#67C84A',
                    display: 'inline-block',
                    boxShadow: '0 0 0 4px rgba(103,200,74,0.08)'
                  }}
                />
                <span>{job.title}</span>
              </li>
            </ol>
          </nav>

          <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '3rem', alignItems: 'center' }} className="job-hero-grid">
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '0.35rem 0.85rem', borderRadius: '999px', backgroundColor: 'rgba(0, 69, 147, 0.08)', color: 'var(--brand-blue-600, #004593)', fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '1rem' }}>
                <Briefcase size={14} />
                <span>{job.department}</span>
              </div>

              <h1 style={{ fontSize: 'clamp(2rem, 3.4vw, 2.8rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 1rem 0', lineHeight: 1.2, letterSpacing: '-0.02em' }}>
                {job.title}
              </h1>

              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', marginBottom: '1.75rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <MapPin size={16} color="var(--brand-cyan-600, #008f91)" />
                  {job.location}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Clock size={16} color="var(--brand-blue-600, #004593)" />
                  {job.type} ({job.experience})
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <ShieldCheck size={16} color="var(--brand-blue-600, #004593)" />
                  Ref: {job.id}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <button
                  onClick={() => {
                    setShowApplyForm(true);
                    const el = document.getElementById('apply-form-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn btn-primary"
                  style={{ padding: '0.85rem 1.85rem', fontSize: '15.2px', fontWeight: 700 }}
                >
                  <span>Apply for this job</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  onClick={() => onNavigate('/company/careers')}
                  className="btn btn-secondary"
                  style={{ padding: '0.85rem 1.65rem', fontSize: '15.2px', fontWeight: 700 }}
                >
                  <ArrowLeft size={16} />
                  <span>All open roles</span>
                </button>
              </div>
            </div>

            {/* Quick Summary Card */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '12px',
              border: '1px solid var(--border-light, #e2e8f0)',
              borderLeft: '4px solid var(--brand-blue-600, #004593)',
              padding: '2rem',
              boxShadow: '0 4px 20px rgba(0, 18, 56, 0.04)'
            }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
                ROLE SNAPSHOT
              </div>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: '0 0 1.25rem 0' }}>
                {job.summary}
              </p>
              <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-light, #e2e8f0)', fontSize: '0.82rem', color: 'var(--text-muted, #64748b)' }}>
                Application Process: Initial Profile Review → Technical/Portfolio Evaluation → Practice Lead Discussion → Offer.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02. JOB DETAILS & REQUIREMENTS */}
      <section style={{ padding: '5rem 0', backgroundColor: '#ffffff' }}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '3.5rem', alignItems: 'flex-start' }} className="job-content-grid">
            
            {/* Left: Detailed Responsibilities & Requirements */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              <div>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '1rem' }}>About the role & practice</h2>
                <p style={{ fontSize: '1rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.7, margin: 0 }}>
                  {job.aboutRole}
                </p>
              </div>

              <div>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '1rem' }}>Key responsibilities</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {job.responsibilities.map((resp, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.95rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55 }}>
                      <CheckCircle2 size={16} color="var(--brand-blue-600, #004593)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{resp}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '1rem' }}>Required skills & qualifications</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {job.requiredSkills.map((skill, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.95rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55 }}>
                      <CheckCircle2 size={16} color="var(--brand-cyan-600, #008f91)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {job.preferredSkills.length > 0 && (
                <div>
                  <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '1rem' }}>Preferred experience</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {job.preferredSkills.map((skill, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.95rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55 }}>
                        <span style={{ color: 'var(--brand-blue-600, #004593)', fontWeight: 800 }}>•</span>
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right: What HexaLearn Offers & Practice Highlights */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              <div style={{
                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                borderRadius: '12px',
                border: '1px solid var(--border-light, #e2e8f0)',
                padding: '2rem'
              }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '1rem' }}>What we offer</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {job.whatWeOffer.map((offer, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5 }}>
                      <CheckCircle2 size={15} color="var(--brand-green-500, #49A429)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{offer}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{
                backgroundColor: 'var(--brand-navy-950, #000c22)',
                color: '#ffffff',
                borderRadius: '12px',
                padding: '2rem'
              }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                  READY TO APPLY?
                </div>
                <h3 style={{ fontSize: '1.25rem', color: '#ffffff', fontWeight: 800, marginBottom: '0.75rem' }}>
                  Join our {job.department} Pod
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.55, marginBottom: '1.5rem' }}>
                  Direct practitioner review. We typically respond within 2 business days.
                </p>
                <button
                  onClick={() => {
                    setShowApplyForm(true);
                    const el = document.getElementById('apply-form-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '0.85rem', fontSize: '0.92rem', fontWeight: 700 }}
                >
                  <span>Apply for this position</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. JOB APPLICATION FORM SECTION */}
      <section id="apply-form-section" style={{ padding: '5rem 0', backgroundColor: 'var(--bg-secondary, #f8fafc)' }}>
        <div className="container" style={{ maxWidth: '840px' }}>
          <CareerForm
            mode="job_application"
            job={job}
            onNavigate={onNavigate}
          />
        </div>
      </section>

      <style>{`
        @media (max-width: 992px) {
          .job-hero-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .job-content-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
      `}</style>
    </div>
  );
};
