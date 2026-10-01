import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronDown, Calendar as CalendarIcon, Copy, Share2, Download, RefreshCw } from 'lucide-react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import FilterIcon from '../../imports/Icon-413-1223';
import { ImageWithFallback } from './figma/ImageWithFallback';
import headerImage from '../../imports/Screenshot_2026-06-02_at_8.52.01_AM.png';
import { toast } from 'sonner';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

interface CustomerActivityHistoryPageProps {
  isOpen: boolean;
  onClose: () => void;
  customerName: string;
}

export function CustomerActivityHistoryPage({ isOpen, onClose, customerName }: CustomerActivityHistoryPageProps) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [activeDateFilter, setActiveDateFilter] = React.useState('Today');
  const [activeActivityFilter, setActiveActivityFilter] = React.useState<string[]>([]);
  const [activeQuickFilter, setActiveQuickFilter] = React.useState<string | null>(null);
  const [isActivityFilterOpen, setIsActivityFilterOpen] = React.useState(false);
  const [tempActivityFilter, setTempActivityFilter] = React.useState<string[]>([]);
  
  // Share/Download state
  const [isSelectionMode, setIsSelectionMode] = React.useState(false);
  const [selectedActivities, setSelectedActivities] = React.useState<string[]>([]);

  // Copy to clipboard with fallback
  const copyToClipboard = (text: string) => {
    // Try modern Clipboard API first
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => {
          toast.success('Transaction ID copied!', { duration: 2000 });
        })
        .catch(() => {
          // Fallback method
          fallbackCopy(text);
        });
    } else {
      // Use fallback for older browsers or blocked clipboard
      fallbackCopy(text);
    }
  };

  const fallbackCopy = (text: string) => {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
      document.execCommand('copy');
      toast.success('Transaction ID copied!', { duration: 2000 });
    } catch (err) {
      toast.error('Failed to copy. Please copy manually.', { duration: 2000 });
    }
    
    document.body.removeChild(textArea);
  };

  interface Activity {
    id: string;
    activityName: string;
    date: string;
    time: string;
    performedBy: {
      name: string;
      type: 'sales_person' | 'customer' | 'self';
    };
    value?: string;
    transactionId?: string;
    status?: 'Pending' | 'Completed';
    icon?: string;
  }

  const MOCK_ACTIVITIES: Activity[] = [
    {
      id: '1',
      activityName: 'Order',
      date: '19 Feb 2026',
      time: '10:30 AM',
      performedBy: { name: 'You', type: 'self' },
      value: '₹45,000',
      transactionId: 'ORD-2026-1234',
      status: 'Pending',
    },
    {
      id: '2',
      activityName: 'Payment',
      date: '18 Feb 2026',
      time: '03:45 PM',
      performedBy: { name: 'Customer', type: 'customer' },
      value: '₹32,500',
      transactionId: 'PAY-2026-5678',
    },
    {
      id: '4',
      activityName: 'Dispatch',
      date: '16 Feb 2026',
      time: '09:20 AM',
      performedBy: { name: 'System', type: 'self' },
      value: '₹28,000',
      transactionId: 'DSP-2026-9012',
      status: 'Completed',
    },
    {
      id: '5',
      activityName: 'Product Demo',
      date: '15 Feb 2026',
      time: '02:30 PM',
      performedBy: { name: 'You', type: 'self' },
    },
    {
      id: '6',
      activityName: 'Return',
      date: '14 Feb 2026',
      time: '04:00 PM',
      performedBy: { name: 'Customer', type: 'customer' },
      value: '₹5,500',
      transactionId: 'RET-2026-3456',
    },
    {
      id: '7',
      activityName: 'Follow-up Call',
      date: '13 Feb 2026',
      time: '10:00 AM',
      performedBy: { name: 'Priya Sharma', type: 'sales_person' },
    },
    {
      id: '8',
      activityName: 'Order',
      date: '12 Feb 2026',
      time: '01:45 PM',
      performedBy: { name: 'Customer', type: 'customer' },
      value: '₹18,000',
      transactionId: 'ORD-2026-7890',
      status: 'Completed',
    },
    {
      id: '9',
      activityName: 'Stock Check',
      date: '11 Feb 2026',
      time: '11:30 AM',
      performedBy: { name: 'You', type: 'self' },
    },
    {
      id: '10',
      activityName: 'Payment',
      date: '10 Feb 2026',
      time: '05:15 PM',
      performedBy: { name: 'Customer', type: 'customer' },
      value: '₹42,000',
      transactionId: 'PAY-2026-2345',
    },
    {
      id: '11',
      activityName: 'Invoice',
      date: '19 Feb 2026',
      time: '09:00 AM',
      performedBy: { name: 'System', type: 'self' },
      value: '₹55,000',
      transactionId: 'INV-2026-3421',
      status: 'Pending',
    },
    {
      id: '12',
      activityName: 'Dispatch',
      date: '18 Feb 2026',
      time: '02:15 PM',
      performedBy: { name: 'System', type: 'self' },
      value: '₹22,000',
      transactionId: 'DSP-2026-4532',
      status: 'Pending',
    },
  ];

  // Filter logic
  const filteredActivities = React.useMemo(() => {
    let filtered = [...MOCK_ACTIVITIES];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(activity =>
        activity.activityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.transactionId?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Activity type filter
    if (activeActivityFilter.length > 0) {
      filtered = filtered.filter(activity =>
        activeActivityFilter.includes(activity.activityName)
      );
    }

    // Quick filters
    if (activeQuickFilter === 'Pending Orders') {
      filtered = filtered.filter(activity =>
        activity.activityName === 'Order' && activity.status === 'Pending'
      );
    } else if (activeQuickFilter === 'Invoices') {
      filtered = filtered.filter(activity =>
        activity.activityName === 'Invoice'
      );
    } else if (activeQuickFilter === 'Pending Invoices') {
      filtered = filtered.filter(activity =>
        activity.activityName === 'Invoice' && activity.status === 'Pending'
      );
    }

    return filtered;
  }, [searchQuery, activeActivityFilter, activeQuickFilter]);

  const toggleActivityFilter = (activityName: string) => {
    setActiveActivityFilter(prev =>
      prev.includes(activityName)
        ? prev.filter(name => name !== activityName)
        : [...prev, activityName]
    );
    setActiveQuickFilter(null); // Clear quick filter when using activity filter
  };

  const toggleTempActivityFilter = (activityName: string) => {
    setTempActivityFilter(prev =>
      prev.includes(activityName)
        ? prev.filter(name => name !== activityName)
        : [...prev, activityName]
    );
  };

  const openActivityFilterSheet = () => {
    setTempActivityFilter([...activeActivityFilter]);
    setIsActivityFilterOpen(true);
  };

  const applyActivityFilter = () => {
    setActiveActivityFilter([...tempActivityFilter]);
    setActiveQuickFilter(null);
    setIsActivityFilterOpen(false);
  };

  const cancelActivityFilter = () => {
    setTempActivityFilter([...activeActivityFilter]);
    setIsActivityFilterOpen(false);
  };

  const handleQuickFilter = (filterName: string) => {
    if (activeQuickFilter === filterName) {
      setActiveQuickFilter(null);
    } else {
      setActiveQuickFilter(filterName);
      setActiveActivityFilter([]); // Clear activity filter when using quick filter
    }
  };

  // Selection mode handlers
  const enterSelectionMode = () => {
    setIsSelectionMode(true);
    setSelectedActivities([]);
  };

  const exitSelectionMode = () => {
    setIsSelectionMode(false);
    setSelectedActivities([]);
  };

  const selectAllActivities = () => {
    setSelectedActivities(filteredActivities.map(a => a.id));
  };

  const deselectAllActivities = () => {
    setSelectedActivities([]);
  };

  const toggleSelectAll = () => {
    if (selectedActivities.length === filteredActivities.length) {
      deselectAllActivities();
    } else {
      selectAllActivities();
    }
  };

  const toggleActivitySelection = (activityId: string) => {
    setSelectedActivities(prev =>
      prev.includes(activityId)
        ? prev.filter(id => id !== activityId)
        : [...prev, activityId]
    );
  };

  const handleShare = () => {
    toast.success(`Sharing ${selectedActivities.length} activities`);
    exitSelectionMode();
  };

  const handleDownload = () => {
    toast.success(`Downloading ${selectedActivities.length} activities as PDF`);
    exitSelectionMode();
  };

  // Check if user selected mixed types (Invoices + Others)
  const hasMixedSelection = React.useMemo(() => {
    const selectedActivityData = filteredActivities.filter(a => selectedActivities.includes(a.id));
    const hasInvoices = selectedActivityData.some(a => a.activityName === 'Invoice');
    const hasOthers = selectedActivityData.some(a => a.activityName !== 'Invoice');
    return hasInvoices && hasOthers;
  }, [selectedActivities, filteredActivities]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="customer-activity-history-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[100] touch-none"
            style={{ touchAction: 'none' }}
          />
          
          {/* Full Screen Page */}
          <motion.div
            key="customer-activity-history-content"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed left-0 top-0 bottom-0 w-full sm:max-w-[400px] bg-white z-[101] overflow-hidden flex flex-col"
            style={{ minHeight: '100dvh' }}
          >
            {/* Header */}
            <div className="h-[54px] shrink-0 bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center justify-between px-4 z-[60] relative">
              <div className="flex gap-[12px] items-center overflow-hidden flex-1">
                <button 
                  onClick={onClose} 
                  className="flex items-center justify-center shrink-0 p-0 hover:opacity-70 active:opacity-50 transition-opacity touch-manipulation"
                >
                  <div className="w-[32px] h-[32px] rotate-180">
                    <NavigateNextFill1Wght400Grad0Opsz482 onClick={onClose} />
                  </div>
                </button>
                <h1 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[16px] leading-[1.4] truncate">
                  {customerName}'s Activity History
                </h1>
              </div>

              {/* Sync Button & Header Image */}
              <div className="flex items-center shrink-0 ml-4 gap-2">
                
                
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto bg-[#f9f9f9]">
              {/* Search & Filter Section */}
              <div className="bg-[#f9f9f9] pt-2 pb-0">
                <div className="bg-[#f9f9f9] pb-3 px-4 pt-1">
                  {/* Search Input */}
                  <div className="relative mb-4">
                    <div className="bg-white border border-[#e4e7eb] rounded-[10px] h-[50px] flex items-center px-4 hover:border-[#bdbdbd] transition-colors focus-within:border-[#0095DA] focus-within:ring-1 focus-within:ring-[#0095DA]">
                      <Search className="w-4 h-4 text-[#bdbdbd] mr-2" />
                      <input 
                        type="text" 
                        placeholder="Search activities..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-transparent outline-none text-[14px] text-[#4f4f4f] placeholder:text-[#bdbdbd]"
                      />
                    </div>
                  </div>

                  {/* Filters */}
                  <div className="flex flex-wrap gap-3">
                    {/* Date Filter */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-colors hover:bg-[rgba(0,149,218,0.2)] whitespace-nowrap">
                          <CalendarIcon className="w-3.5 h-3.5 text-[#333]" />
                          <span className="text-[#4f4f4f] text-[12px] font-medium">{activeDateFilter}</span>
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start" className="min-w-0 w-auto bg-white p-0.5 border border-gray-100 shadow-lg rounded-lg z-[200]">
                        <DropdownMenuItem 
                          onClick={() => setActiveDateFilter('Today')}
                          className={`text-[12px] px-2.5 py-1 cursor-pointer focus:bg-gray-50 ${activeDateFilter === 'Today' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                        >
                          Today
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => setActiveDateFilter('Yesterday')}
                          className={`text-[12px] px-2.5 py-1 cursor-pointer focus:bg-gray-50 ${activeDateFilter === 'Yesterday' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                        >
                          Yesterday
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => setActiveDateFilter('Last 7 Days')}
                          className={`text-[12px] px-2.5 py-1 cursor-pointer focus:bg-gray-50 ${activeDateFilter === 'Last 7 Days' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                        >
                          Last 7 Days
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => setActiveDateFilter('This Month')}
                          className={`text-[12px] px-2.5 py-1 cursor-pointer focus:bg-gray-50 ${activeDateFilter === 'This Month' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                        >
                          This Month
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => setActiveDateFilter('Last Month')}
                          className={`text-[12px] px-2.5 py-1 cursor-pointer focus:bg-gray-50 ${activeDateFilter === 'Last Month' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                        >
                          Last Month
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => setActiveDateFilter('Custom')}
                          className={`text-[12px] px-2.5 py-1 cursor-pointer focus:bg-gray-50 ${activeDateFilter === 'Custom' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                        >
                          Custom
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Activities Filter */}
                    <button 
                      onClick={openActivityFilterSheet}
                      className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-all whitespace-nowrap touch-manipulation active:scale-95 ${activeActivityFilter.length > 0 ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095da]' : 'bg-white border border-[#e4e7eb] hover:bg-gray-50 active:bg-gray-100'}`}
                    >
                      <div className="w-3.5 h-3.5 [--fill-0:#666]">
                        <FilterIcon />
                      </div>
                      <span className="text-[#4f4f4f] text-[12px] font-medium">
                        Activities{activeActivityFilter.length > 0 ? ` (${activeActivityFilter.length})` : ''}
                      </span>
                    </button>

                    {/* Quick Filters */}
                    <button 
                      onClick={() => handleQuickFilter('Pending Orders')}
                      className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-all whitespace-nowrap touch-manipulation ${activeQuickFilter === 'Pending Orders' ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095da]' : 'bg-white border border-[#e4e7eb] hover:bg-gray-50 active:bg-gray-100 active:scale-95'}`}
                    >
                      <span className="text-[#4f4f4f] text-[12px] font-medium">Pending Orders</span>
                    </button>

                    <button 
                      onClick={() => handleQuickFilter('Invoices')}
                      className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-all whitespace-nowrap touch-manipulation ${activeQuickFilter === 'Invoices' ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095da]' : 'bg-white border border-[#e4e7eb] hover:bg-gray-50 active:bg-gray-100 active:scale-95'}`}
                    >
                      <span className="text-[#4f4f4f] text-[12px] font-medium">Invoices</span>
                    </button>

                    <button 
                      onClick={() => handleQuickFilter('Pending Invoices')}
                      className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-all whitespace-nowrap touch-manipulation ${activeQuickFilter === 'Pending Invoices' ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095da]' : 'bg-white border border-[#e4e7eb] hover:bg-gray-50 active:bg-gray-100 active:scale-95'}`}
                    >
                      <span className="text-[#4f4f4f] text-[12px] font-medium">Pending Invoices</span>
                    </button>

                    {/* Bulk Select Button */}
                    
                  </div>
                </div>
              </div>

              {/* Content Area */}
              <div className="px-4 py-4 pb-24">
                {/* Selection Mode Banner */}
                {isSelectionMode && (
                  <div className="mb-3 bg-[#E3F2FD] border border-[#0095DA] rounded-[10px] p-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {/* Bulk Select Checkbox */}
                      <button
                        onClick={toggleSelectAll}
                        className="shrink-0 touch-manipulation active:scale-95 transition-transform"
                      >
                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                          selectedActivities.length === filteredActivities.length
                            ? 'bg-[#0095DA] border-[#0095DA]' 
                            : 'border-[#0095DA] bg-white'
                        }`}>
                          {selectedActivities.length === filteredActivities.length && (
                            <svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          )}
                        </div>
                      </button>

                      {/* Count */}
                      <span className="text-[#0095DA] text-[13px] font-medium">
                        {selectedActivities.length} selected
                      </span>
                    </div>
                    <button
                      onClick={exitSelectionMode}
                      className="text-[#0095DA] text-[13px] font-medium hover:underline"
                    >
                      Cancel
                    </button>
                  </div>
                )}

                {/* Activities List */}
                <div className="space-y-3">
                  {filteredActivities.map((activity) => {
                    const isSelected = selectedActivities.includes(activity.id);
                    return (
                      <div 
                        key={activity.id}
                        onClick={() => isSelectionMode && toggleActivitySelection(activity.id)}
                        className={`bg-white rounded-[10px] border p-3 transition-all ${
                          isSelectionMode 
                            ? isSelected 
                              ? 'border-[#0095DA] bg-[#E3F2FD] cursor-pointer' 
                              : 'border-[#e4e7eb] cursor-pointer hover:border-[#0095DA]'
                            : 'border-[#e4e7eb] hover:border-[#0095DA]'
                        }`}
                      >
                        {/* Checkbox in Selection Mode */}
                        {isSelectionMode && (
                          <div className="flex items-center justify-between mb-2">
                            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                              isSelected 
                                ? 'bg-[#0095DA] border-[#0095DA]' 
                                : 'border-[#bdbdbd] bg-white'
                            }`}>
                              {isSelected && (
                                <svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Top Row: Activity Name & Status Badge */}
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-[#333] text-[15px] font-medium">
                            {activity.activityName}
                          </h3>
                          {activity.status && (
                            <span className={`text-[10px] font-medium px-2 py-0.5 rounded ${activity.status === 'Pending' ? 'bg-[#FFF3E0] text-[#F78200]' : 'bg-[#E8F5E9] text-[#468847]'}`}>
                              {activity.status}
                            </span>
                          )}
                        </div>

                        {/* Second Row: By & Date Time */}
                        <div className={`flex items-center justify-between ${(activity.value || activity.transactionId) ? 'mb-2' : ''}`}>
                          <div className="flex items-center gap-1.5 text-[12px]">
                            <span className="text-[#828282]">By:</span>
                            <span className="text-[#333] font-medium">{activity.performedBy.name}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-[12px] text-[#828282] shrink-0">
                            <span>{activity.date}</span>
                            <span>•</span>
                            <span>{activity.time}</span>
                          </div>
                        </div>

                        {/* Value & Transaction ID */}
                        {(activity.value || activity.transactionId) && (
                          <div className="flex items-center gap-4 pt-2 border-t border-[#e4e7eb]">
                            {activity.value && (
                              <div className="flex items-center gap-1.5">
                                <span className="text-[#828282] text-[12px]">Value:</span>
                                <span className="text-[#333] text-[13px] font-semibold">{activity.value}</span>
                              </div>
                            )}
                            {activity.transactionId && (
                              <div className="flex items-center gap-1.5">
                                <span className="text-[#828282] text-[12px]">ID:</span>
                                <button 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    copyToClipboard(activity.transactionId!);
                                  }}
                                  className="flex items-center gap-1 text-[#4f4f4f] text-[11px] font-mono bg-[#f9f9f9] px-2 py-0.5 rounded hover:bg-[#e4e7eb] active:scale-95 transition-all"
                                >
                                  {activity.transactionId}
                                  <Copy className="w-3 h-3" />
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Activity Filter Bottom Sheet */}
          <AnimatePresence>
            {isActivityFilterOpen && (
              <>
                {/* Bottom Sheet Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={cancelActivityFilter}
                  className="fixed inset-0 bg-black/50 z-[150]"
                />

                {/* Bottom Sheet */}
                <motion.div
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                  className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[20px] z-[151] shadow-[0_-4px_20px_rgba(0,0,0,0.15)] max-w-[400px] mx-auto"
                >
                  {/* Handle */}
                  <div className="flex justify-center pt-3 pb-2">
                    <div className="w-10 h-1 bg-gray-300 rounded-full" />
                  </div>

                  {/* Header */}
                  <div className="px-4 pb-3 pt-2">
                    <h3 className="text-[#333] text-[20px] font-medium">Filter Activities</h3>
                    <p className="text-[#828282] text-[13px] mt-1">Select specific activities to filter the view.</p>
                  </div>

                  {/* Options with Checkboxes on Right */}
                  <div className="p-4 flex flex-col space-y-3 max-h-[50vh] overflow-y-auto">
                    {['Order', 'Payment', 'Dispatch', 'Return', 'Invoice', 'Stock Check', 'Product Demo', 'Follow-up Call'].map((activityType) => {
                      const isSelected = tempActivityFilter.includes(activityType);
                      return (
                        <div
                          key={activityType}
                          onClick={() => toggleTempActivityFilter(activityType)}
                          className={`
                            flex items-center justify-between px-4 py-4 rounded-xl border cursor-pointer transition-all duration-200
                            ${isSelected 
                              ? 'border-[#0095da] bg-[#0095da]/5' 
                              : 'border-gray-100 bg-white hover:bg-gray-50'
                            }
                          `}
                        >
                          <span className={`text-sm font-medium ${isSelected ? 'text-[#0095da]' : 'text-[#4f4f4f]'}`}>
                            {activityType}
                          </span>
                          <div className={`
                            w-5 h-5 rounded border flex items-center justify-center transition-colors
                            ${isSelected 
                              ? 'bg-[#0095da] border-[#0095da]' 
                              : 'border-gray-300 bg-white'
                            }
                          `}>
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

                  {/* CTA Buttons */}
                  <div className="flex flex-col gap-3 pt-2 pb-6 px-4">
                    <button
                      onClick={applyActivityFilter}
                      className="w-full h-[50px] bg-[#0095da] hover:bg-[#0086c4] text-white text-[16px] font-medium rounded-xl transition-colors"
                    >
                      Apply Filter
                    </button>
                    <button
                      onClick={cancelActivityFilter}
                      className="w-full text-[#828282] hover:text-[#4f4f4f] text-[14px] font-medium transition-colors"
                    >
                      Reset
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Floating Action Button (FAB) - Only visible when not in selection mode */}
          {isOpen && !isSelectionMode && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              onClick={enterSelectionMode}
              className="fixed bottom-6 right-6 sm:right-[calc((100vw-400px)/2+24px)] w-14 h-14 bg-[#0095DA] rounded-full shadow-lg flex items-center justify-center hover:bg-[#0086c4] active:scale-95 transition-all z-[110] touch-manipulation"
            >
              <Share2 className="w-6 h-6 text-white" />
            </motion.button>
          )}

          {/* Continue Button when in selection mode */}
          {isOpen && isSelectionMode && selectedActivities.length > 0 && (
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="fixed bottom-0 left-0 right-0 max-w-[400px] mx-auto bg-white border-t border-[#e4e7eb] p-4 z-[110] shadow-[0_-4px_20px_rgba(0,0,0,0.1)]"
            >
              {/* Pro Tip Note - Always visible */}
              <div className="mb-3 bg-[#E8F5F9] border border-[#90CAF9] rounded-[10px] p-3">
                <div className="flex items-start gap-2">
                  
                  <div className="flex-1">
                    <p className="leading-relaxed text-[#4f4f4f] text-[12px]">
                      <span className="font-semibold">💡 Pro Tip:</span> For efficient sharing, select <span className="font-medium">Invoices separately</span> for WhatsApp/Messenger (optimized for transaction details), and <span className="font-medium">other activities separately</span> to preserve all information without overwhelming recipients.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={handleShare}
                  className="flex-1 h-[50px] bg-[#0095DA] rounded-xl text-white text-[15px] font-medium hover:bg-[#0086c4] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
                <button
                  onClick={handleDownload}
                  className="flex-1 h-[50px] bg-white border-2 border-[#0095DA] text-[#0095DA] hover:bg-[#E3F2FD] rounded-xl text-[15px] font-medium active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download
                </button>
              </div>
            </motion.div>
          )}
        </>
      )}
    </AnimatePresence>
  );
}