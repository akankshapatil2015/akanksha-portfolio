import { aboutParagraphs, focusAreas } from '@/data/about';
import { education } from '@/data/education';
import { experience } from '@/data/experience';
import { siteConfig } from '@/data/site';
import { highlights, skillGroups } from '@/data/skills';
import { absoluteUrl } from '@/lib/api';

// Content only changes on deploy, so build this response once.
export const dynamic = 'force-static';

export function GET() {
  return Response.json({
    name: siteConfig.name,
    role: siteConfig.role,
    location: siteConfig.location,
    email: siteConfig.email,
    phone: siteConfig.phone,
    websiteUrl: siteConfig.url,
    resumeUrl: absoluteUrl(siteConfig.resume),
    contactFormEndpoint: siteConfig.contactFormEndpoint,
    social: siteConfig.social,
    about: aboutParagraphs,
    focusAreas,
    experience: experience.map((job) => ({
      company: job.company,
      role: job.role,
      period: job.period,
      location: job.location ?? null,
      summary: job.summary ?? null,
      highlights: job.highlights ?? [],
      tech: job.tech ?? [],
    })),
    education,
    highlights,
    skillGroups,
  });
}
