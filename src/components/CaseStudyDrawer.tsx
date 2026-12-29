import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { BrandCollaboration } from '../data/portfolio';

interface CaseStudyDrawerProps {
  brand: BrandCollaboration | null;
  onClose: () => void;
  onBookSimilar: () => void;
}

export function CaseStudyDrawer({ brand, onClose, onBookSimilar }: CaseStudyDrawerProps) {
  useEffect(() => {
    if (!brand) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [brand, onClose]);

  if (!brand) return null;

  return (
    <div
      className="overlay-backdrop overlay-backdrop--drawer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-brand-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="drawer-panel">
        <div>
          <div className="overlay__header">
            <div>
              <span className="mono-label">
                {brand.category} · {brand.year}
              </span>
              <h2 id="drawer-brand-title" className="overlay__title" style={{ marginTop: '0.35rem' }}>
                {brand.name}
              </h2>
            </div>
            <button
              type="button"
              className="icon-close"
              onClick={onClose}
              aria-label="Close case study"
            >
              <X size={16} />
            </button>
          </div>

          {brand.logo && (
            <div className="drawer__logo-box">
              <img
                src="/images/drawer-scenery.jpg"
                alt=""
                aria-hidden="true"
                className="drawer__logo-bg"
              />
              <span className="drawer__logo-veil" aria-hidden="true" />
              <img
                src={brand.logo}
                alt={`Logo ${brand.name}`}
                className="drawer__logo-img"
              />
            </div>
          )}

          <div style={{ marginTop: '1.5rem' }}>
            <span className="mono-label">Ringkasan Kampanye</span>
            <p style={{ marginTop: '0.65rem', lineHeight: 1.55, color: 'rgba(31,31,29,0.88)' }}>
              {brand.summary}
            </p>
          </div>

          <div className="drawer__meta-grid">
            <div>
              <div className="mono-label">Jenis</div>
              <div style={{ marginTop: '0.35rem', fontWeight: 600 }}>{brand.collaborationType}</div>
            </div>
            <div>
              <div className="mono-label">Format Konten</div>
              <div style={{ marginTop: '0.35rem', fontWeight: 600 }}>{brand.deliverable}</div>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="btn-cta btn-cta--umber"
          style={{ width: '100%', height: '3.1rem' }}
          onClick={() => {
            onClose();
            onBookSimilar();
          }}
        >
          <span>Request Similar Campaign</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </button>
      </aside>
    </div>
  );
}
