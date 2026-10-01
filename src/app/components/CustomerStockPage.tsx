import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Plus, Minus, AlertCircle, CheckCircle2, Slash, Package, Check, X, ChevronRight, Zap, RefreshCw } from 'lucide-react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { RemarkDrawer } from './MoveDrawers';
import PendingMoves from './PendingMoves';
import { toast } from 'sonner';

interface SKU {
  id: string;
  name: string;
  price: number;
  image: string;
  status: 'Out of Stock' | 'In Stock' | 'Never Stocked';
  currentStock: number;
}

interface MoveTask {
  id: string;
  text: string;
  assignedBy: string;
  date: string;
  status: 'pending' | 'attempted' | 'dismissed' | 'completed';
  remark?: string;
}

const svgPaths = {
  p21fbe400: "M3.9975 3.9975L11.9925 11.9925",
  p27700672: "M13.9913 9.99375C13.9913 10.3472 13.8509 10.6861 13.601 10.936C13.3511 11.1859 13.0122 11.3263 12.6588 11.3263H4.66375L1.99875 13.9913V3.33125C1.99875 2.97785 2.13914 2.63892 2.38903 2.38903C2.63892 2.13914 2.97785 1.99875 3.33125 1.99875H12.6588C13.0122 1.99875 13.3511 2.13914 13.601 2.38903C13.8509 2.63892 13.9913 2.97785 13.9913 3.33125V9.99375Z",
  p2922a380: "M13.325 3.9975L5.99625 11.3263L2.665 7.995",
  p30c24300: "M11.9925 3.9975L3.9975 11.9925",
};

function ActionButton({ icon, label, color, onClick, active }: { 
  icon: string | React.ReactNode, 
  label: string, 
  color: string, 
  onClick: () => void,
  active?: boolean 
}) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-1.5 px-2 py-1.5 rounded-[10px] transition-all active:scale-95 flex-1 justify-center ${active ? 'bg-gray-100' : 'bg-[#f9fafb] hover:bg-gray-50'}`}
    >
      {typeof icon === 'string' ? (
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 16 16">
          <path d={icon} stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3325" />
        </svg>
      ) : icon}
      <span className="text-[#4f4f4f] text-[11px] font-normal leading-tight whitespace-nowrap">{label}</span>
    </button>
  );
}

const InlineMoveCard = ({ move, onAction }: { move: MoveTask, onAction: (id: string, status: MoveTask['status']) => void }) => {
  const isActed = move.remark !== undefined;

  const cardStyles = {
    completed: 'bg-[#edf4f0] border-[#8fd3ac]',
    dismissed: 'bg-[#f8f2f2] border-[#f1a7a7]',
    attempted: 'bg-[#f8f6f1] border-[#edd99a]',
    pending: 'bg-white border-[#e4e7eb]'
  }[move.status];

  const remarkBorderStyles = {
    completed: 'border-[#8fd3ac]',
    dismissed: 'border-[#f1a7a7]',
    attempted: 'border-[#edd99a]',
    pending: 'border-[#e4e7eb]'
  }[move.status];

  return (
    null
  );
};

const SKU_LIST: SKU[] = [
  { id: 'os-1', name: 'Johnnie Walker Black Label 750ml', price: 3200, status: 'Out of Stock', image: 'https://images.unsplash.com/photo-1643506926423-ba467010591c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200', currentStock: 0 },
  { id: 'os-2', name: 'Old Monk Rum 750ml', price: 850, status: 'Out of Stock', image: 'https://images.unsplash.com/photo-1613140506142-277c6241b858?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200', currentStock: 0 },
  { id: 'os-3', name: 'Absolut Vodka 750ml', price: 2100, status: 'Out of Stock', image: 'https://images.unsplash.com/photo-1619095040463-d10ed2852e6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200', currentStock: 0 },
  { id: 'os-4', name: 'Heineken Lager 330ml', price: 180, status: 'Out of Stock', image: 'https://images.unsplash.com/photo-1603906835814-485c98f7b4f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200', currentStock: 0 },
  { id: 'os-5', name: 'Jameson Irish Whiskey 750ml', price: 2800, status: 'Out of Stock', image: 'https://images.unsplash.com/photo-1643506926423-ba467010591c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200', currentStock: 0 },
  { id: 'os-6', name: 'Bacardi Carta Blanca 750ml', price: 1200, status: 'Out of Stock', image: 'https://images.unsplash.com/photo-1613140506142-277c6241b858?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200', currentStock: 0 },
  { id: 'os-7', name: 'Grey Goose Vodka 750ml', price: 4500, status: 'Out of Stock', image: 'https://images.unsplash.com/photo-1619095040463-d10ed2852e6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200', currentStock: 0 },
  ...Array.from({ length: 20 }).map((_, i) => ({
    id: `is-${i}`,
    name: [
      'Chivas Regal 12Y 750ml', 'Kingfisher Premium 650ml', 'Budweiser Magnum 650ml', 
      'Jack Daniels No.7 750ml', 'Smirnoff Red 750ml', 'Glenfiddich 12Y 750ml',
      'Teachers Highland Cream 750ml', 'Corona Extra 355ml', 'Bira 91 White 330ml',
      'Beefeater Gin 750ml', 'Captain Morgan Rum 750ml', 'Ballantines Finest 750ml',
      'Black Dog Black Reserve 750ml', 'Simba Wit 330ml', 'Hoegaarden 330ml',
      'Jim Beam Bourbon 750ml', 'Magic Moments Vodka 750ml', 'Mansion House 750ml',
      'Tuborg Strong 650ml', 'Carlsberg Smooth 650ml'
    ][i % 20],
    price: [
      3500, 220, 240, 4200, 1500, 5800, 2100, 280, 160, 2200, 1100, 1900, 2400, 150, 290, 2600, 950, 800, 200, 210
    ][i % 20],
    status: 'In Stock' as const,
    currentStock: Math.floor(Math.random() * 50) + 5,
    image: [
      'https://images.unsplash.com/photo-1643506926423-ba467010591c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
      'https://images.unsplash.com/photo-1603906835814-485c98f7b4f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
      'https://images.unsplash.com/photo-1619095040463-d10ed2852e6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
      'https://images.unsplash.com/photo-1613140506142-277c6241b858?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200'
    ][i % 4]
  })),
  ...Array.from({ length: 12 }).map((_, i) => ({
    id: `ns-${i}`,
    name: [
      'Macallan 18Y Sherry Oak 750ml', 'Belvedere Vodka 750ml', 'Hendricks Gin 750ml',
      'Patron Silver Tequila 750ml', 'Guinness Draught 440ml', 'Lagavulin 16Y 750ml',
      'Monkey 47 Gin 500ml', 'Don Julio 1942 750ml', 'Hibiki Harmony 700ml',
      'Remy Martin XO 700ml', 'Martell VSOP 700ml', 'Bombay Sapphire 750ml'
    ][i % 12],
    price: [
      35000, 5200, 4800, 6500, 450, 9500, 7200, 28000, 18000, 22000, 7800, 2600
    ][i % 12],
    status: 'Never Stocked' as const,
    currentStock: 0,
    image: [
      'https://images.unsplash.com/photo-1643506926423-ba467010591c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
      'https://images.unsplash.com/photo-1619095040463-d10ed2852e6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
      'https://images.unsplash.com/photo-1613140506142-277c6241b858?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
      'https://images.unsplash.com/photo-1603906835814-485c98f7b4f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200'
    ][i % 4]
  }))
];

const SKUCard = ({ sku }: { sku: SKU }) => {
  const [qty, setQty] = useState(0);
  const [isReporting, setIsReporting] = useState(false);

  return (
    <div className="bg-white border-[#e4e7eb] border-[0.612px] border-solid relative rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)] mb-3 overflow-hidden">
      <div className="p-[16px]">
        <div className="flex gap-[12px] items-start">
          <div className="bg-[#f1f5f9] relative rounded-[10px] shrink-0 size-[64px] border-[#e2e8f0] border-[0.612px] border-solid overflow-hidden">
            <ImageWithFallback src={sku.image} alt={sku.name} className="size-full object-cover" />
          </div>
          <div className="flex-1 min-w-0 flex flex-col h-[64px] justify-between">
            <div>
              <p className="text-[#333] text-[15px] font-medium leading-[1.2] mb-1 truncate font-['Roboto',sans-serif]">
                {sku.name}
              </p>
              <p className="text-[#828282] text-[12px] leading-none font-['Roboto',sans-serif]">
                ₹{sku.price.toLocaleString()}/Piece
              </p>
            </div>
            <p className="text-[#4f4f4f] font-medium font-['Roboto',sans-serif] leading-none text-[14px]">
              Current Stock: <span className={sku.currentStock > 0 ? 'text-[#27AE60]' : 'text-[#EB5757]'}>
                {sku.status === 'Never Stocked' ? 'N/A' : `${sku.currentStock} Units`}
              </span>
            </p>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-[#f1f5f9] flex items-center justify-between">
          <span className="text-[#4f4f4f] text-[14px] font-medium font-['Roboto',sans-serif]">Report Stock</span>
          <div className="flex items-center gap-4">
            {!isReporting ? (
              <button 
                onClick={() => setIsReporting(true)}
                className="px-4 h-8 flex items-center justify-center rounded-lg bg-[#0095da] text-white font-semibold active:scale-95 transition-all shadow-sm text-[13px]"
              >
                Report
              </button>
            ) : (
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setQty(Math.max(0, qty - 1))}
                  className="size-8 flex items-center justify-center rounded-lg bg-white border border-[#e4e7eb] text-[#4f4f4f] active:scale-90 transition-all shadow-sm"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-[16px] font-semibold text-[#333] min-w-[24px] text-center font-['Roboto',sans-serif]">{qty}</span>
                <button 
                  onClick={() => setQty(qty + 1)}
                  className="size-8 flex items-center justify-center rounded-lg bg-[#0095da] text-white active:scale-90 transition-all shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export function CustomerStockPage({ isOpen, onClose, customerName }: { isOpen: boolean; onClose: () => void; customerName?: string }) {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Move Card State
  const [move, setMove] = useState<MoveTask>({
    id: 'stock-move-1',
    text: 'Take stock of 7 Out of Stock SKUs immediately',
    assignedBy: 'System',
    date: 'Today, Just now',
    status: 'pending'
  });
  
  // Remark Drawer State
  const [isRemarkDrawerOpen, setIsRemarkDrawerOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<MoveTask['status']>('pending');

  const handleActionClick = (id: string, status: MoveTask['status']) => {
    setPendingAction(status);
    setIsRemarkDrawerOpen(true);
  };

  const handleRemarkSubmit = (remark: string) => {
    setMove(prev => ({ ...prev, status: pendingAction, remark }));
    const statusLabels = {
      completed: 'Completed',
      dismissed: 'Dismissed',
      attempted: 'Attempted',
      pending: 'Pending'
    };
    toast.success(`Task marked as ${statusLabels[pendingAction]} with remark`);
  };

  const groupedSKUs = useMemo(() => {
    const filtered = SKU_LIST.filter(sku => 
      sku.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return {
      'Out of Stock': filtered.filter(s => s.status === 'Out of Stock'),
      'In Stock': filtered.filter(s => s.status === 'In Stock'),
      'Never Stocked': filtered.filter(s => s.status === 'Never Stocked')
    };
  }, [searchQuery]);

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <>
          <motion.div
            key="stock-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-[102]"
            onClick={onClose}
          />
          <motion.div
            key="stock-content"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed left-0 top-0 bottom-0 w-full sm:max-w-[400px] bg-white z-[103] overflow-hidden flex flex-col"
            style={{ minHeight: '100dvh' }}
          >
            {/* Header */}
            <div className="h-[54px] shrink-0 bg-white shadow-sm flex items-center justify-between px-4 z-50 relative">
              <div className="flex gap-[12px] items-center overflow-hidden flex-1">
                <button onClick={onClose} className="w-8 h-8 rotate-180 flex items-center justify-center shrink-0">
                  <NavigateNextFill1Wght400Grad0Opsz482 />
                </button>
                <h1 className="font-medium text-[#333] text-[18px] truncate">Report Stock</h1>
              </div>

              {/* Sync Button */}
              <div className="flex items-center shrink-0 ml-4">
                
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto bg-[#f9f9f9] pb-24">
              {/* Search */}
              <div className="px-4 pt-3 pb-3">
                <div className="bg-white border border-[#e4e7eb] rounded-[10px] h-[50px] flex items-center px-4 shadow-sm mb-4">
                  <Search className="w-4 h-4 text-[#bdbdbd] mr-2" />
                  <input 
                    type="text" 
                    placeholder="Search product..." 
                    value={searchQuery} 
                    onChange={(e) => setSearchQuery(e.target.value)} 
                    className="w-full bg-transparent outline-none text-[14px]" 
                  />
                </div>

                {/* Pending Moves */}
                <div className="mb-2">
                  <PendingMoves maxVisible={1} hideDropdown hideAddNew />
                </div>
              </div>

              {/* SKU List */}
              <div className="px-4">
                {Object.entries(groupedSKUs).map(([group, skus]) => {
                  if (skus.length === 0) return null;
                  return (
                    <div key={group} className="mb-4">
                      <div className="sticky top-0 z-40 bg-[#f9f9f9] pt-3 pb-4">
                        <div className="flex items-center gap-2">
                          <h3 className="text-[#4f4f4f] font-semibold text-[18px]">{group}</h3>
                          <span className="text-[#828282] text-[14px]">({skus.length})</span>
                        </div>
                      </div>
                      <div className="mt-2">
                        {skus.map(sku => <SKUCard key={sku.id} sku={sku} />)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Fixed Footer CTA */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-[#e4e7eb] shadow-[0_-4px_12px_rgba(0,0,0,0.05)] z-[104]">
              <button 
                onClick={() => {
                  toast.success('Stock reported successfully!');
                  onClose();
                }}
                className="w-full bg-[#FF7A00] h-[54px] rounded-[14px] text-white font-bold text-[16px] shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                Submit Stock
              </button>
            </div>
          </motion.div>

          {/* Remark Drawer for Move Card */}
          <RemarkDrawer 
            isOpen={isRemarkDrawerOpen}
            onClose={() => setIsRemarkDrawerOpen(false)}
            onSubmit={handleRemarkSubmit}
            status={pendingAction}
          />
        </>
      )}
    </AnimatePresence>
  );
}
