import { experience } from '@/data/experience';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section id='experience' className='experience section reveal-left'>
      <SectionHeading section='experience'>
        Professional <strong>Experience</strong>
      </SectionHeading>

      <div className='experience-list'>
        {experience.map((job) => {
          const hasDetails = Boolean(job.summary || job.highlights?.length);

          return (
            <article
              className={hasDetails ? 'experience-card' : 'experience-card experience-card-compact'}
              key={job.company}
            >
              <div className='experience-top'>
                <div>
                  <span className='experience-period'>{job.period}</span>
                  <h3>{job.company}</h3>
                  <p className='experience-role'>{job.role}</p>
                </div>
                {job.location && <span className='experience-location'>{job.location}</span>}
              </div>

              {hasDetails && (
                <div className='experience-content'>
                  {job.summary && <p>{job.summary}</p>}

                  {job.highlights && job.highlights.length > 0 && (
                    <ul>
                      {job.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {job.tech && job.tech.length > 0 && (
                <div className='experience-tech'>
                  {job.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
