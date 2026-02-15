import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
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
    addDays,
    eachDayOfInterval,
    isToday
} from "date-fns";
import { fr } from "date-fns/locale";
import { ChevronLeft, ChevronRight, Loader2, ArrowLeft } from "lucide-react";
import DashboardLayout from "../DashboardLayout";
import { getMyAvailability, upsertAvailability } from "../../../api/availability.api";
import { useNavigate } from "react-router-dom";

const STATUSES = [
    { id: "AVAILABLE", label: "Disponible", color: "bg-green-500", text: "text-green-600", light: "bg-green-50" },
    { id: "OCCUPIED", label: "Occupé", color: "bg-orange-500", text: "text-orange-600", light: "bg-orange-50" },
    { id: "UNAVAILABLE", label: "Indisponible", color: "bg-red-500", text: "text-red-600", light: "bg-red-50" },
    { id: "HOLIDAY", label: "Férié", color: "bg-blue-500", text: "text-blue-600", light: "bg-blue-50" },
];

export default function AvailabilityCalendar() {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(null);
    const [isUpdating, setIsUpdating] = useState(false);
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    // Fetch availabilities for current month
    const { data: availabilityRes, isLoading } = useQuery({
        queryKey: ["myAvailability", format(currentMonth, "yyyy-MM")],
        queryFn: () => getMyAvailability({
            month: currentMonth.getMonth() + 1,
            year: currentMonth.getFullYear()
        }),
    });

    const availabilities = availabilityRes?.data?.data || [];

    // Mutation to update availability
    const mutation = useMutation({
        mutationFn: upsertAvailability,
        onSuccess: () => {
            queryClient.invalidateQueries(["myAvailability"]);
            setSelectedDate(null);
        }
    });

    const handleDateClick = (day) => {
        setSelectedDate(day);
    };

    const handleStatusSelect = (status) => {
        if (!selectedDate) return;
        mutation.mutate({
            date: selectedDate.toISOString(),
            status: status
        });
    };

    const renderHeader = () => {
        return (
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Calendrier</h1>
                    <p className="text-slate-500 font-medium italic mt-1">Gérez vos disponibilités et rendez-vous</p>
                </div>
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-100 transition-all border border-slate-100"
                >
                    <ArrowLeft size={18} /> Retour
                </button>
            </div>
        );
    };

    const renderCalendarHeader = () => {
        return (
            <div className="bg-white rounded-t-3xl border border-slate-100 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b-0 shadow-sm">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="p-2 hover:bg-slate-50 rounded-xl transition-all">
                            <ChevronLeft size={20} className="text-slate-400" />
                        </button>
                        <h2 className="text-xl font-black text-slate-900 min-w-[160px] text-center capitalize">
                            {format(currentMonth, "MMMM yyyy", { locale: fr })}
                        </h2>
                        <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-2 hover:bg-slate-50 rounded-xl transition-all">
                            <ChevronRight size={20} className="text-slate-400" />
                        </button>
                    </div>
                    <button
                        onClick={() => setCurrentMonth(new Date())}
                        className="text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors"
                    >
                        Aujourd'hui
                    </button>
                </div>

                <div className="flex flex-wrap gap-4">
                    {STATUSES.map(status => (
                        <div key={status.id} className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${status.color}`}></div>
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{status.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    const renderDays = () => {
        const days = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
        return (
            <div className="grid grid-cols-7 bg-slate-50/50 border-x border-slate-100">
                {days.map(day => (
                    <div key={day} className="py-4 text-center text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                        {day}
                    </div>
                ))}
            </div>
        );
    };

    const renderCells = () => {
        const monthStart = startOfMonth(currentMonth);
        const monthEnd = endOfMonth(monthStart);
        const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
        const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

        const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });

        return (
            <div className="grid grid-cols-7 border-l border-t border-slate-100 rounded-b-3xl overflow-hidden shadow-sm">
                {calendarDays.map((day, i) => {
                    const availability = availabilities.find(a => isSameDay(new Date(a.date), day));
                    const status = availability ? STATUSES.find(s => s.id === availability.status) : null;
                    const isCurrentMonth = isSameMonth(day, monthStart);

                    return (
                        <div
                            key={i}
                            onClick={() => handleDateClick(day)}
                            className={`min-h-[140px] p-4 border-r border-b border-slate-100 transition-all cursor-pointer relative group
                                ${!isCurrentMonth ? "bg-slate-50/30 opacity-40" : "bg-white hover:bg-slate-50/50"}
                                ${isToday(day) ? "ring-2 ring-blue-500 ring-inset z-10" : ""}
                                ${status ? status.light : ""}
                            `}
                        >
                            <span className={`text-sm font-bold transition-colors ${!isCurrentMonth ? "text-slate-300" : isToday(day) ? "text-blue-600" : "text-slate-500"}`}>
                                {format(day, "d")}
                            </span>

                            {status && (
                                <div className={`mt-2 px-2 py-1 rounded-lg ${status.color} text-white text-[10px] font-black uppercase text-center shadow-sm animate-in fade-in zoom-in duration-200`}>
                                    {status.label}
                                </div>
                            )}

                            <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-all"></div>
                        </div>
                    );
                })}
            </div>
        );
    };

    return (
        <DashboardLayout>
            <div className="max-w-7xl mx-auto">
                {renderHeader()}

                <div className="relative">
                    {isLoading && (
                        <div className="absolute inset-0 bg-white/50 backdrop-blur-[1px] z-20 flex items-center justify-center rounded-3xl">
                            <Loader2 className="animate-spin text-blue-600" size={48} />
                        </div>
                    )}

                    {renderCalendarHeader()}

                    <div className="bg-slate-50 p-2 border-x border-slate-100 border-t">
                        <p className="text-[10px] font-medium text-slate-400 italic text-center">
                            Astuces: Cliquer sur un jour pour changer votre état de disponibilité.
                        </p>
                    </div>

                    {renderDays()}
                    {renderCells()}
                </div>

                {/* Status Selection Modal */}
                {selectedDate && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
                        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in duration-300">
                            <div className="p-8 border-b border-slate-50 text-center">
                                <h3 className="text-xl font-black text-slate-900 mb-2">
                                    {format(selectedDate, "EEEE d MMMM", { locale: fr })}
                                </h3>
                                <p className="text-slate-500 font-medium">Quel est votre état pour cette journée ?</p>
                            </div>

                            <div className="p-4 grid grid-cols-2 gap-3">
                                {STATUSES.map(status => (
                                    <button
                                        key={status.id}
                                        onClick={() => handleStatusSelect(status.id)}
                                        className={`flex flex-col items-center gap-3 p-6 rounded-2xl transition-all border-2
                                            ${status.light} ${status.text} border-transparent hover:scale-[1.02] active:scale-95
                                            hover:border-current
                                        `}
                                        disabled={mutation.isPending}
                                    >
                                        <div className={`w-4 h-4 rounded-full ${status.color}`}></div>
                                        <span className="font-black text-xs uppercase tracking-wider">{status.label}</span>
                                    </button>
                                ))}
                            </div>

                            <div className="p-6 bg-slate-50">
                                <button
                                    onClick={() => setSelectedDate(null)}
                                    className="w-full py-4 bg-white text-slate-400 font-bold rounded-2xl border border-slate-200 hover:bg-slate-100 transition-all"
                                >
                                    Annuler
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
