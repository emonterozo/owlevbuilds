import Image from 'next/image';
import { Fragment } from 'react';

import { BrowserMock } from '@/components/art/browser-mock';
import { DashboardMock } from '@/components/art/dashboard-mock';
import { PhoneMock } from '@/components/art/phone-mock';
import { SplashHero } from '@/components/splash-hero';
import { StatusBadge, TechnologyTags } from '@/components/ui/badges';
import { Button, TextLink } from '@/components/ui/button';
import { areaIcons, CheckIcon, PlannedIcon } from '@/components/ui/icons';
import { LinkedCircle } from '@/components/ui/linked-circle';
import type { Project } from '@/content/projects';

import { HeroArt } from './project-art';

function Heading({ project }: { project: Project }) {
  return (
    <SplashHero
      picture={
        <div className="relative mx-auto w-[84.5%] max-w-138 pt-34.75 pb-14 md:pt-42.25 md:pb-18 xl:absolute xl:top-31.5 xl:right-[max(var(--gutter)-24px,50%-579px)] xl:w-124.75 xl:p-0">
          <HeroArt project={project} />
        </div>
      }
    >
      <div className="max-w-150 pt-3.5 md:pt-8.5 xl:max-w-117.5 xl:pt-21">
        <TextLink href="/projects">Back to all projects</TextLink>
        <div className="mt-6 flex items-center gap-3 md:mt-10.5">
          <StatusBadge status={project.status} />
          <span className="text-sm text-primary-100">{project.category}</span>
        </div>
        <h1 className="mt-2 font-heading text-[clamp(36px,10.8vw,42px)]/[1.14] font-extrabold tracking-tight md:mt-3.5 md:text-[56px]/[62px] xl:text-[60px]/[66px]">
          {project.name}
        </h1>
        <p className="mt-3 text-[18px]/[28px] text-primary-100 md:mt-4 md:text-[20px]/[30px]">
          {project.intro}
        </p>
        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-6 flex items-center gap-6">
            {project.liveUrl && (
              <Button href={project.liveUrl} variant="light" label="Live demo (opens in a new tab)">
                Live demo
              </Button>
            )}
            {project.githubUrl && (
              <TextLink
                href={project.githubUrl}
                label="GitHub (opens in a new tab)"
                className="h-12"
              >
                GitHub
              </TextLink>
            )}
          </div>
        )}
      </div>
    </SplashHero>
  );
}

function Overview({ project }: { project: Project }) {
  return (
    <section
      aria-labelledby="overview-title"
      className="shell grid gap-y-10 bg-white pt-14 pb-16 md:pt-21 md:pb-22 xl:grid-cols-[1fr_456px] xl:gap-x-26"
    >
      <div>
        <h2 id="overview-title" className="type-h2">
          Overview
        </h2>
        <h3 className="type-h3 mt-4 md:mt-6">The problem</h3>
        <p className="type-body mt-2 text-grey-700">{project.problem}</p>
        <h3 className="type-h3 mt-6 md:mt-7">
          {project.status === 'Planned' ? 'The idea' : 'The solution'}
        </h3>
        <p className="type-body mt-2 text-grey-700">{project.solution}</p>
      </div>
      <dl className="self-start rounded-2xl border border-grey-200 px-5.75 py-6 md:px-7.75 md:py-7">
        <div className="border-b border-grey-200 pb-5">
          <dt className="mb-2 text-sm text-grey-700">Status</dt>
          <dd className="flex">
            <StatusBadge status={project.status} />
          </dd>
        </div>
        <div className="border-b border-grey-200 py-5">
          <dt className="mb-1 text-sm text-grey-700">Category</dt>
          <dd className="font-semibold">{project.category}</dd>
        </div>
        <div className="pt-5">
          <dt className="mb-2.5 text-sm text-grey-700">Technologies</dt>
          <dd>
            <TechnologyTags items={project.technologies} />
          </dd>
        </div>
      </dl>
    </section>
  );
}

function Features({ project }: { project: Project }) {
  // Only finished work gets a finished-looking picture, and a terminal tool has no phone screen.
  const showPhone =
    Boolean(project.phoneImage) || (project.status === 'Completed' && !project.terminal);
  const FeatureIcon = project.status === 'Planned' ? PlannedIcon : CheckIcon;
  return (
    <section
      aria-labelledby="features-title"
      className={`relative pt-14 md:pt-22 ${showPhone ? 'md:min-h-154 xl:min-h-174' : ''}`}
    >
      <div className="shell">
        <h2 id="features-title" className="type-h2">
          {project.status === 'Planned' ? 'Planned features' : 'Main features'}
        </h2>
        <ul className={`mt-7 md:mt-10 ${showPhone ? 'md:w-[48%] xl:w-115' : 'max-w-160'}`}>
          {project.features.map(({ title, description }, index) => (
            <li key={title} className="flex gap-5">
              <LinkedCircle
                index={index}
                last={index === project.features.length - 1}
                className="size-11 bg-primary-500 text-white"
                linkClassName="text-primary-200"
              >
                <FeatureIcon className="size-5" />
              </LinkedCircle>
              <div className="pb-6">
                <h3 className="type-h3">{title}</h3>
                <p className="text-[16px]/[26px] text-grey-700">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {showPhone && (
        <div className="relative h-155 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-1/2">
          <div
            aria-hidden="true"
            className="ink-blob absolute top-0 right-0 h-154.75 w-108 -scale-x-100 md:top-14 md:h-135 md:w-[90%] xl:top-3 xl:h-165.5 xl:w-full"
          />
          {project.phoneImage ? (
            <div className="absolute top-19.5 right-8.75 w-60 md:top-31.5 md:right-9.5 md:w-51.5 xl:top-23.5 xl:right-[max(var(--gutter)+30px,100%-570px)] xl:w-63.5 aspect-254/522">
              <Image
                src={project.phoneImage}
                alt={`${project.name} screen`}
                fill
                sizes="254px"
                className="object-contain"
              />
            </div>
          ) : (
            <PhoneMock className="absolute top-19.5 right-8.75 w-60 md:top-31.5 md:right-9.5 md:w-51.5 xl:top-23.5 xl:right-[max(var(--gutter)+30px,100%-570px)] xl:w-63.5" />
          )}
        </div>
      )}
    </section>
  );
}

function HowItsBuilt({ content }: { content: NonNullable<Project['howItsBuilt']> }) {
  return (
    <section aria-labelledby="built-title" className="ink-band mt-8">
      <div className="shell gap-20 pt-28 pb-26 md:pt-31.5 md:pb-28 xl:grid xl:pt-[max(126px,8.75vw)] xl:pb-[max(112px,7.8vw)] xl:grid-cols-[500px_1fr]">
        <div>
          <h2 id="built-title" className="type-h2">
            How it’s built
          </h2>
          <p className="type-body mt-3 text-grey-700 md:mt-5">{content.description}</p>
        </div>
        <ol className="mx-auto mt-6 flex max-w-150 items-start md:mt-9 xl:mt-1 xl:w-full xl:max-w-137.5">
          {content.parts.map(({ label, icon }, index) => {
            const PartIcon = areaIcons[icon];
            return (
              <Fragment key={label}>
                {index > 0 && (
                  <li
                    aria-hidden="true"
                    className="relative h-21.5 min-w-4 grow text-primary-200 md:h-28"
                  >
                    <svg
                      viewBox="0 0 100 20"
                      preserveAspectRatio="none"
                      fill="none"
                      className="absolute top-1/2 h-5 w-full -translate-y-1/2"
                    >
                      <path
                        d={index % 2 ? 'M0 10Q50 -2 100 10' : 'M0 10Q50 22 100 10'}
                        stroke="currentColor"
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                    <span
                      className={`absolute left-1/2 size-2.5 -translate-1/2 rounded-full bg-current ${
                        index % 2 ? 'top-[calc(50%-6px)]' : 'top-[calc(50%+6px)]'
                      }`}
                    />
                  </li>
                )}
                <li className="flex w-22 shrink-0 flex-col items-center gap-3 md:w-28">
                  <span className="flex size-22 items-center justify-center rounded-full border-[1.5px] border-primary-200 bg-white text-primary-500 md:size-28">
                    <PartIcon className="size-8 md:size-10" />
                  </span>
                  <span className="font-semibold whitespace-nowrap">{label}</span>
                </li>
              </Fragment>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Screenshots({ project }: { project: Project }) {
  const frame = 'relative overflow-hidden rounded-2xl border border-grey-200';
  const large = `${frame} col-span-2 aspect-[792/520] xl:col-span-1 xl:row-span-2`;
  const small = `${frame} aspect-[163/179] md:aspect-[336/242] xl:aspect-auto`;
  const shots = project.screenshots;
  // Terminal text needs width, so on phone these stack and keep their left edge.
  const terminalLarge = `${large} bg-grey-900 max-md:aspect-square`;
  const terminalSmall = `${frame} bg-grey-900 col-span-2 aspect-[562/363] md:col-span-1 xl:aspect-auto`;
  const largeShot = project.terminal ? terminalLarge : large;
  const smallShot = project.terminal ? terminalSmall : small;

  return (
    <section aria-labelledby="screenshots-title" className="shell pt-6 md:pt-9">
      <h2 id="screenshots-title" className="type-h2">
        Screenshots
      </h2>
      <div className="mt-4 grid grid-cols-2 gap-4 md:mt-7 xl:grid-cols-[792fr_384fr] xl:gap-6">
        {shots ? (
          shots.map(({ src, alt }, index) => (
            <div key={src} className={index % 3 === 0 ? largeShot : `${smallShot} xl:min-h-62`}>
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(width >= 80rem) 792px, 100vw"
                className={`object-cover ${project.terminal ? 'object-top-left' : 'object-top'}`}
              />
            </div>
          ))
        ) : (
          <>
            <div className={`${large} bg-primary-50`}>
              <BrowserMock className="absolute top-1/2 left-1/2 w-[82%] -translate-1/2" />
            </div>
            <div className={`${small} bg-blue-50`}>
              <DashboardMock className="absolute top-1/2 left-1/2 w-[84%] -translate-1/2 xl:w-[70%]" />
            </div>
            <div className={`${small} bg-orange-50`}>
              <PhoneMock className="absolute top-[13%] left-1/2 w-[76%] -translate-x-1/2 md:top-[10%] md:w-[60%] xl:top-[11%] xl:w-1/2" />
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function NextProject({ project }: { project: Project }) {
  return (
    <div className="shell pt-12 pb-8 md:pt-18 md:pb-12">
      <div className="rounded-2xl border border-grey-200 bg-white px-5.75 py-5 md:flex md:items-center md:justify-between md:px-7.75 md:py-7.5">
        <div>
          <p className="text-sm text-grey-700">Next project</p>
          <p className="mt-1 font-heading text-[24px]/[32px] font-bold tracking-[-0.01em]">
            {project.name}
          </p>
        </div>
        <Button
          href={`/projects/${project.slug}`}
          className="max-md:mt-4"
          label={`View project: ${project.name}`}
        >
          View project
        </Button>
      </div>
    </div>
  );
}

/** One layout for every project. Sections without content are left out. */
export function ProjectPage({ project, next }: { project: Project; next?: Project }) {
  const showScreenshots = project.screenshots?.length || project.status === 'Completed';
  return (
    <article className="overflow-hidden bg-grey-50">
      <Heading project={project} />
      <Overview project={project} />
      <Features project={project} />
      {project.howItsBuilt && <HowItsBuilt content={project.howItsBuilt} />}
      {showScreenshots && <Screenshots project={project} />}
      {next && <NextProject project={next} />}
    </article>
  );
}
