import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { Copy, Search, ChevronDown, X, Phone, Calendar as CalendarIcon, ArrowUpRight } from 'lucide-react';
import { format, differenceInDays } from 'date-fns';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import FilterIcon from '../../imports/Icon-413-1223';
import { TeamSelectionDrawer } from './TeamSelectionDrawer';
import { buildTeamHierarchy, type TeamMember } from './teamHierarchyData';
import { ResponsiveModal, ResponsiveModalContent, ResponsiveModalHeader, ResponsiveModalTitle, ResponsiveModalDescription, ResponsiveModalFooter, ResponsiveModalTrigger } from './ui/responsive-modal';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import type { DateRange } from 'react-day-picker';

interface OutletCoverageSummaryPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OutletCoverageSummaryPage({ isOpen, onClose }: OutletCoverageSummaryPageProps) {
  const [rootTeamData] = React.useState(() => buildTeamHierarchy());
  const [selectedUser, setSelectedUser] = React.useState<TeamMember>(() => rootTeamData[0]);
  const [isTeamSelectionDrawerOpen, setIsTeamSelectionDrawerOpen] = React.useState(false);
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

  // Customer Filter States
  const [isCustomerFilterOpen, setIsCustomerFilterOpen] = React.useState(false);
  const [selectedCustomerAttribute, setSelectedCustomerAttribute] = React.useState<string>('Type');
  const [selectedCustomerOptions, setSelectedCustomerOptions] = React.useState<string[]>([]);
  const [tempCustomerOptions, setTempCustomerOptions] = React.useState<string[]>([]);

  // Customer attribute options
  const customerAttributeOptions: Record<string, string[]> = {
    'Type': ['Retailer', 'Wholesaler', 'Distributor', 'Direct'],
    'Subtype': ['Modern Trade', 'General Trade', 'E-commerce', 'Institution'],
    'Class': ['Premium', 'Standard', 'Value', 'Economy'],
  };

  // Copy to clipboard function
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast.success(`${label} copied!`);
    }).catch(() => {
      toast.error('Failed to copy');
    });
  };

  // Mock data for Team Wise view
  const teamWiseData = [
    { userName: 'Rajesh Kumar', totalCustomers: 450, untouched: 65, zeroOrder: 48, unbilled: 35, newCustomers: 28, newWithoutFirst: 22, unassigned: 18, unapproved: 12, userBrId: 'BR-RK-2024', userExternalId: 'EXT-RK-5678' },
    { userName: 'Priya Sharma', totalCustomers: 420, untouched: 58, zeroOrder: 42, unbilled: 32, newCustomers: 25, newWithoutFirst: 20, unassigned: 15, unapproved: 10, userBrId: 'BR-PS-2024', userExternalId: 'EXT-PS-5679' },
    { userName: 'Amit Patel', totalCustomers: 380, untouched: 52, zeroOrder: 38, unbilled: 28, newCustomers: 22, newWithoutFirst: 18, unassigned: 12, unapproved: 8, userBrId: 'BR-AP-2024', userExternalId: 'EXT-AP-5680' },
    { userName: 'Neha Gupta', totalCustomers: 510, untouched: 72, zeroOrder: 55, unbilled: 40, newCustomers: 32, newWithoutFirst: 25, unassigned: 20, unapproved: 15, userBrId: 'BR-NG-2024', userExternalId: 'EXT-NG-5681' },
    { userName: 'Vikram Singh', totalCustomers: 395, untouched: 55, zeroOrder: 40, unbilled: 30, newCustomers: 24, newWithoutFirst: 19, unassigned: 14, unapproved: 9, userBrId: 'BR-VS-2024', userExternalId: 'EXT-VS-5682' },
    { userName: 'Anjali Verma', totalCustomers: 465, untouched: 68, zeroOrder: 50, unbilled: 37, newCustomers: 30, newWithoutFirst: 23, unassigned: 17, unapproved: 11, userBrId: 'BR-AV-2024', userExternalId: 'EXT-AV-5683' },
    { userName: 'Suresh Reddy', totalCustomers: 340, untouched: 48, zeroOrder: 35, unbilled: 25, newCustomers: 20, newWithoutFirst: 16, unassigned: 11, unapproved: 7, userBrId: 'BR-SR-2024', userExternalId: 'EXT-SR-5684' },
    { userName: 'Kavita Joshi', totalCustomers: 480, untouched: 70, zeroOrder: 52, unbilled: 38, newCustomers: 31, newWithoutFirst: 24, unassigned: 19, unapproved: 13, userBrId: 'BR-KJ-2024', userExternalId: 'EXT-KJ-5685' },
    { userName: 'Manoj Yadav', totalCustomers: 405, untouched: 60, zeroOrder: 44, unbilled: 33, newCustomers: 26, newWithoutFirst: 21, unassigned: 16, unapproved: 10, userBrId: 'BR-MY-2024', userExternalId: 'EXT-MY-5686' },
    { userName: 'Pooja Mehta', totalCustomers: 435, untouched: 62, zeroOrder: 46, unbilled: 34, newCustomers: 27, newWithoutFirst: 22, unassigned: 17, unapproved: 11, userBrId: 'BR-PM-2024', userExternalId: 'EXT-PM-5687' },
  ];

  // Calculate dropdown position
  const calculateDropdownPosition = (buttonRef: React.RefObject<HTMLElement>) => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + 4,
        left: rect.left
      });
    }
  };

  const handleDateDropdownToggle = () => {
    calculateDropdownPosition(dateButtonRef);
    setIsDateDropdownOpen(!isDateDropdownOpen);
  };

  const handleCustomDateSelect = () => {
    if (tempDateRange?.from && tempDateRange?.to) {
      setCustomDateRange(tempDateRange);
      setDateFilter('Custom');
      setIsCustomDateModalOpen(false);
    }
  };

  const handleCustomDateCancel = () => {
    setTempDateRange(undefined);
    setIsCustomDateModalOpen(false);
  };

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

  const getFilteredData = () => {
    if (!searchQuery) return teamWiseData;
    return teamWiseData.filter(user => 
      user.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.userBrId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.userExternalId.toLowerCase().includes(searchQuery.toLowerCase())
    );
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

  if (!isOpen) return null;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="network-coverage-summary-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/50 z-[102] touch-none"
              style={{ touchAction: 'none' }}
            />
            
            {/* Full Screen Page */}
            <motion.div
              key="network-coverage-summary-content"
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
                    Network Coverage Summary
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
                  <div className="pb-3 text-[14px] whitespace-nowrap text-[#333] font-medium relative">
                    Team Wise
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#333]" />
                  </div>
                </div>

                {/* Search Bar */}
                <div className="px-4 pt-3 pb-0 bg-[#f9f9f9]">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by User Name, BR ID, or External ID..."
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

                    {/* Customer Filter */}
                    <ResponsiveModal open={isCustomerFilterOpen} onOpenChange={(open) => {
                      setIsCustomerFilterOpen(open);
                      if (open) {
                        setTempCustomerOptions(selectedCustomerOptions);
                      }
                    }}>
                      <ResponsiveModalTrigger asChild>
                        <button className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-colors whitespace-nowrap touch-manipulation active:scale-95 ${
                          selectedCustomerOptions.length > 0
                            ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095da]'
                            : 'bg-white border border-[#e4e7eb] hover:bg-gray-50'
                        }`}>
                          <div className={`w-3.5 h-3.5 ${selectedCustomerOptions.length > 0 ? '[--fill-0:#0095da]' : '[--fill-0:#666]'}`}>
                            <FilterIcon />
                          </div>
                          <span className={`text-[12px] font-medium ${
                            selectedCustomerOptions.length > 0 ? 'text-[#0095da]' : 'text-[#4f4f4f]'
                          }`}>Customer</span>
                          {selectedCustomerOptions.length > 0 && (
                            <span className="bg-[#0095da] text-white text-[10px] px-1.5 py-0.5 rounded-full">
                              {selectedCustomerOptions.length}
                            </span>
                          )}
                        </button>
                      </ResponsiveModalTrigger>
                      <ResponsiveModalContent>
                        <div className="mx-auto w-full max-w-lg">
                          <ResponsiveModalHeader>
                            <ResponsiveModalTitle>Filter Customer</ResponsiveModalTitle>
                            <ResponsiveModalDescription>Select customer attributes and options to filter.</ResponsiveModalDescription>
                          </ResponsiveModalHeader>
                          <div className="flex flex-col h-[400px]">
                            <div className="flex flex-1 overflow-hidden">
                              {/* Left Side - Attributes */}
                              <div className="w-1/3 border-r border-gray-200 overflow-y-auto">
                                {Object.keys(customerAttributeOptions).map((attr) => (
                                  <button
                                    key={attr}
                                    onClick={() => setSelectedCustomerAttribute(attr)}
                                    className={`w-full text-left px-4 py-3 text-[13px] font-medium transition-colors ${
                                      selectedCustomerAttribute === attr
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
                                  {customerAttributeOptions[selectedCustomerAttribute]?.map((option) => {
                                    const isSelected = tempCustomerOptions.includes(option);
                                    return (
                                      <div
                                        key={option}
                                        onClick={() => {
                                          setTempCustomerOptions(prev =>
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
                                setSelectedCustomerOptions(tempCustomerOptions);
                                setIsCustomerFilterOpen(false);
                                if (tempCustomerOptions.length > 0) {
                                  toast.success('Customer filter applied!');
                                }
                              }}
                              className="w-full bg-[#0095DA] hover:bg-[#0086C9]"
                            >
                              Apply
                            </Button>
                            <Button
                              onClick={() => {
                                setTempCustomerOptions([]);
                                setSelectedCustomerOptions([]);
                                setIsCustomerFilterOpen(false);
                                toast.info('Filter reset');
                              }}
                              variant="outline"
                              className="w-full"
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
                  <div className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
                    <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                            <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[160px] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">
                              User Name
                            </th>
                            <th className="text-right px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">
                              Total Customers
                            </th>
                            <th className="text-right px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[160px]">
                              Untouched Customers
                            </th>
                            <th className="text-right px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[180px]">
                              Zero Order Customers
                            </th>
                            <th className="text-right px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[160px]">
                              Unbilled Customers
                            </th>
                            <th className="text-right px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">
                              New Customers
                            </th>
                            <th className="text-right px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[220px]">
                              New Customers without order
                            </th>
                            <th className="text-right px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[180px]">
                              Unassigned Customers
                            </th>
                            <th className="text-right px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[180px]">
                              Unapproved Customers
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">
                              User BR ID
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[160px]">
                              User External ID
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredData.map((user, index) => (
                            <tr key={index} className="border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors">
                              <td className="sticky left-0 z-10 bg-white px-3 py-4 whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(0,0,0,0.05)]">
                                <span className="text-[14px] text-[#333] font-medium">{user.userName}</span>
                              </td>
                              <td className="px-3 py-4 text-right whitespace-nowrap">
                                <button className="inline-flex items-center gap-1.5 hover:bg-gray-50 px-2 py-1 rounded transition-colors group">
                                  <span className="text-[14px] text-[#666]">{user.totalCustomers.toLocaleString()}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5 text-[#0095da]" />
                                </button>
                              </td>
                              <td className="px-3 py-4 text-right whitespace-nowrap">
                                <button className="inline-flex items-center gap-1.5 hover:bg-gray-50 px-2 py-1 rounded transition-colors group">
                                  <span className="text-[14px] text-[#666]">{user.untouched}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5 text-[#0095da]" />
                                </button>
                              </td>
                              <td className="px-3 py-4 text-right whitespace-nowrap">
                                <button className="inline-flex items-center gap-1.5 hover:bg-gray-50 px-2 py-1 rounded transition-colors group">
                                  <span className="text-[14px] text-[#666]">{user.zeroOrder}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5 text-[#0095da]" />
                                </button>
                              </td>
                              <td className="px-3 py-4 text-right whitespace-nowrap">
                                <button className="inline-flex items-center gap-1.5 hover:bg-gray-50 px-2 py-1 rounded transition-colors group">
                                  <span className="text-[14px] text-[#666]">{user.unbilled}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5 text-[#0095da]" />
                                </button>
                              </td>
                              <td className="px-3 py-4 text-right whitespace-nowrap">
                                <button className="inline-flex items-center gap-1.5 hover:bg-gray-50 px-2 py-1 rounded transition-colors group">
                                  <span className="text-[14px] text-[#666]">{user.newCustomers}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5 text-[#0095da]" />
                                </button>
                              </td>
                              <td className="px-3 py-4 text-right whitespace-nowrap">
                                <button className="inline-flex items-center gap-1.5 hover:bg-gray-50 px-2 py-1 rounded transition-colors group">
                                  <span className="text-[14px] text-[#666]">{user.newWithoutFirst}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5 text-[#0095da]" />
                                </button>
                              </td>
                              <td className="px-3 py-4 text-right whitespace-nowrap">
                                <button className="inline-flex items-center gap-1.5 hover:bg-gray-50 px-2 py-1 rounded transition-colors group">
                                  <span className="text-[14px] text-[#666]">{user.unassigned}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5 text-[#0095da]" />
                                </button>
                              </td>
                              <td className="px-3 py-4 text-right whitespace-nowrap">
                                <button className="inline-flex items-center gap-1.5 hover:bg-gray-50 px-2 py-1 rounded transition-colors group">
                                  <span className="text-[14px] text-[#666]">{user.unapproved}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5 text-[#0095da]" />
                                </button>
                              </td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[14px] text-[#666]">{user.userBrId}</span>
                                  <button onClick={() => copyToClipboard(user.userBrId, 'User BR ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                    <Copy className="w-3 h-3 text-[#666]" />
                                  </button>
                                </div>
                              </td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[14px] text-[#666]">{user.userExternalId}</span>
                                  <button onClick={() => copyToClipboard(user.userExternalId, 'User External ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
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
                </div>
              </div>
            </motion.div>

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
    </>
  );
}