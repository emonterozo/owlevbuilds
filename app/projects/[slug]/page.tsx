import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { ProjectPage } from '@/components/projects/project-page';
import { getNextProject, getProject, projects } from '@/content/projects';

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/projects/[slug]'>): Promise<Metadata> {
  const project = getProject((await params).slug);

  return project ? { title: project.name, description: project.summary } : {};
}

export default function Page({ params }: PageProps<'/projects/[slug]'>) {
  return (
    <Suspense fallback={<div>Loading project...</div>}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return <ProjectPage project={project} next={getNextProject(slug)} />;
}
