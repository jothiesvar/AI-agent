// Central agent list for use across the app
export interface Agent {
  id: number;
  name: string;
  description: string;
  type: string;
  status: string;
  conversations: number;
  created: string;
  lastModified: string;
  accuracy: number;
  flowModel?: string;
  files?: File[] | string[];
}

export const agents: Agent[] = [
  {
    id: 1,
    name: 'Customer Support Agent',
    description: 'Handles general customer inquiries and support requests',
    type: 'Support',
    status: 'Active',
    conversations: 1243,
    created: '2 days ago',
    lastModified: 'Yesterday',
    accuracy: 92,
    flowModel: '1',
  },
  {
    id: 2,
    name: 'Sales Assistant',
    description: 'Qualifies leads and answers product questions',
    type: 'Sales',
    status: 'Active',
    conversations: 872,
    created: '5 days ago',
    lastModified: '3 days ago',
    accuracy: 88,
    flowModel: '2',
  },
  {
    id: 3,
    name: 'Onboarding Guide',
    description: 'Helps new users get started with the platform',
    type: 'Onboarding',
    status: 'Active',
    conversations: 456,
    created: '1 week ago',
    lastModified: '2 days ago',
    accuracy: 95,
  },
  {
    id: 4,
    name: 'Technical Support',
    description: 'Provides technical troubleshooting assistance',
    type: 'Support',
    status: 'Inactive',
    conversations: 0,
    created: '3 days ago',
    lastModified: '3 days ago',
    accuracy: 84,
  },
  {
    id: 5,
    name: 'Lead Qualifier',
    description: 'Qualifies marketing leads before sales team contact',
    type: 'Marketing',
    status: 'Testing',
    conversations: 25,
    created: '1 day ago',
    lastModified: '1 day ago',
    accuracy: 78,
  },
  {
    id: 6,
    name: 'FAQ Bot',
    description: 'Answers frequently asked questions about products and services',
    type: 'Support',
    status: 'Active',
    conversations: 3240,
    created: '2 weeks ago',
    lastModified: '5 days ago',
    accuracy: 97,
  },
];