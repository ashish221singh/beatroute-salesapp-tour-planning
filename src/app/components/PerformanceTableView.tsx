import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Info, ChevronDown, ChevronUp } from 'lucide-react';
import { AchievementProgress, TrendUpIcon } from './StatCard';
import userImage from "figma:asset/c7877bd19c9fe2c15eb7a3a98c7635acbd0b7aff.png";

const LeaderboardIcon = () => (
  <svg className="w-full h-full" viewBox="0 0 10 10" fill="none">
    <path d="M3.11458 8.75C2.48264 8.75 1.94444 8.52778 1.5 8.08333C1.05556 7.63889 0.833333 7.10069 0.833333 6.46875C0.833333 5.87153 1.03299 5.3559 1.43229 4.92188C1.8316 4.48785 2.32986 4.24653 2.92708 4.19792L1.25 0.833333H4.16667L5 2.5L5.83333 0.833333H8.75L7.08333 4.17708C7.67361 4.23264 8.1684 4.47743 8.56771 4.91146C8.96701 5.34549 9.16667 5.86111 9.16667 6.45833C9.16667 7.09722 8.94444 7.63889 8.5 8.08333C8.05556 8.52778 7.51389 8.75 6.875 8.75C6.8125 8.75 6.74826 8.74826 6.68229 8.74479C6.61632 8.74132 6.55208 8.73264 6.48958 8.71875C6.87153 8.46875 7.17014 8.1441 7.38542 7.74479C7.60069 7.34549 7.70833 6.91667 7.70833 6.45833C7.70833 5.70139 7.44618 5.06076 6.92187 4.53646C6.39757 4.01215 5.75694 3.75 5 3.75C4.24306 3.75 3.60243 4.01215 3.07812 4.53646C2.55382 5.06076 2.29167 5.70139 2.29167 6.45833C2.29167 6.93056 2.38889 7.375 2.58333 7.79167C2.77778 8.20833 3.08333 8.51736 3.5 8.71875C3.4375 8.73264 3.37326 8.74132 3.30729 8.74479C3.24132 8.74826 3.17708 8.75 3.11458 8.75ZM5 8.33333C4.47917 8.33333 4.03646 8.15104 3.67187 7.78646C3.30729 7.42188 3.125 6.97917 3.125 6.45833C3.125 5.9375 3.30729 5.49479 3.67187 5.13021C4.03646 4.76563 4.47917 4.58333 5 4.58333C5.52083 4.58333 5.96354 4.76563 6.32812 5.13021C6.69271 5.49479 6.875 5.9375 6.875 6.45833C6.875 6.97917 6.69271 7.42188 6.32812 7.78646C5.96354 8.15104 5.52083 8.33333 5 8.33333ZM4.22917 7.60417L5 7.02083L5.77083 7.60417L5.47917 6.65625L6.25 6.10417H5.30208L5 5.10417L4.69792 6.10417H3.75L4.52083 6.65625L4.22917 7.60417Z" fill="white" />
  </svg>
);

interface KPIData {
  name: string;
  target: number;
  achievement: number;
}

interface PerformanceTableViewProps {
  filteredTeamData: any[];
  selectedUserId: string;
  getDisplayData: (user: any) => any;
  getDateMultiplier: (dateLabel: string) => number;
  currentFilters: any;
  handleUserSelect: (user: any, source: string) => void;
  handleShowProfile: (user: any) => void;
  selectedKPIs: string[];
  handleKPIInfoClick: (name: string, description: string) => void;
}

export const PerformanceTableView: React.FC<PerformanceTableViewProps> = ({
  filteredTeamData,
  selectedUserId,
  getDisplayData,
  getDateMultiplier,
  currentFilters,
  handleUserSelect,
  handleShowProfile,
  selectedKPIs,
  handleKPIInfoClick
}) => {
  
  // State to track expanded cards
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set());
  
  // Toggle card expansion
  const toggleCardExpansion = (userId: string) => {
    setExpandedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(userId)) {
        newSet.delete(userId);
      } else {
        newSet.add(userId);
      }
      return newSet;
    });
  };
  
  // Calculate KPI data for each user
  const getUserKPIData = (user: any): KPIData[] => {
    const baseData = getDisplayData(user);
    const multiplier = getDateMultiplier(currentFilters.dateLabel);
    
    const kpiData: KPIData[] = [];
    
    // Define all KPIs with their descriptions (now 9 total - added 3 new ones)
    const allKPIs = [
      { id: 'Productive Calls', name: 'Productive Customer Calls', multiplier: 1, description: 'Unique Outlets Billed' },
      { id: 'Total Calls', name: 'Total Customer Visits', multiplier: 1.2, description: 'Total Outlets Visited' },
      { id: 'Scheduled Calls', name: 'Scheduled Beat Plan Calls', multiplier: 0.8, description: 'Planned Visits' },
      { id: 'Sales Value', name: 'Total Sales Value Achievement', multiplier: 8.33, description: 'Total Revenue Generated' },
      { id: 'New Outlets', name: 'New Lead Customer Addition', multiplier: 0.15, description: 'New Stores Added' },
      { id: 'Lines Per Call', name: 'Average Lines Per Call', multiplier: 0.05, description: 'Average SKUs per Bill' },
      { id: 'Order Volume', name: 'Monthly Order Volume Target', multiplier: 1.5, description: 'Total Units Ordered' },
      { id: 'Return Rate', name: 'Product Return Rate', multiplier: 0.02, description: 'Percentage of Returns' },
      { id: 'Customer Satisfaction', name: 'Customer Satisfaction Score', multiplier: 0.9, description: 'CSAT Score' }
    ];
    
    // Filter based on selected KPIs (if any)
    const kpisToShow = selectedKPIs.length > 0 
      ? allKPIs.filter(kpi => selectedKPIs.includes(kpi.id))
      : allKPIs;
    
    kpisToShow.forEach(kpi => {
      const target = Math.floor(baseData.target * kpi.multiplier * multiplier);
      const achievement = Math.floor(baseData.achievement * kpi.multiplier * multiplier);
      
      kpiData.push({
        name: kpi.name,
        target,
        achievement
      });
    });
    
    return kpiData;
  };

  // Get KPI description
  const getKPIDescription = (kpiName: string): string => {
    const kpiDescriptions: Record<string, string> = {
      'Productive Calls': 'Unique Outlets Billed',
      'Total Calls': 'Total Outlets Visited',
      'Scheduled Calls': 'Planned Visits',
      'Sales Value': 'Total Revenue Generated',
      'New Outlets': 'New Stores Added',
      'Lines Per Call': 'Average SKUs per Bill',
      'Order Volume': 'Total Units Ordered',
      'Return Rate': 'Percentage of Returns',
      'Customer Satisfaction': 'CSAT Score'
    };
    return kpiDescriptions[kpiName] || '';
  };

  return (
    <motion.div
      key={`table-view-${selectedUserId}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="flex flex-col gap-4 mt-4"
    >
      {/* Main Header */}
      <div className="mb-0">
        <h2 className="text-[#4f4f4f] text-[18px] font-semibold">
          {currentFilters.viewMode === 'Team' ? "Team's Performance on All KPIs" : "Individual Performance on all KPIs"}
        </h2>
      </div>
      
      {filteredTeamData.map((user: any, index: number) => {
        const kpiData = getUserKPIData(user);
        const baseData = getDisplayData(user);
        const isSelected = user.id === selectedUserId;
        
        return (
          <div key={`table-user-${user.id}`} className={`rounded-[12px] shadow-sm overflow-hidden ${isSelected ? 'bg-[#fff0e6]/40 border border-[#e4e7eb]' : 'bg-white border border-gray-100'}`}>
            {/* User Header - Clickable */}
            <button 
              onClick={() => handleUserSelect(user, 'table-view')}
              className="w-full p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors text-left"
            >
              <div className="flex justify-between items-start">
                  <div className="flex gap-4">
                    {/* Avatar Section */}
                    <div className="relative w-[70px] h-[70px] shrink-0">
                      <div
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          handleShowProfile(user);
                        }}
                        className="w-full h-full rounded-full overflow-hidden border border-[#e4e7eb] bg-[rgba(228,231,235,0.4)] hover:border-[#0095DA] active:scale-95 transition-all touch-manipulation cursor-pointer relative"
                      >
                        <img src={user.image || userImage} alt={user.name} className="w-full h-full object-cover pointer-events-none" />
                      </div>
                      {/* Rank Badge */}
                      <div className="absolute -bottom-2 -left-1 bg-[#f58220] text-white text-[10px] font-bold w-[36px] h-[36px] rounded-full border-2 border-white flex flex-col items-center justify-center shadow-sm pointer-events-none">
                        <div className="w-[13px] h-[13px] mb-[1px]">
                          <LeaderboardIcon />
                        </div>
                        <span className="leading-none">
                          {user.leaderboardRank ? Math.min(user.leaderboardRank, 99) : "-"}
                        </span>
                      </div>
                    </div>
                    
                    {/* User Info */}
                    <div className="-mt-1 -ml-2">
                      <h3 className="text-[#4f4f4f] text-[16px] font-medium leading-[1.4]">{user.name}</h3>
                      <p className="text-[#828282] text-[12px] font-normal">{user.role}</p>
                    </div>
                  </div>

                  {/* View Team hint */}
                  <div className="flex items-center gap-1 text-[#9CA3AF] text-[11px] font-normal mr-2 self-end">
                      <span className="text-[12px]">View Team</span>
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M4.5 9L7.5 6L4.5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                  </div>
              </div>
            </button>
            
            {/* KPI Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="px-4 py-3 text-left text-[12px] font-medium text-gray-500 uppercase tracking-wider">
                      KPI Name
                    </th>
                    <th className="px-4 py-3 text-left text-[12px] font-medium text-gray-500 uppercase tracking-wider">
                      Target
                    </th>
                    <th className="px-4 py-3 text-left text-[12px] font-medium text-gray-500 uppercase tracking-wider">
                      Achievement
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {kpiData.map((kpi, kpiIndex) => {
                    const percentage = Math.round((kpi.achievement / kpi.target) * 100);
                    const isCurrency = kpi.name === 'Sales Value';
                    const achievementColor = percentage >= 100 ? 'text-[#3BBC64]' : 'text-[#4f4f4f]';
                    const isExpanded = expandedCards.has(user.id);
                    const shouldShow = kpiIndex < 6 || isExpanded;
                    
                    if (!shouldShow && kpiIndex >= 6) return null;
                    
                    return (
                      <motion.tr 
                        key={`kpi-${kpiIndex}`}
                        initial={kpiIndex >= 6 ? { opacity: 0, height: 0 } : {}}
                        animate={{ 
                          opacity: 1, 
                          height: 'auto',
                          transition: { 
                            duration: 0.4,
                            ease: [0.4, 0.0, 0.2, 1]
                          }
                        }}
                        exit={{ 
                          opacity: 0,
                          height: 0,
                          transition: { 
                            duration: 0.3,
                            ease: [0.4, 0.0, 1, 1]
                          }
                        }}
                        className="border-b border-gray-100 hover:bg-gray-50"
                      >
                        <td className="px-3 py-3 text-[12px] text-[#4f4f4f] font-medium">
                          <div className="flex items-center gap-[4px] max-w-[160px]">
                            <span className="flex-1 break-words leading-[1.4] text-[14px] line-clamp-2">{kpi.name}</span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                e.preventDefault();
                                handleKPIInfoClick(kpi.name, getKPIDescription(kpi.name));
                              }}
                              className="text-[#bdbdbd] hover:text-[#0095da] transition-colors flex-shrink-0"
                            >
                              <Info className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                        <td className="px-3 py-3 text-left text-[14px] text-gray-600">
                          {isCurrency ? `₹${kpi.target.toLocaleString()}` : kpi.target.toLocaleString()}
                        </td>
                        <td className={`px-3 py-3 text-left text-[12px] font-medium ${achievementColor}`}>
                          <div className="flex items-center gap-2">
                            <div className="w-5 h-5 shrink-0">
                              <AchievementProgress achievement={kpi.achievement} target={kpi.target} />
                            </div>
                            <span className="flex items-center gap-1 text-[14px]">
                              {isCurrency ? `₹${kpi.achievement.toLocaleString()}` : kpi.achievement.toLocaleString()} ({percentage}%)
                              {percentage > 0 && (
                                <span className="inline-block scale-75">
                                  <TrendUpIcon />
                                </span>
                              )}
                            </span>
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            
            {/* Show All KPIs Button */}
            {kpiData.length > 6 && (
              <div className="p-3 border-t border-gray-100 bg-gray-50">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    toggleCardExpansion(user.id);
                  }}
                  type="button"
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-[13px] font-medium text-[#0095da] hover:text-[#0086c4] transition-colors active:scale-95 touch-manipulation"
                >
                  {expandedCards.has(user.id) ? (
                    <>
                      <span>Show Less KPIs</span>
                      <ChevronUp className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      <span>Show All KPIs ({kpiData.length})</span>
                      <ChevronDown className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        );
      })}
      
      {filteredTeamData.length === 0 && (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <p className="text-gray-500 font-medium">No team members found</p>
          <p className="text-gray-400 text-sm mt-1">Try adjusting your filters</p>
        </div>
      )}
    </motion.div>
  );
};