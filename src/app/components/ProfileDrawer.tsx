import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import NavigateNextFill1Wght400Grad0Opsz482 from '../../imports/NavigateNextFill1Wght400Grad0Opsz482';
import userImage from "figma:asset/c7877bd19c9fe2c15eb7a3a98c7635acbd0b7aff.png";
import Frame62 from '../../imports/Frame62';
import { ReportsPage } from './ReportsPage';
import { AttendancePage } from './AttendancePage';
import { useNavigate } from 'react-router';
import { YourExpensesPage } from './YourExpensesPage';
import { OtherActivitiesPage } from './OtherActivitiesPage';
import { ProductForecastingPage } from './ProductForecastingPage';

interface ProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProfileDrawer({ isOpen, onClose }: ProfileDrawerProps) {
  const navigate = useNavigate();
  const [isReportsOpen, setIsReportsOpen] = React.useState(false);
  const [isAttendanceOpen, setIsAttendanceOpen] = React.useState(false);
  const [isExpensesOpen, setIsExpensesOpen] = React.useState(false);
  const [isOtherActivitiesOpen, setIsOtherActivitiesOpen] = React.useState(false);
  const [isProductForecastingOpen, setIsProductForecastingOpen] = React.useState(false);
  const [fieldActivityDateFilter, setFieldActivityDateFilter] = React.useState('Today');
  const scrollPositionRef = React.useRef(0);
  
  // Root user data
  const rootUser = {
    name: "Kaushal Sharma",
    role: "Sales Manager",
    email: "kaushal.sharma@beatroute.io",
    company: "Apex Agro",
    image: userImage
  };

  // Lock body scroll when drawer is open
  React.useEffect(() => {
    if (isOpen) {
      // Store current scroll position
      scrollPositionRef.current = window.pageYOffset || document.documentElement.scrollTop;
      
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollPositionRef.current}px`;
      document.body.style.width = '100%';
      document.body.style.height = '100%';
    } else {
      // Restore scroll position
      const scrollY = scrollPositionRef.current;
      
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.height = '';
      
      // Restore scroll position after a tick
      window.scrollTo(0, scrollY);
    }
    
    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.height = '';
    };
  }, [isOpen]);

  // Re-lock body scroll when returning from reports page
  React.useEffect(() => {
    if (isOpen && !isReportsOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollPositionRef.current}px`;
      document.body.style.width = '100%';
      document.body.style.height = '100%';
    }
  }, [isReportsOpen, isOpen]);

  const handleReportsClick = () => {
    setIsReportsOpen(true);
  };

  const handleReportsClose = () => {
    setIsReportsOpen(false);
  };

  const handleAttendanceClick = () => {
    setIsAttendanceOpen(true);
  };

  const handleAttendanceClose = () => {
    setIsAttendanceOpen(false);
  };

  const handleExpensesClick = () => {
    setIsExpensesOpen(true);
  };

  const handleExpensesClose = () => {
    setIsExpensesOpen(false);
  };

  const handleOtherActivitiesClick = () => {
    setIsOtherActivitiesOpen(true);
  };

  const handleOtherActivitiesClose = () => {
    setIsOtherActivitiesOpen(false);
  };

  const handleProductForecastingClick = () => {
    setIsProductForecastingOpen(true);
  };

  const handleProductForecastingClose = () => {
    setIsProductForecastingOpen(false);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="profile-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/50 z-[100] touch-none"
              style={{ touchAction: 'none' }}
            />
            
            {/* Full Screen Drawer */}
            <motion.div
              key="profile-drawer-content"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed left-0 top-0 bottom-0 w-full max-w-[400px] bg-white z-[101] overflow-hidden flex flex-col"
              style={{ minHeight: '100dvh' }}
            >
              {/* Header */}
              <div className="h-[54px] shrink-0 bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center px-4 z-50 relative">
                <div className="flex gap-[12px] items-center">
                  <button 
                    onClick={onClose} 
                    className="flex items-center justify-center shrink-0 p-0 hover:opacity-70 active:opacity-50 transition-opacity touch-manipulation"
                  >
                    <div className="w-[32px] h-[32px] rotate-180">
                      <NavigateNextFill1Wght400Grad0Opsz482 onClick={onClose} />
                    </div>
                  </button>
                  <h1 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[18px] leading-[1.4] shrink-0 text-nowrap">
                    My Profile
                  </h1>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto bg-[#f9f9f9]">
                {/* Profile Header Section with Gradient */}
                <div className="bg-gradient-to-b from-[rgba(245,130,32,0.1)] to-transparent px-6 pt-6 pb-4">
                  <div className="flex items-start gap-4">
                    {/* Profile Image with Edit Badge */}
                    <div className="relative shrink-0">
                      <div className="w-[70px] h-[70px] rounded-full overflow-hidden">
                        <img 
                          src={rootUser.image} 
                          alt={rootUser.name} 
                          className="w-full h-full object-cover" 
                        />
                      </div>
                      {/* Blue Edit Badge */}
                      <div className="absolute -right-1 top-0 w-6 h-6 bg-[#0095DA] rounded-full border-2 border-white flex items-center justify-center">
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M0.882353 9.11765H1.62441L7.64588 3.09618L6.90382 2.35412L0.882353 8.37559V9.11765ZM0 10V8.00912L7.75912 0.253382C7.84804 0.172598 7.94623 0.110196 8.05368 0.0661765C8.16123 0.0220588 8.27397 0 8.39191 0C8.50985 0 8.62407 0.0209317 8.73456 0.0627944C8.84515 0.104657 8.94304 0.171225 9.02824 0.2625L9.74662 0.989853C9.83789 1.07505 9.90294 1.17309 9.94176 1.28397C9.98059 1.39485 10 1.50574 10 1.61662C10 1.73495 9.9798 1.84784 9.93941 1.95529C9.89902 2.06284 9.83476 2.16108 9.74662 2.25L1.99088 10H0ZM7.26838 2.73162L6.90382 2.35412L7.64588 3.09618L7.26838 2.73162Z" fill="white"/>
                        </svg>
                      </div>
                    </div>

                    {/* User Info */}
                    <div className="flex-1 pt-1">
                      <h2 className="font-['Roboto',sans-serif] font-medium text-[#333] text-[16px] leading-tight">
                        {rootUser.name}
                      </h2>
                      <p className="font-['Roboto',sans-serif] font-normal text-[#828282] text-[12px] mt-1">
                        {rootUser.role}
                      </p>
                      <p className="font-['Roboto',sans-serif] font-normal text-[#333] text-[14px] mt-2">
                        {rootUser.email}
                      </p>
                    </div>
                  </div>

                  {/* Company Info */}
                  <div className="mt-4 pt-4 border-t border-[#e4e7eb]">
                    <p className="font-['Roboto',sans-serif] font-normal text-[14px]">
                      <span className="text-[#828282]">Company Name: </span>
                      <span className="text-[#333]">{rootUser.company}</span>
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="mt-4 border-t border-[#e4e7eb]"></div>
                </div>

                {/* Profile Sections */}
                <div className="px-6 py-6 space-y-4">
                  <Frame62 
                    onReportsClick={handleReportsClick} 
                    onAttendanceClick={handleAttendanceClick} 
                    onExpensesClick={handleExpensesClick} 
                    onOtherActivitiesClick={handleOtherActivitiesClick}
                    onProductForecastingClick={handleProductForecastingClick}
                  />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      
      {/* Reports Page - Separate AnimatePresence */}
      <ReportsPage isOpen={isReportsOpen} onClose={handleReportsClose} />
      
      {/* Attendance Page */}
      <AnimatePresence>
        {isAttendanceOpen && (
          <AttendancePage 
            onBack={handleAttendanceClose}
            userName="Kaushal Sharma"
          />
        )}
      </AnimatePresence>
      
      {/* Your Expenses Page */}
      {isExpensesOpen && (
        <YourExpensesPage 
          onBack={handleExpensesClose}
        />
      )}
      
      {/* Other Activities Page */}
      {isOtherActivitiesOpen && (
        <OtherActivitiesPage 
          onBack={handleOtherActivitiesClose}
        />
      )}
      
      {/* Product Forecasting Page */}
      <ProductForecastingPage 
        isOpen={isProductForecastingOpen} 
        onClose={handleProductForecastingClose} 
      />
    </>
  );
}