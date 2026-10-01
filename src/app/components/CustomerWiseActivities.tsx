import React, { useState, useEffect } from 'react';
import { 
  X, 
  Search, 
  Map, 
  Check, 
  Calendar as CalendarIcon, 
  ChevronDown,
  ShoppingCart,
  TrendingUp,
  Truck,
  RotateCcw,
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  PackageCheck,
  LogIn,
  HandCoins,
  Undo2,
  CircleCheck
} from 'lucide-react';
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { ResponsiveModal, ResponsiveModalContent, ResponsiveModalHeader, ResponsiveModalTitle, ResponsiveModalTrigger, ResponsiveModalFooter, ResponsiveModalDescription } from "./ui/responsive-modal";
import { TeamSelectionDrawer } from "./TeamSelectionDrawer";
import { type TeamMember } from "./teamHierarchyData";
import { StatCard } from "./StatCard";
import FilterIcon from '../../imports/Icon-413-1223';
import ProductiveIcon from "../../imports/Icon-1776-20";
import svgPaths from "../../imports/svg-crl9xu7de1";
import imgTheCraftCollective1 from "figma:asset/908c43503a11ac9f2c394af332c07a51bbd7a9b9.png";
import { motion } from "motion/react";
import { format, isToday, isYesterday, eachDayOfInterval } from 'date-fns';
import { toast } from "sonner";

const PharmacyIcon = () => (
    <div className="size-[16px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Frame 2609207">
          <path d={svgPaths.p1fb86940} fill="#3BBC64" id="Vector" />
        </g>
      </svg>
    </div>
);

interface CustomerActivity {
  id: string;
  customerName?: string; // Optional now for non-customer activities
  address?: string; // Optional now
  activityType: string;
  subtype?: string; // Optional for non-customer activities
  customerClass?: string;
  chain?: string;
  stage?: string;
  route?: string;
  checkInTime?: string;
  checkOutTime?: string;
  activitiesCount?: number; // Optional for non-customer activities
  isGpsVerified?: boolean;
  status?: 'Scheduled' | 'Jump';
  image?: string;
  coordinates?: { lat: number, lng: number };
  timestamp?: string;
  travelDistanceToHere?: string; // Stable travel distance from previous location
  jointCallWith?: string[]; // Array of user names for joint calls
  isNonCustomerActivity?: boolean; // Flag to identify non-customer activities
  activityName?: string; // For non-customer activities like "Team Meeting", "Market Survey"
  activityTime?: string; // For non-customer activities
}

const ACTIVITY_TEMPLATES: CustomerActivity[] = [
  {
    id: '1',
    customerName: 'Jai Mata Di General Store',
    address: 'Shop 12, Main Market, Sector 15, Gurgaon',
    activityType: 'Order',
    subtype: 'General Store',
    customerClass: 'Class A',
    chain: 'Local',
    stage: 'Customer',
    route: 'Route 1 (North)',
    checkInTime: '10:30 AM',
    checkOutTime: '10:45 AM',
    activitiesCount: 2,
    isGpsVerified: true,
    status: 'Scheduled',
    image: imgTheCraftCollective1,
    jointCallWith: ['Priya Sharma', 'Rajesh Kumar']
  },
  {
    id: '2',
    customerName: 'Apollo Pharmacy',
    address: 'DLF Phase 3, Moulsari Avenue, Gurgaon',
    activityType: 'Stock Check',
    subtype: 'Pharmacy',
    customerClass: 'Class A',
    chain: 'Apollo',
    stage: 'Customer',
    route: 'Route 2 (South)',
    activitiesCount: 0,
    isGpsVerified: false,
    status: 'Jump',
    image: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200"
  },
  {
    id: '3',
    customerName: 'Aggarwal Sweets & Bakers',
    address: 'Sohna Road, Badshahpur, Gurgaon',
    activityType: 'Payment',
    subtype: 'Bakery',
    customerClass: 'Class B',
    chain: 'Local',
    stage: 'Customer',
    route: 'Route 2 (South)',
    checkInTime: '11:45 AM',
    checkOutTime: '12:00 PM',
    activitiesCount: 3,
    isGpsVerified: true,
    status: 'Scheduled',
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    jointCallWith: ['Amit Verma']
  },
  {
    id: '4',
    activityType: 'Team Meeting',
    activityName: 'Regional Sales Team Meeting',
    activityTime: '01:30 PM',
    timestamp: '2024-03-05T13:30:00',
    isNonCustomerActivity: true,
  },
  {
    id: '5',
    customerName: 'Gupta Distributors',
    address: 'Old Railway Road, Sadar Bazar',
    activityType: 'Visit',
    subtype: 'Wholesaler',
    customerClass: 'Class B',
    chain: 'Local',
    stage: 'Prospect',
    route: 'Route 3 (East)',
    checkInTime: '03:00 PM',
    checkOutTime: '03:30 PM',
    activitiesCount: 4,
    isGpsVerified: true,
    status: 'Scheduled',
    image: "https://images.unsplash.com/photo-1604719312566-b7cb83c4754a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200"
  },
  {
    id: '8',
    customerName: 'EasyDay Club',
    address: 'Sector 46, Market Road',
    activityType: 'Visit',
    subtype: 'Supermarket',
    customerClass: 'Class A',
    chain: 'Reliance',
    stage: 'Customer',
    route: 'Route 2 (South)',
    checkInTime: '05:30 PM',
    checkOutTime: '06:00 PM',
    activitiesCount: 3,
    isGpsVerified: true,
    status: 'Scheduled',
    image: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200"
  },
  {
    id: '9',
    activityType: 'Market Survey',
    activityName: 'Sector 50 Market Survey',
    activityTime: '06:15 PM',
    timestamp: '2024-03-05T18:15:00',
    isNonCustomerActivity: true,
  },
  {
    id: '10',
    customerName: 'Wellness Forever',
    address: 'Golf Course Road, Sector 54',
    activityType: 'Order',
    subtype: 'Pharmacy',
    customerClass: 'Class A',
    chain: 'Apollo',
    stage: 'Customer',
    route: 'Route 3 (East)',
    checkInTime: '07:00 PM',
    checkOutTime: '07:15 PM',
    activitiesCount: 2,
    isGpsVerified: true,
    status: 'Scheduled',
    image: "https://images.unsplash.com/photo-1631549916768-4119b2d3f921?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200"
  }
];

const CUSTOMER_FILTERS_DATA: Record<string, string[]> = {
    'Subtype': ['Pharmacy', 'General Store', 'Supermarket', 'Wholesaler', 'Bakery', 'Chemist'],
    'Class': ['Class A', 'Class B', 'Class C'],
    'Chain': ['Apollo', 'MedPlus', 'Reliance', 'Local'],
    'Stage': ['Lead', 'Prospect', 'Customer', 'Churned'],
    'Route': ['Route 1 (North)', 'Route 2 (South)', 'Route 3 (East)'],
    'Custom': ['High Value', 'New Added', 'At Risk']
};

const ACTIVITY_TYPES = ['Order', 'Payment', 'Stock Check', 'Survey', 'Visit', 'Dispatch', 'Return'];

import { CustomerActivitySheet } from './CustomerActivitySheet';

interface CustomerCardProps {
  activity: CustomerActivity;
  onCheckIn: (id: string) => void;
  isUpdating?: boolean;
  onClick?: () => void;
}

const CustomerCard: React.FC<CustomerCardProps> = ({ activity, onCheckIn, isUpdating, onClick }) => {
  // Color Logic: Jump and Scheduled are Orange. 
  const badgeBg = 'bg-[rgba(245,130,32,0.1)]';
  const badgeText = 'text-[#f58220]';

  // Format the date logically
  const getRelativeDateLabel = (dateStr: string | undefined) => {
    if (!dateStr) return 'Today';
    const date = new Date(dateStr);
    if (isToday(date)) return 'Today';
    if (isYesterday(date)) return 'Yesterday';
    return format(date, 'dd MMM');
  };

  const dateLabel = getRelativeDateLabel(activity.timestamp);

  return (
    <div 
        onClick={onClick}
        className={`relative w-full bg-white rounded-[10px] ${activity.jointCallWith && activity.jointCallWith.length > 0 ? 'h-[215px]' : 'h-[180px]'} border border-[#e4e7eb] mb-3 group hover:border-[#0095DA] active:scale-[0.98] active:shadow-lg transition-all overflow-hidden cursor-pointer touch-manipulation`}
    >
      {/* Status Badge */}
      <div className={`absolute right-0 top-0 h-[16px] w-[70px] rounded-bl-[5px] rounded-tr-[10px] flex items-center justify-center ${badgeBg}`}>
          <span className={`text-[10px] font-medium leading-[1.4] text-center ${badgeText}`}>
             {activity.status}
          </span>
      </div>

      {/* Main Content Container */}
      <div className="absolute left-0 top-0 p-[18px] w-full h-full flex flex-col">
         <div className="flex gap-4 mb-3">
             {/* Image Box */}
             <div className="size-[80px] shrink-0">
                 <div className="size-full bg-[rgba(228,231,235,0.4)] rounded-[10px] border border-[#e4e7eb] overflow-hidden">
                    <img 
                        src={activity.image} 
                        alt={activity.customerName}
                        className="size-full object-cover"
                    />
                 </div>
             </div>

             {/* Text Content */}
             <div className="flex-1 min-w-0 pr-10">
                 <h3 className="text-[#4f4f4f] text-[16px] font-medium leading-[1.4] mb-1 truncate">
                    {activity.customerName}
                 </h3>
                 <p className="text-[#828282] text-[12px] font-normal leading-[1.4] truncate">
                    {activity.address}
                 </p>
                 <div className="flex items-center gap-2 mt-2">
                     <div className="size-[20px] bg-white rounded-[4px] border border-[#e4e7eb] flex items-center justify-center">
                        <PharmacyIcon />
                     </div>
                     <span className="text-[#4f4f4f] text-[14px] font-normal leading-[1.4]">
                        {activity.subtype}
                     </span>
                 </div>
             </div>
         </div>

         {/* Stats Line - Split into two or three breathable rows */}
         <div className="mt-auto pt-2 border-t border-dashed border-[#e4e7eb] flex items-center justify-between">
             <div className="flex flex-col gap-2 text-[14px] text-[#4f4f4f]">
                {/* First Line: Activities & Verification */}
                <div className="flex items-center gap-2">
                    <span>{activity.activitiesCount} Activities</span>
                    {activity.isGpsVerified && (
                        <>
                            <span className="text-[#e4e7eb]">|</span>
                            <span className="text-[#468847] font-medium">GPS Verified</span>
                        </>
                    )}
                </div>
                
                {/* Second Line: Date & Timings */}
                <div className="flex items-center gap-2">
                    <span className="text-[#828282]">{dateLabel}</span>
                    <span className="text-[#e4e7eb]">|</span>
                    <div className="flex items-center gap-2">
                        <span>In: {activity.checkInTime || '--:--'}</span>
                        <span className="text-[#e4e7eb]">|</span>
                        <span>Out: {activity.checkOutTime || '--:--'}</span>
                    </div>
                </div>

                {/* Third Line: Joint Call Info (if applicable) */}
                {activity.jointCallWith && activity.jointCallWith.length > 0 && (
                  <div className="flex items-center gap-1.5 text-[13px] mt-1 mb-4">
                    <svg className="w-3.5 h-3.5 text-[#828282]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span className="font-normal text-[#828282]">Joint Call with <span className="text-[#4f4f4f]">{activity.jointCallWith.join(', ')}</span></span>
                  </div>
                )}
             </div>

             {/* Backend Action Trigger */}

         </div>
      </div>
    </div>
  );
};

// Non-Customer Activity Card Component
interface NonCustomerActivityCardProps {
  activity: CustomerActivity;
  onClick?: () => void;
}

const NonCustomerActivityCard: React.FC<NonCustomerActivityCardProps> = ({ activity, onClick }) => {
  // Format the date logically
  const getRelativeDateLabel = (dateStr: string | undefined) => {
    if (!dateStr) return 'Today';
    const date = new Date(dateStr);
    if (isToday(date)) return 'Today';
    if (isYesterday(date)) return 'Yesterday';
    return format(date, 'dd MMM');
  };

  const dateLabel = getRelativeDateLabel(activity.timestamp);

  return (
    <div 
      onClick={onClick}
      className="relative w-full bg-gradient-to-r from-[#F5F7FA] to-white rounded-[10px] border border-[#e4e7eb] mb-3 group hover:border-[#0095DA] active:scale-[0.98] active:shadow-lg transition-all overflow-hidden cursor-pointer touch-manipulation p-4"
    >
      {/* Activity Icon */}
      <div className="flex items-start gap-3">
        <div className="size-12 shrink-0 rounded-full bg-gradient-to-br from-[#0095DA]/10 to-[#0095DA]/5 border border-[#0095DA]/20 flex items-center justify-center">
          {activity.activityType === 'Team Meeting' ? (
            <svg className="w-6 h-6 text-[#0095DA]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          ) : (
            <svg className="w-6 h-6 text-[#0095DA]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="text-[#4f4f4f] text-[16px] font-semibold leading-[1.4] mb-1">
            {activity.activityName}
          </h3>
          
          {/* Date and Time */}
          <div className="flex items-center gap-2 text-[14px] mt-2">
            <span className="text-[#828282]">{dateLabel}</span>
            <span className="text-[#e4e7eb]">|</span>
            <div className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-[#828282]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-[#4f4f4f] font-medium">{activity.activityTime}</span>
            </div>
          </div>
        </div>

        {/* Arrow Icon */}
        <div className="shrink-0">
          <svg className="w-5 h-5 text-[#828282] group-hover:text-[#0095DA] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  );
};

// Travel Segment Component
interface TravelSegmentProps {
  duration: string;
  distance: string;
}

const TravelSegment: React.FC<TravelSegmentProps> = ({ duration, distance }) => {
  return (
    <div className="flex items-center gap-3 py-2 px-4 my-2">
      <div className="flex items-center gap-2 flex-1">
        <div className="size-8 rounded-full bg-gradient-to-br from-[#0095DA]/10 to-[#0095DA]/5 flex items-center justify-center">
          <svg className="w-4 h-4 text-[#0095DA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>
        <div className="flex-1 h-[1px] bg-gradient-to-r from-[#e4e7eb] via-[#bdbdbd] to-[#e4e7eb]" />
      </div>
      <div className="flex items-center gap-3 bg-white px-3 py-1.5 rounded-full border border-[#e4e7eb]">
        <div className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-[#828282]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-[12px] font-medium text-[#4f4f4f]">{duration}</span>
        </div>
        <span className="text-[#e4e7eb]">•</span>
        <div className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-[#828282]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          </svg>
          <span className="text-[12px] font-medium text-[#4f4f4f]">{distance} km</span>
        </div>
      </div>
    </div>
  );
};

interface CustomerWiseActivitiesProps {
  onBack: () => void;
  userName: string;
  userImage?: string;
  dateRangeSelection?: 'single' | 'multiple';
  dateRange?: { from: Date | undefined; to: Date | undefined };
  currentUser?: TeamMember;
  onUserChange?: (member: TeamMember) => void;
  teamContext?: TeamMember;
  activeDateFilter?: string;
  onDateFilterChange?: (label: string) => void;
  onCustomDateClick?: () => void;
  title?: string;
}

export const CustomerWiseActivities: React.FC<CustomerWiseActivitiesProps> = ({ 
    onBack, 
    userName, 
    userImage,
    dateRangeSelection = 'single',
    dateRange,
    currentUser,
    onUserChange,
    teamContext,
    activeDateFilter = 'Today',
    onDateFilterChange,
    onCustomDateClick,
    title = "Activity History"
}) => {
  const [activities, setActivities] = useState<CustomerActivity[]>([]);
  // const [loading, setLoading] = useState(true); // Removing loader
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'List' | 'Map'>('List');
  const [isSummaryExpanded, setIsSummaryExpanded] = useState(false);
  
  // Team Selection State
  const [isTeamDrawerOpen, setIsTeamDrawerOpen] = useState(false);
  
  // Sheet State
  const [selectedActivity, setSelectedActivity] = useState<CustomerActivity | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  
  // Day Started Sticky State - for single day
  const [isDayStartStuck, setIsDayStartStuck] = useState(false);
  const dayStartRef = React.useRef<HTMLDivElement>(null);
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  // Multi-day sticky state - track which day header is stuck
  const [stuckDayKey, setStuckDayKey] = useState<string | null>(null);
  const dayStartRefs = React.useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Detect when Day Started becomes sticky using scroll position
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer || !dayStartRef.current) return;

    const handleScroll = () => {
      if (!dayStartRef.current) return;
      
      const rect = dayStartRef.current.getBoundingClientRect();
      const headerHeight = 54; // Header is 54px tall
      
      // Element is stuck when its top position is at or very close to the header bottom
      const isStuck = rect.top <= headerHeight + 1;
      setIsDayStartStuck(isStuck);
    };

    scrollContainer.addEventListener('scroll', handleScroll);
    // Check initial state
    handleScroll();

    return () => {
      scrollContainer.removeEventListener('scroll', handleScroll);
    };
  }, [activities.length]);

  // Multi-day sticky detection
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const handleMultiDayScroll = () => {
      const headerHeight = 54;
      let foundStuckDay: string | null = null;

      // Check each day header
      Object.entries(dayStartRefs.current).forEach(([dateKey, ref]) => {
        if (!ref) return;
        const rect = ref.getBoundingClientRect();
        
        // Check if this header is stuck at the top
        if (rect.top <= headerHeight + 1 && rect.bottom > headerHeight) {
          foundStuckDay = dateKey;
        }
      });

      setStuckDayKey(foundStuckDay);
    };

    scrollContainer.addEventListener('scroll', handleMultiDayScroll);
    handleMultiDayScroll();

    return () => {
      scrollContainer.removeEventListener('scroll', handleMultiDayScroll);
    };
  }, [activities.length]);

  // Smart Data Generation
  const generateSmartActivities = (range: { from: Date | undefined, to: Date | undefined }) => {
    if (!range.from || !range.to) return [];
    
    let days: Date[] = []
    try {
        if (range.from.toDateString() === range.to.toDateString()) {
            days = [range.from];
        } else {
            days = eachDayOfInterval({ start: range.from, end: range.to });
        }
    } catch (e) {
        days = [new Date()];
    }

    // Limit to reasonable amount for demo if range is huge (e.g. max 45 days)
    if (days.length > 45) days = days.slice(days.length - 45);

    let allActivities: CustomerActivity[] = [];
    
    // Create a stable seed based on username to ensure different users have different data
    const userSeed = userName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    
    days.forEach((day, dayIdx) => {
        // REALISTIC TIMING: Day starts at 10:00 AM (600 minutes from midnight)
        let currentTimeMinutes = 600; // 10:00 AM
        
        // First customer: 30 min travel from day start
        const travelToFirstCustomer = 30;
        currentTimeMinutes += travelToFirstCustomer;
        
        // Daily variation based on day index and user
        const daySeed = day.getDate() + dayIdx + userSeed; 
        const numActivities = 5 + (daySeed % 3); // 5 to 7 customers per day for 10 AM - 7 PM schedule
        
        // Use a rotating subset of templates so days look different
        const startIndex = dayIdx % ACTIVITY_TEMPLATES.length;
        
        for (let i = 0; i < numActivities; i++) {
            const templateIndex = (startIndex + i) % ACTIVITY_TEMPLATES.length;
            const template = ACTIVITY_TEMPLATES[templateIndex];
            
            // Clone and modify
            const act: CustomerActivity = { ...template };
            act.id = `${day.getTime()}-${i}`;
            act.timestamp = day.toISOString();
            
            // Check-in time
            const checkInHour = Math.floor(currentTimeMinutes / 60);
            const checkInMin = currentTimeMinutes % 60;
            const checkInIsPM = checkInHour >= 12;
            const checkInDisplayHour = checkInHour > 12 ? checkInHour - 12 : (checkInHour === 0 ? 12 : checkInHour);
            act.checkInTime = `${checkInDisplayHour}:${checkInMin.toString().padStart(2, '0')} ${checkInIsPM ? 'PM' : 'AM'}`;
            
            // REALISTIC VISIT DURATION: 20-35 minutes per customer
            const visitDuration = 20 + Math.floor(Math.random() * 16); // 20-35 minutes
            currentTimeMinutes += visitDuration;
            
            // Check-out time
            const checkOutHour = Math.floor(currentTimeMinutes / 60);
            const checkOutMin = currentTimeMinutes % 60;
            const checkOutIsPM = checkOutHour >= 12;
            const checkOutDisplayHour = checkOutHour > 12 ? checkOutHour - 12 : (checkOutHour === 0 ? 12 : checkOutHour);
            act.checkOutTime = `${checkOutDisplayHour}:${checkOutMin.toString().padStart(2, '0')} ${checkOutIsPM ? 'PM' : 'AM'}`;
            
            act.isGpsVerified = true;
            act.status = i % 5 === 0 ? 'Jump' : 'Scheduled';
            
            // Randomly assign activity types to make data look real
            const typeSeed = (daySeed + i) % 10;
            if (typeSeed < 4) act.activityType = 'Order';
            else if (typeSeed < 6) act.activityType = 'Payment';
            else if (typeSeed < 7) act.activityType = 'Dispatch';
            else if (typeSeed < 8) act.activityType = 'Return';
            else if (typeSeed < 9) act.activityType = 'Stock Check';
            else act.activityType = 'Visit';
            
            // Calculate stable travel distance for this activity
            if (i === 0) {
              // First activity of the day - travel from day start
              act.travelDistanceToHere = (2 + (daySeed % 6) * 1.0).toFixed(1); // 2.0 to 8.0 km based on day seed
            } else {
              // Travel from previous customer - use activity index for variation
              act.travelDistanceToHere = (2 + ((daySeed + i) % 6) * 1.0).toFixed(1); // 2.0 to 8.0 km
            }

            allActivities.push(act);
            
            // REALISTIC TRAVEL TIME to next customer: 15-25 minutes (except for last customer)
            if (i < numActivities - 1) {
                const travelTime = 15 + Math.floor(Math.random() * 11); // 15-25 minutes
                currentTimeMinutes += travelTime;
            }
        }
        
        // Day should end around 7:00 PM (1140 minutes = 7:00 PM)
        // Our schedule naturally ends between 6:30-7:30 PM with 5-7 customers
    });

    return allActivities.sort((a, b) => new Date(a.timestamp!).getTime() - new Date(b.timestamp!).getTime());
  };

  // Effect to generate data when date range changes
  useEffect(() => {
      // Immediate data generation - no loading state
      if (dateRange?.from && dateRange?.to) {
          const smartData = generateSmartActivities(dateRange);
          setActivities(smartData);
      } else {
          // Fallback to today
          const today = new Date();
          const smartData = generateSmartActivities({ from: today, to: today });
          setActivities(smartData);
      }
      // Instant data generation for demo
  }, [dateRange, userName]);

  const handleCheckIn = async (id: string) => {
    setUpdatingId(id);
    // Simulate API call
    setTimeout(() => {
        setActivities(prev => prev.map(act => {
            if (act.id === id) {
                const now = new Date();
                const hour = now.getHours();
                const isPM = hour >= 12;
                const displayHour = hour > 12 ? hour - 12 : hour;
                const min = now.getMinutes().toString().padStart(2, '0');
                return {
                    ...act,
                    checkInTime: `${displayHour}:${min} ${isPM ? 'PM' : 'AM'}`
                };
            }
            return act;
        }));
        setUpdatingId(null);
    }, 800);
  };

  // Applied Filter States
  const [appliedCustomerFilters, setAppliedCustomerFilters] = useState<Record<string, string[]>>({});
  const [appliedActivityFilters, setAppliedActivityFilters] = useState<string[]>([]);

  // Draft Filter States
  const [draftCustomerFilters, setDraftCustomerFilters] = useState<Record<string, string[]>>({});
  const [draftActivityFilters, setDraftActivityFilters] = useState<string[]>([]);
  
  const [isCustomerFilterOpen, setIsCustomerFilterOpen] = useState(false);
  const [isActivityFilterOpen, setIsActivityFilterOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('Subtype');

  const isMapViewAvailable = dateRangeSelection === 'single';

  // Sync Draft with Applied
  useEffect(() => {
    if (isCustomerFilterOpen) {
        setDraftCustomerFilters(JSON.parse(JSON.stringify(appliedCustomerFilters)));
    }
  }, [isCustomerFilterOpen, appliedCustomerFilters]);

  useEffect(() => {
    if (isActivityFilterOpen) {
        setDraftActivityFilters([...appliedActivityFilters]);
    }
  }, [isActivityFilterOpen, appliedActivityFilters]);

  // Filter Logic Helpers
  const toggleDraftCustomerFilter = (category: string, value: string) => {
    setDraftCustomerFilters(prev => {
        const current = prev[category] || [];
        const updated = current.includes(value) 
            ? current.filter(item => item !== value)
            : [...current, value];
        return { ...prev, [category]: updated };
    });
  };

  const toggleDraftActivityFilter = (value: string) => {
    setDraftActivityFilters(prev => 
        prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
    );
  };

  const resetDraftCustomerFilters = () => setDraftCustomerFilters({});
  const resetDraftActivityFilters = () => setDraftActivityFilters([]);

  const applyCustomerFilters = () => {
    setAppliedCustomerFilters(draftCustomerFilters);
    setIsCustomerFilterOpen(false);
  };

  const applyActivityFilters = () => {
    setAppliedActivityFilters(draftActivityFilters);
    setIsActivityFilterOpen(false);
  };

  // Main Filtering & Sorting Logic
  const filteredActivities = activities
    .filter(activity => {
        // 1. Date Filter - IMPORTANT: Check date first
        if (activeDateFilter === 'Yesterday') {
            // Return empty for yesterday (no activities)
            return false;
        }
        
        // 2. Search Query
        const matchesSearch = !searchQuery || 
                              (activity.customerName && activity.customerName.toLowerCase().includes(searchQuery.toLowerCase())) || 
                              (activity.address && activity.address.toLowerCase().includes(searchQuery.toLowerCase())) ||
                              (activity.activityName && activity.activityName.toLowerCase().includes(searchQuery.toLowerCase()));
        
        // 3. Customer Filters (skip for non-customer activities)
        let matchesCustomerFilters = true;
        if (!activity.isNonCustomerActivity) {
          const filterCategories = Object.keys(appliedCustomerFilters);
          
          if (filterCategories.length > 0) {
              matchesCustomerFilters = filterCategories.every(category => {
                  const selectedValues = appliedCustomerFilters[category];
                  if (!selectedValues || selectedValues.length === 0) return true;

                  switch(category) {
                      case 'Subtype': return activity.subtype ? selectedValues.includes(activity.subtype) : false;
                      case 'Class': return activity.customerClass ? selectedValues.includes(activity.customerClass) : false;
                      case 'Chain': return activity.chain ? selectedValues.includes(activity.chain) : false;
                      case 'Stage': return activity.stage ? selectedValues.includes(activity.stage) : false;
                      case 'Route': return activity.route ? selectedValues.includes(activity.route) : false;
                      default: return true;
                  }
              });
          }
        }

        // 4. Activity Filters
        let matchesActivityFilters = true;
        if (appliedActivityFilters.length > 0) {
            matchesActivityFilters = appliedActivityFilters.includes(activity.activityType);
        }

        return matchesSearch && matchesCustomerFilters && matchesActivityFilters;
    })
    .sort((a, b) => {
        // Sort by timestamp chronologically (oldest first, newest last)
        if (!a.timestamp || !b.timestamp) return 0;
        return new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
    });

  const activeCustomerFilterCount = Object.values(appliedCustomerFilters).flat().length;
  const activeActivityFilterCount = appliedActivityFilters.length;

  // Helper to group activities by date
  const groupActivitiesByDate = (activities: CustomerActivity[]) => {
    const groups: { [key: string]: CustomerActivity[] } = {};
    activities.forEach(activity => {
      if (!activity.timestamp) return;
      const dateKey = new Date(activity.timestamp).toDateString();
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(activity);
    });
    return groups;
  };

  // Helper function to calculate travel info between activities
  const calculateTravelInfo = (fromTime: string, toTime: string): { duration: string; distance: string } => {
    const parseTime = (timeStr: string) => {
      const [time, period] = timeStr.split(' ');
      let [hours, minutes] = time.split(':').map(Number);
      if (period === 'PM' && hours !== 12) hours += 12;
      if (period === 'AM' && hours === 12) hours = 0;
      return hours * 60 + minutes;
    };

    const fromMin = parseTime(fromTime);
    const toMin = parseTime(toTime);
    const travelMinutes = toMin - fromMin;

    // Calculate stable distance based on travel duration (not random)
    // More travel time = more distance (roughly 0.3 km per minute)
    const distance = (2 + (travelMinutes * 0.25)).toFixed(1);

    return {
      duration: `${travelMinutes} min`,
      distance: distance
    };
  };

  const calculateDayStats = (dayActivities: CustomerActivity[]) => {
    let totalDistance = 0;
    let totalJointCalls = 0;
    
    dayActivities.forEach((activity, index) => {
      // 1. Distance to first customer (from Day Start)
      if (index === 0) {
         const firstDist = parseFloat(activity.travelDistanceToHere || "3.5");
         totalDistance += isNaN(firstDist) ? 0 : firstDist;
      } 
      
      // 2. Distance between customers
      const nextActivity = dayActivities[index + 1];
      if (nextActivity && activity.checkOutTime && nextActivity.checkInTime) {
         const travelInfo = calculateTravelInfo(activity.checkOutTime, nextActivity.checkInTime);
         const dist = parseFloat(travelInfo.distance);
         totalDistance += isNaN(dist) ? 0 : dist;
      }

      // 3. Count joint calls
      if (activity.jointCallWith && activity.jointCallWith.length > 0) {
        totalJointCalls++;
      }
    });

    return {
       totalDistance: totalDistance.toFixed(1),
       totalJointCalls: totalJointCalls
    };
  };

  const calculateSummaryStats = (activities: CustomerActivity[]) => {
    const orders = activities.filter(a => a.activityType === 'Order');
    const payments = activities.filter(a => a.activityType === 'Payment');
    const dispatches = activities.filter(a => a.activityType === 'Dispatch');
    const returns = activities.filter(a => a.activityType === 'Return');

    // More realistic mock logic: sum up some internal values if they existed, 
    // but for now we'll use count * average
    const noOfOrders = orders.length;
    const totalOrderValue = noOfOrders * 12450;
    const noOfDispatches = dispatches.length || Math.floor(noOfOrders * 0.7);
    const totalDispatchValue = noOfDispatches * 11800;
    const noOfReturns = returns.length || Math.floor(noOfOrders * 0.05);
    const totalReturnsValue = noOfReturns * 4200;
    const netSales = totalOrderValue - totalReturnsValue;
    const noOfPayments = payments.length;
    const paymentCollected = noOfPayments * 9500;

    const formatCurrency = (val: number) => {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      }).format(val);
    };

    return {
      noOfOrders,
      totalOrderValue: formatCurrency(totalOrderValue),
      noOfDispatches,
      totalDispatchValue: formatCurrency(totalDispatchValue),
      noOfReturns,
      totalReturnsValue: formatCurrency(totalReturnsValue),
      netSales: formatCurrency(netSales),
      noOfPayments,
      paymentCollected: formatCurrency(paymentCollected)
    };
  };

  const summary = calculateSummaryStats(filteredActivities);

  return (
    <motion.div 
        className="flex-1 flex flex-col bg-[#f9f9f9] overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
    >
      {/* Header - Fixed/Sticky approach simplified for performance */}
      <header className="h-[54px] shrink-0 bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center justify-between px-4 z-50 relative">
        <div className="flex items-center">
            <button onClick={onBack} className="p-1 -ml-1 hover:bg-gray-100 active:bg-gray-200 active:scale-95 rounded-full transition-all touch-manipulation">
               <X className="w-6 h-6 text-[#505D72]" />
            </button>
            <h1 className="font-medium text-[#4f4f4f] text-[18px] ml-4 truncate max-w-[200px]">{title}</h1>
        </div>
        
      </header>

      {/* Scrollable Content */}
      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto overscroll-none" style={{ WebkitOverflowScrolling: 'touch', transform: 'translateZ(0)' }}>
        {/* Search & Filter Section */}
        <div className="bg-[#f9f9f9] pt-1 pb-0">
             <div className="bg-[#f9f9f9] pb-1 px-4 pt-1">
                 {/* Search Input */}
                 <div className="relative mb-2">
                     <div className="bg-white border border-[#e4e7eb] rounded-[10px] h-[50px] flex items-center px-4 hover:border-[#bdbdbd] transition-colors focus-within:border-[#0095DA] focus-within:ring-1 focus-within:ring-[#0095DA]">
                         <Search className="w-4 h-4 text-[#bdbdbd] mr-2" />
                         <input 
                            type="text" 
                            placeholder="Search customer..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-transparent outline-none text-[14px] text-[#4f4f4f] placeholder:text-[#bdbdbd]"
                         />
                     </div>
                 </div>

                 {/* Alert Banner - payment pending for dispatches */}
                 <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={() => {
                        toast.info("Payments pending", {
                            description: "3 out of 5 dispatched orders require payment collection."
                        });
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="mb-2 bg-[#EDD99A] border border-[#E2B93B] rounded-lg flex items-center cursor-pointer hover:bg-[#E8CE8F] active:bg-[#E2C184] transition-colors p-[12px] gap-2 shadow-sm relative overflow-hidden"
                 >
                    {/* Pulsing glow effect */}
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-[#E2B93B]/20 to-transparent"
                        animate={{
                            x: ['-100%', '200%'],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            repeatDelay: 1,
                            ease: "easeInOut"
                        }}
                    />
                    
                    {/* Alert icon with pulse */}
                    <motion.svg 
                        className="w-4 h-4 text-[#1a1a1a] flex-shrink-0 relative z-10" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        animate={{
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            repeatDelay: 0.5,
                        }}
                    >
                        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                        <path d="M12 8v4" />
                        <path d="M12 16h.01" />
                    </motion.svg>
                    <p className="text-[#1a1a1a] font-normal text-[12px] relative z-10">
                        <span className="font-semibold">5 Dispatches</span> done, <span className="font-semibold">3 Payments</span> not marked
                    </p>
                 </motion.div>
             </div>
        </div>

        {/* Summary Card - Detailed Stats */}
<div className="px-4 pb-4 pt-1">
    <div className="bg-white rounded-xl p-4 border border-[#e4e7eb] shadow-sm">
        <div className="grid grid-cols-2 gap-3">
            {/* Total Calls */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-[#FAFAFA] border border-[#f0f0f0]">
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0 border border-[#e4e7eb] shadow-sm">
                    <LogIn className="w-5 h-5 text-[#828282]" />
                </div>
                <div className="flex flex-col">
                    <span className="text-[#828282] text-[10px] uppercase font-bold tracking-wider leading-none mb-1">Total Calls</span>
                    <span className="text-[#4f4f4f] text-[18px] font-bold leading-none">
                        {filteredActivities.filter(a => !a.isNonCustomerActivity).length}
                    </span>
                </div>
            </div>

            {/* Productive Calls */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-[#FAFAFA] border border-[#f0f0f0]">
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0 border border-[#e4e7eb] shadow-sm">
                    <div className="size-5">
                      <ProductiveIcon />
                    </div>
                </div>
                <div className="flex flex-col">
                    <span className="text-[#828282] text-[10px] uppercase font-bold tracking-wider leading-none mb-1">Productive</span>
                    <span className="text-[#4f4f4f] text-[18px] font-bold leading-none">
                        {filteredActivities.filter(a => !a.isNonCustomerActivity && (a.activityType === 'Order' || a.activityType === 'Payment')).length}
                    </span>
                </div>
            </div>

            {/* No of Orders */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-[#FAFAFA] border border-[#f0f0f0]">
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0 border border-[#e4e7eb] shadow-sm">
                    <ShoppingCart className="w-5 h-5 text-[#828282]" />
                </div>
                <div className="flex flex-col">
                    <span className="text-[#828282] text-[10px] uppercase font-bold tracking-wider leading-none mb-1">Orders</span>
                    <span className="text-[#4f4f4f] text-[18px] font-bold leading-none">{summary.noOfOrders}</span>
                </div>
            </div>

            {/* Total Order Value */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-[#FAFAFA] border border-[#f0f0f0]">
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0 border border-[#e4e7eb] shadow-sm">
                    <ArrowUpRight className="w-5 h-5 text-[#828282]" />
                </div>
                <div className="flex flex-col">
                    <span className="text-[#828282] text-[10px] uppercase font-bold tracking-wider leading-none mb-1 text-nowrap">Order Value</span>
                    <span className="text-[#4f4f4f] text-[18px] font-bold leading-none">{summary.totalOrderValue}</span>
                </div>
            </div>

            {/* No of Dispatches */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-[#FAFAFA] border border-[#f0f0f0]">
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0 border border-[#e4e7eb] shadow-sm">
                    <Truck className="w-5 h-5 text-[#828282]" />
                </div>
                <div className="flex flex-col">
                    <span className="text-[#828282] text-[10px] uppercase font-bold tracking-wider leading-none mb-1">Dispatches</span>
                    <span className="text-[#4f4f4f] text-[18px] font-bold leading-none">{summary.noOfDispatches}</span>
                </div>
            </div>

            {/* Total Dispatch Value */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-[#FAFAFA] border border-[#f0f0f0]">
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0 border border-[#e4e7eb] shadow-sm">
                    <PackageCheck className="w-5 h-5 text-[#828282]" />
                </div>
                <div className="flex flex-col">
                    <span className="text-[#828282] text-[10px] uppercase font-bold tracking-wider leading-none mb-1 text-nowrap">Dispatch Value</span>
                    <span className="text-[#4f4f4f] text-[18px] font-bold leading-none">{summary.totalDispatchValue}</span>
                </div>
            </div>

            {/* Expanded items */}
            {isSummaryExpanded && (
                <>
                    {/* No of Returns */}
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-[#FAFAFA] border border-[#f0f0f0]">
                        <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0 border border-[#e4e7eb] shadow-sm">
                            <RotateCcw className="w-5 h-5 text-[#828282]" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[#828282] text-[10px] uppercase font-bold tracking-wider leading-none mb-1">Returns</span>
                            <span className="text-[#4f4f4f] text-[18px] font-bold leading-none">{summary.noOfReturns}</span>
                        </div>
                    </div>

                    {/* Return Value */}
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-[#FAFAFA] border border-[#f0f0f0]">
                        <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0 border border-[#e4e7eb] shadow-sm">
                            <Undo2 className="w-5 h-5 text-[#828282]" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[#828282] text-[10px] uppercase font-bold tracking-wider leading-none mb-1 text-nowrap">Return Value</span>
                            <span className="text-[#4f4f4f] text-[18px] font-bold leading-none">{summary.totalReturnsValue}</span>
                        </div>
                    </div>

                    {/* Payments */}
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-[#FAFAFA] border border-[#f0f0f0]">
                        <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0 border border-[#e4e7eb] shadow-sm">
                            <Wallet className="w-5 h-5 text-[#828282]" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[#828282] text-[10px] uppercase font-bold tracking-wider leading-none mb-1">Payments</span>
                            <span className="text-[#4f4f4f] text-[18px] font-bold leading-none">{summary.noOfPayments}</span>
                        </div>
                    </div>

                    {/* Collected */}
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-[#FAFAFA] border border-[#f0f0f0]">
                        <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0 border border-[#e4e7eb] shadow-sm">
                            <HandCoins className="w-5 h-5 text-[#828282]" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[#828282] text-[10px] uppercase font-bold tracking-wider leading-none mb-1 text-nowrap">Collected</span>
                            <span className="text-[#4f4f4f] text-[18px] font-bold leading-none">{summary.paymentCollected}</span>
                        </div>
                    </div>

                    {/* Net Sales */}
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] col-span-2">
                        <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0 border border-[#BBF7D0] shadow-sm">
                            <TrendingUp className="w-5 h-5 text-[#16A34A]" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[#16A34A] text-[10px] uppercase font-bold tracking-wider leading-none mb-1">Net Sales</span>
                            <span className="text-[#16A34A] text-[18px] font-bold leading-none">{summary.netSales}</span>
                        </div>
                    </div>
                </>
            )}
        </div>

        {/* View All / Collapse Toggle */}
        <button 
            onClick={() => setIsSummaryExpanded(!isSummaryExpanded)}
            className="w-full mt-4 py-2 border-t border-gray-100 flex items-center justify-center gap-1.5 text-[13px] font-medium text-[#0095DA] hover:bg-gray-50 active:bg-gray-100 transition-colors"
        >
            {isSummaryExpanded ? (
                <>
                    <span>Collapse Summary</span>
                    <ChevronDown className="w-4 h-4 rotate-180" />
                </>
            ) : (
                <>
                    <span>View All Summary</span>
                    <ChevronDown className="w-4 h-4" />
                </>
            )}
        </button>
    </div>
</div>

{/* Filters Container - Now below summary */}
<div className="px-4 pb-2">
    <div className="flex flex-wrap items-center gap-2 py-2">
            {/* Team Selection */}
            {teamContext?.type === 'manager' && onUserChange && (
                <button 
                    onClick={() => setIsTeamDrawerOpen(true)}
                    className="h-[32px] rounded-[10px] px-3 bg-white border border-[#e4e7eb] flex items-center gap-2 hover:bg-gray-50 active:bg-gray-100 transition-all active:scale-95 touch-manipulation whitespace-nowrap"
                >
                    <div className="w-4 h-4 rounded-full bg-[#0095DA]/10 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#0095DA]"></div>
                    </div>
                    <span className="text-[12px] font-medium text-[#4f4f4f]">{userName}</span>
                    <ChevronDown className="w-3 h-3 text-[#828282]" />
                </button>
            )}

            {/* Date Filter */}
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <button className="h-[32px] rounded-[10px] px-3 bg-white border border-[#e4e7eb] flex items-center gap-2 hover:bg-gray-50 active:bg-gray-100 transition-all active:scale-95 touch-manipulation whitespace-nowrap">
                        <CalendarIcon className="w-3.5 h-3.5 text-[#666]" />
                        <span className="text-[12px] font-medium text-[#4f4f4f]">{activeDateFilter}</span>
                        <ChevronDown className="w-3 h-3 text-[#828282]" />
                    </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-[140px] rounded-xl shadow-lg border-gray-100">
                    {['Today', 'Yesterday'].map((filter) => (
                        <DropdownMenuItem 
                            key={filter}
                            onClick={() => onDateFilterChange?.(filter as any)}
                            className={`text-[12px] px-2.5 py-1 cursor-pointer focus:bg-gray-50 ${activeDateFilter === filter ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                        >
                            {filter}
                        </DropdownMenuItem>
                    ))}
                    <DropdownMenuItem 
                        onClick={() => onCustomDateClick?.()}
                        className={`text-[12px] px-2.5 py-1 cursor-pointer focus:bg-gray-50 ${!['Today', 'Yesterday'].includes(activeDateFilter || '') ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                    >
                        Custom
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            {/* Customers Filter */}
            <ResponsiveModal open={isCustomerFilterOpen} onOpenChange={setIsCustomerFilterOpen}>
                <ResponsiveModalTrigger asChild>
                    <button className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-all whitespace-nowrap touch-manipulation active:scale-95 ${
                        activeCustomerFilterCount > 0
                        ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095DA] active:bg-[rgba(0,149,218,0.2)]' 
                        : 'bg-white border border-[#e4e7eb] hover:bg-gray-50 active:bg-gray-100'
                    }`}>
                        <div className={`w-3.5 h-3.5 ${activeCustomerFilterCount > 0 ? '[--fill-0:#0095da]' : '[--fill-0:#666]'}`}>
                            <FilterIcon />
                        </div>
                        <span className={`text-[12px] font-medium ${
                            activeCustomerFilterCount > 0 ? 'text-[#0095DA]' : 'text-[#4f4f4f]'
                        }`}>
                            Customers {activeCustomerFilterCount > 0 && `(${activeCustomerFilterCount})`}
                        </span>
                    </button>
                </ResponsiveModalTrigger>
                <ResponsiveModalContent className="h-[75vh]">
                    <ResponsiveModalHeader className="border-b border-gray-100 pb-4">
                        <ResponsiveModalTitle className="text-center text-[16px] font-semibold text-[#4f4f4f]">Filter Customers</ResponsiveModalTitle>
                        <ResponsiveModalDescription className="text-center hidden">Filter by attributes</ResponsiveModalDescription>
                    </ResponsiveModalHeader>
                    <div className="flex flex-1 h-full overflow-hidden">
                        {/* Left Sidebar: Categories */}
                        <div className="w-[35%] bg-[#F7F8F9] border-r border-gray-200 overflow-y-auto">
                            {Object.keys(CUSTOMER_FILTERS_DATA).map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setActiveCategory(category)}
                                    className={`w-full text-left px-4 py-4 text-[13px] font-medium transition-colors border-l-4 ${
                                        activeCategory === category
                                            ? 'bg-white text-[#0095DA] border-[#0095DA]'
                                            : 'text-[#666] hover:bg-gray-100 border-transparent'
                                    }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span>{category}</span>
                                        {(draftCustomerFilters[category]?.length || 0) > 0 && (
                                            <span className="text-[10px] bg-[#0095DA] text-white size-5 flex items-center justify-center rounded-full ml-1">
                                                {draftCustomerFilters[category].length}
                                            </span>
                                        )}
                                    </div>
                                </button>
                            ))}
                        </div>
                        {/* Right Side: Options */}
                        <div className="w-[65%] bg-white p-4 overflow-y-auto">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-[14px] font-semibold text-[#4f4f4f]">{activeCategory}</h3>
                                {draftCustomerFilters[activeCategory]?.length > 0 && (
                                    <button 
                                        onClick={() => setDraftCustomerFilters(prev => ({ ...prev, [activeCategory]: [] }))}
                                        className="text-[12px] text-[#0095DA] font-medium hover:underline"
                                    >
                                        Clear
                                    </button>
                                )}
                            </div>
                            <div className="space-y-3">
                                {CUSTOMER_FILTERS_DATA[activeCategory].map((option) => {
                                    const isSelected = draftCustomerFilters[activeCategory]?.includes(option);
                                    return (
                                        <div key={option} className="flex items-center justify-between py-2 cursor-pointer group active:bg-gray-100 active:scale-[0.98] transition-all touch-manipulation" onClick={() => toggleDraftCustomerFilter(activeCategory, option)}>
                                            <label className="text-[14px] text-[#4f4f4f] cursor-pointer select-none flex-1">
                                                {option}
                                            </label>
                                            <div className={`size-5 rounded border flex items-center justify-center transition-colors ${
                                                isSelected ? 'bg-[#0095DA] border-[#0095DA]' : 'border-gray-300 bg-white group-hover:border-[#0095DA]'
                                            }`}>
                                                {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                    <ResponsiveModalFooter className="border-t border-gray-100 p-4 bg-white">
                        <div className="flex gap-3 w-full">
                            <Button 
                                variant="outline" 
                                onClick={resetDraftCustomerFilters}
                                className="flex-1 h-[50px] text-[#828282] border-[#e4e7eb] hover:bg-gray-50 rounded-[10px] text-[16px]"
                            >
                                Reset
                            </Button>
                            <Button 
                                onClick={applyCustomerFilters}
                                className="flex-1 h-[50px] bg-[#0095DA] hover:bg-[#0086c4] text-white rounded-[10px] text-[16px]"
                            >
                                Apply {Object.values(draftCustomerFilters).flat().length > 0 ? `(${Object.values(draftCustomerFilters).flat().length})` : ''}
                            </Button>
                        </div>
                    </ResponsiveModalFooter>
                </ResponsiveModalContent>
            </ResponsiveModal>
            
            {/* Activities Filter */}
            <ResponsiveModal open={isActivityFilterOpen} onOpenChange={setIsActivityFilterOpen}>
                <ResponsiveModalTrigger asChild>
                    <button className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-all active:scale-95 touch-manipulation whitespace-nowrap ${
                        activeActivityFilterCount > 0
                        ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095DA] active:bg-[rgba(0,149,218,0.15)]' 
                        : 'bg-white border border-[#e4e7eb] hover:bg-gray-50 active:bg-gray-100'
                    }`}>
                        <div className={`w-3.5 h-3.5 ${activeActivityFilterCount > 0 ? '[--fill-0:#0095da]' : '[--fill-0:#666]'}`}>
                            <FilterIcon />
                        </div>
                        <span className={`text-[12px] font-medium ${
                            activeActivityFilterCount > 0 ? 'text-[#0095DA]' : 'text-[#4f4f4f]'
                        }`}>
                            Activities {activeActivityFilterCount > 0 && `(${activeActivityFilterCount})`}
                        </span>
                    </button>
                </ResponsiveModalTrigger>
                <ResponsiveModalContent>
                    <ResponsiveModalHeader className="border-b border-gray-100 pb-4">
                        <ResponsiveModalTitle className="text-center text-[16px] font-semibold text-[#4f4f4f]">Filter Activities</ResponsiveModalTitle>
                        <ResponsiveModalDescription className="text-center hidden">Select activities</ResponsiveModalDescription>
                    </ResponsiveModalHeader>
                    <div className="p-4 space-y-3 max-h-[60vh] overflow-y-auto">
                        {ACTIVITY_TYPES.map((type) => {
                            const isSelected = draftActivityFilters.includes(type);
                            return (
                                <div 
                                    key={type} 
                                    className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all active:scale-[0.98] touch-manipulation ${
                                        isSelected 
                                        ? 'bg-[rgba(0,149,218,0.05)] border-[#0095DA] active:bg-[rgba(0,149,218,0.1)]' 
                                        : 'border-[#f0f0f0] hover:bg-gray-50 active:bg-gray-100'
                                    }`}
                                    onClick={() => toggleDraftActivityFilter(type)}
                                >
                                    <span className={`text-[14px] font-medium ${isSelected ? 'text-[#0095DA]' : 'text-[#4f4f4f]'}`}>
                                        {type}
                                    </span>
                                    <div className={`size-5 rounded border flex items-center justify-center transition-colors ${
                                        isSelected ? 'bg-[#0095DA] border-[#0095DA]' : 'border-gray-300 bg-white'
                                    }`}>
                                        {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    <ResponsiveModalFooter className="border-t border-gray-100 p-4">
                        <div className="flex gap-3 w-full">
                            <Button 
                                variant="outline" 
                                onClick={resetDraftActivityFilters}
                                className="flex-1 h-[50px] text-[#828282] border-[#e4e7eb] hover:bg-gray-50 rounded-[10px] text-[16px]"
                            >
                                Reset
                            </Button>
                            <Button 
                                onClick={applyActivityFilters}
                                className="flex-1 h-[50px] bg-[#0095DA] hover:bg-[#0086c4] text-white rounded-[10px] text-[16px]"
                            >
                                Apply {draftActivityFilters.length > 0 ? `(${draftActivityFilters.length})` : ''}
                            </Button>
                        </div>
                    </ResponsiveModalFooter>
                </ResponsiveModalContent>
            </ResponsiveModal>

            {/* Map View Toggle */}
            {isMapViewAvailable && (
                <button 
                    onClick={() => setViewMode(viewMode === 'List' ? 'Map' : 'List')}
                    className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 border transition-all active:scale-95 touch-manipulation whitespace-nowrap ${
                        viewMode === 'Map' 
                        ? 'bg-[rgba(0,149,218,0.1)] border-[#0095DA]' 
                        : 'bg-white border-[#e4e7eb] hover:bg-gray-50'
                    }`}
                >
                    <Map className={`w-3.5 h-3.5 ${viewMode === 'Map' ? 'text-[#0095DA]' : 'text-[#666]'}`} />
                    <span className={`text-[12px] font-medium ${viewMode === 'Map' ? 'text-[#0095DA]' : 'text-[#4f4f4f]'}`}>
                        Map
                    </span>
                    {viewMode === 'Map' && <X className="w-3 h-3 text-[#0095DA]" />}
                </button>
            )}
    </div>
</div>

        {/* Content */}
        {viewMode === 'List' ? (
          <div className="px-4 pb-4 animate-in fade-in duration-500">
            {filteredActivities.length > 0 ? (
                <>
                {/* SINGLE DAY VIEW */}
                {dateRangeSelection === 'single' && dateRange?.from && dateRange?.to && 
                 dateRange.from.toDateString() === dateRange.to.toDateString() ? (
                  <div className="space-y-3">
                    {/* Day Start - Sticky for single day */}
                    <div 
                        ref={dayStartRef}
                        className={`sticky top-0 z-30 px-4 py-3 rounded-[10px] border border-[#3BBC64]/30 bg-gradient-to-r from-[#3BBC64]/10 to-transparent backdrop-blur-sm transition-all duration-700 ease-out ${
                          isDayStartStuck
                            ? '!-mx-4 !rounded-none !border-none !bg-[#e8f5e9] !shadow-[0_4px_12px_rgba(0,0,0,0.08)]'
                            : ''
                        }`}
                    >
                      <div className="flex items-center justify-between transition-all duration-700">
                        <div className="flex items-center gap-3">
                          <div className={`size-10 rounded-full border-2 flex items-center justify-center transition-all duration-700 ${
                            isDayStartStuck ? 'border-[#3BBC64] bg-white' : 'border-[#3BBC64] bg-white'
                          }`}>
                            <svg className={`w-5 h-5 transition-colors duration-700 ${
                              isDayStartStuck ? 'text-[#3BBC64]' : 'text-[#3BBC64]'
                            }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                          </div>
                          <div>
                            <h3 className={`text-[14px] font-semibold transition-colors duration-700 ${
                              isDayStartStuck ? 'text-[#2e7d32]' : 'text-[#3BBC64]'
                            }`}>Day Started</h3>
                            <p className={`text-[12px] transition-colors duration-700 ${
                              isDayStartStuck ? 'text-[#5a5a5a]' : 'text-[#828282]'
                            }`}>{format(dateRange.from, 'EEEE, dd MMMM yyyy')}</p>
                          </div>
                        </div>
                        <div className="text-right flex flex-col items-end">
                          <p className={`text-[18px] font-bold transition-colors duration-700 leading-tight ${
                            isDayStartStuck ? 'text-[#2e7d32]' : 'text-[#4f4f4f]'
                          }`}>10:00 AM</p>
                          <p className={`text-[11px] transition-colors duration-700 mb-1 ${
                            isDayStartStuck ? 'text-[#5a5a5a]' : 'text-[#828282]'
                          }`}>Day start</p>
                          
                        </div>
                      </div>
                      
                      <div className={`mt-3 w-full py-1 rounded-full flex items-center justify-center gap-2 transition-all duration-700 ${
                          isDayStartStuck 
                            ? 'bg-transparent text-[#828282]' 
                            : 'bg-transparent text-[#828282]'
                      }`}>
                          <div className="flex items-center gap-1">
                              <span className="text-[12px] font-normal">Total Distance</span>
                              <Map className="w-3 h-3 opacity-60" />
                              <span className="text-[12px] font-medium">{calculateDayStats(filteredActivities).totalDistance} km</span>
                          </div>
                          <div className="w-[1px] h-2.5 bg-current opacity-15"></div>
                          <div className="flex items-center gap-1">
                              <span className="text-[12px] font-normal">Total Joint Calls</span>
                              <svg className="w-3 h-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                              </svg>
                              <span className="text-[12px] font-medium">{calculateDayStats(filteredActivities).totalJointCalls}</span>
                          </div>
                      </div>
                    </div>

                    {/* Activities for single day */}
                    {filteredActivities.map((activity, index) => {
                      const isFirstActivity = index === 0;
                      const isLastActivity = index === filteredActivities.length - 1;
                      const nextActivity = index < filteredActivities.length - 1 ? filteredActivities[index + 1] : null;
                      
                      // Helper function to get time from activity (either checkInTime or activityTime)
                      const getActivityStartTime = (act: CustomerActivity) => {
                        if (act.isNonCustomerActivity) return act.activityTime;
                        return act.checkInTime;
                      };
                      const getActivityEndTime = (act: CustomerActivity) => {
                        if (act.isNonCustomerActivity) return act.activityTime; // Non-customer activities are point-in-time
                        return act.checkOutTime;
                      };

                      let travelFromDayStart = null;
                      if (isFirstActivity) {
                        const startTime = getActivityStartTime(activity);
                        if (startTime) {
                          const distance = activity.travelDistanceToHere || "3.5";
                          travelFromDayStart = <TravelSegment duration="30 min" distance={distance} />;
                        }
                      }

                      let travelBetweenActivities = null;
                      if (!isLastActivity && nextActivity) {
                        const currentEndTime = getActivityEndTime(activity);
                        const nextStartTime = getActivityStartTime(nextActivity);
                        
                        if (currentEndTime && nextStartTime) {
                          const travelInfo = calculateTravelInfo(currentEndTime, nextStartTime);
                          travelBetweenActivities = <TravelSegment duration={travelInfo.duration} distance={travelInfo.distance} />;
                        }
                      }
                      
                      return (
                        <div key={activity.id}>
                          {travelFromDayStart}
                          {activity.isNonCustomerActivity ? (
                            <NonCustomerActivityCard 
                              activity={activity} 
                              onClick={() => {
                                toast.info(`${activity.activityName} clicked`, {
                                  description: `Completed at ${activity.activityTime}`
                                });
                              }}
                            />
                          ) : (
                            <CustomerCard 
                              activity={activity} 
                              onCheckIn={handleCheckIn}
                              isUpdating={updatingId === activity.id}
                              onClick={() => {
                                setSelectedActivity(activity);
                                setIsSheetOpen(true);
                              }}
                            />
                          )}
                          {travelBetweenActivities}
                        </div>
                      );
                    })}

                    {/* Day End */}
                    <div className="bg-gradient-to-r from-[#f58220]/10 to-transparent rounded-[10px] px-4 py-3 border border-[#f58220]/30">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="size-10 rounded-full border-2 border-[#f58220] bg-white flex items-center justify-center">
                            <svg className="w-5 h-5 text-[#f58220]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                            </svg>
                          </div>
                          <div>
                            <h3 className="text-[#f58220] text-[14px] font-semibold">Day Ended</h3>
                            <p className="text-[#828282] text-[12px]">{format(dateRange.to, 'EEEE, dd MMMM yyyy')}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-[#4f4f4f] text-[18px] font-bold">{filteredActivities[filteredActivities.length - 1]?.checkOutTime || '--:--'}</p>
                          <p className="text-[#828282] text-[11px]">Last check-out</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* MULTI-DAY VIEW */
                  <div className="space-y-6">
                    {Object.entries(groupActivitiesByDate(filteredActivities))
                      .sort(([dateA], [dateB]) => new Date(dateA).getTime() - new Date(dateB).getTime())
                      .map(([dateKey, dayActivities]) => {
                        const dayDate = new Date(dateKey);
                        const isStuck = stuckDayKey === dateKey;
                        return (
                          <div key={dateKey}>
                            {/* Day Start - Sticky for multi-day */}
                            <div 
                                ref={(el) => { dayStartRefs.current[dateKey] = el; }}
                                className={`sticky top-0 z-30 px-4 py-3 rounded-[10px] border border-[#3BBC64]/30 bg-gradient-to-r from-[#3BBC64]/10 to-transparent backdrop-blur-sm mb-3 transition-all duration-700 ease-out ${
                                  isStuck
                                    ? '!-mx-4 !rounded-none !border-none !bg-[#e8f5e9] !shadow-[0_4px_12px_rgba(0,0,0,0.08)]'
                                    : ''
                                }`}
                            >
                              <div className="flex items-center justify-between transition-all duration-700">
                                <div className="flex items-center gap-3">
                                  <div className={`size-10 rounded-full border-2 flex items-center justify-center transition-all duration-700 ${
                                    isStuck ? 'border-[#3BBC64] bg-white' : 'border-[#3BBC64] bg-white'
                                  }`}>
                                    <svg className={`w-5 h-5 transition-colors duration-700 ${
                                      isStuck ? 'text-[#3BBC64]' : 'text-[#3BBC64]'
                                    }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </svg>
                                  </div>
                                  <div>
                                    <h3 className={`text-[14px] font-semibold transition-colors duration-700 ${
                                      isStuck ? 'text-[#2e7d32]' : 'text-[#3BBC64]'
                                    }`}>Day Started</h3>
                                    <p className={`text-[12px] transition-colors duration-700 ${
                                      isStuck ? 'text-[#5a5a5a]' : 'text-[#828282]'
                                    }`}>{format(dayDate, 'EEEE, dd MMMM yyyy')}</p>
                                  </div>
                                </div>
                                <div className="text-right flex flex-col items-end">
                                  <p className={`text-[18px] font-bold transition-colors duration-700 leading-tight ${
                                    isStuck ? 'text-[#2e7d32]' : 'text-[#4f4f4f]'
                                  }`}>10:00 AM</p>
                                  <p className={`text-[11px] transition-colors duration-700 mb-1 ${
                                    isStuck ? 'text-[#5a5a5a]' : 'text-[#828282]'
                                  }`}>Day start</p>

                                </div>
                              </div>

                              <div className="mt-3 w-full flex items-center justify-center gap-2.5 transition-all duration-700 text-[#828282]">
                                  <div className="flex items-center gap-1.5">
                                      <span className="text-[12px] font-normal">Total Distance</span>
                                      <Map className="w-3 h-3 opacity-60" />
                                      <span className="text-[12px] font-medium">{calculateDayStats(dayActivities).totalDistance} km</span>
                                  </div>
                                  <div className="w-[1px] h-2.5 bg-current opacity-15"></div>
                                  <div className="flex items-center gap-1.5">
                                      <span className="text-[12px] font-normal">Total Joint Calls</span>
                                      <svg className="w-3 h-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                      </svg>
                                      <span className="text-[12px] font-medium">{calculateDayStats(dayActivities).totalJointCalls}</span>
                                  </div>
                              </div>
                            </div>

                            {/* Activities for this day */}
                            {dayActivities.map((activity, index) => {
                              const isFirstActivity = index === 0;
                              const isLastActivity = index === dayActivities.length - 1;
                              const nextActivity = index < dayActivities.length - 1 ? dayActivities[index + 1] : null;
                              
                              // Helper function to get time from activity (either checkInTime or activityTime)
                              const getActivityStartTime = (act: CustomerActivity) => {
                                if (act.isNonCustomerActivity) return act.activityTime;
                                return act.checkInTime;
                              };
                              const getActivityEndTime = (act: CustomerActivity) => {
                                if (act.isNonCustomerActivity) return act.activityTime; // Non-customer activities are point-in-time
                                return act.checkOutTime;
                              };

                              let travelFromDayStart = null;
                              if (isFirstActivity) {
                                const startTime = getActivityStartTime(activity);
                                if (startTime) {
                                  const distance = activity.travelDistanceToHere || "3.5";
                                  travelFromDayStart = <TravelSegment duration="30 min" distance={distance} />;
                                }
                              }

                              let travelBetweenActivities = null;
                              if (!isLastActivity && nextActivity) {
                                const currentEndTime = getActivityEndTime(activity);
                                const nextStartTime = getActivityStartTime(nextActivity);
                                
                                if (currentEndTime && nextStartTime) {
                                  const travelInfo = calculateTravelInfo(currentEndTime, nextStartTime);
                                  travelBetweenActivities = <TravelSegment duration={travelInfo.duration} distance={travelInfo.distance} />;
                                }
                              }
                              
                              return (
                                <div key={activity.id}>
                                  {travelFromDayStart}
                                  {activity.isNonCustomerActivity ? (
                                    <NonCustomerActivityCard 
                                      activity={activity} 
                                      onClick={() => {
                                        toast.info(`${activity.activityName} clicked`, {
                                          description: `Completed at ${activity.activityTime}`
                                        });
                                      }}
                                    />
                                  ) : (
                                    <CustomerCard 
                                      activity={activity} 
                                      onCheckIn={handleCheckIn}
                                      isUpdating={updatingId === activity.id}
                                      onClick={() => {
                                        setSelectedActivity(activity);
                                        setIsSheetOpen(true);
                                      }}
                                    />
                                  )}
                                  {travelBetweenActivities}
                                </div>
                              );
                            })}

                            {/* Day End for this day */}
                            <div className="bg-gradient-to-r from-[#f58220]/10 to-transparent rounded-[10px] px-4 py-3 border border-[#f58220]/30 mt-3">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <div className="size-10 rounded-full border-2 border-[#f58220] bg-white flex items-center justify-center">
                                    <svg className="w-5 h-5 text-[#f58220]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                    </svg>
                                  </div>
                                  <div>
                                    <h3 className="text-[#f58220] text-[14px] font-semibold">Day Ended</h3>
                                    <p className="text-[#828282] text-[12px]">{format(dayDate, 'EEEE, dd MMMM yyyy')}</p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <p className="text-[#4f4f4f] text-[18px] font-bold">{dayActivities[dayActivities.length - 1]?.checkOutTime || '--:--'}</p>
                                  <p className="text-[#828282] text-[11px]">Last check-out</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                )}
                </>
            ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    {activeDateFilter === 'Yesterday' ? (
                        // Empty state for Yesterday with no activity
                        <>
                            <div className="relative mb-6">
                                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#f5f5f5] to-[#e8e8e8] flex items-center justify-center">
                                    <svg className="w-16 h-16 text-[#bdbdbd]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-white rounded-full border-4 border-[#f9f9f9] flex items-center justify-center">
                                    <svg className="w-6 h-6 text-[#828282]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                                    </svg>
                                </div>
                            </div>
                            <h3 className="text-[#4f4f4f] font-semibold text-[18px] mb-2">No Field Activity</h3>
                            <p className="text-[#828282] text-[14px] max-w-[250px] leading-relaxed">
                                No visits were made yesterday. Day was not started.
                            </p>
                        </>
                    ) : (
                        // Regular empty state for search/filter
                        <>
                            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                                <Search className="w-8 h-8 text-gray-300" />
                            </div>
                            <h3 className="text-[#4f4f4f] font-medium text-lg mb-1">No customers found</h3>
                            <p className="text-gray-400 text-sm max-w-[200px]">
                                Try adjusting your search or filters to find what you're looking for.
                            </p>
                            <Button 
                                onClick={() => {
                                    setSearchQuery('');
                                    setAppliedCustomerFilters({});
                                    setAppliedActivityFilters([]);
                                }}
                                variant="link" 
                                className="text-[#0095DA] mt-2"
                            >
                                Clear all filters
                            </Button>
                        </>
                    )}
                </div>
            )}
          </div>
        ) : (
          <div className="px-4 h-[calc(100vh-200px)] animate-in fade-in duration-300">
             <div className="w-full h-full bg-[#f0f0f0] rounded-[20px] border border-[#e4e7eb] relative overflow-hidden group cursor-pointer transition-shadow hover:shadow-md">
                {/* Simulated Map Background */}
                <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=28.4595,77.0266&zoom=13&size=800x800&key=YOUR_API_KEY&style=feature:all|element:all|saturation:-100|visibility:simplified')] bg-cover bg-center opacity-40 grayscale group-hover:grayscale-0 transition-all duration-500"></div>
                
                {/* Simulated Pins */}
                {filteredActivities.slice(0, 5).map((act, i) => (
                    <div key={i} className="absolute w-8 h-8 -ml-4 -mt-8" style={{ top: `${30 + (i * 10)}%`, left: `${20 + (i * 15)}%` }}>
                        <Map className={`w-8 h-8 ${act.status === 'Jump' ? 'text-red-500' : 'text-[#0095DA]'} drop-shadow-md`} />
                    </div>
                ))}

                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="bg-white/95 backdrop-blur-md px-6 py-4 rounded-xl shadow-lg text-center max-w-[250px] border border-white/50">
                        <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Map className="w-6 h-6 text-[#f58220]" />
                        </div>
                        <h3 className="text-[#4f4f4f] font-bold text-sm mb-1">Map View Enabled</h3>
                        <p className="text-gray-500 text-xs leading-relaxed">
                            Visualizing <span className="font-semibold text-[#f58220]">{filteredActivities.length}</span> customer locations across verified routes.
                        </p>
                    </div>
                </div>
             </div>
          </div>
        )}
      </div>

      <CustomerActivitySheet 
        activity={selectedActivity} 
        isOpen={isSheetOpen} 
        onClose={() => setIsSheetOpen(false)} 
      />

      {teamContext && onUserChange && (
        <TeamSelectionDrawer 
            isOpen={isTeamDrawerOpen}
            onOpenChange={setIsTeamDrawerOpen}
            currentUser={teamContext}
            onSelectTeam={(member) => {
                onUserChange(member);
                setIsTeamDrawerOpen(false);
            }}
        />
      )}
    </motion.div>
  );
};
