import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import DashboardLayout from "./DashboardLayout";
import { getMyEstablishmentMissions } from "../../api/establishment.api";
import {
  Plus,
  Calendar,
  MapPin,
  Briefcase,
  Users,
  CheckCircle,
  Clock,
  XCircle,
  MoreVertical,
  Search
} from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function EstablishmentMissions() {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState("ALL"); // ALL, PENDING, ONGOING, COMPLETED

  const { data: missionsData, isLoading, error } = useQuery({
    queryKey: ["my-missions"],
    queryFn: getMyEstablishmentMissions,
  });

  const missions = missionsData?.data?.data || [];

  const filteredMissions = missions.filter(m => {
    if (filter === "ALL") return true;
    return m.status === filter;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case "PENDING":
        return <span className="flex items-center gap-1 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-medium"><Clock size={12} /> En attente</span>;
      case "ONGOING":
        return <span className="flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium"><Briefcase size={12} /> En cours</span>;
      case "COMPLETED":
        return <span className="flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium"><CheckCircle size={12} /> Terminée</span>;
      case "CANCELLED":
        return <span className="flex items-center gap-1 bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-medium"><XCircle size={12} /> Annulée</span>;
      default:
        return <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">{status}</span>;
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-8 pb-10">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Mes Missions</h1>
            <p className="text-gray-500 mt-1">Gérez vos offres et vos recrutements.</p>
          </div>

          <Link
            to="/dashboard/establishment/create-mission"
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-600/20 font-medium"
          >
            <Plus size={20} />
            Créer une mission
          </Link>
        </div>

        {/* METRICS / FILTERS */}
        <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide">
          {["ALL", "PENDING", "ONGOING", "COMPLETED"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors
                        ${filter === status
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"}`}
            >
              {status === "ALL" ? "Toutes les missions" :
                status === "PENDING" ? "En attente" :
                  status === "ONGOING" ? "En cours" : "Terminées"}
            </button>
          ))}
        </div>

        {/* CONTENT */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-600 p-6 rounded-xl border border-red-100">
            Une erreur est survenue lors du chargement des missions.
          </div>
        ) : filteredMissions.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
            <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Briefcase size={32} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Aucune mission trouvée</h3>
            <p className="text-gray-500 max-w-sm mx-auto mt-2 mb-6">
              {filter === 'ALL'
                ? "Vous n'avez pas encore publié de mission. Commencez dès maintenant !"
                : "Aucune mission ne correspond à ce filtre."}
            </p>
            {filter === 'ALL' && (
              <Link
                to="/dashboard/establishment/create-mission"
                className="inline-flex items-center gap-2 text-blue-600 hover:underline font-medium"
              >
                Publier ma première mission
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMissions.map((mission) => (
              <div key={mission.mission_id} className="group bg-white rounded-2xl border border-slate-100 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 flex flex-col overflow-hidden">

                {/* CARD HEADER */}
                <div className="p-6 pb-4 flex-1">
                  <div className="flex justify-between items-start mb-4">
                    {getStatusBadge(mission.status)}
                    <div className="text-right">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Budget</span>
                      <div className="font-bold text-slate-700">{mission.budget} DH</div>
                    </div>
                  </div>

                  <Link to={`/dashboard/establishment/missions/${mission.mission_id}`}>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {mission.title}
                    </h3>
                  </Link>

                  <div className="space-y-2 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-gray-400" />
                      {mission.city?.name || "Ville non spécifiée"}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-gray-400" />
                      {format(new Date(mission.start_date), "dd MMM yyyy", { locale: fr })}
                    </div>
                  </div>
                </div>

                {/* STATS BAR */}
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center text-sm">
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-400 font-medium uppercase">Candidatures</span>
                    <div className="flex items-center gap-2 mt-1">
                      <Users size={16} className="text-blue-500" />
                      <span className="font-bold text-slate-700">{mission.applications_count || 0}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link
                      to={`/dashboard/establishment/missions/${mission.mission_id}`}
                      className="text-slate-600 hover:text-blue-600 font-medium transition-colors"
                    >
                      Gérer
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
