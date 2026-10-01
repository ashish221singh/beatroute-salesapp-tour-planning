import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Search, ChevronDown, Filter, ChevronUp, X, Check, User, ChevronRight, ChevronsLeft, Undo2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { format, startOfMonth, endOfMonth, subDays, subMonths } from 'date-fns';
import { Button } from "./ui/button";
import { ResponsiveModal, ResponsiveModalContent, ResponsiveModalHeader, ResponsiveModalTitle, ResponsiveModalTrigger, ResponsiveModalFooter, ResponsiveModalDescription } from "./ui/responsive-modal";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Calendar } from "./ui/calendar";
import type { DateRange } from 'react-day-picker';
import FilterList24DpE3E3E3Fill0Wght300Grad0Opsz from "../../imports/FilterList24DpE3E3E3Fill0Wght300Grad0Opsz241-288-22";

// Icons from the design
const TargetIcon = () => (
  <svg className="w-full h-full" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_target)">
      <path d="M5.61635 1.37661C5.57769 1.37554 5.53891 1.375 5.5 1.375C3.22182 1.375 1.375 3.22182 1.375 5.5C1.375 7.77817 3.22182 9.625 5.5 9.625C7.77817 9.625 9.625 7.77817 9.625 5.5C9.625 5.46109 9.62445 5.42231 9.62342 5.38365L10.8379 4.16915C10.9438 4.5953 11 5.04109 11 5.5C11 8.53758 8.53758 11 5.5 11C2.46243 11 0 8.53758 0 5.5C0 2.46243 2.46243 0 5.5 0C5.95891 0 6.4047 0.0562049 6.83085 0.162106L5.61635 1.37661Z" fill="#828282"/>
      <path d="M9.625 1.375L8.9375 0L6.875 2.0625V3.15273L5.35761 4.67011L6.32989 5.64239L7.84726 4.125H8.9375L11 2.0625L9.625 1.375Z" fill="#828282"/>
      <path d="M2.75 5.49997C2.75 4.21858 3.6264 3.14189 4.8125 2.83661V4.30892C4.40151 4.54666 4.125 4.99103 4.125 5.49997C4.125 6.25936 4.74061 6.87497 5.5 6.87497C6.00894 6.87497 6.45331 6.59846 6.69105 6.18747H8.16337C7.85806 7.37358 6.78139 8.25 5.5 8.25C3.98122 8.25 2.75 7.01876 2.75 5.49997Z" fill="#828282"/>
    </g>
    <defs>
      <clipPath id="clip0_target">
        <rect width="11" height="11" fill="white"/>
      </clipPath>
    </defs>
  </svg>
);

const AchievementIcon = () => (
  <svg width="12" height="12" viewBox="0 0 11 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10.5096 4.79487H7.68565C7.59867 4.79487 7.54688 4.89171 7.54688 4.9792V11.2277C7.54688 11.3148 7.59867 11.3808 7.68565 11.3808H10.5096C10.5966 11.3808 10.6406 11.3148 10.6406 11.2277V4.9792C10.6406 4.89171 10.5966 4.79487 10.5096 4.79487Z" fill="#828282"/>
    <path d="M6.91406 8.29052C6.91406 8.20313 6.85216 8.12299 6.76481 8.12299H3.91716C3.82978 8.12299 3.75 8.20315 3.75 8.29052V11.2554C3.75 11.3427 3.82978 11.4042 3.91716 11.4042H6.76481C6.85219 11.4042 6.91406 11.3427 6.91406 11.2554V8.29052Z" fill="#828282"/>
    <path d="M3.16406 9.90771C3.16406 9.82031 3.10219 9.74018 3.01481 9.74018H0.167156C0.0797813 9.74018 0 9.82034 0 9.90771V11.2319C0 11.3193 0.0797813 11.3808 0.167156 11.3808H3.01481C3.10219 11.3808 3.16406 11.3193 3.16406 11.2319V9.90771Z" fill="#828282"/>
    <path d="M0.84375 8.96578C0.923812 8.96578 1.00781 8.90084 1.00781 8.82075V8.09991C1.00781 7.04046 1.84924 6.15422 2.90869 6.15422H3.86583C3.94594 6.15422 4.00781 6.11358 4.00781 6.03352V5.06154C4.00781 3.93832 4.92469 2.99018 6.04791 2.99018H6.07031V3.33605C6.07031 3.38677 6.09668 3.43167 6.14374 3.45059C6.15877 3.45663 6.17238 3.45956 6.18785 3.45956C6.22081 3.45956 6.25195 3.4463 6.27581 3.42129L6.71149 2.9648C6.75717 2.91696 6.75694 2.84203 6.71121 2.79424L6.27497 2.3377C6.23986 2.301 6.1908 2.28954 6.14379 2.30841C6.09668 2.32727 6.07031 2.37223 6.07031 2.42295V2.73237H6.04791C4.76475 2.73237 3.67969 3.77838 3.67969 5.06154V5.89643H2.90869C1.6893 5.89643 0.679688 6.88057 0.679688 8.09993V8.82077C0.679688 8.90084 0.763688 8.96578 0.84375 8.96578Z" fill="#828282"/>
    <path d="M9.07031 0.642164C9.15037 0.642164 9.23438 0.577242 9.23438 0.497133V0.145031C9.23438 0.0649219 9.15037 5.96046e-09 9.07031 5.96046e-09C8.99025 5.96046e-09 8.90625 0.0649219 8.90625 0.145031V0.497133C8.90625 0.577242 8.99025 0.642164 9.07031 0.642164Z" fill="#828282"/>
    <path d="M9.74384 0.785086C9.76498 0.795984 9.78759 0.801117 9.80984 0.801117C9.86252 0.801117 9.91334 0.772289 9.93902 0.722203L10.1021 0.403969C10.1386 0.332695 10.1104 0.245297 10.0391 0.208781C9.9678 0.172148 9.88041 0.200461 9.84389 0.271734L9.68088 0.589922C9.64437 0.661195 9.67256 0.748594 9.74384 0.785086Z" fill="#828282"/>
    <path d="M8.24838 0.693609C8.27306 0.746203 8.32523 0.777117 8.37975 0.777117C8.4004 0.777117 8.4213 0.772688 8.44123 0.763383C8.51374 0.729328 8.54496 0.642984 8.51095 0.570445L8.35948 0.247453C8.32552 0.174984 8.23917 0.143859 8.16661 0.177727C8.09409 0.211781 8.06288 0.298078 8.09688 0.370617L8.24838 0.693609Z" fill="#828282"/>
    <path d="M10.4819 1.58393H10.1916L10.2121 1.25388C10.2176 1.16449 10.1466 1.09174 10.057 1.09174H8.09114C8.00156 1.09174 7.9305 1.16449 7.93605 1.25388L7.95652 1.58393H7.71389C7.48711 1.58393 7.30305 1.77288 7.30305 1.99964C7.30305 2.12039 7.35579 2.23727 7.44863 2.31527L7.80874 2.62127L7.80879 2.62256L8.04187 2.81981C8.04183 2.81953 8.04178 2.81932 8.04173 2.81906L8.04187 2.81918L8.04251 2.82002C8.11917 3.20309 8.40195 3.5085 8.76792 3.61955C8.84062 3.64165 8.89069 3.7084 8.89601 3.7842L8.94989 4.32956C8.95205 4.36005 8.92788 4.37299 8.8973 4.37299H8.43197C8.40281 4.37299 8.3906 4.4227 8.3906 4.45177V4.55723C8.3906 4.58639 8.40281 4.58393 8.43197 4.58393H9.71618C9.74529 4.58393 9.74998 4.58639 9.74998 4.55723V4.45177C9.74998 4.4227 9.74529 4.37299 9.71618 4.37299H9.2509C9.22031 4.37299 9.19615 4.3601 9.19826 4.32961L9.25219 3.7778C9.25751 3.702 9.30752 3.64041 9.38023 3.61828C9.7301 3.51204 10.0038 3.22455 10.0942 2.87299H10.0948L10.095 2.87091C10.0949 2.87119 10.0945 2.87053 10.0944 2.87077L10.3359 2.66475V2.66442L10.7467 2.31757C10.839 2.23957 10.8919 2.12027 10.8919 1.9995C10.8919 1.77279 10.7081 1.58393 10.4819 1.58393ZM7.58466 2.15691C7.53984 2.11896 7.51397 2.05816 7.51397 1.99966C7.51397 1.88939 7.60364 1.79489 7.71387 1.79489H7.75748H7.75812H7.96959H7.96896H7.96945L8.01349 2.51452L7.79079 2.33166L7.58466 2.15691ZM9.06809 2.91605C8.74528 2.91605 8.48358 2.6543 8.48358 2.33149C8.48358 2.00859 8.74528 1.74689 9.06809 1.74689C9.39098 1.74689 9.65269 2.00859 9.65269 2.33149C9.65271 2.6543 9.39101 2.91605 9.06809 2.91605ZM10.6106 2.15691L10.3548 2.37312L10.132 2.55626L10.1786 1.79489H10.1793H10.1787H10.3901H10.3908H10.4819C10.5921 1.79489 10.6812 1.88939 10.6812 1.99966C10.6812 2.05814 10.6554 2.11896 10.6106 2.15691Z" fill="#828282"/>
    <path d="M9.06809 2.62153C9.22827 2.62153 9.35812 2.49168 9.35812 2.33149C9.35812 2.17131 9.22827 2.04145 9.06809 2.04145C8.9079 2.04145 8.77805 2.17131 8.77805 2.33149C8.77805 2.49168 8.9079 2.62153 9.06809 2.62153Z" fill="#828282"/>
  </svg>
);

const PercentageIcon = () => (
  <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path clipRule="evenodd" d="M1.875 3.75C1.62877 3.75 1.38495 3.7015 1.15747 3.60727C0.929983 3.51305 0.723285 3.37494 0.549175 3.20083C0.375065 3.02672 0.236953 2.82002 0.142726 2.59253C0.0484982 2.36505 0 2.12123 0 1.875C0 1.62877 0.0484982 1.38495 0.142726 1.15747C0.236953 0.929983 0.375065 0.723285 0.549175 0.549175C0.723285 0.375065 0.929983 0.236953 1.15747 0.142726C1.38495 0.0484983 1.62877 -3.66909e-09 1.875 0C2.37228 7.41006e-09 2.84919 0.197544 3.20082 0.549175C3.55246 0.900806 3.75 1.37772 3.75 1.875C3.75 2.37228 3.55246 2.84919 3.20082 3.20083C2.84919 3.55246 2.37228 3.75 1.875 3.75ZM1.1035 8.3535C1.0092 8.44458 0.882898 8.49498 0.751799 8.49384C0.620701 8.4927 0.495295 8.44011 0.402591 8.34741C0.309887 8.25471 0.257302 8.1293 0.256163 7.9982C0.255024 7.8671 0.305421 7.7408 0.3965 7.6465L7.3965 0.6465C7.44262 0.598745 7.49779 0.560654 7.5588 0.534449C7.6198 0.508245 7.68541 0.494452 7.7518 0.493875C7.81819 0.493298 7.88403 0.505949 7.94548 0.531089C8.00692 0.55623 8.06275 0.593356 8.1097 0.640302C8.15664 0.687249 8.19377 0.743075 8.21891 0.804523C8.24405 0.865971 8.2567 0.931811 8.25612 0.998201C8.25555 1.06459 8.24175 1.1302 8.21555 1.1912C8.18934 1.2522 8.15125 1.30738 8.1035 1.3535L1.1035 8.3535ZM4.75 7.125C4.75 7.62228 4.94754 8.09919 5.29917 8.45083C5.6508 8.80246 6.12772 9 6.625 9C7.12228 9 7.59919 8.80246 7.95082 8.45083C8.30246 8.09919 8.5 7.62228 8.5 7.125C8.5 6.62772 8.30246 6.15081 7.95082 5.79917C7.59919 5.44754 7.12228 5.25 6.625 5.25C6.12772 5.25 5.6508 5.44754 5.29917 5.79917C4.94754 6.15081 4.75 6.62772 4.75 7.125ZM1.875 2.75C2.10706 2.75 2.32962 2.65781 2.49372 2.49372C2.65781 2.32962 2.75 2.10706 2.75 1.875C2.75 1.64294 2.65781 1.42038 2.49372 1.25628C2.32962 1.09219 2.10706 1 1.875 1C1.64294 1 1.42038 1.09219 1.25628 1.25628C1.09219 1.42038 1 1.64294 1 1.875C1 2.10706 1.09219 2.32962 1.25628 2.49372C1.42038 2.65781 1.64294 2.75 1.875 2.75ZM7.5 7.125C7.5 7.35706 7.40781 7.57962 7.24372 7.74372C7.07962 7.90781 6.85706 8 6.625 8C6.39293 8 6.17037 7.90781 6.00628 7.74372C5.84219 7.57962 5.75 7.35706 5.75 7.125C5.75 6.89294 5.84219 6.67038 6.00628 6.50628C6.17037 6.34219 6.39293 6.25 6.625 6.25C6.85706 6.25 7.07962 7.24372 6.50628C7.40781 6.67038 7.5 6.89294 7.5 7.125Z" fill="#828282" fillRule="evenodd"/>
  </svg>
);

const AchievementProgress = ({ achievement, target }: { achievement: number, target: number | string }) => {
  const size = 16;
  const center = size / 2;
  const radius = 6;
  
  let percent = 0;
  let rawPercent = 0;
  let isDisabled = false;
  
  if (target === "N/A" || target === 0) {
      percent = 0;
      rawPercent = 0;
      isDisabled = true;
  } else {
      const numTarget = typeof target === 'number' ? target : (parseFloat(target) || 0);
      if (numTarget > 0) {
          rawPercent = (achievement / numTarget) * 100;
          percent = Math.min(100, Math.max(0, rawPercent));
      } else {
          percent = 0;
          rawPercent = 0;
          isDisabled = true;
      }
  }

  const color = isDisabled ? "#BDBDBD" : (rawPercent >= 100 ? "#468847" : "#0095DA");
  const bgColor = isDisabled ? "#F5F5F5" : "#E0E0E0";
  
  // Calculate pie slice path
  const angle = (percent / 100) * 360;
  const radians = (angle - 90) * (Math.PI / 180);
  const x = center + radius * Math.cos(radians);
  const y = center + radius * Math.sin(radians);
  const largeArc = angle > 180 ? 1 : 0;
  
  // Create pie slice path
  const piePath = percent === 0 
    ? '' 
    : percent === 100
    ? `M ${center} ${center} m 0 -${radius} a ${radius} ${radius} 0 1 1 0 ${radius * 2} a ${radius} ${radius} 0 1 1 0 -${radius * 2}`
    : `M ${center} ${center} L ${center} ${center - radius} A ${radius} ${radius} 0 ${largeArc} 1 ${x} ${y} Z`;

  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${size} ${size}`}>
      {/* Background circle */}
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill={bgColor}
      />
      {/* Pie slice */}
      {percent > 0 && (
        <path
          d={piePath}
          fill={color}
        />
      )}
    </svg>
  );
};

const MOCK_CUSTOMERS = [
  {
    id: 1,
    name: "Karma Craft Collective",
    address: "2241, Bari, Dehra, Kangra, HP, 17...",
    type: "Pharmacy",
    image: "https://images.unsplash.com/photo-1541535650810-10d26f5c2ab3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200", 
    target: 300,
    achievement: 150,
    percentage: "50%",
    teamMembers: 3
  },
  {
    id: 2,
    name: "Sunshine Grocers",
    address: "123, Main Market, Shimla, HP, 17...",
    type: "General Store",
    image: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    target: 500,
    achievement: 450,
    percentage: "90%",
    teamMembers: 2
  },
  {
    id: 3,
    name: "Valley Pharmaceuticals",
    address: "45, Mall Road, Manali, HP, 17...",
    type: "Chemist",
    image: "https://images.unsplash.com/photo-1583335520556-9e63c0a3734e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    target: 400,
    achievement: 100,
    percentage: "25%",
    teamMembers: 4
  },
  {
    id: 4,
    name: "Himalayan Herbs & Spices",
    address: "88, Lower Bazar, Dharamshala, HP, 17...",
    type: "Supermarket",
    image: "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    target: 600,
    achievement: 580,
    percentage: "96%",
    teamMembers: 3
  },
  {
    id: 5,
    name: "Wellness Chemist",
    address: "12, Gandhi Chowk, Mandi, HP, 175...",
    type: "Chemist",
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    target: 350,
    achievement: 315,
    percentage: "90%",
    teamMembers: 2
  },
  {
    id: 6,
    name: "Fresh Mart Daily",
    address: "Near Bus Stand, Solan, HP, 173...",
    type: "General Store",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    target: 450,
    achievement: 200,
    percentage: "44%",
    teamMembers: 1
  },
  {
    id: 7,
    name: "City Medical Hall",
    address: "Shop 5, Sector 4, Parwanoo, HP, 17...",
    type: "Pharmacy",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    target: 800,
    achievement: 850,
    percentage: "106%",
    teamMembers: 5
  },
  {
    id: 8,
    name: "Mountain View Traders",
    address: "Kullu Manali Highway, Kullu, HP, 17...",
    type: "Wholesaler",
    image: "https://images.unsplash.com/photo-1574634534894-89d7576c8259?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    target: 1200,
    achievement: 900,
    percentage: "75%",
    teamMembers: 6
  },
  {
    id: 9,
    name: "Sunrise Bakery & Needs",
    address: "Main Square, Palampur, HP, 176...",
    type: "Bakery",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    target: 250,
    achievement: 250,
    percentage: "100%",
    teamMembers: 2
  },
  {
    id: 10,
    name: "Gupta General Store",
    address: "Ward 3, Hamirpur, HP, 177...",
    type: "General Store",
    image: "https://images.unsplash.com/photo-1604719312566-b7cb0463d3a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    target: 400,
    achievement: 150,
    percentage: "37%",
    teamMembers: 1
  }
];

const CUSTOMER_FILTERS_DATA: Record<string, string[]> = {
    'Subtype': ['Pharmacy', 'General Store', 'Supermarket', 'Wholesaler', 'Bakery', 'Chemist'],
    'Class': ['Class A', 'Class B', 'Class C'],
    'Chain': ['Apollo', 'MedPlus', 'Reliance', 'Local'],
    'Stage': ['Lead', 'Prospect', 'Customer', 'Churned'],
    'Route': ['Route 1 (North)', 'Route 2 (South)', 'Route 3 (East)'],
    'Custom': ['High Value', 'New Added', 'At Risk']
};

const ACTIVITY_TYPES = ['Order', 'Payment', 'Stock Check', 'Survey', 'Visit'];

interface CustomerWisePerformanceProps {
  onBack: () => void;
  teamName?: string;
  role?: string;
  kpiName?: string;
}

export function CustomerWisePerformance({ onBack, teamName = "Ashish Singh", role = "(ASM)", kpiName = "Performance" }: CustomerWisePerformanceProps) {
  const [isSticky, setIsSticky] = useState(false);
  const sentinelRef = React.useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Date Filter State
  const [dateLabel, setDateLabel] = useState('This Month');
  const [isDateDropdownOpen, setIsDateDropdownOpen] = useState(false);
  const dateDropdownRef = useRef<HTMLDivElement>(null);
  
  // Custom Date Range Modal State
  const [isCustomDateModalOpen, setIsCustomDateModalOpen] = useState(false);
  const [tempDateRange, setTempDateRange] = useState<DateRange | undefined>();
  const [dateRange, setDateRange] = useState<DateRange | undefined>();

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dateDropdownRef.current && !dateDropdownRef.current.contains(event.target as Node)) {
        setIsDateDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handlePresetDate = (type: string) => {
      setDateLabel(type);
      setIsDateDropdownOpen(false);
  };
  
  const handleCustomDateClick = () => {
      setIsCustomDateModalOpen(true);
      setIsDateDropdownOpen(false);
      setTempDateRange(dateRange);
  };
  
  const handleDateRangeSelect = (range: DateRange | undefined) => {
      setTempDateRange(range);
  };
  
  const applyCustomDate = () => {
      if (tempDateRange?.from) {
          setDateRange(tempDateRange);
          const formattedLabel = tempDateRange.to 
              ? `${format(tempDateRange.from, 'MMM d')} - ${format(tempDateRange.to, 'MMM d')}`
              : format(tempDateRange.from, 'MMM d');
          setDateLabel(formattedLabel);
      }
      setIsCustomDateModalOpen(false);
  };

  useEffect(() => {
      const observer = new IntersectionObserver(
          ([entry]) => {
              // When sentinel is not intersecting AND scrolling up, tabs are stuck
              setIsSticky(!entry.isIntersecting);
          },
          { 
              threshold: 0,
              rootMargin: '-54px 0px 0px 0px' // Account for header height (54px)
          }
      );

      if (sentinelRef.current) {
          observer.observe(sentinelRef.current);
      }

      return () => observer.disconnect();
  }, []);

  // Scroll detection for header buttons text visibility
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      const scrollTop = scrollContainer.scrollTop;
      setIsScrolled(scrollTop > 50);
    };

    scrollContainer.addEventListener('scroll', handleScroll);
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, []);

  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Touch tracking to prevent accidental clicks during scroll
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);
  
  // Applied Filter States
  const [appliedCustomerFilters, setAppliedCustomerFilters] = useState<Record<string, string[]>>({});
  const [appliedActivityFilters, setAppliedActivityFilters] = useState<string[]>([]);

  // Draft Filter States
  const [draftCustomerFilters, setDraftCustomerFilters] = useState<Record<string, string[]>>({});
  const [draftActivityFilters, setDraftActivityFilters] = useState<string[]>([]);
  
  const [isCustomerFilterOpen, setIsCustomerFilterOpen] = useState(false);
  const [isActivityFilterOpen, setIsActivityFilterOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('Subtype');

  // Sync Draft with Applied
  useEffect(() => {
    if (isCustomerFilterOpen) {
        setDraftCustomerFilters(JSON.parse(JSON.stringify(appliedCustomerFilters)));
    }
  }, [isCustomerFilterOpen, appliedCustomerFilters]);

  useEffect(() => {
    if (isActivityFilterOpen) {
        setDraftActivityFilters([...appliedActivityFilters]);
    }
  }, [isActivityFilterOpen, appliedActivityFilters]);

  // Filter Logic Helpers
  const toggleDraftCustomerFilter = (category: string, value: string) => {
    setDraftCustomerFilters(prev => {
        const current = prev[category] || [];
        const updated = current.includes(value) 
            ? current.filter(item => item !== value)
            : [...current, value];
        return { ...prev, [category]: updated };
    });
  };

  const toggleDraftActivityFilter = (value: string) => {
    setDraftActivityFilters(prev => 
        prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
    );
  };

  const resetDraftCustomerFilters = () => setDraftCustomerFilters({});
  const resetDraftActivityFilters = () => setDraftActivityFilters([]);

  const applyCustomerFilters = () => {
    setAppliedCustomerFilters(draftCustomerFilters);
    setIsCustomerFilterOpen(false);
  };

  const applyActivityFilters = () => {
    setAppliedActivityFilters(draftActivityFilters);
    setIsActivityFilterOpen(false);
  };

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };
  
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart({
      x: e.touches[0].clientX,
      y: e.touches[0].clientY
    });
  };
  
  const handleTouchEnd = (e: React.TouchEvent, callback: () => void) => {
    if (!touchStart) {
      callback();
      return;
    }
    
    const touchEnd = {
      x: e.changedTouches[0].clientX,
      y: e.changedTouches[0].clientY
    };
    
    const deltaX = Math.abs(touchEnd.x - touchStart.x);
    const deltaY = Math.abs(touchEnd.y - touchStart.y);
    
    // Only trigger if movement is less than 10px (indicating a tap, not a scroll)
    if (deltaX < 10 && deltaY < 10) {
      callback();
    }
    
    setTouchStart(null);
  };

  const activeCustomerFilterCount = Object.values(appliedCustomerFilters).flat().length;
  const activeActivityFilterCount = appliedActivityFilters.length;

  return (
    <>
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[100]"
        onClick={onBack}
      />

      {/* Bottom Sheet */}
      <motion.div 
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="fixed left-0 right-0 bottom-0 z-[101] flex flex-col bg-[#f9f9f9] overflow-hidden"
        style={{ top: '40px', borderTopLeftRadius: '20px', borderTopRightRadius: '20px', boxShadow: '0 -4px 24px rgba(0,0,0,0.15)' }}
      >
        {/* Header - Fixed/Sticky same as activity page */}
        <header className="h-[54px] shrink-0 bg-white shadow-[0px_2px_20px_0px_rgba(242,242,242,0.4)] flex items-center px-4 z-50 relative rounded-t-[20px]">
          {/* Left: Close Button and Title */}
          <div className="flex items-center gap-3">
            <button 
              onClick={onBack} 
              className="flex items-center justify-center hover:bg-gray-100 active:bg-gray-200 active:scale-95 rounded-full transition-all touch-manipulation p-1.5"
            >
              <X className="w-5 h-5 text-[#505D72] shrink-0" />
            </button>
            <h1 className="font-medium text-[#4f4f4f] text-[16px]">{kpiName}</h1>
          </div>
        </header>

        {/* Scrollable Content */}
        <div ref={scrollContainerRef} className="flex-1 overflow-y-auto">
          {/* Team Info Header */}
          <div className="relative z-20">
              <div className="p-4 pb-0 relative bg-gradient-to-b from-[rgba(245,130,32,0.1)] to-[rgba(187,187,187,0.1)]">
                 <div className="flex justify-between items-center mb-3 relative z-10">
                     <div>
                         <p className="text-[#828282] text-[12px] mb-1">Viewing Customer's of</p>
                         <h2 className="text-[#4f4f4f] text-[16px] font-medium">{teamName}</h2>
                     </div>

                 </div>

                 {/* Divider */}
                 <div className="h-[1px] bg-gray-200 w-full mb-3 relative z-10" />
             </div>
          </div>

          {/* Sentinel for sticky detection */}
          <div ref={sentinelRef} className="h-[1px] w-full" />

          {/* Main Content */}
          <div className="p-4 pb-20">
            {/* Search */}
            <div className="relative mb-4">
                <div className="bg-white border border-[#e4e7eb] rounded-[10px] h-[50px] flex items-center px-4 hover:border-[#bdbdbd] transition-colors focus-within:border-[#0095DA] focus-within:ring-1 focus-within:ring-[#0095DA]">
                    <Search className="w-4 h-4 text-[#bdbdbd] mr-2" />
                    <input 
                        type="text" 
                        placeholder="Search by customer name..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-transparent outline-none text-[14px] text-[#4f4f4f] placeholder:text-[#bdbdbd]"
                    />
                </div>
            </div>

            {/* Filters */}
            <div className="flex gap-3 mb-6 overflow-x-auto no-scrollbar">
                 {/* Date Filter */}
                 <div className="relative shrink-0" ref={dateDropdownRef}>
                     <DropdownMenu>
                         <DropdownMenuTrigger asChild>
                             <button 
                                 className="h-[32px] bg-[rgba(0,149,218,0.1)] border border-[#0095da] rounded-[10px] px-3 flex items-center gap-2 transition-all hover:bg-[rgba(0,149,218,0.2)] active:bg-[rgba(0,149,218,0.25)] active:scale-95 focus:outline-none touch-manipulation"
                             >
                                 <span className="text-[#4f4f4f] text-[12px] font-medium whitespace-nowrap">{dateLabel}</span>
                                 <ChevronDown className="w-3 h-3 text-[#0095da]" />
                             </button>
                         </DropdownMenuTrigger>
                         <DropdownMenuContent align="start" className="min-w-[180px] p-0 rounded-lg shadow-lg border border-gray-100 bg-white z-[200]">
                             {['Today', 'Yesterday', 'Last 7 Days', 'This Month', 'Last Month'].map((type) => (
                                 <DropdownMenuItem 
                                     key={type}
                                     onClick={() => handlePresetDate(type)}
                                     className={`w-full text-left px-3 py-2 text-[12px] cursor-pointer transition-all active:scale-95 touch-manipulation ${dateLabel === type ? 'text-[#0095da] font-medium bg-blue-50' : 'text-[#4f4f4f] hover:bg-gray-50 active:bg-gray-100'}`}
                                 >
                                     {type}
                                 </DropdownMenuItem>
                             ))}
                              <DropdownMenuItem 
                                  onClick={handleCustomDateClick}

                                 className={`w-full text-left px-3 py-2 text-[12px] cursor-pointer ${!['Today', 'Yesterday', 'Last 7 Days', 'This Month', 'Last Month'].includes(dateLabel) ? 'text-[#0095da] font-medium bg-blue-50' : 'text-[#4f4f4f] hover:bg-gray-50'}`}
                             >
                                 Custom Range
                             </DropdownMenuItem>
                         </DropdownMenuContent>
                     </DropdownMenu>

                     {isDateDropdownOpen && (
                         <div className="absolute top-full left-0 mt-1 min-w-[180px] bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-50">
                             {['Today', 'Yesterday', 'Last 7 Days', 'This Month', 'Last Month'].map((type) => (
                                 <button 
                                     key={type}
                                     onClick={() => handlePresetDate(type)}
                                     className={`w-full text-left px-3 py-2 text-[12px] transition-all hover:bg-gray-50 active:bg-gray-100 active:scale-[0.98] touch-manipulation ${dateLabel === type ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                                 >
                                     {type}
                                 </button>
                             ))}
                              <button 
                                 className={`w-full text-left px-3 py-2 text-[12px] hover:bg-gray-50 ${!['Today', 'Yesterday', 'Last 7 Days', 'This Month', 'Last Month'].includes(dateLabel) ? 'text-[#0095da] font-medium' : 'text-[#4f4f4f]'}`}
                             >
                                 Custom Range
                             </button>
                         </div>
                     )}
                 </div>

                {/* Customers Filter */}
                 <ResponsiveModal open={isCustomerFilterOpen} onOpenChange={setIsCustomerFilterOpen}>
                    <ResponsiveModalTrigger asChild>
                        <button className={`h-[32px] shrink-0 rounded-[10px] px-3 flex items-center justify-center gap-1.5 transition-all active:scale-95 touch-manipulation whitespace-nowrap ${
                            activeCustomerFilterCount > 0
                            ? 'bg-[rgba(0,149,218,0.1)] border border-[#0095DA] active:bg-[rgba(0,149,218,0.15)]' 
                            : 'bg-white border border-[#e4e7eb] hover:bg-gray-50 active:bg-gray-100'
                        }`}>
                            <div className={`w-3.5 h-3.5 ${
                                activeCustomerFilterCount > 0 ? '[--fill-0:#0095DA]' : '[--fill-0:#4f4f4f]'
                            }`}>
                                <FilterList24DpE3E3E3Fill0Wght300Grad0Opsz />
                            </div>
                            <span className={`text-[12px] font-medium ${
                                activeCustomerFilterCount > 0 ? 'text-[#0095DA]' : 'text-[#4f4f4f]'
                            }`}>
                                Customers {activeCustomerFilterCount > 0 && `(${activeCustomerFilterCount})`}
                            </span>
                        </button>
                    </ResponsiveModalTrigger>
                    <ResponsiveModalContent className="h-[75vh] md:max-w-3xl md:h-[600px]">
                        <ResponsiveModalHeader className="border-b border-gray-100 pb-4">
                            <ResponsiveModalTitle className="text-center text-[16px] font-semibold text-[#4f4f4f]">Filter Customers</ResponsiveModalTitle>
                            <ResponsiveModalDescription className="text-center hidden">Filter by attributes</ResponsiveModalDescription>
                        </ResponsiveModalHeader>
                        <div className="flex flex-1 h-full overflow-hidden">
                            {/* Left Sidebar: Categories */}
                            <div className="w-[35%] bg-[#F7F8F9] border-r border-gray-200 overflow-y-auto">
                                {Object.keys(CUSTOMER_FILTERS_DATA).map((category) => (
                                    <button
                                        key={category}
                                        onClick={() => setActiveCategory(category)}
                                        className={`w-full text-left px-4 py-4 text-[13px] font-medium transition-all active:scale-[0.98] touch-manipulation border-l-4 ${
                                            activeCategory === category
                                                ? 'bg-white text-[#0095DA] border-[#0095DA]'
                                                : 'text-[#666] hover:bg-gray-100 active:bg-gray-200 border-transparent'
                                        }`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <span>{category}</span>
                                            {(draftCustomerFilters[category]?.length || 0) > 0 && (
                                                <span className="text-[10px] bg-[#0095DA] text-white size-5 flex items-center justify-center rounded-full ml-1">
                                                    {draftCustomerFilters[category].length}
                                                </span>
                                            )}
                                        </div>
                                    </button>
                                ))}
                            </div>
                            {/* Right Side: Options */}
                            <div className="w-[65%] bg-white p-4 overflow-y-auto">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-[14px] font-semibold text-[#4f4f4f]">{activeCategory}</h3>
                                    {draftCustomerFilters[activeCategory]?.length > 0 && (
                                        <button 
                                            onClick={() => setDraftCustomerFilters(prev => ({ ...prev, [activeCategory]: [] }))}
                                            className="text-[12px] text-[#0095DA] font-medium hover:underline"
                                        >
                                            Clear
                                        </button>
                                    )}
                                </div>
                                <div className="space-y-3">
                                    {CUSTOMER_FILTERS_DATA[activeCategory].map((option) => {
                                        const isSelected = draftCustomerFilters[activeCategory]?.includes(option);
                                        return (
                                            <div key={option} className="flex items-center justify-between py-2 cursor-pointer group active:bg-gray-100 active:scale-[0.98] transition-all touch-manipulation" onClick={() => toggleDraftCustomerFilter(activeCategory, option)}>
                                                <label className="text-[14px] text-[#4f4f4f] cursor-pointer select-none flex-1">
                                                    {option}
                                                </label>
                                                <div className={`size-5 rounded border flex items-center justify-center transition-colors ${
                                                    isSelected ? 'bg-[#0095DA] border-[#0095DA]' : 'border-gray-300 bg-white group-hover:border-[#0095DA]'
                                                }`}>
                                                    {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                        <ResponsiveModalFooter className="border-t border-gray-100 p-4 bg-white">
                            <div className="flex gap-3 w-full">
                                <Button 
                                    variant="outline" 
                                    onClick={resetDraftCustomerFilters}
                                    className="flex-1 h-[50px] text-[#828282] border-[#e4e7eb] hover:bg-gray-50 rounded-[10px] text-[16px]"
                                >
                                    Reset
                                </Button>
                                <Button 
                                    onClick={applyCustomerFilters}
                                    className="flex-1 h-[50px] bg-[#0095DA] hover:bg-[#0086c4] text-white rounded-[10px] text-[16px]"
                                >
                                    Apply {Object.values(draftCustomerFilters).flat().length > 0 ? `(${Object.values(draftCustomerFilters).flat().length})` : ''}
                                </Button>
                            </div>
                        </ResponsiveModalFooter>
                    </ResponsiveModalContent>
                 </ResponsiveModal>
                 
                 {/* Activities Filter - Removed as per request */}
            </div>

            {/* Customer Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {MOCK_CUSTOMERS
                    .filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()))
                    .map((customer) => (
                    <div key={customer.id} className="bg-white rounded-[10px] border border-[#e4e7eb] overflow-hidden">
                        <div className="p-[18px] border-b border-[#e4e7eb]">
                            <div className="flex gap-4">
                                {/* Image with Profile Indicator */}
                                <button 
                                    onTouchStart={(e) => {
                                        e.stopPropagation();
                                        handleTouchStart(e);
                                    }}
                                    onTouchEnd={(e) => {
                                        e.stopPropagation();
                                        handleTouchEnd(e, () => {
                                            console.log('Navigate to customer profile:', customer.id);
                                        });
                                    }}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        if (!touchStart) {
                                            console.log('Navigate to customer profile:', customer.id);
                                        }
                                    }}
                                    className="size-[80px] shrink-0 group relative active:scale-95 transition-all touch-manipulation"
                                >
                                    <div className="size-full bg-[rgba(228,231,235,0.4)] rounded-[10px] border border-[#e4e7eb] overflow-hidden group-hover:border-[#0095da] group-active:border-[#0095da] transition-colors">
                                        <img src={customer.image} alt={customer.name} className="size-full object-cover" />
                                    </div>
                                </button>
                                
                                {/* Info */}
                                <div className="flex-1 min-w-0 flex flex-col justify-between h-[80px]">
                                    <div>
                                        <h3 className="text-[#4f4f4f] text-[16px] font-medium leading-[1.4] mb-1 truncate">{customer.name}</h3>
                                        <p className="text-[#828282] text-[12px] font-normal leading-[1.4] truncate">{customer.address}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="size-[20px] bg-white rounded-[4px] border border-[#e4e7eb] flex items-center justify-center">
                                            <div className="size-[14px] text-[#3BBC64]">
                                                 <svg width="100%" height="100%" viewBox="0 0 14 14" fill="none">
                                                    <path d="M4.6611 9.41096V10.0554L4.78055 10.4999H4.39091L4.12368 10.0554L3.78145 8.44834L4.89693 8.82685L4.6611 9.41096ZM9.32644 10.4999H9.71608V10.0554L9.87691 9.0371H8.7373L9.32644 10.4999ZM12.8333 7.91857L12.5335 8.1047C11.824 8.54538 11.0041 8.779 10.1674 8.779H8.63324L8.15752 10.0555V10.5H7.76788L7.61592 10.0555L7.47516 8.53804C7.46223 8.3989 7.51235 8.26122 7.61173 8.16247L7.85445 7.91808H7.4903L7.38637 8.02136C7.26051 8.14643 7.19463 8.31911 7.20534 8.4957L7.22258 8.77913H6.11708C5.74813 8.77913 5.38176 8.71867 5.03276 8.60009L3.55301 8.09773L3.02274 9.41096L3.02397 10.0554L3.13542 10.4999H2.74578L2.44061 10.0554L1.77512 6.13907C1.70283 5.7017 1.78978 5.25722 2.01329 4.88177C1.85184 4.73552 1.75 4.5254 1.75 4.29166C1.75 3.88855 2.05171 3.55385 2.44271 3.5V3.76164C2.19592 3.81329 2.00972 4.03136 2.00972 4.29166C2.00972 4.43851 2.06895 4.57166 2.16489 4.66932L2.28446 4.52822C2.63839 4.16671 3.11818 4.00016 3.62776 3.96932C6.53394 3.79371 10.7413 5.24829 10.7413 5.24829L11.4782 4.89682L12.1404 4.23879V5.06337C12.1404 5.44666 11.8277 5.7575 11.4419 5.7575H11.4111L12.1385 7.05054L12.5732 7.23031C12.5734 7.15677 12.6353 7.09753 12.7102 7.10145C12.7806 7.105 12.8333 7.16766 12.8333 7.23754V7.91857ZM11.2739 6.64596L10.8009 6.71474L11.0375 6.88668H11.274L11.2739 6.64596Z" fill="currentColor"/>
                                                 </svg>
                                            </div>
                                        </div>
                                        <span className="text-[#4f4f4f] text-[14px] font-normal leading-[1.4]">{customer.type}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Stats Grid - Clickable for Team Details */}
                        <button
                            onTouchStart={handleTouchStart}
                            onTouchEnd={(e) => handleTouchEnd(e, () => {
                                console.log('Navigate to team details for customer:', customer.id);
                            })}
                            onClick={() => {
                                if (!touchStart) {
                                    console.log('Navigate to team details for customer:', customer.id);
                                }
                            }}
                            className="w-full flex flex-col gap-3 border-b border-[#e4e7eb] pt-3 pb-3 hover:bg-[rgba(0,149,218,0.02)] transition-colors active:bg-[rgba(0,149,218,0.04)] active:scale-[0.99] touch-manipulation group"
                        >
                            <div className="flex items-center justify-between">
                                {/* Target */}
                                <div className="flex flex-col items-center flex-1 px-1 border-r border-[#e4e7eb]">
                                    <div className="text-[#4f4f4f] text-[16px] font-semibold mb-1">
                                        {customer.target}
                                    </div>
                                    <div className="flex items-center gap-1.5 text-[#828282] text-[12px]">
                                        <div className="w-3.5 h-3.5 shrink-0 flex items-center justify-center">
                                            <TargetIcon />
                                        </div>
                                        <span className="truncate text-[14px]">Target</span>
                                    </div>
                                </div>
                                {/* Achievement */}
                                <div className="flex flex-col items-center flex-1 px-1">
                                    <div className="text-[#4f4f4f] text-[16px] font-medium mb-1">
                                        {customer.achievement} <span className={`font-normal text-[16px] ${parseInt(customer.percentage) > 100 ? 'text-[#3BBC64]' : 'text-[#4f4f4f]'}`}>({customer.percentage})</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-[#828282] text-[12px]">
                                        <div className="w-5 h-5 shrink-0">
                                            <AchievementProgress achievement={customer.achievement} target={customer.target} />
                                        </div>
                                        <span className="truncate text-[14px]">Achievement</span>
                                    </div>
                                </div>
                            </div>
                        </button>

                        {/* Bottom Action */}
                        <div className="h-[42px] bg-[rgba(0,149,218,0.04)] flex items-center justify-between px-4">
                            <span className="text-[#4f4f4f] text-[14px] font-medium">User Level Breakdown</span>
                            <button 
                                onTouchStart={handleTouchStart}
                                onTouchEnd={(e) => handleTouchEnd(e, () => toggleExpand(customer.id))}
                                onClick={(e) => {
                                    // Only handle onClick for non-touch devices
                                    if (!touchStart) {
                                        toggleExpand(customer.id);
                                    }
                                }}
                                className="flex items-center gap-2 text-[#4f4f4f] text-[14px] active:scale-95 transition-all touch-manipulation"
                            >
                                <span>{expandedId === customer.id ? 'Hide' : 'Show Detail'}</span>
                                {expandedId === customer.id ? (
                                    <ChevronUp className="w-5 h-5 text-[#0095da]" />
                                ) : (
                                    <ChevronDown className="w-5 h-5 text-[#0095da]" />
                                )}
                            </button>
                        </div>

                        {/* Expanded Content */}
                        <AnimatePresence>
                            {expandedId === customer.id && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden bg-[#f7f8f9] border-t border-[#e4e7eb]"
                                >
                                    <div className="bg-white">
                                        {/* Header */}
                                        <div className="flex items-center px-4 py-3 border-b border-[#e4e7eb] bg-[rgba(228,231,235,0.1)]">
                                            <div className="w-[40%] text-[12px] text-[#828282] font-normal">User Name</div>
                                            <div className="w-[25%] text-[12px] text-[#828282] font-normal">Target</div>
                                            <div className="w-[35%] text-[12px] text-[#828282] font-normal text-right">Achievement %</div>
                                        </div>
                                        {/* Rows */}
                                        {Array.from({ length: customer.teamMembers }).map((_, i) => {
                                            const name = i === 0 ? teamName : ["Rahul Sharma", "Priya Patel", "Amit Kumar", "Sneha Gupta", "Vikram Singh"][i-1] || `Team Member ${i+1}`;
                                            return (
                                                <div 
                                                    key={i} 
                                                    className={`flex items-center px-4 py-3 border-b border-[#f0f0f0] last:border-0 ${i % 2 === 0 ? 'bg-[rgba(0,149,218,0.02)]' : 'bg-white'}`}
                                                >
                                                    <div className="w-[40%] text-[12px] font-medium text-[#4f4f4f] truncate pr-2">{name}</div>
                                                    <div className="w-[25%] text-[12px] font-medium text-[#4f4f4f]">400</div>
                                                    <div className="w-[35%] text-[12px] font-medium text-[#4f4f4f] text-right">
                                                        200 <span className="text-[#828282] font-normal">(50%)</span>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
          </div>
        </div>
      </motion.div>
      
      {/* Custom Date Range Modal */}
      <ResponsiveModal open={isCustomDateModalOpen} onOpenChange={setIsCustomDateModalOpen}>
        <ResponsiveModalContent className="sm:max-w-[425px] p-0 overflow-hidden rounded-2xl">
          <ResponsiveModalHeader className="p-4 pb-2">
            <ResponsiveModalTitle>Select Date Range</ResponsiveModalTitle>
            <ResponsiveModalDescription>
              Choose a custom date range for customer performance
            </ResponsiveModalDescription>
          </ResponsiveModalHeader>
          <div className="p-4 flex justify-center">
            <Calendar
              mode="range"
              selected={tempDateRange}
              onSelect={handleDateRangeSelect}
              disabled={(date) => date > new Date()}
              className="rounded-md border"
            />
          </div>
          <ResponsiveModalFooter className="p-4 pt-2 bg-gray-50">
            <Button variant="outline" onClick={() => setIsCustomDateModalOpen(false)}>Cancel</Button>
            <Button onClick={applyCustomDate} className="bg-[#0095da] hover:bg-[#0086c4]">Apply</Button>
          </ResponsiveModalFooter>
        </ResponsiveModalContent>
      </ResponsiveModal>
    </>
  );
}
