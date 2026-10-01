import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ChevronDown, Check, Calendar as CalendarIcon, MapPin, Navigation2 } from 'lucide-react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import { toast } from 'sonner';

interface TourPlanSubmissionPageProps {
  onBack: () => void;
}

const MONTHS = [
  { label: 'July 2026',      value: '2026-07', days: 31 },
  { label: 'August 2026',    value: '2026-08', days: 31 },
  { label: 'September 2026', value: '2026-09', days: 30 },
  { label: 'October 2026',   value: '2026-10', days: 31 },
  { label: 'November 2026',  value: '2026-11', days: 30 },
  { label: 'December 2026',  value: '2026-12', days: 31 },
];

const ROUTES = ['Route 1', 'Route 2', 'Route 3', 'Route 4', 'Route 5', 'Route 6'];
const CITIES  = ['Mumbai', 'Pune', 'Nashik', 'Aurangabad', 'Nagpur', 'Solapur', 'Kolhapur', 'Satara'];

type PlanMode = 'route' | 'city';

// ── Reusable multi-select dropdown ─────────────────────────────────────────
function MultiSelect({
  options,
  selected,
  placeholder,
  onChange,
}: {
  options: string[];
  selected: string[];
  placeholder: string;
  onChange: (v: string[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const toggle = (val: string) =>
    onChange(selected.includes(val) ? selected.filter((v) => v !== val) : [...selected, val]);

  const label =
    selected.length === 0
      ? placeholder
      : selected.length === 1
      ? selected[0]
      : `${selected.length} selected`;

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`w-full h-9 pl-2.5 pr-7 text-left text-[12px] bg-white border rounded-md focus:outline-none transition-all shadow-sm appearance-none cursor-pointer truncate ${
          open ? 'border-[#0095DA] ring-1 ring-[#0095DA]' : 'border-gray-200'
        } ${selected.length > 0 ? 'text-[#4f4f4f]' : 'text-[#bdbdbd]'}`}
      >
        {label}
      </button>
      <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-[#828282]">
        <ChevronDown className="w-3.5 h-3.5" />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute z-[200] top-full mt-1 left-0 min-w-[160px] bg-white border border-gray-200 rounded-[8px] shadow-lg overflow-hidden"
          >
            {options.map((opt) => {
              const checked = selected.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggle(opt)}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 text-[12px] text-[#4f4f4f] hover:bg-[rgba(0,149,218,0.06)] transition-colors text-left"
                >
                  <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${checked ? 'bg-[#0095DA] border-[#0095DA]' : 'border-gray-300'}`}>
                    {checked && <Check className="w-2.5 h-2.5 text-white" />}
                  </div>
                  {opt}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Month filter chip ───────────────────────────────────────────────────────
function MonthChip({
  selected,
  onChange,
}: {
  selected: (typeof MONTHS)[0];
  onChange: (m: (typeof MONTHS)[0]) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-all hover:bg-[rgba(0,149,218,0.2)] active:scale-95 whitespace-nowrap touch-manipulation"
      >
        <CalendarIcon className="w-3.5 h-3.5 text-[#0095da]" />
        <span className="text-[#4f4f4f] text-[13px]">{selected.label}</span>
        <ChevronDown className="w-3.5 h-3.5 text-[#0095da]" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute z-[200] top-full mt-1 left-0 min-w-[170px] bg-white border border-gray-200 rounded-[10px] shadow-lg overflow-hidden"
          >
            {MONTHS.map((m) => {
              const active = m.value === selected.value;
              return (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => { onChange(m); setOpen(false); }}
                  className={`w-full flex items-center justify-between gap-2 px-4 py-2.5 text-[13px] transition-colors text-left ${
                    active ? 'bg-[rgba(0,149,218,0.08)] text-[#0095DA] font-medium' : 'text-[#4f4f4f] hover:bg-gray-50'
                  }`}
                >
                  {m.label}
                  {active && <Check className="w-3.5 h-3.5 text-[#0095DA]" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Mode dropdown chip (Route / City) ──────────────────────────────────────
function ModeChip({
  mode,
  onChange,
}: {
  mode: PlanMode;
  onChange: (m: PlanMode) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const Icon = mode === 'route' ? Navigation2 : MapPin;
  const label = mode === 'route' ? 'By Route' : 'By City';

  return (
    <div ref={ref} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-all hover:bg-[rgba(0,149,218,0.2)] active:scale-95 whitespace-nowrap touch-manipulation"
      >
        <Icon className="w-3.5 h-3.5 text-[#0095da]" />
        <span className="text-[#4f4f4f] text-[13px]">{label}</span>
        <ChevronDown className="w-3.5 h-3.5 text-[#0095da]" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute z-[200] top-full mt-1 left-0 min-w-[140px] bg-white border border-gray-200 rounded-[10px] shadow-lg overflow-hidden"
          >
            {(['route', 'city'] as PlanMode[]).map((m) => {
              const active = mode === m;
              const MIcon = m === 'route' ? Navigation2 : MapPin;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => { onChange(m); setOpen(false); }}
                  className={`w-full flex items-center justify-between gap-2 px-4 py-2.5 text-[13px] transition-colors text-left ${
                    active ? 'bg-[rgba(0,149,218,0.08)] text-[#0095DA] font-medium' : 'text-[#4f4f4f] hover:bg-gray-50'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <MIcon className="w-3.5 h-3.5" />
                    {m === 'route' ? 'By Route' : 'By City'}
                  </span>
                  {active && <Check className="w-3.5 h-3.5 text-[#0095DA]" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Main page ───────────────────────────────────────────────────────────────
export function TourPlanSubmissionPage({ onBack }: TourPlanSubmissionPageProps) {
  const [selectedMonth, setSelectedMonth] = useState(MONTHS[0]);
  const [mode, setMode] = useState<PlanMode>('route');

  // Per-day plan: { routes[], cities[] }
  const [plan, setPlan] = useState<Record<number, { routes: string[]; cities: string[] }>>({});

  const days = Array.from({ length: selectedMonth.days }, (_, i) => i + 1);

  const setRoutes = (day: number, routes: string[]) =>
    setPlan((prev) => ({ ...prev, [day]: { ...prev[day], routes, cities: prev[day]?.cities ?? [] } }));

  const setCities = (day: number, cities: string[]) =>
    setPlan((prev) => ({ ...prev, [day]: { ...prev[day], cities, routes: prev[day]?.routes ?? [] } }));

  const filledDays = Object.values(plan).filter(
    (d) => (d.routes?.length ?? 0) > 0 || (d.cities?.length ?? 0) > 0
  ).length;

  const colHeader = mode === 'route' ? 'Route' : 'City';

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'tween', duration: 0.3 }}
      className="fixed inset-0 bg-white z-[140] flex flex-col overflow-hidden font-['Roboto',sans-serif]"
    >
      {/* Header */}
      <div className="h-[54px] shrink-0 bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center px-4 z-50 relative">
        <div className="flex gap-[12px] items-center">
          <button
            onClick={onBack}
            className="flex items-center justify-center shrink-0 p-0 hover:opacity-70 active:opacity-50 transition-opacity touch-manipulation"
          >
            <div className="w-[32px] h-[32px] rotate-180">
              <NavigateNextFill1Wght400Grad0Opsz482 />
            </div>
          </button>
          <h1 className="font-medium text-[#333] text-[18px] leading-[1.4] shrink-0 text-nowrap">
            Submit Your Plan
          </h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-[#f9f9f9] pb-28">
        {/* Filter chips row */}
        <div className="px-4 pt-5 pb-4">
          <div className="flex items-center gap-2.5 flex-wrap">
            <MonthChip selected={selectedMonth} onChange={setSelectedMonth} />
            <ModeChip mode={mode} onChange={(m) => setMode(m)} />
          </div>
        </div>

        {/* Table */}
        <div className="px-4 pb-6">
          <div className="bg-white rounded-[12px] shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-separate border-spacing-0">
                <thead>
                  <tr className="bg-gray-50/80">
                    <th className="sticky left-0 z-20 bg-gray-50 text-left px-4 py-4 text-[11px] font-bold text-[#828282] uppercase tracking-wider min-w-[64px] border-r border-b border-gray-200 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.08)]">
                      Day
                    </th>
                    <th className="px-5 py-4 text-left text-[11px] font-bold text-[#828282] uppercase tracking-wider border-b border-gray-200 min-w-[240px]">
                      {colHeader}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {days.map((day) => {
                    const entry = plan[day];
                    const hasData =
                      mode === 'route'
                        ? (entry?.routes?.length ?? 0) > 0
                        : (entry?.cities?.length ?? 0) > 0;

                    return (
                      <tr key={day} className="group">
                        {/* Day */}
                        <td className="sticky left-0 z-10 bg-white group-hover:bg-gray-50 transition-colors px-4 py-4 border-r border-b border-gray-100 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.06)]">
                          <span className={`text-[13px] font-semibold ${hasData ? 'text-[#0095DA]' : 'text-[#4f4f4f]'}`}>
                            {String(day).padStart(2, '0')}
                          </span>
                        </td>

                        {/* Route or City multi-select */}
                        <td className="px-4 py-3 border-b border-gray-100 group-hover:bg-gray-50/30 transition-colors">
                          {mode === 'route' ? (
                            <MultiSelect
                              options={ROUTES}
                              selected={entry?.routes ?? []}
                              placeholder="Select route"
                              onChange={(v) => setRoutes(day, v)}
                            />
                          ) : (
                            <MultiSelect
                              options={CITIES}
                              selected={entry?.cities ?? []}
                              placeholder="Select city"
                              onChange={(v) => setCities(day, v)}
                            />
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-[150]">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            if (filledDays === 0) {
              toast.error('Please plan at least one day before submitting.');
              return;
            }
            toast.success('Tour plan submitted successfully!');
            onBack();
          }}
          className="w-full h-[54px] bg-[#f58220] text-white rounded-[12px] font-bold text-[16px] flex items-center justify-center gap-2 shadow-[0px_8px_24px_rgba(245,130,32,0.25)] active:bg-[#e0751a] transition-colors"
        >
          <CheckCircle2 className="w-5 h-5" />
          Submit Plan
          {filledDays > 0 && (
            <span className="ml-1 bg-white/25 text-white text-[12px] font-semibold px-2 py-0.5 rounded-full">
              {filledDays} {filledDays === 1 ? 'day' : 'days'}
            </span>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}
