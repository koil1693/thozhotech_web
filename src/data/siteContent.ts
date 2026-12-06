export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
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

export interface WhyChooseCard {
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
  tagline: 'Software That Feels Like a Partner, Not a Puzzle.',
  subTagline:
    'Named after the Tamil word for friend, Thozho Technologies designs web, mobile, cloud, and enterprise systems that simplify daily work—for schools, growing businesses, and public institutions.',
  email: 'thozhotech@gmail.com',
  phone: '', // Optional: add phone/WhatsApp number when ready
  addressLines: [
    'Thozho Technologies',
    '48-Pathinathar Street',
    'Singamparai, Mukkudal – 627601',
    'Tirunelveli District, Tamil Nadu, India',
  ],
  location:
    '48-Pathinathar Street, Singamparai, Mukkudal – 627601, Tirunelveli District, Tamil Nadu, India',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=48%20Pathinathar%20Street%2C%20Singamparai%2C%20Mukkudal%20627601%2C%20Tirunelveli%2C%20Tamil%20Nadu%2C%20India&t=&z=15&ie=UTF8&iwloc=&output=embed',
  mapExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=48+Pathinathar+Street+Singamparai+Mukkudal+627601+Tirunelveli+Tamil+Nadu+India',
  responseSla: 'Within 1 business day',
};

export const TAWK_CONFIG = {
  propertyId: import.meta.env.VITE_TAWK_PROPERTY_ID ?? '',
  widgetId: import.meta.env.VITE_TAWK_WIDGET_ID ?? '',
  portalUrl: 'https://www.tawk.to/',
};

export const ABOUT_CONTENT = {
  introParagraphs: [
    'Most software feels built for machines, leaving teams stuck with complicated screens and manual workarounds. Inspired by the Tamil word for friend and companion, Thozho Technologies builds technology that works beside your team—not above them.',
    'From a startup launching its first platform to a college automating admissions, a business unifying operations, or a public institution modernizing records, we stay with you from first sketch to everyday scale.',
    'By pairing practical engineering with clear design and real-world understanding, we deliver systems that are straightforward to use today and ready to grow tomorrow.',
  ],
  vision:
    'To be the technology partner organizations trust for clear, human-centered digital systems.',
  mission: [
    {
      title: 'Solve Real Problems',
      description: 'Build practical tools that remove daily friction—not features nobody uses.',
    },
    {
      title: 'Design for Everyone',
      description:
        'Turn complex workflows into clean web and mobile experiences anyone can adopt.',
    },
    {
      title: 'Stay for the Long Run',
      description:
        'Deliver secure, dependable systems backed by honest support and lasting partnerships.',
    },
  ],
  philosophy: [
    {
      title: 'People First, Code Second',
      description:
        'Every system starts by listening to the people who will use it every day.',
    },
    {
      title: 'Purpose Over Hype',
      description:
        'We choose proven, practical technology that delivers measurable results—never trends for show.',
    },
    {
      title: 'Partners, Not Vendors',
      description:
        'Launch day is day one. We measure our success by how smoothly your organization runs months and years later.',
    },
  ] satisfies PhilosophyItem[],
  promise: [
    "We don't just deliver software and disappear.",
    'At Thozho Technologies, we build tools your team trusts, backed by people who care—standing beside you as a true digital companion at every stage of growth.',
  ],
};

export const SERVICES_LIST: ServiceCategory[] = [
  {
    id: 'software-development',
    number: '01',
    title: 'Software Development',
    shortTitle: 'Custom Software & Enterprise Systems',
    summary:
      'Tailored ERP, CRM, MIS, and workflow automation built around how your team actually operates.',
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
    shortTitle: 'Websites & Web Platforms',
    summary:
      'Fast, responsive corporate sites, institutional portals, e-commerce stores, and custom web apps.',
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
    shortTitle: 'Android & iOS Mobile Apps',
    summary:
      'Reliable native and cross-platform apps built for customers, students, and field teams.',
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
    shortTitle: 'Education & Campus Platforms',
    summary:
      'Admissions, LMS, student records, online exams, and academic administration in one connected system.',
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
    shortTitle: 'Digital Modernization',
    summary:
      'Practical roadmaps to replace spreadsheets and paperwork with streamlined digital workflows.',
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
    shortTitle: 'Cloud Hosting & Continuity',
    summary:
      'Resilient hosting, automated backups, migrations, and disaster recovery you can count on.',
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
    shortTitle: 'Dashboards & Reporting',
    summary:
      'Live BI dashboards, clear visual reports, and performance tracking that turn raw records into decisions.',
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
    shortTitle: 'Security & Data Protection',
    summary:
      'Security audits, role-based access control, and vulnerability hardening to keep critical data safe.',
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
    shortTitle: 'Product & Interface Design',
    summary:
      'Research-led wireframes, accessible interfaces, and clean design systems users pick up effortlessly.',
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
    shortTitle: 'Brand & Digital Presence',
    summary:
      'Cohesive visual identity, web branding, and content strategy that help your organization stand out.',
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

// Featured 6 service highlights for a balanced 3x2 homepage grid
export const HOME_SERVICE_HIGHLIGHTS = SERVICES_LIST.slice(0, 6);

export const STRATEGIC_APPROACH: StrategicStep[] = [
  {
    step: '01',
    title: 'Discover',
    description: 'We listen first—mapping your workflows, bottlenecks, and goals.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'We sketch clear interfaces and practical architecture before writing code.',
  },
  {
    step: '03',
    title: 'Develop',
    description: 'We build modular, secure software with clean code and regular check-ins.',
  },
  {
    step: '04',
    title: 'Deploy',
    description: 'We launch smoothly with minimal disruption to your daily work.',
  },
  {
    step: '05',
    title: 'Support',
    description: 'We stay close with updates, monitoring, and fast human support.',
  },
  {
    step: '06',
    title: 'Scale',
    description: 'As your users and needs grow, your platform evolves right alongside you.',
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    title: 'Trust',
    description: 'Open communication, honest timelines, and full accountability.',
  },
  {
    title: 'Clarity',
    description: 'Simple interfaces and clean systems without unnecessary complexity.',
  },
  {
    title: 'Craft',
    description: 'Thoughtful engineering that holds up under everyday real-world use.',
  },
  {
    title: 'Collaboration',
    description: 'Working beside your team as a true partner from day one.',
  },
  {
    title: 'Integrity',
    description: 'Protecting your data, budget, and long-term interests without shortcuts.',
  },
  {
    title: 'Longevity',
    description: 'Maintainable foundations built to serve your organization for years.',
  },
];

export const WHY_CHOOSE_CARDS: WhyChooseCard[] = [
  {
    title: 'Built Around Your Users',
    description: 'Interfaces designed for real-world clarity, not technical manuals.',
  },
  {
    title: 'Honest, Transparent Process',
    description: 'Clear milestones, straightforward scope, and zero guesswork.',
  },
  {
    title: 'Security & Reliability Baked In',
    description: 'Access controls, backups, and security checks handled from day one.',
  },
  {
    title: 'Cross-Industry Experience',
    description: 'Proven across education, SMEs, institutions, retail, and governance.',
  },
  {
    title: 'Practical, High-Value Delivery',
    description: 'Sensible scope and maintainable architecture built for real budgets.',
  },
  {
    title: 'Long-Term Companionship',
    description: 'Dedicated maintenance, upgrades, and support long after launch.',
  },
];

export const INDUSTRIES_LIST: IndustryItem[] = [
  {
    id: 'education',
    name: 'Education',
    summary:
      'Schools, colleges, universities, and training centers adopting admissions, LMS, student records, and online exams.',
  },
  {
    id: 'government',
    name: 'Government & Public Sector',
    summary:
      'Digital governance portals, transparent citizen workflows, and accountable record-keeping systems.',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    summary:
      'Clinic administration, appointment workflows, secure patient records, and operational reporting.',
  },
  {
    id: 'sme',
    name: 'Small & Medium Enterprises',
    summary:
      'Practical ERP, CRM, billing, inventory, and workflow automation built to help growing businesses run smoothly.',
  },
  {
    id: 'non-profit',
    name: 'Non-Profit Organizations',
    summary:
      'Donor, member, and program portals designed for transparency, outreach, and resource efficiency.',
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
      'Enterprise MIS, cross-team automation, BI dashboards, cloud hosting, and security governance.',
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-Commerce',
    summary:
      'Responsive storefronts, mobile shopping apps, order tracking, and real-time sales dashboards.',
  },
  {
    id: 'professional-services',
    name: 'Professional Services',
    summary:
      'Client portals, scheduling, billing automation, document workflows, and strong digital brand presence.',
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
