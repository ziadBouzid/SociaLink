import { useState, useContext } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import DashboardLayout from "../DashboardLayout";
import { fetchMissions } from "../../../api/mission.api";
import { applyMission } from "../../../api/application.api";
import { AuthContext } from "../../../auth/AuthContext";
import { fetchSpecialities } from "../../../api/speciality.api";
import {
  Search,
  MapPin,
  Briefcase,
  Calendar,
  Filter,
  AlertCircle
} from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import toast from "react-hot-toast";
import ConfirmationModal from "../../../components/common/ConfirmationModal";

export default function Missions() {
  const { user } = useContext(AuthContext);
  const queryClient = useQueryClient();

  const [filters, setFilters] = useState({
    search: "",
    speciality_id: ""
  });

  const [applyingMission, setApplyingMission] = useState(null);

  // Fetch Specialities
  const { data: specialitiesData } = useQuery({
    queryKey: ["specialities"],
    queryFn: fetchSpecialities,
    staleTime: 1000 * 60 * 60,
  });

  const specialities = specialitiesData?.data?.data || [];

  // Fetch Missions
  const {
    data: missions,
    isLoading,
    error
  } = useQuery({
    queryKey: ["missions", filters],
    queryFn: () => fetchMissions(filters),
    staleTime: 1000 * 60 * 5
  });

  // Apply Mutation
  const applyMutation = useMutation({
    mutationFn: applyMission,
    onSuccess: () => {
      toast.success("Candidature envoyée avec succès !");
      setApplyingMission(null);
      queryClient.invalidateQueries(["missions"]);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Erreur lors de la candidature.");
      setApplyingMission(null);
    }
  });

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleApplyClick = (mission) => {
    setApplyingMission(mission);
  };

  const confirmApply = () => {
    if (applyingMission) {
      applyMutation.mutate(applyingMission.mission_id);
    }
  };

  const canApply = user?.workerStatus === "VERIFIED";

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-8 pb-10 tracking-tight">

        {/* HEADER */}
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Missions Disponibles</h1>
          <p className="text-slate-500 mt-1 font-medium">Trouvez des opportunités correspondant à votre expertise.</p>
        </div>

        {/* SEARCH & FILTER BAR */}
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4 items-center transition-all hover:shadow-md">

          {/* Search Input */}
          <div className="relative flex-1 w-full group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
              <Search size={20} />
            </div>
            <input
              name="search"
              placeholder="Rechercher une mission, une ville..."
              value={filters.search}
              onChange={handleChange}
              className="block w-full pl-12 pr-4 py-3.5 bg-slate-50/50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-50 focus:border-blue-200 focus:bg-white transition-all outline-none font-medium placeholder:text-slate-300"
            />
          </div>

          {/* Speciality Select */}
          <div className="relative w-full md:w-72">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
              <Filter size={18} />
            </div>
            <select
              name="speciality_id"
              value={filters.speciality_id || ""}
              onChange={handleChange}
              className="block w-full pl-12 pr-10 py-3.5 bg-slate-50/50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-50 focus:border-blue-200 focus:bg-white transition-all outline-none appearance-none cursor-pointer font-bold text-slate-600"
            >
              <option value="">Toutes spécialités</option>
              {specialities.map((s) => (
                <option key={s.speciality_id} value={s.speciality_id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* CONTENT */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white rounded-3xl h-80 animate-pulse border border-slate-100"></div>
            ))}
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-600 p-8 rounded-3xl border border-red-100 text-center font-bold">
            <AlertCircle className="mx-auto mb-2" size={32} />
            Une erreur est survenue lors du chargement des missions.
          </div>
        ) : missions?.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200 shadow-inner">
            <div className="w-20 h-20 bg-slate-50 text-slate-300 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <Briefcase size={40} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Aucune mission trouvée</h3>
            <p className="text-slate-400 font-medium mt-1">Essayez de modifier vos filtres de recherche.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {missions?.map((mission) => (
              <div
                key={mission.mission_id}
                className="group bg-white rounded-[2rem] border border-slate-100 p-2 hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-500 flex flex-col h-full"
              >
                <div className="bg-slate-50/50 rounded-[1.5rem] p-6 h-full flex flex-col hover:bg-white transition-colors duration-500">

                  {/* CARD header */}
                  <div className="flex justify-between items-start mb-6">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-100">
                      <Briefcase size={12} />
                      Mission
                    </span>
                    <span className="text-xl font-black text-slate-900 bg-white px-4 py-1.5 rounded-xl shadow-sm border border-slate-50">
                      {mission.budget} <span className="text-xs text-slate-400">DH</span>
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
                    {mission.title}
                  </h3>

                  <div className="space-y-3 text-xs font-bold text-slate-400 uppercase tracking-wider mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm border border-slate-50">
                        <MapPin size={16} className="text-blue-500" />
                      </div>
                      {mission.city?.name || "Ville non spécifiée"}
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm border border-slate-50">
                        <Calendar size={16} className="text-blue-500" />
                      </div>
                      {mission.start_date ? format(new Date(mission.start_date), "d MMMM yyyy", { locale: fr }) : "Date à définir"}
                    </div>
                  </div>

                  <p className="text-sm text-slate-500 line-clamp-3 leading-relaxed font-medium mb-8 flex-1 italic">
                    "{mission.description}"
                  </p>

                  {/* ACTION */}
                  <button
                    onClick={() => handleApplyClick(mission)}
                    disabled={applyMutation.isPending || !canApply}
                    className={`
                      w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl font-black uppercase text-xs tracking-widest transition-all duration-300
                      ${canApply
                        ? "bg-slate-900 text-white hover:bg-blue-600 hover:shadow-2xl hover:shadow-blue-200 active:scale-95"
                        : "bg-slate-100 text-slate-400 cursor-not-allowed"}
                    `}
                  >
                    {applyMutation.isPending ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : !canApply ? (
                      <>
                        <AlertCircle size={18} /> Profil non validé
                      </>
                    ) : (
                      <>
                        Postuler maintenant
                      </>
                    )}
                  </button>
                  {!canApply && (
                    <p className="text-center text-[10px] text-red-500 mt-3 font-black uppercase tracking-tighter">
                      Validation requise pour postuler
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Modern Confirmation Modal */}
      <ConfirmationModal
        isOpen={!!applyingMission}
        onClose={() => setApplyingMission(null)}
        onConfirm={confirmApply}
        isLoading={applyMutation.isPending}
        title="Confirmer la candidature"
        message={`Souhaitez-vous vraiment postuler à la mission "${applyingMission?.title}" ? L'établissement en sera immédiatement notifié.`}
        confirmText="Confirmer ma candidature"
        cancelText="Plus tard"
      />
    </DashboardLayout>
  );
}
