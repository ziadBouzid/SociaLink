import { useQuery } from "@tanstack/react-query";
import { getAdminStats } from "../../../api/admin.api";
import { Users, ShieldCheck, ChevronRight, Clock, CheckCircle2, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const { data: statsRes, isLoading } = useQuery({
    queryKey: ["adminStats"],
    queryFn: getAdminStats,
  });

  const stats = statsRes?.data?.data || {
    pendingProfiles: 0,
    verifiedProfiles: 0,
    disputedMissions: 0,
    qualityScore: 0,
  };

  return (
    <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in duration-500">

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            Bon après-midi, Admin
          </h1>
          <p className="text-slate-500 font-medium">Voici un aperçu de l'activité de la plateforme</p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 bg-green-50 text-green-600 rounded-full border border-green-100 shadow-sm">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs font-black uppercase tracking-widest">Plateforme en ligne</span>
        </div>
      </div>

      {/* Stats Cards Grid - Focusing only on the cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">

        {/* Card 1: Profils à valider */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-500 p-8 rounded-[32px] shadow-xl shadow-blue-100 text-white flex flex-col justify-between min-h-[220px] transition-transform hover:scale-[1.02]">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
            <Users size={24} />
          </div>
          <div>
            <p className="text-blue-100 font-bold text-xs uppercase tracking-wider mb-1">Profils à valider</p>
            <p className="text-5xl font-black">{stats.pendingProfiles}</p>
          </div>
          <Link to="/dashboard/admin/workers" className="flex items-center gap-2 text-xs font-black text-white hover:underline">
            Voir les profils <ChevronRight size={14} />
          </Link>
        </div>

        {/* Card 2: Profils vérifiés */}
        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-lg shadow-slate-100 flex flex-col justify-between min-h-[220px] transition-transform hover:scale-[1.02]">
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center">
            <ShieldCheck size={24} />
          </div>
          <div>
            <p className="text-slate-400 font-bold text-xs uppercase tracking-wider mb-1">Profils vérifiés</p>
            <p className="text-5xl font-black text-slate-900">{stats.verifiedProfiles}</p>
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global</p>
        </div>

      </div>

      {/* Profils en attente Section */}
      <div className="bg-white border border-slate-100 rounded-[32px] shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
              <Clock size={16} />
            </div>
            <h2 className="font-black text-slate-800 tracking-tight">Profils en attente</h2>
          </div>
          <Link to="/dashboard/admin/workers" className="text-blue-600 text-sm font-bold flex items-center gap-1 hover:underline group">
            Voir tout <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        <div className="p-12 flex flex-col items-center justify-center text-center">
          {stats.pendingProfiles === 0 ? (
            <div className="space-y-4 animate-in zoom-in duration-500">
              <div className="w-20 h-20 bg-green-50 text-green-400 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 size={40} />
              </div>
              <div>
                <p className="text-xl font-black text-slate-800">Tous les profils sont validés !</p>
                <p className="text-slate-400 font-medium mt-1">Aucune action requise</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="w-20 h-20 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto">
                <Users size={40} />
              </div>
              <div>
                <p className="text-xl font-black text-slate-800">{stats.pendingProfiles} profil(s) en attente</p>
                <p className="text-slate-400 font-medium mt-1">Veuillez les vérifier dans l'espace de validation</p>
              </div>
              <Link to="/dashboard/admin/workers" className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 transition-colors mt-4">
                Accéder aux validations
              </Link>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
