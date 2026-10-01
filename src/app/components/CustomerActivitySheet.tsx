import React from 'react';
import { X, Copy } from 'lucide-react';
import { toast } from 'sonner';
import {
  ResponsiveModal,
  ResponsiveModalContent,
  ResponsiveModalTitle,
  ResponsiveModalDescription,
} from './ui/responsive-modal';
import svgPaths from '../../imports/svg-crl9xu7de1';

// Duplicate interface to avoid circular deps or complex refactoring
export interface CustomerActivity {
  id: string;
  customerName: string;
  address: string;
  activityType: string;
  subtype: string;
  customerClass: string;
  chain: string;
  stage: string;
  route: string;
  checkInTime?: string;
  checkOutTime?: string;
  activitiesCount: number;
  isGpsVerified: boolean;
  status: 'Scheduled' | 'Jump';
  image?: string;
  coordinates?: { lat: number, lng: number };
  timestamp?: string;
  jointCallWith?: string[]; // Array of user names for joint calls
}

interface CustomerActivitySheetProps {
  activity: CustomerActivity | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CustomerActivitySheet: React.FC<CustomerActivitySheetProps> = ({ activity, isOpen, onClose }) => {
  if (!activity) return null;

  // Helper for GPS Verified check (green checkmark logic from Figma)
  const isGpsVerified = activity.isGpsVerified;

  // Dynamic Data Generation
  const generateActivities = () => {
      const activityNames = ['Order', 'Payment', 'Dispatch', 'Return', 'Stock Check'];
      const count = activity.activitiesCount || 2;
      
      return Array.from({ length: count }).map((_, i) => {
          const activityName = activityNames[Math.floor(Math.random() * activityNames.length)];
          const value = `₹${(Math.floor(Math.random() * 50) + 1) * 1000}`;
          
          // Generate realistic sequential times
          let hour = 10; 
          let min = 15 + (i * 20);
          if (min >= 60) {
              hour += Math.floor(min / 60);
              min = min % 60;
          }
          const timeStr = `${hour}:${min.toString().padStart(2, '0')} AM`;
          
          // Generate transaction ID for value-based activities
          const hasTransaction = ['Order', 'Payment', 'Dispatch', 'Return'].includes(activityName);
          let transactionId = '';
          if (hasTransaction) {
            const prefix = activityName === 'Order' ? 'ORD' : 
                          activityName === 'Payment' ? 'PAY' : 
                          activityName === 'Dispatch' ? 'DSP' : 'RET';
            transactionId = `${prefix}-2026-${Math.floor(1000 + Math.random() * 9000)}`;
          }
          
          // Get current date
          const date = new Date(activity.timestamp || new Date()).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

          return { 
            activityName, 
            value: hasTransaction ? value : undefined, 
            time: timeStr,
            date,
            transactionId: hasTransaction ? transactionId : undefined
          };
      });
  };

  // Copy to clipboard with fallback
  const copyToClipboard = (text: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => {
          toast.success('Transaction ID copied!', { duration: 2000 });
        })
        .catch(() => {
          fallbackCopy(text);
        });
    } else {
      fallbackCopy(text);
    }
  };

  const fallbackCopy = (text: string) => {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
      document.execCommand('copy');
      toast.success('Transaction ID copied!', { duration: 2000 });
    } catch (err) {
      toast.error('Failed to copy. Please copy manually.', { duration: 2000 });
    }
    
    document.body.removeChild(textArea);
  };

  const detailedActivities = React.useMemo(() => generateActivities(), [activity.id]);

  return (
    <ResponsiveModal open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <ResponsiveModalContent className="max-h-[85vh] bg-[#f9f9f9] rounded-t-[20px] md:rounded-lg md:max-w-xl h-auto flex flex-col p-0">
        
        {/* Header - Transparent background, no border if preferred or keep minimal */}
        <div className="flex items-center justify-between px-4 py-4 shrink-0 md:rounded-t-lg">
            <ResponsiveModalTitle className="text-[#4f4f4f] text-[18px] font-medium leading-[1.4]">Activity List</ResponsiveModalTitle>
            <button onClick={onClose} className="p-1 hover:bg-gray-100 active:bg-gray-200 active:scale-95 rounded-full transition-all touch-manipulation">
                <X className="w-6 h-6 text-[#4f4f4f]" />
            </button>
        </div>

        <div className="sr-only">
          <ResponsiveModalDescription>Details of the selected customer activity</ResponsiveModalDescription>
        </div>

        <div className="flex-1 overflow-y-auto p-4 pt-0">
            
            {/* Customer Card (Frame 4 adaptation) - Optimized Layout */}
            <div className={`relative bg-white rounded-[10px] border border-[#e4e7eb] w-full mb-6 overflow-hidden mt-4`}>
                
                {/* Status Badge */}
                <div className="absolute top-0 right-0 bg-[rgba(245,130,32,0.1)] rounded-bl-[5px] rounded-tr-[10px] h-[16px] w-[70px] flex items-center justify-center z-10">
                    <span className="text-[#f58220] text-[10px] font-medium">{activity.status}</span>
                </div>

                <div className={`p-[18px] ${activity.jointCallWith && activity.jointCallWith.length > 0 ? 'h-[215px]' : 'h-[180px]'} w-full flex flex-col`}>
                     <div className="flex gap-4 mb-3">
                         {/* Image Box */}
                         <div className="size-[80px] shrink-0">
                             <div className="size-full bg-[rgba(228,231,235,0.4)] rounded-[10px] border border-[#e4e7eb] overflow-hidden">
                                {activity.image ? (
                                    <img 
                                        src={activity.image} 
                                        alt={activity.customerName}
                                        className="size-full object-cover"
                                    />
                                ) : (
                                    <div className="size-full flex items-center justify-center bg-gray-200">
                                        <span className="text-gray-400 text-xs">No Img</span>
                                    </div>
                                )}
                             </div>
                         </div>
            
                         {/* Text Content */}
                         <div className="flex-1 min-w-0 pr-10">
                             <h3 className="text-[#4f4f4f] text-[16px] font-medium leading-[1.4] mb-1 truncate">
                                {activity.customerName}
                             </h3>
                             <p className="text-[#828282] text-[12px] font-normal leading-[1.4] truncate">
                                {activity.address}
                             </p>
                             <div className="flex items-center gap-2 mt-2">
                                 <div className="size-[20px] bg-white rounded-[4px] border border-[#e4e7eb] flex items-center justify-center">
                                    <div className="size-[16px]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                                        <g id="Frame 2609207">
                                          <path d={svgPaths.p1fb86940} fill="#3BBC64" id="Vector" />
                                        </g>
                                      </svg>
                                    </div>
                                 </div>
                                 <span className="text-[#4f4f4f] text-[14px] font-normal leading-[1.4]">
                                    {activity.subtype}
                                 </span>
                             </div>
                         </div>
                     </div>
            
                     {/* Stats Line */}
                     <div className="mt-auto pt-2 border-t border-dashed border-[#e4e7eb] flex items-center justify-between">
                         <div className="flex flex-col gap-2 text-[14px] text-[#4f4f4f]">
                            {/* First Line: Activities & Verification */}
                            <div className="flex items-center gap-2">
                                <span>{activity.activitiesCount} Activities</span>
                                {activity.isGpsVerified && (
                                    <>
                                        <span className="text-[#e4e7eb]">|</span>
                                        <span className="text-[#468847] font-medium">GPS Verified</span>
                                    </>
                                )}
                            </div>
                            
                            {/* Second Line: Date & Timings */}
                            <div className="flex items-center gap-2">
                                <span className="text-[#828282]">{new Date(activity.timestamp || new Date()).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}</span>
                                <span className="text-[#e4e7eb]">|</span>
                                <div className="flex items-center gap-2">
                                    <span>In: {activity.checkInTime || '--:--'}</span>
                                    <span className="text-[#e4e7eb]">|</span>
                                    <span>Out: {activity.checkOutTime || '--:--'}</span>
                                </div>
                            </div>

                            {/* Third Line: Joint Call Info (if applicable) */}
                            {activity.jointCallWith && activity.jointCallWith.length > 0 && (
                              <div className="flex items-center gap-1.5 text-[13px] mt-1 mb-4">
                                <svg className="w-3.5 h-3.5 text-[#828282]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                                <span className="font-normal text-[#828282]">Joint Call with <span className="text-[#4f4f4f]">{activity.jointCallWith.join(', ')}</span></span>
                              </div>
                            )}
                         </div>
                     </div>
                </div>
            </div>

            {/* Activities List */}
            <div className="space-y-3">
                {detailedActivities.map((item, idx) => (
                    <div 
                      key={idx}
                      className="bg-white rounded-[10px] border border-[#e4e7eb] p-3 hover:border-[#0095DA] transition-colors"
                    >
                      {/* Activity Name */}
                      <h3 className="text-[#333] text-[15px] font-medium mb-2">
                        {item.activityName}
                      </h3>

                      {/* Date & Time - Left Aligned */}
                      <div className={`flex items-center gap-1.5 text-[12px] text-[#828282] ${(item.value || item.transactionId) ? 'mb-2' : ''}`}>
                        <span>{item.date}</span>
                        <span>•</span>
                        <span>{item.time}</span>
                      </div>

                      {/* Value & Transaction ID */}
                      {(item.value || item.transactionId) && (
                        <div className="flex items-center gap-4 pt-2 border-t border-[#e4e7eb]">
                          {item.value && (
                            <div className="flex items-center gap-1.5">
                              <span className="text-[#828282] text-[12px]">Value:</span>
                              <span className="text-[#333] text-[13px] font-semibold">{item.value}</span>
                            </div>
                          )}
                          {item.transactionId && (
                            <div className="flex items-center gap-1.5">
                              <span className="text-[#828282] text-[12px]">ID:</span>
                              <button 
                                onClick={() => copyToClipboard(item.transactionId!)}
                                className="flex items-center gap-1 text-[#4f4f4f] text-[11px] font-mono bg-[#f9f9f9] px-2 py-0.5 rounded hover:bg-[#e4e7eb] active:scale-95 transition-all"
                              >
                                {item.transactionId}
                                <Copy className="w-3 h-3" />
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                ))}
            </div>

        </div>
      </ResponsiveModalContent>
    </ResponsiveModal>
  );
};