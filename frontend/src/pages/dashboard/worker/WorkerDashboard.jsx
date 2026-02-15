import { useContext } from "react";
import { AuthContext } from "../../../auth/AuthContext";
import WorkerStatus from "./WorkerStatus";
import DashboardLayout from "../DashboardLayout";
import { useQuery } from "@tanstack/react-query";
import { getMyApplications } from "../../../api/application.api";
import { getWorkerNotifications } from "../../../api/worker.api";
import { Briefcase, CheckCircle, Bell, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function WorkerDashboard() {

  const { user } = useContext(AuthContext);

  // Fetch Applications
  const { data: applicationsRes, isLoading: appsLoading } = useQuery({
    queryKey: ["workerApplications"],
    queryFn: getMyApplications,
    staleTime: 1000 * 60 * 5 // 5 min
  });

  // Fetch Notifications
  const { data: notificationsRes, isLoading: notifsLoading } = useQuery({
    queryKey: ["workerNotifications"],
    queryFn: getWorkerNotifications,
    staleTime: 1000 * 60 * 2 // 2 min
  });

  const applications = applicationsRes?.data?.data || [];
  const notifications = notificationsRes?.data?.data || [];

  // --- STATS CALCULATION ---
  const activeApplicationsCount = applications.filter(app => app.status === "PENDING").length;
  const acceptedMissionsCount = applications.filter(app => ["ACCEPTED", "IN_PROGRESS", "COMPLETED_BY_WORKER", "COMPLETED_CONFIRMED"].includes(app.status)).length;
  const unreadMessagesCount = notifications.filter(n => !n.is_read).length;

  const recentApplications = applications.slice(0, 5);


  if (user?.workerStatus !== "VERIFIED") {
    return (
      <DashboardLayout>
        {/* Still show status if not verified, but maybe user wants dashboard immediately? 
             Keeping logic: if not verified -> show status page. 
             If user wants this dashboard regardless, we should remove this check.
             Assuming verified workers see the dashboard.
         */}
        <WorkerStatus />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-8">

        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">Tableau de bord</h1>
          <p className="text-slate-500">Bienvenue, {user.first_name || "Talent"} !</p>
        </div>

        {/* --- STATS CARDS --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Active Candidatures */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Candidatures actives</p>
              <p className="text-3xl font-bold text-slate-900">{activeApplicationsCount}</p>
            </div>
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
              <Briefcase size={24} />
            </div>
          </div>

          {/* Missions Accepted */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Missions acceptées</p>
              <p className="text-3xl font-bold text-slate-900">{acceptedMissionsCount}</p>
            </div>
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
              <CheckCircle size={24} />
            </div>
          </div>

          {/* Unread Messages */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Messages non lus</p>
              <p className="text-3xl font-bold text-slate-900">{unreadMessagesCount}</p>
            </div>
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600">
              <Bell size={24} />
            </div>
          </div>

        </div>

        {/* --- RECENT APPLICATIONS --- */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span className="text-blue-600"><Briefcase size={20} /></span>
              Candidatures Récentes
            </h2>
            <Link to="/dashboard/applications" className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline">
              Voir tout
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="px-6 py-4">Mission</th>
                  <th className="px-6 py-4">Établissement</th>
                  <th className="px-6 py-4 text-center">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentApplications.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="px-6 py-8 text-center text-slate-500">
                      Aucune candidature récente.
                    </td>
                  </tr>
                ) : (
                  recentApplications.map((app) => (
                    <tr key={app.application_id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-900 line-clamp-1">{app.mission.title}</p>
                        <p className="text-xs text-slate-500">
                          {format(new Date(app.applied_at), "dd/MM/yyyy", { locale: fr })}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-slate-700">{app.mission.establishment.name}</p>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide
                             ${app.status === 'PENDING' ? 'bg-blue-100 text-blue-700' :
                            app.status === 'ACCEPTED' ? 'bg-green-100 text-green-700' :
                              app.status === 'REJECTED' ? 'bg-red-100 text-red-700' :
                                'bg-gray-100 text-gray-700'
                          }
                           `}>
                          {app.status === 'PENDING' ? 'En Attente' :
                            app.status === 'ACCEPTED' ? 'Acceptée' :
                              app.status === 'REJECTED' ? 'Refusée' : app.status}
                        </span>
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
