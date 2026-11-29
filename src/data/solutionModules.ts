export interface SolutionModuleOption {
  id: string;
  label: string;
  description: string;
  colorHex: number;
}

export const SOLUTION_MODULES: SolutionModuleOption[] = [
  { id: 'erp', label: 'ERP Core', description: 'Finance, accounting & multi-branch control', colorHex: 0x246bce },
  { id: 'website', label: 'Company Website', description: 'Luxury brand presence & lead conversion', colorHex: 0xdce3ef },
  { id: 'inventory', label: 'Inventory Management', description: 'Real-time stock, batches & warehouses', colorHex: 0x246bce },
  { id: 'crm', label: 'Customer Management', description: 'Clients, orders, bookings & follow-ups', colorHex: 0xffffff },
  { id: 'automation', label: 'AI Automation', description: 'Intelligent workflows & smart alerts', colorHex: 0x246bce },
  { id: 'mobile', label: 'Mobile Application', description: 'Customer & field-team pocket access', colorHex: 0xdce3ef },
  { id: 'analytics', label: 'Executive Analytics', description: 'Real-time KPI & margin dashboards', colorHex: 0x246bce },
];

