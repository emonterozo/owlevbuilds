import type { Metadata } from 'next';

import { ProjectBrowser } from '@/components/projects/project-browser';
import { projects } from '@/content/projects';

const intro =
  'Websites, mobile apps and custom software, from early ideas to finished products. Each project shows where it stands today.';

export const metadata: Metadata = { title: 'Projects', description: intro };

export default function ProjectsPage() {
  return (
    <div className="overflow-hidden bg-grey-50 pb-8 md:pb-12 xl:pb-14">
      <div className="bg-primary-500 pb-4 text-white md:pb-6">
        <div className="shell pt-13 md:pt-17.5">
          <h1 className="type-display md:text-[56px]/[60px] xl:text-[64px]/[68px]">Projects</h1>
          <p className="type-body mt-3 max-w-140 text-primary-100 md:mt-4 xl:mt-6 xl:max-w-155 xl:text-[20px]/[30px]">
            {intro}
          </p>
        </div>
      </div>
      <div className="relative">
        <div
          aria-hidden="true"
          className="ink-drip absolute inset-x-0 -top-px [--drip-x:82%] md:[--drip-x:44.6%] xl:[--drip-x:0%]"
        />
        <div className="shell relative pt-55.25 md:pt-58.75 xl:pt-[max(235px,16.3vw)]">
          <ProjectBrowser projects={projects} />
        </div>
      </div>
    </div>
  );
}
