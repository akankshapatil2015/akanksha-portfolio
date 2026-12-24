export interface Experience {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary?: string;
  highlights?: string[];
  tech?: string[];
}

export const experience: Experience[] = [
  {
    company: 'Plootus',
    role: 'Software Engineer',
    period: 'May 2026 — Present',
    location: 'Remote',
    summary:
      'Building React.js and Next.js features for a financial planning platform, with a focus on technical SEO and Core Web Vitals.',
    highlights: [
      'Rolled out technical SEO across 4,000+ pages, including dynamic metadata, canonical URLs, XML sitemaps and structured data, to improve how search engines crawl and index the site.',
      'Built reusable SEO utilities and JSON-LD schema components (FAQ, Article, Breadcrumb, VideoObject, Dataset, Organization, WebSite), so pages can qualify for rich results in Google Search.',
      'Improved Core Web Vitals (LCP, CLS, INP) through image optimization, responsive layout fixes and render-performance tuning, checked with Lighthouse and PageSpeed Insights.',
      'Work with cross-functional teams in an Agile/GitLab workflow to deliver React.js and Next.js features end to end.',
    ],
    tech: ['React.js', 'Next.js', 'Technical SEO', 'JSON-LD', 'Core Web Vitals', 'GitLab'],
  },
  {
    company: 'Career Break',
    role: 'Maternity & Parental Leave',
    period: 'Oct 2024 — Apr 2026',
  },
  {
    company: 'Cybage Software Pvt. Ltd.',
    role: 'Software Engineer',
    period: 'Jan 2022 — Oct 2024',
    location: 'Pune, India',
    summary:
      'Built scalable frontend solutions for web and e-commerce products using React.js, Next.js, Redux and TypeScript.',
    highlights: [
      'Led migration of legacy applications to Next.js, improving SEO, performance and maintainability.',
      'Built scalable frontend features with React.js, Redux, TypeScript and Next.js for web and e-commerce products.',
      'Cut application load time by up to 47% with code splitting, lazy loading, image optimization, SSR and a refactor of Redux state management.',
      'Integrated Shopify (Liquid), Klaviyo, Mixpanel and Hotjar to support marketing automation, product analytics and user behaviour insights.',
      'Delivered responsive, mobile-first, WCAG-accessible UI and maintained code quality through peer code reviews, Git branching workflows and Agile/Scrum delivery.',
    ],
    tech: ['React.js', 'Next.js', 'Redux', 'TypeScript', 'SSR', 'Shopify'],
  },
];
