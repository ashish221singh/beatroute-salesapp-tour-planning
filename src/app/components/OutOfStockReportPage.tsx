import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { Search, ChevronDown, X, Copy, Phone, ArrowUpDown, Share2, Calendar as CalendarIcon } from 'lucide-react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import FilterIcon from '../../imports/Icon-413-1223';
import { TeamSelectionDrawer } from './TeamSelectionDrawer';
import { buildTeamHierarchy, type TeamMember } from './teamHierarchyData';
import { format } from 'date-fns';

interface OutOfStockReportPageProps {
  isOpen: boolean;
  onClose: () => void;
}

const MOCK_DATA = [
  {
    skuName: "8PM PREMIUM BLACK WHISKY 180 ML",
    skuBrId: "SKU-0001",
    skuExternalId: "8180",
    stockStatus: "Out of Stock",
    outletsImpacted: 156,
    potentialLoss: 342000,
    category: "Whisky",
    brand: "8PM"
  },
  {
    skuName: "MAGIC MOMENTS VODKA 750 ML",
    skuBrId: "SKU-0002",
    skuExternalId: "M750",
    stockStatus: "Out of Stock",
    outletsImpacted: 89,
    potentialLoss: 185000,
    category: "Vodka",
    brand: "Magic Moments"
  },
  {
    skuName: "CONTESSA RUM 750 ML",
    skuBrId: "SKU-0003",
    skuExternalId: "C750",
    stockStatus: "Out of Stock",
    outletsImpacted: 42,
    potentialLoss: 98000,
    category: "Rum",
    brand: "Contessa"
  },
  {
    skuName: "OLD MONK RUM 750 ML",
    skuBrId: "SKU-0004",
    skuExternalId: "O750",
    stockStatus: "Out of Stock",
    outletsImpacted: 65,
    potentialLoss: 112000,
    category: "Rum",
    brand: "Old Monk"
  }
];

export function OutOfStockReportPage({ isOpen, onClose }: OutOfStockReportPageProps) {
  const [rootTeamData] = React.useState(() => buildTeamHierarchy());
  const [selectedUser, setSelectedUser] = React.useState<TeamMember>(() => rootTeamData[0]);
  const [isTeamSelectionDrawerOpen, setIsTeamSelectionDrawerOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<'SKU Wise' | 'Outlet Wise'>('SKU Wise');
  const [isSticky, setIsSticky] = React.useState(false);
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = React.useState('');

  const [sortBy, setSortBy] = React.useState<'impact' | 'value'>('impact');

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast.success(`${label} copied!`);
    }).catch(() => {
      toast.error('Failed to copy');
    });
  };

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
        setIsSticky(currentRef.scrollTop > 100);
      };
      currentRef.addEventListener('scroll', handleScroll);
      return () => currentRef.removeEventListener('scroll', handleScroll);
    }
  }, [isOpen]);

  const filteredData = React.useMemo(() => {
    let data = MOCK_DATA.filter(item => 
      item.skuName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.skuBrId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.skuExternalId.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (sortBy === 'impact') {
      data.sort((a, b) => b.outletsImpacted - a.outletsImpacted);
    } else {
      data.sort((a, b) => b.potentialLoss - a.potentialLoss);
    }

    return data;
  }, [searchQuery, sortBy]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[105] touch-none"
            style={{ touchAction: 'none' }}
          />
          
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed left-0 top-0 bottom-0 w-full sm:max-w-[400px] bg-white z-[106] overflow-hidden flex flex-col"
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
                  Out of Stock Report
                </h1>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-[#f9f9f9]" ref={scrollContainerRef}>
              {/* Team Selection Section */}
              <div className="relative z-20">
                <div className="absolute top-0 left-0 right-0 h-[128px] bg-gradient-to-b from-[rgba(239,68,68,0.1)] to-[rgba(187,187,187,0.1)] -z-10" />
                <div className="p-4 pb-0 relative">
                  <div className="flex justify-between items-center mb-3 relative z-10">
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
                  onClick={() => setActiveTab('SKU Wise')}
                  className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                    activeTab === 'SKU Wise' 
                      ? 'text-[#333] font-medium' 
                      : 'text-[#4f4f4f] font-normal'
                  }`}
                >
                  SKU Wise
                  {activeTab === 'SKU Wise' && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#333]" />
                  )}
                </button>
                <button 
                  onClick={() => setActiveTab('Outlet Wise')}
                  className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                    activeTab === 'Outlet Wise' 
                      ? 'text-[#333] font-medium' 
                      : 'text-[#4f4f4f] font-normal'
                  }`}
                >
                  Outlet Wise
                  {activeTab === 'Outlet Wise' && (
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
                    placeholder="Search by SKU name, ID..."
                    className="w-full h-[50px] pl-9 pr-3 bg-white border border-[#e0e0e0] rounded-[10px] text-[14px] text-[#333] placeholder:text-[#999] focus:outline-none focus:border-[#0095DA] transition-colors font-['Roboto',sans-serif]"
                  />
                </div>
              </div>

              {/* Filter Chips */}
              <div className="px-4 pt-3 pb-0 bg-[#f9f9f9]">
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => setSortBy(sortBy === 'impact' ? 'value' : 'impact')}
                    className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-all hover:bg-[rgba(0,149,218,0.2)] active:bg-[rgba(0,149,218,0.25)] active:scale-95 whitespace-nowrap touch-manipulation"
                  >
                    <ArrowUpDown className="w-3.5 h-3.5 text-[#333]" />
                    <span className="text-[#4f4f4f] text-[12px] font-medium">
                      {sortBy === 'impact' ? 'Highest Impact' : 'Highest Value'}
                    </span>
                  </button>
                  
                  <button className="h-[32px] bg-white border border-[#e4e7eb] rounded-[10px] px-3 flex items-center gap-2 transition-all hover:bg-gray-50 active:scale-95 whitespace-nowrap touch-manipulation">
                    <div className="w-3.5 h-3.5">
                      <FilterIcon />
                    </div>
                    <span className="text-[#4f4f4f] text-[12px] font-medium">Category</span>
                  </button>
                </div>
              </div>

              {/* Summary Card */}
              <div className="px-4 mt-4">
                <div className="bg-[#EF4444] rounded-[16px] p-4 text-white shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
                  <div className="relative z-10 flex justify-between items-end">
                    <div>
                      <p className="text-white/80 text-[12px] font-medium uppercase tracking-wider mb-1">Total Impacted SKUs</p>
                      <h3 className="text-[32px] font-bold leading-none">42</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-white/80 text-[12px] font-medium uppercase tracking-wider mb-1">Potential Loss</p>
                      <h3 className="text-[24px] font-bold leading-none">₹3.42L</h3>
                    </div>
                  </div>
                </div>
              </div>

              {/* List Section */}
              <div className="px-4 py-4 space-y-4">
                {filteredData.map((item, index) => (
                  <motion.div 
                    key={item.skuBrId}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-[16px] border border-[#e4e7eb] overflow-hidden shadow-sm"
                  >
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1 pr-2">
                          <h3 className="text-[14px] font-bold text-[#333] leading-tight uppercase mb-1">
                            {item.skuName}
                          </h3>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-[#828282] bg-[#f5f5f5] px-2 py-0.5 rounded uppercase font-medium">
                              {item.category}
                            </span>
                          </div>
                        </div>
                        <div className="bg-[#fee2e2] text-[#ef4444] text-[10px] font-bold px-2 py-1 rounded uppercase">
                          {item.stockStatus}
                        </div>
                      </div>

                      {/* ID Details */}
                      <div className="flex flex-wrap gap-4 mb-4">
                        <button 
                          onClick={() => copyToClipboard(item.skuBrId, 'BR ID')}
                          className="flex items-center gap-1.5 group active:opacity-60 transition-opacity"
                        >
                          <span className="text-[11px] text-[#828282]">BR:</span>
                          <span className="text-[11px] font-medium text-[#4f4f4f]">{item.skuBrId}</span>
                          <Copy className="w-3 h-3 text-[#bdbdbd] group-hover:text-[#0095DA]" />
                        </button>
                        <button 
                          onClick={() => copyToClipboard(item.skuExternalId, 'EXT ID')}
                          className="flex items-center gap-1.5 group active:opacity-60 transition-opacity"
                        >
                          <span className="text-[11px] text-[#828282]">EXT:</span>
                          <span className="text-[11px] font-medium text-[#4f4f4f]">{item.skuExternalId}</span>
                          <Copy className="w-3 h-3 text-[#bdbdbd] group-hover:text-[#0095DA]" />
                        </button>
                      </div>

                      {/* Grid Stats */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-[#f9f9f9] border border-[#f0f0f0] rounded-xl p-3">
                          <span className="text-[10px] text-[#828282] uppercase font-bold block mb-1">Outlets Impacted</span>
                          <div className="flex items-baseline gap-1">
                            <span className="text-[18px] font-bold text-[#4f4f4f]">{item.outletsImpacted}</span>
                            <span className="text-[11px] text-[#828282]">Stores</span>
                          </div>
                        </div>
                        <div className="bg-[#f9f9f9] border border-[#f0f0f0] rounded-xl p-3">
                          <span className="text-[10px] text-[#828282] uppercase font-bold block mb-1">Potential Loss</span>
                          <div className="flex items-baseline gap-1">
                            <span className="text-[18px] font-bold text-[#ef4444]">₹{(item.potentialLoss/1000).toFixed(1)}K</span>
                          </div>
                        </div>
                      </div>

                      {/* Footer Actions */}
                      <div className="mt-4 pt-3 border-t border-dashed border-[#e4e7eb] flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#ef4444] animate-pulse" />
                          <span className="text-[10px] text-[#828282]">Updated: Just now</span>
                        </div>
                        <button className="text-[#0095da] text-[12px] font-bold flex items-center gap-1">
                          View Details
                          <NavigateNextFill1Wght400Grad0Opsz482 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
