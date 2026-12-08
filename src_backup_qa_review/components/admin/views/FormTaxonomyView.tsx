import React from 'react';
import { FormKey, FORM_REGISTRY } from '../../../data/formTypes';
import { Layers, ShieldCheck, CheckCircle2, ArrowUpRight } from 'lucide-react';

export const FormTaxonomyView: React.FC = () => {
  const formList = Object.values(FORM_REGISTRY);

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--admin-brand-cyan)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
          <span>Conversion Architecture & Pipeline</span>
        </div>
        <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>
          Governed Enterprise Form Taxonomy
        </h1>
        <p style={{ fontSize: '0.9rem', color: 'var(--admin-text-muted)', margin: '0.25rem 0 0 0' }}>
          Configured conversion entry points across the HexaLearn experience, lead classification mappings, and smart context attribution bindings.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        {formList.map((form) => (
          <div
            key={form.key}
            style={{
              backgroundColor: 'var(--admin-surface)',
              border: '1px solid var(--admin-border)',
              borderRadius: '8px',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'rgba(0, 69, 147, 0.15)', color: 'var(--admin-brand-cyan)', textTransform: 'uppercase' }}>
                  {form.category}
                </span>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--admin-status-success-text)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                  <CheckCircle2 size={12} /> Active Governed Form
                </span>
              </div>

              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--admin-text-primary)', margin: '0 0 0.35rem 0' }}>
                {form.name}
              </h3>

              <p style={{ fontSize: '0.82rem', color: 'var(--admin-text-muted)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                {form.purpose}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.78rem', marginBottom: '1.25rem' }}>
                <div>
                  <strong style={{ color: 'var(--admin-text-primary)' }}>Target Persona:</strong>{' '}
                  <span style={{ color: 'var(--admin-text-muted)' }}>{form.targetPersona}</span>
                </div>
                <div>
                  <strong style={{ color: 'var(--admin-text-primary)' }}>Classification:</strong>{' '}
                  <code style={{ backgroundColor: 'var(--admin-surface-subtle)', padding: '0.15rem 0.4rem', borderRadius: '4px', color: 'var(--admin-brand-gold)' }}>{form.leadClassification}</code>
                </div>
                <div>
                  <strong style={{ color: 'var(--admin-text-primary)' }}>Default Action CTA:</strong>{' '}
                  <span style={{ color: 'var(--admin-brand-cyan)' }}>"{form.defaultCta}"</span>
                </div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--admin-border-subtle)', paddingTop: '0.85rem', fontSize: '0.75rem', color: 'var(--admin-text-dim)' }}>
              Fields ({form.fields.length}): {form.fields.map(f => f.label).join(', ')}
            </div>
          </div>
        ))}
      </div>

      {/* Production Reality Notice */}
      <div style={{ padding: '1.25rem', backgroundColor: 'var(--admin-surface-subtle)', borderRadius: '8px', border: '1px solid var(--admin-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <ShieldCheck size={20} color="var(--admin-brand-green)" />
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--admin-text-primary)' }}>
              System Reality Status: <span style={{ color: 'var(--admin-status-success-text)' }}>LIVE_DATABASE (Migration 006 Bound)</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>
              Submissions automatically link session telemetry, lead qualification scoring (0-100), and auto-route to the Admin Lead Registry.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
