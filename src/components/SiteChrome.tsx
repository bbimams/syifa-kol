import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { gsap } from '../lib/motion';
import { SealMark } from './SealMark';
import { RollingText } from './RollingText';

interface SiteChromeProps {
  onOpenBooking: () => void;
  onNavigate: (hash: string) => void;
}

const NAV_ITEMS = [
  { num: '01', label: 'About', href: '#about' },
  { num: '02', label: 'Brands', href: '#brands' },
  { num: '03', label: 'Pillars', href: '#pillars' },
  { num: '04', label: 'Work', href: '#lookbook' },
  { num: '05', label: 'Rates', href: '#rates' },
];

export function SiteChrome({ onOpenBooking, onNavigate }: SiteChromeProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const menuEl = menuRef.current;
    if (!menuEl) return;

    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      gsap.set(menuEl, { visibility: 'visible' });
      gsap.fromTo(
        menuEl,
        { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0% 0)', duration: 0.62, ease: 'power4.inOut' },
      );
      gsap.fromTo(
        menuEl.querySelectorAll('.mobile-menu__anim'),
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.055, ease: 'power3.out', delay: 0.16 },
      );
    } else {
      document.body.style.overflow = '';
      gsap.to(menuEl, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.45,
        ease: 'power3.inOut',
        onComplete: () => {
          gsap.set(menuEl, { visibility: 'hidden' });
        },
      });
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header className={`chrome ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="chrome__left">
          <a
            href="#top"
            className="chrome__mark"
            aria-label={`${PROFILE.name}, back to top`}
            onClick={(e) => handleLink(e, '#top')}
          >
            <SealMark monogram={PROFILE.monogram} className="chrome__mark-svg" />
            <span className="chrome__handle">{PROFILE.handle}</span>
          </a>
        </div>

        <div className="chrome__right">
          <nav className="chrome__nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="chrome__link"
                onClick={(e) => handleLink(e, item.href)}
              >
                <RollingText label={item.label} />
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="btn-cta chrome__cta-desktop"
            onClick={onOpenBooking}
          >
            <span>Collaborate</span>
          </button>

          <button
            type="button"
            className="chrome__burger"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={15} strokeWidth={2} aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </header>

      <div
        id="mobile-nav-menu"
        ref={menuRef}
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile menu"
        inert={!menuOpen}
      >
        <button
          type="button"
          className="mobile-menu__close"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          <X size={15} strokeWidth={2} aria-hidden="true" />
          <span>Close</span>
        </button>

        <nav className="mobile-menu__list" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-menu__row mobile-menu__anim"
              onClick={(e) => handleLink(e, item.href)}
            >
              <span className="mono-label">{item.num}</span>
              <span className="mobile-menu__name">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="mobile-menu__foot mobile-menu__anim">
          <button
            type="button"
            className="btn-cta btn-cta--umber"
            style={{ width: '100%', height: '3.25rem' }}
            onClick={() => {
              setMenuOpen(false);
              onOpenBooking();
            }}
          >
            Start a Collaboration
          </button>
          <div className="mobile-menu__meta mono-label">
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <span>{PROFILE.handle}</span>
          </div>
        </div>
      </div>
    </>
  );
}
