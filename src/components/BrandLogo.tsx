interface BrandLogoProps {
  className?: string;
  colors?: [string, string, string, string];
}

export function BrandLogo({
  className = 'h-8 w-8',
  colors = ['#3B82F6', '#8B5CF6', '#14B8A6', '#F59E0B'],
}: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="pl-logo-bg"
          x1="6"
          y1="4"
          x2="58"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#27272A" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
      </defs>

      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#pl-logo-bg)" />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="15.25"
        stroke="white"
        strokeOpacity="0.14"
        strokeWidth="1.5"
      />

      <g transform="rotate(68 21 44)">
        <rect x="13" y="13" width="16" height="38" rx="5.5" fill={colors[3]} />
      </g>
      <g transform="rotate(45 21 44)">
        <rect x="13" y="13" width="16" height="38" rx="5.5" fill={colors[2]} />
      </g>
      <g transform="rotate(22 21 44)">
        <rect x="13" y="13" width="16" height="38" rx="5.5" fill={colors[1]} />
      </g>
      <rect x="13" y="13" width="16" height="38" rx="5.5" fill={colors[0]} />

      <circle cx="21" cy="43.5" r="3.4" fill="#FFFFFF" />
      <circle cx="21" cy="43.5" r="1.4" fill="#18181B" />
    </svg>
  );
}
