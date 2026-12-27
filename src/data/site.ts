import { blogPosts } from './blog';
import { caseStudies } from './caseStudies';

export const siteConfig = {
  name: 'Akanksha Patil',
  role: 'Frontend Engineer',
  title: 'Akanksha Patil | Frontend Engineer',
  description:
    'Akanksha Patil is a Frontend Engineer specializing in React.js, Next.js, TypeScript, performance optimization, and technical SEO.',
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://akanksha-portfolio-tan.vercel.app'
  ).replace(/\/$/, ''),
  location: 'Pune, India',
  email: 'akankshapatil2015@gmail.com',
  phone: '+917840967248',
  phoneDisplay: '+91 78409 67248',
  resume: '/Akanksha_Patil_Resume.pdf',
  contactFormEndpoint: 'https://formspree.io/f/mkjnbpgd',
  social: {
    github: 'https://github.com/akankshapatil2015',
    linkedin: 'https://www.linkedin.com/in/akankshapatil2015/',
  },
  keywords: [
    'Akanksha Patil',
    'Frontend Engineer',
    'React Developer',
    'Next.js Developer',
    'TypeScript Developer',
    'Technical SEO',
    'Pune',
  ],
} as const;

const allNavItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'projects', label: 'Projects' },
  { id: 'blog', label: 'Blog' },
  { id: 'skills', label: 'Skills' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'contact', label: 'Contact' },
] as const;

export type SectionId = (typeof allNavItems)[number]['id'];

/** Nav items for sections that render; Case Studies and Blog are hidden until they have content. */
export const navItems = allNavItems.filter(
  (item) =>
    (item.id !== 'case-studies' || caseStudies.length > 0) && (item.id !== 'blog' || blogPosts.length > 0),
);

/** Two-digit section number derived from nav order, so numbering never drifts. */
export function sectionNumber(id: SectionId): string {
  const index = navItems.findIndex((item) => item.id === id);
  return String(index + 1).padStart(2, '0');
}
