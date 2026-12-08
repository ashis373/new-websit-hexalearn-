import React, { useState, useRef } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Globe2, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  MessageSquare, 
  Handshake, 
  Lightbulb, 
  Layers, 
  Building2, 
  Clock, 
  ExternalLink,
  ChevronRight,
  Send,
  FileCheck2,
  Users,
  Sparkles
} from 'lucide-react';
import { Telemetry } from '../../services/telemetry';
import { EnterpriseConversionForm } from '../../components/forms/EnterpriseConversionForm';
import { FormKey } from '../../data/formTypes';

interface ContactPageProps {
  onNavigate: (route: string) => void;
  onOpenConsultation?: (topic: string) => void;
}

// 02. Inquiry Pathways
const INQUIRY_PATHWAYS = [
  {
    id: 'project',
    title: 'Discuss a Project',
    badge: 'Initiative Scoping',
    icon: <Lightbulb size={22} color="var(--brand-green-500, #49A429)" />,
    description: 'Talk with HexaLearn about a new learning platform, custom software development, 3D simulation, digital marketing campaign, or QA automation initiative.',
    formKey: 'GENERAL_INQUIRY' as FormKey,
    topicLabel: 'Project Discussion',
    accentColor: 'var(--brand-green-500, #49A429)'
  },
  {
    id: 'partnership',
    title: 'Explore a Partnership',
    badge: 'Strategic Alliances',
    icon: <Handshake size={22} color="var(--brand-blue-500, #0056b3)" />,
    description: 'Discuss strategic delivery alliances, technology co-development, EdTech vendor integrations, or long-term capability partnerships.',
    formKey: 'PARTNERSHIP_INQUIRY' as FormKey,
    topicLabel: 'Strategic Partnership',
    accentColor: 'var(--brand-blue-500, #0056b3)'
  },
  {
    id: 'consultation',
    title: 'Request a Consultation',
    badge: 'Executive Advisory',
    icon: <MessageSquare size={22} color="var(--brand-green-600, #2e7d32)" />,
    description: 'Bring a business challenge, modernization requirement, or enterprise architecture evaluation for an exploratory discussion with practice leaders.',
    formKey: 'STRATEGIC_CONSULTATION' as FormKey,
    topicLabel: 'Executive Consultation',
    accentColor: 'var(--brand-green-600, #2e7d32)'
  },
  {
    id: 'general',
    title: 'General Business Enquiry',
    badge: 'Direct Connect',
    icon: <Building2 size={22} color="var(--brand-navy-950, #000c22)" />,
    description: 'For corporate inquiries, standard compliance verification, or questions that span multiple organizational areas.',
    formKey: 'GENERAL_INQUIRY' as FormKey,
    topicLabel: 'General Business',
    accentColor: 'var(--brand-navy-950, #000c22)'
  }
];

// 04. What Happens Next Process Steps
const PROCESS_STEPS = [
  {
    step: '01',
    phase: 'INTAKE',
    title: 'Share the initiative context',
    description: 'Share your requirement, technology environment, or learning objectives through our structured inquiry console.',
    deliverable: 'Contextual briefing logged with secure handling'
  },
  {
    step: '02',
    phase: 'ROUTING',
    title: 'Review & practice matching',
    description: 'Our delivery operations team assesses domain scope and routes your requirement directly to relevant practice directors.',
    deliverable: 'Practice leadership and SME alignment'
  },
  {
    step: '03',
    phase: 'SCOPING',
    title: 'Collaborative scoping dialogue',
    description: 'Practicing architects and instructional designers discuss feasibility, priorities, and delivery architecture.',
    deliverable: 'Structured technical & instructional brief'
  },
  {
    step: '04',
    phase: 'ALIGNMENT',
    title: 'Define roadmap & next step',
    description: 'Both teams agree on a mutually defined pathway—whether a pilot milestone, scoped proposal, or long-term engagement.',
    deliverable: 'Formal proposal or pilot milestone blueprint'
  }
];

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [selectedPathway, setSelectedPathway] = useState<string>('project');
  const [activeFormKey, setActiveFormKey] = useState<FormKey>('GENERAL_INQUIRY');
  const [activeTopic, setActiveTopic] = useState<string>('Project Discussion');
  const formSectionRef = useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    Telemetry.trackPageView('/contact');
  }, []);

  const handleSelectPathway = (pathwayId: string, formKey: FormKey, topic: string) => {
    setSelectedPathway(pathwayId);
    setActiveFormKey(formKey);
    setActiveTopic(topic);
    if (formSectionRef.current) {
      formSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToForm = () => {
    if (formSectionRef.current) {
      formSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="contact-page-wrapper" style={{ backgroundColor: '#ffffff', color: 'var(--brand-navy-950, #000c22)' }}>

      {/* =========================================================================
          01. HERO SECTION (Split Layout: Editorial Text + Contained Connection Network SVG)
          ========================================================================= */}
      <section 
        style={{ 
          position: 'relative', 
          overflow: 'hidden', 
          backgroundColor: '#ffffff',
          padding: 'clamp(3.5rem, 5.5vw, 5.5rem) 0 4rem 0',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--text-muted, #64748b)', marginBottom: '1.75rem' }}>
            <button onClick={() => onNavigate('/')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-muted, #64748b)', cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit' }}>
              Home
            </button>
            <ChevronRight size={13} />
            <span style={{ color: 'var(--brand-navy-950, #000c22)', fontWeight: 600 }}>Contact Us</span>
          </nav>

          {/* Split Hero: Left Text Content / Right Contained Connection Vector */}
          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: '1.2fr 0.95fr', 
              gap: 'clamp(2rem, 4vw, 4rem)', 
              alignItems: 'center' 
            }}
            className="contact-hero-grid"
          >
            
            {/* Left Column: Heading & Context */}
            <div style={{ maxWidth: '680px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.85rem' }}>
                <span style={{ 
                  fontSize: '0.75rem', 
                  fontWeight: 800, 
                  color: 'var(--brand-green-500, #49A429)', 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.08em',
                  backgroundColor: 'rgba(73, 164, 41, 0.08)',
                  padding: '0.28rem 0.75rem',
                  borderRadius: '4px',
                  border: '1px solid rgba(73, 164, 41, 0.2)'
                }}>
                  CONTACT HEXALEARN
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted, #64748b)', fontWeight: 600 }}>
                  Direct Practice Engagement
                </span>
              </div>

              <h1 style={{ 
                fontSize: 'clamp(2.15rem, 3.8vw, 3.25rem)', 
                color: 'var(--brand-navy-950, #000c22)', 
                fontWeight: 800, 
                lineHeight: 1.15, 
                margin: '0 0 1.25rem 0',
                letterSpacing: '-0.025em'
              }}>
                Let's Talk About What You're Building
              </h1>

              <p style={{ 
                fontSize: 'clamp(1rem, 1.25vw, 1.12rem)', 
                color: 'var(--text-secondary, #334155)', 
                lineHeight: 1.65, 
                margin: '0 0 2rem 0',
                maxWidth: '620px'
              }}>
                Whether you're planning a new learning platform, modernizing an existing solution, developing digital learning experiences, or exploring a broader technology partnership, let's start with the right conversation.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                <button 
                  onClick={scrollToForm}
                  className="btn btn-primary"
                  style={{ padding: '0.85rem 1.85rem', fontSize: '0.92rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.5rem', borderRadius: '8px' }}
                >
                  <span>Start a Conversation</span>
                  <ArrowRight size={15} />
                </button>

                <button 
                  onClick={() => onNavigate('/our-expertise')}
                  className="btn btn-secondary"
                  style={{ padding: '0.85rem 1.65rem', fontSize: '0.92rem', fontWeight: 700, borderRadius: '8px' }}
                >
                  <span>Explore Our Capabilities</span>
                </button>
              </div>
            </div>

            {/* Right Column: Contained Purpose-Built Connection Network Graphic */}
            <div 
              className="contact-hero-graphic-container"
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '480px',
                margin: '0 auto',
                borderRadius: '16px',
                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                border: '1px solid var(--border-light, #e2e8f0)',
                padding: 'clamp(1.25rem, 2.5vw, 2rem)',
                boxShadow: '0 12px 36px rgba(0, 18, 56, 0.04)',
                overflow: 'hidden'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid rgba(0, 18, 56, 0.06)', paddingBottom: '0.65rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--brand-green-500, #49A429)' }} />
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                    Communications Pathway Map
                  </span>
                </div>
                <span style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--brand-green-500, #49A429)', backgroundColor: 'rgba(73, 164, 41, 0.1)', padding: '0.15rem 0.45rem', borderRadius: '4px' }}>
                  DIRECT ROUTING
                </span>
              </div>

              {/* Responsive SVG Network Schematic */}
              <svg
                viewBox="0 0 500 280"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="connPathGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--brand-navy-950, #000c22)" stopOpacity="0.3" />
                    <stop offset="60%" stopColor="var(--brand-green-500, #49A429)" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="var(--brand-green-500, #49A429)" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="connPathGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="var(--brand-blue-600, #004593)" stopOpacity="0.4" />
                    <stop offset="70%" stopColor="var(--brand-green-500, #49A429)" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="var(--brand-green-500, #49A429)" stopOpacity="1" />
                  </linearGradient>
                </defs>

                {/* Grid Guidelines */}
                <line x1="20" y1="50" x2="480" y2="50" stroke="rgba(0, 18, 56, 0.05)" strokeDasharray="3 3" />
                <line x1="20" y1="140" x2="480" y2="140" stroke="rgba(0, 18, 56, 0.05)" strokeDasharray="3 3" />
                <line x1="20" y1="230" x2="480" y2="230" stroke="rgba(0, 18, 56, 0.05)" strokeDasharray="3 3" />

                {/* Connection Pathways (Input channels converging to HexaLearn Hub) */}
                <path d="M 45 60 C 120 60, 140 140, 240 140" stroke="url(#connPathGrad1)" strokeWidth="2" strokeDasharray="4 3" />
                {/* Executive Direct High-Intent Channel Line */}
                <line x1="45" y1="140" x2="240" y2="140" stroke="var(--brand-green-500, #49A429)" strokeWidth="2.5" />
                <path d="M 45 220 C 120 220, 140 140, 240 140" stroke="url(#connPathGrad2)" strokeWidth="2" strokeDasharray="4 3" />
                
                {/* Outbound Disciplinary Distribution from Hub to Delivery Leads */}
                <path d="M 240 140 C 280 140, 300 70, 340 70" stroke="var(--brand-green-500, #49A429)" strokeWidth="1.8" />
                <path d="M 240 140 L 340 140" stroke="var(--brand-green-500, #49A429)" strokeWidth="1.8" />
                <path d="M 240 140 C 280 140, 300 210, 340 210" stroke="var(--brand-green-500, #49A429)" strokeWidth="1.8" />

                {/* Left Origin Nodes (Visitor Touchpoints) */}
                {/* Node 1: Project Inquiry */}
                <g>
                  <circle cx="45" cy="60" r="14" fill="#ffffff" stroke="var(--brand-navy-950, #000c22)" strokeWidth="1.5" />
                  <circle cx="45" cy="60" r="5" fill="var(--brand-navy-950, #000c22)" />
                  <text x="68" y="55" fontSize="10" fontWeight="700" fill="var(--brand-navy-950, #000c22)">Project Inquiry</text>
                </g>

                {/* Node 2: Executive Consultation (Direct Connection to Center Hub) */}
                <g>
                  <circle cx="45" cy="140" r="14" fill="#ffffff" stroke="var(--brand-green-500, #49A429)" strokeWidth="2" />
                  <circle cx="45" cy="140" r="5" fill="var(--brand-green-500, #49A429)" />
                  <text x="68" y="132" fontSize="10" fontWeight="800" fill="var(--brand-green-600, #2e7d32)">Executive Consult</text>
                </g>

                {/* Node 3: Partnership */}
                <g>
                  <circle cx="45" cy="220" r="14" fill="#ffffff" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.5" />
                  <circle cx="45" cy="220" r="5" fill="var(--brand-blue-600, #004593)" />
                  <text x="68" y="235" fontSize="10" fontWeight="700" fill="var(--brand-navy-950, #000c22)">Alliances</text>
                </g>

                {/* Center Hub: Convergence & Assessment */}
                <g>
                  <circle cx="240" cy="140" r="28" fill="var(--brand-navy-950, #000c22)" stroke="var(--brand-green-500, #49A429)" strokeWidth="2.5" />
                  <circle cx="240" cy="140" r="36" stroke="var(--brand-green-500, #49A429)" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
                  <circle cx="240" cy="140" r="7" fill="var(--brand-green-500, #49A429)" />
                  <text x="240" y="185" textAnchor="middle" fontSize="9" fontWeight="800" fill="var(--brand-navy-950, #000c22)">HEXALEARN INTAKE</text>
                </g>

                {/* Right Target Nodes (Direct Practice Leadership) */}
                <g>
                  <circle cx="340" cy="70" r="9" fill="#ffffff" stroke="var(--brand-green-500, #49A429)" strokeWidth="2" />
                  <circle cx="340" cy="70" r="3.5" fill="var(--brand-green-500, #49A429)" />
                  <text x="356" y="74" fontSize="9.5" fontWeight="700" fill="var(--brand-navy-950, #000c22)">LXD & eLearning</text>
                </g>

                <g>
                  <circle cx="340" cy="140" r="9" fill="#ffffff" stroke="var(--brand-green-500, #49A429)" strokeWidth="2" />
                  <circle cx="340" cy="140" r="3.5" fill="var(--brand-green-500, #49A429)" />
                  <text x="356" y="144" fontSize="9.5" fontWeight="700" fill="var(--brand-navy-950, #000c22)">Software & Cloud</text>
                </g>

                <g>
                  <circle cx="340" cy="210" r="9" fill="#ffffff" stroke="var(--brand-green-500, #49A429)" strokeWidth="2" />
                  <circle cx="340" cy="210" r="3.5" fill="var(--brand-green-500, #49A429)" />
                  <text x="356" y="214" fontSize="9.5" fontWeight="700" fill="var(--brand-navy-950, #000c22)">Studio, QA & Mktg</text>
                </g>
              </svg>

              <div style={{ marginTop: '0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.72rem', color: 'var(--text-muted, #64748b)', borderTop: '1px solid rgba(0, 18, 56, 0.05)', paddingTop: '0.6rem' }}>
                <span>Inquiry Ingestion</span>
                <span>Direct Practice Routing</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          02. HOW CAN WE HELP? (PATHWAYS & DIFFERENTIATED CHANNELS)
          ========================================================================= */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', padding: '4.5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '680px', marginBottom: '2.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-green-500, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
              ENGAGEMENT CHANNELS
            </div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 2.7vw, 2.3rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.5rem 0', letterSpacing: '-0.02em' }}>
              How Can We Help Your Organization?
            </h2>
            <p style={{ fontSize: '0.98rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: 0 }}>
              Select an inquiry channel below to configure the conversation focus, or scroll directly to the enterprise form.
            </p>
          </div>

          {/* 4 Inquiry Pathway Cards with Visual Differentiation */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            {INQUIRY_PATHWAYS.map((p) => {
              const isSelected = selectedPathway === p.id;
              return (
                <div
                  key={p.id}
                  onClick={() => handleSelectPathway(p.id, p.formKey, p.topicLabel)}
                  className="contact-pathway-card"
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    padding: '1.65rem 1.5rem',
                    border: isSelected ? '2px solid var(--brand-green-500, #49A429)' : '1px solid var(--border-light, #e2e8f0)',
                    borderTop: isSelected ? '4px solid var(--brand-green-500, #49A429)' : `3px solid ${p.accentColor}`,
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    boxShadow: isSelected ? '0 10px 28px rgba(73, 164, 41, 0.14)' : '0 4px 14px rgba(0, 18, 56, 0.02)',
                    transition: 'all 0.18s ease',
                    position: 'relative'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                      <div style={{ 
                        width: '42px', 
                        height: '42px', 
                        borderRadius: '8px', 
                        backgroundColor: isSelected ? 'rgba(73, 164, 41, 0.12)' : 'var(--bg-secondary, #f8fafc)', 
                        border: '1px solid var(--border-light, #e2e8f0)',
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center' 
                      }}>
                        {p.icon}
                      </div>
                      <span style={{ 
                        fontSize: '0.7rem', 
                        fontWeight: 700, 
                        color: isSelected ? 'var(--brand-green-600, #2e7d32)' : 'var(--text-muted, #64748b)', 
                        padding: '0.2rem 0.55rem', 
                        backgroundColor: isSelected ? 'rgba(73, 164, 41, 0.1)' : 'var(--bg-secondary, #f8fafc)', 
                        borderRadius: '4px',
                        border: isSelected ? '1px solid rgba(73, 164, 41, 0.3)' : '1px solid transparent'
                      }}>
                        {p.badge}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.15rem', color: isSelected ? 'var(--brand-green-600, #2e7d32)' : 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.4rem 0' }}>
                      {p.title}
                    </h3>

                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                      {p.description}
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', fontWeight: 700, color: isSelected ? 'var(--brand-green-500, #49A429)' : 'var(--text-muted, #64748b)', paddingTop: '0.75rem', borderTop: '1px solid var(--border-light, #f1f5f9)' }}>
                    <span>{isSelected ? 'Selected Active Focus' : 'Select Focus Area'}</span>
                    <ArrowRight size={13} color={isSelected ? 'var(--brand-green-500, #49A429)' : 'var(--text-muted, #64748b)'} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          03. BUSINESS ENQUIRY / CONSULTATION FORM CENTERPIECE
          ========================================================================= */}
      <section ref={formSectionRef} id="enquiry-form-section" className="section" style={{ backgroundColor: '#ffffff', padding: 'clamp(4rem, 6vw, 5.5rem) 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          
          {/* Section Header with Clear Visual Hierarchy */}
          <div style={{ maxWidth: '760px', marginBottom: 'clamp(2rem, 3.5vw, 3rem)' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'var(--brand-green-500, #49A429)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>
              <FileCheck2 size={14} />
              <span>START A CONVERSATION</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.2vw, 2.65rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.65rem 0', letterSpacing: '-0.025em', lineHeight: 1.2 }}>
              Tell Us What You're Building
            </h2>
            <p style={{ fontSize: 'clamp(0.95rem, 1.15vw, 1.05rem)', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: '0 0 0.85rem 0' }}>
              Share a little about your requirement and we'll connect you with the right HexaLearn team.
            </p>
            {activeTopic && (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--brand-green-600, #2e7d32)', backgroundColor: 'rgba(73, 164, 41, 0.08)', padding: '0.2rem 0.6rem', borderRadius: '4px', border: '1px solid rgba(73, 164, 41, 0.2)' }}>
                <span>Focus:</span>
                <span>{activeTopic}</span>
              </div>
            )}
          </div>

          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: '1.35fr 0.85fr', 
              gap: 'clamp(2rem, 4vw, 3.5rem)', 
              alignItems: 'flex-start' 
            }}
            className="contact-main-grid"
          >
            
            {/* Left: Enterprise Conversion Form Wrapper */}
            <div>
              <div 
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  border: '1px solid var(--border-light, #cbd5e1)',
                  padding: 'clamp(1.5rem, 3vw, 2.5rem)',
                  boxShadow: '0 8px 32px rgba(0, 18, 56, 0.04)'
                }}
              >
                <EnterpriseConversionForm
                  formKey={activeFormKey}
                  initialTopic={activeTopic}
                  sourceRoute="/contact"
                  sourceSection="Dedicated Contact Page"
                  onSuccess={() => {
                    // Handled inside EnterpriseConversionForm success screen
                  }}
                  isModal={false}
                />
              </div>
            </div>

            {/* Right: Compact Direct Contact Panel & Concise Trust Strip */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              {/* Card 1: Direct Human Connection */}
              <div 
                style={{
                  backgroundColor: 'var(--bg-secondary, #f8fafc)',
                  borderRadius: '14px',
                  border: '1px solid var(--border-light, #e2e8f0)',
                  padding: 'clamp(1.5rem, 2.5vw, 2rem)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.25rem',
                  boxShadow: '0 4px 18px rgba(0, 18, 56, 0.02)'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-green-500, #49A429)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.25rem' }}>
                    LET'S CONNECT
                  </div>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.35rem 0' }}>
                    Need to talk first?
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                    Prefer a direct conversation? Reach HexaLearn by phone or email.
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {/* Phone */}
                  <a 
                    href="tel:+916742596874" 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.85rem', 
                      padding: '0.85rem 1rem', 
                      backgroundColor: '#ffffff', 
                      borderRadius: '10px', 
                      border: '1px solid var(--border-light, #e2e8f0)',
                      textDecoration: 'none',
                      transition: 'all 0.18s ease'
                    }}
                    className="direct-channel-btn"
                  >
                    <div style={{ width: '38px', height: '38px', borderRadius: '8px', backgroundColor: 'rgba(73, 164, 41, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Phone size={18} color="var(--brand-green-500, #49A429)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted, #64748b)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        Call HexaLearn
                      </div>
                      <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)' }}>
                        +91-674-2596874
                      </div>
                    </div>
                  </a>

                  {/* Email */}
                  <a 
                    href="mailto:contact-us@hexalearn.com" 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.85rem', 
                      padding: '0.85rem 1rem', 
                      backgroundColor: '#ffffff', 
                      borderRadius: '10px', 
                      border: '1px solid var(--border-light, #e2e8f0)',
                      textDecoration: 'none',
                      transition: 'all 0.18s ease'
                    }}
                    className="direct-channel-btn"
                  >
                    <div style={{ width: '38px', height: '38px', borderRadius: '8px', backgroundColor: 'rgba(73, 164, 41, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Mail size={18} color="var(--brand-green-500, #49A429)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted, #64748b)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        Email Inquiries
                      </div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)' }}>
                        contact-us@hexalearn.com
                      </div>
                    </div>
                  </a>
                </div>

                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted, #64748b)', lineHeight: 1.45, borderTop: '1px solid var(--border-light, #e2e8f0)', paddingTop: '0.75rem' }}>
                  Every enquiry is reviewed by the appropriate HexaLearn team.
                </div>
              </div>

              {/* Card 2: Compact Trust & Governance Strip */}
              <div 
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '14px',
                  border: '1px solid var(--border-light, #e2e8f0)',
                  padding: '1.35rem 1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem'
                }}
              >
                <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  ENTERPRISE STANDARDS
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <ShieldCheck size={16} color="var(--brand-green-500, #49A429)" style={{ flexShrink: 0 }} />
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #334155)' }}>
                      <strong style={{ color: 'var(--brand-navy-950, #000c22)' }}>ISO 9001:2015 & ISO 27001:2022</strong> Certified
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <CheckCircle2 size={16} color="var(--brand-green-500, #49A429)" style={{ flexShrink: 0 }} />
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #334155)' }}>
                      <strong style={{ color: 'var(--brand-navy-950, #000c22)' }}>Bilateral NDA</strong> upon requirement
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <Layers size={16} color="var(--brand-green-500, #49A429)" style={{ flexShrink: 0 }} />
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #334155)' }}>
                      <strong style={{ color: 'var(--brand-navy-950, #000c22)' }}>Direct Practice Access</strong> with solution leads
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          04. WHAT HAPPENS NEXT? (IMMERSIVE DEEP NAVY PROCESS NETWORK SECTION)
          ========================================================================= */}
      <section 
        className="section section-dark" 
        style={{ 
          backgroundColor: 'var(--brand-navy-950, #000c22)', 
          color: '#ffffff', 
          padding: 'clamp(4.5rem, 6vw, 6rem) 0', 
          position: 'relative', 
          overflow: 'hidden',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}
      >
        {/* Subtle Ambient Glow */}
        <div 
          style={{
            position: 'absolute',
            top: '-20%',
            right: '10%',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(73, 164, 41, 0.15) 0%, transparent 70%)',
            filter: 'blur(80px)',
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          
          {/* Header */}
          <div style={{ maxWidth: '720px', marginBottom: '3.5rem' }}>
            <div className="badge-pill dark" style={{ marginBottom: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <Sparkles size={14} color="var(--brand-cyan-300, #00d2d4)" />
              <span>COLLABORATION ROADMAP</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', color: '#ffffff', fontWeight: 800, margin: '0 0 0.85rem 0', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              What Happens After Reaching Out
            </h2>
            <p style={{ fontSize: '1.02rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.6, margin: 0 }}>
              A transparent, predictable four-stage progression from your initial requirement sharing to focused scoping, technical discussion, and collaborative execution.
            </p>
          </div>

          {/* Desktop Responsive Connected Process Grid */}
          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(4, 1fr)', 
              gap: '1.5rem',
              position: 'relative'
            }}
            className="contact-process-grid"
          >
            {PROCESS_STEPS.map((step, idx) => (
              <div
                key={step.step}
                className="contact-process-card"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  borderRadius: '14px',
                  padding: '2rem 1.6rem',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.25rem',
                  transition: 'all 0.25s ease'
                }}
              >
                {/* Step Connector Indicator (Desktop Only) */}
                {idx < 3 && (
                  <div 
                    className="contact-step-connector"
                    style={{
                      position: 'absolute',
                      right: '-12px',
                      top: '2.5rem',
                      width: '24px',
                      height: '2px',
                      backgroundColor: 'var(--brand-green-500, #49A429)',
                      zIndex: 2,
                      opacity: 0.6
                    }}
                    aria-hidden="true"
                  />
                )}

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <span style={{ 
                      fontSize: '0.75rem', 
                      fontWeight: 800, 
                      color: 'var(--brand-green-400, #10b981)', 
                      fontFamily: 'monospace',
                      backgroundColor: 'rgba(73, 164, 41, 0.15)',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px',
                      border: '1px solid rgba(73, 164, 41, 0.3)'
                    }}>
                      STAGE {step.step}
                    </span>
                    <span style={{ fontSize: '0.68rem', fontWeight: 800, color: 'var(--text-inverse-muted, #94a3b8)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                      {step.phase}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', color: '#ffffff', fontWeight: 800, margin: '0 0 0.6rem 0', lineHeight: 1.3 }}>
                    {step.title}
                  </h3>

                  <p style={{ fontSize: '0.88rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.6, margin: 0 }}>
                    {step.description}
                  </p>
                </div>

                <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '0.85rem' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--brand-green-400, #10b981)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.2rem' }}>
                    KEY OUTCOME
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#e2e8f0', lineHeight: 1.4 }}>
                    {step.deliverable}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Process System Note */}
          <div style={{ marginTop: '2.5rem', padding: '1.25rem 1.5rem', backgroundColor: 'rgba(255, 255, 255, 0.02)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.06)', display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <CheckCircle2 size={16} color="var(--brand-green-400, #10b981)" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '0.85rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.5 }}>
              HexaLearn operates with dedicated cross-functional practice teams to evaluate project complexity, schedule commitments, and architectural compatibility without high-pressure sales handoffs.
            </span>
          </div>

        </div>
      </section>

      {/* =========================================================================
          05. GLOBAL DELIVERY CENTERS & DIRECT ACCESS
          ========================================================================= */}
      <section className="section" style={{ backgroundColor: '#ffffff', padding: '5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '680px', marginBottom: '3rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-green-500, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
              DELIVERY HUBS & GLOBAL FOOTPRINT
            </div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 2.7vw, 2.3rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.5rem 0', letterSpacing: '-0.02em' }}>
              Where We Build & Deliver
            </h2>
            <p style={{ fontSize: '0.98rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: 0 }}>
              Primary engineering, instructional design, and quality delivery facilities located in India, serving enterprise client relationships worldwide.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            
            {/* Center 1: Bhubaneswar */}
            <div 
              style={{
                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                borderRadius: '12px',
                padding: '2rem',
                border: '1px solid var(--border-light, #e2e8f0)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-green-500, #49A429)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    HEADQUARTERS & ENGINEERING
                  </span>
                  <h3 style={{ fontSize: '1.35rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0.2rem 0 0 0' }}>
                    Bhubaneswar
                  </h3>
                </div>
                <div style={{ width: '38px', height: '38px', borderRadius: '8px', backgroundColor: '#ffffff', border: '1px solid var(--border-light, #e2e8f0)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Building2 size={18} color="var(--brand-navy-950, #000c22)" />
                </div>
              </div>

              <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5 }}>
                <strong>Region:</strong> Odisha, India<br />
                <strong>Focus:</strong> Primary Engineering Center, Learning Technology Development, 3D Multimedia & QA Hub
              </div>
            </div>

            {/* Center 2: Noida */}
            <div 
              style={{
                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                borderRadius: '12px',
                padding: '2rem',
                border: '1px solid var(--border-light, #e2e8f0)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-green-500, #49A429)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    DEVELOPMENT & CREATIVE STUDIO
                  </span>
                  <h3 style={{ fontSize: '1.35rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0.2rem 0 0 0' }}>
                    Noida (NCR)
                  </h3>
                </div>
                <div style={{ width: '38px', height: '38px', borderRadius: '8px', backgroundColor: '#ffffff', border: '1px solid var(--border-light, #e2e8f0)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Building2 size={18} color="var(--brand-navy-950, #000c22)" />
                </div>
              </div>

              <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5 }}>
                <strong>Region:</strong> Uttar Pradesh, India<br />
                <strong>Focus:</strong> Instructional Design Studio, Multimedia Production & Enterprise Solutions Delivery
              </div>
            </div>

            {/* Card 3: International Engagement Footprint */}
            <div 
              style={{
                backgroundColor: 'var(--brand-navy-950, #000c22)',
                borderRadius: '12px',
                padding: '2rem',
                color: '#ffffff',
                border: '1px solid rgba(73, 164, 41, 0.3)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem'
              }}
            >
              <div>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-green-400, #10b981)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  COORDINATED DELIVERY
                </span>
                <h3 style={{ fontSize: '1.35rem', color: '#ffffff', fontWeight: 800, margin: '0.2rem 0 0.5rem 0' }}>
                  Global Client Reach
                </h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.55, margin: 0 }}>
                  Serving enterprise client organizations across North America, Europe, the Middle East, and the Asia-Pacific region.
                </p>
              </div>

              <button
                onClick={() => onNavigate('/global-reach')}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: 'var(--brand-green-400, #10b981)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                <span>Learn about global delivery</span>
                <ArrowRight size={14} />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          06. CAREERS PATHWAY SEPARATION
          ========================================================================= */}
      <section style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', padding: '3.5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div 
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '12px',
              border: '1px solid var(--border-light, #e2e8f0)',
              padding: '2rem 2.5rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1.5rem'
            }}
            className="careers-pathway-banner"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', maxWidth: '680px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '10px', backgroundColor: 'rgba(73, 164, 41, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Users size={24} color="var(--brand-green-500, #49A429)" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.25rem 0' }}>
                  Looking for a career opportunity?
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', margin: 0, lineHeight: 1.5 }}>
                  If you're an instructional designer, engineer, 3D artist, marketer, or QA specialist interested in joining HexaLearn, explore open roles on our dedicated Careers & Culture page.
                </p>
              </div>
            </div>

            <button
              onClick={() => onNavigate('/company/careers')}
              className="btn btn-secondary"
              style={{ padding: '0.75rem 1.4rem', fontSize: '0.88rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.4rem', whiteSpace: 'nowrap' }}
            >
              <span>Explore Careers & Culture</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          07. FINAL CONCISE CONVERSION CTA
          ========================================================================= */}
      <section style={{ backgroundColor: '#ffffff', padding: '5rem 0' }}>
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-green-500, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem', display: 'inline-block' }}>
            READY TO ENGAGE
          </span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.85rem 0', letterSpacing: '-0.02em' }}>
            Have an Initiative in Mind?
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, maxWidth: '600px', margin: '0 auto 2rem auto' }}>
            Start with the context. Our practice leadership will review your requirements and coordinate the appropriate technical discussion.
          </p>

          <button 
            onClick={scrollToForm}
            className="btn btn-primary"
            style={{ padding: '0.9rem 2rem', fontSize: '0.95rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <span>Start a Conversation</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* Page-Scoped CSS for Responsive Flow */}
      <style>{`
        .contact-pathway-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 28px rgba(0, 18, 56, 0.08) !important;
        }

        .contact-process-card:hover {
          background-color: rgba(255, 255, 255, 0.07) !important;
          border-color: rgba(73, 164, 41, 0.4) !important;
          transform: translateY(-2px);
        }

        @media (max-width: 1100px) {
          .contact-process-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.75rem !important;
          }
          .contact-step-connector {
            display: none !important;
          }
        }

        @media (max-width: 992px) {
          .contact-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .contact-main-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }

        @media (max-width: 768px) {
          .contact-process-grid {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .careers-pathway-banner {
            flex-direction: column !important;
            align-items: flex-start !important;
            padding: 1.5rem !important;
          }
          .careers-pathway-banner button {
            width: 100% !important;
            justify-content: center !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-pathway-card,
          .contact-process-card {
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </div>
  );
};
