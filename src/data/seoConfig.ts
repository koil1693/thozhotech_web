export const SITE_ORIGIN = 'https://thozho.tech';
export const OG_IMAGE_URL = `${SITE_ORIGIN}/og-image.png`;

export interface RouteSeoMeta {
  path: string;
  canonicalPath: string;
  title: string;
  description: string;
  robots: string;
  breadcrumbName: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What software and web development services does Thozho Technologies provide?',
    answer:
      'Thozho Technologies delivers custom software development (ERP, CRM, MIS, workflow automation), responsive websites and web applications, Android and iOS mobile apps, educational technology platforms, cloud infrastructure, data analytics, cybersecurity, and UI/UX design.',
  },
  {
    question: 'Do you build ERP, LMS, and admissions platforms for schools and colleges?',
    answer:
      'Yes. We build connected Educational Technology platforms covering online admissions, student information systems (SIS), learning management systems (LMS), online examinations, and academic administration.',
  },
  {
    question: 'Where is Thozho Technologies located and who do you serve?',
    answer:
      'Our office is in Singamparai, Mukkudal (627601), Tirunelveli District, Tamil Nadu, India. We partner with schools, SMEs, non-profits, public-sector teams, and enterprises across Tamil Nadu, India, and globally.',
  },
  {
    question: 'How do you handle security, backups, and ongoing maintenance after launch?',
    answer:
      'We build role-based access control, automated data backups, disaster recovery planning, and security audits into our delivery process, followed by continuous maintenance, updates, and technical support.',
  },
  {
    question: 'Can you modernize our existing spreadsheets or legacy desktop tools?',
    answer:
      'Yes. Through our Digital Transformation Consulting and custom software engineering, we migrate manual spreadsheets and aging desktop tools into unified, easy-to-use web and mobile platforms with minimal disruption.',
  },
];

const ROUTE_SEO_MAP: Record<string, RouteSeoMeta> = {
  '/': {
    path: '/',
    canonicalPath: '/',
    title: 'Thozho Technologies | Custom Software, Web, Mobile & EdTech',
    description:
      'Thozho Technologies (Tirunelveli, Tamil Nadu) builds custom software, ERP, web & mobile apps, EdTech platforms, cloud hosting, and cybersecurity solutions.',
    robots: 'index, follow',
    breadcrumbName: 'Home',
  },
  '/about': {
    path: '/about',
    canonicalPath: '/about',
    title: 'About Thozho Technologies | Human-Centered Software Partner',
    description:
      'Learn about Thozho Technologies — Your Digital Companion. Inspired by the Tamil word for friend, we deliver practical, scalable, and human-centered software.',
    robots: 'index, follow',
    breadcrumbName: 'About Us',
  },
  '/solutions': {
    path: '/solutions',
    canonicalPath: '/solutions',
    title: 'Services: Software, Web, Mobile, EdTech & Cloud | Thozho',
    description:
      'Explore 10 digital services from Thozho Technologies: custom ERP & CRM software, web & mobile apps, LMS & EdTech, cloud, data analytics, UI/UX, and cybersecurity.',
    robots: 'index, follow',
    breadcrumbName: 'Services',
  },
  '/services': {
    path: '/services',
    canonicalPath: '/solutions',
    title: 'Services: Software, Web, Mobile, EdTech & Cloud | Thozho',
    description:
      'Explore 10 digital services from Thozho Technologies: custom ERP & CRM software, web & mobile apps, LMS & EdTech, cloud, data analytics, UI/UX, and cybersecurity.',
    robots: 'index, follow',
    breadcrumbName: 'Services',
  },
  '/industries': {
    path: '/industries',
    canonicalPath: '/industries',
    title: 'Industries Served | Education, SMEs, Healthcare & Governance',
    description:
      'See how Thozho Technologies supports Education, Government, Healthcare, SMEs, Non-Profits, Institutions, Corporate, Retail, and Professional Services.',
    robots: 'index, follow',
    breadcrumbName: 'Industries',
  },
  '/engineering': {
    path: '/engineering',
    canonicalPath: '/engineering',
    title: 'Strategic Approach & Cybersecurity Standards | Thozho',
    description:
      'Discover our 6-stage approach (Discover, Design, Develop, Deploy, Support, Scale) and security, access control, backup, and continuity standards.',
    robots: 'index, follow',
    breadcrumbName: 'Approach',
  },
  '/approach': {
    path: '/approach',
    canonicalPath: '/engineering',
    title: 'Strategic Approach & Cybersecurity Standards | Thozho',
    description:
      'Discover our 6-stage approach (Discover, Design, Develop, Deploy, Support, Scale) and security, access control, backup, and continuity standards.',
    robots: 'index, follow',
    breadcrumbName: 'Approach',
  },
  '/contact': {
    path: '/contact',
    canonicalPath: '/contact',
    title: 'Contact Thozho Technologies | Tirunelveli, Tamil Nadu',
    description:
      'Contact Thozho Technologies in Singamparai, Mukkudal (Tirunelveli, Tamil Nadu) via contact form, email (thozhotech@gmail.com), live chat, or Google Maps.',
    robots: 'index, follow',
    breadcrumbName: 'Contact Us',
  },
  '/admin': {
    path: '/admin',
    canonicalPath: '/admin',
    title: 'Admin Inquiry Inbox | Thozho Technologies',
    description: 'Private admin portal for managing website inquiries.',
    robots: 'noindex, nofollow',
    breadcrumbName: 'Admin',
  },
};

export const NOT_FOUND_SEO: RouteSeoMeta = {
  path: '/404',
  canonicalPath: '/',
  title: 'Page Not Found | Thozho Technologies',
  description: 'The requested page could not be found on Thozho Technologies.',
  robots: 'noindex, nofollow',
  breadcrumbName: 'Not Found',
};

export const PRERENDER_ROUTES = [
  '/',
  '/about',
  '/solutions',
  '/industries',
  '/engineering',
  '/contact',
] as const;

export function getRouteSeoMeta(pathname: string): RouteSeoMeta {
  const normalized = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  return ROUTE_SEO_MAP[normalized] ?? NOT_FOUND_SEO;
}

export function buildJsonLdGraph(pathname: string): Record<string, unknown> {
  const meta = getRouteSeoMeta(pathname);
  const canonicalUrl = `${SITE_ORIGIN}${meta.canonicalPath}`;

  const organizationNode = {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${SITE_ORIGIN}/#organization`,
    name: 'Thozho Technologies',
    alternateName: 'THOZHO Technology',
    slogan: 'Your Digital Companion',
    url: SITE_ORIGIN,
    logo: `${SITE_ORIGIN}/logo-mark.png`,
    image: OG_IMAGE_URL,
    email: 'thozhotech@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '48-Pathinathar Street, Singamparai, Mukkudal',
      addressLocality: 'Tirunelveli',
      addressRegion: 'Tamil Nadu',
      postalCode: '627601',
      addressCountry: 'IN',
    },
    hasMap:
      'https://www.google.com/maps/search/?api=1&query=48+Pathinathar+Street+Singamparai+Mukkudal+627601+Tirunelveli+Tamil+Nadu+India',
    areaServed: ['Tirunelveli', 'Tamil Nadu', 'India', 'Worldwide'],
    knowsAbout: [
      'Custom Software Development',
      'Enterprise Resource Planning (ERP)',
      'Web Application Development',
      'Mobile Application Development',
      'Educational Technology & LMS',
      'Cloud Infrastructure & Cybersecurity',
    ],
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${SITE_ORIGIN}/#website`,
    url: SITE_ORIGIN,
    name: 'Thozho Technologies',
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
  };

  const webPageNode = {
    '@type': 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: meta.title,
    description: meta.description,
    isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    about: { '@id': `${SITE_ORIGIN}/#organization` },
  };

  const graph: Record<string, unknown>[] = [organizationNode, websiteNode, webPageNode];

  if (meta.canonicalPath !== '/' && meta.robots.startsWith('index')) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_ORIGIN}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: meta.breadcrumbName,
          item: canonicalUrl,
        },
      ],
    });
  }

  if (meta.canonicalPath === '/solutions') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
