import React, { useState } from 'react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';
import { TeamSelectionDrawer, AddMoveDrawer, RemarkDrawer } from './MoveDrawers';

interface MoveTask {
  id: string;
  text: string;
  assignedBy: string;
  date: string;
  status: 'pending' | 'attempted' | 'dismissed' | 'completed';
  remark?: string;
}

const INITIAL_MOVES: MoveTask[] = [
  {
    id: 'm1',
    text: 'Take stock of 7 Out of Stock SKUs immediately',
    assignedBy: 'Rajesh Kumar',
    date: '13Mar, 26',
    status: 'pending'
  },
  {
    id: 'm2',
    text: 'Take stock of 7 Out of Stock SKUs immediately',
    assignedBy: 'Rajesh Kumar',
    date: 'Today, 10:45 AM',
    status: 'pending'
  },
  {
    id: 'm3',
    text: 'Take stock of 7 Out of Stock SKUs immediately',
    assignedBy: 'Rajesh Kumar',
    date: 'Today, 10:45 AM',
    status: 'pending'
  }
];

function ActionButton({ icon, label, color, onClick, active }: { 
  icon: string | React.ReactNode, 
  label: string, 
  color: string, 
  onClick: () => void,
  active?: boolean 
}) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-1.5 px-2 py-1.5 rounded-[10px] transition-all active:scale-95 flex-1 justify-center ${active ? 'bg-gray-100' : 'bg-[#f9fafb] hover:bg-gray-50'}`}
    >
      {typeof icon === 'string' ? (
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 16 16">
          <path d={icon} stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3325" />
        </svg>
      ) : icon}
      <span className="text-[#4f4f4f] text-[11px] font-normal leading-tight whitespace-nowrap">{label}</span>
    </button>
  );
}

const MoveCard = React.forwardRef<HTMLDivElement, { move: MoveTask, onAction: (id: string, status: MoveTask['status']) => void }>(({ move, onAction }, ref) => {
  const isActed = move.remark !== undefined;

  const cardStyles = {
    completed: 'bg-[#edf4f0] border-[#8fd3ac]',
    dismissed: 'bg-[#f8f2f2] border-[#f1a7a7]',
    attempted: 'bg-[#f8f6f1] border-[#edd99a]',
    pending: 'bg-white border-[#e4e7eb]'
  }[move.status];

  const remarkBorderStyles = {
    completed: 'border-[#8fd3ac]',
    dismissed: 'border-[#f1a7a7]',
    attempted: 'border-[#edd99a]',
    pending: 'border-[#e4e7eb]'
  }[move.status];

  return (
    <motion.div 
      ref={ref}
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`rounded-[14px] border p-[13px] shadow-sm relative transition-colors duration-300 ${cardStyles}`}
    >
      <div className="mb-1">
        <p className="text-[#4f4f4f] text-[14px] font-medium leading-[19.6px] font-['Roboto',sans-serif]">
          {move.text}
        </p>
      </div>
      
      <div className="flex items-center gap-1.5 mb-4">
        <span className="text-[#828282] text-[12px]">By:</span>
        <span className="text-[#4f4f4f] text-[12px]">{move.assignedBy}</span>
        <span className="text-[#828282] opacity-30 mx-1">•</span>
        <span className="text-[#828282] text-[12px]">{move.date}</span>
      </div>

      {!isActed ? (
        <div className="flex items-center gap-1.5 w-full">
          <ActionButton 
            icon="M13.9913 9.99375C13.9913 10.3472 13.8509 10.6861 13.601 10.936C13.3511 11.1859 13.0122 11.3263 12.6588 11.3263H4.66375L1.99875 13.9913V3.33125C1.99875 2.97785 2.13914 2.63892 2.38903 2.38903C2.63892 2.13914 2.97785 1.99875 3.33125 1.99875H12.6588C13.0122 1.99875 13.3511 2.13914 13.601 2.38903C13.8509 2.63892 13.9913 2.97785 13.9913 3.33125V9.99375Z" 
            label="Attempted" 
            color="#E2B93B" 
            onClick={() => onAction(move.id, 'attempted')}
            active={move.status === 'attempted'}
          />
          <ActionButton 
            icon={
              <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                <path d="M11.9925 3.9975L3.9975 11.9925" stroke="#828282" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3325" />
                <path d="M3.9975 3.9975L11.9925 11.9925" stroke="#828282" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3325" />
              </svg>
            } 
            label="Dismissed" 
            color="#828282" 
            onClick={() => onAction(move.id, 'dismissed')}
            active={move.status === 'dismissed'}
          />
          <ActionButton 
            icon="M13.325 3.9975L5.99625 11.3263L2.665 7.995" 
            label="Completed" 
            color="#27AE60" 
            onClick={() => onAction(move.id, 'completed')}
            active={move.status === 'completed'}
          />
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className={`bg-white border-l-[2px] ${remarkBorderStyles} rounded-[10px] p-[8px] min-h-[50px]`}
        >
          <p className="text-[#4f4f4f] opacity-60 text-[10px] font-medium uppercase mb-1">Remark:</p>
          <p className="text-[#4f4f4f] text-[12px] font-medium leading-[18px]">{move.remark}</p>
        </motion.div>
      )}
    </motion.div>
  );
});

export default function PendingMoves({ maxVisible, hideDropdown, hideAddNew }: { maxVisible?: number; hideDropdown?: boolean; hideAddNew?: boolean } = {}) {
  const [moves, setMoves] = useState<MoveTask[]>(INITIAL_MOVES);
  const [viewMode, setViewMode] = useState('me');
  const [isTeamDrawerOpen, setIsTeamDrawerOpen] = useState(false);
  const [isAddMoveDrawerOpen, setIsAddMoveDrawerOpen] = useState(false);
  
  // Remark Drawer State
  const [isRemarkDrawerOpen, setIsRemarkDrawerOpen] = useState(false);
  const [activeTaskAction, setActiveTaskAction] = useState<{ id: string, status: MoveTask['status'] } | null>(null);

  const selectedMemberName = viewMode === 'me' ? 'Me' : 
    (viewMode === 'rajesh' ? 'Rajesh' : (viewMode === 'vibhor' ? 'Vibhor' : 'Amit'));

  const handleActionClick = (id: string, status: MoveTask['status']) => {
    setActiveTaskAction({ id, status });
    setIsRemarkDrawerOpen(true);
  };

  const handleRemarkSubmit = (remark: string) => {
    if (!activeTaskAction) return;

    setMoves(prev => prev.map(m => 
      m.id === activeTaskAction.id 
        ? { ...m, status: activeTaskAction.status, remark } 
        : m
    ));

    const statusLabels = {
      completed: 'Completed',
      dismissed: 'Dismissed',
      attempted: 'Attempted',
      pending: 'Pending'
    };

    toast.success(`Move marked as ${statusLabels[activeTaskAction.status]} with remark`);
    setActiveTaskAction(null);
  };

  const handleAddMove = (newMove: any) => {
    const task: MoveTask = {
      id: Math.random().toString(36).substr(2, 9),
      text: newMove.text,
      assignedBy: newMove.assignedBy,
      date: newMove.date,
      status: 'pending'
    };
    setMoves(prev => [task, ...prev]);
    toast.success('New move created successfully');
  };

  const actedCount = moves.filter(m => m.remark !== undefined).length;

  return (
    <div className={`bg-[#f8f6f1] rounded-[16px] border border-[#e4e7eb] p-4 flex flex-col w-full h-full ${hideAddNew ? '' : 'min-h-[500px]'} ${hideAddNew ? 'gap-3' : 'gap-4'}`} data-name="Container">
      {/* Header */}
      <div className="flex items-center justify-between w-full h-[24px]">
        <div className="flex items-center">
          <span className="text-[#828282] text-[18px] font-medium font-['Roboto',sans-serif]">Pending Moves for&nbsp;</span>
          {hideDropdown ? (
            <span className="text-[#4f4f4f] text-[18px] font-medium font-['Roboto',sans-serif]">{selectedMemberName}</span>
          ) : (
            <button
              onClick={() => setIsTeamDrawerOpen(true)}
              className="flex items-center gap-1 py-0.5 rounded hover:bg-black/5 transition-colors group relative"
            >
              <span className="text-[#4f4f4f] text-[18px] font-medium font-['Roboto',sans-serif]">{selectedMemberName}</span>
              <div className={`transition-transform duration-200 ${isTeamDrawerOpen ? 'rotate-180' : ''}`}>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </button>
          )}
        </div>

        <div className="flex items-center gap-1 cursor-pointer hover:bg-black/5 px-2 py-1 rounded transition-colors group">
          <span className="text-[#4f4f4f] text-[14px] font-medium font-['Roboto',sans-serif]">{Math.min(actedCount, maxVisible ?? moves.length)}/{maxVisible ?? moves.length}</span>
          <svg className="w-6 h-6 transition-transform group-active:translate-x-1" fill="none" viewBox="0 0 24 24">
            <path d="M8.99817 17.9963L14.997 11.9976L8.99817 5.99878" stroke="#4F4F4F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>

      {/* Task List */}
      <div className="flex flex-col gap-4 overflow-y-auto no-scrollbar">
        <AnimatePresence mode="popLayout">
          {(maxVisible ? moves.slice(0, maxVisible) : moves).map(move => (
            <MoveCard key={move.id} move={move} onAction={handleActionClick} />
          ))}
        </AnimatePresence>
      </div>

      {/* Footer / Add New */}
      {!hideAddNew && (
        <button
          onClick={() => setIsAddMoveDrawerOpen(true)}
          className="bg-white h-[44px] rounded-[10px] border border-[#edd99a] flex items-center justify-center transition-all hover:bg-gray-50 active:scale-[0.98] shadow-sm mt-auto"
        >
          <span className="text-[#4f4f4f] text-[14px] font-medium font-['Roboto',sans-serif]">+ Add New</span>
        </button>
      )}

      {/* Drawers */}
      <TeamSelectionDrawer 
        isOpen={isTeamDrawerOpen} 
        onClose={() => setIsTeamDrawerOpen(false)}
        onSelect={setViewMode}
        selectedId={viewMode}
      />
      <AddMoveDrawer 
        isOpen={isAddMoveDrawerOpen}
        onClose={() => setIsAddMoveDrawerOpen(false)}
        onAdd={handleAddMove}
      />
      <RemarkDrawer 
        isOpen={isRemarkDrawerOpen}
        onClose={() => setIsRemarkDrawerOpen(false)}
        onSubmit={handleRemarkSubmit}
        status={activeTaskAction?.status || 'pending'}
      />
    </div>
  );
}
