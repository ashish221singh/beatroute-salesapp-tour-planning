import React from 'react';
import { X } from 'lucide-react';
import { motion } from 'motion/react';
import userImage from "figma:asset/c7877bd19c9fe2c15eb7a3a98c7635acbd0b7aff.png";

interface UserProfileProps {
  user: {
    name: string;
    role: string;
    image?: string;
  };
  onBack: () => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ user, onBack }) => {
  return (
    <motion.div 
      className="fixed inset-0 bg-white z-[100] flex flex-col sm:relative sm:inset-auto sm:h-full sm:rounded-[20px] overflow-hidden"
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* Header */}
      <header className="h-[54px] shrink-0 bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center px-4 z-50 relative">
        <button 
          onClick={onBack} 
          className="p-1 -ml-1 hover:bg-gray-100 active:bg-gray-200 active:scale-95 rounded-full transition-all touch-manipulation"
        >
          <X className="w-6 h-6 text-[#505D72]" />
        </button>
        <h1 className="font-medium text-[#4f4f4f] text-[14px] ml-4">User Profile</h1>
      </header>

      {/* Profile Content */}
      <div className="flex-1 overflow-y-auto">
        {/* User Header */}
        <div className="bg-gradient-to-b from-[#f8f9fa] to-white px-6 pt-8 pb-6">
          <div className="flex flex-col items-center">
            <div className="w-[100px] h-[100px] rounded-full overflow-hidden border-4 border-white shadow-lg mb-4">
              <img 
                src={user.image || userImage} 
                alt={user.name} 
                className="w-full h-full object-cover" 
              />
            </div>
            <h2 className="text-[#4f4f4f] text-[20px] font-semibold">{user.name}</h2>
            <p className="text-[#828282] text-[14px] mt-1">{user.role}</p>
          </div>
        </div>

        {/* Profile Sections */}
        <div className="px-6 py-6 space-y-4">
          <div className="bg-white border border-[#e4e7eb] rounded-[12px] p-6">
            <p className="text-[#828282] text-[14px] text-center leading-relaxed">
              You can view user's <span className="text-[#4f4f4f] font-medium">Medals</span>, <span className="text-[#4f4f4f] font-medium">Leaderboard Position</span>, <span className="text-[#4f4f4f] font-medium">Schedules</span>, and other profile details here.
            </p>
          </div>

          {/* Placeholder sections */}
          <div className="space-y-3">
            <div className="bg-[#f8f9fa] rounded-[10px] p-4 border border-[#e4e7eb]">
              <h3 className="text-[#4f4f4f] font-medium text-[14px] mb-1">🏅 Medals</h3>
              <p className="text-[#828282] text-[12px]">Achievement medals will appear here</p>
            </div>

            <div className="bg-[#f8f9fa] rounded-[10px] p-4 border border-[#e4e7eb]">
              <h3 className="text-[#4f4f4f] font-medium text-[14px] mb-1">🏆 Leaderboard Position</h3>
              <p className="text-[#828282] text-[12px]">Current ranking and performance metrics</p>
            </div>

            <div className="bg-[#f8f9fa] rounded-[10px] p-4 border border-[#e4e7eb]">
              <h3 className="text-[#4f4f4f] font-medium text-[14px] mb-1">📅 Schedules</h3>
              <p className="text-[#828282] text-[12px]">Upcoming meetings and tasks</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
