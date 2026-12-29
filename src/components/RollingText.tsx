import type { CSSProperties } from 'react';

interface RollingTextProps {
  label: string;
}

export function RollingText({ label }: RollingTextProps) {
  return (
    <span className="roll">
      <span className="sr-only">{label}</span>
      <span className="roll__chars" aria-hidden="true">
        {Array.from(label).map((ch, i) => (
          <span
            key={`${ch}-${i}`}
            className="roll__char"
            data-char={ch === ' ' ? '\u00A0' : ch}
            style={{ '--i': i } as CSSProperties}
          />
        ))}
      </span>
    </span>
  );
}
