import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children
}) => {
  const modalRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      triggerRef.current = document.activeElement as HTMLElement;
      document.body.style.overflow = 'hidden';

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          onClose();
        }
      };
      window.addEventListener('keydown', handleKeyDown);

      // Focus first focusable element inside modal
      setTimeout(() => {
        if (modalRef.current) {
          const focusable = modalRef.current.querySelector<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          );
          if (focusable) focusable.focus();
        }
      }, 50);

      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'unset';
        if (triggerRef.current && typeof triggerRef.current.focus === 'function') {
          triggerRef.current.focus();
        }
      };
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="app-modal-backdrop"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
        backgroundColor: 'rgba(0, 12, 34, 0.75)',
        backdropFilter: 'blur(8px)',
        overflowY: 'auto',
        boxSizing: 'border-box'
      }}
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="app-modal-window"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '1040px',
          maxHeight: '94vh',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-xl, 16px)',
          boxShadow: '0 25px 60px -12px rgba(0, 12, 34, 0.45)',
          animation: 'fadeInUp 0.25s ease-out',
          overflow: 'hidden',
          boxSizing: 'border-box'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Top Bar only when title is provided */}
        {title ? (
          <div
            className="app-modal-header-bar"
            style={{
              position: 'sticky',
              top: 0,
              zIndex: 40,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.85rem 1.25rem',
              backgroundColor: '#ffffff',
              borderBottom: '1px solid #f1f5f9',
              boxSizing: 'border-box'
            }}
          >
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: 0, color: 'var(--brand-navy-950, #000c22)' }}>
              {title}
            </h3>
            <button
              onClick={onClose}
              aria-label="Close dialog"
              className="app-modal-close-btn"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: '#f1f5f9',
                border: '1px solid #e2e8f0',
                color: '#475569',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                flexShrink: 0
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#fee2e2';
                e.currentTarget.style.color = '#dc2626';
                e.currentTarget.style.borderColor = '#fca5a5';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f1f5f9';
                e.currentTarget.style.color = '#475569';
                e.currentTarget.style.borderColor = '#e2e8f0';
              }}
            >
              <X size={20} strokeWidth={2.2} />
            </button>
          </div>
        ) : (
          /* Floating close button in top right when form provides its own header */
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="app-modal-close-btn app-modal-close-btn-float"
            style={{
              position: 'absolute',
              top: '1.25rem',
              right: '1.25rem',
              zIndex: 50,
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              color: '#475569',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
              flexShrink: 0
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#fee2e2';
              e.currentTarget.style.color = '#dc2626';
              e.currentTarget.style.borderColor = '#fca5a5';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#ffffff';
              e.currentTarget.style.color = '#475569';
              e.currentTarget.style.borderColor = '#e2e8f0';
            }}
          >
            <X size={20} strokeWidth={2.2} />
          </button>
        )}

        {/* Modal Scrollable Body */}
        <div
          className="app-modal-scrollable-body"
          style={{
            padding: title ? '1.25rem 1.75rem' : '1.35rem 1.75rem',
            overflowY: 'auto',
            overflowX: 'hidden',
            flex: 1,
            width: '100%',
            boxSizing: 'border-box'
          }}
        >
          {children}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .app-modal-backdrop {
            padding: 0.5rem !important;
            align-items: flex-end !important;
          }
          .app-modal-window {
            max-height: 94vh !important;
            border-radius: 16px 16px 0 0 !important;
          }
          .app-modal-header-bar {
            padding: 0.65rem 0.85rem !important;
          }
          .app-modal-scrollable-body {
            padding: 1.25rem 1rem !important;
          }
          .app-modal-close-btn {
            width: 36px !important;
            height: 36px !important;
          }
          .app-modal-close-btn-float {
            top: 0.85rem !important;
            right: 0.85rem !important;
          }
        }
      `}</style>
    </div>
  );
};
