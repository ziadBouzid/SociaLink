import { Link } from "react-router-dom";
import { Menu, X, User, LogOut, LayoutDashboard, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import useAuth from "../../auth/useAuth";

export default function PublicNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    await logout();
    setDropdownOpen(false);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-white/20 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <img src="/logo.png" alt="SociaLink Logo" className="w-8 h-8 object-contain group-hover:scale-110 transition-transform" />
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">
              SociaLink
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
              Comment ça marche
            </a>
            <a href="#audience" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
              Pour qui ?
            </a>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-3 p-1 pr-3 rounded-full border border-slate-200 hover:shadow-md transition-all bg-white"
                >
                  <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold uppercase border border-blue-200">
                    {user.email[0]}
                  </div>
                  <div className="flex flex-col items-start mr-1">
                    <span className="text-sm font-bold text-slate-700 leading-tight max-w-[120px] truncate">
                      {user.email.split('@')[0]}
                    </span>
                    <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-1.5 rounded-full uppercase tracking-wider">
                      {user.role}
                    </span>
                  </div>
                  <ChevronDown size={16} className={`text-slate-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 transform origin-top-right transition-all animate-in fade-in slide-in-from-top-2">
                    <div className="p-3 bg-slate-50 rounded-xl mb-2 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                        {user.email[0].toUpperCase()}
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-sm font-bold text-slate-900 truncate">{user.email}</p>
                        <p className="text-xs text-slate-500 truncate capitalize">{user.role.toLowerCase()}</p>
                      </div>
                    </div>

                    <Link
                      to={`/dashboard/${user.role.toLowerCase()}`}
                      className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-700 rounded-xl hover:bg-slate-50 hover:text-blue-600 transition-colors"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <LayoutDashboard size={18} />
                      Tableau de bord
                    </Link>

                    <Link
                      to={user?.role === "ESTABLISHMENT" ? "/dashboard/establishment/profile" : (user?.role === "ADMIN" ? "/dashboard/admin/profile" : "/dashboard/profile")}
                      className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-700 rounded-xl hover:bg-slate-50 hover:text-blue-600 transition-colors"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <User size={18} />
                      Mon Profil
                    </Link>

                    <div className="h-px bg-slate-100 my-1"></div>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-bold text-red-600 rounded-xl hover:bg-red-50 transition-colors"
                    >
                      <LogOut size={18} />
                      Se déconnecter
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium text-slate-600 hover:text-blue-600 px-4 py-2 transition-colors"
                >
                  Connexion
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2.5 text-sm font-semibold bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-full shadow-lg shadow-blue-200 hover:shadow-blue-300 hover:-translate-y-0.5 transition-all duration-200"
                >
                  Demander l'accès
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            {user && (
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold uppercase border border-blue-200">
                {user.email[0]}
              </div>
            )}
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 p-4 space-y-4 shadow-xl">
          <a href="#how-it-works" className="block text-sm font-medium text-slate-600">Comment ça marche</a>
          <a href="#audience" className="block text-sm font-medium text-slate-600">Pour qui ?</a>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
            {user ? (
              <>
                <div className="bg-slate-50 p-3 rounded-lg flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
                    {user.email[0].toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{user.email}</p>
                    <p className="text-xs text-slate-500 uppercase">{user.role}</p>
                  </div>
                </div>
                <Link
                  to={`/dashboard/${user.role.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 w-full px-4 py-3 text-slate-700 font-medium border rounded-xl hover:bg-slate-50"
                >
                  <LayoutDashboard size={18} /> Tableau de bord
                </Link>
                <Link
                  to={user?.role === "ESTABLISHMENT" ? "/dashboard/establishment/profile" : (user?.role === "ADMIN" ? "/dashboard/admin/profile" : "/dashboard/profile")}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 w-full px-4 py-3 text-slate-700 font-medium border rounded-xl hover:bg-slate-50"
                >
                  <User size={18} /> Mon Profil
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full px-4 py-3 text-red-600 font-bold border border-red-100 bg-red-50 rounded-xl"
                >
                  <LogOut size={18} /> Se déconnecter
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block w-full text-center py-2 text-slate-600 font-medium border rounded-lg">
                  Connexion
                </Link>
                <Link to="/register" className="block w-full text-center py-2 bg-blue-600 text-white font-medium rounded-lg">
                  S'inscrire
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
