import Image from 'next/image';

import { ArchivedArt } from '@/components/art/archived-art';
import { BrowserMock } from '@/components/art/browser-mock';
import { DashboardMock } from '@/components/art/dashboard-mock';
import { PhoneMock } from '@/components/art/phone-mock';
import { SketchArt } from '@/components/art/sketch-art';
import { WireframeArt } from '@/components/art/wireframe-art';
import type { Project } from '@/content/projects';

/** A real screenshot in the same browser frame as the placeholder artwork, or a dark terminal window. */
function BrowserFrame({ src, alt, terminal }: { src: string; alt: string; terminal?: boolean }) {
  return (
    <div
      className={`overflow-hidden rounded-xl border ${terminal ? 'border-grey-700 bg-grey-900' : 'border-grey-300 bg-white'}`}
    >
      <div
        className={`flex h-8 items-center gap-1.5 px-3.5 ${terminal ? 'bg-grey-800' : 'bg-grey-100'}`}
      >
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className={`size-2 rounded-full ${terminal ? 'bg-grey-600' : 'bg-grey-400'}`}
          />
        ))}
      </div>
      <div className="relative aspect-480/304">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(width >= 48rem) 800px, 100vw"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

/**
 * Picture for a project card, on a 384 x 220 stage.
 * Uses the project's cover if it has one. Otherwise the artwork follows the
 * status, so unfinished work never looks finished.
 */
export function CardArt({ project }: { project: Project }) {
  const { cover, status, category, name, terminal } = project;
  if (cover) {
    return (
      <Image
        src={cover}
        alt={`${name} preview`}
        fill
        sizes="400px"
        className={terminal ? 'object-contain' : 'object-cover object-top'}
      />
    );
  }
  if (status === 'Planned') {
    return <SketchArt className="w-full" />;
  }
  if (status === 'Archived') {
    return <ArchivedArt className="w-full" />;
  }
  if (status === 'In progress') {
    return <WireframeArt className="w-full" />;
  }

  const frame = 'relative aspect-[384/220] overflow-hidden';
  if (category === 'Mobile app') {
    return (
      <div className={`${frame} bg-orange-50`}>
        <PhoneMock className="absolute top-[13%] left-[30%] w-2/5" />
      </div>
    );
  }
  return category === 'Website' ? (
    <div className={`${frame} bg-primary-50`}>
      <BrowserMock className="absolute top-[14.5%] left-[9.4%] w-[81.3%]" />
    </div>
  ) : (
    <div className={`${frame} bg-blue-50`}>
      <DashboardMock className="absolute top-[14.5%] left-[9.4%] w-[81.3%]" />
    </div>
  );
}

/** Background that continues behind the card artwork. */
export function cardArtBackground({ status, category, terminal }: Project) {
  if (terminal) {
    return 'bg-grey-900';
  }
  if (status === 'Planned') {
    return 'bg-grey-50';
  }
  if (status === 'Archived') {
    return 'bg-grey-100';
  }
  if (status === 'In progress' || category === 'Website') {
    return 'bg-primary-50';
  }
  return category === 'Mobile app' ? 'bg-orange-50' : 'bg-blue-50';
}

/** Large picture at the top of a project page. */
export function HeroArt({ project }: { project: Project }) {
  if (project.heroImage) {
    return (
      <div className="relative aspect-500/452">
        <Image
          src={project.heroImage}
          alt={`${project.name} screens`}
          fill
          sizes="(width >= 48rem) 552px, 85vw"
          className="object-contain"
        />
      </div>
    );
  }
  if (project.cover) {
    return (
      <BrowserFrame
        src={project.cover}
        alt={`${project.name} main screen`}
        terminal={project.terminal}
      />
    );
  }
  if (project.status === 'Completed') {
    return project.category === 'Custom software' ? (
      <DashboardMock className="w-full" />
    ) : (
      <BrowserMock className="w-full" />
    );
  }
  return (
    <div className="overflow-hidden rounded-2xl border border-grey-300">
      <CardArt project={project} />
    </div>
  );
}
