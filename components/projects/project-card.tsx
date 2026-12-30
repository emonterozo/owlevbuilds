import { StatusBadge, TechnologyTags } from '@/components/ui/badges';
import { Button, TextLink } from '@/components/ui/button';
import type { Project } from '@/content/projects';

import { CardArt, cardArtBackground } from './project-art';

/** The same two controls on every card: a button and a plain text link. */
export function ProjectActions({
  project,
  onTeal = false,
}: {
  project: Project;
  onTeal?: boolean;
}) {
  return (
    <div className="flex items-center gap-6">
      <Button
        href={`/projects/${project.slug}`}
        variant={onTeal ? 'light' : 'primary'}
        label={`View project: ${project.name}`}
      >
        View project
      </Button>
      {project.githubUrl && (
        <TextLink
          href={project.githubUrl}
          label={`GitHub: ${project.name} (opens in a new tab)`}
          className={onTeal ? 'text-white' : 'text-primary-500'}
        >
          GitHub
        </TextLink>
      )}
    </div>
  );
}

/** Stacked on phone and desktop; picture beside the text on tablet. */
export function ProjectCard({
  project,
  heading: Heading = 'h3',
}: {
  project: Project;
  heading?: 'h2' | 'h3';
}) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-grey-200 bg-white md:min-h-69 md:flex-row xl:flex-col">
      <div
        className={`relative shrink-0 overflow-hidden border-b border-grey-200 max-md:aspect-384/220 md:w-68 md:border-r md:border-b-0 xl:aspect-384/220 xl:w-full xl:border-r-0 xl:border-b ${cardArtBackground(project)}`}
      >
        <div
          className={
            project.cover
              ? 'absolute inset-0'
              : `md:absolute md:bottom-0 md:left-1/2 md:-translate-x-1/2 xl:static xl:w-full xl:translate-x-0 ${
                  project.status === 'Completed' ? 'md:w-76.75' : 'md:w-84.5'
                }`
          }
        >
          <CardArt project={project} />
        </div>
      </div>
      <div className="flex grow flex-col p-5 md:p-6 xl:pt-5.75 xl:pb-5.5">
        <div className="flex items-center justify-between gap-3">
          <StatusBadge status={project.status} />
          <span className="text-sm text-grey-700">{project.category}</span>
        </div>
        <Heading className="type-h3 mt-4 md:mt-3.75">{project.name}</Heading>
        <p className="mt-1 mb-3 text-[16px]/[26px] text-grey-700">{project.summary}</p>
        <TechnologyTags items={project.technologies} />
        <div className="mt-auto pt-5">
          <ProjectActions project={project} />
        </div>
      </div>
    </article>
  );
}
