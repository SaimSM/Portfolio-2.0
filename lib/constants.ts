export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[]; // tags
  github?: string;
  live?: string;
  image?: string; // optional public image path
}

export interface SkillGroup {
  category: 'Frontend' | 'Backend' | 'Tools';
  skills: string[];
}

export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'Portfolio Website',
    description: 'Minimal, fast portfolio built with Next.js, TypeScript and Tailwind CSS.',
    tech: ['Next.js', 'TypeScript', 'Tailwind', 'Framer Motion'],
    github: 'https://github.com/yourname/portfolio',
    live: 'https://yourdomain.com',
    image: '/images/portfolio-screenshot.png'
  },
  {
    id: 'project-2',
    title: 'Open Source Component Library',
    description: 'A composable React component library focusing on accessibility and theming.',
    tech: ['React', 'TypeScript', 'Storybook'],
    github: 'https://github.com/yourname/component-lib'
  }
];

export const skills: SkillGroup[] = [
  {
    category: 'Frontend',
    skills: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Accessibility']
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express', 'Postgres', 'Prisma', 'REST / GraphQL']
  },
  {
    category: 'Tools',
    skills: ['Git', 'Vercel', 'Webpack', 'ESLint', 'Prettier', 'Vitest']
  }
];
