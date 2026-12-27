/**
 * Shapes for the public read-only content API (/api/v1/*) used by the
 * mobile app. Built from the same data files as the website, so both always
 * show the same content. Keep these types stable: the app depends on them.
 */
import type { StaticImageData } from 'next/image';
import type { BlogImage, BlogPost, BlogSection } from '@/data/blog';
import { readingTime } from '@/data/blog';
import { siteConfig } from '@/data/site';

export interface ApiImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

export interface ApiPostSummary {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  readingMinutes: number;
  tags: string[];
  cover: ApiImage;
  /** The post on the website, for sharing. */
  webUrl: string;
}

export interface ApiPostSection {
  heading: string;
  paragraphs: string[];
  bullets: string[];
  figure: (ApiImage & { caption: string | null }) | null;
}

export interface ApiPost extends ApiPostSummary {
  sections: ApiPostSection[];
}

export function absoluteUrl(path: string): string {
  return path.startsWith('http') ? path : `${siteConfig.url}${path}`;
}

export function toApiImage(src: StaticImageData, alt: string): ApiImage {
  return { url: absoluteUrl(src.src), width: src.width, height: src.height, alt };
}

function toApiFigure(figure: BlogImage | undefined): ApiPostSection['figure'] {
  if (!figure) return null;
  return { ...toApiImage(figure.src, figure.alt), caption: figure.caption ?? null };
}

function toApiSection(section: BlogSection): ApiPostSection {
  return {
    heading: section.heading,
    paragraphs: section.paragraphs ?? [],
    bullets: section.bullets ?? [],
    figure: toApiFigure(section.figure),
  };
}

export function toApiPostSummary(post: BlogPost): ApiPostSummary {
  return {
    slug: post.slug,
    title: post.title,
    description: post.description,
    publishedAt: post.publishedAt,
    readingMinutes: readingTime(post),
    tags: post.tags,
    cover: toApiImage(post.cover.src, post.cover.alt),
    webUrl: absoluteUrl(`/blog/${post.slug}`),
  };
}

export function toApiPost(post: BlogPost): ApiPost {
  return { ...toApiPostSummary(post), sections: post.sections.map(toApiSection) };
}
