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

interface PendingOrdersDetailPageView2Props {
  isOpen: boolean;
  onClose: () => void;
}

export function PendingOrdersDetailPageView2({ isOpen, onClose }: PendingOrdersDetailPageView2Props) {
  const [rootTeamData] = React.useState(() => buildTeamHierarchy());
  const [selectedUser, setSelectedUser] = React.useState<TeamMember>(() => rootTeamData[0]);
  const [isTeamSelectionDrawerOpen, setIsTeamSelectionDrawerOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<'Distributor Wise' | 'Customer Wise' | 'Order Wise'>('Order Wise');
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

  // Customer attribute options
  const customerAttributeOptions: Record<string, string[]> = {
    'Type': ['Retailer', 'Wholesaler', 'Distributor', 'Direct'],
    'Subtype': ['Modern Trade', 'General Trade', 'E-commerce', 'Institution'],
    'Class': ['Premium', 'Standard', 'Value', 'Economy'],
    'Chain': ['Independent', 'Chain A', 'Chain B', 'Chain C'],
    'Custom': ['Option 1', 'Option 2', 'Option 3', 'Option 4']
  };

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

  // Mock data for Order Level (unsorted)
  const orderLevelDataRaw = [
    {
      pendingOrderValue: 125000,
      totalOrderValue: 150000,
      pendingOrderVolume: 450,
      totalOrderVolume: 540,
      brOrderId: 'ORD-1234',
      externalOrderId: 'EXT-45678',
      orderDate: '2026-01-08',
      orderedBy: 'Rajesh Kumar',
      customerName: 'ABC Retailers',
      customerBrId: 'CUST-001',
      customerExternalId: 'SAP-12345',
      distributorName: 'Metro Distribution Co.',
      distributorBrId: 'DIST-101',
      distributorExternalId: 'ERP-DIST-5001'
    },
    {
      pendingOrderValue: 89000,
      totalOrderValue: 95000,
      pendingOrderVolume: 320,
      totalOrderVolume: 350,
      brOrderId: 'ORD-1235',
      externalOrderId: 'EXT-45679',
      orderDate: '2026-01-09',
      orderedBy: 'Priya Sharma',
      customerName: 'XYZ Distributors',
      customerBrId: 'CUST-002',
      customerExternalId: 'SAP-12346',
      distributorName: 'City Logistics Pvt Ltd',
      distributorBrId: 'DIST-102',
      distributorExternalId: 'ERP-DIST-5002'
    },
    {
      pendingOrderValue: 156000,
      totalOrderValue: 175000,
      pendingOrderVolume: 580,
      totalOrderVolume: 650,
      brOrderId: 'ORD-1236',
      externalOrderId: 'EXT-45680',
      orderDate: '2026-01-09',
      orderedBy: 'Amit Patel',
      customerName: 'Metro Stores',
      customerBrId: 'CUST-003',
      customerExternalId: 'SAP-12347',
      distributorName: 'Express Supply Chain',
      distributorBrId: 'DIST-103',
      distributorExternalId: 'ERP-DIST-5003'
    },
    {
      pendingOrderValue: 98000,
      totalOrderValue: 110000,
      pendingOrderVolume: 280,
      totalOrderVolume: 315,
      brOrderId: 'ORD-1237',
      externalOrderId: 'EXT-45681',
      orderDate: '2026-01-10',
      orderedBy: 'Sneha Reddy',
      customerName: 'City Mart',
      customerBrId: 'CUST-004',
      customerExternalId: 'SAP-12348',
      distributorName: 'Metro Distribution Co.',
      distributorBrId: 'DIST-101',
      distributorExternalId: 'ERP-DIST-5001'
    },
    {
      pendingOrderValue: 112000,
      totalOrderValue: 125000,
      pendingOrderVolume: 380,
      totalOrderVolume: 425,
      brOrderId: 'ORD-1238',
      externalOrderId: 'EXT-45682',
      orderDate: '2026-01-10',
      orderedBy: 'Vikram Singh',
      customerName: 'Super Bazaar',
      customerBrId: 'CUST-005',
      customerExternalId: 'SAP-12349',
      distributorName: 'Quick Movers Ltd',
      distributorBrId: 'DIST-104',
      distributorExternalId: 'ERP-DIST-5004'
    },
    {
      pendingOrderValue: 78000,
      totalOrderValue: 85000,
      pendingOrderVolume: 245,
      totalOrderVolume: 270,
      brOrderId: 'ORD-1239',
      externalOrderId: 'EXT-45683',
      orderDate: '2026-01-08',
      orderedBy: 'Kiran Desai',
      customerName: 'Fresh Mart',
      customerBrId: 'CUST-006',
      customerExternalId: 'SAP-12350',
      distributorName: 'Metro Distribution Co.',
      distributorBrId: 'DIST-101',
      distributorExternalId: 'ERP-DIST-5001'
    },
    {
      pendingOrderValue: 145000,
      totalOrderValue: 160000,
      pendingOrderVolume: 520,
      totalOrderVolume: 575,
      brOrderId: 'ORD-1240',
      externalOrderId: 'EXT-45684',
      orderDate: '2026-01-09',
      orderedBy: 'Ravi Mehta',
      customerName: 'Prime Stores',
      customerBrId: 'CUST-007',
      customerExternalId: 'SAP-12351',
      distributorName: 'City Logistics Pvt Ltd',
      distributorBrId: 'DIST-102',
      distributorExternalId: 'ERP-DIST-5002'
    },
    {
      pendingOrderValue: 67000,
      totalOrderValue: 72000,
      pendingOrderVolume: 198,
      totalOrderVolume: 220,
      brOrderId: 'ORD-1241',
      externalOrderId: 'EXT-45685',
      orderDate: '2026-01-10',
      orderedBy: 'Neha Gupta',
      customerName: 'Quick Shop',
      customerBrId: 'CUST-008',
      customerExternalId: 'SAP-12352',
      distributorName: 'Express Supply Chain',
      distributorBrId: 'DIST-103',
      distributorExternalId: 'ERP-DIST-5003'
    }
  ];

  // Apply sorting to order level data
  const orderLevelData = React.useMemo(() => {
    const sorted = [...orderLevelDataRaw];
    if (sortBy === 'latest') {
      // Sort by order date (newest first)
      sorted.sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime());
    } else {
      // Sort by pending order value (highest first)
      sorted.sort((a, b) => b.pendingOrderValue - a.pendingOrderValue);
    }
    return sorted;
  }, [sortBy]);

  // Mock data for Customer Level
  const customerLevelData = [
    {
      pendingOrderValue: 342000,
      totalOrderValue: 385000,
      pendingOrderVolume: 1180,
      totalOrderVolume: 1330,
      numberOfOrders: 3,
      customerName: 'ABC Retailers',
      customerBrId: 'CUST-001',
      customerExternalId: 'SAP-12345',
      distributorName: 'Metro Distribution Co.',
      distributorBrId: 'DIST-101',
      distributorExternalId: 'ERP-DIST-5001'
    },
    {
      pendingOrderValue: 178000,
      totalOrderValue: 200000,
      pendingOrderVolume: 640,
      totalOrderVolume: 720,
      numberOfOrders: 2,
      customerName: 'XYZ Distributors',
      customerBrId: 'CUST-002',
      customerExternalId: 'SAP-12346',
      distributorName: 'City Logistics Pvt Ltd',
      distributorBrId: 'DIST-102',
      distributorExternalId: 'ERP-DIST-5002'
    },
    {
      pendingOrderValue: 420000,
      totalOrderValue: 475000,
      pendingOrderVolume: 1580,
      totalOrderVolume: 1785,
      numberOfOrders: 4,
      customerName: 'Metro Stores',
      customerBrId: 'CUST-003',
      customerExternalId: 'SAP-12347',
      distributorName: 'Express Supply Chain',
      distributorBrId: 'DIST-103',
      distributorExternalId: 'ERP-DIST-5003'
    },
    {
      pendingOrderValue: 98000,
      totalOrderValue: 110000,
      pendingOrderVolume: 280,
      totalOrderVolume: 315,
      numberOfOrders: 1,
      customerName: 'City Mart',
      customerBrId: 'CUST-004',
      customerExternalId: 'SAP-12348',
      distributorName: 'Metro Distribution Co.',
      distributorBrId: 'DIST-101',
      distributorExternalId: 'ERP-DIST-5001'
    },
    {
      pendingOrderValue: 224000,
      totalOrderValue: 250000,
      pendingOrderVolume: 760,
      totalOrderVolume: 850,
      numberOfOrders: 2,
      customerName: 'Super Bazaar',
      customerBrId: 'CUST-005',
      customerExternalId: 'SAP-12349',
      distributorName: 'Quick Movers Ltd',
      distributorBrId: 'DIST-104',
      distributorExternalId: 'ERP-DIST-5004'
    }
  ];

  // Mock data for Distributor Level
  const distributorLevelData = [
    {
      pendingOrderValue: 548000,
      totalOrderValue: 615000,
      pendingOrderVolume: 1955,
      totalOrderVolume: 2195,
      numberOfOrders: 5,
      numberOfCustomers: 3,
      distributorName: 'Metro Distribution Co.',
      distributorBrId: 'DIST-101',
      distributorExternalId: 'ERP-DIST-5001'
    },
    {
      pendingOrderValue: 323000,
      totalOrderValue: 360000,
      pendingOrderVolume: 1160,
      totalOrderVolume: 1295,
      numberOfOrders: 3,
      numberOfCustomers: 2,
      distributorName: 'City Logistics Pvt Ltd',
      distributorBrId: 'DIST-102',
      distributorExternalId: 'ERP-DIST-5002'
    },
    {
      pendingOrderValue: 223000,
      totalOrderValue: 247000,
      pendingOrderVolume: 778,
      totalOrderVolume: 870,
      numberOfOrders: 2,
      numberOfCustomers: 2,
      distributorName: 'Express Supply Chain',
      distributorBrId: 'DIST-103',
      distributorExternalId: 'ERP-DIST-5003'
    },
    {
      pendingOrderValue: 112000,
      totalOrderValue: 125000,
      pendingOrderVolume: 380,
      totalOrderVolume: 425,
      numberOfOrders: 1,
      numberOfCustomers: 1,
      distributorName: 'Quick Movers Ltd',
      distributorBrId: 'DIST-104',
      distributorExternalId: 'ERP-DIST-5004'
    }
  ];

  // Lock body scroll when page is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.height = '100%';
    } else {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.height = '';
    }
    
    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.height = '';
    };
  }, [isOpen]);

  // Handle scroll to make tab sticky
  React.useEffect(() => {
    const currentRef = scrollContainerRef.current;
    if (currentRef) {
      const handleScroll = () => {
        const scrollTop = currentRef.scrollTop;
        setIsSticky(scrollTop > 100);
      };
      currentRef.addEventListener('scroll', handleScroll);
      return () => {
        currentRef.removeEventListener('scroll', handleScroll);
      };
    }
  }, [isOpen]);

  // Close date dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const clickedInsideContainer = dateDropdownRef.current?.contains(target);
      const clickedInsideMenu = dateMenuRef.current?.contains(target);
      
      if (!clickedInsideContainer && !clickedInsideMenu) {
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

  // Close sort dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const clickedInsideContainer = sortDropdownRef.current?.contains(target);
      const clickedInsideMenu = sortMenuRef.current?.contains(target);
      
      if (!clickedInsideContainer && !clickedInsideMenu) {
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

  // Calculate sort dropdown position
  React.useEffect(() => {
    if (isSortDropdownOpen && sortDropdownRef.current && sortButtonRef.current) {
      const buttonRect = sortButtonRef.current.getBoundingClientRect();
      const dropdownWidth = 160;
      const buttonCenter = buttonRect.left + (buttonRect.width / 2);
      const dropdownLeft = buttonCenter - (dropdownWidth / 2);
      
      setSortDropdownPosition({
        top: buttonRect.bottom + 4,
        left: Math.max(16, dropdownLeft)
      });
    }
  }, [isSortDropdownOpen]);

  // Calculate dropdown position when opened
  React.useEffect(() => {
    if (isDateDropdownOpen && dateDropdownRef.current && dateButtonRef.current) {
      const buttonRect = dateButtonRef.current.getBoundingClientRect();
      const dropdownWidth = 140;
      const buttonCenter = buttonRect.left + (buttonRect.width / 2);
      const dropdownLeft = buttonCenter - (dropdownWidth / 2);
      
      setDropdownPosition({
        top: buttonRect.bottom + 4,
        left: Math.max(16, dropdownLeft)
      });
    }
  }, [isDateDropdownOpen]);

  // Update dropdown position on scroll/resize
  React.useEffect(() => {
    if (!isDateDropdownOpen) return;

    const updatePosition = () => {
      if (dateDropdownRef.current && dateButtonRef.current) {
        const buttonRect = dateButtonRef.current.getBoundingClientRect();
        const dropdownWidth = 140;
        const buttonCenter = buttonRect.left + (buttonRect.width / 2);
        const dropdownLeft = buttonCenter - (dropdownWidth / 2);
        
        setDropdownPosition({
          top: buttonRect.bottom + 4,
          left: Math.max(16, dropdownLeft)
        });
      }
    };

    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', updatePosition);
    }
    window.addEventListener('resize', updatePosition);

    return () => {
      if (scrollContainer) {
        scrollContainer.removeEventListener('scroll', updatePosition);
      }
      window.removeEventListener('resize', updatePosition);
    };
  }, [isDateDropdownOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="pending-orders-view2-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[102] touch-none"
            style={{ touchAction: 'none' }}
          />
          
          {/* Full Screen Page */}
          <motion.div
            key="pending-orders-view2-content"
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
                  Pending Orders (Secondary)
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
                  onClick={() => setActiveTab('Customer Wise')}
                  className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                    activeTab === 'Customer Wise' 
                      ? 'text-[#333] font-medium' 
                      : 'text-[#4f4f4f] font-normal'
                  }`}
                >
                  Customer Wise
                  {activeTab === 'Customer Wise' && (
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
                        : activeTab === 'Order Wise'
                        ? 'Search by customer name, order id, distributor'
                        : 'Search by Customer Name, ID, or Distributor...'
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
                      onClick={() => setIsDateDropdownOpen(!isDateDropdownOpen)}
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
                        onClick={() => setIsSortDropdownOpen(!isSortDropdownOpen)}
                        className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-all hover:bg-[rgba(0,149,218,0.2)] active:bg-[rgba(0,149,218,0.25)] active:scale-95 whitespace-nowrap touch-manipulation"
                      >
                        <ArrowUpDown className="w-3.5 h-3.5 text-[#333]" />
                        <span className="text-[#4f4f4f] text-[12px] font-medium">
                          {sortBy === 'latest' ? 'Latest Order' : 'High Order Value'}
                        </span>
                      </button>
                    </div>
                  )}

                  {/* Customer Filter - Bottom Sheet */}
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
                                      <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                                        isSelected
                                          ? 'bg-[#0095da] border-[#0095da]'
                                          : 'border-gray-300 bg-white'
                                      }`}>
                                        {isSelected && (
                                          <svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                          </svg>
                                        )}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        </div>
                        <ResponsiveModalFooter className="flex-col gap-3 pt-2 pb-8 px-4 safe-bottom">
                          <Button
                            onClick={() => {
                              setSelectedCustomerOptions(tempCustomerOptions);
                              setIsCustomerFilterOpen(false);
                              toast.success('Customer filter applied');
                            }}
                            className="w-full h-[50px] bg-[#0095da] hover:bg-[#0086c4] text-[16px] font-medium rounded-xl"
                          >
                            Apply Filter
                          </Button>
                          <Button
                            onClick={() => {
                              setTempCustomerOptions([]);
                              setSelectedCustomerOptions([]);
                              setIsCustomerFilterOpen(false);
                              toast.info('Customer filter reset');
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
                                      <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                                        isSelected
                                          ? 'bg-[#0095da] border-[#0095da]'
                                          : 'border-gray-300 bg-white'
                                      }`}>
                                        {isSelected && (
                                          <svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                          </svg>
                                        )}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        </div>
                        <ResponsiveModalFooter className="flex-col gap-3 pt-2 pb-8 px-4 safe-bottom">
                          <Button
                            onClick={() => {
                              setSelectedDistributorOptions(tempDistributorOptions);
                              setIsDistributorFilterOpen(false);
                              toast.success('Distributor filter applied');
                            }}
                            className="w-full h-[50px] bg-[#0095da] hover:bg-[#0086c4] text-[16px] font-medium rounded-xl"
                          >
                            Apply Filter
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
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">Customer Name</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Pending Order Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Total Order Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Pending Order Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Total Order Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">BR Order ID</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">External Order ID</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Customer BR ID</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">Customer External ID</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[160px]">Distributor Name</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Distributor BR ID</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">Distributor External ID</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">Ordered By</th>
                          </tr>
                        </thead>
                        <tbody>
                          {orderLevelData.map((order, index) => (
                            <tr key={order.brOrderId} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                              <td className="sticky left-0 z-10 px-3 py-4 text-[14px] text-[#666] whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafbfc' }}>{new Date(order.orderDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-2">
                                  <span className="text-[14px] font-medium text-[#333]">{order.customerName}</span>
                                  <div className="flex items-center gap-1">
                                    <button onClick={() => toast.success('Calling customer...')} className="p-1.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                      <Phone className="w-3.5 h-3.5 text-[#666] fill-[#666]" />
                                    </button>
                                    <button onClick={() => toast.success('Sharing customer details...')} className="p-1.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                      <Share2 className="w-3.5 h-3.5 text-[#666] fill-[#666]" />
                                    </button>
                                  </div>
                                </div>
                              </td>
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
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[14px] text-[#666]">{order.customerBrId}</span>
                                  <button onClick={() => copyToClipboard(order.customerBrId, 'Customer BR ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                    <Copy className="w-3 h-3 text-[#666]" />
                                  </button>
                                </div>
                              </td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[14px] text-[#666]">{order.customerExternalId}</span>
                                  <button onClick={() => copyToClipboard(order.customerExternalId, 'Customer External ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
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

                {activeTab === 'Customer Wise' && (
                  <div className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
                    <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                            <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px] border-r border-[#e4e7eb]">Customer Name</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Pending Order Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Total Order Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Pending Order Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Total Order Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Number of Orders</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Customer BR ID</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">Customer External ID</th>
                          </tr>
                        </thead>
                        <tbody>
                          {customerLevelData.map((customer, index) => (
                            <tr key={customer.customerBrId} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                              <td className={`sticky left-0 z-10 px-3 py-4 whitespace-nowrap border-r border-[#e4e7eb] ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                <div className="flex items-center gap-2">
                                  <span className="text-[14px] font-medium text-[#333]">{customer.customerName}</span>
                                  <div className="flex items-center gap-1">
                                    <button onClick={() => toast.success('Calling customer...')} className="p-1.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                      <Phone className="w-3.5 h-3.5 text-[#666] fill-[#666]" />
                                    </button>
                                    <button onClick={() => toast.success('Sharing customer details...')} className="p-1.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                      <Share2 className="w-3.5 h-3.5 text-[#666] fill-[#666]" />
                                    </button>
                                  </div>
                                </div>
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">₹{(customer.pendingOrderValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#666] whitespace-nowrap">₹{(customer.totalOrderValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f5f3ff]">{customer.pendingOrderVolume}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#666] whitespace-nowrap">{customer.totalOrderVolume}</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#e6f4ff]">{customer.numberOfOrders}</td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[14px] text-[#666]">{customer.customerBrId}</span>
                                  <button onClick={() => copyToClipboard(customer.customerBrId, 'Customer BR ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                    <Copy className="w-3 h-3 text-[#666]" />
                                  </button>
                                </div>
                              </td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[14px] text-[#666]">{customer.customerExternalId}</span>
                                  <button onClick={() => copyToClipboard(customer.customerExternalId, 'Customer External ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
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
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">Number of Customers</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Distributor BR ID</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">Distributor External ID</th>
                          </tr>
                        </thead>
                        <tbody>
                          {distributorLevelData.map((distributor, index) => (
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
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f5f3ff]">{distributor.pendingOrderVolume}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#666] whitespace-nowrap">{distributor.totalOrderVolume}</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#e6f4ff]">{distributor.numberOfOrders}</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f0fdf4]">{distributor.numberOfCustomers}</td>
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

            {/* Sort Dropdown - Fixed Position */}
            {isSortDropdownOpen && (
              <div 
                className="fixed inline-flex flex-col bg-white rounded-lg shadow-lg border border-gray-100 py-0.5 z-[9999]"
                style={{
                  top: `${sortDropdownPosition.top}px`,
                  left: `${sortDropdownPosition.left}px`
                }}
                ref={sortMenuRef}
              >
                {['Latest Order', 'High Order Value'].map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setSortBy(option === 'Latest Order' ? 'latest' : 'value');
                      setIsSortDropdownOpen(false);
                    }}
                    className={`text-left pl-2.5 pr-4 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap ${
                      (sortBy === 'latest' && option === 'Latest Order') || (sortBy === 'value' && option === 'High Order Value') 
                        ? 'text-[#0095da] font-medium' 
                        : 'text-[#4f4f4f]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}

            {/* Date Dropdown - Fixed Position */}
            {isDateDropdownOpen && (
              <div 
                className="fixed inline-flex flex-col bg-white rounded-lg shadow-lg border border-gray-100 py-0.5 z-[9999]"
                style={{
                  top: `${dropdownPosition.top}px`,
                  left: `${dropdownPosition.left}px`
                }}
                ref={dateMenuRef}
              >
                {['All', 'Today', 'Yesterday', 'Last 7 Days', 'This Month', 'Last Month', 'Custom'].map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      if (option === 'Custom') {
                        setIsDateDropdownOpen(false);
                        setTempDateRange(customDateRange);
                        setIsCustomDateModalOpen(true);
                      } else {
                        setDateFilter(option);
                        setIsDateDropdownOpen(false);
                      }
                    }}
                    className={`text-left pl-2.5 pr-4 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap ${
                      dateFilter === option ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Custom Date Range Modal */}
          <ResponsiveModal open={isCustomDateModalOpen} onOpenChange={setIsCustomDateModalOpen}>
            <ResponsiveModalContent className="sm:max-w-[425px] max-w-[calc(100vw-32px)] p-0 overflow-hidden rounded-2xl mx-4">
              <ResponsiveModalHeader className="p-4 pb-2">
                <ResponsiveModalTitle>Select Date Range</ResponsiveModalTitle>
                <ResponsiveModalDescription>Select a range up to 31 days.</ResponsiveModalDescription>
              </ResponsiveModalHeader>
              <div className="p-4 flex justify-center overflow-x-auto">
                <Calendar
                  mode="range"
                  selected={tempDateRange}
                  onSelect={(range) => {
                    if (range?.from && range?.to) {
                      const daysDiff = differenceInDays(range.to, range.from);
                      if (daysDiff > 31) {
                        toast.error('Date range cannot exceed 31 days');
                        setTempDateRange({ from: range.from, to: undefined });
                        return;
                      }
                    }
                    setTempDateRange(range);
                  }}
                  numberOfMonths={1}
                  className="rounded-md border w-full max-w-full"
                />
              </div>
              <ResponsiveModalFooter className="flex-col gap-3 p-4 pt-0">
                <Button
                  onClick={() => {
                    if (tempDateRange?.from && tempDateRange?.to) {
                      setCustomDateRange(tempDateRange);
                      setDateFilter('Custom');
                      setIsCustomDateModalOpen(false);
                      toast.success('Custom date range applied');
                    } else {
                      toast.error('Please select a valid date range');
                    }
                  }}
                  className="w-full h-[50px] bg-[#0095da] hover:bg-[#0086c4] text-[16px] font-medium rounded-xl"
                >
                  Apply Date Range
                </Button>
                <Button
                  onClick={() => {
                    setTempDateRange(undefined);
                    setIsCustomDateModalOpen(false);
                  }}
                  variant="ghost"
                  className="w-full text-[#828282] hover:text-[#4f4f4f]"
                >
                  Cancel
                </Button>
              </ResponsiveModalFooter>
            </ResponsiveModalContent>
          </ResponsiveModal>
        </>
      )}
    </AnimatePresence>
  );
}