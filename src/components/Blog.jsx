const posts = [
  {
    title: 'Optimizing LCP in React and Next.js',
    description:
      'Practical techniques for improving loading performance and reducing unnecessary work on the critical rendering path.',
    tags: ['Next.js', 'Performance'],
  },
  {
    title: 'Technical SEO for React Applications',
    description:
      'A practical look at metadata, structured data, semantic HTML, crawlability, and indexing.',
    tags: ['SEO', 'React'],
  },
  {
    title: 'Building a Visitor Counter with Supabase',
    description:
      'How I built a lightweight portfolio visitor counter using Supabase and a server-side API.',
    tags: ['React', 'Supabase'],
  },
];

function Blog() {
  return (
    <section id='blog' className='section blog reveal-left'>
      <div className='section-heading'>
          <span>06</span>
          <h2>
            Technical <strong>Notes</strong>
          </h2>
      </div>

      <div className='blog-grid'>
        {posts.map((post) => (
          <article className='blog-card' key={post.title}>
            <div className='blog-tags'>
              {post.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <h3>{post.title}</h3>

            <p>{post.description}</p>

            <a href='#'>Read article ↗</a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Blog;