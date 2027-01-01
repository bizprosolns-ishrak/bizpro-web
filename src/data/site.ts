export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export const SITE = {
  name: 'BizProSolution',
  legalEntity: 'BizPro Solution',
  tagline: 'Smart Solutions. Better Business.',
  domain: 'https://bizprosolution.com',
  email: 'info@bizprosolution.com',
  defaultLocale: 'en',
  description:
    'BizProSolution is a business consultancy and technology solutions partner helping SMEs and growing organizations in Bangladesh and international markets streamline operations, implement ERP and CRM systems, and build practical software.',
  contact: {
    email: 'info@bizprosolution.com',
    phone: '+8801534505170',
    whatsappUrl: 'https://wa.me/8801534505170',
    address: 'H11, R1, Banasree, Rampura, Dhaka',
    serviceArea: 'Bangladesh & International Markets',
    businessHours: 'Sat-Thu, 9:00 AM-6:00 PM',
  },
  social: [
    // Replace "#" with verified official profile URLs when available.
    { label: 'LinkedIn', href: '', placeholder: '[LinkedIn URL pending]' },
  ],
  futurePortals: [
    { label: 'ERP Portal', domain: 'erp.bizprosolution.com', status: 'Planned' },
    { label: 'CRM Portal', domain: 'crm.bizprosolution.com', status: 'Planned' },
    { label: 'Support Desk', domain: 'support.bizprosolution.com', status: 'Planned' },
  ],
} as const;

export const SERVICE_NAV_ITEMS: NavItem[] = [
  {
    label: 'Business Consultancy',
    href: '/consultancy',
    description: 'Process analysis, workflow optimization, and management reporting.',
  },
  {
    label: 'ERP Solutions',
    href: '/erp',
    description: 'Sales, inventory, invoicing, accounting integration, and reporting.',
  },
  {
    label: 'CRM Solutions',
    href: '/crm',
    description: 'Lead management, sales pipeline, follow-ups, and customer tracking.',
  },
  {
    label: 'Business Automation',
    href: '/automation',
    description: 'Automated workflows, data processing, alerts, and reporting.',
  },
  {
    label: 'Custom Software',
    href: '/custom-software',
    description: 'Tailored business apps, custom ERP/CRM modules, and API integration.',
  },
  {
    label: 'Google Ad Manager Setup',
    href: '/google-ad-manager',
    description: 'Full GAM registration, ad inventory, GPT tags, AdSense & AdX backup.',
  },
  {
    label: 'Custom Ad Manager Templates',
    href: '/ad-manager-templates',
    description: 'Parallax, welcome interstitial, and YouTube slideshow ad formats.',
  },
];

export const MAIN_NAV: NavItem[] = [
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    href: '/consultancy',
    children: SERVICE_NAV_ITEMS,
  },
  { label: 'Industries', href: '/industries' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Insights', href: '/insights' },
];

export const FOOTER_LINKS = {
  services: SERVICE_NAV_ITEMS.map(({ label, href }) => ({ label, href })),
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Industries', href: '/industries' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Insights & Blog', href: '/insights' },
    { label: 'Contact Us', href: '/contact' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Notice', href: '/cookies' },
  ],
} as const;

export const INQUIRY_SERVICES = [
  'Business Consultancy',
  'ERP Solutions',
  'CRM Solutions',
  'Business Automation',
  'Custom Software Solutions',
  'Google Ad Manager Setup',
  'Custom Ad Manager Templates',
  'General Business Enquiry',
] as const;
