import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { Copy, Search, ChevronDown, X, ChevronsLeft, Phone, Calendar as CalendarIcon, Share2 } from 'lucide-react';
import { format } from 'date-fns';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import FilterIcon from '../../imports/Icon-413-1223';
import { TeamSelectionDrawer } from './TeamSelectionDrawer';
import { buildTeamHierarchy, type TeamMember } from './teamHierarchyData';
import { ResponsiveModal, ResponsiveModalContent, ResponsiveModalHeader, ResponsiveModalTitle, ResponsiveModalDescription, ResponsiveModalFooter, ResponsiveModalTrigger } from './ui/responsive-modal';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import type { DateRange } from 'react-day-picker';
import userImage from "figma:asset/c7877bd19c9fe2c15eb7a3a98c7635acbd0b7aff.png";
import beatrouteIcon from "figma:asset/4df59cd46712c3020d263f245fcbeebc01c31f6a.png";

interface SellInVsSellOutPrimaryPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SellInVsSellOutPrimaryPage({ isOpen, onClose }: SellInVsSellOutPrimaryPageProps) {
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
  
  // Product Filter States (No SKU for Primary)
  const [isProductFilterOpen, setIsProductFilterOpen] = React.useState(false);
  const [selectedProductAttribute, setSelectedProductAttribute] = React.useState<string>('Category');
  const [selectedProductOptions, setSelectedProductOptions] = React.useState<string[]>([]);
  const [tempProductOptions, setTempProductOptions] = React.useState<string[]>([]);

  // Distributor Filter States
  const [isDistributorFilterOpen, setIsDistributorFilterOpen] = React.useState(false);
  const [selectedDistributors, setSelectedDistributors] = React.useState<string[]>([]);
  const [tempDistributors, setTempDistributors] = React.useState<string[]>([]);

  // Share Drawer State
  const [isShareDrawerOpen, setIsShareDrawerOpen] = React.useState(false);
  const categoryTableRef = React.useRef<HTMLDivElement>(null);

  // Filter attribute options - NO SKU for Primary
  const productAttributeOptions: Record<string, string[]> = {
    'Category': ['Beverages', 'Snacks', 'Dairy', 'Frozen Foods', 'Personal Care'],
    'Brand': ['Brand A', 'Brand B', 'Brand C', 'Brand D', 'Brand E'],
  };

  // Distributor options
  const distributorOptions = [
    'Global Beverages Ltd',
    'Snack Foods Inc',
    'Dairy Products Co',
  ];

  // Copy to clipboard function
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast.success(`${label} copied!`);
    }).catch(() => {
      toast.error('Failed to copy');
    });
  };

  // Mock data for Distributor's Sell-in vs Sell-out
  const allDistributorWiseData = [
    {
      distributorId: 'DIST-001',
      distributorBrId: 'DIST-101',
      distributorExternalId: 'SAP-20001',
      distributorName: 'Global Beverages Ltd',
      category: 'Beverages',
      brand: 'Brand A',
      product: 'SKU-500ml',
      dispatchCount: 25,
      dispatchValue: 285000,
      dispatchVolume: 5200,
      offtakeCount: 28,
      offtakeValue: 312000,
      offtakeVolume: 5850,
    },
    {
      distributorId: 'DIST-002',
      distributorBrId: 'DIST-102',
      distributorExternalId: 'SAP-20002',
      distributorName: 'Snack Foods Inc',
      category: 'Snacks',
      brand: 'Brand B',
      product: 'SKU-250ml',
      dispatchCount: 18,
      dispatchValue: 198000,
      dispatchVolume: 3750,
      offtakeCount: 21,
      offtakeValue: 224000,
      offtakeVolume: 4280,
    },
    {
      distributorId: 'DIST-003',
      distributorBrId: 'DIST-103',
      distributorExternalId: 'SAP-20003',
      distributorName: 'Dairy Products Co',
      category: 'Dairy',
      brand: 'Brand C',
      product: 'SKU-1L',
      dispatchCount: 32,
      dispatchValue: 348000,
      dispatchVolume: 6400,
      offtakeCount: 35,
      offtakeValue: 375000,
      offtakeVolume: 6950,
    },
  ];

  const allCategoryWiseData = [
    {
      category: 'Beverages',
      dispatchCount: 85,
      dispatchValue: 825000,
      dispatchVolume: 15400,
      offtakeCount: 92,
      offtakeValue: 898000,
      offtakeVolume: 17200,
    },
    {
      category: 'Snacks',
      dispatchCount: 68,
      dispatchValue: 612000,
      dispatchVolume: 11850,
      offtakeCount: 74,
      offtakeValue: 658000,
      offtakeVolume: 12900,
    },
    {
      category: 'Dairy',
      dispatchCount: 95,
      dispatchValue: 948000,
      dispatchVolume: 18200,
      offtakeCount: 102,
      offtakeValue: 1012000,
      offtakeVolume: 19650,
    },
  ];

  const allBrandWiseData = [
    {
      brand: 'Brand A',
      category: 'Beverages',
      dispatchCount: 52,
      dispatchValue: 518000,
      dispatchVolume: 9800,
      offtakeCount: 58,
      offtakeValue: 568000,
      offtakeVolume: 10900,
    },
    {
      brand: 'Brand B',
      category: 'Snacks',
      dispatchCount: 42,
      dispatchValue: 385000,
      dispatchVolume: 7450,
      offtakeCount: 46,
      offtakeValue: 418000,
      offtakeVolume: 8150,
    },
    {
      brand: 'Brand C',
      category: 'Dairy',
      dispatchCount: 65,
      dispatchValue: 648000,
      dispatchVolume: 12450,
      offtakeCount: 71,
      offtakeValue: 698000,
      offtakeVolume: 13550,
    },
  ];

  const allProductWiseData = [
    {
      product: 'SKU-500ml',
      brand: 'Brand A',
      category: 'Beverages',
      dispatchCount: 35,
      dispatchValue: 348000,
      dispatchVolume: 6650,
      offtakeCount: 39,
      offtakeValue: 382000,
      offtakeVolume: 7450,
    },
    {
      product: 'SKU-250ml',
      brand: 'Brand B',
      category: 'Snacks',
      dispatchCount: 28,
      dispatchValue: 258000,
      dispatchVolume: 5100,
      offtakeCount: 31,
      offtakeValue: 285000,
      offtakeVolume: 5650,
    },
    {
      product: 'SKU-1L',
      brand: 'Brand C',
      category: 'Dairy',
      dispatchCount: 45,
      dispatchValue: 468000,
      dispatchVolume: 9200,
      offtakeCount: 49,
      offtakeValue: 498000,
      offtakeVolume: 9950,
    },
  ];

  // Filter data based on selected filters
  const filterData = <T extends Record<string, any>>(data: T[]): T[] => {
    return data.filter(item => {
      // Product filter
      if (selectedProductOptions.length > 0) {
        const productValue = item[selectedProductAttribute.toLowerCase()];
        if (!selectedProductOptions.includes(productValue)) return false;
      }

      // Search query
      if (searchQuery) {
        const searchLower = searchQuery.toLowerCase();
        return Object.values(item).some(val => 
          String(val).toLowerCase().includes(searchLower)
        );
      }

      return true;
    });
  };

  const filteredDistributorWiseData = filterData(allDistributorWiseData);
  const filteredCategoryWiseData = filterData(allCategoryWiseData);
  const filteredBrandWiseData = filterData(allBrandWiseData);
  const filteredProductWiseData = filterData(allProductWiseData);

  // Handle scroll for sticky header
  React.useEffect(() => {
    const handleScroll = () => {
      if (scrollContainerRef.current) {
        const scrollTop = scrollContainerRef.current.scrollTop;
        setIsSticky(scrollTop > 100);
      }
    };

    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll);
      return () => scrollContainer.removeEventListener('scroll', handleScroll);
    }
  }, []);

  // Handle body scroll lock
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.height = '100%';
      return () => {
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.width = '';
        document.body.style.height = '';
      };
    }
  }, [isOpen]);

  // Date filter options
  const dateOptions = [
    'Today',
    'Yesterday',
    'This Week',
    'Last Week',
    'This Month',
    'Last Month',
    'This Quarter',
    'Last Quarter',
    'This Year',
    'Custom Range'
  ];

  // Handle date dropdown
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dateDropdownRef.current &&
        !dateDropdownRef.current.contains(event.target as Node) &&
        !dateButtonRef.current?.contains(event.target as Node)
      ) {
        setIsDateDropdownOpen(false);
      }
    };

    if (isDateDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isDateDropdownOpen]);

  // Update dropdown position
  React.useEffect(() => {
    if (isDateDropdownOpen && dateButtonRef.current) {
      const rect = dateButtonRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
      });
    }
  }, [isDateDropdownOpen]);

  // Handle custom date range
  const handleApplyCustomDate = () => {
    if (tempDateRange?.from && tempDateRange?.to) {
      setCustomDateRange(tempDateRange);
      const fromDate = format(tempDateRange.from, 'dd MMM yyyy');
      const toDate = format(tempDateRange.to, 'dd MMM yyyy');
      setDateFilter(`${fromDate} - ${toDate}`);
      setIsCustomDateModalOpen(false);
    }
  };

  const handleCancelCustomDate = () => {
    setTempDateRange(customDateRange);
    setIsCustomDateModalOpen(false);
  };

  // Get formatted date display
  const getFormattedDateDisplay = () => {
    if (dateFilter.includes('-')) {
      return dateFilter;
    }
    return dateFilter;
  };

  if (!isOpen) return null;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="sell-in-vs-sell-out-primary-page"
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
                  Distributor's Sell-in vs Sell-out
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
                        ? 'Search by Category Name...'
                        : activeTab === 'Brand Wise'
                        ? 'Search by Brand Name or Category...'
                        : activeTab === 'Product Wise'
                        ? 'Search by Product, Brand, or Category...'
                        : 'Search by Distributor Name, ID...'
                    }
                    className="w-full h-[50px] pl-9 pr-3 bg-white border border-[#e0e0e0] rounded-[10px] text-[14px] text-[#333] placeholder:text-[#999] focus:outline-none focus:border-[#0095DA] transition-colors font-['Roboto',sans-serif]"
                  />
                </div>
              </div>

              {/* Filter Chips */}
              <div className="px-4 pt-3 pb-3 bg-[#f9f9f9]">
                <div className="flex flex-wrap gap-3">
                  {/* Date Filter */}
                  <div className="relative" ref={dateDropdownRef}>
                    <button
                      ref={dateButtonRef}
                      onClick={() => setIsDateDropdownOpen(!isDateDropdownOpen)}
                      className="h-[32px] rounded-[10px] px-3 flex items-center gap-2 bg-[rgba(0,149,218,0.1)] border border-[#0095da] transition-colors whitespace-nowrap touch-manipulation active:scale-95"
                    >
                      <CalendarIcon className="w-3.5 h-3.5 text-[#0095da]" />
                      <span className="text-[12px] font-medium text-[#0095da]">
                        {customDateRange?.from && customDateRange?.to
                          ? `${format(customDateRange.from, 'MMM d')} - ${format(customDateRange.to, 'MMM d')}`
                          : dateFilter
                        }
                      </span>
                    </button>

                    {/* Date Dropdown Menu */}
                    {isDateDropdownOpen && (
                      <div
                        ref={dateMenuRef}
                        className="fixed bg-white rounded-xl shadow-xl border border-[#e4e7eb] py-2 w-56 z-[200]"
                        style={{
                          top: `${dropdownPosition.top}px`,
                          left: `${dropdownPosition.left}px`,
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
                  </div>

                  {/* Product Filter - Hide in Category Wise view */}
                  {activeTab !== 'Category Wise' && (
                    <ResponsiveModal open={isProductFilterOpen} onOpenChange={setIsProductFilterOpen}>
                      <ResponsiveModalTrigger asChild>
                        <button className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-colors whitespace-nowrap touch-manipulation active:scale-95 ${
                          selectedProductOptions.length > 0
                            ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095da]'
                            : 'bg-white border border-[#e4e7eb] hover:bg-gray-50'
                        }`}>
                          <div className={`w-3.5 h-3.5 ${selectedProductOptions.length > 0 ? '[--fill-0:#0095da]' : '[--fill-0:#666]'}`}>
                            <FilterIcon />
                          </div>
                          <span className={`text-[12px] font-medium ${selectedProductOptions.length > 0 ? 'text-[#0095da]' : 'text-[#4f4f4f]'}`}>
                            Product
                          </span>
                          {selectedProductOptions.length > 0 && (
                            <span className="bg-[#0095da] text-white text-[10px] px-1.5 py-0.5 rounded-full">
                              {selectedProductOptions.length}
                            </span>
                          )}
                        </button>
                      </ResponsiveModalTrigger>

                      <ResponsiveModalContent>
                        <ResponsiveModalHeader>
                          <ResponsiveModalTitle>Filter by Product</ResponsiveModalTitle>
                          <ResponsiveModalDescription>Select product attributes to filter the report</ResponsiveModalDescription>
                        </ResponsiveModalHeader>
                        <div className="p-4">
                          <div className="mb-4">
                            <label className="text-[12px] font-medium text-[#666] uppercase tracking-wide mb-2 block">
                              Select Attribute
                            </label>
                            <div className="flex gap-2">
                              {Object.keys(productAttributeOptions).map((attr) => (
                                <button
                                  key={attr}
                                  onClick={() => {
                                    setSelectedProductAttribute(attr);
                                    setTempProductOptions([]);
                                  }}
                                  className={`px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                                    selectedProductAttribute === attr
                                      ? 'bg-[#0095DA] text-white'
                                      : 'bg-[#f0f0f0] text-[#333] hover:bg-[#e0e0e0]'
                                  }`}
                                >
                                  {attr}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <label className="text-[12px] font-medium text-[#666] uppercase tracking-wide mb-2 block">
                              Select Options
                            </label>
                            <div className="space-y-2">
                              {productAttributeOptions[selectedProductAttribute].map((option) => (
                                <label
                                  key={option}
                                  className="flex items-center gap-3 p-3 bg-[#f8f9fa] rounded-lg cursor-pointer hover:bg-[#e9ecef] transition-colors"
                                >
                                  <input
                                    type="checkbox"
                                    checked={tempProductOptions.includes(option)}
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setTempProductOptions([...tempProductOptions, option]);
                                      } else {
                                        setTempProductOptions(tempProductOptions.filter(o => o !== option));
                                      }
                                    }}
                                    className="w-4 h-4 rounded border-gray-300 text-[#0095DA] focus:ring-[#0095DA]"
                                  />
                                  <span className="text-[13px] text-[#333]">{option}</span>
                                </label>
                              ))}
                            </div>
                          </div>
                        </div>
                        <ResponsiveModalFooter>
                          <Button
                            variant="outline"
                            onClick={() => {
                              setTempProductOptions([]);
                              setSelectedProductOptions([]);
                              setIsProductFilterOpen(false);
                            }}
                          >
                            Clear
                          </Button>
                          <Button
                            onClick={() => {
                              setSelectedProductOptions(tempProductOptions);
                              setIsProductFilterOpen(false);
                            }}
                          >
                            Apply
                          </Button>
                        </ResponsiveModalFooter>
                      </ResponsiveModalContent>
                    </ResponsiveModal>
                  )}

                  {/* Distributor Filter - Only for Distributor Wise */}
                  {activeTab === 'Distributor Wise' && (
                    <ResponsiveModal open={isDistributorFilterOpen} onOpenChange={setIsDistributorFilterOpen}>
                      <ResponsiveModalTrigger asChild>
                        <button className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-colors whitespace-nowrap touch-manipulation active:scale-95 ${
                          selectedDistributors.length > 0
                            ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095da]'
                            : 'bg-white border border-[#e4e7eb] hover:bg-gray-50'
                        }`}>
                          <div className={`w-3.5 h-3.5 ${selectedDistributors.length > 0 ? '[--fill-0:#0095da]' : '[--fill-0:#666]'}`}>
                            <FilterIcon />
                          </div>
                          <span className={`text-[12px] font-medium ${selectedDistributors.length > 0 ? 'text-[#0095da]' : 'text-[#4f4f4f]'}`}>
                            Distributor
                          </span>
                          {selectedDistributors.length > 0 && (
                            <span className="bg-[#0095da] text-white text-[10px] px-1.5 py-0.5 rounded-full">
                              {selectedDistributors.length}
                            </span>
                          )}
                        </button>
                      </ResponsiveModalTrigger>

                      <ResponsiveModalContent>
                        <div className="mx-auto w-full max-w-lg">
                          <ResponsiveModalHeader>
                            <ResponsiveModalTitle>Filter Distributor</ResponsiveModalTitle>
                            <ResponsiveModalDescription>Select distributors to filter.</ResponsiveModalDescription>
                          </ResponsiveModalHeader>
                          <div className="flex flex-col h-[400px]">
                            <div className="flex-1 p-4 overflow-y-auto">
                              <div className="space-y-2">
                                {distributorOptions.map((distributor) => {
                                  const isSelected = tempDistributors.includes(distributor);
                                  return (
                                    <div
                                      key={distributor}
                                      onClick={() => {
                                        setTempDistributors(prev =>
                                          prev.includes(distributor)
                                            ? prev.filter(d => d !== distributor)
                                            : [...prev, distributor]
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
                                        {distributor}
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
                          <ResponsiveModalFooter>
                            <Button
                              onClick={() => {
                                setSelectedDistributors(tempDistributors);
                                setIsDistributorFilterOpen(false);
                                if (tempDistributors.length > 0) {
                                  toast.success('Distributor filter applied!');
                                }
                              }}
                              className="w-full bg-[#0095DA] hover:bg-[#0086C9]"
                            >
                              Apply
                            </Button>
                            <Button
                              onClick={() => {
                                setTempDistributors([]);
                                setSelectedDistributors([]);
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
                  )}
                </div>
              </div>

              {/* Table Content */}
              <div className="p-4 pb-6">
                {activeTab === 'Category Wise' && (
                  <div ref={categoryTableRef} className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
                    <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                            <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">
                              Category
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">
                              Sell-In Value
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Sell-In Volume
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Sell-Out Value
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Sell-Out Volume
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredCategoryWiseData.map((item, index) => (
                            <tr key={index} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                              <td className="sticky left-0 z-10 px-3 py-4 text-[14px] font-medium text-[#333] whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafbfc' }}>
                                {item.category}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(item.dispatchValue / 1000).toFixed(1)}K
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                {item.dispatchVolume.toLocaleString()}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(item.offtakeValue / 1000).toFixed(1)}K
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                {item.offtakeVolume.toLocaleString()}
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
                              <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">
                                Brand
                              </th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                                Category
                              </th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">
                                Sell-In Value
                              </th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                                Sell-In Volume
                              </th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                                Sell-Out Value
                              </th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                                Sell-Out Volume
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredBrandWiseData.map((item, index) => (
                              <tr key={index} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                <td className="sticky left-0 z-10 px-3 py-4 text-[14px] font-medium text-[#333] whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafbfc' }}>
                                  {item.brand}
                                </td>
                                <td className="px-3 py-4 text-[14px] text-[#666] whitespace-nowrap">
                                  {item.category}
                                </td>
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                  ₹{(item.dispatchValue / 1000).toFixed(1)}K
                                </td>
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                  {(item.dispatchVolume / 1000).toFixed(1)}K
                                </td>
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                  ₹{(item.offtakeValue / 1000).toFixed(1)}K
                                </td>
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                  {(item.offtakeVolume / 1000).toFixed(1)}K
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
                              <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">
                                Product
                              </th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                                Brand
                              </th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                                Category
                              </th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">
                                Sell-In Value
                              </th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                                Sell-In Volume
                              </th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                                Sell-Out Value
                              </th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                                Sell-Out Volume
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredProductWiseData.map((item, index) => (
                              <tr key={index} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                <td className="sticky left-0 z-10 px-3 py-4 text-[14px] font-medium text-[#333] whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafbfc' }}>
                                  {item.product}
                                </td>
                                <td className="px-3 py-4 text-[14px] text-[#666] whitespace-nowrap">
                                  {item.brand}
                                </td>
                                <td className="px-3 py-4 text-[14px] text-[#666] whitespace-nowrap">
                                  {item.category}
                                </td>
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                  ₹{(item.dispatchValue / 1000).toFixed(1)}K
                                </td>
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                  {(item.dispatchVolume / 1000).toFixed(1)}K
                                </td>
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                  ₹{(item.offtakeValue / 1000).toFixed(1)}K
                                </td>
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                  {(item.offtakeVolume / 1000).toFixed(1)}K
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
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Sell-In Value</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">Sell-In Volume</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">Sell-Out Value</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">Sell-Out Volume</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Distributor BR ID</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">Distributor External ID</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredDistributorWiseData.map((item, index) => (
                              <tr key={index} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                <td className={`sticky left-0 z-10 px-3 py-4 whitespace-nowrap border-r border-[#e4e7eb] ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                  <div className="flex items-center gap-2">
                                    <span className="text-[14px] font-medium text-[#333]">{item.distributorName}</span>
                                    <button onClick={() => toast.success('Calling distributor...')} className="p-1 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                      <Phone className="w-3.5 h-3.5 text-[#666] fill-[#666]" />
                                    </button>
                                  </div>
                                </td>
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">₹{(item.dispatchValue / 1000).toFixed(1)}K</td>
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">{item.dispatchVolume.toLocaleString()}</td>
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">₹{(item.offtakeValue / 1000).toFixed(1)}K</td>
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">{item.offtakeVolume.toLocaleString()}</td>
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

                {/* Bottom padding for safe area */}
                <div className="h-6" />
              </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Team Selection Drawer */}
      <TeamSelectionDrawer
        isOpen={isTeamSelectionDrawerOpen}
        onClose={() => setIsTeamSelectionDrawerOpen(false)}
        selectedUser={selectedUser}
        onSelectUser={setSelectedUser}
        rootTeamData={rootTeamData}
      />

      {/* Custom Date Range Modal */}
      <ResponsiveModal open={isCustomDateModalOpen} onOpenChange={setIsCustomDateModalOpen}>
        <ResponsiveModalContent>
          <ResponsiveModalHeader>
            <ResponsiveModalTitle>Select Custom Date Range</ResponsiveModalTitle>
            <ResponsiveModalDescription>
              Choose a start and end date for your custom range
            </ResponsiveModalDescription>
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
            <Button variant="outline" onClick={handleCancelCustomDate}>
              Cancel
            </Button>
            <Button 
              onClick={handleApplyCustomDate}
              disabled={!tempDateRange?.from || !tempDateRange?.to}
            >
              Apply
            </Button>
          </ResponsiveModalFooter>
        </ResponsiveModalContent>
      </ResponsiveModal>

      {/* Product Filter Drawer */}
      <AnimatePresence>
        {isProductFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-[120]"
              onClick={() => setIsProductFilterOpen(false)}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed bottom-0 left-0 right-0 z-[121] bg-white rounded-t-[20px] max-h-[80vh] flex flex-col"
            >
              <div className="px-4 py-4 border-b border-[#e4e7eb] flex items-center justify-between shrink-0">
                <h3 className="text-[16px] font-semibold text-[#1a1a1a]">Filter by Product</h3>
                <button
                  onClick={() => setIsProductFilterOpen(false)}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto">
                <div className="p-4">
                  <div className="mb-4">
                    <label className="text-[12px] font-medium text-[#666] uppercase tracking-wide mb-2 block">
                      Select Attribute
                    </label>
                    <div className="flex gap-2">
                      {Object.keys(productAttributeOptions).map((attr) => (
                        <button
                          key={attr}
                          onClick={() => {
                            setSelectedProductAttribute(attr);
                            setTempProductOptions([]);
                          }}
                          className={`px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                            selectedProductAttribute === attr
                              ? 'bg-[#0095DA] text-white'
                              : 'bg-[#f0f0f0] text-[#333] hover:bg-[#e0e0e0]'
                          }`}
                        >
                          {attr}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[12px] font-medium text-[#666] uppercase tracking-wide mb-2 block">
                      Select Options
                    </label>
                    <div className="space-y-2">
                      {productAttributeOptions[selectedProductAttribute].map((option) => (
                        <label
                          key={option}
                          className="flex items-center gap-3 p-3 bg-[#f8f9fa] rounded-lg cursor-pointer hover:bg-[#e9ecef] transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={tempProductOptions.includes(option)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setTempProductOptions([...tempProductOptions, option]);
                              } else {
                                setTempProductOptions(tempProductOptions.filter(o => o !== option));
                              }
                            }}
                            className="w-4 h-4 rounded border-gray-300 text-[#0095DA] focus:ring-[#0095DA]"
                          />
                          <span className="text-[13px] text-[#333]">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-4 py-3 border-t border-[#e4e7eb] flex gap-2 shrink-0">
                <button
                  onClick={() => {
                    setTempProductOptions([]);
                    setSelectedProductOptions([]);
                    setIsProductFilterOpen(false);
                  }}
                  className="flex-1 px-4 py-2.5 bg-[#f0f0f0] text-[#333] rounded-lg text-[13px] font-medium hover:bg-[#e0e0e0] transition-colors"
                >
                  Clear
                </button>
                <button
                  onClick={() => {
                    setSelectedProductOptions(tempProductOptions);
                    setIsProductFilterOpen(false);
                  }}
                  className="flex-1 px-4 py-2.5 bg-[#0095DA] text-white rounded-lg text-[13px] font-medium hover:bg-[#007bb5] transition-colors"
                >
                  Apply
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Share Drawer */}
      <AnimatePresence>
        {isShareDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-[120]"
              onClick={() => setIsShareDrawerOpen(false)}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed bottom-0 left-0 right-0 z-[121] bg-white rounded-t-[20px]"
            >
              <div className="px-4 py-4 border-b border-[#e4e7eb]">
                <h3 className="text-[16px] font-semibold text-[#1a1a1a]">Share Report</h3>
              </div>
              <div className="p-4 space-y-2">
                <button className="w-full flex items-center gap-3 p-3 hover:bg-[#f8f9fa] rounded-lg transition-colors">
                  <div className="w-10 h-10 bg-[#0095DA] rounded-full flex items-center justify-center">
                    <Share2 className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-[14px] text-[#333]">Share as PDF</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 hover:bg-[#f8f9fa] rounded-lg transition-colors">
                  <div className="w-10 h-10 bg-[#10b981] rounded-full flex items-center justify-center">
                    <Share2 className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-[14px] text-[#333]">Share as Excel</span>
                </button>
              </div>
              <div className="p-4 pt-2">
                <button
                  onClick={() => setIsShareDrawerOpen(false)}
                  className="w-full px-4 py-3 bg-[#f0f0f0] text-[#333] rounded-lg text-[14px] font-medium hover:bg-[#e0e0e0] transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}