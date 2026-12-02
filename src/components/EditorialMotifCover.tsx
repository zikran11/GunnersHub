export function EditorialMotifCover({ title }: { title: string }) {
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#09152E] p-6 text-white"
      role="img"
      aria-label={title}
    >
      <svg
        viewBox="0 0 400 260"
        className="absolute inset-0 h-full w-full opacity-30"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect x="20" y="20" width="360" height="220" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
        <line x1="200" y1="20" x2="200" y2="240" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="200" cy="130" r="36" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
        <rect x="20" y="75" width="54" height="110" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
        <rect x="326" y="75" width="54" height="110" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
        <path
          d="M110 170 Q 175 115 245 125 T 335 88"
          fill="none"
          stroke="#EF0107"
          strokeWidth="3"
          strokeDasharray="6 4"
        />
        <circle cx="110" cy="170" r="6" fill="#D4AF37" />
        <circle cx="245" cy="125" r="6" fill="#EF0107" />
        <circle cx="335" cy="88" r="6" fill="#D4AF37" />
      </svg>

      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-xs font-medium tracking-wider text-[#D4AF37] uppercase">
          Tactical Board · 4-3-3
        </span>
        <span className="h-1.5 w-10 bg-[#EF0107]" aria-hidden="true" />
      </div>

      <div className="relative z-10 mt-auto">
        <p className="font-display text-2xl leading-tight font-bold tracking-tight text-white">
          Matchday Analysis
        </p>
      </div>
    </div>
  );
}
