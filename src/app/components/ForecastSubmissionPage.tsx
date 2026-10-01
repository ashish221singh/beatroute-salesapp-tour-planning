import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, CheckCircle2, Users, ChevronDown, Check } from 'lucide-react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import { toast } from 'sonner';
import { CustomerSelectionSheet } from './CustomerSelectionSheet';

interface ForecastSubmissionPageProps {
  onBack: () => void;
}

export function ForecastSubmissionPage({ onBack }: ForecastSubmissionPageProps) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(true);

  // Filter States
  const [selectedCustomer, setSelectedCustomer] = React.useState('All Customers');
  const [isCustomerSheetOpen, setIsCustomerSheetOpen] = React.useState(false);

  // Skeleton Loader Effect
  React.useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, [selectedCustomer]);
  
  // Mock products for the submission table
  const productsData = [
    { id: 'p1', name: 'Premium Whiskey 750ml', w1: 240, w2: 210, w3: 0, w4: 0, w5: 0, june: 0, july: 0, august: 0 },
    { id: 'p2', name: 'Craft Gin 500ml', w1: 180, w2: 195, w3: 0, w4: 0, w5: 0, june: 0, july: 0, august: 0 },
    { id: 'p3', name: 'Imported Vodka 1L', w1: 120, w2: 110, w3: 0, w4: 0, w5: 0, june: 0, july: 0, august: 0 },
    { id: 'p4', name: 'Dark Rum 750ml', w1: 200, w2: 220, w3: 0, w4: 0, w5: 0, june: 0, july: 0, august: 0 },
    { id: 'p5', name: 'Sparkling Wine 750ml', w1: 80, w2: 75, w3: 0, w4: 0, w5: 0, june: 0, july: 0, august: 0 },
  ];

  const filteredProducts = productsData.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'tween', duration: 0.3 }}
      className="fixed inset-0 bg-white z-[140] flex flex-col overflow-hidden"
    >
      {/* Header - Identical to ProductForecastingPage */}
      <div className="h-[54px] shrink-0 bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center px-4 z-50 relative">
        <div className="flex gap-[12px] items-center">
          <button 
            onClick={onBack} 
            className="flex items-center justify-center shrink-0 p-0 hover:opacity-70 active:opacity-50 transition-opacity touch-manipulation"
          >
            <div className="w-[32px] h-[32px] rotate-180">
              <NavigateNextFill1Wght400Grad0Opsz482 onClick={onBack} />
            </div>
          </button>
          <h1 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px] leading-[1.4] shrink-0 text-nowrap">
            Submit Sales Forecast
          </h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-[#f9f9f9] pb-24">
        {isLoading ? (
          <div className="p-4 space-y-6">
            {/* Search Bar Skeleton */}
            <div className="h-[50px] bg-white rounded-[10px] animate-pulse border border-gray-100" />

            {/* Customer Filter Chip Skeleton */}
            <div className="h-8 w-32 bg-gray-200 rounded-[10px] animate-pulse" />

            {/* Table Skeleton */}
            <div className="bg-white rounded-[12px] border border-gray-100 overflow-hidden shadow-sm">
              <div className="h-12 bg-gray-50/50 border-b border-gray-100" />
              <div className="p-4 space-y-5">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                    <div className="h-4 w-[35%] bg-gray-100 rounded animate-pulse" />
                    <div className="flex gap-4">
                      <div className="h-8 w-14 bg-gray-50 rounded animate-pulse" />
                      <div className="h-8 w-14 bg-gray-50 rounded animate-pulse" />
                      <div className="h-8 w-14 bg-gray-50 rounded animate-pulse" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Search Bar - Identical to ProductForecastingPage */}
        <div className="px-4 pt-4 pb-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full h-[50px] pl-9 pr-3 bg-white border border-[#e0e0e0] rounded-[10px] text-[14px] text-[#333] placeholder:text-[#999] focus:outline-none focus:border-[#0095DA] transition-colors font-['Roboto',sans-serif]"
            />
          </div>
        </div>

        {/* Customer Filter Chip */}
        <div className="px-4 pt-4 pb-2">
          <div className="relative inline-block">
            <button
              onClick={() => setIsCustomerSheetOpen(true)}
              className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-all hover:bg-[rgba(0,149,218,0.2)] active:scale-95 whitespace-nowrap touch-manipulation"
            >
              <Users className="w-3.5 h-3.5 text-black" />
              <span className="text-[#4f4f4f] text-[12px] font-medium whitespace-nowrap font-normal font-bold">
                {selectedCustomer}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-[#0095da]" />
            </button>
          </div>
        </div>

        <CustomerSelectionSheet 
          isOpen={isCustomerSheetOpen}
          onOpenChange={setIsCustomerSheetOpen}
          selectedCustomer={selectedCustomer}
          onSelect={(customer) => {
            setSelectedCustomer(customer);
            toast.success(`Customer: ${customer}`);
          }}
        />

        <div className="p-4">
          <div className="bg-white rounded-[12px] shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto scrollbar-hide">
              <table className="w-full text-left border-separate border-spacing-0">
                <thead>
                  <tr className="bg-gray-50/80">
                    <th rowSpan={2} className="sticky left-0 z-20 bg-gray-50 text-left px-4 py-3 text-[12px] font-bold text-[#828282] uppercase tracking-wider min-w-[145px] border-r border-b border-gray-200 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                      Product Name
                    </th>
                    <th rowSpan={2} className="px-3 py-3 text-center text-[12px] font-bold text-[#828282] uppercase tracking-wider border-r border-b border-gray-200 bg-gray-50/50 min-w-[100px]">
                      Unit
                    </th>
                    <th colSpan={12} className="px-2 py-3 text-center text-[12px] font-bold text-[#4f4f4f] uppercase border-r border-b border-gray-200 bg-gray-50/50">
                      This Month
                    </th>
                    <th colSpan={2} className="px-4 py-3 text-center text-[12px] font-bold text-[#4f4f4f] uppercase tracking-wider border-r border-b border-gray-200 bg-gray-50/50 min-w-[150px]">
                      June
                    </th>
                    <th colSpan={2} className="px-4 py-3 text-center text-[12px] font-bold text-[#828282] uppercase tracking-wider border-r border-b border-gray-200 bg-gray-50/50 min-w-[150px]">
                      July
                    </th>
                    <th colSpan={2} className="px-4 py-3 text-center text-[12px] font-bold text-[#828282] uppercase tracking-wider border-b border-gray-200 bg-gray-50/50 min-w-[150px]">
                      August
                    </th>
                  </tr>
                  <tr className="bg-gray-50/40">
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[70px] text-[12px]">W1-Team</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[65px] text-[12px]">Self</th>
                    <th className="px-2 py-2 font-bold text-[#0095da] text-center border-r border-b border-gray-200 bg-[rgba(0,149,218,0.05)] min-w-[65px] text-[12px]">Actual</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[70px] text-[12px]">W2-Team</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[65px] text-[12px]">Self</th>
                    <th className="px-2 py-2 font-bold text-[#0095da] text-center border-r border-b border-gray-200 bg-[rgba(0,149,218,0.05)] min-w-[65px] text-[12px]">Actual</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[75px] text-[12px]">W3-Team</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[75px] text-[12px]">Self</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[75px] text-[12px]">W4-Team</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[75px] text-[12px]">Self</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-100 min-w-[75px] text-[12px]">W5-Team</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-100 min-w-[75px] text-[12px]">Self</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[75px] text-[12px]">June-Team</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[75px] text-[12px]">Self</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[75px] text-[12px]">July-Team</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[75px] text-[12px]">Self</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-r border-b border-gray-200 min-w-[75px] text-[12px]">Aug-Team</th>
                    <th className="px-2 py-2 font-bold text-[#828282] text-center border-b border-gray-200 min-w-[75px] text-[12px]">Self</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.length > 0 ? filteredProducts.map((product) => (
                    <tr key={product.id} className="group">
                      <td className="sticky left-0 z-10 bg-white group-hover:bg-gray-50 transition-colors px-4 py-5 border-r border-b border-gray-200 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                        <span className="text-[13px] font-medium text-[#4f4f4f] leading-tight line-clamp-2">{product.name}</span>
                      </td>
                      <td className="px-2 py-5 border-r border-b border-gray-100 group-hover:bg-gray-50/30 transition-colors">
                        <div className="px-1 relative group/unit">
                          <select 
                            className="w-full h-9 pl-2 pr-6 text-left text-[12px] text-[#4f4f4f] bg-white border border-gray-200 rounded-md focus:outline-none focus:border-[#0095DA] focus:ring-1 focus:ring-[#0095DA] transition-all shadow-sm appearance-none cursor-pointer"
                            defaultValue="Cases"
                          >
                            <option value="Cases">Cases</option>
                            <option value="Bottles">Bottles</option>
                            <option value="Liters">Liters</option>
                            <option value="Packs">Packs</option>
                          </select>
                          <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#828282] group-focus-within/unit:text-[#0095DA] transition-colors">
                            <ChevronDown className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </td>
                      {/* W1 & W2: Team (Visibility), Actual (Blue), Self (Standard) */}
                      {[product.w1, product.w2].map((val, idx) => (
                        <React.Fragment key={idx}>
                          <td className="px-2 py-5 text-center text-[13px] text-[#828282] bg-gray-100/50 border-r border-b border-gray-100">
                            {Math.floor(val * 1.5)}
                          </td>
                          <td className="px-2 py-5 text-center text-[13px] text-gray-600 border-r border-b border-gray-100">
                            {val}
                          </td>
                          <td className="px-2 py-5 text-center text-[13px] text-[#0095da] font-medium bg-[rgba(0,149,218,0.02)] border-r border-b border-gray-100">
                            {Math.floor(val * 0.95)}
                          </td>
                        </React.Fragment>
                      ))}
                      
                      {/* W3-W5: Team Visibility + Self Editable */}
                      {[1, 2, 3].map((w) => (
                        <React.Fragment key={w}>
                          <td className="px-2 py-5 text-center text-[13px] text-[#828282] bg-gray-100/30 border-r border-b border-gray-100">
                            {Math.floor(product.w1 * (1 + Math.random()))}
                          </td>
                          <td className="px-1.5 py-5 border-r border-b border-gray-100 group-hover:bg-gray-50/30 transition-colors">
                            <div className="px-1">
                              <input 
                                type="number" 
                                placeholder="0" 
                                className="w-full h-9 text-center text-[13px] text-[#4f4f4f] bg-white border border-gray-200 rounded-md focus:outline-none focus:border-[#0095DA] focus:ring-1 focus:ring-[#0095DA] transition-all shadow-sm" 
                              />
                            </div>
                          </td>
                        </React.Fragment>
                      ))}

                      {/* Future Months: Team Visibility + Self Editable */}
                      {[1, 2, 3].map((m) => (
                        <React.Fragment key={m}>
                          <td className="px-2 py-5 text-center text-[13px] text-[#828282] bg-gray-100/30 border-r border-b border-gray-100">
                            {Math.floor(product.w1 * 4 * (1.1 + Math.random() * 0.2))}
                          </td>
                          <td className="px-1.5 py-5 border-r border-b border-gray-100 group-hover:bg-gray-50/30 transition-colors min-w-[100px]">
                            <div className="px-1">
                              <input 
                                type="number" 
                                placeholder="0" 
                                className="w-full h-9 text-center text-[13px] text-[#4f4f4f] bg-white border border-gray-200 rounded-md focus:outline-none focus:border-[#0095DA] focus:ring-1 focus:ring-[#0095DA] transition-all shadow-sm" 
                              />
                            </div>
                          </td>
                        </React.Fragment>
                      ))}
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={9} className="px-4 py-12 text-center text-[#999] text-[14px]">
                        <div className="flex flex-col items-center gap-2">
                          <Search className="w-8 h-8 opacity-20" />
                          <span>No products found matching "{searchQuery}"</span>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </>
    )}
  </div>

      {/* Fixed Bottom CTA */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-[150]">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            toast.success('Sales forecast submitted successfully!');
            onBack();
          }}
          className="w-full h-[54px] bg-[#f58220] text-white rounded-[12px] font-bold text-[16px] flex items-center justify-center gap-2 shadow-[0px_8px_24px_rgba(245,130,32,0.25)] active:bg-[#e0751a] transition-colors"
        >
          <CheckCircle2 className="w-5 h-5" />
          Submit Sales Forecast
        </motion.button>
      </div>
    </motion.div>
  );
}
