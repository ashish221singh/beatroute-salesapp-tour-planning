import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MoveRight, Trash2, Plus } from 'lucide-react';
import { format, eachDayOfInterval } from 'date-fns';
import { toast } from 'sonner';
import svgPaths from '../../imports/Container-5/svg-zw9xs22gbs';
import { AddSchedulePage } from './AddSchedulePage';
import { PHARMA_CUSTOMERS } from './pharmaData';

interface PlanScheduleResultsPageProps {
  fromDate: Date;
  toDate: Date;
  cities: string[];
  routes: string[];
  onBack: () => void;
  onConfirm: () => void;
  isCurrentPlan?: boolean;
  scrollToDay?: number;
}

interface Customer {
  id: string;
  name: string;
  address: string;
  subtype: string;
  distance: string;
  lastVisit: string;
  visitedCount: number;
  totalVisits: number;
  image: string;
}

interface DaySlot {
  date: Date;
  city: string;
  customers: Customer[];
}

const SEED_CUSTOMERS: Customer[] = PHARMA_CUSTOMERS.map(c => ({
  id: c.id,
  name: c.name,
  address: c.address,
  subtype: c.specialty ?? c.subtype,
  image: c.image,
  distance: c.distance,
  lastVisit: c.lastVisit,
  visitedCount: c.visitedCount,
  totalVisits: c.totalVisits,
}));

function buildInitialPlan(days: Date[], cities: string[], routes: string[]): DaySlot[] {
  const locationList = cities.length > 0 ? cities : routes.length > 0 ? routes : ['Selected area'];
  const buckets: Customer[][] = Array.from({ length: days.length }, () => []);
  SEED_CUSTOMERS.forEach((c, i) => {
    const dayIndex = i % days.length;
    if (dayIndex < Math.ceil(days.length / 2)) buckets[dayIndex].push(c);
  });
  return days.map((date, i) => ({
    date,
    city: locationList[i % locationList.length],
    customers: buckets[i],
  }));
}

// Store icon SVG (from Container-5 path data)
function StoreIcon() {
  return (
    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.9986 11.9986">
      <path d={svgPaths.pef71280} stroke="#4F4F4F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999883" />
      <path d={svgPaths.pf575870} stroke="#4F4F4F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999883" />
      <path d={svgPaths.p1930e100} stroke="#4F4F4F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999883" />
      <path d="M0.999883 3.49959H10.9987" stroke="#4F4F4F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999883" />
      <path d={svgPaths.pe44f100} stroke="#4F4F4F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999883" />
    </svg>
  );
}

function BottomSheet({ open, onClose, title, subtitle, children }: {
  open: boolean; onClose: () => void; title: string; subtitle?: string; children: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div key="bd" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="fixed inset-0 bg-black/40 z-[160]" />
          <motion.div key="sh" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-[170] bg-white rounded-t-[20px] pb-8 font-['Roboto',sans-serif]"
          >
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 bg-[#e4e7eb] rounded-full" />
            </div>
            <div className="flex items-start justify-between px-5 pt-3 pb-4 border-b border-[#f5f5f5]">
              <div>
                <p className="text-[16px] font-semibold text-[#333]">{title}</p>
                {subtitle && <p className="text-[12px] text-[#828282] mt-0.5 leading-relaxed">{subtitle}</p>}
              </div>
              <button onClick={onClose} className="ml-4 mt-0.5 w-7 h-7 rounded-full bg-[#f5f5f5] flex items-center justify-center shrink-0 active:scale-95">
                <X className="w-3.5 h-3.5 text-[#828282]" />
              </button>
            </div>
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function DayOption({ slot, index, onSelect, disabled }: {
  slot: DaySlot; index: number; onSelect: () => void; disabled?: boolean;
}) {
  return (
    <button onClick={onSelect} disabled={disabled}
      className={`w-full flex items-center justify-between px-5 py-3.5 border-b border-[#f5f5f5] last:border-0 active:bg-[#f9f9f9] transition-colors text-left ${disabled ? 'opacity-35' : ''}`}
    >
      <div className="flex items-center gap-3">
        <div className="w-7 h-7 rounded-full bg-[#0095DA] flex items-center justify-center shrink-0">
          <span className="text-[11px] font-semibold text-white">{index + 1}</span>
        </div>
        <div>
          <p className="text-[14px] font-medium text-[#333]">{format(slot.date, 'EEE, MMM d')}</p>
          <p className="text-[12px] text-[#828282] mt-0.5">{slot.city} · {slot.customers.length} calls</p>
        </div>
      </div>
      <MoveRight className="w-4 h-4 text-[#bdbdbd] shrink-0" />
    </button>
  );
}

export function PlanScheduleResultsPage({ fromDate, toDate, cities, routes, onBack, onConfirm, isCurrentPlan, scrollToDay }: PlanScheduleResultsPageProps) {
  const allDays = eachDayOfInterval({ start: fromDate, end: toDate });
  const [plan, setPlan] = useState<DaySlot[]>(() => buildInitialPlan(allDays, cities, routes));
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollToDay) return;
    const timer = setTimeout(() => {
      const el = document.getElementById(`plan-day-${scrollToDay}`);
      if (el && scrollContainerRef.current) {
        const container = scrollContainerRef.current;
        const top = el.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop - 16;
        container.scrollTo({ top, behavior: 'smooth' });
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [scrollToDay]);

  const locationCount = cities.length > 0 ? cities.length : routes.length;
  const locationLabel = cities.length > 0 ? 'Cities' : 'Routes';
  const totalCalls = plan.reduce((s, d) => s + d.customers.length, 0);

  type Sheet =
    | { type: 'customer'; dayIndex: number; customerId: string }
    | { type: 'shift'; dayIndex: number; customerId: string }
    | { type: 'daySwap'; dayIndex: number }
    | { type: 'addVisit'; dayIndex: number }
    | null;

  const [sheet, setSheet] = useState<Sheet>(null);
  const closeSheet = useCallback(() => setSheet(null), []);

  const handleAddCustomers = (dayIndex: number, newCustomers: Customer[]) => {
    setPlan(prev => prev.map((slot, i) =>
      i === dayIndex
        ? { ...slot, customers: [...slot.customers, ...newCustomers.filter(nc => !slot.customers.some(c => c.id === nc.id))] }
        : slot
    ));
    closeSheet();
  };

  const removeCustomer = (dayIndex: number, customerId: string) => {
    setPlan(prev => prev.map((slot, i) =>
      i === dayIndex ? { ...slot, customers: slot.customers.filter(c => c.id !== customerId) } : slot
    ));
    closeSheet();
    toast.success('Customer removed from schedule');
  };

  const shiftCustomer = (fromDay: number, customerId: string, toDay: number) => {
    setPlan(prev => {
      const next = prev.map(s => ({ ...s, customers: [...s.customers] }));
      const customer = next[fromDay].customers.find(c => c.id === customerId);
      if (!customer) return prev;
      next[fromDay].customers = next[fromDay].customers.filter(c => c.id !== customerId);
      next[toDay].customers.push(customer);
      return next;
    });
    closeSheet();
    toast.success(`Shifted to Day ${toDay + 1} · ${plan[toDay].city}`);
  };

  const removeDay = (dayIndex: number) => {
    setPlan(prev => prev.map((slot, i) =>
      i === dayIndex ? { ...slot, customers: [] } : slot
    ));
    closeSheet();
    toast.success(`Day ${dayIndex + 1} cleared from schedule`);
  };

  const swapDays = (dayA: number, dayB: number) => {
    setPlan(prev => {
      const next = [...prev];
      const tmp = { city: next[dayA].city, customers: next[dayA].customers };
      next[dayA] = { ...next[dayA], city: next[dayB].city, customers: next[dayB].customers };
      next[dayB] = { ...next[dayB], city: tmp.city, customers: tmp.customers };
      return next;
    });
    closeSheet();
    toast.success(`Day ${dayA + 1} and Day ${dayB + 1} swapped`);
  };

  const activeSlot = sheet && 'dayIndex' in sheet ? plan[sheet.dayIndex] : null;
  const activeCustomer = sheet && 'customerId' in sheet
    ? plan[sheet.dayIndex]?.customers.find(c => c.id === sheet.customerId)
    : null;

  return (
    <>
      <motion.div
        initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.3 }}
        className="fixed inset-0 bg-[#f9f9f9] z-[130] flex flex-col overflow-hidden font-['Roboto',sans-serif]"
      >
        {/* Header */}
        <div className="h-[54px] shrink-0 bg-white shadow-[0px_2px_10px_rgba(242,242,242,0.4)] flex items-center px-[16px] gap-[12px] z-50 relative border-b border-[#f5f5f5]">
          <button onClick={onBack} className="size-[32px] flex items-center justify-center rounded-full active:bg-gray-100 transition-colors shrink-0">
            <svg viewBox="0 0 11 18" className="w-[11px] h-[18px] rotate-180" fill="none">
              <path d={svgPaths.p3c452000} fill="#333333" />
            </svg>
          </button>
          <h1 className="font-medium text-[#333] text-[18px] leading-[25.2px]" style={{ fontVariationSettings: '"wdth" 100' }}>
            Your Plan
          </h1>
        </div>

        <div className="flex-1 overflow-y-auto pb-28" ref={scrollContainerRef}>
          {/* Date range band */}
          <div className="bg-white border-b border-[#f5f5f5] px-[16px] py-[16px]">
            <div className="flex items-center">
              <div className="flex flex-col items-start">
                <p className="font-normal text-[#bdbdbd] text-[11px] leading-[16.5px]" style={{ fontVariationSettings: '"wdth" 100' }}>From</p>
                <p className="font-medium text-[#333] text-[14px] leading-[21px] mt-[2px]" style={{ fontVariationSettings: '"wdth" 100' }}>{format(fromDate, 'EEE, MMM d')}</p>
              </div>
              <div className="flex-1 mx-[16px] mt-[8px]">
                <div className="border-t border-dashed border-[#e4e7eb]" />
              </div>
              <div className="flex flex-col items-end">
                <p className="font-normal text-[#bdbdbd] text-[11px] leading-[16.5px]" style={{ fontVariationSettings: '"wdth" 100' }}>To</p>
                <p className="font-medium text-[#333] text-[14px] leading-[21px] mt-[2px]" style={{ fontVariationSettings: '"wdth" 100' }}>{format(toDate, 'EEE, MMM d')}</p>
              </div>
            </div>
          </div>

          {/* Info notice */}
          <div className="px-[16px] pt-[12px]">
            <div className="flex gap-[10px] items-start bg-[rgba(130,130,130,0.05)] border border-[#e4e7eb] rounded-[10px] p-[12px]">
              <div className="shrink-0 mt-[2px]">
                <svg className="size-[14px]" fill="none" viewBox="0 0 13.995 13.995">
                  <path d={svgPaths.p3a702870} stroke="#828282" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16625" />
                  <path d="M6.9975 9.33V6.9975" stroke="#828282" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16625" />
                  <path d="M6.9975 4.665H7.00333" stroke="#828282" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16625" />
                </svg>
              </div>
              <p className="font-normal text-[#828282] text-[12px] leading-[19.5px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                Update your tour plan now — day wise schedule can always be adjusted later.
              </p>
            </div>
          </div>

          {/* Stats card */}
          <div className="px-[16px] pt-[16px]">
            <div className="bg-white rounded-[14px] border border-[#e4e7eb] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] p-[16px]">
              <div className="flex gap-[12px]">
                {[
                  { value: allDays.length, label: 'Days' },
                  { value: locationCount, label: locationLabel },
                  { value: totalCalls, label: 'Calls' },
                ].map((s, i) => (
                  <div key={i} className="flex-1 bg-[#fafafa] rounded-[10px] p-[10px] flex flex-col gap-[6px]">
                    <span className="font-bold text-[#4f4f4f] text-[18px] leading-[18px]" style={{ fontVariationSettings: '"wdth" 100' }}>{s.value}</span>
                    <span className="font-normal text-[#828282] text-[12px] leading-[12px]" style={{ fontVariationSettings: '"wdth" 100' }}>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section heading */}
          <div className="px-[16px] pt-[20px] pb-[4px]">
            <p className="font-medium text-[#4f4f4f] text-[18px] leading-[27px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              Suggested Schedule based on Priority
            </p>
            <p className="font-normal text-[#828282] text-[14px] leading-[1.4] mt-[2px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              Ranked by customer criticality. Tap a day to view or edit schedule; use ⇄ to swap or remove day.
            </p>
          </div>

          {/* Day cards */}
          <div className="px-[16px] pt-[12px] pb-[32px] flex flex-col gap-[24px]">
            {plan.map((slot, dayIndex) => {
              const hasCustomers = slot.customers.length > 0;
              return (
                <div key={dayIndex} id={`plan-day-${dayIndex + 1}`}>
                  {/* Day header card — white, top rounded */}
                  <div className="bg-white rounded-[10px] border border-[#e4e7eb] shadow-[0px_2px_8px_rgba(0,0,0,0.08),0px_1px_2px_rgba(0,0,0,0.06)]">
                    {/* Day title row — sticky while scrolling */}
                    <div className="relative px-[16px] pt-[12px] pb-[12px] sticky top-0 z-20 bg-white rounded-t-[10px] border-b border-[#f0f0f0] shadow-[0px_2px_4px_rgba(0,0,0,0.04)]">
                      <p className="font-medium text-[#4f4f4f] text-[18px] leading-[17px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                        {format(slot.date, 'EEEE, MMM d')}
                      </p>
                      <div className="flex items-center gap-[6px] mt-[8px]">
                        {/* Location icon */}
                        <svg className="size-[14px] shrink-0" fill="none" viewBox="0 0 13.995 13.995">
                          <path d={svgPaths.pebb2100} stroke="#4F4F4F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16625" />
                          <path d={svgPaths.p17f4a900} stroke="#4F4F4F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16625" />
                        </svg>
                        <span className="font-normal text-[#4f4f4f] text-[14px] leading-[18px]" style={{ fontVariationSettings: '"wdth" 100' }}>{slot.city}</span>
                        <div className="w-[1px] h-[12px] bg-[#e4e7eb] shrink-0" />
                        <span className="font-normal text-[#828282] text-[14px] leading-[18px]" style={{ fontVariationSettings: '"wdth" 100' }}>{slot.customers.length} Calls</span>
                      </div>
                      {/* Swap/sort button */}
                      <button
                        onClick={() => setSheet({ type: 'daySwap', dayIndex })}
                        className="absolute right-[12px] top-[24px] bg-white border border-[#e4e7eb] rounded-[6px] size-[32px] flex items-center justify-center shadow-[0px_1px_1.5px_rgba(0,0,0,0.1)] active:scale-90 transition-all"
                      >
                        <svg className="size-[14px]" fill="none" viewBox="0 0 13.995 13.995">
                          <path d={svgPaths.p27a31e00} stroke="#828282" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16625" />
                          <path d="M2.3325 4.08187H11.6625" stroke="#828282" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16625" />
                          <path d={svgPaths.p6755300} stroke="#828282" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16625" />
                          <path d="M11.6625 9.91313H2.3325" stroke="#828282" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16625" />
                        </svg>
                      </button>
                    </div>

                    {/* Customer rows */}
                    {hasCustomers ? (
                      <div>
                        {slot.customers.map((customer, ci) => (
                          <div
                            key={customer.id}
                            onClick={() => setSheet({ type: 'customer', dayIndex, customerId: customer.id })}
                            className={`relative px-[14px] pt-[18px] pb-[20px] active:bg-[#fcfcfc] transition-colors cursor-pointer ${ci < slot.customers.length - 1 ? 'border-b border-[#efefef]' : ''}`}
                          >
                            {/* Circular-arrow action button */}
                            <button
                              onClick={(e) => { e.stopPropagation(); setSheet({ type: 'shift', dayIndex, customerId: customer.id }); }}
                              className="absolute top-[16px] right-[10px] p-[8px] flex items-center justify-center active:scale-90 transition-all touch-manipulation z-10"
                            >
                              <svg className="size-[14px]" fill="none" viewBox="0 0 13.995 13.995">
                                <path d={svgPaths.p1b56cf00} fill="#828282" />
                              </svg>
                            </button>

                            {/* Customer info row */}
                            <div className="flex gap-[14px] items-start">
                              <div className="bg-[rgba(228,231,235,0.4)] rounded-[10px] size-[80px] shrink-0 border border-[#e4e7eb] overflow-hidden">
                                <img src={customer.image} alt={customer.name} className="size-full object-cover" />
                              </div>
                              <div className="flex-1 min-w-0 min-h-[80px] flex flex-col gap-[4px] pr-[28px]">
                                <p className="font-medium text-[#4f4f4f] text-[16px] leading-[22.4px] truncate" style={{ fontVariationSettings: '"wdth" 100' }}>
                                  {customer.name}
                                </p>
                                <p className="font-normal text-[#828282] text-[12px] leading-[16.8px] line-clamp-2 flex-1" style={{ fontVariationSettings: '"wdth" 100' }}>
                                  {customer.address}
                                </p>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-[8px]">
                                    <div className="bg-white border border-[#e4e7eb] rounded-[4px] size-[20px] flex items-center justify-center shrink-0">
                                      <div className="relative size-[12px]">
                                        <StoreIcon />
                                      </div>
                                    </div>
                                    <span className="font-normal text-[#4f4f4f] text-[14px] leading-[19.6px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                                      {customer.subtype}
                                    </span>
                                  </div>
                                  <span className="font-normal text-[#828282] text-[12px] leading-[18px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                                    {customer.distance} away
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Last visit row */}
                            <div className="flex items-center justify-between mt-[14px] pt-[12px] border-t border-[#f0f0f0]">
                              <p className="font-normal text-[#828282] text-[13px] leading-[18px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                                Last visit:{'  '}
                                <span className="font-medium text-[#4f4f4f]" style={{ fontVariationSettings: '"wdth" 100' }}>
                                  {customer.lastVisit}
                                </span>
                              </p>
                              <div className="flex items-center gap-[4px]">
                                <span className="text-[12px] text-[#bdbdbd]" style={{ fontVariationSettings: '"wdth" 100' }}>
                                  {customer.visitedCount}/{customer.totalVisits} visits
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-8 flex flex-col items-center justify-center bg-[#fafafa]/30">
                        <p className="text-[13px] font-medium text-[#828282]">No schedule yet</p>
                        <p className="text-[11px] text-[#bdbdbd] mt-1">Tap below to add your first visit</p>
                      </div>
                    )}

                    {/* Add New Call */}
                    <button
                      onClick={() => setSheet({ type: 'addVisit', dayIndex })}
                      className="w-full h-[44px] border-t border-[#f5f5f5] flex items-center justify-center gap-[8px] active:bg-[#fafafa] transition-colors group rounded-b-[10px]"
                    >
                      <svg className="size-[14px]" fill="none" viewBox="0 0 13.995 13.995">
                        <path d="M2.91563 6.9975H11.0794" stroke="#0095DA" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16625" />
                        <path d="M6.9975 2.91563V11.0794" stroke="#0095DA" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16625" />
                      </svg>
                      <span className="font-normal text-[#0095da] text-[14px] leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Add New Call
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="absolute bottom-0 left-0 right-0 p-[16px] bg-white border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-[140]">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={onConfirm}
            className="w-full h-[54px] bg-[#f58220] text-white rounded-[12px] font-bold text-[16px] flex items-center justify-center gap-2 active:brightness-95 transition-all"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            {isCurrentPlan ? 'Update Plan' : 'Confirm Planning'}
          </motion.button>
        </div>
      </motion.div>

      <BottomSheet open={sheet?.type === 'customer'} onClose={closeSheet}
        title={activeCustomer?.name ?? ''}
        subtitle={activeSlot ? `Day ${sheet && 'dayIndex' in sheet ? sheet.dayIndex + 1 : ''} · ${activeSlot.city}` : undefined}
      >
        <div className="pt-2">
          <button onClick={() => sheet && 'customerId' in sheet && setSheet({ type: 'shift', dayIndex: sheet.dayIndex, customerId: sheet.customerId })}
            className="w-full flex items-center gap-4 px-5 py-4 border-b border-[#f5f5f5] active:bg-[#f9f9f9] transition-colors">
            <div className="w-9 h-9 rounded-full bg-[rgba(0,149,218,0.1)] flex items-center justify-center shrink-0">
              <MoveRight className="w-4 h-4 text-[#0095DA]" />
            </div>
            <div className="text-left">
              <p className="text-[14px] font-medium text-[#333]">Shift to another day</p>
              <p className="text-[12px] text-[#828282]">Move this customer to a different day in your plan</p>
            </div>
          </button>
          <button onClick={() => sheet && 'customerId' in sheet && removeCustomer(sheet.dayIndex, sheet.customerId)}
            className="w-full flex items-center gap-4 px-5 py-4 active:bg-[#fff5f5] transition-colors">
            <div className="w-9 h-9 rounded-full bg-[rgba(235,87,87,0.1)] flex items-center justify-center shrink-0">
              <Trash2 className="w-4 h-4 text-[#EB5757]" />
            </div>
            <div className="text-left">
              <p className="text-[14px] font-medium text-[#EB5757]">Remove from schedule</p>
              <p className="text-[12px] text-[#828282]">This customer won't be visited on this day</p>
            </div>
          </button>
        </div>
      </BottomSheet>

      <BottomSheet open={sheet?.type === 'shift'} onClose={closeSheet}
        title="Shift to which day?"
        subtitle={activeCustomer ? `Moving ${activeCustomer.name}` : undefined}
      >
        <div className="overflow-y-auto max-h-[50vh]">
          {plan.map((slot, i) => (
            <DayOption key={i} slot={slot} index={i}
              disabled={sheet?.type === 'shift' && i === sheet.dayIndex}
              onSelect={() => sheet && 'customerId' in sheet && shiftCustomer(sheet.dayIndex, sheet.customerId, i)}
            />
          ))}
        </div>
      </BottomSheet>

      <BottomSheet
        open={sheet?.type === 'daySwap'} onClose={closeSheet}
        title={activeSlot ? `Swap Day ${sheet && 'dayIndex' in sheet ? sheet.dayIndex + 1 : ''} (${activeSlot.city})` : 'Swap Day'}
        subtitle="Both cities and all their scheduled customers will be exchanged."
      >
        <div className="overflow-y-auto max-h-[45vh]">
          {plan.map((slot, i) => (
            <DayOption key={i} slot={slot} index={i}
              disabled={sheet?.type === 'daySwap' && i === sheet.dayIndex}
              onSelect={() => sheet && 'dayIndex' in sheet && swapDays(sheet.dayIndex, i)}
            />
          ))}
        </div>
        <div className="border-t border-[#f0f0f0] pt-1">
          <button onClick={() => sheet && 'dayIndex' in sheet && removeDay(sheet.dayIndex)}
            className="w-full flex items-center gap-4 px-5 py-4 active:bg-[#fff5f5] transition-colors">
            <div className="w-9 h-9 rounded-full bg-[rgba(235,87,87,0.1)] flex items-center justify-center shrink-0">
              <Trash2 className="w-4 h-4 text-[#EB5757]" />
            </div>
            <div className="text-left">
              <p className="text-[14px] font-medium text-[#EB5757]">Remove this day</p>
              <p className="text-[12px] text-[#828282]">Clears all visits scheduled for this day</p>
            </div>
          </button>
        </div>
      </BottomSheet>

      <AnimatePresence>
        {sheet?.type === 'addVisit' && (
          <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[200] bg-white flex flex-col"
          >
            <div className="flex-1 overflow-hidden relative">
              <AddSchedulePage isEmbedded onBack={closeSheet}
                onSave={(selectedIds) => {
                  const newCustomers = SEED_CUSTOMERS.filter(c => selectedIds.includes(c.id));
                  handleAddCustomers(sheet.dayIndex, newCustomers);
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
