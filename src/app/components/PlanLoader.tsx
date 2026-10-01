import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const STEPS = [
  { label: 'Analysing priority customers...', icon: '🔍' },
  { label: 'Mapping routes & territories...', icon: '🗺️' },
  { label: 'Optimising visit sequence...', icon: '⚡' },
  { label: 'Your plan is ready!', icon: '✅' },
];

interface PlanLoaderProps {
  onComplete: () => void;
}

export function PlanLoader({ onComplete }: PlanLoaderProps) {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Progress bar: 0 → 100 over 5 seconds
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) { clearInterval(progressInterval); return 100; }
        return prev + 1;
      });
    }, 50);

    // Step changes at ~1.2s intervals
    const stepTimings = [1200, 2400, 3600, 4600];
    const timers = stepTimings.map((t, i) =>
      setTimeout(() => setStep(i + 1 < STEPS.length ? i + 1 : i), t)
    );

    // Complete at 5s
    const done = setTimeout(() => {
      clearInterval(progressInterval);
      setProgress(100);
      setTimeout(onComplete, 400);
    }, 5000);

    return () => {
      clearInterval(progressInterval);
      timers.forEach(clearTimeout);
      clearTimeout(done);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-white font-['Roboto',sans-serif]"
    >
      {/* Animated rings */}
      <div className="relative size-[120px] mb-[32px]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-[#0095DA] border-r-[#0095DA]/40"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
          className="absolute inset-[12px] rounded-full border-[3px] border-transparent border-t-[#f78200] border-r-[#f78200]/40"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={step}
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="text-[36px]"
            >
              {STEPS[step]?.icon}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* Step label */}
      <AnimatePresence mode="wait">
        <motion.p
          key={step}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="font-medium text-[#4f4f4f] text-[16px] leading-[24px] text-center mb-[8px] px-[32px]"
          style={{ fontVariationSettings: '"wdth" 100' }}
        >
          {STEPS[step]?.label}
        </motion.p>
      </AnimatePresence>

      <p className="font-normal text-[#bdbdbd] text-[13px] text-center mb-[32px]" style={{ fontVariationSettings: '"wdth" 100' }}>
        Based on criticality & visit norms
      </p>

      {/* Progress bar */}
      <div className="w-[240px] h-[4px] bg-[#f0f0f0] rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-[#0095DA] rounded-full"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1, ease: 'linear' }}
        />
      </div>

      {/* Step dots */}
      <div className="flex gap-[8px] mt-[16px]">
        {STEPS.map((_, i) => (
          <motion.div
            key={i}
            animate={{ scale: i === step ? 1.2 : 1, backgroundColor: i <= step ? '#0095DA' : '#e4e7eb' }}
            transition={{ duration: 0.2 }}
            className="size-[8px] rounded-full"
          />
        ))}
      </div>
    </motion.div>
  );
}
