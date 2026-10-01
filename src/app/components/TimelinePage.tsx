import React, { useState } from 'react';
import { CustomerWiseActivities } from './CustomerWiseActivities';
import { useNavigate, useLocation } from 'react-router';
import { ResponsiveModal, ResponsiveModalContent, ResponsiveModalHeader, ResponsiveModalTitle, ResponsiveModalFooter, ResponsiveModalDescription } from "./ui/responsive-modal";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { format, differenceInDays } from 'date-fns';
import { toast } from 'sonner';

export function TimelinePage() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // User info from location state
  const userName = location.state?.userName || "Kaushal Sharma";
  const userImage = location.state?.userImage;
  
  // Date state
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: new Date(),
    to: new Date()
  });
  const [dateLabel, setDateLabel] = useState('Today');
  
  // Modal state
  const [isCustomDateModalOpen, setIsCustomDateModalOpen] = useState(false);
  const [tempDateRange, setTempDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>(dateRange);

  const handlePresetDate = (label: string) => {
    const today = new Date();
    if (label === 'Today') {
      const range = { from: today, to: today };
      setDateRange(range);
      setDateLabel('Today');
    } else if (label === 'Yesterday') {
      const yesterday = new Date();
      yesterday.setDate(today.getDate() - 1);
      const range = { from: yesterday, to: yesterday };
      setDateRange(range);
      setDateLabel('Yesterday');
    }
  };

  const applyCustomDate = () => {
    if (tempDateRange?.from) {
      const to = tempDateRange.to || tempDateRange.from;
      const daysDiff = differenceInDays(to, tempDateRange.from);
      
      if (daysDiff > 45) {
        toast.error("Please select a range up to 45 days");
        return;
      }
      
      const isSingleDay = tempDateRange.from.toDateString() === to.toDateString();
      const label = isSingleDay 
        ? format(tempDateRange.from, 'dd MMM yyyy')
        : `${format(tempDateRange.from, 'dd MMM')} - ${format(to, 'dd MMM')}`;
      
      setDateRange({ from: tempDateRange.from, to });
      setDateLabel(label);
      setIsCustomDateModalOpen(false);
    } else {
      toast.error("Please select a date");
    }
  };

  const isSingleDay = dateRange.from && dateRange.to && dateRange.from.toDateString() === dateRange.to.toDateString();

  return (
    <div className="flex flex-col h-screen bg-white overflow-hidden">
      <CustomerWiseActivities 
        onBack={() => navigate('/')}
        userName={userName}
        userImage={userImage}
        dateRange={dateRange}
        activeDateFilter={dateLabel}
        onDateFilterChange={(label) => {
          if (label === 'Custom') {
            setIsCustomDateModalOpen(true);
          } else {
            handlePresetDate(label);
          }
        }}
        onCustomDateClick={() => setIsCustomDateModalOpen(true)}
        title={`${userName}'s Timeline`}
      />

      {/* Custom Date Modal */}
      <ResponsiveModal open={isCustomDateModalOpen} onOpenChange={setIsCustomDateModalOpen}>
        <ResponsiveModalContent className="sm:max-w-[425px] p-0 overflow-hidden rounded-2xl">
          <ResponsiveModalHeader className="p-4 pb-2">
            <ResponsiveModalTitle>Select Date Range</ResponsiveModalTitle>
            <ResponsiveModalDescription>
              Select a range up to 45 days.
            </ResponsiveModalDescription>
          </ResponsiveModalHeader>
          <div className="p-4 flex justify-center">
            <Calendar
              mode="range"
              selected={tempDateRange}
              onSelect={(range: any) => setTempDateRange(range)}
              disabled={(date) => date > new Date()}
              className="rounded-md border"
            />
          </div>
          <ResponsiveModalFooter className="p-4 pt-2 bg-gray-50">
            <Button variant="outline" onClick={() => setIsCustomDateModalOpen(false)}>Cancel</Button>
            <Button onClick={applyCustomDate} className="bg-[#0095da] hover:bg-[#0086c4]">Apply</Button>
          </ResponsiveModalFooter>
        </ResponsiveModalContent>
      </ResponsiveModal>
    </div>
  );
}
