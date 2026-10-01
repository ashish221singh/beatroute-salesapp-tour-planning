import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import { Calendar, Clock, ChevronRight, X, Calendar as CalendarIcon, Plus } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDate } from 'date-fns';
import { RequestLeavePage } from './RequestLeavePage';
import { LeaveDetailPage } from './LeaveDetailPage';
import { buildTeamHierarchy, findMemberById, type TeamMember } from './teamHierarchyData';
import { TeamSelectionDrawer } from './TeamSelectionDrawer';
import { toast } from 'sonner';

interface AttendancePageProps {
  onBack: () => void;
  userName?: string;
}

interface Leave {
  id: string;
  date: string;
  leaveType: 'Sick Leave' | 'Casual Leave' | 'Earned Leave';
  status: 'Pending' | 'Approved' | 'Rejected';
  daysDuration: number;
  fromDate: string;
  toDate: string;
  leaveAddedOn: string;
  reason: string;
}

interface Holiday {
  id: string;
  name: string;
  date: string;
  day: string;
}

interface AttendanceRecord {
  date: string;
  startDay: string;
  endDay: string;
  attendance: 'Full Day' | 'Half Day' | 'Quarter Day' | '3 Quarter Day' | 'Absent' | 'Leave' | 'Week Off' | 'PH';
}

export const AttendancePage: React.FC<AttendancePageProps> = ({ onBack, userName = 'User' }) => {
  const [showLeavesSheet, setShowLeavesSheet] = useState(false);
  const [showHolidaysSheet, setShowHolidaysSheet] = useState(false);
  const [dateFilter, setDateFilter] = useState('This Month');
  const [isDateDropdownOpen, setIsDateDropdownOpen] = useState(false);
  const [showRequestLeave, setShowRequestLeave] = useState(false);
  const [selectedLeave, setSelectedLeave] = useState<Leave | null>(null);
  
  // User Selection State
  const [rootTeamData] = useState(() => buildTeamHierarchy());
  const [selectedUserId, setSelectedUserId] = useState<string>(() => rootTeamData[0]?.id || 'sm-1');
  const [isTeamSelectionDrawerOpen, setIsTeamSelectionDrawerOpen] = useState(false);

  const getCurrentManager = (): TeamMember | null => {
    const foundUser = findMemberById(rootTeamData, selectedUserId);
    if (foundUser) return foundUser;
    return rootTeamData.find(u => u.isSelf) || rootTeamData[0] || null;
  };

  const selectedUser = getCurrentManager();

  const [leaves, setLeaves] = useState<Leave[]>([
    {
      id: '1',
      date: '28 Feb 2026',
      leaveType: 'Casual Leave',
      status: 'Approved',
      daysDuration: 1,
      fromDate: '28 Feb 2026',
      toDate: '28 Feb 2026',
      leaveAddedOn: '20 Feb 2026, 10:30 AM',
      reason: 'Personal work at home that needs immediate attention.'
    },
    {
      id: '2',
      date: '05 Mar 2026 - 07 Mar 2026',
      leaveType: 'Sick Leave',
      status: 'Pending',
      daysDuration: 3,
      fromDate: '05 Mar 2026',
      toDate: '07 Mar 2026',
      leaveAddedOn: '24 Feb 2026, 09:15 AM',
      reason: 'Not feeling well, need to rest and recover. Doctor has advised complete bed rest.'
    },
    {
      id: '3',
      date: '15 Mar 2026',
      leaveType: 'Earned Leave',
      status: 'Approved',
      daysDuration: 1,
      fromDate: '15 Mar 2026',
      toDate: '15 Mar 2026',
      leaveAddedOn: '10 Feb 2026, 02:45 PM',
      reason: 'Family function to attend.'
    },
    {
      id: '4',
      date: '22 Mar 2026 - 23 Mar 2026',
      leaveType: 'Casual Leave',
      status: 'Pending',
      daysDuration: 2,
      fromDate: '22 Mar 2026',
      toDate: '23 Mar 2026',
      leaveAddedOn: '25 Feb 2026, 11:20 AM',
      reason: 'Planning a short trip with family during weekend.'
    }
  ]);

  // Mock data for holidays
  const holidays: Holiday[] = [
    {
      id: '1',
      name: 'Valentine\'s Day',
      date: '14 Feb 2026',
      day: 'Wednesday'
    },
    {
      id: '2',
      name: 'Example Holiday',
      date: '26 Feb 2026',
      day: 'Friday'
    }
  ];

  // Generate mock attendance data for February 2026
  const generateAttendanceData = (): AttendanceRecord[] => {
    const currentMonth = new Date(2026, 1); // February 2026
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

    const attendanceTypes: AttendanceRecord['attendance'][] = [
      'Full Day', 'Full Day', 'Full Day', 'Full Day', 'Half Day', 
      'Quarter Day', '3 Quarter Day', 'Full Day', 'Absent', 'Leave'
    ];

    // Public holiday dates (using day of month)
    const publicHolidays = [14, 26]; // 14th Feb (Valentine's Day), 26th Feb (example)

    return daysInMonth.slice(0, 15).map((day, index) => {
      const dateStr = format(day, 'EEE, d MMM');
      const dayOfWeek = day.getDay(); // 0 = Sunday, 6 = Saturday
      const dayOfMonth = day.getDate();
      
      let attendance: AttendanceRecord['attendance'];
      let startDay: string;
      let endDay: string;

      // Check if it's a public holiday
      if (publicHolidays.includes(dayOfMonth)) {
        attendance = 'PH';
        startDay = '-';
        endDay = '-';
      }
      // Check if it's Sunday
      else if (dayOfWeek === 0) {
        attendance = 'Week Off';
        startDay = '-';
        endDay = '-';
      }
      // Regular attendance
      else {
        attendance = attendanceTypes[index % attendanceTypes.length];
        startDay = attendance === 'Absent' || attendance === 'Leave' ? '-' : '09:00 AM';
        endDay = attendance === 'Absent' || attendance === 'Leave' ? '-' : 
                attendance === 'Full Day' ? '06:00 PM' :
                attendance === 'Half Day' ? '01:00 PM' :
                attendance === 'Quarter Day' ? '11:00 AM' :
                '04:00 PM';
      }
      
      return {
        date: dateStr,
        startDay,
        endDay,
        attendance
      };
    });
  };

  const attendanceData = generateAttendanceData();
  const pendingCount = leaves.filter(leave => leave.status === 'Pending').length;
  const approvedCount = leaves.filter(leave => leave.status === 'Approved').length;
  const holidaysCount = holidays.length; // Mock holidays count

  const getAttendanceBadgeColor = (attendance: AttendanceRecord['attendance']) => {
    switch (attendance) {
      case 'Full Day':
        return 'bg-[#E8F5E9] text-[#2E7D32]';
      case 'Half Day':
        return 'bg-[#FFF3E0] text-[#E65100]';
      case 'Quarter Day':
        return 'bg-[#FFF3E0] text-[#EF6C00]';
      case '3 Quarter Day':
        return 'bg-[#E3F2FD] text-[#1565C0]';
      case 'Absent':
        return 'bg-[#FFEBEE] text-[#C62828]';
      case 'Leave':
        return 'bg-[#F5F5F5] text-[#616161]';
      case 'PH':
        return 'bg-[#F5F5F5] text-[#616161]';
      case 'Week Off':
        return 'bg-[#F5F5F5] text-[#616161]';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'bg-[#E8F5E9] text-[#2E7D32] border-[#A5D6A7]';
      case 'Pending':
        return 'bg-[#FFF3E0] text-[#E65100] border-[#FFB74D]';
      case 'Rejected':
        return 'bg-[#FFEBEE] text-[#C62828] border-[#EF5350]';
      default:
        return 'bg-gray-100 text-gray-600 border-gray-300';
    }
  };

  const getLeaveTypeColor = (leaveType: string) => {
    // All leave types are now light grey - no highlight needed
    return 'bg-[#F5F5F5] text-[#616161]';
  };

  const handleRemoveLeave = (leaveId: string) => {
    setLeaves(leaves.filter(leave => leave.id !== leaveId));
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 bg-black/50 z-[100]"
        onClick={onBack}
      />

      {/* Attendance Page */}
      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: 0 }}
        exit={{ x: '-100%' }}
        transition={{ type: 'tween', duration: 0.3 }}
        className="fixed left-0 top-0 bottom-0 w-full sm:max-w-[400px] bg-white z-[101] overflow-hidden flex flex-col"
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
              Attendance
            </h1>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto bg-[#f9f9f9]">
          {/* User Selection Header */}
          <div className="p-4 pb-0 bg-gradient-to-b from-[rgba(245,130,32,0.1)] to-[rgba(187,187,187,0.1)]">
            <div className="flex justify-between items-center mb-3">
              <div>
                <p className="text-[#828282] text-[12px] mb-1">Viewing</p>
                <h2 className="text-[#4f4f4f] text-[16px] font-medium">
                  {selectedUser?.isSelf ? 'My Attendance' : `${selectedUser?.name}'s Attendance`}
                </h2>
              </div>
              <TeamSelectionDrawer 
                isOpen={isTeamSelectionDrawerOpen}
                onOpenChange={setIsTeamSelectionDrawerOpen}
                rootUser={rootTeamData[0]}
                currentUser={selectedUser || rootTeamData[0]}
                onSelectTeam={(member) => {
                  setSelectedUserId(member.id);
                  toast.success(`Now viewing ${member.isSelf ? 'your' : member.name + "'s"} attendance`);
                }}
                trigger={
                  <button className="text-[#0095da] text-[14px] font-medium hover:text-[#0095da]/80 active:scale-95 transition-all touch-manipulation">
                    Change User
                  </button>
                }
              />
            </div>
            <div className="h-[1px] bg-gray-200 w-full mb-3" />
          </div>

          {/* Upcoming Leaves & Holidays Section */}
          <div className="px-4 pt-4 pb-2">
            <div className="bg-white rounded-[12px] p-4 border border-[#e4e7eb] shadow-sm">
              {/* Header */}
              <h2 className="font-['Roboto',sans-serif] font-medium text-[#333] mb-3 text-[16px]">
                Upcoming Leaves & Holidays
              </h2>
              
              {/* Divider */}
              <div className="h-[1px] bg-[#e4e7eb] mb-4" />
              
              {/* Leaves & Pending Row - Clickable */}
              <motion.button
                onClick={() => setShowLeavesSheet(true)}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-between hover:bg-[#f9f9f9] active:bg-[#f0f0f0] transition-all rounded-lg mb-4"
              >
                <div className="flex items-center gap-4 flex-1">
                  {/* Leaves */}
                  <div className="flex items-center gap-2 flex-1">
                    <div className="w-4 h-4 shrink-0 text-[#828282]">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12.6667 2H3.33333C2.59695 2 2 2.59695 2 3.33333V12.6667C2 13.403 2.59695 14 3.33333 14H12.6667C13.403 14 14 13.403 14 12.6667V3.33333C14 2.59695 13.403 2 12.6667 2Z" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M10.6667 1.33334V2.66667" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M5.33333 1.33334V2.66667" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M2 5.33334H14" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div className="flex flex-col gap-0.5 items-start">
                      <span className="text-[#4f4f4f] text-[16px] font-semibold leading-none">{leaves.length}</span>
                      <span className="text-[#828282] text-[14px] leading-none">Leaves</span>
                    </div>
                  </div>

                  {/* Pending */}
                  <div className="flex items-center gap-2 flex-1">
                    <div className="w-4 h-4 shrink-0 text-[#0095da]">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M8 4.66666V8L10.6667 9.33333" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div className="flex flex-col gap-0.5 items-start">
                      <span className="text-[#4f4f4f] text-[16px] font-semibold leading-none">{pendingCount}</span>
                      <span className="text-[#828282] text-[14px] leading-none">Pending</span>
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-[#828282] shrink-0" />
              </motion.button>

              {/* Divider */}
              <div className="h-[1px] bg-[#e4e7eb] mb-4" />

              {/* Holidays Metric - Clickable */}
              <motion.button
                onClick={() => setShowHolidaysSheet(true)}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-between hover:bg-[#f9f9f9] active:bg-[#f0f0f0] transition-all rounded-lg"
              >
                <div className="flex items-center gap-2 flex-1">
                  <div className="w-4 h-4 shrink-0 text-[#828282]">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12.6667 2H3.33333C2.59695 2 2 2.59695 2 3.33333V12.6667C2 13.403 2.59695 14 3.33333 14H12.6667C13.403 14 14 13.403 14 12.6667V3.33333C14 2.59695 13.403 2 12.6667 2Z" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M10.6667 1.33334V2.66667" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M5.33333 1.33334V2.66667" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M2 5.33334H14" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M8 8L10 10M10 8L8 10" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="flex flex-col gap-0.5 items-start">
                    <span className="text-[#4f4f4f] text-[16px] font-semibold leading-none">{holidaysCount}</span>
                    <span className="text-[#828282] text-[14px] leading-none">Holidays</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-[#828282] shrink-0" />
              </motion.button>
            </div>
          </div>

          {/* Your Attendance Section */}
          <div className="px-4 pt-4 pb-4">
            <h2 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px] mb-3">
              Your Attendance
            </h2>

            {/* Date Filter Chip */}
            <div className="mb-3">
              <div className="relative inline-block">
                <button
                  onClick={() => setIsDateDropdownOpen(!isDateDropdownOpen)}
                  className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-all hover:bg-[rgba(0,149,218,0.2)] active:bg-[rgba(0,149,218,0.25)] active:scale-95 whitespace-nowrap touch-manipulation"
                >
                  <CalendarIcon className="w-3.5 h-3.5 text-[#333]" />
                  <span className="text-[#4f4f4f] text-[12px] font-medium">
                    {dateFilter}
                  </span>
                </button>

                {/* Date Dropdown */}
                {isDateDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsDateDropdownOpen(false)} />
                    <motion.div 
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-lg border border-[#e4e7eb] py-2 min-w-[160px] z-50"
                    >
                      <button 
                        onClick={() => { setDateFilter('This Month'); setIsDateDropdownOpen(false); }}
                        className="w-full px-4 py-2.5 text-left text-[14px] text-[#4f4f4f] hover:bg-[#f9f9f9] active:bg-[#f0f0f0] transition-colors"
                      >
                        This Month
                      </button>
                      <button 
                        onClick={() => { setDateFilter('Last Month'); setIsDateDropdownOpen(false); }}
                        className="w-full px-4 py-2.5 text-left text-[14px] text-[#4f4f4f] hover:bg-[#f9f9f9] active:bg-[#f0f0f0] transition-colors"
                      >
                        Last Month
                      </button>
                      <button 
                        onClick={() => { setDateFilter('Custom'); setIsDateDropdownOpen(false); }}
                        className="w-full px-4 py-2.5 text-left text-[14px] text-[#4f4f4f] hover:bg-[#f9f9f9] active:bg-[#f0f0f0] transition-colors"
                      >
                        Custom
                      </button>
                    </motion.div>
                  </>
                )}
              </div>
            </div>

            {/* Attendance Table */}
            <div className="bg-white rounded-xl border border-[#e4e7eb] overflow-hidden">
              <div className="overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#f9f9f9] border-b border-[#e4e7eb]">
                      <th className="sticky left-0 z-10 bg-[#f9f9f9] text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">
                        Date
                      </th>
                      <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">
                        Start Day
                      </th>
                      <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[100px]">
                        End Day
                      </th>
                      <th className="text-left px-3 py-4 text-[12px] font-semibold text-[#666] uppercase tracking-wide whitespace-nowrap min-w-[120px]">
                        Attendance
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendanceData.map((record, index) => (
                      <tr 
                        key={record.date} 
                        className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#fafbfc]'}`}
                      >
                        <td 
                          className="sticky left-0 z-10 px-3 py-4 text-[14px] text-[#666] whitespace-nowrap shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]"
                          style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafbfc' }}
                        >
                          {record.date}
                        </td>
                        <td className="px-3 py-4 text-[14px] text-[#666] whitespace-nowrap">
                          {record.startDay}
                        </td>
                        <td className="px-3 py-4 text-[14px] text-[#666] whitespace-nowrap">
                          {record.endDay}
                        </td>
                        <td className="px-3 py-4 whitespace-nowrap">
                          <span className={`px-3 py-1 rounded-full font-['Roboto',sans-serif] font-medium text-[12px] inline-flex items-center gap-1 ${getAttendanceBadgeColor(record.attendance)}`}>
                            {record.attendance}
                            {/* Only show chevron for attendance types that are clickable/actionable */}
                            {(record.attendance === 'Full Day' || 
                              record.attendance === 'Half Day' || 
                              record.attendance === 'Quarter Day' || 
                              record.attendance === '3 Quarter Day') && (
                              <ChevronRight className="w-3 h-3" />
                            )}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Action Button - Request for Leave */}
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ 
            type: "tween",
            duration: 0.5,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            // Handle request for leave action
            setShowRequestLeave(true);
          }}
          className="fixed right-6 bottom-6 z-50 bg-gradient-to-r from-[#F78200] to-[#FF9A33] text-white rounded-full h-14 px-5 flex items-center justify-center gap-2.5 shadow-lg hover:shadow-xl active:scale-95 transition-shadow group"
          aria-label="Request for Leave"
        >
          <Plus className="w-6 h-6 group-active:scale-90 transition-transform shrink-0" />
          <span className="font-['Roboto',sans-serif] font-medium text-[15px] whitespace-nowrap">
            Request for Leave
          </span>
        </motion.button>
      </motion.div>

      {/* Leaves Bottom Sheet */}
      <AnimatePresence>
        {showLeavesSheet && (
          <>
            {/* Bottom Sheet Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[102]"
              onClick={() => setShowLeavesSheet(false)}
            />

            {/* Bottom Sheet */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed left-0 right-0 bottom-0 z-[103] flex flex-col bg-white overflow-hidden"
              style={{ top: '40px', borderTopLeftRadius: '20px', borderTopRightRadius: '20px', boxShadow: '0 -4px 24px rgba(0,0,0,0.15)' }}
            >
              {/* Header */}
              <div className="h-[54px] shrink-0 bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center px-4 z-50 relative rounded-t-[20px]">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setShowLeavesSheet(false)}
                    className="flex items-center justify-center hover:bg-gray-100 active:bg-gray-200 active:scale-95 rounded-full transition-all touch-manipulation p-1.5"
                  >
                    <X className="w-5 h-5 text-[#505D72] shrink-0" />
                  </button>
                  <h1 className="font-['Roboto',sans-serif] font-medium text-[#4f4f4f] text-[16px]">
                    Upcoming Leaves
                  </h1>
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto bg-[#f9f9f9] px-4 py-4">
                {/* Leaves List */}
                <div className="space-y-3 pb-6">
                  {leaves.map((leave, index) => (
                    <motion.button
                      key={leave.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => {
                        setSelectedLeave(leave);
                        setShowLeavesSheet(false);
                      }}
                      className="w-full bg-white rounded-[12px] p-4 border border-[#e4e7eb] shadow-sm hover:shadow-md hover:border-[#0095da] transition-all text-left"
                    >
                      {/* Date */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-[#828282] shrink-0" />
                          <p className="font-['Roboto',sans-serif] font-medium text-[#333] text-[14px]">
                            {leave.date}
                          </p>
                        </div>
                        <span className="font-['Roboto',sans-serif] font-normal text-[#828282] text-[12px]">
                          {leave.daysDuration} {leave.daysDuration === 1 ? 'day' : 'days'}
                        </span>
                      </div>

                      {/* Leave Type and Status */}
                      <div className="flex items-center gap-2 flex-wrap">
                        {/* Leave Type Badge */}
                        <span className={`px-3 py-1 rounded-full font-['Roboto',sans-serif] font-medium text-[12px] ${getLeaveTypeColor(leave.leaveType)}`}>
                          {leave.leaveType}
                        </span>

                        {/* Status Badge */}
                        <span className={`px-3 py-1 rounded-full font-['Roboto',sans-serif] font-medium text-[12px] border inline-flex items-center gap-1 ${getStatusColor(leave.status)}`}>
                          {leave.status}
                          {(leave.status === 'Approved' || leave.status === 'Pending') && (
                            <ChevronRight className="w-3 h-3" />
                          )}
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* Empty State */}
                {leaves.length === 0 && (
                  <div className="bg-white rounded-[12px] p-8 border border-[#e4e7eb] text-center">
                    <Calendar className="w-12 h-12 text-[#bdbdbd] mx-auto mb-3" />
                    <p className="font-['Roboto',sans-serif] font-normal text-[#828282] text-[14px]">
                      No upcoming leaves
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Holidays Bottom Sheet */}
      <AnimatePresence>
        {showHolidaysSheet && (
          <>
            {/* Bottom Sheet Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[102]"
              onClick={() => setShowHolidaysSheet(false)}
            />

            {/* Bottom Sheet */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed left-0 right-0 bottom-0 z-[103] flex flex-col bg-white overflow-hidden"
              style={{ top: '40px', borderTopLeftRadius: '20px', borderTopRightRadius: '20px', boxShadow: '0 -4px 24px rgba(0,0,0,0.15)' }}
            >
              {/* Header */}
              <div className="h-[54px] shrink-0 bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center px-4 z-50 relative rounded-t-[20px]">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setShowHolidaysSheet(false)}
                    className="flex items-center justify-center hover:bg-gray-100 active:bg-gray-200 active:scale-95 rounded-full transition-all touch-manipulation p-1.5"
                  >
                    <X className="w-5 h-5 text-[#505D72] shrink-0" />
                  </button>
                  <h1 className="font-['Roboto',sans-serif] font-medium text-[#4f4f4f] text-[16px]">
                    Upcoming Holidays
                  </h1>
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto bg-[#f9f9f9] px-4 py-4">
                {/* Holidays List */}
                <div className="space-y-3 pb-6">
                  {holidays.map((holiday, index) => (
                    <motion.div
                      key={holiday.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-[12px] p-4 border border-[#e4e7eb] shadow-sm"
                    >
                      {/* Date */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-[#828282] shrink-0" />
                          <p className="font-['Roboto',sans-serif] font-medium text-[#333] text-[14px]">
                            {holiday.date}
                          </p>
                        </div>
                        <span className="font-['Roboto',sans-serif] font-normal text-[#828282] text-[12px]">
                          {holiday.day}
                        </span>
                      </div>

                      {/* Holiday Name */}
                      <div className="flex items-center gap-2 flex-wrap">
                        {/* Holiday Name Badge */}
                        <span className={`px-3 py-1 rounded-full font-['Roboto',sans-serif] font-medium text-[12px] bg-[#FFECB3] text-[#FF8F00]`}>
                          {holiday.name}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Empty State */}
                {holidays.length === 0 && (
                  <div className="bg-white rounded-[12px] p-8 border border-[#e4e7eb] text-center">
                    <Calendar className="w-12 h-12 text-[#bdbdbd] mx-auto mb-3" />
                    <p className="font-['Roboto',sans-serif] font-normal text-[#828282] text-[14px]">
                      No upcoming holidays
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Request Leave Page */}
      <AnimatePresence>
        {showRequestLeave && (
          <RequestLeavePage
            onBack={() => setShowRequestLeave(false)}
          />
        )}
      </AnimatePresence>

      {/* Leave Detail Page */}
      <AnimatePresence>
        {selectedLeave && (
          <LeaveDetailPage
            leave={selectedLeave}
            onBack={() => setSelectedLeave(null)}
            onRemoveLeave={handleRemoveLeave}
          />
        )}
      </AnimatePresence>
    </>
  );
};