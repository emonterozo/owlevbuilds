function getExperienceYears(startDate: string) {
  const start = new Date(startDate);
  const now = new Date();

  let years = now.getFullYear() - start.getFullYear();

  if (
    now.getMonth() < start.getMonth() ||
    (now.getMonth() === start.getMonth() && now.getDate() < start.getDate())
  ) {
    years--;
  }

  return years;
}

export const about = {
  intro: `I’m a software engineer based in the Philippines with over ${getExperienceYears('2020-08-01')} years of experience building software across different industries, including logistics, mobile banking, and e-\u2060commerce.`,
  body: [
    'Throughout my career, I’ve worked across mobile, web, and backend development, allowing me to adapt to different technologies and take on full-stack development responsibilities. I’m comfortable learning new tools and switching between technology stacks to find the right solutions for each project’s needs.',
    'Over the years, my approach to software development has evolved. It’s no longer just about getting features delivered or projects across the finish line. I also care about how the software is built—writing clean, maintainable, and well-structured code that can scale and evolve as the project grows.',
  ],
  closing:
    'I believe good software isn’t just about making things work today; it’s about building them well enough to keep working tomorrow.',
};

export type Job = {
  role: string;
  company: string;
  period: string;
  description: string;
  current?: boolean;
};

export const workHistory: Job[] = [
  {
    role: 'Software Engineering Lead',
    company: 'Novare Technologies, Inc.',
    period: 'November 2023 – Present',
    description: 'Software development for banking and e-commerce solutions.',
    current: true,
  },
  {
    role: 'Sr. Associate Mobile Dev',
    company: 'Webcast Technologies, Inc.',
    period: 'May 2021 – October 2023',
    description: 'Software development for the logistics industry.',
  },
  {
    role: 'Software Engineer',
    company: 'Hooli Software Development Services',
    period: 'August 2020 – January 2021',
    description: 'Software development for social media platforms.',
  },
];
