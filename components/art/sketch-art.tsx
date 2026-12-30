/** Dashed sketch for a project that has not started. */
export function SketchArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 384 220" fill="none" className={className} aria-hidden="true">
      <rect x="0" y="0" width="384" height="220" rx="0" fill="var(--color-grey-50)" />
      <g>
        <rect
          x="48"
          y="36"
          width="288"
          height="220"
          rx="12"
          fill="none"
          stroke="var(--color-grey-500)"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <path
          d="M48 70H336M128 70V220"
          fill="none"
          stroke="var(--color-grey-500)"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <rect
          x="64"
          y="88"
          width="46"
          height="9"
          rx="4"
          fill="none"
          stroke="var(--color-grey-500)"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <rect
          x="64"
          y="112"
          width="34"
          height="9"
          rx="4"
          fill="none"
          stroke="var(--color-grey-500)"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <rect
          x="64"
          y="136"
          width="42"
          height="9"
          rx="4"
          fill="none"
          stroke="var(--color-grey-500)"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <rect
          x="64"
          y="160"
          width="28"
          height="9"
          rx="4"
          fill="none"
          stroke="var(--color-grey-500)"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <rect
          x="146"
          y="88"
          width="84"
          height="14"
          rx="4"
          fill="none"
          stroke="var(--color-grey-500)"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <rect
          x="146"
          y="118"
          width="80"
          height="56"
          rx="8"
          fill="none"
          stroke="var(--color-grey-500)"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <rect
          x="238"
          y="118"
          width="80"
          height="56"
          rx="8"
          fill="none"
          stroke="var(--color-grey-500)"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <rect
          x="146"
          y="188"
          width="172"
          height="10"
          rx="4"
          fill="none"
          stroke="var(--color-grey-500)"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
      </g>
    </svg>
  );
}
