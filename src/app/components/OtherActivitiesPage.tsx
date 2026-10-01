import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import { Search, Star } from 'lucide-react';
import { ActivityDetailPage } from './ActivityDetailPage';
import { toast } from 'sonner';

interface Activity {
  id: string;
  name: string;
  submitBy: string;
  rating: number;
  isUrgent?: boolean;
  summary: {
    totalSubmissions: number;
    submittedBy: number;
    open: number;
    close: number;
  };
}

const mockActivities: Activity[] = [
  {
    id: '1',
    name: 'Sales Team Training - Q1 Product Line',
    submitBy: '08 Mar 2026',
    rating: 4.5,
    isUrgent: true,
    summary: {
      totalSubmissions: 10,
      submittedBy: 5,
      open: 3,
      close: 2,
    },
  },
  {
    id: '2',
    name: 'Regional Coaching Session',
    submitBy: '10 Mar 2026',
    rating: 5,
    summary: {
      totalSubmissions: 8,
      submittedBy: 4,
      open: 2,
      close: 2,
    },
  },
  {
    id: '3',
    name: 'New Product Launch Briefing',
    submitBy: '12 Mar 2026',
    rating: 4.8,
    isUrgent: true,
    summary: {
      totalSubmissions: 12,
      submittedBy: 6,
      open: 4,
      close: 2,
    },
  },
  {
    id: '4',
    name: 'Team Performance Review Meeting',
    submitBy: '15 Mar 2026',
    rating: 4.2,
    summary: {
      totalSubmissions: 6,
      submittedBy: 3,
      open: 1,
      close: 2,
    },
  },
  {
    id: '5',
    name: 'Customer Engagement Workshop',
    submitBy: '18 Mar 2026',
    rating: 4.6,
    summary: {
      totalSubmissions: 9,
      submittedBy: 5,
      open: 2,
      close: 2,
    },
  },
  {
    id: '6',
    name: 'Brand Strategy Alignment Session',
    submitBy: '20 Mar 2026',
    rating: 4.3,
    summary: {
      totalSubmissions: 7,
      submittedBy: 4,
      open: 1,
      close: 2,
    },
  },
  {
    id: '7',
    name: 'Field Team Coordination Meeting',
    submitBy: '25 Mar 2026',
    rating: 4.7,
    summary: {
      totalSubmissions: 11,
      submittedBy: 6,
      open: 3,
      close: 2,
    },
  },
];

interface OtherActivitiesPageProps {
  onBack: () => void;
}

export function OtherActivitiesPage({ onBack }: OtherActivitiesPageProps) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedActivity, setSelectedActivity] = React.useState<Activity | null>(null);

  // If activity is selected, show detail page
  if (selectedActivity) {
    return (
      <ActivityDetailPage
        activity={selectedActivity}
        onBack={() => setSelectedActivity(null)}
      />
    );
  }

  return (
    <>
      <AnimatePresence>
        <motion.div
          key="other-activities-page"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'tween', duration: 0.3 }}
          className="fixed inset-0 bg-[#f9f9f9] z-[150] flex flex-col"
          style={{ minHeight: '100dvh' }}
        >
          {/* Header */}
          <div className="h-[54px] shrink-0 bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center px-4 z-50 relative">
            <div className="flex gap-[12px] items-center">
              <button 
                onClick={onBack} 
                className="flex items-center justify-center shrink-0 p-0 hover:opacity-70 active:opacity-50 transition-opacity touch-manipulation"
              >
                <div className="w-[32px] h-[32px] rotate-180">
                  <NavigateNextFill1Wght400Grad0Opsz482 onClick={onBack} />
                </div>
              </button>
              <h1 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px] leading-[1.4] shrink-0 text-nowrap">
                Other Activities
              </h1>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto bg-[#f9f9f9]">
            {/* Alert Bar for Pending Tasks */}
            <div className="px-4 pt-3 pb-2">
              <motion.div
                onClick={() => toast.info('Opening tasks...')}
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ 
                  opacity: 1, 
                  y: 0, 
                  scale: 1,
                }}
                transition={{ 
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                  delay: 0.2
                }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#EDD99A] border border-[#E2B93B] rounded-lg flex items-center cursor-pointer hover:bg-[#E8CE8F] active:bg-[#E2C184] transition-colors p-[12px] gap-2 shadow-md relative overflow-hidden"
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
                  Other <span className="font-semibold">5</span> tasks requiring your attention! <span className="text-[#1a1a1a]">tap to see</span>
                </p>
              </motion.div>
            </div>

            {/* Search Bar */}
            <div className="px-4 pt-4 bg-[#f9f9f9]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#bdbdbd] pointer-events-none" />
                <input 
                  type="text" 
                  placeholder="Search activities..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-[50px] pl-9 pr-3 bg-white border border-[#e0e0e0] rounded-[10px] text-[14px] text-[#333] placeholder:text-[#999] focus:outline-none focus:border-[#0095DA] transition-colors font-['Roboto',sans-serif]"
                />
              </div>
            </div>

            {/* Activity Cards */}
            <div className="px-4 pt-4 pb-4">
              <div className="space-y-3">
                {mockActivities.map((activity) => (
                  <div
                    key={activity.id}
                    onClick={() => setSelectedActivity(activity)}
                    className="bg-white rounded-[10px] p-4 border border-[#e4e7eb] hover:border-[#0095DA] transition-colors cursor-pointer"
                  >
                    {/* Activity Name with Arrow */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="font-semibold leading-tight m-[0px] p-[0px] flex-1 text-[#333333] text-[16px]">
                        {activity.name}
                      </div>
                      <div className="w-[24px] h-[24px] shrink-0">
                        <NavigateNextFill1Wght400Grad0Opsz482 onClick={() => {}} />
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="h-[1px] bg-[#e4e7eb] mb-3"></div>

                    {/* Submit By and Rating in One Row */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[#828282] font-normal text-[14px]">Submit by:</span>
                        <span className="text-[#333] font-medium text-[#4f4f4f] text-[14px]">{activity.submitBy}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-[1px] h-[16px] bg-[#e4e7eb]"></div>
                        <Star className="w-3.5 h-3.5 fill-[#FFA500] text-[#FFA500]" />
                        <span className="text-[#333] font-medium text-[#4f4f4f] text-[14px]">
                          {activity.rating.toFixed(1)}
                        </span>
                      </div>
                    </div>

                    {/* Summary Section */}
                    <div className="bg-[#FAFAFA] rounded-lg p-3 border border-[#f0f0f0]">
                      <div className="flex flex-col gap-2 w-full">
                        {/* Top Row: Total Submissions and Submitted By */}
                        <div className="flex items-center gap-2 w-full">
                          {/* Total Submissions */}
                          <div className="flex flex-col gap-1 flex-1 p-2 rounded-md bg-white">
                            <span className="text-[#4f4f4f] font-semibold leading-none text-[18px]">{activity.summary.totalSubmissions}</span>
                            <span className="text-[#828282] leading-none text-[12px]">Total Submissions</span>
                          </div>

                          {/* Submitted By */}
                          <div className="flex flex-col gap-1 flex-1 p-2 rounded-md bg-white">
                            <span className="text-[#4f4f4f] font-semibold leading-none text-[18px]">{activity.summary.submittedBy}</span>
                            <span className="text-[#828282] leading-none text-[12px]">Submitted By</span>
                          </div>
                        </div>

                        {/* Divider */}
                        <div className="w-full h-[1px] bg-[#e4e7eb]"></div>

                        {/* Submission Status Row */}
                        <div className="flex items-center gap-2 w-full">
                          {/* Open */}
                          <div className="flex flex-col gap-1 flex-1 p-2 rounded-md bg-[#EFF6FF]">
                            <span className="text-[#0095DA] font-semibold leading-none text-[18px]">{activity.summary.open}</span>
                            <span className="text-[#828282] leading-none text-[12px]">Open</span>
                          </div>

                          {/* Close */}
                          <div className="flex flex-col gap-1 flex-1 p-2 rounded-md bg-[#F3F4F6]">
                            <span className="text-[#6B7280] font-semibold leading-none text-[18px]">{activity.summary.close}</span>
                            <span className="text-[#828282] leading-none text-[12px]">Close</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
}