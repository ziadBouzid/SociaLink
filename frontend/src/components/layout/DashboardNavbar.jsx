import { Link, useLocation } from "react-router-dom";
import { useState, useRef, useEffect, useContext } from "react";
import { AuthContext } from "../../auth/AuthContext";
import {
  Bell,
  MessageSquare,
  Search,
  Menu,
  ChevronDown,
  Check,
  Clock,
  ExternalLink,
  User
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";

export default function DashboardNavbar({ onOpenNotifications }) {
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const queryClient = useQueryClient();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  // Close dropdowns on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) setUserMenuOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch Notifications for Badge Count only (Generic endpoint needed or switch)
  // For now, we will simplify: if worker, keep fetching to show badge. 
  // Ideally we should have a unified useNotifications hook. 
  // But strictly for sidebar, we just open it. 
  const { data: notificationsRes } = useQuery({
    queryKey: ["notifications", user?.role],
    queryFn: async () => {
      if (!user) return { data: [] };
      const endpoint = user.role === "ADMIN" ? "/api/admin/notifications"
        : user.role === "ESTABLISHMENT" ? "/api/establishment/notifications"
          : "/api/worker/notifications";
      const token = localStorage.getItem("token");
      try {
        const res = await fetch(`http://localhost:3000${endpoint}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        return await res.json();
      } catch (e) { return { data: [] }; }
    },
    enabled: !!user,
    refetchInterval: 1000 * 60,
  });

  const notifications = notificationsRes?.data || [];
  const unreadCount = notifications.filter(n => !n.is_read).length;

  // Dynamic Page Title
  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes("/missions")) return "Missions";
    if (path.includes("/applications")) return "Mes Candidatures";
    if (path.includes("/profile")) return "Mon Profil";
    if (path.includes("/worker")) return "Tableau de bord";
    if (path.includes("/establishment/missions")) return "Mes Missions";
    if (path.includes("/establishment/create-mission")) return "Poster une Mission";
    return "Tableau de bord";
  };

  return (
    <header className="sticky top-0 z-10 h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 shadow-sm transition-all duration-300">

      {/* Left Section: Menu Toggle & Title */}
      <div className="flex items-center gap-6">
        <button className="lg:hidden text-slate-500 hover:text-slate-900 transition-colors p-2 rounded-lg hover:bg-slate-50">
          <Menu size={24} />
        </button>
        <div className="flex flex-col">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest">{getPageTitle()}</h2>
        </div>
      </div>

      {/* Right Section: Actions */}
      <div className="flex items-center gap-2">

        {/* Messenger (Placeholder) */}
        <div className="relative group">
          <button className="p-2.5 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all duration-200">
            <MessageSquare size={22} />
          </button>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={onOpenNotifications}
            className="p-2.5 rounded-xl transition-all duration-200 relative text-slate-400 hover:text-slate-900 hover:bg-slate-50"
          >
            <Bell size={22} />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full border-2 border-white flex items-center justify-center animate-bounce-slow">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>
        </div>

        <div className="h-4 w-px bg-slate-200 mx-2"></div>

        {/* User Profile */}
        <div className="relative" ref={userMenuRef}>
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center gap-3 p-1.5 pr-3 rounded-xl hover:bg-slate-50 transition-all duration-200 group"
          >
            <div className="w-9 h-9 rounded-full bg-slate-100 overflow-hidden ring-2 ring-transparent group-hover:ring-blue-100 transition-all">
              {user?.profile_pic_url ? (
                <img src={user.profile_pic_url} alt="User" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-blue-600 font-bold bg-blue-50">
                  {user?.email?.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <div className="hidden lg:block text-left">
              <p className="text-sm font-bold text-slate-900 leading-tight">
                {user?.first_name ? `${user.first_name}` : user?.email?.split('@')[0]}
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-tighter">
                  {user?.role}
                </span>
                <ChevronDown size={14} className={`text-slate-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
              </div>
            </div>
          </button>

          {/* User Menu Dropdown (Quick Links) */}
          {userMenuOpen && (
            <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 transform origin-top-right animate-in fade-in slide-in-from-top-2">
              <Link
                to={user?.role === "ESTABLISHMENT" ? "/dashboard/establishment/profile" : (user?.role === "ADMIN" ? "/dashboard/admin/profile" : "/dashboard/profile")}
                onClick={() => setUserMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-700 rounded-xl hover:bg-slate-50 hover:text-blue-600 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center">
                  <User size={16} />
                </div>
                Mon Profil
              </Link>
              <Link
                to="/"
                className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-700 rounded-xl hover:bg-slate-50 hover:text-blue-600 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <ExternalLink size={16} />
                </div>
                Voir le site
              </Link>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
