import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'motion/react';
import { 
  Package, 
  Edit3, 
  DollarSign, 
  ShoppingBag, 
  MessageSquare, 
  Clipboard,
  Share2,
  RotateCcw,
  MoreHorizontal
} from 'lucide-react';
import { toast } from 'sonner';

interface ActionItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  completed: boolean;
}

interface CustomerActionSheetProps {
  onActionComplete?: (actionId: string) => void;
  scrollContainerRef?: React.RefObject<HTMLDivElement>;
  onStockClick?: () => void;
}

export const CustomerActionSheet = ({ onActionComplete, scrollContainerRef, onStockClick }: CustomerActionSheetProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [actions, setActions] = useState<ActionItem[]>([
    { id: 'stock', label: 'Stock', icon: <Package className="w-5 h-5 text-[#333]" />, completed: false },
    { id: 'order', label: 'Order', icon: <Edit3 className="w-5 h-5 text-[#333]" />, completed: false },
    { id: 'payment', label: 'Payment', icon: <DollarSign className="w-5 h-5 text-[#333]" />, completed: false },
    { id: 'sellout', label: 'Sellout', icon: <ShoppingBag className="w-5 h-5 text-[#333]" />, completed: false },
    { id: 'feedback', label: 'Feedback', icon: <MessageSquare className="w-5 h-5 text-[#333]" />, completed: false },
    { id: 'asset-tracking', label: 'Asset Tracking', icon: <Clipboard className="w-5 h-5 text-[#333]" />, completed: false },
    { id: 'demo-share', label: 'Demo & Share', icon: <Share2 className="w-5 h-5 text-[#333]" />, completed: false },
    { id: 'return', label: 'Return', icon: <RotateCcw className="w-5 h-5 text-[#333]" />, completed: false },
    { id: 'other', label: 'Other', icon: <MoreHorizontal className="w-5 h-5 text-[#333]" />, completed: false },
  ]);

  const controls = useAnimation();
  // Only count Stock as it's the only enabled action
  const completedCount = actions.filter(a => a.completed && a.id === 'stock').length;
  const totalCount = 1; // Only Stock is enabled
  const progressPercentage = (completedCount / totalCount) * 100;
  const allCompleted = completedCount === totalCount;

  // Dynamic message based on completion status
  const getMessage = () => {
    if (allCompleted) {
      return `🎉 Stock updated! Great job!`;
    } else {
      return "Click on Stock to manage inventory for this customer.";
    }
  };

  // Auto-collapse on scroll
  useEffect(() => {
    if (!scrollContainerRef?.current) return;

    const handleScroll = () => {
      if (isExpanded) {
        setIsExpanded(false);
      }
    };

    const scrollElement = scrollContainerRef.current;
    scrollElement.addEventListener('scroll', handleScroll);

    return () => {
      scrollElement.removeEventListener('scroll', handleScroll);
    };
  }, [isExpanded, scrollContainerRef]);

  // Animate height changes
  useEffect(() => {
    if (isExpanded) {
      controls.start({
        height: '470px',
        transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
      });
    } else {
      controls.start({
        height: '110px',
        transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
      });
    }
  }, [isExpanded, controls]);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  const handleActionClick = (actionId: string) => {
    const action = actions.find(a => a.id === actionId);
    if (!action) return;

    // Only Stock is enabled, all others are disabled
    if (actionId !== 'stock') {
      toast.info(`${action.label} is currently disabled. Coming soon!`);
      return;
    }

    // Handle Stock action
    if (actionId === 'stock') {
      onStockClick?.();
      return;
    }

    if (action.completed) {
      toast.success(`${action.label} already completed`);
    } else {
      // Toggle completion
      setActions(prev =>
        prev.map(a =>
          a.id === actionId ? { ...a, completed: !a.completed } : a
        )
      );
      toast.success(`${action.label} completed!`);
      onActionComplete?.(actionId);
    }
  };

  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 bg-[#f9f4ef] border-t-2 border-[#f7bd7c] rounded-tl-[20px] rounded-tr-[20px] shadow-[0px_-8px_24px_0px_rgba(0,0,0,0.08)] z-50 overflow-hidden"
      initial={{ height: '80px' }}
      animate={controls}
    >
      {/* Drag Handle */}
      <button
        onClick={handleToggle}
        className="w-full flex items-center justify-center pt-4 pb-2 cursor-pointer active:opacity-70 transition-opacity"
      >
        <div className="w-[61px] h-[4px] bg-[#F58220] rounded-full" />
      </button>

      {/* Message - Always Visible in Collapsed View */}
      <motion.div
        className="px-4 pb-2"
        initial={{ opacity: 1 }}
        animate={{ opacity: isExpanded ? 0 : 1, height: isExpanded ? 0 : 'auto' }}
        transition={{ duration: 0.2 }}
      >
        <p className="text-[#333] font-normal leading-[1.4] text-center mb-2 text-[14px]">
          {getMessage()}
        </p>
        <div className="flex items-center justify-between px-[0px] py-[10px]">
          <div className="flex-1 h-[6px] bg-white rounded-full mr-3 overflow-hidden">
            <motion.div
              className="h-full bg-[#27AE60] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
          <span className="text-[#333] font-medium text-[12px]">
            {completedCount}/{totalCount}
          </span>
        </div>
      </motion.div>

      {/* Expanded View - Always Show Actions */}
      <motion.div
        className="px-4 pb-6 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: isExpanded ? 1 : 0 }}
        transition={{ duration: 0.2, delay: isExpanded ? 0.1 : 0 }}
      >
        {/* Message in Expanded View */}
        <p className="text-[#333] font-normal leading-[1.4] text-center mb-3 text-[14px]">
          Keep the visit productive, pick an action to begin.
        </p>

        {/* Progress Bar */}
        <div className="flex items-center justify-between mb-4 px-[0px] py-[10px]">
          <div className="flex-1 h-[6px] bg-white rounded-full mr-3 overflow-hidden">
            <motion.div
              className="h-full bg-[#27AE60] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
          <span className="text-[#333] text-[12px] font-medium">
            {completedCount}/{totalCount}
          </span>
        </div>

        {/* Action Grid - Always Visible */}
        <div className="grid grid-cols-3 gap-3">
          {actions.map((action) => {
            const isDisabled = action.id !== 'stock';
            return (
              <motion.button
                key={action.id}
                onClick={() => handleActionClick(action.id)}
                className={`relative bg-white border rounded-[10px] h-[80px] flex flex-col items-center justify-center gap-2 transition-transform ${
                  isDisabled 
                    ? 'opacity-40 cursor-not-allowed border-[#e4e7eb]' 
                    : 'border-[#e4e7eb] active:scale-95'
                }`}
                whileHover={isDisabled ? {} : { scale: 1.02 }}
                whileTap={isDisabled ? {} : { scale: 0.95 }}
              >
                {/* Disabled overlay */}
                {isDisabled && (
                  <div className="absolute inset-0 bg-gray-200/30 rounded-[10px] pointer-events-none" />
                )}
                
                {/* Completion Badge */}
                {action.completed && (
                  <motion.div
                    className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#27AE60] rounded-full flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  >
                    <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                )}

                {/* Icon */}
                <div className="flex items-center justify-center">
                  {action.icon}
                </div>

                {/* Label */}
                <p className="text-[#333] text-[12px] font-medium text-center leading-[1.16] px-2">
                  {action.label}
                </p>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
};