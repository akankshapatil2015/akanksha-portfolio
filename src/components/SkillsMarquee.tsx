import { marqueeSkills } from '@/data/skills';

export default function SkillsMarquee() {
  return (
    <section className='skills-marquee' aria-label='Technologies and AI tools'>
      <div className='skills-track'>
        <div className='skills-group'>
          {marqueeSkills.map((skill) => (
            <div className='marquee-skill' key={skill}>
              <span>{skill}</span>
            </div>
          ))}
        </div>

        <div className='skills-group' aria-hidden='true'>
          {marqueeSkills.map((skill) => (
            <div className='marquee-skill' key={`duplicate-${skill}`}>
              <span>{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
