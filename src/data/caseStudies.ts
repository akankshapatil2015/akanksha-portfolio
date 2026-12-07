export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudySection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  company: string;
  role: string;
  period: string;
  /** One or two sentences shown on the card and as the meta description. */
  summary: string;
  metrics: CaseStudyMetric[];
  tags: string[];
  sections: CaseStudySection[];
  /**
   * Drafts are visible in `next dev` (with a banner) but are excluded from
   * production builds, the home page, the sitemap and static params.
   */
  draft: boolean;
}

const allCaseStudies: CaseStudy[] = [
  {
    slug: 'plootus-technical-seo',
    title: 'Technical SEO across 4,000+ pages of a financial planning platform',
    company: 'Plootus',
    role: 'Software Engineer',
    period: 'May 2026 — Present',
    summary:
      'Reusable SEO utilities, JSON-LD schemas and Core Web Vitals work for a React and Next.js financial planning platform with thousands of pages.',
    metrics: [
      { value: '4,000+', label: 'pages covered by SEO improvements' },
      { value: '7', label: 'JSON-LD schema types built as reusable utilities' },
    ],
    tags: ['Next.js', 'React.js', 'Technical SEO', 'JSON-LD', 'Core Web Vitals'],
    sections: [
      {
        heading: 'Context',
        paragraphs: [
          'Plootus is a financial planning platform built with React.js and Next.js. Its site includes a large ecosystem of employer pages: more than 4,000 pages that need to be crawled, indexed and presented correctly in search.',
        ],
      },
      {
        heading: 'The challenge',
        paragraphs: [
          'At this scale, metadata and structured data cannot be written by hand page by page. They have to be generated consistently from shared code, so that a fix in one place reaches every page.',
        ],
      },
      {
        heading: 'What I did',
        bullets: [
          'Ran SEO audits covering indexing, crawlability, Core Web Vitals, accessibility and mobile responsiveness.',
          'Implemented metadata, canonical URLs, XML sitemaps and structured data across 4,000+ pages.',
          'Built reusable SEO utilities and JSON-LD schemas for FAQ, Article, Breadcrumb, VideoObject, Dataset, Organization and WebSite.',
          'Improved Core Web Vitals through image optimization with Next.js Image and WebP, plus responsive UI enhancements.',
          'Worked with cross-functional teams using Git/GitLab and Agile practices.',
        ],
      },
    ],
    draft: true,
  },
  {
    slug: 'cybage-nextjs-migration',
    title: 'Migrating legacy e-commerce frontends to Next.js',
    company: 'Cybage Software',
    role: 'Software Engineer',
    period: 'Jan 2022 — Oct 2024',
    summary:
      'Led the migration of legacy web applications to Next.js and cut load time by up to 47% through state-management and frontend performance work.',
    metrics: [
      { value: 'Up to 47%', label: 'faster application load time' },
      { value: 'SSR', label: 'server rendering introduced with the Next.js migration' },
    ],
    tags: ['Next.js', 'React.js', 'Redux', 'TypeScript', 'Shopify', 'Performance'],
    sections: [
      {
        heading: 'Context',
        paragraphs: [
          'At Cybage I built frontend solutions for web and e-commerce platforms using React.js, Redux, TypeScript and Next.js.',
        ],
      },
      {
        heading: 'What I did',
        bullets: [
          'Led the migration of legacy applications to Next.js, improving performance, SEO and overall user experience.',
          'Introduced server-side rendering, lazy loading, code splitting and image optimization for faster page loads.',
          'Optimized state management and frontend performance, improving application load time by up to 47%.',
          'Integrated Shopify (Liquid), Klaviyo, Mixpanel and Hotjar for analytics and user engagement.',
          'Improved accessibility (WCAG), page speed and responsive, mobile-first behavior across browsers.',
          'Maintained code quality through peer reviews, Git workflows and Agile practices.',
        ],
      },
      {
        heading: 'Results',
        bullets: ['Application load time improved by up to 47%.'],
      },
    ],
    draft: true,
  },
];

const showDrafts = process.env.NODE_ENV === 'development';

/** Case studies visible in this environment (drafts only in development). */
export const caseStudies: CaseStudy[] = allCaseStudies.filter(
  (study) => showDrafts || !study.draft,
);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
