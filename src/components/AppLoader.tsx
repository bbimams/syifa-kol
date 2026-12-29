import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/motion';
import { PROFILE } from '../data/portfolio';
import { SealMark } from './SealMark';

interface AppLoaderProps {
  onDone: () => void;
}

export function AppLoader({ onDone }: AppLoaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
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
        duration: 0.95,
        ease: 'power2.inOut',
        onUpdate: () => setPct(Math.round(counter.value)),
      })
        .fromTo(
          sealRef.current,
          { scale: 0.88, opacity: 0.4, rotation: -8 },
          { scale: 1, opacity: 1, rotation: 0, duration: 0.75, ease: 'power3.out' },
          0,
        )
        .to(sealRef.current, {
          y: -18,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in',
        })
        .to(
          el,
          {
            clipPath: 'inset(0 0 100% 0)',
            duration: 0.72,
            ease: 'power4.inOut',
          },
          '-=0.1',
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
      <div ref={sealRef} className="app-loader__seal">
        <SealMark monogram={PROFILE.monogram} className="chrome__mark-svg" />
      </div>
      <span className="app-loader__meta app-loader__meta--right">
        {String(pct).padStart(3, '0')}%
      </span>
    </div>
  );
}
