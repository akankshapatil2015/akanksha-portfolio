import type { StaticImageData } from 'next/image';
import learnovaImage from '@/assets/learnova.png';
import antigravityImage from '@/assets/blog/antigravity-dropped.webp';
import dashboardImage from '@/assets/dashboard.png';
import kinloopImage from '@/assets/kinloop.png';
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
    title: 'Learnova: Enterprise Upskilling Platform',
    description:
      'Marketing site and lead pipeline for a fictional corporate-upskilling brand. Enquiries are validated with a shared Zod schema in a Server Action, stored in Postgres, emailed to the team and protected from spam. A GitHub sign-in admin dashboard lets staff search, update and export leads. WCAG 2.2 AA with 0 axe violations.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Server Actions', 'Zod', 'PostgreSQL', 'Drizzle ORM', 'Better Auth', 'Accessibility'],
    image: learnovaImage,
    liveDemoLink: 'https://learnova-akanksha.vercel.app/',
    githubLink: 'https://github.com/akankshapatil2015/learnova',
  },
  {
    number: '02',
    title: 'Anti-Gravity Interactive Simulation',
    description:
      'A physics playground where you throw word pills around, flip gravity and set off explosions. Drop Page makes the real title and buttons fall into the pile, and the buttons still work. Built with Matter.js and a custom Canvas render loop, with mouse and touch support.',
    technologies: ['JavaScript', 'Matter.js', 'HTML5 Canvas', 'Physics Simulation', 'Pointer Events', 'Performance'],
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
    title: 'Kinloop: Multi-Step Signup Flow',
    description:
      'Signup flow for a fictional app that helps people nearby make plans. Four steps cover email, a one-time code, profile and location, with Zod validation, an 18+ age check and cities that follow the chosen state. The code input accepts typing or pasting, errors are announced to screen readers, and going back keeps your answers. Code delivery is simulated for the demo.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'React Hook Form', 'Zod', 'Multi-step Form', 'Accessibility'],
    image: kinloopImage,
    liveDemoLink: 'https://kinloop-akanksha.vercel.app/',
    githubLink: 'https://github.com/akankshapatil2015/kinloop',
  },
  {
    number: '05',
    title: '2048 Game Implementation',
    description:
      'A browser-based 2048 game in plain JavaScript, playable with arrow keys or swipes. Features sliding and merging animations, 20-step undo, and a best score and current game that survive a refresh. The game rules are separate from the page code and covered by unit tests.',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Touch Controls', 'CSS Animations', 'Local Storage', 'Unit Testing', 'Responsive UI'],
    image: game2048Image,
    liveDemoLink: 'https://game-2048-dusky.vercel.app/',
    githubLink: 'https://github.com/akankshapatil2015/game-2048',
  },
];
