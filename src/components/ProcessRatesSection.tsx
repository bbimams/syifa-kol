import { useEffect, useRef } from 'react';
import { PROCESS_STEPS, RATE_NOTES, RATE_PACKAGES } from '../data/portfolio';
import { gsap, prefersReducedMotion } from '../lib/motion';

interface ProcessRatesSectionProps {
  onOpenBooking: (presetPackage?: string) => void;
}

export function ProcessRatesSection({ onOpenBooking }: ProcessRatesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      sectionRef.current?.querySelectorAll('.process-step__fill').forEach((fill, idx) => {
        gsap.to(fill, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: fill.parentElement,
            start: `top ${82 - idx * 4}%`,
            end: `top ${52 - idx * 4}%`,
            scrub: 0.6,
          },
        });
      });

      gsap.from('.rate-card', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.rates__list',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="rates" ref={sectionRef} className="section-shell bg-sage-light process">
      <div className="editorial-grid process__grid">
        <div className="process__left">
          <h2 className="process__heading">How We Work Together</h2>

          <ol className="process__steps">
            {PROCESS_STEPS.map((step) => (
              <li key={step.num} className="process-step">
                <span className="process-step__fill" aria-hidden="true" />
                <span className="mono-label" style={{ paddingTop: '0.2rem' }}>
                  {step.num}
                </span>
                <div>
                  <h3 className="process-step__title">{step.title}</h3>
                  <p className="process-step__desc">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="rate-notes">
            <div className="mono-label" style={{ marginBottom: '0.65rem' }}>
              Terms &amp; Conditions
            </div>
            <ul className="rate-notes__list">
              {RATE_NOTES.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="process__right">
          <div className="rates__head">
            <span className="mono-label">Rate Card 2026</span>
            <span className="mono-label">IG &amp; TikTok</span>
          </div>

          <div className="rates__list">
            {RATE_PACKAGES.map((pkg) => (
              <button
                key={pkg.code}
                type="button"
                className={`rate-card ${pkg.featured ? 'rate-card--featured' : ''}`}
                onClick={() => onOpenBooking(pkg.name)}
              >
                <div style={{ textAlign: 'left' }}>
                  <div className="mono-label" style={{ marginBottom: '0.35rem' }}>
                    {pkg.platform}
                    {pkg.featured ? ' · Paket Favorit' : ''}
                  </div>
                  <div className="rate-card__name">{pkg.name}</div>
                  <div className="rate-card__desc">{pkg.deliverables}</div>
                </div>
                <div className="rate-card__price">
                  <span className="rate-card__amount">{pkg.priceLabel}</span>
                  <span style={{ opacity: 0.72 }}>Book ↗</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
