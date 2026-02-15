import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Briefcase, Users, ArrowRight, Eye } from "lucide-react";
import DashboardLayout from "./DashboardLayout";

// Helper for status badge colors
const getStatusBadge = (status) => {
  switch (status) {
    case "PENDING":
      return <span className="px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs font-bold ring-1 ring-orange-100 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>En attente</span>;
    case "ACCEPTED":
      return <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-bold ring-1 ring-green-100 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>Acceptée</span>;
    case "REJECTED":
      return <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-bold ring-1 ring-red-100 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>Refusée</span>;
    default:
      return <span className="px-3 py-1 bg-slate-50 text-slate-600 rounded-full text-xs font-bold ring-1 ring-slate-100">{status}</span>;
  }
};

export default function EstablishmentDashboard() {
  const navigate = useNavigate();

  // Fetch Dashboard Stats
  const { data: statsData, isLoading } = useQuery({
    queryKey: ["establishment-stats"],
    queryFn: async () => {
      const token = localStorage.getItem("token");
      const res = await fetch(`${import.meta.env.VITE_API_URL}/establishment/stats`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      return data.data; // { activeMissionsCount, pendingApplicationsCount, recentApplications }
    }
  });

  const stats = statsData || { activeMissionsCount: 0, pendingApplicationsCount: 0, recentApplications: [] };

  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tableau de bord</h1>
          <p className="text-slate-500 text-sm">Vue d'ensemble de votre activité</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Card 1: Missions Actives */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between h-40 relative overflow-hidden group hover:shadow-md transition-all">
            <div className="flex justify-between items-start z-10">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <Briefcase size={24} />
              </div>
              <span className="bg-green-50 text-green-700 px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider">Actif</span>
            </div>
            <div className="z-10">
              <p className="text-slate-500 font-medium text-sm">Missions Actives</p>
              <h3 className="text-4xl font-black text-slate-900 mt-1">
                {isLoading ? "..." : stats.activeMissionsCount}
              </h3>
            </div>
            {/* Decor */}
            <div className="absolute -right-4 -bottom-4 text-slate-50 opacity-10 transform rotate-12 group-hover:scale-110 transition-transform duration-500">
              <Briefcase size={120} />
            </div>
          </div>

          {/* Card 2: Candidatures en attente */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between h-40 relative overflow-hidden group hover:shadow-md transition-all">
            <div className="flex justify-between items-start z-10">
              <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
                <Users size={24} />
              </div>
            </div>
            <div className="z-10">
              <p className="text-slate-500 font-medium text-sm">Candidatures en attente</p>
              <h3 className="text-4xl font-black text-slate-900 mt-1">
                {isLoading ? "..." : stats.pendingApplicationsCount}
              </h3>
            </div>
            {/* Decor */}
            <div className="absolute -right-4 -bottom-4 text-slate-50 opacity-10 transform rotate-12 group-hover:scale-110 transition-transform duration-500">
              <Users size={120} />
            </div>
          </div>
        </div>

        {/* Recent Applications Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <span className="p-1.5 bg-slate-100 rounded-lg text-slate-600"><Users size={18} /></span>
              Candidatures Récentes
            </h3>
            <button
              onClick={() => navigate("/dashboard/establishment/missions")}
              className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors"
            >
              Tout voir <ArrowRight size={14} />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400 font-bold">
                  <th className="p-4 pl-6">Candidat</th>
                  <th className="p-4">Poste Visé</th>
                  {/* Score Removed as requested */}
                  <th className="p-4">Statut</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {isLoading ? (
                  [...Array(3)].map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      <td className="p-4 pl-6"><div className="h-10 w-32 bg-slate-100 rounded-full"></div></td>
                      <td className="p-4"><div className="h-4 w-24 bg-slate-100 rounded"></div></td>
                      <td className="p-4"><div className="h-6 w-16 bg-slate-100 rounded-full"></div></td>
                      <td className="p-4"><div className="h-4 w-12 bg-slate-100 rounded"></div></td>
                    </tr>
                  ))
                ) : stats.recentApplications.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="p-8 text-center text-slate-400 text-sm">
                      Aucune candidature récente.
                    </td>
                  </tr>
                ) : (
                  stats.recentApplications.map((app) => (
                    <tr key={app.application_id} className="hover:bg-slate-50/80 transition-colors group">

                      {/* CANDIDAT */}
                      <td className="p-4 pl-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border border-white shadow-sm flex-shrink-0">
                            {app.worker_pic ? (
                              <img src={app.worker_pic} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-400 font-bold text-xs">
                                {app.worker_name.charAt(0)}
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-slate-800 text-sm">{app.worker_name}</p>
                            <p className="text-xs text-slate-500 font-medium">{app.worker_exp} ans d'exp.</p>
                          </div>
                        </div>
                      </td>

                      {/* POSTE VISÉ */}
                      <td className="p-4">
                        <p className="text-sm font-medium text-slate-600">{app.mission_title}</p>
                      </td>

                      {/* STATUT */}
                      <td className="p-4">
                        {getStatusBadge(app.status)}
                      </td>

                      {/* ACTION */}
                      <td className="p-4">
                        <button
                          onClick={() => navigate(`/dashboard/establishment/workers/${app.worker_id}`)}
                          className="text-sm font-semibold text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1"
                        >
                          Voir le profil
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
