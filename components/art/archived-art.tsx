/** Grey layout for a project that is no longer maintained. */
export function ArchivedArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 384 220" fill="none" className={className} aria-hidden="true">
      <rect x="0" y="0" width="384" height="220" rx="0" fill="var(--color-grey-100)" />
      <rect
        x="48.5"
        y="36.5"
        width="287"
        height="220"
        rx="12"
        fill="var(--color-grey-50)"
        stroke="var(--color-grey-300)"
      />
      <rect x="49" y="70" width="286" height="1" rx="0" fill="var(--color-grey-300)" />
      <circle cx="66" cy="53.5" r="4" fill="var(--color-grey-300)" />
      <circle cx="79" cy="53.5" r="4" fill="var(--color-grey-300)" />
      <circle cx="92" cy="53.5" r="4" fill="var(--color-grey-300)" />
      <g>
        <rect x="66" y="90" width="110" height="12" rx="4" fill="var(--color-grey-500)" />
        <rect x="66" y="112" width="84" height="8" rx="4" fill="var(--color-grey-300)" />
        <rect x="66" y="134" width="52" height="18" rx="5" fill="var(--color-grey-500)" />
        <rect x="196" y="88" width="122" height="70" rx="8" fill="var(--color-grey-200)" />
        <path d="M196 158L230 116L254 140L276 112L310 158Z" fill="var(--color-grey-400)" />
        <rect x="66" y="174" width="78" height="60" rx="8" fill="var(--color-grey-200)" />
        <rect x="154" y="174" width="78" height="60" rx="8" fill="var(--color-grey-200)" />
        <rect x="242" y="174" width="78" height="60" rx="8" fill="var(--color-grey-200)" />
      </g>
    </svg>
  );
}
