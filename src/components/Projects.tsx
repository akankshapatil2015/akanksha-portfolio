'use client';

import Image from 'next/image';
import { useState } from 'react';
import { projectFilters, projects, type ProjectFilter } from '@/data/projects';
import { siteConfig } from '@/data/site';
import SectionHeading from './SectionHeading';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) =>
          project.technologies.some(
            (technology) => technology.toLowerCase() === activeFilter.toLowerCase(),
          ),
        );

  return (
    <section id='projects' className='projects section reveal-right'>
      <SectionHeading section='projects'>
        Selected <strong>projects</strong>
      </SectionHeading>

      <div className='project-filters' role='group' aria-label='Filter projects by technology'>
        {projectFilters.map((filter) => (
          <button
            key={filter}
            type='button'
            className={activeFilter === filter ? 'active' : ''}
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className='projects-grid'>
        {filteredProjects.map((project) => (
          <article className='project-item' key={project.number}>
            <a
              href={project.liveDemoLink}
              target='_blank'
              rel='noreferrer'
              className='project-image-wrapper'
              tabIndex={-1}
              aria-hidden='true'
            >
              <Image
                src={project.image}
                alt=''
                className='project-image'
                placeholder='blur'
                sizes='(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 360px'
              />

              <span className='project-number'>{project.number}</span>
            </a>

            <div className='project-title-row'>
              <h3>{project.title}</h3>

              <a
                href={project.liveDemoLink}
                target='_blank'
                rel='noreferrer'
                className='project-external-link'
                aria-label={`Open ${project.title} live demo`}
              >
                ↗
              </a>
            </div>

            <p className='project-description'>{project.description}</p>

            <div className='project-tech'>
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <div className='project-links'>
              <a href={project.liveDemoLink} target='_blank' rel='noreferrer'>
                Live Demo <span aria-hidden='true'>↗</span>
              </a>

              <a href={project.githubLink} target='_blank' rel='noreferrer'>
                GitHub <span aria-hidden='true'>↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className='projects-view-all'>
        <a href={siteConfig.social.github} target='_blank' rel='noreferrer'>
          View All Projects <span aria-hidden='true'>↗</span>
        </a>
      </div>
    </section>
  );
}
