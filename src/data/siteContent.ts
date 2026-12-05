export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  summary: string;
  items: string[];
  icon:
    | 'code'
    | 'globe'
    | 'smartphone'
    | 'graduation'
    | 'compass'
    | 'cloud'
    | 'chart'
    | 'shield'
    | 'palette'
    | 'megaphone';
}

export interface StrategicStep {
  step: string;
  title: string;
  description: string;
}

export interface CoreValue {
  title: string;
  description: string;
}

export interface PhilosophyItem {
  title: string;
  description: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  summary: string;
}

export interface EngineeringStandard {
  code: string;
  title: string;
  principle: string;
  implementation: string;
  controls: string[];
}

export const COMPANY_INFO = {
  name: 'Thozho Technologies',
  brandTagline: 'Your Digital Companion',
  domain: 'thozho.tech',
  tagline: 'Your Digital Companion for Meaningful Digital Transformation.',
  subTagline:
    'At Thozho Technologies, we believe technology should not be complicated—it should be a trusted companion that helps people, organizations, and businesses grow with confidence.',
  email: 'thozhotech@gmail.com',
  phone: '', // Optional: add phone/WhatsApp number when ready
  addressLines: [
    'Thozho Technologies',
    '48-Pathinathar Street',
    'Singamparai, Mukkudal – 627601',
    'Tirunelveli District, Tamil Nadu, India',
  ],
  location: '48-Pathinathar Street, Singamparai, Mukkudal – 627601, Tirunelveli District, Tamil Nadu, India',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=48%20Pathinathar%20Street%2C%20Singamparai%2C%20Mukkudal%20627601%2C%20Tirunelveli%2C%20Tamil%20Nadu%2C%20India&t=&z=15&ie=UTF8&iwloc=&output=embed',
  mapExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=48+Pathinathar+Street+Singamparai+Mukkudal+627601+Tirunelveli+Tamil+Nadu+India',
  responseSla: 'Within 1 business day',
};

export const TAWK_CONFIG = {
  // Set VITE_TAWK_PROPERTY_ID and VITE_TAWK_WIDGET_ID in environment or update these when ready
  propertyId: import.meta.env.VITE_TAWK_PROPERTY_ID ?? '',
  widgetId: import.meta.env.VITE_TAWK_WIDGET_ID ?? '',
  portalUrl: 'https://www.tawk.to/',
};

export const ABOUT_CONTENT = {
  introParagraphs: [
    'At Thozho Technologies, we believe technology should not be complicated—it should be a trusted companion that helps people, organizations, and businesses grow with confidence.',
    'The word "Thozho" is inspired by the Tamil word for friend or companion, reflecting our core philosophy: building technology that works alongside people, not above them. We are committed to creating innovative, reliable, and user-centric digital solutions that simplify processes, improve productivity, and drive meaningful transformation.',
    'Whether it is a startup seeking digital presence, an educational institution requiring automation, a business aiming for operational efficiency, or a government organization looking for digital governance solutions, Thozho Technologies stands as a dependable partner throughout the journey.',
    'We combine technology, creativity, strategy, and human understanding to deliver solutions that are not only technically sound but also practical, scalable, and future-ready.',
  ],
  vision:
    'To become a globally trusted technology partner that empowers individuals, institutions, businesses, and communities through innovative and human-centered digital solutions.',
  mission: [
    'To develop technology solutions that solve real-world challenges.',
    'To bridge the gap between people and technology through user-friendly innovations.',
    'To enable digital transformation for organizations of all sizes.',
    'To deliver reliable, secure, and scalable solutions with excellence.',
    'To foster long-term relationships built on trust, integrity, and collaboration.',
    'To contribute to social and economic development through responsible technology.',
  ],
  philosophy: [
    {
      title: 'Technology with a Human Touch',
      description:
        'Technology is most powerful when it understands people. Every solution we build begins with understanding the needs, challenges, and aspirations of our clients.',
    },
    {
      title: 'Innovation with Purpose',
      description:
        'We do not innovate for the sake of innovation. We create meaningful solutions that deliver measurable outcomes and lasting value.',
    },
    {
      title: 'Partnership Beyond Projects',
      description:
        'We view every client relationship as a long-term partnership. Our success is measured by the success of our clients.',
    },
  ] satisfies PhilosophyItem[],
  promise: [
    "At Thozho Technologies, we don't merely develop software—we build relationships, create opportunities, and empower transformation.",
    'We aspire to be more than a technology company. We strive to become a trusted companion in your digital journey, helping you navigate challenges, embrace innovation, and achieve sustainable growth.',
  ],
};

export const SERVICES_LIST: ServiceCategory[] = [
  {
    id: 'software-development',
    number: '01',
    title: 'Software Development',
    summary: 'Custom-built software solutions designed to meet unique business requirements.',
    items: [
      'Enterprise Applications',
      'Management Information Systems (MIS)',
      'ERP Solutions',
      'CRM Solutions',
      'Workflow Automation Systems',
      'Business Process Automation',
    ],
    icon: 'code',
  },
  {
    id: 'web-development',
    number: '02',
    title: 'Web Development',
    summary: 'Modern, responsive, and scalable web solutions.',
    items: [
      'Corporate Websites',
      'E-Commerce Platforms',
      'Educational Portals',
      'Institutional Websites',
      'Dynamic Web Applications',
      'Content Management Systems',
    ],
    icon: 'globe',
  },
  {
    id: 'mobile-development',
    number: '03',
    title: 'Mobile Application Development',
    summary: 'Powerful mobile experiences for Android and iOS.',
    items: [
      'Native Applications',
      'Cross-Platform Applications',
      'Business Applications',
      'Educational Applications',
      'Service-Based Mobile Solutions',
    ],
    icon: 'smartphone',
  },
  {
    id: 'edtech-solutions',
    number: '04',
    title: 'Educational Technology Solutions',
    summary: 'Specialized solutions for schools, colleges, universities, and training institutions.',
    items: [
      'Learning Management Systems',
      'Student Information Systems',
      'Online Examination Platforms',
      'Admission Management Systems',
      'Academic Administration Solutions',
      'Digital Content Delivery Platforms',
    ],
    icon: 'graduation',
  },
  {
    id: 'digital-transformation',
    number: '05',
    title: 'Digital Transformation Consulting',
    summary: 'Helping organizations transition into the digital era.',
    items: [
      'Digital Readiness Assessment',
      'Process Reengineering',
      'Technology Roadmaps',
      'Automation Strategy',
      'Change Management Support',
    ],
    icon: 'compass',
  },
  {
    id: 'cloud-infrastructure',
    number: '06',
    title: 'Cloud & Infrastructure Services',
    summary: 'Secure, scalable, and reliable technology infrastructure.',
    items: [
      'Cloud Migration',
      'Cloud Hosting',
      'Data Backup Solutions',
      'Disaster Recovery Planning',
      'Infrastructure Optimization',
    ],
    icon: 'cloud',
  },
  {
    id: 'data-analytics',
    number: '07',
    title: 'Data Analytics & Intelligence',
    summary: 'Transforming data into actionable insights.',
    items: [
      'Business Intelligence Dashboards',
      'Data Visualization',
      'Reporting Solutions',
      'Predictive Analytics',
      'Performance Monitoring Systems',
    ],
    icon: 'chart',
  },
  {
    id: 'cybersecurity',
    number: '08',
    title: 'Cybersecurity Solutions',
    summary: 'Protecting digital assets and ensuring business continuity.',
    items: [
      'Security Audits',
      'Vulnerability Assessments',
      'Access Management',
      'Data Protection Solutions',
      'Security Awareness Programs',
    ],
    icon: 'shield',
  },
  {
    id: 'ui-ux-design',
    number: '09',
    title: 'UI/UX Design',
    summary: 'Designing intuitive and engaging digital experiences.',
    items: [
      'User Experience Research',
      'User Interface Design',
      'Prototype Development',
      'Accessibility Optimization',
      'Design Systems',
    ],
    icon: 'palette',
  },
  {
    id: 'branding-digital-presence',
    number: '10',
    title: 'Branding & Digital Presence',
    summary: 'Helping organizations establish a strong digital identity.',
    items: [
      'Brand Strategy',
      'Website Branding',
      'Digital Marketing Support',
      'Social Media Presence',
      'Creative Content Solutions',
    ],
    icon: 'megaphone',
  },
];

export const STRATEGIC_APPROACH: StrategicStep[] = [
  {
    step: '01',
    title: 'Discover',
    description: 'We begin by understanding your organization, goals, challenges, and opportunities.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'We create practical and innovative solution frameworks tailored to your needs.',
  },
  {
    step: '03',
    title: 'Develop',
    description: 'Our team transforms ideas into robust digital products using modern technologies.',
  },
  {
    step: '04',
    title: 'Deploy',
    description: 'We ensure seamless implementation with minimal disruption.',
  },
  {
    step: '05',
    title: 'Support',
    description: 'We provide continuous maintenance, upgrades, and technical assistance.',
  },
  {
    step: '06',
    title: 'Scale',
    description: 'We help clients grow by adapting solutions to evolving business requirements.',
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    title: 'Trust',
    description: 'Building relationships through honesty, transparency, and accountability.',
  },
  {
    title: 'Innovation',
    description: 'Continuously exploring new possibilities and emerging technologies.',
  },
  {
    title: 'Excellence',
    description: 'Delivering quality solutions that exceed expectations.',
  },
  {
    title: 'Collaboration',
    description: 'Working together with clients as partners in success.',
  },
  {
    title: 'Integrity',
    description: 'Doing what is right, even when no one is watching.',
  },
  {
    title: 'Sustainability',
    description: 'Creating solutions that remain relevant and valuable over time.',
  },
];

export const WHY_CHOOSE_US: string[] = [
  'Human-Centered Approach',
  'Innovative & Future-Ready Solutions',
  'Domain Expertise Across Industries',
  'Quality-Driven Development',
  'Reliable Support & Maintenance',
  'Scalable and Secure Technologies',
  'Affordable and Value-Focused Services',
  'Long-Term Technology Partnership',
];

export const INDUSTRIES_LIST: IndustryItem[] = [
  {
    id: 'education',
    name: 'Education',
    summary:
      'Schools, colleges, universities, and training institutions adopting LMS, admissions, SIS, and online examination systems.',
  },
  {
    id: 'government',
    name: 'Government & Public Sector',
    summary:
      'Digital governance portals, transparent citizen service workflows, and accountable record-keeping systems.',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    summary:
      'Patient-centric administration, appointment workflows, secure data protection, and operational dashboards.',
  },
  {
    id: 'sme',
    name: 'Small & Medium Enterprises',
    summary:
      'Practical ERP, CRM, billing, inventory, and workflow automation built to help growing businesses scale efficiently.',
  },
  {
    id: 'non-profit',
    name: 'Non-Profit Organizations',
    summary:
      'Donor, member, and program management portals designed for transparency, outreach, and resource efficiency.',
  },
  {
    id: 'religious-social',
    name: 'Religious & Social Institutions',
    summary:
      'Community administration, institutional networks, receipts, registries, and multilingual digital portals.',
  },
  {
    id: 'corporate',
    name: 'Corporate Enterprises',
    summary:
      'Enterprise MIS, cross-department automation, BI analytics, cloud hosting, and cybersecurity governance.',
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-Commerce',
    summary:
      'Modern storefronts, mobile shopping apps, order management, and real-time analytics dashboards.',
  },
  {
    id: 'professional-services',
    name: 'Professional Services',
    summary:
      'Client portals, scheduling, billing automation, document workflows, and digital brand presence.',
  },
];

export const ENGINEERING_STANDARDS: EngineeringStandard[] = [
  {
    code: 'STD-01',
    title: 'Access Management & Accountability',
    principle: 'Technology works safely when permissions match real organizational roles.',
    implementation:
      'Role-based access control, server-side authorization checks, and multi-stage approval workflows protect sensitive administrative and financial operations.',
    controls: [
      'Role-scoped authentication & session protection',
      'Approval checkpoints on critical financial and institutional actions',
      'Rate limiting, input validation & security headers across endpoints',
    ],
  },
  {
    code: 'STD-02',
    title: 'Auditability & Data Protection',
    principle: 'Reliable systems maintain accurate records and protect stakeholder trust.',
    implementation:
      'Structured audit logs, regular data backups, and disaster recovery planning ensure continuity and verifiable history for every key action.',
    controls: [
      'Activity and change-history logging with actor metadata',
      'Automated backup policies & recovery testing',
      'HTTPS encryption in transit and strict privacy hygiene',
    ],
  },
  {
    code: 'STD-03',
    title: 'Scalable, Maintainable Architecture',
    principle: 'Solutions should adapt smoothly as your organization grows.',
    implementation:
      'Clean modular software design across web, mobile, and cloud layers lets teams expand features without disrupting live operations.',
    controls: [
      'Modular backend services and clean API contracts',
      'Responsive, accessible UI/UX design systems',
      'Zero-downtime deployment patterns & performance monitoring',
    ],
  },
  {
    code: 'STD-04',
    title: 'Security Audits & Continuous Support',
    principle: 'Long-term partnership means keeping systems healthy after launch.',
    implementation:
      'We pair pre-launch security reviews and vulnerability checks with ongoing maintenance, updates, and responsive technical support.',
    controls: [
      'Dependency vulnerability audits & strict Content Security Policy',
      'Automated verification checks before production releases',
      'Continuous monitoring, upgrades & technical support SLAs',
    ],
  },
];
