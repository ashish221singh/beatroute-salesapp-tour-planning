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
import userImage from "figma:asset/c7877bd19c9fe2c15eb7a3a98c7635acbd0b7aff.png";
import beatrouteIcon from "figma:asset/4df59cd46712c3020d263f245fcbeebc01c31f6a.png";

interface SellInVsSellOutSecondaryPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SellInVsSellOutSecondaryPage({ isOpen, onClose }: SellInVsSellOutSecondaryPageProps) {
  const [rootTeamData] = React.useState(() => buildTeamHierarchy());
  const [selectedUser, setSelectedUser] = React.useState<TeamMember>(() => rootTeamData[0]);
  const [isTeamSelectionDrawerOpen, setIsTeamSelectionDrawerOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<'Category Wise' | 'Brand Wise' | 'Product Wise' | 'Customer Wise'>('Category Wise');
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
  
  // Product Filter States (merged Category, Brand, Product)
  const [isProductFilterOpen, setIsProductFilterOpen] = React.useState(false);
  const [selectedProductAttribute, setSelectedProductAttribute] = React.useState<string>('Category');
  const [selectedProductOptions, setSelectedProductOptions] = React.useState<string[]>([]);
  const [tempProductOptions, setTempProductOptions] = React.useState<string[]>([]);

  // Customer Filter States
  const [isCustomerFilterOpen, setIsCustomerFilterOpen] = React.useState(false);
  const [selectedCustomerAttribute, setSelectedCustomerAttribute] = React.useState<string>('Type');
  const [selectedCustomerOptions, setSelectedCustomerOptions] = React.useState<string[]>([]);
  const [tempCustomerOptions, setTempCustomerOptions] = React.useState<string[]>([]);

  // Share Drawer State
  const [isShareDrawerOpen, setIsShareDrawerOpen] = React.useState(false);
  const categoryTableRef = React.useRef<HTMLDivElement>(null);
  const brandTableRef = React.useRef<HTMLDivElement>(null);

  // Filter attribute options - Product filter includes Category, Brand, SKU
  const productAttributeOptions: Record<string, string[]> = {
    'Category': ['Beverages', 'Snacks', 'Dairy', 'Frozen Foods', 'Personal Care'],
    'Brand': ['Brand A', 'Brand B', 'Brand C', 'Brand D', 'Brand E'],
    'SKU': ['SKU-100ml', 'SKU-250ml', 'SKU-500ml', 'SKU-1L', 'SKU-2L'],
  };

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

  // Mock data for Customer's Sell-in vs Sell-out
  const allCategoryLevelData = [
    {
      categoryName: 'Beverages',
      dispatchCount: 45,
      dispatchValue: 425000,
      lmtdDispatchValue: 398000,
      dispatchVolume: 8200,
      lmtdDispatchVolume: 7850,
      offtakeCount: 52,
      offtakeValue: 468000,
      lmtdOfftakeValue: 442000,
      offtakeVolume: 9100,
      lmtdOfftakeVolume: 8650,
    },
    {
      categoryName: 'Snacks',
      dispatchCount: 38,
      dispatchValue: 312000,
      lmtdDispatchValue: 295000,
      dispatchVolume: 6500,
      lmtdDispatchVolume: 6100,
      offtakeCount: 42,
      offtakeValue: 345000,
      lmtdOfftakeValue: 320000,
      offtakeVolume: 7200,
      lmtdOfftakeVolume: 6850,
    },
    {
      categoryName: 'Dairy',
      dispatchCount: 55,
      dispatchValue: 498000,
      lmtdDispatchValue: 468000,
      dispatchVolume: 9800,
      lmtdDispatchVolume: 9200,
      offtakeCount: 61,
      offtakeValue: 532000,
      lmtdOfftakeValue: 502000,
      offtakeVolume: 10500,
      lmtdOfftakeVolume: 9950,
    },
  ];

  const allBrandLevelData = [
    {
      brandName: 'Brand A',
      category: 'Beverages',
      dispatchCount: 28,
      dispatchValue: 268000,
      lmtdDispatchValue: 252000,
      dispatchVolume: 5200,
      lmtdDispatchVolume: 4850,
      offtakeCount: 32,
      offtakeValue: 296000,
      lmtdOfftakeValue: 278000,
      offtakeVolume: 5800,
      lmtdOfftakeVolume: 5450,
    },
    {
      brandName: 'Brand B',
      category: 'Snacks',
      dispatchCount: 22,
      dispatchValue: 185000,
      lmtdDispatchValue: 175000,
      dispatchVolume: 3850,
      lmtdDispatchVolume: 3600,
      offtakeCount: 26,
      offtakeValue: 204000,
      lmtdOfftakeValue: 190000,
      offtakeVolume: 4250,
      lmtdOfftakeVolume: 3950,
    },
    {
      brandName: 'Brand C',
      category: 'Dairy',
      dispatchCount: 35,
      dispatchValue: 348000,
      lmtdDispatchValue: 328000,
      dispatchVolume: 6850,
      lmtdDispatchVolume: 6400,
      offtakeCount: 39,
      offtakeValue: 371000,
      lmtdOfftakeValue: 352000,
      offtakeVolume: 7350,
      lmtdOfftakeVolume: 6950,
    },
  ];

  const allProductLevelData = [
    {
      productName: 'SKU-500ml',
      brand: 'Brand A',
      category: 'Beverages',
      dispatchCount: 18,
      dispatchValue: 172000,
      lmtdDispatchValue: 162000,
      dispatchVolume: 3350,
      lmtdDispatchVolume: 3150,
      offtakeCount: 21,
      offtakeValue: 189000,
      lmtdOfftakeValue: 178000,
      offtakeVolume: 3720,
      lmtdOfftakeVolume: 3500,
    },
    {
      productName: 'SKU-250ml',
      brand: 'Brand B',
      category: 'Snacks',
      dispatchCount: 15,
      dispatchValue: 125000,
      lmtdDispatchValue: 118000,
      dispatchVolume: 2600,
      lmtdDispatchVolume: 2450,
      offtakeCount: 17,
      offtakeValue: 138000,
      lmtdOfftakeValue: 130000,
      offtakeVolume: 2875,
      lmtdOfftakeVolume: 2700,
    },
    {
      productName: 'SKU-1L',
      brand: 'Brand C',
      category: 'Dairy',
      dispatchCount: 24,
      dispatchValue: 248000,
      lmtdDispatchValue: 235000,
      dispatchVolume: 4900,
      lmtdDispatchVolume: 4600,
      offtakeCount: 27,
      offtakeValue: 265000,
      lmtdOfftakeValue: 252000,
      offtakeVolume: 5250,
      lmtdOfftakeVolume: 4950,
    },
  ];

  const allCustomerLevelData = [
    {
      customerId: 'CUST-001',
      customerExternalId: 'SAP-10001',
      customerName: 'ABC Retailers',
      customerType: 'Retailer',
      customerSubtype: 'Modern Trade',
      customerClass: 'Premium',
      category: 'Beverages',
      brand: 'Brand A',
      product: 'SKU-500ml',
      region: 'North',
      dispatchCount: 12,
      dispatchValue: 145000,
      lmtdDispatchValue: 138000,
      dispatchVolume: 2800,
      lmtdDispatchVolume: 2650,
      offtakeCount: 14,
      offtakeValue: 162000,
      lmtdOfftakeValue: 152000,
      offtakeVolume: 3100,
      lmtdOfftakeVolume: 2900,
    },
    {
      customerId: 'CUST-002',
      customerExternalId: 'SAP-10002',
      customerName: 'XYZ Distributors',
      customerType: 'Distributor',
      customerSubtype: 'General Trade',
      customerClass: 'Standard',
      category: 'Snacks',
      brand: 'Brand B',
      product: 'SKU-250ml',
      region: 'South',
      dispatchCount: 9,
      dispatchValue: 98000,
      lmtdDispatchValue: 92000,
      dispatchVolume: 1950,
      lmtdDispatchVolume: 1850,
      offtakeCount: 11,
      offtakeValue: 115000,
      lmtdOfftakeValue: 108000,
      offtakeVolume: 2280,
      lmtdOfftakeVolume: 2150,
    },
    {
      customerId: 'CUST-003',
      customerExternalId: 'SAP-10003',
      customerName: 'Metro Stores',
      customerType: 'Wholesaler',
      customerSubtype: 'Modern Trade',
      customerClass: 'Premium',
      category: 'Dairy',
      brand: 'Brand C',
      product: 'SKU-1L',
      region: 'East',
      dispatchCount: 15,
      dispatchValue: 186000,
      lmtdDispatchValue: 175000,
      dispatchVolume: 3400,
      lmtdDispatchVolume: 3200,
      offtakeCount: 17,
      offtakeValue: 198000,
      lmtdOfftakeValue: 188000,
      offtakeVolume: 3650,
      lmtdOfftakeVolume: 3450,
    },
  ];

  // Filter functions
  const filteredCategoryLevelData = React.useMemo(() => {
    let filtered = [...allCategoryLevelData];
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item => 
        item.categoryName.toLowerCase().includes(query)
      );
    }
    
    if (selectedProductOptions.length > 0) {
      filtered = filtered.filter(item => 
        selectedProductOptions.includes(item.categoryName)
      );
    }
    
    return filtered;
  }, [searchQuery, selectedProductOptions]);

  const filteredBrandLevelData = React.useMemo(() => {
    let filtered = [...allBrandLevelData];
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item => 
        item.brandName.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    }
    
    if (selectedProductOptions.length > 0) {
      filtered = filtered.filter(item => 
        selectedProductOptions.includes(item.category) ||
        selectedProductOptions.includes(item.brandName)
      );
    }
    
    return filtered;
  }, [searchQuery, selectedProductOptions]);

  const filteredProductLevelData = React.useMemo(() => {
    let filtered = [...allProductLevelData];
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item => 
        item.productName.toLowerCase().includes(query) ||
        item.brand.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    }
    
    if (selectedProductOptions.length > 0) {
      filtered = filtered.filter(item => 
        selectedProductOptions.includes(item.category) ||
        selectedProductOptions.includes(item.brand) ||
        selectedProductOptions.includes(item.productName)
      );
    }
    
    return filtered;
  }, [searchQuery, selectedProductOptions]);

  const filteredCustomerLevelData = React.useMemo(() => {
    let filtered = [...allCustomerLevelData];
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item => 
        item.customerName.toLowerCase().includes(query) ||
        item.customerExternalId.toLowerCase().includes(query) ||
        item.customerType.toLowerCase().includes(query)
      );
    }
    
    if (selectedProductOptions.length > 0) {
      filtered = filtered.filter(item => 
        selectedProductOptions.includes(item.category) ||
        selectedProductOptions.includes(item.brand) ||
        selectedProductOptions.includes(item.product)
      );
    }

    if (selectedCustomerOptions.length > 0) {
      filtered = filtered.filter(item => {
        const customerKey = selectedCustomerAttribute === 'Type' ? 'customerType' :
                          selectedCustomerAttribute === 'Subtype' ? 'customerSubtype' :
                          'customerClass';
        return selectedCustomerOptions.includes(item[customerKey]);
      });
    }
    
    return filtered;
  }, [searchQuery, selectedProductOptions, selectedCustomerOptions, selectedCustomerAttribute]);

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

  // Calculate dropdown position when opened
  React.useEffect(() => {
    if (isDateDropdownOpen && dateDropdownRef.current && dateButtonRef.current) {
      const buttonRect = dateButtonRef.current.getBoundingClientRect();
      const dropdownWidth = 140;
      const buttonCenter = buttonRect.left + (buttonRect.width / 2);
      const dropdownLeft = buttonCenter - (dropdownWidth / 2);
      
      setDropdownPosition({
        top: buttonRect.bottom + 8,
        left: Math.max(16, dropdownLeft)
      });
    }
  }, [isDateDropdownOpen]);

  // Handle date range selection
  const handleApplyDateRange = () => {
    if (tempDateRange?.from && tempDateRange?.to) {
      setCustomDateRange(tempDateRange);
      setDateFilter('Custom Range');
      setIsCustomDateModalOpen(false);
      toast.success('Custom date range applied');
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="sell-in-vs-sell-out-secondary-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[102] touch-none"
            style={{ touchAction: 'none' }}
          />
          
          {/* Full Screen Page */}
          <motion.div
            key="sell-in-vs-sell-out-secondary-content"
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
                  Customer's Sell-in vs Sell-out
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
                        ? 'Search by Category Name or Region...'
                        : activeTab === 'Brand Wise'
                        ? 'Search by Brand Name or Category...'
                        : activeTab === 'Product Wise'
                        ? 'Search by Product, Brand, or Category...'
                        : 'Search by Customer Name, ID, or Product...'
                    }
                    className="w-full h-[50px] pl-9 pr-3 bg-white border border-[#e0e0e0] rounded-[10px] text-[14px] text-[#333] placeholder:text-[#999] focus:outline-none focus:border-[#0095DA] transition-colors font-['Roboto',sans-serif]"
                  />
                </div>
              </div>

              {/* Filter Chips */}
              <div className="px-4 pt-3 pb-0 bg-[#f9f9f9]">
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
                          <ResponsiveModalDescription>Select product attributes to filter.</ResponsiveModalDescription>
                        </ResponsiveModalHeader>
                        <div className="flex flex-col h-[400px]">
                          <div className="flex flex-1 overflow-hidden">
                            <div className="w-1/3 border-r border-gray-200 overflow-y-auto">
                              {Object.keys(productAttributeOptions).filter(attr => attr !== 'SKU').map((attr) => (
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
                            <div className="flex-1 p-4 overflow-y-auto">
                              <div className="space-y-2">
                                {productAttributeOptions[selectedProductAttribute]?.map((option) => {
                                  const isSelected = tempProductOptions.includes(option);
                                  return (
                                    <div
                                      key={option}
                                      onClick={() => {
                                        setTempProductOptions(prev =>
                                          isSelected ? prev.filter(o => o !== option) : [...prev, option]
                                        );
                                      }}
                                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors active:bg-gray-100"
                                    >
                                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                                        isSelected
                                          ? 'bg-[#0095da] border-[#0095da]'
                                          : 'border-gray-300 bg-white'
                                      }`}>
                                        {isSelected && (
                                          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                                            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                          </svg>
                                        )}
                                      </div>
                                      <span className="text-[14px] text-[#4f4f4f]">{option}</span>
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
                              setSelectedProductOptions(tempProductOptions);
                              setIsProductFilterOpen(false);
                              toast.success('Product filter applied');
                            }}
                            className="w-full h-[50px] bg-[#0095da] hover:bg-[#0086c4] text-[16px] font-medium rounded-xl"
                          >
                            Apply Filter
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

                  {/* Customer Filter - Only in Customer Wise view */}
                  {activeTab === 'Customer Wise' && (
                  <ResponsiveModal open={isCustomerFilterOpen} onOpenChange={setIsCustomerFilterOpen}>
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
                          <ResponsiveModalDescription>Select customer attributes to filter.</ResponsiveModalDescription>
                        </ResponsiveModalHeader>
                        <div className="flex flex-col h-[400px]">
                          <div className="flex flex-1 overflow-hidden">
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
                            <div className="flex-1 p-4 overflow-y-auto">
                              <div className="space-y-2">
                                {customerAttributeOptions[selectedCustomerAttribute]?.map((option) => {
                                  const isSelected = tempCustomerOptions.includes(option);
                                  return (
                                    <div
                                      key={option}
                                      onClick={() => {
                                        setTempCustomerOptions(prev =>
                                          isSelected ? prev.filter(o => o !== option) : [...prev, option]
                                        );
                                      }}
                                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors active:bg-gray-100"
                                    >
                                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                                        isSelected
                                          ? 'bg-[#0095da] border-[#0095da]'
                                          : 'border-gray-300 bg-white'
                                      }`}>
                                        {isSelected && (
                                          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                                            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                          </svg>
                                        )}
                                      </div>
                                      <span className="text-[14px] text-[#4f4f4f]">{option}</span>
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
                  )}
                </div>
              </div>

              {/* Tables */}
              <div className="p-4 pb-8">
                {/* Category Wise Table */}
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
                          {filteredCategoryLevelData.length > 0 ? filteredCategoryLevelData.map((category, index) => (
                            <tr key={index} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                              <td className="sticky left-0 z-10 px-3 py-4 text-[14px] font-medium text-[#333] whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafbfc' }}>
                                {category.categoryName}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(category.dispatchValue / 1000).toFixed(1)}K
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                {category.dispatchVolume.toLocaleString()}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(category.offtakeValue / 1000).toFixed(1)}K
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                {category.offtakeVolume.toLocaleString()}
                              </td>
                            </tr>
                          )) : (
                            <tr>
                              <td colSpan={5} className="px-3 py-8 text-center text-[#999] text-[14px]">
                                No results found
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Brand Wise Table */}
                {activeTab === 'Brand Wise' && (
                  <div ref={brandTableRef} className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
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
                          {filteredBrandLevelData.length > 0 ? filteredBrandLevelData.map((brand, index) => (
                            <tr key={index} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                              <td className="sticky left-0 z-10 px-3 py-4 text-[14px] font-medium text-[#333] whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafbfc' }}>
                                {brand.brandName}
                              </td>
                              <td className="px-3 py-4 text-[14px] text-[#666] whitespace-nowrap">
                                {brand.category}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(brand.dispatchValue / 1000).toFixed(1)}K
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                {brand.dispatchVolume.toLocaleString()}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(brand.offtakeValue / 1000).toFixed(1)}K
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                {brand.offtakeVolume.toLocaleString()}
                              </td>
                            </tr>
                          )) : (
                            <tr>
                              <td colSpan={6} className="px-3 py-8 text-center text-[#999] text-[14px]">
                                No results found
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Product Wise Table */}
                {activeTab === 'Product Wise' && (
                  <div className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
                    <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                            <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[160px] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">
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
                          {filteredProductLevelData.length > 0 ? filteredProductLevelData.map((product, index) => (
                            <tr key={index} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                              <td className="sticky left-0 z-10 px-3 py-4 text-[14px] font-medium text-[#333] whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafbfc' }}>
                                {product.productName}
                              </td>
                              <td className="px-3 py-4 text-[14px] text-[#666] whitespace-nowrap">
                                {product.brand}
                              </td>
                              <td className="px-3 py-4 text-[14px] text-[#666] whitespace-nowrap">
                                {product.category}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(product.dispatchValue / 1000).toFixed(1)}K
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                {product.dispatchVolume.toLocaleString()}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(product.offtakeValue / 1000).toFixed(1)}K
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                {product.offtakeVolume.toLocaleString()}
                              </td>
                            </tr>
                          )) : (
                            <tr>
                              <td colSpan={7} className="px-3 py-8 text-center text-[#999] text-[14px]">
                                No results found
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Customer Wise Table */}
                {activeTab === 'Customer Wise' && (
                  <div className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
                    <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                            <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[180px] border-r border-[#e4e7eb] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">
                              Customer Name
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
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">
                              Customer BR ID
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">
                              Customer External ID
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredCustomerLevelData.length > 0 ? filteredCustomerLevelData.map((customer, index) => (
                            <tr key={index} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                              <td className="sticky left-0 z-10 px-3 py-4 whitespace-nowrap border-r border-[#e4e7eb] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafbfc' }}>
                                <div className="flex items-center gap-2">
                                  <span className="text-[14px] font-medium text-[#333]">{customer.customerName}</span>
                                  <button onClick={() => toast.success('Calling customer...')} className="p-1 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                    <Phone className="w-3.5 h-3.5 text-[#666] fill-[#666]" />
                                  </button>
                                </div>
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(customer.dispatchValue / 1000).toFixed(1)}K
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                {customer.dispatchVolume.toLocaleString()}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(customer.offtakeValue / 1000).toFixed(1)}K
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                {customer.offtakeVolume.toLocaleString()}
                              </td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[14px] text-[#666]">{customer.customerId}</span>
                                  <button
                                    onClick={() => copyToClipboard(customer.customerId, 'Customer BR ID')}
                                    className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95"
                                  >
                                    <Copy className="w-3 h-3 text-[#666]" />
                                  </button>
                                </div>
                              </td>
                              <td className="px-3 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[14px] text-[#666]">{customer.customerExternalId}</span>
                                  <button
                                    onClick={() => copyToClipboard(customer.customerExternalId, 'Customer External ID')}
                                    className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95"
                                  >
                                    <Copy className="w-3 h-3 text-[#666]" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )) : (
                            <tr>
                              <td colSpan={7} className="px-3 py-8 text-center text-[#999] text-[14px]">
                                No results found
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
        )}
      </AnimatePresence>

      {/* Custom Date Range Modal */}
      <AnimatePresence>
        {isCustomDateModalOpen && (
          <ResponsiveModal open={isCustomDateModalOpen} onOpenChange={setIsCustomDateModalOpen}>
            <ResponsiveModalContent>
              <div className="mx-auto w-full max-w-lg">
                <ResponsiveModalHeader>
                  <ResponsiveModalTitle>Select Date Range</ResponsiveModalTitle>
                  <ResponsiveModalDescription>Choose a custom date range for filtering.</ResponsiveModalDescription>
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
                <ResponsiveModalFooter className="flex-col gap-3 pt-2 pb-8 px-4 safe-bottom">
                  <Button
                    onClick={handleApplyDateRange}
                    disabled={!tempDateRange?.from || !tempDateRange?.to}
                    className="w-full h-[50px] bg-[#0095da] hover:bg-[#0086c4] text-[16px] font-medium rounded-xl"
                  >
                    Apply Range
                  </Button>
                  <Button
                    onClick={() => {
                      setTempDateRange(undefined);
                      setIsCustomDateModalOpen(false);
                    }}
                    variant="ghost"
                    className="w-full text-[#828282] hover:text-[#4f4f4f] mb-2"
                  >
                    Cancel
                  </Button>
                </ResponsiveModalFooter>
              </div>
            </ResponsiveModalContent>
          </ResponsiveModal>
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
                <h3 className="text-[18px] font-semibold text-[#4f4f4f]">
                  Share {activeTab === 'Category Wise' ? 'Category' : activeTab === 'Brand Wise' ? 'Brand' : activeTab === 'Product Wise' ? 'Product' : 'Customer'} Performance
                </h3>
                <p className="text-[13px] text-[#828282] mt-1">
                  Share the {activeTab.toLowerCase().replace(' wise', '')}-wise performance table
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
                <p className="text-[#999] mt-1 text-[12px]">Note: Only first 20 rows will be shared</p>
              </div>

              {/* Category/Brand Table Preview */}
              {((activeTab === 'Category Wise' && categoryTableRef.current) || (activeTab === 'Brand Wise' && brandTableRef.current)) && (
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                  {/* User Info Header */}
                  <div className="flex items-center gap-3 px-4 py-3.5 bg-gradient-to-b from-[#f9f9f9] to-white border-b border-gray-200">
                    <img 
                      src={selectedUser.image || userImage} 
                      alt={selectedUser.name}
                      className="w-12 h-12 rounded-full border border-gray-200"
                    />
                    <div>
                      <h4 className="text-[15px] font-semibold text-[#4f4f4f] leading-snug">{selectedUser.name}</h4>
                      <p className="text-[12px] text-[#828282] leading-snug mt-0.5">{selectedUser.role}</p>
                    </div>
                  </div>

                  {/* Table Content */}
                  <div 
                    dangerouslySetInnerHTML={{ 
                      __html: activeTab === 'Category Wise' 
                        ? categoryTableRef.current?.outerHTML || '' 
                        : brandTableRef.current?.outerHTML || '' 
                    }}
                    className="[&_table]:text-[11px] [&_th]:py-2 [&_td]:py-2"
                  />

                  {/* Generated By Footer */}
                  <div className="px-4 py-2.5 bg-[#f9f9f9] border-t border-gray-200">
                    <p className="text-[11px] text-[#999] text-center font-medium tracking-wide flex items-center justify-center gap-1.5">
                      <img src={beatrouteIcon} alt="BeatRoute" className="w-4 h-4" />
                      Generated from BeatRoute
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons - Fixed at Bottom */}
            <div className="px-5 pb-6 pt-4 border-t border-gray-100 bg-white">
              <button
                onClick={() => {
                  toast.success(`${activeTab} performance shared with team!`);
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
