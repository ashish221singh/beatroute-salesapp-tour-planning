import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { Copy, Search, Calendar as CalendarIcon, ArrowUpRight } from 'lucide-react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import { TeamSelectionDrawer } from './TeamSelectionDrawer';
import { buildTeamHierarchy, type TeamMember } from './teamHierarchyData';

interface AssetTrackingReportPageProps {
  isOpen: boolean;
  onClose: () => void;
}

type TabType = 'Team Wise' | 'Customer Wise' | 'Asset Wise';

const teamWiseData = [
  { userName: 'Rajesh Kumar',  totalAssets: 42, scanned: 35, notScanned: 7,  userBrId: 'BR-RK-2024', userExternalId: 'EXT-RK-5678' },
  { userName: 'Priya Sharma',  totalAssets: 38, scanned: 30, notScanned: 8,  userBrId: 'BR-PS-2024', userExternalId: 'EXT-PS-5679' },
  { userName: 'Amit Patel',    totalAssets: 31, scanned: 26, notScanned: 5,  userBrId: 'BR-AP-2024', userExternalId: 'EXT-AP-5680' },
  { userName: 'Neha Gupta',    totalAssets: 47, scanned: 38, notScanned: 9,  userBrId: 'BR-NG-2024', userExternalId: 'EXT-NG-5681' },
  { userName: 'Vikram Singh',  totalAssets: 29, scanned: 24, notScanned: 5,  userBrId: 'BR-VS-2024', userExternalId: 'EXT-VS-5682' },
  { userName: 'Anjali Verma',  totalAssets: 35, scanned: 28, notScanned: 7,  userBrId: 'BR-AV-2024', userExternalId: 'EXT-AV-5683' },
  { userName: 'Suresh Reddy',  totalAssets: 26, scanned: 22, notScanned: 4,  userBrId: 'BR-SR-2024', userExternalId: 'EXT-SR-5684' },
];

const customerWiseData = [
  { customerName: 'Modern Mart',    totalAssets: 18, scanned: 15, notScanned: 3,  customerBrId: 'BR-MM-001', customerExternalId: 'EXT-MM-1001' },
  { customerName: 'City Superstore',totalAssets: 24, scanned: 19, notScanned: 5,  customerBrId: 'BR-CS-002', customerExternalId: 'EXT-CS-1002' },
  { customerName: 'Fresh Bazaar',   totalAssets: 12, scanned: 12, notScanned: 0,  customerBrId: 'BR-FB-003', customerExternalId: 'EXT-FB-1003' },
  { customerName: 'Value Point',    totalAssets: 20, scanned: 14, notScanned: 6,  customerBrId: 'BR-VP-004', customerExternalId: 'EXT-VP-1004' },
  { customerName: 'Metro Retail',   totalAssets: 31, scanned: 25, notScanned: 6,  customerBrId: 'BR-MR-005', customerExternalId: 'EXT-MR-1005' },
  { customerName: 'Quick Shop',     totalAssets: 9,  scanned: 8,  notScanned: 1,  customerBrId: 'BR-QS-006', customerExternalId: 'EXT-QS-1006' },
  { customerName: 'Star Grocers',   totalAssets: 15, scanned: 11, notScanned: 4,  customerBrId: 'BR-SG-007', customerExternalId: 'EXT-SG-1007' },
  { customerName: 'Sunrise Store',  totalAssets: 22, scanned: 18, notScanned: 4,  customerBrId: 'BR-SS-008', customerExternalId: 'EXT-SS-1008' },
];

const assetWiseData = [
  { assetName: 'Cooler Unit A',   skuName: 'Beverage Cooler 200L',      customerName: 'Modern Mart',    serialNo: 'SN-CU-20241001', lastScannedDate: '18 Jul 2025', lastScannedBy: 'Rajesh Kumar',  skuId: 'SKU-001', skuExternalId: 'ESKU-1001' },
  { assetName: 'Display Rack B',  skuName: 'Metal Display Rack 6-Tier', customerName: 'City Superstore',serialNo: 'SN-DR-20241002', lastScannedDate: '17 Jul 2025', lastScannedBy: 'Priya Sharma',  skuId: 'SKU-002', skuExternalId: 'ESKU-1002' },
  { assetName: 'Freezer Unit C',  skuName: 'Deep Freezer 300L',         customerName: 'Fresh Bazaar',   serialNo: 'SN-FZ-20241003', lastScannedDate: '16 Jul 2025', lastScannedBy: 'Amit Patel',    skuId: 'SKU-003', skuExternalId: 'ESKU-1003' },
  { assetName: 'Visi Cooler D',   skuName: 'Visi Cooler 150L',          customerName: 'Value Point',    serialNo: 'SN-VC-20241004', lastScannedDate: '—',           lastScannedBy: '—',             skuId: 'SKU-004', skuExternalId: 'ESKU-1004' },
  { assetName: 'Cooler Unit E',   skuName: 'Beverage Cooler 200L',      customerName: 'Metro Retail',   serialNo: 'SN-CU-20241005', lastScannedDate: '15 Jul 2025', lastScannedBy: 'Neha Gupta',    skuId: 'SKU-001', skuExternalId: 'ESKU-1001' },
  { assetName: 'Display Rack F',  skuName: 'Wire Display Rack 4-Tier',  customerName: 'Quick Shop',     serialNo: 'SN-DR-20241006', lastScannedDate: '14 Jul 2025', lastScannedBy: 'Vikram Singh',  skuId: 'SKU-005', skuExternalId: 'ESKU-1005' },
  { assetName: 'Freezer Unit G',  skuName: 'Deep Freezer 300L',         customerName: 'Star Grocers',   serialNo: 'SN-FZ-20241007', lastScannedDate: '—',           lastScannedBy: '—',             skuId: 'SKU-003', skuExternalId: 'ESKU-1003' },
  { assetName: 'Visi Cooler H',   skuName: 'Visi Cooler 100L',          customerName: 'Sunrise Store',  serialNo: 'SN-VC-20241008', lastScannedDate: '13 Jul 2025', lastScannedBy: 'Anjali Verma',  skuId: 'SKU-006', skuExternalId: 'ESKU-1006' },
  { assetName: 'Cooler Unit I',   skuName: 'Beverage Cooler 150L',      customerName: 'Modern Mart',    serialNo: 'SN-CU-20241009', lastScannedDate: '12 Jul 2025', lastScannedBy: 'Suresh Reddy',  skuId: 'SKU-007', skuExternalId: 'ESKU-1007' },
  { assetName: 'Display Rack J',  skuName: 'Metal Display Rack 6-Tier', customerName: 'City Superstore',serialNo: 'SN-DR-20241010', lastScannedDate: '—',           lastScannedBy: '—',             skuId: 'SKU-002', skuExternalId: 'ESKU-1002' },
];

export function AssetTrackingReportPage({ isOpen, onClose }: AssetTrackingReportPageProps) {
  const [rootTeamData] = React.useState(() => buildTeamHierarchy());
  const [selectedUser, setSelectedUser] = React.useState<TeamMember>(() => rootTeamData[0]);
  const [isTeamSelectionDrawerOpen, setIsTeamSelectionDrawerOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<TabType>('Team Wise');
  const [isSticky, setIsSticky] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  // Date filter (Team / Customer Wise)
  const [dateFilter, setDateFilter] = React.useState('This Month');
  const [isDateDropdownOpen, setIsDateDropdownOpen] = React.useState(false);
  const dateButtonRef = React.useRef<HTMLButtonElement>(null);
  const dateMenuRef = React.useRef<HTMLDivElement>(null);
  const [dropdownPosition, setDropdownPosition] = React.useState({ top: 0, left: 0 });

  // Not Scanned filter (Asset Wise) — inactive by default
  const [notScannedFilter, setNotScannedFilter] = React.useState('This Month');
  const [isNotScannedFilterActive, setIsNotScannedFilterActive] = React.useState(false);
  const [isNotScannedDropdownOpen, setIsNotScannedDropdownOpen] = React.useState(false);
  const notScannedButtonRef = React.useRef<HTMLButtonElement>(null);
  const notScannedMenuRef = React.useRef<HTMLDivElement>(null);
  const [notScannedDropdownPos, setNotScannedDropdownPos] = React.useState({ top: 0, left: 0 });

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => toast.success(`${label} copied!`)).catch(() => toast.error('Failed to copy'));
  };

  const handleDateDropdownToggle = () => {
    if (!isDateDropdownOpen && dateButtonRef.current) {
      const rect = dateButtonRef.current.getBoundingClientRect();
      setDropdownPosition({ top: rect.bottom + 4, left: rect.left });
    }
    setIsDateDropdownOpen(v => !v);
  };

  const handleNotScannedDropdownToggle = () => {
    if (!isNotScannedDropdownOpen && notScannedButtonRef.current) {
      const rect = notScannedButtonRef.current.getBoundingClientRect();
      setNotScannedDropdownPos({ top: rect.bottom + 4, left: rect.left });
    }
    setIsNotScannedDropdownOpen(v => !v);
  };

  const removeNotScannedFilter = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsNotScannedFilterActive(false);
    setIsNotScannedDropdownOpen(false);
  };

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dateMenuRef.current && !dateMenuRef.current.contains(e.target as Node) &&
        dateButtonRef.current && !dateButtonRef.current.contains(e.target as Node)
      ) setIsDateDropdownOpen(false);
    };
    if (isDateDropdownOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isDateDropdownOpen]);

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        notScannedMenuRef.current && !notScannedMenuRef.current.contains(e.target as Node) &&
        notScannedButtonRef.current && !notScannedButtonRef.current.contains(e.target as Node)
      ) setIsNotScannedDropdownOpen(false);
    };
    if (isNotScannedDropdownOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isNotScannedDropdownOpen]);

  React.useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const handleScroll = () => setIsSticky(container.scrollTop > 48);
    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => { setSearchQuery(''); }, [activeTab]);

  const filteredTeamData = teamWiseData.filter(r =>
    !searchQuery ||
    r.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.userBrId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.userExternalId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCustomerData = customerWiseData.filter(r =>
    !searchQuery ||
    r.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.customerBrId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.customerExternalId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredAssetData = assetWiseData.filter(r =>
    !searchQuery ||
    r.assetName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.skuName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.serialNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.customerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const searchPlaceholder =
    activeTab === 'Team Wise' ? 'Search by User Name, BR ID, or External ID...' :
    activeTab === 'Customer Wise' ? 'Search by Customer Name, BR ID, or External ID...' :
    'Search by Asset Name, SKU, Serial No...';

  const tabs: TabType[] = ['Team Wise', 'Customer Wise', 'Asset Wise'];

  const thBase = 'text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap';
  const thSticky = `sticky left-0 z-10 bg-[#f9f9f9] border-r border-[#e4e7eb] ${thBase}`;

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="asset-tracking-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[102] touch-none"
            style={{ touchAction: 'none' }}
          />

          {/* Page */}
          <motion.div
            key="asset-tracking-content"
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
                  Asset Tracking
                </h1>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto bg-[#f9f9f9]" ref={scrollContainerRef}>

              {/* Team Selection with orange gradient */}
              <div className="relative z-20">
                <div className="absolute top-0 left-0 right-0 h-[128px] bg-gradient-to-b from-[rgba(245,130,32,0.1)] to-[rgba(187,187,187,0.1)] -z-10" />
                <div className="p-4 pb-0 relative">
                  <div className="flex justify-between items-center mb-3 relative z-10">
                    <div>
                      <p className="text-[#828282] text-[12px] mb-1">Viewing Team of</p>
                      <h2 className="text-[#4f4f4f] text-[16px] font-medium">{selectedUser?.name || 'Team'}</h2>
                    </div>
                    <div className="bg-transparent">
                      <TeamSelectionDrawer
                        isOpen={isTeamSelectionDrawerOpen}
                        onOpenChange={setIsTeamSelectionDrawerOpen}
                        rootUser={rootTeamData[0]}
                        currentUser={selectedUser || rootTeamData[0]}
                        onSelectTeam={(member) => {
                          setSelectedUser(member);
                          setIsTeamSelectionDrawerOpen(false);
                          setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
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
                  <div className="h-[1px] bg-gray-200 w-full mb-3 relative z-10" />
                </div>
              </div>

              {/* Sticky Tabs — warm orange tint when scrolled */}
              <div className={`sticky top-0 z-40 -mt-3 pt-4 flex overflow-x-auto no-scrollbar gap-6 border-b relative px-4 transition-all duration-500 ease-in-out ${
                isSticky
                  ? 'bg-[#fff0e6]/95 backdrop-blur-md shadow-sm border-[#ffdbcc]'
                  : 'bg-transparent backdrop-blur-sm border-gray-200'
              }`}>
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 text-[14px] whitespace-nowrap relative transition-all active:scale-95 touch-manipulation ${
                      activeTab === tab ? 'text-[#333] font-medium' : 'text-[#4f4f4f] font-normal'
                    }`}
                  >
                    {tab}
                    {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#333]" />}
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div className="px-4 pt-3 pb-0 bg-[#f9f9f9]">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={searchPlaceholder}
                    className="w-full h-[50px] pl-9 pr-3 bg-white border border-[#e0e0e0] rounded-[10px] text-[14px] text-[#333] placeholder:text-[#999] focus:outline-none focus:border-[#0095DA] transition-colors font-['Roboto',sans-serif]"
                  />
                </div>
              </div>

              {/* Filter Chips */}
              {activeTab !== 'Asset Wise' ? (
                <div className="px-4 pt-3 pb-0 bg-[#f9f9f9]">
                  <div className="flex flex-wrap gap-3">
                    <button
                      ref={dateButtonRef}
                      onClick={handleDateDropdownToggle}
                      className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-all hover:bg-[rgba(0,149,218,0.2)] active:bg-[rgba(0,149,218,0.25)] active:scale-95 whitespace-nowrap touch-manipulation"
                    >
                      <CalendarIcon className="w-3.5 h-3.5 text-[#333]" />
                      <span className="text-[#4f4f4f] text-[12px] font-medium">{dateFilter}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="px-4 pt-3 pb-0 bg-[#f9f9f9]">
                  <div className="flex flex-wrap gap-3">
                    <button
                      ref={notScannedButtonRef}
                      onClick={handleNotScannedDropdownToggle}
                      className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-all active:scale-95 whitespace-nowrap touch-manipulation ${
                        isNotScannedFilterActive
                          ? 'bg-[rgba(220,38,38,0.08)] border border-[#dc2626] hover:bg-[rgba(220,38,38,0.14)]'
                          : 'bg-white border border-[#e4e7eb] hover:bg-gray-50'
                      }`}
                    >
                      <CalendarIcon className={`w-3.5 h-3.5 ${isNotScannedFilterActive ? 'text-[#dc2626]' : 'text-[#666]'}`} />
                      <span className={`text-[12px] font-medium ${isNotScannedFilterActive ? 'text-[#dc2626]' : 'text-[#4f4f4f]'}`}>
                        {isNotScannedFilterActive ? `Not Scanned: ${notScannedFilter}` : 'Not Scanned'}
                      </span>
                      {isNotScannedFilterActive && (
                        <span
                          onClick={removeNotScannedFilter}
                          className="w-4 h-4 rounded-full bg-[#dc2626] flex items-center justify-center hover:bg-[#b91c1c] transition-colors cursor-pointer"
                        >
                          <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                            <path d="M1 1l6 6M7 1L1 7" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                          </svg>
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Table Area */}
              <div className="px-4 py-4">
                <div className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
                  <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">

                    {/* ── TEAM WISE ── */}
                    {activeTab === 'Team Wise' && (
                      <table className="w-full">
                        <thead>
                          <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                            <th className={`${thSticky} min-w-[160px]`}>User Name</th>
                            <th className={`${thBase} min-w-[130px]`}>Total Assets</th>
                            <th className={`${thBase} min-w-[110px]`}>Scanned</th>
                            <th className={`${thBase} text-[#dc2626] min-w-[120px]`}>Not Scanned</th>
                            <th className={`${thBase} min-w-[140px]`}>User BR ID</th>
                            <th className={`${thBase} min-w-[160px]`}>User External ID</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredTeamData.map((row, i) => {
                            const isEven = i % 2 === 0;
                            return (
                              <tr key={i} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${isEven ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                <td className={`sticky left-0 z-10 px-3 py-4 whitespace-nowrap border-r border-[#e4e7eb] ${isEven ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                  <span className="text-[14px] font-medium text-[#333]">{row.userName}</span>
                                </td>
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap">{row.totalAssets}</td>
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#0095da] whitespace-nowrap bg-[#f0f9ff]">{row.scanned}</td>
                                <td className={`px-3 py-4 text-[14px] font-semibold whitespace-nowrap ${row.notScanned > 0 ? 'text-[#dc2626] bg-[#fff5f5]' : 'text-[#666]'}`}>{row.notScanned}</td>
                                <td className="px-3 py-4 whitespace-nowrap">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[14px] text-[#666]">{row.userBrId}</span>
                                    <button onClick={() => copyToClipboard(row.userBrId, 'User BR ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                      <Copy className="w-3 h-3 text-[#666]" />
                                    </button>
                                  </div>
                                </td>
                                <td className="px-3 py-4 whitespace-nowrap">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[14px] text-[#666]">{row.userExternalId}</span>
                                    <button onClick={() => copyToClipboard(row.userExternalId, 'User External ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                      <Copy className="w-3 h-3 text-[#666]" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                          {filteredTeamData.length === 0 && (
                            <tr><td colSpan={6} className="px-3 py-8 text-center text-[14px] text-[#999]">No results found</td></tr>
                          )}
                        </tbody>
                      </table>
                    )}

                    {/* ── CUSTOMER WISE ── */}
                    {activeTab === 'Customer Wise' && (
                      <table className="w-full">
                        <thead>
                          <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                            <th className={`${thSticky} min-w-[160px]`}>Customer Name</th>
                            <th className={`${thBase} min-w-[130px]`}>Total Assets</th>
                            <th className={`${thBase} min-w-[110px]`}>Scanned</th>
                            <th className={`${thBase} text-[#dc2626] min-w-[120px]`}>Not Scanned</th>
                            <th className={`${thBase} min-w-[150px]`}>Customer BR ID</th>
                            <th className={`${thBase} min-w-[175px]`}>Customer External ID</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredCustomerData.map((row, i) => {
                            const isEven = i % 2 === 0;
                            return (
                              <tr key={i} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${isEven ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                <td className={`sticky left-0 z-10 px-3 py-4 whitespace-nowrap border-r border-[#e4e7eb] ${isEven ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                  <span className="text-[14px] font-medium text-[#333]">{row.customerName}</span>
                                </td>
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap">{row.totalAssets}</td>
                                <td className="px-3 py-4 text-[14px] font-semibold text-[#0095da] whitespace-nowrap bg-[#f0f9ff]">{row.scanned}</td>
                                <td className={`px-3 py-4 text-[14px] font-semibold whitespace-nowrap ${row.notScanned > 0 ? 'text-[#dc2626] bg-[#fff5f5]' : 'text-[#666]'}`}>{row.notScanned}</td>
                                <td className="px-3 py-4 whitespace-nowrap">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[14px] text-[#666]">{row.customerBrId}</span>
                                    <button onClick={() => copyToClipboard(row.customerBrId, 'Customer BR ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                      <Copy className="w-3 h-3 text-[#666]" />
                                    </button>
                                  </div>
                                </td>
                                <td className="px-3 py-4 whitespace-nowrap">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[14px] text-[#666]">{row.customerExternalId}</span>
                                    <button onClick={() => copyToClipboard(row.customerExternalId, 'Customer External ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                      <Copy className="w-3 h-3 text-[#666]" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                          {filteredCustomerData.length === 0 && (
                            <tr><td colSpan={6} className="px-3 py-8 text-center text-[14px] text-[#999]">No results found</td></tr>
                          )}
                        </tbody>
                      </table>
                    )}

                    {/* ── ASSET WISE ── */}
                    {activeTab === 'Asset Wise' && (
                      <table className="w-full">
                        <thead>
                          <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                            <th className={`${thSticky} min-w-[150px]`}>Asset Name</th>
                            <th className={`${thBase} min-w-[200px]`}>SKU Name</th>
                            <th className={`${thBase} min-w-[160px]`}>Customer Name</th>
                            <th className={`${thBase} min-w-[160px]`}>Serial No</th>
                            <th className={`${thBase} min-w-[160px]`}>Last Scanned Date</th>
                            <th className={`${thBase} min-w-[160px]`}>Last Scanned By</th>
                            <th className={`${thBase} min-w-[120px]`}>SKU ID</th>
                            <th className={`${thBase} min-w-[160px]`}>SKU External ID</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredAssetData.map((row, i) => {
                            const isEven = i % 2 === 0;
                            const neverScanned = row.lastScannedDate === '—';
                            return (
                              <tr key={i} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${isEven ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                <td className={`sticky left-0 z-10 px-3 py-4 whitespace-nowrap border-r border-[#e4e7eb] ${isEven ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                  <button className="inline-flex items-center gap-1.5 hover:bg-gray-50 px-1 py-0.5 rounded transition-colors active:scale-95">
                                    <span className="text-[14px] font-medium text-[#333]">{row.assetName}</span>
                                    <ArrowUpRight className="w-3.5 h-3.5 text-[#0095da] shrink-0" />
                                  </button>
                                </td>
                                <td className="px-3 py-4 text-[14px] text-[#666] whitespace-nowrap">{row.skuName}</td>
                                <td className="px-3 py-4 text-[14px] text-[#666] whitespace-nowrap">{row.customerName}</td>
                                <td className="px-3 py-4 whitespace-nowrap">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[13px] text-[#666] font-mono">{row.serialNo}</span>
                                    <button onClick={() => copyToClipboard(row.serialNo, 'Serial No')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                      <Copy className="w-3 h-3 text-[#666]" />
                                    </button>
                                  </div>
                                </td>
                                <td className={`px-3 py-4 text-[14px] whitespace-nowrap font-medium ${neverScanned ? 'text-[#dc2626] bg-[#fff5f5]' : 'text-[#333] bg-[#f0f9ff]'}`}>
                                  {row.lastScannedDate}
                                </td>
                                <td className={`px-3 py-4 text-[14px] whitespace-nowrap ${neverScanned ? 'text-[#999]' : 'text-[#666]'}`}>
                                  {row.lastScannedBy}
                                </td>
                                <td className="px-3 py-4 whitespace-nowrap">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[14px] text-[#666]">{row.skuId}</span>
                                    <button onClick={() => copyToClipboard(row.skuId, 'SKU ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                      <Copy className="w-3 h-3 text-[#666]" />
                                    </button>
                                  </div>
                                </td>
                                <td className="px-3 py-4 whitespace-nowrap">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[14px] text-[#666]">{row.skuExternalId}</span>
                                    <button onClick={() => copyToClipboard(row.skuExternalId, 'SKU External ID')} className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95">
                                      <Copy className="w-3 h-3 text-[#666]" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                          {filteredAssetData.length === 0 && (
                            <tr><td colSpan={8} className="px-3 py-8 text-center text-[14px] text-[#999]">No results found</td></tr>
                          )}
                        </tbody>
                      </table>
                    )}

                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Not Scanned Dropdown — Asset Wise */}
          {isNotScannedDropdownOpen && (
            <div
              ref={notScannedMenuRef}
              className="fixed bg-white rounded-xl shadow-xl border border-[#e4e7eb] py-2 w-44 z-[200]"
              style={{ top: `${notScannedDropdownPos.top}px`, left: `${notScannedDropdownPos.left}px` }}
            >
              {['This Month', 'This Quarter', 'This Year'].map((option) => (
                <button
                  key={option}
                  onClick={() => { setNotScannedFilter(option); setIsNotScannedFilterActive(true); setIsNotScannedDropdownOpen(false); }}
                  className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${isNotScannedFilterActive && notScannedFilter === option ? 'text-[#dc2626] font-medium' : 'text-[#4f4f4f]'}`}
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {/* Date Dropdown — fixed position */}
          {isDateDropdownOpen && (
            <div
              ref={dateMenuRef}
              className="fixed bg-white rounded-xl shadow-xl border border-[#e4e7eb] py-2 w-48 z-[200]"
              style={{ top: `${dropdownPosition.top}px`, left: `${dropdownPosition.left}px` }}
            >
              {['This Month', 'Last 2 Months', 'Last 3 Months', 'Last 4 Months', 'Last 5 Months', 'Last 6 Months'].map((option) => (
                <button
                  key={option}
                  onClick={() => { setDateFilter(option); setIsDateDropdownOpen(false); }}
                  className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${dateFilter === option ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </AnimatePresence>
  );
}
