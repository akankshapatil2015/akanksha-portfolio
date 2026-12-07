'use client';

import { useEffect, useState } from 'react';
import { siteConfig } from '@/data/site';

const VISITED_KEY = 'portfolioVisited';

export default function Footer() {
  const [visitorCount, setVisitorCount] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const recordVisit = async () => {
      const hasVisited = sessionStorage.getItem(VISITED_KEY);
      // Mark before the request so a re-run of this effect (React Strict
      // Mode in development) reads instead of counting the visit twice.
      sessionStorage.setItem(VISITED_KEY, 'true');

      try {
        const response = await fetch('/api/visits', {
          method: hasVisited ? 'GET' : 'POST',
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Status ${response.status}`);

        const data: { count: number } = await response.json();
        setVisitorCount(data.count);
      } catch (error) {
        // The counter is optional (e.g. no Supabase env vars locally), so warn
        // rather than error; the footer simply hides the count.
        if (!controller.signal.aborted) {
          console.warn('Visitor count unavailable:', error);
        }
      }
    };

    recordVisit();
    return () => controller.abort();
  }, []);

  return (
    <footer className='site-footer'>
      <p>
        © {new Date().getFullYear()} {siteConfig.name}
      </p>
      {visitorCount !== null && visitorCount > 0 && (
        <p>{visitorCount.toLocaleString()} portfolio views</p>
      )}
    </footer>
  );
}
