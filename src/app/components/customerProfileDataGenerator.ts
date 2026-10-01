// Helper function to generate dynamic customer profile data
interface CustomerProfileData {
  id: string;
  name: string;
  address: string;
  subtype: string;
  distance: string;
  image: string;
  phone?: string;
  stage: string;
  class: string;
  labels: string[];
  rewardPoints: number;
  outstandingAmount: number;
  availableCredit: number;
  lastActivity: string;
  lastActivityDate: string;
  scheduledCalls: Array<{
    id: string;
    title: string;
    dateRange: string;
    taskCount: number;
  }>;
  insights: Array<{
    title: string;
    priority: 'high' | 'medium' | 'low';
    details: string[];
  }>;
  recentNotes: Array<{
    id: string;
    text: string;
    author: string;
    timestamp: string;
  }>;
}

const STAGES = ['Lead', 'Prospect', 'Customer', 'Active Customer', 'VIP Customer', 'Churned'];
const CLASSES = ['Class A', 'Class B', 'Class C', 'Class D'];
const LABELS_POOL = ['High Value', 'Regular', 'Seasonal', 'Bulk Buyer', 'Credit Customer', 'New', 'Loyal', 'Premium', 'Discount Seeker', 'Quick Pay'];
const ACTIVITIES = ['Order Return', 'Payment Received', 'Order Placed', 'Stock Update', 'Call Completed', 'Visit Completed', 'Demo Showed'];
const AUTHORS = ['Vibhor Sales Rep', 'Raj Sales Manager', 'Priya Field Officer', 'Amit Territory Manager', 'Simran Area Executive'];

export function generateCustomerProfileData(customer: {
  id: string;
  name: string;
  address: string;
  subtype: string;
  distance: string;
  image: string;
  tasks?: string[];
}): CustomerProfileData {
  const customerIndex = parseInt(customer.id) || 1;
  const seed = customerIndex * 137; // Deterministic pseudo-random seed
  
  // Helper for deterministic randomness
  const seededRandom = (min: number, max: number, offset: number = 0) => {
    const value = ((seed + offset) * 9301 + 49297) % 233280;
    return min + (value / 233280) * (max - min);
  };

  const pickRandom = <T,>(array: T[], offset: number = 0): T => {
    const index = Math.floor(seededRandom(0, array.length, offset));
    return array[index];
  };

  // Generate customer details
  const stage = pickRandom(STAGES, 1);
  const customerClass = pickRandom(CLASSES, 2);
  const numLabels = Math.floor(seededRandom(3, 9, 3));
  const labels = Array.from({ length: numLabels }, (_, i) => pickRandom(LABELS_POOL, i + 10)).filter((v, i, a) => a.indexOf(v) === i);
  
  const rewardPoints = Math.floor(seededRandom(500, 15000, 4));
  const outstandingAmount = Math.floor(seededRandom(5000, 500000, 5));
  const availableCredit = Math.floor(seededRandom(10000, 300000, 6));
  
  const lastActivity = pickRandom(ACTIVITIES, 7);
  const daysAgo = Math.floor(seededRandom(1, 30, 8));
  const lastActivityDate = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

  // Generate scheduled calls
  const scheduledCalls = [
    {
      id: `${customer.id}-call-1`,
      title: customer.tasks?.[0] || 'Collect Order max length till he...',
      dateRange: '30 June - 22 August',
      taskCount: (customer.tasks?.length || 1) - 1,
    }
  ];

  // Generate insights based on customer type
  const insights: CustomerProfileData['insights'] = [];
  
  if (customer.subtype === 'Pharmacy' || customer.subtype === 'Supermarket') {
    insights.push({
      title: 'Collect Order',
      priority: 'high',
      details: ['No order from last 30 days', 'Outlet performance in bottom 10% of category outlets']
    });
    insights.push({
      title: 'Collect Payments',
      priority: 'high',
      details: ['10 invoices going overdue of total value of 1,20,000']
    });
  } else if (customer.subtype === 'General Store' || customer.subtype === 'Bakery') {
    insights.push({
      title: 'Stock Replenishment',
      priority: 'medium',
      details: ['Last order 15 days ago', 'Usual reorder cycle is 10-12 days']
    });
    insights.push({
      title: 'Payment Follow-up',
      priority: 'low',
      details: ['3 pending invoices worth ₹45,000', 'Average payment delay: 5 days']
    });
  }

  // Generate recent notes
  const noteTexts = [
    'Stock update is pending update is pending pending',
    'Customer interested in bulk discount. Follow up required.',
    'Payment collected successfully. Customer wants invoice copy.',
    'Discussed new product line. Very positive response.',
    'Store renovation ongoing. Visit rescheduled to next week.'
  ];
  
  const recentNotes = [
    {
      id: `${customer.id}-note-1`,
      text: pickRandom(noteTexts, 20),
      author: pickRandom(AUTHORS, 21),
      timestamp: `04:54 PM, 26 Jan 2023`
    }
  ];

  return {
    id: customer.id,
    name: customer.name,
    address: customer.address,
    subtype: customer.subtype,
    distance: customer.distance,
    image: customer.image,
    phone: '+91 98765 43210',
    stage,
    class: customerClass,
    labels,
    rewardPoints,
    outstandingAmount,
    availableCredit,
    lastActivity,
    lastActivityDate,
    scheduledCalls,
    insights,
    recentNotes
  };
}
