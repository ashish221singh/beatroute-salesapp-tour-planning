import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { Copy, Search, ChevronDown, X, ChevronsLeft, Phone } from 'lucide-react';
import { format, differenceInDays } from 'date-fns';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import { TeamSelectionDrawer } from './TeamSelectionDrawer';
import { buildTeamHierarchy, type TeamMember } from './teamHierarchyData';
import { ResponsiveModal, ResponsiveModalContent, ResponsiveModalHeader, ResponsiveModalTitle, ResponsiveModalDescription, ResponsiveModalFooter, ResponsiveModalTrigger } from './ui/responsive-modal';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import type { DateRange } from 'react-day-picker';

interface PendingOrdersDetailPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PendingOrdersDetailPage({ isOpen, onClose }: PendingOrdersDetailPageProps) {
  const [rootTeamData] = React.useState(() => buildTeamHierarchy());
  const [selectedUser, setSelectedUser] = React.useState<TeamMember>(() => rootTeamData[0]);
  const [isTeamSelectionDrawerOpen, setIsTeamSelectionDrawerOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<'Distributor Level' | 'Customer Level' | 'Order Level'>('Distributor Level');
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

  // Enhanced Mock pending orders data with more variety
  const allPendingOrders = [
    { 
      id: 'ORD-1234', 
      externalOrderId: 'EXT-45678',
      customer: 'ABC Retailers', 
      customerId: 'CUST-001',
      customerExternalId: 'SAP-12345',
      distributorName: 'Metro Distribution Co.',
      distributorId: 'DIST-101',
      customerType: 'Retailer',
      customerSubtype: 'Modern Trade',
      customerClass: 'Premium',
      region: 'North',
      value: 125000, 
      volume: 450,
      date: '2026-01-08', 
      status: 'Pending',
      orderedBy: 'Rajesh Kumar'
    },
    { 
      id: 'ORD-1235', 
      externalOrderId: 'EXT-45679',
      customer: 'XYZ Distributors', 
      customerId: 'CUST-002',
      customerExternalId: 'SAP-12346',
      distributorName: 'City Logistics Pvt Ltd',
      distributorId: 'DIST-102',
      customerType: 'Wholesaler',
      customerSubtype: 'General Trade',
      customerClass: 'Standard',
      region: 'South',
      value: 89000, 
      volume: 320,
      date: '2026-01-09', 
      status: 'Pending',
      orderedBy: 'Priya Sharma'
    },
    { 
      id: 'ORD-1236', 
      externalOrderId: 'EXT-45680',
      customer: 'Metro Stores', 
      customerId: 'CUST-003',
      customerExternalId: 'SAP-12347',
      distributorName: 'Express Supply Chain',
      distributorId: 'DIST-103',
      customerType: 'Retailer',
      customerSubtype: 'Modern Trade',
      customerClass: 'Premium',
      region: 'East',
      value: 156000, 
      volume: 580,
      date: '2026-01-09', 
      status: 'Pending',
      orderedBy: 'Amit Patel'
    },
    { 
      id: 'ORD-1237', 
      externalOrderId: 'EXT-45681',
      customer: 'City Mart', 
      customerId: 'CUST-004',
      customerExternalId: 'SAP-12348',
      distributorName: 'Metro Distribution Co.',
      distributorId: 'DIST-101',
      customerType: 'Distributor',
      customerSubtype: 'E-commerce',
      customerClass: 'Standard',
      region: 'North',
      value: 98000, 
      volume: 280,
      date: '2026-01-10', 
      status: 'Pending',
      orderedBy: 'Sneha Reddy'
    },
    { 
      id: 'ORD-1238', 
      externalOrderId: 'EXT-45682',
      customer: 'Super Bazaar', 
      customerId: 'CUST-005',
      customerExternalId: 'SAP-12349',
      distributorName: 'Quick Movers Ltd',
      distributorId: 'DIST-104',
      customerType: 'Wholesaler',
      customerSubtype: 'General Trade',
      customerClass: 'Value',
      region: 'West',
      value: 112000, 
      volume: 380,
      date: '2026-01-10', 
      status: 'Pending',
      orderedBy: 'Vikram Singh'
    },
    { 
      id: 'ORD-1239', 
      externalOrderId: 'EXT-45683',
      customer: 'Fresh Mart', 
      customerId: 'CUST-006',
      customerExternalId: 'SAP-12350',
      distributorName: 'Metro Distribution Co.',
      distributorId: 'DIST-101',
      customerType: 'Retailer',
      customerSubtype: 'General Trade',
      customerClass: 'Economy',
      region: 'North',
      value: 78000, 
      volume: 245,
      date: '2026-01-08', 
      status: 'Pending',
      orderedBy: 'Kiran Desai'
    },
    { 
      id: 'ORD-1240', 
      externalOrderId: 'EXT-45684',
      customer: 'Prime Stores', 
      customerId: 'CUST-007',
      customerExternalId: 'SAP-12351',
      distributorName: 'City Logistics Pvt Ltd',
      distributorId: 'DIST-102',
      customerType: 'Direct',
      customerSubtype: 'Institution',
      customerClass: 'Premium',
      region: 'South',
      value: 145000, 
      volume: 520,
      date: '2026-01-09', 
      status: 'Pending',
      orderedBy: 'Ravi Mehta'
    },
    { 
      id: 'ORD-1241', 
      externalOrderId: 'EXT-45685',
      customer: 'Quick Shop', 
      customerId: 'CUST-008',
      customerExternalId: 'SAP-12352',
      distributorName: 'Express Supply Chain',
      distributorId: 'DIST-103',
      customerType: 'Retailer',
      customerSubtype: 'Modern Trade',
      customerClass: 'Standard',
      region: 'East',
      value: 67000, 
      volume: 198,
      date: '2026-01-10', 
      status: 'Pending',
      orderedBy: 'Neha Gupta'
    },
    { 
      id: 'ORD-1242', 
      externalOrderId: 'EXT-45686',
      customer: 'Value Mart', 
      customerId: 'CUST-009',
      customerExternalId: 'SAP-12353',
      distributorName: 'Quick Movers Ltd',
      distributorId: 'DIST-104',
      customerType: 'Wholesaler',
      customerSubtype: 'E-commerce',
      customerClass: 'Value',
      region: 'West',
      value: 134000, 
      volume: 465,
      date: '2026-01-08', 
      status: 'Pending',
      orderedBy: 'Arjun Nair'
    },
    { 
      id: 'ORD-1243', 
      externalOrderId: 'EXT-45687',
      customer: 'Daily Needs', 
      customerId: 'CUST-010',
      customerExternalId: 'SAP-12354',
      distributorName: 'Metro Distribution Co.',
      distributorId: 'DIST-101',
      customerType: 'Distributor',
      customerSubtype: 'General Trade',
      customerClass: 'Standard',
      region: 'Central',
      value: 92000, 
      volume: 315,
      date: '2026-01-09', 
      status: 'Pending',
      orderedBy: 'Pooja Singh'
    },
  ];

  // Enhanced Mock customer-level aggregated data
  const allCustomerLevelData = [
    {
      customerId: 'CUST-001',
      customerName: 'ABC Retailers',
      customerExternalId: 'SAP-12345',
      distributorName: 'Metro Distribution Co.',
      distributorId: 'DIST-101',
      customerType: 'Retailer',
      customerSubtype: 'Modern Trade',
      customerClass: 'Premium',
      region: 'North',
      numberOfOrders: 3,
      totalOrderValue: 342000,
      totalOrderVolume: 1180,
    },
    {
      customerId: 'CUST-002',
      customerName: 'XYZ Distributors',
      customerExternalId: 'SAP-12346',
      distributorName: 'City Logistics Pvt Ltd',
      distributorId: 'DIST-102',
      customerType: 'Wholesaler',
      customerSubtype: 'General Trade',
      customerClass: 'Standard',
      region: 'South',
      numberOfOrders: 2,
      totalOrderValue: 178000,
      totalOrderVolume: 640,
    },
    {
      customerId: 'CUST-003',
      customerName: 'Metro Stores',
      customerExternalId: 'SAP-12347',
      distributorName: 'Express Supply Chain',
      distributorId: 'DIST-103',
      customerType: 'Retailer',
      customerSubtype: 'Modern Trade',
      customerClass: 'Premium',
      region: 'East',
      numberOfOrders: 4,
      totalOrderValue: 420000,
      totalOrderVolume: 1580,
    },
    {
      customerId: 'CUST-004',
      customerName: 'City Mart',
      customerExternalId: 'SAP-12348',
      distributorName: 'Metro Distribution Co.',
      distributorId: 'DIST-101',
      customerType: 'Distributor',
      customerSubtype: 'E-commerce',
      customerClass: 'Standard',
      region: 'North',
      numberOfOrders: 1,
      totalOrderValue: 98000,
      totalOrderVolume: 280,
    },
    {
      customerId: 'CUST-005',
      customerName: 'Super Bazaar',
      customerExternalId: 'SAP-12349',
      distributorName: 'Quick Movers Ltd',
      distributorId: 'DIST-104',
      customerType: 'Wholesaler',
      customerSubtype: 'General Trade',
      customerClass: 'Value',
      region: 'West',
      numberOfOrders: 2,
      totalOrderValue: 224000,
      totalOrderVolume: 760,
    },
    {
      customerId: 'CUST-006',
      customerName: 'Fresh Mart',
      customerExternalId: 'SAP-12350',
      distributorName: 'Metro Distribution Co.',
      distributorId: 'DIST-101',
      customerType: 'Retailer',
      customerSubtype: 'General Trade',
      customerClass: 'Economy',
      region: 'North',
      numberOfOrders: 1,
      totalOrderValue: 78000,
      totalOrderVolume: 245,
    },
    {
      customerId: 'CUST-007',
      customerName: 'Prime Stores',
      customerExternalId: 'SAP-12351',
      distributorName: 'City Logistics Pvt Ltd',
      distributorId: 'DIST-102',
      customerType: 'Direct',
      customerSubtype: 'Institution',
      customerClass: 'Premium',
      region: 'South',
      numberOfOrders: 3,
      totalOrderValue: 385000,
      totalOrderVolume: 1290,
    },
    {
      customerId: 'CUST-008',
      customerName: 'Quick Shop',
      customerExternalId: 'SAP-12352',
      distributorName: 'Express Supply Chain',
      distributorId: 'DIST-103',
      customerType: 'Retailer',
      customerSubtype: 'Modern Trade',
      customerClass: 'Standard',
      region: 'East',
      numberOfOrders: 2,
      totalOrderValue: 156000,
      totalOrderVolume: 534,
    },
  ];

  // Aggregate data by distributor
  const allDistributorLevelData = React.useMemo(() => {
    const distributorMap = new Map<string, {
      distributorId: string;
      distributorName: string;
      region: string;
      numberOfCustomers: number;
      numberOfOrders: number;
      totalOrderValue: number;
      totalOrderVolume: number;
      customers: Set<string>;
    }>();

    allCustomerLevelData.forEach(customer => {
      if (!distributorMap.has(customer.distributorId)) {
        distributorMap.set(customer.distributorId, {
          distributorId: customer.distributorId,
          distributorName: customer.distributorName,
          region: customer.region,
          numberOfCustomers: 0,
          numberOfOrders: 0,
          totalOrderValue: 0,
          totalOrderVolume: 0,
          customers: new Set()
        });
      }

      const dist = distributorMap.get(customer.distributorId)!;
      dist.customers.add(customer.customerId);
      dist.numberOfOrders += customer.numberOfOrders;
      dist.totalOrderValue += customer.totalOrderValue;
      dist.totalOrderVolume += customer.totalOrderVolume;
    });

    return Array.from(distributorMap.values()).map(dist => ({
      ...dist,
      numberOfCustomers: dist.customers.size,
      customers: undefined // Remove the Set from the final object
    }));
  }, []);

  // Apply filters to orders
  const filteredOrders = React.useMemo(() => {
    let filtered = [...allPendingOrders];
    
    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(order => 
        order.id.toLowerCase().includes(query) ||
        order.externalOrderId.toLowerCase().includes(query) ||
        order.customer.toLowerCase().includes(query) ||
        order.customerId.toLowerCase().includes(query) ||
        order.distributorName.toLowerCase().includes(query) ||
        order.distributorId.toLowerCase().includes(query) ||
        order.orderedBy.toLowerCase().includes(query)
      );
    }
    
    // Apply date filter
    if (dateFilter !== 'All') {
      const today = new Date('2026-01-10');
      const filterDate = new Date(today);
      
      if (dateFilter === 'Today') {
        filterDate.setDate(today.getDate());
      } else if (dateFilter === 'Yesterday') {
        filterDate.setDate(today.getDate() - 1);
      } else if (dateFilter === 'Last 7 Days') {
        filterDate.setDate(today.getDate() - 7);
      } else if (dateFilter === 'This Month') {
        filterDate.setDate(1);
      } else if (dateFilter === 'Last Month') {
        // Get first day of last month
        const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
        filterDate.setTime(lastMonth.getTime());
      } else if (dateFilter === 'Custom' && customDateRange?.from && customDateRange?.to) {
        // Custom date range filtering
        filtered = filtered.filter(order => {
          const orderDate = new Date(order.date);
          return orderDate >= customDateRange.from! && orderDate <= customDateRange.to!;
        });
        return filtered;
      }
      
      filtered = filtered.filter(order => {
        const orderDate = new Date(order.date);
        if (dateFilter === 'Today') {
          return orderDate.toDateString() === filterDate.toDateString();
        } else if (dateFilter === 'Yesterday') {
          return orderDate.toDateString() === filterDate.toDateString();
        } else if (dateFilter === 'Last Month') {
          // Filter for last month only
          const today = new Date('2026-01-10');
          const lastMonth = today.getMonth() - 1;
          const lastMonthYear = lastMonth < 0 ? today.getFullYear() - 1 : today.getFullYear();
          const adjustedMonth = lastMonth < 0 ? 11 : lastMonth;
          return orderDate.getMonth() === adjustedMonth && orderDate.getFullYear() === lastMonthYear;
        } else {
          return orderDate >= filterDate;
        }
      });
    }
    
    // Apply customer filter
    if (selectedCustomerOptions.length > 0) {
      filtered = filtered.filter(order => 
        selectedCustomerOptions.includes(order.customerType) ||
        selectedCustomerOptions.includes(order.customerSubtype) ||
        selectedCustomerOptions.includes(order.customerClass)
      );
    }
    
    // Apply distributor filter
    if (selectedDistributorOptions.length > 0) {
      filtered = filtered.filter(order => 
        selectedDistributorOptions.includes(order.distributorName) ||
        selectedDistributorOptions.includes(order.region)
      );
    }
    
    return filtered;
  }, [searchQuery, dateFilter, selectedCustomerOptions, selectedDistributorOptions]);

  // Apply filters to customer level data
  const filteredCustomerLevelData = React.useMemo(() => {
    let filtered = [...allCustomerLevelData];
    
    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(customer => 
        customer.customerName.toLowerCase().includes(query) ||
        customer.customerId.toLowerCase().includes(query) ||
        customer.customerExternalId.toLowerCase().includes(query) ||
        customer.distributorName.toLowerCase().includes(query) ||
        customer.distributorId.toLowerCase().includes(query)
      );
    }
    
    // Apply customer filter
    if (selectedCustomerOptions.length > 0) {
      filtered = filtered.filter(customer => 
        selectedCustomerOptions.includes(customer.customerType) ||
        selectedCustomerOptions.includes(customer.customerSubtype) ||
        selectedCustomerOptions.includes(customer.customerClass)
      );
    }
    
    // Apply distributor filter
    if (selectedDistributorOptions.length > 0) {
      filtered = filtered.filter(customer => 
        selectedDistributorOptions.includes(customer.distributorName) ||
        selectedDistributorOptions.includes(customer.region)
      );
    }
    
    return filtered;
  }, [searchQuery, selectedCustomerOptions, selectedDistributorOptions]);

  // Apply filters to distributor level data
  const filteredDistributorLevelData = React.useMemo(() => {
    let filtered = [...allDistributorLevelData];
    
    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(distributor => 
        distributor.distributorName.toLowerCase().includes(query) ||
        distributor.distributorId.toLowerCase().includes(query) ||
        distributor.region.toLowerCase().includes(query)
      );
    }
    
    // Apply distributor filter (by name or region)
    if (selectedDistributorOptions.length > 0) {
      filtered = filtered.filter(distributor => 
        selectedDistributorOptions.includes(distributor.distributorName) ||
        selectedDistributorOptions.includes(distributor.region)
      );
    }
    
    return filtered;
  }, [searchQuery, selectedDistributorOptions, allDistributorLevelData]);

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
      const dropdownWidth = 140; // Approximate width of dropdown
      const buttonCenter = buttonRect.left + (buttonRect.width / 2);
      const dropdownLeft = buttonCenter - (dropdownWidth / 2);
      
      setDropdownPosition({
        top: buttonRect.bottom + 4,
        left: Math.max(16, dropdownLeft) // Ensure minimum 16px from left edge
      });
    }
  }, [isDateDropdownOpen]);

  // Update dropdown position on scroll/resize
  React.useEffect(() => {
    if (!isDateDropdownOpen) return;

    const updatePosition = () => {
      if (dateDropdownRef.current && dateButtonRef.current) {
        const buttonRect = dateButtonRef.current.getBoundingClientRect();
        const dropdownWidth = 140; // Approximate width of dropdown
        const buttonCenter = buttonRect.left + (buttonRect.width / 2);
        const dropdownLeft = buttonCenter - (dropdownWidth / 2);
        
        setDropdownPosition({
          top: buttonRect.bottom + 4,
          left: Math.max(16, dropdownLeft) // Ensure minimum 16px from left edge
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
    
    // Reset to the root user
    const rootUser = rootTeamData[0];
    setSelectedUser(rootUser);
    
    toast.info(`Reset to ${rootUser.name}'s view`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="pending-orders-detail-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[102] touch-none"
            style={{ touchAction: 'none' }}
          />
          
          {/* Full Screen Page */}
          <motion.div
            key="pending-orders-detail-content"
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
                  Pending Orders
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
                          console.log('Selected member from drawer:', member.id, member.name);
                          
                          // Update selection to the chosen member
                          setSelectedUser(member);
                          
                          // Close the drawer
                          setIsTeamSelectionDrawerOpen(false);
                          
                          // Scroll to top smoothly
                          setTimeout(() => {
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }, 100);
                          
                          // Show success toast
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
                  onClick={() => setActiveTab('Distributor Level')}
                  className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                    activeTab === 'Distributor Level' 
                      ? 'text-[#333] font-medium' 
                      : 'text-[#4f4f4f] font-normal'
                  }`}
                >
                  Distributor Level
                  {activeTab === 'Distributor Level' && (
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
                  Customer Level
                  {activeTab === 'Customer Level' && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#333]" />
                  )}
                </button>
                <button 
                  onClick={() => setActiveTab('Order Level')}
                  className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                    activeTab === 'Order Level' 
                      ? 'text-[#333] font-medium' 
                      : 'text-[#4f4f4f] font-normal'
                  }`}
                >
                  Order Level
                  {activeTab === 'Order Level' && (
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
                      activeTab === 'Distributor Level'
                        ? 'Search by Distributor Name, ID, or Region...'
                        : activeTab === 'Order Level'
                        ? 'Search by Order ID, Customer, or Distributor...'
                        : 'Search by Customer Name, ID, or Distributor...'
                    }
                    className="w-full h-[50px] pl-9 pr-3 bg-white border border-[#e0e0e0] rounded-[10px] text-[14px] text-[#333] placeholder:text-[#999] focus:outline-none focus:border-[#0095DA] transition-colors font-['Roboto',sans-serif]"
                  />
                </div>
              </div>

              {/* Filter Chips */}
              <div className="px-4 pt-3 pb-0 bg-[#f9f9f9]">
                <div className="flex gap-3 overflow-x-auto no-scrollbar">
                  {/* Date Filter - Dropdown */}
                  <div className="relative shrink-0" ref={dateDropdownRef}>
                    <button
                      ref={dateButtonRef}
                      onClick={() => setIsDateDropdownOpen(!isDateDropdownOpen)}
                      className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-all hover:bg-[rgba(0,149,218,0.2)] active:bg-[rgba(0,149,218,0.25)] active:scale-95 whitespace-nowrap touch-manipulation"
                    >
                      <span className="text-[#4f4f4f] text-[12px] font-medium">
                        {dateFilter === 'Custom' && customDateRange?.from && customDateRange?.to
                          ? `${format(customDateRange.from, 'dd MMM')} - ${format(customDateRange.to, 'dd MMM')}`
                          : dateFilter}
                      </span>
                      <ChevronDown className="w-3 h-3 text-[#0095da]" />
                    </button>
                  </div>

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

              {/* Summary Cards */}
              <div className="px-4 py-4">
                {/* Conditional rendering based on active tab */}
                {activeTab === 'Order Level' ? (
                  /* Order Level View - Order as Hero */
                  <div className="space-y-3">
                    {filteredOrders.length === 0 ? (
                      <div className="bg-white rounded-2xl p-8 text-center border border-[#f0f0f0]">
                        <p className="text-[#999] text-[14px]">No orders found matching your filters</p>
                        <p className="text-[#bdbdbd] text-[12px] mt-1">Try adjusting your search or filter criteria</p>
                      </div>
                    ) : (
                      filteredOrders.map((order) => (
                      <div 
                        key={order.id}
                        className="bg-white rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-all border border-[#f0f0f0]"
                      >
                        {/* Order Header - Hero Section */}
                        <div className="relative px-4 pt-4 pb-3">
                          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#F58220] to-[#ff9d4d]" />
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                                <div className="flex items-center gap-1.5">
                                  <h3 className="font-['Roboto',sans-serif] font-semibold text-[#1a1a1a] text-[16px]">
                                    {order.id}
                                  </h3>
                                  <button
                                    onClick={() => copyToClipboard(order.id, 'Order ID')}
                                    className="p-1 hover:bg-gray-100 rounded transition-colors active:scale-95"
                                  >
                                    <Copy className="w-3.5 h-3.5 text-[#666]" />
                                  </button>
                                </div>
                                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#f5f5f5]">
                                  <span className="text-[#666] text-[12px] font-medium">
                                    {order.externalOrderId}
                                  </span>
                                  <button
                                    onClick={() => copyToClipboard(order.externalOrderId, 'External ID')}
                                    className="p-0.5 hover:bg-gray-200 rounded transition-colors active:scale-95"
                                  >
                                    <Copy className="w-3 h-3 text-[#666]" />
                                  </button>
                                </div>
                              </div>
                              <div className="flex items-center gap-3 text-[12px] text-[#666]">
                                <span className="text-[14px]">{new Date(order.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                                <span>•</span>
                                <span className="truncate text-[14px]">{order.orderedBy}</span>
                              </div>
                            </div>
                            <div className="shrink-0">
                              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FFF4E6] text-[#F58220] text-[11px] font-semibold border border-[#ffe8cc]">
                                {order.status}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Key Metrics Row - Subtle */}
                        <div className="px-4 pb-3">
                          <div className="grid grid-cols-2 gap-3">
                            <div className="bg-[#fef8f3] rounded-xl p-3 border border-[#fce8d8]">
                              <p className="font-['Roboto',sans-serif] text-[#b8764f] text-[12px] font-semibold mb-1 uppercase tracking-wide">Order Value</p>
                              <p className="font-['Roboto',sans-serif] text-[#8a5a3c] text-[18px] font-bold">
                                ₹{(order.value / 1000).toFixed(1)}K
                              </p>
                            </div>
                            <div className="bg-[#f5f9fc] rounded-xl p-3 border border-[#d8e8f3]">
                              <p className="font-['Roboto',sans-serif] text-[#6b8da6] text-[12px] font-semibold mb-1 uppercase tracking-wide">Volume</p>
                              <p className="font-['Roboto',sans-serif] text-[#4a6b82] text-[18px] font-bold">
                                {order.volume}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Customer Info - Secondary */}
                        <div className="px-4 pb-3">
                          <div className="bg-[#fafafa] rounded-xl p-3">
                            <p className="font-['Roboto',sans-serif] text-[#999] mb-1 uppercase tracking-wide text-[12px]">Customer</p>
                            <p className="font-['Roboto',sans-serif] text-[#333] text-[14px] font-semibold mb-1">{order.customer}</p>
                            <div className="flex items-center gap-2 flex-wrap">
                              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white">
                                <span className="text-[#666] text-[12px] font-medium">
                                  {order.customerId}
                                </span>
                                <button
                                  onClick={() => copyToClipboard(order.customerId, 'Customer ID')}
                                  className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95"
                                >
                                  <Copy className="w-3 h-3 text-[#666]" />
                                </button>
                              </div>
                              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white">
                                <span className="text-[#666] text-[12px] font-medium">
                                  {order.customerExternalId}
                                </span>
                                <button
                                  onClick={() => copyToClipboard(order.customerExternalId, 'Customer External ID')}
                                  className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95"
                                >
                                  <Copy className="w-3 h-3 text-[#666]" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Distributor Info - Bottom */}
                        <div className="px-4 pb-4">
                          <div className="p-3 bg-[#f8f9fa] rounded-xl border border-[#e9ecef] flex items-center gap-3">
                            <div className="flex-1 min-w-0">
                              <p className="font-['Roboto',sans-serif] text-[#999] text-[12px] uppercase tracking-wide mb-0.5">Distributor</p>
                              <p className="font-['Roboto',sans-serif] text-[#333] text-[14px] font-semibold mb-0.5 truncate">{order.distributorName}</p>
                              <div className="flex items-center gap-1.5">
                                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white">
                                  <span className="text-[#666] text-[12px] font-medium">{order.distributorId}</span>
                                  <button
                                    onClick={() => copyToClipboard(order.distributorId, 'Distributor ID')}
                                    className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95"
                                  >
                                    <Copy className="w-3 h-3 text-[#666]" />
                                  </button>
                                </div>
                              </div>
                            </div>
                            <button
                              onClick={() => {
                                toast.success('Calling distributor...');
                                // Add actual call functionality here
                              }}
                              className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-100 active:bg-gray-200 active:scale-95 transition-all"
                              aria-label="Call distributor"
                            >
                              <svg className="w-[14px] h-[14px]" viewBox="0 0 13.5 13.5" fill="none">
                                <path d="M12.6562 13.5C11.1313 13.5 9.61563 13.125 8.10938 12.375C6.60312 11.625 5.25 10.65 4.05 9.45C2.85 8.25 1.875 6.89688 1.125 5.39062C0.375 3.88437 0 2.36875 0 0.84375C0 0.60625 0.08125 0.40625 0.24375 0.24375C0.40625 0.08125 0.60625 0 0.84375 0H3.46875C3.64375 0 3.79688 0.059375 3.92813 0.178125C4.05938 0.296875 4.14375 0.45625 4.18125 0.65625L4.6875 3.01875C4.7125 3.19375 4.70938 3.35312 4.67813 3.49687C4.64688 3.64062 4.58125 3.7625 4.48125 3.8625L2.60625 5.75625C3.30625 6.91875 4.09063 7.93125 4.95938 8.79375C5.82813 9.65625 6.8125 10.3875 7.9125 10.9875L9.69375 9.15C9.81875 9.0125 9.9625 8.91563 10.125 8.85938C10.2875 8.80312 10.45 8.79375 10.6125 8.83125L12.8438 9.31875C13.0312 9.35625 13.1875 9.45 13.3125 9.6C13.4375 9.75 13.5 9.925 13.5 10.125V12.6562C13.5 12.8937 13.4187 13.0937 13.2562 13.2562C13.0937 13.4187 12.8937 13.5 12.6562 13.5Z" fill="#000000" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                    )}
                  </div>
                ) : activeTab === 'Customer Level' ? (
                  /* Customer Level View - FMCG Manager Optimized */
                  <div className="space-y-3">
                    {filteredCustomerLevelData.length === 0 ? (
                      <div className="bg-white rounded-2xl p-8 text-center border border-[#f0f0f0]">
                        <p className="text-[#999] text-[14px]">No customers found matching your filters</p>
                        <p className="text-[#bdbdbd] text-[12px] mt-1">Try adjusting your search or filter criteria</p>
                      </div>
                    ) : (
                      filteredCustomerLevelData.map((customer) => (
                      <div 
                        key={customer.customerId}
                        className="bg-white rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-all border border-[#f0f0f0]"
                      >
                        {/* Customer Header with Accent */}
                        <div className="relative px-4 pt-4 pb-3">
                          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#0095da] to-[#0077b3]" />
                          <div className="mb-2">
                            <h3 className="font-['Roboto',sans-serif] font-semibold text-[#1a1a1a] text-[16px] mb-1.5 truncate">
                              {customer.customerName}
                            </h3>
                            <div className="flex items-center gap-2 flex-wrap">
                              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#f5f5f5]">
                                <span className="text-[#666] font-medium text-[12px]">
                                  {customer.customerId}
                                </span>
                                <button
                                  onClick={() => copyToClipboard(customer.customerId, 'Customer ID')}
                                  className="p-0.5 hover:bg-gray-200 rounded transition-colors active:scale-95"
                                >
                                  <Copy className="w-2.5 h-2.5 text-[#666]" />
                                </button>
                              </div>
                              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#f5f5f5]">
                                <span className="text-[#666] text-[12px] font-medium">
                                  {customer.customerExternalId}
                                </span>
                                <button
                                  onClick={() => copyToClipboard(customer.customerExternalId, 'Customer External ID')}
                                  className="p-0.5 hover:bg-gray-200 rounded transition-colors active:scale-95"
                                >
                                  <Copy className="w-2.5 h-2.5 text-[#666]" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Metrics Grid - Subtle */}
                        <div className="px-4 pb-3">
                          <div className="grid grid-cols-3 gap-2">
                            <div className="bg-[#f7f8f9] rounded-xl p-3 text-center border border-[#e8eaec]">
                              <p className="font-['Roboto',sans-serif] text-[#7a8189] text-[12px] font-semibold uppercase tracking-wide mb-1.5">Orders</p>
                              <p className="font-['Roboto',sans-serif] text-[#5a6168] text-[18px] font-bold">
                                {customer.numberOfOrders}
                              </p>
                            </div>
                            <div className="bg-[#fef8f3] rounded-xl p-3 text-center border border-[#fce8d8]">
                              <p className="font-['Roboto',sans-serif] text-[#b8764f] font-semibold uppercase tracking-wide mb-1.5 text-[12px]">Value</p>
                              <p className="font-['Roboto',sans-serif] text-[#8a5a3c] text-[18px] font-bold">
                                ₹{(customer.totalOrderValue / 1000).toFixed(0)}K
                              </p>
                            </div>
                            <div className="bg-[#f5f9fc] rounded-xl p-3 text-center border border-[#d8e8f3]">
                              <p className="font-['Roboto',sans-serif] text-[#6b8da6] text-[12px] font-semibold uppercase tracking-wide mb-1.5">Volume</p>
                              <p className="font-['Roboto',sans-serif] text-[#4a6b82] text-[18px] font-bold">
                                {customer.totalOrderVolume}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Distributor Info - Bottom */}
                        <div className="px-4 pb-4">
                          <div className="p-3 bg-[#f8f9fa] rounded-xl border border-[#e9ecef] flex items-center gap-3">
                            <div className="flex-1 min-w-0">
                              <p className="font-['Roboto',sans-serif] text-[#999] text-[12px] uppercase tracking-wide mb-0.5">Distributor</p>
                              <p className="font-['Roboto',sans-serif] text-[#333] text-[14px] font-semibold mb-0.5 truncate">{customer.distributorName}</p>
                              <div className="flex items-center gap-1.5">
                                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white">
                                  <span className="text-[#666] text-[12px] font-medium">{customer.distributorId}</span>
                                  <button
                                    onClick={() => copyToClipboard(customer.distributorId, 'Distributor ID')}
                                    className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95"
                                  >
                                    <Copy className="w-3 h-3 text-[#666]" />
                                  </button>
                                </div>
                              </div>
                            </div>
                            <button
                              onClick={() => {
                                toast.success('Calling distributor...');
                                // Add actual call functionality here
                              }}
                              className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-100 active:bg-gray-200 active:scale-95 transition-all"
                              aria-label="Call distributor"
                            >
                              <svg className="w-[14px] h-[14px]" viewBox="0 0 13.5 13.5" fill="none">
                                <path d="M12.6562 13.5C11.1313 13.5 9.61563 13.125 8.10938 12.375C6.60312 11.625 5.25 10.65 4.05 9.45C2.85 8.25 1.875 6.89688 1.125 5.39062C0.375 3.88437 0 2.36875 0 0.84375C0 0.60625 0.08125 0.40625 0.24375 0.24375C0.40625 0.08125 0.60625 0 0.84375 0H3.46875C3.64375 0 3.79688 0.059375 3.92813 0.178125C4.05938 0.296875 4.14375 0.45625 4.18125 0.65625L4.6875 3.01875C4.7125 3.19375 4.70938 3.35312 4.67813 3.49687C4.64688 3.64062 4.58125 3.7625 4.48125 3.8625L2.60625 5.75625C3.30625 6.91875 4.09063 7.93125 4.95938 8.79375C5.82813 9.65625 6.8125 10.3875 7.9125 10.9875L9.69375 9.15C9.81875 9.0125 9.9625 8.91563 10.125 8.85938C10.2875 8.80312 10.45 8.79375 10.6125 8.83125L12.8438 9.31875C13.0312 9.35625 13.1875 9.45 13.3125 9.6C13.4375 9.75 13.5 9.925 13.5 10.125V12.6562C13.5 12.8937 13.4187 13.0937 13.2562 13.2562C13.0937 13.4187 12.8937 13.5 12.6562 13.5Z" fill="#000000" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                    )}
                  </div>
                ) : (
                  /* Distributor Level View */
                  <div className="space-y-3">
                    {filteredDistributorLevelData.length === 0 ? (
                      <div className="bg-white rounded-2xl p-8 text-center border border-[#f0f0f0]">
                        <p className="text-[#999] text-[14px]">No distributors found matching your filters</p>
                        <p className="text-[#bdbdbd] text-[12px] mt-1">Try adjusting your search or filter criteria</p>
                      </div>
                    ) : (
                      filteredDistributorLevelData.map((distributor) => (
                      <div 
                        key={distributor.distributorId}
                        className="bg-white rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-all border border-[#f0f0f0]"
                      >
                        {/* Distributor Header with Accent */}
                        <div className="relative p-4">
                          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#27ae60] to-[#229954]" />
                          <div className="flex items-center gap-3">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-['Roboto',sans-serif] font-semibold text-[#1a1a1a] text-[16px] mb-1.5 truncate">
                                {distributor.distributorName}
                              </h3>
                              <div className="flex items-center gap-2 flex-wrap">
                                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#f5f5f5]">
                                  <span className="text-[#666] font-medium text-[12px]">
                                    {distributor.distributorId}
                                  </span>
                                  <button
                                    onClick={() => copyToClipboard(distributor.distributorId, 'Distributor ID')}
                                    className="p-0.5 hover:bg-gray-200 rounded transition-colors active:scale-95"
                                  >
                                    <Copy className="w-2.5 h-2.5 text-[#666]" />
                                  </button>
                                </div>
                                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#e8f5e9] text-[#27ae60] text-[12px] font-semibold">
                                  {distributor.region}
                                </span>
                              </div>
                            </div>
                            <button
                              onClick={() => {
                                toast.success('Calling distributor...');
                                // Add actual call functionality here
                              }}
                              className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-100 active:bg-gray-200 active:scale-95 transition-all"
                              aria-label="Call distributor"
                            >
                              <svg className="w-[14px] h-[14px]" viewBox="0 0 13.5 13.5" fill="none">
                                <path d="M12.6562 13.5C11.1313 13.5 9.61563 13.125 8.10938 12.375C6.60312 11.625 5.25 10.65 4.05 9.45C2.85 8.25 1.875 6.89688 1.125 5.39062C0.375 3.88437 0 2.36875 0 0.84375C0 0.60625 0.08125 0.40625 0.24375 0.24375C0.40625 0.08125 0.60625 0 0.84375 0H3.46875C3.64375 0 3.79688 0.059375 3.92813 0.178125C4.05938 0.296875 4.14375 0.45625 4.18125 0.65625L4.6875 3.01875C4.7125 3.19375 4.70938 3.35312 4.67813 3.49687C4.64688 3.64062 4.58125 3.7625 4.48125 3.8625L2.60625 5.75625C3.30625 6.91875 4.09063 7.93125 4.95938 8.79375C5.82813 9.65625 6.8125 10.3875 7.9125 10.9875L9.69375 9.15C9.81875 9.0125 9.9625 8.91563 10.125 8.85938C10.2875 8.80312 10.45 8.79375 10.6125 8.83125L12.8438 9.31875C13.0312 9.35625 13.1875 9.45 13.3125 9.6C13.4375 9.75 13.5 9.925 13.5 10.125V12.6562C13.5 12.8937 13.4187 13.0937 13.2562 13.2562C13.0937 13.4187 12.8937 13.5 12.6562 13.5Z" fill="#000000" />
                              </svg>
                            </button>
                          </div>
                        </div>

                        {/* Metrics Grid - Subtle */}
                        <div className="px-4 pb-4">
                          <div className="grid grid-cols-2 gap-2">
                            <div className="bg-[#f8faf9] rounded-xl p-3 text-center border border-[#e8ede8]">
                              <p className="font-['Roboto',sans-serif] text-[#6b7c71] text-[12px] font-semibold uppercase tracking-wide mb-1.5">Customers</p>
                              <p className="font-['Roboto',sans-serif] text-[#4a5850] text-[18px] font-bold">
                                {distributor.numberOfCustomers}
                              </p>
                            </div>
                            <div className="bg-[#f7f8f9] rounded-xl p-3 text-center border border-[#e8eaec]">
                              <p className="font-['Roboto',sans-serif] text-[#7a8189] text-[12px] font-semibold uppercase tracking-wide mb-1.5">Orders</p>
                              <p className="font-['Roboto',sans-serif] text-[#5a6168] text-[18px] font-bold">
                                {distributor.numberOfOrders}
                              </p>
                            </div>
                            <div className="bg-[#fef8f3] rounded-xl p-3 text-center border border-[#fce8d8]">
                              <p className="font-['Roboto',sans-serif] text-[#b8764f] font-semibold uppercase tracking-wide mb-1.5 text-[12px]">Value</p>
                              <p className="font-['Roboto',sans-serif] text-[#8a5a3c] text-[18px] font-bold">
                                ₹{(distributor.totalOrderValue / 1000).toFixed(0)}K
                              </p>
                            </div>
                            <div className="bg-[#f5f9fc] rounded-xl p-3 text-center border border-[#d8e8f3]">
                              <p className="font-['Roboto',sans-serif] text-[#6b8da6] text-[12px] font-semibold uppercase tracking-wide mb-1.5">Volume</p>
                              <p className="font-['Roboto',sans-serif] text-[#4a6b82] text-[18px] font-bold">
                                {distributor.totalOrderVolume}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Date Dropdown - Fixed Position (rendered outside overflow context) */}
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