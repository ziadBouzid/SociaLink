import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
    format,
    addMonths,
    subMonths,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    isSameMonth,
    isSameDay,
    eachDayOfInterval,
    isToday
} from "date-fns";
import { fr } from "date-fns/locale";
import { getWorkerAvailability } from "../../../api/availability.api";
import { Calendar as CalendarIcon, Loader2, ChevronLeft, ChevronRight } from "lucide-react";

const STATUS_COLORS = {
    AVAILABLE: "bg-green-500",
    OCCUPIED: "bg-orange-500",
    UNAVAILABLE: "bg-red-500",
    HOLIDAY: "bg-blue-500",
};

export default function WorkerMiniCalendar({ workerId }) {
    const [currentMonth, setCurrentMonth] = useState(new Date());

    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });
    const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });

    const { data: availabilityRes, isLoading } = useQuery({
        queryKey: ["workerAvailability", workerId, format(currentMonth, "yyyy-MM")],
        queryFn: () => getWorkerAvailability(workerId, {
            start_date: startDate.toISOString(),
            end_date: endDate.toISOString()
        }),
        enabled: !!workerId,
    });

    const availabilities = availabilityRes?.data?.data || [];

    const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
    const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

    return (
        <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
            <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <CalendarIcon size={14} className="text-blue-500" />
                    <span className="font-bold text-slate-900 text-xs uppercase tracking-wider capitalize">
                        {format(currentMonth, "MMMM yyyy", { locale: fr })}
                    </span>
                </div>

                <div className="flex items-center gap-1">
                    <button
                        onClick={prevMonth}
                        className="p-1 hover:bg-slate-200 rounded-md transition-all text-slate-400 hover:text-slate-600"
                    >
                        <ChevronLeft size={16} />
                    </button>
                    <button
                        onClick={nextMonth}
                        className="p-1 hover:bg-slate-200 rounded-md transition-all text-slate-400 hover:text-slate-600"
                    >
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>

            <div className="p-3 relative">
                {isLoading && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] z-10 flex items-center justify-center">
                        <Loader2 className="animate-spin text-blue-600" size={20} />
                    </div>
                )}

                <div className="grid grid-cols-7 gap-1 mb-1">
                    {["L", "M", "M", "J", "V", "S", "D"].map((d, i) => (
                        <div key={i} className="text-[10px] font-bold text-slate-400 text-center py-1">
                            {d}
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                    {calendarDays.map((day, i) => {
                        const isCurrentMonth = isSameMonth(day, monthStart);
                        const availability = availabilities.find(a => isSameDay(new Date(a.date), day));
                        const statusColor = availability ? STATUS_COLORS[availability.status] : "bg-slate-100";

                        return (
                            <div
                                key={i}
                                className={`aspect-square rounded-lg flex items-center justify-center text-[10px] font-bold transition-all relative
                                    ${!isCurrentMonth ? "opacity-20" : "opacity-100"}
                                    ${isToday(day) ? "ring-1 ring-blue-400 ring-offset-1" : ""}
                                    ${availability ? `${statusColor} text-white shadow-sm` : "text-slate-700 bg-slate-50/50"}
                                `}
                            >
                                {format(day, "d")}
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="px-3 pb-3 flex justify-center gap-3">
                <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                    <span className="text-[8px] text-slate-400 font-bold uppercase">Dispo</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
                    <span className="text-[8px] text-slate-400 font-bold uppercase">Occupe</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                    <span className="text-[8px] text-slate-400 font-bold uppercase">Indispo</span>
                </div>
            </div>
        </div>
    );
}
