import { aboutParagraphs, focusAreas } from '@/data/about';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section id='about' className='about section reveal-right'>
      <SectionHeading section='about'>
        About <strong>Me</strong>
      </SectionHeading>

      <div className='about-grid'>
        <div className='about-content'>
          {aboutParagraphs.map((paragraph, index) => (
            <p key={paragraph} className={index === 0 ? 'about-intro' : undefined}>
              {paragraph}
            </p>
          ))}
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
