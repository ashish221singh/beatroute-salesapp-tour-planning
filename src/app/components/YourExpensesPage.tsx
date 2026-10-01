import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import { Search, Calendar as CalendarIcon, Plus, CheckCircle2, AlertCircle } from 'lucide-react';
import FilterIcon from '../../imports/Icon-413-1223';
import { toast } from 'sonner';
import userImage from "figma:asset/c7877bd19c9fe2c15eb7a3a98c7635acbd0b7aff.png";
import { UserExpenseDetailPage } from './UserExpenseDetailPage';
import { ExpenseApprovalBottomSheet } from './ExpenseApprovalBottomSheet';

interface YourExpensesPageProps {
  onBack: () => void;
}

// Intelligence flag types
type FlagStatus = 'good' | 'review';
interface IntelligenceFlag {
  status: FlagStatus;
  insights: string[];
}

// Mock data for users pending approval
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
  flag: IntelligenceFlag;
}

const mockUsersForApproval: UserExpenseData[] = [
  {
    id: '1',
    name: 'Aarav Sharma',
    role: '(TSM)',
    image: 'https://images.unsplash.com/photo-1649433658557-54cf58577c68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
    totalClaim: 45600,
    approvedClaim: 32400,
    total: 12,
    approved: 7,
    pending: 3,
    rejected: 2,
    flag: {
      status: 'good',
      insights: ['All claims within policy limits', 'Locations match activity logs', 'No duplicate bills found']
    }
  },
  {
    id: '2',
    name: 'Simran Verma',
    role: '(SR)',
    image: 'https://images.unsplash.com/photo-1741707041252-b5ee1ecfd155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
    totalClaim: 38900,
    approvedClaim: 35200,
    total: 10,
    approved: 8,
    pending: 2,
    rejected: 0,
    flag: {
      status: 'review',
      insights: ['1 bill exceeds daily limit by ₹1,200', 'Duplicate bill detected for Travel expense']
    }
  },
  {
    id: '3',
    name: 'Vikram Patel',
    role: '(P)',
    image: 'https://images.unsplash.com/photo-1656221009909-4f202547cd94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
    totalClaim: 52300,
    approvedClaim: 41800,
    total: 15,
    approved: 9,
    pending: 4,
    rejected: 2,
    flag: {
      status: 'review',
      insights: ['Hotel bill from Mumbai, no activity logged', 'Missing receipt for ₹3,500 meal claim']
    }
  },
  {
    id: '4',
    name: 'Neha Gupta',
    role: '(TSM)',
    image: 'https://images.unsplash.com/photo-1672075270227-ddf5cb181a79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
    totalClaim: 29800,
    approvedClaim: 27500,
    total: 8,
    approved: 7,
    pending: 1,
    rejected: 0,
    flag: {
      status: 'good',
      insights: ['All claims verified', 'Complete documentation', 'Activity matches expenses']
    }
  },
  {
    id: '5',
    name: 'Rohan Singh',
    role: '(SR)',
    image: 'https://images.unsplash.com/photo-1604808349890-31d983a43dc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
    totalClaim: 61200,
    approvedClaim: 48900,
    total: 18,
    approved: 11,
    pending: 5,
    rejected: 2,
    flag: {
      status: 'review',
      insights: ['2 claims exceed category limits', 'Bill dated from non-working day']
    }
  },
];

// Mock data for expenses
interface ExpenseData {
  id: string;
  type: string;
  date: string;
  billDate: string;
  claimAmount: string;
  approvedAmount: string;
  approvalStatus: string;
  submissionStatus: string;
  submittedBy: string;
  duration: string;
}

const mockExpenses: ExpenseData[] = [
  {
    id: '1',
    type: 'Travel',
    date: '2026-03-08T10:30:00',
    billDate: '2026-03-08',
    claimAmount: '₹2,450',
    approvedAmount: '₹2,450',
    approvalStatus: 'Approved',
    submissionStatus: 'Submitted',
    submittedBy: 'Aarav Sharma',
    duration: 'Mar 8 - Mar 8'
  },
  {
    id: '2',
    type: 'Meal',
    date: '2026-03-07T14:15:00',
    billDate: '2026-03-07',
    claimAmount: '₹850',
    approvedAmount: '₹850',
    approvalStatus: 'Approved',
    submissionStatus: 'Submitted',
    submittedBy: 'Simran Verma',
    duration: 'Mar 7 - Mar 7'
  },
  {
    id: '3',
    type: 'Hotel',
    date: '2026-03-06T09:00:00',
    billDate: '2026-03-05',
    claimAmount: '₹5,200',
    approvedAmount: '₹0',
    approvalStatus: 'Pending',
    submissionStatus: 'In Review',
    submittedBy: 'Vikram Patel',
    duration: 'Mar 5 - Mar 6'
  },
  {
    id: '4',
    type: 'Travel',
    date: '2026-03-05T16:45:00',
    billDate: '2026-03-05',
    claimAmount: '₹1,800',
    approvedAmount: '₹0',
    approvalStatus: 'Rejected',
    submissionStatus: 'Submitted',
    submittedBy: 'Neha Gupta',
    duration: 'Mar 5 - Mar 5'
  },
  {
    id: '5',
    type: 'Meal',
    date: '2026-03-04T12:30:00',
    billDate: '2026-03-04',
    claimAmount: '₹620',
    approvedAmount: '₹620',
    approvalStatus: 'Approved',
    submissionStatus: 'Submitted',
    submittedBy: 'Rohan Singh',
    duration: 'Mar 4 - Mar 4'
  },
  {
    id: '6',
    type: 'Travel',
    date: '2026-03-03T11:20:00',
    billDate: '2026-03-03',
    claimAmount: '₹3,100',
    approvedAmount: '₹0',
    approvalStatus: 'Pending',
    submissionStatus: 'In Review',
    submittedBy: 'Aarav Sharma',
    duration: 'Mar 1 - Mar 3'
  },
];

export function YourExpensesPage({ onBack }: YourExpensesPageProps) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [approvalSearchQuery, setApprovalSearchQuery] = React.useState('');
  const [dateFilter, setDateFilter] = React.useState('This Month');
  const [selectedApprovalStatus, setSelectedApprovalStatus] = React.useState('All');
  const [selectedPaymentStatus, setSelectedPaymentStatus] = React.useState('All');
  const [selectedViewFilter, setSelectedViewFilter] = React.useState('My Claims');
  const [isApprovalStatusDropdownOpen, setIsApprovalStatusDropdownOpen] = React.useState(false);
  const [isPaymentStatusDropdownOpen, setIsPaymentStatusDropdownOpen] = React.useState(false);
  const [isDateDropdownOpen, setIsDateDropdownOpen] = React.useState(false);
  const [isViewFilterDropdownOpen, setIsViewFilterDropdownOpen] = React.useState(false);
  const [showApprovalsPage, setShowApprovalsPage] = React.useState(false);
  const [selectedUserIds, setSelectedUserIds] = React.useState<string[]>([]);
  const [selectedUserDetail, setSelectedUserDetail] = React.useState<UserExpenseData | null>(null);
  const [showCustomDatePicker, setShowCustomDatePicker] = React.useState(false);
  const [customMonth, setCustomMonth] = React.useState(new Date().getMonth());
  const [customYear, setCustomYear] = React.useState(new Date().getFullYear());
  const [showApprovalSheet, setShowApprovalSheet] = React.useState(false);
  
  const approvalStatusDropdownRef = React.useRef<HTMLDivElement>(null);
  const paymentStatusDropdownRef = React.useRef<HTMLDivElement>(null);
  const dateDropdownRef = React.useRef<HTMLDivElement>(null);
  const viewFilterDropdownRef = React.useRef<HTMLDivElement>(null);
  const approvalStatusButtonRef = React.useRef<HTMLButtonElement>(null);
  const paymentStatusButtonRef = React.useRef<HTMLButtonElement>(null);
  const dateButtonRef = React.useRef<HTMLButtonElement>(null);
  const viewFilterButtonRef = React.useRef<HTMLButtonElement>(null);
  const approvalStatusMenuRef = React.useRef<HTMLDivElement>(null);
  const paymentStatusMenuRef = React.useRef<HTMLDivElement>(null);
  const dateMenuRef = React.useRef<HTMLDivElement>(null);
  const viewFilterMenuRef = React.useRef<HTMLDivElement>(null);
  const customDatePickerRef = React.useRef<HTMLDivElement>(null);
  const [approvalStatusDropdownPosition, setApprovalStatusDropdownPosition] = React.useState({ top: 0, left: 0 });
  const [paymentStatusDropdownPosition, setPaymentStatusDropdownPosition] = React.useState({ top: 0, left: 0 });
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
    if (isPaymentStatusDropdownOpen && paymentStatusButtonRef.current) {
      const rect = paymentStatusButtonRef.current.getBoundingClientRect();
      setPaymentStatusDropdownPosition({
        top: rect.bottom + 4,
        left: rect.left
      });
    }
  }, [isPaymentStatusDropdownOpen]);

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
      if (paymentStatusDropdownRef.current && !paymentStatusDropdownRef.current.contains(event.target as Node) &&
          paymentStatusButtonRef.current && !paymentStatusButtonRef.current.contains(event.target as Node)) {
        setIsPaymentStatusDropdownOpen(false);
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

  // Filter users based on search
  const filteredUsers = mockUsersForApproval.filter(user => 
    user.name.toLowerCase().includes(approvalSearchQuery.toLowerCase()) ||
    user.role.toLowerCase().includes(approvalSearchQuery.toLowerCase())
  );

  // Handle select all toggle
  const handleSelectAll = () => {
    if (selectedUserIds.length === filteredUsers.length) {
      setSelectedUserIds([]);
    } else {
      setSelectedUserIds(filteredUsers.map(user => user.id));
    }
  };

  // Handle individual user selection
  const handleUserSelect = (userId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    setSelectedUserIds(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  // Handle approve action
  const handleApprove = () => {
    setShowApprovalSheet(true);
  };

  const handleConfirmApproval = (approvedAmounts?: { [key: string]: string }) => {
    console.log('Approving users:', selectedUserIds);
    console.log('Approved amounts:', approvedAmounts);
    // Here you would call your API to approve the selected users
    setShowApprovalSheet(false);
    toast.success(`Approved ${selectedUserIds.length} user(s)`);
    setSelectedUserIds([]);
  };

  // Handle reject action
  const handleReject = () => {
    toast.error(`Rejected ${selectedUserIds.length} user(s)`);
    setSelectedUserIds([]);
  };

  return (
    <>
      <AnimatePresence>
        {showApprovalsPage ? (
          <motion.div
            key="approvals-page"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 bg-[#f9f9f9] z-[160] flex flex-col"
            style={{ minHeight: '100dvh' }}
          >
            {/* Header */}
            <div className="h-[54px] shrink-0 bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center px-4 z-50 relative">
              <div className="flex gap-[12px] items-center">
                <button 
                  onClick={() => setShowApprovalsPage(false)} 
                  className="flex items-center justify-center shrink-0 p-0 hover:opacity-70 active:opacity-50 transition-opacity touch-manipulation"
                >
                  <div className="w-[32px] h-[32px] rotate-180">
                    <NavigateNextFill1Wght400Grad0Opsz482 />
                  </div>
                </button>
                <h1 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px] leading-[1.4] shrink-0 text-nowrap">
                  Pending Claims for Approval
                </h1>
              </div>
            </div>

            {/* Content Area - To be added later */}
            <div className="flex-1 overflow-y-auto bg-[#f9f9f9]">
              {/* Search Bar */}
              <div className="px-4 pt-4 bg-[#f9f9f9]">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#bdbdbd] pointer-events-none" />
                  <input 
                    type="text" 
                    placeholder="Search team members..." 
                    value={approvalSearchQuery}
                    onChange={(e) => setApprovalSearchQuery(e.target.value)}
                    className="w-full h-[50px] pl-9 pr-3 bg-white border border-[#e0e0e0] rounded-[10px] text-[14px] text-[#333] placeholder:text-[#999] focus:outline-none focus:border-[#0095DA] transition-colors font-['Roboto',sans-serif]"
                  />
                </div>
              </div>

              {/* Select All Section */}
              {filteredUsers.length > 0 && (
                <div className="px-4 pt-4 pb-2">
                  <label className="inline-flex items-center gap-3 cursor-pointer select-none bg-[#f5f5f5] rounded-full px-4 py-2.5">
                    <div className="relative flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedUserIds.length === filteredUsers.length && filteredUsers.length > 0}
                        onChange={handleSelectAll}
                        className="w-5 h-5 rounded border-2 border-[#0095DA] bg-white checked:bg-[#0095DA] checked:border-[#0095DA] focus:outline-none focus:ring-2 focus:ring-[#0095DA] focus:ring-offset-1 cursor-pointer appearance-none"
                        style={{
                          backgroundImage: selectedUserIds.length === filteredUsers.length && filteredUsers.length > 0
                            ? "url(\"data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M12.207 4.793a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L6.5 9.086l4.293-4.293a1 1 0 011.414 0z'/%3e%3c/svg%3e\")"
                            : 'none',
                          backgroundSize: '100% 100%',
                          backgroundPosition: 'center',
                          backgroundRepeat: 'no-repeat'
                        }}
                      />
                    </div>
                    <span className="text-[#333] font-medium text-[14px]">
                      Select All ({filteredUsers.length})
                    </span>
                  </label>
                </div>
              )}

              {/* User Cards */}
              <div className="px-4 pt-0 pb-24">
                <div className="space-y-3">
                  {filteredUsers.map((user) => {
                    const isSelected = selectedUserIds.includes(user.id);
                    return (
                    <div
                      key={user.id}
                      onClick={() => {
                        console.log('Card clicked for user:', user.name);
                        setSelectedUserDetail(user);
                      }}
                      className={`w-full p-4 relative rounded-[10px] border bg-white shadow-sm hover:shadow-md transition-all cursor-pointer active:scale-[0.98] ${
                        isSelected ? 'border-[#0095DA] ring-2 ring-[#0095DA]/20' : 'border-[#e4e7eb]'
                      }`}
                    >
                      {/* User Info Section */}
                      <div className="flex justify-between items-start mb-4 min-w-0 gap-3">
                        {/* Left side: Checkbox + Avatar + User Details */}
                        <div className="flex gap-3 min-w-0 flex-1 items-center">
                          {/* Checkbox - centered with avatar */}
                          <div className="flex items-center justify-center shrink-0">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={(e) => handleUserSelect(user.id, e)}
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

                          {/* Avatar */}
                          <div className="relative w-[70px] h-[70px] shrink-0">
                            <div className="w-full h-full rounded-full overflow-hidden border border-[#e4e7eb] bg-[rgba(228,231,235,0.4)]">
                              <img src={user.image} alt={user.name} className="w-full h-full object-cover" />
                            </div>
                          </div>

                          {/* User Details */}
                          <div className="-mt-1 -ml-1 flex flex-col h-[74px] min-w-0 flex-1">
                            <h3 className="text-[#4f4f4f] text-[16px] font-medium leading-[1.4] truncate">{user.name}</h3>
                            <p className="text-[#828282] text-[12px] font-normal truncate">{user.role}</p>
                          </div>
                        </div>
                      </div>

                      {/* Intelligence Flag Banner */}
                      {user.flag.status === 'good' ? (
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
                            {user.flag.insights.map((insight, index) => (
                              <li key={index} className="text-[#9A3412] leading-[1.4] text-[12px]">
                                • {insight}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Metrics Section */}
                      <div className="flex items-center justify-between">
                        {/* No of Claim */}
                        <div className="flex flex-col items-center flex-1 px-1 border-r border-[#E7E7E7]">
                          <div className="text-[#4f4f4f] text-[16px] font-semibold mb-1">
                            {user.total}
                          </div>
                          <span className="text-[#828282] truncate text-[14px]">No of Claim</span>
                        </div>

                        {/* Total Amount */}
                        <div className="flex flex-col items-center flex-1 px-1">
                          <div className="text-[#4f4f4f] text-[16px] font-semibold mb-1">
                            ₹{user.totalClaim.toLocaleString('en-IN')}
                          </div>
                          <span className="text-[#828282] truncate text-[14px]">Total Amount</span>
                        </div>
                      </div>

                    </div>
                  );
                  })}

                  {/* Empty State */}
                  {filteredUsers.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-10 text-center">
                      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                        <Search className="w-8 h-8 text-gray-300" />
                      </div>
                      <p className="text-gray-500 font-medium">No team members found</p>
                      <p className="text-gray-400 text-sm mt-1">Try adjusting your search</p>
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Bottom Action Bar - Only show when items are selected */}
            <AnimatePresence>
              {selectedUserIds.length > 0 && (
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
          </motion.div>
        ) : (
        <motion.div
          key="your-expenses-page"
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
              Expenses
            </h1>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto bg-[#f9f9f9]">
          {/* Alert Bar for Pending Approvals */}
          <div className="px-4 pt-4 pb-2">
            <motion.div
              onClick={() => setShowApprovalsPage(true)}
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
                <span className="font-semibold">1600</span> claims required your approval! <span className="text-[#1a1a1a]">tap to see</span>
              </p>
            </motion.div>
          </div>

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

          {/* Filter Chips */}
          <div className="px-4 pt-3 pb-0 bg-[#f9f9f9]">
            <div className="flex flex-wrap gap-3">
              {/* View Filter - FIRST */}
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
                        setSelectedViewFilter('My Claims');
                        setIsViewFilterDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                        selectedViewFilter === 'My Claims' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                      }`}
                    >
                      My Claims
                    </button>
                    <button
                      onClick={() => {
                        setSelectedViewFilter('Team Claims');
                        setIsViewFilterDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                        selectedViewFilter === 'Team Claims' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                      }`}
                    >
                      Team Claims
                    </button>
                  </div>
                )}
              </div>

              {/* Date Filter - SECOND */}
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
                {isDateDropdownOpen && !showCustomDatePicker && (
                  <div
                    ref={dateMenuRef}
                    className="fixed bg-white rounded-xl shadow-xl border border-[#e4e7eb] py-2 w-56 z-[200]"
                    style={{
                      top: `${dateDropdownPosition.top}px`,
                      left: `${dateDropdownPosition.left}px`,
                    }}
                  >
                    <button
                      onClick={() => {
                        setDateFilter('This Month');
                        setIsDateDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                        dateFilter === 'This Month' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                      }`}
                    >
                      This Month
                    </button>
                    <button
                      onClick={() => {
                        setDateFilter('Last Month');
                        setIsDateDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                        dateFilter === 'Last Month' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                      }`}
                    >
                      Last Month
                    </button>
                    <button
                      onClick={() => {
                        setShowCustomDatePicker(true);
                      }}
                      className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                        dateFilter.startsWith('Custom') ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                      }`}
                    >
                      Custom
                    </button>
                  </div>
                )}

                {/* Custom Date Picker */}
                {isDateDropdownOpen && showCustomDatePicker && (
                  <div
                    ref={customDatePickerRef}
                    className="fixed bg-white rounded-xl shadow-xl border border-[#e4e7eb] p-4 w-72 z-[200]"
                    style={{
                      top: `${dateDropdownPosition.top}px`,
                      left: `${dateDropdownPosition.left}px`,
                    }}
                  >
                    <div className="mb-3">
                      <label className="block text-[12px] font-medium text-[#4f4f4f] mb-2">
                        Select Month
                      </label>
                      <select
                        value={customMonth}
                        onChange={(e) => setCustomMonth(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-white border border-[#e0e0e0] rounded-lg text-[14px] text-[#333] focus:outline-none focus:border-[#0095DA] transition-colors"
                      >
                        {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((month, index) => (
                          <option key={index} value={index}>{month}</option>
                        ))}
                      </select>
                    </div>

                    <div className="mb-4">
                      <label className="block text-[12px] font-medium text-[#4f4f4f] mb-2">
                        Select Year
                      </label>
                      <select
                        value={customYear}
                        onChange={(e) => setCustomYear(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-white border border-[#e0e0e0] rounded-lg text-[14px] text-[#333] focus:outline-none focus:border-[#0095DA] transition-colors"
                      >
                        {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i).map((year) => (
                          <option key={year} value={year}>{year}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setShowCustomDatePicker(false);
                        }}
                        className="flex-1 px-4 py-2 bg-[#f5f5f5] text-[#4f4f4f] rounded-lg text-[14px] font-medium hover:bg-[#e5e5e5] active:bg-[#d4d4d4] transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => {
                          const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                          setDateFilter(`Custom: ${monthNames[customMonth]} ${customYear}`);
                          setShowCustomDatePicker(false);
                          setIsDateDropdownOpen(false);
                        }}
                        className="flex-1 px-4 py-2 bg-[#0095DA] text-white rounded-lg text-[14px] font-medium hover:bg-[#0082c4] active:bg-[#006fa8] transition-colors"
                      >
                        Apply
                      </button>
                    </div>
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

              {/* Payment Status Filter */}
              <div className="relative" ref={paymentStatusDropdownRef}>
                <button
                  ref={paymentStatusButtonRef}
                  onClick={() => setIsPaymentStatusDropdownOpen(!isPaymentStatusDropdownOpen)}
                  className={`h-[32px] rounded-[10px] px-3 flex items-center gap-2 transition-colors whitespace-nowrap touch-manipulation active:scale-95 ${
                    selectedPaymentStatus !== 'All'
                      ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095da]'
                      : 'bg-white border border-[#e4e7eb] hover:bg-gray-50'
                  }`}
                >
                  <div className={`w-3.5 h-3.5 ${selectedPaymentStatus !== 'All' ? '[--fill-0:#0095da]' : '[--fill-0:#666]'}`}>
                    <FilterIcon />
                  </div>
                  <span className={`text-[12px] font-medium ${
                    selectedPaymentStatus !== 'All' ? 'text-[#0095da]' : 'text-[#4f4f4f]'
                  }`}>Payment Status</span>
                  {selectedPaymentStatus !== 'All' && (
                    <span className="bg-[#0095da] text-white text-[10px] px-1.5 py-0.5 rounded-full">
                      1
                    </span>
                  )}
                </button>

                {/* Payment Status Dropdown Menu */}
                {isPaymentStatusDropdownOpen && (
                  <div
                    ref={paymentStatusMenuRef}
                    className="fixed bg-white rounded-xl shadow-xl border border-[#e4e7eb] py-2 w-48 z-[200]"
                    style={{
                      top: `${paymentStatusDropdownPosition.top}px`,
                      left: `${paymentStatusDropdownPosition.left}px`,
                    }}
                  >
                    <button
                      onClick={() => {
                        setSelectedPaymentStatus('All');
                        setIsPaymentStatusDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                        selectedPaymentStatus === 'All' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                      }`}
                    >
                      All
                    </button>
                    <button
                      onClick={() => {
                        setSelectedPaymentStatus('Paid');
                        setIsPaymentStatusDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                        selectedPaymentStatus === 'Paid' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                      }`}
                    >
                      Paid
                    </button>
                    <button
                      onClick={() => {
                        setSelectedPaymentStatus('Unpaid');
                        setIsPaymentStatusDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors hover:bg-[#f9f9f9] ${
                        selectedPaymentStatus === 'Unpaid' ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'
                      }`}
                    >
                      Unpaid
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
                {/* Financial Row: Total Claim and Approved Amount */}
                <div className="flex items-center gap-3 w-full">
                  {/* Total Claim Amount */}
                  <div className="flex flex-col gap-1.5 flex-1 p-2.5 rounded-lg bg-[#FAFAFA]">
                    <span className="text-[#4f4f4f] text-[18px] font-semibold leading-none">
                      ₹{mockExpenses.reduce((sum, e) => sum + parseInt(e.claimAmount.replace(/[₹,]/g, '')), 0).toLocaleString('en-IN')}
                    </span>
                    <span className="text-[#828282] leading-none text-[12px]">Total Claim</span>
                  </div>

                  {/* Total Approved Amount */}
                  <div className="flex flex-col gap-1.5 flex-1 p-2.5 rounded-lg bg-[#F0FDF4]">
                    <span className="text-[#059669] text-[18px] font-semibold leading-none">
                      ₹{mockExpenses.reduce((sum, e) => sum + parseInt(e.approvedAmount.replace(/[₹,]/g, '')), 0).toLocaleString('en-IN')}
                    </span>
                    <span className="text-[#828282] leading-none text-[12px]">Approved Amount</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="w-full h-[1px] bg-[#f0f0f0]"></div>

                {/* Status Row: Total, Approved, Pending, Rejected */}
                <div className="flex items-center gap-3 w-full">
                  {/* Total */}
                  <div className="flex flex-col gap-1.5 flex-1 p-2.5 rounded-lg bg-[#FAFAFA]">
                    <span className="text-[#4f4f4f] font-semibold leading-none text-[18px]">{mockExpenses.length}</span>
                    <span className="text-[#828282] leading-none text-[12px]">Total</span>
                  </div>

                  {/* Approved */}
                  <div className="flex flex-col gap-1.5 flex-1 p-2.5 rounded-lg bg-[#F0FDF4]">
                    <span className="text-[#059669] text-[18px] font-semibold leading-none">{mockExpenses.filter(e => e.approvalStatus === 'Approved').length}</span>
                    <span className="text-[#828282] leading-none text-[12px]">Approved</span>
                  </div>

                  {/* Pending */}
                  <div className="flex flex-col gap-1.5 flex-1 p-2.5 rounded-lg bg-[#FAFAFA]">
                    <span className="text-[#4f4f4f] text-[18px] font-semibold leading-none">{mockExpenses.filter(e => e.approvalStatus === 'Pending').length}</span>
                    <span className="text-[#828282] leading-none text-[12px]">Pending</span>
                  </div>

                  {/* Rejected */}
                  <div className="flex flex-col gap-1.5 flex-1 p-2.5 rounded-lg bg-[#FEF2F2]">
                    <span className="text-[#EF4444] text-[18px] font-semibold leading-none">{mockExpenses.filter(e => e.approvalStatus === 'Rejected').length}</span>
                    <span className="text-[#828282] leading-none text-[12px]">Rejected</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Claims List Header - Dynamic based on filter */}
          <div className="px-4 pt-6 pb-2">
            <h2 className="text-[#333] font-semibold text-[18px]">
              {selectedViewFilter === 'My Claims' ? 'My Claims' : 'Team Claims'}
            </h2>
          </div>

          {/* Expense Cards */}
          <div className="px-4 pt-0 pb-6">
            <div className="space-y-3">
              {mockExpenses
                .filter(expense => {
                  // Filter by payment status
                  if (selectedPaymentStatus === 'Paid') {
                    return expense.approvalStatus === 'Approved';
                  } else if (selectedPaymentStatus === 'Unpaid') {
                    return expense.approvalStatus !== 'Approved';
                  }
                  return true; // 'All' shows everything
                })
                .map((expense) => {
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

                const getSubmissionStatusColor = (status: string) => {
                  switch (status) {
                    case 'Submitted':
                      return 'bg-[#dbeafe] text-[#1e40af] border-[#93c5fd]';
                    case 'In Review':
                      return 'bg-[#fef3c7] text-[#92400e] border-[#fde68a]';
                    case 'Draft':
                      return 'bg-[#f3f4f6] text-[#4b5563] border-[#d1d5db]';
                    default:
                      return 'bg-[#f3f4f6] text-[#4b5563] border-[#d1d5db]';
                  }
                };

                return (
                  <div
                    key={expense.id}
                    className="bg-white rounded-[10px] p-4 border border-[#e4e7eb]"
                  >
                    {/* Top Row: Date & Time and Status Badges */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="text-[#4f4f4f] font-semibold leading-tight m-[0px] p-[0px] text-[16px]">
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
                      {/* Only show "Submitted by" when Team Claims is selected */}
                      {selectedViewFilter === 'Team Claims' && (
                        <div className="flex items-center justify-between">
                          <span className="text-[#828282] font-normal text-[14px]">Submitted by:</span>
                          <span className="text-[#333] font-medium text-[14px]">{expense.submittedBy}</span>
                        </div>
                      )}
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
                              <span className="text-white font-semibold text-[10px]">Auto-calculated</span>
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

                    {/* Divider */}



                  </div>
                );
              })}
            </div>
          </div>
        </div>
        </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Submit New Button - Only show on main expenses page */}
      {!showApprovalsPage && (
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
        onClick={() => toast.success('Submit New Expense clicked')}
        aria-label="Submit New"
      >
        <Plus className="w-6 h-6 group-active:scale-90 transition-transform shrink-0" />
        <span className="font-['Roboto',sans-serif] font-medium text-[15px] whitespace-nowrap">
          Submit New
        </span>
      </motion.button>
      )}

      {/* User Expense Detail Page */}
      {selectedUserDetail && (
        <UserExpenseDetailPage
          onBack={() => setSelectedUserDetail(null)}
          userData={selectedUserDetail}
        />
      )}

      {/* Approval Bottom Sheet */}
      <ExpenseApprovalBottomSheet
        isOpen={showApprovalSheet}
        onClose={() => setShowApprovalSheet(false)}
        onConfirm={handleConfirmApproval}
        expenses={mockUsersForApproval
          .filter(user => selectedUserIds.includes(user.id))
          .flatMap(user => {
            // Create mock expense items from user data
            const baseExpenses = [
              { type: 'Travel', amount: Math.floor(user.totalClaim * 0.4) },
              { type: 'Meal', amount: Math.floor(user.totalClaim * 0.3) },
              { type: 'Hotel', amount: Math.floor(user.totalClaim * 0.3) }
            ];
            return baseExpenses.map((exp, idx) => ({
              id: `${user.id}-${idx}`,
              type: exp.type,
              claimAmount: `₹${exp.amount.toLocaleString()}`,
              flag: user.flag
            }));
          })}
        mode="user"
        userName={selectedUserIds.length === 1 ? mockUsersForApproval.find(u => u.id === selectedUserIds[0])?.name : undefined}
        userRole={selectedUserIds.length === 1 ? mockUsersForApproval.find(u => u.id === selectedUserIds[0])?.role : undefined}
        userImage={selectedUserIds.length === 1 ? mockUsersForApproval.find(u => u.id === selectedUserIds[0])?.image : undefined}
      />
    </>
  );
}