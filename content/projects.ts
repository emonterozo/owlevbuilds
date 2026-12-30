export type ProjectStatus = 'Planned' | 'In progress' | 'Completed' | 'Archived';
export type ProjectCategory = 'Website' | 'Mobile app' | 'Custom software';

export type Project = {
  slug: string;
  name: string;
  status: ProjectStatus;
  category: ProjectCategory;
  /** Shown in the large card on the homepage. Use it on one project. */
  featured?: boolean;
  /** Shown as a small card on the homepage. */
  onHomepage?: boolean;
  /** One or two sentences for the cards. */
  summary: string;
  /** One or two sentences for the top of the project page. */
  intro: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  problem: string;
  solution: string;
  features: { title: string; description: string }[];
  howItsBuilt?: {
    description: string;
    parts: { label: string; icon: 'web' | 'mobile' | 'backend' | 'database' }[];
  };
  /** Images in /public, e.g. "/projects/my-app/home.png". Artwork is shown until you add them. */
  cover?: string;
  screenshots?: { src: string; alt: string }[];
};

const repo = 'https://github.com/your-username';
const technologies = ['Technology', 'Technology', 'Technology'];
const summary = 'One or two sentences on what this project does and who it is for.';
const intro =
  'One or two sentences on what this project does, who it is for and the problem it solves.';
const problem =
  'Two or three sentences on what was difficult or missing before this project, and who it affected.';
const solution =
  'Two or three sentences on what you built and how it solves the problem for the people who use it.';
const features = ['First main feature', 'Second main feature', 'Third main feature'].map(
  (title) => ({
    title,
    description: 'One or two sentences on what this feature does and why it is useful.',
  }),
);
const howItsBuilt: Project['howItsBuilt'] = {
  description:
    'Three or four sentences on the technical side: how the parts fit together, a decision you made and why, and what you learned while building it.',
  parts: [
    { label: 'Front end', icon: 'web' },
    { label: 'Backend', icon: 'backend' },
    { label: 'Database', icon: 'database' },
  ],
};

const placeholder = { summary, intro, technologies, githubUrl: repo, problem, solution, features };

export const projects: Project[] = [
  {
    ...placeholder,
    slug: 'featured-project',
    name: 'Featured project name',
    status: 'Completed',
    category: 'Website',
    featured: true,
    summary:
      'Two or three sentences on the problem this project solves, who it is for and what makes it useful.',
    technologies: [...technologies, 'Technology'],
    liveUrl: 'https://example.com',
    howItsBuilt,
  },
  {
    ...placeholder,
    slug: 'project-2',
    name: 'Project name 2',
    status: 'In progress',
    category: 'Mobile app',
    onHomepage: true,
    howItsBuilt,
  },
  {
    ...placeholder,
    slug: 'project-3',
    name: 'Project name 3',
    status: 'Completed',
    category: 'Custom software',
    liveUrl: 'https://example.com',
    howItsBuilt,
  },
  {
    ...placeholder,
    slug: 'project-4',
    name: 'Project name 4',
    status: 'Planned',
    category: 'Custom software',
    onHomepage: true,
    solution:
      'Two or three sentences on what you plan to build and how it would solve the problem.',
  },
  {
    ...placeholder,
    slug: 'project-5',
    name: 'Project name 5',
    status: 'Archived',
    category: 'Website',
    onHomepage: true,
    howItsBuilt,
  },
  {
    ...placeholder,
    slug: 'project-6',
    name: 'Project name 6',
    status: 'Planned',
    category: 'Mobile app',
    solution:
      'Two or three sentences on what you plan to build and how it would solve the problem.',
  },
];

export const featuredProject = projects.find((project) => project.featured);
export const homepageProjects = projects.filter((project) => project.onHomepage);
export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

/** The project after this one, looping back to the first. */
export function getNextProject(slug: string) {
  if (projects.length < 2) {
    return undefined;
  }
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
