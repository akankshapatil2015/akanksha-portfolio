import { siteConfig } from '@/data/site';
import JsonLd from './JsonLd';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  url: siteConfig.url,
  image: `${siteConfig.url}/og-image.png`,
  email: `mailto:${siteConfig.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Pune',
    addressCountry: 'IN',
  },
  sameAs: [siteConfig.social.github, siteConfig.social.linkedin],
  knowsAbout: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Technical SEO', 'Web Performance'],
};

export default function PersonJsonLd() {
  return <JsonLd data={personJsonLd} />;
}
