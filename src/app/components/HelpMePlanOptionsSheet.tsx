import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Calendar, List } from 'lucide-react';
import svgPaths from "../../imports/Container-2/svg-p63jzpbule";

interface HelpMePlanOptionsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateNewPlan: () => void;
  onExistingPlans: () => void;
  onDirectSchedule: () => void;
}

export const HelpMePlanOptionsSheet: React.FC<HelpMePlanOptionsSheetProps> = ({
  isOpen,
  onClose,
  onCreateNewPlan,
  onExistingPlans,
  onDirectSchedule
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm"
          />

          {/* Bottom Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 bg-white z-[101] rounded-t-[20px] pb-[32px] overflow-hidden flex flex-col"
          >
            {/* Drag Handle Container */}
            <div className="relative w-full flex justify-center py-[12px] pb-[4px]">
              <div className="bg-[#e4e7eb] h-[4px] w-[40px] rounded-full" />
            </div>

            {/* Header */}
            <div className="relative w-full border-b-[0.65px] border-[#f5f5f5]">
              <div className="flex items-center justify-between py-[12px] px-[20px] pb-[16.65px]">
                <h2 className="font-semibold text-[#4f4f4f] text-[18px] leading-[24px]">
                  What would you like to do?
                </h2>
                <button
                  onClick={onClose}
                  className="bg-[#f5f5f5] rounded-full w-[28px] h-[28px] flex items-center justify-center active:scale-95 transition-transform"
                >
                  <X className="w-3.5 h-3.5 text-[#828282]" />
                </button>
              </div>
            </div>

            {/* Options List */}
            <div className="flex flex-col items-start pt-[12px] px-[16px] gap-2">
              
              {/* Option: Create a new plan */}
              <button
                onClick={onCreateNewPlan}
                className="w-full flex items-center gap-[12px] p-2 py-3 rounded-[10px] hover:bg-gray-50 active:scale-[0.98] transition-all text-left"
              >
                <div className="bg-[rgba(0,149,218,0.1)] rounded-full w-[36px] h-[36px] flex items-center justify-center shrink-0">
                  <Plus className="w-5 h-5 text-[#0095DA]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-medium text-[#4f4f4f] text-[14px] leading-[21px]">
                    Create a new plan
                  </span>
                  <span className="text-[#828282] text-[12px] leading-[18px]">
                    Build a fresh tour plan from scratch
                  </span>
                </div>
              </button>

              {/* Option: Work on Existing Plans */}
              <button
                onClick={onExistingPlans}
                className="w-full flex items-center gap-[12px] p-2 py-3 pt-5 rounded-[10px] hover:bg-gray-50 active:scale-[0.98] transition-all text-left"
              >
                <div className="bg-[rgba(0,149,218,0.1)] rounded-full w-[36px] h-[36px] flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4 text-[#0095DA]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-medium text-[#4f4f4f] text-[14px] leading-[21px]">
                    Work on Existing Plans
                  </span>
                  <span className="text-[#828282] text-[12px] leading-[18px] w-full max-w-[336px]">
                    View or update a tour plan you've already made
                  </span>
                </div>
              </button>

              {/* Option: Directly Schedule Customers */}
              <button
                onClick={onDirectSchedule}
                className="w-full flex items-center gap-[12px] p-2 py-3 mt-[10px] rounded-[10px] hover:bg-gray-50 active:scale-[0.98] transition-all text-left"
              >
                <div className="bg-[rgba(130,130,130,0.1)] rounded-full w-[36px] h-[36px] flex items-center justify-center shrink-0">
                  <List className="w-4 h-4 text-[#828282]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-medium text-[#4f4f4f] text-[14px] leading-[21px]">
                    Directly Schedule Customers
                  </span>
                  <span className="text-[#828282] text-[12px] leading-[18px]">
                    Just pick customers from the list
                  </span>
                </div>
              </button>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
