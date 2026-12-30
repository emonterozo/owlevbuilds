/** Plain layout for a project that is still being built. */
export function WireframeArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 384 220" fill="none" className={className} aria-hidden="true">
      <rect x="0" y="0" width="384" height="220" rx="0" fill="var(--color-primary-50)" />
      <g>
        <rect x="40" y="36" width="9" height="9" rx="2" fill="var(--color-primary-200)" />
        <rect x="62" y="60" width="5" height="5" rx="1" fill="var(--color-primary-300)" />
        <rect x="34" y="84" width="5" height="5" rx="1" fill="var(--color-primary-200)" />
        <rect x="322" y="48" width="7" height="7" rx="2" fill="var(--color-primary-200)" />
        <rect x="344" y="76" width="12" height="12" rx="2" fill="var(--color-primary-200)" />
        <rect x="306" y="92" width="5" height="5" rx="1" fill="var(--color-primary-300)" />
        <rect x="330" y="132" width="5" height="5" rx="1" fill="var(--color-primary-200)" />
        <rect x="56" y="136" width="7" height="7" rx="2" fill="var(--color-primary-200)" />
      </g>
      <rect x="118" y="28" width="148" height="260" rx="24" fill="var(--color-primary-900)" />
      <rect x="124" y="34" width="136" height="248" rx="18" fill="var(--color-white)" />
      <g>
        <rect x="138" y="54" width="60" height="10" rx="4" fill="var(--color-grey-300)" />
        <circle cx="240" cy="59" r="8" fill="var(--color-grey-200)" />
        <rect x="138" y="80" width="108" height="58" rx="8" fill="var(--color-grey-100)" />
        <rect x="138" y="150" width="18" height="18" rx="5" fill="var(--color-grey-200)" />
        <rect x="164" y="155" width="66" height="8" rx="4" fill="var(--color-grey-200)" />
        <rect x="138" y="176" width="18" height="18" rx="5" fill="var(--color-grey-200)" />
        <rect x="164" y="181" width="54" height="8" rx="4" fill="var(--color-grey-200)" />
        <rect x="138" y="202" width="18" height="18" rx="5" fill="var(--color-grey-200)" />
        <rect x="164" y="207" width="74" height="8" rx="4" fill="var(--color-grey-200)" />
      </g>
    </svg>
  );
}
