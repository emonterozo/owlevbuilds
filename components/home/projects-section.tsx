import { HeroArt } from '@/components/projects/project-art';
import { ProjectActions, ProjectCard } from '@/components/projects/project-card';
import { StatusBadge, TechnologyTags } from '@/components/ui/badges';
import { Button } from '@/components/ui/button';
import { CheckIcon } from '@/components/ui/icons';
import { featuredProject, homepageProjects, type Project } from '@/content/projects';

function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="on-teal relative overflow-hidden rounded-2xl bg-grey-50 text-white xl:h-125">
      {/* Phone and tablet: teal rises from below. Desktop: teal comes in from the right. */}
      <div
        aria-hidden="true"
        className="ink-featured absolute inset-y-0 right-0 hidden w-300 -scale-x-100 xl:block"
      />
      <div className="relative pt-7 md:pt-11 xl:absolute xl:top-23.5 xl:left-11 xl:w-110.5 xl:pt-0">
        <div
          aria-hidden="true"
          className="ink-drip absolute inset-x-0 -bottom-px -scale-y-100 [--drip-scale:0.75] [--drip-x:40.7%] md:[--drip-scale:1] md:[--drip-x:85%] xl:hidden"
        />
        <div className="relative mx-auto w-4/5 max-w-116 pb-27.5 md:pb-34.5 xl:w-full xl:pb-0">
          <HeroArt project={project} />
        </div>
      </div>
      <div className="relative bg-primary-500 p-6 pt-5 md:px-10 md:pt-6 md:pb-10 xl:absolute xl:inset-y-0 xl:right-0 xl:w-127 xl:bg-transparent xl:p-0 xl:pt-13 xl:pr-10">
        <div className="flex items-center gap-3">
          <StatusBadge status={project.status} />
          <span className="text-sm text-primary-100">{project.category}</span>
        </div>
        <h3 className="mt-3 font-heading text-[26px]/[34px] font-bold tracking-[-0.01em] md:mt-3.5 md:text-[32px]/[40px]">
          {project.name}
        </h3>
        <p className="mt-2 max-w-150 text-[16px]/[26px] text-primary-100 xl:max-w-100">
          {project.summary}
        </p>
        <ul className="mt-4 mb-6 space-y-2.5">
          {project.features.slice(0, 3).map(({ title }) => (
            <li key={title} className="flex items-center gap-2.5">
              <CheckIcon className="size-4.5 text-green-300" />
              {title}
            </li>
          ))}
        </ul>
        <TechnologyTags items={project.technologies} onTeal />
        <div className="mt-7 md:mt-8">
          <ProjectActions project={project} onTeal />
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="shell bg-white py-13 md:pt-16 md:pb-22 xl:py-24"
    >
      <div className="mb-7 items-end justify-between gap-10 md:mb-8 md:flex xl:mb-10">
        <div>
          <h2 id="projects-title" className="type-h1">
            Projects
          </h2>
          <p className="type-body mt-2 max-w-115 text-grey-700 md:mt-1.5 xl:max-w-none">
            From early ideas to finished products. Each project shows where it stands today.
          </p>
        </div>
        <Button href="/projects" variant="outline" className="max-md:hidden">
          View all projects
        </Button>
      </div>
      <div className="space-y-5 xl:space-y-6">
        {featuredProject && <FeaturedProject project={featuredProject} />}
        <ul className="grid gap-5 xl:grid-cols-3 xl:gap-6">
          {homepageProjects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
      <Button href="/projects" variant="outline" className="mt-6 w-full md:hidden">
        View all projects
      </Button>
    </section>
  );
}
