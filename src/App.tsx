import { useCallback, useEffect, useRef, useState } from 'react';
import type Lenis from 'lenis';
import type { BrandCollaboration } from './data/portfolio';
import { initLenis, ScrollTrigger } from './lib/motion';
import { AppLoader } from './components/AppLoader';
import { SiteChrome } from './components/SiteChrome';
import { HeroSection } from './components/HeroSection';
import { ProfileSection } from './components/ProfileSection';
import { BrandsSection } from './components/BrandsSection';
import { PillarsSection } from './components/PillarsSection';
import { LookbookSection } from './components/LookbookSection';
import { ProcessRatesSection } from './components/ProcessRatesSection';
import { FooterCtaSection } from './components/FooterCtaSection';
import { BookingModal } from './components/BookingModal';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';

export default function App() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [presetPackage, setPresetPackage] = useState<string | undefined>(undefined);
  const [selectedBrand, setSelectedBrand] = useState<BrandCollaboration | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const thumbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { lenis, destroy } = initLenis();
    lenisRef.current = lenis;

    const onScroll = () => {
      const thumb = thumbRef.current;
      if (!thumb) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      const travel = window.innerHeight - 88;
      thumb.style.transform = `translate3d(0, ${progress * travel}px, 0)`;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (loaderDone) {
      window.setTimeout(() => ScrollTrigger.refresh(), 80);
    }
  }, [loaderDone]);

  const handleNavigate = useCallback((hash: string) => {
    const target = document.querySelector(hash);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleOpenBooking = useCallback((pkg?: string) => {
    setPresetPackage(pkg);
    setBookingOpen(true);
  }, []);

  return (
    <>
      {!loaderDone && <AppLoader onDone={() => setLoaderDone(true)} />}

      <div className="edge-scrollbar" aria-hidden="true">
        <div ref={thumbRef} className="edge-scrollbar__thumb" />
      </div>

      <SiteChrome
        ready={loaderDone}
        onOpenBooking={() => handleOpenBooking()}
        onNavigate={handleNavigate}
      />

      <main>
        <HeroSection
          ready={loaderDone}
          onOpenBooking={() => handleOpenBooking()}
          onNavigate={handleNavigate}
        />
        <ProfileSection />
        <BrandsSection onSelectBrand={setSelectedBrand} />
        <PillarsSection />
        <LookbookSection />
        <ProcessRatesSection onOpenBooking={handleOpenBooking} />
      </main>

      <FooterCtaSection onOpenBooking={() => handleOpenBooking()} />

      <BookingModal
        open={bookingOpen}
        presetPackage={presetPackage}
        onClose={() => setBookingOpen(false)}
      />

      <CaseStudyDrawer
        brand={selectedBrand}
        onClose={() => setSelectedBrand(null)}
        onBookSimilar={() => handleOpenBooking()}
      />
    </>
  );
}
