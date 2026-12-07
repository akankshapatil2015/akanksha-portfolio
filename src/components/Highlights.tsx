import { highlights } from '@/data/skills';
import SectionHeading from './SectionHeading';

export default function Highlights() {
  return (
    <section id='highlights' className='highlights section reveal-right'>
      <SectionHeading section='highlights'>
        Career <strong>Highlights</strong>
      </SectionHeading>
      <p className='highlights-intro'>
        A snapshot of outcomes, experience, and the way I approach modern frontend work.
      </p>
      <div className='highlights-grid'>
        {highlights.map((item) => (
          <article className='highlight-card' key={item.title}>
            <div className='highlight-number'>{item.number}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <span className='highlight-arrow' aria-hidden='true'>
              ↗
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
