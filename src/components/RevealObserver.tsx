'use client';

import { useEffect } from 'react';

/**
 * Adds `.visible` to `.reveal`, `.reveal-left` and `.reveal-right` elements
 * as they scroll into view. Renders nothing.
 */
export default function RevealObserver() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        // A low threshold so tall sections (e.g. Experience on mobile)
        // still trigger; a high one can never be reached when a section is
        // several times the viewport height.
        threshold: 0.08,
        rootMargin: '0px 0px -10% 0px',
      },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
