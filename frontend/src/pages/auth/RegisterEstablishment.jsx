import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { Building2, User, Phone, Mail, Lock, FileText, MapPin, CheckCircle, Briefcase } from "lucide-react";
import { fetchRegions } from "../../api/region.api";
import { fetchCitiesByRegion } from "../../api/city.api";

const InputField = ({ label, name, type = "text", placeholder, value, onChange, icon: Icon }) => (
  <div>
    <label className="block text-sm font-semibold text-slate-700 mb-1.5 ml-1">
      {label} <span className="text-red-500">*</span>
    </label>
    <div className="relative group">
      {Icon && (
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
          <Icon size={18} />
        </div>
      )}
      <input
        type={type}
        name={name}
        required
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`block w-full ${Icon ? "pl-12" : "pl-4"} pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-100 focus:border-blue-500 focus:bg-white transition-all outline-none font-medium text-slate-700 placeholder:text-slate-400`}
      />
    </div>
  </div>
);

const SelectField = ({ label, name, value, onChange, options, icon: Icon, disabled = false, placeholder = "Sélectionner" }) => (
  <div>
    <label className="block text-sm font-semibold text-slate-700 mb-1.5 ml-1">
      {label} <span className="text-red-500">*</span>
    </label>
    <div className="relative group">
      {Icon && (
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
          <Icon size={18} />
        </div>
      )}
      <select
        name={name}
        value={value}
        onChange={onChange}
        required
        disabled={disabled}
        className={`block w-full ${Icon ? "pl-12" : "pl-4"} pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-100 focus:border-blue-500 focus:bg-white transition-all outline-none appearance-none cursor-pointer font-medium text-slate-700 disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  </div>
);

export default function RegisterEstablishment() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    ice_number: "",
    region_id: "",
    city_id: "",
    contact_first_name: "",
    contact_last_name: "",
    contact_function: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [regions, setRegions] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const functions = [
    { value: "PDG", label: "PDG / Directeur Général" },
    { value: "RH", label: "Responsable RH" },
    { value: "Manager", label: "Manager" },
    { value: "Commercial", label: "Commercial" },
    { value: "Autre", label: "Autre" },
  ];

  useEffect(() => {
    const loadRegions = async () => {
      try {
        const res = await fetchRegions();
        setRegions(res.data.map(r => ({ value: r.region_id, label: r.name })));
      } catch (err) {
        console.error("Error loading regions", err);
      }
    };
    loadRegions();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));

    if (name === "region_id") {
      setForm(prev => ({ ...prev, region_id: value, city_id: "" }));
      if (value) {
        const loadCities = async (regionId) => {
          try {
            const res = await fetchCitiesByRegion(regionId);
            setCities(res.data.map(c => ({ value: c.city_id, label: c.name })));
          } catch (err) {
            console.error("Error loading cities", err);
          }
        };
        loadCities(value);
      } else {
        setCities([]);
      }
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

      await api.post("/auth/register/establishment", {
        name: form.name,
        contact_first_name: form.contact_first_name,
        contact_last_name: form.contact_last_name,
        contact_function: form.contact_function,
        phone: form.phone,
        ice_number: form.ice_number,
        email: form.email,
        password: form.password,
        city_id: Number(form.city_id),
      });

      navigate("/verify-email", { state: { email: form.email } });
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'inscription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4 font-sans relative">

      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-100/50 to-slate-100"></div>
        <div className="absolute -top-[10%] -right-[5%] w-[600px] h-[600px] bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[10%] -left-[5%] w-[600px] h-[600px] bg-purple-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-[1100px] bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row relative z-10 min-h-[700px]">

        {/* Sidebar Left - Blue Gradient */}
        <div className="hidden lg:flex w-[35%] bg-gradient-to-br from-blue-700 to-blue-900 text-white p-10 flex-col justify-between relative overflow-hidden">
          {/* Background Patterns */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
            <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white opacity-20 blur-3xl"></div>
            <div className="absolute top-1/2 -right-24 w-64 h-64 rounded-full bg-blue-400 opacity-20 blur-3xl"></div>
            <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-white opacity-10 blur-3xl"></div>
          </div>

          <div className="relative z-10">
            <Link to="/" className="flex items-center gap-2 mb-10">
              <div className="bg-white/10 p-2 rounded-xl backdrop-blur-sm">
                <Building2 className="text-white" size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight">SociaLink</span>
            </Link>

            <h1 className="text-3xl font-extrabold mb-4 leading-tight">
              Inscription Établissement
            </h1>
            <p className="text-blue-100 text-base mb-10 leading-relaxed opacity-90">
              Recrutez les meilleurs professionnels du social.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-3 group">
                <div className="p-2.5 bg-white/10 rounded-xl group-hover:bg-white/20 transition-colors backdrop-blur-sm mt-0.5">
                  <FileText size={20} className="text-blue-200" />
                </div>
                <div>
                  <h3 className="font-bold text-base mb-0.5">Gestion Simplifiée</h3>
                  <p className="text-blue-200 text-xs leading-relaxed">Publiez et gérez vos missions facilement.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 group">
                <div className="p-2.5 bg-white/10 rounded-xl group-hover:bg-white/20 transition-colors backdrop-blur-sm mt-0.5">
                  <CheckCircle size={20} className="text-blue-200" />
                </div>
                <div>
                  <h3 className="font-bold text-base mb-0.5">Profils Vérifiés</h3>
                  <p className="text-blue-200 text-xs leading-relaxed">Accédez à des travailleurs qualifiés.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 group">
                <div className="p-2.5 bg-white/10 rounded-xl group-hover:bg-white/20 transition-colors backdrop-blur-sm mt-0.5">
                  <User size={20} className="text-blue-200" />
                </div>
                <div>
                  <h3 className="font-bold text-base mb-0.5">Recrutement Rapide</h3>
                  <p className="text-blue-200 text-xs leading-relaxed">Trouvez le candidat idéal rapidement.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-10">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-5 border border-white/10">
              <div className="flex items-center gap-2 text-orange-300 font-bold text-[10px] uppercase tracking-wider mb-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse"></span>
                Vérification 24-48h
              </div>
              <p className="text-blue-100 text-xs leading-relaxed">
                Vos documents seront validés par notre équipe avant activation.
              </p>
            </div>

            <div className="mt-6 text-center text-xs text-blue-200">
              Déjà inscrit ? <Link to="/login" className="text-white font-bold hover:underline underline-offset-4 decoration-2 decoration-blue-400">Connexion</Link>
            </div>
          </div>
        </div>

        {/* Main Content - White Form */}
        <div className="w-full lg:w-[65%] p-8 lg:p-12 overflow-y-auto max-h-[90vh]">
          <div className="max-w-2xl w-full mx-auto">

            <div className="lg:hidden mb-8 text-center">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
                  <Building2 size={24} />
                </div>
              </div>
              <h2 className="text-2xl font-black text-slate-900">Inscription Établissement</h2>
              <p className="text-slate-500 mt-2 text-sm">Créez votre compte pour commencer.</p>
            </div>

            <div className="hidden lg:block mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-1">Créer un compte Établissement</h2>
              <p className="text-slate-500 text-sm">Remplissez le formulaire ci-dessous pour commencer à recruter.</p>
            </div>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-r-lg mb-8 text-sm flex items-center justify-between animate-shake">
                <span className="flex items-center gap-2 font-medium">
                  <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  {error}
                </span>
                <button onClick={() => setError("")} className="text-red-400 hover:text-red-600">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">

              {/* Structure Info Section */}
              <div className="space-y-5">
                <div className="flex items-center gap-2 text-blue-600 font-bold border-b border-blue-100 pb-2 mb-4">
                  <Building2 size={18} />
                  <h3 className="uppercase tracking-wider text-xs">Informations de la structure</h3>
                </div>

                <div className="space-y-4">
                  <InputField
                    label="Nom de la structure"
                    name="name"
                    placeholder="Ex: Association Al Amal"
                    value={form.name}
                    onChange={handleChange}
                  />

                  <div className="grid md:grid-cols-2 gap-4">
                    <InputField
                      label="Numéro ICE"
                      name="ice_number"
                      placeholder="001234567890000"
                      value={form.ice_number}
                      onChange={handleChange}
                    />
                    <SelectField
                      label="Ville"
                      name="city_id"
                      value={form.city_id}
                      onChange={handleChange}
                      options={cities}
                      disabled={!form.region_id}
                      placeholder={form.region_id ? "Choisir une ville" : "Choisir d'abord une région"}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <SelectField
                      label="Région"
                      name="region_id"
                      value={form.region_id}
                      onChange={handleChange}
                      options={regions}
                      placeholder="Sélectionner une région"
                    />
                    <InputField
                      label="Email Professionnel"
                      name="email"
                      type="email"
                      placeholder="contact@etablissement.ma"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              {/* Representative Info Section */}
              <div className="space-y-5">
                <div className="flex items-center gap-2 text-blue-600 font-bold border-b border-blue-100 pb-2 mb-4">
                  <User size={18} />
                  <h3 className="uppercase tracking-wider text-xs">Représentant & Connexion</h3>
                </div>

                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <InputField
                      label="Prénom"
                      name="contact_first_name"
                      placeholder="Karim"
                      value={form.contact_first_name}
                      onChange={handleChange}
                    />
                    <InputField
                      label="Nom"
                      name="contact_last_name"
                      placeholder="Bennani"
                      value={form.contact_last_name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <SelectField
                      label="Fonction"
                      name="contact_function"
                      value={form.contact_function}
                      onChange={handleChange}
                      options={functions}
                      placeholder="Sélectionner"
                    />
                    <InputField
                      label="Téléphone"
                      name="phone"
                      type="tel"
                      placeholder="+212 6 XX..."
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <InputField
                      label="Mot de passe"
                      name="password"
                      type="password"
                      placeholder="Min. 8 caractères"
                      value={form.password}
                      onChange={handleChange}
                      icon={Lock}
                    />
                    <InputField
                      label="Confirmer"
                      name="confirmPassword"
                      type="password"
                      placeholder="Retapez le mot de passe"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      icon={Lock}
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300 transition-all duration-300 transform active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed mt-4 text-sm uppercase tracking-wide"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Création en cours...</span>
                  </>
                ) : (
                  <>
                    <span>Créer mon compte</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                  </>
                )}
              </button>

              <p className="text-center text-xs text-slate-400 mt-4">
                En vous inscrivant, vous acceptez nos <Link to="/terms" className="text-blue-600 hover:underline">Conditions d'utilisation</Link> et notre <Link to="/privacy" className="text-blue-600 hover:underline">Politique de confidentialité</Link>
              </p>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
