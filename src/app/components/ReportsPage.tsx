import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronRight, PackageX, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import { PendingOrdersDetailPageView2 } from './PendingOrdersDetailPageView2';
import { ComingSoonPage } from './ComingSoonPage';
import { OrderVsDispatchPage } from './OrderVsDispatchPage';
import { TeamProductivityPage } from './TeamProductivityPage';
import { CustomerOutstandingOverduePage } from './CustomerOutstandingOverduePage';
import { CustomerOfftakePage } from './CustomerOfftakePage';
import { PendingOrdersPrimaryPage } from './PendingOrdersPrimaryPage';
import { SalesPerformancePrimaryPage } from './SalesPerformancePrimaryPage';
import { OutletCoverageSummaryPage } from './OutletCoverageSummaryPage';
import { LeadPipelineSummaryPage } from './LeadPipelineSummaryPage';
import { SellInVsSellOutSecondaryPage } from './SellInVsSellOutSecondaryPage';
import { SellInVsSellOutPrimaryPage } from './SellInVsSellOutPrimaryPage';
import { OutOfStockReportPage } from './OutOfStockReportPage';
import { AssetTrackingReportPage } from './AssetTrackingReportPage';

import { useNavigate } from 'react-router';

interface ReportsPageProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function ReportsPage({ isOpen = true, onClose }: ReportsPageProps) {
  const navigate = useNavigate();
  
  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      navigate(-1); // Go back if no onClose is provided
    }
  };

  const [expandedSection, setExpandedSection] = React.useState<string | null>(null);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedFilter, setSelectedFilter] = React.useState<string>('All');
  const [isPendingOrdersDetailOpen, setIsPendingOrdersDetailOpen] = React.useState(false);
  const [isOrderVsDispatchOpen, setIsOrderVsDispatchOpen] = React.useState(false);
  const [isSalesPerformanceOpen, setIsSalesPerformanceOpen] = React.useState(false);
  const [isTeamProductivityOpen, setIsTeamProductivityOpen] = React.useState(false);
  const [isCustomerOutstandingOverdueOpen, setIsCustomerOutstandingOverdueOpen] = React.useState(false);
  const [isCustomerOfftakeOpen, setIsCustomerOfftakeOpen] = React.useState(false);
  const [isPendingOrdersPrimaryOpen, setIsPendingOrdersPrimaryOpen] = React.useState(false);
  const [isSalesPerformancePrimaryOpen, setIsSalesPerformancePrimaryOpen] = React.useState(false);
  const [isOutletCoverageSummaryOpen, setIsOutletCoverageSummaryOpen] = React.useState(false);
  const [isLeadPipelineSummaryOpen, setIsLeadPipelineSummaryOpen] = React.useState(false);
  const [isSellInVsSellOutOpen, setIsSellInVsSellOutOpen] = React.useState(false);
  const [isSellInVsSellOutPrimaryOpen, setIsSellInVsSellOutPrimaryOpen] = React.useState(false);
  const [isOutOfStockReportOpen, setIsOutOfStockReportOpen] = React.useState(false);
  const [isAssetTrackingReportOpen, setIsAssetTrackingReportOpen] = React.useState(false);
  const scrollPositionRef = React.useRef(0);
  const [isLoading, setIsLoading] = React.useState(true);
  const [loadingTextIndex, setLoadingTextIndex] = React.useState(0);

  const loadingMessages = [
    'Loading your reports...',
    'Gathering insights...',
    'Analyzing data...',
    'Almost there...'
  ];

  // Loading screen effect
  React.useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      
      // Text rotation interval
      const textInterval = setInterval(() => {
        setLoadingTextIndex(prev => (prev + 1) % loadingMessages.length);
      }, 1200); // Slower text rotation (1.2 seconds per message)
      
      // Hide loading after 3 seconds
      const loadingTimer = setTimeout(() => {
        setIsLoading(false);
      }, 3000);
      
      return () => {
        clearInterval(textInterval);
        clearTimeout(loadingTimer);
      };
    }
  }, [isOpen]);

  // Define available reports - add new reports here
  const availableReports = React.useMemo(() => [
    { id: 'sell-in-vs-sell-out', name: 'Customer\'s Sell-in vs Sell-out', filterLabel: 'Customer\'s Sell-in vs Sell-out' },
    { id: 'sell-in-vs-sell-out-primary', name: 'Distributor\'s Sell-in vs Sell-out', filterLabel: 'Distributor\'s Sell-in vs Sell-out' },
    { id: 'pending-orders', name: 'Pending Orders (Secondary)', filterLabel: 'Pending Orders (Secondary)' },
    { id: 'order-vs-dispatch', name: 'Sales Performance (Secondary)', filterLabel: 'Sales Performance (Secondary)' },
    { id: 'team-productivity', name: 'Team Productivity & Adherence', filterLabel: 'Team Productivity' },
    { id: 'customer-outstanding-overdue', name: 'Customer Outstanding & Overdue', filterLabel: 'Customer Outstanding & Overdue' },
    { id: 'customer-offtake', name: "Customer's Offtake (Tertiary)", filterLabel: "Customer's Offtake (Tertiary)" },
    { id: 'pending-orders-primary', name: 'Pending Orders (Primary)', filterLabel: 'Pending Orders (Primary)' },
    { id: 'sales-performance-primary', name: 'Sales Performance (Primary)', filterLabel: 'Sales Performance (Primary)' },
    { id: 'outlet-coverage-summary', name: 'Network Coverage Summary', filterLabel: 'Network Coverage Summary' },
    { id: 'lead-pipeline-summary', name: 'Lead Pipeline Summary', filterLabel: 'Lead Pipeline Summary' },
    { id: 'out-of-stock-report', name: 'Out of Stock Report', filterLabel: 'Out of Stock' },
    { id: 'asset-tracking', name: 'Asset Tracking', filterLabel: 'Asset Tracking' },
    // Add more reports here as they are created
  ], []);

  // Enhanced Mock data with more variety
  const allPendingOrders = [
    { id: 'ORD-1234', customer: 'ABC Retailers', value: 125000, items: 450, date: '2026-01-08' },
    { id: 'ORD-1235', customer: 'XYZ Distributors', value: 89000, items: 320, date: '2026-01-09' },
    { id: 'ORD-1236', customer: 'Metro Stores', value: 156000, items: 580, date: '2026-01-09' },
    { id: 'ORD-1237', customer: 'City Mart', value: 98000, items: 280, date: '2026-01-10' },
    { id: 'ORD-1238', customer: 'Super Bazaar', value: 112000, items: 380, date: '2026-01-10' },
    { id: 'ORD-1239', customer: 'Fresh Mart', value: 78000, items: 245, date: '2026-01-08' },
    { id: 'ORD-1240', customer: 'Prime Stores', value: 145000, items: 520, date: '2026-01-09' },
    { id: 'ORD-1241', customer: 'Quick Shop', value: 67000, items: 198, date: '2026-01-10' },
  ];

  const productWiseData = [
    { name: 'Product A', value: 125000, volume: 2500, customers: 45 },
    { name: 'Product B', value: 98000, volume: 1960, customers: 38 },
    { name: 'Product C', value: 87500, volume: 1750, customers: 32 },
    { name: 'Product D', value: 65000, volume: 1300, customers: 28 },
  ];

  const customerWiseData = [
    { name: 'ABC Retailers', value: 85000, volume: 1700, orders: 12 },
    { name: 'XYZ Distributors', value: 72000, volume: 1440, orders: 10 },
    { name: 'Metro Stores', value: 68000, volume: 1360, orders: 9 },
    { name: 'City Mart', value: 55000, volume: 1100, orders: 8 },
  ];

  const sellInVsSellOutData = [
    { name: 'Jan', dispatch: 4000, offtake: 2400 },
    { name: 'Feb', dispatch: 3000, offtake: 1398 },
    { name: 'Mar', dispatch: 2000, offtake: 9800 },
    { name: 'Apr', dispatch: 2780, offtake: 3908 },
    { name: 'May', dispatch: 1890, offtake: 4800 },
    { name: 'Jun', dispatch: 2390, offtake: 3800 },
  ];

  // Filter data based on search and selected filter
  const filteredOrders = React.useMemo(() => {
    let filtered = [...allPendingOrders];
    
    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(order => 
        order.id.toLowerCase().includes(query) ||
        order.customer.toLowerCase().includes(query) ||
        order.date.includes(query)
      );
    }
    
    return filtered;
  }, [searchQuery]);

  // Determine which data to show based on filter
  const displayData = React.useMemo(() => {
    if (selectedFilter === 'Pending Orders') {
      return { pendingOrders: filteredOrders };
    }
    return { pendingOrders: filteredOrders };
  }, [selectedFilter, filteredOrders]);
  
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

  // Re-lock body scroll when returning from detail page
  React.useEffect(() => {
    if (isOpen && !isPendingOrdersDetailOpen && !isOrderVsDispatchOpen && !isSalesPerformanceOpen && !isTeamProductivityOpen && !isCustomerOutstandingOverdueOpen && !isCustomerOfftakeOpen && !isPendingOrdersPrimaryOpen && !isSalesPerformancePrimaryOpen && !isSellInVsSellOutOpen && !isSellInVsSellOutPrimaryOpen && !isOutletCoverageSummaryOpen && !isLeadPipelineSummaryOpen && !isOutOfStockReportOpen && !isAssetTrackingReportOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.height = '100%';
    }
  }, [isPendingOrdersDetailOpen, isOrderVsDispatchOpen, isSalesPerformanceOpen, isTeamProductivityOpen, isCustomerOutstandingOverdueOpen, isCustomerOfftakeOpen, isPendingOrdersPrimaryOpen, isSalesPerformancePrimaryOpen, isSellInVsSellOutOpen, isSellInVsSellOutPrimaryOpen, isOpen, isOutOfStockReportOpen]);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="reports-page-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="fixed inset-0 bg-black/50 z-[100] touch-none"
              style={{ touchAction: 'none' }}
            />
            
            {/* Loading Screen */}
            <AnimatePresence>
              {isLoading && (
                <motion.div
                  key="loading-screen"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="fixed inset-0 bg-white z-[102] flex flex-col items-center justify-center"
                >
                  {/* Loading Animation */}
                  <div className="relative w-24 h-24 mb-8">
                    {/* Outer rotating circle */}
                    <motion.div
                      className="absolute inset-0 border-4 border-[#e4e7eb] rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#0095DA] rounded-full" />
                    </motion.div>
                    
                    {/* Inner pulsing circle */}
                    <motion.div
                      className="absolute inset-4 bg-gradient-to-br from-[#0095DA]/20 to-[#F78200]/20 rounded-full"
                      animate={{ scale: [0.9, 1.1, 0.9], opacity: [0.5, 0.8, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                    
                    {/* Center icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-10 h-10 text-[#0095DA]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                  </div>
                  
                  {/* Loading Text - Animated rotation */}
                  <div className="h-16 flex items-center justify-center">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={loadingTextIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.4 }}
                        className="text-[#4f4f4f] text-[18px] font-medium"
                      >
                        {loadingMessages[loadingTextIndex]}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="w-48 h-1 bg-[#e4e7eb] rounded-full overflow-hidden mt-4">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#0095DA] to-[#F78200]"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 3, ease: "easeInOut" }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Full Screen Page */}
            <motion.div
              key="reports-page-content"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed left-0 top-0 bottom-0 w-full sm:max-w-[400px] bg-white z-[101] overflow-hidden flex flex-col"
              style={{ minHeight: '100dvh' }}
            >
              {/* Header */}
              <div className="h-[54px] shrink-0 bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center px-4 z-50 relative">
                <div className="flex gap-[12px] items-center">
                  <button 
                    onClick={handleClose} 
                    className="flex items-center justify-center shrink-0 p-0 hover:opacity-70 active:opacity-50 transition-opacity touch-manipulation"
                  >
                    <div className="w-[32px] h-[32px] rotate-180">
                      <NavigateNextFill1Wght400Grad0Opsz482 onClick={handleClose} />
                    </div>
                  </button>
                  <h1 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px] leading-[1.4] shrink-0 text-nowrap">
                    All Reports
                  </h1>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto bg-[#f9f9f9] px-4 py-4">
                {/* Search Bar */}
                <div className="relative mb-4">
                  <div className="bg-white border border-[#e4e7eb] rounded-[10px] h-[50px] flex items-center px-4 hover:border-[#bdbdbd] transition-colors focus-within:border-[#0095DA] focus-within:ring-1 focus-within:ring-[#0095DA]">
                    <Search className="w-4 h-4 text-[#bdbdbd] mr-2" />
                    <input 
                      type="text" 
                      placeholder="Search by report name..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-transparent outline-none text-[14px] text-[#4f4f4f] placeholder:text-[#bdbdbd]"
                    />
                  </div>
                </div>

                {/* Filter Chips */}
                <div className="hidden gap-3 mb-4 overflow-x-auto no-scrollbar">
                  {/* All Filter */}
                  <button
                    onClick={() => setSelectedFilter('All')}
                    className={`h-[32px] rounded-[10px] px-3 flex items-center justify-center transition-all whitespace-nowrap touch-manipulation active:scale-95 ${
                      selectedFilter === 'All'
                        ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095DA] active:bg-[rgba(0,149,218,0.2)]' 
                        : 'bg-white border border-[#e4e7eb] hover:bg-gray-50 active:bg-gray-100'
                    }`}
                  >
                    <span className={`text-[12px] font-medium ${
                      selectedFilter === 'All' ? 'text-[#0095DA]' : 'text-[#4f4f4f]'
                    }`}>
                      All
                    </span>
                  </button>
                  
                  {/* Dynamic Report Filters */}
                  {availableReports.map((report) => (
                    <button
                      key={report.id}
                      onClick={() => setSelectedFilter(report.filterLabel)}
                      className={`h-[32px] rounded-[10px] px-3 flex items-center justify-center transition-all whitespace-nowrap touch-manipulation active:scale-95 ${
                        selectedFilter === report.filterLabel
                          ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095DA] active:bg-[rgba(0,149,218,0.2)]' 
                          : 'bg-white border border-[#e4e7eb] hover:bg-gray-50 active:bg-gray-100'
                      }`}
                    >
                      <span className={`text-[12px] font-medium ${
                        selectedFilter === report.filterLabel ? 'text-[#0095DA]' : 'text-[#4f4f4f]'
                      }`}>
                        {report.filterLabel}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Info Note */}
                <div className="mb-4 px-3 py-2.5 bg-[#fffbeb] border border-[#fde68a] rounded-lg">
                  <p className="font-['Roboto',sans-serif] text-[#333333] text-[12px] leading-relaxed">
                    MTD summary. Tap any report for details.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Customer's Sell-in vs Sell-out Section */}
                  {(selectedFilter === 'All' || selectedFilter === "Customer's Sell-in vs Sell-out") && (
                    <div 
                      className="bg-white rounded-[12px] p-4 shadow-sm border border-[#e4e7eb] cursor-pointer hover:shadow-md active:scale-[0.99] transition-all"
                      onClick={() => setIsSellInVsSellOutOpen(true)}
                    >
                      <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#f0f0f0]">
                        <h2 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px]">
                          Customer's Sell-in vs Sell-out
                        </h2>
                        <ChevronRight className="w-5 h-5 text-[#828282]" />
                      </div>
                      

                      <div className="space-y-4">
                        {/* Value Section */}
                        <div className="border-l-[3px] border-[#0095DA] pl-3">
                           <div className="flex items-center justify-between mb-2">
                             <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Value</span>
                           </div>
                           <div className="space-y-2">
                              {/* Sell-in */}
                              <div className="flex items-center gap-2">
                                <span className="text-[12px] text-[#666] w-28">Sell-in</span>
                                <div className="flex-1 relative overflow-hidden">
                                  <motion.div 
                                    className="h-4 bg-[#7CC6EA]"
                                    initial={{ width: 0 }}
                                    animate={{ width: '68%' }}
                                    transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                                  />
                                </div>
                                <span className="text-[14px] font-bold text-[#1a1a1a] w-16 text-right">₹24.5L</span>
                              </div>
                              {/* Sell-out */}
                              <div className="flex items-center gap-2">
                                <span className="text-[12px] text-[#666] w-28">Sell-out</span>
                                <div className="flex-1 relative overflow-hidden">
                                  <motion.div 
                                    className="h-4 bg-[#7CC6EA]"
                                    initial={{ width: 0 }}
                                    animate={{ width: '74%' }}
                                    transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
                                  />
                                </div>
                                <span className="text-[14px] font-bold text-[#1a1a1a] w-16 text-right">₹26.8L</span>
                              </div>
                           </div>
                        </div>

                        {/* Volume Section */}
                        <div className="border-l-[3px] border-[#F78200] pl-3">
                           <div className="flex items-center justify-between mb-2">
                             <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Volume</span>
                           </div>
                           <div className="space-y-2">
                              {/* Sell-in */}
                              <div className="flex items-center gap-2">
                                <span className="text-[12px] text-[#666] w-28">Sell-in</span>
                                <div className="flex-1 relative overflow-hidden">
                                  <motion.div 
                                    className="h-4 bg-[#F7BD7C]"
                                    initial={{ width: 0 }}
                                    animate={{ width: '62%' }}
                                    transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
                                  />
                                </div>
                                <span className="text-[14px] font-bold text-[#1a1a1a] w-16 text-right">48,250</span>
                              </div>
                              {/* Sell-out */}
                              <div className="flex items-center gap-2">
                                <span className="text-[12px] text-[#666] w-28">Sell-out</span>
                                <div className="flex-1 relative overflow-hidden">
                                  <motion.div 
                                    className="h-4 bg-[#F7BD7C]"
                                    initial={{ width: 0 }}
                                    animate={{ width: '71%' }}
                                    transition={{ duration: 0.8, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
                                  />
                                </div>
                                <span className="text-[14px] font-bold text-[#1a1a1a] w-16 text-right">52,100</span>
                              </div>
                           </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Distributor's Sell-in vs Sell-out Section */}
                  {(selectedFilter === 'All' || selectedFilter === "Distributor's Sell-in vs Sell-out") && (
                    <div 
                      className="bg-white rounded-[12px] p-4 shadow-sm border border-[#e4e7eb] cursor-pointer hover:shadow-md active:scale-[0.99] transition-all"
                      onClick={() => setIsSellInVsSellOutPrimaryOpen(true)}
                    >
                      <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#f0f0f0]">
                        <h2 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px]">
                          Distributor's Sell-in vs Sell-out
                        </h2>
                        <ChevronRight className="w-5 h-5 text-[#828282]" />
                      </div>
                      

                      <div className="space-y-4">
                        {/* Value Section */}
                        <div className="border-l-[3px] border-[#0095DA] pl-3">
                           <div className="flex items-center justify-between mb-2">
                             <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Value</span>
                           </div>
                           <div className="space-y-2">
                              {/* Sell-in */}
                              <div className="flex items-center gap-2">
                                <span className="text-[12px] text-[#666] w-28">Sell-in</span>
                                <div className="flex-1 relative overflow-hidden">
                                  <motion.div 
                                    className="h-4 bg-[#7CC6EA]"
                                    initial={{ width: 0 }}
                                    animate={{ width: '85%' }}
                                    transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                                  />
                                </div>
                                <span className="text-[14px] font-bold text-[#1a1a1a] w-16 text-right">₹8.2M</span>
                              </div>
                              {/* Sell-out */}
                              <div className="flex items-center gap-2">
                                <span className="text-[12px] text-[#666] w-28">Sell-out</span>
                                <div className="flex-1 relative overflow-hidden">
                                  <motion.div 
                                    className="h-4 bg-[#7CC6EA]"
                                    initial={{ width: 0 }}
                                    animate={{ width: '93%' }}
                                    transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
                                  />
                                </div>
                                <span className="text-[14px] font-bold text-[#1a1a1a] w-16 text-right">₹9.1M</span>
                              </div>
                           </div>
                        </div>

                        {/* Volume Section */}
                        <div className="border-l-[3px] border-[#F78200] pl-3">
                           <div className="flex items-center justify-between mb-2">
                             <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Volume</span>
                           </div>
                           <div className="space-y-2">
                              {/* Sell-in */}
                              <div className="flex items-center gap-2">
                                <span className="text-[12px] text-[#666] w-28">Sell-in</span>
                                <div className="flex-1 relative overflow-hidden">
                                  <motion.div 
                                    className="h-4 bg-[#F7BD7C]"
                                    initial={{ width: 0 }}
                                    animate={{ width: '80%' }}
                                    transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
                                  />
                                </div>
                                <span className="text-[14px] font-bold text-[#1a1a1a] w-16 text-right">15,400</span>
                              </div>
                              {/* Sell-out */}
                              <div className="flex items-center gap-2">
                                <span className="text-[12px] text-[#666] w-28">Sell-out</span>
                                <div className="flex-1 relative overflow-hidden">
                                  <motion.div 
                                    className="h-4 bg-[#F7BD7C]"
                                    initial={{ width: 0 }}
                                    animate={{ width: '88%' }}
                                    transition={{ duration: 0.8, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
                                  />
                                </div>
                                <span className="text-[14px] font-bold text-[#1a1a1a] w-16 text-right">18,200</span>
                              </div>
                           </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Pending Orders (Secondary) Section - TABLE VIEW ONLY */}
                  {(selectedFilter === 'All' || selectedFilter === 'Pending Orders (Secondary)') && (
                    <div 
                      className="bg-white rounded-[12px] p-4 shadow-sm border border-[#e4e7eb] cursor-pointer hover:shadow-md active:scale-[0.99] transition-all"
                      onClick={() => setIsPendingOrdersDetailOpen(true)}
                    >
                      <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#f0f0f0]">
                        <h2 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px]">
                          Pending Orders (Secondary)
                        </h2>
                        <ChevronRight className="w-5 h-5 text-[#828282]" />
                      </div>
                      
                      <div className="space-y-4">
                        {/* Orders */}
                        <div className="border-l-[3px] border-[#F7BD7C] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Orders</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-14">Total</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '100%' }}
                                  transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-10 text-right">20</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-14">Pending</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#F7BD7C]"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${(displayData.pendingOrders.length / 20) * 100}%` }}
                                  transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#F78200] w-10 text-right">{displayData.pendingOrders.length}</span>
                            </div>
                          </div>
                        </div>

                        {/* Value */}
                        <div className="border-l-[3px] border-[#F7BD7C] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Value</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-14">Total</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '100%' }}
                                  transition={{ duration: 0.8, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-14 text-right">₹1.5M</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-14">Pending</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#F7BD7C]"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${((displayData.pendingOrders.reduce((sum, order) => sum + order.value, 0)) / 1500000) * 100}%` }}
                                  transition={{ duration: 0.8, delay: 0.7, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#F78200] w-14 text-right">₹{(displayData.pendingOrders.reduce((sum, order) => sum + order.value, 0) / 1000).toFixed(0)}K</span>
                            </div>
                          </div>
                        </div>

                        {/* Volume */}
                        <div className="border-l-[3px] border-[#F7BD7C] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Volume</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-14">Total</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '100%' }}
                                  transition={{ duration: 0.8, delay: 0.9, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-14 text-right">5,000</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-14">Pending</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#F7BD7C]"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${(displayData.pendingOrders.reduce((sum, order) => sum + order.items, 0) / 5000) * 100}%` }}
                                  transition={{ duration: 0.8, delay: 1.1, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#F78200] w-14 text-right">{displayData.pendingOrders.reduce((sum, order) => sum + order.items, 0).toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Sales Performance (Secondary) Section - TABLE VIEW ONLY */}
                  {(selectedFilter === 'All' || selectedFilter === 'Sales Performance (Secondary)') && (
                    <div 
                      className="bg-white rounded-[12px] p-4 shadow-sm border border-[#e4e7eb] cursor-pointer hover:shadow-md active:scale-[0.99] transition-all"
                      onClick={() => setIsSalesPerformanceOpen(true)}
                    >
                      <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#f0f0f0]">
                        <h2 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px]">
                          Sales Performance (Secondary)
                        </h2>
                        <ChevronRight className="w-5 h-5 text-[#828282]" />
                      </div>

                      <div className="space-y-4">
                        {/* Value Section */}
                        <div className="border-l-[3px] border-[#7CC6EA] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Value</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-14">Order</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '100%' }}
                                  transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-14 text-right">₹713K</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#999] w-14">LMTD Order</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#d1d5db]"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${(685000 / 713000) * 100}%` }}
                                  transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-medium text-[#999] w-14 text-right">₹685K</span>
                            </div>
                            <div className="flex items-center gap-2 pt-1">
                              <span className="text-[12px] text-[#666] w-14">Trend</span>
                              <div className="flex-1"></div>
                              <div className="flex items-center gap-1">
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
                                  <path d="M7 3L10 6.5L7 10M4 3L7 6.5L4 10" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-90 7 7)"/>
                                </svg>
                                <span className="text-[14px] font-semibold text-[#16a34a]">+4.1%</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 pt-2">
                              <span className="text-[12px] text-[#666] w-14">Dispatch</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#F7BD7C]"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${(627000 / 713000) * 100}%` }}
                                  transition={{ duration: 0.8, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#F78200] w-14 text-right">₹627K</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#999] w-14">LMTD Dispatch</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#d1d5db]"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${(595000 / 713000) * 100}%` }}
                                  transition={{ duration: 0.8, delay: 0.7, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-medium text-[#999] w-14 text-right">₹595K</span>
                            </div>
                            <div className="flex items-center gap-2 pt-1">
                              <span className="text-[12px] text-[#666] w-14">Trend</span>
                              <div className="flex-1"></div>
                              <div className="flex items-center gap-1">
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
                                  <path d="M7 3L10 6.5L7 10M4 3L7 6.5L4 10" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-90 7 7)"/>
                                </svg>
                                <span className="text-[14px] font-semibold text-[#16a34a]">+5.4%</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Volume Section */}
                        <div className="border-l-[3px] border-[#7CC6EA] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Volume</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-14">Order</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '100%' }}
                                  transition={{ duration: 0.8, delay: 0.9, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-14 text-right">14,150</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#999] w-14">LMTD Order</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#d1d5db]"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${(13500 / 14150) * 100}%` }}
                                  transition={{ duration: 0.8, delay: 1.1, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-medium text-[#999] w-14 text-right">13,500</span>
                            </div>
                            <div className="flex items-center gap-2 pt-1">
                              <span className="text-[12px] text-[#666] w-14">Trend</span>
                              <div className="flex-1"></div>
                              <div className="flex items-center gap-1">
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
                                  <path d="M7 3L10 6.5L7 10M4 3L7 6.5L4 10" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-90 7 7)"/>
                                </svg>
                                <span className="text-[14px] font-semibold text-[#16a34a]">+4.8%</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 pt-2">
                              <span className="text-[12px] text-[#666] w-14">Dispatch</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#F7BD7C]"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${(12450 / 14150) * 100}%` }}
                                  transition={{ duration: 0.8, delay: 1.3, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#F78200] w-14 text-right">12,450</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#999] w-14">LMTD Dispatch</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#d1d5db]"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${(11800 / 14150) * 100}%` }}
                                  transition={{ duration: 0.8, delay: 1.5, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-medium text-[#999] w-14 text-right">11,800</span>
                            </div>
                            <div className="flex items-center gap-2 pt-1">
                              <span className="text-[12px] text-[#666] w-14">Trend</span>
                              <div className="flex-1"></div>
                              <div className="flex items-center gap-1">
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
                                  <path d="M7 3L10 6.5L7 10M4 3L7 6.5L4 10" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-90 7 7)"/>
                                </svg>
                                <span className="text-[14px] font-semibold text-[#16a34a]">+5.5%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Customer's Offtake (Tertiary) Section - TABLE VIEW ONLY */}
                  {(selectedFilter === 'All' || selectedFilter === "Customer's Offtake (Tertiary)") && (
                    <div 
                      className="bg-white rounded-[12px] p-4 shadow-sm border border-[#e4e7eb] cursor-pointer hover:shadow-md active:scale-[0.99] transition-all"
                      onClick={() => setIsCustomerOfftakeOpen(true)}
                    >
                      <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#f0f0f0]">
                        <h2 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px]">
                          Customer's Offtake (Tertiary)
                        </h2>
                        <ChevronRight className="w-5 h-5 text-[#828282]" />
                      </div>
                      
                      <div className="space-y-4">
                        {/* Offtake Group */}
                        <div className="border-l-[3px] border-[#7CC6EA] pl-3">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Offtake</span>
                          </div>
                          <div className="space-y-3">
                            {/* Offtake Reported */}
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-24">Offtake Reported</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '100%' }}
                                  transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#0095DA] w-14 text-right">320</span>
                            </div>

                            {/* On Customers */}
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-24">On Customers</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '85%' }}
                                  transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#0095DA] w-14 text-right">272</span>
                            </div>

                            {/* Total Value */}
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-24">Total Value</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#F7BD7C]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '100%' }}
                                  transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#F78200] w-14 text-right">₹1.99M</span>
                            </div>

                            {/* Total Volume */}
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-24">Total Volume</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#F7BD7C]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '100%' }}
                                  transition={{ duration: 0.8, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#F78200] w-14 text-right">38,050</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Team Productivity Section - TABLE VIEW ONLY */}
                  {(selectedFilter === 'All' || selectedFilter === 'Team Productivity') && (
                    <div 
                      className="bg-white rounded-[12px] p-4 shadow-sm border border-[#e4e7eb] cursor-pointer hover:shadow-md active:scale-[0.99] transition-all"
                      onClick={() => setIsTeamProductivityOpen(true)}
                    >
                      <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#f0f0f0]">
                        <h2 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px]">
                          Team Productivity & Adherence
                        </h2>
                        <ChevronRight className="w-5 h-5 text-[#828282]" />
                      </div>
                      
                      <div className="space-y-4">
                        {/* Scheduled Calls Section */}
                        <div className="border-l-[3px] border-[#7CC6EA] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Scheduled Calls</span>
                            <span className="text-[12px] font-medium text-[#999] bg-[#f5f5f5] px-2 py-0.5 rounded-full">{Math.round((113 / 127) * 100)}%</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-16">Scheduled</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#94a3b8]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '100%' }}
                                  transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-10 text-right">127</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-16">Actual</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${(113 / 127) * 100}%` }}
                                  transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#0095da] w-10 text-right">113</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-16">Productive</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${(97 / 127) * 100}%` }}
                                  transition={{ duration: 0.8, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#0095da] w-10 text-right">97</span>
                            </div>
                          </div>
                        </div>

                        {/* Jump Calls Section */}
                        <div className="border-l-[3px] border-[#F7BD7C] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Jump Calls</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-16">Total</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#F7BD7C]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '100%' }}
                                  transition={{ duration: 0.8, delay: 0.7, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-10 text-right">30</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-16">Productive</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${(24 / 30) * 100}%` }}
                                  transition={{ duration: 0.8, delay: 0.9, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#0095da] w-10 text-right">24</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Customer Outstanding & Overdue Section - TABLE VIEW ONLY */}
                  {(selectedFilter === 'All' || selectedFilter === 'Customer Outstanding & Overdue') && (
                    <div 
                      className="bg-white rounded-[12px] p-4 shadow-sm border border-[#e4e7eb] cursor-pointer hover:shadow-md active:scale-[0.99] transition-all"
                      onClick={() => setIsCustomerOutstandingOverdueOpen(true)}
                    >
                      <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#f0f0f0]">
                        <h2 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px]">
                          Customer Outstanding & Overdue
                        </h2>
                        <ChevronRight className="w-5 h-5 text-[#828282]" />
                      </div>
                      
                      {/* Note about real-time data */}
                      <div className="mb-4 p-2.5 bg-[#fff8e6] border border-[#ffd966] rounded-lg">
                        <p className="text-[12px] text-[#333] leading-[1.4] font-bold font-normal">
                          <span className="font-semibold">Note:</span> This report is as of now.
                        </p>
                      </div>
                      
                      <div className="space-y-4">
                        {/* Total Outstanding Section */}
                        <div className="border-l-[3px] border-[#F7BD7C] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Total Outstanding</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-24">Amount</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#F7BD7C]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '100%' }}
                                  transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#F78200] w-16 text-right">₹8.25M</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-24">On Customers</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '100%' }}
                                  transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#0095da] w-16 text-right">145</span>
                            </div>
                          </div>
                        </div>

                        {/* 1 to 30 days */}
                        <div className="border-l-[3px] border-[#F7BD7C] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">1 to 30 Days</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-24">Amount</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#F7BD7C]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '47%' }}
                                  transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#F78200] w-16 text-right">₹3.85M</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-24">Customers</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '47%' }}
                                  transition={{ duration: 0.8, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#0095da] w-16 text-right">68</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* 31 to 60 days */}
                        <div className="border-l-[3px] border-[#F7BD7C] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">31 to 60 Days</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-24">Amount</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#F7BD7C]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '29%' }}
                                  transition={{ duration: 0.8, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#F78200] w-16 text-right">₹2.42M</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-24">Customers</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '29%' }}
                                  transition={{ duration: 0.8, delay: 0.6, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#0095da] w-16 text-right">42</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* 61 to 91 days */}
                        <div className="border-l-[3px] border-[#F7BD7C] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">61 to 91 Days</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-24">Amount</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#F7BD7C]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '24%' }}
                                  transition={{ duration: 0.8, delay: 0.7, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#F78200] w-16 text-right">₹1.98M</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-24">Customers</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '24%' }}
                                  transition={{ duration: 0.8, delay: 0.8, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#0095da] w-16 text-right">35</span>
                            </div>
                          </div>
                        </div>

                        {/* Total Overdue Section */}
                        <div className="border-l-[3px] border-[#ef4444] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Total Overdue</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-24">Amount</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#fca5a5]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '24%' }}
                                  transition={{ duration: 0.8, delay: 0.9, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#dc2626] w-16 text-right">₹1.95M</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-24">On Customers</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#fca5a5]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '24%' }}
                                  transition={{ duration: 0.8, delay: 1.0, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#dc2626] w-16 text-right">35</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Pending Orders (Primary) Section - TABLE VIEW ONLY */}
                  {(selectedFilter === 'All' || selectedFilter === 'Pending Orders (Primary)') && (
                    <div 
                      className="bg-white rounded-[12px] p-4 shadow-sm border border-[#e4e7eb] cursor-pointer hover:shadow-md active:scale-[0.99] transition-all"
                      onClick={() => setIsPendingOrdersPrimaryOpen(true)}
                    >
                      <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#f0f0f0]">
                        <h2 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px]">
                          Pending Orders (Primary)
                        </h2>
                        <ChevronRight className="w-5 h-5 text-[#828282]" />
                      </div>
                      
                      <div className="space-y-4">
                        {/* Orders */}
                        <div className="border-l-[3px] border-[#F7BD7C] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Orders</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-14">Total</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '100%' }}
                                  transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-10 text-right">10</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-14">Pending</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#F7BD7C]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '70%' }}
                                  transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#F78200] w-10 text-right">7</span>
                            </div>
                          </div>
                        </div>

                        {/* Value */}
                        <div className="border-l-[3px] border-[#F7BD7C] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Value</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-14">Total</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '100%' }}
                                  transition={{ duration: 0.8, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-14 text-right">₹1.4M</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-14">Pending</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#F7BD7C]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '80%' }}
                                  transition={{ duration: 0.8, delay: 0.7, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#F78200] w-14 text-right">₹1.1M</span>
                            </div>
                          </div>
                        </div>

                        {/* Volume */}
                        <div className="border-l-[3px] border-[#F7BD7C] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Volume</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-14">Total</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '100%' }}
                                  transition={{ duration: 0.8, delay: 0.9, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-14 text-right">4,965</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-14">Pending</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#F7BD7C]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '75%' }}
                                  transition={{ duration: 0.8, delay: 1.1, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#F78200] w-14 text-right">3,723</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Sales Performance (Primary) Section - TABLE VIEW ONLY */}
                  {(selectedFilter === 'All' || selectedFilter === 'Sales Performance (Primary)') && (
                    <div 
                      className="bg-white rounded-[12px] p-4 shadow-sm border border-[#e4e7eb] cursor-pointer hover:shadow-md active:scale-[0.99] transition-all"
                      onClick={() => setIsSalesPerformancePrimaryOpen(true)}
                    >
                      <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#f0f0f0]">
                        <h2 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px]">
                          Sales Performance (Primary)
                        </h2>
                        <ChevronRight className="w-5 h-5 text-[#828282]" />
                      </div>

                      <div className="space-y-4">
                        {/* Value Section */}
                        <div className="border-l-[3px] border-[#7CC6EA] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Value</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-14">Order</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '100%' }}
                                  transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-14 text-right">₹2.5M</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#999] w-14">LMTD Order</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#d1d5db]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '96%' }}
                                  transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-medium text-[#999] w-14 text-right">₹2.4M</span>
                            </div>
                            <div className="flex items-center gap-2 pt-1">
                              <span className="text-[12px] text-[#666] w-14">Trend</span>
                              <div className="flex-1"></div>
                              <div className="flex items-center gap-1">
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
                                  <path d="M7 3L10 6.5L7 10M4 3L7 6.5L4 10" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-90 7 7)"/>
                                </svg>
                                <span className="text-[14px] font-semibold text-[#16a34a]">+4.2%</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 pt-2">
                              <span className="text-[12px] text-[#666] w-14">Dispatch</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#F7BD7C]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '92%' }}
                                  transition={{ duration: 0.8, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#F78200] w-14 text-right">₹2.3M</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#999] w-14">LMTD Dispatch</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#d1d5db]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '88%' }}
                                  transition={{ duration: 0.8, delay: 0.7, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-medium text-[#999] w-14 text-right">₹2.2M</span>
                            </div>
                            <div className="flex items-center gap-2 pt-1">
                              <span className="text-[12px] text-[#666] w-14">Trend</span>
                              <div className="flex-1"></div>
                              <div className="flex items-center gap-1">
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
                                  <path d="M7 3L10 6.5L7 10M4 3L7 6.5L4 10" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-90 7 7)"/>
                                </svg>
                                <span className="text-[14px] font-semibold text-[#16a34a]">+4.5%</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Volume Section */}
                        <div className="border-l-[3px] border-[#7CC6EA] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Volume</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-14">Order</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '100%' }}
                                  transition={{ duration: 0.8, delay: 0.9, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-14 text-right">48,500</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#999] w-14">LMTD Order</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#d1d5db]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '95%' }}
                                  transition={{ duration: 0.8, delay: 1.1, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-medium text-[#999] w-14 text-right">46,100</span>
                            </div>
                            <div className="flex items-center gap-2 pt-1">
                              <span className="text-[12px] text-[#666] w-14">Trend</span>
                              <div className="flex-1"></div>
                              <div className="flex items-center gap-1">
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
                                  <path d="M7 3L10 6.5L7 10M4 3L7 6.5L4 10" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-90 7 7)"/>
                                </svg>
                                <span className="text-[14px] font-semibold text-[#16a34a]">+5.2%</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 pt-2">
                              <span className="text-[12px] text-[#666] w-14">Dispatch</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#F7BD7C]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '94%' }}
                                  transition={{ duration: 0.8, delay: 1.3, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#F78200] w-14 text-right">45,590</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#999] w-14">LMTD Dispatch</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#d1d5db]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '89%' }}
                                  transition={{ duration: 0.8, delay: 1.5, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-medium text-[#999] w-14 text-right">43,200</span>
                            </div>
                            <div className="flex items-center gap-2 pt-1">
                              <span className="text-[12px] text-[#666] w-14">Trend</span>
                              <div className="flex-1"></div>
                              <div className="flex items-center gap-1">
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
                                  <path d="M7 3L10 6.5L7 10M4 3L7 6.5L4 10" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-90 7 7)"/>
                                </svg>
                                <span className="text-[14px] font-semibold text-[#16a34a]">+5.5%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Network Coverage Summary Section - TABLE VIEW ONLY */}
                  {(selectedFilter === 'All' || selectedFilter === 'Network Coverage Summary') && (
                    <div 
                      className="bg-white rounded-[12px] p-4 shadow-sm border border-[#e4e7eb] cursor-pointer hover:shadow-md active:scale-[0.99] transition-all"
                      onClick={() => setIsOutletCoverageSummaryOpen(true)}
                    >
                      <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#f0f0f0]">
                        <h2 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px]">
                          Network Coverage Summary
                        </h2>
                        <ChevronRight className="w-5 h-5 text-[#828282]" />
                      </div>
                      
                      <div className="space-y-4">
                        {/* Customers Section */}
                        <div className="border-l-[3px] border-[#7CC6EA] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Customers</span>
                          </div>
                          <div className="space-y-3">
                            {/* Total */}
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-20">Total</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '100%' }}
                                  transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-16 text-right">8,500</span>
                            </div>

                            {/* Untouched */}
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-20">Untouched</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '35%' }}
                                  transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-16 text-right">1,250</span>
                            </div>

                            {/* Zero Order */}
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-20">Zero Order</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '28%' }}
                                  transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-16 text-right">980</span>
                            </div>

                            {/* Unbilled */}
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-20">Unbilled</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '22%' }}
                                  transition={{ duration: 0.8, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-16 text-right">750</span>
                            </div>

                            {/* New */}
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-20">New</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '18%' }}
                                  transition={{ duration: 0.8, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-16 text-right">650</span>
                            </div>

                            {/* New without order */}
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-20">New without<br/>order</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '15%' }}
                                  transition={{ duration: 0.8, delay: 0.6, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-16 text-right">520</span>
                            </div>

                            {/* Unassigned */}
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-20">Unassigned</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '12%' }}
                                  transition={{ duration: 0.8, delay: 0.7, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-16 text-right">380</span>
                            </div>

                            {/* Unapproved */}
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-20">Unapproved</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div 
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '8%' }}
                                  transition={{ duration: 0.8, delay: 0.8, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-16 text-right">240</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Out of Stock Report Section */}
                  {(selectedFilter === 'All' || selectedFilter === 'Out of Stock') && (
                    null
                  )}

                  {/* Asset Tracking Section */}
                  {(selectedFilter === 'All' || selectedFilter === 'Asset Tracking') && (
                    <div className="bg-white rounded-[12px] p-4 shadow-sm border border-[#e4e7eb] cursor-pointer hover:shadow-md active:scale-[0.99] transition-all" onClick={() => setIsAssetTrackingReportOpen(true)}>
                      <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#f0f0f0]">
                        <h2 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px]">
                          Asset Tracking
                        </h2>
                        <ChevronRight className="w-5 h-5 text-[#999]" />
                      </div>

                      {/* Note */}
                      <div className="mb-4 p-2.5 bg-[#fff8e6] border border-[#ffd966] rounded-lg">
                        <p className="text-[12px] text-[#333] leading-[1.4]">
                          <span className="font-semibold">Note:</span> This report is based on current month.
                        </p>
                      </div>

                      <div className="space-y-4">
                        {/* Assets group */}
                        <div className="border-l-[3px] border-[#7CC6EA] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Assets</span>
                          </div>
                          <div className="space-y-2">
                            {/* Total */}
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-28">Total</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '100%' }}
                                  transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#1a1a1a] w-10 text-right">248</span>
                            </div>
                            {/* On Customers */}
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-28">On Customers</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '82%' }}
                                  transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#0095da] w-10 text-right">204</span>
                            </div>
                            {/* Scanned */}
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-28">Scanned</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div
                                  className="h-4 bg-[#7CC6EA]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '69%' }}
                                  transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#0095da] w-10 text-right">171</span>
                            </div>
                            {/* Not Scanned */}
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] text-[#666] w-28">Not Scanned</span>
                              <div className="flex-1 relative overflow-hidden">
                                <motion.div
                                  className="h-4 bg-[#fca5a5]"
                                  initial={{ width: 0 }}
                                  animate={{ width: '31%' }}
                                  transition={{ duration: 0.8, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
                                />
                              </div>
                              <span className="text-[14px] font-bold text-[#dc2626] w-10 text-right">77</span>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  )}

                  {/* Lead Pipeline Summary Section */}
                  {(selectedFilter === 'All' || selectedFilter === 'Lead Pipeline Summary') && (
                    <div 
                      className="bg-white rounded-[12px] p-4 shadow-sm border border-[#e4e7eb] cursor-pointer hover:shadow-md active:scale-[0.99] transition-all"
                      onClick={() => setIsLeadPipelineSummaryOpen(true)}
                    >
                      <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#f0f0f0]">
                        <h2 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px]">
                          Lead Pipeline Summary
                        </h2>
                        <ChevronRight className="w-5 h-5 text-[#828282]" />
                      </div>
                      
                      {/* Note about real-time data */}
                      <div className="mb-4 p-2.5 bg-[#fff8e6] border border-[#ffd966] rounded-lg">
                        <p className="text-[12px] text-[#333] leading-[1.4] font-bold font-normal">
                          <span className="font-semibold">Note:</span> This report is as of now.
                        </p>
                      </div>
                      
                      <div className="space-y-4">
                        {/* Lead Doctor Section */}
                        <div className="border-l-[3px] border-[#7CC6EA] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Lead Doctor</span>
                          </div>
                          <div className="space-y-3">
                            {[
                              { label: 'Total', count: 93, width: '100%', color: '#7CC6EA' },
                              { label: 'Prospecting', count: 45, width: '48%', color: '#F7BD7C' },
                              { label: 'Sampling Req.', count: 28, width: '30%', color: '#F7BD7C' },
                              { label: 'Negotiation', count: 12, width: '13%', color: '#F7BD7C' },
                              { label: 'Contract', count: 8, width: '9%', color: '#F7BD7C' }
                            ].map((item, idx) => (
                              <div key={idx} className="flex items-center gap-2">
                                <span className="text-[12px] text-[#666] w-24">{item.label}</span>
                                <div className="flex-1 relative overflow-hidden">
                                  <motion.div 
                                    className="h-4"
                                    style={{ backgroundColor: item.color }}
                                    initial={{ width: 0 }}
                                    animate={{ width: item.width }}
                                    transition={{ duration: 0.8, delay: 0.1 * idx, ease: [0.23, 1, 0.32, 1] }}
                                  />
                                </div>
                                <span className="text-[14px] font-bold text-[#1a1a1a] w-12 text-right">{item.count}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Pharmacy Lead Section */}
                        <div className="border-l-[3px] border-[#F7BD7C] pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[14px] font-semibold text-[#1a1a1a] uppercase tracking-wide">Pharmacy Lead</span>
                          </div>
                          <div className="space-y-3">
                            {[
                              { label: 'Total', count: 121, width: '100%', color: '#7CC6EA' },
                              { label: 'Identification', count: 62, width: '51%', color: '#F7BD7C' },
                              { label: 'Store Audit', count: 34, width: '28%', color: '#F7BD7C' },
                              { label: 'Onboarding', count: 15, width: '12%', color: '#F7BD7C' },
                              { label: 'First Order', count: 10, width: '8%', color: '#F7BD7C' }
                            ].map((item, idx) => (
                              <div key={idx} className="flex items-center gap-2">
                                <span className="text-[12px] text-[#666] w-24">{item.label}</span>
                                <div className="flex-1 relative overflow-hidden">
                                  <motion.div 
                                    className="h-4"
                                    style={{ backgroundColor: item.color }}
                                    initial={{ width: 0 }}
                                    animate={{ width: item.width }}
                                    transition={{ duration: 0.8, delay: 0.1 * idx, ease: [0.23, 1, 0.32, 1] }}
                                  />
                                </div>
                                <span className="text-[14px] font-bold text-[#1a1a1a] w-12 text-right">{item.count}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      
      {/* Customer's Sell-in vs Sell-out Detail Page */}
      <SellInVsSellOutSecondaryPage 
        isOpen={isSellInVsSellOutOpen}
        onClose={() => setIsSellInVsSellOutOpen(false)}
      />

      {/* Distributor's Sell-in vs Sell-out Detail Page */}
      <SellInVsSellOutPrimaryPage 
        isOpen={isSellInVsSellOutPrimaryOpen}
        onClose={() => setIsSellInVsSellOutPrimaryOpen(false)}
      />

      {/* Pending Orders Detail Page - TABLE VIEW ONLY */}
      <PendingOrdersDetailPageView2 
        isOpen={isPendingOrdersDetailOpen}
        onClose={() => setIsPendingOrdersDetailOpen(false)}
      />
      
      {/* Sales Performance (Secondary) Detail Page - TABLE VIEW ONLY */}
      <OrderVsDispatchPage 
        isOpen={isSalesPerformanceOpen}
        onClose={() => setIsSalesPerformanceOpen(false)}
        title="Sales Performance (Secondary)"
        useWiseNaming={true}
      />
      
      {/* Team Productivity Detail Page - TABLE VIEW ONLY */}
      <TeamProductivityPage 
        isOpen={isTeamProductivityOpen}
        onClose={() => setIsTeamProductivityOpen(false)}
      />
      
      {/* Customer Outstanding & Overdue Detail Page - TABLE VIEW ONLY */}
      <CustomerOutstandingOverduePage 
        isOpen={isCustomerOutstandingOverdueOpen}
        onClose={() => setIsCustomerOutstandingOverdueOpen(false)}
      />
      
      {/* Customer Offtake Detail Page - TABLE VIEW ONLY */}
      <CustomerOfftakePage 
        isOpen={isCustomerOfftakeOpen}
        onClose={() => setIsCustomerOfftakeOpen(false)}
      />
      
      {/* Pending Orders (Primary) Detail Page - TABLE VIEW ONLY */}
      <PendingOrdersPrimaryPage 
        isOpen={isPendingOrdersPrimaryOpen}
        onClose={() => setIsPendingOrdersPrimaryOpen(false)}
      />
      
      {/* Sales Performance (Primary) Detail Page - TABLE VIEW ONLY */}
      <SalesPerformancePrimaryPage 
        isOpen={isSalesPerformancePrimaryOpen}
        onClose={() => setIsSalesPerformancePrimaryOpen(false)}
      />
      
      {/* Outlet Coverage Summary Detail Page - TABLE VIEW ONLY */}
      <OutletCoverageSummaryPage 
        isOpen={isOutletCoverageSummaryOpen}
        onClose={() => setIsOutletCoverageSummaryOpen(false)}
      />

      {/* Lead Pipeline Summary Detail Page */}
      <LeadPipelineSummaryPage 
        isOpen={isLeadPipelineSummaryOpen}
        onClose={() => setIsLeadPipelineSummaryOpen(false)}
      />

      <OutOfStockReportPage
        isOpen={isOutOfStockReportOpen}
        onClose={() => setIsOutOfStockReportOpen(false)}
      />
      <AssetTrackingReportPage
        isOpen={isAssetTrackingReportOpen}
        onClose={() => setIsAssetTrackingReportOpen(false)}
      />
    </>
  );
}