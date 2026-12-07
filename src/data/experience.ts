export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tech: string[];
}

export const experience: Experience[] = [
  {
    company: 'Plootus',
    role: 'Software Engineer',
    period: 'May 2026 — Present',
    location: 'Remote',
    summary:
      'Developed and maintained React.js and Next.js applications while implementing technical SEO improvements across 4,000+ pages.',
    highlights: [
      'Built reusable SEO utilities and JSON-LD schemas including FAQ, Article, Breadcrumb, VideoObject, Dataset, Organization and WebSite.',
      'Conducted SEO audits and implemented improvements for indexing, crawlability, Core Web Vitals, accessibility and mobile responsiveness.',
      'Optimized frontend performance using Next.js Image, WebP images and responsive UI enhancements.',
      'Used AI-assisted development tools including Cursor, ChatGPT, Claude, GitHub Copilot and Gemini to accelerate debugging, code exploration and refactoring while reviewing and validating generated code.',
      'Collaborated with cross-functional teams using Git/GitLab and Agile practices to deliver scalable frontend and SEO improvements.',
    ],
    tech: ['React.js', 'Next.js', 'Technical SEO', 'JSON-LD', 'AI Tooling', 'GitLab'],
  },
  {
    company: 'Cybage Software Pvt. Ltd',
    role: 'Software Engineer',
    period: 'Jan 2022 — Oct 2024',
    location: 'Pune',
    summary:
      'Built scalable frontend solutions for web and e-commerce platforms using React.js, Next.js, Redux and TypeScript.',
    highlights: [
      'Led migration of legacy applications to Next.js, improving performance, SEO and overall user experience.',
      'Improved application load time by up to 47% through state management and frontend performance optimization.',
      'Implemented lazy loading, code splitting, image optimization and SSR for faster page loads.',
      'Integrated Shopify (Liquid), Klaviyo, Mixpanel and Hotjar for analytics and user engagement.',
      'Improved SEO, accessibility (WCAG), page speed and responsive mobile-first experiences.',
      'Maintained code quality through Git, Agile, JIRA and peer code reviews.',
    ],
    tech: ['React.js', 'Next.js', 'Redux', 'TypeScript', 'SSR', 'Shopify'],
  },
];
