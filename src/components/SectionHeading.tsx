import type { ReactNode } from 'react';
import { sectionNumber, type SectionId } from '@/data/site';

interface SectionHeadingProps {
  section: SectionId;
  children: ReactNode;
}

export default function SectionHeading({ section, children }: SectionHeadingProps) {
  return (
    <div className='section-heading'>
      <span aria-hidden='true'>{sectionNumber(section)}</span>
      <h2>{children}</h2>
    </div>
  );
}
