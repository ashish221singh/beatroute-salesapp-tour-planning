// Temporary file to test Incentives content
import React from 'react';
import { ActivityUserCard } from './ActivityUserCard';
import { Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const IncentivesContent = ({ filteredTeamData, selectedUserId, getDisplayData, getDateMultiplier, currentFilters, handleUserSelect, handleShowProfile }: any) => {
  return (
    <AnimatePresence mode="wait">
        <motion.div
            key={`incentives-${selectedUserId}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="flex flex-col gap-4"
        >
          {filteredTeamData.map((user: any, index: number) => {
               const baseData = getDisplayData(user);
               const multiplier = getDateMultiplier(currentFilters.dateLabel);
               
               const target = Math.max(1000, Math.floor(baseData.target * 8.33 * multiplier));
               const achievement = Math.max(0, Math.floor(baseData.achievement * 8.33 * multiplier));
               const percent = Math.round((achievement / target) * 100) || 0;

              return (
                  <ActivityUserCard 
                     key={`incentive-${user.id}`}
                     name={user.name}
                     role={user.role}
                     activeTime={user.activeTime}
                     rank={user.leaderboardRank ? Math.min(user.leaderboardRank, 99) : undefined}
                     stats={{
                         scheduledCalls: { value: '0', percentage: '0%' },
                         totalCalls: 0,
                         activeUsers: '0'
                     }}
                     image={user.image}
                     isSelf={user.id === selectedUserId}
                     onClick={() => handleUserSelect(user, 'incentives')}
                     onShowProfile={() => handleShowProfile(user)}
                     showIncentiveMode={true}
                     target={target}
                     achievement={achievement}
                     percentage={`${percent}%`}
                     isCurrency={true}
                     showCustomerActivities={false}
                  />
              );
          })}

          {filteredTeamData.length === 0 && (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                      <Search className="w-8 h-8 text-gray-300" />
                  </div>
                  <p className="text-gray-500 font-medium">No team members found</p>
                  <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filters</p>
              </div>
          )}
          </motion.div>
      </AnimatePresence>
  );
};