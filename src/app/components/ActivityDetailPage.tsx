import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import { Star, Search, Calendar as CalendarIcon, Plus } from 'lucide-react';
import FilterIcon from '../../imports/Icon-413-1223';
import { toast } from 'sonner';
import { buildTeamHierarchy, findMemberById, type TeamMember } from './teamHierarchyData';
import { TeamSelectionDrawer } from './TeamSelectionDrawer';

interface ActivityDetailPageProps {
  onBack: () => void;
  activity: {
    id: string;
    name: string;
    submitBy: string;
    rating: number;
    isUrgent?: boolean;
  };
}

// Mock submission data for the activity
const mockActivitySubmissions = [
  {
    id: '1',
    date: '2024-03-05T14:30:00',
    submissionStatus: 'Draft', // Maps to Open
    submittedBy: 'Rajesh Kumar',
    items: 5
  },
  {
    id: '2',
    date: '2024-03-04T09:15:00',
    submissionStatus: 'Submitted', // Maps to Close
    submittedBy: 'Priya Sharma',
    items: 3
  },
  {
    id: '3',
    date: '2024-03-03T16:45:00',
    submissionStatus: 'In Review', // Maps to Close
    submittedBy: 'Amit Singh',
    items: 2
  },
];

export function ActivityDetailPage({ onBack, activity }: ActivityDetailPageProps) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [dateFilter, setDateFilter] = React.useState('This Month');
  const [selectedApprovalStatus, setSelectedApprovalStatus] = React.useState('All');
  const [selectedSubmissionStatus, setSelectedSubmissionStatus] = React.useState('All');
  const [selectedViewFilter, setSelectedViewFilter] = React.useState('My Submission');
  const [isApprovalStatusDropdownOpen, setIsApprovalStatusDropdownOpen] = React.useState(false);
  const [isSubmissionStatusDropdownOpen, setIsSubmissionStatusDropdownOpen] = React.useState(false);
  const [isDateDropdownOpen, setIsDateDropdownOpen] = React.useState(false);
  const [isViewFilterDropdownOpen, setIsViewFilterDropdownOpen] = React.useState(false);
  
  const approvalStatusDropdownRef = React.useRef<HTMLDivElement>(null);
  const submissionStatusDropdownRef = React.useRef<HTMLDivElement>(null);
  const dateDropdownRef = React.useRef<HTMLDivElement>(null);
  const viewFilterDropdownRef = React.useRef<HTMLDivElement>(null);
  const approvalStatusButtonRef = React.useRef<HTMLButtonElement>(null);
  const submissionStatusButtonRef = React.useRef<HTMLButtonElement>(null);
  const dateButtonRef = React.useRef<HTMLButtonElement>(null);
  const viewFilterButtonRef = React.useRef<HTMLButtonElement>(null);
  const approvalStatusMenuRef = React.useRef<HTMLDivElement>(null);
  const submissionStatusMenuRef = React.useRef<HTMLDivElement>(null);
  const dateMenuRef = React.useRef<HTMLDivElement>(null);
  const viewFilterMenuRef = React.useRef<HTMLDivElement>(null);
  const [approvalStatusDropdownPosition, setApprovalStatusDropdownPosition] = React.useState({ top: 0, left: 0 });
  const [submissionStatusDropdownPosition, setSubmissionStatusDropdownPosition] = React.useState({ top: 0, left: 0 });
  const [dateDropdownPosition, setDateDropdownPosition] = React.useState({ top: 0, left: 0 });
  const [viewFilterDropdownPosition, setViewFilterDropdownPosition] = React.useState({ top: 0, left: 0 });

  // Calculate dropdown positions
  React.useEffect(() => {
    if (isApprovalStatusDropdownOpen && approvalStatusButtonRef.current) {
      const rect = approvalStatusButtonRef.current.getBoundingClientRect();
      setApprovalStatusDropdownPosition({
        top: rect.bottom + 4,
        left: rect.left
      });
    }
  }, [isApprovalStatusDropdownOpen]);

  React.useEffect(() => {
    if (isSubmissionStatusDropdownOpen && submissionStatusButtonRef.current) {
      const rect = submissionStatusButtonRef.current.getBoundingClientRect();
      setSubmissionStatusDropdownPosition({
        top: rect.bottom + 4,
        left: rect.left
      });
    }
  }, [isSubmissionStatusDropdownOpen]);

  React.useEffect(() => {
    if (isDateDropdownOpen && dateButtonRef.current) {
      const rect = dateButtonRef.current.getBoundingClientRect();
      setDateDropdownPosition({
        top: rect.bottom + 4,
        left: rect.left
      });
    }
  }, [isDateDropdownOpen]);

  React.useEffect(() => {
    if (isViewFilterDropdownOpen && viewFilterButtonRef.current) {
      const rect = viewFilterButtonRef.current.getBoundingClientRect();
      setViewFilterDropdownPosition({
        top: rect.bottom + 4,
        left: rect.left
      });
    }
  }, [isViewFilterDropdownOpen]);

  // Close dropdowns when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (approvalStatusDropdownRef.current && !approvalStatusDropdownRef.current.contains(event.target as Node) &&
          approvalStatusButtonRef.current && !approvalStatusButtonRef.current.contains(event.target as Node)) {
        setIsApprovalStatusDropdownOpen(false);
      }
      if (submissionStatusDropdownRef.current && !submissionStatusDropdownRef.current.contains(event.target as Node) &&
          submissionStatusButtonRef.current && !submissionStatusButtonRef.current.contains(event.target as Node)) {
        setIsSubmissionStatusDropdownOpen(false);
      }
      if (dateDropdownRef.current && !dateDropdownRef.current.contains(event.target as Node) &&
          dateButtonRef.current && !dateButtonRef.current.contains(event.target as Node)) {
        setIsDateDropdownOpen(false);
      }
      if (viewFilterDropdownRef.current && !viewFilterDropdownRef.current.contains(event.target as Node) &&
          viewFilterButtonRef.current && !viewFilterButtonRef.current.contains(event.target as Node)) {
        setIsViewFilterDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <AnimatePresence>
        <motion.div
          key="activity-detail-page"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'tween', duration: 0.3 }}
          className="fixed inset-0 bg-[#f9f9f9] z-[200] flex flex-col"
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
              <h1 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px] leading-[1.4] shrink-0">
                {activity.name}
              </h1>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto bg-[#f9f9f9]">
            {/* Alert Bar for Pending Approvals */}
            <div className="px-4 pt-4 pb-2">
              <motion.div
                onClick={() => toast.info('Opening submissions...')}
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
                  <span className="font-semibold">2</span> submissions required your approval! <span className="text-[#1a1a1a]">tap to see</span>
                </p>
              </motion.div>
            </div>

            {/* View Report Button */}
            <div className="px-4 pt-2 pb-0">
              <motion.button
                onClick={() => toast.info('Opening activity report...')}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-white border border-[#e4e7eb] rounded-lg flex items-center justify-between cursor-pointer hover:bg-[#f9f9f9] active:bg-[#f3f3f3] transition-colors p-3 shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <svg className="w-5 h-5 text-[#0095da]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                  <span className="text-[#333] font-medium text-[14px]">View Report</span>
                </div>
                <svg className="w-5 h-5 text-[#828282]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </motion.button>
            </div>

            {/* Search Bar */}
            <div className="px-4 pt-4 bg-[#f9f9f9]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#bdbdbd] pointer-events-none" />
                <input 
                  type="text" 
                  placeholder="Search submissions..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-[50px] pl-9 pr-3 bg-white border border-[#e0e0e0] rounded-[10px] text-[14px] text-[#333] placeholder:text-[#999] focus:outline-none focus:border-[#0095DA] transition-colors font-['Roboto',sans-serif]"
                />
              </div>
            </div>

            {/* Filter Chips */}
            <div className="px-4 pt-3 pb-0 bg-[#f9f9f9]">
              <div className="flex flex-wrap gap-3">
                {/* View Filter - First */}
                <div className="relative" ref={viewFilterDropdownRef}>
                  <button
                    ref={viewFilterButtonRef}
                    onClick={() => setIsViewFilterDropdownOpen(!isViewFilterDropdownOpen)}
                    className="h-[32px] rounded-[10px] px-3 flex items-center gap-2 bg-[rgba(0,149,218,0.1)] border border-[#0095da] transition-colors whitespace-nowrap touch-manipulation active:scale-95"
                  >
                    <span className="text-[12px] font-medium text-[#0095da]">
                      {selectedViewFilter}
                    </span>
                    <svg 
                      className="w-3 h-3 text-[#0095da] transition-transform"
                      style={{ transform: isViewFilterDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* View Filter Dropdown Menu */}
                  {isViewFilterDropdownOpen && (
                    <div
                      ref={viewFilterMenuRef}
                      className="fixed bg-white rounded-xl shadow-xl border border-[#e4e7eb] py-2 w-48 z-[200]"
                      style={{
                        top: `${viewFilterDropdownPosition.top}px`,
                        left: `${viewFilterDropdownPosition.left}px`,
                      }}
                    >
                      <button
                        onClick={() => {
                          setSelectedViewFilter('My Submission');
                          setIsViewFilterDropdownOpen(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                          selectedViewFilter === 'My Submission' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                        }`}
                      >
                        My Submission
                      </button>
                      <button
                        onClick={() => {
                          setSelectedViewFilter('Team Submission');
                          setIsViewFilterDropdownOpen(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                          selectedViewFilter === 'Team Submission' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                        }`}
                      >
                        Team Submission
                      </button>
                    </div>
                  )}
                </div>

                {/* Date Filter - Second */}
                <div className="relative" ref={dateDropdownRef}>
                  <button
                    ref={dateButtonRef}
                    onClick={() => setIsDateDropdownOpen(!isDateDropdownOpen)}
                    className="h-[32px] rounded-[10px] px-3 flex items-center gap-2 bg-[rgba(0,149,218,0.1)] border border-[#0095da] transition-colors whitespace-nowrap touch-manipulation active:scale-95"
                  >
                    <CalendarIcon className="w-3.5 h-3.5 text-[#0095da]" />
                    <span className="text-[12px] font-medium text-[#0095da]">
                      {dateFilter}
                    </span>
                  </button>

                  {/* Date Dropdown Menu */}
                  {isDateDropdownOpen && (
                    <div
                      ref={dateMenuRef}
                      className="fixed bg-white rounded-xl shadow-xl border border-[#e4e7eb] py-2 w-56 z-[200]"
                      style={{
                        top: `${dateDropdownPosition.top}px`,
                        left: `${dateDropdownPosition.left}px`,
                      }}
                    >
                      {['Today', 'Yesterday', 'This Week', 'This Month', 'Last Month'].map((option) => (
                        <button
                          key={option}
                          onClick={() => {
                            setDateFilter(option);
                            setIsDateDropdownOpen(false);
                          }}
                          className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                            dateFilter === option ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Approval Status Filter */}
                <div className="relative" ref={approvalStatusDropdownRef}>
                  <button
                    ref={approvalStatusButtonRef}
                    onClick={() => setIsApprovalStatusDropdownOpen(!isApprovalStatusDropdownOpen)}
                    className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-colors whitespace-nowrap touch-manipulation active:scale-95 ${
                      selectedApprovalStatus !== 'All'
                        ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095da]'
                        : 'bg-white border border-[#e4e7eb] hover:bg-gray-50'
                    }`}
                  >
                    <div className={`w-3.5 h-3.5 ${selectedApprovalStatus !== 'All' ? '[--fill-0:#0095da]' : '[--fill-0:#666]'}`}>
                      <FilterIcon />
                    </div>
                    <span className={`text-[12px] font-medium ${
                      selectedApprovalStatus !== 'All' ? 'text-[#0095da]' : 'text-[#4f4f4f]'
                    }`}>Approval Status</span>
                    {selectedApprovalStatus !== 'All' && (
                      <span className="bg-[#0095da] text-white text-[10px] px-1.5 py-0.5 rounded-full">
                        1
                      </span>
                    )}
                  </button>

                  {/* Approval Status Dropdown Menu */}
                  {isApprovalStatusDropdownOpen && (
                    <div
                      ref={approvalStatusMenuRef}
                      className="fixed bg-white rounded-xl shadow-xl border border-[#e4e7eb] py-2 w-48 z-[200]"
                      style={{
                        top: `${approvalStatusDropdownPosition.top}px`,
                        left: `${approvalStatusDropdownPosition.left}px`,
                      }}
                    >
                      <button
                        onClick={() => {
                          setSelectedApprovalStatus('All');
                          setIsApprovalStatusDropdownOpen(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                          selectedApprovalStatus === 'All' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                        }`}
                      >
                        All
                      </button>
                      <button
                        onClick={() => {
                          setSelectedApprovalStatus('Pending');
                          setIsApprovalStatusDropdownOpen(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                          selectedApprovalStatus === 'Pending' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                        }`}
                      >
                        Pending
                      </button>
                      <button
                        onClick={() => {
                          setSelectedApprovalStatus('Approved');
                          setIsApprovalStatusDropdownOpen(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                          selectedApprovalStatus === 'Approved' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                        }`}
                      >
                        Approved
                      </button>
                      <button
                        onClick={() => {
                          setSelectedApprovalStatus('Rejected');
                          setIsApprovalStatusDropdownOpen(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                          selectedApprovalStatus === 'Rejected' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                        }`}
                      >
                        Rejected
                      </button>
                    </div>
                  )}
                </div>

                {/* Submission Status Filter */}
                <div className="relative" ref={submissionStatusDropdownRef}>
                  <button
                    ref={submissionStatusButtonRef}
                    onClick={() => setIsSubmissionStatusDropdownOpen(!isSubmissionStatusDropdownOpen)}
                    className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-colors whitespace-nowrap touch-manipulation active:scale-95 ${
                      selectedSubmissionStatus !== 'All'
                        ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095da]'
                        : 'bg-white border border-[#e4e7eb] hover:bg-gray-50'
                    }`}
                  >
                    <div className={`w-3.5 h-3.5 ${selectedSubmissionStatus !== 'All' ? '[--fill-0:#0095da]' : '[--fill-0:#666]'}`}>
                      <FilterIcon />
                    </div>
                    <span className={`text-[12px] font-medium ${
                      selectedSubmissionStatus !== 'All' ? 'text-[#0095da]' : 'text-[#4f4f4f]'
                    }`}>Submission Status</span>
                    {selectedSubmissionStatus !== 'All' && (
                      <span className="bg-[#0095da] text-white text-[10px] px-1.5 py-0.5 rounded-full">
                        1
                      </span>
                    )}
                  </button>

                  {/* Submission Status Dropdown Menu */}
                  {isSubmissionStatusDropdownOpen && (
                    <div
                      ref={submissionStatusMenuRef}
                      className="fixed bg-white rounded-xl shadow-xl border border-[#e4e7eb] py-2 w-48 z-[200]"
                      style={{
                        top: `${submissionStatusDropdownPosition.top}px`,
                        left: `${submissionStatusDropdownPosition.left}px`,
                      }}
                    >
                      <button
                        onClick={() => {
                          setSelectedSubmissionStatus('All');
                          setIsSubmissionStatusDropdownOpen(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                          selectedSubmissionStatus === 'All' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                        }`}
                      >
                        All
                      </button>
                      <button
                        onClick={() => {
                          setSelectedSubmissionStatus('Open');
                          setIsSubmissionStatusDropdownOpen(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                          selectedSubmissionStatus === 'Open' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                        }`}
                      >
                        Open
                      </button>
                      <button
                        onClick={() => {
                          setSelectedSubmissionStatus('Close');
                          setIsSubmissionStatusDropdownOpen(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                          selectedSubmissionStatus === 'Close' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                        }`}
                      >
                        Close
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Summary Section */}
            <div className="px-4 pt-6 pb-0 bg-[#f9f9f9]">
              <div className="bg-white rounded-xl p-4 border border-[#e4e7eb] shadow-sm">
                <div className="flex flex-col gap-2.5 w-full">
                  {/* Top Row: Total Submissions and Submitted By */}
                  <div className="flex items-center gap-3 w-full">
                    {/* Total Submissions */}
                    <div className="flex flex-col gap-1.5 flex-1 p-2.5 rounded-lg bg-[#FAFAFA]">
                      <span className="text-[#4f4f4f] font-semibold leading-none text-[18px]">{mockActivitySubmissions.length}</span>
                      <span className="text-[#828282] leading-none text-[12px]">Total Submissions</span>
                    </div>

                    {/* Submitted By */}
                    <div className="flex flex-col gap-1.5 flex-1 p-2.5 rounded-lg bg-[#FAFAFA]">
                      <span className="text-[#4f4f4f] text-[18px] font-semibold leading-none">{new Set(mockActivitySubmissions.map(s => s.submittedBy)).size}</span>
                      <span className="text-[#828282] leading-none text-[12px]">Submitted By</span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="w-full h-[1px] bg-[#f0f0f0]"></div>

                  {/* Submission Status Row */}
                  <div className="flex items-center gap-3 w-full">
                    {/* Open */}
                    <div className="flex flex-col gap-1.5 flex-1 p-2.5 rounded-lg bg-[#EFF6FF]">
                      <span className="text-[#0095DA] text-[18px] font-semibold leading-none">{mockActivitySubmissions.filter(s => s.submissionStatus === 'Draft').length}</span>
                      <span className="text-[#828282] leading-none text-[12px]">Open</span>
                    </div>

                    {/* Close */}
                    <div className="flex flex-col gap-1.5 flex-1 p-2.5 rounded-lg bg-[#F3F4F6]">
                      <span className="text-[#6B7280] text-[18px] font-semibold leading-none">{mockActivitySubmissions.filter(s => s.submissionStatus === 'Submitted' || s.submissionStatus === 'In Review').length}</span>
                      <span className="text-[#828282] leading-none text-[12px]">Close</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Submission List Header */}
            <div className="px-4 pt-6 pb-2">
              <h2 className="text-[#333] font-semibold text-[18px]">Submission List</h2>
            </div>

            {/* Submission Cards */}
            <div className="px-4 pt-0 pb-6">
              <div className="space-y-3">
                {mockActivitySubmissions.map((submission) => {
                  // Parse date and time to display format
                  const submissionDate = new Date(submission.date);
                  const day = submissionDate.getDate();
                  const month = submissionDate.toLocaleDateString('en-US', { month: 'short' });
                  const year = submissionDate.getFullYear();
                  const hours = submissionDate.getHours();
                  const minutes = submissionDate.getMinutes();
                  const ampm = hours >= 12 ? 'PM' : 'AM';
                  const displayHours = hours % 12 || 12;
                  const displayMinutes = minutes.toString().padStart(2, '0');

                  return (
                    <div
                      key={submission.id}
                      className="bg-white rounded-[10px] p-4 border border-[#e4e7eb]"
                    >
                      {/* Top Row: Date & Time and Status Badge */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="text-[#4f4f4f] font-semibold leading-tight m-[0px] p-[0px] text-[16px]">
                          {day} {month} {year}, {displayHours}:{displayMinutes} {ampm}
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {/* Submission Status - Open/Close */}
                          <span className={`px-2 py-1 rounded font-semibold ${ submission.submissionStatus === 'Submitted' || submission.submissionStatus === 'In Review' ? 'bg-[#e5e7eb] text-[#6b7280]' : 'bg-[#dbeafe] text-[#1e40af]' } text-[10px]`}>
                            {submission.submissionStatus === 'Submitted' || submission.submissionStatus === 'In Review' ? 'CLOSED' : 'OPEN'}
                          </span>
                        </div>
                      </div>

                      {/* Submission Details */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[#828282] font-normal text-[14px]">Submission ID:</span>
                          <span className="text-[#333] font-medium text-[14px]">ACT-2024-{submission.id.padStart(4, '0')}</span>
                        </div>
                        {/* Only show "Submitted by" when viewing Team Submission */}
                        {selectedViewFilter === 'Team Submission' && (
                          <div className="flex items-center justify-between">
                            <span className="text-[#828282] font-normal text-[14px]">Submitted by:</span>
                            <span className="text-[#333] font-medium text-[14px]">{submission.submittedBy}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Floating Submit New Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        transition={{ 
          type: "tween",
          duration: 0.5,
          ease: [0.25, 0.1, 0.25, 1],
        }}
        className="fixed bottom-6 right-6 z-[250] bg-gradient-to-r from-[#F78200] to-[#FF9A33] text-white rounded-full h-14 px-5 flex items-center justify-center gap-2.5 shadow-lg hover:shadow-xl active:scale-95 transition-shadow group"
        onClick={() => toast.success('Submit New Activity clicked')}
        aria-label="Submit New"
      >
        <Plus className="w-6 h-6 group-active:scale-90 transition-transform shrink-0" />
        <span className="font-['Roboto',sans-serif] font-medium text-[15px] whitespace-nowrap">
          Submit New
        </span>
      </motion.button>
    </>
  );
}