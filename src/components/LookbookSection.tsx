import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LOOKBOOK_ITEMS, PROFILE } from '../data/portfolio';
import { gsap, prefersReducedMotion } from '../lib/motion';

export function LookbookSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('.lookbook__anim', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      sectionRef.current?.querySelectorAll('.look-card__frame').forEach((frame) => {
        gsap.from(frame, {
          clipPath: 'inset(100% 0% 0% 0% round 12px)',
          duration: 1.0,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: frame,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="lookbook" ref={sectionRef} className="section-shell bg-cream lookbook">
      <div className="lookbook__head">
        <div>
          <h2 className="lookbook__heading lookbook__anim">Campaign Lookbook</h2>
        </div>

        <a
          href={PROFILE.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-cta btn-cta--ghost lookbook__anim"
        >
          <span>See Instagram</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>

      <div className="lookbook__grid">
        {LOOKBOOK_ITEMS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className={`look-card look-card--${item.span}`}
          >
            <div className="look-card__frame">
              <img
                src={item.image}
                alt={item.alt}
                className="look-card__img"
                loading="lazy"
              />
            </div>

            <div className="look-card__info">
              <div>
                <div className="mono-label" style={{ marginBottom: '0.25rem' }}>
                  {item.brand}
                </div>
                <h3 className="look-card__title">{item.title}</h3>
              </div>
              <div className="look-card__metric">{item.format}</div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
