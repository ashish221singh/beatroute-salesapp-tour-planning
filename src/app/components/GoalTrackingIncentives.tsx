import React, { useState, useRef, useEffect, createContext, useContext, useCallback } from 'react';
// Mobile touch effects implemented - Incentives added
// NOTE: Incentives tab uses ActivityUserCard in incentive mode (see line ~1485)
// PROFILE OVERLAY FEATURE: Smart scroll-aware "View Profile" animation
// - Shows on first visible user when reaching a new section
// - Re-appears after 3 seconds of idle (no scrolling)
// - Hides during active scrolling for clean UX
// - Works across all tabs (Performance, Activities, Incentives) and modes (Self, Team)
import { Menu, ChevronDown, Search, Calendar as CalendarIcon, X, Filter, ArrowLeft, Undo2, Info, ChevronsLeft, Check, Share2, Clock, FileText, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { format, differenceInDays, startOfMonth, endOfMonth, subMonths, subDays } from 'date-fns';
import { Calendar } from "./ui/calendar";
import { ActivityUserCard } from "./ActivityUserCard";
import { DailyActivitiesSummary } from "./DailyActivitiesSummary";
import { CustomerWiseActivities } from "./CustomerWiseActivities";
import { CustomerWisePerformance } from "./CustomerWisePerformance";
import { UserProfile } from "./UserProfile";
import { PerformanceTableView } from "./PerformanceTableView";
import { SchedulePage } from "./SchedulePage";
import { FeedPage } from "./FeedPage";
import { ResponsiveModal, ResponsiveModalContent, ResponsiveModalHeader, ResponsiveModalTitle, ResponsiveModalFooter, ResponsiveModalTrigger, ResponsiveModalClose, ResponsiveModalDescription } from "./ui/responsive-modal";
import { Checkbox } from "./ui/checkbox";
import { Button } from "./ui/button";
import svgPaths from "../../imports/svg-8ta4kwj6z7";
import userImage from "figma:asset/c7877bd19c9fe2c15eb7a3a98c7635acbd0b7aff.png";
import beatrouteIcon from "figma:asset/4df59cd46712c3020d263f245fcbeebc01c31f6a.png";
import { buildTeamHierarchy, getTeamMembersById, findMemberById, type TeamMember } from "./teamHierarchyData";
import FilterList24DpE3E3E3Fill0Wght300Grad0Opsz from "../../imports/FilterList24DpE3E3E3Fill0Wght300Grad0Opsz241";
import Vector from "../../imports/Vector";

import { StatCard, ProfileHintContext, AchievementProgress } from "./StatCard";
import Frame24 from "../../imports/Frame24";
import { ProfileDrawer } from "./ProfileDrawer";
import BottomBar from "../../imports/BottomBar";
import { ComingSoonPage } from "./ComingSoonPage";
import { ReportsPage } from "./ReportsPage";
import { ViewReportsFAB } from "./ViewReportsFAB";
import { OrderVsDispatchPage } from "./OrderVsDispatchPage";
import { StartDaySheet } from "./StartDaySheet";

// Data Generation Helpers
const FIRST_NAMES = ["Aarav", "Vivaan", "Aditya", "Vihaan", "Arjun", "Sai", "Reyansh", "Ayan", "Krishna", "Ishaan", "Shaurya", "Atharva", "Neerav", "Simran", "Pooja", "Neha", "Ananya", "Diya", "Riya", "Kavya", "Meera", "Rohan", "Vikram", "Rahul", "Suresh"];
const LAST_NAMES = ["Sharma", "Verma", "Gupta", "Malhotra", "Singh", "Patel", "Kumar", "Das", "Rao", "Jain", "Mehta", "Reddy", "Nair", "Iyer", "Mishra"];
// Hierarchical roles: SM → TSM → SR → P
const ROLES = ["(SM)", "(TSM)", "(SR)", "(P)"];

const INDIAN_PROFILE_PICS = [
    "https://images.unsplash.com/photo-1649433658557-54cf58577c68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200", // Man
    "https://images.unsplash.com/photo-1761627503582-53c6b973eead?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200", // Woman
    "https://images.unsplash.com/photo-1656221009909-4f202547cd94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200", // Man
    "https://images.unsplash.com/photo-1659355894117-0ae6f8f28d0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200", // Man
    "https://images.unsplash.com/photo-1741707041252-b5ee1ecfd155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200", // Woman
    "https://images.unsplash.com/photo-1604808349890-31d983a43dc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200", // Man
    "https://images.unsplash.com/photo-1636700312896-6ed5091ae696?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200", // Young Man
    "https://images.unsplash.com/photo-1672075270227-ddf5cb181a79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200", // Smiling Woman
    "https://images.unsplash.com/photo-1666431412686-6a8e8cbd3331?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200", // Field Officer
];

const generateRandomUser = (id: number | string) => {
    const name = `${FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)]} ${LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)]}`;
    const role = ROLES[Math.floor(Math.random() * ROLES.length)];
    const image = INDIAN_PROFILE_PICS[Math.floor(Math.random() * INDIAN_PROFILE_PICS.length)];
    
    // Monthly Targets (FMCG Scale)
    const target = 450 + Math.floor(Math.random() * 200); // 450-650 visits/month
    const achievement = Math.floor(target * (0.6 + Math.random() * 0.5)); // 60% to 110% achievement
    const percentage = Math.round((achievement / target) * 100) + '%';
    
    // Activity Stats (FMCG Specific)
    const rand = Math.random();
    let activeTime;
    
    if (rand < 0.1) {
        // 10% - Not Active Today (for single day selection)
        activeTime = "Not Active Today";
    } else if (rand < 0.25) {
        // 15% - X days ago (for single day selection showing past activity)
        const days = Math.floor(Math.random() * 5) + 2; // 2 to 6 days
        activeTime = `${days} days ago`;
    } else if (rand < 0.3) {
        // 5% - N/A (for multiple days selection reference)
        activeTime = "N/A";
    } else {
        // 70% - Active with time range
        const startTimeH = 9 + Math.floor(Math.random() * 2); // 9 or 10
        const startTimeM = Math.floor(Math.random() * 60).toString().padStart(2, '0');
        const endTimeH = 5 + Math.floor(Math.random() * 4); // 5, 6, 7, 8
        const endTimeM = Math.floor(Math.random() * 60).toString().padStart(2, '0');
        
        // Formatting: e.g., 10:30 to 06:15
        const formatTime = (hour: number, minute: string) => {
            // const period = hour >= 12 ? 'PM' : 'AM';
            const formattedHour = hour > 12 ? hour - 12 : hour;
            return `${formattedHour.toString().padStart(2, '0')}:${minute}`;
        };

        activeTime = `from ${formatTime(startTimeH, startTimeM)} to ${formatTime(endTimeH + 12, endTimeM)}`;
    }
    
    // Daily Activity defaults
    const totalActivities = 35 + Math.floor(Math.random() * 15); // 35-50 visits/day (high pace)
    const teamSize = 10 + Math.floor(Math.random() * 10);
    const presentCount = Math.floor(teamSize * (0.85 + Math.random() * 0.15)); // High attendance
    
    return {
        id: id,
        name: name,
        role: role,
        image: image,
        isSelf: false,
        self: { target, achievement, percentage }, // Monthly Base
        team: { target: target * teamSize, achievement: achievement * teamSize, percentage: percentage },
        activities: {
            activeTime,
            totalActivities,
            activeUsers: `${presentCount}/${teamSize}`
        }
    };
};

// Initial Data
const INITIAL_TEAM_DATA = [
  { 
    id: 1, name: 'Kaushal Sharma', role: '(ASM)', isSelf: true,
    image: INDIAN_PROFILE_PICS[0],
    self: { target: 600, achievement: 480, percentage: '80%' },
    team: { target: 12000, achievement: 9800, percentage: '81%' },
    activities: {
        activeTime: 'from 09:30 to 06:15',
        totalActivities: 42,
        activeUsers: '18/20'
    }
  },
  {
    id: 2, name: 'Vivaan Patel', role: '(SO)', isSelf: false,
    image: INDIAN_PROFILE_PICS[1],
    self: { target: 520, achievement: 410, percentage: '79%' },
    team: { target: 9360, achievement: 7380, percentage: '79%' },
    activities: {
        activeTime: 'from 10:10 to 01:00',
        totalActivities: 38,
        activeUsers: '15/18'
    }
  },
  {
    id: 3, name: 'Ananya Verma', role: '(SE)', isSelf: false,
    image: INDIAN_PROFILE_PICS[2],
    self: { target: 480, achievement: 340, percentage: '71%' },
    team: { target: 8640, achievement: 6120, percentage: '71%' },
    activities: {
        activeTime: 'Not Active Today',
        totalActivities: 0,
        activeUsers: '12/16'
    }
  },
  {
    id: 4, name: 'Rohan Singh', role: '(TSM)', isSelf: false,
    image: INDIAN_PROFILE_PICS[3],
    self: { target: 550, achievement: 495, percentage: '90%' },
    team: { target: 9900, achievement: 8910, percentage: '90%' },
    activities: {
        activeTime: '2 days ago',
        totalActivities: 0,
        activeUsers: '14/17'
    }
  },
  {
    id: 5, name: 'Diya Gupta', role: '(ASM)', isSelf: false,
    image: INDIAN_PROFILE_PICS[4],
    self: { target: 590, achievement: 520, percentage: '88%' },
    team: { target: 10620, achievement: 9360, percentage: '88%' },
    activities: {
        activeTime: 'from 09:15 to 05:45',
        totalActivities: 45,
        activeUsers: '16/19'
    }
  },
  ...Array.from({ length: 4 }, (_, i) => generateRandomUser(i + 6))
];

import { TeamSelectionDrawer } from "./TeamSelectionDrawer";

export function GoalTrackingIncentives() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Daily Activities');
  const [isSticky, setIsSticky] = useState(false);
  const [showFilters, setShowFilters] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isProfileDrawerOpen, setIsProfileDrawerOpen] = useState(false);
  const [isBackButtonScrolled, setIsBackButtonScrolled] = useState(false);
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);
  
  // Independent Filter States - Each section has its own filters
  const [performanceFilters, setPerformanceFilters] = useState<{
      viewMode: 'Team' | 'Self';
      dateLabel: string;
      dateRange: { from: Date | undefined; to: Date | undefined };
      tableView: boolean;
      kpiViewType: 'Person' | 'KPI';
  }>({
      viewMode: 'Team',
      dateLabel: 'This Month',
      dateRange: { from: startOfMonth(new Date()), to: endOfMonth(new Date()) },
      tableView: false,
      kpiViewType: 'Person'
  });

  const [activitiesFilters, setActivitiesFilters] = useState<{
      viewMode: 'Team' | 'Self';
      dateLabel: string;
      dateRange: { from: Date | undefined; to: Date | undefined };
  }>({
      viewMode: 'Self',
      dateLabel: 'Today',
      dateRange: { from: new Date(), to: new Date() }
  });

  const [incentivesFilters, setIncentivesFilters] = useState<{
      viewMode: 'Team' | 'Self';
      dateLabel: string;
      dateRange: { from: Date | undefined; to: Date | undefined };
  }>({
      viewMode: 'Self',  // Default to Self for Incentives
      dateLabel: 'This Month',
      dateRange: { from: startOfMonth(new Date()), to: endOfMonth(new Date()) }
  });

  // Derived current filters based on active tab
  const currentFilters = activeTab === 'Daily Activities' 
      ? activitiesFilters 
      : activeTab === 'Incentives' 
      ? incentivesFilters 
      : performanceFilters;

  const updateCurrentFilters = (updates: Partial<typeof performanceFilters>) => {
      if (activeTab === 'Daily Activities') {
          setActivitiesFilters(prev => ({ ...prev, ...updates }));
      } else if (activeTab === 'Incentives') {
          setIncentivesFilters(prev => ({ ...prev, ...updates }));
      } else {
          setPerformanceFilters(prev => ({ ...prev, ...updates }));
      }
  };

  const [isViewModeDropdownOpen, setIsViewModeDropdownOpen] = useState(false);
  const [isKpiViewDropdownOpen, setIsKpiViewDropdownOpen] = useState(false);
  const [isTeamSelectionDrawerOpen, setIsTeamSelectionDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Initialize hierarchical team data
  const [rootTeamData] = useState(() => buildTeamHierarchy());
  
  // Navigation & Data State - Start by showing the first SM's team
  const [currentTeamData, setCurrentTeamData] = useState<TeamMember[]>(() => rootTeamData[0]?.teamMembers || []);
  const [selectedUserId, setSelectedUserId] = useState<string>(() => rootTeamData[0]?.id || 'sm-1');
  const [navigationHistory, setNavigationHistory] = useState<{userId: string, data: TeamMember[], userName: string, userRole: string, kpiSectionId?: string}[]>([]);

  // KPI Filter State
  const ALL_KPIS = ['Productive Calls', 'Total Calls', 'Scheduled Calls', 'Sales Value', 'New Outlets', 'Lines Per Call'];
  const [selectedKPIs, setSelectedKPIs] = useState<string[]>([]); // Default empty means ALL selected
  const [tempSelectedKPIs, setTempSelectedKPIs] = useState<string[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // KPI Info Sheet State
  const [kpiInfoDrawerOpen, setKpiInfoDrawerOpen] = useState(false);
  const [selectedKPIInfo, setSelectedKPIInfo] = useState({ name: '', description: '' });
  
  // User Profile View State
  const [selectedProfileUser, setSelectedProfileUser] = useState<any | null>(null);

  // Customer Wise Performance View State
  const [showCustomerPerformance, setShowCustomerPerformance] = useState(false);
  const [selectedPerformanceUser, setSelectedPerformanceUser] = useState<any>(null);
  const [selectedPerformanceKpi, setSelectedPerformanceKpi] = useState<string>("Performance");
  const savedScrollPosition = useRef(0);

  // Inactive Users Drawer State
  const [isInactiveUsersDrawerOpen, setIsInactiveUsersDrawerOpen] = useState(false);
  const [currentActiveUsersData, setCurrentActiveUsersData] = useState<{ selectedUser: any; activeUsers: string } | null>(null);

  // Day Status State
  const [isDayInProgress, setIsDayInProgress] = useState(false);

  // KPI Breakdown Drawer State
  const [kpiBreakdownDrawerOpen, setKpiBreakdownDrawerOpen] = useState(false);
  const [selectedKPIBreakdownUser, setSelectedKPIBreakdownUser] = useState<TeamMember | null>(null);

  // Simple Profile Hint State
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  // Share Performance Drawer State
  const [isShareDrawerOpen, setIsShareDrawerOpen] = useState(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hintTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Coming Soon Pages State (for bottom nav)
  const [comingSoonPage, setComingSoonPage] = useState<string | null>(null);

  // Reports Page State
  const [isReportsPageOpen, setIsReportsPageOpen] = useState(false);

  // Schedule Page State
  const [isSchedulePageOpen, setIsSchedulePageOpen] = useState(false);
  
  // Feed Page State
  const [isFeedPageOpen, setIsFeedPageOpen] = useState(false);
  
  // Sales Performance Page State (for FAB direct access)
  const [isSalesPerformanceOpen, setIsSalesPerformanceOpen] = useState(false);

  // FAB scroll state
  const [isFABCollapsed, setIsFABCollapsed] = useState(false);
  const scrollTimeoutForFAB = useRef<NodeJS.Timeout | null>(null);

  const handleShowCustomerPerformance = (user: any, kpiName: string) => {
      savedScrollPosition.current = window.scrollY;
      setSelectedPerformanceUser(user);
      setSelectedPerformanceKpi(kpiName);
      setShowCustomerPerformance(true);
      window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleShowCustomerActivities = (user: any) => {
      navigate('/timeline', { state: { userName: user.name, userImage: user.image } });
  };

  const handleShowProfile = (user: any) => {
      savedScrollPosition.current = window.scrollY;
      setSelectedProfileUser(user);
      window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleKPIInfoClick = (name: string, description: string) => {
      setSelectedKPIInfo({ name, description });
      setKpiInfoDrawerOpen(true);
  };

  const shouldShowKPI = (kpi: string) => {
    if (selectedKPIs.length === 0) return true;
    return selectedKPIs.includes(kpi);
  };

  const toggleTempKPI = (kpi: string) => {
    setTempSelectedKPIs(prev =>
      prev.includes(kpi)
        ? prev.filter(item => item !== kpi)
        : [...prev, kpi]
    );
  };

  const applyKPIFilter = () => {
    setSelectedKPIs(tempSelectedKPIs);
    setIsDrawerOpen(false);
  };

  const resetKPIFilter = () => {
    setTempSelectedKPIs([]);
  };
  
  // Date Filter State
  const [isDateDropdownOpen, setIsDateDropdownOpen] = useState(false);
  const [isCustomDateModalOpen, setIsCustomDateModalOpen] = useState(false);
  const [tempDateRange, setTempDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: new Date(),
    to: new Date()
  });
  
  // Incentives custom month/year picker state
  const [tempMonth, setTempMonth] = useState(new Date().getMonth());
  const [tempYear, setTempYear] = useState(new Date().getFullYear());
  
  // Sync temp date range with current filters when modal opens (handled in effect or on click)
  useEffect(() => {
      if (isCustomDateModalOpen) {
          // Determine which filters to use based on mode
          const filters = activeTab === 'Daily Activities' 
              ? activitiesFilters 
              : activeTab === 'Incentives' 
              ? incentivesFilters 
              : performanceFilters;
          
          if (activeTab === 'Incentives') {
              // For incentives, initialize month/year from dateRange
              if (filters.dateRange.from) {
                  setTempMonth(filters.dateRange.from.getMonth());
                  setTempYear(filters.dateRange.from.getFullYear());
              }
          } else {
              setTempDateRange(filters.dateRange);
          }
      }
  }, [isCustomDateModalOpen, activeTab]);

  const sentinelRef = useRef<HTMLDivElement>(null);
  const viewModeDropdownRef = useRef<HTMLDivElement>(null);
  const kpiViewDropdownRef = useRef<HTMLDivElement>(null);
  const dateDropdownRef = useRef<HTMLDivElement>(null);
  const viewModeButtonRef = useRef<HTMLButtonElement>(null);
  const kpiViewButtonRef = useRef<HTMLButtonElement>(null);
  const dateButtonRef = useRef<HTMLButtonElement>(null);
  const filterContainerRef = useRef<HTMLDivElement>(null);
  
  // Bottom Bar Scroll Awareness State
  const [isBottomBarVisible, setIsBottomBarVisible] = useState(true);
  const lastScrollYForBottomBar = useRef(0);
  
  // Track dropdown positions
  const [viewModeDropdownPos, setViewModeDropdownPos] = useState({ top: 0, left: 0 });
  const [kpiViewDropdownPos, setKpiViewDropdownPos] = useState({ top: 0, left: 0 });
  const [dateDropdownPos, setDateDropdownPos] = useState<{ top: number; right?: number; left?: number }>({ top: 0, right: 0 });

  // Scroll to top when switching tabs
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);
  
  // FAB scroll detection - collapse on scroll, expand when idle
  useEffect(() => {
    if (activeTab !== 'Daily Activities') return;

    const handleScroll = () => {
      // Collapse FAB while scrolling
      setIsFABCollapsed(true);

      // Clear existing timeout
      if (scrollTimeoutForFAB.current) {
        clearTimeout(scrollTimeoutForFAB.current);
      }

      // Expand FAB after user stops scrolling for 1.5 seconds
      scrollTimeoutForFAB.current = setTimeout(() => {
        setIsFABCollapsed(false);
      }, 1500);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutForFAB.current) {
        clearTimeout(scrollTimeoutForFAB.current);
      }
    };
  }, [activeTab]);
  
  // Auto-scroll filter container when Person Wise View is enabled
  useEffect(() => {
    if (performanceFilters.kpiViewType === 'Person' && filterContainerRef.current && activeTab === 'Performance') {
      // Scroll the filter container to show Person Wise View filter
      const container = filterContainerRef.current;
      const scrollAmount = 120; // Scroll enough to reveal the Person Wise View filter
      
      setTimeout(() => {
        container.scrollTo({
          left: scrollAmount,
          behavior: 'smooth'
        });
      }, 100); // Small delay to ensure DOM is ready
    }
  }, [performanceFilters.kpiViewType, activeTab]);
  
  // Update dropdown positions when they open
  useEffect(() => {
    if (isViewModeDropdownOpen && viewModeButtonRef.current) {
      const rect = viewModeButtonRef.current.getBoundingClientRect();
      setViewModeDropdownPos({
        top: rect.bottom + 4,
        left: rect.left
      });
    }
  }, [isViewModeDropdownOpen]);
  
  useEffect(() => {
    if (isKpiViewDropdownOpen && kpiViewButtonRef.current) {
      const rect = kpiViewButtonRef.current.getBoundingClientRect();
      setKpiViewDropdownPos({
        top: rect.bottom + 4,
        left: rect.left
      });
    }
  }, [isKpiViewDropdownOpen]);
  
  useEffect(() => {
    if (isDateDropdownOpen && dateButtonRef.current) {
      const rect = dateButtonRef.current.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const dropdownEstimatedWidth = 150; // Estimated max width for content
      const margin = 8; // Margin from screen edge
      
      // Calculate if dropdown would go off-screen when right-aligned
      const spaceOnRight = viewportWidth - rect.right;
      
      if (spaceOnRight < dropdownEstimatedWidth) {
        // Not enough space on right, align to right edge of button but ensure it doesn't go off left edge
        const leftPosition = Math.max(margin, rect.right - dropdownEstimatedWidth);
        setDateDropdownPos({
          top: rect.bottom + 4,
          left: leftPosition,
          right: undefined
        });
      } else {
        // Enough space, align dropdown's right edge with button's right edge
        setDateDropdownPos({
          top: rect.bottom + 4,
          right: viewportWidth - rect.right,
          left: undefined
        });
      }
    }
  }, [isDateDropdownOpen]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (viewModeDropdownRef.current && !viewModeDropdownRef.current.contains(event.target as Node)) {
        setIsViewModeDropdownOpen(false);
      }
      if (kpiViewDropdownRef.current && !kpiViewDropdownRef.current.contains(event.target as Node)) {
        setIsKpiViewDropdownOpen(false);
      }
      if (dateDropdownRef.current && !dateDropdownRef.current.contains(event.target as Node)) {
        setIsDateDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  
  // Close dropdowns on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsViewModeDropdownOpen(false);
      setIsDateDropdownOpen(false);
      
      // Smart Bottom Bar: Detect scroll direction
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollYForBottomBar.current;
      const scrollingUp = currentScrollY < lastScrollYForBottomBar.current;
      
      // Header icon transition: Show burger menu when scrolled down
      setIsHeaderScrolled(currentScrollY > 50);
      
      // Hide when scrolling up (exploring content), show when scrolling down (going back)
      if (scrollingUp) {
        setIsBottomBarVisible(true);
      } else if (scrollingDown) {
        setIsBottomBarVisible(false);
      }
      
      // Update last scroll position
      lastScrollYForBottomBar.current = currentScrollY;
      
      // Clear existing timeout
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      
      // Set new timeout to show bottom bar after user stops scrolling
      scrollTimeoutRef.current = setTimeout(() => {
        setIsBottomBarVisible(true);
      }, 800); // Show after 0.8 seconds of no scrolling
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  // ... (Date handler functions remain same)
  const handleDateRangeSelect = (range: any) => {
      if (range?.from && range?.to) {
          const maxDays = selectedActivityUser ? 45 : 30;
          if (differenceInDays(range.to, range.from) > maxDays) {
              toast.error(`Date range cannot exceed ${maxDays} days`);
               setTempDateRange({ from: range.from, to: undefined });
              return;
          }
      }
      setTempDateRange(range);
  };

  const applyCustomDate = () => {
      if (activeTab === 'Incentives') {
          // For Incentives: apply month/year selection
          const selectedDate = new Date(tempYear, tempMonth, 1);
          const monthStart = startOfMonth(selectedDate);
          const monthEnd = endOfMonth(selectedDate);
          
          updateCurrentFilters({
              dateLabel: format(selectedDate, 'MMM yyyy'),
              dateRange: { from: monthStart, to: monthEnd }
          });
          setIsCustomDateModalOpen(false);
      } else if (activeTab === 'Daily Activities') {
          // For Activities: apply single date selection
          if (tempDateRange?.from) {
              updateCurrentFilters({
                  dateLabel: format(tempDateRange.from, 'dd MMM yyyy'),
                  dateRange: { from: tempDateRange.from, to: tempDateRange.from }
              });
              setIsCustomDateModalOpen(false);
          } else {
              toast.error("Please select a date");
          }
      } else {
          // For Performance: apply date range selection
          if (tempDateRange?.from && tempDateRange?.to) {
              updateCurrentFilters({
                  dateLabel: `${format(tempDateRange.from, 'dd MMM')} - ${format(tempDateRange.to, 'dd MMM')}`,
                  dateRange: tempDateRange
              });
              setIsCustomDateModalOpen(false);
          } else {
              toast.error("Please select a valid date range");
          }
      }
  };

  const handlePresetDate = (type: 'Today' | 'Yesterday' | 'Last 7 Days' | 'This Month' | 'Last Month') => {
      setIsDateDropdownOpen(false);
      
      const today = new Date();
      let newRange = { from: today, to: today };

      if (type === 'Today') {
          newRange = { from: today, to: today };
      } else if (type === 'Yesterday') {
          const yesterday = subDays(today, 1);
          newRange = { from: yesterday, to: yesterday };
      } else if (type === 'Last 7 Days') {
          newRange = { from: subDays(today, 7), to: today };
      } else if (type === 'This Month') {
           newRange = { from: startOfMonth(today), to: endOfMonth(today) };
      } else if (type === 'Last Month') {
           const lastMonth = subMonths(today, 1);
           newRange = { from: startOfMonth(lastMonth), to: endOfMonth(lastMonth) };
      }
      
      updateCurrentFilters({
          dateLabel: type,
          dateRange: newRange
      });
  };

  // Simple function to find and show hint on card closest to viewport middle
  const showHintOnFirstVisibleCard = useCallback(() => {
    // Find all cards with layoutId attribute
    const allCards = document.querySelectorAll('[data-hint-card]');
    const viewportMiddle = window.innerHeight / 2;
    
    let closestCard = null;
    let closestDistance = Infinity;
    
    // Find the card whose center is closest to viewport middle
    for (const card of Array.from(allCards)) {
      const rect = card.getBoundingClientRect();
      const cardMiddle = rect.top + rect.height / 2;
      
      // Only consider cards that are at least partially visible
      const isVisible = rect.bottom > 0 && rect.top < window.innerHeight;
      
      if (isVisible) {
        const distance = Math.abs(cardMiddle - viewportMiddle);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestCard = card;
        }
      }
    }
    
    // Show hint on the closest card to middle
    if (closestCard) {
      const cardId = closestCard.getAttribute('data-hint-card');
      if (cardId) {
        setActiveCardId(cardId);
        
        // Hide after 3 seconds
        if (hintTimeoutRef.current) clearTimeout(hintTimeoutRef.current);
        hintTimeoutRef.current = setTimeout(() => {
          setActiveCardId(null);
        }, 3000);
      }
    }
  }, []);
  
  // Scroll & Sticky Logic
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (Math.abs(currentScrollY - lastScrollY) > 10) {
        if (currentScrollY < lastScrollY || currentScrollY < 100) {
           setShowFilters(true);
        } else {
           setShowFilters(false);
        }
      }
      setLastScrollY(currentScrollY);

      // Back button scroll detection - hide text after scrolling down 50px
      setIsBackButtonScrolled(currentScrollY > 50);

      // Hide hint while scrolling (and clear any pending hint display)
      setActiveCardId(null);
      if (hintTimeoutRef.current) clearTimeout(hintTimeoutRef.current);

      // Clear existing scroll timeout
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);

      // Show hint after 3 seconds of no scrolling
      scrollTimeoutRef.current = setTimeout(() => {
        showHintOnFirstVisibleCard();
      }, 3000);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSticky(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 1, rootMargin: '-1px 0px 0px 0px' }
    );

    if (sentinelRef.current) {
      observer.observe(sentinelRef.current);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      if (hintTimeoutRef.current) clearTimeout(hintTimeoutRef.current);
    };
  }, [lastScrollY, showHintOnFirstVisibleCard]);

  // Show hint on initial page load and when tab changes
  useEffect(() => {
    const timer = setTimeout(() => {
      showHintOnFirstVisibleCard();
    }, 500); // Small delay to let cards render
    
    return () => clearTimeout(timer);
  }, [activeTab, currentFilters.viewMode, showHintOnFirstVisibleCard]); // Re-run when tab or view mode changes
  
  // Lock body scroll when share drawer is open
  useEffect(() => {
    if (isShareDrawerOpen) {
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
  }, [isShareDrawerOpen]);
  
  const tabs = ['Daily Activities', 'Performance', 'Incentives'];

  // Helper to get data based on filter
  const getDisplayData = (user: any) => {
    return currentFilters.viewMode === 'Team' ? user.team : user.self;
  };
  
  const getDateMultiplier = (label: string) => {
    switch(label) {
        case 'Today':
        case 'Yesterday':
            return 0.04; // ~1/25th of month
        case 'Last 7 Days':
            return 0.25; // ~1/4th of month
        case 'This Month':
        case 'Last Month':
        default:
            return 1.0;
    }
  };

  // Get the current "manager" we're viewing the team of
  // This could be found in rootTeamData recursively by the selectedUserId
  const getCurrentManager = (): TeamMember | null => {
    console.log('getCurrentManager: searching for selectedUserId:', selectedUserId);
    // Always try to find the user by selectedUserId first
    const foundUser = findMemberById(rootTeamData, selectedUserId);
    console.log('getCurrentManager: foundUser:', foundUser?.name || 'not found');
    if (foundUser) return foundUser;
    
    // Fallback: if not found, return first user or self
    const fallback = rootTeamData.find(u => u.isSelf) || rootTeamData[0] || null;
    console.log('getCurrentManager: using fallback:', fallback?.name || 'none');
    return fallback;
  };

  const selectedUser = getCurrentManager();

  // Create display data: selected user (as self) + their team members
  const displayTeamData = (() => {
    if (!selectedUser) return currentTeamData;
    
    // Create a "self" version of the selected user
    const selfUser: TeamMember = {
      ...selectedUser,
      isSelf: true
    };
    
    // Combine self + team members
    return [selfUser, ...currentTeamData];
  })();

  const filteredTeamData = displayTeamData
    .filter(user => user.name.toLowerCase().includes(searchQuery.toLowerCase()));
    
  // DRILL DOWN LOGIC - Hierarchical Navigation
  const handleUserSelect = (user: TeamMember, kpiSectionId?: string) => {
      // Don't drill down if we are already viewing this user as the main view (clicking on self card)
      if (user.id === selectedUserId || user.isSelf) {
          toast.info(`Already viewing ${user.name}'s team`);
          return;
      }

      // Check if user has team members to drill into
      const teamMembers = user.teamMembers || [];
      
      if (teamMembers.length === 0) {
          toast.info(`${user.name} has no team members`);
          return;
      }

      // 1. Save current state to history
      setNavigationHistory(prev => [...prev, { 
          userId: selectedUserId, 
          data: currentTeamData,
          userName: selectedUser?.name || 'Team',
          userRole: selectedUser?.role || 'Sales Manager',
          kpiSectionId 
      }]);

      // 2. Set the new team data to the selected user's team members
      setCurrentTeamData(teamMembers);
      setSelectedUserId(user.id);
      
      // 3. Feedback
      toast.success(`Viewing ${user.name}'s team`);

      // 4. Scroll Management - wait for animation to complete (300ms) before scrolling
      // For table-view, always scroll to top (kpiSectionId will be 'table-view')
      if (kpiSectionId && kpiSectionId !== 'table-view') {
          setTimeout(() => {
              const element = document.getElementById(kpiSectionId);
              if (element) {
                  // For incentives section, use smaller offset to show header below sticky tab section with breathing space
                  // For KPI sections, use larger offset to keep sticky header visible
                  const headerOffset = kpiSectionId === 'incentives' ? 100 : 180;
                  const elementPosition = element.getBoundingClientRect().top;
                  const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                  
                  window.scrollTo({
                      top: offsetPosition,
                      behavior: "smooth"
                  });
              }
          }, 350); // Increased to 350ms to wait for 300ms animation + small buffer
      } else {
          setTimeout(() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
          }, 350);
      }
  };

  const handleActivitySelect = (user: TeamMember) => {
      // Don't drill down if we are already viewing this user as the main view (clicking on self card)
      if (user.id === selectedUserId || user.isSelf) {
          toast.info(`Already viewing ${user.name}'s team`);
          return;
      }

      // Check if user has team members to drill into
      const teamMembers = user.teamMembers || [];
      
      if (teamMembers.length === 0) {
          toast.info(`${user.name} has no team members`);
          return;
      }

      // 1. Save current state to history
      setNavigationHistory(prev => [...prev, { 
          userId: selectedUserId, 
          data: currentTeamData,
          userName: selectedUser?.name || 'Team',
          userRole: selectedUser?.role || 'Sales Manager'
      }]);

      // 2. Set the new team data to the selected user's team members
      setCurrentTeamData(teamMembers);
      setSelectedUserId(user.id);
      
      // 3. Feedback
      toast.success(`Viewing ${user.name}'s team`);

      // 4. Scroll to top with slight delay to sync with animation
      setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 50);
  };

  const handleBack = () => {
      if (navigationHistory.length === 0) return;

      const previousState = navigationHistory[navigationHistory.length - 1];
      
      // Pop from history
      setNavigationHistory(prev => prev.slice(0, -1));
      
      // Restore state
      setCurrentTeamData(previousState.data);
      setSelectedUserId(previousState.userId);
      
      toast.info(`Navigated back to ${previousState.userName}`);

      // Restore scroll position to previous KPI section if available
      if (previousState.kpiSectionId) {
          setTimeout(() => {
              const element = document.getElementById(previousState.kpiSectionId!);
              if (element) {
                  const headerOffset = 180;
                  const elementPosition = element.getBoundingClientRect().top;
                  const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                  
                  window.scrollTo({
                      top: offsetPosition,
                      behavior: "smooth"
                  });
              }
          }, 100);
      }
  };

  const handleReset = () => {
      if (navigationHistory.length === 0 && selectedUserId === rootTeamData[0]?.id) return;

      // Reset to the first SM's team
      const firstSM = rootTeamData[0];
      setNavigationHistory([]);
      setCurrentTeamData(firstSM?.teamMembers || []);
      setSelectedUserId(firstSM?.id || 'sm-1');
      
      toast.info("Reset to main view");
      window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const Container = ({ children }: { children: React.ReactNode }) => (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start pt-0 sm:pt-10 pb-0 sm:pb-10 font-sans">
      <div className="w-full md:max-w-7xl md:rounded-[20px] bg-[#f9f9f9] min-h-screen sm:min-h-0 sm:h-auto shadow-2xl relative pb-24 sm:pb-10 overflow-hidden">
        {children}
      </div>
    </div>
  );



  if (selectedProfileUser) {
    return (
        <Container>
            <AnimatePresence mode="wait">
                <UserProfile 
                    user={{
                        name: selectedProfileUser.name,
                        role: selectedProfileUser.role,
                        image: selectedProfileUser.image
                    }}
                    onBack={() => {
                        setSelectedProfileUser(null);
                        setTimeout(() => {
                            window.scrollTo({ top: savedScrollPosition.current, behavior: 'instant' });
                        }, 0);
                    }}
                />
            </AnimatePresence>
        </Container>
    );
  }

  const isSingleDaySelected = activitiesFilters.dateRange.from && activitiesFilters.dateRange.to &&
    activitiesFilters.dateRange.from.toDateString() === activitiesFilters.dateRange.to.toDateString();

  const getActivitiesMultiplier = (label: string) => {
    switch(label) {
        case 'Today':
        case 'Yesterday':
            return 1;
        case 'Last 7 Days':
            return 6.5; // Avg working days
        case 'This Month':
        case 'Last Month':
            return 24; // Avg working days
        default:
            // Custom range handling
            if (currentFilters.dateRange.from && currentFilters.dateRange.to) {
                 const days = differenceInDays(currentFilters.dateRange.to, currentFilters.dateRange.from) + 1;
                 return Math.max(1, days); 
            }
            return 1;
    }
  };

  return (
    <ProfileHintContext.Provider value={{ activeCardId }}>
    <div className="min-h-screen bg-gray-100 flex justify-center items-start pt-0 sm:pt-10 pb-0 sm:pb-10 font-sans">
      <div className="w-full md:max-w-7xl md:rounded-[20px] bg-[#f9f9f9] min-h-screen sm:min-h-0 sm:h-auto shadow-2xl relative pb-[72px] sm:pb-10">
      
      {/* Hide scrollbar for filters */}
      <style>{`
        .flex.overflow-x-auto::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      
      {/* Top Header */}
      <header className="sticky top-0 h-[54px] bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center px-4 relative z-50">
        <motion.div 
          className="w-8 h-8 cursor-pointer"
          onClick={() => setIsProfileDrawerOpen(true)}
          whileTap={{ scale: 0.95 }}
        >
          <AnimatePresence mode="wait">
            {isHeaderScrolled ? (
              <motion.div
                key="menu"
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="w-8 h-8 flex items-center justify-center"
              >
                <Menu className="w-6 h-6 text-[#4f4f4f]" />
              </motion.div>
            ) : (
              <motion.div
                key="profile"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="w-8 h-8"
              >
                <Frame24 />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
        <h1 className="font-medium text-[#4f4f4f] text-[18px] ml-4 font-[Roboto]">Goal Tracking</h1>
      </header>

      {/* Day In Progress - Below Header */}
      <StartDaySheet onStartDay={() => {}} isNavigationVisible={isBottomBarVisible} onDayStatusChange={(status) => setIsDayInProgress(status)} />

      {/* Team Info Header */}
      <div className="relative z-20">
         <div className="absolute top-0 left-0 right-0 h-[120px] bg-gradient-to-b from-[rgba(245,130,32,0.1)] to-[rgba(187,187,187,0.1)] -z-10" />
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
                        rootUser={rootTeamData[0]} // Kaushal Sharma is always the root
                        currentUser={selectedUser || rootTeamData[0]} // Currently selected user
                        onSelectTeam={(member) => {
                            console.log('Selected member from drawer:', member.id, member.name);
                            
                            // Clear navigation history since we're selecting fresh from drawer
                            setNavigationHistory([]);
                            
                            // Update selection to the chosen member
                            setSelectedUserId(member.id);
                            console.log('Set selectedUserId to:', member.id);
                            
                            // Update the team data to show the selected member's team
                            if (member.teamMembers && member.teamMembers.length > 0) {
                                setCurrentTeamData(member.teamMembers);
                            } else {
                                // If member has no team, show empty array
                                setCurrentTeamData([]);
                            }
                            
                            // Update filter mode to 'Team' to show combined view
                            updateCurrentFilters({ viewMode: 'Team' });
                            
                            // Reset to Performance tab to show the main view
                            setActiveTab('Performance');
                            
                            // Clear any active profile/activity views
                            setSelectedActivityUser(null);
                            setSelectedProfileUser(null);
                            setShowCustomerPerformance(false);
                            
                            // Clear active card hint
                            setActiveCardId(null);
                            
                            // Scroll to top smoothly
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
      
      {/* Sentinel for sticky detection */}
      <div ref={sentinelRef} className="h-[1px] w-full" />
      
      {/* Tabs - Sticky */}
      <div className={`sticky top-[54px] z-40 -mt-3 pt-4 flex overflow-x-auto no-scrollbar gap-6 border-b relative px-4 ${
        isSticky 
          ? 'bg-[#fff0e6]/95 backdrop-blur-md shadow-sm border-[#ffdbcc]' 
          : 'bg-transparent backdrop-blur-sm border-gray-200 transition-all duration-500 ease-in-out'
      }`}>
          {tabs.map((tab) => (
              <button 
                 key={tab}
                 onClick={() => setActiveTab(tab)}
                 className={`pb-3 text-[14px] whitespace-nowrap transition-all active:scale-95 touch-manipulation relative ${
                     activeTab === tab 
                     ? 'text-[#333] font-medium' 
                     : 'text-[#4f4f4f] font-normal'
                 }`}
              >
                  {tab === 'Daily Activities' ? 'Daily Rigor' : tab}
                  {activeTab === tab && (
                      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#333]" />
                  )}
              </button>
          ))}
      </div>

         {/* Search & Filter Section (Quick Access) */}
         {['Performance', 'Daily Activities', 'Incentives'].includes(activeTab) && (
         <div className="relative z-[35] pt-2 pb-0">
             <div className="bg-[#f9f9f9] pb-3 px-4 pt-1">
                 {/* Search Input */}
                 <div className="relative mb-4">
                     <div className="bg-white border border-[#e4e7eb] rounded-[10px] h-[50px] flex items-center px-4">
                         <Search className="w-4 h-4 text-[#bdbdbd] mr-2" />
                         <input 
                            type="text" 
                            placeholder="Search team member..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-transparent outline-none text-[14px] text-[#4f4f4f] placeholder:text-[#bdbdbd]"
                         />
                     </div>
                 </div>

                 {/* Filters */}
                 <div ref={filterContainerRef} className="flex flex-wrap gap-3 pb-2">
                     {activeTab !== 'Daily Activities' && (
                     <div className="relative" ref={viewModeDropdownRef}>
                         <button 
                             ref={viewModeButtonRef}
                             onClick={() => setIsViewModeDropdownOpen(!isViewModeDropdownOpen)}
                             className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-colors hover:bg-[rgba(0,149,218,0.2)] whitespace-nowrap"
                         >
                             <span className="text-[#4f4f4f] text-[12px] font-medium whitespace-nowrap font-normal font-bold">
                                 {currentFilters.viewMode === 'Team' ? 'Team (Combined)' : 'Self (Individual)'}
                             </span>
                             <ChevronDown className="w-3 h-3 text-[#0095DA] shrink-0" />
                         </button>
                         
                         {isViewModeDropdownOpen && (
                             <div 
                                 className="fixed min-w-[220px] bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-[9999]"
                                 style={{ top: `${viewModeDropdownPos.top}px`, left: `${viewModeDropdownPos.left}px` }}
                             >
                                 <div className="px-3 pb-2 mb-2 border-b border-gray-100">
                                     <p className="text-[10px] text-gray-400 font-medium">SELECT VIEW MODE</p>
                                 </div>
                                 <button 
                                     onClick={() => { updateCurrentFilters({ viewMode: 'Team' }); setIsViewModeDropdownOpen(false); }}
                                     className={`w-full text-left px-3 py-2 text-[12px] hover:bg-gray-50 flex flex-col ${currentFilters.viewMode === 'Team' ? 'bg-blue-50' : ''}`}
                                 >
                                     <span className={`font-medium ${currentFilters.viewMode === 'Team' ? 'text-[#0095da]' : 'text-[#4f4f4f]'}`}>Team (Combined)</span>
                                     <span className="text-[12px] text-gray-400">Total of Self + Team Performance</span>
                                 </button>
                                 <button 
                                     onClick={() => { updateCurrentFilters({ viewMode: 'Self' }); setIsViewModeDropdownOpen(false); }}
                                     className={`w-full text-left px-3 py-2 text-[12px] hover:bg-gray-50 flex flex-col ${currentFilters.viewMode === 'Self' ? 'bg-blue-50' : ''}`}
                                 >
                                     <span className={`font-medium ${currentFilters.viewMode === 'Self' ? 'text-[#0095da]' : 'text-[#4f4f4f]'}`}>Self (Individual)</span>
                                     <span className="text-[12px] text-gray-400">Individual Contributions Only</span>
                                 </button>
                             </div>
                         )}
                     </div>
                     )}
                     
                     <div className="relative" ref={dateDropdownRef}>
                         <button 
                             ref={dateButtonRef}
                             onClick={() => setIsDateDropdownOpen(!isDateDropdownOpen)}
                             className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-colors hover:bg-[rgba(0,149,218,0.2)] whitespace-nowrap"
                         >
                             <span className="text-[#4f4f4f] text-[12px] font-bold font-normal">{currentFilters.dateLabel}</span>
                             <ChevronDown className="w-3 h-3 text-[#0095da]" />
                         </button>

                         {isDateDropdownOpen && (
                             <div 
                                 className="fixed min-w-0 w-auto bg-white rounded-lg shadow-lg border border-gray-100 py-0.5 z-[9999]"
                                 style={{ 
                                     top: `${dateDropdownPos.top}px`, 
                                     ...(activeTab === 'Daily Activities'
                                         ? {
                                             left: dateDropdownPos.left !== undefined ? `${dateDropdownPos.left}px` : 'auto',
                                             right: dateDropdownPos.right !== undefined ? `${dateDropdownPos.right}px` : 'auto',
                                             transform: 'none'
                                           }
                                         : {
                                             left: '50%',
                                             transform: 'translateX(-50%)'
                                           }
                                     )
                                 }}
                             >
                                 {activeTab === 'Incentives' ? (
                                      <>
                                         <button 
                                             onClick={() => handlePresetDate('This Month')}
                                             className={`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap ${currentFilters.dateLabel === 'This Month' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                                         >
                                             This Month
                                         </button>
                                         <button 
                                             onClick={() => handlePresetDate('Last Month')}
                                             className={`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap ${currentFilters.dateLabel === 'Last Month' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                                         >
                                             Last Month
                                         </button>
                                          <button 
                                             onClick={() => { setIsDateDropdownOpen(false); setIsCustomDateModalOpen(true); }}
                                             className={`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap ${!['This Month', 'Last Month'].includes(currentFilters.dateLabel) ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                                         >
                                             Custom
                                         </button>
                                      </>
                                  ) : activeTab === 'Daily Activities' ? (
                                      <>
                                         <button 
                                             onClick={() => handlePresetDate('Today')}
                                             className={`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap ${currentFilters.dateLabel === 'Today' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                                         >
                                             Today
                                         </button>
                                          <button 
                                              onClick={() => handlePresetDate('Yesterday')}
                                              className={`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap ${currentFilters.dateLabel === 'Yesterday' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                                          >
                                              Yesterday
                                          </button>
                                          <button 
                                             onClick={() => { setIsDateDropdownOpen(false); setIsCustomDateModalOpen(true); }}
                                             className={`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap ${!['Today', 'Yesterday'].includes(currentFilters.dateLabel) ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                                         >
                                             Custom
                                         </button>
                                      </>
                                  ) : (
                                      <>
                                         <button 
                                             onClick={() => handlePresetDate('Today')}
                                             className={`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap ${currentFilters.dateLabel === 'Today' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                                         >
                                             Today
                                         </button>
                                          <button 
                                              onClick={() => handlePresetDate('Yesterday')}
                                              className={`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap ${currentFilters.dateLabel === 'Yesterday' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                                          >
                                              Yesterday
                                          </button>
                                          <button 
                                              onClick={() => handlePresetDate('Last 7 Days')}
                                              className={`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap ${currentFilters.dateLabel === 'Last 7 Days' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                                          >
                                              Last 7 Days
                                          </button>
                                          <button 
                                              onClick={() => handlePresetDate('This Month')}
                                              className={`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap ${currentFilters.dateLabel === 'This Month' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                                          >
                                              This Month
                                          </button>
                                          <button 
                                              onClick={() => handlePresetDate('Last Month')}
                                              className={`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap ${currentFilters.dateLabel === 'Last Month' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                                          >
                                              Last Month
                                          </button>
                                          <button 
                                             onClick={() => { setIsDateDropdownOpen(false); setIsCustomDateModalOpen(true); }}
                                             className={`w-full text-left px-2.5 py-1 text-[12px] hover:bg-gray-50 whitespace-nowrap ${!['Today', 'Yesterday', 'Last 7 Days', 'This Month', 'Last Month'].includes(currentFilters.dateLabel) ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                                         >
                                             Custom
                                         </button>
                                      </>
                                  )}
                             </div>
                         )}
                     </div>

                     {/* KPI View Type Dropdown - Person Wise / KPI Wise */}
                     <div className={`relative ${activeTab !== 'Performance' ? 'hidden' : ''}`} ref={kpiViewDropdownRef}>
                         <button 
                             ref={kpiViewButtonRef}
                             onClick={() => setIsKpiViewDropdownOpen(!isKpiViewDropdownOpen)}
                             className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-colors hover:bg-[rgba(0,149,218,0.2)] whitespace-nowrap"
                         >
                             <span className="text-[#4f4f4f] text-[12px] font-medium whitespace-nowrap font-normal font-bold">
                                 {performanceFilters.kpiViewType === 'Person' ? 'Person Wise View' : 'KPI Wise View'}
                             </span>
                             <ChevronDown className="w-3 h-3 text-[#0095DA] shrink-0" />
                         </button>
                         
                         {isKpiViewDropdownOpen && (
                             <div 
                                 className="fixed min-w-[220px] bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-[9999]"
                                 style={{ top: `${kpiViewDropdownPos.top}px`, left: `${kpiViewDropdownPos.left}px` }}
                             >
                                 <div className="px-3 pb-2 mb-2 border-b border-gray-100">
                                     <p className="text-[10px] text-gray-400 uppercase tracking-wide">View Type</p>
                                 </div>
                                 <button 
                                     onClick={() => { updateCurrentFilters({ kpiViewType: 'Person' }); setIsKpiViewDropdownOpen(false); }}
                                     className={`w-full text-left px-3 py-2 text-[12px] hover:bg-gray-50 flex flex-col ${performanceFilters.kpiViewType === 'Person' ? 'bg-blue-50' : ''}`}
                                 >
                                     <span className={`font-medium ${performanceFilters.kpiViewType === 'Person' ? 'text-[#0095da]' : 'text-[#4f4f4f]'}`}>Person Wise View</span>
                                     <span className="text-[12px] text-gray-400">Team performance across all KPIs</span>
                                 </button>
                                 <button 
                                     onClick={() => { updateCurrentFilters({ kpiViewType: 'KPI' }); setIsKpiViewDropdownOpen(false); }}
                                     className={`w-full text-left px-3 py-2 text-[12px] hover:bg-gray-50 flex flex-col ${performanceFilters.kpiViewType === 'KPI' ? 'bg-blue-50' : ''}`}
                                 >
                                     <span className={`font-medium ${performanceFilters.kpiViewType === 'KPI' ? 'text-[#0095da]' : 'text-[#4f4f4f]'}`}>KPI Wise View</span>
                                     <span className="text-[12px] text-gray-400">KPI performance across all team</span>
                                 </button>
                             </div>
                         )}
                     </div>

                     <div className={`relative ${activeTab !== 'Performance' ? 'hidden' : ''}`}>
                         <ResponsiveModal open={isDrawerOpen} onOpenChange={(open) => {
                             setIsDrawerOpen(open);
                             if (open) {
                                 setTempSelectedKPIs(selectedKPIs);
                             }
                         }}>
                         <ResponsiveModalTrigger asChild>
                                 <button className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-colors whitespace-nowrap ${
                                     selectedKPIs.length > 0 
                                     ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095da]' 
                                     : 'bg-white border border-[#e4e7eb] hover:bg-gray-50'
                                 }`}>
                                     <div className="w-4 h-4">
                                         <FilterList24DpE3E3E3Fill0Wght300Grad0Opsz />
                                     </div>
                                     <span className={`text-[12px] font-bold font-normal ${selectedKPIs.length > 0 ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}>KPIs</span>
                                     {selectedKPIs.length > 0 && (
                                         <span className="bg-[#0095da] text-white text-[10px] px-1.5 py-0.5 rounded-full">
                                             {selectedKPIs.length}
                                         </span>
                                     )}
                                 </button>
                             </ResponsiveModalTrigger>
                             <ResponsiveModalContent>
                                 <div className="mx-auto w-full max-w-lg">
                                     <ResponsiveModalHeader>
                                         <ResponsiveModalTitle>Filter KPIs</ResponsiveModalTitle>
                                         <ResponsiveModalDescription>Select specific KPIs to filter the view.</ResponsiveModalDescription>
                                     </ResponsiveModalHeader>
                                     <div className="p-4 flex flex-col space-y-3">
                                        {ALL_KPIS.map((kpi) => {
                                            const isSelected = tempSelectedKPIs.includes(kpi);
                                            return (
                                                <div
                                                    key={kpi}
                                                    onClick={() => toggleTempKPI(kpi)}
                                                    className={`
                                                        flex items-center justify-between px-4 py-4 rounded-xl border cursor-pointer transition-all duration-200
                                                        ${isSelected 
                                                            ? 'border-[#0095da] bg-[#0095da]/5' 
                                                            : 'border-gray-100 bg-white hover:bg-gray-50'
                                                        }
                                                    `}
                                                >
                                                    <span className={`text-sm font-medium ${isSelected ? 'text-[#0095da]' : 'text-[#4f4f4f]'}`}>
                                                        {kpi}
                                                    </span>
                                                    <div className={`
                                                        w-5 h-5 rounded border flex items-center justify-center transition-colors
                                                        ${isSelected 
                                                            ? 'bg-[#0095da] border-[#0095da]' 
                                                            : 'border-gray-300 bg-white'
                                                        }
                                                    `}>
                                                        {isSelected && <Filter className="w-3 h-3 text-white hidden" />} 
                                                        {/* Checkmark */}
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
                                     <ResponsiveModalFooter className="flex-col gap-3 pt-2 pb-6 px-4">
                                         <Button 
                                            onClick={applyKPIFilter}
                                            className="w-full h-[50px] bg-[#0095da] hover:bg-[#0086c4] text-[16px] font-medium rounded-xl"
                                         >
                                            Apply Filter
                                         </Button>
                                         <Button 
                                            onClick={resetKPIFilter}
                                            variant="ghost" 
                                            className="w-full text-[#828282] hover:text-[#4f4f4f]"
                                         >
                                            Reset
                                         </Button>
                                     </ResponsiveModalFooter>
                                 </div>
                             </ResponsiveModalContent>
                         </ResponsiveModal>
                     </div>

                     {/* Share Button - Only for Performance Tab */}
                     <div className={`relative ${activeTab !== 'Performance' ? 'hidden' : ''}`}>
                         <button 
                             onClick={() => setIsShareDrawerOpen(true)}
                             className="h-[32px] bg-white border border-[#e4e7eb] rounded-[10px] px-3 flex items-center gap-2 transition-colors hover:bg-gray-50 whitespace-nowrap"
                         >
                             <div className="w-4 h-4 flex items-center justify-center">
                                 <Share2 className="w-4 h-4 text-[#4f4f4f]" />
                             </div>
                             <span className="text-[12px] font-medium text-[#4f4f4f]">Share</span>
                         </button>
                     </div>
                 </div>
             </div>
         </div>
         )}

      <div className="flex-1 px-5 pb-5 pt-1 md:max-w-none max-w-2xl mx-auto w-full min-h-[500px]">

         {/* Performance Tab Content */}
         {activeTab === 'Performance' && (
           <AnimatePresence mode="wait">
             {/* Conditional: Show Table View (Person Wise) OR Standard KPI Sections (KPI Wise) */}
             {performanceFilters.kpiViewType === 'Person' ? (
               <PerformanceTableView
                 filteredTeamData={filteredTeamData}
                 selectedUserId={selectedUserId}
                 getDisplayData={getDisplayData}
                 getDateMultiplier={getDateMultiplier}
                 currentFilters={currentFilters}
                 handleUserSelect={handleUserSelect}
                 handleShowProfile={handleShowProfile}
                 selectedKPIs={selectedKPIs}
                 handleKPIInfoClick={handleKPIInfoClick}
               />
             ) : (
               <motion.div
                   key={`performance-${selectedUserId}`}
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -20 }}
                   transition={{ duration: 0.3, ease: "easeInOut" }}
               >
             {/* 1. Productive Calls KPI Section */}
             {shouldShowKPI('Productive Calls') && (
             <div id="kpi-productive-calls" className="mb-8">
                 <div className="sticky top-[103px] z-30 bg-[#f9f9f9]/95 backdrop-blur-sm h-[50px] mb-2 transition-all duration-300 flex items-center gap-2">
                     <h2 className="text-[#4f4f4f] text-[18px] font-semibold">Productive Calls</h2>
                     <button onClick={() => handleKPIInfoClick('Productive Calls', 'Unique Outlets Billed')} className="text-[#bdbdbd] hover:text-[#0095da]">
                         <Info className="w-4 h-4" />
                     </button>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                     {filteredTeamData.map((user, index) => {
                          const baseData = getDisplayData(user);
                          const multiplier = getDateMultiplier(currentFilters.dateLabel);
                          
                          // Productive Calls: Base ~600
                          const target = Math.max(1, Math.floor(baseData.target * multiplier));
                          const achievement = Math.max(0, Math.floor(baseData.achievement * multiplier));
                          const percent = Math.round((achievement / target) * 100) || 0;

                         return (
                             <StatCard 
                                key={`prod-${user.id}`}
                                layoutId={`prod-${user.id}`}
                                name={user.name}
                                role={user.role}
                                target={target}
                                achievement={achievement}
                                percentage={`${percent}%`}
                                isSelf={user.id === selectedUserId}
                                onClick={() => handleUserSelect(user, 'kpi-productive-calls')}
                                rank={user.leaderboardRank ? Math.min(user.leaderboardRank, 99) : undefined}
                                image={user.image}
                                onShowCustomerPerformance={() => handleShowCustomerPerformance(user, 'Productive Calls')}
                                onShowProfile={() => handleShowProfile(user)}
                                hideCta={true}
                             />
                         );
                     })}
                 </div>
             </div>
             )}

             {/* 2. Total Calls KPI Section */}
             {shouldShowKPI('Total Calls') && (
             <div id="kpi-total-calls" className="mb-8">
                 <div className="sticky top-[103px] z-30 bg-[#f9f9f9]/95 backdrop-blur-sm h-[50px] mb-2 transition-all duration-300 flex items-center gap-2">
                     <h2 className="text-[#4f4f4f] text-[18px] font-semibold">Total Calls</h2>
                     <button onClick={() => handleKPIInfoClick('Total Calls', 'Total Outlets Visited')} className="text-[#bdbdbd] hover:text-[#0095da]">
                         <Info className="w-4 h-4" />
                     </button>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                     {filteredTeamData.map((user, index) => {
                          const baseData = getDisplayData(user);
                          const multiplier = getDateMultiplier(currentFilters.dateLabel);
                          
                          // Total Calls is slightly higher than productive calls
                          const target = Math.max(1, Math.floor(baseData.target * multiplier * 1.2));
                          const achievement = Math.max(0, Math.floor(baseData.achievement * multiplier * 1.15));
                          const percent = Math.round((achievement / target) * 100) || 0;

                         return (
                             <StatCard 
                                key={`total-${user.id}`}
                                layoutId={`total-${user.id}`}
                                name={user.name}
                                role={user.role}
                                target="N/A"
                                achievement={achievement}
                                percentage={`${percent}%`}
                                isSelf={user.id === selectedUserId}
                                onClick={() => handleUserSelect(user, 'kpi-total-calls')}
                                rank={user.leaderboardRank ? Math.min(user.leaderboardRank, 99) : undefined}
                                image={user.image}
                                onShowCustomerPerformance={() => handleShowCustomerPerformance(user, 'Total Calls')}
                                onShowProfile={() => handleShowProfile(user)}
                                hideCta={true}
                             />
                         );
                     })}
                 </div>
             </div>
             )}

             {/* 3. Scheduled Calls KPI Section */}
             {shouldShowKPI('Scheduled Calls') && (
             <div id="kpi-scheduled-calls" className="mb-8">
                 <div className="sticky top-[103px] z-30 bg-[#f9f9f9]/95 backdrop-blur-sm h-[50px] mb-2 transition-all duration-300 flex items-center gap-2">
                     <h2 className="text-[#4f4f4f] text-[18px] font-semibold">Scheduled Calls</h2>
                     <button onClick={() => handleKPIInfoClick('Scheduled Calls', 'Planned Visits')} className="text-[#bdbdbd] hover:text-[#0095da]">
                         <Info className="w-4 h-4" />
                     </button>
                 </div>
                 
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                     {filteredTeamData.map((user, index) => {
                          const baseData = getDisplayData(user);
                          const multiplier = getDateMultiplier(currentFilters.dateLabel);
                          
                          const target = Math.max(1, Math.floor(baseData.target * multiplier * 0.9));
                          const achievement = Math.max(0, Math.floor(baseData.achievement * multiplier * 0.95));
                          const percent = Math.round((achievement / target) * 100) || 0;
                          
                         return (
                             <StatCard 
                                key={`sched-${user.id}`}
                                layoutId={`sched-${user.id}`}
                                name={user.name}
                                role={user.role}
                                target={target}
                                achievement={achievement}
                                percentage={`${percent}%`}
                                isSelf={user.id === selectedUserId}
                                onClick={() => handleUserSelect(user, 'kpi-scheduled-calls')}
                                rank={user.leaderboardRank ? Math.min(user.leaderboardRank, 99) : undefined}
                                image={user.image}
                                onShowCustomerPerformance={() => handleShowCustomerPerformance(user, 'Scheduled Calls')}
                                onShowProfile={() => handleShowProfile(user)}
                                hideCta={true}
                             />
                         );
                     })}
                 </div>
             </div>
             )}

             {/* 4. Sales Value KPI Section */}
             {shouldShowKPI('Sales Value') && (
             <div id="kpi-sales-value" className="mb-8">
                 <div className="sticky top-[103px] z-30 bg-[#f9f9f9]/95 backdrop-blur-sm h-[50px] mb-2 transition-all duration-300 flex items-center gap-2">
                     <h2 className="text-[#4f4f4f] text-[18px] font-semibold">Sales Value</h2>
                     <button onClick={() => handleKPIInfoClick('Sales Value', 'Total Revenue Generated')} className="text-[#bdbdbd] hover:text-[#0095da]">
                         <Info className="w-4 h-4" />
                     </button>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                     {filteredTeamData.map((user, index) => {
                          const baseData = getDisplayData(user);
                          const multiplier = getDateMultiplier(currentFilters.dateLabel);
                          
                          // Sales value is roughly 250x the call count (₹250 per call average)
                          const target = Math.max(1, Math.floor(baseData.target * multiplier * 250));
                          const achievement = Math.max(0, Math.floor(baseData.achievement * multiplier * 240));
                          const percent = Math.round((achievement / target) * 100) || 0;

                         return (
                             <StatCard 
                                key={`sales-${user.id}`}
                                layoutId={`sales-${user.id}`}
                                name={user.name}
                                role={user.role}
                                target={target}
                                achievement={achievement}
                                percentage={`${percent}%`}
                                isSelf={user.id === selectedUserId}
                                onClick={() => handleUserSelect(user, 'kpi-sales-value')}
                                isCurrency={true}
                                rank={user.leaderboardRank ? Math.min(user.leaderboardRank, 99) : undefined}
                                image={user.image}
                                onShowCustomerPerformance={() => handleShowCustomerPerformance(user, 'Sales Value')}
                                onShowProfile={() => handleShowProfile(user)}
                             />
                         );
                     })}
                 </div>
             </div>
             )}

             {/* 5. New Outlets KPI Section */}
             {shouldShowKPI('New Outlets') && (
             <div id="kpi-new-outlets" className="mb-8">
                 <div className="sticky top-[103px] z-30 bg-[#f9f9f9]/95 backdrop-blur-sm h-[50px] mb-2 transition-all duration-300 flex items-center gap-2">
                     <h2 className="text-[#4f4f4f] text-[18px] font-semibold">New Outlets</h2>
                     <button onClick={() => handleKPIInfoClick('New Outlets', 'New Stores Added')} className="text-[#bdbdbd] hover:text-[#0095da]">
                         <Info className="w-4 h-4" />
                     </button>
                 </div>
                 
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                     {filteredTeamData.map((user, index) => {
                          const baseData = getDisplayData(user);
                          const multiplier = getDateMultiplier(currentFilters.dateLabel);
                          
                          // New outlets are about 10% of total calls
                          const target = Math.max(1, Math.floor(baseData.target * multiplier * 0.1));
                          const achievement = Math.max(0, Math.floor(baseData.achievement * multiplier * 0.08));
                          const percent = Math.round((achievement / target) * 100) || 0;

                         return (
                             <StatCard 
                                key={`new-${user.id}`}
                                layoutId={`new-${user.id}`}
                                name={user.name}
                                role={user.role}
                                target={target}
                                achievement={achievement}
                                percentage={`${percent}%`}
                                isSelf={user.id === selectedUserId}
                                onClick={() => handleUserSelect(user, 'kpi-new-outlets')}
                                rank={user.leaderboardRank ? Math.min(user.leaderboardRank, 99) : undefined}
                                image={user.image}
                                onShowCustomerPerformance={() => handleShowCustomerPerformance(user, 'New Outlets')}
                                onShowProfile={() => handleShowProfile(user)}
                             />
                         );
                     })}
                 </div>
             </div>
             )}

             {/* 6. Lines Per Call (LPC) KPI Section */}
             {shouldShowKPI('Lines Per Call') && (
             <div id="kpi-lpc" className="mb-8">
                 <div className="sticky top-[103px] z-30 bg-[#f9f9f9]/95 backdrop-blur-sm h-[50px] mb-2 transition-all duration-300 flex items-center gap-2">
                     <h2 className="text-[#4f4f4f] text-[18px] font-semibold">Lines Per Call</h2>
                     <button onClick={() => handleKPIInfoClick('Lines Per Call', 'Average SKUs per Bill')} className="text-[#bdbdbd] hover:text-[#0095da]">
                         <Info className="w-4 h-4" />
                     </button>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                     {filteredTeamData.map((user, index) => {
                          // LPC remains constant mostly
                          const target = 5.5; 
                          const achievement = 4.2;
                          const percent = Math.round((achievement / target) * 100);

                         return (
                             <StatCard 
                                key={`lpc-${user.id}`}
                                layoutId={`lpc-${user.id}`}
                                name={user.name}
                                role={user.role}
                                target={target}
                                achievement={achievement}
                                percentage={`${percent}%`}
                                isSelf={user.id === selectedUserId}
                                onClick={() => handleUserSelect(user, 'kpi-lpc')}
                                rank={user.leaderboardRank ? Math.min(user.leaderboardRank, 99) : undefined}
                                image={user.image}
                                onShowCustomerPerformance={() => handleShowCustomerPerformance(user, 'Lines Per Call')}
                                onShowProfile={() => handleShowProfile(user)}
                             />
                         );
                     })}
                 </div>
             </div>
             )}
              </motion.div>
           )}
          </AnimatePresence>
         )}

         {/* Activities Tab Content */}
         {activeTab === 'Daily Activities' && (
             <AnimatePresence mode="wait">
                 <motion.div 
                     key={`activities-${selectedUserId}`}
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, y: -20 }}
                     transition={{ duration: 0.3, ease: "easeInOut" }}
                     className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-4"
                 >
   <DailyActivitiesSummary 
       filteredTeamData={filteredTeamData}
       onShowInactiveUsers={() => {
           setIsInactiveUsersDrawerOpen(true);
       }}
   />
                     <div className="mb-0 col-span-full">
                         <h2 className="text-[#4f4f4f] text-[18px] font-semibold">
                             User wise activities
                         </h2>
                     </div>
                 {filteredTeamData.map((user, index) => {
                     let activeStatus = "N/A";
                     if (isSingleDaySelected) {
                         // For single day - use realistic time data or inactive states
                         const userActiveTime = user.activities?.activeTime || "N/A";
                         
                         // If user has valid time range data, use it
                         if (userActiveTime.includes('from') && userActiveTime.includes('to')) {
                             activeStatus = userActiveTime;
                         } else if (userActiveTime.includes('ago')) {
                             // User was active X days ago
                             activeStatus = userActiveTime;
                         } else {
                             // User is not active - show "Not Active Today"
                             activeStatus = "Not Active Today";
                         }
                     } else {
                         // Multiple days selected - always show N/A
                         activeStatus = "N/A";
                     }

                     const actMultiplier = getActivitiesMultiplier(currentFilters.dateLabel);
                     const baseTotalCalls = user.activities?.totalActivities || 0;
                     
                     // Check if user is inactive or was active days ago
                     const isInactiveUser = activeStatus === "Not Active Today" || activeStatus.includes('ago');
                     const totalCalls = isInactiveUser ? 0 : Math.floor(baseTotalCalls * actMultiplier);
                     
                     // Adjust active users for period view
                     
                     // Removed unnecessary calculations - keep stable
                     const activeUsers = user.activities?.activeUsers || "0/0";

                     return (
                         <motion.div
                             key={`activity-${user.id}`}
                             initial={{ opacity: 0, y: 20 }}
                             animate={{ opacity: 1, y: 0 }}
                             transition={{ 
                                 duration: 0.3, 
                                 delay: index * 0.05,
                                 ease: "easeOut"
                             }}
                         >
                             <ActivityUserCard 
                                layoutId={`activity-${user.id}`}
                                name={user.name}
                                role={user.role}
                                activeTime={activeStatus}
                                rank={user.leaderboardRank ? Math.min(user.leaderboardRank, 99) : undefined}
                                isSelf={user.id === selectedUserId}
                                hideActiveUsers={false}
                                showCustomerActivities={true}
                                disableActivities={isInactiveUser}
                                isTeamMode={false}
                                image={user.image}
                                stats={{
                                    scheduledCalls: { value: "", percentage: "" }, 
                                    totalCalls: totalCalls,
                                    activeUsers: activeUsers
                                }}
                                onClick={() => handleActivitySelect(user)}
                                onShowCustomerActivities={() => handleShowCustomerActivities(user)}
                                onShowInactiveUsers={() => {
                                  setCurrentActiveUsersData({ selectedUser: user, activeUsers: activeUsers });
                                  setIsInactiveUsersDrawerOpen(true);
                                }}
                                onShowProfile={() => handleShowProfile(user)}
                             />
                         </motion.div>
                     );
                 })}
                 
                 {/* Empty State if no filtered data */}
                 {filteredTeamData.length === 0 && (
                     <div className="flex flex-col items-center justify-center py-10 text-center col-span-full">
                         <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                             <Search className="w-8 h-8 text-gray-300" />
                         </div>
                         <p className="text-gray-500 font-medium">No team members found</p>
                         <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filters</p>
                     </div>
                 )}
                 </motion.div>
             </AnimatePresence>
         )}

         {/* Incentives Tab Content */}
         {activeTab === 'Incentives' && (
           <AnimatePresence mode="wait">
                <motion.div
                    key={`incentives-${selectedUserId}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-4"
                >
                    <div className="mb-0 col-span-full" id="incentives">
                        <h2 className="text-[#4f4f4f] text-[18px] font-semibold">
                            {currentFilters.viewMode === 'Self' ? 'Self Incentives' : 'Team Incentives'}
                        </h2>
                        <div className="flex items-center gap-1.5 mt-1">
                            <Clock className="w-3.5 h-3.5 text-[#828282]" />
                            <p className="font-['Roboto',sans-serif] text-[12px] text-[#828282] font-bold font-normal">
                                Last updated: {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} at {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                            </p>
                        </div>
                    </div>
                  {filteredTeamData.map((user, index) => {
                       const baseData = getDisplayData(user);
                       const multiplier = getDateMultiplier(currentFilters.dateLabel);
                       
                       // Calculate incentive values (monetary targets)
                       const target = Math.max(1000, Math.floor(baseData.target * 8.33 * multiplier));
                       const achievement = Math.max(0, Math.floor(baseData.achievement * 8.33 * multiplier));
                       const percent = Math.round((achievement / target) * 100) || 0;
                       
                       // Calculate active status based on date selection
                       let activeStatus = "N/A";
                       const isSingleDaySelected = currentFilters.dateLabel === 'Today' || currentFilters.dateLabel === 'Yesterday';
                       if (isSingleDaySelected) {
                           const userActiveTime = user.activities?.activeTime || "N/A";
                           if (userActiveTime.includes('from') && userActiveTime.includes('to')) {
                               activeStatus = userActiveTime;
                           } else if (userActiveTime.includes('ago')) {
                               activeStatus = userActiveTime;
                           } else {
                               activeStatus = "Not Active Today";
                           }
                       } else {
                           activeStatus = "N/A";
                       }

                      return (
                          <motion.div
                              key={`incentive-${user.id}`}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ 
                                  duration: 0.3, 
                                  delay: index * 0.05,
                                  ease: "easeOut"
                              }}
                          >
                              <ActivityUserCard 
                                 layoutId={`activity-${user.id}`}
                                 name={user.name}
                                 role={user.role}
                                 activeTime={activeStatus}
                                 rank={user.leaderboardRank ? Math.min(user.leaderboardRank, 99) : undefined}
                                 stats={{
                                     scheduledCalls: { value: '0', percentage: '0%' },
                                     totalCalls: 0,
                                     activeUsers: '0'
                                 }}
                                 image={user.image}
                                 isSelf={user.id === selectedUserId}
                                 onClick={() => handleUserSelect(user, 'incentives')}
                                 onShowProfile={() => handleShowProfile(user)}
                                 showIncentiveMode={true}
                                 target={target}
                                 achievement={achievement}
                                 percentage={`${percent}%`}
                                 isCurrency={true}
                                 showCustomerActivities={false}
                                 onShowKPIBreakdown={() => {
                                     setSelectedKPIBreakdownUser(user);
                                     setKpiBreakdownDrawerOpen(true);
                                 }}
                              />
                          </motion.div>
                      );
                  })}

                  {/* Empty State if no filtered data */}
                  {filteredTeamData.length === 0 && (
                      <div className="flex flex-col items-center justify-center py-10 text-center col-span-full">
                          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                              <Search className="w-8 h-8 text-gray-300" />
                          </div>
                          <p className="text-gray-500 font-medium">No team members found</p>
                          <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filters</p>
                      </div>
                  )}
                  </motion.div>
              </AnimatePresence>
         )}
      </div>

       {/* Quick Navigation Buttons */}
       <AnimatePresence>
           {(navigationHistory.length > 0 || selectedUserId !== rootTeamData[0]?.id) && (
               <div className="fixed bottom-[168px] right-4 sm:bottom-[168px] sm:right-6 md:bottom-6 md:right-6 z-50 flex flex-col gap-3 items-end">
                   {/* Reset / Home Button - Show when deeply navigated OR when a non-root user is selected */}
                   {(navigationHistory.length > 1 || (navigationHistory.length === 0 && selectedUserId !== rootTeamData[0]?.id)) && (
                       <motion.div 
                           initial={{ opacity: 0, scale: 0.8 }}
                           animate={{ opacity: 1, scale: 1 }}
                           exit={{ opacity: 0, scale: 0.8 }}
                       >
                            <Button 
                               onClick={handleReset}
                               className="rounded-full h-12 bg-white border border-gray-200 shadow-lg flex items-center justify-center text-[#828282] hover:bg-gray-50 hover:text-[#0095da] overflow-hidden transition-all duration-300"
                               title="Reset to Dashboard"
                               style={{
                                 paddingLeft: isBackButtonScrolled ? '0.75rem' : '1rem',
                                 paddingRight: isBackButtonScrolled ? '0.75rem' : '1rem',
                                 width: isBackButtonScrolled ? '48px' : 'auto'
                               }}
                           >
                               <ChevronsLeft className="w-6 h-6 shrink-0" />
                               <span 
                                 className="text-[14px] font-medium whitespace-nowrap overflow-hidden transition-all duration-300"
                                 style={{
                                   maxWidth: isBackButtonScrolled ? '0px' : '100px',
                                   opacity: isBackButtonScrolled ? 0 : 1,
                                   marginLeft: isBackButtonScrolled ? '0px' : '8px'
                                 }}
                               >
                                 Back to self
                               </span>
                           </Button>
                       </motion.div>
                   )}

                   {/* Back / Undo Button - Only show when there's navigation history */}
                   {navigationHistory.length > 0 && (
                       <motion.div 
                           initial={{ opacity: 0, y: 50 }}
                           animate={{ opacity: 1, y: 0 }}
                           exit={{ opacity: 0, y: 50 }}
                       >
                           <Button 
                               onClick={handleBack}
                               className="rounded-full h-12 bg-white border border-gray-200 shadow-xl flex items-center justify-center text-[#828282] hover:bg-gray-50 hover:text-[#0095da] overflow-hidden transition-all duration-300"
                               style={{
                                 paddingLeft: isBackButtonScrolled ? '0.75rem' : '1rem',
                                 paddingRight: isBackButtonScrolled ? '0.75rem' : '1rem',
                                 width: isBackButtonScrolled ? '48px' : 'auto'
                               }}
                           >
                               <ArrowLeft className="w-6 h-6 shrink-0" />
                               <span 
                                 className="text-[#828282] text-[14px] font-medium whitespace-nowrap overflow-hidden transition-all duration-300"
                                 style={{
                                   maxWidth: isBackButtonScrolled ? '0px' : '50px',
                                   opacity: isBackButtonScrolled ? 0 : 1,
                                   marginLeft: isBackButtonScrolled ? '0px' : '8px'
                                 }}
                               >
                                 Back
                               </span>
                           </Button>
                       </motion.div>
                   )}
               </div>
           )}
       </AnimatePresence>

       {/* KPI Info Drawer */}
       <ResponsiveModal open={kpiInfoDrawerOpen} onOpenChange={setKpiInfoDrawerOpen}>
           <ResponsiveModalContent>
               <div className="mx-auto w-full max-w-lg pb-6">
                   <ResponsiveModalHeader>
                       <ResponsiveModalTitle className="text-xl font-bold text-[#4f4f4f] flex items-center gap-2">
                           {selectedKPIInfo.name}
                       </ResponsiveModalTitle>
                   </ResponsiveModalHeader>
                   <div className="px-4">
                       <p className="text-[#828282] text-[14px] leading-relaxed mb-4">
                           This performance metric helps you track progress and identify areas for improvement across your team.
                       </p>

                   </div>
                   <ResponsiveModalFooter>
                       <Button 
                           onClick={() => setKpiInfoDrawerOpen(false)} 
                           variant="secondary" 
                           className="w-full h-[50px] text-[16px] font-medium rounded-xl"
                       >
                           Got it
                       </Button>
                   </ResponsiveModalFooter>
               </div>
           </ResponsiveModalContent>
       </ResponsiveModal>

      {/* Date Range Modal */}
       <ResponsiveModal open={isCustomDateModalOpen} onOpenChange={setIsCustomDateModalOpen}>
            <ResponsiveModalContent className="sm:max-w-[425px] p-0 overflow-hidden rounded-2xl">
                <ResponsiveModalHeader className="p-4 pb-2">
                    <ResponsiveModalTitle>{activeTab === 'Incentives' ? 'Select Month' : activeTab === 'Daily Activities' ? 'Select Date' : 'Select Date Range'}</ResponsiveModalTitle>
                    <ResponsiveModalDescription>
                        {activeTab === 'Incentives' ? 'Choose a month and year.' : activeTab === 'Daily Activities' ? 'Choose a single date.' : 'Select a range up to 30 days.'}
                    </ResponsiveModalDescription>
                </ResponsiveModalHeader>
                <div className="p-4 flex justify-center">
                    {activeTab === 'Incentives' ? (
                        <div className="w-full space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Month</label>
                                <select 
                                    value={tempMonth}
                                    onChange={(e) => setTempMonth(parseInt(e.target.value))}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0095da]"
                                >
                                    {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((month, index) => (
                                        <option key={index} value={index}>{month}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
                                <select 
                                    value={tempYear}
                                    onChange={(e) => setTempYear(parseInt(e.target.value))}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0095da]"
                                >
                                    {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i).map((year) => (
                                        <option key={year} value={year}>{year}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    ) : activeTab === 'Daily Activities' ? (
                        <Calendar
                            mode="single"
                            selected={tempDateRange?.from}
                            onSelect={(date) => setTempDateRange({ from: date, to: date })}
                            disabled={(date) => date > new Date()}
                            className="rounded-md border"
                        />
                    ) : (
                        <Calendar
                            mode="range"
                            selected={tempDateRange}
                            onSelect={handleDateRangeSelect}
                            disabled={(date) => date > new Date()}
                            className="rounded-md border"
                        />
                    )}
                </div>
                <ResponsiveModalFooter className="p-4 pt-2 bg-gray-50">
                    <Button variant="outline" onClick={() => setIsCustomDateModalOpen(false)}>Cancel</Button>
                    <Button onClick={applyCustomDate} className="bg-[#0095da] hover:bg-[#0086c4]">Apply</Button>
                </ResponsiveModalFooter>
            </ResponsiveModalContent>
        </ResponsiveModal>

        {/* Inactive Users Drawer */}
        <ResponsiveModal open={isInactiveUsersDrawerOpen} onOpenChange={setIsInactiveUsersDrawerOpen}>
          <ResponsiveModalContent className="h-[85vh] md:h-auto md:max-w-2xl">
            <ResponsiveModalHeader className="border-b border-gray-100 pb-4">
              <ResponsiveModalTitle className="text-center text-[16px] font-semibold text-[#4f4f4f]">Inactive Members</ResponsiveModalTitle>
              <ResponsiveModalDescription className="text-center text-[14px] text-[#828282] mt-1">
                Members who haven't been active {
                  currentFilters.dateLabel === 'Today' ? 'today' :
                  currentFilters.dateLabel === 'Yesterday' ? 'yesterday' :
                  currentFilters.dateLabel === 'Last 7 Days' ? 'in the last 7 days' :
                  currentFilters.dateLabel === 'This Month' ? 'this month' :
                  currentFilters.dateLabel === 'Last Month' ? 'last month' :
                  `during the custom date (${currentFilters.dateLabel})`
                }
              </ResponsiveModalDescription>
            </ResponsiveModalHeader>
            
            <div className="flex-1 overflow-y-auto p-4 md:max-h-[60vh]">
              <div className="space-y-3">
                {/* Calculate and show actual inactive users */}
                {(() => {
                  // Get team members with inactive status
                  const inactiveUsers = filteredTeamData.filter((user) => {
                    const userActiveTime = user.activities?.activeTime || "N/A";
                    return userActiveTime === "Not Active Today" || userActiveTime.includes('ago');
                  });
                  
                  // If no inactive users, show a placeholder
                  if (inactiveUsers.length === 0) {
                    return (
                      <div className="flex flex-col items-center justify-center py-10 text-center">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                          <Check className="w-8 h-8 text-green-500" />
                        </div>
                        <p className="text-[#4f4f4f] font-medium">All users are active!</p>
                        <p className="text-[#828282] text-[12px] mt-1">Everyone has been active during this period</p>
                      </div>
                    );
                  }
                  
                  return inactiveUsers.map((user, index) => {
                    const activeTime = user.activities?.activeTime || "Not Active Today";
                    
                    return (
                      <ActivityUserCard 
                        key={`inactive-${user.id}`}
                        layoutId={`inactive-${user.id}`}
                        name={user.name}
                        role={user.role}
                        activeTime={activeTime}
                        rank={user.leaderboardRank ? Math.min(user.leaderboardRank, 99) : undefined}
                        isSelf={false}
                        hideActiveUsers={true}
                        showCustomerActivities={false}
                        disableActivities={true}
                        isTeamMode={false}
                        hideViewTeam={true}
                        image={user.image}
                        stats={{
                          scheduledCalls: { value: "", percentage: "" }, 
                          totalCalls: 0,
                          activeUsers: "0/0"
                        }}
                        onClick={() => {}}
                        onShowProfile={() => {}}
                      />
                    );
                  });
                })()}
              </div>
            </div>
            
            <ResponsiveModalFooter className="border-t border-gray-100 pt-4 pb-6">
              <Button 
                onClick={() => setIsInactiveUsersDrawerOpen(false)}
                variant="secondary"
                className="w-full h-[50px] text-[16px] font-medium rounded-xl"
              >
                Got it
              </Button>
            </ResponsiveModalFooter>
          </ResponsiveModalContent>
        </ResponsiveModal>

        {/* KPI Breakdown Modal */}
        <ResponsiveModal open={kpiBreakdownDrawerOpen} onOpenChange={setKpiBreakdownDrawerOpen}>
            <ResponsiveModalContent className="sm:max-w-md">
                <ResponsiveModalHeader className="pb-2 border-b border-gray-100">
                    <ResponsiveModalTitle className="text-center text-[18px] font-semibold text-[#4f4f4f]">
                        Incentive Breakdown
                    </ResponsiveModalTitle>
                    <ResponsiveModalDescription className="text-center text-[14px] text-[#828282]">
                        {selectedKPIBreakdownUser?.name}
                    </ResponsiveModalDescription>
                </ResponsiveModalHeader>
                
                <div className="p-4 space-y-3 overflow-y-auto max-h-[60vh]">
                    {selectedKPIBreakdownUser?.kpiBreakdown?.map((level, i) => (
                        <div key={i} className={`
                            border rounded-xl p-4 shadow-sm transition-all
                            ${level.earned > 0 
                                ? 'bg-white border-[#468847]/20 ring-1 ring-[#468847]/10' 
                                : 'bg-gray-50 border-gray-100 opacity-80'
                            }
                        `}>
                            <div className="flex justify-between items-center mb-3">
                                 <div className="flex items-center gap-2">
                                    <div className={`w-2 h-8 rounded-full ${
                                        level.levelName === 'Gold' ? 'bg-yellow-400' :
                                        level.levelName === 'Silver' ? 'bg-gray-300' :
                                        level.levelName === 'Bronze' ? 'bg-orange-400' :
                                        'bg-blue-300' // Platinum
                                    }`}></div>
                                    <h3 className="font-semibold text-[#4f4f4f] text-[16px]">{level.levelName}</h3>
                                 </div>
                                 {level.earned > 0 && (
                                     <span className="bg-[#EAF7EC] text-[#468847] text-[11px] px-2.5 py-1 rounded-full font-semibold border border-[#468847]/20">
                                         Achieved
                                     </span>
                                 )}
                            </div>
                            
                            <div className="grid grid-cols-3 gap-2">
                                {/* Target */}
                                <div className="flex flex-col items-center p-2 bg-gray-50/50 rounded-lg">
                                     <span className="text-[11px] uppercase tracking-wider text-[#828282] mb-1 font-medium">Target</span>
                                     <span className="font-semibold text-[#4f4f4f]">₹{level.target.toLocaleString()}</span>
                                </div>
                                 {/* Incentive Amount */}
                                <div className="flex flex-col items-center p-2 bg-gray-50/50 rounded-lg">
                                     <span className="text-[11px] uppercase tracking-wider text-[#828282] mb-1 font-medium">Incentive</span>
                                     <span className="font-semibold text-[#0095da]">₹{level.incentive.toLocaleString()}</span>
                                </div>
                                {/* Earned */}
                                <div className="flex flex-col items-center p-2 bg-gray-50/50 rounded-lg">
                                     <span className="text-[11px] uppercase tracking-wider text-[#828282] mb-1 font-medium">Earned</span>
                                     <span className={`font-bold ${level.earned > 0 ? 'text-[#468847]' : 'text-gray-400'}`}>
                                         ₹{level.earned.toLocaleString()}
                                     </span>
                                </div>
                            </div>
                        </div>
                    ))}
                    
                    {(!selectedKPIBreakdownUser?.kpiBreakdown || selectedKPIBreakdownUser.kpiBreakdown.length === 0) && (
                        <div className="flex flex-col gap-4 py-4">
                            {/* Sales Value KPI */}
                            <div className="bg-white rounded-lg border border-[#E7E7E7] p-4">
                                <h3 className="text-[#4f4f4f] text-[16px] font-semibold mb-3">Sales Value</h3>
                                <div className="flex items-center justify-between">
                                    {/* Allocated */}
                                    <div className="flex flex-col items-center flex-1 px-1 border-r border-[#E7E7E7]">
                                        <div className="text-[#4f4f4f] text-[16px] font-semibold mb-1">
                                            ₹25,000
                                        </div>
                                        <div className="flex items-center gap-1.5 text-[#828282] text-[12px]">
                                            <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 11 11" fill="none">
                                                <g clipPath="url(#clip0_3_327)">
                                                    <path d={svgPaths.p179c7c0} fill="#828282" />
                                                    <path d={svgPaths.p1a82000} fill="#828282" />
                                                    <path d={svgPaths.p19a5f00} fill="#828282" />
                                                </g>
                                                <defs>
                                                    <clipPath id="clip0_3_327">
                                                        <rect fill="white" height="11" width="11" />
                                                    </clipPath>
                                                </defs>
                                            </svg>
                                            <span className="truncate text-[14px]">Allocated</span>
                                        </div>
                                    </div>

                                    {/* Earned */}
                                    <div className="flex flex-col items-center flex-1 px-1">
                                        <div className="text-[#4f4f4f] text-[16px] font-medium mb-1">
                                            ₹22,500 <span className="text-[#468847] font-normal text-[16px]">(90%)</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-[#828282] text-[12px]">
                                            <div className="w-3.5 h-3.5 shrink-0">
                                                <Vector />
                                            </div>
                                            <span className="truncate text-[14px]">Earned</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* New Outlet KPI */}
                            <div className="bg-white rounded-lg border border-[#E7E7E7] p-4">
                                <h3 className="text-[#4f4f4f] font-semibold mb-3 text-[16px]">New Outlet</h3>
                                <div className="flex items-center justify-between">
                                    {/* Target Incentive */}
                                    <div className="flex flex-col items-center flex-1 px-1 border-r border-[#E7E7E7]">
                                        <div className="text-[#4f4f4f] text-[16px] font-semibold mb-1">
                                            ₹15,000
                                        </div>
                                        <div className="flex items-center gap-1.5 text-[#828282] text-[12px]">
                                            <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 11 11" fill="none">
                                                <g clipPath="url(#clip0_3_328)">
                                                    <path d={svgPaths.p179c7c0} fill="#828282" />
                                                    <path d={svgPaths.p1a82000} fill="#828282" />
                                                    <path d={svgPaths.p19a5f00} fill="#828282" />
                                                </g>
                                                <defs>
                                                    <clipPath id="clip0_3_328">
                                                        <rect fill="white" height="11" width="11" />
                                                    </clipPath>
                                                </defs>
                                            </svg>
                                            <span className="truncate text-[14px]">Target Incentive</span>
                                        </div>
                                    </div>

                                    {/* Earned */}
                                    <div className="flex flex-col items-center flex-1 px-1">
                                        <div className="text-[#4f4f4f] text-[16px] font-medium mb-1">
                                            ₹18,000 <span className="text-[#468847] font-normal text-[16px]">(120%)</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-[#828282] text-[12px]">
                                            <div className="w-3.5 h-3.5 shrink-0">
                                                <Vector />
                                            </div>
                                            <span className="truncate text-[14px]">Earned</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                
                <ResponsiveModalFooter className="border-t border-gray-100 pt-4 pb-6 px-4">
                    <Button 
                        onClick={() => setKpiBreakdownDrawerOpen(false)} 
                        className="w-full h-[50px] bg-gray-100 hover:bg-gray-200 text-[#4f4f4f] text-[16px] font-medium rounded-xl"
                    >
                        Close
                    </Button>
                </ResponsiveModalFooter>
            </ResponsiveModalContent>
        </ResponsiveModal>

      </div>
      
      {/* Profile Drawer */}
      <ProfileDrawer 
        isOpen={isProfileDrawerOpen} 
        onClose={() => setIsProfileDrawerOpen(false)} 
      />
      
      {/* Bottom Navigation Bar */}
      <div 
        className={`fixed bottom-0 left-0 right-0 z-50 md:left-1/2 md:-translate-x-1/2 md:max-w-7xl md:rounded-b-[20px] overflow-hidden transition-transform duration-300 ease-in-out ${
          isBottomBarVisible ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="h-[72px] w-full">
          <BottomBar onNavigate={(page) => {
            if (page === 'Schedule') {
              setIsSchedulePageOpen(true);
            } else if (page === 'Feed') {
              setIsFeedPageOpen(true);
            } else if (page === 'Goals') {
              // Already on Goals page, do nothing
              return;
            } else {
              setComingSoonPage(page);
            }
          }} />
        </div>
      </div>

      {/* Start Day Sheet */}
      {/* Coming Soon Pages */}
      {comingSoonPage && (
        <ComingSoonPage 
          featureName={comingSoonPage} 
          onClose={() => setComingSoonPage(null)} 
        />
      )}

      {/* Schedule Page */}
      {isSchedulePageOpen && (
        <SchedulePage onClose={(targetPage?: string) => {
          setIsSchedulePageOpen(false);
          if (targetPage === 'Feed') {
            setIsFeedPageOpen(true);
          } else if (targetPage === 'Goals') {
            // Return to Goals page (main page)
            return;
          } else if (targetPage) {
            setComingSoonPage(targetPage);
          }
        }} />
      )}

      {/* Feed Page */}
      {isFeedPageOpen && (
        <FeedPage onClose={(targetPage?: string) => {
          setIsFeedPageOpen(false);
          if (targetPage === 'Schedule') {
            setIsSchedulePageOpen(true);
          } else if (targetPage === 'Goals') {
            // Return to Goals page (main page)
            return;
          } else if (targetPage) {
            setComingSoonPage(targetPage);
          }
        }} />
      )}

      {/* Reports Page */}
      <ReportsPage 
        isOpen={isReportsPageOpen}
        onClose={() => setIsReportsPageOpen(false)}
      />

      {/* Sales Performance Page - Direct from FAB */}
      <OrderVsDispatchPage 
        isOpen={isSalesPerformanceOpen}
        onClose={() => setIsSalesPerformanceOpen(false)}
        title="Sales Performance"
        useWiseNaming={true}
      />

      {/* Floating Action Button - Track Current Sales */}
      <ViewReportsFAB 
        isVisible={activeTab === 'Daily Activities'}
        isCollapsed={isFABCollapsed}
        isBottomNavVisible={!comingSoonPage && !isReportsPageOpen && !isSalesPerformanceOpen && !isFeedPageOpen}
        onClick={() => setIsSalesPerformanceOpen(true)}
      />

      {/* Date Range Modal for main tabs */}
      <ResponsiveModal open={isCustomDateModalOpen} onOpenChange={setIsCustomDateModalOpen}>
          <ResponsiveModalContent className="sm:max-w-[425px] p-0 overflow-hidden rounded-2xl">
              <ResponsiveModalHeader className="p-4 pb-2">
                  <ResponsiveModalTitle>
                      {activeTab === 'Daily Activities' ? 'Select Date' : 'Select Date Range'}
                  </ResponsiveModalTitle>
                  <ResponsiveModalDescription>
                      {activeTab === 'Daily Activities' ? 'Choose a single date.' : 'Select a range of dates.'}
                  </ResponsiveModalDescription>
              </ResponsiveModalHeader>
              <div className="p-4 flex justify-center">
                  {activeTab === 'Daily Activities' ? (
                      <Calendar
                          mode="single"
                          selected={tempDateRange?.from}
                          onSelect={(date) => setTempDateRange({ from: date, to: date })}
                          disabled={(date) => date > new Date()}
                          className="rounded-md border"
                      />
                  ) : (
                      <Calendar
                          mode="range"
                          selected={tempDateRange}
                          onSelect={handleDateRangeSelect}
                          disabled={(date) => date > new Date()}
                          className="rounded-md border"
                      />
                  )}
              </div>
              <ResponsiveModalFooter className="p-4 pt-2 bg-gray-50">
                  <Button variant="outline" onClick={() => setIsCustomDateModalOpen(false)}>Cancel</Button>
                  <Button onClick={applyCustomDate} className="bg-[#0095da] hover:bg-[#0086c4]">Apply</Button>
              </ResponsiveModalFooter>
          </ResponsiveModalContent>
      </ResponsiveModal>

      {/* Customer Wise Performance Bottom Sheet */}
      <AnimatePresence mode="wait">
        {showCustomerPerformance && selectedPerformanceUser && (
          <CustomerWisePerformance
            teamName={selectedPerformanceUser.name}
            role={selectedPerformanceUser.role}
            kpiName={selectedPerformanceKpi}
            onBack={() => {
              setShowCustomerPerformance(false);
              setTimeout(() => {
                window.scrollTo({ top: savedScrollPosition.current, behavior: 'instant' });
              }, 0);
            }}
          />
        )}
      </AnimatePresence>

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
                  <h3 className="text-[18px] font-semibold text-[#4f4f4f]">Share Performance</h3>
                  <p className="text-[13px] text-[#828282] mt-1">
                    Share your and your team's performance to your manager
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
                </div>

                {/* Performance Card Preview */}
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                  {selectedUser && (
                    <div>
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

                      {/* KPI Table - Person Wise View Style */}
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="bg-[#f9f9f9] border-b border-gray-200">
                              <th className="px-4 py-3 text-left text-[12px] font-semibold text-[#4f4f4f] tracking-wide">KPI</th>
                              <th className="px-3 py-3 text-right text-[12px] font-semibold text-[#4f4f4f] tracking-wide">Target</th>
                              <th className="px-3 py-3 text-right text-[12px] font-semibold text-[#4f4f4f] tracking-wide">MTD</th>
                              <th className="px-3 py-3 text-right text-[12px] font-semibold text-[#4f4f4f] tracking-wide">Today</th>
                            </tr>
                          </thead>
                          <tbody>
                            {ALL_KPIS.map((kpi, index) => {
                              const data = getDisplayData(selectedUser, kpi, currentFilters.viewMode);
                              const multiplier = getDateMultiplier(currentFilters.dateLabel);
                              const scaledTarget = data.target ? Math.floor(data.target * multiplier) : 0;
                              const scaledAchievement = data.achievement ? Math.floor(data.achievement * multiplier) : 0;
                              const todayAchievement = data.achievement ? Math.floor(data.achievement * getDateMultiplier('Today')) : 0;
                              const percentage = scaledTarget > 0 ? Math.round((scaledAchievement / scaledTarget) * 100) : 0;
                              const achievementColor = percentage >= 100 ? 'text-[#3BBC64]' : 'text-[#4f4f4f]';

                              return (
                                <tr key={kpi} className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${index === ALL_KPIS.length - 1 ? 'border-b-0' : ''}`}>
                                  <td className="px-4 py-3.5 text-[13px] text-[#4f4f4f] font-medium">{kpi}</td>
                                  <td className="px-3 py-3.5 text-right text-[13px] text-[#4f4f4f] font-medium">
                                    {scaledTarget.toLocaleString()}
                                  </td>
                                  <td className={`px-3 py-3.5 text-right text-[13px] font-medium ${achievementColor}`}>
                                    <div className="flex items-center justify-end gap-2">
                                      <div className="w-5 h-5 shrink-0">
                                        <AchievementProgress achievement={scaledAchievement} target={scaledTarget} />
                                      </div>
                                      <span className="whitespace-nowrap">
                                        {scaledAchievement.toLocaleString()} ({percentage}%)
                                      </span>
                                    </div>
                                  </td>
                                  <td className="px-3 py-3.5 text-right text-[13px] text-[#4f4f4f] font-medium">
                                    {todayAchievement.toLocaleString()}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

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
              </div>

              {/* Action Buttons - Fixed at Bottom */}
              <div className="px-5 pb-6 pt-4 border-t border-gray-100 bg-white">
                <button
                  onClick={() => {
                    toast.success('Performance shared successfully!');
                    setIsShareDrawerOpen(false);
                  }}
                  className="w-full h-[52px] bg-[#0095da] hover:bg-[#0086c4] text-white font-medium text-[15px] rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  Share my performance
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
    </ProfileHintContext.Provider>
  );
}
