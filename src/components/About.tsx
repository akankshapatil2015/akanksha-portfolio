import SectionHeading from './SectionHeading';

const focusAreas = [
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

export default function About() {
  return (
    <section id='about' className='about section reveal-right'>
      <SectionHeading section='about'>
        About <strong>Me</strong>
      </SectionHeading>

      <div className='about-grid'>
        <div className='about-content'>
          <p className='about-intro'>
            I enjoy turning complex requirements into interfaces that feel
            simple, responsive, and reliable. My core stack is React.js,
            Next.js, TypeScript, and JavaScript.
          </p>
          <p>
            My work spans reusable UI, REST integrations, technical SEO,
            accessibility, Core Web Vitals, and frontend architecture. At
            Plootus, that includes SEO work across more than 4,000 pages.
          </p>
          <p>
            AI tools are part of my everyday toolkit. I use Cursor, Claude,
            ChatGPT, GitHub Copilot, and Gemini to investigate problems, compare
            approaches, speed up repetitive work, and review implementation
            ideas—while keeping engineering decisions and validation manual.
          </p>
        </div>

        <div className='about-focus'>
          {focusAreas.map((area, index) => (
            <div className='focus-card' key={area.title}>
              <span className='focus-number'>{String(index + 1).padStart(2, '0')}</span>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
