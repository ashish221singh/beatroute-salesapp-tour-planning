import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import { Search, CheckCircle2, AlertCircle } from 'lucide-react';
import { ExpenseApprovalBottomSheet } from './ExpenseApprovalBottomSheet';
import { toast } from 'sonner';

interface UserExpenseData {
  id: string;
  name: string;
  role: string;
  image: string;
  totalClaim: number;
  approvedClaim: number;
  total: number;
  approved: number;
  pending: number;
  rejected: number;
  flag: {
    status: 'good' | 'review';
    insights: string[];
  };
}

interface UserExpenseDetailPageProps {
  onBack: () => void;
  userData: UserExpenseData;
}

// Mock data for user's pending submissions
interface ExpenseSubmission {
  id: string;
  type: string;
  date: string;
  billDate: string;
  claimAmount: string;
  approvedAmount: string;
  approvalStatus: string;
  submissionStatus: string;
  duration: string;
  flag: {
    status: 'good' | 'review';
    insights: string[];
  };
}

const mockUserSubmissions: ExpenseSubmission[] = [
  {
    id: '1',
    type: 'Travel',
    date: '2026-03-08T10:30:00',
    billDate: '2026-03-08',
    claimAmount: '₹2,450',
    approvedAmount: '₹0',
    approvalStatus: 'Pending',
    submissionStatus: 'In Review',
    duration: 'Mar 8 - Mar 8',
    flag: {
      status: 'good',
      insights: []
    }
  },
  {
    id: '2',
    type: 'Meal',
    date: '2026-03-08T14:15:00',
    billDate: '2026-03-08',
    claimAmount: '₹850',
    approvedAmount: '₹0',
    approvalStatus: 'Pending',
    submissionStatus: 'In Review',
    duration: 'Mar 8 - Mar 8',
    flag: {
      status: 'review',
      insights: [
        'Receipt date doesn\'t match bill date',
        'Amount exceeds meal policy limit by ₹350'
      ]
    }
  },
  {
    id: '3',
    type: 'Hotel',
    date: '2026-03-08T09:00:00',
    billDate: '2026-03-08',
    claimAmount: '₹5,200',
    approvedAmount: '₹0',
    approvalStatus: 'Pending',
    submissionStatus: 'In Review',
    duration: 'Mar 6 - Mar 8',
    flag: {
      status: 'review',
      insights: [
        'Missing GST details on invoice',
        'Hotel not in approved vendor list'
      ]
    }
  },
  {
    id: '4',
    type: 'Travel',
    date: '2026-03-07T11:00:00',
    billDate: '2026-03-07',
    claimAmount: '₹1,950',
    approvedAmount: '₹0',
    approvalStatus: 'Pending',
    submissionStatus: 'In Review',
    duration: 'Mar 7 - Mar 7',
    flag: {
      status: 'good',
      insights: []
    }
  },
  {
    id: '5',
    type: 'Meal',
    date: '2026-03-07T13:30:00',
    billDate: '2026-03-07',
    claimAmount: '₹650',
    approvedAmount: '₹0',
    approvalStatus: 'Pending',
    submissionStatus: 'In Review',
    duration: 'Mar 7 - Mar 7',
    flag: {
      status: 'good',
      insights: []
    }
  },
  {
    id: '6',
    type: 'Travel',
    date: '2026-03-06T10:00:00',
    billDate: '2026-03-06',
    claimAmount: '₹2,800',
    approvedAmount: '₹0',
    approvalStatus: 'Pending',
    submissionStatus: 'In Review',
    duration: 'Mar 4 - Mar 6',
    flag: {
      status: 'review',
      insights: [
        'Distance exceeds policy limit'
      ]
    }
  },
  {
    id: '7',
    type: 'Hotel',
    date: '2026-03-05T19:00:00',
    billDate: '2026-03-05',
    claimAmount: '₹6,500',
    approvedAmount: '₹0',
    approvalStatus: 'Pending',
    submissionStatus: 'In Review',
    duration: 'Mar 4 - Mar 5',
    flag: {
      status: 'good',
      insights: []
    }
  },
  {
    id: '8',
    type: 'Meal',
    date: '2026-03-05T12:00:00',
    billDate: '2026-03-05',
    claimAmount: '₹750',
    approvedAmount: '₹0',
    approvalStatus: 'Pending',
    submissionStatus: 'In Review',
    duration: 'Mar 5 - Mar 5',
    flag: {
      status: 'good',
      insights: []
    }
  },
];

export function UserExpenseDetailPage({ onBack, userData }: UserExpenseDetailPageProps) {
  console.log('UserExpenseDetailPage rendered with:', userData);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedSubmissionIds, setSelectedSubmissionIds] = React.useState<string[]>([]);
  const [activeStickyDate, setActiveStickyDate] = React.useState<string>('');
  const [showApprovalSheet, setShowApprovalSheet] = React.useState(false);
  
  // Filter submissions based on search
  const filteredSubmissions = mockUserSubmissions.filter(submission =>
    submission.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Group submissions by billDate
  const groupedByDate = React.useMemo(() => {
    const groups: { [key: string]: ExpenseSubmission[] } = {};
    
    filteredSubmissions.forEach(submission => {
      const dateKey = submission.billDate;
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(submission);
    });

    // Sort dates in descending order (newest first)
    const sortedDates = Object.keys(groups).sort((a, b) => 
      new Date(b).getTime() - new Date(a).getTime()
    );

    return sortedDates.map(date => ({
      date,
      submissions: groups[date]
    }));
  }, [filteredSubmissions]);

  // Set initial sticky date
  React.useEffect(() => {
    if (groupedByDate.length > 0 && !activeStickyDate) {
      setActiveStickyDate(groupedByDate[0].date);
    }
  }, [groupedByDate, activeStickyDate]);

  // Handle select all checkbox
  const allSelected = filteredSubmissions.length > 0 && selectedSubmissionIds.length === filteredSubmissions.length;
  const someSelected = selectedSubmissionIds.length > 0 && selectedSubmissionIds.length < filteredSubmissions.length;

  const handleSelectAll = () => {
    if (allSelected) {
      setSelectedSubmissionIds([]);
    } else {
      setSelectedSubmissionIds(filteredSubmissions.map(s => s.id));
    }
  };

  const handleToggleSubmission = (submissionId: string) => {
    setSelectedSubmissionIds(prev => 
      prev.includes(submissionId) 
        ? prev.filter(id => id !== submissionId)
        : [...prev, submissionId]
    );
  };

  const handleApprove = () => {
    setShowApprovalSheet(true);
  };

  const handleConfirmApproval = (approvedAmounts?: { [key: string]: string }) => {
    console.log('Approving submissions:', selectedSubmissionIds);
    console.log('Approved amounts:', approvedAmounts);
    // Here you would call your API to approve the selected submissions
    setShowApprovalSheet(false);
    setSelectedSubmissionIds([]);
    toast.success('Submissions approved successfully!');
  };

  const handleReject = () => {
    console.log('Rejecting submissions:', selectedSubmissionIds);
    // Here you would call your API to reject the selected submissions
    setSelectedSubmissionIds([]);
    toast.error('Submissions rejected successfully!');
  };

  // Handle scroll to update sticky header
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollTop = e.currentTarget.scrollTop;
    
    // Find which date section is currently visible
    for (const group of groupedByDate) {
      const element = document.getElementById(`date-section-${group.date}`);
      if (element) {
        const rect = element.getBoundingClientRect();
        // Account for header height (54px) + search (50px + padding) + select all area
        const threshold = 180;
        if (rect.top <= threshold && rect.bottom > threshold) {
          setActiveStickyDate(group.date);
          break;
        }
      }
    }
  };

  // Format date for display
  const formatDateHeader = (dateStr: string) => {
    const date = new Date(dateStr);
    const day = date.getDate();
    const month = date.toLocaleDateString('en-US', { month: 'long' });
    return `${day} ${month} Expenses`;
  };

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'tween', duration: 0.3 }}
      className="fixed inset-0 bg-[#f9f9f9] z-[180] flex flex-col"
      style={{ minHeight: '100dvh' }}
    >
      {/* Header */}
      <div className="h-[54px] shrink-0 bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center px-4 z-50 relative">
        <div className="flex gap-[12px] items-center w-full">
          <button 
            onClick={onBack} 
            className="flex items-center justify-center shrink-0 p-0 hover:opacity-70 active:opacity-50 transition-opacity touch-manipulation"
          >
            <div className="w-[32px] h-[32px] rotate-180">
              <NavigateNextFill1Wght400Grad0Opsz482 />
            </div>
          </button>
          <h1 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px] leading-[1.4] truncate">
            {userData.name}'s pending claims
          </h1>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto bg-[#f9f9f9]" onScroll={handleScroll}>
        {/* Search Bar */}
        <div className="px-4 pt-4 bg-[#f9f9f9]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#bdbdbd] pointer-events-none" />
            <input 
              type="text" 
              placeholder="Search expenses..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-[50px] pl-9 pr-3 bg-white border border-[#e0e0e0] rounded-[10px] text-[14px] text-[#333] placeholder:text-[#999] focus:outline-none focus:border-[#0095DA] transition-colors font-['Roboto',sans-serif]"
            />
          </div>
        </div>

        {/* Select All Checkbox */}
        {filteredSubmissions.length > 0 && (
          <div className="px-4 pt-4 pb-2">
            <label className="inline-flex items-center gap-3 cursor-pointer select-none bg-[#f5f5f5] rounded-full px-4 py-2.5">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={handleSelectAll}
                  className="w-5 h-5 rounded border-2 border-[#0095DA] bg-white checked:bg-[#0095DA] checked:border-[#0095DA] focus:outline-none focus:ring-2 focus:ring-[#0095DA] focus:ring-offset-1 cursor-pointer appearance-none"
                  style={{
                    backgroundImage: allSelected
                      ? "url(\"data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M12.207 4.793a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L6.5 9.086l4.293-4.293a1 1 0 011.414 0z'/%3e%3c/svg%3e\")"
                      : 'none',
                    backgroundSize: '100% 100%',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                  }}
                />
              </div>
              <span className="text-[#333] font-medium text-[14px]">
                Select All ({filteredSubmissions.length})
              </span>
            </label>
          </div>
        )}

        {/* Submission Cards - Same design as expense page */}
        <div className="px-4 pt-4 pb-6">
          <div className="space-y-3">
            {groupedByDate.map(group => (
              <div key={group.date} id={`date-section-${group.date}`} className="pt-5 first:pt-0">
                {/* Date Header */}
                <div className="sticky top-0 z-40 bg-[#f9f9f9] px-4 py-2 text-[#333] font-medium leading-[1.4] text-left text-[18px]">
                  {formatDateHeader(group.date)}
                </div>

                {/* Submissions for this date */}
                <div className="space-y-3 mt-2">
                  {group.submissions.map((expense) => {
                    // Parse date and time to display format
                    const expenseDate = new Date(expense.date);
                    const day = expenseDate.getDate();
                    const month = expenseDate.toLocaleDateString('en-US', { month: 'short' });
                    const year = expenseDate.getFullYear();
                    const hours = expenseDate.getHours();
                    const minutes = expenseDate.getMinutes();
                    const ampm = hours >= 12 ? 'PM' : 'AM';
                    const displayHours = hours % 12 || 12;
                    const displayMinutes = minutes.toString().padStart(2, '0');
                    
                    // Get status badge color
                    const getApprovalStatusColor = (status: string) => {
                      switch (status) {
                        case 'Approved':
                          return 'bg-[#d1fae5] text-[#065f46] border-[#6ee7b7]';
                        case 'Rejected':
                          return 'bg-[#fee2e2] text-[#991b1b] border-[#fca5a5]';
                        case 'Pending':
                          return 'bg-[#fef3c7] text-[#92400e] border-[#fde68a]';
                        default:
                          return 'bg-[#f3f4f6] text-[#4b5563] border-[#d1d5db]';
                      }
                    };

                    const isSelected = selectedSubmissionIds.includes(expense.id);

                    return (
                      <div
                        key={expense.id}
                        className={`relative bg-white rounded-[10px] p-4 border transition-all ${
                          isSelected ? 'border-[#0095DA] ring-2 ring-[#0095DA]/20' : 'border-[#e4e7eb]'
                        }`}
                      >
                        {/* Top Row: Checkbox + Date & Time + Status Badges */}
                        <div className="flex items-start gap-3 mb-3">
                          {/* Checkbox */}
                          <div className="relative shrink-0 flex items-center justify-center">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleToggleSubmission(expense.id)}
                              onClick={(e) => e.stopPropagation()}
                              className="w-5 h-5 rounded border-2 border-[#0095DA] bg-white checked:bg-[#0095DA] checked:border-[#0095DA] focus:outline-none focus:ring-2 focus:ring-[#0095DA] focus:ring-offset-1 cursor-pointer appearance-none"
                              style={{
                                backgroundImage: isSelected
                                  ? "url(\"data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M12.207 4.793a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L6.5 9.086l4.293-4.293a1 1 0 011.414 0z'/%3e%3c/svg%3e\")"
                                  : 'none',
                                backgroundSize: '100% 100%',
                                backgroundPosition: 'center',
                                backgroundRepeat: 'no-repeat'
                              }}
                            />
                          </div>

                          {/* Date & Time + Status Badges */}
                          <div className="flex-1 flex items-center justify-between gap-2 min-w-0">
                            <div className="text-[#4f4f4f] font-semibold leading-tight truncate text-[16px]">
                              {expense.type}, {day} {month} {year}
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              {/* Payment Status - Paid/Unpaid */}
                              <span className={`px-2 py-1 rounded font-semibold ${ expense.approvalStatus === 'Approved' ? 'bg-[#d1fae5] text-[#065f46]' : 'bg-[#fef3c7] text-[#92400e]' } text-[10px]`}>
                                {expense.approvalStatus === 'Approved' ? 'PAID' : 'UNPAID'}
                              </span>
                              {/* Approval Status */}
                              {expense.approvalStatus !== 'Not Applicable' && (
                                <span className={`px-2 py-1 rounded text-[10px] font-semibold ${getApprovalStatusColor(expense.approvalStatus)}`}>
                                  {expense.approvalStatus.toUpperCase()}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Intelligence Banner */}
                        {expense.flag.status === 'good' ? (
                          <div className="mb-3 bg-[#F0FDF4] border border-[#86EFAC] rounded-lg p-3 flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                            <span className="text-[#059669] text-[12px] font-semibold">Good to Approve</span>
                          </div>
                        ) : (
                          <div className="mb-3 bg-[#FFF7ED] border border-[#FED7AA] rounded-lg p-3">
                            <div className="flex items-start gap-2 mb-1">
                              <AlertCircle className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                              <span className="text-[#EA580C] text-[12px] font-semibold">Needs Review</span>
                            </div>
                            <ul className="space-y-0.5">
                              {expense.flag.insights.map((insight, index) => (
                                <li key={index} className="text-[#9A3412] leading-[1.4] text-[12px]">
                                  • {insight}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Amounts */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[#828282] font-normal text-[14px]">Expense Duration:</span>
                            <span className="text-[#333] font-medium text-[14px]">{expense.duration}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[#828282] font-normal text-[14px]">Submission Date:</span>
                            <span className="text-[#333] font-medium text-[14px]">
                              {new Date(expense.billDate).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[#828282] font-normal text-[14px]">Submission ID:</span>
                            <span className="text-[#333] font-medium text-[14px]">EXP-2024-{expense.id.padStart(4, '0')}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[#828282] font-normal text-[14px]">Claim Amount:</span>
                            <div className="flex items-center gap-2">
                              {/* Auto-calculated chip for Travel type */}
                              {expense.type === 'Travel' && (
                                <motion.div
                                  initial={{ scale: 0.8, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  transition={{ duration: 0.3 }}
                                  className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] shadow-sm"
                                >
                                  <motion.div
                                    animate={{ 
                                      rotate: [0, 360],
                                    }}
                                    transition={{ 
                                      duration: 2,
                                      repeat: Infinity,
                                      ease: "linear"
                                    }}
                                  >
                                    <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                                    </svg>
                                  </motion.div>
                                  <span className="text-white text-[9px] font-semibold">Auto-calculated</span>
                                </motion.div>
                              )}
                              <span className="text-[#333] font-medium text-[14px]">{expense.claimAmount}</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[#828282] font-normal text-[14px]">Approved Amount:</span>
                            <span className={`font-medium ${ expense.approvalStatus === 'Approved' ? 'text-[#059669]' : expense.approvalStatus === 'Rejected' ? 'text-[#dc2626]' : 'text-[#828282]' } text-[14px]`}>
                              {expense.approvedAmount}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Empty State */}
                  {group.submissions.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-10 text-center">
                      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                        <Search className="w-8 h-8 text-gray-300" />
                      </div>
                      <p className="text-gray-500 font-medium">No submissions found</p>
                      <p className="text-gray-400 text-sm mt-1">Try adjusting your search</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Action Bar - Only show when items are selected */}
      <AnimatePresence>
        {selectedSubmissionIds.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#e4e7eb] shadow-[0_-4px_20px_0_rgba(0,0,0,0.1)] z-[170] p-4"
          >
            <div className="flex items-center gap-3 w-full">
              <button
                onClick={handleReject}
                className="flex-1 bg-[#f5f5f5] text-[#4f4f4f] rounded-[10px] font-medium text-[15px] leading-[1.4] transition-colors hover:bg-[#e5e5e5] active:bg-[#d4d4d4] px-[24px] py-[16px]"
              >
                Reject
              </button>
              <button
                onClick={handleApprove}
                className="flex-1 bg-gradient-to-r from-[#F78200] to-[#FF9A33] text-white rounded-[10px] font-medium text-[15px] leading-[1.4] transition-all hover:shadow-lg active:scale-[0.98] px-[24px] py-[16px]"
              >
                Approve
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Approval Bottom Sheet */}
      <ExpenseApprovalBottomSheet
        isOpen={showApprovalSheet}
        onClose={() => setShowApprovalSheet(false)}
        onConfirm={handleConfirmApproval}
        expenses={mockUserSubmissions.filter(s => selectedSubmissionIds.includes(s.id))}
        mode={selectedSubmissionIds.length === 1 ? 'transaction' : 'user'}
        userName={userData.name}
        userRole={userData.role}
        userImage={userData.image}
      />
    </motion.div>
  );
}