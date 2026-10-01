import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Calendar as CalendarIcon, MapPin, List, Info } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { PlanScheduleResultsPage } from './PlanScheduleResultsPage';

interface HelpMePlanPageProps {
  onBack: () => void;
}

export function HelpMePlanPage({ onBack }: HelpMePlanPageProps) {
  const [fromDate, setFromDate] = useState<Date | null>(new Date(2026, 6, 1));
  const [toDate, setToDate] = useState<Date | null>(new Date(2026, 6, 31));
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [selectedRoutes, setSelectedRoutes] = useState<string[]>([]);
  const [includeMissed, setIncludeMissed] = useState(true);
  const [includeInactive, setIncludeInactive] = useState(true);
  const [showResults, setShowResults] = useState(false);

  return (
    <>
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.3 }}
        className="fixed inset-0 bg-white z-[110] flex flex-col overflow-hidden font-['Roboto',sans-serif]"
      >
        {/* Header - Matching Figma exactly */}
        <div className="h-[54px] shrink-0 bg-white border-b border-[#f0f0f0] flex items-center px-[20px] relative">
          <button onClick={onBack} className="w-[32px] h-[32px] flex items-center justify-center -ml-2 hover:bg-gray-50 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6 text-[#333]" />
          </button>
          <h1 className="font-semibold text-[#333] text-[18px] ml-[8px]">Plan Tour</h1>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#f9f9f9] px-[20px] pt-[24px] pb-[100px]">
          <div className="space-y-[20px]">
            
            {/* Select Dates Field */}
            <div className="space-y-[8px]">
              <label className="text-[14px] font-medium text-[#4f4f4f]">Select Dates</label>
              <div className="bg-white border border-[#e4e7eb] rounded-[12px] p-[16px] flex items-center justify-between active:scale-[0.99] transition-all cursor-pointer">
                <div className="flex items-center gap-[12px]">
                  <div className="w-[36px] h-[36px] rounded-full bg-[rgba(0,149,218,0.1)] flex items-center justify-center shrink-0">
                    <CalendarIcon className="w-[20px] h-[20px] text-[#0095DA]" />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[#4f4f4f]">
                      {fromDate && toDate ? `${format(fromDate, 'dd MMM')} - ${format(toDate, 'dd MMM yyyy')}` : 'Choose Dates'}
                    </p>
                    <p className="text-[12px] text-[#828282] font-normal">Tour duration: 31 Days</p>
                  </div>
                </div>
                <div className="size-[20px] text-[#bdbdbd]">
                  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Select City Field */}
            <div className="space-y-[8px]">
              <label className="text-[14px] font-medium text-[#4f4f4f]">Select City</label>
              <div className="bg-white border border-[#e4e7eb] rounded-[12px] p-[16px] flex items-center justify-between active:scale-[0.99] transition-all cursor-pointer">
                <div className="flex items-center gap-[12px]">
                  <div className="w-[36px] h-[36px] rounded-full bg-[rgba(0,149,218,0.1)] flex items-center justify-center shrink-0">
                    <MapPin className="w-[20px] h-[20px] text-[#0095DA]" />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[#4f4f4f]">Search and add cities</p>
                    <p className="text-[12px] text-[#828282] font-normal">Where would you like to visit?</p>
                  </div>
                </div>
                <div className="size-[20px] text-[#bdbdbd]">
                  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Select Route Field */}
            <div className="space-y-[8px]">
              <label className="text-[14px] font-medium text-[#4f4f4f]">Select Route</label>
              <div className="bg-white border border-[#e4e7eb] rounded-[12px] p-[16px] flex items-center justify-between active:scale-[0.99] transition-all cursor-pointer">
                <div className="flex items-center gap-[12px]">
                  <div className="w-[36px] h-[36px] rounded-full bg-[rgba(0,149,218,0.1)] flex items-center justify-center shrink-0">
                    <List className="w-[20px] h-[20px] text-[#0095DA]" />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[#4f4f4f]">Choose specific routes</p>
                    <p className="text-[12px] text-[#828282] font-normal">Add routes within selected cities</p>
                  </div>
                </div>
                <div className="size-[20px] text-[#bdbdbd]">
                  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Additional Options */}
            <div className="space-y-[16px] pt-[4px]">
              {/* Include Missed calls toggle */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[12px]">
                  <div className="size-[36px] bg-[#f5f5f5] rounded-full flex items-center justify-center shrink-0">
                    <Info className="w-[18px] h-[18px] text-[#828282]" />
                  </div>
                  <span className="text-[14px] font-medium text-[#4f4f4f]">Include Missed calls</span>
                </div>
                <button 
                  onClick={() => setIncludeMissed(!includeMissed)}
                  className={`w-[40px] h-[22px] rounded-full relative transition-colors duration-200 focus:outline-none ${includeMissed ? 'bg-[#0095DA]' : 'bg-[#E0E0E0]'}`}
                >
                  <motion.div 
                    animate={{ x: includeMissed ? 20 : 2 }}
                    className="absolute top-[2px] size-[18px] bg-white rounded-full shadow-sm"
                  />
                </button>
              </div>

              {/* Include Inactive customers toggle */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[12px]">
                  <div className="size-[36px] bg-[#f5f5f5] rounded-full flex items-center justify-center shrink-0">
                    <Info className="w-[18px] h-[18px] text-[#828282]" />
                  </div>
                  <span className="text-[14px] font-medium text-[#4f4f4f]">Include Inactive customers</span>
                </div>
                <button 
                  onClick={() => setIncludeInactive(!includeInactive)}
                  className={`w-[40px] h-[22px] rounded-full relative transition-colors duration-200 focus:outline-none ${includeInactive ? 'bg-[#0095DA]' : 'bg-[#E0E0E0]'}`}
                >
                  <motion.div 
                    animate={{ x: includeInactive ? 20 : 2 }}
                    className="absolute top-[2px] size-[18px] bg-white rounded-full shadow-sm"
                  />
                </button>
              </div>
            </div>

            {/* Info Message */}
            <div className="flex gap-[8px] p-[12px] bg-[rgba(0,149,218,0.05)] rounded-[8px] border border-[rgba(0,149,218,0.1)]">
              <Info className="w-[16px] h-[16px] text-[#0095DA] shrink-0 mt-[1px]" />
              <p className="text-[12px] text-[#0095DA] leading-[1.5] font-normal">
                Choose dates, cities and routes to get a precise tour plan for your field visits.
              </p>
            </div>

          </div>
        </div>

        {/* Action Button - Exact match to Figma */}
        <div className="px-[20px] py-[16px] bg-white border-t border-[#f0f0f0] shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setSelectedCities(['Pune', 'Mumbai']);
              setShowResults(true);
            }}
            className="w-full h-[54px] bg-[#0095DA] text-white rounded-[10px] font-bold text-[16px] leading-[24px] flex items-center justify-center shadow-[0px_8px_24px_rgba(0,149,218,0.25)] active:bg-[#0086c4] transition-all"
          >
            Generate Plan
          </motion.button>
        </div>
      </motion.div>

      <AnimatePresence>
        {showResults && fromDate && toDate && (
          <PlanScheduleResultsPage
            fromDate={fromDate}
            toDate={toDate}
            cities={selectedCities}
            routes={selectedRoutes}
            onBack={() => setShowResults(false)}
            onConfirm={() => {
              toast.success('Tour plan generated successfully!');
              setShowResults(false);
              onBack();
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
