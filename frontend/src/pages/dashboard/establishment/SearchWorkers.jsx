import { useState, useEffect, useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useSearchParams } from "react-router-dom";
import WorkerMiniCalendar from "./WorkerMiniCalendar";
import DashboardLayout from "../DashboardLayout";
import { searchWorkers, getWorkerById } from "../../../api/establishment.api";
import { fetchSpecialities } from "../../../api/speciality.api";
import { AuthContext } from "../../../auth/AuthContext";
import api from "../../../api/axios";
import {
    Search,
    MapPin,
    User,
    Star,
    Clock,
    CheckCircle2,
    ChevronRight,
    Filter,
    RotateCcw,
    X,
    Briefcase,
    GraduationCap,
    Download,
    Mail,
    Phone,
    Loader2,
    Calendar,
    FileText
} from "lucide-react";

export default function SearchWorkers() {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [tempSearch, setTempSearch] = useState(searchParams.get("search") || "");
    const [viewingId, setViewingId] = useState(null);

    // Fetch specialities for the filter
    const { data: specialitiesData } = useQuery({
        queryKey: ["specialities"],
        queryFn: fetchSpecialities,
    });
    const specialities = specialitiesData?.data?.data || [];

    // Current filters derived from URL
    const filters = {
        search: searchParams.get("search") || "",
        speciality_id: searchParams.get("speciality_id") || "",
        min_experience: searchParams.get("min_experience") || "",
        verified_only: searchParams.get("verified_only") === "true"
    };

    // Handler to update URL params
    const updateFilter = (key, value) => {
        const newParams = new URLSearchParams(searchParams);
        if (value) {
            newParams.set(key, value);
        } else {
            newParams.delete(key);
        }
        setSearchParams(newParams);
    };

    // Debounce search input to URL
    useEffect(() => {
        const timer = setTimeout(() => {
            if (tempSearch !== (searchParams.get("search") || "")) {
                updateFilter("search", tempSearch);
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [tempSearch]);

    const { data: workersData, isLoading } = useQuery({
        queryKey: ["search-workers", filters],
        queryFn: () => searchWorkers(filters),
    });

    // Details Query (enabled only when viewingId is set)
    const { data: detailsData, isLoading: isLoadingDetails } = useQuery({
        queryKey: ["worker-details", viewingId],
        queryFn: () => getWorkerById(viewingId),
        enabled: !!viewingId,
    });

    const workerDetails = detailsData?.data?.data;
    const workers = workersData?.data?.data || [];

    const resetFilters = () => {
        setSearchParams({});
        setTempSearch("");
    };

    return (
        <DashboardLayout>
            <div className="max-w-[1400px] mx-auto space-y-8">

                {/* Header Section */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Rechercher des Talents</h1>
                        <p className="text-slate-500 mt-1 font-medium italic">Trouvez les meilleurs profils pour vos missions sociales.</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-bold bg-blue-50 text-blue-600 px-4 py-2 rounded-xl border border-blue-100/50 shadow-sm">
                        <User size={18} />
                        {workers.length} {workers.length > 1 ? "Profils disponibles" : "Profil disponible"}
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* INTERNAL FILTERS SIDEBAR */}
                    <aside className="lg:col-span-3 space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden sticky top-24">
                            <div className="p-5 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                                <h3 className="font-bold text-slate-900 flex items-center gap-2 text-sm uppercase tracking-wider">
                                    <Filter size={16} className="text-blue-600" />
                                    Filtres
                                </h3>
                                <button
                                    onClick={resetFilters}
                                    className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                                    title="Réinitialiser"
                                >
                                    <RotateCcw size={16} />
                                </button>
                            </div>

                            <div className="p-6 space-y-8">
                                {/* Speciality */}
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Spécialité</label>
                                    <select
                                        className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-xs font-bold text-slate-700 focus:ring-2 focus:ring-blue-100 transition-all outline-none cursor-pointer"
                                        value={filters.speciality_id}
                                        onChange={e => updateFilter("speciality_id", e.target.value)}
                                    >
                                        <option value="">Toutes spécialités</option>
                                        {specialities.map(s => (
                                            <option key={s.speciality_id} value={s.speciality_id}>{s.name}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Experience */}
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Expérience Min.</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {[2, 5, 10].map((exp) => (
                                            <button
                                                key={exp}
                                                onClick={() => updateFilter("min_experience", filters.min_experience == exp.toString() ? "" : exp.toString())}
                                                className={`py-2 rounded-xl text-[10px] font-bold transition-all border
                                                    ${filters.min_experience === exp.toString()
                                                        ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100 scale-[1.02]'
                                                        : 'bg-white text-slate-600 border-slate-100 hover:border-blue-200 hover:bg-slate-50'}
                                                `}
                                            >
                                                {exp}+ ans
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Label Reseau */}
                                <div className="pt-2">
                                    <button
                                        onClick={() => updateFilter("verified_only", filters.verified_only ? "" : "true")}
                                        className={`w-full flex items-center justify-between p-3 rounded-xl text-[10px] font-bold transition-all border
                                            ${filters.verified_only
                                                ? 'bg-green-600 text-white border-green-600 shadow-lg shadow-green-100'
                                                : 'bg-white text-slate-600 border-slate-100 hover:bg-slate-50'}
                                        `}
                                    >
                                        <span className="flex items-center gap-2">
                                            <CheckCircle2 size={16} className={filters.verified_only ? "text-green-100" : "text-green-600"} />
                                            LABEL RÉSEAU
                                        </span>
                                        {filters.verified_only && <Star size={12} fill="currentColor" />}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Helper Card */}
                        <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl text-white shadow-xl">
                            <Star className="text-amber-400 mb-2" size={20} fill="currentColor" />
                            <h4 className="font-bold text-sm mb-1">Qualité Garantie</h4>
                            <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
                                Le label réseau indique que le profil a été validé par nos experts modérateurs.
                            </p>
                        </div>
                    </aside>

                    {/* RESULTS AREA */}
                    <div className="lg:col-span-9 space-y-6">

                        {/* Internal Search Bar */}
                        <div className="relative group shadow-sm rounded-2xl">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={22} />
                            <input
                                placeholder="Rechercher un nom, une bio, une ville ou des compétences..."
                                className="w-full pl-14 pr-6 py-5 bg-white border border-slate-100 rounded-2xl text-lg font-medium focus:ring-4 focus:ring-blue-50 focus:border-blue-200 outline-none transition-all placeholder:text-slate-300"
                                value={tempSearch}
                                onChange={e => setTempSearch(e.target.value)}
                            />
                        </div>

                        {/* Loader / Results */}
                        {isLoading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="bg-white rounded-3xl h-64 animate-pulse border border-slate-100"></div>
                                ))}
                            </div>
                        ) : workers.length === 0 ? (
                            <div className="bg-white rounded-3xl p-16 text-center border border-dashed border-slate-200 shadow-sm">
                                <Search className="mx-auto text-slate-200 mb-4" size={48} />
                                <h3 className="text-xl font-bold text-slate-900">Aucun talent correspondant</h3>
                                <p className="text-slate-400 text-sm mt-1 max-w-xs mx-auto">
                                    Ajustez vos critères de recherche ou réinitialisez les filtres pour voir plus de profils.
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {workers.map(worker => (
                                    <div key={worker.user_id} className="group bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-2xl hover:border-blue-200 transition-all duration-500 overflow-hidden flex flex-col">
                                        <div className="p-7 flex flex-col items-center text-center">
                                            <div className="relative mb-5">
                                                <div className="w-24 h-24 bg-gradient-to-tr from-blue-50 to-blue-100 text-blue-600 rounded-[2rem] flex items-center justify-center text-3xl font-bold uppercase ring-8 ring-white shadow-xl overflow-hidden transition-all duration-500 group-hover:rotate-3 group-hover:scale-110">
                                                    {worker.profile_pic_url ? (
                                                        <img src={worker.profile_pic_url} alt="" className="w-full h-full object-cover" />
                                                    ) : (
                                                        <>{worker.first_name?.[0]}{worker.last_name?.[0]}</>
                                                    )}
                                                </div>
                                                {worker.experience_years >= 5 && (
                                                    <div className="absolute -top-1 -right-1 bg-amber-400 text-white p-1.5 rounded-xl border-4 border-white shadow-lg animate-bounce-slow" title="Expert">
                                                        <Star size={14} fill="currentColor" />
                                                    </div>
                                                )}
                                            </div>

                                            <h3 className="font-bold text-xl text-slate-900 group-hover:text-blue-600 transition-colors">
                                                {worker.first_name} {worker.last_name}
                                            </h3>
                                            <div className="flex items-center gap-2 mt-1 mb-4">
                                                <span className="text-xs font-black text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100/50">
                                                    {worker.title || "Travailleur Social"}
                                                </span>
                                            </div>

                                            <div className="flex items-center gap-4 text-[10px] font-black text-slate-400 uppercase tracking-tighter mb-6">
                                                <span className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-lg">
                                                    <MapPin size={12} className="text-blue-500" /> {worker.city || "Maroc"}
                                                </span>
                                                {worker.experience_years !== null && (
                                                    <span className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-lg">
                                                        <Clock size={12} className="text-blue-500" /> {worker.experience_years} ANS
                                                    </span>
                                                )}
                                                <div className="flex items-center gap-1.5 bg-green-50 text-green-700 px-2 py-1 rounded-lg border border-green-100 uppercase">
                                                    <CheckCircle2 size={12} /> LABEL
                                                </div>
                                            </div>

                                            <div className="w-full space-y-4">
                                                <div className="flex flex-wrap gap-2 justify-center">
                                                    {worker.specialities?.slice(0, 3).map(s => (
                                                        <span key={s} className="px-3 py-1 bg-slate-50 text-slate-600 rounded-xl text-[10px] font-bold uppercase tracking-wider border border-transparent hover:border-blue-100 hover:bg-white transition-all cursor-default">
                                                            {s}
                                                        </span>
                                                    ))}
                                                </div>
                                                <p className="text-sm text-slate-500 line-clamp-2 italic font-medium opacity-70 group-hover:opacity-100 transition-all duration-500 leading-relaxed px-4">
                                                    "{worker.bio || "Professionnel qualifié prêt à intervenir pour vos missions d'urgence ou régulières."}"
                                                </p>
                                            </div>
                                        </div>

                                        <div className="p-5 bg-slate-50/50 border-t border-slate-50 mt-auto flex items-center justify-between">
                                            <button
                                                onClick={() => setViewingId(worker.user_id)}
                                                className="text-[11px] font-bold text-slate-400 hover:text-blue-600 flex items-center gap-1 transition-all group/btn"
                                            >
                                                Profil complet <ChevronRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
                                            </button>
                                            <button
                                                onClick={() => setViewingId(worker.user_id)}
                                                className="bg-white border border-slate-200 text-[11px] font-black text-slate-700 px-5 py-2.5 rounded-[1rem] hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-sm hover:shadow-blue-200"
                                            >
                                                VOIR PROFIL
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </div>

            {/* MODAL WORKER DETAILS */}
            {viewingId && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">

                        {/* Modal Header */}
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900">Profil du Talent</h3>
                                <p className="text-sm text-slate-500">Consultez les compétences et diplômes</p>
                            </div>
                            <button onClick={() => setViewingId(null)} className="text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-100">
                                <X size={24} />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
                            {isLoadingDetails ? (
                                <div className="flex items-center justify-center py-12">
                                    <Loader2 className="animate-spin text-blue-600" size={32} />
                                </div>
                            ) : workerDetails ? (
                                <div className="space-y-8">

                                    {/* Identity */}
                                    <div className="flex items-start gap-6">
                                        <div className="w-24 h-24 bg-gradient-to-tr from-blue-50 to-blue-100 text-blue-600 rounded-3xl flex items-center justify-center text-3xl font-bold uppercase shadow-inner overflow-hidden">
                                            {workerDetails.profile.profile_pic_url ? (
                                                <img src={workerDetails.profile.profile_pic_url} alt="" className="w-full h-full object-cover" />
                                            ) : (
                                                <>{workerDetails.profile.first_name?.[0]}{workerDetails.profile.last_name?.[0]}</>
                                            )}
                                        </div>
                                        <div className="space-y-2 flex-1">
                                            <div className="flex items-center justify-between">
                                                <h2 className="text-2xl font-bold text-slate-900">{workerDetails.profile.first_name} {workerDetails.profile.last_name}</h2>
                                                {workerDetails.profile.verification_status === "VERIFIED" && (
                                                    <span className="bg-green-100 text-green-700 text-[10px] font-black px-2 py-1 rounded-lg flex items-center gap-1">
                                                        <CheckCircle2 size={12} /> VERIFIÉ
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-blue-600 text-sm font-bold uppercase tracking-wider">{workerDetails.profile.title || "Travailleur Social"}</p>
                                            <div className="flex flex-wrap gap-4 text-xs text-slate-500 font-medium">
                                                <span className="flex items-center gap-1.5"><MapPin size={14} className="text-blue-400" /> {workerDetails.profile.city || "Maroc"}</span>
                                                <span className="flex items-center gap-1.5"><Star size={14} className="text-amber-400" /> {workerDetails.profile.experience_years || 0} ans d'expérience</span>
                                            </div>
                                            <div className="pt-2">
                                                <p className="text-slate-600 text-sm leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 italic">
                                                    "{workerDetails.profile.bio || "Professionnel dévoué prêt à accompagner vos projets sociaux."}"
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Specialities */}
                                    {/* Specialities */}
                                    <div>
                                        <h4 className="flex items-center gap-2 font-bold text-slate-900 mb-4 text-sm uppercase tracking-wider">
                                            <Briefcase size={18} className="text-blue-500" /> Domaines d'expertise
                                        </h4>
                                        <div className="flex gap-2 flex-wrap">
                                            {workerDetails.specialities?.length > 0 ? workerDetails.specialities.map(s => (
                                                <span key={s.speciality_id} className="px-4 py-2 bg-white border border-slate-100 text-slate-700 rounded-xl text-xs font-bold shadow-sm hover:border-blue-200 transition-colors">
                                                    {s.name}
                                                </span>
                                            )) : (
                                                <p className="text-slate-500 text-sm italic">Aucune spécialité renseignée.</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* CV Download */}
                                    {workerDetails.profile.cv_download_url && (
                                        <div>
                                            <h4 className="flex items-center gap-2 font-bold text-slate-900 mb-4 text-sm uppercase tracking-wider">
                                                <FileText size={18} className="text-red-500" /> Curriculum Vitae
                                            </h4>
                                            <a
                                                href={workerDetails.profile.cv_download_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between p-4 border border-red-100 rounded-2xl bg-red-50/50 hover:bg-red-50 hover:shadow-md transition-all group"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 bg-red-100 text-red-600 rounded-xl flex items-center justify-center">
                                                        <FileText size={20} />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-slate-900">{workerDetails.profile.cv_filename || "CV.pdf"}</p>
                                                        <p className="text-xs text-slate-500">Document PDF vérifié</p>
                                                    </div>
                                                </div>
                                                <Download size={20} className="text-red-400 group-hover:text-red-600" />
                                            </a>
                                        </div>
                                    )}

                                    {/* Diplomas */}
                                    <div>
                                        <h4 className="flex items-center gap-2 font-bold text-slate-900 mb-4 text-sm uppercase tracking-wider">
                                            <GraduationCap size={18} className="text-purple-500" /> Diplômes & Certifications
                                        </h4>

                                        <div className="grid gap-3">
                                            {workerDetails.diplomas?.length > 0 ? workerDetails.diplomas.map(d => (
                                                <div key={d.diploma_id} className="flex items-center justify-between p-4 border border-slate-100 rounded-2xl bg-slate-50/50 hover:bg-white hover:shadow-md transition-all group">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                                                            <GraduationCap size={20} />
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-slate-900">{d.name}</p>
                                                            <p className="text-xs text-slate-500">{d.institution}</p>
                                                        </div>
                                                    </div>
                                                    {d.file_url && (
                                                        <a href={d.file_url} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-400 hover:text-purple-600 bg-white rounded-lg shadow-sm border border-slate-100">
                                                            <Download size={18} />
                                                        </a>
                                                    )}
                                                </div>
                                            )) : (
                                                <p className="text-slate-500 text-sm italic p-4 bg-slate-50 rounded-xl border border-dashed border-slate-200 text-center">
                                                    Ce profil n'a pas encore ajouté de diplômes vérifiables.
                                                </p>
                                            )}
                                        </div>
                                    </div>


                                    {/* Contact Section */}
                                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                                        <div className="flex gap-3">
                                            <div className="flex flex-col">
                                                <span className="text-[10px] text-slate-400 font-bold uppercase">Email</span>
                                                <span className="text-sm font-bold text-slate-700">{workerDetails.user.email}</span>
                                            </div>
                                            <div className="w-px h-8 bg-slate-100 mx-2"></div>
                                            <div className="flex flex-col">
                                                <span className="text-[10px] text-slate-400 font-bold uppercase">Téléphone</span>
                                                <span className="text-sm font-bold text-slate-700">{workerDetails.profile.phone || "N/A"}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Availability Calendar */}
                                    <div className="pt-6 border-t border-slate-100">
                                        <h4 className="flex items-center gap-2 font-bold text-slate-900 mb-4 text-sm uppercase tracking-wider">
                                            <Calendar size={18} className="text-green-500" /> Disponibilités & Calendrier
                                        </h4>
                                        <WorkerMiniCalendar workerId={workerDetails.user.user_id} />
                                    </div>

                                </div>
                            ) : (
                                <p className="text-center text-red-500">Erreur lors de la récupération du profil.</p>
                            )}
                        </div>

                        {/* Modal Footer Actions */}
                        <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
                            <button
                                onClick={() => setViewingId(null)}
                                className="px-6 py-2.5 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-100 transition-all"
                            >
                                Fermer
                            </button>
                            <button
                                onClick={async () => {
                                    try {
                                        const res = await api.post("/chat/conversations", {
                                            worker_id: workerDetails.user.user_id,
                                            establishment_id: Number(user.user_id)
                                        });
                                        const convId = res.data.data.conversation_id;
                                        navigate(`/dashboard/chat?conv=${convId}`);
                                    } catch (err) {
                                        console.error("Chat error", err);
                                        alert("Impossible d'ouvrir la conversation");
                                    }
                                }}
                                className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all flex items-center gap-2"
                            >
                                <Mail size={18} />
                                Contacter le talent
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </DashboardLayout>
    );
}
