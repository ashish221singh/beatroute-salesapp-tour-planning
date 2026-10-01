import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

interface LeaveRequestSuccessProps {
  onComplete: () => void;
}

export const LeaveRequestSuccess: React.FC<LeaveRequestSuccessProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2500); // 2.5 seconds

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 bg-black/50 z-[106]"
      />

      {/* Success Page */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="fixed inset-0 z-[107] flex items-center justify-center p-6"
      >
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-[20px] p-8 max-w-[320px] w-full shadow-2xl flex flex-col items-center text-center"
        >
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              delay: 0.2,
              type: 'spring',
              damping: 15,
              stiffness: 200
            }}
            className="mb-6"
          >
            <div className="relative">
              {/* Outer Ring */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="absolute inset-0 rounded-full bg-[#E8F5E9] blur-xl"
              />
              
              {/* Icon Container */}
              <div className="relative bg-gradient-to-br from-[#66BB6A] to-[#43A047] rounded-full p-4 shadow-lg">
                <CheckCircle2 className="w-16 h-16 text-white" strokeWidth={2.5} />
              </div>
            </div>
          </motion.div>

          {/* Success Message */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-2"
          >
            <h2 className="font-['Roboto',sans-serif] font-semibold text-[#212121] text-[22px]">
              Request Submitted!
            </h2>
            <p className="font-['Roboto',sans-serif] font-normal text-[#757575] text-[15px] leading-[1.5]">
              Your leave request has been submitted successfully and is pending approval.
            </p>
          </motion.div>

          {/* Progress Bar */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 2.5, ease: 'linear' }}
            className="mt-6 h-1 bg-gradient-to-r from-[#66BB6A] to-[#43A047] rounded-full w-full"
          />
        </motion.div>
      </motion.div>
    </>
  );
};
