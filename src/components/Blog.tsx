import Image from 'next/image';
import Link from 'next/link';
import { blogPosts, formatPostDate, readingTime } from '@/data/blog';
import SectionHeading from './SectionHeading';

export default function Blog() {
  if (blogPosts.length === 0) return null;

  return (
    <section id='blog' className='case-studies blog section reveal-left'>
      <SectionHeading section='blog'>
        Latest <strong>Writing</strong>
      </SectionHeading>

      <p className='case-studies-intro'>
        Plain-English explainers on web performance, security and AI.
      </p>

      <div className='case-study-grid'>
        {blogPosts.map((post) => (
          <article className='case-study-card blog-card' key={post.slug}>
            <Image
              src={post.cover.src}
              alt=''
              className='blog-card-cover'
              placeholder='blur'
              sizes='(max-width: 760px) 100vw, 540px'
            />

            <div className='case-study-meta'>
              <span>
                <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
              </span>
              <span>{readingTime(post)} min read</span>
            </div>

            <h3>
              <Link href={`/blog/${post.slug}`} className='case-study-link'>
                {post.title}
              </Link>
            </h3>

            <p>{post.description}</p>

            <ul className='case-study-tags' aria-label='Topics'>
              {post.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>

            <span className='case-study-cta' aria-hidden='true'>
              Read article ↗
            </span>

            {post.draft && <span className='draft-badge'>Draft</span>}
          </article>
        ))}
      </div>
    </section>
  );
}
