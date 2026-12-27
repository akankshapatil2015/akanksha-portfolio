export interface FocusArea {
  title: string;
  description: string;
}

/** The first paragraph is shown larger on the website. */
export const aboutParagraphs: string[] = [
  'I enjoy turning complex requirements into interfaces that feel simple, responsive, and reliable. My core stack is React.js, Next.js, TypeScript, and JavaScript.',
  'My work spans reusable UI, REST integrations, technical SEO, accessibility, Core Web Vitals, and frontend architecture. At Plootus, that includes SEO work across more than 4,000 pages.',
  'AI tools are part of my everyday toolkit. I use Cursor, Claude, ChatGPT, GitHub Copilot, and Gemini to investigate problems, compare approaches, speed up repetitive work, and review implementation ideas—while keeping engineering decisions and validation manual.',
];

export const focusAreas: FocusArea[] = [
  {
    title: 'Frontend Engineering',
    description: 'React, Next.js, TypeScript and reusable UI patterns for maintainable products.',
  },
  {
    title: 'Performance & SEO',
    description: 'Core Web Vitals, structured data, accessibility and technical SEO at scale.',
  },
  {
    title: 'AI-Augmented Workflow',
    description: 'AI-assisted exploration, debugging and refactoring with human review at every step.',
  },
];
