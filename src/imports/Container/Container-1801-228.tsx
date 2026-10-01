import React from 'react';
import svgPaths from "./svg-n1ag94s3zn";

function Container3() {
  return (
    <div className="bg-white h-[131px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div className="p-4 flex flex-col justify-between h-full">
        <div className="space-y-1">
          <h4 className="text-[14px] font-bold text-[#333] leading-tight font-['Roboto',sans-serif]">Take stock of 7 Out of Stock SKUs</h4>
          <p className="text-[11px] text-[#828282] font-['Roboto',sans-serif]">Target: 100%</p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#F78200]" />
            <span className="text-[10px] text-[#F78200] font-bold uppercase tracking-wider font-['Roboto',sans-serif]">Pending</span>
          </div>
          <span className="text-[11px] font-medium text-[#4f4f4f] font-['Roboto',sans-serif]">0%</span>
        </div>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="bg-white h-[131px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div className="p-4 flex flex-col justify-between h-full">
        <div className="space-y-1">
          <h4 className="text-[14px] font-bold text-[#333] leading-tight font-['Roboto',sans-serif]">Focus on oil category sales</h4>
          <p className="text-[11px] text-[#828282] font-['Roboto',sans-serif]">Target: ₹1.2L</p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#F78200]" />
            <span className="text-[10px] text-[#F78200] font-bold uppercase tracking-wider font-['Roboto',sans-serif]">In Progress</span>
          </div>
          <span className="text-[11px] font-medium text-[#4f4f4f] font-['Roboto',sans-serif]">45%</span>
        </div>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="bg-white h-[131px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div className="p-4 flex flex-col justify-between h-full">
        <div className="space-y-1">
          <h4 className="text-[14px] font-bold text-[#333] leading-tight font-['Roboto',sans-serif]">Pitch 2 new SKUs</h4>
          <p className="text-[11px] text-[#828282] font-['Roboto',sans-serif]">to manager</p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#27AE60]" />
            <span className="text-[10px] text-[#27AE60] font-bold uppercase tracking-wider font-['Roboto',sans-serif]">Done</span>
          </div>
          <span className="text-[11px] font-medium text-[#4f4f4f] font-['Roboto',sans-serif]">100%</span>
        </div>
      </div>
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-[#f8f6f1] relative rounded-[16px] w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[15.99px] items-start overflow-clip pb-[16px] pt-[16.638px] px-[16.638px] relative rounded-[inherit] w-full h-auto">
        <div className="flex items-center justify-between w-full mb-1">
          <div className="flex items-center gap-2">
            <h3 className="text-[16px] font-bold text-[#333] font-['Roboto',sans-serif]">Pending Moves</h3>
            <span className="bg-[#333] text-white text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">3</span>
          </div>
          <div className="flex gap-2">
            <button className="p-1 hover:bg-black/5 rounded-full transition-colors active:scale-90">
              <svg className="w-5 h-5 text-[#333]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
              </svg>
            </button>
            <button className="p-1 hover:bg-black/5 rounded-full transition-colors active:scale-90">
              <svg className="w-5 h-5 text-[#333]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
              </svg>
            </button>
          </div>
        </div>
        <div className="flex overflow-x-auto gap-4 no-scrollbar w-full pb-2">
          <div className="min-w-[240px] flex-1">
            <Container3 />
          </div>
          <div className="min-w-[240px] flex-1">
            <Container5 />
          </div>
          <div className="min-w-[240px] flex-1">
            <Container7 />
          </div>
        </div>
        <div className="bg-white h-[44px] relative rounded-[12px] shrink-0 w-full flex items-center justify-center border border-[#edd99a] shadow-sm active:scale-[0.98] transition-all cursor-pointer" data-name="Button">
          <span className="text-[14px] font-bold text-[#333] font-['Roboto',sans-serif]">View All Moves</span>
        </div>
      </div>
    </div>
  );
}
