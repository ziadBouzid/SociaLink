import { useState, useEffect, useContext, useRef } from "react";
import DashboardLayout from "../DashboardLayout";
import api from "../../../api/axios";
import { AuthContext } from "../../../auth/AuthContext";
import { updateEstablishmentProfile } from "../../../api/establishment.api";
import { Building2, Save, X, Camera, MapPin, User, Mail, Briefcase, FileText } from "lucide-react";

export default function EstablishmentProfile() {
    const { user } = useContext(AuthContext);
    const fileInputRef = useRef(null);

    // Data States
    const [profile, setProfile] = useState({
        name: "",
        contact_first_name: "",
        contact_last_name: "",
        contact_function: "",
        address: "",
        city_id: "",
        phone: "",
        service: "",
        ice_number: "",
        verification_status: "PENDING"
    });

    const [logoFile, setLogoFile] = useState(null);
    const [logoPreview, setLogoPreview] = useState("");
    const [loading, setLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [cities, setCities] = useState([]);
    const [msg, setMsg] = useState({ type: "", text: "" });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [profileRes, citiesRes] = await Promise.all([
                api.get("/establishment/profile"),
                api.get("/cities")
            ]);

            const pData = profileRes.data.data;
            setProfile({
                ...pData,
                city_id: pData.city_id || ""
            });
            setCities(citiesRes.data.data);

        } catch (err) {
            console.error("Error loading profile", err);
            setMsg({ type: "error", text: "Impossible de charger le profil." });
        } finally {
            setLoading(false);
        }
    };

    const handleProfileChange = (e) => {
        const value = e.target.name === "city_id" ? (e.target.value ? Number(e.target.value) : "") : e.target.value;
        setProfile({ ...profile, [e.target.name]: value });
    };

    const handleLogoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 3 * 1024 * 1024) {
                return alert("L'image est trop lourde (max 3Mo)");
            }
            setLogoFile(file);
            setLogoPreview(URL.createObjectURL(file));
        }
    };

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        setMsg({ type: "", text: "" });
        setIsSaving(true);

        try {
            const formData = new FormData();

            // On ajoute tous les champs du profile
            Object.keys(profile).forEach(key => {
                if (profile[key] !== null && profile[key] !== undefined) {
                    formData.append(key, profile[key]);
                }
            });

            if (logoFile) {
                formData.append("logo", logoFile);
            }

            const res = await api.put("/establishment/profile", formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            setProfile(res.data.data);
            setLogoFile(null);
            setLogoPreview("");
            setMsg({ type: "success", text: "Informations mises à jour !" });

        } catch (err) {
            setMsg({ type: "error", text: err.response?.data?.message || "Erreur lors de la mise à jour." });
        } finally {
            setIsSaving(false);
        }
    };

    if (loading) return <DashboardLayout><div className="p-8 text-center text-slate-500 font-medium">Chargement de votre profil...</div></DashboardLayout>;

    return (
        <DashboardLayout>
            <div className="max-w-4xl mx-auto space-y-8 pb-10">

                <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Profil Établissement</h1>
                        <p className="text-slate-500 mt-1 font-medium">Gérez votre identité, vos contacts et votre localisation.</p>
                    </div>
                </header>

                {msg.text && (
                    <div className={`p-4 rounded-xl border flex items-center gap-3 animate-in slide-in-from-top duration-300 font-medium ${msg.type === 'error' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-green-50 text-green-600 border-green-100'
                        }`}>
                        {msg.type === 'error' ? <X size={20} /> : <Save size={20} />}
                        {msg.text}
                    </div>
                )}

                {/* 1. INFO GÉNÉRALES & ÉTABLISSEMENT */}
                <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex flex-col md:flex-row items-center gap-8 mb-8 pb-8 border-b border-slate-50">

                        {/* LOGO PLACEHOLDER (matching worker avatar style) */}
                        <div className="relative group">
                            <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-blue-500 to-indigo-600 border-4 border-white shadow-xl overflow-hidden flex items-center justify-center text-4xl font-black text-white uppercase transition-all duration-500 group-hover:shadow-blue-100 transform -rotate-2 group-hover:rotate-0">
                                {logoPreview ? (
                                    <img src={logoPreview} alt="Preview" className="w-full h-full object-cover" />
                                ) : profile.logo_url ? (
                                    <img src={`${profile.logo_url}?t=${new Date().getTime()}`} alt="Logo" className="w-full h-full object-cover" />
                                ) : (
                                    <>{profile.name?.[0]}</>
                                )}
                            </div>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleLogoChange}
                                className="hidden"
                                accept="image/*"
                            />
                            <button
                                className="absolute -bottom-2 -right-2 p-3 bg-slate-900 text-white rounded-2xl shadow-lg hover:bg-black transition-all duration-300 hover:scale-110 active:scale-95 group-hover:rotate-12"
                                title="Changer le logo"
                                type="button"
                                onClick={() => fileInputRef.current.click()}
                            >
                                <Camera size={20} />
                            </button>
                        </div>

                        <div className="flex-1 text-center md:text-left space-y-1">
                            <h2 className="text-2xl font-black text-slate-900">{profile.name}</h2>
                            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Établissement • {user?.email}</p>
                            <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-2">
                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${profile.verification_status === 'VERIFIED' ? 'bg-green-50 text-green-700 border-green-200' :
                                    'bg-yellow-50 text-yellow-700 border-yellow-200'
                                    }`}>
                                    {profile.verification_status === 'VERIFIED' ? 'Établissement Vérifié' : 'Compte en attente'}
                                </span>
                                <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border bg-slate-50 text-slate-600 border-slate-200 flex items-center gap-1">
                                    <FileText size={10} /> ICE: {profile.ice_number}
                                </span>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleProfileSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Nom de l'établissement</label>
                            <input name="name" value={profile.name || ""} onChange={handleProfileChange} className="input w-full bg-slate-50 border-none rounded-xl font-bold focus:ring-2 focus:ring-blue-100 transition-all h-12 px-4 shadow-sm" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Service / Rayon</label>
                            <input name="service" value={profile.service || ""} onChange={handleProfileChange} className="input w-full bg-slate-50 border-none rounded-xl font-bold focus:ring-2 focus:ring-blue-100 transition-all h-12 px-4 shadow-sm" placeholder="ex: Restauration" />
                        </div>

                        {/* 2. CONTACT RESPONSABLE */}
                        <div className="md:col-span-2 pt-4">
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                                <User size={16} className="text-blue-600" /> Contact Responsable
                            </h3>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Prénom du contact</label>
                            <input name="contact_first_name" value={profile.contact_first_name || ""} onChange={handleProfileChange} className="input w-full bg-slate-50 border-none rounded-xl font-bold focus:ring-2 focus:ring-blue-100 transition-all h-12 px-4 shadow-sm" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Nom du contact</label>
                            <input name="contact_last_name" value={profile.contact_last_name || ""} onChange={handleProfileChange} className="input w-full bg-slate-50 border-none rounded-xl font-bold focus:ring-2 focus:ring-blue-100 transition-all h-12 px-4 shadow-sm" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Fonction</label>
                            <input name="contact_function" value={profile.contact_function || ""} onChange={handleProfileChange} className="input w-full bg-slate-50 border-none rounded-xl font-bold focus:ring-2 focus:ring-blue-100 transition-all h-12 px-4 shadow-sm" placeholder="ex: Gérant" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Téléphone</label>
                            <input name="phone" value={profile.phone || ""} onChange={handleProfileChange} className="input w-full bg-slate-50 border-none rounded-xl font-bold focus:ring-2 focus:ring-blue-100 transition-all h-12 px-4 shadow-sm" />
                        </div>

                        {/* 3. LOCALISATION */}
                        <div className="md:col-span-2 pt-4">
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                                <MapPin size={16} className="text-blue-600" /> Adresse & Localisation
                            </h3>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Ville</label>
                            <select
                                name="city_id"
                                value={profile.city_id || ""}
                                onChange={handleProfileChange}
                                className="input w-full bg-slate-50 border-none rounded-xl font-bold focus:ring-2 focus:ring-blue-100 transition-all h-12 px-4 shadow-sm appearance-none"
                            >
                                <option value="">Sélectionner une ville</option>
                                {cities.map(city => (
                                    <option key={city.city_id} value={city.city_id}>{city.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Adresse complète</label>
                            <input name="address" value={profile.address || ""} onChange={handleProfileChange} className="input w-full bg-slate-50 border-none rounded-xl font-bold focus:ring-2 focus:ring-blue-100 transition-all h-12 px-4 shadow-sm" />
                        </div>

                        <div className="md:col-span-2 flex justify-end pt-8">
                            <button
                                type="submit"
                                disabled={isSaving}
                                className="flex items-center gap-3 bg-blue-600 text-white px-10 py-4 rounded-2xl font-black transition-all shadow-xl shadow-blue-200 hover:bg-blue-700 hover:translate-y-[-2px] disabled:opacity-70 active:translate-y-0"
                            >
                                {isSaving ? (
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent animate-spin rounded-full"></div>
                                ) : <Save size={20} />}
                                Enregistrer le profil
                            </button>
                        </div>
                    </form>
                </section>

            </div>
        </DashboardLayout>
    );
}
