import { useContext, useState, useEffect } from "react";
import { X, Bell, CheckCircle, Info, AlertTriangle, AlertCircle, Loader2 } from "lucide-react";
import { AuthContext } from "../../auth/AuthContext";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../api/axios";

export default function NotificationSidebar({ isOpen, onClose }) {
    const { user } = useContext(AuthContext);
    const queryClient = useQueryClient();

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

    // Fetch Notifications using React Query
    const { data, isLoading } = useQuery({
        queryKey: queryKey,
        queryFn: async () => {
            const endpoint = getEndpoint();
            if (!endpoint) return { data: [] };

            const res = await api.get(endpoint);
            return res.data;
        },
        enabled: isOpen && !!user, // Only fetch when open
        staleTime: 1000 * 30, // 30 sec stale
        retry: false,
    });

    const notifications = Array.isArray(data?.data) ? data.data : [];

    // Mark as Read Mutation
    const markReadMutation = useMutation({
        mutationFn: async (id) => {
            const endpoint = getEndpoint();
            await api.put(`${endpoint}/${id}/read`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(queryKey);
            // Also invalidate generic "notifications" key used in Navbar if any
            queryClient.invalidateQueries(["notifications", user?.role]);
        }
    });

    // Mark All Read Mutation
    const markAllReadMutation = useMutation({
        mutationFn: async () => {
            const endpoint = getEndpoint();
            await api.put(`${endpoint}/read-all`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(queryKey);
            queryClient.invalidateQueries(["notifications", user?.role]);
        }
    });


    // Icons mapping
    const getIcon = (type) => {
        switch (type) {
            case "SUCCESS": return <CheckCircle className="text-green-500" size={20} />;
            case "WARNING": return <AlertTriangle className="text-amber-500" size={20} />;
            case "ERROR": return <AlertCircle className="text-red-500" size={20} />;
            default: return <Info className="text-blue-500" size={20} />;
        }
    };

    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <div className={`fixed top-0 right-0 h-full w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}>

                {/* Header */}
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                            <Bell className="text-purple-600" /> Notifications
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">Vos dernières mises à jour</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Actions */}
                <div className="px-6 py-3 bg-slate-50 border-b border-slate-100 flex justify-end">
                    <button
                        onClick={() => markAllReadMutation.mutate()}
                        className="text-xs font-semibold text-purple-600 hover:text-purple-700 hover:underline"
                        disabled={markAllReadMutation.isPending}
                    >
                        {markAllReadMutation.isPending ? "Traitement..." : "Tout marquer comme lu"}
                    </button>
                </div>

                {/* List */}
                <div className="overflow-y-auto h-[calc(100%-140px)]">
                    {isLoading ? (
                        <div className="flex items-center justify-center h-40">
                            <Loader2 className="animate-spin text-purple-600" />
                        </div>
                    ) : notifications.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-64 text-slate-400 p-8 text-center">
                            <Bell size={48} className="mb-4 opacity-20" />
                            <p>Aucune notification pour le moment.</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-50">
                            {notifications.map((notif) => (
                                <div
                                    key={notif.notification_id}
                                    className={`p-6 hover:bg-slate-50 transition-colors ${!notif.is_read ? "bg-purple-50/30" : ""}`}
                                    onClick={() => !notif.is_read && markReadMutation.mutate(notif.notification_id)}
                                >
                                    <div className="flex gap-4">
                                        <div className="mt-1 flex-shrink-0">
                                            {getIcon(notif.type)}
                                        </div>
                                        <div className="flex-1">
                                            <p className={`text-sm ${!notif.is_read ? "font-semibold text-slate-900" : "text-slate-600"}`}>
                                                {notif.message}
                                            </p>
                                            <p className="text-xs text-slate-400 mt-2">
                                                {new Date(notif.created_at).toLocaleDateString()} à {new Date(notif.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </p>
                                        </div>
                                        {!notif.is_read && (
                                            <div className="w-2 h-2 bg-purple-500 rounded-full mt-2" />
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
