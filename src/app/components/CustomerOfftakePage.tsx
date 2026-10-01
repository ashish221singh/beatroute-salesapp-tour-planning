import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { Copy, Search, ChevronDown, X, ChevronsLeft, Phone, Calendar as CalendarIcon } from 'lucide-react';
import { format, differenceInDays } from 'date-fns';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import FilterIcon from '../../imports/Icon-413-1223';
import { TeamSelectionDrawer } from './TeamSelectionDrawer';
import { buildTeamHierarchy, type TeamMember } from './teamHierarchyData';
import { ResponsiveModal, ResponsiveModalContent, ResponsiveModalHeader, ResponsiveModalTitle, ResponsiveModalDescription, ResponsiveModalFooter, ResponsiveModalTrigger } from './ui/responsive-modal';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import type { DateRange } from 'react-day-picker';

interface CustomerOfftakePageProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export function CustomerOfftakePage({ isOpen, onClose, title = "Customer's Offtake (Tertiary)" }: CustomerOfftakePageProps) {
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

  // Mock data for Customer Offtake (Tertiary) - LMTD fields removed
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
      offtakeReported: 45,
      onCustomers: 38,
      totalValue: 285000,
      totalVolume: 5400,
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
      offtakeReported: 52,
      onCustomers: 45,
      totalValue: 312000,
      totalVolume: 6200,
    },
    {
      customerId: 'CUST-003',
      customerExternalId: 'SAP-10003',
      customerName: 'Metro Stores',
      customerType: 'Retailer',
      customerSubtype: 'Modern Trade',
      customerClass: 'Premium',
      category: 'Dairy',
      brand: 'Brand C',
      product: 'SKU-1L',
      region: 'East',
      offtakeReported: 38,
      onCustomers: 32,
      totalValue: 245000,
      totalVolume: 4600,
    },
    {
      customerId: 'CUST-004',
      customerExternalId: 'SAP-10004',
      customerName: 'City Mart',
      customerType: 'Wholesaler',
      customerSubtype: 'E-commerce',
      customerClass: 'Standard',
      category: 'Beverages',
      brand: 'Brand A',
      product: 'SKU-2L',
      region: 'West',
      offtakeReported: 41,
      onCustomers: 35,
      totalValue: 268000,
      totalVolume: 5100,
    },
    {
      customerId: 'CUST-005',
      customerExternalId: 'SAP-10005',
      customerName: 'Super Bazaar',
      customerType: 'Retailer',
      customerSubtype: 'General Trade',
      customerClass: 'Value',
      category: 'Personal Care',
      brand: 'Brand D',
      product: 'SKU-100ml',
      region: 'North',
      offtakeReported: 35,
      onCustomers: 28,
      totalValue: 198000,
      totalVolume: 3850,
    },
    {
      customerId: 'CUST-006',
      customerExternalId: 'SAP-10006',
      customerName: 'Fresh Mart',
      customerType: 'Direct',
      customerSubtype: 'Institution',
      customerClass: 'Economy',
      category: 'Frozen Foods',
      brand: 'Brand E',
      product: 'SKU-500ml',
      region: 'South',
      offtakeReported: 29,
      onCustomers: 24,
      totalValue: 175000,
      totalVolume: 3400,
    },
    {
      customerId: 'CUST-007',
      customerExternalId: 'SAP-10007',
      customerName: 'Prime Stores',
      customerType: 'Retailer',
      customerSubtype: 'Modern Trade',
      customerClass: 'Premium',
      category: 'Beverages',
      brand: 'Brand A',
      product: 'SKU-1L',
      region: 'East',
      offtakeReported: 48,
      onCustomers: 42,
      totalValue: 295000,
      totalVolume: 5800,
    },
    {
      customerId: 'CUST-008',
      customerExternalId: 'SAP-10008',
      customerName: 'Quick Shop',
      customerType: 'Wholesaler',
      customerSubtype: 'General Trade',
      customerClass: 'Standard',
      category: 'Snacks',
      brand: 'Brand B',
      product: 'SKU-250ml',
      region: 'West',
      offtakeReported: 32,
      onCustomers: 27,
      totalValue: 212000,
      totalVolume: 4100,
    },
  ];

  // Category Level Aggregation
  const allCategoryLevelData = React.useMemo(() => {
    // First filter customer data by customer attributes
    let filteredCustomerData = allCustomerLevelData;
    
    if (selectedCustomerOptions.length > 0) {
      filteredCustomerData = allCustomerLevelData.filter(item => {
        if (selectedCustomerAttribute === 'Type') {
          return selectedCustomerOptions.includes(item.customerType);
        } else if (selectedCustomerAttribute === 'Subtype') {
          return selectedCustomerOptions.includes(item.customerSubtype);
        } else if (selectedCustomerAttribute === 'Class') {
          return selectedCustomerOptions.includes(item.customerClass);
        }
        return true;
      });
    }
    
    const categoryMap = new Map<string, {
      categoryName: string;
      offtakeReported: number;
      onCustomers: number;
      totalValue: number;
      totalVolume: number;
    }>();

    filteredCustomerData.forEach(item => {
      const existing = categoryMap.get(item.category);
      if (existing) {
        existing.offtakeReported += item.offtakeReported;
        existing.onCustomers += item.onCustomers;
        existing.totalValue += item.totalValue;
        existing.totalVolume += item.totalVolume;
      } else {
        categoryMap.set(item.category, {
          categoryName: item.category,
          offtakeReported: item.offtakeReported,
          onCustomers: item.onCustomers,
          totalValue: item.totalValue,
          totalVolume: item.totalVolume,
        });
      }
    });

    return Array.from(categoryMap.values());
  }, [selectedCustomerOptions, selectedCustomerAttribute]);

  // Brand Level Aggregation
  const allBrandLevelData = React.useMemo(() => {
    // First filter customer data by customer attributes
    let filteredCustomerData = allCustomerLevelData;
    
    if (selectedCustomerOptions.length > 0) {
      filteredCustomerData = allCustomerLevelData.filter(item => {
        if (selectedCustomerAttribute === 'Type') {
          return selectedCustomerOptions.includes(item.customerType);
        } else if (selectedCustomerAttribute === 'Subtype') {
          return selectedCustomerOptions.includes(item.customerSubtype);
        } else if (selectedCustomerAttribute === 'Class') {
          return selectedCustomerOptions.includes(item.customerClass);
        }
        return true;
      });
    }
    
    const brandMap = new Map<string, {
      brandName: string;
      category: string;
      offtakeReported: number;
      onCustomers: number;
      totalValue: number;
      totalVolume: number;
    }>();

    filteredCustomerData.forEach(item => {
      const key = `${item.brand}-${item.category}`;
      const existing = brandMap.get(key);
      if (existing) {
        existing.offtakeReported += item.offtakeReported;
        existing.onCustomers += item.onCustomers;
        existing.totalValue += item.totalValue;
        existing.totalVolume += item.totalVolume;
      } else {
        brandMap.set(key, {
          brandName: item.brand,
          category: item.category,
          offtakeReported: item.offtakeReported,
          onCustomers: item.onCustomers,
          totalValue: item.totalValue,
          totalVolume: item.totalVolume,
        });
      }
    });

    return Array.from(brandMap.values());
  }, [selectedCustomerOptions, selectedCustomerAttribute]);

  // Product Level Aggregation
  const allProductLevelData = React.useMemo(() => {
    // First filter customer data by customer attributes
    let filteredCustomerData = allCustomerLevelData;
    
    if (selectedCustomerOptions.length > 0) {
      filteredCustomerData = allCustomerLevelData.filter(item => {
        if (selectedCustomerAttribute === 'Type') {
          return selectedCustomerOptions.includes(item.customerType);
        } else if (selectedCustomerAttribute === 'Subtype') {
          return selectedCustomerOptions.includes(item.customerSubtype);
        } else if (selectedCustomerAttribute === 'Class') {
          return selectedCustomerOptions.includes(item.customerClass);
        }
        return true;
      });
    }
    
    const productMap = new Map<string, {
      productName: string;
      brand: string;
      category: string;
      offtakeReported: number;
      onCustomers: number;
      totalValue: number;
      totalVolume: number;
    }>();

    filteredCustomerData.forEach(item => {
      const key = `${item.product}-${item.brand}-${item.category}`;
      const existing = productMap.get(key);
      if (existing) {
        existing.offtakeReported += item.offtakeReported;
        existing.onCustomers += item.onCustomers;
        existing.totalValue += item.totalValue;
        existing.totalVolume += item.totalVolume;
      } else {
        productMap.set(key, {
          productName: item.product,
          brand: item.brand,
          category: item.category,
          offtakeReported: item.offtakeReported,
          onCustomers: item.onCustomers,
          totalValue: item.totalValue,
          totalVolume: item.totalVolume,
        });
      }
    });

    return Array.from(productMap.values());
  }, [selectedCustomerOptions, selectedCustomerAttribute]);

  // Apply search filter
  const filteredCategoryLevelData = React.useMemo(() => {
    if (!searchQuery.trim()) return allCategoryLevelData;
    const query = searchQuery.toLowerCase();
    return allCategoryLevelData.filter(item =>
      item.categoryName.toLowerCase().includes(query)
    );
  }, [allCategoryLevelData, searchQuery]);

  const filteredBrandLevelData = React.useMemo(() => {
    let filtered = allBrandLevelData;

    // Apply product filter
    if (selectedProductOptions.length > 0) {
      filtered = filtered.filter(item => {
        if (selectedProductAttribute === 'Category') {
          return selectedProductOptions.includes(item.category);
        } else if (selectedProductAttribute === 'Brand') {
          return selectedProductOptions.includes(item.brandName);
        }
        return true;
      });
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item =>
        item.brandName.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [allBrandLevelData, selectedProductOptions, selectedProductAttribute, searchQuery]);

  const filteredProductLevelData = React.useMemo(() => {
    let filtered = allProductLevelData;

    // Apply product filter
    if (selectedProductOptions.length > 0) {
      filtered = filtered.filter(item => {
        if (selectedProductAttribute === 'Category') {
          return selectedProductOptions.includes(item.category);
        } else if (selectedProductAttribute === 'Brand') {
          return selectedProductOptions.includes(item.brand);
        } else if (selectedProductAttribute === 'SKU') {
          return selectedProductOptions.includes(item.productName);
        }
        return true;
      });
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item =>
        item.productName.toLowerCase().includes(query) ||
        item.brand.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [allProductLevelData, selectedProductOptions, selectedProductAttribute, searchQuery]);

  const filteredCustomerLevelData = React.useMemo(() => {
    let filtered = allCustomerLevelData;

    // Apply product filter
    if (selectedProductOptions.length > 0) {
      filtered = filtered.filter(item => {
        if (selectedProductAttribute === 'Category') {
          return selectedProductOptions.includes(item.category);
        } else if (selectedProductAttribute === 'Brand') {
          return selectedProductOptions.includes(item.brand);
        } else if (selectedProductAttribute === 'SKU') {
          return selectedProductOptions.includes(item.product);
        }
        return true;
      });
    }

    // Apply customer filter
    if (selectedCustomerOptions.length > 0) {
      filtered = filtered.filter(item => {
        if (selectedCustomerAttribute === 'Type') {
          return selectedCustomerOptions.includes(item.customerType);
        } else if (selectedCustomerAttribute === 'Subtype') {
          return selectedCustomerOptions.includes(item.customerSubtype);
        } else if (selectedCustomerAttribute === 'Class') {
          return selectedCustomerOptions.includes(item.customerClass);
        }
        return true;
      });
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item =>
        item.customerName.toLowerCase().includes(query) ||
        item.customerId.toLowerCase().includes(query) ||
        item.customerExternalId.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.brand.toLowerCase().includes(query) ||
        item.product.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [selectedProductOptions, selectedProductAttribute, selectedCustomerOptions, selectedCustomerAttribute, searchQuery]);

  // Scroll detection for sticky header
  React.useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      setIsSticky(scrollContainer.scrollTop > 100);
    };

    scrollContainer.addEventListener('scroll', handleScroll);
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, []);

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

  // Date dropdown positioning - Position dropdown at button location
  React.useEffect(() => {
    if (isDateDropdownOpen && dateButtonRef.current) {
      const buttonRect = dateButtonRef.current.getBoundingClientRect();
      const scrollContainer = scrollContainerRef.current;
      
      const updatePosition = () => {
        if (dateButtonRef.current) {
          const rect = dateButtonRef.current.getBoundingClientRect();
          setDropdownPosition({
            top: rect.bottom + 8,
            left: rect.left,
          });
        }
      };

      updatePosition();
      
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
    }
  }, [isDateDropdownOpen]);

  // Close date dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isDateDropdownOpen &&
        dateMenuRef.current &&
        !dateMenuRef.current.contains(event.target as Node) &&
        dateButtonRef.current &&
        !dateButtonRef.current.contains(event.target as Node)
      ) {
        setIsDateDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isDateDropdownOpen]);

  // Reset to root user handler
  const handleReset = () => {
    if (selectedUser?.id === rootTeamData[0]?.id) return;
    
    const rootUser = rootTeamData[0];
    setSelectedUser(rootUser);
    
    toast.info(`Reset to ${rootUser.name}'s view`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Calculate summary metrics
  const summaryMetrics = React.useMemo(() => {
    const data = activeTab === 'Category Wise' ? filteredCategoryLevelData :
                 activeTab === 'Brand Wise' ? filteredBrandLevelData :
                 activeTab === 'Product Wise' ? filteredProductLevelData :
                 filteredCustomerLevelData;
    
    return data.reduce((acc, item) => ({
      offtakeReported: acc.offtakeReported + item.offtakeReported,
      onCustomers: acc.onCustomers + item.onCustomers,
      totalValue: acc.totalValue + item.totalValue,
      totalVolume: acc.totalVolume + item.totalVolume,
    }), {
      offtakeReported: 0,
      onCustomers: 0,
      totalValue: 0,
      totalVolume: 0,
    });
  }, [activeTab, filteredCategoryLevelData, filteredBrandLevelData, filteredProductLevelData, filteredCustomerLevelData]);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="customer-offtake-detail-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[102] touch-none"
            style={{ touchAction: 'none' }}
          />
        )}
      </AnimatePresence>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="customer-offtake-detail-content"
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
                  {title}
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
                        ? 'Search by Category Name...'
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
                <div className="flex gap-3 overflow-x-auto no-scrollbar">
                  {/* Date Filter */}
                  <div className="relative shrink-0" ref={dateDropdownRef}>
                    <button
                      ref={dateButtonRef}
                      onClick={() => setIsDateDropdownOpen(!isDateDropdownOpen)}
                      className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-all hover:bg-[rgba(0,149,218,0.2)] active:bg-[rgba(0,149,218,0.25)] active:scale-95 whitespace-nowrap touch-manipulation"
                    >
                      <CalendarIcon className="w-3.5 h-3.5 text-[#333]" />
                      <span className="text-[#4f4f4f] text-[12px] font-medium">
                        {dateFilter === 'Custom' && customDateRange?.from && customDateRange?.to
                          ? `${format(customDateRange.from, 'MMM d')} - ${format(customDateRange.to, 'MMM d')}`
                          : dateFilter
                        }
                      </span>
                    </button>

                    {/* Date Dropdown Menu */}
                    <AnimatePresence>
                      {isDateDropdownOpen && (
                        <motion.div
                          ref={dateMenuRef}
                          initial={{ opacity: 0, scale: 0.95, y: -10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95, y: -10 }}
                          transition={{ duration: 0.15 }}
                          className="fixed bg-white rounded-[10px] shadow-lg border border-[#e4e7eb] py-2 min-w-[140px] z-[200]"
                          style={{
                            top: `${dropdownPosition.top}px`,
                            left: `${dropdownPosition.left}px`,
                          }}
                        >
                          {['Today', 'Yesterday', 'Last 7 Days', 'This Month', 'Last Month', 'Custom'].map((option) => (
                            <button
                              key={option}
                              onClick={() => {
                                if (option === 'Custom') {
                                  setIsCustomDateModalOpen(true);
                                  setTempDateRange(customDateRange);
                                } else {
                                  setDateFilter(option);
                                }
                                setIsDateDropdownOpen(false);
                              }}
                              className={`w-full text-left px-4 py-2 text-[13px] transition-colors ${
                                dateFilter === option
                                  ? 'bg-[#f0f9ff] text-[#0095da] font-medium'
                                  : 'text-[#4f4f4f] hover:bg-gray-50'
                              }`}
                            >
                              {option}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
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
                                    <button
                                      key={option}
                                      onClick={() => setTempProductOptions(prev =>
                                        prev.includes(option)
                                          ? prev.filter(item => item !== option)
                                          : [...prev, option]
                                      )}
                                      className={`w-full text-left px-3 py-2 rounded-lg text-[13px] transition-all ${
                                        isSelected
                                          ? 'bg-[#0095da] text-white font-medium'
                                          : 'bg-gray-50 text-[#4f4f4f] hover:bg-gray-100'
                                      }`}
                                    >
                                      {option}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        </div>
                        <ResponsiveModalFooter>
                          <Button
                            onClick={() => {
                              setSelectedProductOptions([...tempProductOptions]);
                              setIsProductFilterOpen(false);
                              if (tempProductOptions.length > 0) {
                                toast.success(`Product filter applied: ${tempProductOptions.length} selected`);
                              }
                            }}
                            className="w-full bg-[#0095da] text-white hover:bg-[#0095da]/90 mb-2"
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

                  {/* Customer Filter - Show in all views */}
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
                </div>
              </div>

              {/* Data Display Section */}
              <div className="px-4 pt-3 pb-24">
                {/* Category Wise Table */}
                {activeTab === 'Category Wise' && (
                  <div className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
                    <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                            <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">
                              Category Name
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Offtake Reported
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              On Customers
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">
                              Total Value
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Total Volume
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredCategoryLevelData.length > 0 ? filteredCategoryLevelData.map((category, index) => (
                            <tr key={`category-${category.categoryName}-${index}`} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                              <td className="sticky left-0 z-10 px-3 py-4 text-[14px] font-medium text-[#333] whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafbfc' }}>
                                {category.categoryName}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f0f9ff]">
                                {category.offtakeReported}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f0f9ff]">
                                {category.onCustomers}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(category.totalValue / 1000).toFixed(1)}K
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f5f3ff]">
                                {category.totalVolume.toLocaleString()}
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
                  <div className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
                    <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                            <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">
                              Brand Name
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Category
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Offtake Reported
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              On Customers
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">
                              Total Value
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Total Volume
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredBrandLevelData.length > 0 ? filteredBrandLevelData.map((brand, index) => (
                            <tr key={`brand-${brand.brandName}-${brand.category}-${index}`} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                              <td className="sticky left-0 z-10 px-3 py-4 text-[14px] font-medium text-[#333] whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafbfc' }}>
                                {brand.brandName}
                              </td>
                              <td className="px-3 py-4 text-[13px] text-[#666] whitespace-nowrap">
                                {brand.category}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f0f9ff]">
                                {brand.offtakeReported}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f0f9ff]">
                                {brand.onCustomers}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(brand.totalValue / 1000).toFixed(1)}K
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f5f3ff]">
                                {brand.totalVolume.toLocaleString()}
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
                            <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">
                              Product Name
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">
                              Brand
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Category
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Offtake Reported
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              On Customers
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">
                              Total Value
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Total Volume
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredProductLevelData.length > 0 ? filteredProductLevelData.map((product, index) => (
                            <tr key={`product-${product.productName}-${product.brand}-${product.category}-${index}`} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                              <td className="sticky left-0 z-10 px-3 py-4 text-[14px] font-medium text-[#333] whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafbfc' }}>
                                {product.productName}
                              </td>
                              <td className="px-3 py-4 text-[13px] text-[#666] whitespace-nowrap">
                                {product.brand}
                              </td>
                              <td className="px-3 py-4 text-[13px] text-[#666] whitespace-nowrap">
                                {product.category}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f0f9ff]">
                                {product.offtakeReported}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f0f9ff]">
                                {product.onCustomers}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(product.totalValue / 1000).toFixed(1)}K
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f5f3ff]">
                                {product.totalVolume.toLocaleString()}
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
                            <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[200px] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">
                              Customer Name
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Offtake Reported
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">
                              Total Value
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Total Volume
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">
                              Customer BR ID
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[160px]">
                              Customer External ID
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredCustomerLevelData.length > 0 ? filteredCustomerLevelData.map((customer, index) => (
                            <tr key={`customer-${customer.customerId}-${index}`} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                              <td className="sticky left-0 z-10 px-3 py-4 whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafbfc' }}>
                                <div className="flex items-center gap-2">
                                  <span className="text-[14px] font-medium text-[#333]">{customer.customerName}</span>
                                  <button 
                                    onClick={() => toast.success(`Calling ${customer.customerName}...`)} 
                                    className="p-1.5 hover:bg-gray-100 rounded transition-colors active:scale-95"
                                  >
                                    <Phone className="w-3.5 h-3.5 text-[#666] fill-[#666]" />
                                  </button>
                                </div>
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f0f9ff]">
                                {customer.offtakeReported}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(customer.totalValue / 1000).toFixed(1)}K
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f5f3ff]">
                                {customer.totalVolume.toLocaleString()}
                              </td>
                              <td className="px-3 py-4 text-[13px] text-[#666] whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span>{customer.customerId}</span>
                                  <button
                                    onClick={() => copyToClipboard(customer.customerId, 'Customer BR ID')}
                                    className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95"
                                  >
                                    <Copy className="w-3 h-3 text-[#666]" />
                                  </button>
                                </div>
                              </td>
                              <td className="px-3 py-4 text-[13px] text-[#666] whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span>{customer.customerExternalId}</span>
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
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Date Range Modal */}
      <ResponsiveModal open={isCustomDateModalOpen} onOpenChange={setIsCustomDateModalOpen}>
        <ResponsiveModalContent>
          <div className="mx-auto w-full max-w-lg">
            <ResponsiveModalHeader>
              <ResponsiveModalTitle>Select Date Range</ResponsiveModalTitle>
              <ResponsiveModalDescription>Choose a custom date range for the report.</ResponsiveModalDescription>
            </ResponsiveModalHeader>
            <div className="flex justify-center py-4">
              <Calendar
                mode="range"
                selected={tempDateRange}
                onSelect={setTempDateRange}
                numberOfMonths={1}
                className="rounded-md border"
              />
            </div>
            <ResponsiveModalFooter>
              <Button
                onClick={() => {
                  setCustomDateRange(tempDateRange);
                  if (tempDateRange?.from && tempDateRange?.to) {
                    const formattedRange = `${format(tempDateRange.from, 'MMM d')} - ${format(tempDateRange.to, 'MMM d')}`;
                    setDateFilter(formattedRange);
                  }
                  setIsCustomDateModalOpen(false);
                }}
                className="w-full bg-[#0095da] text-white hover:bg-[#0095da]/90"
                disabled={!tempDateRange?.from || !tempDateRange?.to}
              >
                Apply
              </Button>
            </ResponsiveModalFooter>
          </div>
        </ResponsiveModalContent>
      </ResponsiveModal>

      {/* Team Selection Drawer */}
      <TeamSelectionDrawer 
        isOpen={isTeamSelectionDrawerOpen}
        onOpenChange={setIsTeamSelectionDrawerOpen}
        rootUser={rootTeamData[0]}
        currentUser={selectedUser}
        onSelectTeam={(member) => {
          setSelectedUser(member);
          setIsTeamSelectionDrawerOpen(false);
          toast.success(`Now viewing ${member.name}'s team`);
        }}
      />
    </>
  );
}
