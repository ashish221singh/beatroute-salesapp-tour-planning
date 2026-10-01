import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { Copy, Search, ChevronDown, X, Phone, ChevronsLeft, Calendar as CalendarIcon, Share2 } from 'lucide-react';
import { format } from 'date-fns';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import { TeamSelectionDrawer } from './TeamSelectionDrawer';
import { buildTeamHierarchy, type TeamMember } from './teamHierarchyData';
import { ResponsiveModal, ResponsiveModalContent, ResponsiveModalHeader, ResponsiveModalTitle, ResponsiveModalDescription, ResponsiveModalFooter } from './ui/responsive-modal';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import type { DateRange } from 'react-day-picker';
import userImage from "figma:asset/c7877bd19c9fe2c15eb7a3a98c7635acbd0b7aff.png";
import beatrouteIcon from "figma:asset/4df59cd46712c3020d263f245fcbeebc01c31f6a.png";

interface TeamProductivityPageProps {
  isOpen: boolean;
  onClose: () => void;
}

// Mock data for team productivity
const mockProductivityData = [
  {
    id: 'U001',
    name: 'Kaushal Sharma',
    role: 'Sales Manager',
    phone: '+91-9876543210',
    scheduledVisits: 12,
    visitedScheduled: 10,
    productiveScheduled: 8,
    totalJumpCalls: 5,
    productiveJumps: 3,
    totalProductive: 11,
    jointVisitsDone: 3,
    gpsVerified: 9,
    gpsProductive: 8,
    gpsBeatAdherence: 75,
    uniqueCustomers: 11,
    newCustomers: 2,
    avgTimePerCustomer: 45,
    avgMarketTime: 6.5,
    distanceTravelled: 48
  },
  {
    id: 'U002',
    name: 'Priya Sharma',
    role: 'Territory Manager',
    phone: '+91-9876543211',
    scheduledVisits: 15,
    visitedScheduled: 14,
    productiveScheduled: 12,
    totalJumpCalls: 4,
    productiveJumps: 2,
    totalProductive: 14,
    jointVisitsDone: 2,
    gpsVerified: 13,
    gpsProductive: 12,
    gpsBeatAdherence: 87,
    uniqueCustomers: 14,
    newCustomers: 3,
    avgTimePerCustomer: 38,
    avgMarketTime: 7.2,
    distanceTravelled: 52
  },
  {
    id: 'U003',
    name: 'Amit Patel',
    role: 'Sales Executive',
    phone: '+91-9876543212',
    scheduledVisits: 10,
    visitedScheduled: 8,
    productiveScheduled: 7,
    totalJumpCalls: 5,
    productiveJumps: 4,
    totalProductive: 11,
    jointVisitsDone: 4,
    gpsVerified: 10,
    gpsProductive: 9,
    gpsBeatAdherence: 90,
    uniqueCustomers: 10,
    newCustomers: 1,
    avgTimePerCustomer: 52,
    avgMarketTime: 6.8,
    distanceTravelled: 45
  },
  {
    id: 'U004',
    name: 'Sneha Reddy',
    role: 'Sales Executive',
    phone: '+91-9876543213',
    scheduledVisits: 14,
    visitedScheduled: 13,
    productiveScheduled: 11,
    totalJumpCalls: 3,
    productiveJumps: 1,
    totalProductive: 12,
    jointVisitsDone: 1,
    gpsVerified: 11,
    gpsProductive: 10,
    gpsBeatAdherence: 85,
    uniqueCustomers: 12,
    newCustomers: 2,
    avgTimePerCustomer: 42,
    avgMarketTime: 7.0,
    distanceTravelled: 50
  },
  {
    id: 'U005',
    name: 'Vikram Singh',
    role: 'Field Officer',
    phone: '+91-9876543214',
    scheduledVisits: 11,
    visitedScheduled: 9,
    productiveScheduled: 8,
    totalJumpCalls: 3,
    productiveJumps: 2,
    totalProductive: 10,
    jointVisitsDone: 2,
    gpsVerified: 8,
    gpsProductive: 7,
    gpsBeatAdherence: 78,
    uniqueCustomers: 9,
    newCustomers: 1,
    avgTimePerCustomer: 48,
    avgMarketTime: 6.3,
    distanceTravelled: 43
  },
  {
    id: 'U006',
    name: 'Anita Desai',
    role: 'Sales Executive',
    phone: '+91-9876543215',
    scheduledVisits: 13,
    visitedScheduled: 12,
    productiveScheduled: 10,
    totalJumpCalls: 5,
    productiveJumps: 3,
    totalProductive: 13,
    jointVisitsDone: 5,
    gpsVerified: 12,
    gpsProductive: 11,
    gpsBeatAdherence: 92,
    uniqueCustomers: 13,
    newCustomers: 4,
    avgTimePerCustomer: 40,
    avgMarketTime: 7.5,
    distanceTravelled: 55
  },
  {
    id: 'U007',
    name: 'Rahul Mehta',
    role: 'Territory Manager',
    phone: '+91-9876543216',
    scheduledVisits: 16,
    visitedScheduled: 15,
    productiveScheduled: 13,
    totalJumpCalls: 4,
    productiveJumps: 2,
    totalProductive: 15,
    jointVisitsDone: 3,
    gpsVerified: 14,
    gpsProductive: 13,
    gpsBeatAdherence: 88,
    uniqueCustomers: 15,
    newCustomers: 3,
    avgTimePerCustomer: 36,
    avgMarketTime: 7.8,
    distanceTravelled: 58
  },
  {
    id: 'U008',
    name: 'Kavita Joshi',
    role: 'Sales Executive',
    phone: '+91-9876543217',
    scheduledVisits: 12,
    visitedScheduled: 10,
    productiveScheduled: 9,
    totalJumpCalls: 3,
    productiveJumps: 2,
    totalProductive: 11,
    jointVisitsDone: 2,
    gpsVerified: 10,
    gpsProductive: 9,
    gpsBeatAdherence: 82,
    uniqueCustomers: 11,
    newCustomers: 2,
    avgTimePerCustomer: 44,
    avgMarketTime: 6.7,
    distanceTravelled: 47
  },
  {
    id: 'U009',
    name: 'Suresh Nair',
    role: 'Field Officer',
    phone: '+91-9876543218',
    scheduledVisits: 10,
    visitedScheduled: 9,
    productiveScheduled: 8,
    totalJumpCalls: 4,
    productiveJumps: 3,
    totalProductive: 11,
    jointVisitsDone: 3,
    gpsVerified: 9,
    gpsProductive: 8,
    gpsBeatAdherence: 89,
    uniqueCustomers: 10,
    newCustomers: 1,
    avgTimePerCustomer: 50,
    avgMarketTime: 6.4,
    distanceTravelled: 44
  },
  {
    id: 'U010',
    name: 'Deepa Iyer',
    role: 'Sales Executive',
    phone: '+91-9876543219',
    scheduledVisits: 14,
    visitedScheduled: 13,
    productiveScheduled: 11,
    totalJumpCalls: 4,
    productiveJumps: 2,
    totalProductive: 13,
    jointVisitsDone: 2,
    gpsVerified: 12,
    gpsProductive: 11,
    gpsBeatAdherence: 85,
    uniqueCustomers: 13,
    newCustomers: 3,
    avgTimePerCustomer: 41,
    avgMarketTime: 7.1,
    distanceTravelled: 51
  }
];

// Mock data for team-wise productivity (aggregated by teams/departments)
const mockTeamData = [
  {
    id: 'U001',
    name: 'Kaushal Sharma',
    role: 'Sales Manager',
    phone: '+91-9876543210',
    scheduledVisits: 68,
    visitedScheduled: 62,
    productiveScheduled: 54,
    totalJumpCalls: 22,
    productiveJumps: 14,
    totalProductive: 68,
    jointVisitsDone: 15,
    gpsVerified: 60,
    gpsProductive: 55,
    gpsBeatAdherence: 86,
    uniqueCustomers: 65,
    newCustomers: 12,
    avgTimePerCustomer: 43,
    avgMarketTime: 7.1,
    distanceTravelled: 285
  },
  {
    id: 'U002',
    name: 'Priya Sharma',
    role: 'Territory Manager',
    phone: '+91-9876543211',
    scheduledVisits: 74,
    visitedScheduled: 68,
    productiveScheduled: 61,
    totalJumpCalls: 25,
    productiveJumps: 18,
    totalProductive: 79,
    jointVisitsDone: 18,
    gpsVerified: 66,
    gpsProductive: 60,
    gpsBeatAdherence: 88,
    uniqueCustomers: 72,
    newCustomers: 15,
    avgTimePerCustomer: 41,
    avgMarketTime: 7.4,
    distanceTravelled: 320
  },
  {
    id: 'U003',
    name: 'Amit Patel',
    role: 'Sales Executive',
    phone: '+91-9876543212',
    scheduledVisits: 56,
    visitedScheduled: 51,
    productiveScheduled: 45,
    totalJumpCalls: 18,
    productiveJumps: 12,
    totalProductive: 57,
    jointVisitsDone: 12,
    gpsVerified: 50,
    gpsProductive: 46,
    gpsBeatAdherence: 83,
    uniqueCustomers: 54,
    newCustomers: 9,
    avgTimePerCustomer: 46,
    avgMarketTime: 6.8,
    distanceTravelled: 245
  },
  {
    id: 'U004',
    name: 'Sneha Reddy',
    role: 'Sales Executive',
    phone: '+91-9876543213',
    scheduledVisits: 62,
    visitedScheduled: 58,
    productiveScheduled: 52,
    totalJumpCalls: 20,
    productiveJumps: 15,
    totalProductive: 67,
    jointVisitsDone: 14,
    gpsVerified: 56,
    gpsProductive: 51,
    gpsBeatAdherence: 85,
    uniqueCustomers: 60,
    newCustomers: 11,
    avgTimePerCustomer: 44,
    avgMarketTime: 7.0,
    distanceTravelled: 275
  },
  {
    id: 'U005',
    name: 'Vikram Singh',
    role: 'Field Officer',
    phone: '+91-9876543214',
    scheduledVisits: 92,
    visitedScheduled: 86,
    productiveScheduled: 78,
    totalJumpCalls: 32,
    productiveJumps: 24,
    totalProductive: 102,
    jointVisitsDone: 22,
    gpsVerified: 84,
    gpsProductive: 76,
    gpsBeatAdherence: 90,
    uniqueCustomers: 95,
    newCustomers: 18,
    avgTimePerCustomer: 39,
    avgMarketTime: 7.6,
    distanceTravelled: 405
  },
  {
    id: 'U006',
    name: 'Anita Desai',
    role: 'Sales Executive',
    phone: '+91-9876543215',
    scheduledVisits: 48,
    visitedScheduled: 42,
    productiveScheduled: 38,
    totalJumpCalls: 16,
    productiveJumps: 10,
    totalProductive: 48,
    jointVisitsDone: 9,
    gpsVerified: 40,
    gpsProductive: 36,
    gpsBeatAdherence: 79,
    uniqueCustomers: 45,
    newCustomers: 7,
    avgTimePerCustomer: 51,
    avgMarketTime: 6.2,
    distanceTravelled: 215
  },
  {
    id: 'U007',
    name: 'Rahul Mehta',
    role: 'Territory Manager',
    phone: '+91-9876543216',
    scheduledVisits: 80,
    visitedScheduled: 75,
    productiveScheduled: 68,
    totalJumpCalls: 28,
    productiveJumps: 20,
    totalProductive: 88,
    jointVisitsDone: 19,
    gpsVerified: 72,
    gpsProductive: 66,
    gpsBeatAdherence: 89,
    uniqueCustomers: 82,
    newCustomers: 14,
    avgTimePerCustomer: 38,
    avgMarketTime: 7.7,
    distanceTravelled: 365
  },
  {
    id: 'U008',
    name: 'Kavita Joshi',
    role: 'Sales Executive',
    phone: '+91-9876543217',
    scheduledVisits: 58,
    visitedScheduled: 52,
    productiveScheduled: 47,
    totalJumpCalls: 19,
    productiveJumps: 13,
    totalProductive: 60,
    jointVisitsDone: 11,
    gpsVerified: 54,
    gpsProductive: 49,
    gpsBeatAdherence: 84,
    uniqueCustomers: 57,
    newCustomers: 10,
    avgTimePerCustomer: 42,
    avgMarketTime: 6.9,
    distanceTravelled: 268
  },
  {
    id: 'U009',
    name: 'Suresh Nair',
    role: 'Field Officer',
    phone: '+91-9876543218',
    scheduledVisits: 52,
    visitedScheduled: 47,
    productiveScheduled: 42,
    totalJumpCalls: 17,
    productiveJumps: 12,
    totalProductive: 54,
    jointVisitsDone: 10,
    gpsVerified: 48,
    gpsProductive: 44,
    gpsBeatAdherence: 87,
    uniqueCustomers: 51,
    newCustomers: 8,
    avgTimePerCustomer: 47,
    avgMarketTime: 6.6,
    distanceTravelled: 238
  },
  {
    id: 'U010',
    name: 'Deepa Iyer',
    role: 'Sales Executive',
    phone: '+91-9876543219',
    scheduledVisits: 70,
    visitedScheduled: 65,
    productiveScheduled: 58,
    totalJumpCalls: 24,
    productiveJumps: 17,
    totalProductive: 75,
    jointVisitsDone: 16,
    gpsVerified: 64,
    gpsProductive: 59,
    gpsBeatAdherence: 86,
    uniqueCustomers: 69,
    newCustomers: 13,
    avgTimePerCustomer: 40,
    avgMarketTime: 7.3,
    distanceTravelled: 315
  }
];

export function TeamProductivityPage({ isOpen, onClose }: TeamProductivityPageProps) {
  const [rootTeamData] = React.useState(() => buildTeamHierarchy());
  const [selectedUser, setSelectedUser] = React.useState<TeamMember>(() => rootTeamData[0]);
  const [isTeamSelectionDrawerOpen, setIsTeamSelectionDrawerOpen] = React.useState(false);
  const [isSticky, setIsSticky] = React.useState(false);
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [viewType, setViewType] = React.useState<'team' | 'individual'>('team');

  // Share Drawer State
  const [isShareDrawerOpen, setIsShareDrawerOpen] = React.useState(false);
  const teamTableRef = React.useRef<HTMLDivElement>(null);
  const individualTableRef = React.useRef<HTMLDivElement>(null);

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

  // Copy to clipboard function
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast.success(`${label} copied!`);
    }).catch(() => {
      toast.error('Failed to copy');
    });
  };

  // Filter data based on search query
  const filteredData = React.useMemo(() => {
    const dataSource = viewType === 'team' ? mockTeamData : mockProductivityData;
    if (!searchQuery.trim()) return dataSource;
    
    const query = searchQuery.toLowerCase();
    return dataSource.filter(user =>
      user.name.toLowerCase().includes(query) ||
      user.role.toLowerCase().includes(query) ||
      user.id.toLowerCase().includes(query)
    );
  }, [searchQuery, viewType]);

  // Handle custom date apply
  const handleApplyCustomDate = () => {
    setCustomDateRange(tempDateRange);
    setDateFilter('Custom');
    setIsCustomDateModalOpen(false);
    setIsDateDropdownOpen(false);
  };

  // Handle custom date cancel
  const handleCancelCustomDate = () => {
    setTempDateRange(customDateRange);
    setIsCustomDateModalOpen(false);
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
    
    // Reset to the root user
    const rootUser = rootTeamData[0];
    setSelectedUser(rootUser);
    
    toast.info(`Reset to ${rootUser.name}'s view`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="team-productivity-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/50 z-[102] touch-none"
              style={{ touchAction: 'none' }}
            />

            {/* Full Screen Page */}
            <motion.div
              key="team-productivity-content"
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
                    View Team Productivity & Adherence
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
                    onClick={() => setViewType('team')}
                    className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                      viewType === 'team' 
                        ? 'text-[#333] font-medium' 
                        : 'text-[#4f4f4f] font-normal'
                    }`}
                  >
                    Team Wise
                    {viewType === 'team' && (
                      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#333]" />
                    )}
                  </button>
                  <button
                    onClick={() => setViewType('individual')}
                    className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                      viewType === 'individual' 
                        ? 'text-[#333] font-medium' 
                        : 'text-[#4f4f4f] font-normal'
                    }`}
                  >
                    Individual Wise
                    {viewType === 'individual' && (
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
                      placeholder="Search by user name, role, or ID..."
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

                    {/* Share Button */}
                    <button 
                      onClick={() => setIsShareDrawerOpen(true)}
                      className="h-[32px] bg-white border border-[#e4e7eb] rounded-[10px] px-3 flex items-center gap-2 transition-colors hover:bg-gray-50 whitespace-nowrap shrink-0"
                    >
                      <Share2 className="w-3.5 h-3.5 text-[#4f4f4f]" />
                      <span className="text-[12px] font-medium text-[#4f4f4f]">Share</span>
                    </button>
                  </div>
                </div>

                {/* Data Display Section */}
                <div className="px-4 pt-4 pb-4">
                  {filteredData.length === 0 ? (
                    <div className="bg-white rounded-2xl p-8 text-center border border-[#f0f0f0] shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                      <p className="font-['Roboto',sans-serif] text-[#828282] text-[14px]">
                        No users found matching your search
                      </p>
                    </div>
                  ) : (
                    <div ref={viewType === 'team' ? teamTableRef : individualTableRef} className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
                      <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                        <table className="w-full">
                          <thead>
                            <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                              <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">User Name</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">Schedule Adherence</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">Scheduled Calls</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">Actual Calls</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">Productive Sched. Call</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">Total Jump Call</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">Productive Jump Call</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[180px]">GPS Verified Adherence</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">GPS Verified Calls</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">Total Productive Call</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">Joint Visits Done</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">Avg Time Per Customer</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[140px]">Avg Time Per Day</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[160px]">Total Distance Travelled</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">Designation</th>
                              <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">User ID</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredData.map((user, index) => {
                              const scheduleAdherence = user.scheduledVisits > 0 ? Math.round((user.visitedScheduled / user.scheduledVisits) * 100) : 0;
                              
                              return (
                                <tr key={user.id} className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}>
                                  <td className="sticky left-0 z-10 px-3 py-4 whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafbfc' }}>
                                    <div className="flex items-center gap-2">
                                      <span className="text-[14px] font-medium text-[#333]">{user.name}</span>
                                      <button
                                        onClick={() => toast.success('Calling user...')}
                                        className="p-1 hover:bg-gray-100 rounded transition-colors active:scale-95"
                                      >
                                        <Phone className="w-3.5 h-3.5 text-[#666] fill-[#666]" />
                                      </button>
                                    </div>
                                  </td>
                                  <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap">
                                    {scheduleAdherence}%
                                  </td>
                                  <td className="px-3 py-4 text-[14px] font-medium text-[#666] whitespace-nowrap bg-[#f7f8f9]">{user.scheduledVisits}</td>
                                  <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f7f8f9]">{user.visitedScheduled}</td>
                                  <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f7f8f9]">{user.productiveScheduled}</td>
                                  <td className="px-3 py-4 text-[14px] font-medium text-[#666] whitespace-nowrap bg-[#fef8f3]">{user.totalJumpCalls}</td>
                                  <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fef8f3]">{user.productiveJumps}</td>
                                  <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap">
                                    {user.gpsBeatAdherence}%
                                  </td>
                                  <td className="px-3 py-4 text-[14px] font-medium text-[#666] whitespace-nowrap bg-[#f5f9fc]">{user.gpsVerified}</td>
                                  <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#f0fdf4]">{user.totalProductive}</td>
                                  <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#faf5ff]">{user.jointVisitsDone}</td>
                                  <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#faf5ff]">{user.avgTimePerCustomer}m</td>
                                  <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#faf5ff]">{user.avgMarketTime.toFixed(1)}h</td>
                                  <td className="px-3 py-4 text-[14px] font-semibold text-[#333] whitespace-nowrap bg-[#fff7ed]">{user.distanceTravelled}km</td>
                                  <td className="px-3 py-4 text-[14px] text-[#666] whitespace-nowrap">{user.role}</td>
                                  <td className="px-3 py-4 whitespace-nowrap">
                                    <div className="flex items-center gap-1.5">
                                      <span className="text-[14px] text-[#666]">{user.id}</span>
                                      <button
                                        onClick={() => copyToClipboard(user.id, 'User ID')}
                                        className="p-0.5 hover:bg-gray-100 rounded transition-colors active:scale-95"
                                      >
                                        <Copy className="w-3 h-3 text-[#666]" />
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              </div>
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
          </>
        )}
      </AnimatePresence>

      {/* Custom Date Range Modal */}
      <ResponsiveModal open={isCustomDateModalOpen} onOpenChange={setIsCustomDateModalOpen}>
        <ResponsiveModalContent>
          <ResponsiveModalHeader>
            <ResponsiveModalTitle>Select Date Range</ResponsiveModalTitle>
            <ResponsiveModalDescription>
              Choose a custom date range for the report
            </ResponsiveModalDescription>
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
            <Button variant="outline" onClick={handleCancelCustomDate}>
              Cancel
            </Button>
            <Button onClick={handleApplyCustomDate}>
              Apply
            </Button>
          </ResponsiveModalFooter>
        </ResponsiveModalContent>
      </ResponsiveModal>

      {/* Share Performance Bottom Sheet */}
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
                  Share {viewType === 'team' ? 'Team' : 'Individual'} Productivity
                </h3>
                <p className="text-[13px] text-[#828282] mt-1">
                  Share the {viewType === 'team' ? 'team' : 'individual'} productivity adherence report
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

              {/* Table Preview */}
              {((viewType === 'team' && teamTableRef.current) || (viewType === 'individual' && individualTableRef.current)) && (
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
                      __html: viewType === 'team' 
                        ? teamTableRef.current?.outerHTML || '' 
                        : individualTableRef.current?.outerHTML || '' 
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
                  toast.success(`${viewType === 'team' ? 'Team' : 'Individual'} productivity shared with team!`);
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