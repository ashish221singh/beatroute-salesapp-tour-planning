import React, { useState, useEffect, useRef } from 'react';
import { Menu, Search, ChevronRight, Phone, X, Circle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { buildTeamHierarchy, type TeamMember } from './teamHierarchyData';
import Frame24 from "../../imports/Frame24";
import BottomBar from "../../imports/BottomBar";
import { ProfileDrawer } from "./ProfileDrawer";
import { TeamSelectionDrawer } from "./TeamSelectionDrawer";
import { toast } from 'sonner';
import { format, subHours, subDays, subMinutes } from 'date-fns';
import { StartDaySheet } from "./StartDaySheet";

interface Notification {
  id: string;
  title: string;
  content: string;
  additionalInfo?: string;
  timestamp: Date;
  actionLabel?: string;
  isHighlighted?: boolean;
}

const NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'Hi there! 👋 Your Incentives this month',
    content: 'Your current earning is ₹8,500',
    additionalInfo: 'You can still earn ₹1,500 more!',
    timestamp: subMinutes(new Date(), 45),
    actionLabel: 'Review',
    isHighlighted: true
  },
  {
    id: '2',
    title: 'Your leaderboard progress this month',
    content: 'You are ranking 23rd as of now! 🥉',
    timestamp: subHours(new Date(), 2),
    actionLabel: 'View',
    isHighlighted: true
  },
  {
    id: '12',
    title: 'Expense Claims Pending',
    content: '5 New claims of expense need your approval',
    timestamp: subMinutes(new Date(), 15),
    actionLabel: 'Review Claims'
  },
  {
    id: '13',
    title: 'Claim Rejected',
    content: 'Your claim for travel submission EXP-2024-1245 has been rejected',
    timestamp: subMinutes(new Date(), 30),
    actionLabel: 'View Details'
  },
  {
    id: '14',
    title: 'Claim Accepted',
    content: 'Your claim for travel submission EXP-2024-1198 has been accepted',
    timestamp: subHours(new Date(), 1),
    actionLabel: 'View Details'
  },
  {
    id: '15',
    title: 'Claim Pending Further Approval',
    content: 'Your claim for submission EXP-2024-1210 has been approved by Rajesh Kumar, awaiting for further approval',
    timestamp: subHours(new Date(), 3),
    actionLabel: 'Track Status'
  },
  {
    id: '3',
    title: 'Joint Call Declared',
    content: 'Priya Sharma declared you in a Joint call',
    timestamp: subMinutes(new Date(), 5),
    actionLabel: 'View Details'
  },
  {
    id: '4',
    title: 'Joint Call Declared',
    content: 'Rajesh Kumar declared you in a Joint call',
    timestamp: subMinutes(new Date(), 10),
    actionLabel: 'View Details'
  },
  {
    id: '5',
    title: 'Check-In Required',
    content: 'Priya Sharma checked in at Apollo Pharmacy',
    additionalInfo: 'Please check-in if jointly visiting',
    timestamp: subMinutes(new Date(), 2),
    actionLabel: 'Check In'
  },
  {
    id: '6',
    title: 'New team member joined',
    content: 'Amit Patel has joined your team as Sales Representative',
    timestamp: subHours(new Date(), 5),
    actionLabel: 'View Profile'
  },
  {
    id: '7',
    title: 'Monthly target achieved',
    content: 'Congratulations! You have achieved 125% of your monthly target',
    timestamp: subHours(new Date(), 8),
    actionLabel: 'Details'
  },
  {
    id: '8',
    title: 'Customer feedback received',
    content: 'Apollo Pharmacy rated your service 5 stars',
    timestamp: subDays(new Date(), 1),
    actionLabel: 'View'
  },
  {
    id: '9',
    title: 'Training reminder',
    content: 'New product training session starts tomorrow at 10 AM',
    timestamp: subDays(new Date(), 1),
    actionLabel: 'Details'
  },
  {
    id: '10',
    title: 'Weekly report available',
    content: 'Your performance report for last week is ready to view',
    timestamp: subDays(new Date(), 2),
    actionLabel: 'View Report'
  },
  {
    id: '11',
    title: 'Schedule updated',
    content: '3 new customer visits added to your schedule for tomorrow',
    timestamp: subDays(new Date(), 2),
    actionLabel: 'View Schedule'
  }
];

const getRelativeTime = (date: Date) => {
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInHours < 1) {
    return `0:${diffInMinutes.toString().padStart(2, '0')}, Today`;
  } else if (diffInHours < 24) {
    return `${diffInHours}:${Math.floor((diffInMs % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0')}, Today`;
  } else if (diffInDays === 1) {
    return 'Yesterday';
  } else {
    return format(date, 'MMM dd');
  }
};

const NotificationCard = ({ notification, onClick }: { notification: Notification; onClick?: () => void }) => {
  return (
    <div 
      className={`relative rounded-[10px] border border-[#e4e7eb] p-[11px] mb-3 cursor-pointer hover:border-[#0095DA] active:scale-[0.98] transition-all ${
        notification.isHighlighted ? 'bg-[#eff5f8]' : 'bg-white'
      }`}
      onClick={onClick}
    >
      <p className="font-['Roboto',sans-serif] font-medium text-[14px] text-[#828282] leading-normal mb-2">
        {notification.title}
      </p>
      
      <p className="font-['Roboto',sans-serif] font-normal text-[16px] text-[#333] leading-normal mb-1">
        {notification.content}
      </p>
      
      {notification.additionalInfo && (
        <p className="font-['Roboto',sans-serif] font-normal text-[16px] text-[#333] leading-normal mb-2">
          {notification.additionalInfo}
        </p>
      )}
      
      <div className="flex items-center justify-between mt-3">
        <p className="font-['Roboto',sans-serif] font-normal text-[14px] text-[#828282] leading-normal">
          {getRelativeTime(notification.timestamp)}
        </p>
        
        {notification.actionLabel && (
          <div className="flex items-center gap-1">
            <p className="font-['Roboto',sans-serif] font-medium text-[14px] text-[#333] leading-normal">
              {notification.actionLabel}
            </p>
            <ChevronRight className="w-6 h-6 text-[#333]" />
          </div>
        )}
      </div>
    </div>
  );
};

const NotificationSkeleton = ({ isHighlighted = false }: { isHighlighted?: boolean }) => {
  return (
    <div 
      className={`relative rounded-[10px] border border-[#e4e7eb] p-[11px] mb-3 ${
        isHighlighted ? 'bg-[#eff5f8]' : 'bg-white'
      }`}
    >
      {/* Title skeleton */}
      <div className="h-[14px] bg-[#e0e0e0] rounded-[4px] w-[70%] mb-2 animate-pulse" />
      
      {/* Content skeleton - two lines */}
      <div className="h-[16px] bg-[#e0e0e0] rounded-[4px] w-full mb-1 animate-pulse" />
      <div className="h-[16px] bg-[#e0e0e0] rounded-[4px] w-[85%] mb-3 animate-pulse" />
      
      {/* Footer with timestamp and action */}
      <div className="flex items-center justify-between mt-3">
        <div className="h-[14px] bg-[#e0e0e0] rounded-[4px] w-[30%] animate-pulse" />
        <div className="h-[14px] bg-[#e0e0e0] rounded-[4px] w-[25%] animate-pulse" />
      </div>
    </div>
  );
};

import { useNavigate } from 'react-router';

export const FeedPage = ({ onClose }: { onClose?: (targetPage?: string) => void }) => {
  const navigate = useNavigate();
  
  const handleNavigation = (page: string) => {
    if (page === 'Feed') return;
    
    if (onClose) {
      onClose(page);
    } else {
      if (page === 'Schedule') navigate('/schedule');
      else if (page === 'Goals') navigate('/');
      else if (page === 'Timeline') navigate('/timeline');
      else if (page === 'Reports') navigate('/reports');
    }
  };

  const [rootTeamData] = useState(() => buildTeamHierarchy());
  const [selectedUserId, setSelectedUserId] = useState<string>(() => rootTeamData[0]?.id || 'sm-1');
  const [isProfileDrawerOpen, setIsProfileDrawerOpen] = useState(false);
  const [isTeamSelectionDrawerOpen, setIsTeamSelectionDrawerOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoadingNotifications, setIsLoadingNotifications] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const [showHeader, setShowHeader] = useState(true);
  const [showBottomNav, setShowBottomNav] = useState(true);
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isDayInProgress, setIsDayInProgress] = useState(false);

  // Joint Call States
  const [showJointCallModal, setShowJointCallModal] = useState(false);
  const [showCancelledModal, setShowCancelledModal] = useState(false);
  const [isJointCallActive, setIsJointCallActive] = useState(false);
  const [jointCallPartner, setJointCallPartner] = useState('Priya Sharma');
  const [jointCallParticipants, setJointCallParticipants] = useState<string[]>([]);
  const [isWaitingForOthers, setIsWaitingForOthers] = useState(false);
  const [showStartDayPrompt, setShowStartDayPrompt] = useState(false);
  const [pendingJointCallPartner, setPendingJointCallPartner] = useState<string | null>(null);

  const selectedUser = rootTeamData[0] || null;

  // Simulate loading notifications
  useEffect(() => {
    setIsLoadingNotifications(true);
    // Simulate API call delay
    const timer = setTimeout(() => {
      setNotifications(NOTIFICATIONS);
      setIsLoadingNotifications(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);

  // Auto-hide header and bottom nav on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (!contentRef.current) return;
      
      const currentScrollY = contentRef.current.scrollTop;
      
      setIsHeaderScrolled(currentScrollY > 20);
      
      if (currentScrollY > lastScrollY.current && currentScrollY > 50) {
        setShowHeader(false);
        setShowBottomNav(false);
      } else if (currentScrollY < lastScrollY.current) {
        setShowHeader(true);
        setShowBottomNav(true);
      }
      
      lastScrollY.current = currentScrollY;
    };

    const scrollContainer = contentRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
      return () => scrollContainer.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const handleDayStatusChange = (status: boolean) => {
    setIsDayInProgress(status);
  };

  const handleNotificationClick = (notification: Notification) => {
    if (notification.id === '3') {
      // Active Joint Call Invitation from Priya
      setJointCallPartner(notification.content.split(' ')[0]);
      setShowJointCallModal(true);
    } else if (notification.id === '4') {
      // Cancelled Joint Call Invitation from Rajesh
      setJointCallPartner(notification.content.split(' ')[0]);
      setShowCancelledModal(true);
    } else {
      toast.success(`Opened: ${notification.title}`);
    }
  };

  const handleAcceptJointCall = () => {
    // Check if joint call is already active
    if (isJointCallActive) {
      toast.error(`Already in joint call with ${jointCallParticipants[0]}. End current call to start new one.`);
      return;
    }
    
    // Check if day is started
    if (!isDayInProgress) {
      // Day not started - trigger start day modal
      setPendingJointCallPartner(jointCallPartner);
      setShowJointCallModal(false);
      
      // Trigger the Start Day Sheet to open
      window.dispatchEvent(new CustomEvent('triggerDayStart', {
        detail: { pendingJointCallPartner: jointCallPartner }
      }));
      return;
    }
    
    // Day is already started - proceed with joint call
    setShowJointCallModal(false);
    
    // Set the inviter as the only participant
    setJointCallParticipants([jointCallPartner]);
    setIsJointCallActive(true);
    setIsWaitingForOthers(false);
    
    // Save to localStorage for StartDaySheet to display below Day in Progress
    // Find the inviter in team data to get full details
    const inviterMember = rootTeamData.find(m => m.name === jointCallPartner) || {
      id: 'inviter-1',
      name: jointCallPartner,
      role: 'Sales Manager',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      teamMembers: []
    };
    
    const jointCallData = [{
      ...inviterMember,
      status: 'accepted' as const
    }];
    
    localStorage.setItem('jointCallUsers', JSON.stringify(jointCallData));
    
    // Dispatch event to sync with StartDaySheet
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('jointCallChanged'));
    }, 100);
    
    toast.success('Joint visit started!');
  };

  // Listen for day start completion with pending joint call
  useEffect(() => {
    const handleDayStartedWithJointCall = ((event: CustomEvent) => {
      const partner = event.detail?.pendingJointCallPartner;
      if (partner && pendingJointCallPartner === partner) {
        // Day was started, now auto-start joint call
        setIsJointCallActive(true);
        setJointCallParticipants([partner]);
        setIsWaitingForOthers(false);
        
        // Save to localStorage
        const inviterMember = rootTeamData.find(m => m.name === partner) || {
          id: 'inviter-1',
          name: partner,
          role: 'Sales Manager',
          image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
          teamMembers: []
        };
        
        const jointCallData = [{
          ...inviterMember,
          status: 'accepted' as const
        }];
        
        localStorage.setItem('jointCallUsers', JSON.stringify(jointCallData));
        
        // Dispatch event to sync
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('jointCallChanged'));
        }, 100);
        
        setPendingJointCallPartner(null);
        toast.success('Joint visit started!');
      }
    }) as EventListener;

    window.addEventListener('dayStartedWithJointCall', handleDayStartedWithJointCall);
    return () => window.removeEventListener('dayStartedWithJointCall', handleDayStartedWithJointCall);
  }, [pendingJointCallPartner, rootTeamData]);

  const handleStartDayForJointCall = () => {
    if (!pendingJointCallPartner) return;
    
    setShowStartDayPrompt(false);
    setIsDayInProgress(true);
    handleDayStatusChange(true);
    
    // Now start the joint call with the pending partner
    setJointCallParticipants([pendingJointCallPartner]);
    setIsJointCallActive(true);
    setIsWaitingForOthers(false);
    
    // Save to localStorage
    const inviterMember = rootTeamData.find(m => m.name === pendingJointCallPartner) || {
      id: 'inviter-1',
      name: pendingJointCallPartner,
      role: 'Sales Manager',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      teamMembers: []
    };
    
    const jointCallData = [{
      ...inviterMember,
      status: 'accepted' as const
    }];
    
    localStorage.setItem('jointCallUsers', JSON.stringify(jointCallData));
    
    // Dispatch event to sync with StartDaySheet
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('jointCallChanged'));
    }, 100);
    
    setPendingJointCallPartner(null);
    toast.success('Day started! Joint visit is now active.');
  };

  const handleRejectJointCall = () => {
    setShowJointCallModal(false);
    toast('Joint call rejected');
  };

  // Handle joint call start from StartDaySheet
  const handleStartJointCall = (selectedUsers: string[]) => {
    if (selectedUsers.length === 0) {
      toast.error('Please select at least one user');
      return;
    }
    
    // Show joint call banner with waiting state
    setIsWaitingForOthers(true);
    setJointCallParticipants(selectedUsers);
    setIsJointCallActive(true);
    
    toast.success(`Joint call invitation sent to ${selectedUsers.length} user(s)`);
    
    // Simulate users accepting after 5 seconds
    setTimeout(() => {
      setIsWaitingForOthers(false);
      toast.success('All participants joined the visit!');
    }, 5000);
  };

  // Filter notifications based on search query
  const filteredNotifications = notifications.filter(notification => {
    if (!searchQuery.trim()) return true;
    
    const query = searchQuery.toLowerCase();
    return (
      notification.title.toLowerCase().includes(query) ||
      notification.content.toLowerCase().includes(query) ||
      (notification.additionalInfo && notification.additionalInfo.toLowerCase().includes(query))
    );
  });

  return (
    <div className="fixed inset-0 z-[100] bg-[#f9f9f9] flex flex-col">
      {/* Header - Sticky with same design as Goal Tracking */}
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
        <h1 className="font-medium text-[#4f4f4f] text-[18px] ml-4 font-[Roboto]">My Feed</h1>
      </header>

      {/* Main Content - Scrollable */}
      <div ref={contentRef} className="flex-1 overflow-y-auto">
        {/* Start Day Sheet */}
        <StartDaySheet 
          onStartDay={() => {}} 
          userName={selectedUser?.name || 'User'}
          isNavigationVisible={showHeader}
          onDayStatusChange={handleDayStatusChange}
          onStartJointCall={handleStartJointCall}
        />

        <div className="max-w-2xl mx-auto px-4 pb-24">
          {/* Search Bar */}
          <div className="py-3">
            <div className="bg-white border border-[#e4e7eb] rounded-[10px] h-[50px] flex items-center px-4">
              <Search className="w-4 h-4 text-[#bdbdbd] mr-2" />
              <input 
                type="text" 
                placeholder="Search" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent outline-none text-[14px] text-[#4f4f4f] placeholder:text-[#bdbdbd]"
              />
            </div>
          </div>

          {/* Notifications */}
          <div className="pt-1">
            {isLoadingNotifications ? (
              // Show skeletons while loading
              <>
                <NotificationSkeleton isHighlighted={true} />
                <NotificationSkeleton isHighlighted={true} />
                <NotificationSkeleton />
                <NotificationSkeleton />
                <NotificationSkeleton />
                <NotificationSkeleton />
                <NotificationSkeleton />
              </>
            ) : filteredNotifications.length > 0 ? (
              filteredNotifications.map(notification => (
                <NotificationCard 
                  key={notification.id} 
                  notification={notification}
                  onClick={() => handleNotificationClick(notification)}
                />
              ))
            ) : (
              <div className="text-center py-12 text-[#828282]">
                <p className="text-[14px]">No notifications found</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Navigation - Fixed */}
      <motion.div 
        className="fixed bottom-0 left-0 right-0 z-40 h-[72px] bg-white border-t border-[#e4e7eb]"
        initial={{ y: 0 }}
        animate={{ y: showBottomNav ? 0 : 72 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <BottomBar 
          onNavigate={handleNavigation} 
          activePage="Feed" 
        />
      </motion.div>

      {/* Profile Drawer */}
      <ProfileDrawer
        isOpen={isProfileDrawerOpen}
        onClose={() => setIsProfileDrawerOpen(false)}
        onTeamSelect={() => {
          setIsProfileDrawerOpen(false);
          setIsTeamSelectionDrawerOpen(true);
        }}
        user={selectedUser ? {
          ...selectedUser,
          stats: {
            scheduledCalls: { value: '0', percentage: '0%' },
            totalCalls: 0,
            activeUsers: '0/0'
          }
        } : null}
      />

      {/* Team Selection Drawer */}
      <TeamSelectionDrawer
        isOpen={isTeamSelectionDrawerOpen}
        onClose={() => setIsTeamSelectionDrawerOpen(false)}
        onBack={() => {
          setIsTeamSelectionDrawerOpen(false);
          setIsProfileDrawerOpen(true);
        }}
        currentUserId={selectedUserId}
        onUserSelect={(userId) => {
          setSelectedUserId(userId);
          setIsTeamSelectionDrawerOpen(false);
          toast.success('Team member selected');
        }}
      />

      {/* Joint Visit Modal */}
      {showJointCallModal && (
        <div 
          className="fixed inset-0 z-[101] bg-[rgba(0,0,0,0.5)] flex items-center justify-center p-4"
          role="dialog"
          aria-labelledby="joint-visit-title"
          aria-describedby="joint-visit-description"
          onClick={() => setShowJointCallModal(false)}
        >
          <motion.div 
            className="bg-white rounded-[16px] p-8 max-w-md w-full shadow-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Icon/Header */}
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#E8F5E9] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-[#4CAF50]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>

            <h2 id="joint-visit-title" className="font-['Roboto',sans-serif] font-semibold text-[22px] text-[#333] mb-2 text-center">
              Joint Visit Declaration
            </h2>
            
            <div className="bg-[#f9f9f9] rounded-[10px] p-4 mb-6">
              <p className="font-['Roboto',sans-serif] text-[16px] text-[#333] text-center font-medium">
                {jointCallPartner}
              </p>
              <p className="font-['Roboto',sans-serif] text-[14px] text-[#828282] text-center mt-1">
                Area Sales Manager
              </p>
              <p className="font-['Roboto',sans-serif] text-[14px] text-[#828282] text-center mt-2">
                has declared you in a joint visit
              </p>
            </div>
            
            <p id="joint-visit-description" className="font-['Roboto',sans-serif] text-[15px] text-[#828282] mb-6 text-center leading-relaxed">
              {isJointCallActive 
                ? `You are already in a joint visit with ${jointCallParticipants[0]}. End the current visit to view this declaration.`
                : 'You have been added to this joint visit. Please check in to record your participation.'
              }
            </p>
            
            <div className="flex flex-col gap-3">
              {isJointCallActive ? (
                <button 
                  className="w-full bg-[#ff4d4f] text-white py-3 rounded-[8px] font-['Roboto',sans-serif] font-medium text-[16px] active:scale-[0.98] transition-all shadow-sm"
                  onClick={() => {
                    setIsJointCallActive(false);
                    setJointCallParticipants([]);
                    setIsWaitingForOthers(false);
                    toast.success('Current joint visit ended');
                    // Auto accept after ending
                    setTimeout(() => {
                      handleAcceptJointCall();
                    }, 300);
                  }}
                >
                  End Current & Accept New
                </button>
              ) : (
                <>
                  <button 
                    className="w-full bg-[#4CAF50] text-white py-3 rounded-[8px] font-['Roboto',sans-serif] font-medium text-[16px] active:scale-[0.98] transition-all shadow-sm"
                    onClick={handleAcceptJointCall}
                  >
                    Accept
                  </button>
                  <button 
                    className="w-full border-2 border-[#e4e7eb] text-[#828282] py-3 rounded-[8px] font-['Roboto',sans-serif] font-medium text-[16px] active:scale-[0.98] transition-all"
                    onClick={handleRejectJointCall}
                  >
                    Reject
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* Cancelled Invitation Modal */}
      {showCancelledModal && (
        <div 
          className="fixed inset-0 z-[101] bg-[rgba(0,0,0,0.5)] flex items-center justify-center p-4"
          role="dialog"
          aria-labelledby="cancelled-title"
          aria-describedby="cancelled-description"
          onClick={() => setShowCancelledModal(false)}
        >
          <motion.div 
            className="bg-white rounded-[16px] p-8 max-w-md w-full shadow-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Icon/Header */}
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#FFF3E0] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-[#FF9800]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
            </div>

            <h2 id="cancelled-title" className="font-['Roboto',sans-serif] font-semibold text-[22px] text-[#333] mb-2 text-center">
              Invitation No Longer Available
            </h2>
            
            <div className="bg-[#f9f9f9] rounded-[10px] p-4 mb-6">
              <p className="font-['Roboto',sans-serif] text-[16px] text-[#333] text-center font-medium">
                {jointCallPartner}
              </p>
              <p className="font-['Roboto',sans-serif] text-[14px] text-[#828282] text-center mt-1">
                {jointCallPartner === 'Rajesh Kumar' ? 'Regional Sales Manager' : 'Area Sales Manager'}
              </p>
              <p className="font-['Roboto',sans-serif] text-[14px] text-[#828282] text-center mt-2">
                has cancelled the joint visit declaration
              </p>
            </div>
            
            <p id="cancelled-description" className="font-['Roboto',sans-serif] text-[15px] text-[#828282] mb-6 text-center leading-relaxed">
              This invitation is no longer available.
            </p>
            
            <button 
              className="w-full bg-[#4f4f4f] text-white py-3 rounded-[8px] font-['Roboto',sans-serif] font-medium text-[16px] active:scale-[0.98] transition-all shadow-sm"
              onClick={() => setShowCancelledModal(false)}
            >
              Okay
            </button>
          </motion.div>
        </div>
      )}

      {/* Start Day Prompt */}
      {showStartDayPrompt && (
        <div 
          className="fixed inset-0 z-[101] bg-[rgba(0,0,0,0.5)] flex items-center justify-center p-4"
          role="dialog"
          aria-labelledby="start-day-title"
          aria-describedby="start-day-description"
          onClick={() => setShowStartDayPrompt(false)}
        >
          <motion.div 
            className="bg-white rounded-[16px] p-8 max-w-md w-full shadow-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Icon/Header */}
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#FFF3E0] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-[#FF9800]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
            </div>

            <h2 id="start-day-title" className="font-['Roboto',sans-serif] font-semibold text-[22px] text-[#333] mb-2 text-center">
              Start Your Day
            </h2>
            
            <div className="bg-[#f9f9f9] rounded-[10px] p-4 mb-6">
              <p className="font-['Roboto',sans-serif] text-[16px] text-[#333] text-center font-medium">
                {pendingJointCallPartner}
              </p>
              <p className="font-['Roboto',sans-serif] text-[14px] text-[#828282] text-center mt-1">
                Area Sales Manager
              </p>
              <p className="font-['Roboto',sans-serif] text-[14px] text-[#828282] text-center mt-2">
                has declared you in a joint visit
              </p>
            </div>
            
            <p id="start-day-description" className="font-['Roboto',sans-serif] text-[15px] text-[#828282] mb-6 text-center leading-relaxed">
              Your day is not started yet. Would you like to start your day and accept this invitation?
            </p>
            
            <div className="flex flex-col gap-3">
              <button 
                className="w-full bg-[#4CAF50] text-white py-3 rounded-[8px] font-['Roboto',sans-serif] font-medium text-[16px] active:scale-[0.98] transition-all shadow-sm"
                onClick={handleStartDayForJointCall}
              >
                Start Day & Accept
              </button>
              <button 
                className="w-full border-2 border-[#e4e7eb] text-[#828282] py-3 rounded-[8px] font-['Roboto',sans-serif] font-medium text-[16px] active:scale-[0.98] transition-all"
                onClick={() => setShowStartDayPrompt(false)}
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};