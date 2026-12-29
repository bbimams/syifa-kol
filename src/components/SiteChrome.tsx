import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/motion';
import { RollingText } from './RollingText';

interface SiteChromeProps {
  ready: boolean;
  onOpenBooking: () => void;
  onNavigate: (hash: string) => void;
}

type NavTheme = 'sage-light' | 'cream' | 'sage-deep';

const NAV_ITEMS = [
  { num: '01', label: 'About', href: '#about' },
  { num: '02', label: 'Brands', href: '#brands' },
  { num: '03', label: 'Pillars', href: '#pillars' },
  { num: '04', label: 'Work', href: '#lookbook' },
  { num: '05', label: 'Rates', href: '#rates' },
];

const SECTION_THEMES: { id: string; theme: NavTheme; navHref?: string }[] = [
  { id: 'top', theme: 'sage-light' },
  { id: 'about', theme: 'cream', navHref: '#about' },
  { id: 'brands', theme: 'sage-light', navHref: '#brands' },
  { id: 'pillars', theme: 'sage-deep', navHref: '#pillars' },
  { id: 'lookbook', theme: 'cream', navHref: '#lookbook' },
  { id: 'rates', theme: 'sage-light', navHref: '#rates' },
  { id: 'contact', theme: 'sage-deep' },
];

export function SiteChrome({ ready, onOpenBooking, onNavigate }: SiteChromeProps) {
  const [navVisible, setNavVisible] = useState(false);
  const [navTheme, setNavTheme] = useState<NavTheme>('sage-light');
  const [activeHref, setActiveHref] = useState<string>('');
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const navSlotRef = useRef<HTMLAnchorElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const morphRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!ready) return;

    const header = headerRef.current;
    const navSlot = navSlotRef.current;
    const morphEl = morphRef.current;
    const heroAnchor = document.getElementById('hero-wordmark-anchor');
    const heroSection = document.getElementById('top');

    if (!header || !navSlot || !morphEl || !heroAnchor || !heroSection) return;

    if (prefersReducedMotion()) {
      const onScroll = () => setNavVisible(window.scrollY > 140);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }

    // Measure start (Hero wordmark resting box at scrollY=0) and end (exact vertical center of header)
    const getMetrics = () => {
      const prevTransform = morphEl.style.transform;
      morphEl.style.transform = 'none';

      const morphRect = morphEl.getBoundingClientRect();
      const heroRect = heroAnchor.getBoundingClientRect();
      const slotRect = navSlot.getBoundingClientRect();

      const startX = heroRect.left;
      const startY = heroRect.top + window.scrollY;
      const startScale = morphRect.width > 0 ? heroRect.width / morphRect.width : 1;

      const endScale = morphRect.width > 0 ? slotRect.width / morphRect.width : 0.16;
      const endX = slotRect.left;
      // Use header.offsetHeight (unaffected by CSS translateY transition) for true vertical center
      const endY = header.offsetHeight / 2 - (morphRect.height * endScale) / 2;

      morphEl.style.transform = prevTransform;
      return { startX, startY, startScale, endX, endY, endScale };
    };

    let m = getMetrics();

    const applyProgress = (p: number) => {
      const clamped = Math.max(0, Math.min(1, p));
      const eased = 1 - Math.pow(1 - clamped, 2);
      const x = m.startX + (m.endX - m.startX) * eased;
      const y = m.startY + (m.endY - m.startY) * eased;
      const scale = m.startScale + (m.endScale - m.startScale) * eased;
      gsap.set(morphEl, { x, y, scale, force3D: true, opacity: 1, visibility: 'visible' });
      const heroSubbar = heroSection.querySelector<HTMLElement>('.hero__subbar');
      if (heroSubbar) {
        heroSubbar.style.opacity = String(Math.max(0, 1 - clamped * 2.4));
      }
      setNavVisible(clamped > 0.62);
    };

    const st = ScrollTrigger.create({
      trigger: heroSection,
      start: 'top top',
      end: '+=280',
      scrub: true,
      onUpdate: (self) => applyProgress(self.progress),
      onRefresh: (self) => {
        m = getMetrics();
        applyProgress(self.progress);
      },
    });

    // Apply immediately on mount
    applyProgress(st.progress);

    // Subtle entrance on inner span so it never fights ScrollTrigger transform
    const inner = morphEl.firstElementChild;
    const introTween = inner
      ? gsap.fromTo(
          inner,
          { yPercent: 32, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.75, ease: 'power4.out' },
        )
      : null;

    // Sync navbar surface color & active nav link with section under header
    const themeTriggers = SECTION_THEMES.map(({ id, theme, navHref }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 64px',
        end: 'bottom 64px',
        onEnter: () => {
          setNavTheme(theme);
          setActiveHref(navHref || '');
        },
        onEnterBack: () => {
          setNavTheme(theme);
          setActiveHref(navHref || '');
        },
      });
    }).filter((t): t is ScrollTrigger => t !== null);

    const onResize = () => {
      m = getMetrics();
      applyProgress(st.progress);
    };
    window.addEventListener('resize', onResize);

    return () => {
      introTween?.kill();
      st.kill();
      themeTriggers.forEach((t) => t.kill());
      window.removeEventListener('resize', onResize);
    };
  }, [ready]);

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
      {/* Single morphing wordmark that starts huge in Hero and flies into the Navbar */}
      <a
        ref={morphRef}
        href="#top"
        className="morph-wordmark"
        aria-label={`${PROFILE.name}, back to top`}
        onClick={(e) => handleLink(e, '#top')}
      >
        <span className="morph-wordmark__inner">{PROFILE.wordmark}</span>
      </a>

      <header
        ref={headerRef}
        className={`chrome chrome--${navTheme} ${navVisible ? 'is-visible' : 'is-hidden'}`}
      >
        <div className="chrome__left">
          <a
            ref={navSlotRef}
            href="#top"
            className="chrome__wordmark-slot"
            aria-hidden="true"
            tabIndex={-1}
            onClick={(e) => handleLink(e, '#top')}
          >
            {PROFILE.wordmark}
          </a>
        </div>

        <div className="chrome__right">
          <nav className="chrome__nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`chrome__link ${activeHref === item.href ? 'is-active' : ''}`}
                aria-current={activeHref === item.href ? 'true' : undefined}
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
            <a href={`https://wa.me/${PROFILE.whatsappNumber}`} target="_blank" rel="noreferrer">
              {PROFILE.whatsappDisplay}
            </a>
            <span>{PROFILE.handle}</span>
          </div>
        </div>
      </div>
    </>
  );
}
