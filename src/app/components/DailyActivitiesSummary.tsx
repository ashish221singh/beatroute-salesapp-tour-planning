import React from 'react';
import { Phone, CheckCircle2, UserX, ChevronRight } from 'lucide-react';

interface TeamMember {
    id: string;
    name: string;
    role: string;
    activities?: {
        totalCalls?: number;
        productiveCalls?: number;
        activeTime?: string;
    };
}

interface DailyActivitiesSummaryProps {
    filteredTeamData: TeamMember[];
    onShowInactiveUsers?: () => void;
}

export function DailyActivitiesSummary({ filteredTeamData, onShowInactiveUsers }: DailyActivitiesSummaryProps) {
    const totalCalls = filteredTeamData.reduce((sum, user) => sum + (user.activities?.totalCalls || 0), 0);
    const productiveCalls = filteredTeamData.reduce((sum, user) => sum + (user.activities?.productiveCalls || 0), 0);
    const inactiveCount = filteredTeamData.filter(user => {
        const activeTime = user.activities?.activeTime || "N/A";
        return activeTime === "Not Active Today" || activeTime === "N/A" || activeTime.includes('ago');
    }).length;

    return (
        <div className="col-span-full mb-6">
            <div className="bg-white rounded-xl p-5 border border-[#e4e7eb] shadow-sm">
                <div className="flex flex-col gap-3 w-full">
                    {/* Top Row: Total Calls and Productive Calls */}
                    <div className="flex items-center gap-6 w-full">
                        {/* Total Calls */}
                        <div className="flex items-center gap-3 flex-1 p-3 rounded-lg bg-[#FAFAFA]">
                            <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0 border border-[#e4e7eb]">
                                <svg width="20" height="20" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                                    <path d="M14.5 11.3V13.3C14.5008 13.4823 14.4645 13.6629 14.3934 13.8312C14.3223 13.9995 14.2179 14.152 14.0867 14.2794C13.9555 14.4069 13.8003 14.5067 13.6302 14.5729C13.4601 14.6391 13.2786 14.6703 13.097 14.665C11.0581 14.4522 9.09643 13.7584 7.36203 12.64C5.74436 11.6147 4.36291 10.2332 3.33703 8.61502C2.21449 6.87274 1.52073 4.90142 1.31203 2.85302C1.30676 2.67192 1.33769 2.49095 1.40338 2.32131C1.46906 2.15167 1.56819 1.99686 1.69488 1.86572C1.82156 1.73459 1.97317 1.6299 2.14083 1.55824C2.30849 1.48659 2.48856 1.44946 2.67036 1.44902H4.67036C4.98976 1.44596 5.29916 1.56165 5.53682 1.77175C5.77448 1.98185 5.92317 2.27131 5.95703 2.58802C6.02039 3.22068 6.15454 3.84382 6.35703 4.44502C6.44589 4.68811 6.46152 4.95134 6.40202 5.20292C6.34252 5.45451 6.21042 5.68395 6.02203 5.86402L5.18536 6.70069C6.14407 8.37582 7.57423 9.80598 9.24936 10.7647L10.086 9.92802C10.2661 9.73963 10.4955 9.60753 10.7471 9.54803C10.9987 9.48853 11.2619 9.50416 11.505 9.59302C12.1062 9.79551 12.7294 9.92966 13.362 9.99302C13.6825 10.027 13.9749 10.1788 14.1857 10.4211C14.3965 10.6634 14.5098 10.9779 14.5 11.3Z" stroke="#828282" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                            <div className="flex flex-col gap-0.5">
                                <span className="text-[#4f4f4f] text-[20px] font-semibold leading-none">{totalCalls}</span>
                                <span className="text-[#828282] text-[12px] leading-none">Total Calls</span>
                            </div>
                        </div>

                        {/* Productive Calls */}
                        <div className="flex items-center gap-3 flex-1 p-3 rounded-lg bg-[#F0F9FF]">
                            <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0 border border-[#BFDBFE]">
                                <svg width="20" height="20" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                                    <path d="M14.6667 7.38667V8.00001C14.666 9.43763 14.2004 10.8365 13.3395 11.9879C12.4787 13.1393 11.2688 13.9817 9.89022 14.3893C8.51167 14.797 7.03815 14.748 5.68963 14.2498C4.3411 13.7516 3.18975 12.8307 2.40729 11.6247C1.62482 10.4187 1.25317 8.99205 1.34776 7.55754C1.44235 6.12304 1.99812 4.75757 2.93217 3.66479C3.86621 2.57201 5.1285 1.81033 6.53077 1.4935C7.93304 1.17668 9.40016 1.32152 10.7133 1.90667" stroke="#0095DA" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M14.6667 2.66667L8 9.34001L6 7.34001" stroke="#0095DA" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                            <div className="flex flex-col gap-0.5">
                                <span className="text-[#0095da] text-[20px] font-semibold leading-none">{productiveCalls}</span>
                                <span className="text-[#828282] text-[12px] leading-none">Productive Calls</span>
                            </div>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="w-full h-[1px] bg-[#f0f0f0]"></div>

                    {/* Bottom Row: Inactive Team Members */}
                    <div
                        onClick={(e) => {
                            e.stopPropagation();
                            onShowInactiveUsers?.();
                        }}
                        className="flex items-center justify-between w-full p-3 cursor-pointer hover:bg-[#FAFAFA] active:bg-[#F5F5F5] transition-all rounded-lg"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-[#FEF2F2] flex items-center justify-center shrink-0 border border-[#FECACA]">
                                <svg width="20" height="20" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                                    <path d="M10.6667 14V12.6667C10.6667 11.9594 10.3857 11.2811 9.88562 10.781C9.38552 10.281 8.70724 10 8 10H3.33333C2.62609 10 1.94781 10.281 1.44772 10.781C0.947619 11.2811 0.666666 11.9594 0.666666 12.6667V14" stroke="#EF4444" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M5.66667 7.33333C7.13943 7.33333 8.33333 6.13943 8.33333 4.66667C8.33333 3.19391 7.13943 2 5.66667 2C4.19391 2 3 3.19391 3 4.66667C3 6.13943 4.19391 7.33333 5.66667 7.33333Z" stroke="#EF4444" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M13.3333 5.33334L11.3333 7.33334" stroke="#EF4444" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M11.3333 5.33334L13.3333 7.33334" stroke="#EF4444" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                            <div className="flex flex-col gap-0.5">
                                <div className="flex items-baseline gap-1.5">
                                    <span className="text-[#EF4444] text-[20px] font-semibold leading-none">{inactiveCount}</span>
                                    <span className="text-[#828282] text-[16px] leading-none">/ {filteredTeamData.length}</span>
                                </div>
                                <span className="text-[#828282] text-[12px] leading-none">Team members inactive</span>
                            </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-[#828282]" />
                    </div>
                </div>
            </div>
        </div>
    );
}