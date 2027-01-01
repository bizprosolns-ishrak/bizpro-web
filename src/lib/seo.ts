import { SITE } from '@/data/site';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export function buildPageTitle(title?: string): string {
  if (!title) {
    return `${SITE.name} — ${SITE.tagline}`;
  }
  if (title.includes(SITE.name)) {
    return title;
  }
  return `${title} | ${SITE.name}`;
}

export function buildCanonicalUrl(pathname: string): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const clean = normalized === '/' ? '/' : normalized.replace(/\/+$/, '');
  return new URL(clean, SITE.domain).toString();
}

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.domain,
    logo: `${SITE.domain}/icons/bp-monogram.svg`,
    slogan: SITE.tagline,
    description: SITE.description,
    email: SITE.email,
    telephone: SITE.contact.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'H11, R1, Banasree, Rampura',
      addressLocality: 'Dhaka',
      addressCountry: 'BD',
    },
    areaServed: ['BD', 'Worldwide'],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: SITE.contact.phone,
      email: SITE.email,
      availableLanguage: ['English'],
    },
  };
}

export function buildWebsiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.domain,
    description: SITE.description,
    inLanguage: 'en',
  };
}

export function buildServiceSchema(params: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: params.name,
    serviceType: params.serviceType,
    description: params.description,
    url: buildCanonicalUrl(params.url),
    provider: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.domain,
    },
    areaServed: ['Bangladesh', 'International'],
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.url),
    })),
  };
}

export function buildFAQSchema(faqs: FAQItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
