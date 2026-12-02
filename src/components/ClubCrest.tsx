import type { ClubCrestKey } from '../data/matchesData';

interface ClubCrestProps {
  crest: ClubCrestKey;
  label: string;
  size?: 'sm' | 'md';
}

const CREST_PALETTE: Record<
  ClubCrestKey,
  { bg: string; accent: string; initials: string; ring: string }
> = {
  arsenal: {
    bg: '#EF0107',
    accent: '#D4AF37',
    initials: 'ARS',
    ring: '#09152E',
  },
  chelsea: {
    bg: '#034694',
    accent: '#FFFFFF',
    initials: 'CHE',
    ring: '#022E63',
  },
  liverpool: {
    bg: '#C8102E',
    accent: '#00B2A9',
    initials: 'LIV',
    ring: '#8B0B1F',
  },
  bayern: {
    bg: '#DC052D',
    accent: '#0066B2',
    initials: 'FCB',
    ring: '#9B031F',
  },
  'aston-villa': {
    bg: '#670E36',
    accent: '#95BFE5',
    initials: 'AVL',
    ring: '#450723',
  },
  newcastle: {
    bg: '#18181B',
    accent: '#FFFFFF',
    initials: 'NEW',
    ring: '#3F3F46',
  },
  brighton: {
    bg: '#0057B8',
    accent: '#FFCD00',
    initials: 'BHA',
    ring: '#003C80',
  },
};

export function ClubCrest({ crest, label, size = 'md' }: ClubCrestProps) {
  const palette = CREST_PALETTE[crest];
  const dims = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center ${dims}`}
      title={label}
      aria-label={`${label} crest`}
    >
      <svg
        viewBox="0 0 48 52"
        className="h-full w-full drop-shadow-xs"
        aria-hidden="true"
      >
        <path
          d="M24 3L43 9V25C43 36.5 34.8 45.2 24 49C13.2 45.2 5 36.5 5 25V9L24 3Z"
          fill={palette.bg}
          stroke={palette.ring}
          strokeWidth="2.5"
        />
        <path
          d="M24 6.5L39.5 11.4V24.8C39.5 34.4 32.7 41.8 24 45.1C15.3 41.8 8.5 34.4 8.5 24.8V11.4L24 6.5Z"
          fill="none"
          stroke={palette.accent}
          strokeWidth="1.25"
          strokeOpacity="0.8"
        />
        {crest === 'arsenal' ? (
          <g fill="#FFFFFF">
            <rect x="14" y="21" width="18" height="4" rx="1.5" />
            <circle cx="18" cy="27" r="4.2" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
            <circle cx="18" cy="27" r="1.4" fill="#D4AF37" />
            <path d="M31 20L35 19.5V26.5L31 26Z" fill="#D4AF37" />
          </g>
        ) : (
          <text
            x="24"
            y="29"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="0.5"
          >
            {palette.initials}
          </text>
        )}
      </svg>
    </div>
  );
}
