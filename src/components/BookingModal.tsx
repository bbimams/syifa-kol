import { useEffect, useState } from 'react';
import { ArrowUpRight, Mail, X } from 'lucide-react';
import { PROFILE, RATE_PACKAGES } from '../data/portfolio';

interface BookingModalProps {
  open: boolean;
  presetPackage?: string;
  onClose: () => void;
}

export function BookingModal({ open, presetPackage, onClose }: BookingModalProps) {
  const [brandName, setBrandName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [selectedPkg, setSelectedPkg] = useState(presetPackage || RATE_PACKAGES[0].name);
  const [brief, setBrief] = useState('');

  useEffect(() => {
    if (presetPackage) setSelectedPkg(presetPackage);
  }, [presetPackage]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const composeMessage = () =>
    [
      `Halo ${PROFILE.name}, saya ingin diskusi kolaborasi.`,
      `Brand: ${brandName || '-'}`,
      `Email: ${contactEmail || '-'}`,
      `Paket: ${selectedPkg}`,
      `Brief: ${brief || '-'}`,
    ].join('\n');

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const url = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(composeMessage())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleEmail = () => {
    const subject = encodeURIComponent(`Collaboration Inquiry: ${brandName || 'Brand Partner'}`);
    const body = encodeURIComponent(composeMessage());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div
      className="overlay-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="overlay__header">
          <div>
            <span className="mono-label">Collaboration Brief</span>
            <h2 id="booking-modal-title" className="overlay__title" style={{ marginTop: '0.35rem' }}>
              Work With Syifa
            </h2>
          </div>
          <button
            type="button"
            className="icon-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        <form className="form-stack" onSubmit={handleWhatsApp}>
          <div className="field">
            <label htmlFor="brand-name" className="mono-label">
              Brand / Agency Name
            </label>
            <input
              id="brand-name"
              type="text"
              className="field__input"
              placeholder="Nama brand / agensi"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="contact-email" className="mono-label">
              Work Email
            </label>
            <input
              id="contact-email"
              type="email"
              className="field__input"
              placeholder="team@brand.com"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="package-select" className="mono-label">
              Collaboration Package
            </label>
            <select
              id="package-select"
              className="field__input"
              value={selectedPkg}
              onChange={(e) => setSelectedPkg(e.target.value)}
            >
              {RATE_PACKAGES.map((pkg) => (
                <option key={pkg.code} value={pkg.name}>
                  {pkg.name} ({pkg.priceLabel})
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="campaign-brief" className="mono-label">
              Campaign Timeline &amp; Brief
            </label>
            <textarea
              id="campaign-brief"
              className="field__input field__textarea"
              placeholder="Ceritakan produk, target tayang, dan deliverables yang dibutuhkan."
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.5rem' }}>
            <button type="submit" className="btn-cta btn-cta--umber" style={{ flex: 1 }}>
              <span>Send via WhatsApp</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn-cta btn-cta--ghost"
              style={{ flex: 1 }}
              onClick={handleEmail}
            >
              <Mail size={15} aria-hidden="true" />
              <span>Send via Email</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
