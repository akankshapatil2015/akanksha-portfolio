import { skillGroups } from '@/data/skills';
import SectionHeading from './SectionHeading';

export default function Skills() {
  return (
    <section id='skills' className='skills section reveal-left'>
      <SectionHeading section='skills'>
        Technical <strong>Skills</strong>
      </SectionHeading>

      <div className='skills-grid'>
        {skillGroups.map((group, index) => (
          <div className='skill-group' key={group.title}>
            <div className='skill-group-header'>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{group.title}</h3>
            </div>

            <div className='skill-tags'>
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
