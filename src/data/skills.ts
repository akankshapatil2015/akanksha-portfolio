export interface SkillGroup {
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend Engineering',
    skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React.js', 'Next.js', 'Redux', 'jQuery'],
  },
  {
    title: 'UI & Design',
    skills: [
      'Tailwind CSS',
      'Material UI',
      'Ant Design',
      'Responsive Design',
      'Flexbox',
      'CSS Grid',
      'Mobile-First Development',
      'Figma',
    ],
  },
  {
    title: 'API & Integrations',
    skills: ['REST APIs', 'Shopify', 'Klaviyo', 'Mixpanel', 'Hotjar', 'Context API'],
  },
  {
    title: 'SEO & Performance',
    skills: [
      'Technical SEO',
      'Google Search Console',
      'JSON-LD Schema',
      'Core Web Vitals',
      'Lighthouse',
      'PageSpeed Insights',
      'Semrush',
      'Lazy Loading',
      'Code Splitting',
      'SSR',
    ],
  },
  {
    title: 'AI-Assisted Development',
    skills: ['ChatGPT', 'GitHub Copilot', 'Cursor AI', 'Claude', 'Gemini', 'AI-assisted Development'],
  },
  {
    title: 'Developer Tools',
    skills: ['Git', 'GitHub', 'GitLab', 'npm', 'Yarn', 'Vite', 'Webpack', 'Chrome DevTools', 'JIRA', 'Agile / Scrum'],
  },
];

export const marqueeSkills = [
  'JavaScript',
  'TypeScript',
  'React.js',
  'Next.js',
  'Redux',
  'REST APIs',
  'HTML5',
  'CSS3',
  'Git',
  'GitLab',
  'Webpack',
  'Vite',
  'Node.js',
  'ChatGPT',
  'GitHub Copilot',
  'Cursor',
  'Claude',
  'Gemini',
];

export const highlights = [
  {
    number: '4,000+',
    title: 'Pages Optimized',
    description: 'Technical SEO improvements across a large employer-page ecosystem.',
  },
  {
    number: '47%',
    title: 'Load Time Improvement',
    description: 'Faster applications through state and frontend performance optimization.',
  },
  {
    number: '3+',
    title: 'Years Experience',
    description: 'Professional frontend work across React, Next.js and TypeScript.',
  },
  {
    number: 'AI',
    title: 'Daily Development Tooling',
    description: 'Cursor, Claude, ChatGPT, Copilot and Gemini integrated into the workflow.',
  },
];
