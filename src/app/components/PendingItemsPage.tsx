import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronRight } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import { TourPlanSubmissionPage } from './TourPlanSubmissionPage';

interface PendingItemsPageProps {
  onClose?: () => void;
}

interface PendingItem {
  id: string;
  title: string;
  description: string;
  date: string;
  count: number;
  type: 'approval' | 'action' | 'info';
}

const PENDING_ITEMS: PendingItem[] = [
  {
    id: 'pi-1',
    title: 'Order Approval',
    description: '5 Pending Orders for Approval',
    date: '10 May',
    count: 5,
    type: 'approval',
  },
  {
    id: 'pi-2',
    title: 'Unapproved Customers',
    description: '10 Pending Profiles for approval',
    date: '5 Apr',
    count: 10,
    type: 'approval',
  },
  {
    id: 'pi-3',
    title: 'Unassigned Customers',
    description: '10 Customers with no route assigned',
    date: '12 Jun',
    count: 10,
    type: 'action',
  },
  {
    id: 'pi-4',
    title: 'Return Approval',
    description: '5 Pending Returns for Approval',
    date: '12 Jun',
    count: 5,
    type: 'approval',
  },
  {
    id: 'pi-5',
    title: 'Campaign Submission',
    description: '3 Submissions are pending for approval',
    date: '10 May',
    count: 3,
    type: 'approval',
  },
  {
    id: 'pi-6',
    title: 'Custom Workflow',
    description: 'Submission for this month is now open. Submit by 30 Jun.',
    date: '12 Jun',
    count: 1,
    type: 'info',
  },
  {
    id: 'pi-7',
    title: 'Next Month Tour Planning',
    description: 'Submit before 25th of June',
    date: '26 Jun',
    count: 1,
    type: 'action',
  },
];

const TYPE_BADGE: Record<PendingItem['type'], { bg: string; text: string; dot: string }> = {
  approval: { bg: 'bg-[rgba(247,130,0,0.1)]', text: 'text-[#F78200]', dot: 'bg-[#F78200]' },
  action:   { bg: 'bg-[rgba(0,149,218,0.1)]', text: 'text-[#0095DA]', dot: 'bg-[#0095DA]' },
  info:     { bg: 'bg-[rgba(130,130,130,0.1)]', text: 'text-[#828282]', dot: 'bg-[#828282]' },
};

export function PendingItemsPage({ onClose }: PendingItemsPageProps) {
  const navigate = useNavigate();
  const [showTourPlan, setShowTourPlan] = useState(false);

  const handleBack = () => {
    if (onClose) {
      onClose();
    } else {
      navigate(-1);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#f9f9f9] z-[102] flex flex-col font-['Roboto',sans-serif]">
      {/* Header */}
      <div className="h-[54px] shrink-0 bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center px-4 z-50 relative">
        <div className="flex gap-[12px] items-center">
          <button
            onClick={handleBack}
            className="flex items-center justify-center shrink-0 p-0 hover:opacity-70 active:opacity-50 transition-opacity touch-manipulation"
          >
            <div className="w-[32px] h-[32px] rotate-180">
              <NavigateNextFill1Wght400Grad0Opsz482 />
            </div>
          </button>
          <h1 className="font-medium text-[#333] text-[18px] leading-[1.4] shrink-0">
            Pending Items
          </h1>
          <span className="ml-1 min-w-[22px] h-[22px] px-1.5 bg-[#F78200] text-white text-[11px] font-semibold rounded-full flex items-center justify-center">
            {PENDING_ITEMS.length}
          </span>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-4 py-4 space-y-3">
          {PENDING_ITEMS.map((item) => {
            const badge = TYPE_BADGE[item.type];
            return (
              <button
                key={item.id}
                onClick={() => item.id === 'pi-7' && setShowTourPlan(true)}
                className="w-full bg-white border border-[#e4e7eb] rounded-[12px] px-4 py-4 flex items-start gap-4 active:scale-[0.99] transition-all shadow-sm text-left touch-manipulation"
              >
                {/* Text */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[14px] font-semibold text-[#1a1a1a] truncate">{item.title}</span>
                    <span className="text-[11px] text-[#828282] shrink-0">{item.date}</span>
                  </div>
                  <p className="text-[13px] text-[#828282] leading-relaxed line-clamp-2">{item.description}</p>
                </div>

                {/* Chevron */}
                <ChevronRight className="w-4 h-4 text-[#bdbdbd] shrink-0 mt-1" />
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {showTourPlan && (
          <TourPlanSubmissionPage onBack={() => setShowTourPlan(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
