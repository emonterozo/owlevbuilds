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
  terminal?: boolean;
  heroImage?: string;
  phoneImage?: string;
};

export const projects: Project[] = [
  {
    slug: 'forgekit',
    name: 'Forgekit',
    status: 'Completed',
    category: 'Custom software',
    featured: true,
    terminal: true,
    summary:
      'A CLI that sets up linting, formatting, Git hooks and GitHub workflows, so you can skip the repetitive setup and start building.',
    intro:
      'ForgeKit detects your framework and prepares your development tools from the command line. It supports Next.js, Expo, NestJS and Flutter.',
    problem:
      'Every new project starts with the same work: configuring linting, formatting, Git hooks and commit rules. Repeating it by hand takes time away from building, and small differences between projects add up.',
    solution:
      'ForgeKit turns that setup into a few commands. It detects the framework, installs the right tools and generates their configuration, so each project starts with consistent standards.',
    technologies: ['TypeScript', 'Node.js', 'Commander', 'Clack', 'Figlet', 'Picocolors'],
    githubUrl: 'https://github.com/emonterozo/forgekit',
    features: [
      {
        title: 'Automatic project detection',
        description:
          'Recognizes Next.js, Expo, NestJS and Flutter projects and applies the matching setup.',
      },
      {
        title: 'Development tools setup',
        description:
          'Installs and configures tools for linting, formatting, Git hooks and commit messages, based on your framework.',
      },
      {
        title: 'GitHub and Renovate setup',
        description:
          'Generates a code quality workflow, a pull request template and a Renovate configuration for dependency updates.',
      },
    ],
    cover: '/projects/forgekit/cover.webp',
    screenshots: [
      {
        src: '/projects/forgekit/init.webp',
        alt: 'ForgeKit in a terminal, setting up ESLint, Prettier, Knip, Husky and CommitLint',
      },
      {
        src: '/projects/forgekit/github.webp',
        alt: 'ForgeKit in a terminal, setting up GitHub workflow and pull request files',
      },
      {
        src: '/projects/forgekit/renovate.webp',
        alt: 'ForgeKit in a terminal, setting up Renovate for dependency updates',
      },
    ],
  },
  {
    slug: 'hoot',
    name: 'HOOT',
    status: 'Completed',
    category: 'Mobile app',
    onHomepage: true,
    summary:
      'An alarm app that keeps ringing until you finish a challenge, such as solving math, scanning QR codes or taking steps.',
    intro:
      'HOOT is an alarm app that replaces the usual Stop button with quick challenges that get your brain and body moving.',
    problem:
      'Most alarms can be dismissed with one tap, which makes it easy to go back to sleep. They also do little to help you build a consistent morning routine.',
    solution:
      'HOOT keeps ringing until you solve a math problem, scan QR codes, shake your phone or take a few steps. It also records your wake-up history, so you can see your progress.',
    technologies: ['Flutter', 'Dart', 'Drift', 'Provider', 'Mobile Scanner', 'Sensors Plus'],
    githubUrl: 'https://github.com/emonterozo/hoot',
    features: [
      {
        title: 'Brain challenges',
        description: 'Solve quick math problems to turn off your alarm.',
      },
      {
        title: 'Movement challenges',
        description: 'Scan QR codes, shake your phone or take steps to get out of bed.',
      },
      {
        title: 'Wake-up history',
        description: 'See your past wake-ups and a weekly graph of your progress.',
      },
    ],
    cover: '/projects/hoot/cover.webp',
    heroImage: '/projects/hoot/hero.webp',
    phoneImage: '/projects/hoot/new-alarm.webp',
    screenshots: [
      {
        src: '/projects/hoot/challenges.webp',
        alt: 'Three HOOT screens: a ringing alarm asking for a challenge, a math problem, and an introduction to the moving challenges',
      },
      { src: '/projects/hoot/ringing.webp', alt: 'HOOT alarm ringing at 13:42' },
      { src: '/projects/hoot/scan-qr.webp', alt: 'HOOT challenge that asks you to scan QR codes' },
    ],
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
