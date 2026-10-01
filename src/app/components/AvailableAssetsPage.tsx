import React, { useState } from 'react';
import { ChevronLeft, Package, Search, Calendar, User } from 'lucide-react';
import { motion } from 'motion/react';

interface Asset {
  id: string;
  name: string;
  serialNo: string;
  image: string;
  lastScannedOn: string;
  lastScannedBy: string;
}

const MOCK_ASSETS: Asset[] = [
  {
    id: 'a1',
    name: 'Visicooler - Pepsi (300L)',
    serialNo: 'VC-P-99283-BNG',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=200&h=200&auto=format&fit=crop',
    lastScannedOn: '10 Jul 2026, 02:30 PM',
    lastScannedBy: 'Amit Sharma'
  },
  {
    id: 'a2',
    name: 'Branded Display Rack - Large',
    serialNo: 'DR-L-55412-KOR',
    image: 'https://images.unsplash.com/photo-1534452286302-51561ad3d274?q=80&w=200&h=200&auto=format&fit=crop',
    lastScannedOn: '05 Jul 2026, 11:15 AM',
    lastScannedBy: 'Rajesh Kumar'
  },
  {
    id: 'a3',
    name: 'Digital POS Terminal V3',
    serialNo: 'POS-T3-11209',
    image: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=80&w=200&h=200&auto=format&fit=crop',
    lastScannedOn: '08 Jul 2026, 04:45 PM',
    lastScannedBy: 'Vibhor Singh'
  },
  {
    id: 'a4',
    name: 'Neon Branding Sign - Outdoor',
    serialNo: 'NS-OUT-77621',
    image: 'https://images.unsplash.com/photo-1563245332-692359582115?q=80&w=200&h=200&auto=format&fit=crop',
    lastScannedOn: '01 Jul 2026, 10:00 AM',
    lastScannedBy: 'Suresh Raina'
  },
  {
    id: 'a5',
    name: 'Countertop Chiller Box',
    serialNo: 'CCB-99102-SHT',
    image: 'https://images.unsplash.com/photo-1571175432244-984ca53bc440?q=80&w=200&h=200&auto=format&fit=crop',
    lastScannedOn: '12 Jul 2026, 09:20 AM',
    lastScannedBy: 'Amit Sharma'
  }
];

interface AvailableAssetsPageProps {
  onBack: () => void;
  customerName: string;
}

export const AvailableAssetsPage: React.FC<AvailableAssetsPageProps> = ({ onBack, customerName }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAssets = MOCK_ASSETS.filter(asset => 
    asset.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    asset.serialNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed inset-0 bg-[#f9f9f9] z-[70] flex flex-col overflow-hidden"
    >
      {/* Header */}
      <header className="h-[54px] bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center px-4 shrink-0">
        <motion.button
          onClick={onBack}
          whileTap={{ scale: 0.95 }}
          className="w-8 h-8 flex items-center justify-center -ml-2"
        >
          <ChevronLeft className="w-8 h-8 text-[#333]" />
        </motion.button>
        <h1 className="font-medium text-[#333] ml-2 font-['Roboto',sans-serif] text-[18px]">
          Available Assets
        </h1>
      </header>

      {/* Search Bar */}
      <div className="px-4 pt-3 pb-3">
        <div className="bg-white border border-[#e4e7eb] rounded-[10px] h-[50px] flex items-center px-4">
          <Search className="w-4 h-4 text-[#bdbdbd] mr-2" />
          <input 
            type="text" 
            placeholder="Search by name or serial no..." 
            className="w-full bg-transparent outline-none text-[14px] text-[#4f4f4f] placeholder:text-[#bdbdbd]"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {filteredAssets.length > 0 ? (
          filteredAssets.map((asset) => (
                                    <div 
              key={asset.id} 
              className="bg-white border border-[#e4e7eb] rounded-xl p-3 shadow-sm hover:border-[#0095DA] transition-colors"
            >
              <div className="flex gap-3">
                {/* Asset Image */}
                <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-[#f0f0f0] bg-gray-50">
                  <img 
                    src={asset.image} 
                    alt={asset.name} 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Asset Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-[#333] text-[16px] font-semibold truncate mb-0.5">
                    {asset.name}
                  </h3>
                  <p className="text-[#828282] text-[12px] font-medium mb-2">
                    Serial: <span className="text-[#4f4f4f] font-semibold uppercase">{asset.serialNo}</span>
                  </p>
                </div>
              </div>
              
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                <div className="flex items-center gap-1.5 text-[12px] text-[#828282]">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Last Scanned: <span className="text-[#4f4f4f] font-medium">{asset.lastScannedOn}</span></span>
                </div>
                <div className="flex items-center gap-1.5 text-[12px] text-[#828282]">
                  <User className="w-3.5 h-3.5" />
                  <span>Scanned By: <span className="text-[#4f4f4f] font-medium">{asset.lastScannedBy}</span></span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center pt-12 text-center opacity-60">
            <Package className="w-12 h-12 text-[#bdbdbd] mb-3" />
            <p className="text-[#828282] text-[14px]">No assets found</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};
