import Image from 'next/image';

import { about, workHistory } from '@/content/about';
import { site } from '@/content/site';

import { SkillsSection } from './skills-section';

function Photo() {
  return (
    <div className="relative aspect-440/516 overflow-hidden rounded-2xl border border-grey-200 bg-white xl:row-span-2">
      {site.photo ? (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[url(/art/splash-photo-light.svg)] bg-cover"
          />
          <Image
            src={site.photo}
            alt="Portrait of the software engineer behind Owlev Builds"
            fill
            sizes="(width >= 48rem) 440px, 100vw"
            className="object-cover"
          />
        </>
      ) : (
        <>
          <div aria-hidden="true" className="ink-photo absolute inset-0" />
          <svg
            viewBox="0 0 440 516"
            fill="none"
            className="absolute inset-0 size-full"
            aria-hidden="true"
          >
            <path
              d="M76 516C76 406 138 364 220 364S364 406 364 516Z"
              fill="var(--color-primary-300)"
            />
            <circle
              cx="220"
              cy="256"
              r="84"
              fill="var(--color-primary-200)"
              stroke="var(--color-primary-500)"
              strokeWidth="12"
            />
          </svg>
          <span className="absolute bottom-4 left-4 rounded-md bg-white px-3 py-1 text-sm text-grey-700 xl:bottom-6 xl:left-6">
            Your photo
          </span>
        </>
      )}
    </div>
  );
}

function WorkHistory() {
  return (
    <section aria-labelledby="work-title" className="ink-band mt-7 md:mt-9 xl:mt-16.5">
      <div className="shell pt-28 pb-24 md:pt-30.5 md:pb-26 xl:py-[max(120px,8.34vw)]">
        <h3 id="work-title" className="type-h2">
          Work history
        </h3>
        {/* Phone and tablet: line down the left. Desktop: line across the top. */}
        <ol className="relative mt-5 grid gap-4 md:mt-7 xl:mt-6.75 xl:grid-cols-3 xl:gap-6 xl:before:absolute xl:before:top-2.25 xl:before:right-0 xl:before:left-2 xl:before:h-0.5 xl:before:bg-primary-200">
          {workHistory.map((job) => (
            <li
              key={job.company}
              className="relative pl-9 not-last:before:absolute not-last:before:top-3 not-last:before:-bottom-10 not-last:before:left-2.25 not-last:before:w-0.5 not-last:before:bg-primary-200 xl:pt-7.75 xl:pl-0 xl:before:hidden"
            >
              <span
                aria-hidden="true"
                className={`absolute top-1 left-0 size-5 rounded-full border-2 border-primary-500 xl:top-0 ${
                  job.current ? 'bg-primary-500' : 'bg-white'
                }`}
              />
              <p className="text-[16px]/[26px] text-grey-700">{job.period}</p>
              <h4 className="mt-1.5 font-heading text-[22px]/[28px] font-bold tracking-[-0.01em] md:text-[24px]/[30px]">
                {job.role}
              </h4>
              <p className="mt-0.5 text-[17px]/[24px] font-semibold text-primary-500 max-md:max-w-60 md:text-[18px]/[26px]">
                {job.company}
              </p>
              <p className="mt-1.5 text-[16px]/[26px] text-grey-700 xl:max-w-77.5">
                {job.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="overflow-hidden bg-grey-50 pt-14 md:pt-20 xl:pt-24"
    >
      <div className="shell grid gap-y-8 md:grid-cols-[280px_1fr] md:gap-x-10 xl:grid-cols-[440px_1fr] xl:grid-rows-[auto_1fr] xl:gap-x-22 xl:gap-y-3">
        <Photo />
        <div className="md:self-center xl:self-start">
          <h2 id="about-title" className="type-h1 xl:-mt-1">
            About me
          </h2>
          <p className="mt-3 text-[18px]/[28px] font-semibold md:text-[20px]/[30px]">
            {about.intro}
          </p>
        </div>
        <div className="type-body space-y-3.5 text-grey-700 max-md:-mt-5 md:col-span-2 xl:col-span-1 xl:col-start-2">
          {about.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="font-semibold text-primary-500">{about.closing}</p>
        </div>
      </div>
      <WorkHistory />
      <SkillsSection />
    </section>
  );
}
