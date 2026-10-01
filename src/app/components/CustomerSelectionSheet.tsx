import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, Store, Check } from 'lucide-react';
import { ResponsiveModal, ResponsiveModalContent } from "./ui/responsive-modal";

interface Customer {
  id: string;
  name: string;
  address: string;
  subtype: string;
  image: string;
  distance: string;
}

const CUSTOMERS: Customer[] = [
  { id: '1', name: 'Apollo Pharmacy', address: '123 MG Road, Bangalore - 560001', subtype: 'Pharmacy', image: 'https://images.unsplash.com/photo-1592494645549-b24c87c42151?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200', distance: '2.5 km' },
  { id: '2', name: 'Fresh Mart Groceries', address: '45 Brigade Road, Bangalore - 560025', subtype: 'General Store', image: 'https://images.unsplash.com/photo-1636499410733-c1244037bfa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200', distance: '3.0 km' },
  { id: '3', name: 'MedPlus Health Store', address: '78 Indiranagar, Bangalore - 560038', subtype: 'Pharmacy', image: 'https://images.unsplash.com/photo-1592494645549-b24c87c42151?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200', distance: '1.8 km' },
  { id: '4', name: 'Big Bazaar Supermarket', address: '12 Whitefield Main Road, Bangalore - 560066', subtype: 'Supermarket', image: 'https://images.unsplash.com/photo-1760904571462-4c6107657b82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200', distance: '4.2 km' },
  { id: '5', name: 'Daily Needs Store', address: '90 Koramangala 5th Block, Bangalore - 560095', subtype: 'General Store', image: 'https://images.unsplash.com/photo-1768733994191-d3a1a8c11cbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200', distance: '2.9 km' },
  { id: '6', name: 'Fresh Bakes Bakery', address: '34 HSR Layout, Bangalore - 560102', subtype: 'Bakery', image: 'https://images.unsplash.com/photo-1679305548061-50579c9cd971?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200', distance: '3.5 km' },
  { id: '7', name: 'Reliance Fresh', address: '56 Jayanagar 4th Block, Bangalore - 560041', subtype: 'Supermarket', image: 'https://images.unsplash.com/photo-1760904571462-4c6107657b82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200', distance: '5.0 km' },
];

interface CustomerSelectionSheetProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (customer: string) => void;
  selectedCustomer: string;
}

const CustomerCard = ({ customer, isSelected, onClick }: { 
  customer: Customer; 
  isSelected: boolean;
  onClick: () => void;
}) => (
  <div 
    onClick={onClick}
    className={`bg-white rounded-[10px] border p-3 mb-2 transition-all cursor-pointer touch-manipulation relative ${
      isSelected ? 'border-[#0095DA] bg-[rgba(0,149,218,0.02)]' : 'border-[#e4e7eb] hover:border-[#0095DA]'
    }`}
  >
    <div className="flex gap-3 items-start">
      <div className="size-20 shrink-0">
        <div className="size-full bg-[rgba(228,231,235,0.4)] rounded-[10px] border border-[#e4e7eb] overflow-hidden">
          <img src={customer.image} alt={customer.name} className="size-full object-cover" />
        </div>
      </div>
      <div className="flex-1 min-w-0 h-20 flex flex-col">
        <div className="flex justify-between items-start gap-2">
          <h3 className="text-[#4f4f4f] text-[16px] font-medium leading-[1.4] truncate">{customer.name}</h3>
        </div>
        <p className="text-[#828282] text-[12px] font-normal leading-[1.4] line-clamp-2 flex-1">{customer.address}</p>
        <div className="flex items-center justify-between gap-2 mt-auto">
          <div className="flex items-center gap-2">
            <div className="size-5 bg-white rounded border border-[#e4e7eb] flex items-center justify-center">
              <Store className="w-3 h-3 text-[#4f4f4f]" />
            </div>
            <span className="text-[#4f4f4f] text-[14px] font-normal leading-[1.4]">{customer.subtype}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export function CustomerSelectionSheet({ isOpen, onOpenChange, onSelect, selectedCustomer }: CustomerSelectionSheetProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCustomers = [
    { id: 'all', name: 'All Customers', address: 'Show data for all customers', subtype: 'Group', image: 'https://images.unsplash.com/photo-1521791136366-3985175267f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200', distance: 'N/A' },
    ...CUSTOMERS
  ].filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ResponsiveModal open={isOpen} onOpenChange={onOpenChange}>
      <ResponsiveModalContent className="sm:max-w-[450px] p-0 overflow-hidden bg-[#f9f9f9]">
        <div className="flex flex-col h-[80vh] max-h-[700px]">
          {/* Header */}
          <div className="px-4 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
            <h2 className="text-[18px] font-semibold text-[#333]">Select Customer</h2>
            <button 
              onClick={() => onOpenChange(false)}
              className="p-1 hover:bg-gray-200 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-[#828282]" />
            </button>
          </div>

          {/* Search */}
          <div className="px-4 py-3 shrink-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
              <input
                type="text"
                placeholder="Search customers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-11 pl-10 pr-4 bg-white border border-[#e0e0e0] rounded-xl text-[14px] focus:border-[#0095DA] focus:ring-1 focus:ring-[#0095DA] focus:outline-none transition-all"
              />
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-4 scrollbar-hide">
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((customer) => {
                if (customer.id === 'all') {
                  return (
                    <div
                      key={customer.id}
                      onClick={() => {
                        onSelect(customer.name);
                        onOpenChange(false);
                        setSearchQuery('');
                      }}
                      className={`h-[50px] w-full bg-white rounded-[10px] border mb-4 flex items-center px-4 transition-all cursor-pointer touch-manipulation ${
                        selectedCustomer === customer.name ? 'border-[#0095DA] bg-[rgba(0,149,218,0.02)]' : 'border-[#e4e7eb] hover:border-[#0095DA]'
                      }`}
                    >
                      <span className="text-[#4f4f4f] text-[15px] font-medium">{customer.name}</span>
                    </div>
                  );
                }
                return (
                  <CustomerCard 
                    key={customer.id} 
                    customer={customer as Customer} 
                    isSelected={selectedCustomer === customer.name}
                    onClick={() => {
                      onSelect(customer.name);
                      onOpenChange(false);
                      setSearchQuery('');
                    }}
                  />
                );
              })
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <Search className="w-12 h-12 text-gray-200 mb-2" />
                <p className="text-gray-500 font-medium">No customers found</p>
                <p className="text-gray-400 text-sm">Try a different search term</p>
              </div>
            )}
          </div>
        </div>
      </ResponsiveModalContent>
    </ResponsiveModal>
  );
}
