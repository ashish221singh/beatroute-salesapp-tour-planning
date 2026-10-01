import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Phone, MapPin, Star, MoreVertical, Edit, Store, X, ListChecks, Users, Stethoscope, ShoppingBag, Building2, CheckCircle2, Slash, Package, Check, AlertCircle, MessageSquare, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { CustomerActionSheet } from './CustomerActionSheet';
import { CustomerActivityHistoryPage } from './CustomerActivityHistoryPage';
import { CustomerStockPage } from './CustomerStockPage';
import Frame2609367 from '../../imports/Frame2609367';
import { AvailableAssetsPage } from './AvailableAssetsPage';
import PendingMoves from './PendingMoves';
import { ResponsiveModal, ResponsiveModalContent, ResponsiveModalHeader, ResponsiveModalTitle } from "./ui/responsive-modal";

interface StockTask {
  id: string;
  text: string;
  type: 'stock' | 'pitch' | 'merchandising';
  status?: 'idle' | 'done' | 'discarded' | 'attempted';
  remark?: string;
}

const INITIAL_TASKS: StockTask[] = [
  { id: 't1', text: 'Take stock of 7 Out of Stock SKUs immediately', type: 'stock', status: 'idle' },
  { id: 't2', text: 'Pitch the new Premium Whiskey variants (Aged 12Y)', type: 'pitch', status: 'idle' },
  { id: 't3', text: 'Ensure Heineken shelf placement is at eye-level', type: 'merchandising', status: 'idle' },
  { id: 't4', text: 'Check temperature of main cooling unit for Beers', type: 'merchandising', status: 'idle' },
  { id: 't5', text: 'Pitch 3 new Craft Gin variants to the outlet manager', type: 'pitch', status: 'idle' },
  { id: 't6', text: 'Update promotional table displays for the weekend', type: 'merchandising', status: 'idle' },
];

const EXAMPLE_MOVES_POPUP = [
  {
    id: 'pm1',
    header: 'Take stock of 7 Out of Stock SKUs immediately',
    description: 'Ensure all premium whiskeys are aligned to the front of the shelf and facing forward.',
    assignedBy: 'Rajesh Kumar',
    date: '13Mar, 26'
  },
  {
    id: 'pm2',
    header: 'Shelf Alignment Update',
    description: 'Verify the shelf positioning for the new summer launch campaign and update POS.',
    assignedBy: 'Vibhor Singh',
    date: 'Today, 10:45 AM'
  },
  {
    id: 'pm3',
    header: 'POS Material Audit',
    description: 'Check if all promotional material is correctly placed and visible in the main aisle.',
    assignedBy: 'Amit Sharma',
    date: 'Today, 11:30 AM'
  }
];

const TaskItem = ({ task, onDone, onDiscard, onAttempt }: { 
  task: StockTask; 
  onDone: (id: string) => void; 
  onDiscard: (id: string) => void;
  onAttempt: (id: string) => void;
}) => {
  const status = task.status || 'idle';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ 
        opacity: status === 'discarded' ? 0.6 : 1,
        x: 0,
        backgroundColor: 
          status === 'done' ? 'rgba(39, 174, 96, 0.08)' : 
          status === 'discarded' ? 'rgba(242, 242, 242, 0.5)' : 
          status === 'attempted' ? 'rgba(0, 149, 218, 0.04)' :
          'rgba(255, 255, 255, 1)',
        filter: status === 'discarded' ? 'grayscale(1)' : 'grayscale(0)',
      }}
      className={`flex flex-col p-3 mb-2 rounded-xl border transition-all duration-300 ${
        status === 'done' ? 'border-[#27AE60]/30 shadow-none' : 
        status === 'discarded' ? 'border-gray-200/50 shadow-none' : 
        status === 'attempted' ? 'border-[#0095DA]/30 shadow-sm' :
        'border-[#e4e7eb] shadow-sm'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1 flex-1 min-w-0">
          <p className={`font-medium leading-[1.4] line-clamp-2 transition-all duration-300 ${ 
            status === 'done' ? 'text-[#27AE60] line-through opacity-70' : 
            status === 'discarded' ? 'text-[#828282] italic' : 
            status === 'attempted' ? 'text-[#0095DA]' :
            'text-[#4f4f4f]' 
          } text-[14px]`}>
            {task.text}
          </p>
          <div className="flex items-center gap-1.5 text-[11px] text-[#828282] font-medium">
            <span className="text-[#4f4f4f] font-bold text-[12px]">By: {(task as any).assignedBy || 'Rajesh Kumar'}</span>
            <span className="opacity-30">•</span>
            <span className="text-[12px]">{(task as any).createdAt ? format(new Date((task as any).createdAt), 'MMM d, h:mm a') : 'Today, 10:45 AM'}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-1 ml-2 shrink-0">
          <AnimatePresence mode="wait">
            {(status === 'idle' || status === 'attempted') ? (
              <motion.div key="actions" className="flex items-center gap-1.5" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}>
                <button 
                  onClick={() => onDiscard(task.id)}
                  className="p-1.5 hover:bg-red-50 rounded-lg text-[#828282] active:scale-90 transition-all"
                  title="Discard"
                >
                  <X className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => onAttempt(task.id)}
                  className={`p-1.5 rounded-lg active:scale-90 transition-all ${status === 'attempted' ? 'bg-[#0095DA]/20 text-[#0095DA]' : 'hover:bg-[#0095DA]/10 text-[#0095DA]'}`}
                  title="Mark Attempted"
                >
                  <MessageSquare className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => onDone(task.id)}
                  className="p-1.5 hover:bg-[#27AE60]/10 rounded-lg text-[#27AE60] active:scale-90 transition-all"
                  title="Mark Done"
                >
                  <Check className="w-4 h-4" />
                </button>
              </motion.div>
            ) : status === 'done' ? (
              <motion.div 
                key="done-status"
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                className="text-[#27AE60] px-1"
              >
                <CheckCircle2 className="w-5 h-5" />
              </motion.div>
            ) : (
              <motion.div 
                key="discarded-status"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-[#828282] px-1"
              >
                <Slash className="w-4 h-4" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {task.remark && (
        <div className={`mt-2 p-2 rounded-lg text-[12px] italic ${
          status === 'done' ? 'bg-[#27AE60]/5 text-[#27AE60] border-[#27AE60]' : 
          status === 'attempted' ? 'bg-[#0095DA]/5 text-[#0095DA] border-[#0095DA]' :
          'bg-gray-100 text-[#828282] border-gray-300'
        } border-l-2`}>
          <span className="font-bold uppercase text-[10px] block mb-0.5 opacity-60">
            {status === 'attempted' ? 'Attempt Remark:' : 'Remark:'}
          </span>
          {task.remark}
        </div>
      )}
    </motion.div>
  );
};

const MOCK_SALES_REPS: TeamMember[] = [
  { id: 'rep1', name: 'Rajesh Kumar', role: 'Area Sales Manager', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', checkedIn: false },
  { id: 'rep2', name: 'Vibhor', role: 'Sales Rep', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', checkedIn: false },
  { id: 'rep3', name: 'Amit Shah', role: 'Sales Executive', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', checkedIn: false },
];

const TasksBottomSheet = ({ isOpen, onClose, tasks, onDone, onDiscard, onAttempt }: { 
  isOpen: boolean; 
  onClose: () => void; 
  tasks: StockTask[];
  onDone: (id: string) => void;
  onDiscard: (id: string) => void;
  onAttempt: (id: string) => void;
}) => {
  const allCompleted = tasks.every(t => (t.status || 'idle') === 'done' || (t.status || 'idle') === 'discarded');

  return (
    <ResponsiveModal open={isOpen} onOpenChange={onClose}>
      <ResponsiveModalContent className="max-w-md">
        <ResponsiveModalHeader className="border-b border-gray-100 pb-4">
          <ResponsiveModalTitle className="text-[18px] font-bold text-[#333] text-center w-full">All Tasks</ResponsiveModalTitle>
        </ResponsiveModalHeader>
        <div className="p-4 max-h-[60vh] overflow-y-auto">
          {tasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <Package className="w-12 h-12 text-[#bdbdbd] mb-3 opacity-20" />
              <p className="text-[#828282] text-[14px]">No tasks available</p>
            </div>
          ) : (
            <>
              {allCompleted && (
                <div className="bg-[#EBF9F1] rounded-xl p-3 mb-4 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#27AE60]" />
                  <p className="text-[#27AE60] text-[13px] font-medium">Excellent! All tasks are handled.</p>
                </div>
              )}
              <AnimatePresence initial={false} mode="popLayout">
                {tasks.map(task => (
                  <TaskItem 
                    key={task.id} 
                    task={task} 
                    onDone={onDone} 
                    onDiscard={onDiscard} 
                    onAttempt={onAttempt}
                  />
                ))}
              </AnimatePresence>
            </>
          )}
        </div>
      </ResponsiveModalContent>
    </ResponsiveModal>
  );
};

const RemarkModal = ({ 
  isOpen, 
  onClose, 
  onSubmit,
  action
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onSubmit: (remark: string) => void;
  action: 'done' | 'discarded' | 'attempted';
}) => {
  const [remark, setRemark] = useState('');

  const getActionLabel = () => {
    switch (action) {
      case 'done': return 'Complete';
      case 'discarded': return 'Discarded';
      case 'attempted': return 'Attempted';
      default: return '';
    }
  };

  const getActionColor = () => {
    switch (action) {
      case 'done': return 'text-[#27AE60]';
      case 'discarded': return 'text-red-500';
      case 'attempted': return 'text-[#0095DA]';
      default: return 'text-[#333]';
    }
  };

  const getButtonBg = () => {
    switch (action) {
      case 'done': return 'bg-[#27AE60]';
      case 'discarded': return 'bg-[#333]';
      case 'attempted': return 'bg-[#0095DA]';
      default: return 'bg-[#333]';
    }
  };

  return (
    <ResponsiveModal open={isOpen} onOpenChange={onClose}>
      <ResponsiveModalContent className="max-w-md">
        <ResponsiveModalHeader className="border-b border-gray-100 pb-4">
          <ResponsiveModalTitle className="text-[18px] font-bold text-[#333] text-center w-full">
            Add Remark
          </ResponsiveModalTitle>
        </ResponsiveModalHeader>
        <div className="p-4">
          <div className="mb-6">
            <p className="text-[#828282] text-[14px] mb-4 text-center">
              Please provide a brief remark before marking this task as <span className={`font-bold ${getActionColor()}`}>{getActionLabel()}</span>.
            </p>
            <label className="text-[#4f4f4f] text-[13px] font-medium mb-2 block">
              Remark
            </label>
            <textarea
              placeholder={action === 'attempted' ? "Why was it attempted but not completed? (e.g. Stock arriving tomorrow)" : "e.g. Stock updated, Shelf cleaned..."}
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-[#e4e7eb] rounded-xl text-[14px] text-[#4f4f4f] placeholder:text-[#bdbdbd] focus:outline-none focus:border-[#0095da] transition-all resize-none bg-[#f8f9fa]"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => {
                setRemark('');
                onClose();
              }}
              className="flex-1 bg-white border border-[#e4e7eb] text-[#828282] font-bold py-3.5 rounded-xl text-[16px] active:scale-[0.98] transition-all"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (remark.trim()) {
                  onSubmit(remark);
                  setRemark('');
                } else {
                  toast.error('Please enter a remark');
                }
              }}
              className={`flex-1 ${getButtonBg()} text-white font-bold py-3.5 rounded-xl text-[16px] active:scale-[0.98] transition-all shadow-sm`}
            >
              Submit
            </button>
          </div>
        </div>
      </ResponsiveModalContent>
    </ResponsiveModal>
  );
};

const AddTaskModal = ({ 
  isOpen, 
  onClose, 
  onAdd 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onAdd: (text: string, repId: string) => void 
}) => {
  const [text, setText] = useState('');
  const [selectedRepId, setSelectedRepId] = useState(MOCK_SALES_REPS[0].id);

  return (
    <ResponsiveModal open={isOpen} onOpenChange={onClose}>
      <ResponsiveModalContent className="max-w-md">
        <ResponsiveModalHeader className="border-b border-gray-100 pb-4">
          <ResponsiveModalTitle className="text-[18px] font-bold text-[#333] text-center w-full">Add New Task</ResponsiveModalTitle>
        </ResponsiveModalHeader>
        <div className="p-4">
          <div className="mb-6">
            <label className="text-[#4f4f4f] text-[13px] font-medium mb-2 block">
              Task Description
            </label>
            <textarea
              placeholder="e.g. Discuss new product launch, collect pending payment..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-[#e4e7eb] rounded-xl text-[14px] text-[#4f4f4f] placeholder:text-[#bdbdbd] focus:outline-none focus:border-[#0095da] transition-all resize-none bg-[#f8f9fa]"
            />
          </div>

          <div className="mb-6">
            <label className="text-[#4f4f4f] text-[13px] font-medium mb-3 block">
              Assign to Team Member
            </label>
            <div className="space-y-3">
              {MOCK_SALES_REPS.map((rep) => (
                <div 
                  key={rep.id}
                  onClick={() => setSelectedRepId(rep.id)}
                  className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                    selectedRepId === rep.id ? 'border-[#0095da] bg-[#f0f9ff]' : 'border-[#e4e7eb] bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img src={rep.image} alt={rep.name} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <p className="text-[14px] font-bold text-[#333]">{rep.name}</p>
                      <p className="text-[12px] text-[#828282]">{rep.role}</p>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                    selectedRepId === rep.id ? 'border-[#0095da] bg-[#0095da]' : 'border-[#bdbdbd]'
                  }`}>
                    {selectedRepId === rep.id && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              if (text.trim()) {
                onAdd(text, selectedRepId);
                setText('');
                onClose();
              } else {
                toast.error('Please enter a task description');
              }
            }}
            className="w-full bg-[#0095da] text-white font-bold py-4 rounded-xl text-[16px] active:scale-[0.98] transition-all shadow-sm"
          >
            Create Task
          </button>
        </div>
      </ResponsiveModalContent>
    </ResponsiveModal>
  );
};

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  checkedIn: boolean;
}

interface ScheduledCall {
  id: string;
  title: string;
  date: string;
  tasks: string[];
}

interface CustomerInsight {
  title: string;
  details: string[];
}

interface Association {
  id: string;
  type: string;
  count: number;
  customers: AssociatedCustomer[];
}

interface AssociatedCustomer {
  id: string;
  name: string;
  address: string;
  image: string;
  lastTransaction: string;
}

interface Note {
  id: string;
  title: string;
  text: string;
  author: string;
  timestamp: string;
}

export interface CustomerData {
  id: string;
  name: string;
  address: string;
  fullAddress?: string;
  subtype: string;
  image: string;
  distance: string;
  rating?: number;
  associations: Association[];
  scheduledCalls: ScheduledCall[];
  insights: CustomerInsight[];
  notes: Note[];
  accountSummary: {
    outstanding: string;
    availableCredit: string;
    rewardPoints: string;
  };
  otherInfo: {
    stage: string;
    class: string;
    labels: string[];
  };
  activityHistory: {
    lastActivity: string;
    date: string;
  };
}

interface CustomerProfilePageProps {
  customer: CustomerData;
  onClose: () => void;
  requireCheckIn?: boolean;
}

// Helper function to generate mock customer profile data from basic customer info
export const generateCustomerProfileData = (customer: {
  id: string;
  name: string;
  address: string;
  subtype: string;
  image: string;
  distance: string;
  tasks?: string[];
}): CustomerData => {
  const subtypeMap: Record<string, { class: string; stage: string; rating: number }> = {
    'Pharmacy': { class: 'Class A', stage: 'Customer', rating: 4 },
    'General Store': { class: 'Class B', stage: 'Prospect', rating: 3 },
    'Supermarket': { class: 'Class A', stage: 'Customer', rating: 5 },
    'Bakery': { class: 'Class C', stage: 'Lead', rating: 3 },
    'Wholesaler': { class: 'Class A', stage: 'Customer', rating: 4 },
  };

  const info = subtypeMap[customer.subtype] || { class: 'Class B', stage: 'Prospect', rating: 3 };

  return {
    id: customer.id,
    name: customer.name,
    address: customer.address,
    fullAddress: customer.address,
    subtype: customer.subtype,
    image: customer.image,
    distance: customer.distance.replace(' away', ''),
    rating: info.rating,
    associations: [
      {
        id: '1',
        type: 'Ortho Footwear',
        count: 3,
        customers: [
          {
            id: 'a1',
            name: 'Dr. Comfort Footwear',
            address: 'MG Road, Bangalore',
            image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=100&h=100&fit=crop',
            lastTransaction: '2 days ago',
          },
          {
            id: 'a2',
            name: 'Ortho Plus Store',
            address: 'Brigade Road, Bangalore',
            image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100&h=100&fit=crop',
            lastTransaction: '5 days ago',
          },
          {
            id: 'a3',
            name: 'Comfort Walk Shoes',
            address: 'Koramangala, Bangalore',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100&h=100&fit=crop',
            lastTransaction: '1 week ago',
          },
        ],
      },
      {
        id: '2',
        type: 'Glucose Monitoring',
        count: 5,
        customers: [
          {
            id: 'b1',
            name: 'DiabeCare Center',
            address: 'Indiranagar, Bangalore',
            image: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=100&h=100&fit=crop',
            lastTransaction: '1 day ago',
          },
          {
            id: 'b2',
            name: 'Sugar Check Clinic',
            address: 'HSR Layout, Bangalore',
            image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=100&h=100&fit=crop',
            lastTransaction: '3 days ago',
          },
          {
            id: 'b3',
            name: 'Health Monitor Store',
            address: 'Whitefield, Bangalore',
            image: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=100&h=100&fit=crop',
            lastTransaction: '4 days ago',
          },
          {
            id: 'b4',
            name: 'Wellness Diabetes Care',
            address: 'JP Nagar, Bangalore',
            image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=100&h=100&fit=crop',
            lastTransaction: '6 days ago',
          },
          {
            id: 'b5',
            name: 'Quick Test Lab',
            address: 'BTM Layout, Bangalore',
            image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=100&h=100&fit=crop',
            lastTransaction: '1 week ago',
          },
        ],
      },
      {
        id: '3',
        type: 'Physiotherapy Clinics',
        count: 4,
        customers: [
          {
            id: 'c1',
            name: 'PhysioCure Center',
            address: 'Jayanagar, Bangalore',
            image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=100&h=100&fit=crop',
            lastTransaction: '2 days ago',
          },
          {
            id: 'c2',
            name: 'Active Life Physio',
            address: 'Malleshwaram, Bangalore',
            image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=100&h=100&fit=crop',
            lastTransaction: '5 days ago',
          },
          {
            id: 'c3',
            name: 'Mobility Plus Clinic',
            address: 'RT Nagar, Bangalore',
            image: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?w=100&h=100&fit=crop',
            lastTransaction: '1 week ago',
          },
          {
            id: 'c4',
            name: 'Recovery Point Physio',
            address: 'Yelahanka, Bangalore',
            image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=100&h=100&fit=crop',
            lastTransaction: '10 days ago',
          },
        ],
      },
      {
        id: '4',
        type: 'Medical Equipment',
        count: 6,
        customers: [
          {
            id: 'd1',
            name: 'MediSupply Co.',
            address: 'Commercial Street, Bangalore',
            image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=100&h=100&fit=crop',
            lastTransaction: '1 day ago',
          },
          {
            id: 'd2',
            name: 'Healthcare Solutions',
            address: 'Marathahalli, Bangalore',
            image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=100&h=100&fit=crop',
            lastTransaction: '3 days ago',
          },
          {
            id: 'd3',
            name: 'Medical Devices Hub',
            address: 'Electronic City, Bangalore',
            image: 'https://images.unsplash.com/photo-1583324113626-70df0f4deaab?w=100&h=100&fit=crop',
            lastTransaction: '4 days ago',
          },
          {
            id: 'd4',
            name: 'EquipCare Store',
            address: 'Silk Board, Bangalore',
            image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=100&h=100&fit=crop',
            lastTransaction: '5 days ago',
          },
          {
            id: 'd5',
            name: 'Tech Medical Supplies',
            address: 'Bannerghatta Road, Bangalore',
            image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=100&h=100&fit=crop',
            lastTransaction: '1 week ago',
          },
          {
            id: 'd6',
            name: 'ProMed Equipment',
            address: 'Sarjapur Road, Bangalore',
            image: 'https://images.unsplash.com/photo-1582719471137-c3967ffb1c42?w=100&h=100&fit=crop',
            lastTransaction: '2 weeks ago',
          },
        ],
      },
      {
        id: '5',
        type: 'Diagnostic Labs',
        count: 7,
        customers: [
          {
            id: 'e1',
            name: 'PathLab Diagnostics',
            address: 'Rajajinagar, Bangalore',
            image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=100&h=100&fit=crop',
            lastTransaction: 'Today',
          },
          {
            id: 'e2',
            name: 'QuickTest Lab',
            address: 'Basavanagudi, Bangalore',
            image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=100&h=100&fit=crop',
            lastTransaction: '2 days ago',
          },
          {
            id: 'e3',
            name: 'Medix Diagnostics',
            address: 'Kammanahalli, Bangalore',
            image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=100&h=100&fit=crop',
            lastTransaction: '3 days ago',
          },
          {
            id: 'e4',
            name: 'Health Check Lab',
            address: 'CV Raman Nagar, Bangalore',
            image: 'https://images.unsplash.com/photo-1563213126-a4273aed2016?w=100&h=100&fit=crop',
            lastTransaction: '4 days ago',
          },
          {
            id: 'e5',
            name: 'Precision Diagnostics',
            address: 'Hebbal, Bangalore',
            image: 'https://images.unsplash.com/photo-1581594549595-35f6edc7b762?w=100&h=100&fit=crop',
            lastTransaction: '6 days ago',
          },
          {
            id: 'e6',
            name: 'LifeCare Labs',
            address: 'Bellandur, Bangalore',
            image: 'https://images.unsplash.com/photo-1581093458791-9d5e8f0a7e4c?w=100&h=100&fit=crop',
            lastTransaction: '1 week ago',
          },
          {
            id: 'e7',
            name: 'AccuTest Center',
            address: 'Frazer Town, Bangalore',
            image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=100&h=100&fit=crop',
            lastTransaction: '10 days ago',
          },
        ],
      },
    ],
    scheduledCalls: [
      {
        id: '1',
        title: 'Call',
        date: '30 June - 22 August',
        tasks: customer.tasks || ['Collect Order', 'Check Inventory', 'Payment Collection', 'Stock Update'],
      },
    ],
    insights: [
      {
        title: 'Collect Order',
        details: [
          'No order from last 30 days',
          'Outlet performance in bottom 10% of category outlets',
        ],
      },
      {
        title: 'Collect Payments',
        details: [
          '10 invoices going overdue of total value of 1,20,000',
        ],
      },
    ],
    notes: [
      {
        id: '1',
        title: 'Promotion & Collections',
        text: 'Please prioritize discussing the new product launch promotion and collect pending invoices worth ₹45,000 during this visit',
        author: 'Rajesh Kumar (Area Sales Manager)',
        timestamp: '09:30 AM, 11 Mar 2026',
      },
      {
        id: '2',
        title: 'Pending Stock Update',
        text: 'Stock update is pending update is pending pending',
        author: 'Vibhor Sales Rep',
        timestamp: '04:54 PM, 26 Jan 2023',
      },
      {
        id: '3',
        title: 'Shelf Visibility',
        text: 'Ensure the premium range is displayed at eye-level. Competitor has taken up top shelf space.',
        author: 'Suresh Raina (Merchandiser)',
        timestamp: '11:15 AM, 10 Mar 2026',
      },
      {
        id: '4',
        title: 'Upcoming Audit',
        text: 'Internal audit scheduled for next week. Please ensure all compliance documents are signed.',
        author: 'Megha Singh (Operations)',
        timestamp: '02:30 PM, 09 Mar 2026',
      },
    ],
    accountSummary: {
      outstanding: '2985249',
      availableCredit: '2985249',
      rewardPoints: '2000',
    },
    otherInfo: {
      stage: info.stage,
      class: info.class,
      labels: ['Label1', 'Label 2', 'Label 3', 'Label4', 'Label5', 'Label6', 'Label7', 'Label8', 'Label9'],
    },
    activityHistory: {
      lastActivity: 'Order Return',
      date: '23 Jan 2023',
    },
  };
};

export const CustomerProfilePage = ({ customer, onClose, requireCheckIn }: CustomerProfilePageProps) => {
  const isApolloPharmacy = customer.name.toLowerCase().includes('apollo pharmacy');
  const [showAllScheduledCalls, setShowAllScheduledCalls] = useState(false);
  const [jointCallUsers, setJointCallUsers] = useState<TeamMember[]>([]);
  const [showJointCallStatusModal, setShowJointCallStatusModal] = useState(false);
  const [showTasksModal, setShowTasksModal] = useState(false);
  const [selectedTasksForModal, setSelectedTasksForModal] = useState<string[]>([]);
  const [showAssociationsModal, setShowAssociationsModal] = useState(false);
  const [selectedAssociation, setSelectedAssociation] = useState<Association | null>(null);
  const [associationCustomers, setAssociationCustomers] = useState<AssociatedCustomer[]>([]);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [disassociateTarget, setDisassociateTarget] = useState<AssociatedCustomer | null>(null);
  const [showCheckInModal, setShowCheckInModal] = useState(requireCheckIn || false);
  const [isCheckingIn, setIsCheckingIn] = useState(false);
  const [showStartDayForm, setShowStartDayForm] = useState(false);
  const [isActivityHistoryOpen, setIsActivityHistoryOpen] = useState(false);
  const [isAvailableAssetsOpen, setIsAvailableAssetsOpen] = useState(false);
  const [showNewNotePopup, setShowNewNotePopup] = useState(false);
  const [showImagePreview, setShowImagePreview] = useState(false);
  const [isStockPageOpen, setIsStockPageOpen] = useState(false);
  const [stockTasks, setStockTasks] = useState<StockTask[]>(INITIAL_TASKS);
  const [isStockTasksModalOpen, setIsStockTasksModalOpen] = useState(false);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
  const [remarkModal, setRemarkModal] = useState<{ isOpen: boolean; taskId: string | null; action: 'done' | 'discarded' | 'attempted' }>({
    isOpen: false,
    taskId: null,
    action: 'done'
  });

  const handleAddTask = (text: string, repId: string) => {
    const newTaskId = `t${Date.now()}`;
    const repName = MOCK_SALES_REPS.find(r => r.id === repId)?.name || 'Team';
    const newTask: StockTask = {
      id: newTaskId,
      text: `${text} (For: ${repName})`,
      type: 'stock',
      status: 'idle'
    };
    setStockTasks(prev => [newTask, ...prev]);
    toast.success(`Task created and assigned to ${repName}`);
  };

  const handleStockTaskDone = (id: string) => {
    setRemarkModal({ isOpen: true, taskId: id, action: 'done' });
  };

  const handleStockTaskDiscard = (id: string) => {
    setRemarkModal({ isOpen: true, taskId: id, action: 'discarded' });
  };

  const handleStockTaskAttempt = (id: string) => {
    setRemarkModal({ isOpen: true, taskId: id, action: 'attempted' });
  };

  const handleRemarkSubmit = (remark: string) => {
    if (!remarkModal.taskId) return;
    
    setStockTasks(prev => prev.map(t => 
      t.id === remarkModal.taskId 
        ? { ...t, status: remarkModal.action, remark } 
        : t
    ));
    
    const actionLabel = 
      remarkModal.action === 'done' ? 'completed' : 
      remarkModal.action === 'discarded' ? 'discarded' : 
      'recorded as attempted';

    toast.success(`Task ${actionLabel} with remark`);
    setRemarkModal({ isOpen: false, taskId: null, action: 'done' });
  };

  const sortedStockTasks = useMemo(() => {
    return [...stockTasks].sort((a, b) => {
      const statusOrder = { idle: 0, attempted: 1, done: 2, discarded: 3 };
      return (statusOrder[a.status || 'idle'] || 0) - (statusOrder[b.status || 'idle'] || 0);
    });
  }, [stockTasks]);

  const idleStockTasksCount = stockTasks.filter(t => (t.status || 'idle') === 'idle').length;
  const visibleStockTasks = sortedStockTasks.slice(0, 3);

  const [startDayFormData, setStartDayFormData] = useState({
    purpose: '',
    location: '',
    notes: ''
  });
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  // Check-in state
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState<Date | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [showEndJointCallConfirm, setShowEndJointCallConfirm] = useState(false);

  const visibleScheduledCalls = showAllScheduledCalls ? customer.scheduledCalls : customer.scheduledCalls.slice(0, 1);

  const [currentNoteIndex, setCurrentNoteIndex] = useState(0);
  const [isAllNotesSheetOpen, setIsAllNotesSheetOpen] = useState(false);

  // Load joint call state from localStorage
  useEffect(() => {
    const loadJointCallState = () => {
      const storedJointCall = localStorage.getItem('jointCallUsers');
      if (storedJointCall) {
        try {
          const parsedUsers = JSON.parse(storedJointCall);
          setJointCallUsers(parsedUsers);
        } catch (error) {
          console.error('Failed to parse joint call users', error);
        }
      } else {
        setJointCallUsers([]);
      }
    };

    loadJointCallState();

    // Listen for joint call changes
    const handleJointCallChange = () => {
      loadJointCallState();
    };

    window.addEventListener('jointCallChanged', handleJointCallChange);
    return () => window.removeEventListener('jointCallChanged', handleJointCallChange);
  }, []);

  // Check if all users have checked in
  const allUsersCheckedIn = jointCallUsers.length > 0 && jointCallUsers.every(user => user.checkedIn);
  const checkedInUsers = jointCallUsers.filter(user => user.checkedIn);
  const isJointCallRecorded = allUsersCheckedIn;

  // Auto check-in timer for all users (6 seconds)
  useEffect(() => {
    if (jointCallUsers.length > 0 && !allUsersCheckedIn) {
      const timer = setTimeout(() => {
        // Auto check-in all users after 6 seconds
        const updatedUsers = jointCallUsers.map(user => ({
          ...user,
          checkedIn: true
        }));
        setJointCallUsers(updatedUsers);
        localStorage.setItem('jointCallUsers', JSON.stringify(updatedUsers));
        toast.success('All team members have checked in');
        
        // Dispatch custom event to sync
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('jointCallChanged'));
        }, 0);
      }, 6000); // 6 seconds

      return () => clearTimeout(timer);
    }
  }, [jointCallUsers, allUsersCheckedIn]);

  // Timer effect for check-in elapsed time
  useEffect(() => {
    if (isCheckedIn && checkInTime) {
      const interval = setInterval(() => {
        const now = new Date();
        const elapsed = Math.floor((now.getTime() - checkInTime.getTime()) / 1000);
        setElapsedTime(elapsed);
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [isCheckedIn, checkInTime]);

  const handleRemoveUserFromCall = (userId: string, userName: string) => {
    const updatedUsers = jointCallUsers.filter(user => user.id !== userId);
    setJointCallUsers(updatedUsers);
    
    // Update localStorage
    if (updatedUsers.length > 0) {
      localStorage.setItem('jointCallUsers', JSON.stringify(updatedUsers));
    } else {
      localStorage.removeItem('jointCallUsers');
    }
    
    toast.success(`${userName} removed from joint call`);
    
    // Auto-close modal if all users are removed
    if (updatedUsers.length === 0) {
      setShowJointCallStatusModal(false);
    }
    
    // Dispatch custom event to sync within same tab
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('jointCallChanged'));
    }, 0);
  };

  const handleEndJointCall = () => {
    setJointCallUsers([]);
    localStorage.removeItem('jointCallUsers');
    toast.success('Joint call ended');
    setShowJointCallStatusModal(false);
    setShowEndJointCallConfirm(false);
    
    // Dispatch custom event to sync within same tab
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('jointCallChanged'));
    }, 0);
  };

  const handleCheckIn = () => {
    // Check if day has been started
    const today = format(new Date(), 'yyyy-MM-dd');
    const dayStartedDate = localStorage.getItem('dayStartedDate');
    
    if (dayStartedDate !== today) {
      // Day not started - show start day form
      setShowCheckInModal(false);
      setShowStartDayForm(true);
      return;
    }
    
    // Day already started - proceed with normal check-in
    setIsCheckingIn(true);
    // Simulate location fetching
    setTimeout(() => {
      setIsCheckingIn(false);
      setShowCheckInModal(false);
      setIsCheckedIn(true);
      setCheckInTime(new Date());
      toast.success('Checked in successfully at ' + customer.name);
      
      // If joint call is active, mark all users as checked in after 5 seconds
      const storedJointCall = localStorage.getItem('jointCallUsers');
      if (storedJointCall) {
        setTimeout(() => {
          try {
            const parsedUsers = JSON.parse(storedJointCall);
            const checkedInUsers = parsedUsers.map((user: TeamMember & { checkedIn: boolean }) => ({
              ...user,
              checkedIn: true
            }));
            localStorage.setItem('jointCallUsers', JSON.stringify(checkedInUsers));
            toast.success('All team members have checked in');
            
            // Dispatch event to sync across the app
            window.dispatchEvent(new CustomEvent('jointCallChanged'));
          } catch (error) {
            console.error('Failed to update joint call users', error);
          }
        }, 5000); // 5 seconds
      }
      
      // Show new note popup after check-in
      setTimeout(() => {
        setShowNewNotePopup(true);
      }, 500);
    }, 1500);
  };

  const handleNotAtStore = () => {
    setShowCheckInModal(false);
    toast.info('You can browse without checking in');
  };

  const handleCheckOut = () => {
    setIsCheckedIn(false);
    setCheckInTime(null);
    setElapsedTime(0);
    
    // Save visited customer to localStorage
    const today = format(new Date(), 'yyyy-MM-dd');
    const visitedKey = `visitedCustomers_${today}`;
    const visitedCustomers = JSON.parse(localStorage.getItem(visitedKey) || '[]');
    
    if (!visitedCustomers.includes(customer.id)) {
      visitedCustomers.push(customer.id);
      localStorage.setItem(visitedKey, JSON.stringify(visitedCustomers));
    }
    
    // Dispatch custom event to notify schedule page
    window.dispatchEvent(new CustomEvent('customerVisited', { detail: { customerId: customer.id } }));
    
    toast.success('Checked out successfully from ' + customer.name);
    
    // Navigate back to schedule page
    setTimeout(() => {
      onClose();
    }, 500);
  };

  const formatElapsedTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  };

  const handleSubmitStartDay = () => {
    if (!startDayFormData.purpose.trim()) {
      toast.error("Please enter the purpose of your day");
      return;
    }

    // Save day start to localStorage
    const today = format(new Date(), 'yyyy-MM-dd');
    localStorage.setItem('dayStartedDate', today);
    localStorage.setItem('dayStartData', JSON.stringify({
      ...startDayFormData,
      date: today,
      time: format(new Date(), 'HH:mm:ss')
    }));

    // Close start day form
    setShowStartDayForm(false);
    setStartDayFormData({ purpose: '', location: '', notes: '' });

    // Dispatch event to sync other components
    window.dispatchEvent(new CustomEvent('dayStatusChanged'));

    toast.success('Day started successfully!');

    // Auto check-in after starting day
    setIsCheckingIn(true);
    setTimeout(() => {
      setIsCheckingIn(false);
      toast.success('Checked in successfully at ' + customer.name);
      // Show new note popup after check-in
      setTimeout(() => {
        setShowNewNotePopup(true);
      }, 500);
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed inset-0 bg-[#f9f9f9] z-[60] flex flex-col overflow-hidden"
    >
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-[54px] bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center justify-between px-4 z-50">
        <div className="flex items-center">
          <motion.button
            onClick={onClose}
            whileTap={{ scale: 0.95 }}
            className="w-8 h-8 flex items-center justify-center -ml-2 shrink-0"
          >
            <ChevronLeft className="w-8 h-8 text-[#333]" />
          </motion.button>
          <h1 className="font-medium text-[#333] ml-2 font-['Roboto',sans-serif] text-[18px] truncate">
            Customer Profile
          </h1>
        </div>
        
        <div className="flex items-center gap-1 shrink-0">
          {/* Sync Button */}
          

          <button 
            onClick={() => toast.info('More options')}
            className="w-8 h-8 flex items-center justify-center"
          >
            <MoreVertical className="w-5 h-5 text-[#333]" />
          </button>
        </div>
      </header>

      {/* Content */}
      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto pt-[54px] pb-[100px]">
        {/* Check-In Status Bar - Show when checked in */}
        {isCheckedIn && checkInTime && (
          <div className="bg-gradient-to-b from-[rgba(0,149,218,0.15)] to-[rgba(0,149,218,0.05)] border-b border-[#B3D9FF] px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <motion.div
                  animate={{ 
                    scale: [1, 1.3, 1],
                    opacity: [1, 0.6, 1]
                  }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="size-2.5 bg-[#0095DA] rounded-full shadow-[0_0_8px_rgba(0,149,218,0.6)]"
                />
                <p className="text-[#4f4f4f] text-[13px] font-medium">
                  Checked in • <span className="text-[#0095DA] font-semibold">{formatElapsedTime(elapsedTime)}</span>
                </p>
              </div>
              <button
                onClick={handleCheckOut}
                className="px-3 py-1.5 bg-white border border-[#0095DA] text-[#0095DA] rounded-lg text-[12px] font-medium hover:bg-[#0095DA] hover:text-white active:scale-95 transition-all"
              >
                Check Out
              </button>
            </div>
          </div>
        )}
        
        {/* Joint Call Status Bar - Show if joint call is declared */}
        {jointCallUsers.length > 0 && (
          <div className="bg-gradient-to-b from-[rgba(245,130,32,0.1)] to-[rgba(187,187,187,0.1)] border-b border-[#f0f0f0] px-4 py-3 cursor-pointer" onClick={() => setShowJointCallStatusModal(true)}>
            <div className="flex items-center gap-2.5">
              <motion.svg
                className="w-4 h-4 text-[#F78200]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </motion.svg>
              
              <p className="text-[#828282] text-[12px]">
                {isJointCallRecorded ? (
                  <>Joint call <span className="font-medium text-[#4CAF50]">recorded</span> with <span className="font-medium text-[#4f4f4f]">{jointCallUsers[0].name}</span>{jointCallUsers.length > 1 && <> & {jointCallUsers.length - 1} {jointCallUsers.length - 1 === 1 ? 'other' : 'others'}</>}</>
                ) : (
                  <>Joint call declared with <span className="font-medium text-[#4f4f4f]">{jointCallUsers[0].name}</span>{jointCallUsers.length > 1 && <> & {jointCallUsers.length - 1} {jointCallUsers.length - 1 === 1 ? 'other' : 'others'}</>}</>
                )}
              </p>
            </div>
          </div>
        )}
        
        {/* Customer Header Card */}
        <div className="mx-4 mt-4 mb-8">
          <div className="relative bg-white rounded-[10px] border border-[#e4e7eb] overflow-hidden shadow-[0px_0px_24px_0px_rgba(0,0,0,0.04)]">
            {/* Image */}
            <div className="h-[191px] relative">
              <img 
                src={customer.image} 
                alt={customer.name} 
                className="w-full h-full object-cover cursor-pointer"
                onClick={() => setShowImagePreview(true)}
              />
              {/* Blur overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-[93px] backdrop-blur-[30px] bg-[rgba(255,255,255,0.5)]" />
              
              {/* Call Button - Top Right */}
              <button 
                onClick={() => toast.info('Call customer')}
                className="absolute top-3 right-3 w-8 h-8 bg-[#333] rounded-full flex items-center justify-center hover:bg-[#4f4f4f] active:scale-95 transition-all"
              >
                <Phone className="w-4 h-4 text-white" />
              </button>
              
              {/* Customer Info */}
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <h2 className="text-[#333] text-[16px] font-medium mb-1">{customer.name}</h2>
                <p className="text-[#333] text-[12px] mb-2">
                  {customer.fullAddress || customer.address}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="size-5 bg-white rounded border border-[#e4e7eb] flex items-center justify-center">
                      <Store className="w-3 h-3 text-[#4f4f4f]" />
                    </div>
                    <span className="text-[#333] text-[14px] font-medium">{customer.subtype}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#333]" />
                    <span className="text-[#333] text-[14px]">{customer.distance} Away</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pending Moves Section */}
        <div className="mx-4 mb-8">
          <PendingMoves />
        </div>

        {/* Scheduled Calls Section */}
        <div className="mx-4 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#333] text-[18px] font-medium">
              Scheduled Calls ({customer.scheduledCalls.length})
            </h3>
            {customer.scheduledCalls.length > 1 && (
              <button 
                onClick={() => setShowAllScheduledCalls(!showAllScheduledCalls)}
                className="text-[#0095da] text-[14px] font-medium"
              >
                {showAllScheduledCalls ? 'Show Less' : 'View All'}
              </button>
            )}
          </div>

          {visibleScheduledCalls.map((call) => (
            <div key={call.id} className="bg-[#eff5f8] border border-[#e4e7eb] rounded-[10px] p-3 mb-3">
              {/* Header - Scheduled Date */}
              <div className="mb-3 pb-3 border-b border-[#dde8ed]">
                <p className="text-[#828282] mb-0.5 text-[12px]">Scheduled for</p>
                <h4 className="text-[#333] font-semibold text-[14px]">{call.date}</h4>
              </div>

              {/* Scheduled Tasks */}
              <div 
                className="mb-3 cursor-pointer hover:bg-[#e8eef2] -mx-3 px-3 py-2 rounded-lg transition-colors"
                onClick={() => {
                  setSelectedTasksForModal(call.tasks);
                  setShowTasksModal(true);
                }}
              >
                <p className="text-[#828282] mb-1 text-[12px]">Scheduled Tasks</p>
                <p className="text-[#333] text-[14px] font-medium">
                  {call.tasks[0]}
                  {call.tasks.length > 1 && (
                    <span className="text-[#0095da] ml-1">+{call.tasks.length - 1}</span>
                  )}
                </p>
              </div>

              {/* Remark */}
              <div className="mb-3">
                <p className="text-[#828282] mb-1 text-[12px]">Remark</p>
                <p className="text-[#4f4f4f] leading-relaxed text-[14px]">
                  Take Order and collect payment as priority
                </p>
              </div>

              {/* Scheduled By */}
              <div className="mb-3 pb-3 border-b border-[#dde8ed]">
                <p className="text-[#828282] mb-1 text-[12px]">Scheduled by</p>
                <p className="text-[#333] font-medium text-[14px]">User</p>
              </div>

              {/* Action Button */}
              <button 
                onClick={() => toast.info('Schedule visit/call')}
                className="w-full h-[42px] bg-white border border-[#7cc6ea] rounded-[10px] text-[#333] text-[14px] hover:bg-[#f9f9f9] active:scale-[0.98] transition-all"
              >
                + Schedule Visit/Call
              </button>
            </div>
          ))}
        </div>

        {/* Customer Insights Section - AI Driven */}
        <div className="mx-4 mb-8">
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-[#333] text-[18px] font-medium">AI Sales Insights</h3>
              {/* AI animated icon */}
              <motion.div 
                className="w-4 h-4 bg-transparent"
                animate={{
                  rotate: [0, 360]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                  ease: 'linear'
                }}
              >
                <Frame2609367 />
              </motion.div>
            </div>
            <p className="text-[#828282] text-[12px] italic">
              AI-powered insights to help your conversation
            </p>
          </div>

          {/* Shimmer effect container */}
          <motion.div 
            className="relative bg-gradient-to-b from-[rgba(245,130,32,0.04)] to-[rgba(0,149,218,0.04)] border border-[#f7bd7c] rounded-[10px] p-3 overflow-hidden"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Subtle shimmer overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              animate={{
                x: ['-100%', '200%']
              }}
              transition={{
                repeat: Infinity,
                duration: 3,
                ease: 'linear',
                repeatDelay: 2
              }}
              style={{
                transform: 'skewX(-20deg)'
              }}
            />

            {/* Content */}
            <div className="relative z-10">
              <div className="space-y-3">
                <p className="text-[#4f4f4f] text-[14px]">
                  No orders in the last 30 days - usually you order every 15 days
                </p>
                <div className="h-[1px] bg-[#e4e7eb]" />
                <p className="text-[#4f4f4f] text-[14px]">
                  10 invoices are going overdue worth ₹1,20,000
                </p>
                <div className="h-[1px] bg-[#e4e7eb]" />
                <p className="text-[#4f4f4f] text-[14px]">
                  MSL items missing in your last order - good cross-sell opportunity
                </p>
                <div className="h-[1px] bg-[#e4e7eb]" />
                <p className="text-[#4f4f4f] text-[14px]">
                  Store performance in bottom 10% - let's discuss growth plans
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Recent Notes Section */}
        <div className="mx-4 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[#333] text-[18px] font-medium">Recent Notes ({customer.notes.length})</h3>
            <button 
              onClick={() => setIsAllNotesSheetOpen(true)}
              className="text-[#0095da] text-[14px] font-medium hover:opacity-80 transition-opacity"
            >
              View all
            </button>
          </div>

                    <div className="relative mb-4">
            <div className="overflow-hidden">
              <motion.div 
                className="flex"
                animate={{ x: `-${currentNoteIndex * 100}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {customer.notes.map((note) => (
                  <div key={note.id} className="min-w-full">
                    <div className="bg-[#f8f6f1] border border-[#edd99a] rounded-[14px] p-4 mx-1">
                      <h4 className="text-[#333] font-bold text-[15px] mb-1">{note.title}</h4>
                      <p className="text-[#4f4f4f] text-[14px] leading-relaxed mb-2 line-clamp-2">{note.text}</p>
                      <p className="text-[#828282] text-[12px] mb-4">
                        {note.timestamp} - By: <span className="text-[#333] font-medium">{note.author}</span>
                      </p>
                      
                      <button 
                        onClick={() => toast.info('Add note functionality')}
                        className="w-full h-[42px] bg-white border border-[#edd99a] rounded-[14px] text-[#333] text-[14px] font-medium hover:bg-[#f9f9f9] active:scale-[0.98] transition-all"
                      >
                        + Add Note
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>

        {/* Account Summary & Rewards Section */}
        <div className="mx-4 mb-8">
          <h3 className="text-[#333] text-[18px] font-medium mb-4">Account Summary & Rewards</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#eff5f8] border border-[#e4e7eb] rounded-[10px] p-3">
              <p className="text-[#828282] text-[12px] mb-1">Outstanding</p>
              <div className="flex items-center justify-between">
                <p className="text-[#333] text-[16px] font-medium">₹ {customer.accountSummary.outstanding}</p>
                <ChevronRight className="w-5 h-5 text-[#333]" />
              </div>
            </div>
            <div className="bg-[#eff5f8] border border-[#e4e7eb] rounded-[10px] p-3">
              <p className="text-[#828282] text-[12px] mb-1">Available Credit</p>
              <div className="flex items-center justify-between">
                <p className="text-[#333] text-[16px] font-medium">₹ {customer.accountSummary.availableCredit}</p>
                <ChevronRight className="w-5 h-5 text-[#333]" />
              </div>
            </div>
          </div>
          <div className="bg-[#eff5f8] border border-[#e4e7eb] rounded-[10px] p-3 mt-3">
            <p className="text-[#828282] text-[12px] mb-1">Reward Points</p>
            <div className="flex items-center justify-between">
              <p className="text-[#333] text-[16px] font-medium">{customer.accountSummary.rewardPoints}</p>
              <ChevronRight className="w-5 h-5 text-[#333]" />
            </div>
          </div>
        </div>

        {/* Current Associations Section */}
        <div className="mx-4 mb-8">
          <h3 className="text-[#333] text-[18px] font-medium mb-4">Current Associations</h3>
          <div className="bg-[#eff5f8] border border-[#e4e7eb] rounded-[10px] p-3">
                        <div className="grid grid-cols-2 gap-3">
              {customer.associations.map((association) => {
                // Map association types to icons and colors
                const getIconAndColor = () => {
                  switch(association.type) {
                    case 'Doctors':
                      return { icon: <Stethoscope className="w-3.5 h-3.5" />, color: '#0095DA', bg: 'rgba(0,149,218,0.1)' };
                    case 'Retailers':
                      return { icon: <ShoppingBag className="w-3.5 h-3.5" />, color: '#10B981', bg: 'rgba(16,185,129,0.1)' };
                    case 'Distributors':
                      return { icon: <Building2 className="w-3.5 h-3.5" />, color: '#F59E0B', bg: 'rgba(245,158,11,0.1)' };
                    case 'Hospitals':
                      return { icon: <Building2 className="w-3.5 h-3.5" />, color: '#8B5CF6', bg: 'rgba(139,92,246,0.1)' };
                    default:
                      return { icon: <Users className="w-3.5 h-3.5" />, color: '#6B7280', bg: 'rgba(107,114,128,0.1)' };
                  }
                };

                const { icon, color, bg } = getIconAndColor();

                return (
                  <button
                    key={association.id}
                    onClick={() => {
                      setSelectedAssociation(association);
                      setAssociationCustomers(association.customers);
                      setOpenMenuId(null);
                      setShowAssociationsModal(true);
                    }}
                    className="bg-white border border-[#dde8ed] rounded-[10px] p-3.5 text-left hover:bg-[#f9f9f9] active:scale-[0.98] transition-all flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="flex items-center gap-2 text-[14px] font-medium leading-tight"
                        style={{ color }}
                      >
                        <span 
                          className="flex items-center justify-center w-5 h-5 rounded-[4px] shrink-0" 
                          style={{ background: '#4f4f4f', color: 'white' }}
                        >
                          {icon}
                        </span>
                        {association.type}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-auto">
                      <p className="text-[#333] font-bold text-[20px] leading-none">{association.count}</p>
                      <ChevronRight className="w-4 h-4 text-[#bdbdbd]" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Other Information Section */}
        <div className="mx-4 mb-8">
          <h3 className="text-[#333] text-[18px] font-medium mb-4">Other Information</h3>
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div className="bg-[#eff5f8] border border-[#e4e7eb] rounded-[10px] p-3">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[#333] text-[16px] font-medium">Stage</p>
                <button 
                  onClick={() => toast.info('Edit stage')}
                  className="w-6 h-6 flex items-center justify-center hover:bg-[#e0e8ed] rounded transition-colors"
                >
                  <Edit className="w-4 h-4 text-[#333]" />
                </button>
              </div>
              <p className="text-[#333] text-[14px]">{customer.otherInfo.stage}</p>
            </div>
            <div className="bg-[#eff5f8] border border-[#e4e7eb] rounded-[10px] p-3">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[#333] text-[16px] font-medium">Class</p>
                <button 
                  onClick={() => toast.info('Edit class')}
                  className="w-6 h-6 flex items-center justify-center hover:bg-[#e0e8ed] rounded transition-colors"
                >
                  <Edit className="w-4 h-4 text-[#333]" />
                </button>
              </div>
              <p className="text-[#333] text-[14px]">{customer.otherInfo.class}</p>
            </div>
          </div>
          <div className="bg-[#eff5f8] border border-[#e4e7eb] rounded-[10px] p-3">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[#333] text-[16px] font-medium">Labels</p>
              <button 
                onClick={() => toast.info('Edit labels')}
                className="w-6 h-6 flex items-center justify-center hover:bg-[#e0e8ed] rounded transition-colors"
              >
                <Edit className="w-4 h-4 text-[#333]" />
              </button>
            </div>
            <p className="text-[#333] text-[14px]">
              {customer.otherInfo.labels.slice(0, 4).join(', ')}
              {customer.otherInfo.labels.length > 4 && (
                <span className="text-[#0095da] ml-1">+{customer.otherInfo.labels.length - 4}</span>
              )}
            </p>
          </div>
        </div>

        {/* Available Assets */}
        <button 
          onClick={() => setIsAvailableAssetsOpen(true)}
          className="mx-4 mb-6 w-[calc(100%-2rem)] bg-[#eff5f8] border border-[#e4e7eb] rounded-[10px] p-3 text-left hover:bg-[#e8eef2] active:scale-[0.98] transition-all"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#333] text-[16px] font-medium mb-1">Available Assets</p>
              <p className="text-[#828282] text-[12px]">Check assets deployed on this customer</p>
            </div>
            <ChevronRight className="w-5 h-5 text-[#333] flex-shrink-0" />
          </div>
        </button>

        {/* Activity History */}
        <button 
          onClick={() => setIsActivityHistoryOpen(true)}
          className="mx-4 mb-6 w-[calc(100%-2rem)] bg-[#eff5f8] border border-[#e4e7eb] rounded-[10px] p-3 text-left hover:bg-[#e8eef2] active:scale-[0.98] transition-all"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#333] text-[16px] font-medium mb-1">Activity History</p>
              <p className="text-[#828282] text-[12px]">
                Last Activity: {customer.activityHistory.lastActivity}, {customer.activityHistory.date}
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-[#333] flex-shrink-0" />
          </div>
        </button>

        {/* Business Performance */}
        <button 
          onClick={() => toast.info('View business performance')}
          className="mx-4 mb-6 w-[calc(100%-2rem)] bg-[#eff5f8] border border-[#e4e7eb] rounded-[10px] p-3 text-left hover:bg-[#e8eef2] active:scale-[0.98] transition-all"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#333] text-[16px] font-medium mb-1">Business Performance</p>
              <p className="text-[#828282] text-[12px]">Check out the performance on this customer</p>
            </div>
            <ChevronRight className="w-5 h-5 text-[#333] flex-shrink-0" />
          </div>
        </button>

        {/* Detailed Profile */}
        <button 
          onClick={() => toast.info('View detailed profile')}
          className="mx-4 mb-6 w-[calc(100%-2rem)] bg-[#eff5f8] border border-[#e4e7eb] rounded-[10px] p-3 text-left hover:bg-[#e8eef2] active:scale-[0.98] transition-all"
        >
          <div className="flex items-center justify-between">
            <p className="text-[#333] text-[16px] font-medium">Detailed Profile</p>
            <ChevronRight className="w-5 h-5 text-[#333] flex-shrink-0" />
          </div>
        </button>
      </div>

      {/* Bottom Action Sheet */}
      <CustomerActionSheet 
        scrollContainerRef={scrollContainerRef} 
        onStockClick={() => setIsStockPageOpen(true)}
      />

      {/* Joint Call Status Modal */}
      {showJointCallStatusModal && (
        <div className="fixed inset-0 bg-black/50 z-[70] flex items-center justify-center p-4" onClick={() => setShowJointCallStatusModal(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#e4e7eb] flex items-center justify-between">
              <div>
                <h2 className="text-[#1a1a1a] text-[18px] font-semibold">Joint Call Details</h2>
                <p className="text-[#828282] text-[12px] mt-1">
                  {isJointCallRecorded 
                    ? 'All users have checked in - joint call recorded' 
                    : 'Joint call will be recorded only if all users check in'}
                </p>
              </div>
              <button onClick={() => setShowJointCallStatusModal(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-5 h-5 text-[#828282]" />
              </button>
            </div>

            {/* User List with Check-In Status */}
            <div className="p-6 space-y-3 max-h-[60vh] overflow-y-auto">
              {jointCallUsers.map((user) => (
                <div key={user.id} className="flex items-center gap-3 p-3 rounded-lg border border-[#e4e7eb]">
                  <div className="w-[50px] h-[50px] rounded-full overflow-hidden border border-[#E4E7EB] bg-gray-50 shrink-0">
                    <img src={user.image} alt={user.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[14px] font-medium text-[#4f4f4f] truncate">{user.name}</h3>
                    <p className="text-[11px] text-[#828282] truncate">{user.role}</p>
                  </div>
                  
                  <div className={`px-3 py-1 rounded-full text-[11px] font-medium ${
                    user.checkedIn ? 'bg-[#E8F5E9] text-[#4CAF50]' : 'bg-[#FFF4E6] text-[#F78200]'
                  }`}>
                    {user.checkedIn ? 'Checked In' : 'Not Checked In'}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* Image Preview Modal */}
      {showImagePreview && (
        <div 
          className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4" 
          onClick={() => setShowImagePreview(false)}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative max-w-4xl max-h-[90vh] w-full" 
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              onClick={() => setShowImagePreview(false)}
              className="absolute -top-12 right-0 p-2 text-white hover:bg-white/10 rounded-full transition-colors"
              aria-label="Close preview"
            >
              <X className="w-6 h-6" />
            </button>
            
            {/* Image */}
            <img 
              src={customer.image} 
              alt={customer.name}
              className="w-full h-full object-contain rounded-lg"
            />
            
            {/* Customer Name Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 rounded-b-lg">
              <h3 className="text-white text-[18px] font-medium">{customer.name}</h3>
              <p className="text-white/80 text-[14px]">{customer.address}</p>
            </div>
          </motion.div>
        </div>
      )}

      {/* Scheduled Tasks Modal */}
      {showTasksModal && (
        <div className="fixed inset-0 bg-black/50 z-[70] flex items-center justify-center p-4" onClick={() => setShowTasksModal(false)}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="bg-white rounded-lg shadow-xl p-6 max-w-sm w-full" 
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[18px] font-semibold text-[#4f4f4f] mb-1">Scheduled Tasks</h3>
            <p className="text-[14px] text-[#828282] mb-4">{customer.name}</p>
            <div className="space-y-2 mb-6">
              {selectedTasksForModal.map((task, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-[#f9f9f9] rounded-lg border border-[#e4e7eb]">
                  <div className="size-5 rounded border border-[#e4e7eb] flex items-center justify-center bg-white shrink-0">
                    <ListChecks className="w-3 h-3 text-[#4f4f4f]" />
                  </div>
                  <span className="text-[14px] text-[#4f4f4f]">{task}</span>
                </div>
              ))}
            </div>
            <button 
              onClick={() => setShowTasksModal(false)} 
              className="w-full px-4 py-2.5 bg-[#0095DA] rounded-lg text-[14px] text-white hover:bg-[#0086c4] active:scale-95 transition-all font-medium"
            >
              Close
            </button>
          </motion.div>
        </div>
      )}

      {/* Associations Modal */}
      <AnimatePresence>
        {showAssociationsModal && selectedAssociation && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-0 bg-[#f9f9f9] z-[75] flex flex-col overflow-hidden"
            onClick={() => openMenuId && setOpenMenuId(null)}
          >
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 h-[54px] bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center justify-between px-4 z-50">
              <div className="flex items-center">
                <motion.button
                  onClick={() => setShowAssociationsModal(false)}
                  whileTap={{ scale: 0.95 }}
                  className="w-8 h-8 flex items-center justify-center -ml-2 shrink-0"
                >
                  <ChevronLeft className="w-8 h-8 text-[#333]" />
                </motion.button>
                <h1 className="font-medium text-[#333] ml-2 font-['Roboto',sans-serif] text-[18px] truncate">
                  {selectedAssociation.type}
                </h1>
              </div>
              <span className="text-[13px] text-[#828282] shrink-0">
                {associationCustomers.length} {associationCustomers.length === 1 ? 'contact' : 'contacts'}
              </span>
            </header>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto pt-[54px] pb-[100px]">
              <div className="px-4 pt-4">
                <p className="text-[13px] text-[#828282] mb-4">Associated with <span className="font-medium text-[#4f4f4f]">{customer.name}</span></p>

                {associationCustomers.length === 0 ? (
                  <div className="bg-white border border-[#e4e7eb] rounded-[16px] flex flex-col items-center justify-center py-16 px-6">
                    <Users className="w-10 h-10 text-[#bdbdbd] mb-3" />
                    <p className="text-[14px] font-medium text-[#4f4f4f] mb-1">No associations yet</p>
                    <p className="text-[12px] text-[#bdbdbd] text-center">Tap "Create New" to add one</p>
                  </div>
                ) : (
                  associationCustomers.map((assocCustomer) => (
                    <div
                      key={assocCustomer.id}
                      className="bg-white rounded-[10px] border border-[#e4e7eb] p-3 mb-2 touch-manipulation relative"
                    >
                      {/* Last transaction flag — top-right */}
                      <div className="absolute top-0 right-0 h-[20px] bg-[#edf4f0] rounded-tr-[10px] rounded-bl-[5px] flex items-center justify-center px-2">
                        <span className="text-[#27ae60] text-[10px] font-medium leading-[1.4] font-['Roboto',sans-serif] whitespace-nowrap">
                          {assocCustomer.lastTransaction}
                        </span>
                      </div>

                      <div className="flex gap-3 items-start">
                        <div className="size-20 shrink-0">
                          <div className="size-full bg-[rgba(228,231,235,0.4)] rounded-[10px] border border-[#e4e7eb] overflow-hidden">
                            <img src={assocCustomer.image} alt={assocCustomer.name} className="size-full object-cover" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0 h-20 flex flex-col">
                          <h3 className="text-[#4f4f4f] text-[16px] font-medium leading-[1.4] truncate">{assocCustomer.name}</h3>
                          <p className="text-[#828282] text-[12px] font-normal leading-[1.4] line-clamp-2 flex-1">{assocCustomer.address}</p>
                          <div className="flex items-center justify-between mt-auto">
                            <div className="flex items-center gap-2">
                              <div className="size-5 bg-white rounded border border-[#e4e7eb] flex items-center justify-center">
                                <Users className="w-3 h-3 text-[#4f4f4f]" />
                              </div>
                              <span className="text-[#4f4f4f] text-[14px] font-normal leading-[1.4]">{selectedAssociation.type}</span>
                            </div>
                            {/* 3-dot menu */}
                            <div className="relative">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOpenMenuId(openMenuId === assocCustomer.id ? null : assocCustomer.id);
                                }}
                                className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#f5f5f5] active:scale-90 transition-all"
                              >
                                <MoreVertical className="w-4 h-4 text-[#828282]" />
                              </button>
                              <AnimatePresence>
                                {openMenuId === assocCustomer.id && (
                                  <motion.div
                                    initial={{ opacity: 0, scale: 0.9, y: -4 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9, y: -4 }}
                                    transition={{ duration: 0.15 }}
                                    className="absolute bottom-full right-0 mb-1 bg-white border border-[#e4e7eb] rounded-[10px] shadow-lg py-1 min-w-[160px] z-10"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <button
                                      onClick={() => {
                                        setOpenMenuId(null);
                                        setDisassociateTarget(assocCustomer);
                                      }}
                                      className="w-full flex items-center gap-2.5 px-3 py-2.5 text-left hover:bg-[#fff5f5] active:bg-[#fee2e2] transition-colors"
                                    >
                                      <X className="w-4 h-4 text-[#EB5757] shrink-0" />
                                      <span className="text-[13px] font-medium text-[#EB5757]">Disassociate</span>
                                    </button>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Floating Create New FAB */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 24 }}
              onClick={() => toast.info('Create new association')}
              whileTap={{ scale: 0.95 }}
              className="fixed bottom-6 right-4 z-50 flex items-center gap-2 bg-gradient-to-r from-[#F78200] to-[#FF9A33] text-white px-4 h-[48px] rounded-full shadow-[0px_4px_20px_rgba(247,130,0,0.35)] transition-colors"
            >
              <span className="text-[20px] leading-none font-light">+</span>
              <span className="text-[14px] font-medium">Create New</span>
            </motion.button>

            {/* Disassociate confirmation bottom sheet */}
            <AnimatePresence>
              {disassociateTarget && (
                <>
                  <motion.div
                    key="dis-backdrop"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    onClick={() => setDisassociateTarget(null)}
                    className="fixed inset-0 bg-black/40 z-[80]"
                  />
                  <motion.div
                    key="dis-sheet"
                    initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
                    transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                    className="fixed bottom-0 left-0 right-0 z-[90] bg-white rounded-t-[20px] pb-8"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Handle */}
                    <div className="flex justify-center pt-3 pb-1">
                      <div className="w-10 h-1 bg-[#e4e7eb] rounded-full" />
                    </div>

                    <div className="px-5 pt-4 pb-2">
                      {/* Icon */}
                      <div className="w-12 h-12 rounded-full bg-[rgba(235,87,87,0.1)] flex items-center justify-center mx-auto mb-4">
                        <X className="w-5 h-5 text-[#EB5757]" />
                      </div>

                      <h3 className="text-[18px] font-semibold text-[#333] text-center mb-1">Disassociate?</h3>
                      <p className="text-[13px] text-[#828282] text-center mb-1">
                        You're about to remove
                      </p>
                      <p className="text-[14px] font-semibold text-[#4f4f4f] text-center mb-1">
                        {disassociateTarget.name}
                      </p>
                      <p className="text-[13px] text-[#828282] text-center mb-6">
                        from <span className="font-medium text-[#4f4f4f]">{selectedAssociation.type}</span> associations. This cannot be undone.
                      </p>

                      <div className="flex gap-3">
                        <button
                          onClick={() => setDisassociateTarget(null)}
                          className="flex-1 h-[50px] bg-white border border-[#e4e7eb] text-[#828282] font-medium rounded-[10px] text-[15px] active:scale-[0.98] transition-all"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => {
                            setAssociationCustomers(prev => prev.filter(c => c.id !== disassociateTarget.id));
                            toast.success(`${disassociateTarget.name} disassociated`);
                            setDisassociateTarget(null);
                          }}
                          className="flex-1 h-[50px] bg-[#EB5757] text-white font-medium rounded-[10px] text-[15px] active:scale-[0.98] transition-all shadow-sm"
                        >
                          Disassociate
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Check-In Modal */}
      {showCheckInModal && (
        <div className="fixed inset-0 bg-black/50 z-[70] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Animated Header Visual */}
            <div className="relative h-[180px] bg-gradient-to-br from-[#7CC6EA] to-[#0095DA] overflow-hidden">
              {/* Animated circles in background */}
              <motion.div
                className="absolute top-10 right-10 w-32 h-32 rounded-full bg-white/10"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                  ease: 'easeInOut'
                }}
              />
              <motion.div
                className="absolute bottom-5 left-5 w-24 h-24 rounded-full bg-white/10"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.2, 0.4, 0.2]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  delay: 0.5,
                  ease: 'easeInOut'
                }}
              />

              {/* Map view with store and user location */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full">
                  {/* Map grid lines - subtle background */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0" style={{
                      backgroundImage: `
                        linear-gradient(white 1px, transparent 1px),
                        linear-gradient(90deg, white 1px, transparent 1px)
                      `,
                      backgroundSize: '30px 30px'
                    }} />
                  </div>

                  {/* Curved road elements */}
                  <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 200 180" preserveAspectRatio="none">
                    <path d="M0,90 Q50,70 100,90 T200,90" stroke="white" strokeWidth="3" fill="none" strokeDasharray="8,4" />
                    <path d="M50,0 Q70,90 50,180" stroke="white" strokeWidth="2" fill="none" strokeDasharray="6,3" />
                  </svg>

                  {/* Connection line from user to store */}
                  <motion.div
                    className="absolute"
                    style={{
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '120px',
                      height: '2px'
                    }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.3, duration: 0.6, ease: 'easeOut' }}
                  >
                    <div className="w-full h-full bg-white/40 relative overflow-hidden">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
                        animate={{ x: ['-100%', '200%'] }}
                        transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                      />
                    </div>
                  </motion.div>

                  {/* Proximity radius circle */}
                  <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.3 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                  >
                    <div className="w-32 h-32 rounded-full border-2 border-dashed border-white" />
                  </motion.div>

                  {/* Store pin - center */}
                  <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    initial={{ scale: 0, y: -20 }}
                    animate={{ scale: 1, y: 0 }}
                    transition={{ delay: 0.4, type: 'spring', stiffness: 200, damping: 15 }}
                  >
                    <div className="relative">
                      {/* Store pin shadow */}
                      <motion.div
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-8 h-2 bg-black/20 rounded-full blur-sm"
                        animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.3, 0.2] }}
                        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                      />
                      
                      {/* Store pin body */}
                      <div className="relative">
                        <div className="w-12 h-12 bg-[#F78200] rounded-t-full rounded-bl-full rounded-br-sm rotate-45 shadow-lg" />
                        
                        {/* Store icon in pin */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-45">
                          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                            <Store className="w-5 h-5 text-[#F78200]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* User location pin - offset to the right */}
                  <motion.div
                    className="absolute top-1/2 left-1/2 -translate-y-1/2"
                    style={{ marginLeft: '60px' }}
                    initial={{ scale: 0, y: -20 }}
                    animate={{ scale: 1, y: 0 }}
                    transition={{ delay: 0.6, type: 'spring', stiffness: 200, damping: 15 }}
                  >
                    <div className="relative">
                      {/* Pulsing rings around user location */}
                      <motion.div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                        animate={{
                          scale: [1, 2, 1],
                          opacity: [0.6, 0, 0.6]
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 2,
                          ease: 'easeOut'
                        }}
                      >
                        <div className="w-12 h-12 rounded-full bg-[#0095DA]/30" />
                      </motion.div>
                      <motion.div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                        animate={{
                          scale: [1, 2, 1],
                          opacity: [0.4, 0, 0.4]
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 2,
                          delay: 0.5,
                          ease: 'easeOut'
                        }}
                      >
                        <div className="w-12 h-12 rounded-full bg-[#0095DA]/30" />
                      </motion.div>

                      {/* User pin shadow */}
                      <motion.div
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-6 h-1.5 bg-black/20 rounded-full blur-sm"
                        animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.3, 0.2] }}
                        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                      />
                      
                      {/* User pin body */}
                      <motion.div
                        className="relative z-10"
                        animate={{
                          y: [0, -4, 0]
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 2,
                          ease: 'easeInOut'
                        }}
                      >
                        {/* User location dot */}
                        <div className="w-10 h-10 bg-[#0095DA] rounded-full shadow-lg flex items-center justify-center border-4 border-white">
                          <motion.div
                            className="w-3 h-3 bg-white rounded-full"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                          />
                        </div>
                        
                        {/* User label */}
                        <motion.div
                          className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white/90 px-2 py-0.5 rounded-full text-[10px] font-medium text-[#0095DA] shadow-sm"
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.8, duration: 0.3 }}
                        >
                          You
                        </motion.div>
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Distance indicator */}
                  <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-8 bg-white/90 px-3 py-1 rounded-full text-[11px] font-semibold text-[#4f4f4f] shadow-md flex items-center gap-1"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9, duration: 0.3 }}
                  >
                    <MapPin className="w-3 h-3 text-[#F78200]" />
                    <span>{customer.distance} away</span>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h2 className="text-[#1a1a1a] text-[22px] font-semibold text-center mb-8">
                Are you at the store?
              </h2>

              {/* Action Buttons */}
              <div className="space-y-3">
                {/* Check In Button */}
                <motion.button
                  onClick={handleCheckIn}
                  disabled={isCheckingIn}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full px-6 py-4 rounded-xl text-[15px] font-semibold transition-all shadow-sm ${
                    isCheckingIn
                      ? 'bg-[#0095DA]/80 text-white cursor-wait'
                      : 'bg-gradient-to-r from-[#0095DA] to-[#0086c4] text-white hover:shadow-md active:shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    {isCheckingIn ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        />
                        <span>Verifying location...</span>
                      </>
                    ) : (
                      <>
                        <MapPin className="w-5 h-5" />
                        <span>Yes, Check Me In</span>
                      </>
                    )}
                  </div>
                </motion.button>

                {/* Divider */}
                <div className="flex items-center gap-3 py-2">
                  <div className="flex-1 h-[1px] bg-[#e4e7eb]" />
                  <span className="text-[12px] text-[#828282] font-medium">OR</span>
                  <div className="flex-1 h-[1px] bg-[#e4e7eb]" />
                </div>

                {/* Not At Store Button */}
                <motion.button
                  onClick={handleNotAtStore}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-6 py-4 rounded-xl text-[15px] font-medium transition-all bg-white border-2 border-[#e4e7eb] text-[#4f4f4f] hover:bg-[#f9f9f9] hover:border-[#d0d0d0] active:bg-[#f0f0f0]"
                >
                  <span>I'm Not at the Store</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Start Day Form Modal */}
      {showStartDayForm && (
        <div className="fixed inset-0 bg-black/50 z-[70] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#e4e7eb]">
              <h2 className="text-[#1a1a1a] text-[18px] font-semibold">Start Your Day</h2>
              <p className="text-[#828282] text-[12px] mt-1">{format(new Date(), 'EEEE, MMM dd, yyyy')}</p>
            </div>

            {/* Form Content */}
            <div className="p-6 space-y-4">
              {/* Purpose Field */}
              <div>
                <label className="text-[#4f4f4f] font-medium mb-2 block text-[14px]">
                  Purpose <span className="text-[#F78200]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Visit clients, Team meeting..."
                  value={startDayFormData.purpose}
                  onChange={(e) => setStartDayFormData({ ...startDayFormData, purpose: e.target.value })}
                  className="w-full px-4 py-3 border border-[#e4e7eb] rounded-lg text-[14px] text-[#4f4f4f] placeholder:text-[#bdbdbd] focus:outline-none focus:border-[#4f4f4f] transition-all"
                  autoFocus
                />
              </div>

              {/* Starting Location Field */}
              <div>
                <label className="text-[#4f4f4f] font-medium mb-2 block text-[14px]">
                  Starting Location
                </label>
                <input
                  type="text"
                  placeholder="Office, Home, Field..."
                  value={startDayFormData.location}
                  onChange={(e) => setStartDayFormData({ ...startDayFormData, location: e.target.value })}
                  className="w-full px-4 py-3 border border-[#e4e7eb] rounded-lg text-[14px] text-[#4f4f4f] placeholder:text-[#bdbdbd] focus:outline-none focus:border-[#4f4f4f] transition-all"
                />
              </div>

              {/* Notes Field */}
              <div>
                <label className="text-[#4f4f4f] text-[13px] font-medium mb-2 block">
                  Notes
                </label>
                <textarea
                  placeholder="Additional notes or goals for today..."
                  value={startDayFormData.notes}
                  onChange={(e) => setStartDayFormData({ ...startDayFormData, notes: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 border border-[#e4e7eb] rounded-lg text-[14px] text-[#4f4f4f] placeholder:text-[#bdbdbd] focus:outline-none focus:border-[#4f4f4f] transition-all resize-none"
                />
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-6 py-4 border-t border-[#e4e7eb] flex gap-3">
              <button
                onClick={() => {
                  setShowStartDayForm(false);
                  setStartDayFormData({ purpose: '', location: '', notes: '' });
                  setShowCheckInModal(true);
                }}
                className="flex-1 px-4 py-3 border border-[#e4e7eb] rounded-lg text-[14px] text-[#828282] font-medium hover:bg-[#f9f9f9] active:scale-[0.98] transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitStartDay}
                className="flex-1 px-4 py-3 bg-[#F78200] rounded-lg text-[14px] text-white font-medium hover:bg-[#E67500] active:scale-[0.98] transition-all"
              >
                Start Day
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Customer Stock Page */}
      <CustomerStockPage
        isOpen={isStockPageOpen}
        onClose={() => setIsStockPageOpen(false)}
        customerName={customer.name}
      />

      {/* End Joint Call Confirmation Modal */}
      {showEndJointCallConfirm && (
        <div className="fixed inset-0 bg-black/50 z-[80] flex items-center justify-center p-4" onClick={() => setShowEndJointCallConfirm(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#e4e7eb]">
              <h2 className="text-[#1a1a1a] text-[18px] font-semibold">End Joint Call</h2>
              <p className="text-[#828282] text-[12px] mt-1">
                Are you sure you want to end this joint call?
              </p>
            </div>

            {/* Actions */}
            <div className="p-6 flex gap-3">
              <button
                onClick={() => setShowEndJointCallConfirm(false)}
                className="flex-1 px-4 py-3 bg-white border border-[#e4e7eb] text-[#4f4f4f] rounded-lg text-[14px] font-medium hover:bg-gray-50 active:scale-[0.98] transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleEndJointCall}
                className="flex-1 px-4 py-3 bg-[#ef4444] text-white rounded-lg text-[14px] font-medium hover:bg-[#dc2626] active:scale-[0.98] transition-all"
              >
                End Call
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Available Assets Page Overlay */}
      <AnimatePresence>
        {isAvailableAssetsOpen && (
          <AvailableAssetsPage 
            onBack={() => setIsAvailableAssetsOpen(false)} 
            customerName={customer.name}
          />
        )}
      </AnimatePresence>

      {/* Activity History Sheet */}
      <AnimatePresence>
        {isActivityHistoryOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsActivityHistoryOpen(false)}
              className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-[#fff] z-[101] rounded-t-[24px] max-h-[85vh] overflow-hidden flex flex-col"
            >
              <div className="flex justify-center py-3">
                <div className="w-12 h-1.5 bg-[#e0e0e0] rounded-full" />
              </div>
              <div className="px-6 pb-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-[20px] font-medium text-[#1a1a1a]">Activity History</h3>
                <button 
                  onClick={() => setIsActivityHistoryOpen(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6">
                <CustomerActivityHistoryPage
                  isOpen={true}
                  onClose={() => setIsActivityHistoryOpen(false)}
                  customerName={customer.name}
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Pending Moves Popup - Shown after check-in */}
      <AnimatePresence>
        {showNewNotePopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowNewNotePopup(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[200] flex items-center justify-center px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col max-h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header with Animated Icon */}
              <div className="px-6 pt-8 pb-4 text-center shrink-0">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ 
                    delay: 0.1, 
                    type: 'spring', 
                    stiffness: 200,
                    damping: 15
                  }}
                  className="w-16 h-16 bg-[#f5f5f5] rounded-full flex items-center justify-center mx-auto mb-4 relative"
                >
                  <motion.svg 
                    className="w-8 h-8 text-[#4f4f4f]" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                    animate={{ 
                      rotate: [0, -10, 10, -10, 0],
                    }}
                    transition={{
                      delay: 0.5,
                      duration: 0.6,
                      ease: "easeInOut"
                    }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </motion.svg>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.2, 1] }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                    className="absolute -top-1 -right-1 w-4 h-4 bg-[#F78200] rounded-full"
                  />
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-[#1a1a1a] text-[18px] font-medium"
                >
                  New Notes
                </motion.h2>
              </div>

              {/* Moves Content */}
              <div className="flex-1 overflow-y-auto px-6 py-2 no-scrollbar">
                <div className="space-y-3 pb-4">
                  {customer.notes.map((note, index) => (
                    <motion.div
                      key={note.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + (index * 0.1) }}
                      className="bg-[#f8f6f1] border border-[#edd99a] rounded-[14px] p-4 shadow-sm relative text-left"
                    >
                      <h4 className="text-[#333] font-bold text-[15px] mb-1">{note.title}</h4>
                      <p className="text-[#4f4f4f] text-[14px] leading-relaxed mb-2">{note.text}</p>
                      <p className="text-[#828282] text-[12px]">
                        {note.timestamp} - By: <span className="text-[#333] font-medium">{note.author}</span>
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="px-6 pb-8 pt-4 shrink-0">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowNewNotePopup(false)}
                  className="w-full bg-[#f5f5f5] text-[#4f4f4f] rounded-xl text-[14px] font-medium hover:bg-[#ebebeb] active:bg-[#e0e0e0] transition-colors px-[24px] py-[14px]"
                >
                  Got it, Thanks!
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <TasksBottomSheet 
        isOpen={isStockTasksModalOpen} 
        onClose={() => setIsStockTasksModalOpen(false)} 
        tasks={sortedStockTasks}
        onDone={handleStockTaskDone}
        onDiscard={handleStockTaskDiscard}
        onAttempt={handleStockTaskAttempt}
      />

      <RemarkModal 
        isOpen={remarkModal.isOpen} 
        onClose={() => setRemarkModal(prev => ({ ...prev, isOpen: false }))} 
        onSubmit={handleRemarkSubmit}
        action={remarkModal.action}
      />

      <AddTaskModal 
        isOpen={isAddTaskModalOpen}
        onClose={() => setIsAddTaskModalOpen(false)}
        onAdd={handleAddTask}
      />

      {/* All Notes Bottom Sheet */}
      <AnimatePresence>
        {isAllNotesSheetOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAllNotesSheetOpen(false)}
              className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-[#fff] z-[101] rounded-t-[24px] max-h-[85vh] overflow-hidden flex flex-col"
            >
              {/* Handle */}
              <div className="flex justify-center py-3">
                <div className="w-12 h-1.5 bg-[#e0e0e0] rounded-full" />
              </div>

              {/* Header */}
              <div className="px-6 pb-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-[20px] font-bold text-[#1a1a1a]">Customer Notes</h3>
                <button 
                  onClick={() => setIsAllNotesSheetOpen(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {customer.notes.map((note) => (
                  <div key={note.id} className="bg-[#f8f6f1] border border-[#edd99a] rounded-[14px] p-4">
                    <h4 className="text-[#333] font-bold text-[15px] mb-1">{note.title}</h4>
                    <p className="text-[#4f4f4f] text-[14px] leading-relaxed mb-2">
                      {note.text}
                    </p>
                    <p className="text-[#828282] text-[12px]">
                      {note.timestamp} - By: <span className="text-[#333] font-medium">{note.author}</span>
                    </p>
                  </div>
                ))}
              </div>

              {/* Footer Action */}
              <div className="p-6 bg-white border-t border-gray-100 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
                                <button 
                  onClick={() => {
                    setIsAllNotesSheetOpen(false);
                    toast.info('Opening add note...');
                  }}
                  className="w-full h-[52px] bg-[#edd99a] text-[#333] rounded-xl text-[16px] font-medium active:scale-[0.98] transition-all text-[#4f4f4f]"
                >
                  + Add New Note
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
};