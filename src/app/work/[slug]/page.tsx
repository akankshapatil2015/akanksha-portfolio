import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import Navbar from '@/components/Navbar';
import { caseStudies, getCaseStudy } from '@/data/caseStudies';
import { siteConfig } from '@/data/site';

// Only the case studies known at build time exist; anything else is a 404.
export const dynamicParams = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  const title = `${study.title} | ${siteConfig.name}`;
  const path = `/work/${study.slug}`;

  return {
    title,
    description: study.summary,
    alternates: { canonical: path },
    robots: study.draft ? { index: false, follow: false } : undefined,
    openGraph: {
      type: 'article',
      url: path,
      title,
      description: study.summary,
      images: ['/og-image.png'],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: study.summary,
      images: ['/og-image.png'],
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const url = `${siteConfig.url}/work/${study.slug}`;
  const index = caseStudies.findIndex((item) => item.slug === study.slug);
  const next = caseStudies.length > 1 ? caseStudies[(index + 1) % caseStudies.length] : null;

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: study.title,
        description: study.summary,
        url,
        image: `${siteConfig.url}/og-image.png`,
        author: { '@type': 'Person', name: siteConfig.name, url: siteConfig.url },
        keywords: study.tags.join(', '),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteConfig.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Case Studies', item: `${siteConfig.url}/#case-studies` },
          { '@type': 'ListItem', position: 3, name: study.title, item: url },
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
          {study.draft && (
            <p className='draft-banner' role='note'>
              Draft: visible only in development. Set <code>draft: false</code> in{' '}
              <code>src/data/caseStudies.ts</code> to publish.
            </p>
          )}

          <nav aria-label='Breadcrumb' className='case-study-breadcrumb'>
            <Link href='/#case-studies'>← All case studies</Link>
          </nav>

          <header className='case-study-header'>
            <p className='case-study-eyebrow'>
              {study.company} · {study.role} · {study.period}
            </p>
            <h1>{study.title}</h1>
            <p className='case-study-summary'>{study.summary}</p>

            <ul className='case-study-tags' aria-label='Technologies'>
              {study.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </header>

          <dl className='case-study-metrics case-study-metrics-large'>
            {study.metrics.map((metric) => (
              <div key={metric.label}>
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>

          {study.sections.map((section) => (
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
            </section>
          ))}

          <footer className='case-study-footer'>
            {next && (
              <Link href={`/work/${next.slug}`} className='secondary-button'>
                Next: {next.company} <span aria-hidden='true'>→</span>
              </Link>
            )}
            <Link href='/#contact' className='primary-button'>
              Let&apos;s work together
            </Link>
          </footer>
        </article>
      </main>

      <Footer />
    </>
  );
}
