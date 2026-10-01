import React from 'react';
import { Settings } from 'lucide-react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';

interface ComingSoonPageProps {
  featureName: string;
  onClose: () => void;
}

export function ComingSoonPage({ featureName, onClose }: ComingSoonPageProps) {
  return (
    <div className="fixed inset-0 bg-white z-[100] flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-[#e4e7eb] shadow-sm">
        <div className="flex items-center gap-3 px-4 py-3">
          <button 
            onClick={onClose}
            className="flex items-center justify-center w-[32px] h-[32px] hover:bg-gray-100 active:bg-gray-200 rounded-lg transition-colors -ml-1"
          >
            <div className="w-[32px] h-[32px] rotate-180">
              <NavigateNextFill1Wght400Grad0Opsz482 onClick={onClose} />
            </div>
          </button>
          <h1 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px] leading-[1.4] shrink-0">
            {featureName}
          </h1>
        </div>
      </div>

      {/* Content - Centered Coming Soon Visual */}
      <div className="flex-1 flex items-center justify-center px-6 pb-20">
        <div className="w-full max-w-[360px] text-center">
          {/* Icon Circle with Gradient Background */}
          <div className="relative mx-auto mb-8 w-[180px] h-[180px] rounded-full bg-gradient-to-br from-[#0095da] to-[#00b4d8] flex items-center justify-center overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-4 right-4">
                <Settings className="w-24 h-24 text-white animate-spin" style={{ animationDuration: '20s' }} />
              </div>
              <div className="absolute bottom-2 left-2">
                <Settings className="w-16 h-16 text-white animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
              </div>
            </div>
            
            {/* Main Icon */}
            <div className="relative z-10 bg-white/20 backdrop-blur-sm rounded-full p-8">
              <Settings className="w-20 h-20 text-white" />
            </div>
          </div>

          {/* Text Content */}
          <h2 className="font-['Roboto'] font-semibold text-[28px] text-[#333] mb-3">
            Coming Soon!
          </h2>
          <p className="font-['Roboto'] text-[16px] text-[#828282] mb-8">
            We're designing this feature for you
          </p>

          {/* Progress indicator */}
          <div className="flex items-center justify-center gap-2">
            <div className="w-3 h-3 bg-[#0095da] rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
            <div className="w-3 h-3 bg-[#0095da] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-3 h-3 bg-[#0095da] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
