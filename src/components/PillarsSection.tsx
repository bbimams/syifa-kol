import { useEffect, useRef } from 'react';
import { CONTENT_PILLARS } from '../data/portfolio';
import { gsap, prefersReducedMotion } from '../lib/motion';

export function PillarsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('.pillars__anim', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      });

      gsap.from('.pillar-card__frame', {
        clipPath: 'inset(100% 0% 0% 0% round 12px)',
        duration: 1.05,
        stagger: 0.12,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.pillars__grid',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="pillars" ref={sectionRef} className="section-shell bg-sage-deep pillars">
      <div className="pillars__head">
        <h2 className="pillars__big-title pillars__anim">
          Three Quiet Stories That Convert.
        </h2>
        <p className="pillars__sub pillars__anim">
          Tiga fokus utama konten Syifa Zahra.
        </p>
      </div>

      <div className="pillars__grid">
        {CONTENT_PILLARS.map((pillar) => (
          <article key={pillar.index} className="pillar-card pillars__anim">
            <div className="pillar-card__frame">
              <img
                src={pillar.image}
                alt={pillar.alt}
                className="pillar-card__img"
                loading="lazy"
              />
            </div>

            <div className="pillar-card__meta">
              <span className="mono-label">{pillar.index}</span>
            </div>

            <h3 className="pillar-card__title">{pillar.title}</h3>
            <p className="pillar-card__desc">{pillar.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
