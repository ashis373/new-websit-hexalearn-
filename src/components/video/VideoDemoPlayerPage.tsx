import React, { useMemo, useEffect } from 'react';
import { 
  Play, 
  ArrowLeft, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  Award, 
  ExternalLink,
  ChevronRight,
  Maximize2,
  Film,
  Cpu,
  CheckCircle2,
  Share2
} from 'lucide-react';
import { QA_DEMOS_DATA } from '../../services/qa/data/qaDemos';
import { MULTIMEDIA_DEMOS_DATA } from '../../services/multimedia/data/multimediaDemos';
import { getAssetUrl, getAppUrl } from '../../services/urlHelper';

interface VideoDemoPlayerPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (topic: string) => void;
}

export const VideoDemoPlayerPage: React.FC<VideoDemoPlayerPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  // Parse Query Parameters from Window Location
  const { videoUrl, title, category, service, id } = useMemo(() => {
    if (typeof window === 'undefined') {
      return { videoUrl: '', title: '', category: '', service: '', id: '' };
    }
    const params = new URLSearchParams(window.location.search);
    return {
      videoUrl: params.get('video') || '',
      title: params.get('title') || '',
      category: params.get('category') || '',
      service: params.get('service') || '',
      id: params.get('id') || ''
    };
  }, []);

  // Look up Rich Demo Data from QA or Multimedia datasets if id or title matches
  const matchedDemo = useMemo(() => {
    if (service === 'qa' || (!service && videoUrl.includes('/qa/'))) {
      const found = QA_DEMOS_DATA.find(d => d.id === id || d.title.toLowerCase() === title.toLowerCase());
      if (found) return { ...found, serviceType: 'qa' as const };
    }
    if (service === 'multimedia' || (!service && videoUrl.includes('/multimedia/'))) {
      const found = MULTIMEDIA_DEMOS_DATA.find(d => d.id === id || d.title.toLowerCase() === title.toLowerCase());
      if (found) return { ...found, serviceType: 'multimedia' as const };
    }
    // Fallback search across both
    const qaMatch = QA_DEMOS_DATA.find(d => d.id === id || (videoUrl && d.videoUrl === videoUrl));
    if (qaMatch) return { ...qaMatch, serviceType: 'qa' as const };

    const mmMatch = MULTIMEDIA_DEMOS_DATA.find(d => d.id === id || (videoUrl && d.videoUrl === videoUrl));
    if (mmMatch) return { ...mmMatch, serviceType: 'multimedia' as const };

    return null;
  }, [id, title, videoUrl, service]);

  const activeVideoUrl = videoUrl || (matchedDemo ? matchedDemo.videoUrl : '');
  const activeTitle = title || (matchedDemo ? matchedDemo.title : 'HexaLearn Production Demo');
  const activeCategory = category || (matchedDemo ? matchedDemo.category : 'Interactive Demo Showcase');
  const isQa = service === 'qa' || (matchedDemo && matchedDemo.serviceType === 'qa') || activeVideoUrl.includes('/qa/');

  const serviceName = isQa ? 'QA & Quality Engineering' : 'Multimedia & Creative';
  const serviceDemosRoute = isQa ? '/qa/demos' : '/multimedia/demos';

  // Set document title
  useEffect(() => {
    if (activeTitle) {
      document.title = `${activeTitle} · HexaLearn Demo Player`;
    }
    return () => {
      document.title = 'HexaLearn - Software Engineering, eLearning, Multimedia & QA Solutions';
    };
  }, [activeTitle]);

  return (
    <div
      style={{
        backgroundColor: '#030a1a',
        color: '#ffffff',
        minHeight: '100vh',
        fontFamily: "var(--font-sans, 'Inter', sans-serif)",
        paddingTop: 'calc(var(--header-height, 4.5rem) + 1.5rem)',
        paddingBottom: '4rem',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background Ambient Radial Glows */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '900px',
          height: '600px',
          borderRadius: '50%',
          background: isQa 
            ? 'radial-gradient(ellipse at 50% 30%, rgba(0, 210, 212, 0.15) 0%, rgba(103, 200, 74, 0.08) 50%, transparent 75%)'
            : 'radial-gradient(ellipse at 50% 30%, rgba(139, 92, 246, 0.18) 0%, rgba(0, 210, 212, 0.08) 50%, transparent 75%)',
          filter: 'blur(70px)',
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      />

      {/* Grid Pattern Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          opacity: 0.6,
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      />

      {/* Main Player Container: STRICT MAX-WIDTH 1024PX WITH FULL RESPONSIVENESS */}
      <div
        style={{
          maxWidth: '1024px',
          width: '100%',
          margin: '1rem auto',
          padding: '1rem',
          position: 'relative',
          zIndex: 1,
          boxSizing: 'border-box'

        }}
      >
        {/* Navigation & Breadcrumb Header Bar */}
        

        {/* Video Player Theater Card: Responsive Max-Width 1024 */}
        <div
          style={{
            backgroundColor: '#010816',
            borderRadius: '20px',
            border: '1.5px solid rgba(0, 210, 212, 0.3)',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 0 50px rgba(0, 210, 212, 0.12)',
            overflow: 'hidden',
            marginBottom: '1.75rem'
      
          }}
        >
          {/* Top Theater Header Strip */}
          <div
            style={{
              padding: '0.75rem 1.25rem',
              backgroundColor: '#060f22',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.76rem',
              color: 'rgba(255, 255, 255, 0.7)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
              <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#f59e0b' }} />
              <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#10b981' }} />
              <span style={{ marginLeft: '0.5rem', fontFamily: 'monospace', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)' }}>
                HexaLearn Demo Player :: {activeTitle}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              {/* <a
                href={activeVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: 'rgba(255, 255, 255, 0.65)',
                  fontSize: '0.74rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  textDecoration: 'none'
                }}
                title="Open raw MP4 file"
              >
                <span>Direct link</span>
                <ExternalLink size={12} />
              </a> */}
            </div>
          </div>

          {/* HTML5 Native Video Player */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              backgroundColor: '#000000',
              aspectRatio: '16 / 9',
              maxHeight: '580px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {activeVideoUrl ? (
              <video
                src={activeVideoUrl}
                controls
                autoPlay
                playsInline
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'block',
                  maxHeight: '580px',
                  outline: 'none'
                }}
              >
                <track kind="captions" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <div style={{ padding: '3rem', textAlign: 'center', color: 'rgba(255, 255, 255, 0.6)' }}>
                <p>No video source specified.</p>
              </div>
            )}
          </div>
        </div>

        {/* Demo Details & Action Console Card (Max 1024px) */}
     

          

              <button
                onClick={() => {
                  if (onNavigate) {
                    onNavigate(serviceDemosRoute);
                  } else {
                    window.location.href = getAppUrl(serviceDemosRoute);
                  }
                }}
                style={{
                  fontSize: '15.2px',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-full, 9999px)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 1.35rem',
                  backgroundColor: 'transparent',
                  color: '#ffffff',
                  border: '1.5px solid rgba(255, 255, 255, 0.25)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#00d2d4';
                  e.currentTarget.style.color = '#00d2d4';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                  e.currentTarget.style.color = '#ffffff';
                }}
              >
                <span>Back to {isQa ? 'QA' : 'Multimedia'} demos</span>
              </button>
            </div>
          </div>
        
      
   
  );
};

export default VideoDemoPlayerPage;
