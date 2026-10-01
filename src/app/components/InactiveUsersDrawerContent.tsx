import React from 'react';
import { Check } from 'lucide-react';

interface InactiveUsersDrawerContentProps {
  currentActiveUsersData: {
    selectedUser: any;
    activeUsers: string;
  } | null;
}

export const InactiveUsersDrawerContent: React.FC<InactiveUsersDrawerContentProps> = ({
  currentActiveUsersData
}) => {
  if (!currentActiveUsersData) {
    return null;
  }

  // Parse the Active Members metric (e.g., "8/10" means 8 active, 2 inactive)
  const [activeCount, totalCount] = currentActiveUsersData.activeUsers.split('/').map(Number);
  const inactiveCount = totalCount - activeCount;
  
  // If all users are active
  if (inactiveCount === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <Check className="w-8 h-8 text-green-500" />
        </div>
        <p className="text-[#4f4f4f] font-medium">All users are active!</p>
        <p className="text-[#828282] text-[12px] mt-1">Everyone has been active during this period</p>
      </div>
    );
  }
  
  // Get the selected user's team members
  const teamMembers = currentActiveUsersData.selectedUser.teamMembers || [];
  
  // Create realistic inactive users - use deterministic approach for consistency
  const inactiveUsers = teamMembers.slice(0, inactiveCount).map((member: any, index: number) => {
    // Generate realistic "days ago" based on index for variety
    const daysAgo = [2, 3, 5, 7, 4, 6, 8, 9][index % 8]; // Rotate through realistic values
    return {
      ...member,
      inactiveTime: `${daysAgo} days ago`
    };
  });
  
  return (
    <>
      {inactiveUsers.map((user: any, index: number) => {
        return (
          <div
            key={`inactive-${user.id}-${index}`}
            className="bg-white rounded-[10px] border border-[#e4e7eb] p-4 shadow-sm"
          >
            <div className="flex items-start gap-3">
              {/* Avatar */}
              <div className="relative w-[50px] h-[50px] shrink-0">
                <img 
                  src={user.image} 
                  alt={user.name}
                  className="w-full h-full rounded-full object-cover border border-[#e4e7eb]"
                />
              </div>
              
              {/* User Info */}
              <div className="flex-1 min-w-0">
                <h3 className="text-[#4f4f4f] text-[14px] font-medium truncate">
                  {user.name}
                </h3>
                <p className="text-[#828282] text-[12px] mb-2">
                  {user.role}
                </p>
                <div className="flex items-center gap-1 text-[14px]">
                  <span className="text-[#828282]">Active:</span>
                  <span className="text-[#EB5757]">{user.inactiveTime}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};