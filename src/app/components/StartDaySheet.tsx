import React, { useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp, ChevronRight, Sun, MapPin, Target, FileText, X, Search, Check } from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { buildTeamHierarchy, type TeamMember } from './teamHierarchyData';

interface StartDaySheetProps {
  onStartDay: () => void;
  userName?: string;
  isNavigationVisible?: boolean;
  onDayStatusChange?: (status: boolean) => void;
  onStartJointCall?: (users: string[]) => void;
  pendingJointCallPartner?: string | null;
}

export const StartDaySheet: React.FC<StartDaySheetProps> = ({ 
  onStartDay, 
  userName = 'User', 
  isNavigationVisible = true, 
  onDayStatusChange,
  onStartJointCall,
  pendingJointCallPartner: externalPendingPartner
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDayStarted, setIsDayStarted] = useState(false);
  const [showStartDayModal, setShowStartDayModal] = useState(false);
  const [showEndDayModal, setShowEndDayModal] = useState(false);
  const [showJointCallModal, setShowJointCallModal] = useState(false);
  const [showJointCallStatusModal, setShowJointCallStatusModal] = useState(false);
  const [elapsedTime, setElapsedTime] = useState('00:00:00');
  const [formData, setFormData] = useState({
    purpose: '',
    location: '',
    notes: ''
  });
  const [jointCallSearchQuery, setJointCallSearchQuery] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<TeamMember[]>([]);
  const [jointCallUsers, setJointCallUsers] = useState<Array<TeamMember & { checkedIn: boolean }>>([]);
  const [pendingJointCallPartner, setPendingJointCallPartner] = useState<string | null>(null);
  
  // Track initial mount to prevent saving on first load
  const isInitialMount = React.useRef(true);
  // Track when we're making the update to prevent responding to our own events
  const isUpdatingFromSelf = React.useRef(true);
  // Track if we're currently processing a submission to prevent modal reopening
  const isProcessingSubmit = React.useRef(false);
  // Track isDayStarted in a ref so event listener always has current value
  const isDayStartedRef = React.useRef(isDayStarted);
  
  // Keep ref in sync with state
  React.useEffect(() => {
    isDayStartedRef.current = isDayStarted;
  }, [isDayStarted]);

  // Get all team members once and memoize
  const [allTeamMembers] = useState(() => {
    const getAllMembers = (members: TeamMember[]): TeamMember[] => {
      let allMembers: TeamMember[] = [];
      members.forEach(member => {
        allMembers.push(member);
        if (member.teamMembers && member.teamMembers.length > 0) {
          allMembers = [...allMembers, ...getAllMembers(member.teamMembers)];
        }
      });
      return allMembers;
    };
    return getAllMembers(buildTeamHierarchy());
  });

  useEffect(() => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const startedDate = localStorage.getItem('dayStartedDate');
    if (startedDate === today) {
      setIsDayStarted(true);
      if (onDayStatusChange) {
        onDayStatusChange(true);
      }
    }
    
    // Load joint call state from localStorage
    const storedJointCall = localStorage.getItem('jointCallUsers');
    if (storedJointCall) {
      try {
        const parsedUsers = JSON.parse(storedJointCall);
        setJointCallUsers(parsedUsers);
      } catch (e) {
        console.error('Failed to parse joint call users', e);
      }
    }
  }, []);

  // Listen for storage changes from other tabs/pages
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'dayStartedDate') {
        const today = format(new Date(), 'yyyy-MM-dd');
        const newValue = e.newValue;
        
        if (newValue === today) {
          setIsDayStarted(true);
          if (onDayStatusChange) {
            onDayStatusChange(true);
          }
        } else {
          setIsDayStarted(false);
          if (onDayStatusChange) {
            onDayStatusChange(false);
          }
        }
      }
      
      // Handle joint call changes from other tabs
      if (e.key === 'jointCallUsers') {
        // Storage event only fires in OTHER tabs, not the one that made the change
        // So this is safe from infinite loops
        if (e.newValue) {
          try {
            const parsedUsers = JSON.parse(e.newValue);
            setJointCallUsers(parsedUsers);
          } catch (error) {
            console.error('Failed to parse joint call users from storage', error);
          }
        } else {
          setJointCallUsers([]);
        }
      }
    }

    // Listen for custom events within the same page
    const handleCustomDayChange = ((e: CustomEvent) => {
      const today = format(new Date(), 'yyyy-MM-dd');
      const startedDate = localStorage.getItem('dayStartedDate');
      
      if (startedDate === today) {
        setIsDayStarted(true);
        if (onDayStatusChange) {
          onDayStatusChange(true);
        }
      } else {
        setIsDayStarted(false);
        if (onDayStatusChange) {
          onDayStatusChange(false);
        }
      }
    }) as EventListener;
    
    // Listen for joint call changes within the same tab (for page navigation)
    const handleJointCallChange = ((e: CustomEvent) => {
      const storedJointCall = localStorage.getItem('jointCallUsers');
      if (storedJointCall) {
        try {
          const parsedUsers = JSON.parse(storedJointCall);
          setJointCallUsers(parsedUsers);
        } catch (error) {
          console.error('Failed to parse joint call users', error);
        }
      } else {
        setJointCallUsers([]);
      }
    }) as EventListener;

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('dayStatusChanged', handleCustomDayChange);
    window.addEventListener('jointCallChanged', handleJointCallChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('dayStatusChanged', handleCustomDayChange);
      window.removeEventListener('jointCallChanged', handleJointCallChange);
    };
  }, [onDayStatusChange]);

  // Timer effect
  useEffect(() => {
    if (!isDayStarted) return;

    const updateTimer = () => {
      const dayStartData = localStorage.getItem('dayStartData');
      if (!dayStartData) return;

      const { date, time } = JSON.parse(dayStartData);
      const startDateTime = new Date(`${date}T${time}`);
      const now = new Date();
      const diff = now.getTime() - startDateTime.getTime();

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setElapsedTime(
        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
      );
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [isDayStarted]);
  
  // Persist joint call state to localStorage
  useEffect(() => {
    if (!isInitialMount.current) {
      if (jointCallUsers.length > 0) {
        localStorage.setItem('jointCallUsers', JSON.stringify(jointCallUsers));
      } else {
        localStorage.removeItem('jointCallUsers');
      }
      // NOTE: We don't dispatch event here to avoid infinite loops
      // Events are dispatched only in user action handlers
    } else {
      isInitialMount.current = false;
    }
  }, [jointCallUsers]);

  const handleOpenModal = () => {
    setShowStartDayModal(true);
  };

  const handleSubmitStartDay = () => {
    if (!formData.purpose.trim()) {
      toast.error("Please enter the purpose of your day");
      return;
    }

    console.log('handleSubmitStartDay called - FORCING MODAL CLOSE WITH flushSync');

    // CRITICAL: Update refs FIRST before any state changes
    isProcessingSubmit.current = true;
    isDayStartedRef.current = true; // ← THIS IS THE FIX!
    
    // Store values we need before clearing states
    const pendingPartner = pendingJointCallPartner;
    const formDataToSave = { ...formData };
    
    // FORCE SYNCHRONOUS CLOSE - flushSync makes React update the DOM immediately
    flushSync(() => {
      setShowStartDayModal(false);
      setPendingJointCallPartner(null);
      setIsExpanded(false);
      setFormData({
        purpose: '',
        location: '',
        notes: ''
      });
      setIsDayStarted(true);
    });

    console.log('Modal closed with flushSync, isDayStartedRef.current:', isDayStartedRef.current);

    // Save to localStorage
    const today = format(new Date(), 'yyyy-MM-dd');
    localStorage.setItem('dayStartedDate', today);
    localStorage.setItem('dayStartData', JSON.stringify({
      ...formDataToSave,
      date: today,
      time: format(new Date(), 'HH:mm:ss')
    }));
    
    // Call callbacks
    onStartDay();
    if (onDayStatusChange) {
      onDayStatusChange(true);
    }
    
    // Dispatch event to sync other instances
    window.dispatchEvent(new CustomEvent('dayStatusChanged'));
    
    // Show success message
    if (pendingPartner) {
      toast.success('Day started! Joint visit is now active.');
      // Dispatch joint call event
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('dayStartedWithJointCall', {
          detail: { pendingJointCallPartner: pendingPartner }
        }));
      }, 100);
    } else {
      toast.success('Day started successfully!');
    }
    
    // Clear processing flag after delay
    setTimeout(() => {
      isProcessingSubmit.current = false;
      console.log('Processing flag cleared');
    }, 2000);
  };

  const handleEndDay = () => {
    localStorage.removeItem('dayStartedDate');
    localStorage.removeItem('dayStartData');
    setIsDayStarted(false);
    setShowEndDayModal(false);
    setFormData({ purpose: '', location: '', notes: '' });
    toast.success("Day ended successfully!");
    if (onDayStatusChange) {
      onDayStatusChange(false);
    }
    
    // Dispatch custom event to sync other instances
    window.dispatchEvent(new CustomEvent('dayStatusChanged'));
  };

  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'morning' : currentHour < 17 ? 'afternoon' : 'evening';

  const filteredTeamMembers = allTeamMembers.filter(member =>
    member.name.toLowerCase().includes(jointCallSearchQuery.toLowerCase()) ||
    member.role.toLowerCase().includes(jointCallSearchQuery.toLowerCase())
  );

  const handleUserSelection = (member: TeamMember) => {
    const isSelected = selectedUsers.some(user => user.id === member.id);
    
    if (isSelected) {
      setSelectedUsers(selectedUsers.filter(user => user.id !== member.id));
    } else {
      if (selectedUsers.length >= 3) {
        toast.error('You can select maximum 3 users');
        return;
      }
      setSelectedUsers([...selectedUsers, member]);
    }
  };

  const handleStartJointCall = () => {
    if (selectedUsers.length === 0) {
      toast.error('Please select at least one user');
      return;
    }
    
    // Initialize all selected users with checkedIn: false
    const usersWithCheckIn = selectedUsers.map(user => ({ ...user, checkedIn: false }));
    setJointCallUsers(usersWithCheckIn);
    
    toast.success(`Joint call declared with ${selectedUsers.length} ${selectedUsers.length === 1 ? 'member' : 'members'}`);
    setShowJointCallModal(false);
    setSelectedUsers([]);
    setJointCallSearchQuery('');
    
    // Dispatch custom event to sync within same tab (e.g., Schedule <-> Goal Tracking)
    // This is safe because we only dispatch from user actions, not from event listeners
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('jointCallChanged'));
    }, 0);
  };

  const handleEndJointCall = () => {
    setJointCallUsers([]);
    toast.success('Joint call ended');
    
    // Dispatch custom event to sync within same tab
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('jointCallChanged'));
    }, 0);
  };
  
  const handleRemoveUserFromCall = (userId: string, userName: string) => {
    const updatedUsers = jointCallUsers.filter(user => user.id !== userId);
    setJointCallUsers(updatedUsers);
    toast.success(`${userName} removed from joint call`);
    
    // Auto-close modal if all users are removed
    if (updatedUsers.length === 0) {
      setShowJointCallStatusModal(false);
    }
    
    // Dispatch custom event to sync within same tab
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('jointCallChanged'));
    }, 0);
  };

  // Check if all users have checked in
  const allUsersCheckedIn = jointCallUsers.length > 0 && jointCallUsers.every(user => user.checkedIn);
  const checkedInUsers = jointCallUsers.filter(user => user.checkedIn);
  const isJointCallRecorded = allUsersCheckedIn;

  // Listen for trigger to open start day modal (from Feed joint call acceptance)
  useEffect(() => {
    const handleTriggerDayStart = (event: CustomEvent) => {
      console.log('triggerDayStart event received, isDayStarted:', isDayStartedRef.current, 'isProcessing:', isProcessingSubmit.current);
      
      // Don't open modal if we're currently processing a submission
      if (isProcessingSubmit.current) {
        console.log('Blocked: Currently processing submission');
        return;
      }
      
      // CRITICAL: Use ref to check current day status, not closure state
      if (isDayStartedRef.current) {
        console.log('Blocked: Day already started');
        return;
      }
      
      const partner = event.detail?.pendingJointCallPartner;
      if (partner) {
        console.log('Opening Start Day modal for joint call with:', partner);
        setPendingJointCallPartner(partner);
        // Clear form data before opening modal
        setFormData({
          purpose: '',
          location: '',
          notes: ''
        });
        setShowStartDayModal(true);
        toast.info(`Accept joint call invitation by starting your day`);
      }
    };

    window.addEventListener('triggerDayStart', handleTriggerDayStart as EventListener);
    return () => window.removeEventListener('triggerDayStart', handleTriggerDayStart as EventListener);
  }, []); // Empty dependency array - listener never recreated

  return (
    <>
      {/* Day In Progress OR Ready to Start - Below Header, Full Width */}
      {isDayStarted ? (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="bg-white border-b border-[#f0f0f0] overflow-hidden"
        >
          <div className="bg-gradient-to-b from-[rgba(245,130,32,0.1)] to-[rgba(187,187,187,0.1)]">
            <motion.div 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4, ease: 'easeOut' }}
              className="px-4 py-2.5 flex items-center justify-between max-w-7xl mx-auto"
            >
              <div className="flex items-center gap-2.5">
                {/* Animated sand timer */}
                <motion.div
                  className="relative w-4 h-4"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{
                    scale: 1,
                    rotate: 0,
                    rotateZ: [0, 0, 180, 180, 0]
                  }}
                  transition={{
                    scale: { delay: 0.3, duration: 0.5, ease: 'backOut' },
                    rotate: { delay: 0.3, duration: 0.5, ease: 'backOut' },
                    rotateZ: {
                      delay: 1,
                      repeat: Infinity,
                      duration: 3,
                      times: [0, 0.4, 0.6, 0.9, 1],
                      ease: 'easeInOut'
                    }
                  }}
                >
                  <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
                    <path
                      d="M6 2h12v6l-6 6 6 6v6H6v-6l6-6-6-6V2z"
                      stroke="#F78200"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <motion.path
                      d="M6 8h12"
                      stroke="#F78200"
                      strokeWidth="2"
                      strokeLinecap="round"
                      animate={{
                        opacity: [1, 0.3, 1]
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.5,
                        ease: 'easeInOut'
                      }}
                    />
                  </svg>
                </motion.div>
                <motion.p 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.3 }}
                  className="text-[#4f4f4f] font-medium text-[12px]"
                >
                  Day in progress: <span className="text-[#828282] font-normal">{elapsedTime}</span>
                </motion.p>
              </div>
              
              <div className="flex items-center gap-2">
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, duration: 0.3, ease: 'backOut' }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => jointCallUsers.length > 0 ? handleEndJointCall() : setShowJointCallModal(true)}
                  className={`px-3 py-1.5 border rounded-lg text-[11px] font-medium transition-all ${
                    jointCallUsers.length > 0 
                      ? 'bg-[#f9f9f9] border-[#e4e7eb] text-[#4f4f4f] hover:bg-[#f0f0f0]' 
                      : 'bg-white border-[#e4e7eb] text-[#4f4f4f] hover:bg-[#f9f9f9]'
                  }`}
                >
                  {jointCallUsers.length > 0 ? 'End Joint Call' : 'Start Joint Call'}
                </motion.button>
                
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.55, duration: 0.3, ease: 'backOut' }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowEndDayModal(true)}
                  className="px-3 py-1.5 bg-[#f9f9f9] border border-[#e4e7eb] rounded-lg text-[11px] text-[#4f4f4f] font-medium hover:bg-[#f0f0f0] transition-all"
                >
                  End Day
                </motion.button>
              </div>
            </motion.div>
            
            {/* Joint Call Status Subline */}
            {jointCallUsers.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="px-4 pb-2 pt-1.5 cursor-pointer"
                onClick={() => setShowJointCallStatusModal(true)}
              >
                <div className="flex items-center gap-2.5 max-w-7xl mx-auto">
                  <motion.svg
                    className="w-4 h-4 text-[#F78200]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </motion.svg>
                  <p className="text-[#828282] text-[12px]">
                    {jointCallUsers.length === 1 ? (
                      <>Joint call declared with <span className="font-medium text-[#4f4f4f]">{jointCallUsers[0].name}</span></>
                    ) : (
                      <>Joint call declared with <span className="font-medium text-[#4f4f4f]">{jointCallUsers[0].name}</span> & {jointCallUsers.length - 1} {jointCallUsers.length - 1 === 1 ? 'other' : 'others'}</>
                    )}
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: 'auto' }}
          exit={{ height: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="bg-[#FFF4ED] border-b border-[#FFD4B8] cursor-pointer hover:bg-[#FFEEE0] transition-colors overflow-hidden relative"
          onClick={handleOpenModal}
        >
          {/* Enhanced Shimmer effect overlay - more visible */}
          <motion.div 
            className="absolute inset-0 pointer-events-none z-[5]"
            style={{
              background: 'linear-gradient(110deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 40%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,0) 60%, rgba(255,255,255,0) 100%)',
              backgroundSize: '200% 100%',
            }}
            animate={{
              backgroundPosition: ['200% 0', '-200% 0']
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
              ease: 'linear',
              repeatDelay: 0.2
            }}
          />
          
          {/* Subtle pulsing glow */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
              ease: 'easeInOut'
            }}
            style={{
              background: 'radial-gradient(circle at 30% 50%, rgba(247,130,0,0.12) 0%, transparent 70%)'
            }}
          />
          
          <div className="px-4 py-2.5 flex items-center justify-between max-w-7xl mx-auto relative z-10 bg-gradient-to-r from-[#F7BD7C] to-[#FFD9B8] overflow-hidden">
            {/* Animated Shimmer Effect */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
                width: '50%',
              }}
              animate={{
                x: ['-100%', '250%']
              }}
              transition={{
                repeat: Infinity,
                duration: 2.5,
                ease: 'easeInOut',
                repeatDelay: 0.5
              }}
            />
            
            <div className="flex items-center gap-2.5 relative z-10">
              <motion.div 
                className="size-7 bg-[#FFE5D1] rounded-lg flex items-center justify-center"
                animate={{
                  scale: [1, 1.05, 1]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  ease: 'easeInOut'
                }}
              >
                <Sun className="w-3.5 h-3.5 text-[#F78200]" strokeWidth={2} />
              </motion.div>
              <p className="text-[#1a1a1a] text-[13px] font-medium">Hey 👋 ready to start your day?</p>
            </div>
            
            <motion.div
              className="relative z-10"
              animate={{ x: [0, 3, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            >
              <ChevronRight className="w-4 h-4 text-[#F78200]" strokeWidth={2} />
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Start Day Modal */}
      {showStartDayModal && (
        <div className="fixed inset-0 bg-black/50 z-[200] flex items-center justify-center p-4" onClick={() => setShowStartDayModal(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-labelledby="start-day-modal-title"
            aria-describedby="start-day-modal-description"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#e4e7eb]">
              <h2 id="start-day-modal-title" className="text-[#1a1a1a] text-[18px] font-semibold">Start Your Day</h2>
              <p id="start-day-modal-description" className="text-[#828282] text-[12px] mt-1">{format(new Date(), 'EEEE, MMM dd, yyyy')}</p>
            </div>

            {/* Form Content */}
            <div className="p-6 space-y-4">
              {/* Purpose Field */}
              <div>
                <label className="text-[#4f4f4f] font-medium mb-2 block text-[14px]">
                  Purpose <span className="text-[#F78200]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Visit clients, Team meeting..."
                  value={formData.purpose}
                  onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                  className="w-full px-4 py-3 border border-[#e4e7eb] rounded-lg text-[14px] text-[#4f4f4f] placeholder:text-[#bdbdbd] focus:outline-none focus:border-[#4f4f4f] transition-all"
                  autoFocus
                />
              </div>

              {/* Location Field */}
              <div>
                <label className="text-[#4f4f4f] font-medium mb-2 block text-[14px]">
                  Starting Location
                </label>
                <input
                  type="text"
                  placeholder="Office, Home, Field..."
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-3 border border-[#e4e7eb] rounded-lg text-[14px] text-[#4f4f4f] placeholder:text-[#bdbdbd] focus:outline-none focus:border-[#4f4f4f] transition-all"
                />
              </div>

              {/* Notes Field */}
              <div>
                <label className="text-[#4f4f4f] text-[13px] font-medium mb-2 block">
                  Notes
                </label>
                <textarea
                  placeholder="Additional notes or goals for today..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 border border-[#e4e7eb] rounded-lg text-[14px] text-[#4f4f4f] placeholder:text-[#bdbdbd] focus:outline-none focus:border-[#4f4f4f] transition-all resize-none"
                />
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-6 py-4 border-t border-[#e4e7eb] flex gap-3">
              <button
                onClick={() => setShowStartDayModal(false)}
                className="flex-1 px-4 py-3 border border-[#e4e7eb] rounded-lg text-[14px] text-[#828282] font-medium hover:bg-[#f9f9f9] active:scale-[0.98] transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitStartDay}
                className="flex-1 px-4 py-3 bg-[#F78200] rounded-lg text-[14px] text-white font-medium hover:bg-[#E67500] active:scale-[0.98] transition-all"
              >
                Start Day
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* End Day Modal */}
      {showEndDayModal && (
        <div className="fixed inset-0 bg-black/50 z-[200] flex items-center justify-center p-4" onClick={() => setShowEndDayModal(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#e4e7eb]">
              <h2 className="text-[#1a1a1a] text-[18px] font-semibold">End Your Day</h2>
              <p className="text-[#828282] text-[12px] mt-1">Total time: {elapsedTime}</p>
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="text-[#4f4f4f] text-[14px] leading-relaxed">
                Are you sure you want to end your day? This will reset your daily progress.
              </p>
            </div>

            {/* Footer Actions */}
            <div className="px-6 py-4 border-t border-[#e4e7eb] flex gap-3">
              <button
                onClick={() => setShowEndDayModal(false)}
                className="flex-1 px-4 py-3 border border-[#e4e7eb] rounded-lg text-[14px] text-[#828282] font-medium hover:bg-[#f9f9f9] active:scale-[0.98] transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleEndDay}
                className="flex-1 px-4 py-3 bg-[#4f4f4f] rounded-lg text-[14px] text-white font-medium hover:bg-[#3a3a3a] active:scale-[0.98] transition-all"
              >
                End Day
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Joint Call Modal */}
      {showJointCallModal && (
        <div className="fixed inset-0 bg-black/50 z-[200] flex items-end md:items-center justify-center" onClick={() => {
          setShowJointCallModal(false);
          setSelectedUsers([]);
          setJointCallSearchQuery('');
        }}>
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-t-[20px] md:rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden h-[85vh] md:h-auto md:max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="relative border-b border-[#E4E7EB] shrink-0">
              <div className="flex items-center h-[60px] px-4">
                <h2 className="text-[18px] font-medium text-[#4f4f4f]">Start Joint Call</h2>
                <button 
                  onClick={() => {
                    setShowJointCallModal(false);
                    setSelectedUsers([]);
                    setJointCallSearchQuery('');
                  }} 
                  className="ml-auto p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-[#828282]" />
                </button>
              </div>
              <p className="sr-only">Select up to 3 team members to join the call</p>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-hidden flex flex-col bg-white">
              {/* Search Bar */}
              <div className="px-5 pb-2 pt-4">
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#BDBDBD]">
                    <Search className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search Name..."
                    value={jointCallSearchQuery}
                    onChange={(e) => setJointCallSearchQuery(e.target.value)}
                    className="w-full h-[44px] bg-[#FCFCFC] border border-[#E4E7EB] rounded-[10px] pl-10 pr-4 text-[14px] text-[#4f4f4f] placeholder:text-[#BDBDBD] focus:outline-none focus:border-[#0095DA] transition-colors"
                  />
                </div>
              </div>

              {/* User List */}
              <div className="flex-1 overflow-y-auto px-5 py-2 space-y-4">
                {filteredTeamMembers.length > 0 ? (
                  filteredTeamMembers.map((member) => {
                    const isSelected = selectedUsers.some(user => user.id === member.id);
                    return (
                      <div 
                        key={member.id} 
                        className="flex items-start justify-between group border-b border-[#E4E7EB] pb-4 last:border-0 last:pb-0"
                      >
                        <div 
                          className="flex items-start gap-4 flex-1 cursor-pointer"
                          onClick={() => handleUserSelection(member)}
                        >
                          <div className="relative flex items-center justify-center shrink-0 pt-6">
                            <div className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${
                              isSelected
                              ? 'border-[#0095DA] bg-[#0095DA]' 
                              : 'border-[#828282] border-opacity-40'
                            }`}>
                              {isSelected && (
                                <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                              )}
                            </div>
                          </div>
                          
                          <div className="w-[70px] h-[70px] rounded-full overflow-hidden border border-[#E4E7EB] bg-gray-50 shrink-0">
                            <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                          </div>

                          <div className="flex-1 min-w-0">
                            <h3 className="text-[16px] font-medium text-[#4f4f4f] leading-[1.2] truncate">{member.name}</h3>
                            <p className="text-[12px] text-[#828282] font-normal mt-1 truncate">{member.role}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 text-center text-[#828282]">
                    <p className="text-[14px]">No team members found</p>
                  </div>
                )}
                
                {/* Spacer for bottom button */}
                <div className="h-20" />
              </div>
            </div>

            {/* Footer Action */}
            <div className="absolute bottom-0 left-0 right-0 bg-white p-4 border-t border-[#E4E7EB]">
              <button
                onClick={handleStartJointCall}
                disabled={selectedUsers.length === 0}
                className={`w-full h-[48px] rounded-[10px] text-[14px] font-medium transition-all ${
                  selectedUsers.length > 0
                    ? 'bg-[#F78200] text-white hover:bg-[#E67500] active:scale-[0.98]'
                    : 'bg-[#f0f0f0] text-[#bdbdbd] cursor-not-allowed'
                }`}
              >
                Start Call ({selectedUsers.length}/3)
              </button>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Joint Call Status Modal */}
      {showJointCallStatusModal && (
        <div className="fixed inset-0 bg-black/50 z-[200] flex items-center justify-center p-4" onClick={() => setShowJointCallStatusModal(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#e4e7eb] flex items-center justify-between">
              <div>
                <h2 className="text-[#1a1a1a] text-[18px] font-semibold">Joint Call</h2>
                <p className="text-[#828282] text-[12px] mt-1">
                  {jointCallUsers.length === 1 
                    ? `Joint call with ${jointCallUsers[0].name}` 
                    : `Joint call with ${jointCallUsers[0].name} and ${jointCallUsers.length - 1} other${jointCallUsers.length > 2 ? 's' : ''}`}
                </p>
              </div>
              <button onClick={() => setShowJointCallStatusModal(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-5 h-5 text-[#828282]" />
              </button>
            </div>

            {/* User List - Simple display without status badges or remove buttons */}
            <div className="p-6 space-y-3 max-h-[60vh] overflow-y-auto">
              {jointCallUsers.map((user) => (
                <div key={user.id} className="flex items-center gap-3 p-3 rounded-lg border border-[#e4e7eb]">
                  <div className="w-[50px] h-[50px] rounded-full overflow-hidden border border-[#E4E7EB] bg-gray-50 shrink-0">
                    <img src={user.image} alt={user.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[14px] font-medium text-[#4f4f4f] truncate">{user.name}</h3>
                    <p className="text-[11px] text-[#828282] truncate">{user.role}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-[#e4e7eb]">
              <button
                onClick={() => {
                  if (jointCallUsers.length > 0) {
                    handleEndJointCall();
                  }
                  setShowJointCallStatusModal(false);
                }}
                className="w-full px-4 py-3 rounded-lg text-[14px] font-medium active:scale-[0.98] transition-all bg-[#ff4d4f] text-white hover:bg-[#e63946]"
              >
                End Joint Call
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};