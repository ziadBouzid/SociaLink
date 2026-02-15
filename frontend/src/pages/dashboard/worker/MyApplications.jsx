import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import DashboardLayout from "../DashboardLayout";
import { getMyApplications, markApplicationAsCompleted } from "../../../api/application.api";
import {
    Briefcase,
    MapPin,
    Calendar,
    Clock,
    CheckCircle,
    XCircle,
    Building2,
    Flag
} from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function MyApplications() {
    const queryClient = useQueryClient();

    const { data: applicationsRaw, isLoading, error } = useQuery({
        queryKey: ["my-applications"],
        queryFn: getMyApplications,
    });

    const applications = applicationsRaw?.data?.data || [];

    const completeMutation = useMutation({
        mutationFn: markApplicationAsCompleted,
        onSuccess: () => {
            queryClient.invalidateQueries(["my-applications"]);
            alert("Mission marquée comme terminée ! En attente de validation.");
        },
        onError: (err) => {
            alert("Erreur: " + (err.response?.data?.message || "Impossible de terminer la mission"));
        }
    });

    const handleComplete = (id) => {
        if (window.confirm("Avez-vous réellement terminé cette mission ? L'établissement devra confirmer.")) {
            completeMutation.mutate(id);
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case "PENDING":
                return <span className="flex items-center gap-1.5 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide"><Clock size={12} /> En attente</span>;
            case "ACCEPTED":
            case "IN_PROGRESS":
                return <span className="flex items-center gap-1.5 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide"><Briefcase size={12} /> En cours</span>;
            case "REJECTED":
                return <span className="flex items-center gap-1.5 bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide"><XCircle size={12} /> Refusé</span>;
            case "COMPLETED_BY_WORKER":
                return <span className="flex items-center gap-1.5 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide"><Flag size={12} /> À valider</span>;
            case "COMPLETED_CONFIRMED":
                return <span className="flex items-center gap-1.5 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide"><CheckCircle size={12} /> Terminée</span>;
            default:
                return <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-bold">{status}</span>;
        }
    };

    return (
        <DashboardLayout>
            <div className="max-w-5xl mx-auto pb-10">

                {/* HEADER */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                        <Briefcase className="text-blue-600" size={32} />
                        Mes Candidatures
                    </h1>
                    <p className="text-slate-500 mt-1">
                        Suivez l'état de vos candidatures aux missions.
                    </p>
                </div>

                {/* CONTENT */}
                {isLoading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
                    </div>
                ) : error ? (
                    <div className="bg-red-50 text-red-600 p-6 rounded-xl border border-red-100 flex items-center gap-3">
                        <XCircle size={24} />
                        Une erreur est survenue lors du chargement de vos candidatures.
                    </div>
                ) : applications.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
                        <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Briefcase size={32} />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">Aucune candidature</h3>
                        <p className="text-gray-500 mt-1">Vous n'avez pas encore postulé à des missions.</p>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {applications.map((app) => (
                            <div
                                key={app.application_id}
                                className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 p-6"
                            >
                                <div className="flex flex-col md:flex-row gap-6 justify-between items-start">

                                    {/* MAIN INFO */}
                                    <div className="flex-1">
                                        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                                            <h3 className="text-xl font-bold text-slate-900">
                                                {app.mission.title}
                                            </h3>
                                            {getStatusBadge(app.status)}
                                        </div>

                                        <div className="flex items-center gap-2 text-slate-600 font-medium mb-4">
                                            <Building2 size={16} className="text-blue-500" />
                                            {app.mission.establishment?.name}
                                        </div>

                                        <div className="grid sm:grid-cols-2 gap-y-2 gap-x-6 text-sm text-slate-500">
                                            <div className="flex items-center gap-2">
                                                <MapPin size={14} className="text-slate-400" />
                                                {app.mission.city?.name || "Ville non spécifiée"}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Calendar size={14} className="text-slate-400" />
                                                Du {format(new Date(app.mission.start_date), "d MMM yyyy", { locale: fr })} au {format(new Date(app.mission.end_date), "d MMM yyyy", { locale: fr })}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Clock size={14} className="text-slate-400" />
                                                Postulé le {format(new Date(app.applied_at || app.mission.start_date), "d MMM yyyy HH:mm", { locale: fr })}
                                            </div>
                                        </div>
                                    </div>

                                    {/* WORKER ACTIONS */}
                                    {(app.status === "ACCEPTED" || app.status === "IN_PROGRESS") && (
                                        <div className="flex-shrink-0">
                                            <button
                                                onClick={() => handleComplete(app.application_id)}
                                                disabled={completeMutation.isLoading}
                                                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow font-medium text-sm"
                                            >
                                                <CheckCircle size={16} />
                                                Terminer la mission
                                            </button>
                                        </div>
                                    )}

                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </DashboardLayout>
    );
}
