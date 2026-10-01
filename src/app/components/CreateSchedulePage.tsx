import React, { useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronRight,
  Clock,
  Calendar,
  Check,
  Plus,
  X,
  ShoppingCart,
  CreditCard,
  Eye,
  FileText,
  ClipboardCheck,
  MapPin,
  Phone,
  ShieldCheck,
  ArrowLeft,
  AlertCircle,
  MessageSquare,
  ChevronDown,
} from 'lucide-react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import { toast } from 'sonner';
import { Button } from "./ui/button";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerFooter } from "./ui/drawer";
import { buildTeamHierarchy, findMemberById, type TeamMember } from './teamHierarchyData';
import { TeamSelectionDrawer } from "./TeamSelectionDrawer";

interface Activity {
  id: string;
  name: string;
  icon: React.ReactNode;
  isFormActivity?: boolean;
  description?: string;
}

interface LinkedItem {
  id: string;
  submissionId: string;
  type: 'complaint' | 'feedback';
  description: string;
  submittedBy: string;
  submittedOn: string;
  status: 'Open' | 'In Review' | 'Resolved' | 'Acknowledged' | 'Pending Review';
  orderId?: string;
}

interface ResolutionLink {
  type: 'complaint' | 'feedback' | 'general';
  item?: LinkedItem;
}

const RESOLUTION_ID = 'act-6';

const AVAILABLE_ACTIVITIES: Activity[] = [
  { id: 'act-1', name: 'Order Placement', icon: <ShoppingCart className="w-[18px] h-[18px]" />, description: 'Place or review product orders' },
  { id: 'act-2', name: 'Payment Collection', icon: <CreditCard className="w-[18px] h-[18px]" />, description: 'Collect outstanding payments' },
  { id: 'act-3', name: 'Product Demo', icon: <Eye className="w-[18px] h-[18px]" />, description: 'Demonstrate new products or samples' },
  { id: 'act-4', name: 'Survey / Feedback', icon: <FileText className="w-[18px] h-[18px]" />, description: 'Gather customer survey or feedback' },
  { id: 'act-5', name: 'Stock Audit', icon: <ClipboardCheck className="w-[18px] h-[18px]" />, description: 'Verify inventory levels on-site' },
  { id: RESOLUTION_ID, name: 'Resolution', icon: <ShieldCheck className="w-[18px] h-[18px]" />, isFormActivity: true, description: 'Follow up on a complaint or feedback' },
];

const MOCK_LINKED_ITEMS: LinkedItem[] = [
  {
    id: 'li-1', submissionId: '#CMP-2026-0841', type: 'complaint',
    description: 'Incorrect billing on last invoice — amount charged was higher than agreed rate.',
    submittedBy: 'Pharmacy Manager', submittedOn: '12 Jun 2026',
    status: 'Open', orderId: 'ORD-2026-4421',
  },
  {
    id: 'li-2', submissionId: '#CMP-2026-0799', type: 'complaint',
    description: 'Product delivery delayed by 5 days, affecting stock availability.',
    submittedBy: 'Store Owner', submittedOn: '05 Jun 2026',
    status: 'In Review', orderId: 'ORD-2026-4310',
  },
  {
    id: 'li-3', submissionId: '#FBK-2026-0312', type: 'feedback',
    description: 'Sales rep was helpful and knowledgeable. Would appreciate faster sample delivery.',
    submittedBy: 'Dr. Ravi Sharma', submittedOn: '10 Jun 2026',
    status: 'Acknowledged',
  },
  {
    id: 'li-4', submissionId: '#FBK-2026-0287', type: 'feedback',
    description: 'New product brochures are excellent. Pricing sheet needs updating for Q3.',
    submittedBy: 'Clinic Admin', submittedOn: '01 Jun 2026',
    status: 'Pending Review',
  },
];

const STATUS_STYLE: Record<string, { bg: string; text: string; dot: string }> = {
  'Open':         { bg: 'bg-[#fff0ec]', text: 'text-[#eb5757]', dot: 'bg-[#eb5757]' },
  'In Review':    { bg: 'bg-[#fff8ec]', text: 'text-[#f78200]', dot: 'bg-[#f78200]' },
  'Resolved':     { bg: 'bg-[#edfff4]', text: 'text-[#27ae60]', dot: 'bg-[#27ae60]' },
  'Acknowledged': { bg: 'bg-[#ecf5ff]', text: 'text-[#0095da]', dot: 'bg-[#0095da]' },
  'Pending Review': { bg: 'bg-[#f5f0ff]', text: 'text-[#9b59b6]', dot: 'bg-[#9b59b6]' },
};

const TEAM_ACTIVITIES_CATALOG = [
  { id: 'ta-1', name: 'Construction Season Launch', description: 'Pre-season planning and material briefing for distributors' },
  { id: 'ta-2', name: 'Territory Review Meeting', description: 'Quarterly targets and performance review with area manager' },
  { id: 'ta-3', name: 'New Product Launch Event', description: 'Introduction of new tiles, cement and hardware portfolio' },
  { id: 'ta-4', name: 'Contractor Engagement Meet', description: 'Contractor meet and product specification session' },
  { id: 'ta-5', name: 'Distributor Annual Conference', description: 'Annual distributor meet, scheme briefing and awards' },
];

export function CreateSchedulePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedCustomerIds = [], selectedTeamActivityIds = [] } = location.state || {};
  const contentRef = useRef<HTMLDivElement>(null);

  // User Selection State
  const [rootTeamData] = useState(() => buildTeamHierarchy());
  const [selectedUserId, setSelectedUserId] = useState<string>(() => rootTeamData[0]?.id || 'sm-1');
  const [currentTeamData, setCurrentTeamData] = useState<TeamMember[]>(() => rootTeamData[0]?.teamMembers || []);
  const [navigationHistory, setNavigationHistory] = useState<{userId: string, data: TeamMember[], userName: string, userRole: string}[]>([]);
  const [isTeamSelectionDrawerOpen, setIsTeamSelectionDrawerOpen] = useState(false);

  const selectedUser = findMemberById(rootTeamData, selectedUserId);

  // Form States
  const [scheduleType, setScheduleType] = useState<'Visit' | 'Call'>('Visit');
  const [fromDate, setFromDate] = useState('2026-06-25');
  const [toDate, setToDate] = useState('2026-06-25');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('18:00');
  const [remarks, setRemarks] = useState('');
  
  // Specific activities
  const [selectedActivityIds, setSelectedActivityIds] = useState<string[]>([]);
  const [isActivityDrawerOpen, setIsActivityDrawerOpen] = useState(false);
  // Resolution linking flow state
  const [activitySheetStep, setActivitySheetStep] = useState<'activities' | 'link-type' | 'link-items'>('activities');
  const [linkItemType, setLinkItemType] = useState<'complaint' | 'feedback' | null>(null);
  const [resolutionLink, setResolutionLink] = useState<ResolutionLink | null>(null);

  const handleBack = () => {
    navigate(-1);
  };

  const handleFinalize = () => {
    if (selectedTeamActivityIds.length > 0) {
      const resolved = TEAM_ACTIVITIES_CATALOG
        .filter(ta => selectedTeamActivityIds.includes(ta.id))
        .map(ta => ({ name: ta.name, desc: ta.description, time: `${startTime} - ${endTime}` }));
      sessionStorage.setItem('scheduledTeamActivities', JSON.stringify(resolved));
    } else {
      sessionStorage.removeItem('scheduledTeamActivities');
    }
    toast.success('Schedule created successfully!');
    navigate('/schedule');
  };

  const openActivityDrawer = () => {
    setActivitySheetStep('activities');
    setLinkItemType(null);
    setIsActivityDrawerOpen(true);
  };

  const closeActivityDrawer = () => {
    setIsActivityDrawerOpen(false);
    setTimeout(() => {
      setActivitySheetStep('activities');
      setLinkItemType(null);
    }, 300);
  };

  const toggleActivity = (id: string) => {
    if (id === RESOLUTION_ID) {
      if (selectedActivityIds.includes(id)) {
        setSelectedActivityIds(prev => prev.filter(item => item !== id));
        setResolutionLink(null);
      } else if (selectedCustomerIds.length === 1) {
        // Single customer → trigger link-type flow
        setActivitySheetStep('link-type');
        setIsActivityDrawerOpen(true);
      } else {
        // Multiple customers — add as plain activity
        setSelectedActivityIds(prev => [...prev, id]);
      }
    } else {
      setSelectedActivityIds(prev =>
        prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
      );
    }
  };

  const handleLinkTypeSelect = (type: 'complaint' | 'feedback' | 'general') => {
    if (type === 'general') {
      setResolutionLink({ type: 'general' });
      setSelectedActivityIds(prev => prev.includes(RESOLUTION_ID) ? prev : [...prev, RESOLUTION_ID]);
      closeActivityDrawer();
    } else {
      setLinkItemType(type);
      setActivitySheetStep('link-items');
    }
  };

  const handleLinkedItemSelect = (item: LinkedItem) => {
    setResolutionLink({ type: item.type, item });
    setSelectedActivityIds(prev => prev.includes(RESOLUTION_ID) ? prev : [...prev, RESOLUTION_ID]);
    closeActivityDrawer();
  };

  return (
    <div className="fixed inset-0 bg-[#f9f9f9] z-[101] overflow-hidden flex flex-col font-['Roboto',sans-serif]">
      {/* Header */}
      <div className="h-[54px] shrink-0 bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center px-4 z-50 relative">
        <div className="flex gap-[12px] items-center">
          <button 
            onClick={handleBack} 
            className="flex items-center justify-center shrink-0 p-0 hover:opacity-70 active:opacity-50 transition-opacity touch-manipulation"
          >
            <div className="w-[32px] h-[32px] rotate-180">
              <NavigateNextFill1Wght400Grad0Opsz482 />
            </div>
          </button>
          <h1 className="font-medium text-[#333] text-[18px] leading-[1.4] shrink-0 text-nowrap">
            Create Schedule
          </h1>
        </div>
      </div>

      <div ref={contentRef} className="flex-1 overflow-y-auto pb-32">
        {/* User Selector */}
        <div className="p-4 pb-0 bg-gradient-to-b from-[rgba(245,130,32,0.1)] to-[rgba(187,187,187,0.1)]">
          <div className="flex justify-between items-center mb-3">
            <div>
              <p className="text-[#828282] text-[12px] mb-1">Creating schedule for</p>
              <h2 className="text-[#4f4f4f] text-[16px] font-medium">
                {selectedUser?.isSelf ? 'My Schedule' : selectedUser?.name}
              </h2>
            </div>
            <TeamSelectionDrawer 
              isOpen={isTeamSelectionDrawerOpen}
              onOpenChange={setIsTeamSelectionDrawerOpen}
              rootUser={rootTeamData[0]}
              currentUser={selectedUser || rootTeamData[0]}
              onSelectTeam={(member) => {
                setNavigationHistory([]);
                setSelectedUserId(member.id);
                if (member.teamMembers && member.teamMembers.length > 0) {
                  setCurrentTeamData(member.teamMembers);
                } else {
                  setCurrentTeamData([]);
                }
                setTimeout(() => {
                  if (contentRef.current) {
                    contentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }, 100);
                toast.success(`Creating schedule for ${member.isSelf ? 'yourself' : member.name}`);
              }}
              trigger={
                <button className="text-[#0095da] text-[14px] font-medium hover:text-[#0095da]/80 active:scale-95 transition-all touch-manipulation">
                  Change User
                </button>
              }
            />
          </div>
          <div className="h-[1px] bg-gray-200 w-full mb-3" />
        </div>

        <div className="px-4 pt-6">
          {/* Schedule Type */}
        <div className="mb-6">
          <h2 className="text-[16px] font-medium text-[#4f4f4f] mb-3">Schedule Type</h2>
          <div className="flex bg-white border border-[#e4e7eb] rounded-[10px] p-1 shadow-sm">
            <button 
              onClick={() => setScheduleType('Visit')}
              className={`flex-1 py-2.5 rounded-[8px] text-[14px] font-medium transition-all flex items-center justify-center gap-2 ${
                scheduleType === 'Visit' 
                  ? 'bg-[#0095DA] text-white' 
                  : 'text-[#828282]'
              }`}
            >
              <MapPin className={`w-4 h-4 ${scheduleType === 'Visit' ? 'text-white' : 'text-[#bdbdbd]'}`} />
              Physical Visit
            </button>
            <button 
              onClick={() => setScheduleType('Call')}
              className={`flex-1 py-2.5 rounded-[8px] text-[14px] font-medium transition-all flex items-center justify-center gap-2 ${
                scheduleType === 'Call' 
                  ? 'bg-[#0095DA] text-white' 
                  : 'text-[#828282]'
              }`}
            >
              <Phone className={`w-4 h-4 ${scheduleType === 'Call' ? 'text-white' : 'text-[#bdbdbd]'}`} />
              Call
            </button>
          </div>
        </div>

        {/* Schedule Date & Time */}
        <div className="mb-6">
          <h2 className="text-[16px] font-medium text-[#4f4f4f] mb-3">Schedule Date & Time</h2>
          <div className="bg-white border border-[#e4e7eb] rounded-[12px] p-4 shadow-sm space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[#828282] text-[12px] mb-1.5 block">From Date</label>
                <div className="flex items-center gap-2 bg-[#fcfcfc] border border-[#f0f0f0] rounded-lg px-3 py-2.5">
                  <Calendar className="w-5 h-5 text-[#0095DA] shrink-0" />
                  <input 
                    type="date" 
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    className="text-[14px] text-[#4f4f4f] font-medium bg-transparent outline-none w-full"
                  />
                </div>
              </div>
              <div>
                <label className="text-[#828282] text-[12px] mb-1.5 block">To Date</label>
                <div className="flex items-center gap-2 bg-[#fcfcfc] border border-[#f0f0f0] rounded-lg px-3 py-2.5">
                  <Calendar className="w-5 h-5 text-[#0095DA] shrink-0" />
                  <input 
                    type="date" 
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    className="text-[14px] text-[#4f4f4f] font-medium bg-transparent outline-none w-full"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-[#f0f0f0] pt-4">
              <div>
                <label className="text-[#828282] text-[12px] mb-1.5 block">Start Time</label>
                <div className="flex items-center gap-2 bg-[#fcfcfc] border border-[#f0f0f0] rounded-lg px-3 py-2.5">
                  <Clock className="w-5 h-5 text-[#0095DA] shrink-0" />
                  <input 
                    type="time" 
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="text-[14px] text-[#4f4f4f] font-medium bg-transparent outline-none w-full"
                  />
                </div>
              </div>
              <div>
                <label className="text-[#828282] text-[12px] mb-1.5 block">End Time</label>
                <div className="flex items-center gap-2 bg-[#fcfcfc] border border-[#f0f0f0] rounded-lg px-3 py-2.5">
                  <Clock className="w-5 h-5 text-[#0095DA] shrink-0" />
                  <input 
                    type="time" 
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="text-[14px] text-[#4f4f4f] font-medium bg-transparent outline-none w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Activities */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[16px] font-medium text-[#4f4f4f]">Schedule specific activities to do on customers</h2>
          </div>
          <div className="bg-white border border-[#e4e7eb] rounded-[12px] overflow-hidden shadow-sm">
            {/* Selected activity rows */}
            {selectedActivityIds.length > 0 && (
              <div>
                {selectedActivityIds.map((id, index) => {
                  const act = AVAILABLE_ACTIVITIES.find(a => a.id === id);
                  const isResolution = id === RESOLUTION_ID;
                  return (
                    <div key={id}>
                      {index > 0 && <div className="h-[1px] bg-[#f5f5f5] mx-4" />}
                      <div className="flex items-center justify-between px-4 py-[14px]">
                        <div className="flex flex-col gap-1 flex-1 min-w-0">
                          <span className="text-[14px] text-[#4f4f4f] font-medium leading-[20px]">
                            {act?.name}
                          </span>
                          {/* Resolution link info */}
                          {isResolution && resolutionLink && (
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {resolutionLink.type === 'general' ? (
                                <span className="inline-flex items-center gap-1 text-[12px] text-[#828282] bg-[#f5f5f5] px-[8px] py-[3px] rounded-full font-medium">
                                  General follow-up
                                </span>
                              ) : (
                                <>
                                  <span className="text-[12px] text-[#0095da] font-medium">
                                    {resolutionLink.item?.submissionId}
                                  </span>
                                  <span className={`inline-flex items-center gap-1 text-[11px] px-[8px] py-[2px] rounded-full font-medium ${STATUS_STYLE[resolutionLink.item?.status || 'Open'].bg} ${STATUS_STYLE[resolutionLink.item?.status || 'Open'].text}`}>
                                    <span className={`w-[5px] h-[5px] rounded-full ${STATUS_STYLE[resolutionLink.item?.status || 'Open'].dot}`} />
                                    {resolutionLink.item?.status}
                                  </span>
                                </>
                              )}
                            </div>
                          )}
                        </div>
                        <button
                          onClick={() => toggleActivity(id)}
                          className="ml-2 p-[6px] hover:bg-[#fff0f0] text-[#eb5757] rounded-full transition-colors shrink-0"
                        >
                          <X className="w-[16px] h-[16px]" />
                        </button>
                      </div>
                    </div>
                  );
                })}
                <div className="h-[1px] bg-[#f0f0f0] mx-4" />
              </div>
            )}

            {/* Add button */}
            <div className="px-4 py-3">
              <button
                onClick={openActivityDrawer}
                className="w-full h-[48px] border border-dashed border-[#0095DA] rounded-[10px] flex items-center justify-center gap-2 text-[#0095DA] text-[14px] font-medium active:bg-[rgba(0,149,218,0.04)] transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add specific activity
              </button>
            </div>
          </div>
        </div>

        {/* Remarks */}
        <div className="mb-6">
          <h2 className="text-[16px] font-medium text-[#4f4f4f] mb-3">Remarks</h2>
          <div className="bg-white border border-[#e4e7eb] rounded-[12px] p-4 shadow-sm">
            <textarea 
              placeholder="Add any specific instructions or notes..." 
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="w-full text-[14px] text-[#4f4f4f] placeholder:text-[#bdbdbd] bg-transparent outline-none min-h-[100px] resize-none"
            />
          </div>
        </div>
      </div>
    </div>

      {/* Action Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-[#e4e7eb] shadow-[0px_-4px_20px_0px_rgba(0,0,0,0.05)] z-[105]">
        <button 
          onClick={handleFinalize}
          className="w-full h-[52px] rounded-[10px] bg-[#F78200] text-white text-[16px] font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-lg shadow-orange-100"
        >
          <span>Finalize & Create</span>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Activities Drawer — multi-step */}
      <Drawer open={isActivityDrawerOpen} onOpenChange={(open) => { if (!open) closeActivityDrawer(); }}>
        <DrawerContent className="max-h-[90vh] min-h-[60vh]">
          {/* Drag handle */}
          <div className="flex justify-center pt-[10px] pb-[4px]">
            
          </div>

          {/* Step 1 — Activity list */}
          <AnimatePresence mode="wait">
            {activitySheetStep === 'activities' && (
              <motion.div
                key="step-activities"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <DrawerHeader className="border-b border-[#f0f0f0] pt-2 pb-3 px-4">
                  <div className="flex items-center justify-between">
                    <DrawerTitle className="text-[18px] font-semibold text-[#4f4f4f]">Add Activity</DrawerTitle>
                    <button onClick={closeActivityDrawer} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                      <X className="w-5 h-5 text-[#828282]" />
                    </button>
                  </div>
                </DrawerHeader>
                <div className="px-4 py-3 space-y-[10px] overflow-y-auto max-h-[55vh]">
                  {AVAILABLE_ACTIVITIES.map((activity) => {
                    const isSelected = selectedActivityIds.includes(activity.id);
                    const isResolution = activity.id === RESOLUTION_ID;
                    return (
                      <button
                        key={activity.id}
                        onClick={() => toggleActivity(activity.id)}
                        className={`w-full flex items-center justify-between p-[14px] rounded-[12px] border transition-all text-left ${
                          isSelected
                            ? 'bg-[rgba(0,149,218,0.08)] border-[#0095DA]'
                            : 'bg-[#fcfcfc] border-[#e4e7eb] active:bg-[#f5f5f5]'
                        }`}
                      >
                        <span
                          className="text-[15px] font-medium"
                          style={{ color: isSelected ? '#0095DA' : '#4f4f4f' }}
                        >
                          {activity.name}
                        </span>
                        {/* Check / Arrow */}
                        {isResolution && selectedCustomerIds.length === 1 && !isSelected ? (
                          <ChevronDown className="w-5 h-5 text-[#bdbdbd] rotate-[-90deg] shrink-0" />
                        ) : (
                          <div
                            className="w-[22px] h-[22px] rounded-[5px] border-2 flex items-center justify-center transition-all shrink-0"
                            style={isSelected
                              ? { background: '#0095DA', borderColor: '#0095DA' }
                              : { borderColor: '#d0d0d0' }
                            }
                          >
                            {isSelected && <Check className="w-3 h-3 text-white" />}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
                <DrawerFooter className="p-4 pt-2 border-t border-[#f0f0f0]">
                  <Button
                    onClick={closeActivityDrawer}
                    className="w-full h-[52px] bg-[#0095DA] text-white rounded-[12px] text-[16px] font-bold"
                  >
                    Done
                  </Button>
                </DrawerFooter>
              </motion.div>
            )}

            {/* Step 2 — Link type: Against Complaint / Against Feedback / No specific transaction */}
            {activitySheetStep === 'link-type' && (
              <motion.div
                key="step-link-type"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <DrawerHeader className="border-b border-[#f0f0f0] pt-2 pb-3 px-4">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setActivitySheetStep('activities')}
                      className="p-[6px] hover:bg-gray-100 rounded-full transition-colors shrink-0"
                    >
                      <ArrowLeft className="w-5 h-5 text-[#4f4f4f]" />
                    </button>
                    <DrawerTitle className="text-[18px] font-semibold text-[#4f4f4f]">Resolution</DrawerTitle>
                  </div>
                </DrawerHeader>
                <div className="px-4 py-4 space-y-[10px]">
                  {/* Against Complaint */}
                  <button
                    onClick={() => handleLinkTypeSelect('complaint')}
                    className="w-full flex items-center justify-between p-[16px] rounded-[14px] border border-[#e4e7eb] bg-[#fcfcfc] active:bg-[#f5f5f5] transition-all text-left"
                  >
                    <div>
                      <p className="text-[15px] font-medium text-[#4f4f4f]">Against Complaint</p>
                      <p className="text-[13px] mt-[2px] text-[#828282]">{MOCK_LINKED_ITEMS.filter(i => i.type === 'complaint').length} Complaints available</p>
                    </div>
                    <ChevronDown className="w-5 h-5 text-[#bdbdbd] rotate-[-90deg] shrink-0" />
                  </button>

                  {/* Against Feedback */}
                  <button
                    onClick={() => handleLinkTypeSelect('feedback')}
                    className="w-full flex items-center justify-between p-[16px] rounded-[14px] border border-[#e4e7eb] bg-[#fcfcfc] active:bg-[#f5f5f5] transition-all text-left"
                  >
                    <div>
                      <p className="text-[15px] font-medium text-[#4f4f4f]">Against Feedback</p>
                      <p className="text-[13px] mt-[2px] text-[#828282]">{MOCK_LINKED_ITEMS.filter(i => i.type === 'feedback').length} Feedbacks available</p>
                    </div>
                    <ChevronDown className="w-5 h-5 text-[#bdbdbd] rotate-[-90deg] shrink-0" />
                  </button>

                  {/* Divider */}
                  <div className="flex items-center gap-3 py-1">
                    <div className="flex-1 h-[1px] bg-[#f0f0f0]" />
                    <span className="text-[12px] text-[#bdbdbd]">or</span>
                    <div className="flex-1 h-[1px] bg-[#f0f0f0]" />
                  </div>

                  {/* No specific transaction */}
                  <button
                    onClick={() => handleLinkTypeSelect('general')}
                    className="w-full flex items-center justify-between p-[16px] rounded-[14px] border border-[#e4e7eb] bg-[#fcfcfc] active:bg-[#f5f5f5] transition-all text-left"
                  >
                    <div>
                      <p className="text-[15px] font-medium text-[#4f4f4f]">Schedule Resolution Only</p>
                      <p className="text-[13px] mt-[4px] leading-[18px] text-[#828282]">No specific transaction to schedule against</p>
                    </div>
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3 — Linked items list */}
            {activitySheetStep === 'link-items' && (
              <motion.div
                key="step-link-items"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <DrawerHeader className="border-b border-[#f0f0f0] pt-2 pb-3 px-4">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setActivitySheetStep('link-type')}
                      className="p-[6px] hover:bg-gray-100 rounded-full transition-colors shrink-0"
                    >
                      <ArrowLeft className="w-5 h-5 text-[#4f4f4f]" />
                    </button>
                    <div>
                      <DrawerTitle className="text-[18px] text-[#4f4f4f] font-bold">
                        Select {linkItemType === 'complaint' ? 'Complaint' : 'Feedback'}
                      </DrawerTitle>
                      <p className="text-[13px] text-[#bdbdbd] mt-[2px]">
                        {MOCK_LINKED_ITEMS.filter(i => i.type === linkItemType).length} open items
                      </p>
                    </div>
                  </div>
                </DrawerHeader>
                <div className="px-4 py-3 space-y-[10px] overflow-y-auto max-h-[55vh]">
                  {MOCK_LINKED_ITEMS.filter(i => i.type === linkItemType).map((item) => {
                    const style = STATUS_STYLE[item.status];
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleLinkedItemSelect(item)}
                        className="w-full flex flex-col gap-[10px] p-[14px] rounded-[12px] border border-[#e4e7eb] bg-[#fcfcfc] active:bg-[#f5f5f5] transition-all text-left"
                      >
                        {/* Hero row: ID + status */}
                        <div className="flex items-center justify-between">
                          <span className="text-[16px] font-semibold text-[#4f4f4f]">{item.submissionId}</span>
                          <span className={`text-[12px] font-medium px-[10px] py-[3px] rounded-full ${
                            item.status === 'Resolved'
                              ? 'text-[#828282] bg-[#f0f0f0]'
                              : 'text-[#0095da] bg-[rgba(0,149,218,0.1)]'
                          }`}>
                            {item.status}
                          </span>
                        </div>
                        {/* By + date */}
                        <div className="flex items-center gap-2">
                          <span className="text-[#828282] text-[14px]">By <span className="text-[#4f4f4f] font-medium">{item.submittedBy}</span></span>
                          <span className="text-[#e0e0e0]">·</span>
                          <span className="text-[12px] text-[#828282]">{item.submittedOn}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
