import React, { useState, useEffect } from 'react';
import { ArrowLeft, Search, Check, ChevronRight, Users, X } from 'lucide-react';
import { ResponsiveModal, ResponsiveModalContent, ResponsiveModalHeader, ResponsiveModalTitle, ResponsiveModalTrigger, ResponsiveModalFooter, ResponsiveModalDescription, ResponsiveModalClose } from "./ui/responsive-modal";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from 'motion/react';
import { type TeamMember } from './teamHierarchyData';
import { toast } from 'sonner';
import { useMediaQuery } from '../hooks/use-media-query';

interface TeamSelectionDrawerProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  rootUser: TeamMember; // The true root of the hierarchy (e.g., Kaushal Sharma)
  currentUser: TeamMember; // The currently selected user in the main view
  onSelectTeam: (member: TeamMember) => void;
  trigger?: React.ReactNode;
}

export function TeamSelectionDrawer({ 
  isOpen, 
  onOpenChange, 
  rootUser,
  currentUser, 
  onSelectTeam,
  trigger 
}: TeamSelectionDrawerProps) {
  // Guard against undefined values
  if (!rootUser || !currentUser) {
    return null;
  }

  // Navigation Stack: [Root, ...path to current]
  // The last item in the stack is the one currently displayed at the top
  const [navStack, setNavStack] = useState<TeamMember[]>([currentUser]);
  
  // The currently "viewed" leader (top of the drawer)
  const activeLeader = navStack[navStack.length - 1];
  
  // The member currently selected via Radio Button (can be anyone in the list or the leader)
  const [selectedMemberId, setSelectedMemberId] = useState<string>(currentUser.id.toString());
  const [selectedMember, setSelectedMember] = useState<TeamMember>(currentUser);

  const [searchQuery, setSearchQuery] = useState('');
  
  // Animation state for transitions
  const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('left');

  const isDesktop = useMediaQuery("(min-width: 768px)");

  // Reset stack when drawer opens/closes or currentUser changes
  useEffect(() => {
    if (isOpen) {
      // If currentUser is the root, start with just root
      // Otherwise, start with [root, currentUser] to show the back button
      if (currentUser.id === rootUser.id) {
        setNavStack([rootUser]);
      } else {
        setNavStack([rootUser, currentUser]);
      }
      setSelectedMemberId(currentUser.id.toString());
      setSelectedMember(currentUser);
      setSearchQuery('');
    }
  }, [isOpen, currentUser, rootUser]);

  const handleDrillDown = (member: TeamMember) => {
    setNavStack(prev => [...prev, member]);
    setSearchQuery(''); // Clear search on navigation
    // Auto-select the member we're drilling into
    setSelectedMemberId(member.id.toString());
    setSelectedMember(member);
    setSlideDirection('right');
  };

  const handleBackToRoot = () => {
    setNavStack([rootUser]);
    setSearchQuery('');
    // Auto-select the root user when navigating back to root
    setSelectedMemberId(rootUser.id.toString());
    setSelectedMember(rootUser);
    setSlideDirection('left');
  };

  const handleSelection = (member: TeamMember) => {
    setSelectedMemberId(member.id.toString());
    setSelectedMember(member);
  };

  const filteredTeamMembers = (activeLeader.teamMembers || []).filter(member => 
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ResponsiveModal open={isOpen} onOpenChange={onOpenChange}>
      {trigger && <ResponsiveModalTrigger asChild>{trigger}</ResponsiveModalTrigger>}
      <ResponsiveModalContent className={isDesktop ? "max-h-[85vh] flex flex-col p-0" : "h-[85vh] flex flex-col rounded-t-[20px] p-0"}>
        
        {/* Header */}
        <div className="relative border-b border-[#E4E7EB] shrink-0">
            <div className="flex items-center h-[60px] px-4">
                {navStack.length > 1 && (
                    <button 
                        onClick={handleBackToRoot}
                        className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 text-[#4f4f4f]" />
                    </button>
                )}
                <ResponsiveModalTitle className={`text-[18px] font-medium text-[#4f4f4f] ${navStack.length > 1 ? 'ml-2' : ''}`}>
                    Select Team
                </ResponsiveModalTitle>
                {navStack.length <= 1 && (
                    <ResponsiveModalClose className="ml-auto p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <span className="sr-only">Close</span>
                        <X className="w-5 h-5 text-[#828282]" />
                    </ResponsiveModalClose>
                )}
            </div>
            <ResponsiveModalDescription className="sr-only">Select a team member to view their performance</ResponsiveModalDescription>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-hidden flex flex-col bg-white">
            
            {/* Top Section: Active Leader */}
            <div className="px-5 py-4 bg-white">
                <div 
                    className="flex items-start gap-4 cursor-pointer"
                    onClick={() => handleSelection(activeLeader)}
                >
                    <div className="relative flex items-center justify-center shrink-0 pt-6">
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                            selectedMemberId === activeLeader.id.toString()
                            ? 'border-[#0095DA] bg-white' 
                            : 'border-[#828282] border-opacity-40'
                        }`}>
                            {selectedMemberId === activeLeader.id.toString() && (
                                <div className="w-2.5 h-2.5 rounded-full bg-[#0095DA]" />
                            )}
                        </div>
                    </div>
                    
                    <div className="relative shrink-0">
                         <div className="w-[70px] h-[70px] rounded-full overflow-hidden border border-[#E4E7EB] bg-gray-50">
                            <img src={activeLeader.image} alt={activeLeader.name} className="w-full h-full object-cover" />
                         </div>
                    </div>

                    <div className="flex-1">
                        <h3 className="text-[16px] font-medium text-[#4f4f4f] leading-[1.2]">{activeLeader.name}</h3>
                        <p className="text-[12px] text-[#828282] font-normal mt-1">{activeLeader.role}</p>
                    </div>
                </div>
            </div>

            {/* Search Bar */}
            <div className="px-5 pb-2">
                <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#BDBDBD]">
                         <Search className="w-4 h-4" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search Name..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full h-[44px] bg-[#FCFCFC] border border-[#E4E7EB] rounded-[10px] pl-10 pr-4 text-[14px] text-[#4f4f4f] placeholder:text-[#BDBDBD] focus:outline-none focus:border-[#0095DA] transition-colors"
                    />
                </div>
            </div>

            {/* Team List */}
            <AnimatePresence mode="wait">
                <motion.div 
                    key={activeLeader.id}
                    initial={{ opacity: 0, x: slideDirection === 'right' ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: slideDirection === 'right' ? -20 : 20 }}
                    transition={{ duration: 0.2, ease: 'easeInOut' }}
                    className="flex-1 overflow-y-auto px-5 py-2 space-y-4"
                >
                {filteredTeamMembers.length > 0 ? (
                    filteredTeamMembers.map((member) => (
                        <div key={member.id} className="flex items-start justify-between group border-b border-[#E4E7EB] pb-4 last:border-0 last:pb-0">
                            <div 
                                className="flex items-start gap-4 flex-1 cursor-pointer"
                                onClick={() => {
                                    // If member has a team, drill down to their view
                                    if (member.teamMembers && member.teamMembers.length > 0) {
                                        handleDrillDown(member);
                                    } else {
                                        // Otherwise just select them
                                        handleSelection(member);
                                    }
                                }}
                            >
                                <div className="relative flex items-center justify-center shrink-0 pt-6">
                                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                                        selectedMemberId === member.id.toString()
                                        ? 'border-[#0095DA] bg-white' 
                                        : 'border-[#828282] border-opacity-40'
                                    }`}>
                                        {selectedMemberId === member.id.toString() && (
                                            <div className="w-2.5 h-2.5 rounded-full bg-[#0095DA]" />
                                        )}
                                    </div>
                                </div>
                                
                                <div className="w-[70px] h-[70px] rounded-full overflow-hidden border border-[#E4E7EB] bg-gray-50 shrink-0">
                                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <h3 className="text-[16px] font-medium text-[#4f4f4f] leading-[1.2] truncate">{member.name}</h3>
                                    <p className="text-[12px] text-[#828282] font-normal mt-1 truncate">{member.role}</p>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center py-8 text-center text-[#828282]">
                        <p className="text-[14px]">No team members found</p>
                    </div>
                )}
                
                {/* Spacer for bottom button */}
                <div className="h-20" />
                </motion.div>
            </AnimatePresence>
        </div>

        {/* Footer Action */}
        <div className="absolute bottom-0 left-0 right-0 bg-white p-4 border-t border-[#E4E7EB]">
            <Button 
                onClick={() => {
                    // Check if we're already viewing this user's team
                    if (selectedMember.id === currentUser.id) {
                        toast.info(`Already viewing ${selectedMember.name}'s team`);
                        onOpenChange(false); // Close drawer and keep current view
                        return;
                    }
                    onSelectTeam(selectedMember);
                    onOpenChange(false);
                }}
                className="w-full h-[50px] bg-[#0095DA] hover:bg-[#0086C9] text-white text-[16px] font-medium rounded-[10px]"
            >
                Proceed
            </Button>
        </div>

      </ResponsiveModalContent>
    </ResponsiveModal>
  );
}