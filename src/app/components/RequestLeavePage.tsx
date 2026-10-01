import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import { Calendar, ChevronDown, X } from 'lucide-react';
import { format, addDays, differenceInDays } from 'date-fns';
import { LeaveRequestSuccess } from './LeaveRequestSuccess';

interface RequestLeavePageProps {
  onBack: () => void;
}

type LeaveType = 'Sick Leave' | 'Casual Leave' | 'Other Leave' | null;
type LeaveSession = 'Full Day' | 'Three Quarter' | 'Half Day' | 'Quarter Day' | null;
type SessionTime = 'Session 1' | 'Session 2' | 'Session 3' | 'Session 4' | null;

export const RequestLeavePage: React.FC<RequestLeavePageProps> = ({ onBack }) => {
  const [leaveType, setLeaveType] = useState<LeaveType>(null);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [leaveSession, setLeaveSession] = useState<LeaveSession>(null);
  const [sessionFrom, setSessionFrom] = useState<SessionTime>(null);
  const [sessionTo, setSessionTo] = useState<SessionTime>(null);
  const [reason, setReason] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [datePickerMode, setDatePickerMode] = useState<'start' | 'end'>('start');
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Calculate if it's a single day or multiple days
  const isSingleDay = startDate && endDate && differenceInDays(endDate, startDate) === 0;
  const isMultipleDays = startDate && endDate && differenceInDays(endDate, startDate) > 0;

  // Determine if session selection should be shown
  const shouldShowSessionSelection = 
    isSingleDay && leaveSession && leaveSession !== 'Full Day';

  // Session options based on leave session type
  const getSessionOptions = (): SessionTime[] => {
    if (leaveSession === 'Quarter Day') {
      return ['Session 1', 'Session 2', 'Session 3', 'Session 4'];
    } else if (leaveSession === 'Half Day') {
      return ['Session 1', 'Session 2', 'Session 3', 'Session 4'];
    } else if (leaveSession === 'Three Quarter') {
      return ['Session 1', 'Session 2', 'Session 3', 'Session 4'];
    } else if (isMultipleDays) {
      return ['Session 1', 'Session 2', 'Session 3', 'Session 4'];
    }
    return [];
  };

  // Get filtered "To" options based on "From" selection
  const getToOptions = (): SessionTime[] => {
    const allOptions = getSessionOptions();
    if (!sessionFrom) return allOptions;
    
    const fromIndex = allOptions.indexOf(sessionFrom);
    return allOptions.slice(fromIndex);
  };

  const handleDateSelection = (date: Date) => {
    if (datePickerMode === 'start') {
      setStartDate(date);
      // If end date is before start date, reset it
      if (endDate && date > endDate) {
        setEndDate(date);
      }
      // If no end date set, set it to same day
      if (!endDate) {
        setEndDate(date);
      }
    } else {
      // Only allow end date to be same or after start date
      if (startDate && date >= startDate) {
        setEndDate(date);
      }
    }
  };

  const handleSubmit = () => {
    if (!leaveType || !startDate || !endDate || !reason) {
      alert('Please fill all required fields');
      return;
    }

    // Validate leave session for single day
    if (isSingleDay && !leaveSession) {
      alert('Please select leave session');
      return;
    }

    // Validate session selection for non-full day single day or multiple days
    if ((shouldShowSessionSelection || isMultipleDays) && (!sessionFrom || !sessionTo)) {
      alert('Please select session from and to');
      return;
    }

    // Handle submission
    console.log('Leave request:', {
      leaveType,
      startDate,
      endDate,
      leaveSession,
      sessionFrom,
      sessionTo,
      reason
    });

    // Show success page
    setShowSuccess(true);
  };

  const handleSuccessComplete = () => {
    setShowSuccess(false);
    onBack();
  };

  // Generate calendar dates for date picker (next 60 days)
  const generateCalendarDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 60; i++) {
      dates.push(addDays(today, i));
    }
    return dates;
  };

  const calendarDates = generateCalendarDates();

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 bg-black/50 z-[102]"
        onClick={onBack}
      />

      {/* Request Leave Page */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.3 }}
        className="fixed right-0 top-0 bottom-0 w-full sm:max-w-[400px] bg-white z-[103] overflow-hidden flex flex-col"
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
              Request for Leave
            </h1>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto bg-[#F5F5F5] pb-24">
          <div className="p-4 space-y-4">
            
            {/* Leave Type Section */}
            <div className="bg-white rounded-[12px] p-4 border border-[#e4e7eb]">
              <label className="font-['Roboto',sans-serif] font-medium text-[#424242] text-[14px] block mb-3">
                Leave Type <span className="text-[#FF6B6B]">*</span>
              </label>
              <div className="space-y-2">
                {(['Sick Leave', 'Casual Leave', 'Other Leave'] as const).map((type) => (
                  <motion.button
                    key={type}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setLeaveType(type)}
                    className={`w-full p-3 rounded-[8px] border-2 transition-all text-left flex items-center gap-3 ${
                      leaveType === type
                        ? 'border-[#0095da] bg-[#E3F2FD]'
                        : 'border-[#E0E0E0] bg-white hover:border-[#BDBDBD]'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      leaveType === type ? 'border-[#0095da]' : 'border-[#BDBDBD]'
                    }`}>
                      {leaveType === type && (
                        <div className="w-3 h-3 rounded-full bg-[#0095da]" />
                      )}
                    </div>
                    <span className="font-['Roboto',sans-serif] font-normal text-[#424242] text-[15px]">
                      {type}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Date Selection Section */}
            <div className="bg-white rounded-[12px] p-4 border border-[#e4e7eb]">
              <label className="font-['Roboto',sans-serif] font-medium text-[#424242] text-[14px] block mb-3">
                Select Date <span className="text-[#FF6B6B]">*</span>
              </label>
              
              <div className="space-y-3">
                {/* Start Date */}
                <div>
                  <div className="font-['Roboto',sans-serif] font-normal text-[#757575] text-[13px] mb-1.5">
                    From Date
                  </div>
                  <button
                    onClick={() => {
                      setDatePickerMode('start');
                      setShowDatePicker(true);
                    }}
                    className="w-full p-3 rounded-[8px] border border-[#E0E0E0] bg-white hover:border-[#BDBDBD] transition-colors flex items-center justify-between"
                  >
                    <span className="font-['Roboto',sans-serif] font-normal text-[#424242] text-[15px]">
                      {startDate ? format(startDate, 'dd MMM yyyy') : 'Select start date'}
                    </span>
                    <Calendar className="w-5 h-5 text-[#757575]" />
                  </button>
                </div>

                {/* End Date */}
                <div>
                  <div className="font-['Roboto',sans-serif] font-normal text-[#757575] text-[13px] mb-1.5">
                    To Date
                  </div>
                  <button
                    onClick={() => {
                      setDatePickerMode('end');
                      setShowDatePicker(true);
                    }}
                    className="w-full p-3 rounded-[8px] border border-[#E0E0E0] bg-white hover:border-[#BDBDBD] transition-colors flex items-center justify-between"
                  >
                    <span className="font-['Roboto',sans-serif] font-normal text-[#424242] text-[15px]">
                      {endDate ? format(endDate, 'dd MMM yyyy') : 'Select end date'}
                    </span>
                    <Calendar className="w-5 h-5 text-[#757575]" />
                  </button>
                </div>

                {/* Date Range Display */}
                {startDate && endDate && (
                  <div className="p-2 bg-[#F5F5F5] rounded-[6px]">
                    <span className="font-['Roboto',sans-serif] font-normal text-[#757575] text-[13px]">
                      Duration: {differenceInDays(endDate, startDate) === 0 ? '1 day' : `${differenceInDays(endDate, startDate) + 1} days`}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Leave Session Section (only for single day) */}
            {isSingleDay && (
              <div className="bg-white rounded-[12px] p-4 border border-[#e4e7eb]">
                <label className="font-['Roboto',sans-serif] font-medium text-[#424242] text-[14px] block mb-3">
                  Leave Session <span className="text-[#FF6B6B]">*</span>
                </label>
                <div className="space-y-2">
                  {(['Full Day', 'Three Quarter', 'Half Day', 'Quarter Day'] as const).map((session) => (
                    <motion.button
                      key={session}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setLeaveSession(session);
                        // Reset session options when changing leave session
                        setSessionFrom(null);
                        setSessionTo(null);
                      }}
                      className={`w-full p-3 rounded-[8px] border-2 transition-all text-left flex items-center gap-3 ${
                        leaveSession === session
                          ? 'border-[#F78200] bg-[#FFF5EB]'
                          : 'border-[#E0E0E0] bg-white hover:border-[#BDBDBD]'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        leaveSession === session ? 'border-[#F78200]' : 'border-[#BDBDBD]'
                      }`}>
                        {leaveSession === session && (
                          <div className="w-3 h-3 rounded-full bg-[#F78200]" />
                        )}
                      </div>
                      <span className="font-['Roboto',sans-serif] font-normal text-[#424242] text-[15px]">
                        {session}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Which Session Section (for non-full day single day OR multiple days) */}
            {(shouldShowSessionSelection || isMultipleDays) && (
              <div className="bg-white rounded-[12px] p-4 border border-[#e4e7eb]">
                <label className="font-['Roboto',sans-serif] font-medium text-[#424242] text-[14px] block mb-3">
                  Which Session <span className="text-[#FF6B6B]">*</span>
                </label>
                
                <div className="space-y-3">
                  {/* From Session Dropdown */}
                  <div>
                    <div className="font-['Roboto',sans-serif] font-normal text-[#757575] text-[13px] mb-1.5">
                      From
                    </div>
                    <div className="relative">
                      <button
                        onClick={() => {
                          setShowFromDropdown(!showFromDropdown);
                          setShowToDropdown(false);
                        }}
                        className="w-full p-3 rounded-[8px] border border-[#E0E0E0] bg-white hover:border-[#BDBDBD] transition-colors flex items-center justify-between"
                      >
                        <span className="font-['Roboto',sans-serif] font-normal text-[#424242] text-[15px]">
                          {sessionFrom || 'Select session'}
                        </span>
                        <ChevronDown className="w-5 h-5 text-[#757575]" />
                      </button>
                      
                      {showFromDropdown && (
                        <>
                          <div className="fixed inset-0 z-40" onClick={() => setShowFromDropdown(false)} />
                          <motion.div 
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-[#e4e7eb] py-2 z-50 max-h-[200px] overflow-y-auto"
                          >
                            {getSessionOptions().map((option) => (
                              <button
                                key={option}
                                onClick={() => {
                                  setSessionFrom(option);
                                  // Reset "To" if it's now invalid
                                  if (sessionTo) {
                                    const allOptions = getSessionOptions();
                                    const fromIndex = allOptions.indexOf(option);
                                    const toIndex = allOptions.indexOf(sessionTo);
                                    if (toIndex < fromIndex) {
                                      setSessionTo(null);
                                    }
                                  }
                                  setShowFromDropdown(false);
                                }}
                                className="w-full px-4 py-2.5 text-left text-[14px] text-[#4f4f4f] hover:bg-[#f9f9f9] active:bg-[#f0f0f0] transition-colors"
                              >
                                {option}
                              </button>
                            ))}
                          </motion.div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* To Session Dropdown */}
                  <div>
                    <div className="font-['Roboto',sans-serif] font-normal text-[#757575] text-[13px] mb-1.5">
                      To
                    </div>
                    <div className="relative">
                      <button
                        onClick={() => {
                          setShowToDropdown(!showToDropdown);
                          setShowFromDropdown(false);
                        }}
                        disabled={!sessionFrom}
                        className={`w-full p-3 rounded-[8px] border border-[#E0E0E0] bg-white transition-colors flex items-center justify-between ${
                          sessionFrom ? 'hover:border-[#BDBDBD]' : 'opacity-50 cursor-not-allowed'
                        }`}
                      >
                        <span className="font-['Roboto',sans-serif] font-normal text-[#424242] text-[15px]">
                          {sessionTo || 'Select session'}
                        </span>
                        <ChevronDown className="w-5 h-5 text-[#757575]" />
                      </button>
                      
                      {showToDropdown && sessionFrom && (
                        <>
                          <div className="fixed inset-0 z-40" onClick={() => setShowToDropdown(false)} />
                          <motion.div 
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-[#e4e7eb] py-2 z-50 max-h-[200px] overflow-y-auto"
                          >
                            {getToOptions().map((option) => (
                              <button
                                key={option}
                                onClick={() => {
                                  setSessionTo(option);
                                  setShowToDropdown(false);
                                }}
                                className="w-full px-4 py-2.5 text-left text-[14px] text-[#4f4f4f] hover:bg-[#f9f9f9] active:bg-[#f0f0f0] transition-colors"
                              >
                                {option}
                              </button>
                            ))}
                          </motion.div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Reason Section */}
            <div className="bg-white rounded-[12px] p-4 border border-[#e4e7eb]">
              <label className="font-['Roboto',sans-serif] font-medium text-[#424242] text-[14px] block mb-3">
                Reason <span className="text-[#FF6B6B]">*</span>
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Enter reason for leave"
                className="w-full p-3 rounded-[8px] border border-[#E0E0E0] bg-white hover:border-[#BDBDBD] focus:border-[#F78200] focus:outline-none transition-colors resize-none font-['Roboto',sans-serif] font-normal text-[#424242] text-[15px] min-h-[100px]"
              />
            </div>
          </div>
        </div>

        {/* Bottom Submit Button */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-[#E0E0E0]">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleSubmit}
            className="w-full h-[48px] bg-gradient-to-r from-[#F78200] to-[#FF9A33] text-white rounded-[8px] font-['Roboto',sans-serif] font-medium text-[16px] shadow-lg hover:shadow-xl transition-shadow"
          >
            Submit Request
          </motion.button>
        </div>
      </motion.div>

      {/* Date Picker Bottom Sheet */}
      <AnimatePresence>
        {showDatePicker && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 z-[104]"
              onClick={() => setShowDatePicker(false)}
            />

            {/* Bottom Sheet */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[20px] z-[105] max-h-[70vh] flex flex-col"
            >
              {/* Header */}
              <div className="p-4 border-b border-[#E0E0E0] flex items-center justify-between">
                <h3 className="font-['Roboto',sans-serif] font-medium text-[#212121] text-[17px]">
                  Select {datePickerMode === 'start' ? 'Start' : 'End'} Date
                </h3>
                <button
                  onClick={() => setShowDatePicker(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-[#757575]" />
                </button>
              </div>

              {/* Calendar Grid */}
              <div className="flex-1 overflow-y-auto p-4">
                <div className="grid grid-cols-7 gap-2">
                  {/* Day Headers */}
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <div key={day} className="text-center font-['Roboto',sans-serif] font-medium text-[#757575] text-[13px] py-2">
                      {day}
                    </div>
                  ))}
                  
                  {/* Calendar Dates */}
                  {calendarDates.map((date, index) => {
                    const isSelected = 
                      (datePickerMode === 'start' && startDate && format(date, 'yyyy-MM-dd') === format(startDate, 'yyyy-MM-dd')) ||
                      (datePickerMode === 'end' && endDate && format(date, 'yyyy-MM-dd') === format(endDate, 'yyyy-MM-dd'));
                    
                    const isInRange = startDate && endDate && date >= startDate && date <= endDate;
                    const isDisabled = datePickerMode === 'end' && startDate && date < startDate;

                    return (
                      <motion.button
                        key={index}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => {
                          if (!isDisabled) {
                            handleDateSelection(date);
                            setShowDatePicker(false);
                          }
                        }}
                        disabled={isDisabled}
                        className={`
                          aspect-square rounded-[8px] flex items-center justify-center font-['Roboto',sans-serif] font-normal text-[15px] transition-all
                          ${isSelected ? 'bg-[#F78200] text-white' : ''}
                          ${isInRange && !isSelected ? 'bg-[#FFF5EB] text-[#F78200]' : ''}
                          ${!isSelected && !isInRange && !isDisabled ? 'hover:bg-gray-100 text-[#424242]' : ''}
                          ${isDisabled ? 'text-[#BDBDBD] cursor-not-allowed' : ''}
                        `}
                      >
                        {format(date, 'd')}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Success Page */}
      <AnimatePresence>
        {showSuccess && (
          <LeaveRequestSuccess onComplete={handleSuccessComplete} />
        )}
      </AnimatePresence>
    </>
  );
};