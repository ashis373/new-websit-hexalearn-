import React from 'react';
import { Globe, Search, Share2 } from 'lucide-react';

interface SEOPreviewCardProps {
  title: string;
  description: string;
  url: string;
  ogImage?: string;
}

export const SEOPreviewCard: React.FC<SEOPreviewCardProps> = ({
  title,
  description,
  url,
  ogImage
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* 01. Google Search SERP Preview */}
      <div style={{
        backgroundColor: 'var(--admin-surface)',
        borderRadius: '8px',
        padding: '1.5rem',
        border: '1px solid var(--admin-border)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: 'var(--admin-text-muted)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>
          <Search size={14} color="var(--admin-brand-cyan)" />
          <span>Google SERP preview (Desktop)</span>
        </div>

        <div style={{ maxWidth: '600px', fontFamily: 'Arial, sans-serif' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--admin-text-dim)', marginBottom: '0.2rem' }}>
            https://hexalearn.com{url}
          </div>
          <div style={{ fontSize: '1.15rem', color: '#1a0dab', fontWeight: 500, textDecoration: 'none', cursor: 'pointer', marginBottom: '0.35rem', lineHeight: 1.3 }}>
            {title || 'Enterprise Page Title | HexaLearn'}
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--admin-text-secondary)', lineHeight: 1.4 }}>
            {description || 'Comprehensive enterprise solutions, learning technology architectures, and digital transformation capabilities delivered globally.'}
          </div>
        </div>
      </div>

      {/* 02. Social OpenGraph Sharing Preview */}
      <div style={{
        backgroundColor: 'var(--admin-surface)',
        borderRadius: '8px',
        padding: '1.5rem',
        border: '1px solid var(--admin-border)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: 'var(--admin-text-muted)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>
          <Share2 size={14} color="var(--admin-brand-green)" />
          <span>Opengraph social share card preview</span>
        </div>

        <div style={{
          maxWidth: '520px',
          borderRadius: '8px',
          border: '1px solid var(--admin-border-subtle)',
          overflow: 'hidden',
          backgroundColor: 'var(--admin-surface-nested)'
        }}>
          <div style={{ height: '160px', backgroundColor: 'var(--admin-surface-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--admin-text-dim)', fontSize: '0.85rem' }}>
            {ogImage ? <img src={ogImage} alt="OG preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : 'HexaLearn Master OG Brand Asset'}
          </div>
          <div style={{ padding: '1rem' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-dim)', textTransform: 'uppercase' }}>hexalearn.com</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--admin-text-primary)', margin: '0.2rem 0' }}>{title}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)', lineClamp: 2 }}>{description}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
