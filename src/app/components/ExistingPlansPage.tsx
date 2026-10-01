import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, MoreVertical, MapPin } from 'lucide-react';
import { format } from 'date-fns';

interface Plan {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  cities: number;
  fromCity: string;
  toCity: string;
  routes: number;
  coverage: number;
  isCurrent?: boolean;
}

const MOCK_PLANS: Plan[] = [
  {
    id: 'p1',
    name: 'July North-West Tour',
    startDate: new Date(2026, 6, 1),
    endDate: new Date(2026, 6, 15),
    cities: 4,
    fromCity: 'Bangalore',
    toCity: 'Mumbai',
    routes: 8,
    coverage: 85,
    isCurrent: true
  },
  {
    id: 'p2',
    name: 'Q3 Regional Audit',
    startDate: new Date(2026, 6, 16),
    endDate: new Date(2026, 6, 31),
    cities: 6,
    fromCity: 'Delhi',
    toCity: 'Lucknow',
    routes: 12,
    coverage: 92
  },
  {
    id: 'p3',
    name: 'August Expansion Strategy',
    startDate: new Date(2026, 7, 1),
    endDate: new Date(2026, 7, 20),
    cities: 3,
    fromCity: 'Chennai',
    toCity: 'Hyderabad',
    routes: 5,
    coverage: 78
  },
  {
    id: 'p4',
    name: 'September General Visit',
    startDate: new Date(2026, 8, 1),
    endDate: new Date(2026, 8, 30),
    cities: 5,
    fromCity: 'Kolkata',
    toCity: 'Patna',
    routes: 10,
    coverage: 88
  }
];

interface ExistingPlansPageProps {
  onBack: () => void;
  onSelectPlan: (plan: any) => void;
}

export const ExistingPlansPage: React.FC<ExistingPlansPageProps> = ({ onBack, onSelectPlan }) => {
  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed inset-0 bg-[#f9f9f9] z-[130] flex flex-col overflow-hidden"
    >
      {/* Header */}
      <header className="h-[54px] bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center">
          <motion.button
            onClick={onBack}
            whileTap={{ scale: 0.95 }}
            className="w-8 h-8 flex items-center justify-center -ml-2"
          >
            <ChevronLeft className="w-8 h-8 text-[#333]" />
          </motion.button>
          <h1 className="font-medium text-[#333] ml-2 font-['Roboto',sans-serif] text-[18px]">
            Existing Plans
          </h1>
        </div>
        <button className="w-8 h-8 flex items-center justify-center">
          <MoreVertical className="w-5 h-5 text-[#333]" />
        </button>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
        {MOCK_PLANS.map((plan) => (
                    <button
            key={plan.id}
            onClick={() => onSelectPlan(plan)}
            className="w-full bg-white border border-[#e4e7eb] rounded-[12px] pt-[17px] pb-[16px] px-[16px] text-left active:scale-[0.99] transition-all relative overflow-hidden"
          >
            {plan.isCurrent && (
              <div className="absolute top-0 right-[16px] bg-[#f9f4ef] px-[10px] py-[2px] rounded-b-[5px]">
                <span className="text-[#f78200] text-[12px] font-normal leading-[1.4]">
                  Current Plan
                </span>
              </div>
            )}
            
            <div className="flex flex-col">
              <h3 className="text-[16px] font-medium text-[#4f4f4f] leading-[21px] mb-[10px]">
                Plan of {format(plan.startDate, 'dd MMM')} – {format(plan.endDate, 'dd MMM yyyy')}
              </h3>
              
              <div className="flex items-center gap-[6px]">
                <MapPin className="w-[14px] h-[14px] text-[#828282]" />
                <span className="text-[14px] font-normal text-[#828282] leading-[18px]">
                  {plan.fromCity}  &gt;  {plan.toCity}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  );
};
