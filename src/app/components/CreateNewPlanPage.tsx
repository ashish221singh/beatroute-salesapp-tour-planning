import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { format, differenceInDays, addDays, startOfMonth, endOfMonth, eachDayOfInterval, getDay, isSameDay, isBefore, isAfter, isWithinInterval, startOfDay } from 'date-fns';
import svgPaths from "../../imports/Container-3/svg-b66gb3ieya";
import { PlanScheduleResultsPage } from './PlanScheduleResultsPage';
import { PriorityCustomersPage } from './PriorityCustomersPage';
import { PlanLoader } from './PlanLoader';
import { PHARMA_SUBTYPES } from './pharmaData';
import { toast } from 'sonner';

interface CreateNewPlanPageProps {
  onBack: () => void;
}

type PlanningLevel = 'route' | 'city';
type PlanningFor = 'next_month' | 'custom';

const CUSTOMER_SUBTYPES = PHARMA_SUBTYPES;

const MOCK_ROUTES = [
  { id: 'r1', name: 'Andheri East Route', criticality: 'High' as const, customers: 14 },
  { id: 'r2', name: 'Dadar–Parel Route', criticality: 'High' as const, customers: 18 },
  { id: 'r3', name: 'Borivali–Kandivali Route', criticality: 'High' as const, customers: 11 },
  { id: 'r4', name: 'Bandra–Khar Route', criticality: 'Medium' as const, customers: 9 },
  { id: 'r5', name: 'Kurla–Ghatkopar Route', criticality: 'Medium' as const, customers: 12 },
  { id: 'r6', name: 'Thane Central Route', criticality: 'Low' as const, customers: 6 },
  { id: 'r7', name: 'Malad–Goregaon Route', criticality: 'Low' as const, customers: 5 },
];

const MOCK_CITIES = [
  { id: 'c1', name: 'Mumbai', routes: 8, criticality: 'High' as const },
  { id: 'c2', name: 'Pune', routes: 6, criticality: 'High' as const },
  { id: 'c3', name: 'Thane', routes: 5, criticality: 'High' as const },
  { id: 'c4', name: 'Nashik', routes: 4, criticality: 'Medium' as const },
  { id: 'c5', name: 'Aurangabad', routes: 3, criticality: 'Medium' as const },
  { id: 'c6', name: 'Kolhapur', routes: 2, criticality: 'Low' as const },
  { id: 'c7', name: 'Solapur', routes: 2, criticality: 'Low' as const },
];

const criticalityStyle: Record<string, { bg: string; text: string }> = {
  High: { bg: 'bg-[#f8f2f2]', text: 'text-[#eb5757]' },
  Medium: { bg: 'bg-[#f9f4ef]', text: 'text-[#f78200]' },
  Low: { bg: 'bg-[#f5f5f5]', text: 'text-[#4f4f4f]' },
};

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

interface InlineCalendarProps {
  calendarDate: Date;
  onMonthChange: (d: Date) => void;
  rangeStart: Date | null;
  rangeEnd: Date | null;
  hoverDate: Date | null;
  onHoverDate: (d: Date | null) => void;
  onDayClick: (d: Date) => void;
}

function InlineCalendar({ calendarDate, onMonthChange, rangeStart, rangeEnd, hoverDate, onHoverDate, onDayClick }: InlineCalendarProps) {
  const monthStart = startOfMonth(calendarDate);
  const monthEnd = endOfMonth(calendarDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startPad = getDay(monthStart);

  const effectiveEnd = rangeEnd ?? (rangeStart && hoverDate && !isBefore(hoverDate, rangeStart) ? hoverDate : null);

  const isStart = (d: Date) => !!rangeStart && isSameDay(d, rangeStart);
  const isEnd = (d: Date) => !!effectiveEnd && isSameDay(d, effectiveEnd);
  const isInRange = (d: Date) => !!(rangeStart && effectiveEnd && isWithinInterval(d, { start: rangeStart, end: effectiveEnd }));

  return (
    <div className="bg-white overflow-hidden">
      {/* Month navigation */}
      <div className="flex items-center justify-between px-[16px] py-[12px] border-b border-[#f0f0f0]">
        <button
          onClick={() => onMonthChange(new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1))}
          className="size-[32px] flex items-center justify-center rounded-full active:bg-gray-100 transition-colors"
        >
          <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
            <path d="M10 12L6 8l4-4" stroke="#4F4F4F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="font-medium text-[#4f4f4f] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
          {format(calendarDate, 'MMMM yyyy')}
        </span>
        <button
          onClick={() => onMonthChange(new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1))}
          className="size-[32px] flex items-center justify-center rounded-full active:bg-gray-100 transition-colors"
        >
          <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
            <path d="M6 12l4-4-4-4" stroke="#4F4F4F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 px-[8px] pt-[8px]">
        {WEEKDAYS.map(d => (
          <div key={d} className="text-center text-[11px] font-medium text-[#bdbdbd] py-[4px]">{d}</div>
        ))}
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 px-[8px] pb-[12px]">
        {Array.from({ length: startPad }).map((_, i) => <div key={`pad-${i}`} />)}
        {days.map(day => {
          const start = isStart(day);
          const end = isEnd(day);
          const inRange = isInRange(day);
          const isRangeStart = start && !isSameDay(day, effectiveEnd ?? day);
          const isRangeEnd = end && rangeStart && !isSameDay(day, rangeStart);
          const isSingle = start && (!effectiveEnd || isSameDay(day, effectiveEnd ?? day));

          return (
            <div key={day.toISOString()} className="relative flex items-center justify-center h-[36px]">
              {/* Range background strip */}
              {inRange && !start && !end && (
                <div className="absolute inset-y-[4px] inset-x-0 bg-[#e8f4fb]" />
              )}
              {isRangeStart && (
                <div className="absolute inset-y-[4px] left-1/2 right-0 bg-[#e8f4fb]" />
              )}
              {isRangeEnd && (
                <div className="absolute inset-y-[4px] left-0 right-1/2 bg-[#e8f4fb]" />
              )}

              <button
                onClick={() => onDayClick(startOfDay(day))}
                onMouseEnter={() => onHoverDate(startOfDay(day))}
                onMouseLeave={() => onHoverDate(null)}
                className={`relative z-10 size-[32px] rounded-full flex items-center justify-center text-[13px] font-medium transition-colors
                  ${(start || end) ? 'bg-[#0095DA] text-white' : inRange ? 'text-[#0095DA]' : 'text-[#4f4f4f] hover:bg-[#f0f0f0]'}
                  ${isSingle ? 'bg-[#0095DA] text-white' : ''}
                `}
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                {format(day, 'd')}
              </button>
            </div>
          );
        })}
      </div>

      {/* Status row */}
      <div className="px-[16px] pb-[12px]">
        {rangeStart && rangeEnd ? (
          <p className="text-[12px] text-[#0095DA] font-normal">
            {differenceInDays(rangeEnd, rangeStart) + 1} days selected
            {differenceInDays(rangeEnd, rangeStart) === 30 ? ' (max 31)' : ''}
          </p>
        ) : rangeStart ? (
          <p className="text-[12px] text-[#828282] font-normal">Now tap an end date (max 31 days)</p>
        ) : (
          <p className="text-[12px] text-[#828282] font-normal">Tap a start date</p>
        )}
      </div>
    </div>
  );
}

function ChevronDownIcon() {
  return (
    <svg className="size-[16px] shrink-0" fill="none" viewBox="0 0 16 16">
      <path d={svgPaths.p37caf300} stroke="#4F4F4F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33262" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <div className="flex h-[7px] items-center justify-center w-[5px] shrink-0">
      <div className="flex-none rotate-[-54.46deg]">
        <div className="h-0 relative w-[8.602px]">
          <div className="absolute inset-[-3.68px_-5.81%_-3.68px_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.10233 7.36396">
              <path d={svgPaths.p1d7ad280} fill="#0095DA" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckboxIcon({ checked }: { checked: boolean }) {
  if (checked) {
    return (
      <svg className="size-[24px] shrink-0" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="2" fill="#0095DA" />
        <path d="M7.5 12L10.5 15L16.5 9" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg className="size-[24px] shrink-0" fill="none" viewBox="0 0 24 24">
      <path d={svgPaths.p3b4f0880} fill="#4F4F4F" />
    </svg>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-medium text-[#5f5f5f] text-[13px] uppercase tracking-[0.6px] leading-[18px]" style={{ fontVariationSettings: '"wdth" 100' }}>
      {children}
    </p>
  );
}

export function CreateNewPlanPage({ onBack }: CreateNewPlanPageProps) {
  const [planningFor, setPlanningFor] = useState<PlanningFor>('next_month');
  const [showPlanningDropdown, setShowPlanningDropdown] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [rangeStart, setRangeStart] = useState<Date | null>(null);
  const [rangeEnd, setRangeEnd] = useState<Date | null>(null);
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const [excludedSubtypes, setExcludedSubtypes] = useState<string[]>([]);
  const [showExcludeSheet, setShowExcludeSheet] = useState(false);
  const [planningLevel, setPlanningLevel] = useState<PlanningLevel>('route');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [showLoader, setShowLoader] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [selectedPriorityItem, setSelectedPriorityItem] = useState<string | null>(null);

  const toggleSubtype = (s: string) => {
    setExcludedSubtypes(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  };

  const toggleItem = (id: string) => {
    setSelectedItems(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const handleLevelChange = (level: PlanningLevel) => {
    setPlanningLevel(level);
    setSelectedItems([]);
  };

  const handleDayClick = (day: Date) => {
    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(day);
      setRangeEnd(null);
    } else {
      if (isBefore(day, rangeStart)) {
        setRangeStart(day);
        setRangeEnd(null);
      } else {
        const diff = differenceInDays(day, rangeStart);
        const end = diff > 30 ? addDays(rangeStart, 30) : day;
        setRangeEnd(end);
        setHoverDate(null);
        // close calendar after a brief moment so user sees the selection
        setTimeout(() => setShowCalendar(false), 300);
      }
    }
  };

  const planningForLabel = planningFor === 'next_month' ? 'Next Month' : (
    rangeStart && rangeEnd
      ? `${format(rangeStart, 'd MMM')} – ${format(rangeEnd, 'd MMM yyyy')}`
      : rangeStart ? `${format(rangeStart, 'd MMM')} – pick end` : 'Custom Range'
  );

  const items = planningLevel === 'route' ? MOCK_ROUTES : MOCK_CITIES;

  return (
    <>
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.3 }}
        className="fixed inset-0 bg-[#f5f5f5] z-[110] flex flex-col overflow-hidden font-['Roboto',sans-serif]"
      >
        {/* Header */}
        <div className="h-[54px] shrink-0 bg-white shadow-[0px_1px_0px_#f0f0f0] flex items-center px-[16px] gap-[12px]">
          <button
            onClick={onBack}
            className="size-[32px] flex items-center justify-center rounded-full active:bg-gray-100 transition-colors"
          >
            <svg viewBox="0 0 11 18" className="w-[11px] h-[18px] rotate-180" fill="none">
              <path d={svgPaths.p3c452000} fill="#333333" />
            </svg>
          </button>
          <h1 className="font-medium text-[#333] text-[18px] leading-[25.2px]" style={{ fontVariationSettings: '"wdth" 100' }}>
            Create New Plan
          </h1>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-[16px] pt-[24px] pb-[100px] flex flex-col gap-[28px]">

            {/* ── Planning for ── */}
            <div className="flex flex-col gap-[8px]">
              <SectionLabel>Planning for</SectionLabel>
              <div className="relative">
                <button
                  onClick={() => setShowPlanningDropdown(v => !v)}
                  className="bg-white w-full h-[52px] rounded-[10px] border border-[#e4e7eb] flex items-center justify-between px-[16px] active:scale-[0.99] transition-all"
                >
                  <div className="flex items-center gap-[8px]">
                    <svg className="size-[16px] shrink-0" fill="none" viewBox="0 0 16 16">
                      <path d="M5.33047 1.33262V3.99785" stroke="#828282" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33262" />
                      <path d="M10.6609 1.33262V3.99785" stroke="#828282" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33262" />
                      <path d={svgPaths.p20030600} stroke="#828282" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33262" />
                      <path d="M1.99892 6.66308H13.9925" stroke="#828282" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33262" />
                    </svg>
                    <span className="font-medium text-[#4f4f4f] text-[14px] leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      {planningForLabel}
                    </span>
                  </div>
                  <ChevronDownIcon />
                </button>

                <AnimatePresence>
                  {showPlanningDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-[56px] left-0 right-0 bg-white rounded-[10px] border border-[#e4e7eb] z-20 shadow-[0px_4px_16px_rgba(0,0,0,0.08)] overflow-hidden"
                    >
                      {(['next_month', 'custom'] as PlanningFor[]).map(opt => (
                        <button
                          key={opt}
                          onClick={() => {
                            setPlanningFor(opt);
                            setShowPlanningDropdown(false);
                            if (opt === 'custom') setShowCalendar(true);
                          }}
                          className={`w-full text-left px-[16px] py-[14px] text-[14px] leading-[21px] font-medium transition-colors border-b border-[#f5f5f5] last:border-0 ${planningFor === opt ? 'text-[#0095DA] bg-[#eff5f8]' : 'text-[#4f4f4f] hover:bg-[#f9f9f9]'}`}
                          style={{ fontVariationSettings: '"wdth" 100' }}
                        >
                          {opt === 'next_month' ? 'Next Month' : 'Custom Range'}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>

            {/* ── Exclude Specific Customers ── */}
            <div className="flex flex-col gap-[8px]">
              <SectionLabel>Exclude Specific Customers, if needed</SectionLabel>
              <button
                onClick={() => setShowExcludeSheet(true)}
                className="bg-white w-full h-[52px] rounded-[10px] border border-[#e4e7eb] flex items-center justify-between px-[16px] active:scale-[0.99] transition-all"
              >
                <span
                  className={`font-medium text-[14px] leading-[21px] truncate pr-2 ${excludedSubtypes.length > 0 ? 'text-[#4f4f4f]' : 'text-[#bdbdbd]'}`}
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  {excludedSubtypes.length > 0
                    ? excludedSubtypes.join(', ')
                    : 'No exclusions (visit all)'}
                </span>
                <ChevronDownIcon />
              </button>
            </div>

            {/* Exclude subtypes bottom sheet */}
            <AnimatePresence>
              {showExcludeSheet && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setShowExcludeSheet(false)}
                    className="fixed inset-0 bg-black/50 z-[120]"
                  />
                  <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ type: 'spring', damping: 26, stiffness: 220 }}
                    className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[20px] z-[121] pb-[32px]"
                  >
                    {/* Drag handle */}
                    <div className="flex justify-center pt-[12px] pb-[4px]">
                      <div className="w-[40px] h-[4px] rounded-full bg-[#e4e7eb]" />
                    </div>
                    {/* Sheet header */}
                    <div className="flex items-center justify-between px-[20px] py-[14px] border-b border-[#f0f0f0]">
                      <h3 className="font-semibold text-[#333] text-[16px] leading-[24px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Exclude Customer Types
                      </h3>
                      <button
                        onClick={() => setShowExcludeSheet(false)}
                        className="size-[24px] bg-[#f5f5f5] rounded-full flex items-center justify-center active:scale-95 transition-transform"
                      >
                        <svg className="size-[11px]" viewBox="0 0 14 14" fill="none">
                          <path d="M1 1L13 13M13 1L1 13" stroke="#828282" strokeWidth="1.8" strokeLinecap="round" />
                        </svg>
                      </button>
                    </div>
                    {/* Subtype list */}
                    <div className="px-[16px] pt-[8px]">
                      {CUSTOMER_SUBTYPES.map((subtype, index) => {
                        const active = excludedSubtypes.includes(subtype);
                        return (
                          <button
                            key={subtype}
                            onClick={() => toggleSubtype(subtype)}
                            className={`w-full flex items-center justify-between px-[4px] py-[14px] transition-colors active:bg-[#f9f9f9] rounded-[8px] ${index < CUSTOMER_SUBTYPES.length - 1 ? 'border-b border-[#f5f5f5]' : ''}`}
                          >
                            <span className="font-medium text-[#4f4f4f] text-[14px] leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                              {subtype}
                            </span>
                            <svg className="size-[22px]" viewBox="0 0 24 24" fill="none">
                              {active ? (
                                <>
                                  <rect x="3" y="3" width="18" height="18" rx="3" fill="#eb5757" />
                                  <path d="M7.5 12L10.5 15L16.5 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </>
                              ) : (
                                <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" stroke="#E4E7EB" strokeWidth="1.5" fill="white" />
                              )}
                            </svg>
                          </button>
                        );
                      })}
                    </div>
                    {/* Done button */}
                    <div className="px-[16px] pt-[16px]">
                      <button
                        onClick={() => setShowExcludeSheet(false)}
                        className="w-full h-[52px] bg-[#0095DA] text-white rounded-[12px] font-bold text-[16px] flex items-center justify-center active:brightness-95 transition-all"
                        style={{ fontVariationSettings: '"wdth" 100' }}
                      >
                        Exclude
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            {/* ── Planning Level ── */}
            <div className="flex flex-col gap-[8px]">
              <SectionLabel>Planning Level</SectionLabel>
              <div className="bg-white h-[50px] w-full rounded-[10px] border border-[#e4e7eb] shadow-[0px_1px_1.5px_rgba(0,0,0,0.08)] flex p-[4px]">
                {(['route', 'city'] as PlanningLevel[]).map(level => (
                  <button
                    key={level}
                    onClick={() => handleLevelChange(level)}
                    className={`flex-1 rounded-[8px] flex items-center justify-center transition-colors ${planningLevel === level ? 'bg-[#eff5f8]' : ''}`}
                  >
                    <span
                      className={`font-medium text-[14px] leading-[21px] text-center ${planningLevel === level ? 'text-[#0095DA]' : 'text-[#828282]'}`}
                      style={{ fontVariationSettings: '"wdth" 100' }}
                    >
                      {level === 'route' ? 'Route Level' : 'City Level'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* ── Route / City List ── */}
            <div className="flex flex-col gap-[8px]">
              <div>
                <SectionLabel>
                  {planningLevel === 'route' ? 'Select Routes' : 'Select Cities'}
                </SectionLabel>
                <p className="text-[12px] text-[#828282] font-normal leading-[1.4]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  Ranked by customer criticality.
                </p>
              </div>

              <div className="bg-white rounded-[10px] border border-[#e4e7eb] shadow-[0px_1px_1.5px_rgba(0,0,0,0.08)] overflow-hidden">
                {items.map((item, index) => {
                  const { bg, text } = criticalityStyle[item.criticality];
                  const checked = selectedItems.includes(item.id);
                  const subtitle = `${planningLevel === 'route' ? (item as typeof MOCK_ROUTES[0]).customers : (item as typeof MOCK_CITIES[0]).routes} Priority Customers`;
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleItem(item.id)}
                      className="w-full text-left relative active:bg-[#f9f9f9] transition-colors"
                    >
                      {index < items.length - 1 && (
                        <div className="absolute bottom-0 left-[14px] right-[14px] h-[1px] bg-[#f0f0f0]" />
                      )}
                      <div className="flex items-center justify-between px-[14px] py-[14px]">
                        <div className="flex flex-col gap-[6px] min-w-0 flex-1">
                          <span className="font-medium text-[#4f4f4f] text-[14px] leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                            {item.name}
                          </span>
                          <div className="flex items-center gap-[8px]">
                            <div className={`${bg} h-[22px] rounded-[10px] px-[10px] flex items-center shrink-0`}>
                              <span className={`font-medium ${text} text-[12px] leading-[18px]`} style={{ fontVariationSettings: '"wdth" 100' }}>
                                {item.criticality}
                              </span>
                            </div>
                            <button
                              onClick={(e) => { e.stopPropagation(); setSelectedPriorityItem(item.name); }}
                              className="flex items-center gap-[5px] active:opacity-70 transition-opacity"
                            >
                              <span className="font-normal text-[#4f4f4f] text-[12px] leading-[18px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                                {subtitle}
                              </span>
                              <ArrowIcon />
                            </button>
                          </div>
                        </div>
                        <div className="ml-[8px]">
                          <CheckboxIcon checked={checked} />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-white border-t border-[#f0f0f0] shadow-[0px_-4px_10px_rgba(0,0,0,0.05)] px-[16px] py-[12px]">
          {selectedItems.length === 0 && (
            <p className="text-center text-[12px] text-[#eb5757] mb-[8px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              Select at least one {planningLevel === 'route' ? 'route' : 'city'} to continue
            </p>
          )}
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              if (selectedItems.length === 0) {
                toast.error(`Please select at least one ${planningLevel === 'route' ? 'route' : 'city'}`);
                return;
              }
              setShowLoader(true);
            }}
            className={`w-full h-[54px] rounded-[12px] font-bold text-[16px] leading-[24px] flex items-center justify-center transition-all ${selectedItems.length > 0 ? 'bg-[#f78200] text-white active:brightness-95' : 'bg-[#f0f0f0] text-[#bdbdbd]'}`}
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Make a plan for me
          </motion.button>
        </div>
      </motion.div>

      {/* Plan generation loader */}
      <AnimatePresence>
        {showLoader && (
          <PlanLoader onComplete={() => { setShowLoader(false); setShowResults(true); }} />
        )}
      </AnimatePresence>

      {/* Calendar overlay */}
      <AnimatePresence>
        {showCalendar && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCalendar(false)}
              className="fixed inset-0 bg-black/40 z-[140]"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 240 }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[20px] z-[141] pb-[32px] overflow-hidden"
            >
              {/* Drag handle */}
              <div className="flex justify-center pt-[12px] pb-[4px]">
                <div className="w-[40px] h-[4px] rounded-full bg-[#e4e7eb]" />
              </div>
              {/* Title */}
              <div className="flex items-center justify-between px-[20px] py-[12px] border-b border-[#f0f0f0]">
                <h3 className="font-semibold text-[#333] text-[16px] leading-[24px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  Select Date Range
                </h3>
                <button
                  onClick={() => setShowCalendar(false)}
                  className="size-[24px] bg-[#f5f5f5] rounded-full flex items-center justify-center active:scale-95 transition-transform"
                >
                  <svg className="size-[11px]" viewBox="0 0 14 14" fill="none">
                    <path d="M1 1L13 13M13 1L1 13" stroke="#828282" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
              <InlineCalendar
                calendarDate={calendarDate}
                onMonthChange={setCalendarDate}
                rangeStart={rangeStart}
                rangeEnd={rangeEnd}
                hoverDate={hoverDate}
                onHoverDate={setHoverDate}
                onDayClick={handleDayClick}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedPriorityItem && (
          <PriorityCustomersPage
            itemName={selectedPriorityItem}
            onBack={() => setSelectedPriorityItem(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showResults && (
          <PlanScheduleResultsPage
            fromDate={planningFor === 'next_month' ? new Date(2026, 7, 1) : (rangeStart ?? new Date())}
            toDate={planningFor === 'next_month' ? new Date(2026, 7, 31) : (rangeEnd ?? new Date())}
            cities={planningLevel === 'city' ? items.filter(i => selectedItems.includes(i.id)).map(i => i.name) : ['Pune', 'Mumbai']}
            routes={planningLevel === 'route' ? selectedItems : []}
            onBack={() => setShowResults(false)}
            onConfirm={() => {
              toast.success('Tour plan created successfully!');
              setShowResults(false);
              onBack();
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
