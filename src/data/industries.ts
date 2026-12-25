export interface IndustrySector {
  name: string;
  summary: string;
  icon: 'building' | 'truck' | 'factory' | 'store' | 'briefcase' | 'calculator';
  typicalChallenges: string[];
  relevantServices: { label: string; href: string }[];
}

export const INDUSTRIES: IndustrySector[] = [
  {
    name: 'SMEs & Growing Enterprises',
    summary:
      'Establish disciplined processes, clear financial visibility, and scalable systems as transaction volumes and team sizes grow.',
    icon: 'building',
    typicalChallenges: [
      'Outgrowing disconnected spreadsheets and informal approvals',
      'Needing reliable owner-level reporting across sales, stock, and cash',
      'Balancing system capability against practical implementation budgets',
    ],
    relevantServices: [
      { label: 'Business Consultancy', href: '/consultancy' },
      { label: 'ERP Solutions', href: '/erp' },
      { label: 'CRM Solutions', href: '/crm' },
    ],
  },
  {
    name: 'Wholesale & Distribution',
    summary:
      'Coordinate multi-warehouse inventory, order-to-invoice cycles, dealer accounts, and receivable tracking accurately.',
    icon: 'truck',
    typicalChallenges: [
      'Stock discrepancies between warehouses, sales orders, and delivery records',
      'Manual credit-limit checks and slow customer statement reconciliation',
      'Limited visibility into fast-moving items and overdue invoices',
    ],
    relevantServices: [
      { label: 'ERP Solutions', href: '/erp' },
      { label: 'Business Automation', href: '/automation' },
      { label: 'CRM Solutions', href: '/crm' },
    ],
  },
  {
    name: 'Manufacturing & Trading',
    summary:
      'Connect procurement, raw-material or finished-goods inventory, costing workflows, and structured management reporting.',
    icon: 'factory',
    typicalChallenges: [
      'Fragmented purchase, inventory, and production records',
      'Delayed visibility into input costs and order profitability',
      'Heavy manual reconciliation between operations and accounts',
    ],
    relevantServices: [
      { label: 'ERP Solutions', href: '/erp' },
      { label: 'Business Consultancy', href: '/consultancy' },
      { label: 'Custom Software', href: '/custom-software' },
    ],
  },
  {
    name: 'Retail & Multi-Branch Operations',
    summary:
      'Standardize branch reporting, replenishment rules, invoicing, and daily cash reconciliation across multiple locations.',
    icon: 'store',
    typicalChallenges: [
      'Inconsistent sales and stock reporting across outlets',
      'Slow end-of-day reconciliation and stock transfer tracking',
      'Lack of centralized customer and promotional tracking',
    ],
    relevantServices: [
      { label: 'ERP Solutions', href: '/erp' },
      { label: 'Business Automation', href: '/automation' },
      { label: 'Custom Software', href: '/custom-software' },
    ],
  },
  {
    name: 'Professional & B2B Services',
    summary:
      'Organize lead pipelines, proposals, client follow-ups, billing milestones, and internal operational workflows.',
    icon: 'briefcase',
    typicalChallenges: [
      'Enquiries tracked informally across email threads and chat apps',
      'Missed proposal follow-ups and unclear conversion metrics',
      'Manual recurring invoicing and project status reporting',
    ],
    relevantServices: [
      { label: 'CRM Solutions', href: '/crm' },
      { label: 'Business Automation', href: '/automation' },
      { label: 'Business Consultancy', href: '/consultancy' },
    ],
  },
  {
    name: 'Finance & Accounts Teams',
    summary:
      'Reduce manual spreadsheet assembly, standardize approval controls, and connect operational data cleanly to financial reporting.',
    icon: 'calculator',
    typicalChallenges: [
      'Duplicate entry between sales/procurement systems and ledgers',
      'Time-consuming monthly close and management report formatting',
      'Weak audit trails around expenses, approvals, and adjustments',
    ],
    relevantServices: [
      { label: 'ERP Solutions', href: '/erp' },
      { label: 'Business Automation', href: '/automation' },
      { label: 'Business Consultancy', href: '/consultancy' },
    ],
  },
];
