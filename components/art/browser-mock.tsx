/** Placeholder for a finished website. */
export function BrowserMock({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 340" fill="none" className={className} aria-hidden="true">
      <rect x="0" y="0" width="480" height="340" rx="12" fill="var(--color-white)" />
      <path d="M0 12A12 12 0 0 1 12 0H468A12 12 0 0 1 480 12V36H0Z" fill="var(--color-grey-100)" />
      <circle cx="18" cy="18" r="4" fill="var(--color-grey-400)" />
      <circle cx="31" cy="18" r="4" fill="var(--color-grey-400)" />
      <circle cx="44" cy="18" r="4" fill="var(--color-grey-400)" />
      <rect x="64" y="8" width="402" height="20" rx="6" fill="var(--color-white)" />
      <text
        x="76"
        y="22"
        fontFamily="var(--font-dm-sans)"
        fontSize="11"
        fontWeight="400"
        fill="var(--color-grey-700)"
      >
        {'Your project screenshot'}
      </text>
      <g>
        <rect x="24" y="60" width="24" height="24" rx="6" fill="var(--color-primary-500)" />
        <rect x="58" y="68" width="52" height="8" rx="4" fill="var(--color-grey-300)" />
        <rect x="330" y="68" width="36" height="8" rx="4" fill="var(--color-grey-200)" />
        <rect x="380" y="68" width="28" height="8" rx="4" fill="var(--color-grey-200)" />
        <rect x="420" y="60" width="36" height="24" rx="6" fill="var(--color-primary-500)" />
        <rect x="24" y="104" width="432" height="124" rx="10" fill="var(--color-primary-50)" />
        <rect x="44" y="128" width="150" height="14" rx="4" fill="var(--color-primary-500)" />
        <rect x="44" y="150" width="118" height="14" rx="4" fill="var(--color-primary-500)" />
        <rect x="44" y="178" width="130" height="6" rx="3" fill="var(--color-primary-200)" />
        <rect x="44" y="196" width="64" height="18" rx="5" fill="var(--color-orange-400)" />
        <g>
          <circle cx="396" cy="140" r="15" fill="var(--color-orange-300)" />
          <path d="M232 228L292 160L330 198L368 152L446 228Z" fill="var(--color-primary-300)" />
          <path
            d="M232 228C290 204 350 222 456 200V218A10 10 0 0 1 446 228Z"
            fill="var(--color-primary-500)"
          />
        </g>
        <rect x="24" y="244" width="136" height="52" rx="8" fill="var(--color-green-100)" />
        <rect x="24" y="306" width="72" height="8" rx="4" fill="var(--color-grey-300)" />
        <rect x="172" y="244" width="136" height="52" rx="8" fill="var(--color-blue-100)" />
        <rect x="172" y="306" width="72" height="8" rx="4" fill="var(--color-grey-300)" />
        <rect x="320" y="244" width="136" height="52" rx="8" fill="var(--color-orange-100)" />
        <rect x="320" y="306" width="72" height="8" rx="4" fill="var(--color-grey-300)" />
      </g>
      <rect
        x=".5"
        y=".5"
        width="479"
        height="339"
        rx="11.5"
        fill="none"
        stroke="var(--color-grey-300)"
      />
    </svg>
  );
}
