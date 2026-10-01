export const PHARMA_SUBTYPES = ['Distributor', 'Retailer', 'Contractor'];

export interface PharmaCustomer {
  id: string;
  name: string;
  address: string;
  subtype: string;
  image: string;
  distance: string;
  lastVisit: string;
  visitedCount: number;
  totalVisits: number;
  class?: string;
  route?: string;
  tasks?: string[];
  specialty?: string;
}

export const PHARMA_CUSTOMERS: PharmaCustomer[] = [
  // ── Distributors ──
  {
    id: 'p1', name: 'Shreeji Cement & Hardware', address: 'Industrial Yard, Belgaum - 590001',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1627882206813-8c1ffd86efec?w=160&h=160&fit=crop',
    distance: '1.8 km', lastVisit: '25 Jun 2026', visitedCount: 3, totalVisits: 4,
    class: 'Platinum', route: 'Route 1 (Urban Core)', tasks: ['Primary Stock Push', 'Stock Audit', 'Payment Collection'],
  },
  {
    id: 'p2', name: 'Ambika Building Materials', address: 'NH-4, Hubli Road, Dharwad - 580001',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1763665814375-4f2d3b5db21f?w=160&h=160&fit=crop',
    distance: '2.5 km', lastVisit: '18 Jun 2026', visitedCount: 2, totalVisits: 4,
    class: 'Gold', route: 'Route 1 (Urban Core)', tasks: ['Order Collection', 'Stock Check', 'Scheme Communication'],
  },
  {
    id: 'p3', name: 'Ganesh Steel & Cement Depot', address: 'Market Road, Hubli - 580020',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1762608675529-c7454690ff75?w=160&h=160&fit=crop',
    distance: '3.0 km', lastVisit: '20 Jun 2026', visitedCount: 1, totalVisits: 3,
    class: 'Gold', route: 'Route 2 (Commercial Belt)', tasks: ['Product Demo', 'Secondary Sales Review'],
  },
  {
    id: 'p4', name: 'Krishna Tiles & Sanitary Depot', address: 'Warehouse Complex, Davangere - 577001',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1763665814043-6ee9926e4f04?w=160&h=160&fit=crop',
    distance: '4.2 km', lastVisit: '22 Jun 2026', visitedCount: 2, totalVisits: 3,
    class: 'Platinum', route: 'Route 3 (Residential Zone)', tasks: ['Institutional Sale', 'Market Development'],
  },
  {
    id: 'p5', name: 'Mahadev Hardware Depot', address: 'Station Road, Gadag - 582101',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1762608675399-96b4a6de8828?w=160&h=160&fit=crop',
    distance: '2.9 km', lastVisit: '10 Jun 2026', visitedCount: 0, totalVisits: 2,
    class: 'Bronze', route: 'Route 2 (Commercial Belt)', tasks: ['New Product Introduction'],
  },
  {
    id: 'p6', name: 'Sona Building Products', address: 'Industrial Area, Bijapur - 586101',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1627882206813-8c1ffd86efec?w=160&h=160&fit=crop',
    distance: '3.5 km', lastVisit: '19 Jun 2026', visitedCount: 1, totalVisits: 2,
    class: 'Silver', route: 'Route 2 (Commercial Belt)', tasks: ['Order Collection', 'Credit Check'],
  },
  {
    id: 'p7', name: 'Vishwa Hardware Traders', address: 'Transport Nagar, Raichur - 584101',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1763665814375-4f2d3b5db21f?w=160&h=160&fit=crop',
    distance: '5.0 km', lastVisit: '12 Jun 2026', visitedCount: 2, totalVisits: 4,
    class: 'Gold', route: 'Route 2 (Commercial Belt)', tasks: ['Monthly Stocking', 'Scheme Briefing'],
  },
  {
    id: 'p8', name: 'Mahalaxmi Cement Depot', address: 'Traders Colony, Gulbarga - 585101',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1762608675529-c7454690ff75?w=160&h=160&fit=crop',
    distance: '1.2 km', lastVisit: '21 Jun 2026', visitedCount: 1, totalVisits: 3,
    class: 'Bronze', route: 'Route 1 (Urban Core)', tasks: ['Stock Audit', 'New Range Introduction'],
  },
  {
    id: 'p9', name: 'Nandini Building Supplies', address: 'Industrial Zone, Bellary - 583101',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1763665814043-6ee9926e4f04?w=160&h=160&fit=crop',
    distance: '2.1 km', lastVisit: '16 Jun 2026', visitedCount: 4, totalVisits: 5,
    class: 'Gold', route: 'Route 1 (Urban Core)', tasks: ['Order Collection', 'Collect Payment'],
  },
  {
    id: 'p10', name: 'Harvestime Construction Materials', address: 'Material Market, Tumkur - 572101',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1762608675399-96b4a6de8828?w=160&h=160&fit=crop',
    distance: '2.8 km', lastVisit: '20 Jun 2026', visitedCount: 2, totalVisits: 4,
    class: 'Platinum', route: 'Route 1 (Urban Core)', tasks: ['Primary Stock Push', 'Market Expansion'],
  },
  {
    id: 'p11', name: 'BuildTech Distribution', address: 'Pune-Nashik Highway, Pune - 411001',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1627882206813-8c1ffd86efec?w=160&h=160&fit=crop',
    distance: '3.2 km', lastVisit: '15 Jun 2026', visitedCount: 1, totalVisits: 3,
    class: 'Platinum', route: 'Route 1 (Urban Core)', tasks: ['Bulk Order', 'Settlement'],
  },
  {
    id: 'p12', name: 'Shreeji Building Depot', address: 'MIDC, Nashik - 422001',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1763665814375-4f2d3b5db21f?w=160&h=160&fit=crop',
    distance: '5.5 km', lastVisit: '23 Jun 2026', visitedCount: 3, totalVisits: 5,
    class: 'Gold', route: 'Route 2 (Commercial Belt)', tasks: ['Stock Audit', 'Account Settlement'],
  },
  {
    id: 'p13', name: 'Kriti Hardware Centre', address: 'Koregaon Park, Pune - 411001',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1762608675529-c7454690ff75?w=160&h=160&fit=crop',
    distance: '4.8 km', lastVisit: '10 Jun 2026', visitedCount: 0, totalVisits: 2,
    class: 'Silver', route: 'Route 2 (Commercial Belt)', tasks: ['New Product Demo', 'Secondary Sales'],
  },
  {
    id: 'p14', name: 'Bhumi Construction Supplies', address: 'Powai Industrial Estate, Mumbai - 400076',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1763665814043-6ee9926e4f04?w=160&h=160&fit=crop',
    distance: '3.9 km', lastVisit: '19 Jun 2026', visitedCount: 1, totalVisits: 2,
    class: 'Bronze', route: 'Route 3 (Residential Zone)', tasks: ['Order Collection'],
  },
  {
    id: 'p15', name: 'Allied Materials Traders', address: 'Thane MIDC, Mumbai - 400601',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1762608675399-96b4a6de8828?w=160&h=160&fit=crop',
    distance: '7.2 km', lastVisit: '12 Jun 2026', visitedCount: 2, totalVisits: 4,
    class: 'Platinum', route: 'Route 3 (Residential Zone)', tasks: ['Product Demonstration', 'Season Planning'],
  },
  {
    id: 'p16', name: 'Vaibhav Building Materials', address: 'MIDC, Thane - 400604',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1627882206813-8c1ffd86efec?w=160&h=160&fit=crop',
    distance: '1.2 km', lastVisit: '21 Jun 2026', visitedCount: 5, totalVisits: 5,
    class: 'Platinum', route: 'Route 1 (Urban Core)', tasks: ['Monthly Review', 'Settle Outstanding'],
  },
  {
    id: 'p17', name: 'Sahyadri Construction Depot', address: 'Dadar West, Mumbai - 400028',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1763665814375-4f2d3b5db21f?w=160&h=160&fit=crop',
    distance: '2.4 km', lastVisit: '18 Jun 2026', visitedCount: 2, totalVisits: 4,
    class: 'Silver', route: 'Route 1 (Urban Core)', tasks: ['Product Demo', 'Stock Replenishment'],
  },
  {
    id: 'p18', name: 'Prabhat Hardware Centre', address: 'Andheri West, Mumbai - 400053',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1762608675529-c7454690ff75?w=160&h=160&fit=crop',
    distance: '3.5 km', lastVisit: '20 Jun 2026', visitedCount: 1, totalVisits: 3,
    class: 'Gold', route: 'Route 2 (Commercial Belt)', tasks: ['Monthly Stocking', 'New Product Intro'],
  },
  {
    id: 'p19', name: 'Landmark Building Store', address: 'LBS Marg, Thane - 400601',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1763665814043-6ee9926e4f04?w=160&h=160&fit=crop',
    distance: '4.1 km', lastVisit: '15 Jun 2026', visitedCount: 3, totalVisits: 5,
    class: 'Gold', route: 'Route 2 (Commercial Belt)', tasks: ['Sales Push', 'Market Development'],
  },
  {
    id: 'p20', name: 'Sunrise Construction Traders', address: 'Prabhadevi, Mumbai - 400025',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1762608675399-96b4a6de8828?w=160&h=160&fit=crop',
    distance: '2.9 km', lastVisit: '22 Jun 2026', visitedCount: 2, totalVisits: 3,
    class: 'Silver', route: 'Route 2 (Commercial Belt)', tasks: ['Order Collection'],
  },
  {
    id: 'p21', name: 'Deccan Building Enterprises', address: 'Material Complex, Nashik - 422001',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1627882206813-8c1ffd86efec?w=160&h=160&fit=crop',
    distance: '5.2 km', lastVisit: '10 Jun 2026', visitedCount: 0, totalVisits: 2,
    class: 'Bronze', route: 'Route 3 (Residential Zone)', tasks: ['Product Introduction'],
  },
  {
    id: 'p22', name: 'Balaji Cement & Hardware', address: 'Ghatkopar East, Mumbai - 400077',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1763665814375-4f2d3b5db21f?w=160&h=160&fit=crop',
    distance: '3.1 km', lastVisit: '19 Jun 2026', visitedCount: 1, totalVisits: 2,
    class: 'Bronze', route: 'Route 3 (Residential Zone)', tasks: ['Order Collection', 'Display Audit'],
  },
  {
    id: 'p23', name: 'National Building Wholesale', address: 'Bhandup West, Mumbai - 400078',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1762608675529-c7454690ff75?w=160&h=160&fit=crop',
    distance: '6.5 km', lastVisit: '12 Jun 2026', visitedCount: 2, totalVisits: 4,
    class: 'Gold', route: 'Route 3 (Residential Zone)', tasks: ['Stock Audit', 'Monthly Settlement'],
  },
  {
    id: 'p24', name: 'Pooja Building Distributors', address: 'Sion, Mumbai - 400022',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1763665814043-6ee9926e4f04?w=160&h=160&fit=crop',
    distance: '1.9 km', lastVisit: '17 Jun 2026', visitedCount: 3, totalVisits: 5,
    class: 'Platinum', route: 'Route 1 (Urban Core)', tasks: ['Primary Sales', 'Scheme Review'],
  },
  {
    id: 'p25', name: 'Dhanashree Construction Inputs', address: 'Mazgaon, Mumbai - 400010',
    subtype: 'Distributor',
    image: 'https://images.unsplash.com/photo-1762608675399-96b4a6de8828?w=160&h=160&fit=crop',
    distance: '2.2 km', lastVisit: '21 Jun 2026', visitedCount: 1, totalVisits: 3,
    class: 'Silver', route: 'Route 2 (Commercial Belt)', tasks: ['Monthly Stocking'],
  },
  // ── Retailers ──
  {
    id: 'r1', name: 'Shree Hardware & Tiles', address: 'Main Market, Sangli - 416416',
    subtype: 'Retailer',
    image: 'https://images.unsplash.com/photo-1767188949854-b67a5f83beda?w=160&h=160&fit=crop',
    distance: '1.2 km', lastVisit: '18 Jun 2026', visitedCount: 5, totalVisits: 8,
    class: 'Gold', route: 'Route 1 (Urban Core)', tasks: ['Shelf Audit', 'Reorder Push', 'Display Check'],
  },
  {
    id: 'r2', name: 'Balaji Paint & Building Store', address: 'Taluka Road, Solapur - 413002',
    subtype: 'Retailer',
    image: 'https://images.unsplash.com/photo-1785246853142-35a68ee49a10?w=160&h=160&fit=crop',
    distance: '2.4 km', lastVisit: '14 Jun 2026', visitedCount: 3, totalVisits: 6,
    class: 'Silver', route: 'Route 2 (Commercial Belt)', tasks: ['Stock Fill', 'Scheme Communication'],
  },
  {
    id: 'r3', name: 'Mahalaxmi Hardware Retail', address: 'Near Bus Stand, Latur - 413512',
    subtype: 'Retailer',
    image: 'https://images.unsplash.com/photo-1777177496328-52192d7b8ce9?w=160&h=160&fit=crop',
    distance: '3.1 km', lastVisit: '10 Jun 2026', visitedCount: 2, totalVisits: 5,
    class: 'Bronze', route: 'Route 3 (Residential Zone)', tasks: ['New SKU Introduction', 'Payment Collection'],
  },
  {
    id: 'r4', name: 'Vitthal Tiles & Sanitary', address: 'Peth Area, Osmanabad - 413501',
    subtype: 'Retailer',
    image: 'https://images.unsplash.com/photo-1761805618757-9d2b9552ee32?w=160&h=160&fit=crop',
    distance: '1.7 km', lastVisit: '22 Jun 2026', visitedCount: 6, totalVisits: 9,
    class: 'Gold', route: 'Route 1 (Urban Core)', tasks: ['Bulk Order Follow-up'],
  },
  {
    id: 'r5', name: 'Navjeevan Building Mart', address: 'Station Road, Nanded - 431601',
    subtype: 'Retailer',
    image: 'https://images.unsplash.com/photo-1767188949854-b67a5f83beda?w=160&h=160&fit=crop',
    distance: '4.0 km', lastVisit: '05 Jun 2026', visitedCount: 1, totalVisits: 4,
    class: 'Bronze', route: 'Route 2 (Commercial Belt)', tasks: ['Re-engagement Visit'],
  },
  // ── Contractors ──
  {
    id: 'c1', name: 'Rajesh Constructions', address: 'Village Shirur, Taluka Shirur, Pune - 412210',
    subtype: 'Contractor',
    image: 'https://images.unsplash.com/photo-1694521787162-5373b598945c?w=160&h=160&fit=crop',
    distance: '5.2 km', lastVisit: '20 Jun 2026', visitedCount: 2, totalVisits: 4,
    class: 'Gold', route: 'Route 1 (Urban Core)', tasks: ['Project Material Assessment', 'Order Booking'],
  },
  {
    id: 'c2', name: 'Suresh Builders & Co.', address: 'Pimpalwadi, Ahmednagar - 414001',
    subtype: 'Contractor',
    image: 'https://images.unsplash.com/photo-1646324554833-f0b6a479fa5d?w=160&h=160&fit=crop',
    distance: '6.8 km', lastVisit: '15 Jun 2026', visitedCount: 3, totalVisits: 5,
    class: 'Silver', route: 'Route 2 (Commercial Belt)', tasks: ['Product Specification', 'Site Visit'],
  },
  {
    id: 'c3', name: 'DNK Civil Works', address: 'Takli, Newasa, Ahmednagar - 414603',
    subtype: 'Contractor',
    image: 'https://images.unsplash.com/photo-1630683924997-fe27050a0416?w=160&h=160&fit=crop',
    distance: '8.5 km', lastVisit: '08 Jun 2026', visitedCount: 1, totalVisits: 3,
    class: 'Bronze', route: 'Route 3 (Residential Zone)', tasks: ['Waterproofing Advisory'],
  },
  {
    id: 'c4', name: 'Ganesh Infrastructure', address: 'Borgaon, Washim - 444505',
    subtype: 'Contractor',
    image: 'https://images.unsplash.com/photo-1664662568348-24b1482b6354?w=160&h=160&fit=crop',
    distance: '9.1 km', lastVisit: '25 Jun 2026', visitedCount: 4, totalVisits: 6,
    class: 'Gold', route: 'Route 1 (Urban Core)', tasks: ['Bulk Material Booking', 'Scheme Enrolment'],
  },
  {
    id: 'c5', name: 'Prakash Construction Group', address: 'Dahivali, Kolhapur - 416010',
    subtype: 'Contractor',
    image: 'https://images.unsplash.com/photo-1644221150167-fb4fafa7f411?w=160&h=160&fit=crop',
    distance: '7.3 km', lastVisit: '12 Jun 2026', visitedCount: 2, totalVisits: 4,
    class: 'Silver', route: 'Route 3 (Residential Zone)', tasks: ['Group Order Coordination'],
  },
];

export const PHARMA_INSIGHTS: Record<string, string[]> = {
  'Distributor': [
    'Cement stock critically low — replenishment order needed before construction season peak',
    'Competitor brand gaining display space in tile segment — arrange counter-display negotiation',
    'Outstanding payment of ₹4.1L pending for 42 days — escalate collections today',
    'Post-monsoon construction surge expected — push cement & steel bulk stocking now',
    'New waterproofing product range not yet introduced — bring product catalogue on this visit',
    'Secondary sales 18% below monthly target — identify gap and drive market development',
    'Trade scheme on AAC blocks expires in 5 days — remind dealer to avail discount',
    'Credit limit at 89% utilisation — review before processing next order',
    'Last visit was 4 weeks ago — call frequency norm not met, relationship at risk',
    'Competitor tile brand display prominent at depot — negotiate premium counter-placement',
    'Festive season approaching — pre-book paint and tile inventory for demand spike',
    'High order frequency this quarter — pitch bulk purchase scheme with volume rebate',
  ],
  'Retailer': [
    'Last tile reorder was 18 days ago — average replenishment cycle is 10 days',
    '5 fast-moving SKUs out of stock — contractor walk-ins are being lost to competition',
    'High footfall during construction season — prioritise display & in-store visibility now',
    '₹2.2L outstanding payment crossing 40-day mark — collections priority today',
    'New premium paint range not yet pitched — demo kit available, introduce today',
    'Credit utilisation at 91% — review limit before placing next order',
    'Brand shelf share under 25% — negotiate additional display rack placement',
    'Contractor walk-ins up 35% vs last month — ensure cement & hardware are stocked',
    'No order placed this month — likely sourcing from a competitor outlet nearby',
    'Promotional scheme on sanitary ware expiring in 3 days — alert retailer to avail',
    'Shop recently expanded into tiles showroom — opportunity to capture new display space',
    'Nearby distributor has excess tile stock — coordinate a local push scheme',
  ],
  'Contractor': [
    'Site currently at plinth stage — high receptivity for cement and RCC product recommendation',
    'Last project used non-certified materials — recommend grade upgrade for structural work',
    '3 active projects spanning 8,000 sq ft — strong potential for bulk material order booking',
    'No waterproofing product applied in last project — scout application needs during site visit',
    'Contractor shortlisted for a government housing project — institutional supply opportunity',
    'Member of local contractors association — group order coordination possible',
    'Government subsidy on green building materials not communicated — share details today',
    'Previous project used competitor brand tiles — recommend switch with product sample',
    'No payment default across last 4 projects — eligible for credit line enhancement',
    'Nearby contractors adopting AAC blocks — use social proof to encourage trial order',
    'Foundation work planned next month — recommend structural fill & foundation products now',
    'Previous project testimonial ready — share outcome data to build specification trust',
  ],
};

export function getInsightsForSubtype(subtype: string): string[] {
  return PHARMA_INSIGHTS[subtype] ?? PHARMA_INSIGHTS['Distributor'];
}
