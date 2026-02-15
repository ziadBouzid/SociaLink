import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { User, Phone, Mail, Lock, ArrowLeft, Loader2, MapPin, Briefcase, ShieldCheck, Star, Clock, Info, CheckCircle2 } from "lucide-react";
import { fetchRegions } from "../../api/region.api";
import { fetchCitiesByRegion } from "../../api/city.api";

const InputField = ({ label, name, type = "text", icon: Icon, placeholder, value, onChange }) => (
  <div className="w-full">
    <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center">
      {label} <span className="text-red-500 ml-1">*</span>
    </label>
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
        <Icon size={18} />
      </div>
      <input
        type={type}
        name={name}
        required
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow bg-slate-50 focus:bg-white placeholder:text-slate-400"
      />
    </div>
  </div>
);

export default function RegisterWorker() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    region_id: "",
    city_id: "",
  });

  const [regions, setRegions] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "region_id") {
      setForm(prev => ({ ...prev, region_id: value, city_id: "" }));
      if (value) loadCities(value);
      else setCities([]);
    }
  };

  useEffect(() => {
    loadRegions();
  }, []);

  const loadRegions = async () => {
    try {
      const res = await fetchRegions();
      setRegions(res.data);
    } catch (err) {
      console.error("Error loading regions", err);
    }
  };

  const loadCities = async (regionId) => {
    try {
      const res = await fetchCitiesByRegion(regionId);
      setCities(res.data);
    } catch (err) {
      console.error("Error loading cities", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      return setError("Les mots de passe ne correspondent pas");
    }

    try {
      setLoading(true);
      await api.post("/auth/register/worker", {
        first_name: form.first_name,
        last_name: form.last_name,
        phone: form.phone,
        email: form.email,
        password: form.password,
        city_id: Number(form.city_id),
      });

      navigate("/verify-email", { state: { email: form.email } });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Erreur lors de la création du compte");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 font-sans relative overflow-hidden selection:bg-blue-100 selection:text-blue-900">

      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.4]"
        style={{
          backgroundImage: 'url("/arabesqueBlanc.png")',
          backgroundRepeat: 'repeat',
          backgroundSize: '600px',
        }}
      ></div>

      <div className="bg-white w-full max-w-6xl rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row relative z-10 border border-slate-100">

        {/* Left Sidebar (Blue) */}
        <div className="w-full lg:w-5/12 bg-blue-600 p-8 lg:p-12 text-white flex flex-col justify-between relative overflow-hidden">

          <div className="relative z-10">
            <Link to="/register" className="inline-flex items-center text-blue-100 hover:text-white mb-8 transition-colors text-sm font-medium">
              <ArrowLeft size={18} className="mr-2" /> Retour au choix
            </Link>

            <h2 className="text-3xl font-bold mb-2">Inscription Travailleur</h2>
            <p className="text-blue-100 mb-10 text-lg">Rejoignez le réseau n°1 des travailleurs sociaux au Maroc.</p>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0 backdrop-blur-sm border border-white/20">
                  <Briefcase className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Missions Vérifiées</h3>
                  <p className="text-blue-100 text-sm leading-relaxed opacity-90">Accédez à des offres exclusives publiées par des établissements certifiés.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0 backdrop-blur-sm border border-white/20">
                  <ShieldCheck className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Profil Certifié</h3>
                  <p className="text-blue-100 text-sm leading-relaxed opacity-90">Obtenez un badge de confiance après validation pour rassurer les recruteurs.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0 backdrop-blur-sm border border-white/20">
                  <Star className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Visibilité Premium</h3>
                  <p className="text-blue-100 text-sm leading-relaxed opacity-90">Mettez en avant votre expertise auprès de centaines d'établissements.</p>
                </div>
              </div>
            </div>

            <div className="mt-10 bg-yellow-500/20 border border-yellow-400/30 rounded-xl p-4 backdrop-blur-sm flex gap-3 text-yellow-100">
              <Clock className="shrink-0 text-yellow-300" size={20} />
              <div>
                <h4 className="font-bold text-yellow-300 text-sm uppercase tracking-wider mb-1">Vérification 24-48H</h4>
                <p className="text-xs">Votre profil sera validé par notre équipe avant activation complète.</p>
              </div>
            </div>

          </div>

          <div className="relative z-10 mt-12 pt-6 border-t border-white/10 text-center text-sm text-blue-100">
            Déjà inscrit ? <Link to="/login" className="text-white font-bold hover:underline">Connexion</Link>
          </div>

          {/* Decorative Circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
        </div>

        {/* Right Content (Form) */}
        <div className="w-full lg:w-7/12 p-8 lg:p-12 flex flex-col justify-center bg-white relative">
          {/* Background Subtle Gradient */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-blue-50/50 to-transparent pointer-events-none rounded-bl-full opacity-60"></div>

          <div className="relative z-10 w-full max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-900 mb-2">Créer votre compte</h1>
            <p className="text-slate-500 mb-8">Remplissez le formulaire ci-dessous pour créer votre profil talent.</p>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-lg mb-6 text-sm flex items-start gap-2 shadow-sm">
                <Info size={18} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid md:grid-cols-2 gap-5">
                <InputField label="Prénom" name="first_name" icon={User} placeholder="Prénom" value={form.first_name} onChange={handleChange} />
                <InputField label="Nom" name="last_name" icon={User} placeholder="Nom" value={form.last_name} onChange={handleChange} />
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <InputField label="Téléphone" name="phone" icon={Phone} type="tel" placeholder="+212 6..." value={form.phone} onChange={handleChange} />

                <div className="w-full">
                  <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center">
                    Région <span className="text-red-500 ml-1">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <MapPin size={18} />
                    </div>
                    <select
                      name="region_id"
                      value={form.region_id}
                      onChange={handleChange}
                      required
                      className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow bg-slate-50 focus:bg-white outline-none appearance-none"
                    >
                      <option value="">Sélectionner une région</option>
                      {regions.map(r => (
                        <option key={r.region_id} value={r.region_id}>{r.name}</option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                      <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="w-full">
                  <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center">
                    Ville <span className="text-red-500 ml-1">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <MapPin size={18} />
                    </div>
                    <select
                      name="city_id"
                      value={form.city_id}
                      onChange={handleChange}
                      required
                      disabled={!form.region_id}
                      className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow bg-slate-50 focus:bg-white outline-none disabled:bg-slate-100 disabled:text-slate-400 appearance-none"
                    >
                      <option value="">Choisir d'abord une région</option>
                      {cities.map(c => (
                        <option key={c.city_id} value={c.city_id}>{c.name}</option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                      <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <InputField label="Email" name="email" type="email" icon={Mail} placeholder="vous@exemple.com" value={form.email} onChange={handleChange} />
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <InputField label="Mot de passe" name="password" type="password" icon={Lock} placeholder="Min. 8 caractères" value={form.password} onChange={handleChange} />
                <InputField label="Confirmer" name="confirmPassword" type="password" icon={Lock} placeholder="Retapez le mot de passe" value={form.confirmPassword} onChange={handleChange} />
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3 shadow-sm">
                <div className="bg-blue-100 p-2 rounded-lg h-fit shrink-0">
                  <CheckCircle2 size={20} className="text-blue-600" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-blue-900 mb-1">Prochaine étape</h4>
                  <p className="text-xs text-blue-700 leading-relaxed">
                    Après inscription, vous pourrez compléter votre profil avec vos compétences, diplômes et expériences depuis votre tableau de bord.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
              >
                {loading ? <Loader2 className="animate-spin" /> : "Créer mon compte"} {!loading && <ArrowLeft size={18} className="rotate-180" />}
              </button>

              <p className="text-center text-xs text-slate-400 mt-4">
                En vous inscrivant, vous acceptez nos <Link to="/terms" className="underline hover:text-slate-600">Conditions d'utilisation</Link> et notre <Link to="/privacy" className="underline hover:text-slate-600">Politique de confidentialité</Link>.
              </p>

            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
