export interface ServiceCapability {
  title: string;
  description: string;
}

export interface ServiceImpact {
  metric: string;
  label: string;
  description: string;
}

export interface ServicePillar {
  slug: string;
  href: string;
  name: string;
  shortName: string;
  tagline: string;
  summary: string;
  heroTitle: string;
  heroDescription: string;
  icon: 'compass' | 'layers' | 'users' | 'workflow' | 'code' | 'megaphone' | 'layout';
  highlights: string[];
  challenges: string[];
  capabilities: ServiceCapability[];
  businessImpact?: ServiceImpact[];
  deliverables: string[];
  idealFor: string[];
  serviceType: string;
}

export const SERVICES: ServicePillar[] = [
  {
    slug: 'consultancy',
    href: '/consultancy',
    name: 'Business Consultancy',
    shortName: 'Consultancy',
    tagline: 'Clarity on operations before selecting technology.',
    summary:
      'Analyze existing workflows, remove operational bottlenecks, and establish practical reporting structures that support confident management decisions.',
    heroTitle: 'Business Consultancy Built for Practical Execution',
    heroDescription:
      'We help owners, directors, and operations teams examine how work actually flows today, simplify weak processes, and align technology investments with real commercial goals.',
    icon: 'compass',
    highlights: [
      'Business process analysis',
      'Operational improvement & workflow optimization',
      'Management reporting & strategy support',
    ],
    challenges: [
      'Processes depend heavily on informal handoffs or key individuals.',
      'Management lacks timely visibility into sales, inventory, or cash flow.',
      'Previous software purchases failed because underlying workflows were never fixed.',
      'Departments operate in silos with duplicate data entry and conflicting numbers.',
    ],
    capabilities: [
      {
        title: 'Business Process Analysis',
        description:
          'Map end-to-end commercial, procurement, inventory, and finance workflows to expose friction points, duplication, and control gaps.',
      },
      {
        title: 'Operational Improvement',
        description:
          'Redesign day-to-day procedures to reduce rework, clarify team accountability, and improve turnaround times across branches or departments.',
      },
      {
        title: 'Workflow Optimization',
        description:
          'Standardize approval chains, document handoffs, and operating checklists so teams execute reliably as transaction volumes grow.',
      },
      {
        title: 'Management Reporting',
        description:
          'Define practical KPIs and reporting formats tailored for business owners, finance teams, and department managers—without overwhelming dashboards.',
      },
      {
        title: 'Business Strategy Support',
        description:
          'Translate expansion plans, new product lines, or multi-branch growth into realistic operational and systems roadmaps.',
      },
    ],
    deliverables: [
      'Current-state workflow map and bottleneck assessment',
      'Prioritized operational improvement roadmap',
      'Standardized SOP recommendations and role responsibilities',
      'ERP/CRM readiness criteria and reporting framework',
    ],
    idealFor: [
      'Growing SMEs outgrowing spreadsheets and manual controls',
      'Businesses preparing to implement or replace an ERP or CRM system',
      'Leadership teams seeking clearer operational visibility across branches',
    ],
    serviceType: 'Business Management Consultancy',
  },
  {
    slug: 'erp',
    href: '/erp',
    name: 'ERP Solutions',
    shortName: 'ERP Solutions',
    tagline: 'Connect sales, inventory, and accounting in one reliable workflow.',
    summary:
      'Plan, implement, configure, and customize ERP systems that bring sales, invoicing, inventory, and financial reporting under disciplined control.',
    heroTitle: 'ERP Solutions Designed Around How Your Business Operates',
    heroDescription:
      'From initial requirements gathering to structured rollout and user training, we implement practical ERP workflows that unify core operations without unnecessary complexity.',
    icon: 'layers',
    highlights: [
      'Sales, invoicing & inventory management',
      'Accounting integration & financial reporting',
      'ERP consultation & tailored customization',
    ],
    challenges: [
      'Sales invoices, stock quantities, and accounting ledgers are maintained in separate tools.',
      'Reconciling monthly receivables, payables, and inventory takes days of manual effort.',
      'Decision-makers cannot verify real-time stock value or gross margin by product or branch.',
      'Off-the-shelf software forces awkward workarounds that slow down frontline staff.',
    ],
    capabilities: [
      {
        title: 'ERP Consultation',
        description:
          'Evaluate business requirements, transaction volumes, compliance needs, and team readiness before recommending an implementation approach.',
      },
      {
        title: 'ERP Implementation',
        description:
          'Structured setup, chart-of-accounts alignment, master data preparation, phased rollout, and practical staff training.',
      },
      {
        title: 'Sales & Invoicing',
        description:
          'Manage quotations, sales orders, delivery tracking, tax-aware invoicing, and customer receivables with clear audit trails.',
      },
      {
        title: 'Inventory Management',
        description:
          'Track stock movements, warehouses, reorder levels, valuation, and purchase-to-pay cycles accurately across locations.',
      },
      {
        title: 'Accounting Integration',
        description:
          'Connect operational transactions directly to journals, ledgers, receivables, payables, and bank reconciliation workflows.',
      },
      {
        title: 'Financial Reporting',
        description:
          'Produce consistent profit-and-loss views, balance summaries, aging reports, and operational snapshots when leadership needs them.',
      },
      {
        title: 'ERP Customization',
        description:
          'Extend workflows, approval rules, printable business documents, and specialized modules where standard features fall short.',
      },
    ],
    deliverables: [
      'ERP requirements specification and implementation plan',
      'Configured core modules with aligned master data templates',
      'Role-based access controls and approval workflow design',
      'End-user training materials and post-launch stabilization support',
    ],
    businessImpact: [
      {
        metric: 'Hours → Minutes',
        label: 'Faster Reporting & Reconciliation',
        description:
          'Generate invoices, stock summaries, and financial statements in minutes instead of spending hours stitching spreadsheets together.',
      },
      {
        metric: '20–30%*',
        label: 'Potential Admin Cost Reduction',
        description:
          'Cutting duplicate data entry, billing mistakes, and manual rework helps many growing companies reduce routine administrative expenses by roughly 20–30%.*',
      },
      {
        metric: '1–2 Staff',
        label: 'Leaner Day-to-Day Control',
        description:
          'With connected sales, inventory, and accounting workflows, one or two organized employees can coordinate operations that previously took multiple manual roles.',
      },
    ],
    idealFor: [
      'Trading, distribution, retail, and light manufacturing businesses',
      'Finance and accounts teams spending too much time on manual reconciliation',
      'Companies expanding to multiple warehouses, outlets, or revenue streams',
    ],
    serviceType: 'ERP Consultation and Implementation',
  },
  {
    slug: 'crm',
    href: '/crm',
    name: 'CRM Solutions',
    shortName: 'CRM Solutions',
    tagline: 'Structured pipelines, consistent follow-ups, stronger relationships.',
    summary:
      'Give sales and account teams a clear view of every lead, opportunity, and follow-up—so enquiries do not slip through spreadsheets or chat threads.',
    heroTitle: 'CRM Solutions That Help Teams Follow Through Consistently',
    heroDescription:
      'We design practical CRM systems around your real sales cycle, giving managers clear pipeline visibility and sales teams a simple workspace they will actually use.',
    icon: 'users',
    highlights: [
      'Lead management & sales pipeline tracking',
      'Follow-up management & activity reminders',
      'Customer tracking & sales reporting',
    ],
    challenges: [
      'Incoming enquiries live in personal phones, emails, and scattered spreadsheets.',
      'Sales managers lack an accurate view of active opportunities or expected revenue.',
      'Valuable prospects go cold simply because follow-up dates are missed.',
      'Customer history is lost whenever a sales representative changes roles.',
    ],
    capabilities: [
      {
        title: 'Customer Management',
        description:
          'Centralize company profiles, key contacts, communication notes, quotations, and account history in one searchable record.',
      },
      {
        title: 'Lead Management',
        description:
          'Capture, qualify, categorize, and assign leads systematically by source, territory, product interest, or priority.',
      },
      {
        title: 'Sales Pipeline',
        description:
          'Configure clear deal stages reflecting how your team sells, from initial enquiry and proposal through negotiation and close.',
      },
      {
        title: 'Follow-Up Management',
        description:
          'Track calls, meetings, next actions, and overdue reminders so every active enquiry receives timely attention.',
      },
      {
        title: 'Customer Relationship Tracking',
        description:
          'Monitor renewals, repeat orders, account health notes, and service touchpoints to protect long-term client relationships.',
      },
      {
        title: 'Sales Reporting',
        description:
          'Review conversion rates, pipeline movement, team activity, and lost-deal reasons to sharpen commercial execution.',
      },
    ],
    deliverables: [
      'Defined sales stages, lead fields, and ownership rules',
      'Configured CRM workspace with clean contact import templates',
      'Practical sales activity and pipeline reporting views',
      'Team onboarding focused on daily adoption habits',
    ],
    businessImpact: [
      {
        metric: 'Hours → Minutes',
        label: 'Instant Pipeline Visibility',
        description:
          'Review active leads, pending proposals, and sales performance in minutes instead of chasing status updates across chats and spreadsheets.',
      },
      {
        metric: '20–30%*',
        label: 'Potential Sales-Ops Efficiency',
        description:
          'Structured tracking and reminders reduce wasted manual coordination and lost follow-ups, supporting leaner sales-support expenses.*',
      },
      {
        metric: '1–2 Staff',
        label: 'Centralized Lead Management',
        description:
          'One or two dedicated coordinators can manage incoming enquiries, assignment rules, and follow-up schedules cleanly across the entire team.',
      },
    ],
    idealFor: [
      'B2B service providers, distributors, and corporate sales teams',
      'Growing organizations losing visibility over inbound enquiries',
      'Sales leaders building repeatable follow-up and forecasting discipline',
    ],
    serviceType: 'CRM Consultation and Implementation',
  },
  {
    slug: 'automation',
    href: '/automation',
    name: 'Business Automation',
    shortName: 'Automation',
    tagline: 'Replace repetitive manual work with dependable automated flows.',
    summary:
      'Automate recurring approvals, data processing, scheduled reporting, alerts, and handoffs between business tools to reduce errors and save staff hours.',
    heroTitle: 'Business Automation Focused on High-Value Workflows',
    heroDescription:
      'We automate repetitive administrative tasks that drain productive hours—starting with clear, well-understood processes that deliver dependable day-to-day relief.',
    icon: 'workflow',
    highlights: [
      'Workflow & approval automation',
      'Data processing & reporting automation',
      'Notifications & system integration',
    ],
    challenges: [
      'Staff spend hours each week copying data between spreadsheets, forms, and reports.',
      'Approvals stall inside email threads or messaging apps without clear audit status.',
      'Recurring management reports are compiled manually and frequently arrive late.',
      'Small transcription mistakes create billing, inventory, or communication errors.',
    ],
    capabilities: [
      {
        title: 'Workflow Automation',
        description:
          'Trigger structured routing for purchase requests, expense approvals, onboarding steps, and order handoffs automatically.',
      },
      {
        title: 'Data Processing',
        description:
          'Clean, validate, transform, and move recurring operational data between formats and systems with consistent rules.',
      },
      {
        title: 'Reporting Automation',
        description:
          'Generate scheduled operational, sales, or finance summaries automatically so teams spend time acting on numbers—not assembling them.',
      },
      {
        title: 'Notifications',
        description:
          'Send timely email or internal alerts for overdue approvals, low-stock thresholds, pending follow-ups, or task exceptions.',
      },
      {
        title: 'System Integration',
        description:
          'Connect compatible business software through documented APIs and webhooks to eliminate double entry between teams.',
      },
    ],
    deliverables: [
      'Automation opportunity map prioritizing reliable, maintainable flows',
      'Documented automated workflows with validation and error handling',
      'Notification templates and escalation rules',
      'Handover notes so teams understand and govern each automation',
    ],
    businessImpact: [
      {
        metric: 'Hours → Minutes',
        label: 'Eliminate Repetitive Tasks',
        description:
          'Convert recurring data processing, approval routing, and scheduled reporting from hours of manual effort into automated flows completed in minutes.',
      },
      {
        metric: '20–30%*',
        label: 'Lower Operational Overhead',
        description:
          'Removing repetitive clerical work and manual transcription errors helps businesses lower routine administrative costs by an estimated 20–30%.*',
      },
      {
        metric: '1–2 Staff',
        label: 'Scale Without Heavy Hiring',
        description:
          'Handle rising order, approval, and reporting volumes cleanly with a lean team overseeing exceptions rather than copying data by hand.',
      },
    ],
    idealFor: [
      'Operations and finance teams bogged down by recurring spreadsheet work',
      'Organizations using multiple compatible tools that need cleaner data handoffs',
      'Managers needing consistent daily or weekly summaries without manual chasing',
    ],
    serviceType: 'Business Process Automation',
  },
  {
    slug: 'custom-software',
    href: '/custom-software',
    name: 'Custom Software Solutions',
    shortName: 'Custom Software',
    tagline: 'Practical software built when standard tools genuinely fall short.',
    summary:
      'Design and develop internal business applications, custom ERP modules, CRM extensions, and API integrations engineered for maintainability and growth.',
    heroTitle: 'Custom Software Built for Real Operational Requirements',
    heroDescription:
      'We recommend off-the-shelf systems where they fit—and build focused, well-structured custom software when unique business rules, workflows, or integrations demand it.',
    icon: 'code',
    highlights: [
      'Business application development',
      'Custom ERP modules & CRM customization',
      'API integration & internal management systems',
    ],
    challenges: [
      'Standard software cannot model critical pricing, approval, or operational rules.',
      'Legacy internal spreadsheets have grown fragile, slow, and risky to share.',
      'Departments need a focused portal or management tool tailored to staff workflows.',
      'Separate applications lack a clean integration layer for reliable data exchange.',
    ],
    capabilities: [
      {
        title: 'Business Application Development',
        description:
          'Build secure, responsive web applications tailored to specific operational workflows, approvals, tracking, and reporting needs.',
      },
      {
        title: 'Custom ERP Modules',
        description:
          'Extend existing ERP processes with purpose-built modules aligned to specialized industry rules or management controls.',
      },
      {
        title: 'CRM Customization',
        description:
          'Adapt customer records, quoting steps, territory rules, and activity views to fit complex B2B sales processes.',
      },
      {
        title: 'API Integration',
        description:
          'Develop clean, documented integration services connecting internal tools and compatible third-party APIs safely.',
      },
      {
        title: 'Internal Management Systems',
        description:
          'Replace error-prone manual logs with structured internal systems covering role permissions, audit trails, and clear exports.',
      },
    ],
    deliverables: [
      'Scoped functional specification and maintainable architecture plan',
      'Clean, documented source code built in staged review milestones',
      'Role-based access controls, validation, and testing coverage',
      'Deployment support, handover documentation, and optional maintenance plan',
    ],
    idealFor: [
      'Companies with distinctive workflows not well served by generic packages',
      'Teams replacing brittle macro-heavy spreadsheets with structured tools',
      'Organizations building internal portals or phased proprietary systems',
    ],
    serviceType: 'Custom Business Software Development',
  },
  {
    slug: 'google-ad-manager',
    href: '/google-ad-manager',
    name: 'Google Ad Manager Setup',
    shortName: 'Ad Manager Setup',
    tagline: 'End-to-end GAM setup engineered for reliable monetization.',
    summary:
      'Complete Google Ad Manager registration, ad unit inventory structuring, GPT code building, live-site setup, and AdSense & Ad Exchange backup configuration.',
    heroTitle: 'Complete Google Ad Manager Setup From Registration to Live Revenue',
    heroDescription:
      'We handle every step of launching Google Ad Manager cleanly—from initial account registration and structured ad unit inventories to GPT tag implementation and AdSense / Ad Exchange backfill.',
    icon: 'megaphone',
    highlights: [
      'Complete GAM registration & inventory setup',
      'GPT ad code building & live-site integration',
      'AdSense & Ad Exchange (AdX) backup setup',
    ],
    challenges: [
      'Ad slots load slowly, cause layout shift, or fail to render across mobile and desktop breakpoints.',
      'Unstructured ad units make revenue reporting by section, placement, or device unreliable.',
      'Unfilled direct impressions go to waste because AdSense or Ad Exchange backfill is not properly wired.',
      'Missing ads.txt lines or misconfigured tags trigger policy warnings and lost demand.',
    ],
    capabilities: [
      {
        title: 'GAM Account Registration & Setup',
        description:
          'Guide network setup, domain verification, user permissions, time-zone/currency settings, and foundational Ad Manager configuration cleanly.',
      },
      {
        title: 'Ad Unit Inventory Architecture',
        description:
          'Design a structured hierarchy of responsive ad units across homepage, category, article, sticky, and interstitial placements for clean reporting.',
      },
      {
        title: 'GPT Tag & Code Building',
        description:
          'Write clean, asynchronous Google Publisher Tag (GPT) header and body code with size mapping, lazy-loading options, and layout-shift protection.',
      },
      {
        title: 'Live-Site Integration & QA',
        description:
          'Deploy tags onto your live CMS or custom website, verify impressions and targeting in Google Publisher Console, and resolve rendering conflicts.',
      },
      {
        title: 'AdSense & Ad Exchange Backup',
        description:
          'Configure dynamic allocation and backfill rules so unfilled direct or house inventory automatically serves eligible AdSense or AdX demand.',
      },
      {
        title: 'ads.txt & Policy Readiness',
        description:
          'Audit ads.txt entries, basic ad density hygiene, and viewability placement practices to support smooth advertiser demand and compliance.',
      },
    ],
    deliverables: [
      'Structured Google Ad Manager network and inventory map',
      'Clean, responsive GPT header and slot code snippets',
      'Verified live-site implementation with AdSense / AdX backfill',
      'Publisher handover notes covering inventory and basic reporting',
    ],
    idealFor: [
      'News portals, online magazines, and high-traffic content publishers',
      'Businesses migrating from basic AdSense tags to structured GAM management',
      'Teams preparing sites for direct advertiser campaigns alongside programmatic backup',
    ],
    serviceType: 'Google Ad Manager Implementation & Setup',
  },
  {
    slug: 'ad-manager-templates',
    href: '/ad-manager-templates',
    name: 'Custom Ad Manager Templates',
    shortName: 'Ad Templates',
    tagline: 'High-impact rich-media formats built cleanly for Google Ad Manager.',
    summary:
      'Bespoke parallax ads, mobile & desktop welcome interstitials, autoplay video displays, and YouTube video slideshow templates with dynamic headlines.',
    heroTitle: 'Custom Ad Manager Templates Designed to Capture Attention & Perform',
    heroDescription:
      'Move beyond plain static banners. We build lightweight, GAM-ready rich-media templates—including parallax scroll-reveal units, welcome interstitials, and dynamic YouTube video slideshows.',
    icon: 'layout',
    highlights: [
      'Parallax & Welcome / Interstitial overlays',
      'YouTube slideshow with dynamic headlines',
      'Autoplay video & responsive multi-size units',
    ],
    challenges: [
      'Generic static banners blend into content and fail to win premium direct advertiser budgets.',
      'Heavy third-party creative scripts slow down page load and hurt mobile user experience.',
      'Manually rebuilding HTML creatives every time a video or headline changes wastes ad-ops time.',
      'Overlays without proper dismiss buttons or frequency capping frustrate repeat readers.',
    ],
    capabilities: [
      {
        title: 'Parallax Scroll-Reveal Templates',
        description:
          'In-article viewport-reveal creatives that unveil branded visuals smoothly as readers scroll, adding depth without blocking content.',
      },
      {
        title: 'Welcome / Interstitial Templates',
        description:
          'High-visibility mobile portrait and desktop landscape welcome overlays with crisp dismiss controls and configurable display rules.',
      },
      {
        title: 'YouTube Video Slideshow Units',
        description:
          'Multi-slide rich-media boxes pairing YouTube thumbnails, play triggers, slide indicators, and dynamic headlines for every video slide.',
      },
      {
        title: 'Autoplay Video Display Formats',
        description:
          'Responsive box and in-article video display creatives built with click-to-watch CTAs and smooth playback controls.',
      },
      {
        title: 'Leaderboard & Vertical Ticker Units',
        description:
          'Wide horizontal banners (728×90 / 970×90) and vertical half-page stacks (300×600) with angled headline panels and Watch Now buttons.',
      },
      {
        title: 'GAM-Ready Macros & Easy Editing',
        description:
          'Structured with click macros, clean CSS/JS isolation, and simple editable variables so your ad-ops team can swap campaigns fast.',
      },
    ],
    deliverables: [
      'Custom responsive HTML/CSS/JS creative templates ready for GAM',
      'Clean editable configuration for headlines, video links, and CTA labels',
      'Desktop & mobile QA testing across common breakpoints',
      'Implementation guidance for uploading and tracking clicks inside GAM',
    ],
    idealFor: [
      'Digital news outlets selling premium direct sponsorships and video promotions',
      'Publishers growing YouTube channel traffic directly from article ad slots',
      'Ad-ops teams wanting reusable, branded rich-media formats without heavy vendor fees',
    ],
    serviceType: 'Custom Rich-Media Ad Manager Templates',
  },
];

export function getServiceBySlug(slug: string): ServicePillar | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
