import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings } from 'lucide-react';
import svgPaths from "./svg-s81lkhz6cv";

interface BottomBarProps {
  onNavigate?: (pageName: string) => void;
  activePage?: string;
}

export default function BottomBar({ onNavigate, activePage = 'Goals' }: BottomBarProps) {
  const handleNavClick = (pageName: string) => {
    if (onNavigate) {
      onNavigate(pageName);
    }
  };

  return (
    <div className="bg-white border-t border-[#e4e7eb] relative shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04)] h-full w-full" data-name="Bottom bar">
      {/* Navigation Items Container */}
      <div className="flex items-center justify-around h-full px-4">
        
        {/* Schedule Tab */}
        <button 
          onClick={() => handleNavClick('Schedule')}
          className="flex flex-col items-center justify-center gap-1 flex-1 relative pt-1 hover:bg-gray-50 active:bg-gray-100 transition-colors rounded-lg py-2 -my-1"
        >
          {activePage === 'Schedule' && (
            <div className="absolute -top-[8px] left-1/2 -translate-x-1/2 bg-[#f78220] h-1 w-14 rounded-b-lg" />
          )}
          <div className="w-7 h-7 flex items-center justify-center">
            <svg className="block w-7 h-7" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
              <g>
                <path d={svgPaths.p38b44180} fill={activePage === 'Schedule' ? '#F78220' : '#828282'} />
              </g>
            </svg>
          </div>
          <p className={`font-['Roboto',sans-serif] ${activePage === 'Schedule' ? 'font-medium text-[#f78220]' : 'font-normal text-[#828282]'} text-[12px] text-center leading-tight`}>
            Schedule
          </p>
        </button>

        {/* Goals Tab */}
        <button 
          onClick={() => handleNavClick('Goals')}
          className="flex flex-col items-center justify-center gap-1 flex-1 relative pt-1 hover:bg-gray-50 active:bg-gray-100 transition-colors rounded-lg py-2 -my-1"
        >
          {activePage === 'Goals' && (
            <div className="absolute -top-[8px] left-1/2 -translate-x-1/2 bg-[#f78220] h-1 w-14 rounded-b-lg" />
          )}
          <div className="w-7 h-7 flex items-center justify-center">
            <svg className="block w-7 h-7" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28"><g><path></path></g><g>
                <path d={svgPaths.p3bffd380} fill={activePage === 'Goals' ? '#F78220' : '#828282'} />
              </g></svg>
          </div>
          <p className={`font-['Roboto',sans-serif] ${activePage === 'Goals' ? 'font-medium text-[#f78220]' : 'font-normal text-[#828282]'} text-[12px] text-center leading-tight`}>
            Goals
          </p>
        </button>

        {/* Feed Tab */}
        <button 
          onClick={() => handleNavClick('Feed')}
          className="flex flex-col items-center justify-center gap-1 flex-1 relative pt-1 hover:bg-gray-50 active:bg-gray-100 transition-colors rounded-lg py-2 -my-1"
        >
          {activePage === 'Feed' && (
            <div className="absolute -top-[8px] left-1/2 -translate-x-1/2 bg-[#f78220] h-1 w-14 rounded-b-lg" />
          )}
          <div className="w-7 h-7 flex items-center justify-center relative">
            <svg className="block w-7 h-7 rotate-90" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
              <g clipPath="url(#clip0_feed)">
                <path d={svgPaths.p23fadc2a} fill={activePage === 'Feed' ? '#F78220' : '#828282'} />
                {activePage !== 'Feed' && (
                  <circle cx="4" cy="4" r="4.5" fill="#F78220" stroke="white" transform="rotate(-90 4 4)" />
                )}
              </g>
              <defs>
                <clipPath id="clip0_feed">
                  <rect fill="white" height="28" width="28" />
                </clipPath>
              </defs>
            </svg>
          </div>
          <p className={`font-['Roboto',sans-serif] ${activePage === 'Feed' ? 'font-medium text-[#f78220]' : 'font-normal text-[#828282]'} text-[12px] text-center leading-tight`}>
            Feed
          </p>
        </button>

        {/* Customers Tab */}
        <button 
          onClick={() => handleNavClick('Customers')}
          className="flex flex-col items-center justify-center gap-1 flex-1 relative pt-1 hover:bg-gray-50 active:bg-gray-100 transition-colors rounded-lg py-2 -my-1"
        >
          <div className="w-7 h-7 flex items-center justify-center">
            <svg className="block w-7 h-7" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
              <g>
                <path d={svgPaths.p11042e00} fill="#828282" />
                <rect fill="white" height="14" rx="1" width="18.6667" x="4.66699" y="7" />
                <path d={svgPaths.p336a9000} fill="#828282" />
              </g>
            </svg>
          </div>
          <p className="font-['Roboto',sans-serif] font-normal text-[#828282] text-[12px] text-center leading-tight">
            Customers
          </p>
        </button>

      </div>
    </div>
  );
}