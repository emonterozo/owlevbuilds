'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { site } from '@/content/site';
import { toolIcon } from '@/content/tools';

import { ExternalIcon, LogoIcon, MenuIcon } from './ui/icons';
import { Logo } from './ui/logo';

function GitHubButton({ className = '' }: { className?: string }) {
  return (
    <a
      href={site.github.url}
      target="_blank"
      rel="noreferrer"
      className={`items-center justify-center rounded-lg border border-grey-400 bg-white px-4 font-semibold text-primary-500 transition-colors hover:border-primary-500 hover:bg-primary-50 active:bg-primary-100 ${className}`}
    >
      <LogoIcon path={toolIcon('GitHub')} className="mr-2 size-4.5" />
      GitHub
      <ExternalIcon className="ml-2.5 size-4" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  const onProjects = pathname.startsWith('/projects');
  const links = [
    { label: 'Projects', href: onProjects ? '/projects' : '/#projects', current: onProjects },
    { label: 'About', href: '/#about', current: false },
    { label: 'Contact', href: '#contact', current: false },
  ];

  useEffect(() => {
    if (!open) {
      return;
    }
    const close = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') {
        return;
      }
      setOpen(false);
      menuButton.current?.focus();
    };
    // The menu only exists below the tablet breakpoint.
    const tablet = window.matchMedia('(width >= 48rem)');
    const closeOnTablet = () => setOpen(false);
    document.addEventListener('keydown', close);
    tablet.addEventListener('change', closeOnTablet);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', close);
      tablet.removeEventListener('change', closeOnTablet);
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-grey-200 bg-white">
      <div className="shell flex h-15.75 items-center justify-between md:h-17.75 xl:h-19.75">
        <Link href="/" onClick={() => setOpen(false)} className="flex rounded-sm">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden h-full items-center gap-7 md:flex xl:gap-8">
          {links.map(({ label, href, current }) => (
            <Link
              key={label}
              href={href}
              aria-current={current ? 'page' : undefined}
              className="relative flex h-full items-center font-semibold text-grey-800 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.75 after:rounded-full hover:text-primary-500 aria-[current=page]:after:bg-primary-500"
            >
              {label}
            </Link>
          ))}
          <GitHubButton className="flex h-11" />
        </nav>

        <button
          ref={menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="phone-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
          className="flex size-11 items-center justify-center rounded-lg text-primary-500 active:bg-primary-50 md:hidden"
        >
          <MenuIcon open={open} className="size-6" />
        </button>
      </div>

      <div
        id="phone-menu"
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-white px-6 pt-4 pb-8 md:hidden"
      >
        <nav aria-label="Phone menu">
          {links.map(({ label, href, current }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={current ? 'page' : undefined}
              className="flex h-16 items-center border-b border-grey-200 text-xl font-semibold text-grey-900 aria-[current=page]:text-primary-500"
            >
              {label}
            </Link>
          ))}
          <GitHubButton className="mt-8 flex h-12 w-full" />
        </nav>
      </div>
    </header>
  );
}
