import type { StaticImageData } from 'next/image';
import accredianImage from '@/assets/accredian.png';
import antigravityImage from '@/assets/antigravity.png';
import dashboardImage from '@/assets/dashboard.png';
import extrovertsImage from '@/assets/extroverts.png';
import game2048Image from '@/assets/game2048.png';

export interface Project {
  number: string;
  title: string;
  description: string;
  technologies: string[];
  image: StaticImageData;
  liveDemoLink: string;
  githubLink: string;
}

export const projectFilters = ['All', 'React', 'Next.js', 'JavaScript'] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export const projects: Project[] = [
  {
    number: '01',
    title: 'Accredian Enterprise Website Clone',
    description:
      'Built with reusable React components and responsive layouts, including navigation, FAQ interactions, lead capture, API integration, and mobile-first UI behavior.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'API Integration', 'Responsive UI', 'SEO'],
    image: accredianImage,
    liveDemoLink: 'https://accredian-enterprise-clone-o9bmdpcc9.vercel.app/',
    githubLink: 'https://github.com/akankshapatil2015/accredian-enterprise-clone',
  },
  {
    number: '02',
    title: 'Anti-Gravity Interactive Simulation',
    description:
      'A browser-based physics experiment with Matter.js, Canvas rendering, collision detection, and responsive interactions.',
    technologies: ['JavaScript', 'Matter.js', 'HTML5 Canvas', 'Physics Simulation', 'Performance'],
    image: antigravityImage,
    liveDemoLink: 'https://antigravity-clone-psi.vercel.app/',
    githubLink: 'https://github.com/akankshapatil2015/antigravity-clone',
  },
  {
    number: '03',
    title: 'Interactive React Dashboard',
    description:
      'A dashboard concept centered on reusable React components, flexible layouts, and clear interactive states.',
    technologies: ['React', 'JavaScript', 'CSS', 'Responsive UI'],
    image: dashboardImage,
    liveDemoLink: 'https://dashboard-ui-virid-three.vercel.app/',
    githubLink: 'https://github.com/akankshapatil2015/dashboard-ui',
  },
  {
    number: '04',
    title: 'Extroverts Signup Wizard',
    description:
      'A responsive multi-step signup experience built with React, featuring form validation, step navigation, interactive UI states, loading feedback, and a mobile-first design.',
    technologies: ['React', 'JavaScript', 'CSS', 'Multi-step Form', 'Form Validation', 'Responsive UI'],
    image: extrovertsImage,
    liveDemoLink: 'https://extroverts-signup-wizard-three.vercel.app/',
    githubLink: 'https://github.com/akankshapatil2015/extroverts-signup-wizard',
  },
  {
    number: '05',
    title: '2048 Game Implementation',
    description:
      'A browser-based 2048 game built with HTML, CSS, and JavaScript, featuring tile merging, keyboard controls, game-over detection, a restart flow, and a responsive game interface.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Game Logic', 'DOM Manipulation', 'Responsive UI'],
    image: game2048Image,
    liveDemoLink: 'https://game-2048-dusky.vercel.app/',
    githubLink: 'https://github.com/akankshapatil2015/game-2048',
  },
];
