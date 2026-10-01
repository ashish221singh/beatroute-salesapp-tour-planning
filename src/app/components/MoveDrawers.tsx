import React, { useState } from 'react';
import { Drawer } from 'vaul';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Check, X, MessageSquare, AlertCircle } from 'lucide-react';

// Assets for Team Selection (extracted from PrimitiveDiv)
import imgRajesh from "figma:asset/9bbdfb06a5eae3ca01387e38cee556cb0ba93eb3.png";
import imgVibhor from "figma:asset/8f649ffb9509e27c1a5cfa2575f93e2a1f744127.png";
import imgAmit from "figma:asset/0d5da6ab018faf09b0940ac3e0ab4d6d514c431f.png";

const TEAM_MEMBERS = [
  { id: 'me', name: 'Me', role: 'Area Manager', image: imgRajesh },
  { id: 'rajesh', name: 'Rajesh Kumar', role: 'Area Sales Manager', image: imgRajesh },
  { id: 'vibhor', name: 'Vibhor', role: 'Sales Rep', image: imgVibhor },
  { id: 'amit', name: 'Amit Shah', role: 'Sales Executive', image: imgAmit },
];

export function TeamSelectionDrawer({ 
  isOpen, 
  onClose, 
  onSelect, 
  selectedId 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onSelect: (id: string) => void; 
  selectedId: string;
}) {
  return (
    <Drawer.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40 z-50" />
        <Drawer.Content className="bg-white flex flex-col rounded-t-[20px] h-auto max-h-[85vh] fixed bottom-0 left-0 right-0 z-50 outline-none">
          <div className="mx-auto w-12 h-1.5 flex-shrink-0 rounded-full bg-[#ececf0] mt-4 mb-2" />
          
          <div className="px-4 py-4 border-b border-[#f3f4f6]">
            <Drawer.Title className="text-[18px] font-medium text-center text-[#4f4f4f]">Select Team Member</Drawer.Title>
            <Drawer.Description className="sr-only">Select a member from your field team to view their specific moves and performance metrics.</Drawer.Description>
          </div>

          <div className="p-4 flex flex-col gap-3 overflow-y-auto">
            {TEAM_MEMBERS.map((member) => (
              <button
                key={member.id}
                onClick={() => {
                  onSelect(member.id);
                  onClose();
                }}
                className={`flex items-center justify-between p-3 rounded-[14px] border transition-all ${
                  selectedId === member.id 
                    ? 'bg-[#f0f9ff] border-[#0095da]' 
                    : 'bg-white border-[#e4e7eb]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-[40px] h-[40px] rounded-full overflow-hidden">
                    <ImageWithFallback src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col items-start text-left">
                    <span className="text-[14px] font-bold text-[#4f4f4f]">{member.name}</span>
                    <span className="text-[12px] text-[#828282]">{member.role}</span>
                  </div>
                </div>
                
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                  selectedId === member.id ? 'bg-[#0095da] border-[#0095da]' : 'border-[#bdbdbd]'
                }`}>
                  {selectedId === member.id && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
              </button>
            ))}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

export function AddMoveDrawer({ 
  isOpen, 
  onClose, 
  onAdd 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onAdd: (move: any) => void;
}) {
  const [desc, setDesc] = useState('');
  const [selectedMember, setSelectedMember] = useState(TEAM_MEMBERS[1].id);

  const handleCreate = () => {
    if (!desc) {
      toast.error('Please describe your move');
      return;
    }
    onAdd({
      text: desc,
      assignedBy: TEAM_MEMBERS.find(m => m.id === selectedMember)?.name || 'Me',
      date: 'Today, Just now',
    });
    setDesc('');
    onClose();
  };

  return (
    <Drawer.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40 z-50" />
        <Drawer.Content className="bg-white flex flex-col rounded-t-[20px] h-auto max-h-[90vh] fixed bottom-0 left-0 right-0 z-50 outline-none">
          <div className="mx-auto w-12 h-1.5 flex-shrink-0 rounded-full bg-[#ececf0] mt-4 mb-2" />
          
          <div className="px-4 py-4 border-b border-[#f3f4f6]">
            <Drawer.Title className="text-[18px] font-medium text-center text-[#4f4f4f]">Add New Move</Drawer.Title>
            <Drawer.Description className="sr-only">Create a new field task or move and assign it to a team member for execution.</Drawer.Description>
          </div>

          <div className="p-4 flex flex-col gap-6 overflow-y-auto pb-10">
            {/* Description */}
            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-medium text-[#828282]">Describe your move</label>
              <div className="relative">
                <textarea 
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="e.g. Discuss new product launch, collect pending payment..."
                  className="w-full h-[110px] bg-[#f8f9fa] rounded-[14px] border border-[#e4e7eb] p-4 text-[14px] outline-none focus:border-[#0095da] transition-colors resize-none"
                />
                <button className="absolute right-4 bottom-4 text-[#4f4f4f]">
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
                    <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Team Selection inside Add Move */}
            <div className="flex flex-col gap-3">
              <label className="text-[14px] font-medium text-[#828282]">Assign to Team Member</label>
              <div className="flex flex-col gap-2">
                {TEAM_MEMBERS.slice(1).map((member) => (
                  <button
                    key={member.id}
                    onClick={() => setSelectedMember(member.id)}
                    className={`flex items-center justify-between p-3 rounded-[14px] border transition-all ${
                      selectedMember === member.id 
                        ? 'bg-[#f0f9ff] border-[#0095da]' 
                        : 'bg-white border-[#e4e7eb]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-[40px] h-[40px] rounded-full overflow-hidden">
                        <ImageWithFallback src={member.image} alt={member.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col items-start text-left">
                        <span className="text-[14px] font-bold text-[#4f4f4f]">{member.name}</span>
                        <span className="text-[12px] text-[#828282]">{member.role}</span>
                      </div>
                    </div>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                      selectedMember === member.id ? 'bg-[#0095da] border-[#0095da]' : 'border-[#bdbdbd]'
                    }`}>
                      {selectedMember === member.id && <div className="w-2 h-2 rounded-full bg-white" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={handleCreate}
              className="w-full bg-[#0095da] h-[56px] rounded-[14px] text-white font-bold text-[16px] shadow-lg active:scale-[0.98] transition-all"
            >
              Create Move
            </button>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

export function RemarkDrawer({ 
  isOpen, 
  onClose, 
  onSubmit, 
  status 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onSubmit: (remark: string) => void;
  status: 'attempted' | 'dismissed' | 'completed' | 'pending';
}) {
  const [remark, setRemark] = useState('');

  const config = {
    completed: {
      title: 'Completing this Move?',
      text: 'Complete',
      icon: <Check className="w-5 h-5 text-[#27AE60]" />,
      iconBg: 'bg-[#f0f9f4]',
      buttonBg: 'bg-[#0094dd]'
    },
    dismissed: {
      title: 'Skipping this Move?',
      text: 'Dismiss',
      icon: <X className="w-5 h-5 text-[#828282]" />,
      iconBg: 'bg-[#f9fafb]',
      buttonBg: 'bg-[#0094dd]'
    },
    attempted: {
      title: 'Attempted this Move?',
      text: 'Attempted',
      icon: <AlertCircle className="w-5 h-5 text-[#E2B93B]" />,
      iconBg: 'bg-[#fdf9f0]',
      buttonBg: 'bg-[#0094dd]'
    },
    pending: {
      title: 'Update Move?',
      text: 'Update',
      icon: <MessageSquare className="w-5 h-5 text-[#4f4f4f]" />,
      iconBg: 'bg-gray-100',
      buttonBg: 'bg-[#0094dd]'
    }
  }[status] || {
    title: 'Update Move?',
    text: 'Update',
    icon: <MessageSquare className="w-5 h-5 text-[#4f4f4f]" />,
    iconBg: 'bg-gray-100',
    buttonBg: 'bg-[#0094dd]'
  };

  const handleSubmit = () => {
    if (!remark) {
      toast.error('Please provide a remark');
      return;
    }
    onSubmit(remark);
    setRemark('');
    onClose();
  };

  return (
    <Drawer.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40 z-50" />
        <Drawer.Content className="bg-white flex flex-col rounded-t-[20px] h-auto max-h-[90vh] fixed bottom-0 left-0 right-0 z-50 outline-none">
          <div className="mx-auto w-12 h-1.5 flex-shrink-0 rounded-full bg-[#ececf0] mt-4 mb-2" />
          
          <div className="px-4 py-6 border-b border-[#f3f4f6] flex flex-col items-center gap-3">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${config.iconBg}`}>
              {config.icon}
            </div>
            <Drawer.Title className="text-[18px] font-bold text-[#4f4f4f] text-center">{config.title}</Drawer.Title>
            <Drawer.Description className="text-[14px] text-[#828282] text-center px-4">
              Please provide a brief remark before marking this move as <span className="font-medium text-[#4f4f4f]">{config.text}</span>.
            </Drawer.Description>
          </div>

          <div className="p-4 flex flex-col gap-6 pb-10">
            <div className="relative">
              <textarea 
                value={remark}
                onChange={(e) => setRemark(e.target.value)}
                placeholder="e.g. Stock updated, Shelf cleaned, Manager was busy..."
                className="w-full h-[120px] bg-[#f8f9fa] rounded-[14px] border border-[#e4e7eb] p-4 text-[14px] outline-none focus:border-[#0095da] transition-colors resize-none"
              />
            </div>

            <div className="flex gap-3">
              <button 
                onClick={onClose}
                className="flex-1 h-[54px] rounded-[14px] border border-[#e4e7eb] text-[#4f4f4f] font-medium text-[16px] active:scale-[0.98] transition-all bg-[#f9fafb]"
              >
                Cancel
              </button>
              <button 
                onClick={handleSubmit}
                className={`flex-1 ${config.buttonBg} h-[54px] rounded-[14px] text-white font-medium text-[16px] shadow-lg active:scale-[0.98] transition-all`}
              >
                Submit
              </button>
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
