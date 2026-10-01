import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { Search, ChevronDown, X, Copy } from 'lucide-react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import FilterIcon from '../../imports/Icon-413-1223';
import { TeamSelectionDrawer } from './TeamSelectionDrawer';
import { buildTeamHierarchy, type TeamMember } from './teamHierarchyData';
import { ResponsiveModal, ResponsiveModalContent, ResponsiveModalHeader, ResponsiveModalTitle, ResponsiveModalDescription, ResponsiveModalFooter, ResponsiveModalTrigger } from './ui/responsive-modal';
import { Button } from './ui/button';
import { Phone, Share2 } from 'lucide-react';

interface CustomerOutstandingOverduePageProps {
  isOpen: boolean;
  onClose: () => void;
}

// Mock data for Outstanding & Overdue
const mockCustomerData = [
  {
    id: 'C001',
    name: 'ABC Retailers',
    brId: 'CUST-001',
    externalId: 'SAP-12345',
    city: 'Mumbai',
    totalOutstanding: 425000,
    days1to30: 185000,
    days31to60: 125000,
    days61to91: 115000,
    overdue: 145000,
  },
  {
    id: 'C002',
    name: 'XYZ Distributors',
    brId: 'CUST-002',
    externalId: 'SAP-12346',
    city: 'Delhi',
    totalOutstanding: 380000,
    days1to30: 180000,
    days31to60: 120000,
    days61to91: 80000,
    overdue: 95000,
  },
  {
    id: 'C003',
    name: 'Metro Stores',
    brId: 'CUST-003',
    externalId: 'SAP-12347',
    city: 'Bangalore',
    totalOutstanding: 520000,
    days1to30: 220000,
    days31to60: 180000,
    days61to91: 120000,
    overdue: 165000,
  },
  {
    id: 'C004',
    name: 'City Mart',
    brId: 'CUST-004',
    externalId: 'SAP-12348',
    city: 'Chennai',
    totalOutstanding: 295000,
    days1to30: 145000,
    days31to60: 85000,
    days61to91: 65000,
    overdue: 78000,
  },
  {
    id: 'C005',
    name: 'Super Bazaar',
    brId: 'CUST-005',
    externalId: 'SAP-12349',
    city: 'Hyderabad',
    totalOutstanding: 460000,
    days1to30: 195000,
    days31to60: 145000,
    days61to91: 120000,
    overdue: 132000,
  },
  {
    id: 'C006',
    name: 'Fresh Mart',
    brId: 'CUST-006',
    externalId: 'SAP-12350',
    city: 'Pune',
    totalOutstanding: 340000,
    days1to30: 150000,
    days31to60: 110000,
    days61to91: 80000,
    overdue: 92000,
  },
  {
    id: 'C007',
    name: 'Prime Stores',
    brId: 'CUST-007',
    externalId: 'SAP-12351',
    city: 'Kolkata',
    totalOutstanding: 490000,
    days1to30: 210000,
    days31to60: 160000,
    days61to91: 120000,
    overdue: 155000,
  },
];

// Mock data for Team Wise view
const mockTeamData = [
  {
    id: 'U001',
    name: 'Rajesh Kumar',
    brId: 'USER-001',
    externalId: 'EMP-5001',
    totalOutstanding: 1250000,
    totalCustomers: 15,
    days1to30: 520000,
    days31to60: 380000,
    days61to91: 350000,
    overdue: 420000,
  },
  {
    id: 'U002',
    name: 'Priya Sharma',
    brId: 'USER-002',
    externalId: 'EMP-5002',
    totalOutstanding: 980000,
    totalCustomers: 12,
    days1to30: 410000,
    days31to60: 295000,
    days61to91: 275000,
    overdue: 315000,
  },
  {
    id: 'U003',
    name: 'Amit Patel',
    brId: 'USER-003',
    externalId: 'EMP-5003',
    totalOutstanding: 1580000,
    totalCustomers: 22,
    days1to30: 680000,
    days31to60: 520000,
    days61to91: 380000,
    overdue: 560000,
  },
  {
    id: 'U004',
    name: 'Sneha Reddy',
    brId: 'USER-004',
    externalId: 'EMP-5004',
    totalOutstanding: 745000,
    totalCustomers: 9,
    days1to30: 320000,
    days31to60: 210000,
    days61to91: 215000,
    overdue: 245000,
  },
  {
    id: 'U005',
    name: 'Vikram Singh',
    brId: 'USER-005',
    externalId: 'EMP-5005',
    totalOutstanding: 1120000,
    totalCustomers: 18,
    days1to30: 485000,
    days31to60: 340000,
    days61to91: 295000,
    overdue: 380000,
  },
];

// Customer filter options
const customerFilterOptions: Record<string, string[]> = {
  'Type': ['Retailer', 'Wholesaler', 'Distributor', 'Direct'],
  'Subtype': ['Modern Trade', 'General Trade', 'E-commerce', 'Institution'],
  'Class': ['Premium', 'Standard', 'Value', 'Economy'],
  'Chain': ['Independent', 'Chain A', 'Chain B', 'Chain C'],
  'Custom': ['Option 1', 'Option 2', 'Option 3', 'Option 4']
};

// Distributor filter options
const distributorFilterOptions: Record<string, string[]> = {
  'Name': ['Metro Distribution Co.', 'City Logistics Pvt Ltd', 'Express Supply Chain', 'Quick Movers Ltd'],
  'Region': ['North', 'South', 'East', 'West', 'Central']
};

export function CustomerOutstandingOverduePage({ isOpen, onClose }: CustomerOutstandingOverduePageProps) {
  const [rootTeamData] = React.useState(() => buildTeamHierarchy());
  const [selectedUser, setSelectedUser] = React.useState<TeamMember>(() => rootTeamData[0]);
  const [isTeamSelectionDrawerOpen, setIsTeamSelectionDrawerOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<'Customer Wise' | 'Team Wise'>('Customer Wise');
  const [isSticky, setIsSticky] = React.useState(false);
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = React.useState('');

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

  // Copy to clipboard function
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast.success(`${label} copied!`);
    }).catch(() => {
      toast.error('Failed to copy');
    });
  };

  // Handle scroll for sticky header
  React.useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      const scrollTop = scrollContainer.scrollTop;
      setIsSticky(scrollTop > 50);
    };

    scrollContainer.addEventListener('scroll', handleScroll);
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter data based on search and customer filter
  const filteredData = React.useMemo(() => {
    let filtered = [...mockCustomerData];
    
    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(query) ||
        item.city.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query)
      );
    }

    // Apply customer filter
    if (selectedCustomerOptions.length > 0) {
      filtered = filtered.filter(item => {
        // Check if any selected option matches
        return selectedCustomerOptions.some(option => {
          // Name filter
          if (customerFilterOptions['Name'].includes(option)) {
            return item.name === option;
          }
          // City filter
          if (customerFilterOptions['City'].includes(option)) {
            return item.city === option;
          }
          // Outstanding Range filter
          if (option === '< 3L') return item.totalOutstanding < 300000;
          if (option === '3L - 4L') return item.totalOutstanding >= 300000 && item.totalOutstanding < 400000;
          if (option === '4L - 5L') return item.totalOutstanding >= 400000 && item.totalOutstanding < 500000;
          if (option === '> 5L') return item.totalOutstanding >= 500000;
          return false;
        });
      });
    }
    
    return filtered;
  }, [searchQuery, selectedCustomerOptions]);

  // Calculate totals
  const totals = React.useMemo(() => {
    return filteredData.reduce((acc, item) => ({
      totalOutstanding: acc.totalOutstanding + item.totalOutstanding,
      days1to30: acc.days1to30 + item.days1to30,
      days31to60: acc.days31to60 + item.days31to60,
      days61to91: acc.days61to91 + item.days61to91,
      overdue: acc.overdue + item.overdue,
    }), {
      totalOutstanding: 0,
      days1to30: 0,
      days31to60: 0,
      days61to91: 0,
      overdue: 0,
    });
  }, [filteredData]);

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

  if (!isOpen) return null;

  const formatCurrency = (amount: number) => {
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(2)}L`;
    }
    return `₹${(amount / 1000).toFixed(0)}K`;
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="customer-outstanding-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-[100]"
              onClick={onClose}
            />

            {/* Sliding Panel */}
            <motion.div
              key="customer-outstanding-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-full sm:max-w-[420px] bg-white shadow-2xl z-[101] flex flex-col"
            >
              {/* Header */}
              <div className="h-[56px] px-4 flex items-center justify-between border-b border-gray-200 bg-white shrink-0">
                <div className="flex gap-[12px] items-center">
                  <button
                    onClick={onClose}
                    className="flex items-center justify-center shrink-0 p-0 hover:opacity-70 active:opacity-50 transition-opacity touch-manipulation"
                  >
                    <div className="w-[32px] h-[32px] rotate-180">
                      <NavigateNextFill1Wght400Grad0Opsz482 />
                    </div>
                  </button>
                  <h1 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px] leading-[1.4] shrink-0 text-nowrap">
                    View Customer's Outstanding & Overdue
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
                    onClick={() => setActiveTab('Team Wise')}
                    className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                      activeTab === 'Team Wise' 
                        ? 'text-[#333] font-medium' 
                        : 'text-[#4f4f4f] font-normal'
                    }`}
                  >
                    Team Wise
                    {activeTab === 'Team Wise' && (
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
                      placeholder="Search by customer name, city, or ID..."
                      className="w-full h-[50px] pl-9 pr-3 bg-white border border-[#e0e0e0] rounded-[10px] text-[14px] text-[#333] placeholder:text-[#999] focus:outline-none focus:border-[#0095DA] transition-colors font-['Roboto',sans-serif]"
                    />
                  </div>
                </div>

                {/* Filter Chips */}
                <div className="px-4 pt-3 pb-0 bg-[#f9f9f9]">
                  <div className="flex flex-wrap gap-3">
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
                                {Object.keys(customerFilterOptions).map((attr) => (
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
                                  {customerFilterOptions[selectedCustomerAttribute]?.map((option) => {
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
                              {/* Left Side - Attributes */}
                              <div className="w-1/3 border-r border-gray-200 overflow-y-auto">
                                {Object.keys(distributorFilterOptions).map((attr) => (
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
                                  {distributorFilterOptions[selectedDistributorAttribute]?.map((option) => {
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

                {/* Table Content */}
                <div className="p-4">
                  {activeTab === 'Customer Wise' ? (
                    <div className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
                      {/* Scrollable Table */}
                      <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                        <table className="w-full">
                          <thead>
                            <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                              <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[180px] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">Customer</th>
                              <th className="text-right px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">Total Outstanding</th>
                              <th className="text-right px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">1-30 Days</th>
                              <th className="text-right px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">31-60 Days</th>
                              <th className="text-right px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">61-91 Days</th>
                              <th className="text-right px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Overdue</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">Customer BR ID</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">Customer External ID</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredData.map((item, index) => (
                              <tr key={item.id} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                <td className="sticky left-0 z-10 px-3 py-4 whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafbfc' }}>
                                  <div className="flex items-center gap-2">
                                    <span className="text-[14px] font-medium text-[#333]">{item.name}</span>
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
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap text-right bg-[#fef8e7]">{formatCurrency(item.totalOutstanding)}</td>
                                <td className="px-3 py-4 text-[14px] font-medium text-[#333] whitespace-nowrap text-right">{formatCurrency(item.days1to30)}</td>
                                <td className="px-3 py-4 text-[14px] font-medium text-[#333] whitespace-nowrap text-right">{formatCurrency(item.days31to60)}</td>
                                <td className="px-3 py-4 text-[14px] font-medium text-[#333] whitespace-nowrap text-right">{formatCurrency(item.days61to91)}</td>
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap text-right bg-[#fef2f2]">{formatCurrency(item.overdue)}</td>
                                <td className="px-3 py-4 whitespace-nowrap">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[14px] font-medium text-[#333]">{item.brId}</span>
                                    <button onClick={() => copyToClipboard(item.brId, 'Customer BR ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                      <Copy className="w-3 h-3 text-[#666]" />
                                    </button>
                                  </div>
                                </td>
                                <td className="px-3 py-4 whitespace-nowrap">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[14px] text-[#666]">{item.externalId}</span>
                                    <button onClick={() => copyToClipboard(item.externalId, 'Customer External ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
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
                  ) : (
                    <div className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
                      {/* Scrollable Table */}
                      <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                        <table className="w-full">
                          <thead>
                            <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                              <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[160px] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">User Name</th>
                              <th className="text-right px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">Total Outstanding</th>
                              <th className="text-right px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[110px]">Total Customers</th>
                              <th className="text-right px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">1-30 Days</th>
                              <th className="text-right px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">31-60 Days</th>
                              <th className="text-right px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">61-91 Days</th>
                              <th className="text-right px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Overdue</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[110px]">User BR ID</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[130px]">User External ID</th>
                            </tr>
                          </thead>
                          <tbody>
                            {mockTeamData.map((item, index) => (
                              <tr key={item.id} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                <td className="sticky left-0 z-10 px-3 py-4 whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafbfc' }}>
                                  <div className="flex items-center gap-2">
                                    <span className="text-[14px] font-medium text-[#333]">{item.name}</span>
                                    <button onClick={() => toast.success(`Calling ${item.name}...`)} className="p-1.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                      <Phone className="w-3.5 h-3.5 text-[#666] fill-[#666]" />
                                    </button>
                                  </div>
                                </td>
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap text-right bg-[#fef8e7]">{formatCurrency(item.totalOutstanding)}</td>
                                <td className="px-3 py-4 text-[14px] font-medium text-[#333] whitespace-nowrap text-right">{item.totalCustomers}</td>
                                <td className="px-3 py-4 text-[14px] font-medium text-[#333] whitespace-nowrap text-right">{formatCurrency(item.days1to30)}</td>
                                <td className="px-3 py-4 text-[14px] font-medium text-[#333] whitespace-nowrap text-right">{formatCurrency(item.days31to60)}</td>
                                <td className="px-3 py-4 text-[14px] font-medium text-[#333] whitespace-nowrap text-right">{formatCurrency(item.days61to91)}</td>
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap text-right bg-[#fef2f2]">{formatCurrency(item.overdue)}</td>
                                <td className="px-3 py-4 whitespace-nowrap">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[14px] font-medium text-[#333]">{item.brId}</span>
                                    <button onClick={() => copyToClipboard(item.brId, 'User BR ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                      <Copy className="w-3 h-3 text-[#666]" />
                                    </button>
                                  </div>
                                </td>
                                <td className="px-3 py-4 whitespace-nowrap">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[14px] text-[#666]">{item.externalId}</span>
                                    <button onClick={() => copyToClipboard(item.externalId, 'User External ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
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
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}