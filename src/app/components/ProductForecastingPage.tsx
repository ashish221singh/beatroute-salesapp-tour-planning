import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Check, Search, TrendingUp, Calendar, Filter, Info, Trophy, Users } from 'lucide-react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import { TeamSelectionDrawer } from './TeamSelectionDrawer';
import { buildTeamHierarchy, type TeamMember } from './teamHierarchyData';
import { toast } from 'sonner';
import { ForecastSubmissionPage } from './ForecastSubmissionPage';
import { CustomerSelectionSheet } from './CustomerSelectionSheet';

interface ProductForecastingPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProductForecastingPage({ isOpen, onClose }: ProductForecastingPageProps) {
  const [rootTeamData] = React.useState(() => buildTeamHierarchy());
  const [selectedUser, setSelectedUser] = React.useState<TeamMember>(() => rootTeamData[0]);
  const [isTeamSelectionDrawerOpen, setIsTeamSelectionDrawerOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [activeTab, setActiveTab] = React.useState<'Forecast' | 'Accuracy' | 'History'>('Forecast');
  const [isSubmissionPageOpen, setIsSubmissionPageOpen] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  const [selectedCustomer, setSelectedCustomer] = React.useState('All Customers');
  const [isCustomerSheetOpen, setIsCustomerSheetOpen] = React.useState(false);
  const customerDropdownRef = React.useRef<HTMLDivElement>(null);

  const [selectedDateFilter, setSelectedDateFilter] = React.useState('This Month');
  const [isDateFilterDropdownOpen, setIsDateFilterDropdownOpen] = React.useState(false);
  const dateFilterDropdownRef = React.useRef<HTMLDivElement>(null);

  const [viewMode, setViewMode] = React.useState<'Team Total' | 'Self'>('Team Total');
  const [isViewModeDropdownOpen, setIsViewModeDropdownOpen] = React.useState(false);
  const viewModeDropdownRef = React.useRef<HTMLDivElement>(null);

  const dateFilters = ['This Month', 'Last Month', 'Next Month', 'Custom'];

  // Skeleton Loader Effect
  React.useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, selectedUser, selectedCustomer, activeTab, selectedDateFilter, viewMode]);

  // Handle click outside for dropdowns
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dateFilterDropdownRef.current && !dateFilterDropdownRef.current.contains(event.target as Node)) {
        setIsDateFilterDropdownOpen(false);
      }
      if (viewModeDropdownRef.current && !viewModeDropdownRef.current.contains(event.target as Node)) {
        setIsViewModeDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Mock data for forecasting
  const forecastData = [
    { id: 'p1', name: 'Premium Whiskey 750ml', currentStock: 450, avgMonthlySales: 1200, suggestedForecast: 1350, confidence: 'High' },
    { id: 'p2', name: 'Craft Gin 500ml', currentStock: 220, avgMonthlySales: 850, suggestedForecast: 920, confidence: 'Medium' },
    { id: 'p3', name: 'Imported Vodka 1L', currentStock: 180, avgMonthlySales: 600, suggestedForecast: 650, confidence: 'High' },
    { id: 'p4', name: 'Dark Rum 750ml', currentStock: 310, avgMonthlySales: 1100, suggestedForecast: 1150, confidence: 'Medium' },
    { id: 'p5', name: 'Sparkling Wine 750ml', currentStock: 95, avgMonthlySales: 400, suggestedForecast: 480, confidence: 'Low' },
    { id: 'p6', name: 'Single Malt Scotch 12Y', currentStock: 120, avgMonthlySales: 350, suggestedForecast: 380, confidence: 'High' },
    { id: 'p7', name: 'Silver Tequila 750ml', currentStock: 280, avgMonthlySales: 950, suggestedForecast: 1050, confidence: 'High' },
    { id: 'p8', name: 'Kentucky Bourbon 1L', currentStock: 400, avgMonthlySales: 1100, suggestedForecast: 1200, confidence: 'Medium' },
    { id: 'p9', name: 'London Dry Gin 1L', currentStock: 350, avgMonthlySales: 800, suggestedForecast: 850, confidence: 'High' },
    { id: 'p10', name: 'Añejo Tequila 750ml', currentStock: 150, avgMonthlySales: 300, suggestedForecast: 320, confidence: 'Medium' },
    { id: 'p11', name: 'Spiced Rum 750ml', currentStock: 420, avgMonthlySales: 1300, suggestedForecast: 1400, confidence: 'High' },
    { id: 'p12', name: 'Irish Whiskey 700ml', currentStock: 200, avgMonthlySales: 550, suggestedForecast: 600, confidence: 'High' },
    { id: 'p13', name: 'Cognac VSOP 750ml', currentStock: 80, avgMonthlySales: 250, suggestedForecast: 280, confidence: 'Medium' },
    { id: 'p14', name: 'Potato Vodka 750ml', currentStock: 190, avgMonthlySales: 500, suggestedForecast: 520, confidence: 'Medium' },
    { id: 'p15', name: 'Mezcal Joven 750ml', currentStock: 110, avgMonthlySales: 220, suggestedForecast: 240, confidence: 'Low' },
    { id: 'p16', name: 'Cabernet Sauvignon 750ml', currentStock: 600, avgMonthlySales: 1800, suggestedForecast: 2000, confidence: 'High' },
    { id: 'p17', name: 'Chardonnay 750ml', currentStock: 550, avgMonthlySales: 1600, suggestedForecast: 1750, confidence: 'High' },
    { id: 'p18', name: 'Pinot Noir 750ml', currentStock: 320, avgMonthlySales: 900, suggestedForecast: 980, confidence: 'Medium' },
    { id: 'p19', name: 'Sauvignon Blanc 750ml', currentStock: 480, avgMonthlySales: 1400, suggestedForecast: 1550, confidence: 'High' },
    { id: 'p20', name: 'Prosecco DOC 750ml', currentStock: 300, avgMonthlySales: 1200, suggestedForecast: 1400, confidence: 'High' },
    { id: 'p21', name: 'Campari Bitter 1L', currentStock: 140, avgMonthlySales: 450, suggestedForecast: 480, confidence: 'High' },
    { id: 'p22', name: 'Sweet Vermouth 750ml', currentStock: 120, avgMonthlySales: 400, suggestedForecast: 420, confidence: 'Medium' },
    { id: 'p23', name: 'Dry Vermouth 750ml', currentStock: 110, avgMonthlySales: 350, suggestedForecast: 380, confidence: 'Medium' },
    { id: 'p24', name: 'Triple Sec 1L', currentStock: 250, avgMonthlySales: 800, suggestedForecast: 900, confidence: 'High' },
    { id: 'p25', name: 'Amaretto Liqueur 700ml', currentStock: 90, avgMonthlySales: 200, suggestedForecast: 220, confidence: 'Medium' },
    { id: 'p26', name: 'Coffee Liqueur 750ml', currentStock: 180, avgMonthlySales: 550, suggestedForecast: 600, confidence: 'High' },
    { id: 'p27', name: 'Absinthe 500ml', currentStock: 40, avgMonthlySales: 80, suggestedForecast: 90, confidence: 'Low' },
    { id: 'p28', name: 'Premium Lager Case 24', currentStock: 1200, avgMonthlySales: 4500, suggestedForecast: 5000, confidence: 'High' },
    { id: 'p29', name: 'IPA Craft Beer 6pk', currentStock: 800, avgMonthlySales: 2800, suggestedForecast: 3200, confidence: 'High' },
    { id: 'p30', name: 'Stout Beer 4pk', currentStock: 400, avgMonthlySales: 1200, suggestedForecast: 1400, confidence: 'Medium' },
    { id: 'p31', name: 'Wheat Beer 500ml', currentStock: 600, avgMonthlySales: 1500, suggestedForecast: 1700, confidence: 'High' },
    { id: 'p32', name: 'Cider Apple 12pk', currentStock: 500, avgMonthlySales: 1800, suggestedForecast: 2000, confidence: 'High' },
    { id: 'p33', name: 'Rosé Wine 750ml', currentStock: 350, avgMonthlySales: 1100, suggestedForecast: 1300, confidence: 'High' },
    { id: 'p34', name: 'Malbec Reserva 750ml', currentStock: 220, avgMonthlySales: 600, suggestedForecast: 650, confidence: 'Medium' },
    { id: 'p35', name: 'Moscato d\'Asti 750ml', currentStock: 180, avgMonthlySales: 500, suggestedForecast: 550, confidence: 'Medium' },
    { id: 'p36', name: 'White Rum 1L', currentStock: 450, avgMonthlySales: 1400, suggestedForecast: 1550, confidence: 'High' },
    { id: 'p37', name: 'Japanese Whisky 700ml', currentStock: 60, avgMonthlySales: 180, suggestedForecast: 200, confidence: 'Low' },
    { id: 'p38', name: 'Peated Scotch 750ml', currentStock: 90, avgMonthlySales: 220, suggestedForecast: 250, confidence: 'Medium' },
    { id: 'p39', name: 'Reposado Tequila 1L', currentStock: 210, avgMonthlySales: 750, suggestedForecast: 820, confidence: 'High' },
    { id: 'p40', name: 'Bourbon High Proof', currentStock: 140, avgMonthlySales: 400, suggestedForecast: 450, confidence: 'Medium' },
    { id: 'p41', name: 'Pink Gin 750ml', currentStock: 260, avgMonthlySales: 800, suggestedForecast: 900, confidence: 'High' },
    { id: 'p42', name: 'Elderflower Liqueur', currentStock: 70, avgMonthlySales: 150, suggestedForecast: 180, confidence: 'Low' },
    { id: 'p43', name: 'Aperitivo Rosso 1L', currentStock: 190, avgMonthlySales: 500, suggestedForecast: 550, confidence: 'High' },
    { id: 'p44', name: 'Grappa Bianca 500ml', currentStock: 50, avgMonthlySales: 100, suggestedForecast: 110, confidence: 'Low' },
    { id: 'p45', name: 'Sake Junmai 720ml', currentStock: 110, avgMonthlySales: 300, suggestedForecast: 340, confidence: 'Medium' },
    { id: 'p46', name: 'Hard Seltzer 12pk', currentStock: 1000, avgMonthlySales: 4000, suggestedForecast: 4500, confidence: 'High' },
    { id: 'p47', name: 'Rye Whiskey 750ml', currentStock: 160, avgMonthlySales: 450, suggestedForecast: 500, confidence: 'Medium' },
    { id: 'p48', name: 'Pisco Reservado 750ml', currentStock: 65, avgMonthlySales: 120, suggestedForecast: 140, confidence: 'Low' },
    { id: 'p49', name: 'Sherry Fino 750ml', currentStock: 85, avgMonthlySales: 200, suggestedForecast: 220, confidence: 'Medium' },
    { id: 'p50', name: 'Port Wine 10 Year 750ml', currentStock: 100, avgMonthlySales: 180, suggestedForecast: 200, confidence: 'Medium' },
  ];

  const filteredForecast = forecastData.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const teamMembersToDisplay = React.useMemo(() => {
    const list: TeamMember[] = [];
    if (selectedUser) {
      list.push(selectedUser);
      if (selectedUser.teamMembers) {
        list.push(...selectedUser.teamMembers);
      }
    }
    return list;
  }, [selectedUser]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'tween', duration: 0.3 }}
          className="fixed inset-0 bg-white z-[120] flex flex-col overflow-hidden"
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
                Sales Forecasting
              </h1>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto bg-[#f9f9f9]">
            {isLoading ? (
              <div className="p-4 space-y-6">
                {/* Team Selection Skeleton */}
                <div className="h-[60px] bg-white rounded-xl animate-pulse flex items-center justify-between px-4">
                  <div className="space-y-2">
                    <div className="h-3 w-20 bg-gray-200 rounded" />
                    <div className="h-4 w-32 bg-gray-200 rounded" />
                  </div>
                  <div className="h-4 w-24 bg-gray-100 rounded" />
                </div>

                {/* Search Bar Skeleton */}
                <div className="h-[50px] bg-white rounded-[10px] animate-pulse border border-gray-100" />

                {/* Filter Chips Skeleton */}
                <div className="flex gap-3">
                  <div className="h-8 w-24 bg-gray-200 rounded-[10px] animate-pulse" />
                  <div className="h-8 w-32 bg-gray-200 rounded-[10px] animate-pulse" />
                </div>

                {/* Table Skeleton */}
                <div className="space-y-4">
                  <div className="h-6 w-40 bg-gray-200 rounded animate-pulse" />
                  <div className="bg-white rounded-[12px] border border-gray-100 overflow-hidden shadow-sm">
                    <div className="h-[100px] border-b border-gray-100 flex items-center px-4 gap-4">
                      <div className="w-[70px] h-[70px] rounded-full bg-gray-200 animate-pulse" />
                      <div className="space-y-2">
                        <div className="h-4 w-32 bg-gray-200 rounded animate-pulse" />
                        <div className="h-3 w-24 bg-gray-100 rounded animate-pulse" />
                      </div>
                    </div>
                    <div className="p-4 space-y-4">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="flex justify-between items-center py-2">
                          <div className="h-4 w-[40%] bg-gray-100 rounded animate-pulse" />
                          <div className="flex gap-4">
                            <div className="h-4 w-12 bg-gray-100 rounded animate-pulse" />
                            <div className="h-4 w-12 bg-gray-100 rounded animate-pulse" />
                            <div className="h-4 w-12 bg-gray-100 rounded animate-pulse" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* Team Selection Section with Gradient Background */}
            <div className="p-4 bg-gradient-to-b from-[rgba(245,130,32,0.1)] to-[rgba(187,187,187,0.1)]">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-[#828282] text-[12px] mb-1">Viewing Team of</p>
                  <h2 className="text-[#4f4f4f] text-[16px] font-medium">
                    {selectedUser?.name || 'Team'}
                  </h2>
                </div>
                <TeamSelectionDrawer 
                  isOpen={isTeamSelectionDrawerOpen}
                  onOpenChange={setIsTeamSelectionDrawerOpen}
                  rootUser={rootTeamData[0]}
                  currentUser={selectedUser || rootTeamData[0]}
                  onSelectTeam={(member) => {
                    setSelectedUser(member);
                    setIsTeamSelectionDrawerOpen(false);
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

            {/* Tab Navigation - Sticky */}
            

            {/* Search Bar - Performance Page Style */}
            <div className="px-4 pt-4 pb-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full h-[50px] pl-9 pr-3 bg-white border border-[#e0e0e0] rounded-[10px] text-[14px] text-[#333] placeholder:text-[#999] focus:outline-none focus:border-[#0095DA] transition-colors font-['Roboto',sans-serif]"
                />
              </div>
            </div>

            {/* Filter Chips - Performance Page Style */}
            <div className="px-4 pt-4 pb-2 flex flex-wrap gap-3">
              {/* Date Filter Chip */}
              <div className="relative" ref={dateFilterDropdownRef}>
                <button
                  onClick={() => setIsDateFilterDropdownOpen(!isDateFilterDropdownOpen)}
                  className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-all hover:bg-[rgba(0,149,218,0.2)] active:scale-95 whitespace-nowrap touch-manipulation"
                >
                  <Calendar className="w-3.5 h-3.5 text-black" />
                  <span className="text-[#4f4f4f] text-[12px] font-medium whitespace-nowrap font-normal font-bold">
                    {selectedDateFilter}
                  </span>
                </button>

                <AnimatePresence>
                  {isDateFilterDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute left-0 mt-2 w-[160px] bg-white rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.15)] border border-[#eee] z-[60] overflow-hidden"
                    >
                      <div className="py-1">
                        {dateFilters.map((filter) => (
                          <button
                            key={filter}
                            onClick={() => {
                              setSelectedDateFilter(filter);
                              setIsDateFilterDropdownOpen(false);
                              toast.success(`Filter: ${filter}`);
                            }}
                            className="w-full px-4 py-2.5 flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
                          >
                            <span className={`text-[13px] ${selectedDateFilter === filter ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}>
                              {filter}
                            </span>
                            {selectedDateFilter === filter && (
                              <Check className="w-3.5 h-3.5 text-[#0095da]" />
                            )}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* View Mode Filter Chip (Team Total / Self) */}
              <div className="relative" ref={viewModeDropdownRef}>
                <button
                  onClick={() => setIsViewModeDropdownOpen(!isViewModeDropdownOpen)}
                  className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-all hover:bg-[rgba(0,149,218,0.2)] active:scale-95 whitespace-nowrap touch-manipulation"
                >
                  <Users className="w-3.5 h-3.5 text-black" />
                  <span className="text-[#4f4f4f] text-[12px] font-medium whitespace-nowrap font-normal font-bold">
                    {viewMode}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#0095da]" />
                </button>

                <AnimatePresence>
                  {isViewModeDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute left-0 mt-2 w-[160px] bg-white rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.15)] border border-[#eee] z-[60] overflow-hidden"
                    >
                      <div className="py-1">
                        {['Team Total', 'Self'].map((mode) => (
                          <button
                            key={mode}
                            onClick={() => {
                              setViewMode(mode as 'Team Total' | 'Self');
                              setIsViewModeDropdownOpen(false);
                              toast.success(`View Mode: ${mode}`);
                            }}
                            className="w-full px-4 py-2.5 flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
                          >
                            <span className={`text-[13px] ${viewMode === mode ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}>
                              {mode}
                            </span>
                            {viewMode === mode && (
                              <Check className="w-3.5 h-3.5 text-[#0095da]" />
                            )}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Customer Filter Chip */}
              <div className="relative">
                <button
                  onClick={() => setIsCustomerSheetOpen(true)}
                  className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-all hover:bg-[rgba(0,149,218,0.2)] active:scale-95 whitespace-nowrap touch-manipulation"
                >
                  <Users className="w-3.5 h-3.5 text-black" />
                  <span className="text-[#4f4f4f] text-[12px] font-medium whitespace-nowrap font-normal font-bold">
                    {selectedCustomer}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#0095da]" />
                </button>
              </div>
            </div>

            <CustomerSelectionSheet 
              isOpen={isCustomerSheetOpen}
              onOpenChange={setIsCustomerSheetOpen}
              selectedCustomer={selectedCustomer}
              onSelect={(customer) => {
                setSelectedCustomer(customer);
                toast.success(`Customer: ${customer}`);
              }}
            />

            <motion.div
              key={`table-view-${selectedUser?.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="flex flex-col gap-4 p-4"
            >
              {/* Main Header */}
              <div className="mb-0">
                <h2 className="text-[#4f4f4f] text-[18px] font-semibold">
                   Sales Forecasting
                </h2>
              </div>
              
              {selectedUser && (
                <div key={`table-user-${selectedUser.id}`} className="rounded-[12px] shadow-sm overflow-hidden bg-[#fff0e6]/40 border border-[#e4e7eb]">
                  {/* User Header - Clickable */}
                  <button 
                    onClick={() => {
                      toast.success(`Viewing ${selectedUser.name}`);
                    }}
                    className="w-full p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors text-left bg-white"
                  >
                    <div className="flex justify-between items-start">
                        <div className="flex gap-4">
                          {/* Avatar Section */}
                          <div className="relative w-[70px] h-[70px] shrink-0">
                            <div
                              className="w-full h-full rounded-full overflow-hidden border border-[#e4e7eb] bg-[rgba(228,231,235,0.4)] hover:border-[#0095DA] active:scale-95 transition-all touch-manipulation cursor-pointer relative"
                            >
                              <img src={selectedUser.image} alt={selectedUser.name} className="w-full h-full object-cover pointer-events-none" />
                            </div>
                          </div>
                          
                          {/* User Info */}
                          <div className="-mt-1 -ml-2">
                            <h3 className="text-[#4f4f4f] text-[16px] font-medium leading-[1.4]">{selectedUser.name}</h3>
                            <p className="text-[#828282] text-[12px] font-normal">{selectedUser.role}</p>
                          </div>
                        </div>

                        {/* View Team hint */}
                        
                    </div>
                  </button>
                  
                  {/* Forecasting Table - Two-level Header Structure with Fixed Column */}
                  <div className="overflow-x-auto scrollbar-hide">
                    <table className="w-full text-left border-separate border-spacing-0">
                      <thead>
                        <tr className="bg-gray-50/80">
                          <th rowSpan={2} className="sticky left-0 z-20 bg-gray-50 text-left px-4 py-3 text-[12px] font-bold text-[#828282] uppercase tracking-wider min-w-[130px] border-r border-b border-gray-200 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                            Product Name
                          </th>
                          <th rowSpan={2} className="px-3 py-3 text-center text-[12px] font-bold text-[#828282] uppercase tracking-wider border-r border-b border-gray-200 bg-gray-50/50 min-w-[80px]">
                            Unit
                          </th>
                    <th colSpan={12} className="px-2 py-3 text-center text-[12px] font-bold text-[#4f4f4f] uppercase border-r border-b border-gray-200 bg-gray-50/50">
                      This Month
                    </th>
                    <th colSpan={2} className="px-4 py-3 text-center text-[12px] font-bold text-[#4f4f4f] uppercase tracking-wider border-r border-b border-gray-200 bg-gray-50/50 min-w-[150px]">
                      June
                    </th>
                    <th colSpan={2} className="px-4 py-3 text-center text-[12px] font-bold text-[#828282] uppercase tracking-wider border-r border-b border-gray-200 bg-gray-50/50 min-w-[150px]">
                      July
                    </th>
                    <th colSpan={2} className="px-4 py-3 text-center text-[12px] font-bold text-[#828282] uppercase tracking-wider border-b border-gray-200 bg-gray-50/50 min-w-[150px]">
                      August
                    </th>
                  </tr>
                  <tr className="bg-gray-50/40">
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[70px] text-[12px]">W1-Team</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[65px] text-[12px]">Self</th>
                    <th className="px-2 py-2 font-bold text-[#0095da] text-center border-r border-b border-gray-200 bg-[rgba(0,149,218,0.05)] min-w-[65px] text-[12px]">Actual</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[70px] text-[12px]">W2-Team</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[65px] text-[12px]">Self</th>
                    <th className="px-2 py-2 font-bold text-[#0095da] text-center border-r border-b border-gray-200 bg-[rgba(0,149,218,0.05)] min-w-[65px] text-[12px]">Actual</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[75px] text-[12px]">W3-Team</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[75px] text-[12px]">Self</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[75px] text-[12px]">W4-Team</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[75px] text-[12px]">Self</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-100 min-w-[75px] text-[12px]">W5-Team</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-100 min-w-[75px] text-[12px]">Self</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[75px] text-[12px]">June-Team</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[75px] text-[12px]">Self</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[75px] text-[12px]">July-Team</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[75px] text-[12px]">Self</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[75px] text-[12px]">Aug-Team</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-b border-gray-200 min-w-[75px] text-[12px]">Self</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredForecast.map((product) => (
                    <tr key={`product-${selectedUser.id}-${product.id}`} className="group">
                      <td className="sticky left-0 z-10 bg-white group-hover:bg-gray-50 transition-colors px-4 py-4 border-r border-b border-gray-200 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[13px] font-medium text-[#4f4f4f] leading-tight truncate max-w-[100px]">{product.name}</span>
                        </div>
                      </td>
                      <td className="px-3 py-4 text-center text-[12px] text-[#828282] border-r border-b border-gray-100 group-hover:bg-gray-50/30 transition-colors">
                        Cases
                      </td>
                      {[1, 2, 3, 4, 5].map(w => {
                        const teamForecast = Math.floor(product.suggestedForecast / 5 + (Math.random() * 20 - 10));
                        const actualValue = Math.floor(teamForecast * 0.9);
                        const selfForecast = Math.floor(teamForecast * 0.2);
                        return (
                          <React.Fragment key={w}>
                            <td className="px-2 py-4 text-center text-[13px] text-gray-500 bg-gray-50/30 border-r border-b border-gray-100 group-hover:bg-gray-50/50 transition-colors">
                              {teamForecast}
                            </td>
                            <td className="px-2 py-4 text-center text-[13px] text-gray-600 border-r border-b border-gray-100 group-hover:bg-gray-50/30 transition-colors">
                              {selfForecast}
                            </td>
                            {(w === 1 || w === 2) && (
                              <td className="px-2 py-4 text-center text-[13px] text-[#0095da] font-medium border-r border-b border-gray-100 bg-[rgba(0,149,218,0.02)] group-hover:bg-[rgba(0,149,218,0.05)] transition-colors">
                                {actualValue}
                              </td>
                            )}
                          </React.Fragment>
                        );
                      })}
                      {/* June, July, August sub-columns */}
                      {[1.05, 1.12, 1.18].map((mult, idx) => {
                        const teamVal = Math.floor(product.suggestedForecast * mult);
                        const selfVal = Math.floor(teamVal * 0.2);
                        return (
                          <React.Fragment key={idx}>
                            <td className="px-2 py-4 text-center text-[13px] text-gray-500 bg-gray-50/30 border-r border-b border-gray-100 group-hover:bg-gray-50/50 transition-colors">
                              {teamVal}
                            </td>
                            <td className="px-2 py-4 text-center text-[13px] text-gray-600 border-r border-b border-gray-100 group-hover:bg-gray-50/30 transition-colors">
                              {selfVal}
                            </td>
                          </React.Fragment>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
                    </table>
                  </div>
                </div>
              )}
              
              {filteredForecast.length === 0 && (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <Search className="w-8 h-8 text-gray-300" />
                  </div>
                  <p className="text-gray-500 font-medium">No products found</p>
                  <p className="text-gray-400 text-sm mt-1">Try adjusting your search query</p>
                </div>
              )}
            </motion.div>
              </>
            )}
          </div>

          {/* Floating CTA - Submit Forecast */}
          <div className="fixed bottom-6 right-6 z-[130]">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsSubmissionPageOpen(true)}
              className="px-8 py-3 bg-[#f58220] text-white rounded-full shadow-[0px_8px_24px_rgba(245,130,32,0.3)] flex items-center gap-3 active:bg-[#e0751a] transition-colors touch-manipulation min-h-[60px]"
            >
              <TrendingUp className="w-5 h-5 text-white" />
              <div className="flex flex-col items-start">
                <span className="text-[16px] font-bold tracking-tight leading-none">Submit Sales Forecast</span>
                <span className="font-medium text-white/90 uppercase mt-1 text-[12px]">Deadline: 25th May</span>
              </div>
            </motion.button>
          </div>

          {/* Forecast Submission Page */}
          <AnimatePresence>
            {isSubmissionPageOpen && (
              <ForecastSubmissionPage onBack={() => setIsSubmissionPageOpen(false)} />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
