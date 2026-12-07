import Link from 'next/link';
import { caseStudies } from '@/data/caseStudies';
import SectionHeading from './SectionHeading';

export default function CaseStudies() {
  if (caseStudies.length === 0) return null;

  return (
    <section id='case-studies' className='case-studies section reveal-right'>
      <SectionHeading section='case-studies'>
        Case <strong>Studies</strong>
      </SectionHeading>

      <p className='case-studies-intro'>
        A closer look at production work: the problem, what I built, and what changed.
      </p>

      <div className='case-study-grid'>
        {caseStudies.map((study) => (
          <article className='case-study-card' key={study.slug}>
            <div className='case-study-meta'>
              <span>{study.company}</span>
              <span>{study.period}</span>
            </div>

            <h3>
              <Link href={`/work/${study.slug}`} className='case-study-link'>
                {study.title}
              </Link>
            </h3>

            <p>{study.summary}</p>

            <dl className='case-study-metrics'>
              {study.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                </div>
              ))}
            </dl>

            <span className='case-study-cta' aria-hidden='true'>
              Read case study ↗
            </span>

            {study.draft && <span className='draft-badge'>Draft</span>}
          </article>
        ))}
      </div>
    </section>
  );
}
