import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

// Always run per request; never cache or prerender the count.
export const dynamic = 'force-dynamic';

let client: SupabaseClient | null = null;

/** Created lazily so `next build` doesn't need the Supabase env vars. */
function getSupabase(): SupabaseClient {
  if (!client) {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;
    if (!url || !key) {
      throw new Error('SUPABASE_URL and SUPABASE_SECRET_KEY must be set');
    }
    client = createClient(url, key);
  }
  return client;
}

function failure(error: unknown) {
  console.error('Visitor counter error:', error);
  return NextResponse.json({ error: 'Failed to process visitor count' }, { status: 500 });
}

/** Current visitor count. */
export async function GET() {
  try {
    const { data, error } = await getSupabase()
      .from('portfolio_stats')
      .select('visits')
      .eq('id', 1)
      .single();

    if (error) throw error;
    return NextResponse.json({ count: data.visits as number });
  } catch (error) {
    return failure(error);
  }
}

/** Record a new visit and return the updated count. */
export async function POST() {
  try {
    const { data, error } = await getSupabase().rpc('increment_portfolio_visits');

    if (error) throw error;
    return NextResponse.json({ count: data as number });
  } catch (error) {
    return failure(error);
  }
}
