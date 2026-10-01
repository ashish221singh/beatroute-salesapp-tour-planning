import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { Search, ChevronDown, X, Copy, Phone, ArrowUpDown, Share2, Calendar as CalendarIcon } from 'lucide-react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import FilterIcon from '../../imports/Icon-413-1223';
import { TeamSelectionDrawer } from './TeamSelectionDrawer';
import { buildTeamHierarchy, type TeamMember } from './teamHierarchyData';
import { ResponsiveModal, ResponsiveModalContent, ResponsiveModalHeader, ResponsiveModalTitle, ResponsiveModalDescription, ResponsiveModalFooter, ResponsiveModalTrigger } from './ui/responsive-modal';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import { format, differenceInDays } from 'date-fns';
import type { DateRange } from 'react-day-picker';

interface PendingOrdersPrimaryPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PendingOrdersPrimaryPage({ isOpen, onClose }: PendingOrdersPrimaryPageProps) {
  const [rootTeamData] = React.useState(() => buildTeamHierarchy());
  const [selectedUser, setSelectedUser] = React.useState<TeamMember>(() => rootTeamData[0]);
  const [isTeamSelectionDrawerOpen, setIsTeamSelectionDrawerOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<'Distributor Wise' | 'Order Wise'>('Order Wise');
  const [isSticky, setIsSticky] = React.useState(false);
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = React.useState('');

  // Filter States
  const [dateFilter, setDateFilter] = React.useState('This Month');
  const [isDateDropdownOpen, setIsDateDropdownOpen] = React.useState(false);
  const dateDropdownRef = React.useRef<HTMLDivElement>(null);
  const dateButtonRef = React.useRef<HTMLButtonElement>(null);
  const dateMenuRef = React.useRef<HTMLDivElement>(null);
  const [dropdownPosition, setDropdownPosition] = React.useState({ top: 0, left: 0 });
  
  // Custom date range states
  const [isCustomDateModalOpen, setIsCustomDateModalOpen] = React.useState(false);
  const [customDateRange, setCustomDateRange] = React.useState<DateRange | undefined>();
  const [tempDateRange, setTempDateRange] = React.useState<DateRange | undefined>();
  
  // Distributor Filter States
  const [isDistributorFilterOpen, setIsDistributorFilterOpen] = React.useState(false);
  const [selectedDistributorAttribute, setSelectedDistributorAttribute] = React.useState<string>('Name');
  const [selectedDistributorOptions, setSelectedDistributorOptions] = React.useState<string[]>([]);
  const [tempDistributorOptions, setTempDistributorOptions] = React.useState<string[]>([]);

  // Sorting State
  const [sortBy, setSortBy] = React.useState<'latest' | 'value'>('latest');
  const [isSortDropdownOpen, setIsSortDropdownOpen] = React.useState(false);
  const sortDropdownRef = React.useRef<HTMLDivElement>(null);
  const sortButtonRef = React.useRef<HTMLButtonElement>(null);
  const sortMenuRef = React.useRef<HTMLDivElement>(null);
  const [sortDropdownPosition, setSortDropdownPosition] = React.useState({ top: 0, left: 0 });

  // Distributor attribute options
  const distributorAttributeOptions: Record<string, string[]> = {
    'Name': ['Metro Distribution Co.', 'City Logistics Pvt Ltd', 'Express Supply Chain', 'Quick Movers Ltd'],
    'Region': ['North', 'South', 'East', 'West', 'Central']
  };

  // Copy to clipboard function
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast.success(`${label} copied!`);
    }).catch(() => {
      toast.error('Failed to copy');
    });
  };

  // Mock data for Order Level (Primary - no customer data)
  const orderLevelDataRaw = [
    {
      pendingOrderValue: 125000,
      totalOrderValue: 150000,
      pendingOrderVolume: 450,
      totalOrderVolume: 540,
      brOrderId: 'PORD-2234',
      externalOrderId: 'PEXT-56789',
      orderDate: '2026-01-08',
      orderedBy: 'Rajesh Kumar',
      distributorName: 'Metro Distribution Co.',
      distributorBrId: 'DIST-101',
      distributorExternalId: 'ERP-DIST-5001'
    },
    {
      pendingOrderValue: 89000,
      totalOrderValue: 95000,
      pendingOrderVolume: 320,
      totalOrderVolume: 350,
      brOrderId: 'PORD-2235',
      externalOrderId: 'PEXT-56790',
      orderDate: '2026-01-09',
      orderedBy: 'Priya Sharma',
      distributorName: 'City Logistics Pvt Ltd',
      distributorBrId: 'DIST-102',
      distributorExternalId: 'ERP-DIST-5002'
    },
    {
      pendingOrderValue: 156000,
      totalOrderValue: 175000,
      pendingOrderVolume: 580,
      totalOrderVolume: 650,
      brOrderId: 'PORD-2236',
      externalOrderId: 'PEXT-56791',
      orderDate: '2026-01-09',
      orderedBy: 'Amit Patel',
      distributorName: 'Express Supply Chain',
      distributorBrId: 'DIST-103',
      distributorExternalId: 'ERP-DIST-5003'
    },
    {
      pendingOrderValue: 98000,
      totalOrderValue: 110000,
      pendingOrderVolume: 280,
      totalOrderVolume: 315,
      brOrderId: 'PORD-2237',
      externalOrderId: 'PEXT-56792',
      orderDate: '2026-01-10',
      orderedBy: 'Sneha Reddy',
      distributorName: 'Metro Distribution Co.',
      distributorBrId: 'DIST-101',
      distributorExternalId: 'ERP-DIST-5001'
    },
    {
      pendingOrderValue: 112000,
      totalOrderValue: 125000,
      pendingOrderVolume: 380,
      totalOrderVolume: 425,
      brOrderId: 'PORD-2238',
      externalOrderId: 'PEXT-56793',
      orderDate: '2026-01-10',
      orderedBy: 'Vikram Singh',
      distributorName: 'Quick Movers Ltd',
      distributorBrId: 'DIST-104',
      distributorExternalId: 'ERP-DIST-5004'
    },
    {
      pendingOrderValue: 78000,
      totalOrderValue: 85000,
      pendingOrderVolume: 245,
      totalOrderVolume: 270,
      brOrderId: 'PORD-2239',
      externalOrderId: 'PEXT-56794',
      orderDate: '2026-01-08',
      orderedBy: 'Kiran Desai',
      distributorName: 'Metro Distribution Co.',
      distributorBrId: 'DIST-101',
      distributorExternalId: 'ERP-DIST-5001'
    },
    {
      pendingOrderValue: 145000,
      totalOrderValue: 160000,
      pendingOrderVolume: 520,
      totalOrderVolume: 575,
      brOrderId: 'PORD-2240',
      externalOrderId: 'PEXT-56795',
      orderDate: '2026-01-09',
      orderedBy: 'Ravi Mehta',
      distributorName: 'City Logistics Pvt Ltd',
      distributorBrId: 'DIST-102',
      distributorExternalId: 'ERP-DIST-5002'
    },
    {
      pendingOrderValue: 134000,
      totalOrderValue: 148000,
      pendingOrderVolume: 465,
      totalOrderVolume: 515,
      brOrderId: 'PORD-2241',
      externalOrderId: 'PEXT-56796',
      orderDate: '2026-01-11',
      orderedBy: 'Anita Joshi',
      distributorName: 'Express Supply Chain',
      distributorBrId: 'DIST-103',
      distributorExternalId: 'ERP-DIST-5003'
    },
    {
      pendingOrderValue: 91000,
      totalOrderValue: 102000,
      pendingOrderVolume: 295,
      totalOrderVolume: 330,
      brOrderId: 'PORD-2242',
      externalOrderId: 'PEXT-56797',
      orderDate: '2026-01-11',
      orderedBy: 'Deepak Verma',
      distributorName: 'Quick Movers Ltd',
      distributorBrId: 'DIST-104',
      distributorExternalId: 'ERP-DIST-5004'
    },
    {
      pendingOrderValue: 167000,
      totalOrderValue: 185000,
      pendingOrderVolume: 625,
      totalOrderVolume: 690,
      brOrderId: 'PORD-2243',
      externalOrderId: 'PEXT-56798',
      orderDate: '2026-01-12',
      orderedBy: 'Sunita Rao',
      distributorName: 'Metro Distribution Co.',
      distributorBrId: 'DIST-101',
      distributorExternalId: 'ERP-DIST-5001'
    }
  ];

  // Distributor Level Data (aggregated by distributor - no customer data)
  const distributorLevelDataRaw = [
    {
      distributorName: 'Metro Distribution Co.',
      distributorBrId: 'DIST-101',
      distributorExternalId: 'ERP-DIST-5001',
      pendingOrderValue: 568000,
      totalOrderValue: 633000,
      pendingOrderVolume: 2065,
      totalOrderVolume: 2300,
      numberOfOrders: 4
    },
    {
      distributorName: 'City Logistics Pvt Ltd',
      distributorBrId: 'DIST-102',
      distributorExternalId: 'ERP-DIST-5002',
      pendingOrderValue: 323000,
      totalOrderValue: 350000,
      pendingOrderVolume: 1185,
      totalOrderVolume: 1275,
      numberOfOrders: 2
    },
    {
      distributorName: 'Express Supply Chain',
      distributorBrId: 'DIST-103',
      distributorExternalId: 'ERP-DIST-5003',
      pendingOrderValue: 290000,
      totalOrderValue: 323000,
      pendingOrderVolume: 1045,
      totalOrderVolume: 1165,
      numberOfOrders: 2
    },
    {
      distributorName: 'Quick Movers Ltd',
      distributorBrId: 'DIST-104',
      distributorExternalId: 'ERP-DIST-5004',
      pendingOrderValue: 203000,
      totalOrderValue: 227000,
      pendingOrderVolume: 675,
      totalOrderVolume: 755,
      numberOfOrders: 2
    }
  ];

  // Sorting logic
  const sortData = <T extends { pendingOrderValue: number; orderDate?: string }>(data: T[]): T[] => {
    if (sortBy === 'latest' && data[0] && 'orderDate' in data[0]) {
      return [...data].sort((a, b) => {
        if (!a.orderDate || !b.orderDate) return 0;
        return new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime();
      });
    } else {
      return [...data].sort((a, b) => b.pendingOrderValue - a.pendingOrderValue);
    }
  };

  const orderLevelData = sortData(orderLevelDataRaw);
  const distributorLevelData = sortData(distributorLevelDataRaw);

  // Filter data based on search query
  const getFilteredData = () => {
    if (activeTab === 'Order Wise') {
      if (!searchQuery) return orderLevelData;
      return orderLevelData.filter(order => 
        order.brOrderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.externalOrderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.orderedBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.distributorName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    } else if (activeTab === 'Distributor Wise') {
      if (!searchQuery) return distributorLevelData;
      return distributorLevelData.filter(dist => 
        dist.distributorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dist.distributorBrId.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return [];
  };

  const filteredData = getFilteredData();

  // Scroll handler for sticky header
  React.useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      setIsSticky(container.scrollTop > 48);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle click outside for date dropdown
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dateMenuRef.current &&
        !dateMenuRef.current.contains(event.target as Node) &&
        dateButtonRef.current &&
        !dateButtonRef.current.contains(event.target as Node)
      ) {
        setIsDateDropdownOpen(false);
      }
    };

    if (isDateDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDateDropdownOpen]);

  // Handle click outside for sort dropdown
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        sortMenuRef.current &&
        !sortMenuRef.current.contains(event.target as Node) &&
        sortButtonRef.current &&
        !sortButtonRef.current.contains(event.target as Node)
      ) {
        setIsSortDropdownOpen(false);
      }
    };

    if (isSortDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSortDropdownOpen]);

  // Date dropdown positioning
  const handleDateDropdownToggle = () => {
    if (!isDateDropdownOpen && dateButtonRef.current) {
      const rect = dateButtonRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + window.scrollY + 4,
        left: rect.left + window.scrollX
      });
    }
    setIsDateDropdownOpen(!isDateDropdownOpen);
  };

  // Sort dropdown positioning
  const handleSortDropdownToggle = () => {
    if (!isSortDropdownOpen && sortButtonRef.current) {
      const rect = sortButtonRef.current.getBoundingClientRect();
      setSortDropdownPosition({
        top: rect.bottom + window.scrollY + 4,
        left: rect.left + window.scrollX
      });
    }
    setIsSortDropdownOpen(!isSortDropdownOpen);
  };

  // Custom date range handlers
  const handleCustomDateSelect = () => {
    if (tempDateRange?.from && tempDateRange?.to) {
      setCustomDateRange(tempDateRange);
      setDateFilter('Custom');
      setIsCustomDateModalOpen(false);
      setIsDateDropdownOpen(false);
    }
  };

  const handleCustomDateCancel = () => {
    setTempDateRange(customDateRange);
    setIsCustomDateModalOpen(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="pending-orders-primary-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 z-[102]"
            onClick={onClose}
            style={{ touchAction: 'none' }}
          />
          
          {/* Full Screen Page */}
          <motion.div
            key="pending-orders-primary-content"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed left-0 top-0 bottom-0 w-full sm:max-w-[400px] bg-white z-[103] overflow-hidden flex flex-col"
            style={{ minHeight: '100dvh' }}
          >
            {/* Header */}
            <div className="h-[54px] shrink-0 bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center px-4 z-50 relative">
              <div className="flex gap-[12px] items-center">
                <button 
                  onClick={onClose} 
                  className="flex items-center justify-center shrink-0 p-0 hover:opacity-70 active:opacity-50 transition-opacity touch-manipulation"
                >
                  <div className="w-[32px] h-[32px] rotate-180">
                    <NavigateNextFill1Wght400Grad0Opsz482 onClick={onClose} />
                  </div>
                </button>
                <h1 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px] leading-[1.4] shrink-0 text-nowrap">
                  Pending Orders (Primary)
                </h1>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto bg-[#f9f9f9]" ref={scrollContainerRef}>
              {/* Team Selection Section with Gradient Background */}
              <div className="relative z-20">
                <div className="absolute top-0 left-0 right-0 h-[128px] bg-gradient-to-b from-[rgba(245,130,32,0.1)] to-[rgba(187,187,187,0.1)] -z-10" />
                <div className="p-4 pb-0 relative">
                  <div className="flex justify-between items-center mb-3 relative z-10">
                    <div>
                      <p className="text-[#828282] text-[12px] mb-1">Viewing Team of</p>
                      <h2 className="text-[#4f4f4f] text-[16px] font-medium">
                        {selectedUser?.name || 'Team'}
                      </h2>
                    </div>
                    {/* Change Team Button - Opens Drawer */}
                    <div className="bg-transparent">
                      <TeamSelectionDrawer 
                        isOpen={isTeamSelectionDrawerOpen}
                        onOpenChange={setIsTeamSelectionDrawerOpen}
                        rootUser={rootTeamData[0]}
                        currentUser={selectedUser || rootTeamData[0]}
                        onSelectTeam={(member) => {
                          setSelectedUser(member);
                          setIsTeamSelectionDrawerOpen(false);
                          setTimeout(() => {
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }, 100);
                          toast.success(`Now viewing ${member.name}'s team`);
                        }}
                        trigger={
                          <button className="text-[#0095da] text-[14px] font-medium hover:text-[#0095da]/80 active:scale-95 transition-all touch-manipulation">
                            Change Team
                          </button>
                        }
                      />
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-[1px] bg-gray-200 w-full mb-3 relative z-10" />
                </div>
              </div>

              {/* Sticky Tab Section */}
              <div className={`sticky top-0 z-40 -mt-3 pt-4 flex overflow-x-auto no-scrollbar gap-6 border-b relative px-4 transition-all duration-500 ease-in-out ${
                isSticky 
                  ? 'bg-[#fff0e6]/95 backdrop-blur-md shadow-sm border-[#ffdbcc]' 
                  : 'bg-transparent backdrop-blur-sm border-gray-200'
              }`}>
                <button 
                  onClick={() => setActiveTab('Order Wise')}
                  className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                    activeTab === 'Order Wise' 
                      ? 'text-[#333] font-medium' 
                      : 'text-[#4f4f4f] font-normal'
                  }`}
                >
                  Order Wise
                  {activeTab === 'Order Wise' && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#333]" />
                  )}
                </button>
                <button 
                  onClick={() => setActiveTab('Distributor Wise')}
                  className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                    activeTab === 'Distributor Wise' 
                      ? 'text-[#333] font-medium' 
                      : 'text-[#4f4f4f] font-normal'
                  }`}
                >
                  Distributor Wise
                  {activeTab === 'Distributor Wise' && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#333]" />
                  )}
                </button>
              </div>

              {/* Search Bar */}
              <div className="px-4 pt-3 pb-0 bg-[#f9f9f9]">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      activeTab === 'Distributor Wise'
                        ? 'Search by Distributor Name, ID, or Region...'
                        : 'Search by order id, distributor'
                    }
                    className="w-full h-[50px] pl-9 pr-3 bg-white border border-[#e0e0e0] rounded-[10px] text-[14px] text-[#333] placeholder:text-[#999] focus:outline-none focus:border-[#0095DA] transition-colors font-['Roboto',sans-serif]"
                  />
                </div>
              </div>

              {/* Filter Chips */}
              <div className="px-4 pt-3 pb-0 bg-[#f9f9f9]">
                <div className="flex flex-wrap gap-3">
                  {/* Date Filter - Dropdown */}
                  <div className="relative shrink-0" ref={dateDropdownRef}>
                    <button
                      ref={dateButtonRef}
                      onClick={handleDateDropdownToggle}
                      className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-all hover:bg-[rgba(0,149,218,0.2)] active:bg-[rgba(0,149,218,0.25)] active:scale-95 whitespace-nowrap touch-manipulation"
                    >
                      <CalendarIcon className="w-3.5 h-3.5 text-[#333]" />
                      <span className="text-[#4f4f4f] text-[12px] font-medium">
                        {dateFilter === 'Custom' && customDateRange?.from && customDateRange?.to
                          ? `${format(customDateRange.from, 'dd MMM')} - ${format(customDateRange.to, 'dd MMM')}`
                          : dateFilter}
                      </span>
                    </button>
                  </div>

                  {/* Sort Filter - Dropdown (Only for Order Wise) */}
                  {activeTab === 'Order Wise' && (
                    <div className="relative shrink-0" ref={sortDropdownRef}>
                      <button
                        ref={sortButtonRef}
                        onClick={handleSortDropdownToggle}
                        className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-all hover:bg-[rgba(0,149,218,0.2)] active:bg-[rgba(0,149,218,0.25)] active:scale-95 whitespace-nowrap touch-manipulation"
                      >
                        <ArrowUpDown className="w-3.5 h-3.5 text-[#333]" />
                        <span className="text-[#4f4f4f] text-[12px] font-medium">
                          {sortBy === 'latest' ? 'Latest Order' : 'High Order Value'}
                        </span>
                      </button>
                    </div>
                  )}

                  {/* Distributor Filter - Bottom Sheet */}
                  <ResponsiveModal open={isDistributorFilterOpen} onOpenChange={(open) => {
                    setIsDistributorFilterOpen(open);
                    if (open) {
                      setTempDistributorOptions(selectedDistributorOptions);
                    }
                  }}>
                    <ResponsiveModalTrigger asChild>
                      <button className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-colors whitespace-nowrap touch-manipulation active:scale-95 ${
                        selectedDistributorOptions.length > 0
                          ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095da]'
                          : 'bg-white border border-[#e4e7eb] hover:bg-gray-50'
                      }`}>
                        <div className={`w-3.5 h-3.5 ${selectedDistributorOptions.length > 0 ? '[--fill-0:#0095da]' : '[--fill-0:#666]'}`}>
                          <FilterIcon />
                        </div>
                        <span className={`text-[12px] font-medium ${
                          selectedDistributorOptions.length > 0 ? 'text-[#0095da]' : 'text-[#4f4f4f]'
                        }`}>Distributor</span>
                        {selectedDistributorOptions.length > 0 && (
                          <span className="bg-[#0095da] text-white text-[10px] px-1.5 py-0.5 rounded-full">
                            {selectedDistributorOptions.length}
                          </span>
                        )}
                      </button>
                    </ResponsiveModalTrigger>
                    <ResponsiveModalContent>
                      <div className="mx-auto w-full max-w-lg">
                        <ResponsiveModalHeader>
                          <ResponsiveModalTitle>Filter Distributor</ResponsiveModalTitle>
                          <ResponsiveModalDescription>Select distributor attributes and options to filter.</ResponsiveModalDescription>
                        </ResponsiveModalHeader>
                        <div className="flex flex-col h-[400px]">
                          <div className="flex flex-1 overflow-hidden">
                            {/* Left Side - Attributes */}
                            <div className="w-1/3 border-r border-gray-200 overflow-y-auto">
                              {Object.keys(distributorAttributeOptions).map((attr) => (
                                <button
                                  key={attr}
                                  onClick={() => setSelectedDistributorAttribute(attr)}
                                  className={`w-full text-left px-4 py-3 text-[13px] font-medium transition-colors ${
                                    selectedDistributorAttribute === attr
                                      ? 'bg-[#f0f9ff] text-[#0095da] border-l-2 border-[#0095da]'
                                      : 'text-[#4f4f4f] hover:bg-gray-50'
                                  }`}
                                >
                                  {attr}
                                </button>
                              ))}
                            </div>
                            {/* Right Side - Options */}
                            <div className="flex-1 p-4 overflow-y-auto">
                              <div className="space-y-2">
                                {distributorAttributeOptions[selectedDistributorAttribute]?.map((option) => {
                                  const isSelected = tempDistributorOptions.includes(option);
                                  return (
                                    <div
                                      key={option}
                                      onClick={() => {
                                        setTempDistributorOptions(prev =>
                                          prev.includes(option)
                                            ? prev.filter(o => o !== option)
                                            : [...prev, option]
                                        );
                                      }}
                                      className={`flex items-center justify-between px-4 py-3 rounded-xl border cursor-pointer transition-all ${
                                        isSelected
                                          ? 'border-[#0095da] bg-[#0095da]/5'
                                          : 'border-gray-100 bg-white hover:bg-gray-50'
                                      }`}
                                    >
                                      <span className={`text-sm font-medium ${
                                        isSelected ? 'text-[#0095da]' : 'text-[#4f4f4f]'
                                      }`}>
                                        {option}
                                      </span>
                                      {isSelected && (
                                        <div className="w-5 h-5 bg-[#0095da] rounded-full flex items-center justify-center">
                                          <svg className="w-3 h-3 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                                            <path d="M5 13l4 4L19 7" />
                                          </svg>
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        </div>
                        <ResponsiveModalFooter>
                          <Button
                            onClick={() => {
                              setSelectedDistributorOptions(tempDistributorOptions);
                              setIsDistributorFilterOpen(false);
                              if (tempDistributorOptions.length > 0) {
                                toast.success('Distributor filter applied!');
                              }
                            }}
                            className="w-full bg-[#0095DA] hover:bg-[#0086C9]"
                          >
                            Apply
                          </Button>
                          <Button
                            onClick={() => {
                              setTempDistributorOptions([]);
                              setSelectedDistributorOptions([]);
                              setIsDistributorFilterOpen(false);
                              toast.info('Distributor filter reset');
                            }}
                            variant="ghost"
                            className="w-full text-[#828282] hover:text-[#4f4f4f] mb-2"
                          >
                            Reset
                          </Button>
                        </ResponsiveModalFooter>
                      </div>
                    </ResponsiveModalContent>
                  </ResponsiveModal>
                </div>
              </div>

              {/* Table Content Area */}
              <div className="px-4 py-4">
                {activeTab === 'Order Wise' && (
                  <div className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
                    <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                            <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[90px] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">Order Date</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Pending Order Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Total Order Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Pending Order Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Total Order Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">BR Order ID</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">External Order ID</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[160px]">Distributor Name</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Distributor BR ID</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">Distributor External ID</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">Ordered By</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredData.map((order: any, index: number) => (
                            <tr key={order.brOrderId} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                              <td className="sticky left-0 z-10 px-3 py-4 text-[14px] text-[#666] whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafbfc' }}>{new Date(order.orderDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">₹{(order.pendingOrderValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#666] whitespace-nowrap">₹{(order.totalOrderValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f5f3ff]">{order.pendingOrderVolume}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#666] whitespace-nowrap">{order.totalOrderVolume}</td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[14px] font-medium text-[#333]">{order.brOrderId}</span>
                                  <button onClick={() => copyToClipboard(order.brOrderId, 'BR Order ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                    <Copy className="w-3 h-3 text-[#666]" />
                                  </button>
                                </div>
                              </td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[14px] text-[#666]">{order.externalOrderId}</span>
                                  <button onClick={() => copyToClipboard(order.externalOrderId, 'External Order ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                    <Copy className="w-3 h-3 text-[#666]" />
                                  </button>
                                </div>
                              </td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-2">
                                  <span className="text-[14px] text-[#666]">{order.distributorName}</span>
                                  <button onClick={() => toast.success('Calling distributor...')} className="p-1 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                    <Phone className="w-3.5 h-3.5 text-[#666] fill-[#666]" />
                                  </button>
                                </div>
                              </td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[14px] text-[#666]">{order.distributorBrId}</span>
                                  <button onClick={() => copyToClipboard(order.distributorBrId, 'Distributor BR ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                    <Copy className="w-3 h-3 text-[#666]" />
                                  </button>
                                </div>
                              </td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[14px] text-[#666]">{order.distributorExternalId}</span>
                                  <button onClick={() => copyToClipboard(order.distributorExternalId, 'Distributor External ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                    <Copy className="w-3 h-3 text-[#666]" />
                                  </button>
                                </div>
                              </td>
                              <td className="px-3 py-4 text-[14px] text-[#666] whitespace-nowrap">{order.orderedBy}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeTab === 'Distributor Wise' && (
                  <div className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
                    <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                            <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[160px] border-r border-[#e4e7eb]">Distributor Name</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Pending Order Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Total Order Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Pending Order Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Total Order Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Number of Orders</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Distributor BR ID</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">Distributor External ID</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredData.map((distributor: any, index: number) => (
                            <tr key={distributor.distributorBrId} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                              <td className={`sticky left-0 z-10 px-3 py-4 whitespace-nowrap border-r border-[#e4e7eb] ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                <div className="flex items-center gap-2">
                                  <span className="text-[14px] font-medium text-[#333]">{distributor.distributorName}</span>
                                  <button onClick={() => toast.success('Calling distributor...')} className="p-1 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                    <Phone className="w-3.5 h-3.5 text-[#666] fill-[#666]" />
                                  </button>
                                </div>
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">₹{(distributor.pendingOrderValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#666] whitespace-nowrap">₹{(distributor.totalOrderValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f5f3ff]">{distributor.pendingOrderVolume.toLocaleString()}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#666] whitespace-nowrap">{distributor.totalOrderVolume.toLocaleString()}</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#e6f4ff]">{distributor.numberOfOrders}</td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[14px] text-[#666]">{distributor.distributorBrId}</span>
                                  <button onClick={() => copyToClipboard(distributor.distributorBrId, 'Distributor BR ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                    <Copy className="w-3 h-3 text-[#666]" />
                                  </button>
                                </div>
                              </td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[14px] text-[#666]">{distributor.distributorExternalId}</span>
                                  <button onClick={() => copyToClipboard(distributor.distributorExternalId, 'Distributor External ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                    <Copy className="w-3 h-3 text-[#666]" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Date Dropdown Menu - Fixed Position */}
            {isDateDropdownOpen && (
              <div
                ref={dateMenuRef}
                className="fixed bg-white rounded-xl shadow-xl border border-[#e4e7eb] py-2 w-56 z-[200]"
                style={{
                  top: `${dropdownPosition.top}px`,
                  left: `${dropdownPosition.left}px`
                }}
              >
                {['Today', 'Yesterday', 'This Week', 'This Month', 'Last Month'].map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setDateFilter(option);
                      setIsDateDropdownOpen(false);
                      setCustomDateRange(undefined);
                    }}
                    className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                      dateFilter === option ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
                <div className="border-t border-[#e4e7eb] my-2"></div>
                <button
                  onClick={() => {
                    setIsCustomDateModalOpen(true);
                    setTempDateRange(customDateRange);
                    setIsDateDropdownOpen(false);
                  }}
                  className="w-full px-4 py-2.5 text-left text-[14px] text-[#4f4f4f] hover:bg-[#f9f9f9] transition-colors"
                >
                  Custom Range
                </button>
              </div>
            )}

            {/* Sort Dropdown Menu - Fixed Position */}
            {isSortDropdownOpen && (
              <div
                ref={sortMenuRef}
                className="fixed bg-white rounded-xl shadow-xl border border-[#e4e7eb] py-2 w-56 z-[200]"
                style={{
                  top: `${sortDropdownPosition.top}px`,
                  left: `${sortDropdownPosition.left}px`
                }}
              >
                <button
                  onClick={() => {
                    setSortBy('latest');
                    setIsSortDropdownOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                    sortBy === 'latest' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                  }`}
                >
                  Latest Order
                </button>
                <button
                  onClick={() => {
                    setSortBy('value');
                    setIsSortDropdownOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                    sortBy === 'value' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                  }`}
                >
                  High Order Value
                </button>
              </div>
            )}
          </motion.div>

          {/* Custom Date Range Modal */}
          <ResponsiveModal open={isCustomDateModalOpen} onOpenChange={setIsCustomDateModalOpen}>
            <ResponsiveModalContent>
              <ResponsiveModalHeader>
                <ResponsiveModalTitle>Select Date Range</ResponsiveModalTitle>
              </ResponsiveModalHeader>
              <div className="p-4">
                <Calendar
                  mode="range"
                  selected={tempDateRange}
                  onSelect={setTempDateRange}
                  numberOfMonths={1}
                  className="mx-auto"
                />
              </div>
              <ResponsiveModalFooter>
                <Button variant="outline" onClick={handleCustomDateCancel}>
                  Cancel
                </Button>
                <Button
                  onClick={handleCustomDateSelect}
                  disabled={!tempDateRange?.from || !tempDateRange?.to}
                  className="bg-[#0095da] hover:bg-[#0085c7]"
                >
                  Apply
                </Button>
              </ResponsiveModalFooter>
            </ResponsiveModalContent>
          </ResponsiveModal>
        </>
      )}
    </AnimatePresence>
  );
}
