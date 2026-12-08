import { 
  Palette, 
  Film, 
  Layers, 
  Sparkles, 
  Play, 
  Eye, 
  Monitor, 
  ArrowRight, 
  CheckCircle2 
} from 'lucide-react';
import { useBusinessFact } from '../../../services/businessFacts';

interface MultimediaProductionProps {
  onOpenConsultation: (creativeArea: string) => void;
}

export const MultimediaProduction: React.FC<MultimediaProductionProps> = ({ onOpenConsultation }) => {
  const assetsFact = useBusinessFact('creative.assets_produced');

  const creativeShowcase = [
    {
      title: '2D Character & Vector Animation',
      category: '2D Motion & Storytelling',
      stat: `${assetsFact.display || '8,590'} Visuals Delivered`,
      desc: 'Character-driven narrative storytelling and motion graphics that demystify complex conceptual frameworks for learners and stakeholders.'
    },
    {
      title: '3D Product & Industrial Animation',
      category: 'Technical 3D Visualizer',
      stat: 'High-Precision Renders',
      desc: 'Accurate 3D mechanical, architectural, and industrial animations for technical product launches, plant safety, and simulation training.'
    },
    {
      title: 'Enterprise UI/UX Design',
      category: 'Design Systems & Wireframes',
      stat: 'Human-Centered Ergonomics',
      desc: 'Research-backed user interfaces, rapid prototyping, and cohesive design systems created for high-utility enterprise web apps and DMS platforms.'
    },
    {
      title: 'Explainer & Corporate Video Production',
      category: 'Video & Audio Engineering',
      stat: 'Full Post-Production',
      desc: 'Script-to-screen production including voiceover casting in 40+ languages, sound design, color grading, and broadcast-quality motion graphics.'
    }
  ];

  return (
    <section id="multimedia-showcase" className="section section-subtle" style={{ position: 'relative' }}>
      <div className="container-wide">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill">
            <Palette size={14} color="var(--dep-multimedia)" />
            <span>Creative & multimedia Studio</span>
          </div>
          <h2 className="section-title">
            Make complex ideas clear, engaging and memorable
          </h2>
          <p className="section-description">We bridge high-end aesthetic creativity with instructional and technical accuracy. From industrial 3D simulations to modern UI/UX design, our multimedia studio crafts assets that Captivate.</p>
        </div>

        {/* Portfolio Showcase Grid */}
        <div className="grid-2" style={{ gap: '1.35rem', marginBottom: '1.75rem' }}>
          {creativeShowcase.map((item, idx) => (
            <div
              key={idx}
              className="card"
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 'var(--radius-xl)',
                padding: '1.75rem',
                border: '1px solid var(--border-light)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: 'var(--shadow-md)'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                  <span style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'var(--dep-multimedia)',
                    padding: '0.2rem 0.6rem',
                    backgroundColor: 'rgba(139, 92, 246, 0.1)',
                    borderRadius: 'var(--radius-full)'
                  }}>
                    {item.category}
                  </span>
                  <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                    {item.stat}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.25rem', color: 'var(--brand-navy-950)', marginBottom: '0.45rem' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                  {item.desc}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', color: 'var(--brand-blue-600)', fontWeight: 600 }}>
                  <CheckCircle2 size={15} color="var(--brand-cyan-300)" />
                  <span>Production ready</span>
                </div>
                <button
                  onClick={() => onOpenConsultation(item.title)}
                  className="btn btn-secondary"
                  style={{ padding: '0.45rem 1.15rem', fontSize: '0.82rem' }}
                >
                  <span>Explore portfolio</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Multimedia Studio Capabilities Grid */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-lg)',
          padding: '1.35rem',
          border: '1px solid var(--border-light)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-around',
          gap: '1.25rem',
          textAlign: 'center'
        }}>
          {[
            { label: '2D & 3D Animation', stat: '8,590+ Assets' },
            { label: 'Interactive HTML5 Widgets', stat: '1,544+ Delivered' },
            { label: 'Global Translations & VO', stat: '9,923+ Completed' },
            { label: 'Enterprise UI/UX Design', stat: '100% Custom' }
          ].map((stat, i) => (
            <div key={i} style={{ minWidth: '160px' }}>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--brand-navy-950)', fontFamily: 'var(--font-heading)' }}>
                {stat.stat}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
