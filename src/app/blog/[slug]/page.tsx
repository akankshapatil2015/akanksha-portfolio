import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import Navbar from '@/components/Navbar';
import { blogPosts, formatPostDate, getBlogPost, readingTime } from '@/data/blog';
import { siteConfig } from '@/data/site';

// Only the posts known at build time exist; anything else is a 404.
export const dynamicParams = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const title = `${post.title} | ${siteConfig.name}`;
  const path = `/blog/${post.slug}`;

  return {
    title,
    description: post.description,
    keywords: [post.keyword, ...post.tags],
    alternates: { canonical: path },
    robots: post.draft ? { index: false, follow: false } : undefined,
    openGraph: {
      type: 'article',
      url: path,
      title,
      description: post.description,
      publishedTime: post.publishedAt,
      authors: [siteConfig.name],
      tags: post.tags,
      images: [{ url: post.cover.src.src, width: post.cover.src.width, height: post.cover.src.height, alt: post.cover.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: post.description,
      images: [post.cover.src.src],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const url = `${siteConfig.url}/blog/${post.slug}`;
  const index = blogPosts.findIndex((item) => item.slug === post.slug);
  const next = blogPosts.length > 1 ? blogPosts[(index + 1) % blogPosts.length] : null;

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.description,
        url,
        mainEntityOfPage: url,
        image: `${siteConfig.url}${post.cover.src.src}`,
        datePublished: post.publishedAt,
        author: { '@type': 'Person', name: siteConfig.name, url: siteConfig.url },
        keywords: [post.keyword, ...post.tags].join(', '),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteConfig.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteConfig.url}/#blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <Navbar />

      <main className='case-study-page'>
        <article className='case-study-article'>
          {post.draft && (
            <p className='draft-banner' role='note'>
              Draft: visible only in development. Set <code>draft: false</code> in{' '}
              <code>src/data/blog.ts</code> to publish.
            </p>
          )}

          <nav aria-label='Breadcrumb' className='case-study-breadcrumb'>
            <Link href='/#blog'>← All articles</Link>
          </nav>

          <header className='case-study-header'>
            <p className='case-study-eyebrow'>
              {siteConfig.name} · <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time> ·{' '}
              {readingTime(post)} min read
            </p>
            <h1>{post.title}</h1>
            <p className='case-study-summary'>{post.description}</p>

            <ul className='case-study-tags' aria-label='Topics'>
              {post.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </header>

          <Image
            src={post.cover.src}
            alt={post.cover.alt}
            className='blog-cover'
            placeholder='blur'
            preload
            sizes='(max-width: 868px) calc(100vw - 48px), 820px'
          />

          {post.sections.map((section) => (
            <section className='case-study-section' key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
              {section.figure && (
                <figure className='blog-figure'>
                  <Image
                    src={section.figure.src}
                    alt={section.figure.alt}
                    placeholder='blur'
                    sizes='(max-width: 868px) calc(100vw - 48px), 820px'
                  />
                  {section.figure.caption && <figcaption>{section.figure.caption}</figcaption>}
                </figure>
              )}
            </section>
          ))}

          <footer className='case-study-footer'>
            {next && (
              <Link href={`/blog/${next.slug}`} className='secondary-button'>
                Next article <span aria-hidden='true'>→</span>
              </Link>
            )}
            <Link href='/#contact' className='primary-button'>
              Get in touch
            </Link>
          </footer>
        </article>
      </main>

      <Footer />
    </>
  );
}
