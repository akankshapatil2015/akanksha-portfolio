import { education } from '@/data/education';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section id='education' className='experience education section reveal-right'>
      <SectionHeading section='education'>
        <strong>Education</strong>
      </SectionHeading>

      <div className='experience-list'>
        {education.map((item) => (
          <article className='experience-card experience-card-compact' key={item.qualification}>
            <div className='experience-top'>
              <div>
                <span className='experience-period'>{item.period}</span>
                <h3>{item.qualification}</h3>
                <p className='experience-role'>{item.institution}</p>
              </div>
              <span className='experience-location'>{item.location}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
