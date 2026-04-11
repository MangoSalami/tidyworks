export function TidyworksLogo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 340 170"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="TidyWorks Cleaning Services"
    >
      {/* TIDY — bold blue text */}
      <text
        x="0" y="118"
        fontFamily="'Arial Black', Impact, Arial, sans-serif"
        fontSize="108"
        fontWeight="900"
        fill="#1B7FD4"
      >TIDY</text>

      {/* House / rooftop shape in blue (upper-right, above the Y) */}
      <path
        d="M258,4 L310,44 L300,44 L300,82 L276,82 L276,64 L242,64 L242,82 L218,82 L218,44 L208,44 Z"
        fill="#1B7FD4"
      />

      {/* Green checkmark inside the house */}
      <polyline
        points="232,56 251,70 290,38"
        stroke="#4CB848"
        strokeWidth="9"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Sparkle / star on the I of TIDY */}
      <g fill="none" stroke="white" strokeLinecap="round">
        <line x1="72" y1="6"  x2="72" y2="28" strokeWidth="2.5" />
        <line x1="61" y1="17" x2="83" y2="17" strokeWidth="2.5" />
        <line x1="64" y1="9"  x2="80" y2="25" strokeWidth="1.5" />
        <line x1="80" y1="9"  x2="64" y2="25" strokeWidth="1.5" />
      </g>

      {/* Green checkbox before WORKS */}
      <rect x="2" y="128" width="34" height="34" rx="5" fill="#4CB848" />
      <polyline
        points="9,145 17,154 30,136"
        stroke="white"
        strokeWidth="3.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* WORKS — bold green text */}
      <text
        x="44" y="158"
        fontFamily="'Arial Black', Impact, Arial, sans-serif"
        fontSize="52"
        fontWeight="900"
        fill="#4CB848"
        letterSpacing="3"
      >WORKS</text>
    </svg>
  );
}
