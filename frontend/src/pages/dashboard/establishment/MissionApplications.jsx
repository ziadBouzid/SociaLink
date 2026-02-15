import { useCallback, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import DashboardLayout from "../DashboardLayout";
import FeedbackModal from "../../../components/FeedbackModal";
import {
  getMissionApplications,
  updateApplicationStatus,
  confirmApplicationCompletion
} from "../../../api/application.api";
import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  CheckCircle,
  XCircle,
  Clock,
  Calendar,
  Briefcase,
  Star
} from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function MissionApplications() {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const [selectedApp, setSelectedApp] = useState(null);

  // Fetch Applications
  const { data: applicationsRaw, isLoading, error } = useQuery({
    queryKey: ["mission-applications", id],
    queryFn: () => getMissionApplications(id),
  });

  const applications = applicationsRaw?.data?.data || [];

  // Mutations
  const updateStatusMutation = useMutation({
    mutationFn: ({ appId, status }) => updateApplicationStatus(appId, status),
    onSuccess: () => {
      queryClient.invalidateQueries(["mission-applications", id]);
    },
    onError: (err) => {
      alert("Erreur lors de la mise à jour du statut");
    }
  });

  const confirmMutation = useMutation({
    mutationFn: confirmApplicationCompletion,
    onSuccess: () => {
      queryClient.invalidateQueries(["mission-applications", id]);
      alert("Mission confirmée terminée avec succès !");
    },
    onError: (err) => {
      alert("Erreur lors de la confirmation : " + (err.response?.data?.message || "Erreur inconnue"));
    }
  });

  const handleUpdateStatus = (appId, status) => {
    updateStatusMutation.mutate({ appId, status });
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "PENDING":
        return <span className="flex items-center gap-1.5 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide"><Clock size={12} /> En attente</span>;
      case "ACCEPTED":
        return <span className="flex items-center gap-1.5 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide"><CheckCircle size={12} /> Accepté</span>;
      case "REJECTED":
        return <span className="flex items-center gap-1.5 bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide"><XCircle size={12} /> Refusé</span>;
      case "COMPLETED_CONFIRMED":
        return <span className="flex items-center gap-1.5 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide"><CheckCircle size={12} /> Confirmé Terminé</span>;
      default:
        return <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-bold">{status}</span>;
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto pb-10">

        {/* HEADER */}
        <div className="mb-8">
          <Link
            to="/dashboard/establishment/missions"
            className="inline-flex items-center text-slate-500 hover:text-blue-600 mb-4 transition-colors font-medium"
          >
            <ArrowLeft size={18} className="mr-1" /> Retour aux missions
          </Link>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                <Briefcase className="text-blue-600" size={32} />
                Gestion des Candidatures
              </h1>
              <p className="text-slate-500 mt-1 max-w-2xl">
                Gérez les profils qui ont postulé à votre mission. Validez les meilleurs talents pour votre établissement.
              </p>
            </div>
            {applications.length > 0 && (
              <div className="bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm text-sm font-medium text-slate-600">
                Total: <span className="font-bold text-slate-900">{applications.length}</span>
              </div>
            )}
          </div>
        </div>

        {/* CONTENT */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-600 p-6 rounded-xl border border-red-100 flex items-center gap-3">
            <XCircle size={24} />
            Une erreur est survenue lors du chargement des candidatures.
          </div>
        ) : applications.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
            <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <User size={32} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Aucune candidature reçue</h3>
            <p className="text-gray-500 mt-1">Votre mission n'a pas encore reçu de réponse.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {applications.map((app) => (
              <div
                key={app.application_id}
                className="group bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200 overflow-hidden"
              >
                <div className="p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">

                  {/* AVATAR / INITIALS */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-blue-200">
                      {app.worker.first_name?.[0]}{app.worker.last_name?.[0]}
                    </div>
                  </div>

                  {/* INFO */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                      <h3 className="text-xl font-bold text-slate-900 truncate">
                        {app.worker.first_name} {app.worker.last_name}
                      </h3>
                      {getStatusBadge(app.status)}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-y-2 gap-x-6 text-sm text-slate-600 mt-2">
                      <div className="flex items-center gap-2">
                        <Phone size={14} className="text-slate-400" />
                        {app.worker.phone || "Non renseigné"}
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail size={14} className="text-slate-400" />
                        {app.worker.user?.email || "Email masqué"}
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-slate-400" />
                        Candidature le {format(new Date(app.created_at || new Date()), "d MMM yyyy", { locale: fr })}
                      </div>
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex items-center gap-3 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 border-slate-100">
                    {app.status === "PENDING" ? (
                      <>
                        <button
                          onClick={() => handleUpdateStatus(app.application_id, "ACCEPTED")}
                          className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium shadow-sm shadow-green-200"
                        >
                          <CheckCircle size={16} /> Accepter
                        </button>
                        <button
                          onClick={() => handleUpdateStatus(app.application_id, "REJECTED")}
                          className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition font-medium"
                        >
                          <XCircle size={16} /> Refuser
                        </button>
                      </>
                    ) : app.status === "COMPLETED_BY_WORKER" ? (
                      <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto items-center justify-end">
                        <div className="text-sm text-purple-600 italic font-medium flex items-center gap-1 bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
                          <Clock size={14} /> En attente de validation
                        </div>
                        <button
                          onClick={() => {
                            if (window.confirm("Confirmer la fin de la mission ? Cela clôturera la mission.")) {
                              confirmMutation.mutate(app.application_id);
                            }
                          }}
                          disabled={confirmMutation.isLoading}
                          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition shadow-sm shadow-purple-200 font-medium text-sm"
                        >
                          <CheckCircle size={16} /> Confirmer la fin
                        </button>
                      </div>
                    ) : app.status === "COMPLETED_CONFIRMED" ? (
                      <div className="flex flex-col md:flex-row gap-3 items-center">
                        {app.intervention?.feedbacks?.[0] ? (
                          <div className="flex items-center gap-1.5 text-green-600 font-bold bg-green-50 px-4 py-2 rounded-xl border border-green-100">
                            <Star size={16} className="fill-green-600" /> Avis laissé ({app.intervention.feedbacks[0].rating}/5)
                          </div>
                        ) : (
                          <button
                            onClick={() => setSelectedApp({
                              ...app,
                              mission_title: "Mission" // We could fetch the real title if needed, or pass it from parent
                            })}
                            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-200 font-black text-sm"
                          >
                            <Star size={16} /> Laisser un avis
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="w-full md:w-auto text-center md:text-right text-sm text-slate-400 italic font-medium">
                        Dossier traité
                      </div>
                    )}
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* FEEDBACK MODAL */}
      {selectedApp && (
        <FeedbackModal
          isOpen={!!selectedApp}
          onClose={() => setSelectedApp(null)}
          applicationId={selectedApp.application_id}
          missionTitle={selectedApp.mission_title}
          workerName={`${selectedApp.worker.first_name} ${selectedApp.worker.last_name}`}
        />
      )}
    </DashboardLayout>
  );
}
