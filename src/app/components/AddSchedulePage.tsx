import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Plus, ChevronDown, Check, ArrowUpDown, MapPin, Store, ListChecks, Filter, Map, ChevronRight, Users, ClipboardList, AlertCircle, MessageSquare, ArrowLeft, ShieldCheck, Package } from 'lucide-react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import FilterIcon from '../../imports/Icon-413-1223';
import { Button } from "./ui/button";
import { PHARMA_CUSTOMERS, PHARMA_SUBTYPES } from './pharmaData';
import { ResponsiveModal, ResponsiveModalContent, ResponsiveModalHeader, ResponsiveModalTitle, ResponsiveModalFooter, ResponsiveModalTrigger, ResponsiveModalDescription } from "./ui/responsive-modal";

interface ScheduledCustomer {
  id: string;
  name: string;
  address: string;
  subtype: string;
  image: string;
  distance: string;
  tasks?: string[];
  class?: string;
  route?: string;
}

const ALL_AVAILABLE_CUSTOMERS: ScheduledCustomer[] = PHARMA_CUSTOMERS.map(c => ({
  id: c.id,
  name: c.name,
  address: c.address,
  subtype: c.specialty ?? c.subtype,
  image: c.image,
  distance: c.distance,
  class: c.class,
  route: c.route,
}));

const CUSTOMER_FILTERS_DATA: Record<string, string[]> = {
  'Subtype': PHARMA_SUBTYPES,
  'Class': ['Gold', 'Silver', 'Bronze', 'Platinum'],
  'Route': ['Route 1 (Urban Core)', 'Route 2 (Commercial Belt)', 'Route 3 (Residential Zone)'],
};

// ── Specific Activities ──────────────────────────────────────────────────────

interface SpecificActivity {
  id: string;
  name: string;
  description: string;
  isFormActivity?: boolean; // triggers linked complaint/feedback flow for single customer
}

const SPECIFIC_ACTIVITIES: SpecificActivity[] = [
  { id: 'sa-1', name: 'Product Demo', description: 'Demonstrate new building material products and ranges' },
  { id: 'sa-2', name: 'Trial Sample Drop', description: 'Drop trial samples of tiles, paint or hardware products' },
  { id: 'sa-3', name: 'Order Collection', description: 'Collect purchase order from distributor or retailer' },
  { id: 'sa-4', name: 'Collect Payment', description: 'Collect outstanding payment dues' },
  { id: 'sa-5', name: 'Scheme Communication', description: 'Brief customer on active trade and volume schemes' },
  { id: 'sa-6', name: 'Stock Audit', description: 'Verify stock levels and check product condition' },
  { id: 'sa-7', name: 'Resolution', description: 'Resolve a complaint or feedback case', isFormActivity: true },
  { id: 'sa-8', name: 'Project Planning', description: 'Plan material requirements for upcoming construction projects' },
];

interface LinkedItem {
  id: string;
  submissionId: string;
  type: 'complaint' | 'feedback';
  description: string;
  submittedBy: string;
  submittedOn: string;
  status: 'Open' | 'In Review' | 'Resolved' | 'Acknowledged' | 'Pending Review';
  orderId?: string;
}

const MOCK_LINKED_ITEMS: LinkedItem[] = [
  {
    id: 'c1', type: 'complaint', submissionId: 'CMP-2026-0841',
    description: 'Wrong cement grade delivered — mismatch with purchase order',
    submittedBy: 'Depot Manager', submittedOn: '12 Jun 2026, 10:30 AM',
    status: 'Open', orderId: 'ORD-56789',
  },
  {
    id: 'c2', type: 'complaint', submissionId: 'CMP-2026-0756',
    description: 'Tile delivery delayed for 3rd consecutive order this quarter',
    submittedBy: 'Owner', submittedOn: '5 Jun 2026, 2:15 PM',
    status: 'In Review',
  },
  {
    id: 'f1', type: 'feedback', submissionId: 'FBK-2026-0312',
    description: 'Requesting better bulk packaging for cement bags',
    submittedBy: 'Store Supervisor', submittedOn: '8 Jun 2026, 11:45 AM',
    status: 'Acknowledged', orderId: 'ORD-45678',
  },
  {
    id: 'f2', type: 'feedback', submissionId: 'FBK-2026-0289',
    description: 'Positive response on new waterproofing range — requesting more trial samples',
    submittedBy: 'Owner', submittedOn: '1 Jun 2026, 4:00 PM',
    status: 'Pending Review',
  },
];

const STATUS_STYLE: Record<string, { bg: string; text: string }> = {
  'Open':           { bg: 'bg-[#fef2f2]', text: 'text-[#eb5757]' },
  'In Review':      { bg: 'bg-[#fff8f0]', text: 'text-[#f78200]' },
  'Resolved':       { bg: 'bg-[#f0faf4]', text: 'text-[#27ae60]' },
  'Acknowledged':   { bg: 'bg-[#f0f8ff]', text: 'text-[#0095DA]' },
  'Pending Review': { bg: 'bg-[#f5f5f5]', text: 'text-[#828282]' },
};

// ─────────────────────────────────────────────────────────────────────────────

const AddScheduleCustomerCard = ({ customer, isSelected, onToggleSelect }: { 
  customer: ScheduledCustomer; 
  isSelected: boolean;
  onToggleSelect: (customerId: string) => void;
}) => (
  <div 
    onClick={() => onToggleSelect(customer.id)}
    className="bg-white rounded-[10px] border border-[#e4e7eb] p-3 mb-2 hover:border-[#0095DA] active:scale-[0.98] transition-all cursor-pointer touch-manipulation relative"
  >
    <div className="flex gap-3 items-start">
      <div className="flex items-center justify-center pt-[30px]" onClick={(e) => e.stopPropagation()}>
        <div 
          onClick={() => onToggleSelect(customer.id)}
          className={`size-5 rounded border-2 flex items-center justify-center transition-all cursor-pointer ${
            isSelected 
              ? 'bg-[#0095DA] border-[#0095DA]' 
              : 'border-[#BDBDBD] bg-white hover:border-[#0095DA]'
          }`}
        >
          {isSelected && (
            <Check className="w-3.5 h-3.5 text-white" />
          )}
        </div>
      </div>
      
      <div className="size-20 shrink-0">
        <div className="size-full bg-[rgba(228,231,235,0.4)] rounded-[10px] border border-[#e4e7eb] overflow-hidden">
          <img src={customer.image} alt={customer.name} className="size-full object-cover" />
        </div>
      </div>
      <div className="flex-1 min-w-0 h-20 flex flex-col">
        <h3 className="text-[#4f4f4f] text-[16px] font-medium leading-[1.4] truncate">{customer.name}</h3>
        <p className="text-[#828282] text-[12px] font-normal leading-[1.4] line-clamp-2 flex-1">{customer.address}</p>
        <div className="flex items-center justify-between gap-2 mt-auto">
          <div className="flex items-center gap-2">
            <div className="size-5 bg-white rounded border border-[#e4e7eb] flex items-center justify-center">
              <Store className="w-3 h-3 text-[#4f4f4f]" />
            </div>
            <span className="text-[#4f4f4f] text-[14px] font-normal leading-[1.4]">{customer.subtype}</span>
          </div>
          <span className="text-[#828282] text-[12px] font-normal leading-[1.4]">{customer.distance} away</span>
        </div>
      </div>
    </div>
  </div>
);

export function AddSchedulePage({ isEmbedded, onBack, onSave }: { 
  isEmbedded?: boolean; 
  onBack?: () => void;
  onSave?: (selectedIds: string[]) => void;
}) {
  const navigate = useNavigate();
  const [customerSearchQuery, setCustomerSearchQuery] = useState('');
  const [selectedCustomerIds, setSelectedCustomerIds] = useState<string[]>([]);
  const [selectedTeamActivityIds, setSelectedTeamActivityIds] = useState<string[]>([]);
  const [isTeamActivityModalOpen, setIsTeamActivityModalOpen] = useState(false);

  // Specific activities state
  const [isActivitySheetOpen, setIsActivitySheetOpen] = useState(false);
  const [selectedActivityIds, setSelectedActivityIds] = useState<string[]>([]);
  // Resolution link flow: 'activities' | 'link-type' | 'link-items'
  const [activitySheetStep, setActivitySheetStep] = useState<'activities' | 'link-type' | 'link-items'>('activities');
  const [linkItemType, setLinkItemType] = useState<'complaint' | 'feedback' | null>(null);
  const [resolutionLink, setResolutionLink] = useState<{ type: 'complaint' | 'feedback' | 'general'; item?: LinkedItem } | null>(null);
  
  const TEAM_ACTIVITIES = [
    { id: 'ta-1', name: 'Construction Season Launch', description: 'Pre-season planning and material briefing for distributors' },
    { id: 'ta-2', name: 'Territory Review Meeting', description: 'Quarterly targets and performance review with area manager' },
    { id: 'ta-3', name: 'New Product Launch Event', description: 'Introduction of new tiles, cement and hardware portfolio' },
    { id: 'ta-4', name: 'Contractor Engagement Meet', description: 'Contractor meet and product specification session' },
    { id: 'ta-5', name: 'Distributor Annual Conference', description: 'Annual distributor meet, scheme briefing and awards' },
  ];
  
  // Filter states
  const [sortingEnabled, setSortingEnabled] = useState(true);
  const [groupByOption, setGroupByOption] = useState<'None' | 'Route' | 'Class'>('None');
  const [isGroupByDropdownOpen, setIsGroupByDropdownOpen] = useState(false);
  const [isCustomerFilterOpen, setIsCustomerFilterOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('Subtype');
  const [appliedCustomerFilters, setAppliedCustomerFilters] = useState<Record<string, string[]>>({});
  const [draftCustomerFilters, setDraftCustomerFilters] = useState<Record<string, string[]>>({});
  const [expandedGroups, setExpandedGroups] = useState<string[]>([]);

  const handleBack = () => {
    if (isEmbedded && onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  const handleProceed = () => {
    if (isEmbedded && onSave) {
      onSave(selectedCustomerIds);
      toast.success(`${selectedCustomerIds.length} visits added to plan`);
    } else {
      navigate('/create-schedule', { 
        state: { 
          selectedCustomerIds, 
          selectedTeamActivityIds 
        } 
      });
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedCustomerIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleApplyFilters = () => {
    setAppliedCustomerFilters(draftCustomerFilters);
    setIsCustomerFilterOpen(false);
  };

  const activeFilterCount = Object.values(appliedCustomerFilters).flat().length;

  const filteredCustomers = ALL_AVAILABLE_CUSTOMERS.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(customerSearchQuery.toLowerCase()) || 
                         customer.address.toLowerCase().includes(customerSearchQuery.toLowerCase());
    
    // Check category filters
    const matchesFilters = Object.entries(appliedCustomerFilters).every(([category, values]) => {
      if (values.length === 0) return true;
      if (category === 'Subtype') return values.includes(customer.subtype);
      if (category === 'Class') return values.includes(customer.class || '');
      if (category === 'Route') return values.includes(customer.route || '');
      return true;
    });

    return matchesSearch && matchesFilters;
  });

  // Grouping logic
  const groupedCustomers = React.useMemo(() => {
    if (groupByOption === 'None') return { ungrouped: filteredCustomers };
    
    const groups: Record<string, ScheduledCustomer[]> = {};
    filteredCustomers.forEach(customer => {
      const key = groupByOption === 'Route' ? (customer.route || 'Unassigned') : (customer.class || 'Unclassified');
      if (!groups[key]) groups[key] = [];
      groups[key].push(customer);
    });
    return groups;
  }, [filteredCustomers, groupByOption]);

  const toggleGroupSelection = (groupKey: string, customers: ScheduledCustomer[]) => {
    const customerIds = customers.map(c => c.id);
    const allInGroupSelected = customerIds.every(id => selectedCustomerIds.includes(id));
    
    if (allInGroupSelected) {
      setSelectedCustomerIds(prev => prev.filter(id => !customerIds.includes(id)));
    } else {
      setSelectedCustomerIds(prev => {
        const newIds = [...prev];
        customerIds.forEach(id => {
          if (!newIds.includes(id)) newIds.push(id);
        });
        return newIds;
      });
    }
  };

  const toggleGroupExpand = (groupKey: string) => {
    setExpandedGroups(prev => 
      prev.includes(groupKey) ? prev.filter(k => k !== groupKey) : [...prev, groupKey]
    );
  };

  return (
    <div className="fixed inset-0 bg-[#f9f9f9] z-[101] overflow-hidden flex flex-col">
      {/* Header */}
      <div className="h-[54px] shrink-0 bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center px-4 z-50 relative">
        <div className="flex gap-[12px] items-center">
          <button 
            onClick={handleBack} 
            className="flex items-center justify-center shrink-0 p-0 hover:opacity-70 active:opacity-50 transition-opacity touch-manipulation"
          >
            <div className="w-[32px] h-[32px] rotate-180">
              <NavigateNextFill1Wght400Grad0Opsz482 />
            </div>
          </button>
          <h1 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px] leading-[1.4] shrink-0 text-nowrap">
            Add Schedule
          </h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Team Activity Banner */}
        {!isEmbedded && (
          <div className="px-4 pt-3">
            <button 
              onClick={() => setIsTeamActivityModalOpen(true)}
              className={`w-full border rounded-[10px] p-3 flex items-center gap-3 active:scale-[0.99] transition-all text-left group ${
                selectedTeamActivityIds.length > 0 
                  ? 'bg-[rgba(0,149,218,0.08)] border-[#0095DA]' 
                  : 'bg-[rgba(0,149,218,0.04)] border-[rgba(0,149,218,0.1)]'
              }`}
            >
              <div className={`size-8 rounded-full flex items-center justify-center border shrink-0 ${
                selectedTeamActivityIds.length > 0 
                  ? 'bg-[#0095DA] border-[#0095DA]' 
                  : 'bg-white border-[rgba(0,149,218,0.15)]'
              }`}>
                <Users className={`w-4 h-4 ${selectedTeamActivityIds.length > 0 ? 'text-white' : 'text-[#0095DA]'}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[#4f4f4f] font-medium leading-tight text-[14px]">
                  {selectedTeamActivityIds.length > 0 
                    ? `${selectedTeamActivityIds.length} Activity Selected` 
                    : 'Schedule Team Activities'}
                </p>
                <p className="text-[#828282] leading-tight mt-0.5 truncate text-[12px]">
                  {selectedTeamActivityIds.length > 0 
                    ? TEAM_ACTIVITIES.filter(ta => selectedTeamActivityIds.includes(ta.id)).map(ta => ta.name).join(', ')
                    : 'Planning a meeting, seminar, or field event?'}
                </p>
              </div>
              <ChevronRight className={`w-4 h-4 transition-colors ${
                selectedTeamActivityIds.length > 0 ? 'text-[#0095DA]' : 'text-[#bdbdbd] group-hover:text-[#0095DA]'
              }`} />
            </button>
          </div>
        )}

        {/* Search Bar */}
        <div className="px-4 pt-3 pb-3">
          <div className="bg-white border border-[#e4e7eb] rounded-[10px] h-[50px] flex items-center px-4">
            <Search className="w-4 h-4 text-[#bdbdbd] mr-2" />
            <input 
              type="text" 
              placeholder="Search customer..." 
              value={customerSearchQuery} 
              onChange={(e) => setCustomerSearchQuery(e.target.value)} 
              className="w-full bg-transparent outline-none text-[14px] text-[#4f4f4f] placeholder:text-[#bdbdbd]" 
            />
          </div>
        </div>

        {/* Filters */}
        <div className="px-4 pb-4">
          <div className="flex flex-wrap gap-3">
            <button 
              onClick={() => { setSortingEnabled(!sortingEnabled); toast.success(sortingEnabled ? 'Nearby sorting disabled' : 'Nearby sorting enabled'); }} 
              className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-all whitespace-nowrap touch-manipulation active:scale-95 ${sortingEnabled ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095da]' : 'bg-white border border-[#e4e7eb]'}`}
            >
              <ArrowUpDown className={`w-3.5 h-3.5 ${sortingEnabled ? 'text-[#0095da]' : 'text-[#4f4f4f]'}`} />
              <span className={`text-[12px] ${sortingEnabled ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}>Nearby</span>
            </button>

            <ResponsiveModal open={isCustomerFilterOpen} onOpenChange={(open) => { setIsCustomerFilterOpen(open); if (open) setDraftCustomerFilters(JSON.parse(JSON.stringify(appliedCustomerFilters))); }}>
              <ResponsiveModalTrigger asChild>
                <button className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-colors whitespace-nowrap touch-manipulation active:scale-95 ${activeFilterCount > 0 ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095da]' : 'bg-white border border-[#e4e7eb]'}`}>
                  <div className={`w-3.5 h-3.5 ${activeFilterCount > 0 ? '[--fill-0:#0095da]' : '[--fill-0:#666]'}`}><FilterIcon /></div>
                  <span className={`text-[12px] ${activeFilterCount > 0 ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}>Customer</span>
                  {activeFilterCount > 0 && <span className="bg-[#0095da] text-white text-[10px] px-1.5 py-0.5 rounded-full">{activeFilterCount}</span>}
                </button>
              </ResponsiveModalTrigger>
              <ResponsiveModalContent className="h-[75vh]">
                <div className="sr-only">
                  <ResponsiveModalTitle>Filter Customers</ResponsiveModalTitle>
                  <ResponsiveModalDescription>Filter customers to add to your schedule.</ResponsiveModalDescription>
                </div>
                <div className="mx-auto w-full max-w-lg">
                  <ResponsiveModalHeader className="border-b border-gray-100 pb-4">
                    <ResponsiveModalTitle className="text-center text-[16px] font-semibold text-[#4f4f4f]">Filter Customers</ResponsiveModalTitle>
                  </ResponsiveModalHeader>
                  <div className="flex flex-1 h-full overflow-hidden min-h-[400px]">
                    <div className="w-[35%] bg-[#F7F8F9] border-r border-gray-200 overflow-y-auto">
                      {Object.keys(CUSTOMER_FILTERS_DATA).map((category) => (
                        <button key={category} onClick={() => setActiveCategory(category)} className={`w-full text-left px-4 py-4 text-[13px] font-medium transition-colors border-l-4 ${activeCategory === category ? 'bg-white text-[#0095DA] border-[#0095DA]' : 'text-[#666] hover:bg-gray-100 border-transparent'}`}>
                          <span>{category}</span>
                        </button>
                      ))}
                    </div>
                    <div className="w-[65%] bg-white p-4 overflow-y-auto">
                      <h3 className="text-[14px] font-semibold text-[#4f4f4f] mb-4">{activeCategory}</h3>
                      <div className="space-y-3">
                        {CUSTOMER_FILTERS_DATA[activeCategory].map((option) => {
                          const isSelected = draftCustomerFilters[activeCategory]?.includes(option);
                          return (
                            <div 
                              key={option} 
                              className="flex items-center justify-between py-2 cursor-pointer" 
                              onClick={() => {
                                setDraftCustomerFilters(prev => {
                                  const current = prev[activeCategory] || [];
                                  return {
                                    ...prev,
                                    [activeCategory]: current.includes(option) ? current.filter(o => o !== option) : [...current, option]
                                  };
                                });
                              }}
                            >
                              <label className="text-[14px] text-[#4f4f4f] cursor-pointer">{option}</label>
                              <div className={`size-5 rounded border flex items-center justify-center ${isSelected ? 'bg-[#0095DA] border-[#0095DA]' : 'border-gray-300'}`}>
                                {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                  <ResponsiveModalFooter className="border-t border-gray-100 p-4 bg-white">
                    <div className="flex gap-3 w-full">
                      <Button variant="outline" onClick={() => setDraftCustomerFilters({})} className="flex-1 h-[50px] text-[#828282] border-[#e4e7eb] rounded-[10px]">Reset</Button>
                      <Button onClick={handleApplyFilters} className="flex-1 h-[50px] bg-[#0095DA] text-white rounded-[10px]">Apply</Button>
                    </div>
                  </ResponsiveModalFooter>
                </div>
              </ResponsiveModalContent>
            </ResponsiveModal>

            {/* Group by */}
            <div className="relative">
              <button 
                onClick={() => setIsGroupByDropdownOpen(!isGroupByDropdownOpen)}
                className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-colors whitespace-nowrap touch-manipulation active:scale-95 ${groupByOption !== 'None' ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095da]' : 'bg-white border border-[#e4e7eb]'}`}
              >
                <MapPin className={`w-3.5 h-3.5 ${groupByOption !== 'None' ? 'text-[#0095da]' : 'text-[#4f4f4f]'}`} />
                <span className={`text-[12px] ${groupByOption !== 'None' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}>
                  Group by{groupByOption !== 'None' && `: ${groupByOption}`}
                </span>
                <ChevronDown className={`w-3 h-3 ${groupByOption !== 'None' ? 'text-[#0095da]' : 'text-[#4f4f4f]'} transition-transform ${isGroupByDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isGroupByDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsGroupByDropdownOpen(false)} />
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-lg border border-[#e4e7eb] py-2 min-w-[140px] z-50">
                    <button onClick={() => { setGroupByOption('None'); setIsGroupByDropdownOpen(false); }} className="w-full px-4 py-2.5 text-left text-[14px] hover:bg-[#f9f9f9] flex items-center justify-between text-[#4f4f4f]">None</button>
                    <button onClick={() => { setGroupByOption('Route'); setIsGroupByDropdownOpen(false); }} className="w-full px-4 py-2.5 text-left text-[14px] hover:bg-[#f9f9f9] flex items-center justify-between text-[#4f4f4f]">Route</button>
                    <button onClick={() => { setGroupByOption('Class'); setIsGroupByDropdownOpen(false); }} className="w-full px-4 py-2.5 text-left text-[14px] hover:bg-[#f9f9f9] flex items-center justify-between text-[#4f4f4f]">Class</button>
                  </motion.div>
                </>
              )}
            </div>

            <button disabled className="h-[32px] rounded-[10px] px-3 flex items-center gap-2 whitespace-nowrap bg-white border border-[#e4e7eb] opacity-50">
              <Map className="w-3.5 h-3.5 text-[#4f4f4f]"/>
              <span className="text-[12px] text-[#4f4f4f]">Map View</span>
            </button>
          </div>
        </div>

        {/* Customer List */}
        <div className="px-4 pb-32">
          {Object.entries(groupedCustomers).map(([groupKey, customers], groupIndex) => {
            if (groupByOption === 'None') {
              return customers.map((customer) => (
                <AddScheduleCustomerCard 
                  key={customer.id} 
                  customer={customer} 
                  isSelected={selectedCustomerIds.includes(customer.id)}
                  onToggleSelect={toggleSelect}
                />
              ));
            }

            const isExpanded = expandedGroups.includes(groupKey);
            const allInGroupSelected = customers.every(c => selectedCustomerIds.includes(c.id));
            const someInGroupSelected = !allInGroupSelected && customers.some(c => selectedCustomerIds.includes(c.id));

            return (
              <div key={groupKey} className="mb-3">
                {/* Group Card */}
                <div 
                  className="bg-white rounded-[12px] border border-[#e4e7eb] overflow-hidden shadow-sm hover:border-[#0095DA]/50 transition-all"
                >
                  <div className="flex items-center px-4 py-4">
                    {/* Group Checkbox */}
                    <div 
                      onClick={() => toggleGroupSelection(groupKey, customers)}
                      className={`size-5 rounded border-2 flex items-center justify-center transition-all cursor-pointer shrink-0 mr-4 ${
                        allInGroupSelected 
                          ? 'bg-[#0095DA] border-[#0095DA]' 
                          : someInGroupSelected
                            ? 'bg-white border-[#0095DA]'
                            : 'border-[#BDBDBD] bg-white'
                      }`}
                    >
                      {allInGroupSelected && <Check className="w-3.5 h-3.5 text-white" />}
                      {someInGroupSelected && <div className="w-2 h-[2px] bg-[#0095DA]" />}
                    </div>

                    {/* Group Info - Click to expand */}
                    <div 
                      className="flex-1 cursor-pointer"
                      onClick={() => toggleGroupExpand(groupKey)}
                    >
                      <h3 className="text-[#4f4f4f] font-semibold text-[16px] leading-tight">{groupKey}</h3>
                      <p className="text-[#828282] text-[12px] mt-0.5">{customers.length} {customers.length === 1 ? 'Customer' : 'Customers'} available</p>
                    </div>

                    {/* Expand/Collapse Chevron */}
                    <button 
                      onClick={() => toggleGroupExpand(groupKey)}
                      className="p-1 hover:bg-gray-50 rounded-full transition-colors"
                    >
                      <ChevronDown className={`w-5 h-5 text-[#828282] transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                    </button>
                  </div>

                  {/* Expanded Customer List */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden bg-[#fbfbfb] border-t border-[#f0f0f0]"
                      >
                        <div className="p-3">
                          {customers.map((customer) => (
                            <AddScheduleCustomerCard 
                              key={customer.id} 
                              customer={customer} 
                              isSelected={selectedCustomerIds.includes(customer.id)}
                              onToggleSelect={toggleSelect}
                            />
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}

          {filteredCustomers.length === 0 && (
            <div className="flex flex-col items-center justify-center mt-20 opacity-40">
               <Plus className="w-12 h-12 text-[#828282] mb-4" />
               <p className="text-[#828282] text-[16px] font-medium">No customers found</p>
            </div>
          )}
        </div>
      </div>

      {/* Action Bar */}
      <div className="fixed left-0 right-0 bottom-0 z-[102]">
        <AnimatePresence mode="wait">
          {selectedCustomerIds.length > 0 || selectedTeamActivityIds.length > 0 ? (
            <motion.div
              key="active-bar"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="p-4 bg-white border-t border-[#e4e7eb] shadow-[0px_-4px_20px_0px_rgba(0,0,0,0.08)]"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex flex-col gap-0.5">
                  <p className="text-[14px] font-medium text-[#4f4f4f]">
                    {[
                      selectedCustomerIds.length > 0 ? `${selectedCustomerIds.length} ${selectedCustomerIds.length === 1 ? 'Customer' : 'Customers'}` : null,
                      selectedTeamActivityIds.length > 0 ? `${selectedTeamActivityIds.length} Team ${selectedTeamActivityIds.length === 1 ? 'Activity' : 'Activities'}` : null,
                      selectedActivityIds.length > 0 ? `${selectedActivityIds.length} ${selectedActivityIds.length === 1 ? 'Activity' : 'Activities'}` : null,
                    ].filter(Boolean).join(' · ')} Selected
                  </p>
                  {selectedActivityIds.includes('sa-7') && resolutionLink && (
                    <p className="text-[11px] text-[#828282]">
                      Resolution:{' '}
                      {resolutionLink.type === 'general'
                        ? 'General (no case linked)'
                        : `${resolutionLink.type === 'complaint' ? 'Complaint' : 'Feedback'} #${resolutionLink.item?.submissionId}`}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => {
                    setSelectedCustomerIds([]);
                    setSelectedTeamActivityIds([]);
                    setSelectedActivityIds([]);
                    setResolutionLink(null);
                  }}
                  className="text-[12px] text-[#0095DA] font-medium"
                >
                  Clear All
                </button>
              </div>
              <button 
                onClick={handleProceed}
                className="w-full h-[50px] bg-[#F78200] hover:bg-[#e07500] text-white rounded-[10px] text-[16px] font-medium active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                {isEmbedded ? 'Save Visits' : 'Proceed'}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="empty-prompt"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-3 flex items-center justify-center bg-[#f9f9f9] border-t border-[#f0f0f0]"
            >
              <p className="text-[#828282] text-[11px] font-normal italic leading-none">
                Select customers or activities to proceed
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Specific Activities Sheet ── */}
      <AnimatePresence>
        {isActivitySheetOpen && (
          <>
            <motion.div
              key="act-backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => { setIsActivitySheetOpen(false); setActivitySheetStep('activities'); setLinkItemType(null); }}
              className="fixed inset-0 bg-black/50 z-[130]"
            />
            <motion.div
              key="act-sheet"
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[20px] z-[131] flex flex-col font-['Roboto',sans-serif]"
              style={{ maxHeight: '88vh' }}
            >
              {/* Drag handle */}
              <div className="flex justify-center pt-3 pb-1 shrink-0">
                <div className="w-10 h-1 rounded-full bg-[#e4e7eb]" />
              </div>

              {/* ── Step 1: Activity List ── */}
              <AnimatePresence mode="wait">
                {activitySheetStep === 'activities' && (
                  <motion.div
                    key="step-activities"
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col flex-1 overflow-hidden"
                  >
                    {/* Header */}
                    <div className="px-5 pt-2 pb-3 border-b border-[#f5f5f5] shrink-0">
                      <p className="text-[18px] font-semibold text-[#333]">Specific Activities</p>
                      <p className="text-[13px] text-[#828282] mt-0.5">
                        {selectedCustomerIds.length === 1
                          ? `For ${ALL_AVAILABLE_CUSTOMERS.find(c => c.id === selectedCustomerIds[0])?.name ?? 'selected customer'}`
                          : `Applies to all ${selectedCustomerIds.length} selected customers`}
                      </p>
                    </div>

                    {/* Single-customer notice for form activities */}
                    {selectedCustomerIds.length > 1 && (
                      <div className="mx-4 mt-3 mb-1 bg-[#f8f9fa] border border-[#e4e7eb] rounded-[10px] px-3 py-2.5 flex items-start gap-2 shrink-0">
                        <AlertCircle className="w-3.5 h-3.5 text-[#828282] mt-0.5 shrink-0" />
                        <p className="text-[12px] text-[#828282] leading-relaxed">
                          Multiple customers selected — <span className="font-medium text-[#4f4f4f]">Resolution</span> will be added as a general activity without complaint or feedback linking.
                        </p>
                      </div>
                    )}

                    {/* Activity list */}
                    <div className="flex-1 overflow-y-auto px-4 py-3">
                      <div className="space-y-2.5">
                        {SPECIFIC_ACTIVITIES.map(activity => {
                          const isSelected = selectedActivityIds.includes(activity.id);
                          const isResolution = activity.isFormActivity;
                          const singleCustomer = selectedCustomerIds.length === 1;
                          const hasLink = isResolution && resolutionLink;

                          return (
                            <div
                              key={activity.id}
                              onClick={() => {
                                if (isResolution && singleCustomer) {
                                  // If already linked and selecting again — go to link flow to change
                                  if (isSelected) {
                                    // deselect + clear link
                                    setSelectedActivityIds(prev => prev.filter(id => id !== activity.id));
                                    setResolutionLink(null);
                                  } else {
                                    // open link-type step
                                    setActivitySheetStep('link-type');
                                  }
                                } else {
                                  setSelectedActivityIds(prev =>
                                    isSelected ? prev.filter(id => id !== activity.id) : [...prev, activity.id]
                                  );
                                }
                              }}
                              className={`p-3.5 rounded-[12px] border transition-all cursor-pointer flex items-start gap-3.5 ${
                                isSelected ? 'bg-[rgba(247,130,0,0.06)] border-[#f78200]' : 'bg-[#fcfcfc] border-[#e4e7eb]'
                              }`}
                            >
                              <div className={`size-5 rounded border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                                isSelected ? 'bg-[#f78200] border-[#f78200]' : 'border-[#bdbdbd]'
                              }`}>
                                {isSelected && <Check className="w-3 h-3 text-white" />}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <p className="text-[#4f4f4f] text-[15px] font-medium leading-tight">{activity.name}</p>
                                  {isResolution && singleCustomer && (
                                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-[4px] bg-[#fff3e0] text-[#f78200] border border-[#ffe0b2]">
                                      Form Activity
                                    </span>
                                  )}
                                </div>
                                <p className="text-[#828282] text-[12px] leading-tight mt-0.5">{activity.description}</p>
                                {/* Show linked item summary */}
                                {isSelected && hasLink && (
                                  <div className="mt-2 flex items-center gap-1.5">
                                    {resolutionLink!.type === 'general' ? (
                                      <span className="text-[11px] text-[#828282] bg-[#f5f5f5] px-2 py-1 rounded-[6px]">
                                        General resolution — not linked to specific case
                                      </span>
                                    ) : (
                                      <span className="text-[11px] text-[#0095DA] bg-[rgba(0,149,218,0.08)] px-2 py-1 rounded-[6px] font-medium">
                                        #{resolutionLink!.item?.submissionId} · {resolutionLink!.type === 'complaint' ? 'Complaint' : 'Feedback'}
                                      </span>
                                    )}
                                    <button
                                      onClick={e => { e.stopPropagation(); setActivitySheetStep('link-type'); }}
                                      className="text-[11px] text-[#828282] underline"
                                    >
                                      Change
                                    </button>
                                  </div>
                                )}
                              </div>
                              {isResolution && singleCustomer && !isSelected && (
                                <ChevronRight className="w-4 h-4 text-[#bdbdbd] shrink-0 mt-0.5" />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Done button */}
                    <div className="px-4 pb-6 pt-3 border-t border-[#f5f5f5] shrink-0 bg-white">
                      <button
                        onClick={() => { setIsActivitySheetOpen(false); setActivitySheetStep('activities'); setLinkItemType(null); }}
                        className="w-full h-[50px] bg-[#0095DA] text-white rounded-[10px] text-[16px] font-medium active:brightness-95 transition-all"
                      >
                        Done {selectedActivityIds.length > 0 && `(${selectedActivityIds.length})`}
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ── Step 2: Link Type Selection (single customer + Resolution) ── */}
                {activitySheetStep === 'link-type' && (
                  <motion.div
                    key="step-link-type"
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col flex-1 overflow-hidden"
                  >
                    {/* Header */}
                    <div className="px-4 pt-2 pb-3 border-b border-[#f5f5f5] shrink-0 flex items-center gap-3">
                      <button
                        onClick={() => setActivitySheetStep('activities')}
                        className="size-8 rounded-full flex items-center justify-center active:bg-gray-100 transition-colors shrink-0"
                      >
                        <ArrowLeft className="w-4 h-4 text-[#4f4f4f]" />
                      </button>
                      <div>
                        <p className="text-[17px] font-semibold text-[#333]">Link Resolution To</p>
                        <p className="text-[12px] text-[#828282]">Choose what this visit resolves</p>
                      </div>
                    </div>

                    <div className="flex-1 overflow-y-auto px-4 py-4">
                      {/* Option cards */}
                      <div className="space-y-3">
                        {/* Against Complaint */}
                        <button
                          onClick={() => { setLinkItemType('complaint'); setActivitySheetStep('link-items'); }}
                          className="w-full text-left p-4 rounded-[12px] border border-[#e4e7eb] bg-[#fcfcfc] active:bg-[#f5f5f5] transition-all flex items-center gap-4"
                        >
                          <div className="size-10 rounded-full bg-[#fef2f2] flex items-center justify-center shrink-0">
                            <AlertCircle className="w-5 h-5 text-[#eb5757]" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[15px] font-semibold text-[#333]">Against a Complaint</p>
                            <p className="text-[12px] text-[#828282] mt-0.5">Pick a specific complaint to resolve</p>
                            <p className="text-[11px] text-[#eb5757] font-medium mt-1">{MOCK_LINKED_ITEMS.filter(i => i.type === 'complaint').length} open complaints</p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-[#bdbdbd] shrink-0" />
                        </button>

                        {/* Against Feedback */}
                        <button
                          onClick={() => { setLinkItemType('feedback'); setActivitySheetStep('link-items'); }}
                          className="w-full text-left p-4 rounded-[12px] border border-[#e4e7eb] bg-[#fcfcfc] active:bg-[#f5f5f5] transition-all flex items-center gap-4"
                        >
                          <div className="size-10 rounded-full bg-[#f0f8ff] flex items-center justify-center shrink-0">
                            <MessageSquare className="w-5 h-5 text-[#0095DA]" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[15px] font-semibold text-[#333]">Against a Feedback</p>
                            <p className="text-[12px] text-[#828282] mt-0.5">Pick a specific feedback to act on</p>
                            <p className="text-[11px] text-[#0095DA] font-medium mt-1">{MOCK_LINKED_ITEMS.filter(i => i.type === 'feedback').length} feedback items</p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-[#bdbdbd] shrink-0" />
                        </button>

                        {/* Divider */}
                        <div className="flex items-center gap-3 py-1">
                          <div className="flex-1 h-px bg-[#f0f0f0]" />
                          <span className="text-[11px] text-[#bdbdbd] font-medium">OR</span>
                          <div className="flex-1 h-px bg-[#f0f0f0]" />
                        </div>

                        {/* General */}
                        <button
                          onClick={() => {
                            setResolutionLink({ type: 'general' });
                            setSelectedActivityIds(prev => prev.includes('sa-7') ? prev : [...prev, 'sa-7']);
                            setActivitySheetStep('activities');
                          }}
                          className="w-full text-left p-4 rounded-[12px] border border-[#e4e7eb] bg-[#fcfcfc] active:bg-[#f5f5f5] transition-all flex items-center gap-4"
                        >
                          <div className="size-10 rounded-full bg-[#f0faf4] flex items-center justify-center shrink-0">
                            <ShieldCheck className="w-5 h-5 text-[#27ae60]" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[15px] font-semibold text-[#333]">General Resolution</p>
                            <p className="text-[12px] text-[#828282] mt-0.5 leading-relaxed">Not linked to a specific complaint or feedback — schedule a general follow-up visit</p>
                          </div>
                          <Check className="w-5 h-5 text-[#bdbdbd] shrink-0" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ── Step 3: Pick specific complaint or feedback ── */}
                {activitySheetStep === 'link-items' && (
                  <motion.div
                    key="step-link-items"
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col flex-1 overflow-hidden"
                  >
                    {/* Header */}
                    <div className="px-4 pt-2 pb-3 border-b border-[#f5f5f5] shrink-0 flex items-center gap-3">
                      <button
                        onClick={() => setActivitySheetStep('link-type')}
                        className="size-8 rounded-full flex items-center justify-center active:bg-gray-100 transition-colors shrink-0"
                      >
                        <ArrowLeft className="w-4 h-4 text-[#4f4f4f]" />
                      </button>
                      <div>
                        <p className="text-[17px] font-semibold text-[#333]">
                          {linkItemType === 'complaint' ? 'Select Complaint' : 'Select Feedback'}
                        </p>
                        <p className="text-[12px] text-[#828282]">
                          {ALL_AVAILABLE_CUSTOMERS.find(c => c.id === selectedCustomerIds[0])?.name}
                        </p>
                      </div>
                    </div>

                    <div className="flex-1 overflow-y-auto px-4 py-3">
                      <div className="space-y-3">
                        {MOCK_LINKED_ITEMS.filter(i => i.type === linkItemType).map(item => {
                          const isSelected = resolutionLink?.item?.id === item.id;
                          const statusStyle = STATUS_STYLE[item.status] ?? { bg: 'bg-[#f5f5f5]', text: 'text-[#828282]' };
                          return (
                            <button
                              key={item.id}
                              onClick={() => {
                                setResolutionLink({ type: linkItemType!, item });
                                setSelectedActivityIds(prev => prev.includes('sa-7') ? prev : [...prev, 'sa-7']);
                                setActivitySheetStep('activities');
                              }}
                              className={`w-full text-left rounded-[12px] border p-4 transition-all active:scale-[0.99] ${
                                isSelected ? 'border-[#0095DA] bg-[rgba(0,149,218,0.05)]' : 'border-[#e4e7eb] bg-white'
                              }`}
                            >
                              {/* Top row: ID + status */}
                              <div className="flex items-center justify-between gap-2 mb-2">
                                <div className="flex items-center gap-2">
                                  {linkItemType === 'complaint'
                                    ? <AlertCircle className="w-3.5 h-3.5 text-[#eb5757] shrink-0" />
                                    : <MessageSquare className="w-3.5 h-3.5 text-[#0095DA] shrink-0" />
                                  }
                                  <span className="text-[13px] font-semibold text-[#333]">#{item.submissionId}</span>
                                </div>
                                <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${statusStyle.bg} ${statusStyle.text}`}>
                                  {item.status}
                                </span>
                              </div>

                              {/* Description */}
                              <p className="text-[13px] text-[#4f4f4f] leading-relaxed line-clamp-2 mb-2.5">{item.description}</p>

                              {/* Meta row */}
                              <div className="flex flex-wrap gap-x-4 gap-y-1">
                                <div className="flex items-center gap-1">
                                  <span className="text-[11px] text-[#bdbdbd]">By</span>
                                  <span className="text-[11px] text-[#828282] font-medium">{item.submittedBy}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <span className="text-[11px] text-[#bdbdbd]">On</span>
                                  <span className="text-[11px] text-[#828282] font-medium">{item.submittedOn}</span>
                                </div>
                                {item.orderId && (
                                  <div className="flex items-center gap-1">
                                    <Package className="w-3 h-3 text-[#bdbdbd]" />
                                    <span className="text-[11px] text-[#828282] font-medium">{item.orderId}</span>
                                  </div>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Team Activity Selection Modal */}
      <ResponsiveModal open={isTeamActivityModalOpen} onOpenChange={setIsTeamActivityModalOpen}>
        <ResponsiveModalContent className="max-h-[85vh] flex flex-col">
          <ResponsiveModalHeader className="border-b border-gray-100 pb-4">
            <ResponsiveModalTitle className="text-center text-[18px] font-medium text-[#333]">Team Activities</ResponsiveModalTitle>
            <ResponsiveModalDescription className="text-center text-[12px] text-[#828282]">
              Select non-customer activities for your schedule
            </ResponsiveModalDescription>
          </ResponsiveModalHeader>
          
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-3">
              {TEAM_ACTIVITIES.map((activity) => {
                const isSelected = selectedTeamActivityIds.includes(activity.id);
                return (
                  <div 
                    key={activity.id}
                    onClick={() => {
                      setSelectedTeamActivityIds(prev => 
                        isSelected ? prev.filter(id => id !== activity.id) : [...prev, activity.id]
                      );
                    }}
                    className={`p-4 rounded-[12px] border transition-all cursor-pointer flex items-center gap-4 ${
                      isSelected ? 'bg-[rgba(0,149,218,0.08)] border-[#0095DA]' : 'bg-[#fcfcfc] border-[#E4E7EB]'
                    }`}
                  >
                    <div className={`size-5 rounded border-2 flex items-center justify-center shrink-0 transition-all ${
                      isSelected ? 'bg-[#0095DA] border-[#0095DA]' : 'border-[#BDBDBD]'
                    }`}>
                      {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[#4f4f4f] text-[15px] font-medium leading-tight">{activity.name}</p>
                      <p className="text-[#828282] text-[12px] leading-tight mt-1">{activity.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <ResponsiveModalFooter className="p-4 bg-white border-t border-gray-100">
            <Button 
              onClick={() => setIsTeamActivityModalOpen(false)}
              className="w-full bg-[#0095DA] hover:bg-[#007bb4] text-white h-[48px] rounded-[10px] font-medium"
            >
              Done {selectedTeamActivityIds.length > 0 && `(${selectedTeamActivityIds.length})`}
            </Button>
          </ResponsiveModalFooter>
        </ResponsiveModalContent>
      </ResponsiveModal>
    </div>
  );
}
