import type { ReactNode } from 'react';

type IconProps = { className?: string };

function Icon({
  className = 'size-6',
  strokeWidth = 2,
  children,
}: IconProps & { strokeWidth?: number; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const CheckIcon = ({ className }: IconProps) => (
  <Icon className={className}>
    <path d="M20 6 9 17l-5-5" />
  </Icon>
);

export const ExternalIcon = ({ className }: IconProps) => (
  <Icon className={className}>
    <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </Icon>
);

export const MenuIcon = ({ open, className }: IconProps & { open: boolean }) => (
  <Icon className={className}>
    {open ? <path d="M2 2l20 20M22 2 2 22" /> : <path d="M2 5h20M2 12h20M2 19h20" />}
  </Icon>
);

/* Areas of work and project parts */

export const areaIcons = {
  mobile: ({ className }: IconProps) => (
    <Icon className={className} strokeWidth={1.75}>
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <path d="M12 18h.01" />
    </Icon>
  ),
  web: ({ className }: IconProps) => (
    <Icon className={className} strokeWidth={1.75}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M10 4v4M2 8h20M6 4v4" />
    </Icon>
  ),
  backend: ({ className }: IconProps) => (
    <Icon className={className} strokeWidth={1.75}>
      <rect x="2" y="2" width="20" height="8" rx="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" />
      <path d="M6 6h.01M6 18h.01" />
    </Icon>
  ),
  cicd: ({ className }: IconProps) => (
    <Icon className={className} strokeWidth={1.75}>
      <rect x="3" y="3" width="8" height="8" rx="2" />
      <path d="M7 11v4a2 2 0 0 0 2 2h4" />
      <rect x="13" y="13" width="8" height="8" rx="2" />
    </Icon>
  ),
  database: ({ className }: IconProps) => (
    <Icon className={className} strokeWidth={1.75}>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0" />
    </Icon>
  ),
};

/* Project statuses */

export const CompletedIcon = ({ className }: IconProps) => (
  <Icon className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </Icon>
);

export const InProgressIcon = ({ className }: IconProps) => (
  <Icon className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 18a6 6 0 0 0 0-12v12z" fill="currentColor" />
  </Icon>
);

export const PlannedIcon = ({ className }: IconProps) => (
  <Icon className={className}>
    <path d="M10.1 2.182a10 10 0 0 1 3.8 0M13.9 21.818a10 10 0 0 1-3.8 0M17.609 3.721a10 10 0 0 1 2.69 2.7M2.182 13.9a10 10 0 0 1 0-3.8M20.279 17.609a10 10 0 0 1-2.7 2.69M21.818 10.1a10 10 0 0 1 0 3.8M3.721 6.391a10 10 0 0 1 2.7-2.69M6.391 20.279a10 10 0 0 1-2.69-2.7" />
  </Icon>
);

export const ArchivedIcon = ({ className }: IconProps) => (
  <Icon className={className}>
    <rect x="2" y="3" width="20" height="5" rx="1" />
    <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4" />
  </Icon>
);

/** A technology logo, filled with the current text color. */
export const LogoIcon = ({ path, className = 'size-6' }: IconProps & { path: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
  >
    <path d={path} />
  </svg>
);
