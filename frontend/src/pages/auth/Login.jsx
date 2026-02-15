import { useState, useContext } from "react";
import { AuthContext } from "../../auth/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Loader2, CheckCircle2, ShieldCheck, Headphones, Star, User, Building2 } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const user = await login({ email, password });
      if (user.role === "WORKER") navigate("/dashboard/worker");
      else if (user.role === "ESTABLISHMENT") navigate("/dashboard/establishment");
      else if (user.role === "ADMIN") navigate("/dashboard/admin/workers");
      else navigate("/");
    } catch (err) {
      const message = err.response?.data?.message || "Erreur lors de la connexion";
      setError(message);
      if (err.response?.status === 403 && message.includes("vérifier")) {
        navigate("/verify-email", { state: { email } });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white font-sans">

      {/* Left Section - Form */}
      <div className="w-full lg:w-[45%] flex flex-col justify-between p-8 lg:p-12 xl:p-16 relative">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 mb-10 lg:mb-0">
          <img src="/logo.png" alt="SociaLink" className="h-8 w-auto" />
          <span className="text-xl font-bold text-slate-900">SociaLink</span>
        </Link>

        <div className="w-full max-w-md mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Connexion</h1>
            <p className="text-slate-500">Accédez à votre espace professionnel.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm rounded shadow-sm flex items-start gap-2">
              <ShieldCheck size={18} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-slate-50 focus:bg-white"
                  placeholder="vous@exemple.com"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-sm font-medium text-slate-700">Mot de passe</label>
                <Link to="/forgot-password" className="text-xs font-semibold text-blue-600 hover:text-blue-700">
                  Oubli ?
                </Link>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock size={18} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-10 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-slate-50 focus:bg-white"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? <Loader2 className="animate-spin" /> : "Se connecter"}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-100">
            <p className="text-center text-xs text-slate-400 uppercase tracking-wider font-semibold mb-4">
              Nouveau sur SociaLink ?
            </p>
            <div className="flex gap-3">
              <Link
                to="/register/worker"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all"
              >
                <User size={16} />
                Travailleur
              </Link>
              <Link
                to="/register/establishment"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all"
              >
                <Building2 size={16} />
                Établissement
              </Link>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 mt-8 lg:mt-0">
          © 2025 SociaLink. Tous droits réservés.
        </p>
      </div>

      {/* Right Section - Visual */}
      <div className="hidden lg:block w-[55%] relative bg-blue-600 overflow-hidden">

        {/* Background Image & Overlay */}
        <div className="absolute inset-0">
          <img
            src="/login_visual.png"
            alt="Background"
            className="w-full h-full object-cover opacity-20 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 via-blue-700/90 to-indigo-900/90 mix-blend-multiply"></div>
        </div>

        {/* Content */}
        <div className="relative h-full flex flex-col justify-center items-center text-center p-12 text-white z-10">

          {/* Top Badge */}
          <div className="absolute top-12 right-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex items-center gap-3 animate-fade-in-down">
            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/30">
              <CheckCircle2 size={20} className="text-white" />
            </div>
            <div className="text-left">
              <p className="text-xs text-blue-100 font-medium tracking-wide uppercase">Compte</p>
              <p className="text-sm font-bold">Profil vérifié</p>
            </div>
          </div>

          <div className="max-w-xl mx-auto space-y-8">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight">
                Sécurisé & Conforme <br />
                <span className="text-blue-200">Loi 45-18</span>
              </h2>
              <p className="text-lg text-blue-100 opacity-90">
                Plateforme 100% conforme à la réglementation marocaine avec vérification complète des diplômes.
              </p>
            </div>

            {/* Central Badge */}
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-1 pr-6 shadow-2xl">
              <div className="bg-blue-600 rounded-xl px-4 py-3 text-2xl font-bold shadow-inner">
                100%
              </div>
              <div className="ml-4 text-left">
                <p className="text-sm font-semibold text-white">Profils vérifiés</p>
                <p className="text-xs text-blue-200">Documents validés</p>
              </div>
            </div>
          </div>

          {/* Bottom Features */}
          <div className="absolute bottom-12 left-0 right-0 px-12">
            <div className="flex justify-between items-end border-t border-white/10 pt-8">
              <div className="flex gap-8">
                <div className="flex items-center gap-2 text-sm font-medium text-blue-100">
                  <Lock size={16} /> Sécurisé
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-blue-100">
                  <CheckCircle2 size={16} /> Certifié
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-blue-100">
                  <Headphones size={16} /> Support 24/7
                </div>
              </div>

              {/* Rating Badge */}
              <div className="bg-blue-800/50 backdrop-blur-md rounded-xl p-3 border border-white/10">
                <div className="flex gap-1 text-yellow-400 mb-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-xs text-blue-200 text-center font-medium">+2,500 avis positifs</p>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
