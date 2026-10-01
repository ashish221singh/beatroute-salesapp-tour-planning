import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { Copy, Search, ChevronDown, X, Phone, Calendar as CalendarIcon, Share2 } from 'lucide-react';
import { format, differenceInDays } from 'date-fns';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import FilterIcon from '../../imports/Icon-413-1223';
import { TeamSelectionDrawer } from './TeamSelectionDrawer';
import { buildTeamHierarchy, type TeamMember } from './teamHierarchyData';
import { ResponsiveModal, ResponsiveModalContent, ResponsiveModalHeader, ResponsiveModalTitle, ResponsiveModalDescription, ResponsiveModalFooter, ResponsiveModalTrigger } from './ui/responsive-modal';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import type { DateRange } from 'react-day-picker';

interface SalesPerformancePrimaryPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SalesPerformancePrimaryPage({ isOpen, onClose }: SalesPerformancePrimaryPageProps) {
  const [rootTeamData] = React.useState(() => buildTeamHierarchy());
  const [selectedUser, setSelectedUser] = React.useState<TeamMember>(() => rootTeamData[0]);
  const [isTeamSelectionDrawerOpen, setIsTeamSelectionDrawerOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<'Category Wise' | 'Brand Wise' | 'Product Wise' | 'Distributor Wise'>('Category Wise');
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
  
  // Product Filter States (merged Category, Brand - no SKU)
  const [isProductFilterOpen, setIsProductFilterOpen] = React.useState(false);
  const [selectedProductAttribute, setSelectedProductAttribute] = React.useState<string>('Category');
  const [selectedProductOptions, setSelectedProductOptions] = React.useState<string[]>([]);
  const [tempProductOptions, setTempProductOptions] = React.useState<string[]>([]);

  // Share Drawer State
  const [isShareDrawerOpen, setIsShareDrawerOpen] = React.useState(false);
  const categoryTableRef = React.useRef<HTMLDivElement>(null);

  // Filter attribute options - Product filter includes only Category and Brand (NO SKU)
  const productAttributeOptions: Record<string, string[]> = {
    'Category': ['Beverages', 'Snacks', 'Dairy', 'Frozen Foods', 'Personal Care'],
    'Brand': ['Brand A', 'Brand B', 'Brand C', 'Brand D', 'Brand E'],
  };

  // Copy to clipboard function
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast.success(`${label} copied!`);
    }).catch(() => {
      toast.error('Failed to copy');
    });
  };

  // Calculate trend percentage
  const calculateTrend = (current: number, lmtd: number): number => {
    if (lmtd === 0) return 0;
    return ((current - lmtd) / lmtd) * 100;
  };

  // Render trend indicator
  const renderTrend = (current: number, lmtd: number) => {
    const trend = calculateTrend(current, lmtd);
    const isPositive = trend >= 0;
    
    return (
      <div className="flex items-center gap-1">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
          <path 
            d="M7 3L10 6.5L7 10M4 3L7 6.5L4 10" 
            stroke={isPositive ? "#16a34a" : "#dc2626"} 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            transform={isPositive ? "rotate(-90 7 7)" : "rotate(90 7 7)"}
          />
        </svg>
        <span className={`text-[14px] font-semibold ${isPositive ? 'text-[#16a34a]' : 'text-[#dc2626]'}`}>
          {isPositive ? '+' : ''}{trend.toFixed(1)}%
        </span>
      </div>
    );
  };

  // Mock data for Sales Performance (Primary - no customer data)
  const categoryLevelData = [
    {
      category: 'Beverages',
      categoryId: 'CAT-001',
      orderCount: 145,
      orderValue: 2850000,
      orderVolume: 45800,
      lmtdOrderValue: 2650000,
      lmtdOrderVolume: 42500,
      dispatchCount: 138,
      dispatchValue: 2680000,
      dispatchVolume: 43200,
      lmtdDispatchValue: 2480000,
      lmtdDispatchVolume: 39800,
    },
    {
      category: 'Snacks',
      categoryId: 'CAT-002',
      orderCount: 128,
      orderValue: 1950000,
      orderVolume: 32400,
      lmtdOrderValue: 1820000,
      lmtdOrderVolume: 30200,
      dispatchCount: 122,
      dispatchValue: 1840000,
      dispatchVolume: 30500,
      lmtdDispatchValue: 1710000,
      lmtdDispatchVolume: 28400,
    },
    {
      category: 'Dairy',
      categoryId: 'CAT-003',
      orderCount: 98,
      orderValue: 1680000,
      orderVolume: 28600,
      lmtdOrderValue: 1570000,
      lmtdOrderVolume: 26800,
      dispatchCount: 92,
      dispatchValue: 1580000,
      dispatchVolume: 26900,
      lmtdDispatchValue: 1480000,
      lmtdDispatchVolume: 25200,
    },
    {
      category: 'Frozen Foods',
      categoryId: 'CAT-004',
      orderCount: 76,
      orderValue: 1420000,
      orderVolume: 19800,
      lmtdOrderValue: 1320000,
      lmtdOrderVolume: 18400,
      dispatchCount: 71,
      dispatchValue: 1340000,
      dispatchVolume: 18600,
      lmtdDispatchValue: 1240000,
      lmtdDispatchVolume: 17200,
    },
    {
      category: 'Personal Care',
      categoryId: 'CAT-005',
      orderCount: 63,
      orderValue: 980000,
      orderVolume: 14200,
      lmtdOrderValue: 910000,
      lmtdOrderVolume: 13200,
      dispatchCount: 59,
      dispatchValue: 920000,
      dispatchVolume: 13300,
      lmtdDispatchValue: 850000,
      lmtdDispatchVolume: 12400,
    },
  ];

  const brandLevelData = [
    {
      brand: 'Brand A',
      brandId: 'BRD-001',
      category: 'Beverages',
      orderCount: 89,
      orderValue: 1780000,
      orderVolume: 28500,
      lmtdOrderValue: 1650000,
      lmtdOrderVolume: 26400,
      dispatchCount: 84,
      dispatchValue: 1680000,
      dispatchVolume: 26900,
      lmtdDispatchValue: 1550000,
      lmtdDispatchVolume: 24800,
    },
    {
      brand: 'Brand B',
      brandId: 'BRD-002',
      category: 'Snacks',
      orderCount: 76,
      orderValue: 1240000,
      orderVolume: 20600,
      lmtdOrderValue: 1150000,
      lmtdOrderVolume: 19100,
      dispatchCount: 72,
      dispatchValue: 1170000,
      dispatchVolume: 19400,
      lmtdDispatchValue: 1080000,
      lmtdDispatchVolume: 17900,
    },
    {
      brand: 'Brand C',
      brandId: 'BRD-003',
      category: 'Dairy',
      orderCount: 68,
      orderValue: 1120000,
      orderVolume: 19100,
      lmtdOrderValue: 1040000,
      lmtdOrderVolume: 17800,
      dispatchCount: 64,
      dispatchValue: 1050000,
      dispatchVolume: 17900,
      lmtdDispatchValue: 980000,
      lmtdDispatchVolume: 16700,
    },
    {
      brand: 'Brand D',
      brandId: 'BRD-004',
      category: 'Frozen Foods',
      orderCount: 52,
      orderValue: 960000,
      orderVolume: 13400,
      lmtdOrderValue: 890000,
      lmtdOrderVolume: 12400,
      dispatchCount: 48,
      dispatchValue: 900000,
      dispatchVolume: 12600,
      lmtdDispatchValue: 830000,
      lmtdDispatchVolume: 11600,
    },
    {
      brand: 'Brand E',
      brandId: 'BRD-005',
      category: 'Personal Care',
      orderCount: 45,
      orderValue: 780000,
      orderVolume: 11300,
      lmtdOrderValue: 720000,
      lmtdOrderVolume: 10500,
      dispatchCount: 42,
      dispatchValue: 730000,
      dispatchVolume: 10600,
      lmtdDispatchValue: 670000,
      lmtdDispatchVolume: 9800,
    },
  ];

  const productLevelData = [
    {
      product: 'SKU-500ml',
      productId: 'SKU-001',
      brand: 'Brand A',
      category: 'Beverages',
      orderCount: 45,
      orderValue: 920000,
      orderVolume: 14700,
      lmtdOrderValue: 850000,
      lmtdOrderVolume: 13600,
      dispatchCount: 42,
      dispatchValue: 870000,
      dispatchVolume: 13900,
      lmtdDispatchValue: 800000,
      lmtdDispatchVolume: 12800,
    },
    {
      product: 'SKU-1L',
      productId: 'SKU-002',
      brand: 'Brand A',
      category: 'Beverages',
      orderCount: 38,
      orderValue: 780000,
      orderVolume: 12500,
      lmtdOrderValue: 720000,
      lmtdOrderVolume: 11500,
      dispatchCount: 36,
      dispatchValue: 740000,
      dispatchVolume: 11800,
      lmtdDispatchValue: 680000,
      lmtdDispatchVolume: 10900,
    },
    {
      product: 'SKU-250ml',
      productId: 'SKU-003',
      brand: 'Brand B',
      category: 'Snacks',
      orderCount: 32,
      orderValue: 620000,
      orderVolume: 10300,
      lmtdOrderValue: 570000,
      lmtdOrderVolume: 9500,
      dispatchCount: 30,
      dispatchValue: 590000,
      dispatchVolume: 9700,
      lmtdDispatchValue: 540000,
      lmtdDispatchVolume: 8900,
    },
    {
      product: 'SKU-100ml',
      productId: 'SKU-004',
      brand: 'Brand C',
      category: 'Dairy',
      orderCount: 28,
      orderValue: 540000,
      orderVolume: 9200,
      lmtdOrderValue: 500000,
      lmtdOrderVolume: 8500,
      dispatchCount: 26,
      dispatchValue: 510000,
      dispatchVolume: 8700,
      lmtdDispatchValue: 470000,
      lmtdDispatchVolume: 8000,
    },
    {
      product: 'SKU-2L',
      productId: 'SKU-005',
      brand: 'Brand D',
      category: 'Frozen Foods',
      orderCount: 24,
      orderValue: 460000,
      orderVolume: 6400,
      lmtdOrderValue: 420000,
      lmtdOrderVolume: 5900,
      dispatchCount: 22,
      dispatchValue: 430000,
      dispatchVolume: 6000,
      lmtdDispatchValue: 390000,
      lmtdDispatchVolume: 5500,
    },
  ];

  // Distributor Level Data
  const distributorLevelData = [
    {
      distributorName: 'Metro Distribution Co.',
      distributorBrId: 'DIST-101',
      distributorExternalId: 'ERP-DIST-5001',
      orderCount: 178,
      orderValue: 3250000,
      orderVolume: 52400,
      lmtdOrderValue: 3020000,
      lmtdOrderVolume: 48900,
      dispatchCount: 168,
      dispatchValue: 3050000,
      dispatchVolume: 49200,
      lmtdDispatchValue: 2830000,
      lmtdDispatchVolume: 45800,
    },
    {
      distributorName: 'City Logistics Pvt Ltd',
      distributorBrId: 'DIST-102',
      distributorExternalId: 'ERP-DIST-5002',
      orderCount: 145,
      orderValue: 2680000,
      orderVolume: 43200,
      lmtdOrderValue: 2490000,
      lmtdOrderVolume: 40100,
      dispatchCount: 137,
      dispatchValue: 2520000,
      dispatchVolume: 40600,
      lmtdDispatchValue: 2340000,
      lmtdDispatchVolume: 37700,
    },
    {
      distributorName: 'Express Supply Chain',
      distributorBrId: 'DIST-103',
      distributorExternalId: 'ERP-DIST-5003',
      orderCount: 132,
      orderValue: 2420000,
      orderVolume: 39100,
      lmtdOrderValue: 2250000,
      lmtdOrderVolume: 36300,
      dispatchCount: 125,
      dispatchValue: 2280000,
      dispatchVolume: 36800,
      lmtdDispatchValue: 2120000,
      lmtdDispatchVolume: 34200,
    },
    {
      distributorName: 'Quick Movers Ltd',
      distributorBrId: 'DIST-104',
      distributorExternalId: 'ERP-DIST-5004',
      orderCount: 98,
      orderValue: 1790000,
      orderVolume: 28900,
      lmtdOrderValue: 1660000,
      lmtdOrderVolume: 26800,
      dispatchCount: 92,
      dispatchValue: 1680000,
      dispatchVolume: 27100,
      lmtdDispatchValue: 1560000,
      lmtdDispatchVolume: 25200,
    },
  ];

  // Filter data based on search query
  const getFilteredData = () => {
    if (activeTab === 'Category Wise') {
      if (!searchQuery) return categoryLevelData;
      return categoryLevelData.filter(item => 
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.categoryId.toLowerCase().includes(searchQuery.toLowerCase())
      );
    } else if (activeTab === 'Brand Wise') {
      if (!searchQuery) return brandLevelData;
      return brandLevelData.filter(item => 
        item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.brandId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    } else if (activeTab === 'Product Wise') {
      if (!searchQuery) return productLevelData;
      return productLevelData.filter(item => 
        item.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.productId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    } else if (activeTab === 'Distributor Wise') {
      if (!searchQuery) return distributorLevelData;
      return distributorLevelData.filter(item => 
        item.distributorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.distributorBrId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.distributorExternalId.toLowerCase().includes(searchQuery.toLowerCase())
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
    <>
      <AnimatePresence>
        {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="sales-performance-primary-backdrop"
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
            key="sales-performance-primary-content"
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
                  Sales Performance (Primary)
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
                  onClick={() => setActiveTab('Category Wise')}
                  className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                    activeTab === 'Category Wise' 
                      ? 'text-[#333] font-medium' 
                      : 'text-[#4f4f4f] font-normal'
                  }`}
                >
                  Category Wise
                  {activeTab === 'Category Wise' && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#333]" />
                  )}
                </button>
                <button 
                  onClick={() => setActiveTab('Brand Wise')}
                  className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                    activeTab === 'Brand Wise' 
                      ? 'text-[#333] font-medium' 
                      : 'text-[#4f4f4f] font-normal'
                  }`}
                >
                  Brand Wise
                  {activeTab === 'Brand Wise' && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#333]" />
                  )}
                </button>
                <button 
                  onClick={() => setActiveTab('Product Wise')}
                  className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                    activeTab === 'Product Wise' 
                      ? 'text-[#333] font-medium' 
                      : 'text-[#4f4f4f] font-normal'
                  }`}
                >
                  Product Wise
                  {activeTab === 'Product Wise' && (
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
                      activeTab === 'Category Wise'
                        ? 'Search by Category Name or ID...'
                        : activeTab === 'Brand Wise'
                        ? 'Search by Brand, Category...'
                        : activeTab === 'Distributor Wise'
                        ? 'Search by Distributor Name, ID...'
                        : 'Search by Product, Brand, Category...'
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

                  {/* Product Filter - Bottom Sheet (Only for Brand Wise, Product Wise, and Distributor Wise, NOT for Category Wise) */}
                  {(activeTab === 'Brand Wise' || activeTab === 'Product Wise' || activeTab === 'Distributor Wise') && (
                    <ResponsiveModal open={isProductFilterOpen} onOpenChange={(open) => {
                      setIsProductFilterOpen(open);
                      if (open) {
                        setTempProductOptions(selectedProductOptions);
                      }
                    }}>
                      <ResponsiveModalTrigger asChild>
                        <button className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-colors whitespace-nowrap touch-manipulation active:scale-95 ${
                          selectedProductOptions.length > 0
                            ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095da]'
                            : 'bg-white border border-[#e4e7eb] hover:bg-gray-50'
                        }`}>
                          <div className={`w-3.5 h-3.5 ${selectedProductOptions.length > 0 ? '[--fill-0:#0095da]' : '[--fill-0:#666]'}`}>
                            <FilterIcon />
                          </div>
                          <span className={`text-[12px] font-medium ${
                            selectedProductOptions.length > 0 ? 'text-[#0095da]' : 'text-[#4f4f4f]'
                          }`}>Product</span>
                          {selectedProductOptions.length > 0 && (
                            <span className="bg-[#0095da] text-white text-[10px] px-1.5 py-0.5 rounded-full">
                              {selectedProductOptions.length}
                            </span>
                          )}
                        </button>
                      </ResponsiveModalTrigger>
                      <ResponsiveModalContent>
                        <div className="mx-auto w-full max-w-lg">
                          <ResponsiveModalHeader>
                            <ResponsiveModalTitle>Filter Product</ResponsiveModalTitle>
                            <ResponsiveModalDescription>Select product attributes and options to filter.</ResponsiveModalDescription>
                          </ResponsiveModalHeader>
                          <div className="flex flex-col h-[400px]">
                            <div className="flex flex-1 overflow-hidden">
                              {/* Left Side - Attributes (Only Category and Brand, NO SKU) */}
                              <div className="w-1/3 border-r border-gray-200 overflow-y-auto">
                                {Object.keys(productAttributeOptions).map((attr) => (
                                  <button
                                    key={attr}
                                    onClick={() => setSelectedProductAttribute(attr)}
                                    className={`w-full text-left px-4 py-3 text-[13px] font-medium transition-colors ${
                                      selectedProductAttribute === attr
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
                                  {productAttributeOptions[selectedProductAttribute]?.map((option) => {
                                    const isSelected = tempProductOptions.includes(option);
                                    return (
                                      <div
                                        key={option}
                                        onClick={() => {
                                          setTempProductOptions(prev =>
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
                                setSelectedProductOptions(tempProductOptions);
                                setIsProductFilterOpen(false);
                                if (tempProductOptions.length > 0) {
                                  toast.success('Product filter applied!');
                                }
                              }}
                              className="w-full bg-[#0095DA] hover:bg-[#0086C9]"
                            >
                              Apply
                            </Button>
                            <Button
                              onClick={() => {
                                setTempProductOptions([]);
                                setSelectedProductOptions([]);
                                setIsProductFilterOpen(false);
                                toast.info('Product filter reset');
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
                  )}

                  {/* Share Button - Only for Category Wise */}
                  {activeTab === 'Category Wise' && (
                    <button 
                      onClick={() => setIsShareDrawerOpen(true)}
                      className="h-[32px] bg-white border border-[#e4e7eb] rounded-[10px] px-3 flex items-center gap-2 transition-colors hover:bg-gray-50 whitespace-nowrap shrink-0"
                    >
                      <Share2 className="w-3.5 h-3.5 text-[#4f4f4f]" />
                      <span className="text-[12px] font-medium text-[#4f4f4f]">Share</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Table Content Area */}
              <div className="px-4 py-4">
                {activeTab === 'Category Wise' && (
                  <div ref={categoryTableRef} className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
                    <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                            <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px] border-r border-[#e4e7eb]">Category</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">LMTD Order Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Value Trend</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">LMTD Dispatch Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Value Trend</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">LMTD Order Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Volume Trend</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">LMTD Dispatch Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Volume Trend</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Count</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Count</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Category ID</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredData.map((item: any, index: number) => (
                            <tr key={item.categoryId} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                              <td className={`sticky left-0 z-10 px-3 py-4 whitespace-nowrap border-r border-[#e4e7eb] ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                <span className="text-[14px] font-medium text-[#333]">{item.category}</span>
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f0f9ff]">₹{(item.orderValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">₹{(item.lmtdOrderValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 whitespace-nowrap">{renderTrend(item.orderValue, item.lmtdOrderValue)}</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">₹{(item.dispatchValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">₹{(item.lmtdDispatchValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 whitespace-nowrap">{renderTrend(item.dispatchValue, item.lmtdDispatchValue)}</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f0f9ff]">{item.orderVolume.toLocaleString()}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">{item.lmtdOrderVolume.toLocaleString()}</td>
                              <td className="px-3 py-4 whitespace-nowrap">{renderTrend(item.orderVolume, item.lmtdOrderVolume)}</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">{item.dispatchVolume.toLocaleString()}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">{item.lmtdDispatchVolume.toLocaleString()}</td>
                              <td className="px-3 py-4 whitespace-nowrap">{renderTrend(item.dispatchVolume, item.lmtdDispatchVolume)}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#666] whitespace-nowrap">{item.orderCount}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#666] whitespace-nowrap">{item.dispatchCount}</td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[14px] text-[#666]">{item.categoryId}</span>
                                  <button onClick={() => copyToClipboard(item.categoryId, 'Category ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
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

                {activeTab === 'Brand Wise' && (
                  <div className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
                    <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                            <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px] border-r border-[#e4e7eb]">Brand</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">Category</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">LMTD Order Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Value Trend</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">LMTD Dispatch Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Value Trend</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">LMTD Order Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Volume Trend</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">LMTD Dispatch Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Volume Trend</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Count</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Count</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Brand ID</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredData.map((item: any, index: number) => (
                            <tr key={item.brandId} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                              <td className={`sticky left-0 z-10 px-3 py-4 whitespace-nowrap border-r border-[#e4e7eb] ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                <span className="text-[14px] font-medium text-[#333]">{item.brand}</span>
                              </td>
                              <td className="px-3 py-4 text-[14px] text-[#666] whitespace-nowrap">{item.category}</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f0f9ff]">₹{(item.orderValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">₹{(item.lmtdOrderValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 whitespace-nowrap">{renderTrend(item.orderValue, item.lmtdOrderValue)}</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">₹{(item.dispatchValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">₹{(item.lmtdDispatchValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 whitespace-nowrap">{renderTrend(item.dispatchValue, item.lmtdDispatchValue)}</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f0f9ff]">{item.orderVolume.toLocaleString()}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">{item.lmtdOrderVolume.toLocaleString()}</td>
                              <td className="px-3 py-4 whitespace-nowrap">{renderTrend(item.orderVolume, item.lmtdOrderVolume)}</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">{item.dispatchVolume.toLocaleString()}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">{item.lmtdDispatchVolume.toLocaleString()}</td>
                              <td className="px-3 py-4 whitespace-nowrap">{renderTrend(item.dispatchVolume, item.lmtdDispatchVolume)}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#666] whitespace-nowrap">{item.orderCount}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#666] whitespace-nowrap">{item.dispatchCount}</td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[14px] text-[#666]">{item.brandId}</span>
                                  <button onClick={() => copyToClipboard(item.brandId, 'Brand ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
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

                {activeTab === 'Product Wise' && (
                  <div className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
                    <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                            <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px] border-r border-[#e4e7eb]">Product</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">Brand</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">Category</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">LMTD Order Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Value Trend</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">LMTD Dispatch Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Value Trend</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">LMTD Order Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Volume Trend</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">LMTD Dispatch Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Volume Trend</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Count</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Count</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Product ID</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredData.map((item: any, index: number) => (
                            <tr key={item.productId} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                              <td className={`sticky left-0 z-10 px-3 py-4 whitespace-nowrap border-r border-[#e4e7eb] ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                <span className="text-[14px] font-medium text-[#333]">{item.product}</span>
                              </td>
                              <td className="px-3 py-4 text-[14px] text-[#666] whitespace-nowrap">{item.brand}</td>
                              <td className="px-3 py-4 text-[14px] text-[#666] whitespace-nowrap">{item.category}</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f0f9ff]">₹{(item.orderValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">₹{(item.lmtdOrderValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 whitespace-nowrap">{renderTrend(item.orderValue, item.lmtdOrderValue)}</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">₹{(item.dispatchValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">₹{(item.lmtdDispatchValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 whitespace-nowrap">{renderTrend(item.dispatchValue, item.lmtdDispatchValue)}</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f0f9ff]">{item.orderVolume.toLocaleString()}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">{item.lmtdOrderVolume.toLocaleString()}</td>
                              <td className="px-3 py-4 whitespace-nowrap">{renderTrend(item.orderVolume, item.lmtdOrderVolume)}</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">{item.dispatchVolume.toLocaleString()}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">{item.lmtdDispatchVolume.toLocaleString()}</td>
                              <td className="px-3 py-4 whitespace-nowrap">{renderTrend(item.dispatchVolume, item.lmtdDispatchVolume)}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#666] whitespace-nowrap">{item.orderCount}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#666] whitespace-nowrap">{item.dispatchCount}</td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[14px] text-[#666]">{item.productId}</span>
                                  <button onClick={() => copyToClipboard(item.productId, 'Product ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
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
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">LMTD Order Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Value Trend</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">LMTD Dispatch Value</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Value Trend</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">LMTD Order Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Volume Trend</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">LMTD Dispatch Volume</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Volume Trend</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Order Count</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Dispatch Count</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Distributor BR ID</th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">Distributor External ID</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredData.map((item: any, index: number) => (
                            <tr key={item.distributorBrId} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                              <td className={`sticky left-0 z-10 px-3 py-4 whitespace-nowrap border-r border-[#e4e7eb] ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                <div className="flex items-center gap-2">
                                  <span className="text-[14px] font-medium text-[#333]">{item.distributorName}</span>
                                  <button onClick={() => toast.success('Calling distributor...')} className="p-1 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                    <Phone className="w-3.5 h-3.5 text-[#666] fill-[#666]" />
                                  </button>
                                </div>
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f0f9ff]">₹{(item.orderValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">₹{(item.lmtdOrderValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 whitespace-nowrap">{renderTrend(item.orderValue, item.lmtdOrderValue)}</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">₹{(item.dispatchValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">₹{(item.lmtdDispatchValue / 1000).toFixed(1)}K</td>
                              <td className="px-3 py-4 whitespace-nowrap">{renderTrend(item.dispatchValue, item.lmtdDispatchValue)}</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f0f9ff]">{item.orderVolume.toLocaleString()}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">{item.lmtdOrderVolume.toLocaleString()}</td>
                              <td className="px-3 py-4 whitespace-nowrap">{renderTrend(item.orderVolume, item.lmtdOrderVolume)}</td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">{item.dispatchVolume.toLocaleString()}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">{item.lmtdDispatchVolume.toLocaleString()}</td>
                              <td className="px-3 py-4 whitespace-nowrap">{renderTrend(item.dispatchVolume, item.lmtdDispatchVolume)}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#666] whitespace-nowrap">{item.orderCount}</td>
                              <td className="px-3 py-4 text-[14px] font-medium text-[#666] whitespace-nowrap">{item.dispatchCount}</td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[14px] text-[#666]">{item.distributorBrId}</span>
                                  <button onClick={() => copyToClipboard(item.distributorBrId, 'Distributor BR ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                    <Copy className="w-3 h-3 text-[#666]" />
                                  </button>
                                </div>
                              </td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[14px] text-[#666]">{item.distributorExternalId}</span>
                                  <button onClick={() => copyToClipboard(item.distributorExternalId, 'Distributor External ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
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

      {/* Share Category Table Bottom Sheet */}
      <AnimatePresence>
      {isShareDrawerOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsShareDrawerOpen(false)}
            className="fixed inset-0 bg-black/40 z-[999]"
          />
          
          {/* Bottom Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[24px] z-[1000] shadow-2xl max-h-[90vh] flex flex-col"
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 bg-gray-300 rounded-full" />
            </div>

            {/* Fixed Header */}
            <div className="px-5 pt-2 pb-4 border-b border-gray-100 flex items-start justify-between">
              <div>
                <h3 className="text-[18px] font-semibold text-[#4f4f4f]">Share Category Performance</h3>
                <p className="text-[13px] text-[#828282] mt-1">
                  Share the category-wise sales performance table
                </p>
              </div>
              <button 
                onClick={() => setIsShareDrawerOpen(false)}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors shrink-0 ml-3"
              >
                <X className="w-5 h-5 text-[#828282]" />
              </button>
            </div>

            {/* Preview Section - Scrollable */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <div className="mb-4">
                <p className="text-[12px] font-semibold text-[#828282] tracking-wide">PREVIEW</p>
              </div>

              {/* Category Table Preview */}
              {categoryTableRef.current && (
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                  <div 
                    dangerouslySetInnerHTML={{ __html: categoryTableRef.current.outerHTML }}
                    className="[&_table]:text-[11px] [&_th]:py-2 [&_td]:py-2"
                  />
                </div>
              )}
            </div>

            {/* Action Buttons - Fixed at Bottom */}
            <div className="px-5 pb-6 pt-4 border-t border-gray-100 bg-white">
              <button
                onClick={() => {
                  toast.success('Category performance shared with team!');
                  setIsShareDrawerOpen(false);
                }}
                className="w-full h-[52px] bg-[#0095da] hover:bg-[#0086c4] text-white font-medium text-[15px] rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                Share with team
              </button>
            </div>
          </motion.div>
        </>
      )}
      </AnimatePresence>
    </>
  );
}
