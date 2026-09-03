import { useState } from 'react';
import antigravityImage from '../assets/antigravity.png';
import dashboardImage from '../assets/dashboard.png';
import accredianImage from '../assets/accredian.png';
import extrovertsImage from '../assets/extroverts.png';
import game2048Image from '../assets/game2048.png';

function Projects() {
  const projects = [
    {
      number: '01',
      title: 'Accredian Enterprise Website Clone',
      description:
        'Built with reusable React components and responsive layouts, including navigation, FAQ interactions, lead capture, API integration, and mobile-first UI behavior.',
      technologies: [
        'Next.js',
        'TypeScript',
        'Tailwind CSS',
        'API Integration',
        'Responsive UI',
        'SEO',
      ],
      image: accredianImage,
      liveDemoLink: 'https://accredian-enterprise-clone-o9bmdpcc9.vercel.app/',
      githubLink:
        'https://github.com/akankshapatil2015/accredian-enterprise-clone',
    },

    {
      number: '02',
      title: 'Anti-Gravity Interactive Simulation',
      description:
        'A browser-based physics experiment with Matter.js, Canvas rendering, collision detection, and responsive interactions.',
      technologies: [
        'JavaScript',
        'Matter.js',
        'HTML5 Canvas',
        'Physics Simulation',
        'Performance',
      ],
      image: antigravityImage,
      liveDemoLink: 'https://antigravity-clone-psi.vercel.app/',
      githubLink: 'https://github.com/akankshapatil2015/antigravity-clone',
    },

    {
      number: '03',
      title: 'Interactive React Dashboard',
      description:
        'A dashboard concept centered on reusable React components, flexible layouts, and clear interactive states.',
      technologies: ['React', 'JavaScript', 'CSS', 'Responsive UI'],
      image: dashboardImage,
      liveDemoLink: 'https://dashboard-ui-virid-three.vercel.app/',
      githubLink: 'https://github.com/akankshapatil2015/dashboard-ui',
    },

    {
      number: '04',
      title: 'Extroverts Signup Wizard',
      description:
        'A responsive multi-step signup experience built with React, featuring form validation, step navigation, interactive UI states, loading feedback, and a mobile-first design.',
      technologies: [
        'React',
        'JavaScript',
        'CSS',
        'Multi-step Form',
        'Form Validation',
        'Responsive UI',
      ],
      image: extrovertsImage,
      liveDemoLink: 'https://extroverts-signup-wizard-three.vercel.app/',
      githubLink:
        'https://github.com/akankshapatil2015/extroverts-signup-wizard',
    },
    {
      number: '05',
      title: '2048 Game Implementation',
      description:
        'A browser-based 2048 game built with HTML, CSS, and JavaScript, featuring tile merging, keyboard controls, game-over detection, a restart flow, and a responsive game interface.',
      technologies: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'Game Logic',
        'DOM Manipulation',
        'Responsive UI',
      ],
      image: game2048Image,
      liveDemoLink: 'https://game-2048-dusky.vercel.app/',
      githubLink: 'https://github.com/akankshapatil2015/game-2048',
    },
  ];

  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) =>
          project.technologies.some(
            (technology) =>
              technology.toLowerCase() === activeFilter.toLowerCase(),
          ),
        );

  return (
    <section id='projects' className='projects section reveal-right'>
      <div className='section-heading'>
          <span>03</span>
          <h2>
            Selected <strong>projects</strong>
          </h2>
      </div>

      <div className='project-filters'>
        {['All', 'React', 'Next.js', 'JavaScript'].map((filter) => (
          <button
            key={filter}
            type='button'
            className={activeFilter === filter ? 'active' : ''}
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
            >
              <img
                src={project.image}
                alt={`${project.title} project screenshot`}
                className='project-image'
                loading='lazy'
                decoding='async'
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
                aria-label={`Open ${project.title}`}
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
                Live Demo ↗
              </a>

              <a href={project.githubLink} target='_blank' rel='noreferrer'>
                GitHub ↗
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className='projects-view-all'>
        <a
          href='https://github.com/akankshapatil2015'
          target='_blank'
          rel='noreferrer'
        >
          View All Projects ↗
        </a>
      </div>
    </section>
  );
}

export default Projects;
