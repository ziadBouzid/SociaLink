import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../auth/AuthContext";
import {
  Home,
  User,
  Briefcase,
  PlusCircle,
  LogOut,
  Shield,
  CheckCircle,
  LayoutDashboard,
  Search,
  Calendar,
  MessageSquare
} from "lucide-react";

export default function DashboardSidebar() {

  const { logout, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const NavItem = ({ to, icon: Icon, label, end }) => (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
          ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md shadow-blue-200"
          : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
        }`
      }
    >
      {({ isActive }) => (
        <>
          <Icon size={20} className={`transition-colors ${isActive ? "text-white" : "text-slate-400 group-hover:text-blue-600"}`} />
          <span className="font-medium">{label}</span>
        </>
      )}
    </NavLink>
  );

  return (
    <aside className="w-72 min-h-screen bg-white border-r border-slate-100 flex flex-col fixed left-0 top-0 z-20 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">

      {/* Header */}
      <div className="p-8 pb-6">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="SociaLink Logo" className="w-10 h-10 object-contain" />
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">SociaLink</h1>
            <p className="text-xs text-slate-400 font-medium">Réseau Social Pro</p>
          </div>
        </div>
      </div>

      <div className="flex-1 px-4 py-4 space-y-8 overflow-y-auto custom-scrollbar">

        {/* ================= WORKER MENU ================= */}
        {user?.role === "WORKER" && (
          <div className="space-y-2">
            <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Espace Travailleur</p>
            <NavItem to="/dashboard/worker" icon={Home} label="Tableau de bord" end />
            <NavItem to="/dashboard/worker/calendar" icon={Calendar} label="Mon Calendrier" />
            <NavItem to="/dashboard/profile" icon={User} label="Mon Profil" />
            <NavItem to="/dashboard/missions" icon={Briefcase} label="Missions" />
            <NavItem to="/dashboard/applications" icon={CheckCircle} label="Mes Candidatures" />
            <NavItem to="/dashboard/chat" icon={MessageSquare} label="Messages" />
          </div>
        )}

        {/* ================= ESTABLISHMENT MENU ================= */}
        {user?.role === "ESTABLISHMENT" && (
          <div className="space-y-2">
            <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Espace Établissement</p>
            <NavItem to="/dashboard/establishment" icon={LayoutDashboard} label="Tableau de bord" end />
            <NavItem to="/dashboard/establishment/missions" icon={Briefcase} label="Mes missions" />
            <NavItem to="/dashboard/establishment/search-workers" icon={Search} label="Rechercher des Talents" />
            <NavItem to="/dashboard/establishment/create-mission" icon={PlusCircle} label="Créer une mission" />
            <NavItem to="/dashboard/establishment/profile" icon={User} label="Mon Profil" />
            <NavItem to="/dashboard/chat" icon={MessageSquare} label="Messages" />
          </div>
        )}

        {/* ================= ADMIN MENU ================= */}
        {user?.role === "ADMIN" && (
          <div className="space-y-2">
            <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Administration</p>
            <NavItem to="/dashboard/admin" icon={Shield} label="Vue d'ensemble" end />
            <NavItem to="/dashboard/admin/workers" icon={CheckCircle} label="Validation" />
            <NavItem to="/dashboard/admin/profile" icon={User} label="Mon Profil" />
          </div>
        )}

      </div>

      {/* Footer / Logout */}
      <div className="p-4 border-t border-slate-100">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200 group"
        >
          <LogOut size={20} className="text-slate-400 group-hover:text-red-600 transition-colors" />
          <span className="font-medium">Déconnexion</span>
        </button>

        <div className="mt-4 px-2 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
            {user?.email?.charAt(0).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium text-slate-800 truncate">{user?.email}</p>
            <p className="text-xs text-slate-400 truncate capitalize">{user?.role?.toLowerCase()}</p>
          </div>
        </div>
      </div>

    </aside>
  );
}
