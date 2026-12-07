import { experience } from '@/data/experience';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section id='experience' className='experience section reveal-left'>
      <SectionHeading section='experience'>
        Professional <strong>Experience</strong>
      </SectionHeading>

      <div className='experience-list'>
        {experience.map((job) => (
          <article className='experience-card' key={job.company}>
            <div className='experience-top'>
              <div>
                <span className='experience-period'>{job.period}</span>
                <h3>{job.company}</h3>
                <p className='experience-role'>{job.role}</p>
              </div>
              <span className='experience-location'>{job.location}</span>
            </div>

            <div className='experience-content'>
              <p>{job.summary}</p>

              <ul>
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>

            <div className='experience-tech'>
              {job.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
