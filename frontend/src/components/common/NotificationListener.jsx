import { useEffect, useRef, useContext } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AuthContext } from "../../auth/AuthContext";
import toast from "react-hot-toast";
import api from "../../api/axios";
import { Bell } from "lucide-react";

export default function NotificationListener() {
    const { user } = useContext(AuthContext);
    const queryClient = useQueryClient();
    const lastNotifIdRef = useRef(null);
    const isFirstRun = useRef(true);

    // Determine API endpoint based on role
    const getEndpoint = () => {
        if (!user) return null;
        switch (user.role) {
            case "ADMIN": return "/admin/notifications";
            case "WORKER": return "/worker/notifications";
            case "ESTABLISHMENT": return "/establishment/notifications";
            default: return null;
        }
    };

    const queryKey = user?.role === "WORKER" ? ["workerNotifications"]
        : user?.role === "ADMIN" ? ["adminNotifications"]
            : ["establishmentNotifications"];

    const { data: notificationsRes } = useQuery({
        queryKey: ["realtime-notifications", user?.user_id],
        queryFn: async () => {
            const endpoint = getEndpoint();
            if (!endpoint) return { data: [] };
            const res = await api.get(endpoint);
            return res.data;
        },
        enabled: !!user,
        refetchInterval: 10000, // Check every 10 seconds
        refetchOnWindowFocus: true,
    });

    const notifications = notificationsRes?.data || [];

    useEffect(() => {
        if (!notifications.length) return;

        const latestNotif = notifications[0]; // Assuming desc order from backend

        // If this is the first time we fetch, just store the latest ID
        if (isFirstRun.current) {
            lastNotifIdRef.current = latestNotif.notification_id;
            isFirstRun.current = false;
            return;
        }

        // Check if the latest notification is new
        if (latestNotif.notification_id !== lastNotifIdRef.current) {
            lastNotifIdRef.current = latestNotif.notification_id;

            // Show Toast Popup
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-md w-full bg-white shadow-2xl rounded-[1.5rem] pointer-events-auto flex ring-1 ring-black ring-opacity-5 p-4 border-l-4 border-blue-600`}>
                    <div className="flex-1 w-0 p-1">
                        <div className="flex items-start">
                            <div className="flex-shrink-0 pt-0.5">
                                <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                                    <Bell size={20} />
                                </div>
                            </div>
                            <div className="ml-4 flex-1">
                                <p className="text-sm font-black text-slate-900 uppercase tracking-tight">Nouvelle notification</p>
                                <p className="mt-1 text-sm text-slate-500 font-medium leading-relaxed">{latestNotif.message}</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex border-l border-slate-100 ml-2 pl-2">
                        <button
                            onClick={() => toast.dismiss(t.id)}
                            className="w-full border border-transparent rounded-none rounded-r-lg p-2 flex items-center justify-center text-xs font-bold text-slate-400 hover:text-slate-600 focus:outline-none"
                        >
                            Fermer
                        </button>
                    </div>
                </div>
            ), { duration: 6000 });

            // AUTO-REFRESH LOGIC
            // 1. Invalidate sidebar/navbar lists
            queryClient.invalidateQueries(queryKey);
            queryClient.invalidateQueries(["notifications", user?.role]);

            // 2. Invalidate specific dashboard stats based on role
            if (user?.role === "ESTABLISHMENT") {
                queryClient.invalidateQueries(["establishment-stats"]);
            } else if (user?.role === "WORKER") {
                queryClient.invalidateQueries(["worker-stats"]);
                queryClient.invalidateQueries(["missions"]);
            }
        }
    }, [notifications, queryClient, user, queryKey]);

    return null; // This component doesn't render anything visible directly
}
