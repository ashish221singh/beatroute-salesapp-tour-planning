import React, { useRef, useContext, createContext } from 'react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import svgPaths from "../../imports/svg-8ta4kwj6z7";
import userImage from "figma:asset/c7877bd19c9fe2c15eb7a3a98c7635acbd0b7aff.png";

// Simple Profile Hint Context - Shows "View Profile" overlay to guide users
export const ProfileHintContext = createContext<{
  activeCardId: string | null;
}>({
  activeCardId: null,
});

export const TrendUpIcon = () => (
  <svg className="w-5 h-3" viewBox="0 0 20 12" fill="none">
    <path d={svgPaths.p11c93890} fill="#0095DA" />
  </svg>
);

export const PercentageIcon = () => (
  <svg className="w-full h-full" viewBox="0 0 8.5 9" fill="none">
    <path clipRule="evenodd" d={svgPaths.p1b9ba500} fill="#828282" fillRule="evenodd" />
  </svg>
);

export const TargetArrowIcon = () => (
  <svg className="w-full h-full" viewBox="0 0 11 11" fill="none">
     <g clipPath="url(#clip0_3_327)">
        <path d={svgPaths.p179c7c0} fill="#828282" />
        <path d={svgPaths.p1a82000} fill="#828282" />
        <path d={svgPaths.p19a5f00} fill="#828282" />
     </g>
      <defs>
        <clipPath id="clip0_3_327">
            <rect fill="white" height="11" width="11" />
        </clipPath>
    </defs>
  </svg>
);

export const AchievementIcon = () => (
    <svg className="w-full h-full" viewBox="0 0 11 12" fill="none">
        <g>
            <path d={svgPaths.p3ec80b00} fill="#828282" />
            <path d={svgPaths.p202b2700} fill="#828282" />
            <path d={svgPaths.p35b35900} fill="#828282" />
            <path d={svgPaths.p367dad80} fill="#828282" />
            <path d={svgPaths.p738f5f0} fill="#828282" />
            <path d={svgPaths.p3688e6f0} fill="#828282" />
            <path d={svgPaths.p2f29f200} fill="#828282" />
            <path d={svgPaths.p26ffed80} fill="#828282" />
            <path d={svgPaths.p254b44f0} fill="#828282" />
        </g>
    </svg>
);

export const AchievementProgress = ({ achievement, target }: { achievement: number, target: number | string }) => {
  const size = 16;
  const center = size / 2;
  const radius = 6;
  
  let percent = 0;
  let rawPercent = 0;
  let isDisabled = false;
  
  if (target === "N/A" || target === 0) {
      percent = 0;
      rawPercent = 0;
      isDisabled = true;
  } else {
      const numTarget = typeof target === 'number' ? target : (parseFloat(target) || 0);
      if (numTarget > 0) {
          rawPercent = (achievement / numTarget) * 100;
          percent = Math.min(100, Math.max(0, rawPercent));
      } else {
          percent = 0;
          rawPercent = 0;
          isDisabled = true;
      }
  }

  const color = isDisabled ? "#BDBDBD" : (rawPercent >= 100 ? "#468847" : "#0095DA");
  const bgColor = isDisabled ? "#F5F5F5" : "#E0E0E0";
  
  // Calculate pie slice path
  const angle = (percent / 100) * 360;
  const radians = (angle - 90) * (Math.PI / 180);
  const x = center + radius * Math.cos(radians);
  const y = center + radius * Math.sin(radians);
  const largeArc = angle > 180 ? 1 : 0;
  
  // Create pie slice path
  const piePath = percent === 0 
    ? '' 
    : percent === 100
    ? `M ${center} ${center} m 0 -${radius} a ${radius} ${radius} 0 1 1 0 ${radius * 2} a ${radius} ${radius} 0 1 1 0 -${radius * 2}`
    : `M ${center} ${center} L ${center} ${center - radius} A ${radius} ${radius} 0 ${largeArc} 1 ${x} ${y} Z`;

  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${size} ${size}`}>
      {/* Background circle */}
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill={bgColor}
      />
      {/* Pie slice */}
      {percent > 0 && (
        <path
          d={piePath}
          fill={color}
        />
      )}
    </svg>
  );
};

export const PhoneIcon = () => (
  <svg className="w-[14px] h-[14px]" viewBox="0 0 13.5 13.5" fill="none">
    <path d="M12.6562 13.5C11.1313 13.5 9.61563 13.125 8.10938 12.375C6.60312 11.625 5.25 10.65 4.05 9.45C2.85 8.25 1.875 6.89688 1.125 5.39062C0.375 3.88437 0 2.36875 0 0.84375C0 0.60625 0.08125 0.40625 0.24375 0.24375C0.40625 0.08125 0.60625 0 0.84375 0H3.46875C3.64375 0 3.79688 0.059375 3.92813 0.178125C4.05938 0.296875 4.14375 0.45625 4.18125 0.65625L4.6875 3.01875C4.7125 3.19375 4.70938 3.35312 4.67813 3.49687C4.64688 3.64062 4.58125 3.7625 4.48125 3.8625L2.60625 5.75625C3.30625 6.91875 4.09063 7.93125 4.95938 8.79375C5.82813 9.65625 6.8125 10.3875 7.9125 10.9875L9.69375 9.15C9.81875 9.0125 9.9625 8.91563 10.125 8.85938C10.2875 8.80312 10.45 8.79375 10.6125 8.83125L12.8438 9.31875C13.0312 9.35625 13.1875 9.45 13.3125 9.6C13.4375 9.75 13.5 9.925 13.5 10.125V12.6562C13.5 12.8937 13.4187 13.0937 13.2562 13.2562C13.0937 13.4187 12.8937 13.5 12.6562 13.5Z" fill="#4F4F4F" />
  </svg>
);

export const LeaderboardIcon = () => (
  <svg className="w-full h-full" viewBox="0 0 10 10" fill="none">
    <path d="M3.11458 8.75C2.48264 8.75 1.94444 8.52778 1.5 8.08333C1.05556 7.63889 0.833333 7.10069 0.833333 6.46875C0.833333 5.87153 1.03299 5.3559 1.43229 4.92188C1.8316 4.48785 2.32986 4.24653 2.92708 4.19792L1.25 0.833333H4.16667L5 2.5L5.83333 0.833333H8.75L7.08333 4.17708C7.67361 4.23264 8.1684 4.47743 8.56771 4.91146C8.96701 5.34549 9.16667 5.86111 9.16667 6.45833C9.16667 7.09722 8.94444 7.63889 8.5 8.08333C8.05556 8.52778 7.51389 8.75 6.875 8.75C6.8125 8.75 6.74826 8.74826 6.68229 8.74479C6.61632 8.74132 6.55208 8.73264 6.48958 8.71875C6.87153 8.46875 7.17014 8.1441 7.38542 7.74479C7.60069 7.34549 7.70833 6.91667 7.70833 6.45833C7.70833 5.70139 7.44618 5.06076 6.92187 4.53646C6.39757 4.01215 5.75694 3.75 5 3.75C4.24306 3.60243 4.01215 3.07812 4.53646C2.55382 5.06076 2.29167 5.70139 2.29167 6.45833C2.29167 6.93056 2.38889 7.375 2.58333 7.79167C2.77778 8.20833 3.08333 8.51736 3.5 8.71875C3.4375 8.73264 3.37326 8.74132 3.30729 8.74479C3.24132 8.74826 3.17708 8.75 3.11458 8.75ZM5 8.33333C4.47917 8.33333 4.03646 8.15104 3.67187 7.78646C3.30729 7.42188 3.125 6.97917 3.125 6.45833C3.125 5.9375 3.30729 5.49479 3.67187 5.13021C4.03646 4.76563 4.47917 4.58333 5 4.58333C5.52083 4.58333 5.96354 4.76563 6.32812 5.13021C6.69271 5.49479 6.875 5.9375 6.875 6.45833C6.875 6.97917 6.69271 7.42188 6.32812 7.78646C5.96354 8.15104 5.52083 8.33333 5 8.33333ZM4.22917 7.60417L5 7.02083L5.77083 7.60417L5.47917 6.65625L6.25 6.10417H5.30208L5 5.10417L4.69792 6.10417H3.75L4.52083 6.65625L4.22917 7.60417Z" fill="white" />
  </svg>
);

export interface StatCardProps {
  name: string;
  role: string;
  target: number | string;
  achievement: number;
  percentage: string;
  isSelf?: boolean;
  onClick?: () => void;
  layoutId?: string;
  isCurrency?: boolean;
  rank?: number;
  image?: string;
  onShowCustomerPerformance?: () => void;
  onShowProfile?: () => void;
  hideCta?: boolean;
  hideTarget?: boolean;
  showViewProfile?: boolean;
  hasTeam?: boolean;
}

export const StatCard = ({ name, role, target, achievement, percentage, isSelf, onClick, layoutId, isCurrency, rank, image, onShowCustomerPerformance, onShowProfile, hideCta, hideTarget, showViewProfile, hasTeam = true }: StatCardProps) => {
  // Use context but provide fallback for when used outside GoalTrackingIncentives
  let activeCardId = null;
  try {
    const context = useContext(ProfileHintContext);
    if (context) {
        activeCardId = context.activeCardId;
    }
  } catch (e) {
    // Ignore context errors
  }

  const cardRef = useRef<HTMLDivElement>(null);
  const shouldShowHint = layoutId && activeCardId === layoutId;

  const formatValue = (val: number | string) => {
    if (typeof val === 'string') return val;
    return isCurrency ? `₹${val.toLocaleString()}` : val.toLocaleString();
  };
  
  const numericPercent = parseInt(percentage.replace('%', '')) || 0;
  const percentColor = numericPercent >= 100 ? 'text-[#468847]' : 'text-[#828282]';

  const handleCardClick = () => {
    if (!hasTeam) {
      toast.error('No team available');
      return;
    }
    onClick?.();
  };

  return (
    <motion.div 
      ref={cardRef}
      layoutId={layoutId}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      onClick={handleCardClick}
      data-hint-card={layoutId}
      className={`w-full p-4 relative rounded-[10px] border transition-all duration-300 cursor-pointer ${
      isSelf 
        ? 'bg-[#fff0e6]/40 border-[#e4e7eb] z-10' 
        : 'bg-white border-[#e4e7eb] shadow-sm hover:shadow-md'
    }`}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-4">
            {/* Avatar Section */}
            <div className="relative w-[70px] h-[70px] shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    onShowProfile?.();
                  }}
                  className="w-full h-full rounded-full overflow-hidden border border-[#e4e7eb] bg-[rgba(228,231,235,0.4)] hover:border-[#0095DA] active:scale-95 transition-all touch-manipulation cursor-pointer relative"
                >
                     <img src={image || userImage} alt={name} className={`w-full h-full object-cover pointer-events-none transition-all duration-500 ${shouldShowHint ? 'blur-[2px]' : ''}`} />
                     {/* View Profile Hint Overlay */}
                     <div className={`absolute inset-0 bg-black/20 backdrop-blur-[1px] flex items-center justify-center transition-opacity duration-500 pointer-events-none ${shouldShowHint ? 'opacity-100' : 'opacity-0'}`}>
                         <span className="text-white text-[10px] font-medium text-center px-2">View Profile</span>
                     </div>
                </button>
                {/* Rank Badge */}
                <div className="absolute -bottom-2 -left-1 bg-[#f58220] text-white text-[10px] font-bold w-[36px] h-[36px] rounded-full border-2 border-white flex flex-col items-center justify-center shadow-sm pointer-events-none">
                    <div className="w-[13px] h-[13px] mb-[1px]">
                         <LeaderboardIcon />
                    </div>
                    <span className="leading-none">{rank ? Math.min(rank, 99) : "-"}</span>
                </div>
            </div>

            {/* User Info */}
            <div className="-mt-1 -ml-2 flex-1">
                <h3 className="text-[#4f4f4f] text-[16px] font-medium leading-[1.4]">{name}</h3>
                <p className="text-[#828282] text-[12px] font-normal mb-2">{role}</p>
            </div>
        </div>

        {/* Right Actions */}
        <div className="flex flex-col items-end gap-2">
            <button className="w-8 h-8 rounded-full hover:bg-gray-50 active:bg-gray-200 active:scale-95 flex items-center justify-center -mr-2 -mt-2 transition-all touch-manipulation">
                 <PhoneIcon />
            </button>
            
            {/* View Team hint - only show when card has onClick */}
            {onClick && hasTeam && (
                <div className="flex items-center gap-1 text-[#9CA3AF] text-[11px] font-normal mt-6">
                    <span className="text-[12px]">View Team</span>
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4.5 9L7.5 6L4.5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </div>
            )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className={`flex flex-col gap-3 border-t border-dashed border-[#E7E7E7] ${!hideCta ? 'pt-3' : 'pt-3 pb-1'}`}>
          <div className="flex items-center justify-between">
              {/* Target */}
              <div className="flex flex-col items-center flex-1 px-1 border-r border-[#E7E7E7]">
                   {!hideTarget ? (
                       <>
                           <div className="text-[#4f4f4f] text-[16px] font-semibold mb-1">
                               {formatValue(target)}
                           </div>
                           <div className="flex items-center gap-1.5 text-[#828282] text-[12px]">
                               <div className="w-3.5 h-3.5 shrink-0">
                                   <TargetArrowIcon />
                               </div>
                               <span className="truncate text-[14px]">Target</span>
                           </div>
                       </>
                   ) : (
                       <div className="flex flex-col items-center justify-center h-full pt-1">
                           <span className="text-[#828282] text-[16px] font-normal">Target N/A</span>
                       </div>
                   )}
              </div>

              {/* Achievement */}
              <div className="flex flex-col items-center flex-1 px-1">
                   <div className="text-[#4f4f4f] text-[16px] font-medium mb-1">
                       {formatValue(achievement)} {target !== "N/A" && (
                         <span className={`${percentColor} font-normal text-[16px] inline-flex items-center gap-1`}>
                           ({percentage})
                           {percentage && parseInt(String(percentage).replace('%', '')) > 0 && (
                             <span className="inline-block">
                               <TrendUpIcon />
                             </span>
                           )}
                         </span>
                       )}
                   </div>
                   <div className="flex items-center gap-1.5 text-[#828282] text-[12px]">
                       <div className="w-5 h-5 shrink-0">
                           <AchievementProgress achievement={achievement} target={target} />
                       </div>
                       <span className="truncate text-[14px]">Achievement</span>
                   </div>
              </div>
          </div>

          {/* CTA */}
          {!hideCta && (
          <div className="w-full">
            <div className="w-full h-[1px] bg-[#E7E7E7] mb-2"></div>
            <button 
                onClick={(e) => {
                    e.stopPropagation();
                    onShowCustomerPerformance?.();
                }}
                className="w-full h-[40px] rounded-[6px] flex items-center justify-center gap-2 text-[14px] font-medium transition-all cursor-default bg-transparent text-[#4f4f4f] hover:bg-gray-100 active:bg-gray-200 active:scale-[0.97] touch-manipulation">
                Show Customer Wise Performance
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.5 9L7.5 6L4.5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </button>
          </div>
          )}
      </div>
    </motion.div>
  );
};