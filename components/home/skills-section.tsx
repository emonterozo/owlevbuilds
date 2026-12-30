import { areaIcons } from '@/components/ui/icons';
import { LinkedCircle } from '@/components/ui/linked-circle';

import { ToolCluster } from './tool-cluster';

const areas = [
  { name: 'Mobile development', Icon: areaIcons.mobile },
  { name: 'Web development', Icon: areaIcons.web },
  { name: 'Backend development', Icon: areaIcons.backend },
  { name: 'CI/CD', Icon: areaIcons.cicd },
];

export function SkillsSection() {
  return (
    <section
      aria-labelledby="skills-title"
      className="relative -mt-2.5 pb-10 md:min-h-162.5 md:pb-0 xl:-mt-5.5 xl:min-h-187"
    >
      <div
        aria-hidden="true"
        className="ink-blob absolute top-0 left-0 h-158.5 w-111.5 md:w-[56.25%] xl:h-180 xl:w-[max(var(--gutter)+600px,57.5%-108px)]"
      />
      <div className="shell relative pt-37.5 text-white md:w-1/2 xl:w-full xl:pt-40.5">
        <h3
          id="skills-title"
          className="font-heading text-[28px]/[36px] font-bold tracking-[-0.01em] xl:text-[32px]/[40px]"
        >
          Skills and tools
        </h3>
        <p className="mt-2 text-[16px]/[26px] text-primary-100 xl:mt-3 xl:max-w-70 xl:text-[18px]/[28px]">
          <span className="[@media(hover:hover)]:hidden">Tap a circle to see its name.</span>
          <span className="hidden [@media(hover:hover)]:inline">
            Hover over a circle, or tap it, to see its name.
          </span>
        </p>
        <ul className="mt-6 xl:mt-7">
          {areas.map(({ name, Icon }, index) => (
            <li key={name} className="flex h-15.5 gap-3.5 xl:h-19 xl:gap-5">
              <LinkedCircle
                index={index}
                last={index === areas.length - 1}
                className="size-11 bg-white text-primary-500 xl:size-14"
                linkClassName="text-primary-300"
              >
                <Icon className="size-5 xl:size-6" />
              </LinkedCircle>
              <span className="flex h-11 items-center font-heading text-xl font-bold tracking-[-0.01em] xl:h-14 xl:text-2xl">
                {name}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <ToolCluster className="relative mx-auto mt-37.5 w-[calc(100%-32px)] max-w-120 md:absolute md:top-79.25 md:right-[max(var(--gutter)-24px,50%-616px)] min-[1600px]:right-[max(96px,37.5%-436px)] md:mt-0 md:w-[45.5%] md:max-w-155 md:-translate-y-1/2 xl:top-90 xl:w-[min(620px,43vw)]" />
    </section>
  );
}
