/** Sample dashboard data. Swap these for API calls when a backend exists. */
export const ticketData = {
  '7': [
    { day: 'Mon', conversations: 42 },
    { day: 'Tue', conversations: 56 },
    { day: 'Wed', conversations: 48 },
    { day: 'Thu', conversations: 71 },
    { day: 'Fri', conversations: 63 },
    { day: 'Sat', conversations: 82 },
    { day: 'Sun', conversations: 68 },
  ],
  '30': [
    { day: 'Week 1', conversations: 240 },
    { day: 'Week 2', conversations: 310 },
    { day: 'Week 3', conversations: 275 },
    { day: 'Week 4', conversations: 390 },
  ],
  '90': [
    { day: 'Sep', conversations: 820 },
    { day: 'Oct', conversations: 960 },
    { day: 'Nov', conversations: 1140 },
  ],
}

export const conversations = [
  {
    id: 'TK-2048',
    subject: 'Payment charged twice for my order',
    customer: 'Olivia Parker',
    initials: 'OP',
    priority: 'Urgent',
    status: 'Open',
    agent: 'Sarah Johnson',
    channel: 'Email',
    updated: '4 min ago',
  },
  {
    id: 'TK-2047',
    subject: 'Unable to update delivery address',
    customer: 'James Wilson',
    initials: 'JW',
    priority: 'High',
    status: 'In progress',
    agent: 'Daniel Wilson',
    channel: 'Chat',
    updated: '12 min ago',
  },
  {
    id: 'TK-2045',
    subject: 'Refund still not received',
    customer: 'Sophia Bennett',
    initials: 'SB',
    priority: 'High',
    status: 'Waiting',
    agent: 'Sarah Johnson',
    channel: 'Email',
    updated: '28 min ago',
  },
  {
    id: 'TK-2042',
    subject: 'Product arrived with damaged packaging',
    customer: 'Noah Thompson',
    initials: 'NT',
    priority: 'Normal',
    status: 'Open',
    agent: 'Emily Martin',
    channel: 'Web',
    updated: '41 min ago',
  },
]

export const agents = [
  {
    name: 'Sarah Johnson',
    role: 'Support specialist',
    initials: 'SJ',
    active: 8,
    capacity: 12,
  },
  {
    name: 'Daniel Wilson',
    role: 'Customer success',
    initials: 'DW',
    active: 6,
    capacity: 10,
  },
  {
    name: 'Emily Martin',
    role: 'Support specialist',
    initials: 'EM',
    active: 5,
    capacity: 10,
  },
]

export const priorityStyles: Record<string, string> = {
  Urgent: 'priority-urgent',
  High: 'priority-high',
  Normal: 'priority-normal',
}

export const statusStyles: Record<string, string> = {
  Open: 'status-open',
  'In progress': 'status-progress',
  Waiting: 'status-waiting',
}

export const metricTrends = {
  open: [18, 22, 19, 26, 24, 31, 29, 35],
  resolved: [12, 14, 13, 17, 16, 19, 22, 21],
  response: [9, 8.2, 8.6, 7.1, 6.8, 6.1, 5.2, 4.5],
  risk: [3, 4, 3, 6, 5, 8, 6, 7],
}
