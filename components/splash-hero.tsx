import type { ReactNode } from 'react';

/**
 * Top of the homepage and of each project page.
 * Phone and tablet: text on teal, with the picture under the dripping edge.
 * Desktop: text on the left splash, with the picture on the right.
 */
export function SplashHero({ children, picture }: { children: ReactNode; picture: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-grey-50 xl:h-[640px]">
      <div aria-hidden="true" className="absolute inset-0 hidden xl:block">
        <div className="absolute inset-y-0 left-0 w-[max(0px,50%-719px)] bg-primary-500" />
        <div className="ink-side absolute inset-y-0 left-[max(var(--gutter)-120px,50%-720px)] w-[1440px]" />
      </div>
      <div className="on-teal relative bg-primary-500 pb-3 text-white md:pb-5 xl:bg-transparent xl:pb-0">
        <div className="shell">{children}</div>
      </div>
      <div className="pointer-events-none relative xl:absolute xl:inset-0">
        <div
          aria-hidden="true"
          className="ink-drip absolute inset-x-0 -top-px [--drip-x:47.6%] md:[--drip-x:62.5%] xl:hidden"
        />
        {picture}
      </div>
    </section>
  );
}
