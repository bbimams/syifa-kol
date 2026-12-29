import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ALL_BRAND_GROUPS,
  BRAND_CATEGORIES,
  BRAND_COLLABORATIONS,
  REAL_BRAND_LOGOS,
  type BrandCategory,
  type BrandCollaboration,
} from '../data/portfolio';
import { gsap, prefersReducedMotion } from '../lib/motion';

interface BrandsSectionProps {
  onSelectBrand: (brand: BrandCollaboration) => void;
}

export function BrandsSection({ onSelectBrand }: BrandsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackARef = useRef<HTMLDivElement>(null);
  const trackBRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<BrandCategory>('All');
  const [showAllBrands, setShowAllBrands] = useState(false);

  const filteredBrands = useMemo(() => {
    if (activeCategory === 'All') return BRAND_COLLABORATIONS;
    return BRAND_COLLABORATIONS.filter((b) => b.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (trackARef.current && trackBRef.current) {
        gsap.to([trackARef.current, trackBRef.current], {
          xPercent: -100,
          duration: 32,
          ease: 'none',
          repeat: -1,
        });
      }

      gsap.from('.brands__anim', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.06,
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

  return (
    <section id="brands" ref={sectionRef} className="section-shell bg-sage-light brands">
      <div className="brands__head">
        <div>
          <h2 className="brands__heading brands__anim">Brands Collaborated</h2>
        </div>
        <p className="brands__lead brands__anim">
          45 brand dan campaign lintas beauty, F&amp;B, spa, retail, serta event. Klik kartu
          untuk melihat ringkasan kerja sama.
        </p>
      </div>

      {/* Real Official Brand Logo Marquee */}
      <div className="logo-marquee" aria-label="Brand logos strip">
        <div ref={trackARef} className="logo-marquee__track">
          {REAL_BRAND_LOGOS.map((brand) => (
            <img
              key={`a-${brand.name}`}
              src={brand.src}
              alt={brand.name}
              title={brand.name}
              className="logo-marquee__img"
            />
          ))}
        </div>
        <div ref={trackBRef} className="logo-marquee__track" aria-hidden="true">
          {REAL_BRAND_LOGOS.map((brand) => (
            <img
              key={`b-${brand.name}`}
              src={brand.src}
              alt=""
              className="logo-marquee__img"
            />
          ))}
        </div>
      </div>

      {/* Filter Pills */}
      <div className="brands__filters brands__anim" role="tablist" aria-label="Filter brands">
        {BRAND_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            className={`filter-btn ${activeCategory === category ? 'is-active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Featured 10 Real Campaigns */}
      <div className="brands__grid">
        {filteredBrands.map((brand) => (
          <button
            key={brand.id}
            type="button"
            className="brand-card"
            onClick={() => onSelectBrand(brand)}
          >
            <div className="brand-card__top">
              <span className="mono-label">{brand.category}</span>
              <span className="mono-label">{brand.year}</span>
            </div>

            <div className="brand-card__logo-wrap">
              {brand.logo ? (
                <img
                  src={brand.logo}
                  alt={`Logo ${brand.name}`}
                  className="brand-card__logo brand-card__logo--real"
                />
              ) : (
                <span className="brand-card__wordmark">{brand.name}</span>
              )}
            </div>

            <div className="brand-card__bottom">
              <span className="brand-card__scope">{brand.deliverable}</span>
              <span className="brand-card__arrow">VIEW ↗</span>
            </div>
          </button>
        ))}
      </div>

      {/* Expandable Full 45 Brand Directory */}
      <div className="brand-directory">
        <div className="brand-directory__bar">
          <span className="mono-label">Daftar lengkap 45 brand dan campaign</span>
          <button
            type="button"
            className="filter-btn"
            onClick={() => setShowAllBrands((prev) => !prev)}
          >
            {showAllBrands ? 'Tutup Daftar' : 'Lihat Semua (45)'}
          </button>
        </div>

        {showAllBrands && (
          <div className="brand-directory__grid">
            {ALL_BRAND_GROUPS.map((group) => (
              <div key={group.title} className="brand-directory__col">
                <h3 className="mono-label brand-directory__title">{group.title}</h3>
                <ul className="brand-directory__list">
                  {group.brands.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
