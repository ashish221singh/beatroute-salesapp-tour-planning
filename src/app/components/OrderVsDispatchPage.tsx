import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { Copy, Search, ChevronDown, X, ChevronsLeft, Phone, Calendar as CalendarIcon, Share2 } from 'lucide-react';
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

interface OrderVsDispatchPageProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  useWiseNaming?: boolean;
}

export function OrderVsDispatchPage({ isOpen, onClose, title = 'Order vs Dispatch', useWiseNaming = false }: OrderVsDispatchPageProps) {
  const [rootTeamData] = React.useState(() => buildTeamHierarchy());
  const [selectedUser, setSelectedUser] = React.useState<TeamMember>(() => rootTeamData[0]);
  const [isTeamSelectionDrawerOpen, setIsTeamSelectionDrawerOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<'Category Level' | 'Brand Level' | 'Product Level' | 'Customer Level'>('Category Level');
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

  // Mock data for Order vs Dispatch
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
      orderCount: 12,
      orderValue: 125000,
      orderVolume: 2400,
      lmtdOrderValue: 118000,
      lmtdOrderVolume: 2300,
      dispatchCount: 10,
      dispatchValue: 105000,
      dispatchVolume: 2000,
      lmtdDispatchValue: 98000,
      lmtdDispatchVolume: 1850,
      date: '2026-01-08'
    },
    {
      customerId: 'CUST-002',
      customerExternalId: 'SAP-10002',
      customerName: 'XYZ Stores',
      customerType: 'Wholesaler',
      customerSubtype: 'General Trade',
      customerClass: 'Standard',
      category: 'Beverages',
      brand: 'Brand A',
      product: 'SKU-1L',
      region: 'South',
      orderCount: 8,
      orderValue: 89000,
      orderVolume: 1800,
      lmtdOrderValue: 85000,
      lmtdOrderVolume: 1720,
      dispatchCount: 8,
      dispatchValue: 89000,
      dispatchVolume: 1800,
      lmtdDispatchValue: 85000,
      lmtdDispatchVolume: 1720,
      date: '2026-01-09'
    },
    {
      customerId: 'CUST-003',
      customerExternalId: 'SAP-10003',
      customerName: 'Prime Mart',
      customerType: 'Retailer',
      customerSubtype: 'Modern Trade',
      customerClass: 'Premium',
      category: 'Snacks',
      brand: 'Brand B',
      product: 'SKU-250ml',
      region: 'East',
      orderCount: 15,
      orderValue: 156000,
      orderVolume: 3100,
      lmtdOrderValue: 148000,
      lmtdOrderVolume: 2950,
      dispatchCount: 12,
      dispatchValue: 125000,
      dispatchVolume: 2500,
      lmtdDispatchValue: 118000,
      lmtdDispatchVolume: 2360,
      date: '2026-01-10'
    },
    {
      customerId: 'CUST-004',
      customerExternalId: 'SAP-10004',
      customerName: 'Fresh Foods',
      customerType: 'Retailer',
      customerSubtype: 'General Trade',
      customerClass: 'Standard',
      category: 'Dairy',
      brand: 'Brand C',
      product: 'SKU-1L',
      region: 'West',
      orderCount: 10,
      orderValue: 98000,
      orderVolume: 1950,
      lmtdOrderValue: 92000,
      lmtdOrderVolume: 1830,
      dispatchCount: 9,
      dispatchValue: 88000,
      dispatchVolume: 1750,
      lmtdDispatchValue: 83000,
      lmtdDispatchVolume: 1650,
      date: '2026-01-08'
    },
    {
      customerId: 'CUST-005',
      customerExternalId: 'SAP-10005',
      customerName: 'Super Bazaar',
      customerType: 'Wholesaler',
      customerSubtype: 'E-commerce',
      customerClass: 'Value',
      category: 'Frozen Foods',
      brand: 'Brand D',
      product: 'SKU-500ml',
      region: 'Central',
      orderCount: 20,
      orderValue: 245000,
      orderVolume: 4900,
      lmtdOrderValue: 235000,
      lmtdOrderVolume: 4700,
      dispatchCount: 18,
      dispatchValue: 220000,
      dispatchVolume: 4400,
      lmtdDispatchValue: 210000,
      lmtdDispatchVolume: 4200,
      date: '2026-01-09'
    },
    {
      customerId: 'CUST-006',
      customerExternalId: 'SAP-10006',
      customerName: 'City Mart',
      customerType: 'Distributor',
      customerSubtype: 'Institution',
      customerClass: 'Premium',
      category: 'Personal Care',
      brand: 'Brand E',
      product: 'SKU-100ml',
      region: 'North',
      orderCount: 7,
      orderValue: 78000,
      orderVolume: 1560,
      lmtdOrderValue: 74000,
      lmtdOrderVolume: 1480,
      dispatchCount: 7,
      dispatchValue: 78000,
      dispatchVolume: 1560,
      lmtdDispatchValue: 74000,
      lmtdDispatchVolume: 1480,
      date: '2026-01-10'
    },
  ];

  // Aggregate data by category
  const allCategoryLevelData = React.useMemo(() => {
    const categoryMap = new Map<string, {
      categoryName: string;
      region: string;
      numberOfBrands: number;
      numberOfProducts: number;
      numberOfCustomers: number;
      orderCount: number;
      orderValue: number;
      orderVolume: number;
      lmtdOrderValue: number;
      lmtdOrderVolume: number;
      dispatchCount: number;
      dispatchValue: number;
      dispatchVolume: number;
      lmtdDispatchValue: number;
      lmtdDispatchVolume: number;
      brands: Set<string>;
      products: Set<string>;
      customers: Set<string>;
    }>();

    allCustomerLevelData.forEach(customer => {
      if (!categoryMap.has(customer.category)) {
        categoryMap.set(customer.category, {
          categoryName: customer.category,
          region: customer.region,
          numberOfBrands: 0,
          numberOfProducts: 0,
          numberOfCustomers: 0,
          orderCount: 0,
          orderValue: 0,
          orderVolume: 0,
          lmtdOrderValue: 0,
          lmtdOrderVolume: 0,
          dispatchCount: 0,
          dispatchValue: 0,
          dispatchVolume: 0,
          lmtdDispatchValue: 0,
          lmtdDispatchVolume: 0,
          brands: new Set(),
          products: new Set(),
          customers: new Set()
        });
      }

      const cat = categoryMap.get(customer.category)!;
      cat.brands.add(customer.brand);
      cat.products.add(customer.product);
      cat.customers.add(customer.customerId);
      cat.orderCount += customer.orderCount;
      cat.orderValue += customer.orderValue;
      cat.orderVolume += customer.orderVolume;
      cat.lmtdOrderValue += customer.lmtdOrderValue;
      cat.lmtdOrderVolume += customer.lmtdOrderVolume;
      cat.dispatchCount += customer.dispatchCount;
      cat.dispatchValue += customer.dispatchValue;
      cat.dispatchVolume += customer.dispatchVolume;
      cat.lmtdDispatchValue += customer.lmtdDispatchValue;
      cat.lmtdDispatchVolume += customer.lmtdDispatchVolume;
    });

    return Array.from(categoryMap.values()).map(cat => ({
      ...cat,
      numberOfBrands: cat.brands.size,
      numberOfProducts: cat.products.size,
      numberOfCustomers: cat.customers.size,
      brands: undefined,
      products: undefined,
      customers: undefined
    }));
  }, []);

  // Aggregate data by brand
  const allBrandLevelData = React.useMemo(() => {
    const brandMap = new Map<string, {
      brandName: string;
      category: string;
      region: string;
      numberOfProducts: number;
      numberOfCustomers: number;
      orderCount: number;
      orderValue: number;
      orderVolume: number;
      lmtdOrderValue: number;
      lmtdOrderVolume: number;
      dispatchCount: number;
      dispatchValue: number;
      dispatchVolume: number;
      lmtdDispatchValue: number;
      lmtdDispatchVolume: number;
      products: Set<string>;
      customers: Set<string>;
    }>();

    allCustomerLevelData.forEach(customer => {
      if (!brandMap.has(customer.brand)) {
        brandMap.set(customer.brand, {
          brandName: customer.brand,
          category: customer.category,
          region: customer.region,
          numberOfProducts: 0,
          numberOfCustomers: 0,
          orderCount: 0,
          orderValue: 0,
          orderVolume: 0,
          lmtdOrderValue: 0,
          lmtdOrderVolume: 0,
          dispatchCount: 0,
          dispatchValue: 0,
          dispatchVolume: 0,
          lmtdDispatchValue: 0,
          lmtdDispatchVolume: 0,
          products: new Set(),
          customers: new Set()
        });
      }

      const brand = brandMap.get(customer.brand)!;
      brand.products.add(customer.product);
      brand.customers.add(customer.customerId);
      brand.orderCount += customer.orderCount;
      brand.orderValue += customer.orderValue;
      brand.orderVolume += customer.orderVolume;
      brand.lmtdOrderValue += customer.lmtdOrderValue;
      brand.lmtdOrderVolume += customer.lmtdOrderVolume;
      brand.dispatchCount += customer.dispatchCount;
      brand.dispatchValue += customer.dispatchValue;
      brand.dispatchVolume += customer.dispatchVolume;
      brand.lmtdDispatchValue += customer.lmtdDispatchValue;
      brand.lmtdDispatchVolume += customer.lmtdDispatchVolume;
    });

    return Array.from(brandMap.values()).map(brand => ({
      ...brand,
      numberOfProducts: brand.products.size,
      numberOfCustomers: brand.customers.size,
      products: undefined,
      customers: undefined
    }));
  }, []);

  // Aggregate data by product
  const allProductLevelData = React.useMemo(() => {
    const productMap = new Map<string, {
      productName: string;
      brand: string;
      category: string;
      region: string;
      numberOfCustomers: number;
      orderCount: number;
      orderValue: number;
      orderVolume: number;
      lmtdOrderValue: number;
      lmtdOrderVolume: number;
      dispatchCount: number;
      dispatchValue: number;
      dispatchVolume: number;
      lmtdDispatchValue: number;
      lmtdDispatchVolume: number;
      customers: Set<string>;
    }>();

    allCustomerLevelData.forEach(customer => {
      if (!productMap.has(customer.product)) {
        productMap.set(customer.product, {
          productName: customer.product,
          brand: customer.brand,
          category: customer.category,
          region: customer.region,
          numberOfCustomers: 0,
          orderCount: 0,
          orderValue: 0,
          orderVolume: 0,
          lmtdOrderValue: 0,
          lmtdOrderVolume: 0,
          dispatchCount: 0,
          dispatchValue: 0,
          dispatchVolume: 0,
          lmtdDispatchValue: 0,
          lmtdDispatchVolume: 0,
          customers: new Set()
        });
      }

      const prod = productMap.get(customer.product)!;
      prod.customers.add(customer.customerId);
      prod.orderCount += customer.orderCount;
      prod.orderValue += customer.orderValue;
      prod.orderVolume += customer.orderVolume;
      prod.lmtdOrderValue += customer.lmtdOrderValue;
      prod.lmtdOrderVolume += customer.lmtdOrderVolume;
      prod.dispatchCount += customer.dispatchCount;
      prod.dispatchValue += customer.dispatchValue;
      prod.dispatchVolume += customer.dispatchVolume;
      prod.lmtdDispatchValue += customer.lmtdDispatchValue;
      prod.lmtdDispatchVolume += customer.lmtdDispatchVolume;
    });

    return Array.from(productMap.values()).map(prod => ({
      ...prod,
      numberOfCustomers: prod.customers.size,
      customers: undefined
    }));
  }, []);

  // Apply filters
  const filteredCustomerLevelData = React.useMemo(() => {
    let filtered = [...allCustomerLevelData];
    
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
    
    // Apply product filter (includes category, brand, SKU)
    if (selectedProductOptions.length > 0) {
      filtered = filtered.filter(item => 
        selectedProductOptions.includes(item.category) ||
        selectedProductOptions.includes(item.brand) ||
        selectedProductOptions.includes(item.product)
      );
    }
    
    // Apply customer filter
    if (selectedCustomerOptions.length > 0) {
      filtered = filtered.filter(item => 
        selectedCustomerOptions.includes(item.customerType) ||
        selectedCustomerOptions.includes(item.customerSubtype) ||
        selectedCustomerOptions.includes(item.customerClass)
      );
    }
    
    return filtered;
  }, [searchQuery, selectedProductOptions, selectedCustomerOptions]);

  // Apply filters to other levels
  const filteredCategoryLevelData = React.useMemo(() => {
    let filtered = [...allCategoryLevelData];
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item => 
        item.categoryName.toLowerCase().includes(query) ||
        item.region.toLowerCase().includes(query)
      );
    }
    
    if (selectedProductOptions.length > 0) {
      filtered = filtered.filter(item => 
        selectedProductOptions.includes(item.categoryName)
      );
    }
    
    return filtered;
  }, [searchQuery, selectedProductOptions, allCategoryLevelData]);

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
  }, [searchQuery, selectedProductOptions, allBrandLevelData]);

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
  }, [searchQuery, selectedProductOptions, allProductLevelData]);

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
    const data = activeTab === 'Category Level' ? filteredCategoryLevelData :
                 activeTab === 'Brand Level' ? filteredBrandLevelData :
                 activeTab === 'Product Level' ? filteredProductLevelData :
                 filteredCustomerLevelData;
    
    return data.reduce((acc, item) => ({
      orderCount: acc.orderCount + item.orderCount,
      orderValue: acc.orderValue + item.orderValue,
      orderVolume: acc.orderVolume + item.orderVolume,
      dispatchCount: acc.dispatchCount + item.dispatchCount,
      dispatchValue: acc.dispatchValue + item.dispatchValue,
      dispatchVolume: acc.dispatchVolume + item.dispatchVolume,
    }), {
      orderCount: 0,
      orderValue: 0,
      orderVolume: 0,
      dispatchCount: 0,
      dispatchValue: 0,
      dispatchVolume: 0,
    });
  }, [activeTab, filteredCategoryLevelData, filteredBrandLevelData, filteredProductLevelData, filteredCustomerLevelData]);

  const fulfillmentRate = summaryMetrics.orderCount > 0 
    ? Math.round((summaryMetrics.dispatchCount / summaryMetrics.orderCount) * 100) 
    : 0;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="order-vs-dispatch-detail-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[102] touch-none"
            style={{ touchAction: 'none' }}
          />
          
          {/* Full Screen Page */}
          <motion.div
            key="order-vs-dispatch-detail-content"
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
                  View Sales Performance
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
                  onClick={() => setActiveTab('Category Level')}
                  className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                    activeTab === 'Category Level' 
                      ? 'text-[#333] font-medium' 
                      : 'text-[#4f4f4f] font-normal'
                  }`}
                >
                  {useWiseNaming ? 'Category Wise' : 'Category Level'}
                  {activeTab === 'Category Level' && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#333]" />
                  )}
                </button>
                <button 
                  onClick={() => setActiveTab('Brand Level')}
                  className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                    activeTab === 'Brand Level' 
                      ? 'text-[#333] font-medium' 
                      : 'text-[#4f4f4f] font-normal'
                  }`}
                >
                  {useWiseNaming ? 'Brand Wise' : 'Brand Level'}
                  {activeTab === 'Brand Level' && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#333]" />
                  )}
                </button>
                <button 
                  onClick={() => setActiveTab('Product Level')}
                  className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                    activeTab === 'Product Level' 
                      ? 'text-[#333] font-medium' 
                      : 'text-[#4f4f4f] font-normal'
                  }`}
                >
                  {useWiseNaming ? 'Product Wise' : 'Product Level'}
                  {activeTab === 'Product Level' && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#333]" />
                  )}
                </button>
                <button 
                  onClick={() => setActiveTab('Customer Level')}
                  className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                    activeTab === 'Customer Level' 
                      ? 'text-[#333] font-medium' 
                      : 'text-[#4f4f4f] font-normal'
                  }`}
                >
                  {useWiseNaming ? 'Customer Wise' : 'Customer Level'}
                  {activeTab === 'Customer Level' && (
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
                      activeTab === 'Category Level'
                        ? 'Search by Category Name or Region...'
                        : activeTab === 'Brand Level'
                        ? 'Search by Brand Name or Category...'
                        : activeTab === 'Product Level'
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
                  {activeTab !== 'Category Level' && (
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

                  {/* Customer Filter */}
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

                  {/* Share Button - For Category Level and Brand Level */}
                  {(activeTab === 'Category Level' || activeTab === 'Brand Level') && (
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

              {/* Data Display Section */}
              <div className="px-4 pt-3 pb-24">
                {/* Category Wise Table */}
                {activeTab === 'Category Level' && (
                  <div ref={categoryTableRef} className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
                    <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                            <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">
                              Category Name
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">
                              Order Value
                            </th>
                            {dateFilter === 'This Month' && (
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                                LMTD Order Value
                              </th>
                            )}
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Dispatch Value
                            </th>
                            {dateFilter === 'This Month' && (
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">
                                LMTD Dispatch Value
                              </th>
                            )}
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">
                              Order Volume
                            </th>
                            {dateFilter === 'This Month' && (
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                                LMTD Order Volume
                              </th>
                            )}
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Dispatch Volume
                            </th>
                            {dateFilter === 'This Month' && (
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">
                                LMTD Dispatch Volume
                              </th>
                            )}
                          </tr>
                        </thead>
                        <tbody>
                          {filteredCategoryLevelData.length > 0 ? filteredCategoryLevelData.map((category, index) => (
                            <tr key={index} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                              <td className="sticky left-0 z-10 px-3 py-4 text-[14px] font-medium text-[#333] whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafbfc' }}>
                                {category.categoryName}
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(category.orderValue / 1000).toFixed(1)}K
                              </td>
                              {dateFilter === 'This Month' && (
                                <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">
                                  ₹{(category.lmtdOrderValue / 1000).toFixed(1)}K
                                </td>
                              )}
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(category.dispatchValue / 1000).toFixed(1)}K
                              </td>
                              {dateFilter === 'This Month' && (
                                <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">
                                  ₹{(category.lmtdDispatchValue / 1000).toFixed(1)}K
                                </td>
                              )}
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f5f3ff]">
                                {category.orderVolume.toLocaleString()}
                              </td>
                              {dateFilter === 'This Month' && (
                                <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">
                                  {category.lmtdOrderVolume.toLocaleString()}
                                </td>
                              )}
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f5f3ff]">
                                {category.dispatchVolume.toLocaleString()}
                              </td>
                              {dateFilter === 'This Month' && (
                                <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">
                                  {category.lmtdDispatchVolume.toLocaleString()}
                                </td>
                              )}
                            </tr>
                          )) : (
                            <tr>
                              <td colSpan={dateFilter === 'This Month' ? 9 : 5} className="px-3 py-8 text-center text-[#999] text-[14px]">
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
                {activeTab === 'Brand Level' && (
                  <div ref={brandTableRef} className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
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
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">
                              Order Value
                            </th>
                            {dateFilter === 'This Month' && (
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                                LMTD Order Value
                              </th>
                            )}
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Dispatch Value
                            </th>
                            {dateFilter === 'This Month' && (
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">
                                LMTD Dispatch Value
                              </th>
                            )}
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">
                              Order Volume
                            </th>
                            {dateFilter === 'This Month' && (
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                                LMTD Order Volume
                              </th>
                            )}
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Dispatch Volume
                            </th>
                            {dateFilter === 'This Month' && (
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">
                                LMTD Dispatch Volume
                              </th>
                            )}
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
                                ₹{(brand.orderValue / 1000).toFixed(1)}K
                              </td>
                              {dateFilter === 'This Month' && (
                                <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">
                                  ₹{(brand.lmtdOrderValue / 1000).toFixed(1)}K
                                </td>
                              )}
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(brand.dispatchValue / 1000).toFixed(1)}K
                              </td>
                              {dateFilter === 'This Month' && (
                                <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">
                                  ₹{(brand.lmtdDispatchValue / 1000).toFixed(1)}K
                                </td>
                              )}
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f5f3ff]">
                                {brand.orderVolume.toLocaleString()}
                              </td>
                              {dateFilter === 'This Month' && (
                                <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">
                                  {brand.lmtdOrderVolume.toLocaleString()}
                                </td>
                              )}
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f5f3ff]">
                                {brand.dispatchVolume.toLocaleString()}
                              </td>
                              {dateFilter === 'This Month' && (
                                <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">
                                  {brand.lmtdDispatchVolume.toLocaleString()}
                                </td>
                              )}
                            </tr>
                          )) : (
                            <tr>
                              <td colSpan={dateFilter === 'This Month' ? 10 : 6} className="px-3 py-8 text-center text-[#999] text-[14px]">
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
                {activeTab === 'Product Level' && (
                  <div className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
                    <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                            <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">
                              Product Name
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Brand
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Category
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">
                              Order Value
                            </th>
                            {dateFilter === 'This Month' && (
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                                LMTD Order Value
                              </th>
                            )}
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Dispatch Value
                            </th>
                            {dateFilter === 'This Month' && (
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">
                                LMTD Dispatch Value
                              </th>
                            )}
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">
                              Order Volume
                            </th>
                            {dateFilter === 'This Month' && (
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                                LMTD Order Volume
                              </th>
                            )}
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Dispatch Volume
                            </th>
                            {dateFilter === 'This Month' && (
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">
                                LMTD Dispatch Volume
                              </th>
                            )}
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
                                ₹{(product.orderValue / 1000).toFixed(1)}K
                              </td>
                              {dateFilter === 'This Month' && (
                                <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">
                                  ₹{(product.lmtdOrderValue / 1000).toFixed(1)}K
                                </td>
                              )}
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(product.dispatchValue / 1000).toFixed(1)}K
                              </td>
                              {dateFilter === 'This Month' && (
                                <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">
                                  ₹{(product.lmtdDispatchValue / 1000).toFixed(1)}K
                                </td>
                              )}
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f5f3ff]">
                                {product.orderVolume.toLocaleString()}
                              </td>
                              {dateFilter === 'This Month' && (
                                <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">
                                  {product.lmtdOrderVolume.toLocaleString()}
                                </td>
                              )}
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f5f3ff]">
                                {product.dispatchVolume.toLocaleString()}
                              </td>
                              {dateFilter === 'This Month' && (
                                <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">
                                  {product.lmtdDispatchVolume.toLocaleString()}
                                </td>
                              )}
                            </tr>
                          )) : (
                            <tr>
                              <td colSpan={dateFilter === 'This Month' ? 11 : 7} className="px-3 py-8 text-center text-[#999] text-[14px]">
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
                {activeTab === 'Customer Level' && (
                  <div className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
                    <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                            <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">
                              Customer Name
                            </th>
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">
                              Order Value
                            </th>
                            {dateFilter === 'This Month' && (
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                                LMTD Order Value
                              </th>
                            )}
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Dispatch Value
                            </th>
                            {dateFilter === 'This Month' && (
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">
                                LMTD Dispatch Value
                              </th>
                            )}
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">
                              Order Volume
                            </th>
                            {dateFilter === 'This Month' && (
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                                LMTD Order Volume
                              </th>
                            )}
                            <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                              Dispatch Volume
                            </th>
                            {dateFilter === 'This Month' && (
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">
                                LMTD Dispatch Volume
                              </th>
                            )}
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
                              <td className="sticky left-0 z-10 px-3 py-4 whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafbfc' }}>
                                <div className="flex items-center gap-2">
                                  <span className="text-[14px] font-medium text-[#333]">{customer.customerName}</span>
                                  <button onClick={() => toast.success('Calling customer...')} className="p-1 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                    <Phone className="w-3.5 h-3.5 text-[#666] fill-[#666]" />
                                  </button>
                                </div>
                              </td>
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(customer.orderValue / 1000).toFixed(1)}K
                              </td>
                              {dateFilter === 'This Month' && (
                                <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">
                                  ₹{(customer.lmtdOrderValue / 1000).toFixed(1)}K
                                </td>
                              )}
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">
                                ₹{(customer.dispatchValue / 1000).toFixed(1)}K
                              </td>
                              {dateFilter === 'This Month' && (
                                <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">
                                  ₹{(customer.lmtdDispatchValue / 1000).toFixed(1)}K
                                </td>
                              )}
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f5f3ff]">
                                {customer.orderVolume.toLocaleString()}
                              </td>
                              {dateFilter === 'This Month' && (
                                <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">
                                  {customer.lmtdOrderVolume.toLocaleString()}
                                </td>
                              )}
                              <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f5f3ff]">
                                {customer.dispatchVolume.toLocaleString()}
                              </td>
                              {dateFilter === 'This Month' && (
                                <td className="px-3 py-4 text-[14px] font-medium text-[#999] whitespace-nowrap">
                                  {customer.lmtdDispatchVolume.toLocaleString()}
                                </td>
                              )}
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
                              <td colSpan={dateFilter === 'This Month' ? 11 : 7} className="px-3 py-8 text-center text-[#999] text-[14px]">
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

            {/* Floating Reset Button - Show when not viewing root user */}
            {selectedUser?.id !== rootTeamData[0]?.id && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="fixed bottom-6 right-6 z-[104]"
              >
                <Button
                  onClick={handleReset}
                  className="rounded-full w-12 h-12 bg-white border border-gray-200 shadow-lg flex items-center justify-center text-[#828282] hover:bg-gray-50 hover:text-[#0095da] active:scale-95 transition-all"
                  title="Reset to Root User"
                >
                  <ChevronsLeft className="w-6 h-6" />
                </Button>
              </motion.div>
            )}

            {/* Custom Date Range Modal */}
            <ResponsiveModal open={isCustomDateModalOpen} onOpenChange={setIsCustomDateModalOpen}>
              <ResponsiveModalContent>
                <div className="mx-auto w-full max-w-lg">
                  <ResponsiveModalHeader>
                    <ResponsiveModalTitle>Select Custom Date Range</ResponsiveModalTitle>
                    <ResponsiveModalDescription>Choose a start and end date for your custom range.</ResponsiveModalDescription>
                  </ResponsiveModalHeader>
                  <div className="p-4 flex justify-center">
                    <Calendar
                      mode="range"
                      selected={tempDateRange}
                      onSelect={setTempDateRange}
                      numberOfMonths={1}
                      className="rounded-md border"
                    />
                  </div>
                  <ResponsiveModalFooter className="flex-col gap-3 pt-2 pb-8 px-4 safe-bottom">
                    <Button
                      onClick={() => {
                        if (tempDateRange?.from && tempDateRange?.to) {
                          setCustomDateRange(tempDateRange);
                          setDateFilter('Custom');
                          setIsCustomDateModalOpen(false);
                          toast.success('Custom date range applied');
                        } else {
                          toast.error('Please select both start and end dates');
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
                      className="w-full text-[#828282] hover:text-[#4f4f4f] mb-2"
                    >
                      Cancel
                    </Button>
                  </ResponsiveModalFooter>
                </div>
              </ResponsiveModalContent>
            </ResponsiveModal>
          </motion.div>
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
                <h3 className="text-[18px] font-semibold text-[#4f4f4f]">
                  Share {activeTab === 'Category Level' ? 'Category' : 'Brand'} Performance
                </h3>
                <p className="text-[13px] text-[#828282] mt-1">
                  Share the {activeTab === 'Category Level' ? 'category' : 'brand'}-wise sales performance table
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
              {((activeTab === 'Category Level' && categoryTableRef.current) || (activeTab === 'Brand Level' && brandTableRef.current)) && (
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
                      __html: activeTab === 'Category Level' 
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
                  toast.success(`${activeTab === 'Category Level' ? 'Category' : 'Brand'} performance shared with team!`);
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
