import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { gsap, prefersReducedMotion } from '../lib/motion';

interface FooterCtaSectionProps {
  onOpenBooking: () => void;
}

export function FooterCtaSection({ onOpenBooking }: FooterCtaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('.footer-cta__anim', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" ref={sectionRef} className="section-shell bg-sage-deep footer-cta">
      <div className="editorial-grid footer-cta__grid">
        <div className="footer-cta__main">
          <h2 className="footer-cta__title footer-cta__anim">
            Let&apos;s Craft Something Calm &amp; Lasting.
          </h2>
          <p className="footer-cta__text footer-cta__anim">
            Terbuka untuk endorsement, peluncuran produk, atau kunjungan event. Kirim
            rincian singkatnya lewat form di sini.
          </p>

          <div className="footer-cta__actions footer-cta__anim">
            <button type="button" className="btn-cta btn-cta--umber" onClick={onOpenBooking}>
              <span>Start a Collaboration</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn-cta btn-cta--ghost"
              onClick={handleCopyEmail}
            >
              {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              <span>{copied ? 'Email Copied' : PROFILE.email}</span>
            </button>
          </div>
        </div>

        <div className="footer-cta__portrait-col footer-cta__anim">
          <div className="footer-cta__portrait">
            <img
              src={PROFILE.images.cta}
              alt="Potret close-up editorial Syifa Zahra"
              className="footer-cta__img"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <div className="footer-cta__bottom mono-label">
        <span>{PROFILE.name} © 2026 · {PROFILE.location}</span>
        <div className="footer-cta__links">
          <a href={`https://wa.me/${PROFILE.whatsappNumber}`} target="_blank" rel="noreferrer">
            {PROFILE.whatsappDisplay} ↗
          </a>
          <a href={PROFILE.instagramUrl} target="_blank" rel="noreferrer">
            IG {PROFILE.handle} ↗
          </a>
          <a href={PROFILE.tiktokUrl} target="_blank" rel="noreferrer">
            TikTok {PROFILE.tiktokHandle} ↗
          </a>
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        </div>
      </div>
    </footer>
  );
}
