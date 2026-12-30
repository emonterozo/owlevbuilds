import type { CSSProperties } from 'react';

import { HeroDevices } from '@/components/art/hero-devices';
import { SplashHero } from '@/components/splash-hero';
import { Button } from '@/components/ui/button';
import { LogoIcon } from '@/components/ui/icons';
import { toolIcon } from '@/content/tools';

/** Faint logos behind the devices. Desktop position is measured from the devices' top left corner. */
const backdrop = [
  { name: 'React', x: 125, y: -53, size: 82, rotate: 16, show: '' },
  { name: 'JavaScript', x: 251, y: -47, size: 50, rotate: -14, show: 'md:hidden xl:block' },
  { name: 'TypeScript', x: 358, y: -62, size: 56, rotate: 9, show: 'hidden md:block' },
  { name: 'HTML5', x: 91, y: 489, size: 62, rotate: -13, show: 'hidden md:block' },
  { name: 'Python', x: 465, y: -43, size: 62, rotate: -12, show: '' },
  { name: 'Tailwind CSS', x: 230, y: 494, size: 64, rotate: -8, show: '' },
  { name: 'Flutter', x: 368, y: 488, size: 56, rotate: 15, show: '' },
  { name: 'Git', x: 484, y: 488, size: 64, rotate: -10, show: 'hidden md:block' },
  { name: 'Node.js', x: 531, y: 39, size: 58, rotate: 14, show: 'hidden xl:block' },
];

export function HomeHero() {
  return (
    <SplashHero
      picture={
        <div className="relative mx-auto flex max-w-360 flex-col items-center pt-34.5 pb-7 md:pt-42.75 md:pb-6.5 xl:block xl:h-full xl:p-0">
          <div className="relative w-[91%] max-w-142.75 xl:absolute xl:top-25.5 xl:right-[clamp(40px,3.7vw,53px)] xl:w-130.25">
            <HeroDevices className="relative z-10 w-full" />
            <div
              aria-hidden="true"
              className="absolute top-full left-1/2 mt-7 flex w-screen max-w-180 -translate-x-1/2 items-center justify-around px-4 text-primary-100 md:mt-9 xl:inset-0 xl:m-0 xl:block xl:w-auto xl:max-w-none xl:translate-x-0 xl:p-0"
            >
              {backdrop.map(({ name, x, y, size, rotate, show }, index) => (
                <span
                  key={name}
                  className={`backdrop-bounce block size-[calc(var(--size)*0.62)] md:size-[calc(var(--size)*0.82)] xl:absolute xl:top-(--y) xl:left-(--x) xl:size-(--size) xl:-translate-1/2 ${show}`}
                  style={
                    {
                      '--x': `${x}px`,
                      '--y': `${y}px`,
                      '--size': `${size}px`,
                      '--tilt': `${rotate}deg`,
                      '--bounce-time': `${4.6 + ((index * 5) % 9) * 0.3}s`,
                      '--bounce-start': `${index * -1.7}s`,
                    } as CSSProperties
                  }
                >
                  <LogoIcon path={toolIcon(name)} className="size-full rotate-(--tilt)" />
                </span>
              ))}
            </div>
          </div>
          {/* Keeps room for the row of logos on phone and tablet. */}
          <div className="h-18 md:h-23 xl:hidden" />
        </div>
      }
    >
      <div className="max-w-150 pt-13 md:pt-15 xl:max-w-120 xl:pt-26">
        <h1 className="type-display">
          Building Ideas
          <br />
          Into Software.
        </h1>
        <p className="mt-4 text-[18px]/[28px] font-semibold md:mt-6 md:text-[20px]/[30px]">
          I’m a software engineer who builds websites, mobile apps and custom software.
        </p>
        <p className="type-body mt-2.5 text-primary-100">
          I take projects from a first idea through design and development to a finished product
          people can use. Take a look at what I’ve built, how each project works and the
          technologies behind it.
        </p>
        <div className="mt-5 flex flex-wrap gap-3 md:mt-6 xl:mt-8">
          <Button href="/#projects" variant="light">
            View projects
          </Button>
          <Button href="/#about" variant="outlineOnTeal">
            About me
          </Button>
        </div>
      </div>
    </SplashHero>
  );
}
