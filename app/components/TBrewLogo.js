export default function TBrewLogo({ size = "md", showCaption = false }) {
  const scales = { sm: 0.6, md: 1, lg: 1.5 };
  const s = scales[size] ?? 1;

  return (
    <div className="flex flex-col items-start">
      <svg
        width={130 * s}
        height={44 * s}
        viewBox="0 0 130 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Steam wisps above the cup */}
        <path d="M18 10 Q16 6 18 2" stroke="#fb923c" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.7" />
        <path d="M22 10 Q20 5 22 1" stroke="#fdba74" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.9" />
        <path d="M26 10 Q24 6 26 2" stroke="#fb923c" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.7" />

        {/* Cup body */}
        <rect x="12" y="12" width="22" height="16" rx="2" fill="#f97316" />

        {/* Cup taper at bottom */}
        <path d="M14 28 L16 36 H28 L30 28 Z" fill="#ea580c" />

        {/* Cup base plate */}
        <rect x="13" y="36" width="18" height="3" rx="1.5" fill="#c2410c" />

        {/* Handle */}
        <path d="M34 17 Q41 17 41 22 Q41 27 34 27" stroke="#fb923c" strokeWidth="2.5" fill="none" strokeLinecap="round" />

        {/* Liquid highlight inside cup */}
        <ellipse cx="23" cy="14" rx="8" ry="2.5" fill="#fdba74" opacity="0.5" />

        {/* Letter T in cup */}
        <text x="23" y="26" textAnchor="middle" fontFamily="Georgia, serif" fontSize="11" fontWeight="bold" fill="white" opacity="0.95">T</text>

        {/* BREW wordmark */}
        <text
          x="48"
          y="30"
          fontFamily="'Georgia', serif"
          fontSize="22"
          fontWeight="bold"
          fill="white"
          letterSpacing="3"
        >
          BREW
        </text>

        {/* Orange accent underline */}
        <rect x="48" y="33" width="78" height="2" rx="1" fill="#f97316" />

        {/* Dot accent on the i of BREW */}
        <circle cx="125" cy="15" r="3" fill="#f97316" />

        {/* Tagline */}
        <text
          x="48"
          y="12"
          fontFamily="'Georgia', serif"
          fontSize="7"
          fill="#fb923c"
          letterSpacing="2"
        >
          TASTE · THE · BREW
        </text>
      </svg>

      {showCaption && (
        <p className="text-[10px] tracking-[4px] text-orange-400/70 uppercase mt-1 pl-0.5">
          Where East Meets West
        </p>
      )}
    </div>
  );
}
