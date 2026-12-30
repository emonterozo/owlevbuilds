'use client';

import { useState } from 'react';

import type { Project, ProjectCategory } from '@/content/projects';

import { ProjectCard } from './project-card';

const filters: { label: string; category: ProjectCategory | null }[] = [
  { label: 'All', category: null },
  { label: 'Websites', category: 'Website' },
  { label: 'Mobile apps', category: 'Mobile app' },
  { label: 'Custom software', category: 'Custom software' },
];

export function ProjectBrowser({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState<ProjectCategory | null>(null);
  const visible = category ? projects.filter((project) => project.category === category) : projects;

  return (
    <>
      <div
        role="group"
        aria-label="Filter projects by category"
        className="mb-7 flex flex-wrap gap-3 md:mb-9"
      >
        {filters.map((filter) => (
          <button
            key={filter.label}
            type="button"
            aria-pressed={category === filter.category}
            onClick={() => setCategory(filter.category)}
            className="h-11 cursor-pointer rounded-full border border-grey-400 bg-white px-4.25 font-semibold text-primary-500 transition-colors hover:border-primary-500 hover:bg-primary-50 aria-pressed:border-primary-500 aria-pressed:bg-primary-500 aria-pressed:text-white"
          >
            {filter.label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {visible.length} {visible.length === 1 ? 'project' : 'projects'} shown
      </p>
      {visible.length > 0 ? (
        <ul className="grid gap-5 xl:grid-cols-3 xl:gap-6">
          {visible.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} heading="h2" />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-grey-200 bg-white px-6 py-12 text-center text-grey-700">
          No projects in this category yet.
        </p>
      )}
    </>
  );
}
