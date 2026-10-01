import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import { Calendar, Clock, ChevronRight, X, AlertCircle } from 'lucide-react';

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

interface LeaveDetailPageProps {
  onBack: () => void;
  leave: Leave;
  onRemoveLeave: (leaveId: string) => void;
}

export const LeaveDetailPage: React.FC<LeaveDetailPageProps> = ({ onBack, leave, onRemoveLeave }) => {
  const [showRemoveConfirmation, setShowRemoveConfirmation] = useState(false);
  const [remark, setRemark] = useState('');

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

  const handleConfirmRemove = () => {
    // Validate remark
    if (!remark.trim()) {
      alert('Please add a remark');
      return;
    }
    onRemoveLeave(leave.id);
    setShowRemoveConfirmation(false);
    onBack();
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 bg-black/50 z-[104]"
        onClick={onBack}
      />

      {/* Leave Detail Page */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.3 }}
        className="fixed right-0 top-0 bottom-0 w-full sm:max-w-[400px] bg-white z-[105] overflow-hidden flex flex-col"
        style={{ minHeight: '100dvh' }}
      >
        {/* Header */}
        <div className="h-[54px] shrink-0 bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center px-4 z-50 relative">
          <div className="flex gap-[12px] items-center">
            <button 
              onClick={onBack} 
              className="flex items-center justify-center shrink-0 p-0 hover:opacity-70 active:opacity-50 transition-opacity touch-manipulation"
              aria-label="Back"
            >
              <div className="w-[32px] h-[32px] rotate-180">
                <NavigateNextFill1Wght400Grad0Opsz482 onClick={onBack} />
              </div>
            </button>
            <h1 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px] leading-[1.4] shrink-0 text-nowrap">
              Leave Details
            </h1>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto bg-[#F5F5F5] pb-24">
          <div className="p-4 space-y-4">
            
            {/* Leave Type Section */}
            <div className="bg-white rounded-[12px] p-4 border border-[#e4e7eb]">
              <label className="font-['Roboto',sans-serif] font-medium text-[#757575] text-[13px] block mb-2">
                Leave Type
              </label>
              <div className="font-['Roboto',sans-serif] font-medium text-[#424242] text-[15px]">
                {leave.leaveType}
              </div>
            </div>

            {/* Date Section */}
            <div className="bg-white rounded-[12px] p-4 border border-[#e4e7eb] space-y-3">
              <div>
                <label className="font-['Roboto',sans-serif] font-medium text-[#757575] text-[13px] block mb-2">
                  From Date
                </label>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#828282]" />
                  <div className="font-['Roboto',sans-serif] font-normal text-[#424242] text-[15px]">
                    {leave.fromDate}
                  </div>
                </div>
              </div>

              <div className="h-[1px] bg-[#e4e7eb]" />

              <div>
                <label className="font-['Roboto',sans-serif] font-medium text-[#757575] text-[13px] block mb-2">
                  To Date
                </label>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#828282]" />
                  <div className="font-['Roboto',sans-serif] font-normal text-[#424242] text-[15px]">
                    {leave.toDate}
                  </div>
                </div>
              </div>

              <div className="h-[1px] bg-[#e4e7eb]" />

              <div>
                <label className="font-['Roboto',sans-serif] font-medium text-[#757575] text-[13px] block mb-2">
                  Duration
                </label>
                <div className="font-['Roboto',sans-serif] font-normal text-[#424242] text-[15px]">
                  {leave.daysDuration} {leave.daysDuration === 1 ? 'day' : 'days'}
                </div>
              </div>
            </div>

            {/* Leave Added On Section */}
            <div className="bg-white rounded-[12px] p-4 border border-[#e4e7eb]">
              <label className="font-['Roboto',sans-serif] font-medium text-[#757575] text-[13px] block mb-2">
                Leave Added On
              </label>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#828282]" />
                <div className="font-['Roboto',sans-serif] font-normal text-[#424242] text-[15px]">
                  {leave.leaveAddedOn}
                </div>
              </div>
            </div>

            {/* Reason Section */}
            <div className="bg-white rounded-[12px] p-4 border border-[#e4e7eb]">
              <label className="font-['Roboto',sans-serif] font-medium text-[#757575] text-[13px] block mb-2">
                Reason
              </label>
              <div className="font-['Roboto',sans-serif] font-normal text-[#424242] text-[15px] leading-[1.6]">
                {leave.reason}
              </div>
            </div>

            {/* Approval Status Section */}
            <div className="bg-white rounded-[12px] p-4 border border-[#e4e7eb]">
              <label className="font-['Roboto',sans-serif] font-medium text-[#757575] text-[13px] block mb-3">
                Approval Status
              </label>
              <div className="flex items-center justify-between">
                <span className={`px-3 py-1.5 rounded-full font-['Roboto',sans-serif] font-medium text-[13px] border inline-flex items-center gap-1.5 ${getStatusColor(leave.status)}`}>
                  {leave.status}
                </span>
                {(leave.status === 'Approved' || leave.status === 'Pending') && (
                  <ChevronRight className="w-5 h-5 text-[#828282]" />
                )}
              </div>
            </div>

            {/* Remove Leave Button */}
            <div className="pt-2">
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowRemoveConfirmation(true)}
                className="w-full h-[48px] bg-[#F5F5F5] text-[#424242] rounded-[8px] font-['Roboto',sans-serif] font-medium text-[15px] hover:bg-[#E0E0E0] transition-all"
              >
                Remove Leave
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Remove Confirmation Modal */}
      <AnimatePresence>
        {showRemoveConfirmation && (
          <>
            {/* Modal Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/60 z-[106]"
              onClick={() => setShowRemoveConfirmation(false)}
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[107] w-[calc(100%-32px)] max-w-[360px]"
            >
              <div className="bg-white rounded-[16px] p-6 shadow-2xl">
                {/* Icon */}
                <div className="w-12 h-12 rounded-full bg-[#FFEBEE] flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-6 h-6 text-[#C62828]" />
                </div>

                {/* Title */}
                <h2 className="font-['Roboto',sans-serif] font-semibold text-[#212121] text-[18px] text-center mb-2">
                  Remove Leave Request
                </h2>

                {/* Description */}
                <p className="font-['Roboto',sans-serif] font-normal text-[#757575] text-[14px] text-center mb-4 leading-[1.5]">
                  Are you sure you want to remove this leave request? This action cannot be undone.
                </p>

                {/* Remark Input */}
                <div className="mb-6">
                  <label className="font-['Roboto',sans-serif] font-medium text-[#424242] text-[14px] block mb-2">
                    Add Remark <span className="text-[#FF6B6B]">*</span>
                  </label>
                  <textarea
                    value={remark}
                    onChange={(e) => setRemark(e.target.value)}
                    placeholder="Enter reason for removing leave request"
                    className="w-full p-3 rounded-[8px] border border-[#E0E0E0] bg-white hover:border-[#BDBDBD] focus:border-[#F78200] focus:outline-none transition-colors resize-none font-['Roboto',sans-serif] font-normal text-[#424242] text-[14px] min-h-[80px]"
                  />
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowRemoveConfirmation(false)}
                    className="flex-1 h-[44px] bg-[#F5F5F5] text-[#616161] rounded-[8px] font-['Roboto',sans-serif] font-medium text-[15px] hover:bg-[#E0E0E0] transition-colors"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={handleConfirmRemove}
                    className="flex-1 h-[44px] bg-[#C62828] text-white rounded-[8px] font-['Roboto',sans-serif] font-medium text-[15px] hover:bg-[#B71C1C] transition-colors"
                  >
                    Confirm
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};