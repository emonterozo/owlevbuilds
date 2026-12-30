import type { ReactNode } from 'react';

/**
 * A round icon with a curved link down to the next one.
 * Place it in a positioned list item; the link fills the item's height.
 */
export function LinkedCircle({
  children,
  index,
  last,
  className,
  linkClassName,
}: {
  children: ReactNode;
  index: number;
  last: boolean;
  className: string;
  linkClassName: string;
}) {
  const bendsLeft = index % 2 === 0;
  return (
    <div
      className={`relative flex shrink-0 justify-center self-stretch ${linkClassName}`}
      aria-hidden="true"
    >
      {!last && (
        <div className="absolute inset-x-0 top-5 -bottom-5">
          <svg
            viewBox="0 0 20 100"
            preserveAspectRatio="none"
            fill="none"
            className="mx-auto h-full w-5"
          >
            <path
              d={bendsLeft ? 'M10 0Q2 50 10 100' : 'M10 0Q18 50 10 100'}
              stroke="currentColor"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <span
            className={`absolute top-1/2 left-1/2 size-2 -translate-1/2 rounded-full bg-current ${
              bendsLeft ? '-ml-1' : 'ml-1'
            }`}
          />
        </div>
      )}
      <span className={`relative flex items-center justify-center rounded-full ${className}`}>
        {children}
      </span>
    </div>
  );
}
