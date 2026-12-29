import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/motion';
import { PROFILE } from '../data/portfolio';

interface AppLoaderProps {
  onDone: () => void;
}

export function AppLoader({ onDone }: AppLoaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      setPct(100);
      onDone();
      return;
    }

    const counter = { value: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onDone();
        },
      });

      tl.to(counter, {
        value: 100,
        duration: 0.85,
        ease: 'power2.inOut',
        onUpdate: () => setPct(Math.round(counter.value)),
      })
        .fromTo(
          wordRef.current,
          { y: 18, opacity: 0.25 },
          { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' },
          0,
        )
        .to(wordRef.current, {
          y: -16,
          opacity: 0,
          duration: 0.26,
          ease: 'power2.in',
        })
        .to(
          el,
          {
            clipPath: 'inset(0 0 100% 0)',
            duration: 0.65,
            ease: 'power4.inOut',
          },
          '-=0.08',
        );
    }, rootRef);

    return () => ctx.revert();
  }, [onDone]);

  return (
    <div
      ref={rootRef}
      className="app-loader"
      style={{ clipPath: 'inset(0 0 0% 0)' }}
      aria-hidden="true"
    >
      <span className="app-loader__meta app-loader__meta--left">{PROFILE.name}</span>
      <div
        ref={wordRef}
        style={{
          fontFamily: 'var(--font-sans)',
          fontWeight: 900,
          fontSize: 'clamp(1.75rem, 4vw, 3rem)',
          letterSpacing: '-0.03em',
          textTransform: 'uppercase',
        }}
      >
        {PROFILE.wordmark}
      </div>
      <span className="app-loader__meta app-loader__meta--right">
        {String(pct).padStart(3, '0')}%
      </span>
    </div>
  );
}
