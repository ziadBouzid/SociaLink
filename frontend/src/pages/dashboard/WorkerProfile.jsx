import { useState, useEffect, useContext, useRef } from "react";
import DashboardLayout from "./DashboardLayout";
import api from "../../api/axios";
import { addDiploma, deleteDiploma } from "../../api/diploma.api";
import { updateWorkerProfile } from "../../api/worker.api";
import { AuthContext } from "../../auth/AuthContext";
import { Plus, Trash2, Upload, Save, X, Camera, FileText, Download } from "lucide-react";

export default function WorkerProfile() {
  const { user } = useContext(AuthContext);
  const fileInputRef = useRef(null);

  // Data States
  const [profile, setProfile] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    bio: "",
    profile_pic_url: "",
    cv_url: "",
    experience_years: ""
  });
  const [photoFile, setPhotoFile] = useState(null);
  const [cvFile, setCvFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");

  const [mySpecialities, setMySpecialities] = useState([]);
  const [myDiplomas, setMyDiplomas] = useState([]);
  const [allSpecialities, setAllSpecialities] = useState([]);

  // UI States
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });

  // Forms States
  const [newSpecialityId, setNewSpecialityId] = useState("");
  const [diplomaForm, setDiplomaForm] = useState({
    name: "",
    institution: "",
    description: "",
    file: null
  });
  const [showDiplomaForm, setShowDiplomaForm] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [profileRes, specsRes] = await Promise.all([
        api.get("/worker/profile"),
        api.get("/specialities")
      ]);

      const pData = profileRes.data.data; // Wrapper is data: { profile, specialities, diplomas }

      setProfile(pData.profile);
      setMySpecialities(pData.specialities);
      setMyDiplomas(pData.diplomas);
      setAllSpecialities(specsRes.data.data);

    } catch (err) {
      console.error("Error loading profile", err);
      setMsg({ type: "error", text: "Impossible de charger le profil." });
    } finally {
      setLoading(false);
    }
  };

  // Helper to get CV download URL
  const getCvDownloadUrl = () => {
    if (!profile.cv_url) return null;
    // If it's already a full URL (old format), use it directly
    if (profile.cv_url.startsWith("http")) {
      return profile.cv_url;
    }
    // New format: encrypted file in diplomas bucket, use secure endpoint
    return `${import.meta.env.VITE_API_URL}/worker/cv/download`;
  };

  // --- HANDLERS : PROFILE INFO ---
  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 3 * 1024 * 1024) {
        return alert("L'image est trop lourde (max 3Mo)");
      }
      setPhotoFile(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleCvChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
        return alert("Veuillez sélectionner un fichier PDF uniquement");
      }
      if (file.size > 5 * 1024 * 1024) {
        return alert("Le fichier est trop lourd (max 5Mo)");
      }
      setCvFile(file);
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setMsg({ type: "", text: "" });
    setIsSaving(true);

    try {
      const formData = new FormData();
      formData.append("first_name", profile.first_name || "");
      formData.append("last_name", profile.last_name || "");
      formData.append("phone", profile.phone || "");
      formData.append("bio", profile.bio || "");
      formData.append("experience_years", profile.experience_years || "");

      if (photoFile) {
        formData.append("photo", photoFile);
      }
      if (cvFile) {
        formData.append("cv", cvFile);
      }

      const res = await api.put("/worker/profile/update", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      setProfile(res.data.data);
      setPhotoFile(null);
      setCvFile(null);
      setPhotoPreview("");
      setMsg({ type: "success", text: "Profil mis à jour avec succès !" });
    } catch (err) {
      console.error("Update error", err);
      setMsg({ type: "error", text: err.response?.data?.message || "Erreur lors de la mise à jour." });
    } finally {
      setIsSaving(false);
    }
  };

  // --- HANDLERS : SPECIALITIES ---
  const handleAddSpeciality = async () => {
    if (!newSpecialityId) return;
    try {
      await api.post("/worker/add/specialities", {
        speciality_ids: [Number(newSpecialityId)]
      });
      // Refresh local
      const addedSpec = allSpecialities.find(s => s.speciality_id === Number(newSpecialityId));
      if (addedSpec && !mySpecialities.find(s => s.speciality_id === addedSpec.speciality_id)) {
        setMySpecialities([...mySpecialities, addedSpec]);
      }
      setNewSpecialityId("");
    } catch (err) {
      console.error(err);
      setMsg({ type: "error", text: "Erreur ajout spécialité" });
    }
  };

  const handleRemoveSpeciality = async (id) => {
    try {
      await api.delete(`/worker/specialities/${id}`);
      setMySpecialities(mySpecialities.filter(s => s.speciality_id !== id));
    } catch (err) {
      console.error(err);
      setMsg({ type: "error", text: "Erreur suppression spécialité" });
    }
  };

  // --- HANDLERS : DIPLOMAS ---
  const handleDiplomaSubmit = async (e) => {
    e.preventDefault();
    if (!diplomaForm.file) return alert("Veuillez sélectionner un fichier PDF");

    const formData = new FormData();
    formData.append("name", diplomaForm.name);
    formData.append("institution", diplomaForm.institution);
    formData.append("description", diplomaForm.description);
    formData.append("file", diplomaForm.file);

    try {
      const res = await addDiploma(formData);
      setMyDiplomas([...myDiplomas, res.data.data]);
      setShowDiplomaForm(false);
      setDiplomaForm({ name: "", institution: "", description: "", file: null });
      setMsg({ type: "success", text: "Diplôme ajouté !" });
    } catch (err) {
      setMsg({ type: "error", text: err.response?.data?.message || "Erreur upload" });
    }
  };

  const handleDeleteDiploma = async (id) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce diplôme ?")) return;
    try {
      await deleteDiploma(id);
      setMyDiplomas(myDiplomas.filter(d => d.diploma_id !== id));
      setMsg({ type: "success", text: "Diplôme supprimé" });
    } catch (err) {
      setMsg({ type: "error", text: "Erreur suppression" });
    }
  };

  if (loading) return <DashboardLayout><div className="p-8 text-center text-slate-500 font-medium">Chargement de votre profil...</div></DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8 pb-10">

        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Mon Profil</h1>
            <p className="text-slate-500 mt-1 font-medium">Gérez vos informations, compétences et diplômes.</p>
          </div>
        </header>

        {msg.text && (
          <div className={`p-4 rounded-xl border flex items-center gap-3 animate-in slide-in-from-top duration-300 font-medium ${msg.type === 'error' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-green-50 text-green-600 border-green-100'
            }`}>
            {msg.type === 'error' ? <X size={20} /> : <Save size={20} />}
            {msg.text}
          </div>
        )}

        {/* 1. INFO GÉNÉRALES */}
        <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-8 pb-8 border-b border-slate-50">

            {/* AVATAR STYLE */}
            <div className="relative group">
              <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-blue-500 to-indigo-600 border-4 border-white shadow-xl overflow-hidden flex items-center justify-center text-4xl font-black text-white uppercase transition-all duration-500 group-hover:shadow-blue-100 transform -rotate-2 group-hover:rotate-0">
                {photoPreview ? (
                  <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                ) : profile.profile_pic_url ? (
                  <img src={`${profile.profile_pic_url}?t=${new Date().getTime()}`} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <>{profile.first_name?.charAt(0)}</>
                )}
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute -bottom-2 -right-2 p-3 bg-blue-600 text-white rounded-2xl shadow-lg hover:bg-blue-700 transition-all duration-300 hover:scale-110 active:scale-95 group-hover:rotate-12"
                title="Changer la photo"
              >
                <Camera size={20} />
              </button>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handlePhotoChange}
              />
            </div>

            <div className="flex-1 text-center md:text-left space-y-1">
              <h2 className="text-2xl font-bold text-slate-900">{profile.first_name} {profile.last_name}</h2>
              <p className="text-slate-400 font-medium">Worker Profile • {user?.email}</p>
              <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-2">
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${profile.verification_status === 'VERIFIED' ? 'bg-green-50 text-green-700 border-green-200' :
                  profile.verification_status === 'UNDER_REVIEW' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                    'bg-yellow-50 text-yellow-700 border-yellow-200'
                  }`}>
                  {profile.verification_status === 'VERIFIED' ? 'Profil Vérifié' :
                    profile.verification_status === 'UNDER_REVIEW' ? 'En cours de révision' : 'Profil Incomplet'}
                </span>
              </div>
            </div>
          </div>

          <form id="profile-form" onSubmit={handleProfileSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Prénom</label>
              <input name="first_name" value={profile.first_name || ""} onChange={handleProfileChange} className="input w-full bg-slate-50 border-none rounded-xl font-medium focus:ring-2 focus:ring-blue-100 transition-all h-12 px-4 shadow-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Nom</label>
              <input name="last_name" value={profile.last_name || ""} onChange={handleProfileChange} className="input w-full bg-slate-50 border-none rounded-xl font-medium focus:ring-2 focus:ring-blue-100 transition-all h-12 px-4 shadow-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Téléphone</label>
              <input name="phone" value={profile.phone || ""} onChange={handleProfileChange} className="input w-full bg-slate-50 border-none rounded-xl font-medium focus:ring-2 focus:ring-blue-100 transition-all h-12 px-4 shadow-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Années d'expérience</label>
              <input
                type="number"
                name="experience_years"
                value={profile.experience_years || ""}
                onChange={handleProfileChange}
                className="input w-full bg-slate-50 border-none rounded-xl font-medium focus:ring-2 focus:ring-blue-100 transition-all h-12 px-4 shadow-sm"
                placeholder="Ex: 5"
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Bio / Présentation</label>
              <textarea name="bio" rows="4" value={profile.bio || ""} onChange={handleProfileChange} className="input w-full bg-slate-50 border-none rounded-xl font-medium focus:ring-2 focus:ring-blue-100 transition-all p-4 shadow-sm resize-none" placeholder="Décrivez votre parcours et vos compétences..." />
            </div>

            {/* CV UPLOAD SECTION */}
            <div className="md:col-span-2 space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Mon CV (PDF)</label>
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 group-within:border-blue-200 transition-all">
                <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-50 text-blue-600">
                  <FileText size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  {cvFile ? (
                    <p className="text-sm font-bold text-blue-600 truncate">{cvFile.name}</p>
                  ) : profile.cv_url ? (
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-slate-700 truncate">CV actuel disponible</p>
                      <a
                        href={getCvDownloadUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1 text-slate-400 hover:text-blue-600 transition-colors"
                        title="Voir le CV"
                      >
                        <Download size={14} />
                      </a>
                    </div>
                  ) : (
                    <p className="text-sm font-medium text-slate-400 italic">Aucun CV sélectionné</p>
                  )}
                </div>
                <label className="cursor-pointer bg-white border border-slate-200 hover:border-blue-400 text-[10px] font-black text-slate-600 px-4 py-2 rounded-xl transition-all hover:shadow-lg hover:shadow-blue-50">
                  SELECT PDF
                  <input type="file" className="hidden" accept=".pdf" onChange={handleCvChange} />
                </label>
              </div>
            </div>

          </form>
        </section>

        {/* 2. SPÉCIALITÉS */}
        <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-xl font-semibold mb-4">Mes Spécialités</h2>

          <div className="flex flex-wrap gap-2 mb-6">
            {mySpecialities.length === 0 && <p className="text-gray-400 italic">Aucune spécialité ajoutée.</p>}
            {mySpecialities.map(spec => (
              <span key={spec.speciality_id} className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                {spec.name}
                <button onClick={() => handleRemoveSpeciality(spec.speciality_id)} className="text-blue-400 hover:text-red-500">
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>

          <div className="flex gap-2 max-w-sm">
            <select
              className="input flex-1"
              value={newSpecialityId}
              onChange={(e) => setNewSpecialityId(e.target.value)}
            >
              <option value="">Ajouter une compétence...</option>
              {allSpecialities
                .filter(s => !mySpecialities.find(ms => ms.speciality_id === s.speciality_id))
                .map(s => (
                  <option key={s.speciality_id} value={s.speciality_id}>{s.name}</option>
                ))}
            </select>
            <button
              onClick={handleAddSpeciality}
              disabled={!newSpecialityId}
              className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-200 disabled:opacity-50"
            >
              <Plus size={20} />
            </button>
          </div>
        </section>

        {/* 3. DIPLÔMES */}
        <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Mes Diplômes</h2>
            <button
              onClick={() => setShowDiplomaForm(!showDiplomaForm)}
              className="text-sm text-blue-600 hover:underline flex items-center gap-1"
            >
              <Plus size={16} /> Ajouter un diplôme
            </button>
          </div>

          <div className="space-y-4">
            {myDiplomas.length === 0 && !showDiplomaForm && (
              <p className="text-gray-400 italic">Aucun diplôme renseigné.</p>
            )}

            {myDiplomas.map(dip => (
              <div key={dip.diploma_id} className="flex justify-between items-center p-3 border rounded-lg bg-gray-50">
                <div>
                  <h4 className="font-semibold text-gray-800">{dip.name}</h4>
                  <p className="text-sm text-gray-600">{dip.institution}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-1 rounded ${dip.verification_status === 'VERIFIED' ? 'bg-green-100 text-green-700' :
                    dip.verification_status === 'REJECTED' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                    {dip.verification_status}
                  </span>
                  {dip.verification_status !== 'VERIFIED' && (
                    <button
                      onClick={() => handleDeleteDiploma(dip.diploma_id)}
                      className="text-gray-400 hover:text-red-600 transition-colors"
                      title="Supprimer"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {showDiplomaForm && (
            <div className="mt-6 p-4 border border-blue-100 bg-blue-50/50 rounded-lg">
              <h3 className="font-medium text-gray-800 mb-3">Nouveau Diplôme</h3>
              <form onSubmit={handleDiplomaSubmit} className="space-y-3">
                <input
                  placeholder="Intitulé (ex: Diplôme d'État d'Assistant de Service Social)"
                  className="input w-full bg-white"
                  value={diplomaForm.name}
                  onChange={e => setDiplomaForm({ ...diplomaForm, name: e.target.value })}
                  required
                />
                <input
                  placeholder="Institution / École"
                  className="input w-full bg-white"
                  value={diplomaForm.institution}
                  onChange={e => setDiplomaForm({ ...diplomaForm, institution: e.target.value })}
                  required
                />
                <textarea
                  placeholder="Description (optionnel)"
                  className="input w-full bg-white"
                  value={diplomaForm.description}
                  onChange={e => setDiplomaForm({ ...diplomaForm, description: e.target.value })}
                />
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Justificatif (PDF uniquement)</label>
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={e => setDiplomaForm({ ...diplomaForm, file: e.target.files[0] })}
                    className="block w-full text-sm text-gray-500
                      file:mr-4 file:py-2 file:px-4
                      file:rounded-full file:border-0
                      file:text-sm file:font-semibold
                      file:bg-blue-50 file:text-blue-700
                      hover:file:bg-blue-100"
                    required
                  />
                </div>
                <div className="flex gap-2 justify-end pt-2">
                  <button type="button" onClick={() => setShowDiplomaForm(false)} className="text-gray-500 px-3 py-2">Annuler</button>
                  <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Ajouter</button>
                </div>
              </form>
            </div>
          )}
        </section>

        {/* GLOBAL SAVE BUTTON */}
        <div className="sticky bottom-4 z-10 flex justify-end">
          <button
            type="submit"
            form="profile-form"
            disabled={isSaving}
            className="flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-blue-200 hover:bg-blue-700 hover:scale-[1.02] disabled:opacity-70 active:scale-95 border-2 border-white/20 backdrop-blur-sm"
          >
            {isSaving ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent animate-spin rounded-full"></div>
            ) : <Save size={20} />}
            Enregistrer les modifications
          </button>
        </div>

      </div>
    </DashboardLayout>
  );
}
