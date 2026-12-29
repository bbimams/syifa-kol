import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BRAND_CATEGORIES,
  BRAND_COLLABORATIONS,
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
          duration: 30,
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
          Kolaborasi lintas skincare, modest fashion, kafe, dan lifestyle. Klik logo brand
          untuk membuka ringkasan kampanye.
        </p>
      </div>

      {/* Continuous GSAP Logo Marquee */}
      <div className="logo-marquee" aria-label="Brand logos strip">
        <div ref={trackARef} className="logo-marquee__track">
          {BRAND_COLLABORATIONS.map((brand) => (
            <img
              key={`a-${brand.id}`}
              src={brand.logo}
              alt={brand.name}
              className="logo-marquee__img"
            />
          ))}
        </div>
        <div ref={trackBRef} className="logo-marquee__track" aria-hidden="true">
          {BRAND_COLLABORATIONS.map((brand) => (
            <img
              key={`b-${brand.id}`}
              src={brand.logo}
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

      {/* Interactive Brand Logo Grid */}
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
              <img
                src={brand.logo}
                alt={`Logo ${brand.name}`}
                className="brand-card__logo"
              />
            </div>

            <div className="brand-card__bottom">
              <span className="brand-card__scope">{brand.deliverable}</span>
              <span className="brand-card__arrow">VIEW ↗</span>
            </div>
          </button>
        ))}
      </div>

      <div className="brands__note mono-label">
        <span>* Slot logo contoh</span>
        <span>{filteredBrands.length} Partners</span>
      </div>
    </section>
  );
}
