import { blogPosts } from '@/data/blog';
import { toApiPostSummary } from '@/lib/api';

// Content only changes on deploy, so build this response once.
export const dynamic = 'force-static';

/** Published posts, newest first, without their full text. */
export function GET() {
  return Response.json({ posts: blogPosts.filter((post) => !post.draft).map(toApiPostSummary) });
}
