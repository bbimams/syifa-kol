import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { gsap, prefersReducedMotion } from '../lib/motion';

interface HeroSectionProps {
  ready: boolean;
  onOpenBooking: () => void;
  onNavigate: (hash: string) => void;
}

export function HeroSection({ ready, onOpenBooking, onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!ready || !sectionRef.current) return;
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero__reveal', {
        yPercent: 108,
        duration: 0.95,
        ease: 'power4.out',
        stagger: 0.08,
      });

      gsap.from('.hero__fade', {
        y: 20,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.09,
        delay: 0.16,
      });

      gsap.from('.hero__portrait-frame', {
        clipPath: 'inset(12% 0% 0% 0% round 12px)',
        duration: 1.05,
        ease: 'power4.out',
        delay: 0.1,
      });

      if (portraitRef.current) {
        gsap.to(portraitRef.current, {
          yPercent: -8,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="top" ref={sectionRef} className="section-shell bg-sage-light hero">
      <div>
        <div className="hero__title-wrap">
          <h1 className="hero__title">
            <span className="mask-line">
              <span className="mask-inner hero__reveal">{PROFILE.wordmark}</span>
            </span>
          </h1>
        </div>

        <div className="hero__subbar hero__fade">
          <p className="hero__subtitle">({PROFILE.role})</p>
          <a
            href={PROFILE.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="mono-label inline-ig-link"
          >
            {PROFILE.handle} ↗
          </a>
        </div>
      </div>

      <div className="editorial-grid hero__body">
        <div className="hero__intro-col">
          <p className="hero__intro hero__fade">{PROFILE.heroIntro}</p>

          <div className="hero__actions hero__fade">
            <button type="button" className="btn-cta btn-cta--umber" onClick={onOpenBooking}>
              <span>Book Collaboration</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            <a
              href="#brands"
              className="btn-cta btn-cta--ghost"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#brands');
              }}
            >
              <span>Brand Partners</span>
            </a>
          </div>

          <div className="hero__quick-meta hero__fade">
            <div>
              <div className="hero__quick-val">3,216</div>
              <div className="mono-label">Followers</div>
            </div>
            <div>
              <div className="hero__quick-val">36</div>
              <div className="mono-label">Posts</div>
            </div>
            <div>
              <div className="hero__quick-val">ID</div>
              <div className="mono-label">{PROFILE.location}</div>
            </div>
          </div>
        </div>

        <div className="hero__portrait-col">
          <div className="hero__portrait-frame">
            <img
              ref={portraitRef}
              src={PROFILE.images.hero}
              alt="Potret Syifa Zahra bernuansa sage dan krem"
              className="hero__portrait-img"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
