import { useEffect, useRef } from 'react';
import { PROFILE } from '../data/portfolio';
import { gsap, prefersReducedMotion } from '../lib/motion';

export function ProfileSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('.profile__anim', {
        y: 28,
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

      gsap.from('.profile__img-frame', {
        clipPath: 'inset(100% 0% 0% 0% round 12px)',
        duration: 1.05,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.profile__img-frame',
          start: 'top 82%',
          once: true,
        },
      });

      const counters = sectionRef.current?.querySelectorAll<HTMLElement>('[data-target]');
      counters?.forEach((node) => {
        const target = Number(node.dataset.target || '0');
        const suffix = node.dataset.suffix || '';
        const decimals = Number(node.dataset.decimals || '0');
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.25,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 86%',
            once: true,
          },
          onUpdate: () => {
            node.textContent =
              decimals > 0
                ? `${obj.val.toFixed(decimals)}${suffix}`
                : `${Math.round(obj.val).toLocaleString('en-US')}${suffix}`;
          },
        });
      });

      sectionRef.current?.querySelectorAll<HTMLElement>('[data-bar]').forEach((bar) => {
        const pct = Number(bar.dataset.bar || '0');
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: pct / 100,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: bar,
              start: 'top 88%',
              once: true,
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section-shell bg-cream profile">
      <div className="editorial-grid profile__head">
        <h2 className="profile__heading profile__anim">
          Calm visuals built for everyday trust.
        </h2>
      </div>

      <div className="editorial-grid profile__content">
        <div className="profile__media-col">
          <div className="profile__img-frame">
            <img
              src={PROFILE.images.about}
              alt="Syifa Zahra di kafe bernuansa earthy dan krem"
              className="profile__img"
              loading="lazy"
            />
          </div>
        </div>

        <div className="profile__text-col">
          <p className="profile__statement profile__anim">{PROFILE.aboutStatement}</p>
          <p className="profile__bio profile__anim">
            Berdomisili di {PROFILE.location}. Aktif berbagi konten lewat Instagram{' '}
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-ig-link"
            >
              {PROFILE.handle}
            </a>{' '}
            dan TikTok{' '}
            <a
              href={PROFILE.tiktokUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-ig-link"
            >
              {PROFILE.tiktokHandle}
            </a>
            , mulai dari ulasan beauty, padu padan fashion, sampai kunjungan kafe.
          </p>

          <div className="profile__tags profile__anim">
            {PROFILE.niches.map((niche) => (
              <span key={niche} className="pill-tag">
                {niche}
              </span>
            ))}
          </div>

          {/* Real Audience Demographics from IG Insights */}
          <div className="demographics profile__anim">
            <div className="demographics__col">
              <div className="mono-label" style={{ marginBottom: '0.75rem' }}>
                Gender Audiens
              </div>
              {PROFILE.demographics.gender.map((item) => (
                <div key={item.label} className="demo-row">
                  <div className="demo-row__top">
                    <span>{item.label}</span>
                    <span className="mono-label">{item.display}</span>
                  </div>
                  <div className="demo-row__track">
                    <span
                      className="demo-row__fill"
                      data-bar={item.percent}
                      style={{ transform: `scaleX(${item.percent / 100})` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="demographics__col">
              <div className="mono-label" style={{ marginBottom: '0.75rem' }}>
                Rentang Usia
              </div>
              {PROFILE.demographics.age.slice(0, 4).map((item) => (
                <div key={item.label} className="demo-row">
                  <div className="demo-row__top">
                    <span>{item.label}</span>
                    <span className="mono-label">{item.display}</span>
                  </div>
                  <div className="demo-row__track">
                    <span
                      className="demo-row__fill"
                      data-bar={item.percent}
                      style={{ transform: `scaleX(${item.percent / 100})` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="profile__stats">
        {PROFILE.stats.map((stat) => (
          <div key={stat.label} className="profile__anim">
            <div
              className="stat-card__value"
              data-target={stat.value}
              data-suffix={stat.suffix}
              data-decimals={stat.decimals || 0}
            >
              {stat.display}
            </div>
            <div className="mono-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
