import React, { useContext, useRef, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
// Rebuild check
import userImage from "figma:asset/c7877bd19c9fe2c15eb7a3a98c7635acbd0b7aff.png";
import svgPaths from "../../imports/svg-8ta4kwj6z7";
import Vector from "../../imports/Vector";
import { ProfileHintContext } from "./StatCard";

// Inline SVG paths - kept for backwards compatibility
const localSvgPaths = {
    p1781b100: "M7.315 8.085L8.085 7.315L6.05 5.28V2.75H4.95V5.72L7.315 8.085ZM5.5 11C4.73917 11 4.02417 10.8556 3.355 10.5669C2.68583 10.2781 2.10375 9.88625 1.60875 9.39125C1.11375 8.89625 0.721875 8.31417 0.433125 7.645C0.144375 6.97583 0 6.26083 0 5.5C0 4.73917 0.144375 4.02417 0.433125 3.355C0.721875 2.68583 1.11375 2.10375 1.60875 1.60875C2.10375 1.11375 2.68583 0.721875 3.355 0.433125C4.02417 0.144375 4.73917 0 5.5 0C6.26083 0 6.97583 0.144375 7.645 0.433125C8.31417 0.721875 8.89625 1.11375 9.39125 1.60875C9.88625 2.10375 10.2781 2.68583 10.5669 3.355C10.8556 4.02417 11 4.73917 11 5.5C11 6.26083 10.8556 6.97583 10.5669 7.645C10.2781 8.31417 9.88625 8.89625 9.39125 9.39125C8.89625 9.88625 8.31417 10.2781 7.645 10.5669C6.97583 10.8556 6.26083 11 5.5 11ZM5.5 9.9C6.71917 9.9 7.75729 9.47146 8.61438 8.61438C9.47146 7.75729 9.9 6.71917 9.9 5.5C9.9 4.28083 9.47146 3.24271 8.61438 2.38562C7.75729 1.52854 6.71917 1.1 5.5 1.1C4.28083 1.1 3.24271 1.52854 2.38562 2.38562C1.52854 3.24271 1.1 4.28083 1.1 5.5C1.1 6.71917 1.52854 7.75729 2.38562 8.61438C3.24271 9.47146 4.28083 9.9 5.5 9.9Z",
    p1df0f600: "M3.11458 8.75C2.48264 8.75 1.94444 8.52778 1.5 8.08333C1.05556 7.63889 0.833333 7.10069 0.833333 6.46875C0.833333 5.87153 1.03299 5.3559 1.43229 4.92188C1.8316 4.48785 2.32986 4.24653 2.92708 4.19792L1.25 0.833333H4.16667L5 2.5L5.83333 0.833333H8.75L7.08333 4.17708C7.67361 4.23264 8.1684 4.47743 8.56771 4.91146C8.96701 5.34549 9.16667 5.86111 9.16667 6.45833C9.16667 7.09722 8.94444 7.63889 8.5 8.08333C8.05556 8.52778 7.51389 8.75 6.875 8.75C6.8125 8.75 6.74826 8.74826 6.68229 8.74479C6.61632 8.74132 6.55208 8.73264 6.48958 8.71875C6.87153 8.46875 7.17014 8.1441 7.38542 7.74479C7.60069 7.34549 7.70833 6.91667 7.70833 6.45833C7.70833 5.70139 7.44618 5.06076 6.92187 4.53646C6.39757 4.01215 5.75694 3.75 5 3.75C4.24306 3.60243 4.01215 3.07812 4.53646C2.55382 5.06076 2.29167 5.70139 2.29167 6.45833C2.29167 6.93056 2.38889 7.375 2.58333 7.79167C2.77778 8.20833 3.08333 8.51736 3.5 8.71875C3.4375 8.73264 3.37326 8.74132 3.30729 8.74479C3.24132 8.74826 3.17708 8.75 3.11458 8.75ZM5 8.33333C4.47917 8.33333 4.03646 8.15104 3.67187 7.78646C3.30729 7.42188 3.125 6.97917 3.125 6.45833C3.125 5.9375 3.30729 5.49479 3.67187 5.13021C4.03646 4.76563 4.47917 4.58333 5 4.58333C5.52083 4.58333 5.96354 4.76563 6.32812 5.13021C6.69271 5.49479 6.875 5.9375 6.875 6.45833C6.875 6.97917 6.69271 7.42188 6.32812 7.78646C5.96354 8.15104 5.52083 8.33333 5 8.33333ZM4.22917 7.60417L5 7.02083L5.77083 7.60417L5.47917 6.65625L6.25 6.10417H5.30208L5 5.10417L4.69792 6.10417H3.75L4.52083 6.65625L4.22917 7.60417Z",
    p7a03d80: "M2.2 8L1.5 7.3L6.3 2.5H5V3.5H4V1.5H6.9125C7.04583 1.5 7.175 1.525 7.3 1.575C7.425 1.625 7.53333 1.69583 7.625 1.7875L9.125 3.275C9.35 3.5 9.625 3.675 9.95 3.8C10.275 3.925 10.625 3.99167 11 4V5C10.4833 5 10.0146 4.92083 9.59375 4.7625C9.17292 4.60417 8.8 4.36667 8.475 4.05L7.975 3.525L6.875 4.625L8 5.75L4.725 7.6375L4.225 6.775L6.375 5.5375L5.525 4.6875L2.2 8ZM1 4.5V3.5H3.5V4.5H1ZM0 3V2H2.5V3H0ZM9.2375 2C8.9625 2 8.725 1.90208 8.525 1.70625C8.325 1.51042 8.225 1.275 8.225 1C8.225 0.725 8.325 0.489583 8.525 0.29375C8.725 0.0979167 8.9625 0 9.2375 0C9.5125 0 9.75 0.0979167 9.95 0.29375C10.15 0.489583 10.25 0.725 10.25 1C10.25 1.275 10.15 1.51042 9.95 1.70625C9.75 1.90208 9.5125 2 9.2375 2ZM1 1.5V0.5H3.5V1.5H1Z",
    pc08a940: "M12.6562 13.5C11.1313 13.5 9.61563 13.125 8.10938 12.375C6.60312 11.625 5.25 10.65 4.05 9.45C2.85 8.25 1.875 6.89688 1.125 5.39062C0.375 3.88437 0 2.36875 0 0.84375C0 0.60625 0.08125 0.40625 0.24375 0.24375C0.40625 0.08125 0.60625 0 0.84375 0H3.46875C3.64375 0 3.79688 0.059375 3.92813 0.178125C4.05938 0.296875 4.14375 0.45625 4.18125 0.65625L4.6875 3.01875C4.7125 3.19375 4.70938 3.35312 4.67813 3.49687C4.64688 3.64062 4.58125 3.7625 4.48125 3.8625L2.60625 5.75625C3.30625 6.91875 4.09063 7.93125 4.95938 8.79375C5.82813 9.65625 6.8125 10.3875 7.9125 10.9875L9.69375 9.15C9.81875 9.0125 9.9625 8.91563 10.125 8.85938C10.2875 8.80312 10.45 8.79375 10.6125 8.83125L12.8438 9.31875C13.0312 9.35625 13.1875 9.45 13.3125 9.6C13.4375 9.75 13.5 9.925 13.5 10.125V12.6562C13.5 12.8937 13.4187 13.0937 13.2562 13.2562C13.0937 13.4187 12.8937 13.5 12.6562 13.5Z",
    pf317b00: "M2.625 1.16667C2.1875 1.16667 1.83507 1.40972 1.56771 1.89583C1.30035 2.38194 1.16667 2.91667 1.16667 3.5C1.16667 4.1125 1.25174 4.65451 1.42188 5.12604C1.59201 5.59757 1.75 5.95 1.89583 6.18333L3.5 5.8625C3.62639 5.55139 3.75521 5.19653 3.88646 4.79792C4.01771 4.39931 4.08333 3.96667 4.08333 3.5C4.08333 2.91667 3.94965 2.38194 3.68229 1.89583C3.41493 1.40972 3.0625 1.16667 2.625 1.16667ZM3.42708 8.75C3.61181 8.75 3.76736 8.68194 3.89375 8.54583C4.02014 8.40972 4.08333 8.22014 4.08333 7.97708C4.08333 7.81181 4.04444 7.64167 3.96667 7.46667C3.88889 7.29167 3.81111 7.13611 3.73333 7L2.33333 7.29167C2.33333 7.68056 2.4184 8.02083 2.58854 8.3125C2.75868 8.60417 3.03819 8.75 3.42708 8.75ZM9.04167 4.08333C8.60417 4.08333 8.25174 4.32639 7.98438 4.8125C7.71701 5.29861 7.58333 5.83333 7.58333 6.41667C7.58333 6.88333 7.64896 7.31354 7.78021 7.70729C7.91146 8.10104 8.04028 8.45833 8.16667 8.77917L9.77083 9.1C9.91667 8.86667 10.0747 8.51667 10.2448 8.05C10.4149 7.58333 10.5 7.03889 10.5 6.41667C10.5 5.83333 10.3663 5.29861 10.099 4.8125C9.8316 4.32639 9.47917 4.08333 9.04167 4.08333ZM8.23958 11.6667C8.62847 11.6667 8.90799 11.5208 9.07813 11.2292C9.24826 10.9375 9.33333 10.5972 9.33333 10.2083L7.93333 9.91667C7.85556 10.0528 7.77778 10.2083 7.7 10.3833C7.62222 10.5583 7.58333 10.7285 7.58333 10.8938C7.58333 11.0882 7.6441 11.2656 7.76563 11.426C7.88715 11.5865 8.04514 11.6667 8.23958 11.6667ZM3.42708 9.91667C2.67847 9.91667 2.10972 9.63958 1.72083 9.08542C1.33194 8.53125 1.14722 7.90903 1.16667 7.21875L0.904167 6.825C0.797222 6.65972 0.619792 6.28542 0.371875 5.70208C0.123958 5.11875 0 4.38472 0 3.5C0 2.49861 0.247917 1.66493 0.74375 0.998958C1.23958 0.332986 1.86667 0 2.625 0C3.45139 0 4.09549 0.367014 4.55729 1.10104C5.0191 1.83507 5.25 2.63472 5.25 3.5C5.25 4.06389 5.17222 4.58403 5.01667 5.06042C4.86111 5.53681 4.725 5.92083 4.60833 6.2125L4.725 6.40208C4.80278 6.53819 4.90972 6.75451 5.04583 7.05104C5.18194 7.34757 5.25 7.65625 5.25 7.97708C5.25 8.53125 5.07743 8.99306 4.73229 9.3625C4.38715 9.73194 3.95208 9.91667 3.42708 9.91667ZM8.23958 12.8333C7.71458 12.8333 7.27951 12.6486 6.93438 12.2792C6.58924 11.9097 6.41667 11.4479 6.41667 10.8938C6.41667 10.5729 6.48472 10.2642 6.62083 9.96771C6.75694 9.67118 6.86389 9.45486 6.94167 9.31875L7.05833 9.12917C6.94167 8.8375 6.80556 8.45347 6.65 7.97708C6.49444 7.50069 6.41667 6.98056 6.41667 5.55139 6.64757 4.75174 7.10938 4.01771C7.57118 3.28368 8.21528 2.91667 9.04167 2.91667C9.8 2.91667 10.4271 3.24965 10.9229 3.91563C11.4188 4.5816 11.6667 5.41528 11.6667 6.41667C11.6667 7.30139 11.5427 8.03299 11.2948 8.61146C11.0469 9.18993 10.8694 9.56181 10.7625 9.72708L10.5 10.1354C10.5097 10.8257 10.3226 11.4479 9.93854 12.0021C9.55451 12.5563 8.98819 12.8333 8.23958 12.8333Z",
};

// Trend Up Icon
const TrendUpIcon = () => (
  <svg className="w-5 h-3" viewBox="0 0 20 12" fill="none">
    <path d={svgPaths.p11c93890} fill="#0095DA" />
  </svg>
);

// Icons
const PhoneIcon = () => (
  <svg className="w-[14px] h-[14px]" viewBox="0 0 13.5 13.5" fill="none">
    <path d={localSvgPaths.pc08a940} fill="#4F4F4F" />
  </svg>
);

const LeaderboardIcon = () => (
  <svg className="w-full h-full" viewBox="0 0 10 10" fill="none">
    <path d={localSvgPaths.p1df0f600} fill="white" />
  </svg>
);

const ClockIcon = () => (
  <svg className="w-[11px] h-[11px]" viewBox="0 0 11 11" fill="none">
    <path d={localSvgPaths.p1781b100} fill="#828282" />
  </svg>
);

const FootstepsIcon = () => (
  <svg className="w-full h-full" viewBox="0 0 11.6667 12.8333" fill="none">
    <path d={localSvgPaths.pf317b00} fill="#828282" />
  </svg>
);

const RunIcon = () => (
  <svg className="w-full h-full" viewBox="0 0 11 8" fill="none">
    <path d={localSvgPaths.p7a03d80} fill="#828282" />
  </svg>
);

const InactiveUserIcon = () => (
  <svg className="w-full h-full" viewBox="0 0 14 14" fill="none">
    <circle cx="7" cy="4" r="2.5" stroke="currentColor" strokeWidth="1.2" fill="none"/>
    <path d="M2.5 11.5C2.5 9.5 4.5 8 7 8C9.5 8 11.5 9.5 11.5 11.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
    <line x1="3" y1="3" x2="11" y2="11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);

const TargetArrowIcon = () => (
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

const AchievementIcon = () => (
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

interface ActivityUserCardProps {
  name: string;
  role: string;
  activeTime: string;
  rank?: number;
  stats: {
    scheduledCalls: { value: string; percentage: string };
    totalCalls: number;
    activeUsers: string;
  };
  image?: string;
  isSelf?: boolean;
  hideActiveUsers?: boolean;
  showCustomerActivities?: boolean;
  disableActivities?: boolean;
  onClick?: () => void;
  onShowCustomerActivities?: () => void;
  onShowInactiveUsers?: () => void;
  onShowProfile?: () => void;
  onShowKPIBreakdown?: () => void;
  // Incentive mode props
  showIncentiveMode?: boolean;
  target?: number;
  achievement?: number;
  percentage?: string;
  isCurrency?: boolean;
  // Profile cycling props
  layoutId?: string;
  showViewProfile?: boolean;
  // New props for team mode handling
  isTeamMode?: boolean;
  hasTeam?: boolean;
  hideViewTeam?: boolean;
}

export const ActivityUserCard = ({ name, role, activeTime, rank, stats, image, isSelf, hideActiveUsers, showCustomerActivities = true, disableActivities = false, onClick, onShowCustomerActivities, onShowInactiveUsers, onShowProfile, onShowKPIBreakdown, showIncentiveMode, target, achievement, percentage, isCurrency, layoutId, showViewProfile, isTeamMode, hasTeam = true, hideViewTeam = false }: ActivityUserCardProps) => {
  const { activeCardId } = useContext(ProfileHintContext);
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldShowHint = layoutId && activeCardId === layoutId;

  return (
    <div 
      ref={cardRef}
      onClick={onClick}
      data-hint-card={layoutId}
      className={`w-full p-4 relative rounded-[10px] border transition-all duration-300 cursor-pointer ${
        isSelf
        ? 'bg-[#fff0e6]/40 border-[#e4e7eb] z-10'
        : 'bg-white border-[#e4e7eb] shadow-sm hover:shadow-md'
    }`}>
      <div className="flex justify-between items-start mb-4 min-w-0 gap-2">
        <div className="flex gap-4 min-w-0 flex-1">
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
            <div className="-mt-1 -ml-2 flex flex-col h-[74px] min-w-0 flex-1">
                <h3 className="text-[#4f4f4f] text-[16px] font-medium leading-[1.4] truncate">{name}</h3>
                <p className="text-[#828282] text-[12px] font-normal mb-2 truncate">{role}</p>
                {!showIncentiveMode && (
                <div className="flex items-center gap-1 text-[#828282] text-[14px] mt-auto min-w-0">
                    <span className="shrink-0">Active:</span>
                    {activeTime === 'N/A' ? (
                        // Multiple days selected - show N/A in normal text
                        <span className="text-[#828282] truncate">N/A</span>
                    ) : activeTime === 'Not Active Today' || activeTime.toLowerCase().includes('ago') ? (
                        // Single day, inactive user - show in red
                        <span className="text-[#EB5757] truncate">{activeTime}</span>
                    ) : (
                        // Active user with time range - show in dark text
                        <span className="text-[#4f4f4f] truncate">{activeTime.replace(/^from\s+/, '').replace(/\s+to\s+/, ' - ')}</span>
                    )}
                </div>
                )}
            </div>
        </div>

        {/* Right Actions */}
        <div className="flex flex-col items-end justify-between h-[70px] shrink-0">
            <button className="w-8 h-8 rounded-full hover:bg-gray-50 flex items-center justify-center -mr-2 -mt-2">
                 <PhoneIcon />
            </button>
            
            {/* View Team hint */}
            {onClick && hasTeam && !hideViewTeam && (
                <div className="flex items-center gap-1 text-[#9CA3AF] text-[11px] font-normal whitespace-nowrap shrink-0">
                    <span className="text-[12px]">View Team</span>
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4.5 9L7.5 6L4.5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </div>
            )}
        </div>
      </div>

      {/* Only show metrics section if needed - hide for inactive users drawer */}
      {(showIncentiveMode || showCustomerActivities || !hideActiveUsers) && (
      <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
              {showIncentiveMode ? (
                  // Incentive Mode: Show Target and Achievement (matches Performance StatCard structure)
                  <>
                    {/* Target */}
                    <div className="flex flex-col items-center flex-1 px-1 border-r border-[#E7E7E7]">
                         <div className="text-[#4f4f4f] text-[16px] font-semibold mb-1">
                             {isCurrency ? '₹' : ''}{target?.toLocaleString()}
                         </div>
                         <div className="flex items-center gap-1.5 text-[#828282] text-[12px]">
                             <div className="w-3.5 h-3.5 shrink-0">
                                 <TargetArrowIcon />
                             </div>
                             <span className="truncate text-[14px]">Allocated</span>
                         </div>
                    </div>

                    {/* Achievement */}
                    <div className="flex flex-col items-center flex-1 px-1">
                         <div className="text-[#4f4f4f] text-[16px] font-medium mb-1">
                             {isCurrency ? '₹' : ''}{achievement?.toLocaleString()} <span className={`${
                                 parseInt(percentage || '0') >= 100 
                                   ? 'text-[#468847]' 
                                   : 'text-[#828282]'
                             } font-normal text-[16px]`}>
                               ({percentage})
                             </span>
                         </div>
                         <div className="flex items-center gap-1.5 text-[#828282] text-[12px]">
                             <div className="w-3.5 h-3.5 shrink-0">
                                 <Vector />
                             </div>
                             <span className="truncate text-[14px]">Earned</span>
                         </div>
                    </div>
                  </>
              ) : (
                  // Activity Mode: Clean two-level information design
                  <>
                    <div className="flex flex-col gap-2 w-full">
                      {/* First Level: Total Activities - Clickable row with implicit navigation */}
                      {showCustomerActivities && !showIncentiveMode && (
                        <div
                          onClick={(e) => {
                            e.stopPropagation();
                            if (isTeamMode) {
                              toast.error('Not available for team view. Switch to Individual.');
                            } else if (disableActivities) {
                              toast.error('No activity available');
                            } else {
                              onShowCustomerActivities?.();
                            }
                          }}
                          className={`flex items-center justify-between w-full px-3 py-3 rounded-lg transition-all ${
                            (isTeamMode || disableActivities)
                              ? 'opacity-50 cursor-not-allowed'
                              : 'cursor-pointer hover:bg-gray-50 active:bg-gray-100'
                          }`}
                        >
                          <div className="flex items-center gap-4 flex-1">
                            {/* Total Calls */}
                            <div className="flex items-center gap-2 flex-1">
                              <div className="w-4 h-4 shrink-0 text-[#828282]">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M14.5 11.3V13.3C14.5008 13.4823 14.4645 13.6629 14.3934 13.8312C14.3223 13.9995 14.2179 14.152 14.0867 14.2794C13.9555 14.4069 13.8003 14.5067 13.6302 14.5729C13.4601 14.6391 13.2786 14.6703 13.097 14.665C11.0581 14.4522 9.09643 13.7584 7.36203 12.64C5.74436 11.6147 4.36291 10.2332 3.33703 8.61502C2.21449 6.87274 1.52073 4.90142 1.31203 2.85302C1.30676 2.67192 1.33769 2.49095 1.40338 2.32131C1.46906 2.15167 1.56819 1.99686 1.69488 1.86572C1.82156 1.73459 1.97317 1.6299 2.14083 1.55824C2.30849 1.48659 2.48856 1.44946 2.67036 1.44902H4.67036C4.98976 1.44596 5.29916 1.56165 5.53682 1.77175C5.77448 1.98185 5.92317 2.27131 5.95703 2.58802C6.02039 3.22068 6.15454 3.84382 6.35703 4.44502C6.44589 4.68811 6.46152 4.95134 6.40202 5.20292C6.34252 5.45451 6.21042 5.68395 6.02203 5.86402L5.18536 6.70069C6.14407 8.37582 7.57423 9.80598 9.24936 10.7647L10.086 9.92802C10.2661 9.73963 10.4955 9.60753 10.7471 9.54803C10.9987 9.48853 11.2619 9.50416 11.505 9.59302C12.1062 9.79551 12.7294 9.92966 13.362 9.99302C13.6825 10.027 13.9749 10.1788 14.1857 10.4211C14.3965 10.6634 14.5098 10.9779 14.5 11.3Z" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                              </div>
                              <div className="flex flex-col gap-0.5">
                                <span className="text-[#4f4f4f] text-[16px] font-semibold leading-none">{stats.totalCalls}</span>
                                <span className="text-[#828282] text-[14px] leading-none">Total Calls</span>
                              </div>
                            </div>

                            {/* Productive Calls */}
                            <div className="flex items-center gap-2 flex-1">
                              <div className="w-4 h-4 shrink-0 text-[#0095da]">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M14.6667 7.38667V8.00001C14.666 9.43763 14.2004 10.8365 13.3395 11.9879C12.4787 13.1393 11.2688 13.9817 9.89022 14.3893C8.51167 14.797 7.03815 14.748 5.68963 14.2498C4.3411 13.7516 3.18975 12.8307 2.40729 11.6247C1.62482 10.4187 1.25317 8.99205 1.34776 7.55754C1.44235 6.12304 1.99812 4.75757 2.93217 3.66479C3.86621 2.57201 5.1285 1.81033 6.53077 1.4935C7.93304 1.17668 9.40016 1.32152 10.7133 1.90667" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                                  <path d="M14.6667 2.66667L8 9.34001L6 7.34001" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                              </div>
                              <div className="flex flex-col gap-0.5">
                                <span className="text-[#0095da] text-[16px] font-semibold leading-none">{stats.productiveCalls || 0}</span>
                                <span className="text-[#828282] text-[14px] leading-none">Productive Calls</span>
                              </div>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-[#828282]" />
                        </div>
                      )}

                      {/* Divider between sections - REMOVED */}

                      {/* Second Level: Inactive Members Summary - REMOVED */}
                    </div>
                  </>
              )}
          </div>
          
          {/* KPI Level Breakdown CTA - Only shown in Incentive Mode */}
          {showIncentiveMode && (
            <div className="w-full mt-2">
                <div className="w-full h-[1px] bg-[#E7E7E7] mb-2"></div>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onShowKPIBreakdown?.();
                    }}
                    className="w-full h-[32px] rounded-[6px] flex items-center justify-center gap-2 text-[13px] font-medium text-[#4f4f4f] hover:bg-gray-100 active:bg-gray-200 transition-all touch-manipulation"
                >
                    Show KPI Level Breakdown
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>
          )}
      </div>
      )}
    </div>
  );
}