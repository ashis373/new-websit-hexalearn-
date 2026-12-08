import React, { useState } from 'react';
import { FileEdit, Globe, Eye, CheckCircle2, AlertTriangle, GitCompare, Lock, ArrowRight, Save, Send } from 'lucide-react';
import { SEOPreviewCard } from '../ui/SEOPreviewCard';

interface GovernedContentEditorViewProps {
  onNavigatePublic: (route: string) => void;
  userRole: string;
}

export const GovernedContentEditorView: React.FC<GovernedContentEditorViewProps> = ({
  onNavigatePublic,
  userRole
}) => {
  const [selectedRoute, setSelectedRoute] = useState('/industries/healthcare-life-sciences');
  const [headline, setHeadline] = useState('Healthcare & Life Sciences Digital Learning Architecture');
  const [overview, setOverview] = useState('Accelerate clinical compliance, diagnostic onboarding, and WCAG 2.1 AA accessible healthcare digital learning architectures across enterprise life sciences ecosystems.');
  const [metaTitle, setMetaTitle] = useState('Healthcare & Life Sciences Learning Technology | HexaLearn');
  const [metaDescription, setMetaDescription] = useState('Accelerate medical compliance, clinical onboarding, and WCAG 2.1 AA accessible healthcare digital learning architectures.');
  const [activeTab, setActiveTab] = useState<'content' | 'seo' | 'preview'>('content');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSaveDraft = () => {
    setStatusMessage('Draft snapshot v5 saved to MySQL. PENDING review submission.');
    setTimeout(() => setStatusMessage(null), 3500);
  };

  const handleSubmitReview = () => {
    setStatusMessage('Draft v5 submitted to Executive Approval Queue. Audit event logged.');
    setTimeout(() => setStatusMessage(null), 3500);
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>
            Governed Content & SEO Editor
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)', margin: '0.2rem 0 0 0' }}>
            Authoritative narrative and metadata management. Layout and canvas visualizers remain <strong style={{ color: 'var(--admin-brand-gold)' }}>DEVELOPER_CONTROLLED (FROZEN)</strong>.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button
            onClick={handleSaveDraft}
            style={{ padding: '0.5rem 1rem', borderRadius: '6px', backgroundColor: 'var(--admin-surface-subtle)', border: '1px solid var(--admin-border)', color: 'var(--admin-text-primary)', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <Save size={14} />
            <span>Save Draft</span>
          </button>

          <button
            onClick={handleSubmitReview}
            style={{ padding: '0.5rem 1rem', borderRadius: '6px', backgroundColor: 'var(--admin-brand-blue)', border: 'none', color: '#ffffff', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <Send size={14} />
            <span>Submit for Review</span>
          </button>
        </div>
      </div>

      {statusMessage && (
        <div style={{ padding: '0.75rem 1.25rem', borderRadius: '6px', backgroundColor: 'var(--admin-status-success-bg)', color: 'var(--admin-status-success-text)', fontSize: '0.85rem', fontWeight: 700, marginBottom: '1.5rem', border: '1px solid var(--admin-border)' }}>
          ✓ {statusMessage}
        </div>
      )}

      {/* Route Selector & Mode Tabs */}
      <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', padding: '1.25rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--admin-text-muted)', textTransform: 'uppercase' }}>Governed Route:</span>
          <select
            value={selectedRoute}
            onChange={(e) => setSelectedRoute(e.target.value)}
            style={{
              padding: '0.4rem 0.75rem',
              borderRadius: '6px',
              backgroundColor: 'var(--admin-input-bg)',
              border: '1px solid var(--admin-input-border)',
              color: 'var(--admin-input-text)',
              fontSize: '0.85rem',
              fontWeight: 700
            }}
          >
            <option value="/industries/healthcare-life-sciences">Healthcare & Life Sciences (/industries/healthcare-life-sciences)</option>
            <option value="/services/elearning/accessibility">WCAG Accessibility Compliance (/services/elearning/accessibility)</option>
            <option value="/case-studies/global-biopharma-compliance">Global BioPharma Case Study (/case-studies/global-biopharma-compliance)</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={() => setActiveTab('content')} style={{ padding: '0.4rem 0.85rem', borderRadius: '4px', backgroundColor: activeTab === 'content' ? 'var(--admin-brand-blue)' : 'var(--admin-surface-subtle)', border: '1px solid var(--admin-border)', color: activeTab === 'content' ? '#ffffff' : 'var(--admin-text-muted)', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}>Content Narrative</button>
          <button onClick={() => setActiveTab('seo')} style={{ padding: '0.4rem 0.85rem', borderRadius: '4px', backgroundColor: activeTab === 'seo' ? 'var(--admin-brand-blue)' : 'var(--admin-surface-subtle)', border: '1px solid var(--admin-border)', color: activeTab === 'seo' ? '#ffffff' : 'var(--admin-text-muted)', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}>SEO & Social Meta</button>
          <button onClick={() => setActiveTab('preview')} style={{ padding: '0.4rem 0.85rem', borderRadius: '4px', backgroundColor: activeTab === 'preview' ? 'var(--admin-brand-blue)' : 'var(--admin-surface-subtle)', border: '1px solid var(--admin-border)', color: activeTab === 'preview' ? '#ffffff' : 'var(--admin-text-muted)', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}>SERP & Live Preview</button>
        </div>
      </div>

      {/* TAB 01: CONTENT NARRATIVE */}
      {activeTab === 'content' && (
        <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', padding: '2rem' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--admin-text-primary)', marginBottom: '0.35rem' }}>
              Headline / Hero Narrative (EDITABLE_CONTENT)
            </label>
            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              style={{ width: '100%', padding: '0.65rem 1rem', borderRadius: '6px', backgroundColor: 'var(--admin-input-bg)', border: '1px solid var(--admin-input-border)', color: 'var(--admin-input-text)', fontSize: '0.9rem' }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--admin-text-primary)', marginBottom: '0.35rem' }}>
              Strategic Sector Overview (EDITABLE_CONTENT)
            </label>
            <textarea
              rows={4}
              value={overview}
              onChange={(e) => setOverview(e.target.value)}
              style={{ width: '100%', padding: '0.65rem 1rem', borderRadius: '6px', backgroundColor: 'var(--admin-input-bg)', border: '1px solid var(--admin-input-border)', color: 'var(--admin-input-text)', fontSize: '0.85rem', lineHeight: 1.5 }}
            />
          </div>

          {/* Developer Controlled Notice */}
          <div style={{ padding: '1rem 1.25rem', borderRadius: '6px', backgroundColor: 'var(--admin-surface-nested)', border: '1px solid var(--admin-border-subtle)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Lock size={16} color="var(--admin-brand-gold)" />
            <div style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)' }}>
              <strong style={{ color: 'var(--admin-brand-gold)' }}>DEVELOPER_CONTROLLED:</strong> Hero Visualizer, Sine-Wave Shader, Canvas Grid, and CSS breakpoints are locked under the Design Freeze.
            </div>
          </div>
        </div>
      )}

      {/* TAB 02: SEO & SOCIAL METADATA */}
      {activeTab === 'seo' && (
        <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', padding: '2rem' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--admin-text-primary)' }}>SEO Title</label>
              <span style={{ fontSize: '0.75rem', color: metaTitle.length <= 60 ? 'var(--admin-brand-green)' : 'var(--admin-status-warning-text)' }}>{metaTitle.length} / 60 characters</span>
            </div>
            <input
              type="text"
              value={metaTitle}
              onChange={(e) => setMetaTitle(e.target.value)}
              style={{ width: '100%', padding: '0.65rem 1rem', borderRadius: '6px', backgroundColor: 'var(--admin-input-bg)', border: '1px solid var(--admin-input-border)', color: 'var(--admin-input-text)', fontSize: '0.9rem' }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--admin-text-primary)' }}>Meta Description</label>
              <span style={{ fontSize: '0.75rem', color: metaDescription.length <= 160 ? 'var(--admin-brand-green)' : 'var(--admin-status-warning-text)' }}>{metaDescription.length} / 160 characters</span>
            </div>
            <textarea
              rows={3}
              value={metaDescription}
              onChange={(e) => setMetaDescription(e.target.value)}
              style={{ width: '100%', padding: '0.65rem 1rem', borderRadius: '6px', backgroundColor: 'var(--admin-input-bg)', border: '1px solid var(--admin-input-border)', color: 'var(--admin-input-text)', fontSize: '0.85rem' }}
            />
          </div>
        </div>
      )}

      {/* TAB 03: SERP & LIVE PREVIEWS */}
      {activeTab === 'preview' && (
        <div>
          <SEOPreviewCard
            title={metaTitle}
            description={metaDescription}
            url={selectedRoute}
          />
        </div>
      )}
    </div>
  );
};
