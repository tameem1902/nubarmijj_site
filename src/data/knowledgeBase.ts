import type { IndustryItem, PolicyItem, ProcessStage, ServiceItem } from '../types';

export const COMPANY_INFO = {
  name: 'NUBARMIJ for Software Solutions',
  shortName: 'NUBARMIJ',
  founded: 2025,
  founder: 'ENG. Tameem Hammad',
  founderRole: 'Founder & CEO',
  founderExperience: 'More than 5 years of experience in business and the software industry.',
  tagline: 'YOUR BUSINESS. ONE POWERFUL SYSTEM.',
  heroHeadline: 'WE ENGINEER DIGITAL SOLUTIONS THAT MOVE BUSINESSES FORWARD.',
  heroSupporting:
    'From customized business systems to intelligent digital experiences, we transform complex business needs into powerful technology.',
  phoneDisplay: '+20 109 791 2642',
  phoneHref: 'tel:+201097912642',
  email: 'tameem1216@gmail.com',
  emailHref: 'mailto:tameem1216@gmail.com',
  whatsappUrl: 'https://wa.me/201097912642',
  instagramUrl: 'https://www.instagram.com/nubarmij/',
  logoPath: '/assets/nubarmij-logo.jpg',
} as const;

export function buildWhatsAppLink(prefillMessage?: string): string {
  if (!prefillMessage || !prefillMessage.trim()) {
    return COMPANY_INFO.whatsappUrl;
  }
  return `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(prefillMessage.trim())}`;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'customized-business-systems',
    code: '01',
    title: 'CUSTOMIZED BUSINESS SYSTEMS',
    shortTitle: 'Business Systems',
    tagline: 'Tailored operational cores built around your exact workflows.',
    visualConcept: 'A modular digital architecture assembling itself into a complete business ecosystem.',
    description:
      'We engineer custom-built software platforms tailored to how your business actually operates—unifying operations, approvals, permissions, reporting, and cross-department workflows into one cohesive system.',
    capabilities: [
      'Bespoke workflow automation & role-based access control',
      'Inventory, procurement, invoicing, and branch synchronization',
      'Executive analytics dashboards & real-time audit logs',
      'Scalable modular design ready for future expansion',
    ],
    deliverables: [
      'Requirements & process architecture',
      'Custom web/cloud operational system',
      'Role permissions & reporting engine',
      'One-week+ free testing period & lifetime follow-up',
    ],
    idealFor: ['Trading Businesses', 'Import & Export Companies', 'Multi-branch Enterprises'],
    visualType: 'ecosystem',
  },
  {
    id: 'company-portfolios',
    code: '02',
    title: 'COMPANY PORTFOLIOS',
    shortTitle: 'Company Portfolios',
    tagline: 'Flagship digital brand presence that commands executive trust.',
    visualConcept: 'Floating premium digital presentation panels forming an elegant portfolio structure.',
    description:
      'High-authority corporate and brand portfolio websites designed to position your company as an industry leader—combining refined visual direction, interactive storytelling, and lead conversion.',
    capabilities: [
      'Custom luxury art direction & brand storytelling',
      'Interactive 3D & motion-driven product/service showcases',
      'Fast, mobile-first, SEO-structured frontend architecture',
      'Direct WhatsApp & executive inquiry workflows',
    ],
    deliverables: [
      'Custom brand-aligned UI/UX design',
      'Interactive responsive portfolio website',
      'SEO metadata & performance optimization',
      'Smooth motion choreography',
    ],
    idealFor: ['Corporate Brands', 'Engineering & Industrial Firms', 'Service Leaders'],
    visualType: 'portfolio',
  },
  {
    id: 'website-development',
    code: '03',
    title: 'WEBSITE DEVELOPMENT',
    shortTitle: 'Website Dev',
    tagline: 'Precision-engineered websites built for speed, clarity, and growth.',
    visualConcept: 'A dimensional browser interface emerging from luminous geometric elements.',
    description:
      'Clean, responsive, conversion-oriented websites engineered from the ground up without bloated generic templates—delivering rapid load times, accessibility, and lasting maintainability.',
    capabilities: [
      'Modern semantic architecture & SEO foundations',
      'Responsive layouts tuned from mobile to wide desktop',
      'Interactive service explorers & lead capture flows',
      'High-contrast dark or brand-matched visual systems',
    ],
    deliverables: [
      'Responsive multi-page or flagship website',
      'Contact & WhatsApp integration',
      'Cross-browser verification & speed optimization',
      'Ongoing lifetime service follow-up',
    ],
    idealFor: ['Medical Clinics', 'Restaurants', 'Growing Businesses'],
    visualType: 'browser',
  },
  {
    id: 'web-applications',
    code: '04',
    title: 'WEB APPLICATIONS',
    shortTitle: 'Web Apps',
    tagline: 'Interactive cloud applications powering real-time teams and customers.',
    visualConcept: 'Interactive application components connecting into a functioning digital environment.',
    description:
      'Full-featured browser-based applications engineered for rich interactivity, complex state workflows, customer portals, booking engines, and real-time operational control.',
    capabilities: [
      'Client portals, SaaS platforms & internal workspaces',
      'Complex forms, data grids, filtering & live state management',
      'Secure authentication, permissions & API integrations',
      'Responsive performance across desktop and tablet devices',
    ],
    deliverables: [
      'Component-driven interactive web application',
      'API & database architecture',
      'Testing & quality validation cycle',
      'Post-delivery warranty & follow-up',
    ],
    idealFor: ['SaaS Ventures', 'Medical & Service Portals', 'Operations Teams'],
    visualType: 'webapp',
  },
  {
    id: 'erp-systems',
    code: '05',
    title: 'ERP SYSTEMS',
    shortTitle: 'ERP Systems',
    tagline: 'Your entire enterprise synchronized around one intelligent core.',
    visualConcept: 'Multiple business modules orbiting and connecting around a central intelligent core.',
    description:
      'Unified Enterprise Resource Planning systems integrating finance, inventory, purchasing, sales, HR, and multi-warehouse operations—eliminating disconnected spreadsheets and manual errors.',
    capabilities: [
      'Centralized finance, accounting & cash-flow tracking',
      'Multi-warehouse stock, batch & supplier management',
      'Sales, POS, purchasing & approval hierarchies',
      'Cross-module executive KPIs & automated alerts',
    ],
    deliverables: [
      'Business process mapping & ERP blueprint',
      'Integrated ERP modules tailored to your sector',
      'Data structure & reporting suite',
      'Free post-completion testing period (1+ week)',
    ],
    idealFor: ['Manufacturing Companies', 'Pharmacies', 'Import & Export', 'Trading'],
    visualType: 'erp',
  },
  {
    id: 'ai-business-automation',
    code: '06',
    title: 'AI & BUSINESS AUTOMATION',
    shortTitle: 'AI & Automation',
    tagline: 'Intelligent workflows that eliminate repetitive manual overhead.',
    visualConcept: 'An intelligent network of interconnected nodes and automated workflows.',
    description:
      'Practical AI assistants and automated operational pipelines that qualify inquiries, summarize reports, route approvals, and streamline repetitive business tasks with measurable clarity.',
    capabilities: [
      'AI conversational assistants grounded in verified company data',
      'Automated lead qualification & structured project intake',
      'Document processing, alerting & operational triggers',
      'Human-in-the-loop oversight & transparent escalation',
    ],
    deliverables: [
      'Automation opportunity mapping',
      'Custom AI workflow or assistant integration',
      'Guardrails & verified knowledge grounding',
      'Evaluation & lifetime follow-up support',
    ],
    idealFor: ['High-volume Customer Operations', 'Trading & Logistics', 'Clinics & Service Brands'],
    visualType: 'automation',
  },
  {
    id: 'mobile-applications',
    code: '07',
    title: 'MOBILE APPLICATIONS',
    shortTitle: 'Mobile Apps',
    tagline: 'Fluid mobile experiences placing your business in every pocket.',
    visualConcept: 'Premium floating smartphone models with interactive interface elements.',
    description:
      'Intuitive, high-performance mobile applications for customers, field representatives, delivery teams, and executives—seamlessly synchronized with your central business system.',
    capabilities: [
      'Customer ordering, booking & loyalty mobile apps',
      'Field-force, inventory scan & delivery tracking tools',
      'Executive mobile dashboards & instant notifications',
      'Consistent visual identity & responsive gesture UX',
    ],
    deliverables: [
      'Mobile UI/UX prototype & interactive flows',
      'Production mobile application build',
      'Backend / system synchronization',
      'Guided testing period & lifetime service warranty',
    ],
    idealFor: ['Restaurants', 'Pharmacies', 'Delivery & Field Operations'],
    visualType: 'mobile',
  },
  {
    id: 'ui-ux-design',
    code: '08',
    title: 'UI/UX DESIGN',
    shortTitle: 'UI/UX Design',
    tagline: 'From structural wireframes to refined, effortless digital interfaces.',
    visualConcept: 'Three-dimensional interface components transforming from wireframes into polished experiences.',
    description:
      'Research-driven user experience architecture and luxury interface design that turn complex enterprise tools and customer journeys into intuitive, memorable interactions.',
    capabilities: [
      'Information architecture & user journey mapping',
      'Interactive wireframes & clickable prototypes',
      'Cohesive design systems & component libraries',
      'Accessibility, visual hierarchy & motion specification',
    ],
    deliverables: [
      'User flows & wireframe blueprint',
      'High-fidelity UI system & responsive specs',
      'Interactive prototype for validation',
      'Design handoff ready for engineering',
    ],
    idealFor: ['New Digital Products', 'Legacy System Modernization', 'Enterprise Platforms'],
    visualType: 'uiux',
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'import-export',
    title: 'Import & Export Companies',
    summary:
      'Synchronizing shipments, customs documentation, multi-currency invoicing, supplier ledgers, and container tracking in one unified operational system.',
    challenges: ['Fragmented shipment & customs tracking', 'Multi-currency margin visibility', 'Supplier & client ledger delays'],
    solutions: ['Customized ERP & trade management', 'Document workflow automation', 'Real-time shipment & profit dashboards'],
    geometryType: 'logistics',
  },
  {
    id: 'restaurants',
    title: 'Restaurants',
    summary:
      'Connecting kitchen operations, table & online orders, ingredient inventory, branch performance, and customer loyalty without friction.',
    challenges: ['Ingredient waste & stock mismatches', 'Disconnected POS and delivery channels', 'Branch-by-branch cost control'],
    solutions: ['POS & kitchen workflow apps', 'Recipe-linked inventory control', 'Customer mobile ordering & web presence'],
    geometryType: 'hospitality',
  },
  {
    id: 'pharmacies',
    title: 'Pharmacies',
    summary:
      'Precision batch & expiry tracking, fast point-of-sale workflows, supplier replenishment alerts, and multi-branch inventory visibility.',
    challenges: ['Batch expiry losses', 'Slow stock reconciliation', 'High-frequency billing accuracy'],
    solutions: ['Expiry & lot-aware ERP modules', 'Automated reorder thresholds', 'Customer mobile & refill portals'],
    geometryType: 'pharma',
  },
  {
    id: 'medical-clinics',
    title: 'Medical Clinics',
    summary:
      'Streamlined appointment scheduling, digital patient records, billing clarity, and doctor/department coordination built around care efficiency.',
    challenges: ['Appointment bottlenecks', 'Manual patient history lookup', 'Clinic billing & follow-up tracking'],
    solutions: ['Custom clinic management web apps', 'Automated appointment reminders', 'Patient-facing booking websites'],
    geometryType: 'clinic',
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing Companies',
    summary:
      'Connecting raw material procurement, bills of materials, production floor stages, quality checks, and finished goods distribution.',
    challenges: ['Raw-to-finished cost blind spots', 'Production scheduling delays', 'Warehouse & dispatch misalignment'],
    solutions: ['Production & BOM ERP modules', 'Shop-floor status tracking', 'Supply chain & inventory unification'],
    geometryType: 'manufacturing',
  },
  {
    id: 'trading',
    title: 'Trading Businesses',
    summary:
      'Real-time control over wholesale & retail stock, sales representatives, credit limits, pricing tiers, and automated invoicing.',
    challenges: ['Manual price-list & credit errors', 'Field sales coordination', 'Unclear real-time warehouse balances'],
    solutions: ['Custom trading ERP & CRM', 'Mobile field-sales applications', 'Executive margin & cash-flow analytics'],
    geometryType: 'trading',
  },
  {
    id: 'food-agriculture',
    title: 'Food & Agriculture',
    summary:
      'Traceable batch management from harvest or sourcing through processing, cold storage, quality control, and commercial distribution.',
    challenges: ['Seasonal batch & cold-chain tracking', 'Yield & wastage accounting', 'Distributor order coordination'],
    solutions: ['Supply & batch traceability systems', 'Warehouse & distribution ERP', 'Automated order & dispatch workflows'],
    geometryType: 'agriculture',
  },
  {
    id: 'other-sectors',
    title: 'Other Business Sectors',
    summary:
      'Every ambitious enterprise has unique operational rules. NUBARMIJ engineers bespoke systems tailored to your exact commercial model.',
    challenges: ['Off-the-shelf software limitations', 'Disconnected spreadsheets & tools', 'Scaling bottlenecks'],
    solutions: ['Discovery-led custom systems', 'Web & mobile ecosystem design', 'AI & process automation'],
    geometryType: 'custom',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    id: 'discovery',
    title: 'Discovery',
    summary: 'Deep immersion into your business model, operational bottlenecks, and strategic objectives.',
    activities: [
      'Stakeholder & workflow interviews',
      'Operational pain-point & bottleneck mapping',
      'Scope boundary & success-criteria alignment',
    ],
    clientOutcome: 'Clear shared understanding of the real business problem before a single line of code is written.',
  },
  {
    step: '02',
    id: 'planning',
    title: 'Planning',
    summary: 'Translating business requirements into an exact technical architecture and structured delivery roadmap.',
    activities: [
      'System architecture & data-model blueprinting',
      'Module breakdown & integration specification',
      'Milestone & verification planning',
    ],
    clientOutcome: 'A transparent, modular technical blueprint aligned with your business priorities.',
  },
  {
    step: '03',
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    summary: 'Crafting intuitive user journeys, wireframes, and high-precision interfaces tailored to your users.',
    activities: [
      'User flow & wireframe structuring',
      'Luxury dark/brand visual system design',
      'Interactive prototype review & refinement',
    ],
    clientOutcome: 'Visual clarity on how every screen and workflow will look and feel prior to full engineering.',
  },
  {
    step: '04',
    id: 'development',
    title: 'Development',
    summary: 'Synchronized frontend, backend, and automation engineering with clean, maintainable code.',
    activities: [
      'Frontend interface & interactive experience engineering',
      'Backend logic, database & API implementation',
      'AI & business workflow integration where required',
    ],
    clientOutcome: 'A cohesive, high-performance digital system built to international engineering standards.',
  },
  {
    step: '05',
    id: 'testing',
    title: 'Testing',
    summary: 'Rigorous engineering validation followed by your dedicated free post-completion evaluation period.',
    activities: [
      'Functional, responsive & cross-browser verification',
      'Edge-case & business-rule validation',
      'Free, unpaid testing period of one week or more after full project completion',
    ],
    clientOutcome: 'Hands-on verification in real scenarios—backed by our transparent testing policy.',
  },
  {
    step: '06',
    id: 'delivery',
    title: 'Delivery',
    summary: 'Smooth production launch, team orientation, and structured handover of your complete system.',
    activities: [
      'Production deployment & environment verification',
      'Operational walkthrough & handover documentation',
      'Final acceptance & settlement per agreed terms',
    ],
    clientOutcome: 'A fully operational system ready to drive your business forward from day one.',
  },
  {
    step: '07',
    id: 'lifetime-follow-up',
    title: 'Lifetime Service Follow-up',
    summary: 'Our relationship does not end at launch—NUBARMIJ stands behind every delivered system.',
    activities: [
      'Lifetime Service Warranty coverage (subject to scope & exclusions)',
      'Ongoing service follow-up & continuity support',
      'Strategic guidance as your business scales',
    ],
    clientOutcome: 'Long-term confidence knowing your technology partner remains committed after delivery.',
  },
];

export const POLICIES: PolicyItem[] = [
  {
    id: 'lifetime-warranty',
    category: '01 / WARRANTY COMMITMENT',
    title: 'Lifetime Service Warranty',
    highlight: 'Ongoing follow-up & lifetime warranty on delivered services.',
    details: [
      'NUBARMIJ provides a lifetime warranty on the services delivered, including ongoing service follow-up.',
      'Coverage is subject to the applicable warranty scope and exclusions defined for the delivered system.',
    ],
  },
  {
    id: 'payment-policy',
    category: '02 / PAYMENT STRUCTURE',
    title: 'Zero Advance Deposit',
    highlight: 'NUBARMIJ does not collect an advance deposit.',
    details: [
      'We do not require upfront advance deposits to begin work—reflecting our confidence in engineering quality and transparent client trust.',
    ],
  },
  {
    id: 'cancellation-policy',
    category: '03 / CANCELLATION TERMS',
    title: 'Clear Cancellation Policy',
    highlight: '10% during execution • 100% after completion.',
    details: [
      'Cancellation during project execution: 10% of the total project cost is payable.',
      'Cancellation after project completion: The full project amount remains payable.',
    ],
  },
  {
    id: 'free-testing',
    category: '04 / EVALUATION & TESTING',
    title: 'Free Trial / Testing Period',
    highlight: 'One week or more of free unpaid testing after full completion.',
    details: [
      'A free, unpaid testing period of one week or more is provided after full project completion.',
      'The testing period is intended strictly for evaluation and testing.',
    ],
    importantNote:
      'Cancellation is not permitted during the free testing period, and the client remains obligated to pay the full project amount.',
  },
];

export const EXPERTISE_PILLARS = [
  {
    id: 'ui-ux',
    title: 'UI/UX Design Team',
    role: 'Experience & Interface Architecture',
    summary:
      'Highly skilled UI/UX designers transforming complex operational logic into refined, intuitive, luxury-grade interfaces.',
    connectsTo: 'Translates business needs into visual systems for Frontend Engineering.',
  },
  {
    id: 'frontend',
    title: 'Frontend Development Team',
    role: 'Interactive Client Engineering',
    summary:
      'Experienced frontend engineers building responsive, accessible, motion-refined web and application interfaces.',
    connectsTo: 'Brings UI/UX design systems to life and integrates seamlessly with Backend APIs.',
  },
  {
    id: 'backend',
    title: 'Backend Development Team',
    role: 'Core Systems & Data Architecture',
    summary:
      'Experienced backend engineers structuring reliable business logic, ERP workflows, databases, and automation pipelines.',
    connectsTo: 'Powers every frontend interaction with secure, scalable operational data.',
  },
  {
    id: 'business-tech',
    title: 'Business-Focused Technical Expertise',
    role: 'Commercial & Strategic Alignment',
    summary:
      'Led by founder ENG. Tameem Hammad with 5+ years bridging software engineering and real-world business operations.',
    connectsTo: 'Ensures UI/UX, Frontend, and Backend deliver measurable commercial impact.',
  },
];

