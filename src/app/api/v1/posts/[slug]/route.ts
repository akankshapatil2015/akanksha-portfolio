import { blogPosts, getBlogPost } from '@/data/blog';
import { toApiPost } from '@/lib/api';

// Published posts are built once at deploy time. Any other slug reaches the
// handler at request time and gets a JSON 404 (not the website's HTML 404 page).
export function generateStaticParams() {
  return blogPosts.filter((post) => !post.draft).map((post) => ({ slug: post.slug }));
}

export async function GET(_request: Request, { params }: RouteContext<'/api/v1/posts/[slug]'>) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post || post.draft) {
    return Response.json({ error: 'Post not found' }, { status: 404 });
  }

  return Response.json(toApiPost(post));
}
