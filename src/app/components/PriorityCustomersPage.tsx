import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import imgCustomer from "../../imports/SchedulePage-6/31dfd005db04362a12233b32663621132f827fbb.png";
import svgPaths from "../../imports/SchedulePage-6/svg-qccyh3g22g";
import closesvgPaths from "../../imports/Container-4/svg-y0eid65ak7";
import { PHARMA_CUSTOMERS, getInsightsForSubtype } from './pharmaData';

interface Customer {
  id: string;
  name: string;
  address: string;
  subtype: string;
  distance: string;
  image: string;
  insights: string[];
}

// Pick a representative mix: first 4 Distributors + 3 Retailers + 3 Contractors
const MOCK_CUSTOMERS = [
  ...PHARMA_CUSTOMERS.filter(c => c.subtype === 'Distributor').slice(0, 4),
  ...PHARMA_CUSTOMERS.filter(c => c.subtype === 'Retailer').slice(0, 3),
  ...PHARMA_CUSTOMERS.filter(c => c.subtype === 'Contractor').slice(0, 3),
].map(c => ({
  id: c.id,
  name: c.name,
  address: c.address,
  subtype: c.specialty ?? c.subtype,
  distance: c.distance,
  image: c.image,
  insights: getInsightsForSubtype(c.subtype),
}));

// Rotating insight ticker — matches Figma ButtonViewAllInsights exactly
function InsightTicker({ insights, onTap }: { insights: string[]; onTap: () => void }) {
  const [idx, setIdx] = useState(() => Math.floor(Math.random() * Math.max(insights.length, 1)));
  const [visible, setVisible] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (insights.length <= 1) return;
    timerRef.current = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx(prev => {
          let next = Math.floor(Math.random() * insights.length);
          if (next === prev) next = (next + 1) % insights.length;
          return next;
        });
        setVisible(true);
      }, 300);
    }, 4000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [insights.length]);

  return (
    <button
      onClick={onTap}
      className="absolute flex items-center justify-between overflow-hidden px-[16px] active:brightness-95 transition-all"
      style={{
        left: '-0.65px',
        top: '104.35px',
        height: '37.994px',
        width: 'calc(100% + 1.3px)',
        borderBottomLeftRadius: '11px',
        borderBottomRightRadius: '11px',
        backgroundImage: 'linear-gradient(rgb(248,248,248) 0%, rgb(247,245,240) 9.09%, rgb(246,243,231) 18.18%, rgb(245,240,223) 27.27%, rgb(244,237,215) 36.36%, rgb(243,234,206) 45.45%, rgb(242,231,198) 54.55%, rgb(241,229,189) 63.64%, rgb(240,226,181) 72.73%, rgb(239,223,172) 81.82%, rgb(238,220,163) 90.91%, rgb(237,217,154) 100%)',
      }}
    >
      <div className="flex-1 min-w-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={idx}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -5 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.22 }}
            className="font-normal text-[#333] text-[14px] leading-[19.6px] truncate text-left"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            {insights[idx] ?? ''}
          </motion.p>
        </AnimatePresence>
      </div>
      <svg className="shrink-0 ml-[8px]" style={{ width: '19.996px', height: '19.996px' }} fill="none" viewBox="0 0 19.9964 19.9964">
        <path d={svgPaths.p1c349800} stroke="#333333" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66637" />
      </svg>
    </button>
  );
}

interface PriorityCustomersPageProps {
  itemName: string;
  onBack: () => void;
}

export function PriorityCustomersPage({ itemName, onBack }: PriorityCustomersPageProps) {
  const [insightCustomer, setInsightCustomer] = useState<Customer | null>(null);

  return (
    <>
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.3 }}
        className="fixed inset-0 bg-[#f9f9f9] z-[120] flex flex-col overflow-hidden font-['Roboto',sans-serif]"
      >
        {/* Header */}
        <div className="h-[54px] shrink-0 bg-white shadow-[0px_2px_10px_rgba(242,242,242,0.4)] flex items-center px-[16px] gap-[12px]">
          <button
            onClick={onBack}
            className="size-[32px] flex items-center justify-center rounded-full active:bg-gray-100 transition-colors shrink-0"
          >
            <svg viewBox="0 0 11 18" className="w-[11px] h-[18px] rotate-180" fill="none">
              <path d={svgPaths.p3c452000} fill="#333333" />
            </svg>
          </button>
          <h1
            className="font-semibold text-[#4f4f4f] text-[18px] leading-[24px] truncate"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Priority Customers in {itemName}
          </h1>
        </div>

        {/* Customer list */}
        <div className="flex-1 overflow-y-auto px-[16px] pt-[16px] pb-[24px] flex flex-col gap-[12px]">
          {MOCK_CUSTOMERS.map(customer => (
            <div
              key={customer.id}
              className="relative bg-white rounded-[10px] shrink-0 w-full"
              style={{ height: '143px', border: '0.649px solid #e4e7eb' }}
            >
              {/* Content area: image + info, absolute at left-12 top-12 */}
              <div className="absolute flex gap-[12px] items-start" style={{ left: '12px', top: '12px' }}>
                {/* Photo */}
                <div className="relative rounded-[10px] shrink-0 bg-[rgba(228,231,235,0.4)]" style={{ width: '79.998px', height: '79.998px' }}>
                  <div className="overflow-hidden rounded-[10px] size-full" style={{ padding: '0.649px' }}>
                    <img src={customer.image} alt={customer.name} className="w-full object-cover" style={{ height: '78.701px' }} />
                  </div>
                  <div className="absolute inset-0 rounded-[10px] pointer-events-none" style={{ border: '0.649px solid #e4e7eb' }} aria-hidden />
                </div>

                {/* Info column — fixed h-[80px] flex-col, matches Figma Container5 */}
                <div className="flex flex-col items-start" style={{ width: '211.77px', height: '79.998px' }}>
                  {/* Name */}
                  <div className="overflow-hidden shrink-0" style={{ height: '22.396px', width: '211.77px' }}>
                    <p className="font-medium text-[#4f4f4f] text-[16px] leading-[22.4px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                      {customer.name}
                    </p>
                  </div>
                  {/* Address — flex-grow fills remaining space */}
                  <div className="overflow-hidden min-h-px" style={{ flex: '37.607 0 0', width: '211.77px' }}>
                    <p className="font-normal text-[#828282] text-[12px] leading-[16.8px]" style={{ fontVariationSettings: '"wdth" 100', width: '212px' }}>
                      {customer.address}
                    </p>
                  </div>
                  {/* Subtype + distance row */}
                  <div className="flex items-center justify-between shrink-0 w-full">
                    <div className="flex items-center gap-[8px] shrink-0">
                      {/* Store icon badge */}
                      <div className="relative bg-white rounded-[4px] shrink-0" style={{ width: '19.994px', height: '19.994px' }}>
                        <div aria-hidden className="absolute inset-0 rounded-[4px] pointer-events-none" style={{ border: '0.649px solid #e4e7eb' }} />
                        <div className="flex items-center justify-center size-full" style={{ padding: '0.649px' }}>
                          <svg fill="none" viewBox="0 0 11.9986 11.9986" style={{ width: '11.999px', height: '11.999px' }}>
                            <path d={svgPaths.pef71280} stroke="#4F4F4F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999883" />
                            <path d={svgPaths.pf575870} stroke="#4F4F4F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999883" />
                            <path d={svgPaths.p1930e100} stroke="#4F4F4F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999883" />
                            <path d="M0.999883 3.49959H10.9987" stroke="#4F4F4F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999883" />
                            <path d={svgPaths.pe44f100} stroke="#4F4F4F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999883" />
                          </svg>
                        </div>
                      </div>
                      <p className="font-normal text-[#4f4f4f] text-[14px] leading-[19.6px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                        {customer.subtype}
                      </p>
                    </div>
                    <p className="font-normal text-[#828282] text-[12px] leading-[16.8px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                      {customer.distance}
                    </p>
                  </div>
                </div>
              </div>

              {/* Insight strip — absolutely positioned at bottom of card */}
              <InsightTicker
                insights={customer.insights}
                onTap={() => setInsightCustomer(customer)}
              />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Customer Insights bottom sheet */}
      <AnimatePresence>
        {insightCustomer && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setInsightCustomer(null)}
              className="fixed inset-0 bg-black/50 z-[130]"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[20px] z-[131] overflow-hidden"
            >
              {/* Drag handle */}
              <div className="flex justify-center pt-[12px] pb-[4px]">
                <div className="w-[40px] h-[4px] rounded-full bg-[#bdbdbd]" />
              </div>

              {/* Sheet header */}
              <div className="flex items-center justify-between px-[16px] pb-[16px] border-b border-[#eee]">
                <h3
                  className="font-semibold text-[#4f4f4f] text-[18px] leading-[20.8px] tracking-[-0.3125px]"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Customer Insights
                </h3>
                <button
                  onClick={() => setInsightCustomer(null)}
                  className="p-[8px] rounded-[10px] active:bg-gray-100 transition-colors"
                >
                  <svg className="size-[20px]" fill="none" viewBox="0 0 20 20">
                    <path d={closesvgPaths.p16d83f00} stroke="#828282" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66637" />
                    <path d={closesvgPaths.pd14d660} stroke="#828282" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66637" />
                  </svg>
                </button>
              </div>

              {/* Customer name band */}
              <div className="bg-[#f8f9fa] px-[24px] py-[12px] border-b border-[#eee]">
                <p
                  className="font-normal text-[#828282] text-[14px] leading-[21px]"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  {'Customer: '}
                  <span className="font-medium text-[#4f4f4f]" style={{ fontVariationSettings: '"wdth" 100' }}>
                    {insightCustomer.name}
                  </span>
                </p>
              </div>

              {/* Insights list — no number badge, just clean rows */}
              <div className="px-[24px] py-[16px] max-h-[60vh] overflow-y-auto">
                {insightCustomer.insights.map((insight, i) => (
                  <div
                    key={i}
                    className={`py-[14px] ${i < insightCustomer.insights.length - 1 ? 'border-b border-[#eee]' : ''}`}
                  >
                    <p
                      className="font-normal text-[#4f4f4f] text-[14px] leading-[21px]"
                      style={{ fontVariationSettings: '"wdth" 100' }}
                    >
                      {insight}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
