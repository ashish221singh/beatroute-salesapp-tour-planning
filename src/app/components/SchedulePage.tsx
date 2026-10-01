import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronDown, ChevronRight, Calendar as CalendarIcon, Search, ArrowUpDown, MapPin, Check, Map, Zap, ListChecks, Store, ChevronsLeft, X, Navigation2, RefreshCw, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { buildTeamHierarchy, findMemberById, type TeamMember } from './teamHierarchyData';
import Frame24 from "../../imports/Frame24";
import FilterIcon from '../../imports/Icon-413-1223';
import BottomBar from "../../imports/BottomBar";
import { ProfileDrawer } from "./ProfileDrawer";
import { TeamSelectionDrawer } from "./TeamSelectionDrawer";
import { toast } from 'sonner';
import { format, addDays, subDays } from 'date-fns';
import { ResponsiveModal, ResponsiveModalContent, ResponsiveModalHeader, ResponsiveModalTitle, ResponsiveModalFooter, ResponsiveModalTrigger, ResponsiveModalDescription } from "./ui/responsive-modal";
import { Button } from "./ui/button";
import { StartDaySheet } from "./StartDaySheet";
import { AddScheduleFAB } from "./AddScheduleFAB";
import { CustomerProfilePage, generateCustomerProfileData, type CustomerData } from "./CustomerProfilePage";
import { PendingItemsPage } from "./PendingItemsPage";
import { HelpMePlanPage } from "./HelpMePlanPage";
import { CreateNewPlanPage } from "./CreateNewPlanPage";
import { HelpMePlanOptionsSheet } from "./HelpMePlanOptionsSheet";
import { ExistingPlansPage } from "./ExistingPlansPage";
import { PlanScheduleResultsPage } from "./PlanScheduleResultsPage";
import { Phone as PhoneIcon } from 'lucide-react';
import { PHARMA_CUSTOMERS } from './pharmaData';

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

const ALL_SCHEDULED_CUSTOMERS: ScheduledCustomer[] = PHARMA_CUSTOMERS.slice(0, 18).map(c => ({
  id: c.id,
  name: c.name,
  address: c.address,
  subtype: c.specialty ?? c.subtype,
  image: c.image,
  distance: c.distance,
  tasks: c.tasks,
  class: c.class,
  route: c.route,
}));

// Set to ALL_SCHEDULED_CUSTOMERS to show populated schedule, [] for empty state
const SCHEDULED_CUSTOMERS: ScheduledCustomer[] = ALL_SCHEDULED_CUSTOMERS;

const CustomerCard = ({ customer, onTasksClick, onCustomerClick, isQuickActionMode, isSelected, onToggleSelect, isVisited }: { 
  customer: ScheduledCustomer; 
  onTasksClick?: (customer: ScheduledCustomer) => void; 
  onCustomerClick?: (customer: ScheduledCustomer) => void;
  isQuickActionMode?: boolean;
  isSelected?: boolean;
  onToggleSelect?: (customerId: string) => void;
  isVisited?: boolean;
}) => (
  <div 
    onClick={() => {
      if (isQuickActionMode && onToggleSelect) {
        onToggleSelect(customer.id);
      } else {
        onCustomerClick?.(customer);
      }
    }}
    className="bg-white rounded-[10px] border border-[#e4e7eb] p-3 mb-2 hover:border-[#0095DA] active:scale-[0.98] transition-all cursor-pointer touch-manipulation relative"
  >
    {/* Visited Tag - Top Right Corner of Card */}
    {isVisited && (
      <div className="absolute top-0 right-0 bg-[#27AE60] text-white text-[10px] font-semibold px-2 py-1 rounded-tr-[10px] rounded-bl-[8px]">
        Visited
      </div>
    )}
    
    <div className="flex gap-3 items-start">
      {/* Checkbox - Only show in Quick Action mode */}
      {isQuickActionMode && (
        <div className="flex items-center justify-center pt-[30px]" onClick={(e) => e.stopPropagation()}>
          <div 
            onClick={() => onToggleSelect?.(customer.id)}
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
      )}
      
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
    {customer.tasks && customer.tasks.length > 0 && !isQuickActionMode && (
      <div 
        className="cursor-pointer mx-[0px] mt-[10px] mb-[0px]" 
        onClick={(e) => {
          e.stopPropagation();
          onTasksClick?.(customer);
        }}
      >
        <p className="text-[#828282] font-normal mb-0.5 text-[12px]">Scheduled Tasks</p>
        <p className="text-[#4f4f4f] font-medium text-[14px]">
          {customer.tasks[0]} {customer.tasks.length > 1 && <span className="text-[#0095DA]">+{customer.tasks.length - 1}</span>}
        </p>
      </div>
    )}
  </div>
);

export const SchedulePage = ({ onClose }: { onClose?: (targetPage?: string) => void }) => {
  const navigate = useNavigate();
  
  const handleNavigation = (page: string) => {
    if (page === 'Schedule') return;
    
    if (onClose) {
      onClose(page);
    } else {
      // Standalone routing logic
      if (page === 'Feed') navigate('/feed');
      else if (page === 'Goals') navigate('/');
      else if (page === 'Timeline') navigate('/timeline');
      else if (page === 'Reports') navigate('/reports');
    }
  };

  const [rootTeamData] = useState(() => buildTeamHierarchy());
  const [currentTeamData, setCurrentTeamData] = useState<TeamMember[]>(() => rootTeamData[0]?.teamMembers || []);
  const [selectedUserId, setSelectedUserId] = useState<string>(() => rootTeamData[0]?.id || 'sm-1');
  const [navigationHistory, setNavigationHistory] = useState<{userId: string, data: TeamMember[], userName: string, userRole: string}[]>([]);
  const [isProfileDrawerOpen, setIsProfileDrawerOpen] = useState(false);
  const [isTeamSelectionDrawerOpen, setIsTeamSelectionDrawerOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isDateDropdownOpen, setIsDateDropdownOpen] = useState(false);
  const [showCustomDatePicker, setShowCustomDatePicker] = useState(false);
  const [customerSearchQuery, setCustomerSearchQuery] = useState('');
  const [sortingEnabled, setSortingEnabled] = useState(true);
  const [groupByRouteEnabled, setGroupByRouteEnabled] = useState(false);
  const [mapViewEnabled, setMapViewEnabled] = useState(false);
  const [isCustomerFilterOpen, setIsCustomerFilterOpen] = useState(false);
  const [appliedCustomerFilters, setAppliedCustomerFilters] = useState<Record<string, string[]>>({});
  const [draftCustomerFilters, setDraftCustomerFilters] = useState<Record<string, string[]>>({});
  const [activeCategory, setActiveCategory] = useState<string>('Subtype');
  const [isQuickActionsFilterOpen, setIsQuickActionsFilterOpen] = useState(false);
  const [selectedQuickActions, setSelectedQuickActions] = useState<string[]>([]);
  const [tempQuickActions, setTempQuickActions] = useState<string[]>([]);
  const [isTasksFilterOpen, setIsTasksFilterOpen] = useState(false);
  const [selectedTasks, setSelectedTasks] = useState<string[]>([]);
  const [tempTasks, setTempTasks] = useState<string[]>([]);
  
  const [showCustomerTasksModal, setShowCustomerTasksModal] = useState(false);
  const [selectedCustomerForTasks, setSelectedCustomerForTasks] = useState<ScheduledCustomer | null>(null);
  const [selectedCustomerProfile, setSelectedCustomerProfile] = useState<ScheduledCustomer | null>(null);

  const [showHeader, setShowHeader] = useState(true);
  const lastScrollY = useRef(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isDayInProgress, setIsDayInProgress] = useState(false);
  const [isFABCollapsed, setIsFABCollapsed] = useState(false);
  
  // Group by state
  const [groupByOption, setGroupByOption] = useState<'None' | 'Route' | 'Class'>('None');
  const [isGroupByDropdownOpen, setIsGroupByDropdownOpen] = useState(false);

  // Quick Actions state
  const [isQuickActionMode, setIsQuickActionMode] = useState(false);
  const [selectedCustomerIds, setSelectedCustomerIds] = useState<string[]>([]);
  
  // Visited customers state
  const [visitedCustomers, setVisitedCustomers] = useState<string[]>([]);

  const [showPendingItems, setShowPendingItems] = useState(false);
  const [showHelpMePlan, setShowHelpMePlan] = useState(false);
  const [showCreateNewPlan, setShowCreateNewPlan] = useState(false);
  const [showHelpMePlanOptions, setShowHelpMePlanOptions] = useState(false);
  const [showExistingPlansPage, setShowExistingPlansPage] = useState(false);
  const [showAddSchedule, setShowAddSchedule] = useState(false);
  const [showMissedSheet, setShowMissedSheet] = useState(false);
  const [missedSelected, setMissedSelected] = useState<string[]>([]);

  const MISSED_CUSTOMERS = [
    { id: 'm1', name: 'Mahadev Hardware Depot', address: 'Station Road, Gadag - 582101', subtype: 'Distributor', image: 'https://images.unsplash.com/photo-1762608675399-96b4a6de8828?w=160&h=160&fit=crop', distance: '2.9 km' },
    { id: 'm2', name: 'Sona Building Products', address: 'Industrial Area, Bijapur - 586101', subtype: 'Distributor', image: 'https://images.unsplash.com/photo-1627882206813-8c1ffd86efec?w=160&h=160&fit=crop', distance: '3.5 km' },
    { id: 'm3', name: 'Deccan Building Enterprises', address: 'Material Complex, Nashik - 422001', subtype: 'Distributor', image: 'https://images.unsplash.com/photo-1763665814375-4f2d3b5db21f?w=160&h=160&fit=crop', distance: '5.2 km' },
    { id: 'm4', name: 'Vishwa Hardware Traders', address: 'Transport Nagar, Raichur - 584101', subtype: 'Distributor', image: 'https://images.unsplash.com/photo-1762608675529-c7454690ff75?w=160&h=160&fit=crop', distance: '5.0 km' },
    { id: 'm5', name: 'Nandini Building Supplies', address: 'Industrial Zone, Bellary - 583101', subtype: 'Distributor', image: 'https://images.unsplash.com/photo-1763665814043-6ee9926e4f04?w=160&h=160&fit=crop', distance: '2.1 km' },
  ];

  const toggleMissed = (id: string) =>
    setMissedSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  const [showPlansSheet, setShowPlansSheet] = useState(false);
  const [existingPlanResult, setExistingPlanResult] = useState<null | { fromDate: Date; toDate: Date; cities: string[]; routes: string[]; isCurrentPlan?: boolean; scrollToDay?: number }>(null);

  const EXISTING_PLANS = [
    { id: 'ep-1', label: 'July Tour Plan', fromDate: new Date(2026, 6, 1), toDate: new Date(2026, 6, 31), cities: ['Mumbai', 'Pune'], routes: [], days: 31, coverage: 25 },
    { id: 'ep-2', label: 'Aug Tour Plan', fromDate: new Date(2026, 7, 1), toDate: new Date(2026, 7, 15), cities: ['Nashik', 'Nagpur'], routes: [], days: 15, coverage: 18 },
  ];

  // Resequence state
  const [isResequencing, setIsResequencing] = useState(false);
  const [resequencedOrder, setResequencedOrder] = useState<string[] | null>(null);
  const [resequenceDone, setResequenceDone] = useState(false);

  // Team activities from session (cleared on hard refresh)
  const [scheduledTeamActivities, setScheduledTeamActivities] = useState<{ name: string; desc: string; time: string }[]>(() => {
    try {
      const stored = sessionStorage.getItem('scheduledTeamActivities');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Load visited customers from localStorage
  useEffect(() => {
    const loadVisitedCustomers = () => {
      const today = format(selectedDate, 'yyyy-MM-dd');
      const visitedKey = `visitedCustomers_${today}`;
      const stored = localStorage.getItem(visitedKey);
      if (stored) {
        try {
          setVisitedCustomers(JSON.parse(stored));
        } catch (e) {
          setVisitedCustomers([]);
        }
      } else {
        setVisitedCustomers([]);
      }
    };

    loadVisitedCustomers();

    // Reload when window gains focus (user returns from customer profile)
    window.addEventListener('focus', loadVisitedCustomers);
    window.addEventListener('storage', loadVisitedCustomers);
    window.addEventListener('customerVisited', loadVisitedCustomers);

    return () => {
      window.removeEventListener('focus', loadVisitedCustomers);
      window.removeEventListener('storage', loadVisitedCustomers);
      window.removeEventListener('customerVisited', loadVisitedCustomers);
    };
  }, [selectedDate]);

  const CUSTOMER_FILTERS_DATA: Record<string, string[]> = {
    'Subtype': ['Distributor', 'Retailer', 'Contractor'],
    'Class': ['Gold', 'Silver', 'Bronze', 'Platinum'],
    'Stage': ['Lead', 'Prospect', 'Customer', 'Churned'],
    'Route': ['Route 1 (Urban Core)', 'Route 2 (Commercial Belt)', 'Route 3 (Residential Zone)'],
  };

  const QUICK_ACTIONS = ['Check-in', 'Check-out', 'Order Taking', 'Payment Collection', 'Stock Check'];
  const TASKS = ['Pending Tasks', 'Completed Tasks', 'Overdue Tasks', "Today's Tasks"];

  useEffect(() => {
    const scrollContainer = contentRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      const currentScrollY = scrollContainer.scrollTop;
      
      if (currentScrollY > lastScrollY.current && currentScrollY > 50) {
        setShowHeader(false);
        setIsFABCollapsed(true);
      } else if (currentScrollY < lastScrollY.current) {
        setShowHeader(true);
        setIsFABCollapsed(false);
      }
      
      if (currentScrollY < 10) {
        setShowHeader(true);
        setIsFABCollapsed(false);
      }

      lastScrollY.current = currentScrollY;
    };

    scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isCustomerFilterOpen) {
      setDraftCustomerFilters(JSON.parse(JSON.stringify(appliedCustomerFilters)));
    }
  }, [isCustomerFilterOpen, appliedCustomerFilters]);

  const toggleDraftCustomerFilter = (category: string, value: string) => {
    setDraftCustomerFilters(prev => {
      const current = prev[category] || [];
      const updated = current.includes(value) ? current.filter(item => item !== value) : [...current, value];
      return { ...prev, [category]: updated };
    });
  };

  const resetDraftCustomerFilters = () => setDraftCustomerFilters({});

  const applyCustomerFilters = () => {
    setAppliedCustomerFilters(draftCustomerFilters);
    setIsCustomerFilterOpen(false);
    const totalCount = Object.values(draftCustomerFilters).flat().length;
    if (totalCount > 0) {
      toast.success(`Customer filter applied (${totalCount})`);
    } else {
      toast.info('Customer filter cleared');
    }
  };

  const activeCustomerFilterCount = Object.values(appliedCustomerFilters).flat().length;

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const getCurrentManager = (): TeamMember | null => {
    const foundUser = findMemberById(rootTeamData, selectedUserId);
    if (foundUser) return foundUser;
    return rootTeamData.find(u => u.isSelf) || rootTeamData[0] || null;
  };

  const selectedUser = getCurrentManager();

  const getDateDisplayText = () => {
    const today = new Date();
    const yesterday = subDays(today, 1);
    const tomorrow = addDays(today, 1);
    const selectedDateStr = format(selectedDate, 'yyyy-MM-dd');
    const todayStr = format(today, 'yyyy-MM-dd');
    const yesterdayStr = format(yesterday, 'yyyy-MM-dd');
    const tomorrowStr = format(tomorrow, 'yyyy-MM-dd');
    if (selectedDateStr === todayStr) return 'Today';
    if (selectedDateStr === yesterdayStr) return 'Yesterday';
    if (selectedDateStr === tomorrowStr) return 'Tomorrow';
    return format(selectedDate, 'MMM dd, yyyy');
  };

  const handleDateSelect = (option: 'today' | 'yesterday' | 'tomorrow' | 'custom') => {
    const today = new Date();
    switch (option) {
      case 'today': setSelectedDate(today); setIsDateDropdownOpen(false); break;
      case 'yesterday': setSelectedDate(subDays(today, 1)); setIsDateDropdownOpen(false); break;
      case 'tomorrow': setSelectedDate(addDays(today, 1)); setIsDateDropdownOpen(false); break;
      case 'custom': setShowCustomDatePicker(true); setIsDateDropdownOpen(false); break;
    }
  };

  const handleResequence = useCallback(() => {
    setIsResequencing(true);
    setResequenceDone(false);
    setTimeout(() => {
      // Separate visited and unvisited, only reorder unvisited
      const unvisited = SCHEDULED_CUSTOMERS.filter(c => !visitedCustomers.includes(c.id));
      const visited = SCHEDULED_CUSTOMERS.filter(c => visitedCustomers.includes(c.id));
      // Simulate optimized reordering by sorting unvisited by distance (ascending)
      const reordered = [...unvisited].sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
      const newOrder = [...visited.map(c => c.id), ...reordered.map(c => c.id)];
      setResequencedOrder(newOrder);
      setIsResequencing(false);
      setResequenceDone(true);
      toast.success('Route resequenced by current location & traffic');
    }, 3500);
  }, [visitedCustomers]);

  const baseCustomers = React.useMemo(() => {
    if (!resequencedOrder) return SCHEDULED_CUSTOMERS;
    return [...SCHEDULED_CUSTOMERS].sort((a, b) => {
      const ai = resequencedOrder.indexOf(a.id);
      const bi = resequencedOrder.indexOf(b.id);
      return (ai === -1 ? 9999 : ai) - (bi === -1 ? 9999 : bi);
    });
  }, [resequencedOrder]);

  const filteredCustomers = baseCustomers.filter(customer =>
    customer.name.toLowerCase().includes(customerSearchQuery.toLowerCase()) ||
    customer.address.toLowerCase().includes(customerSearchQuery.toLowerCase())
  );

  // Group customers by class or route
  const groupedCustomers = React.useMemo(() => {
    if (groupByOption === 'None') {
      return { ungrouped: filteredCustomers };
    }

    const groups: Record<string, ScheduledCustomer[]> = {};
    
    if (groupByOption === 'Class') {
      filteredCustomers.forEach(customer => {
        const classKey = customer.class || 'Unclassified';
        if (!groups[classKey]) {
          groups[classKey] = [];
        }
        groups[classKey].push(customer);
      });

      // Sort groups: Platinum, Gold, Silver, Bronze (descending order of importance)
      const sortedGroups: Record<string, ScheduledCustomer[]> = {};
      ['Platinum', 'Gold', 'Silver', 'Bronze', 'Unclassified'].forEach(key => {
        if (groups[key]) {
          sortedGroups[key] = groups[key];
        }
      });

      return sortedGroups;
    } else if (groupByOption === 'Route') {
      filteredCustomers.forEach(customer => {
        const routeKey = customer.route || 'Unassigned';
        if (!groups[routeKey]) {
          groups[routeKey] = [];
        }
        groups[routeKey].push(customer);
      });

      // Sort groups: Route 1, Route 2, Route 3 (ascending order)
      const sortedGroups: Record<string, ScheduledCustomer[]> = {};
      ['Route 1 (North)', 'Route 2 (South)', 'Route 3 (East)', 'Unassigned'].forEach(key => {
        if (groups[key]) {
          sortedGroups[key] = groups[key];
        }
      });

      return sortedGroups;
    }

    return { ungrouped: filteredCustomers };
  }, [filteredCustomers, groupByOption]);

  // Get the logged-in user (root user with isSelf: true)
  const getLoggedInUser = (): TeamMember | null => {
    const findSelfUser = (members: TeamMember[]): TeamMember | null => {
      for (const member of members) {
        if (member.isSelf) return member;
        if (member.teamMembers && member.teamMembers.length > 0) {
          const found = findSelfUser(member.teamMembers);
          if (found) return found;
        }
      }
      return null;
    };
    return findSelfUser(rootTeamData);
  };

  const loggedInUser = getLoggedInUser();

  // Reset to logged-in user's schedule
  const handleResetToMySchedule = () => {
    if (!loggedInUser || selectedUser?.isSelf) return;
    
    setNavigationHistory([]);
    setSelectedUserId(loggedInUser.id);
    if (loggedInUser.teamMembers && loggedInUser.teamMembers.length > 0) {
      setCurrentTeamData(loggedInUser.teamMembers);
    } else {
      setCurrentTeamData([]);
    }
    
    setTimeout(() => {
      if (contentRef.current) {
        contentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 100);
    
    toast.success('Viewing your schedule');
  };

  return (
    <div className="fixed inset-0 bg-[#f9f9f9] z-50 flex flex-col overflow-hidden">
      <header 
        className="fixed top-0 left-0 right-0 h-[54px] bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center px-4 z-50"
      >
        <motion.div className="w-8 h-8 cursor-pointer" onClick={() => setIsProfileDrawerOpen(true)} whileTap={{ scale: 0.95 }}>
          <Frame24 />
        </motion.div>
        <h1 className="font-medium text-[#4f4f4f] text-[18px] ml-4 font-[Roboto]">Schedule</h1>
      </header>

      <div ref={contentRef} className="flex-1 overflow-y-auto bg-[#f9f9f9] pt-[54px]">
        {/* Day In Progress - Below Header */}
        <StartDaySheet onStartDay={() => {}} userName={selectedUser?.name || 'User'} isNavigationVisible={showHeader} onDayStatusChange={(status) => setIsDayInProgress(status)} />
        
        <div className="p-4 pb-0 bg-gradient-to-b from-[rgba(245,130,32,0.1)] to-[rgba(187,187,187,0.1)]">
          <div className="flex justify-between items-center mb-3">
            <div>
              <p className="text-[#828282] text-[12px] mb-1">Viewing</p>
              <h2 className="text-[#4f4f4f] text-[16px] font-medium">
                {selectedUser?.isSelf ? 'My Schedule' : `${selectedUser?.name}'s Schedule`}
              </h2>
            </div>
            <TeamSelectionDrawer 
              isOpen={isTeamSelectionDrawerOpen}
              onOpenChange={setIsTeamSelectionDrawerOpen}
              rootUser={rootTeamData[0]}
              currentUser={selectedUser || rootTeamData[0]}
              onSelectTeam={(member) => {
                setNavigationHistory([]);
                setSelectedUserId(member.id);
                if (member.teamMembers && member.teamMembers.length > 0) {
                  setCurrentTeamData(member.teamMembers);
                } else {
                  setCurrentTeamData([]);
                }
                setTimeout(() => {
                  if (contentRef.current) {
                    contentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }, 100);
                toast.success(`Now viewing ${member.isSelf ? 'your' : member.name + "'s"} schedule`);
              }}
              trigger={
                <button className="text-[#0095da] text-[14px] font-medium hover:text-[#0095da]/80 active:scale-95 transition-all touch-manipulation">
                  Change User
                </button>
              }
            />
          </div>
          <div className="h-[1px] bg-gray-200 w-full mb-3" />
        </div>

        <div className="px-4 pt-3 pb-3">
          <div className="relative">
            <button onClick={() => setIsDateDropdownOpen(!isDateDropdownOpen)} className="flex items-center gap-2 hover:opacity-80 transition-opacity active:scale-95">
              <h2 className="text-[18px] font-semibold">
                <span className="text-[#828282]">Scheduled for </span>
                <span className="text-[#333333]">{getDateDisplayText()}</span>
              </h2>
              <ChevronDown className={`w-5 h-5 text-[#4f4f4f] transition-transform ${isDateDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isDateDropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsDateDropdownOpen(false)} />
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-lg border border-[#e4e7eb] py-2 min-w-[160px] z-50">
                  <button onClick={() => handleDateSelect('today')} className="w-full px-4 py-2.5 text-left text-[14px] text-[#4f4f4f] hover:bg-[#f9f9f9] active:bg-[#f0f0f0] transition-colors">Today</button>
                  <button onClick={() => handleDateSelect('tomorrow')} className="w-full px-4 py-2.5 text-left text-[14px] text-[#4f4f4f] hover:bg-[#f9f9f9] active:bg-[#f0f0f0] transition-colors">Tomorrow</button>
                  <button onClick={() => handleDateSelect('yesterday')} className="w-full px-4 py-2.5 text-left text-[14px] text-[#4f4f4f] hover:bg-[#f9f9f9] active:bg-[#f0f0f0] transition-colors">Yesterday</button>
                  <div className="h-[1px] bg-[#e4e7eb] my-1" />
                  <button onClick={() => handleDateSelect('custom')} className="w-full px-4 py-2.5 text-left text-[14px] text-[#4f4f4f] hover:bg-[#f9f9f9] active:bg-[#f0f0f0] transition-colors flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4" />Custom Date
                  </button>
                </motion.div>
              </>
            )}
          </div>
        </div>

        {/* Alert Bar for Pending Tasks - Only for logged-in user */}
        {selectedUser?.isSelf && (
          <div className="px-4 pb-2">
            <motion.div
              onClick={() => setShowPendingItems(true)}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ 
                opacity: 1, 
                y: 0, 
                scale: 1,
              }}
              transition={{ 
                type: "spring",
                stiffness: 300,
                damping: 20,
                delay: 0.2
              }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-[#EDD99A] border border-[#E2B93B] rounded-lg flex items-center cursor-pointer hover:bg-[#E8CE8F] active:bg-[#E2C184] transition-colors p-[12px] gap-2 shadow-md relative overflow-hidden"
            >
              {/* Pulsing glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-[#E2B93B]/20 to-transparent"
                animate={{
                  x: ['-100%', '200%'],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 1,
                  ease: "easeInOut"
                }}
              />
              
              {/* Alert icon with pulse */}
              <motion.svg 
                className="w-4 h-4 text-[#1a1a1a] flex-shrink-0 relative z-10" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatDelay: 0.5,
                }}
              >
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                <path d="M12 8v4" />
                <path d="M12 16h.01" />
              </motion.svg>
              <p className="text-[#1a1a1a] font-normal text-[12px] relative z-10">
                Other <span className="font-semibold">5</span> items required your attention. Tap to see
              </p>
            </motion.div>
          </div>
        )}

        {/* Tour Plan Card */}
        <div className="px-4 pb-2">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            onClick={() => setExistingPlanResult({
              fromDate: new Date(2026, 6, 1),
              toDate: new Date(2026, 6, 15),
              cities: ['Bangalore', 'Mumbai', 'Pune', 'Nashik'],
              routes: ['Route 1', 'Route 2', 'Route 3', 'Route 4', 'Route 5', 'Route 6', 'Route 7', 'Route 8'],
              isCurrentPlan: true,
              scrollToDay: 3,
            })}
            className="bg-white border border-[#e4e7eb] rounded-[12px] overflow-hidden active:scale-[0.99] transition-transform cursor-pointer"
          >
            <div className="px-3 py-3">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[14px] font-medium text-[#333]">Day 3 of 20 · Current Tour Plan</span>
                <ChevronRight className="w-4 h-4 text-[#4f4f4f] shrink-0" />
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <MapPin className="w-3.5 h-3.5 text-[#828282] shrink-0" />
                {['Mumbai Central', 'Andheri West', 'Bandra', 'Dadar'].map((city, i, arr) => (
                  <React.Fragment key={city}>
                    <span className="text-[13px] text-[#4f4f4f]">{city}</span>
                    {i < arr.length - 1 && <span className="w-1 h-1 rounded-full bg-[#d0d0d0] shrink-0" />}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Missed schedule banner */}
        {selectedUser?.isSelf && (
          <div className="px-4 pb-2">
            <button
              onClick={() => setShowMissedSheet(true)}
              className="w-full bg-white border border-[#e4e7eb] rounded-[10px] flex items-center gap-3 px-3 py-2.5 active:scale-[0.99] transition-all touch-manipulation"
            >
              <div className="w-7 h-7 rounded-full bg-[rgba(235,87,87,0.1)] flex items-center justify-center shrink-0">
                <PhoneIcon className="w-3.5 h-3.5 text-[#EB5757]" />
              </div>
              <div className="flex-1 text-left">
                <span className="text-[13px] font-medium text-[#4f4f4f]">Your missed schedules — </span>
                <span className="text-[13px] text-[#EB5757] font-semibold">{MISSED_CUSTOMERS.length} calls missed</span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#bdbdbd] shrink-0" />
            </button>
          </div>
        )}

        {/* Team Activities Banner — only shown when activities were scheduled this session */}
        {scheduledTeamActivities.length > 0 && (
          <div className="px-4 pt-3">
            <div className="p-4 bg-gradient-to-r from-[rgba(0,149,218,0.08)] to-[rgba(187,187,187,0.08)] border border-[#e4e7eb] rounded-[12px] shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[16px] font-medium text-[#4f4f4f]">Team activities</h3>
              </div>

              <div className="space-y-3">
                {scheduledTeamActivities.map((act, i) => (
                  <div key={i} className="flex flex-col gap-1 p-3 bg-white/60 rounded-[8px] border border-[#f0f0f0]">
                    <div className="flex justify-between items-start">
                      <span className="text-[14px] font-medium text-[#333]">{act.name}</span>
                      <div className="flex items-center gap-1.5 text-[#828282]">
                        <Clock className="w-3.5 h-3.5" />
                        <span className="text-[12px]">{act.time}</span>
                      </div>
                    </div>
                    <p className="text-[12px] text-[#828282] line-clamp-1 italic">{act.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {SCHEDULED_CUSTOMERS.length === 0 ? (
          <div className="px-4 pt-4 pb-6">
            <div className="bg-white border border-[#e4e7eb] rounded-[16px] flex flex-col items-center justify-center py-16 px-6 shadow-sm">
              <div className="w-[72px] h-[72px] rounded-full bg-[rgba(247,130,0,0.1)] flex items-center justify-center mb-5">
                <svg viewBox="0 0 24 24" className="w-8 h-8 text-[#F78200]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a10 10 0 1 1 0 20A10 10 0 0 1 12 2z" />
                  <path d="M12 6v6l3 3" />
                </svg>
              </div>
              <p className="text-[15px] font-medium text-[#4f4f4f] mb-1">Nothing scheduled yet</p>
              <p className="text-[12px] text-[#bdbdbd] text-center leading-relaxed">Tap "Help me plan" below to start building your day</p>
            </div>
          </div>
        ) : (<>
        <div className="px-4 pt-3 pb-3">
          <div className="bg-white border border-[#e4e7eb] rounded-[10px] h-[50px] flex items-center px-4">
            <Search className="w-4 h-4 text-[#bdbdbd] mr-2" />
            <input type="text" placeholder="Search customer..." value={customerSearchQuery} onChange={(e) => setCustomerSearchQuery(e.target.value)} className="w-full bg-transparent outline-none text-[14px] text-[#4f4f4f] placeholder:text-[#bdbdbd]" />
          </div>
        </div>

        <div className="px-4 pb-4">
          <div className="flex flex-wrap gap-3">
            <button onClick={() => { setSortingEnabled(!sortingEnabled); toast.success(sortingEnabled ? 'Nearby sorting disabled' : 'Nearby sorting enabled'); }} className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-all whitespace-nowrap touch-manipulation active:scale-95 ${sortingEnabled ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095da]' : 'bg-white border border-[#e4e7eb]'}`}>
              <ArrowUpDown className={`w-3.5 h-3.5 ${sortingEnabled ? 'text-[#0095da]' : 'text-[#4f4f4f]'}`} />
              <span className={`text-[12px] ${sortingEnabled ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}>Nearby</span>
            </button>

            <ResponsiveModal open={isCustomerFilterOpen} onOpenChange={(open) => { setIsCustomerFilterOpen(open); if (open) setDraftCustomerFilters(JSON.parse(JSON.stringify(appliedCustomerFilters))); }}>
              <ResponsiveModalTrigger asChild>
                <button className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-colors whitespace-nowrap touch-manipulation active:scale-95 ${activeCustomerFilterCount > 0 ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095da]' : 'bg-white border border-[#e4e7eb]'}`}>
                  <div className={`w-3.5 h-3.5 ${activeCustomerFilterCount > 0 ? '[--fill-0:#0095da]' : '[--fill-0:#666]'}`}><FilterIcon /></div>
                  <span className={`text-[12px] ${activeCustomerFilterCount > 0 ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}>Customer</span>
                  {activeCustomerFilterCount > 0 && <span className="bg-[#0095da] text-white text-[10px] px-1.5 py-0.5 rounded-full">{activeCustomerFilterCount}</span>}
                </button>
              </ResponsiveModalTrigger>
              <ResponsiveModalContent className="h-[75vh]">
                <div className="sr-only">
                  <ResponsiveModalTitle>Filter Customers</ResponsiveModalTitle>
                  <ResponsiveModalDescription>Filter your scheduled customers by subtype, class, chain, stage, or route.</ResponsiveModalDescription>
                </div>
                <div className="mx-auto w-full max-w-lg">
                  <ResponsiveModalHeader className="border-b border-gray-100 pb-4">
                    <ResponsiveModalTitle className="text-center text-[16px] font-semibold text-[#4f4f4f]">Filter Customers</ResponsiveModalTitle>
                  </ResponsiveModalHeader>
                  <div className="flex flex-1 h-full overflow-hidden">
                    <div className="w-[35%] bg-[#F7F8F9] border-r border-gray-200 overflow-y-auto">
                      {Object.keys(CUSTOMER_FILTERS_DATA).map((category) => (
                        <button key={category} onClick={() => setActiveCategory(category)} className={`w-full text-left px-4 py-4 text-[13px] font-medium transition-colors border-l-4 ${activeCategory === category ? 'bg-white text-[#0095DA] border-[#0095DA]' : 'text-[#666] hover:bg-gray-100 border-transparent'}`}>
                          <div className="flex items-center justify-between">
                            <span>{category}</span>
                            {(draftCustomerFilters[category]?.length || 0) > 0 && <span className="text-[10px] bg-[#0095DA] text-white size-5 flex items-center justify-center rounded-full ml-1">{draftCustomerFilters[category].length}</span>}
                          </div>
                        </button>
                      ))}
                    </div>
                    <div className="w-[65%] bg-white p-4 overflow-y-auto">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-[14px] font-semibold text-[#4f4f4f]">{activeCategory}</h3>
                        {draftCustomerFilters[activeCategory]?.length > 0 && <button onClick={() => setDraftCustomerFilters(prev => ({ ...prev, [activeCategory]: [] }))} className="text-[12px] text-[#0095DA] font-medium hover:underline">Clear</button>}
                      </div>
                      <div className="space-y-3">
                        {CUSTOMER_FILTERS_DATA[activeCategory].map((option) => {
                          const isSelected = draftCustomerFilters[activeCategory]?.includes(option);
                          return (
                            <div key={option} className="flex items-center justify-between py-2 cursor-pointer group active:bg-gray-100 active:scale-[0.98] transition-all touch-manipulation" onClick={() => toggleDraftCustomerFilter(activeCategory, option)}>
                              <label className="text-[14px] text-[#4f4f4f] cursor-pointer select-none flex-1">{option}</label>
                              <div className={`size-5 rounded border flex items-center justify-center transition-colors ${isSelected ? 'bg-[#0095DA] border-[#0095DA]' : 'border-gray-300 bg-white group-hover:border-[#0095DA]'}`}>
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
                      <Button variant="outline" onClick={resetDraftCustomerFilters} className="flex-1 h-[50px] text-[#828282] border-[#e4e7eb] hover:bg-gray-50 rounded-[10px] text-[16px]">Reset</Button>
                      <Button onClick={applyCustomerFilters} className="flex-1 h-[50px] bg-[#0095DA] hover:bg-[#0086c4] text-white rounded-[10px] text-[16px]">
                        Apply {Object.values(draftCustomerFilters).flat().length > 0 ? `(${Object.values(draftCustomerFilters).flat().length})` : ''}
                      </Button>
                    </div>
                  </ResponsiveModalFooter>
                </div>
              </ResponsiveModalContent>
            </ResponsiveModal>

            {/* Group by filter - with dropdown */}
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
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-lg border border-[#e4e7eb] py-2 min-w-[140px] z-50"
                  >
                    <button 
                      onClick={() => { setGroupByOption('None'); setIsGroupByDropdownOpen(false); toast.info('Grouping disabled'); }} 
                      className={`w-full px-4 py-2.5 text-left text-[14px] hover:bg-[#f9f9f9] active:bg-[#f0f0f0] transition-colors flex items-center justify-between ${groupByOption === 'None' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                    >
                      None
                      {groupByOption === 'None' && <Check className="w-4 h-4 text-[#0095da]" />}
                    </button>
                    <button 
                      onClick={() => { setGroupByOption('Route'); setIsGroupByDropdownOpen(false); toast.success('Grouped by Route'); }} 
                      className={`w-full px-4 py-2.5 text-left text-[14px] hover:bg-[#f9f9f9] active:bg-[#f0f0f0] transition-colors flex items-center justify-between ${groupByOption === 'Route' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                    >
                      Route
                      {groupByOption === 'Route' && <Check className="w-4 h-4 text-[#0095da]" />}
                    </button>
                    <button 
                      onClick={() => { setGroupByOption('Class'); setIsGroupByDropdownOpen(false); toast.success('Grouped by Class'); }} 
                      className={`w-full px-4 py-2.5 text-left text-[14px] hover:bg-[#f9f9f9] active:bg-[#f0f0f0] transition-colors flex items-center justify-between ${groupByOption === 'Class' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                    >
                      Class
                      {groupByOption === 'Class' && <Check className="w-4 h-4 text-[#0095da]" />}
                    </button>
                  </motion.div>
                </>
              )}
            </div>

            {/* Map View - disabled */}
            <button disabled className="h-[32px] rounded-[10px] px-3 flex items-center gap-2 whitespace-nowrap bg-white border border-[#e4e7eb] opacity-50 cursor-not-allowed">
              <Map className="w-3.5 h-3.5 text-[#4f4f4f]"/>
              <span className="text-[12px] text-[#4f4f4f]">Map View</span>
            </button>

            {/* Quick Actions - enabled */}
            <button 
              onClick={() => {
                if (isQuickActionMode) {
                  // Exit quick action mode
                  setIsQuickActionMode(false);
                  setSelectedCustomerIds([]);
                  toast.info('Quick Actions disabled');
                } else {
                  // Enter quick action mode
                  setIsQuickActionMode(true);
                  toast.success('Select customers for quick actions');
                }
              }} 
              className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-all whitespace-nowrap touch-manipulation active:scale-95 ${isQuickActionMode ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095da]' : 'bg-white border border-[#e4e7eb]'}`}
            >
              <Zap className={`w-3.5 h-3.5 ${isQuickActionMode ? 'text-[#0095da]' : 'text-[#4f4f4f]'}`} />
              <span className={`text-[12px] ${isQuickActionMode ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}>Quick Actions</span>
            </button>

            {/* Tasks filter - disabled */}
            <button disabled className="h-[32px] rounded-[10px] px-3 flex items-center gap-2 whitespace-nowrap bg-white border border-[#e4e7eb] opacity-50 cursor-not-allowed">
              <ListChecks className="w-3.5 h-3.5 text-[#4f4f4f]" />
              <span className="text-[12px] text-[#4f4f4f]">Tasks</span>
            </button>
          </div>
        </div>

        {/* Resequence Banner - only for own schedule */}
        {selectedUser?.isSelf && (
          <div className="px-4 pb-3">
            <div className="bg-[rgba(0,149,218,0.06)] border border-[rgba(0,149,218,0.2)] rounded-[10px] flex items-center gap-3 px-3 py-2.5">
              <div className="flex-1 min-w-0">
                <p className="text-[#4f4f4f] text-[13px] font-medium leading-tight">Resequence by Location</p>
                <p className="text-[#828282] text-[11px] leading-tight mt-0.5">Re-order remaining stops using your current location & live traffic</p>
              </div>
              <button
                onClick={handleResequence}
                disabled={isResequencing}
                className="shrink-0 h-[30px] px-3 rounded-[8px] bg-[#0095DA] text-white text-[12px] font-medium flex items-center gap-1.5 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed hover:bg-[#0086c4]"
              >
                <RefreshCw className={`w-3 h-3 ${isResequencing ? 'animate-spin' : ''}`} />
                {isResequencing ? 'Calculating…' : resequenceDone ? 'Resequenced' : 'Resequence'}
              </button>
            </div>
          </div>
        )}

        <div className="px-4 pb-[200px]">
          {/* Skeleton loading during resequence */}
          {isResequencing && (
            <div className="space-y-2 mb-2">
              {[1,2,3,4,5].map(i => (
                <div key={i} className="bg-white rounded-[10px] border border-[#e4e7eb] p-3 overflow-hidden relative">
                  <div className="flex gap-3 items-start">
                    <div className="size-20 shrink-0 bg-[#f0f0f0] rounded-[10px] animate-pulse" />
                    <div className="flex-1 h-20 flex flex-col gap-2 justify-center">
                      <div className="h-4 bg-[#f0f0f0] rounded-md animate-pulse w-3/4" />
                      <div className="h-3 bg-[#f0f0f0] rounded-md animate-pulse w-full" />
                      <div className="h-3 bg-[#f0f0f0] rounded-md animate-pulse w-1/2" />
                    </div>
                  </div>
                  {/* shimmer overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.1 }}
                  />
                </div>
              ))}
            </div>
          )}
          {!isResequencing && (groupByOption === 'Class' ? (
            Object.keys(groupedCustomers).map((classKey, groupIndex) => (
              <div key={classKey} className={groupIndex > 0 ? 'mt-8' : ''}>
                <div className="sticky top-0 z-40 bg-[#f9f9f9] pt-3 pb-4 -mx-4 px-4">
                  <div className="flex items-center gap-2">
                    <h3 className="text-[#4f4f4f] font-semibold leading-[1.4] text-[18px]">{classKey}</h3>
                    <span className="text-[#828282] font-normal text-[14px]">
                      ({groupedCustomers[classKey].length} {groupedCustomers[classKey].length === 1 ? 'customer' : 'customers'})
                    </span>
                  </div>
                </div>
                <div>
                  {groupedCustomers[classKey].map((customer) => (
                    <CustomerCard
                      key={customer.id}
                      customer={customer}
                      onTasksClick={(customer) => { setSelectedCustomerForTasks(customer); setShowCustomerTasksModal(true); }}
                      onCustomerClick={(customer) => { setSelectedCustomerProfile(customer); }}
                      isQuickActionMode={isQuickActionMode}
                      isSelected={selectedCustomerIds.includes(customer.id)}
                      onToggleSelect={(customerId) => {
                        if (selectedCustomerIds.includes(customerId)) {
                          setSelectedCustomerIds(selectedCustomerIds.filter(id => id !== customerId));
                        } else {
                          setSelectedCustomerIds([...selectedCustomerIds, customerId]);
                        }
                      }}
                      isVisited={visitedCustomers.includes(customer.id)}
                    />
                  ))}
                </div>
              </div>
            ))
          ) : groupByOption === 'Route' ? (
            Object.keys(groupedCustomers).map((routeKey, groupIndex) => (
              <div key={routeKey} className={groupIndex > 0 ? 'mt-8' : ''}>
                <div className="sticky top-0 z-40 bg-[#f9f9f9] pt-3 pb-4 -mx-4 px-4">
                  <div className="flex items-center gap-2">
                    <h3 className="text-[#4f4f4f] font-semibold leading-[1.4] text-[18px]">{routeKey}</h3>
                    <span className="text-[#828282] font-normal text-[14px]">
                      ({groupedCustomers[routeKey].length} {groupedCustomers[routeKey].length === 1 ? 'customer' : 'customers'})
                    </span>
                  </div>
                </div>
                <div>
                  {groupedCustomers[routeKey].map((customer) => (
                    <CustomerCard
                      key={customer.id}
                      customer={customer}
                      onTasksClick={(customer) => { setSelectedCustomerForTasks(customer); setShowCustomerTasksModal(true); }}
                      onCustomerClick={(customer) => { setSelectedCustomerProfile(customer); }}
                      isQuickActionMode={isQuickActionMode}
                      isSelected={selectedCustomerIds.includes(customer.id)}
                      onToggleSelect={(customerId) => {
                        if (selectedCustomerIds.includes(customerId)) {
                          setSelectedCustomerIds(selectedCustomerIds.filter(id => id !== customerId));
                        } else {
                          setSelectedCustomerIds([...selectedCustomerIds, customerId]);
                        }
                      }}
                      isVisited={visitedCustomers.includes(customer.id)}
                    />
                  ))}
                </div>
              </div>
            ))
          ) : (
            filteredCustomers.map((customer) => (
              <CustomerCard
                key={customer.id}
                customer={customer}
                onTasksClick={(customer) => { setSelectedCustomerForTasks(customer); setShowCustomerTasksModal(true); }}
                onCustomerClick={(customer) => { setSelectedCustomerProfile(customer); }}
                isQuickActionMode={isQuickActionMode}
                isSelected={selectedCustomerIds.includes(customer.id)}
                onToggleSelect={(customerId) => {
                  if (selectedCustomerIds.includes(customerId)) {
                    setSelectedCustomerIds(selectedCustomerIds.filter(id => id !== customerId));
                  } else {
                    setSelectedCustomerIds([...selectedCustomerIds, customerId]);
                  }
                }}
                isVisited={visitedCustomers.includes(customer.id)}
              />
            ))
          ))}
        </div>
        </>)} {/* end isEmpty ternary */}
      </div>

      {!isQuickActionMode && (
        <div 
          className="fixed bottom-0 left-0 right-0 z-50 transition-transform duration-200 md:left-1/2 md:-translate-x-1/2 md:max-w-7xl md:rounded-b-[20px] overflow-hidden"
          style={{ transform: showHeader ? 'translateY(0)' : 'translateY(100%)' }}
        >
          <div className="h-[72px] w-full">
            <BottomBar activePage="Schedule" onNavigate={handleNavigation} />
          </div>
        </div>
      )}

      <ProfileDrawer isOpen={isProfileDrawerOpen} onClose={() => setIsProfileDrawerOpen(false)} user={selectedUser} />

      {showCustomDatePicker && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-lg shadow-xl p-6 max-w-sm w-full">
            <h3 className="text-[18px] font-semibold text-[#4f4f4f] mb-4">Select Date</h3>
            <input type="date" value={format(selectedDate, 'yyyy-MM-dd')} onChange={(e) => { if (e.target.value) { setSelectedDate(new Date(e.target.value)); } }} className="w-full px-4 py-3 border border-[#e4e7eb] rounded-lg text-[14px] text-[#4f4f4f] focus:outline-none focus:border-[#F78200] transition-colors" />
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowCustomDatePicker(false)} className="flex-1 px-4 py-2.5 border border-[#e4e7eb] rounded-lg text-[14px] text-[#4f4f4f] hover:bg-[#f9f9f9] active:scale-95 transition-all font-medium">Cancel</button>
              <button onClick={() => { setShowCustomDatePicker(false); toast.success(`Date changed to ${format(selectedDate, 'MMM dd, yyyy')}`); }} className="flex-1 px-4 py-2.5 bg-[#F78200] rounded-lg text-[14px] text-white hover:bg-[#d66f00] active:scale-95 transition-all font-medium">Done</button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Customer Tasks Modal */}
      {showCustomerTasksModal && selectedCustomerForTasks && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4" onClick={() => setShowCustomerTasksModal(false)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-lg shadow-xl p-6 max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-[18px] font-semibold text-[#4f4f4f] mb-1">Scheduled Tasks</h3>
            <p className="text-[14px] text-[#828282] mb-4">{selectedCustomerForTasks.name}</p>
            <div className="space-y-2 mb-6">
              {selectedCustomerForTasks.tasks?.map((task, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-[#f9f9f9] rounded-lg border border-[#e4e7eb]">
                  <div className="size-5 rounded border border-[#e4e7eb] flex items-center justify-center bg-white shrink-0">
                    <ListChecks className="w-3 h-3 text-[#4f4f4f]" />
                  </div>
                  <span className="text-[14px] text-[#4f4f4f]">{task}</span>
                </div>
              ))}
            </div>
            <button onClick={() => setShowCustomerTasksModal(false)} className="w-full px-4 py-2.5 bg-[#0095DA] rounded-lg text-[14px] text-white hover:bg-[#0086c4] active:scale-95 transition-all font-medium">Close</button>
          </motion.div>
        </div>
      )}

      {/* Missed Schedule Bottom Sheet */}
      <AnimatePresence>
        {showMissedSheet && (
          <>
            <motion.div
              key="missed-backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowMissedSheet(false)}
              className="fixed inset-0 bg-black/40 z-[110]"
            />
            <motion.div
              key="missed-sheet"
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-[120] bg-white rounded-t-[20px] flex flex-col font-['Roboto',sans-serif]"
              style={{ maxHeight: '85vh' }}
            >
              {/* Handle */}
              <div className="flex justify-center pt-3 pb-1 shrink-0">
                <div className="w-10 h-1 bg-[#e4e7eb] rounded-full" />
              </div>
              {/* Header */}
              <div className="flex items-center justify-between px-5 pt-3 pb-4 border-b border-[#f5f5f5] shrink-0">
                <div>
                  <p className="text-[16px] font-semibold text-[#333]">Missed Schedules</p>
                  <p className="text-[12px] text-[#828282] mt-0.5">{MISSED_CUSTOMERS.length} calls you missed to visit</p>
                </div>
                <button onClick={() => setShowMissedSheet(false)} className="w-7 h-7 rounded-full bg-[#f5f5f5] flex items-center justify-center active:scale-95">
                  <X className="w-3.5 h-3.5 text-[#828282]" />
                </button>
              </div>

              {/* Customer list */}
              <div className="flex-1 overflow-y-auto px-4 pt-3 pb-2">
                {MISSED_CUSTOMERS.map(customer => {
                  const isSelected = missedSelected.includes(customer.id);
                  return (
                    <div
                      key={customer.id}
                      onClick={() => toggleMissed(customer.id)}
                      className="bg-white rounded-[10px] border border-[#e4e7eb] p-3 mb-2 hover:border-[#0095DA] active:scale-[0.98] transition-all cursor-pointer touch-manipulation"
                    >
                      <div className="flex gap-3 items-start">
                        <div className="flex items-center justify-center pt-[30px]" onClick={e => e.stopPropagation()}>
                          <div
                            onClick={() => toggleMissed(customer.id)}
                            className={`size-5 rounded border-2 flex items-center justify-center transition-all cursor-pointer ${isSelected ? 'bg-[#0095DA] border-[#0095DA]' : 'border-[#BDBDBD] bg-white hover:border-[#0095DA]'}`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                          </div>
                        </div>
                        <div className="size-20 shrink-0">
                          <div className="size-full bg-[rgba(228,231,235,0.4)] rounded-[10px] border border-[#e4e7eb] overflow-hidden">
                            <img src={customer.image} alt={customer.name} className="size-full object-cover" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0 h-20 flex flex-col">
                          <h3 className="text-[#4f4f4f] text-[16px] font-medium leading-[1.4] truncate">{customer.name}</h3>
                          <p className="text-[#828282] text-[12px] leading-[1.4] line-clamp-2 flex-1">{customer.address}</p>
                          <div className="flex items-center justify-between gap-2 mt-auto">
                            <div className="flex items-center gap-2">
                              <div className="size-5 bg-white rounded border border-[#e4e7eb] flex items-center justify-center">
                                <Store className="w-3 h-3 text-[#4f4f4f]" />
                              </div>
                              <span className="text-[#4f4f4f] text-[14px] leading-[1.4]">{customer.subtype}</span>
                            </div>
                            <span className="text-[#828282] text-[12px]">{customer.distance} away</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CTA */}
              <div className="px-4 py-4 border-t border-[#f0f0f0] shrink-0">
                <button
                  onClick={() => {
                    if (missedSelected.length === 0) {
                      toast.error('Select at least one customer to schedule.');
                      return;
                    }
                    toast.success(`${missedSelected.length} customer${missedSelected.length > 1 ? 's' : ''} added to schedule`);
                    setMissedSelected([]);
                    setShowMissedSheet(false);
                  }}
                  className={`w-full h-[52px] rounded-[12px] font-bold text-[15px] flex items-center justify-center gap-2 transition-all ${
                    missedSelected.length > 0
                      ? 'bg-[#f58220] text-white shadow-[0px_8px_24px_rgba(245,130,32,0.2)] active:bg-[#e0751a]'
                      : 'bg-[#f0f0f0] text-[#bdbdbd]'
                  }`}
                >
                  Schedule
                  {missedSelected.length > 0 && (
                    <span className="bg-white/25 text-white text-[12px] font-semibold px-2 py-0.5 rounded-full">
                      {missedSelected.length}
                    </span>
                  )}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Pending Items Page */}
      <AnimatePresence>
        {showPendingItems && (
          <PendingItemsPage onClose={() => setShowPendingItems(false)} />
        )}
      </AnimatePresence>

      {/* Help Me Plan Page */}
      <AnimatePresence>
        {showHelpMePlan && (
          <HelpMePlanPage onBack={() => setShowHelpMePlan(false)} />
        )}
      </AnimatePresence>

      {/* Create New Plan Page - v2 */}
      <AnimatePresence>
        {showCreateNewPlan && (
          <CreateNewPlanPage onBack={() => setShowCreateNewPlan(false)} />
        )}
      </AnimatePresence>

      {/* Customer Profile Page */}
      <AnimatePresence mode="wait">
        {selectedCustomerProfile && (
          <CustomerProfilePage 
            customer={generateCustomerProfileData(selectedCustomerProfile)} 
            onClose={() => setSelectedCustomerProfile(null)} 
            requireCheckIn={true}
          />
        )}
      </AnimatePresence>

      <AddScheduleFAB
        onClick={() => setShowHelpMePlanOptions(true)}
        isVisible={true}
        isCollapsed={isFABCollapsed}
        isBottomNavVisible={showHeader}
      />

      {/* Help Me Plan Options Sheet */}
      <HelpMePlanOptionsSheet
        isOpen={showHelpMePlanOptions}
        onClose={() => setShowHelpMePlanOptions(false)}
        onCreateNewPlan={() => {
          setShowHelpMePlanOptions(false);
          setShowCreateNewPlan(true);
        }}
        onExistingPlans={() => {
          setShowHelpMePlanOptions(false);
          setShowExistingPlansPage(true);
        }}
        onDirectSchedule={() => {
          setShowHelpMePlanOptions(false);
          navigate('/add-schedule');
        }}
      />

      {/* Help Me Plan — existing plans bottom sheet */}
      <AnimatePresence>
        {showPlansSheet && (
          <>
            <motion.div
              key="plans-backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowPlansSheet(false)}
              className="fixed inset-0 bg-black/40 z-[110]"
            />
            <motion.div
              key="plans-sheet"
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-[120] bg-white rounded-t-[20px] pb-8 font-['Roboto',sans-serif]"
            >
              {/* Handle */}
              <div className="flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 bg-[#e4e7eb] rounded-full" />
              </div>
              {/* Header */}
              <div className="flex items-center justify-between px-5 pt-3 pb-4 border-b border-[#f5f5f5]">
                <p className="text-[16px] font-semibold text-[#333]">Your Plans</p>
                <button onClick={() => setShowPlansSheet(false)} className="w-7 h-7 rounded-full bg-[#f5f5f5] flex items-center justify-center active:scale-95">
                  <X className="w-3.5 h-3.5 text-[#828282]" />
                </button>
              </div>

              {/* Existing plan cards */}
              <div className="px-4 pt-4 space-y-3">
                {EXISTING_PLANS.map(plan => (
                  <button
                    key={plan.id}
                    onClick={() => { setShowPlansSheet(false); setExistingPlanResult({ fromDate: plan.fromDate, toDate: plan.toDate, cities: plan.cities, routes: plan.routes }); }}
                    className="w-full bg-[#f5f5f5] border border-[#e4e7eb] rounded-[12px] p-4 text-left active:scale-[0.99] transition-all"
                  >
                    <p className="text-[14px] font-medium text-[#333] mb-3">
                      {format(plan.fromDate, 'dd MMM')} – {format(plan.toDate, 'dd MMM yyyy')}
                    </p>
                    <div className="flex gap-2">
                      {[
                        { value: plan.days, label: 'Days' },
                        { value: plan.cities.length, label: 'Cities' },
                        { value: plan.coverage, label: 'Coverage' },
                      ].map((s, i) => (
                        <div key={i} className="flex flex-col gap-1 flex-1 p-2 rounded-[8px] bg-[#FAFAFA]">
                          <span className="text-[15px] font-semibold text-[#4f4f4f] leading-none">{s.value}</span>
                          <span className="text-[11px] text-[#828282]">{s.label}</span>
                        </div>
                      ))}
                    </div>
                  </button>
                ))}
              </div>

              {/* Divider */}
              <div className="mx-4 mt-4 border-t border-[#f0f0f0]" />

              {/* Other options */}
              <div className="px-4 pt-3 space-y-1">
                <button
                  onClick={() => { setShowPlansSheet(false); setShowHelpMePlan(true); }}
                  className="w-full flex items-center gap-3 px-1 py-3 active:bg-[#f9f9f9] rounded-[10px] transition-colors text-left"
                >
                  <div className="w-9 h-9 rounded-full bg-[rgba(0,149,218,0.1)] flex items-center justify-center shrink-0">
                    <CalendarIcon className="w-4 h-4 text-[#0095DA]" />
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-[#333]">Create new plan</p>
                    <p className="text-[12px] text-[#828282]">Build a fresh tour plan from scratch</p>
                  </div>
                </button>
                <button
                  onClick={() => { setShowPlansSheet(false); navigate('/add-schedule'); }}
                  className="w-full flex items-center gap-3 px-1 py-3 active:bg-[#f9f9f9] rounded-[10px] transition-colors text-left"
                >
                  <div className="w-9 h-9 rounded-full bg-[rgba(130,130,130,0.1)] flex items-center justify-center shrink-0">
                    <ListChecks className="w-4 h-4 text-[#828282]" />
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-[#333]">Schedule manually</p>
                    <p className="text-[12px] text-[#828282]">Pick customers and set your own schedule</p>
                  </div>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Existing plan result page */}
      <AnimatePresence>
        {showExistingPlansPage && (
          <ExistingPlansPage
            onBack={() => setShowExistingPlansPage(false)}
            onSelectPlan={(plan) => {
              setShowExistingPlansPage(false);
              setExistingPlanResult({
                fromDate: plan.startDate,
                toDate: plan.endDate,
                cities: ['City ' + plan.cities], // Mocking data for result page
                routes: ['Route ' + plan.routes]  // Mocking data for result page
              });
            }}
          />
        )}
      </AnimatePresence>

      {/* Existing plan result page */}
      <AnimatePresence>
        {existingPlanResult && (
          <PlanScheduleResultsPage
            fromDate={existingPlanResult.fromDate}
            toDate={existingPlanResult.toDate}
            cities={existingPlanResult.cities}
            routes={existingPlanResult.routes}
            isCurrentPlan={existingPlanResult.isCurrentPlan}
            scrollToDay={existingPlanResult.scrollToDay}
            onBack={() => setExistingPlanResult(null)}
            onConfirm={() => { setExistingPlanResult(null); toast.success(existingPlanResult.isCurrentPlan ? 'Plan updated!' : 'Plan confirmed!'); }}
          />
        )}
      </AnimatePresence>

      {/* Floating Reset Button - Show when not viewing own schedule */}
      {selectedUser && !selectedUser.isSelf && loggedInUser && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          style={{
            bottom: showHeader ? '152px' : '88px',
          }}
          className="fixed right-6 z-40 transition-all"
        >
          <button
            onClick={handleResetToMySchedule}
            className="rounded-full w-12 h-12 bg-[#f5f5f5] border border-[#e0e0e0] shadow-md flex items-center justify-center text-[#828282] hover:bg-[#eeeeee] hover:text-[#666666] active:scale-95 transition-all group"
            title="View My Schedule"
          >
            <ChevronsLeft className="w-5 h-5" />
            {/* Tooltip */}
            <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-[#4f4f4f] text-white text-sm font-['Roboto',sans-serif] px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
              View My Schedule
            </div>
          </button>
        </motion.div>
      )}

      {/* Quick Actions Bottom Bar - Show when customers are selected */}
      <AnimatePresence>
        {isQuickActionMode && selectedCustomerIds.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed left-0 right-0 bottom-0 z-[45] bg-white border-t border-[#e4e7eb] shadow-[0px_-4px_20px_0px_rgba(0,0,0,0.08)] p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-[rgba(0,149,218,0.1)] flex items-center justify-center">
                  <Check className="w-5 h-5 text-[#0095DA]" />
                </div>
                <div>
                  <p className="text-[14px] font-medium text-[#4f4f4f]">
                    {selectedCustomerIds.length} {selectedCustomerIds.length === 1 ? 'Customer' : 'Customers'} Selected
                  </p>
                  <p className="text-[12px] text-[#828282]">Send an in-app reminder to place orders</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setSelectedCustomerIds([]);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors active:scale-95"
              >
                <X className="w-5 h-5 text-[#828282]" />
              </button>
            </div>
            <div className="flex gap-3 mt-3">
              <button
                onClick={() => {
                  setIsQuickActionMode(false);
                  const count = selectedCustomerIds.length;
                  setSelectedCustomerIds([]);
                  toast.success(`Order nudge sent to ${count} ${count === 1 ? 'customer' : 'customers'}!`);
                }}
                className="flex-1 h-[50px] bg-[#0095DA] hover:bg-[#0086c4] text-white rounded-[10px] text-[16px] font-medium active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-5 h-5" />
                Send Order Nudge
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};