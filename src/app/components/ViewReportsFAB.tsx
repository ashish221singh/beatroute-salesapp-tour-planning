import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp } from 'lucide-react';

interface ViewReportsFABProps {
  onClick: () => void;
  isVisible: boolean;
  isCollapsed: boolean;
  isBottomNavVisible: boolean;
}

export function ViewReportsFAB({ onClick, isVisible, isCollapsed, isBottomNavVisible }: ViewReportsFABProps) {
  if (!isVisible) return null;

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: 1, 
        opacity: 1,
        width: isCollapsed ? '56px' : 'auto',
      }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ 
        type: "tween",
        duration: 0.5,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      onClick={onClick}
      style={{
        bottom: isBottomNavVisible ? '88px' : '24px',
      }}
      className={`fixed right-6 z-40 bg-gradient-to-r from-[#F78200] to-[#FF9A33] text-white rounded-full h-14 ${
        isCollapsed ? 'w-14 justify-center' : 'px-5 justify-center gap-2.5'
      } flex items-center shadow-lg hover:shadow-xl active:scale-95 transition-shadow group`}
      aria-label="Track Current Sales"
    >
      <TrendingUp className={`w-6 h-6 group-active:scale-90 transition-transform shrink-0 ${
        isCollapsed ? '' : ''
      }`} />
      
      {/* Text that slides in/out */}
      {!isCollapsed && (
        <motion.span
          initial={{ opacity: 0, width: 0 }}
          animate={{ 
            opacity: 1,
            width: 'auto',
          }}
          exit={{ opacity: 0, width: 0 }}
          transition={{ 
            type: "tween",
            duration: 0.5,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          className="font-['Roboto',sans-serif] font-medium text-[15px] whitespace-nowrap overflow-hidden"
        >
          Track Current Sales
        </motion.span>
      )}
      
      {/* Tooltip - only show when collapsed */}
      {isCollapsed && (
        <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-[#4f4f4f] text-white text-sm font-['Roboto',sans-serif] px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
          Track Current Sales
        </div>
      )}
    </motion.button>
  );
}