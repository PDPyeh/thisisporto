// Hand-written portfolio content. Repos come live from GitHub (lib/github.ts).

export const PROFILE = {
  name: 'Pradipa Yogananda',
  role: 'Software Engineer',
  location: 'Yogyakarta, Indonesia',
  email: 'pdpyyo@gmail.com',
  links: {
    github: 'https://github.com/PDPyeh',
    linkedin: 'https://www.linkedin.com/in/pradipa-y-143875289',
    x: 'https://x.com/hosseii_',
  },
};

export const HIGHLIGHTS = [
  {
    name: 'Portfolio Website',
    description: 'This site: a pixel-styled portfolio with WebGL backgrounds and spring-driven motion.',
    tech: ['Next.js', 'React', 'Tailwind CSS'],
    href: 'https://github.com/PDPyeh/thisisporto',
  },
  {
    name: 'BrainRowth AI Math Solver',
    description: 'A full-stack Android app that solves math problems with large language models.',
    tech: ['Kotlin', 'Node.js', 'LLMs'],
  },
  {
    name: 'AeroCatalog API Service',
    description: 'An airplane catalog API with data integration and a React front end.',
    tech: ['React', 'Node.js', 'PostgreSQL'],
  },
] as { name: string; description: string; tech: string[]; href?: string }[];

export const EDUCATION = [
  {
    years: '2023 – now',
    title: 'Information Technology',
    place: 'Universitas Muhammadiyah Yogyakarta',
    description: 'Active student in the Faculty of Engineering.',
  },
];
