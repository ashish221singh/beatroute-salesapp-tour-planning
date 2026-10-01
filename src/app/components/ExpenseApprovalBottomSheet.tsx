import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, AlertCircle, Coffee, Hotel, Car, Receipt } from 'lucide-react';

interface ExpenseItem {
  id: string;
  type: string;
  claimAmount: string;
  approvedAmount?: string;
  flag?: {
    status: 'good' | 'review';
    insights: string[];
  };
}

interface ExpenseApprovalBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (approvedAmounts?: { [key: string]: string }) => void;
  expenses: ExpenseItem[];
  mode: 'user' | 'transaction'; // 'user' for user-level, 'transaction' for individual transaction
  userName?: string;
  userRole?: string;
  userImage?: string;
}

export function ExpenseApprovalBottomSheet({
  isOpen,
  onClose,
  onConfirm,
  expenses,
  mode,
  userName,
  userRole,
  userImage
}: ExpenseApprovalBottomSheetProps) {
  const [approvedAmounts, setApprovedAmounts] = useState<{ [key: string]: string }>({});

  // Calculate totals by expense type
  const calculateSummary = () => {
    const summary: { [key: string]: { count: number; total: number; icon: any; color: string } } = {};
    
    expenses.forEach(expense => {
      const amount = parseFloat(expense.claimAmount.replace(/[₹,]/g, ''));
      const type = expense.type;
      
      if (!summary[type]) {
        let icon = Receipt;
        let color = 'bg-[#6B7280]';
        
        if (type === 'Meal') {
          icon = Coffee;
          color = 'bg-[#10B981]';
        } else if (type === 'Hotel' || type === 'Stay') {
          icon = Hotel;
          color = 'bg-[#8B5CF6]';
        } else if (type === 'Travel') {
          icon = Car;
          color = 'bg-[#0095DA]';
        }
        
        summary[type] = { count: 0, total: 0, icon, color };
      }
      
      summary[type].count += 1;
      summary[type].total += amount;
    });
    
    return summary;
  };

  const summary = calculateSummary();
  const totalAmount = expenses.reduce((sum, expense) => {
    const amount = parseFloat(expense.claimAmount.replace(/[₹,]/g, ''));
    return sum + amount;
  }, 0);

  // Determine overall AI insight
  const hasReviewItems = expenses.some(e => e.flag?.status === 'review');
  const allInsights = expenses.flatMap(e => e.flag?.insights || []);
  const uniqueInsights = Array.from(new Set(allInsights));

  const handleConfirm = () => {
    if (mode === 'transaction' && Object.keys(approvedAmounts).length > 0) {
      onConfirm(approvedAmounts);
    } else {
      onConfirm();
    }
  };

  const handleAmountChange = (expenseId: string, value: string) => {
    setApprovedAmounts(prev => ({
      ...prev,
      [expenseId]: value
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-[999]"
          />
          
          {/* Bottom Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[24px] z-[1000] shadow-2xl max-h-[90vh] flex flex-col"
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 bg-gray-300 rounded-full" />
            </div>

            {/* Fixed Header */}
            <div className="px-5 pt-2 pb-4 border-b border-gray-100 flex items-start justify-between">
              <div>
                <h3 className="text-[18px] font-semibold text-[#4f4f4f]">Approve Expense {mode === 'user' ? 'Claims' : 'Claim'}</h3>
                <p className="text-[13px] text-[#828282] mt-1">
                  Review and confirm the expense details below
                </p>
              </div>
              <button 
                onClick={onClose}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors shrink-0 ml-3"
              >
                <X className="w-5 h-5 text-[#828282]" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              
              {/* AI Intelligence Banner */}
              {hasReviewItems ? (
                <div className="mb-5 bg-[#FFF7ED] border border-[#FED7AA] rounded-lg p-3">
                  <div className="flex items-start gap-2 mb-1">
                    <AlertCircle className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                    <span className="text-[#EA580C] text-[12px] font-semibold">Needs Review</span>
                  </div>
                  {uniqueInsights.length > 0 && (
                    <ul className="space-y-0.5">
                      {uniqueInsights.slice(0, 3).map((insight, index) => (
                        <li key={index} className="text-[#9A3412] leading-[1.4] text-[12px]">
                          • {insight}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <div className="mb-5 bg-[#F0FDF4] border border-[#86EFAC] rounded-lg p-3 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span className="text-[#059669] text-[12px] font-semibold">Good to Approve</span>
                </div>
              )}

              {/* Expense Summary by Type */}
              <div className="mb-5">
                <h4 className="text-[12px] font-semibold text-[#828282] tracking-wide mb-3">EXPENSE SUMMARY</h4>
                <div className="space-y-2">
                  {Object.entries(summary).map(([type, data]) => {
                    const Icon = data.icon;
                    return (
                      <div 
                        key={type}
                        className="bg-white border border-[#dde8ed] rounded-xl overflow-hidden flex items-stretch"
                      >
                        <div className={`${data.color} w-12 flex items-center justify-center shrink-0`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1 p-3 flex items-center justify-between">
                          <div>
                            <p className="font-medium text-[#4f4f4f] text-[14px]">{type}</p>
                            <p className="text-[#828282] mt-0.5 text-[12px]">{data.count} {data.count === 1 ? 'claim' : 'claims'}</p>
                          </div>
                          <p className="text-[16px] font-semibold text-[#333]">₹{data.total.toLocaleString()}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Total Amount */}
              <div className="mb-5 p-4 bg-[#f5f5f5] rounded-xl border border-[#e0e0e0]">
                <div className="flex items-center justify-between">
                  <p className="text-[#828282] text-[13px] font-medium">Total Claim Amount</p>
                  <p className="text-[#333] text-[20px] font-semibold">₹{totalAmount.toLocaleString()}</p>
                </div>
              </div>

              {/* Manual Amount Input - Only for transaction mode */}
              {mode === 'transaction' && expenses.length === 1 && (
                <div className="mb-5">
                  <h4 className="text-[12px] font-semibold text-[#828282] tracking-wide mb-3">APPROVED AMOUNT</h4>
                  <div className="bg-[#f9f9f9] border border-[#dde8ed] rounded-xl p-4">
                    <label className="block text-[13px] text-[#4f4f4f] font-medium mb-2">
                      Enter the approved amount
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#828282] text-[15px]">₹</span>
                      <input
                        type="text"
                        placeholder={expenses[0].claimAmount.replace('₹', '')}
                        value={approvedAmounts[expenses[0].id] || ''}
                        onChange={(e) => handleAmountChange(expenses[0].id, e.target.value)}
                        className="w-full pl-8 pr-4 py-3 bg-white border border-[#dde8ed] rounded-lg text-[15px] text-[#333] focus:outline-none focus:ring-2 focus:ring-[#F78200] focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Fixed Bottom Action Buttons */}
            <div className="border-t border-gray-100 p-5 bg-white">
              <div className="flex items-center gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 bg-[#f5f5f5] text-[#4f4f4f] rounded-[10px] font-medium text-[15px] leading-[1.4] transition-colors hover:bg-[#e5e5e5] active:bg-[#d4d4d4] px-[24px] py-[16px]"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirm}
                  className="flex-1 bg-[#0095DA] text-white rounded-[10px] font-medium text-[15px] leading-[1.4] transition-all hover:bg-[#0082C3] active:scale-[0.98] px-[24px] py-[16px]"
                >
                  Confirm Approval
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}