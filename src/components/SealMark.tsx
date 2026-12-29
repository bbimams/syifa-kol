interface SealMarkProps {
  className?: string;
  monogram?: string;
}

export function SealMark({ className = '', monogram = 'SZ' }: SealMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="19" stroke="currentColor" strokeWidth="1" />
      <circle cx="20" cy="20" r="16" fill="currentColor" />
      <text
        x="20"
        y="24.5"
        textAnchor="middle"
        fill="#ECE4D1"
        fontFamily="Inter Display, Helvetica Neue, Arial, sans-serif"
        fontWeight="800"
        fontSize="13.5"
        letterSpacing="-0.04em"
      >
        {monogram}
      </text>
    </svg>
  );
}
