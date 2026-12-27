import { projectFilters, projects } from '@/data/projects';
import { toApiImage } from '@/lib/api';

// Content only changes on deploy, so build this response once.
export const dynamic = 'force-static';

export function GET() {
  return Response.json({
    filters: projectFilters,
    projects: projects.map((project) => ({
      number: project.number,
      title: project.title,
      description: project.description,
      technologies: project.technologies,
      image: toApiImage(project.image, `Screenshot of ${project.title}`),
      liveDemoUrl: project.liveDemoLink,
      githubUrl: project.githubLink,
    })),
  });
}
