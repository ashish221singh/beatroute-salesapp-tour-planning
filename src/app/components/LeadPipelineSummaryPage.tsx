import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { ChevronDown, Check, Search, Calendar } from 'lucide-react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import { TeamSelectionDrawer } from './TeamSelectionDrawer';
import { buildTeamHierarchy, type TeamMember } from './teamHierarchyData';

interface LeadPipelineSummaryPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LeadPipelineSummaryPage({ isOpen, onClose }: LeadPipelineSummaryPageProps) {
  const [rootTeamData] = React.useState(() => buildTeamHierarchy());
  const [selectedUser, setSelectedUser] = React.useState<TeamMember>(() => rootTeamData[0]);
  const [isTeamSelectionDrawerOpen, setIsTeamSelectionDrawerOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<'Pipeline' | 'Aging' | 'Conversion'>('Pipeline');
  const [isSticky, setIsSticky] = React.useState(false);
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  // Search State
  const [searchQuery, setSearchQuery] = React.useState('');

  // Filter States
  const [selectedSubtype, setSelectedSubtype] = React.useState('Lead Doctor');
  const [isSubtypeDropdownOpen, setIsSubtypeDropdownOpen] = React.useState(false);
  const subtypeDropdownRef = React.useRef<HTMLDivElement>(null);

  const [selectedDateFilter, setSelectedDateFilter] = React.useState('This Month');
  const [isDateFilterDropdownOpen, setIsDateFilterDropdownOpen] = React.useState(false);
  const dateFilterDropdownRef = React.useRef<HTMLDivElement>(null);

  const [selectedTeamLevel, setSelectedTeamLevel] = React.useState('Overall Level');
  const [isTeamLevelDropdownOpen, setIsTeamLevelDropdownOpen] = React.useState(false);
  const teamLevelDropdownRef = React.useRef<HTMLDivElement>(null);

  const customerSubtypes = ['Lead Doctor', 'Pharmacy Lead'];
  const dateFilters = ['This Month', 'Last Month', 'Custom Range'];
  const teamLevelOptions = ['Overall Level', 'Team Level'];

  // Mock data for the table
  const teamPipelineData = [
    {
      id: 'USR001',
      name: 'Rakesh Sharma',
      role: 'Territory Manager',
      leadDoctor: { total: 45, stage1: 22, stage2: 12, stage3: 8, stage4: 3 },
      pharmacyLead: { total: 38, stage1: 18, stage2: 10, stage3: 6, stage4: 4 },
    },
    {
      id: 'USR002',
      name: 'Priya Patel',
      role: 'Sales Executive',
      leadDoctor: { total: 32, stage1: 15, stage2: 8, stage3: 6, stage4: 3 },
      pharmacyLead: { total: 42, stage1: 20, stage2: 12, stage3: 7, stage4: 3 },
    },
    {
      id: 'USR003',
      name: 'Anil Kumar',
      role: 'Sales Executive',
      leadDoctor: { total: 28, stage1: 12, stage2: 7, stage3: 5, stage4: 4 },
      pharmacyLead: { total: 35, stage1: 16, stage2: 9, stage3: 7, stage4: 3 },
    },
    {
      id: 'USR004',
      name: 'Sneha Reddy',
      role: 'Sales Executive',
      leadDoctor: { total: 30, stage1: 14, stage2: 8, stage3: 5, stage4: 3 },
      pharmacyLead: { total: 29, stage1: 13, stage2: 7, stage3: 6, stage4: 3 },
    },
    {
      id: 'USR005',
      name: 'Vikram Singh',
      role: 'Territory Manager',
      leadDoctor: { total: 41, stage1: 19, stage2: 11, stage3: 7, stage4: 4 },
      pharmacyLead: { total: 45, stage1: 22, stage2: 13, stage3: 6, stage4: 4 },
    },
  ];

  const getStages = (subtype: string) => {
    if (subtype === 'Pharmacy Lead') {
      return ['Total', 'Identification', 'Store Audit', 'Onboarding', 'First Order'];
    }
    // Default to Lead Doctor stages
    return ['Total', 'Prospecting', 'Sampling Req.', 'Negotiation', 'Contract'];
  };

  const currentStages = getStages(selectedSubtype);
  const agingBuckets = ['0-7 Days', '8-15 Days', '16-30 Days', '30+ Days'];
  const conversionMetrics = ['Converted %', 'Entered', 'Moved fwd', 'Still here', 'Lost/back'];

  // Filtered data based on search
  const filteredTeamData = teamPipelineData.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Aggregated data for Overall Level
  const aggregatedData = React.useMemo(() => {
    const initial = { total: 0, stage1: 0, stage2: 0, stage3: 0, stage4: 0 };
    return filteredTeamData.reduce((acc, user) => {
      const data = selectedSubtype === 'Pharmacy Lead' ? user.pharmacyLead : user.leadDoctor;
      return {
        total: acc.total + data.total,
        stage1: acc.stage1 + data.stage1,
        stage2: acc.stage2 + data.stage2,
        stage3: acc.stage3 + data.stage3,
        stage4: acc.stage4 + data.stage4,
      };
    }, initial);
  }, [filteredTeamData, selectedSubtype]);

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

  // Handle click outside for subtype dropdown
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        subtypeDropdownRef.current &&
        !subtypeDropdownRef.current.contains(event.target as Node)
      ) {
        setIsSubtypeDropdownOpen(false);
      }
    };

    if (isSubtypeDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSubtypeDropdownOpen]);

  // Handle click outside for team level dropdown
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        teamLevelDropdownRef.current &&
        !teamLevelDropdownRef.current.contains(event.target as Node)
      ) {
        setIsTeamLevelDropdownOpen(false);
      }
    };

    if (isTeamLevelDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isTeamLevelDropdownOpen]);

  // Handle click outside for date filter dropdown
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dateFilterDropdownRef.current &&
        !dateFilterDropdownRef.current.contains(event.target as Node)
      ) {
        setIsDateFilterDropdownOpen(false);
      }
    };

    if (isDateFilterDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isDateFilterDropdownOpen]);

  if (!isOpen) return null;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="lead-pipeline-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 z-[121]"
              onClick={onClose}
              style={{ touchAction: 'none' }}
            />
            
            {/* Full Screen Page */}
            <motion.div
              key="lead-pipeline-content"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:max-w-[420px] bg-white z-[122] overflow-hidden flex flex-col"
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
                      <NavigateNextFill1Wght400Grad0Opsz482 />
                    </div>
                  </button>
                  <h1 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px] leading-[1.4] shrink-0 text-nowrap">
                    Lead Pipeline Summary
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
                    onClick={() => setActiveTab('Pipeline')}
                    className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                      activeTab === 'Pipeline' 
                        ? 'text-[#333] font-medium' 
                        : 'text-[#4f4f4f] font-normal'
                    }`}
                  >
                    Pipeline
                    {activeTab === 'Pipeline' && (
                      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#333]" />
                    )}
                  </button>
                  <button 
                    onClick={() => setActiveTab('Aging')}
                    className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                      activeTab === 'Aging' 
                        ? 'text-[#333] font-medium' 
                        : 'text-[#4f4f4f] font-normal'
                    }`}
                  >
                    Aging
                    {activeTab === 'Aging' && (
                      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#333]" />
                    )}
                  </button>
                  <button 
                    onClick={() => setActiveTab('Conversion')}
                    className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                      activeTab === 'Conversion' 
                        ? 'text-[#333] font-medium' 
                        : 'text-[#4f4f4f] font-normal'
                    }`}
                  >
                    Conversion
                    {activeTab === 'Conversion' && (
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
                      placeholder="Search by Employee Name or ID..."
                      className="w-full h-[50px] pl-9 pr-3 bg-white border border-[#e0e0e0] rounded-[10px] text-[14px] text-[#333] placeholder:text-[#999] focus:outline-none focus:border-[#0095DA] transition-colors font-['Roboto',sans-serif]"
                    />
                  </div>
                </div>

                {/* Note about real-time data */}
                <div className="px-4 pt-4">
                  <div className="relative z-[70] flex flex-wrap gap-3 mb-4">
                    {/* Customer Subtype Filter */}
                    <div className="relative" ref={subtypeDropdownRef}>
                      <button
                        onClick={() => setIsSubtypeDropdownOpen(!isSubtypeDropdownOpen)}
                        className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-all hover:bg-[rgba(0,149,218,0.2)] active:scale-95 whitespace-nowrap touch-manipulation"
                      >
                        <span className="text-[#333] text-[12px] font-medium">
                          {selectedSubtype}
                        </span>
                        <ChevronDown className={`w-3.5 h-3.5 text-[#0095da] transition-transform duration-200 ${isSubtypeDropdownOpen ? 'rotate-180' : ''}`} />
                      </button>

                      <AnimatePresence>
                        {isSubtypeDropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            className="absolute left-0 mt-2 w-[180px] bg-white rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.15)] border border-[#eee] z-[60] overflow-hidden"
                          >
                            <div className="py-1">
                              {customerSubtypes.map((subtype) => (
                                <button
                                  key={subtype}
                                  onClick={() => {
                                    setSelectedSubtype(subtype);
                                    setIsSubtypeDropdownOpen(false);
                                    toast.success(`Filter applied: ${subtype}`);
                                  }}
                                  className="w-full px-4 py-2.5 flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
                                >
                                  <span className={`text-[13px] ${selectedSubtype === subtype ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}>
                                    {subtype}
                                  </span>
                                  {selectedSubtype === subtype && (
                                    <Check className="w-3.5 h-3.5 text-[#0095da]" />
                                  )}
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Date Filter Chip */}
                    {(activeTab === 'Pipeline' || activeTab === 'Conversion') && (
                      <div className="relative" ref={dateFilterDropdownRef}>
                        <button
                          onClick={() => setIsDateFilterDropdownOpen(!isDateFilterDropdownOpen)}
                          className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-all hover:bg-[rgba(0,149,218,0.2)] active:scale-95 whitespace-nowrap touch-manipulation"
                        >
                          <Calendar className="w-3.5 h-3.5 text-black bg-[#00000000]" />
                          <span className="text-[#333] text-[12px] font-medium">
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
                                      toast.success(`Date filter applied: ${filter}`);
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
                    )}

                    {/* Team Level Filter */}
                    {(activeTab === 'Aging' || activeTab === 'Conversion') && (
                      <div className="relative" ref={teamLevelDropdownRef}>
                        <button
                          onClick={() => setIsTeamLevelDropdownOpen(!isTeamLevelDropdownOpen)}
                          className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-all hover:bg-[rgba(0,149,218,0.2)] active:scale-95 whitespace-nowrap touch-manipulation"
                        >
                          <span className="text-[#333] text-[12px] font-medium">
                            {selectedTeamLevel}
                          </span>
                          <ChevronDown className={`w-3.5 h-3.5 text-[#0095da] transition-transform duration-200 ${isTeamLevelDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>

                        <AnimatePresence>
                          {isTeamLevelDropdownOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 8 }}
                              className="absolute left-0 mt-2 w-[160px] bg-white rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.15)] border border-[#eee] z-[60] overflow-hidden"
                            >
                              <div className="py-1">
                                {teamLevelOptions.map((level) => (
                                  <button
                                    key={level}
                                    onClick={() => {
                                      setSelectedTeamLevel(level);
                                      setIsTeamLevelDropdownOpen(false);
                                      toast.success(`Filter applied: ${level}`);
                                    }}
                                    className="w-full px-4 py-2.5 flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
                                  >
                                    <span className={`text-[13px] ${selectedTeamLevel === level ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}>
                                      {level}
                                    </span>
                                    {selectedTeamLevel === level && (
                                      <Check className="w-3.5 h-3.5 text-[#0095da]" />
                                    )}
                                  </button>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}
                  </div>

                  {/* Performance Table */}
                  <div className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden mb-6">
                    <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                      {activeTab === 'Pipeline' ? (
                        <table className="w-full">
                          <thead>
                            <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                              <th rowSpan={2} className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[160px] border-r border-[#e4e7eb]">User Name</th>
                              {currentStages.slice(1).map((stage, idx) => (
                                <th key={idx} colSpan={4} className="text-center px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[180px] border-r border-[#e4e7eb]">
                                  {stage}
                                </th>
                              ))}
                            </tr>
                            <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                              {currentStages.slice(1).map((_, idx) => (
                                <React.Fragment key={idx}>
                                  <th className="px-2 py-2 font-semibold text-[#828282] uppercase text-center border-r border-[#eee] text-[12px]">Total</th>
                                  <th className="px-2 py-2 font-semibold text-[#828282] uppercase text-center border-r border-[#eee] text-[12px]">New</th>
                                  <th className="px-2 py-2 font-semibold text-[#828282] uppercase text-center border-r border-[#eee] text-[12px]">Avg Day</th>
                                  <th className="px-2 py-2 font-semibold text-[#828282] uppercase text-center border-r border-[#e4e7eb] text-[12px]">Stuck &gt;7d</th>
                                </React.Fragment>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {filteredTeamData.map((user, index) => {
                              const data = selectedSubtype === 'Pharmacy Lead' ? user.pharmacyLead : user.leadDoctor;
                              
                              const getStageMetrics = (val: number) => {
                                // Mock some values based on the base value
                                return {
                                  total: val,
                                  new: Math.floor(val * 0.2),
                                  avgDay: 12, // Keep constant as requested
                                  stuck: Math.floor(val * 0.1)
                                };
                              };

                              const stageValues = [data.stage1, data.stage2, data.stage3, data.stage4];

                              return (
                                <tr key={user.id} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                  <td className={`sticky left-0 z-10 px-3 py-4 whitespace-nowrap border-r border-[#e4e7eb] ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                    <div>
                                      <p className="text-[14px] font-medium text-[#333]">{user.name}</p>
                                    </div>
                                  </td>
                                  {stageValues.map((val, sIdx) => {
                                    const metrics = getStageMetrics(val);
                                    return (
                                      <React.Fragment key={sIdx}>
                                        <td className="px-2 py-4 text-[13px] text-[#4f4f4f] text-center whitespace-nowrap border-r border-[#f0f0f0] font-medium">{metrics.total}</td>
                                        <td className="px-2 py-4 text-[13px] text-[#4f4f4f] text-center whitespace-nowrap border-r border-[#f0f0f0]">{metrics.new}</td>
                                        <td className="px-2 py-4 text-[13px] text-[#4f4f4f] text-center whitespace-nowrap border-r border-[#f0f0f0]">{metrics.avgDay}</td>
                                        <td className="px-2 py-4 text-[13px] text-[#4f4f4f] text-center whitespace-nowrap border-r border-[#e4e7eb]">{metrics.stuck}</td>
                                      </React.Fragment>
                                    );
                                  })}
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      ) : activeTab === 'Aging' ? (
                        <table className="w-full">
                          <thead>
                            <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                              <th rowSpan={selectedTeamLevel === 'Team Level' ? 2 : 1} className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[160px] border-r border-[#e4e7eb]">
                                {selectedTeamLevel === 'Overall Level' ? 'Stage Name' : 'User Name'}
                              </th>
                              {selectedTeamLevel === 'Overall Level' ? (
                                agingBuckets.map((bucket, bIdx) => (
                                  <th key={bIdx} className="text-center px-2 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[80px]">
                                    {bucket}
                                  </th>
                                ))
                              ) : (
                                currentStages.slice(1).map((stage, idx) => (
                                  <th key={idx} colSpan={4} className="text-center px-3 py-2 text-[12px] font-semibold text-[#666] uppercase tracking-wide border-r border-[#e4e7eb] last:border-r-0">
                                    {stage}
                                  </th>
                                ))
                              )}
                            </tr>
                            {selectedTeamLevel === 'Team Level' && (
                              <tr className="bg-[#fcfcfc] border-b border-[#e4e7eb]">
                                {currentStages.slice(1).map((_, sIdx) => (
                                  <React.Fragment key={sIdx}>
                                    {agingBuckets.map((bucket, bIdx) => (
                                      <th key={bIdx} className="text-center px-2 py-2 font-medium text-[#828282] uppercase tracking-tight whitespace-nowrap min-w-[70px] border-r border-[#eee] last:border-r-[#e4e7eb] text-[12px]">
                                        {bucket}
                                      </th>
                                    ))}
                                  </React.Fragment>
                                ))}
                              </tr>
                            )}
                          </thead>
                          <tbody>
                            {selectedTeamLevel === 'Overall Level' ? (
                              currentStages.slice(1).map((stage, sIdx) => {
                                const stageKey = `stage${sIdx + 1}` as keyof typeof aggregatedData;
                                const stageVal = aggregatedData[stageKey] as number;
                                
                                const getAgingValues = (total: number) => {
                                  const v1 = Math.floor(total * 0.4);
                                  const v2 = Math.floor(total * 0.3);
                                  const v3 = Math.floor(total * 0.2);
                                  const v4 = total - v1 - v2 - v3;
                                  return [v1, v2, v3, v4];
                                };

                                return (
                                  <tr key={stage} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${sIdx % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                    <td className={`sticky left-0 z-10 px-3 py-4 whitespace-nowrap border-r border-[#e4e7eb] ${sIdx % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                      <p className="text-[14px] font-medium text-[#333]">{stage}</p>
                                    </td>
                                    {getAgingValues(stageVal).map((val, bIdx) => (
                                      <td key={bIdx} className="px-2 py-4 text-[13px] text-[#4f4f4f] text-center whitespace-nowrap border-r border-[#f0f0f0]">
                                        {val}
                                      </td>
                                    ))}
                                  </tr>
                                );
                              })
                            ) : (
                              filteredTeamData.map((user, index) => {
                                const data = selectedSubtype === 'Pharmacy Lead' ? user.pharmacyLead : user.leadDoctor;
                                
                                const getAgingValues = (total: number) => {
                                  const v1 = Math.floor(total * 0.4);
                                  const v2 = Math.floor(total * 0.3);
                                  const v3 = Math.floor(total * 0.2);
                                  const v4 = total - v1 - v2 - v3;
                                  return [v1, v2, v3, v4];
                                };

                                return (
                                  <tr key={user.id} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                    <td className={`sticky left-0 z-10 px-3 py-4 whitespace-nowrap border-r border-[#e4e7eb] ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                      <p className="text-[14px] font-medium text-[#333]">{user.name}</p>
                                    </td>
                                    {[data.stage1, data.stage2, data.stage3, data.stage4].map((stageVal, sIdx) => (
                                      <React.Fragment key={sIdx}>
                                        {getAgingValues(stageVal).map((val, bIdx) => (
                                          <td key={bIdx} className="px-2 py-4 text-[13px] text-[#4f4f4f] text-center whitespace-nowrap border-r border-[#f0f0f0] last:border-r-[#e4e7eb]">
                                            {val}
                                          </td>
                                        ))}
                                      </React.Fragment>
                                    ))}
                                  </tr>
                                );
                              })
                            )}
                          </tbody>
                        </table>
                      ) : (
                        <table className="w-full">
                          <thead>
                            <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                              <th rowSpan={selectedTeamLevel === 'Team Level' ? 2 : 1} className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[160px] border-r border-[#e4e7eb]">
                                {selectedTeamLevel === 'Overall Level' ? 'Stage Name' : 'User Name'}
                              </th>
                              {selectedTeamLevel === 'Overall Level' ? (
                                conversionMetrics.map((metric, mIdx) => (
                                  <th key={mIdx} className={`text-center px-2 py-4 text-[12px] font-semibold uppercase tracking-wide whitespace-nowrap min-w-[90px] text-[#666]`}>
                                    {metric}
                                  </th>
                                ))
                              ) : (
                                currentStages.slice(1).map((stage, idx) => (
                                  <th key={idx} colSpan={5} className="text-center px-3 py-2 text-[12px] font-semibold text-[#666] uppercase tracking-wide border-r border-[#e4e7eb] last:border-r-0">
                                    {stage}
                                  </th>
                                ))
                              )}
                            </tr>
                            {selectedTeamLevel === 'Team Level' && (
                              <tr className="bg-[#fcfcfc] border-b border-[#e4e7eb]">
                                {currentStages.slice(1).map((_, sIdx) => (
                                  <React.Fragment key={sIdx}>
                                    {conversionMetrics.map((metric, mIdx) => (
                                      <th key={mIdx} className={`text-center px-2 py-2 text-[10px] font-medium uppercase tracking-tight whitespace-nowrap min-w-[70px] border-r border-[#eee] last:border-r-[#e4e7eb] text-[#828282] text-[12px]`}>
                                        {metric}
                                      </th>
                                    ))}
                                  </React.Fragment>
                                ))}
                              </tr>
                            )}
                          </thead>
                          <tbody>
                            {selectedTeamLevel === 'Overall Level' ? (
                              currentStages.slice(1).map((stage, sIdx) => {
                                const stageKey = `stage${sIdx + 1}` as keyof typeof aggregatedData;
                                const stageVal = aggregatedData[stageKey] as number;
                                
                                const getConversionValues = (total: number) => {
                                  const moved = Math.floor(total * 0.6);
                                  const still = Math.floor(total * 0.3);
                                  const lost = total - moved - still;
                                  const entered = total + Math.floor(total * 0.1);
                                  const percent = total > 0 ? Math.round((moved / total) * 100) : 0;
                                  return [`${percent}%`, entered, moved, still, lost];
                                };

                                return (
                                  <tr key={stage} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${sIdx % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                    <td className={`sticky left-0 z-10 px-3 py-4 whitespace-nowrap border-r border-[#e4e7eb] ${sIdx % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                      <p className="text-[14px] font-medium text-[#333]">{stage}</p>
                                    </td>
                                    {getConversionValues(stageVal).map((val, mIdx) => (
                                      <td key={mIdx} className={`px-2 py-4 text-[13px] text-center whitespace-nowrap border-r border-[#f0f0f0] text-[#4f4f4f]`}>
                                        {val}
                                      </td>
                                    ))}
                                  </tr>
                                );
                              })
                            ) : (
                              filteredTeamData.map((user, index) => {
                                const data = selectedSubtype === 'Pharmacy Lead' ? user.pharmacyLead : user.leadDoctor;
                                
                                const getConversionValues = (total: number) => {
                                  const moved = Math.floor(total * 0.6);
                                  const still = Math.floor(total * 0.3);
                                  const lost = total - moved - still;
                                  const entered = total + Math.floor(total * 0.1);
                                  const percent = total > 0 ? Math.round((moved / total) * 100) : 0;
                                  return [`${percent}%`, entered, moved, still, lost];
                                };

                                return (
                                  <tr key={user.id} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                    <td className={`sticky left-0 z-10 px-3 py-4 whitespace-nowrap border-r border-[#e4e7eb] ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                      <p className="text-[14px] font-medium text-[#333]">{user.name}</p>
                                    </td>
                                    {[data.stage1, data.stage2, data.stage3, data.stage4].map((stageVal, sIdx) => (
                                      <React.Fragment key={sIdx}>
                                        {getConversionValues(stageVal).map((val, mIdx) => (
                                          <td key={mIdx} className={`px-2 py-4 text-[13px] text-center whitespace-nowrap border-r border-[#f0f0f0] last:border-r-[#e4e7eb] text-[#4f4f4f]`}>
                                            {val}
                                          </td>
                                        ))}
                                      </React.Fragment>
                                    ))}
                                  </tr>
                                );
                              })
                            )}
                          </tbody>
                        </table>
                      )}
                    </div>
                  </div>
                  
                  {/* Rest of content will be added here later */}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
