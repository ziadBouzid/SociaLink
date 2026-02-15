import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getWorkersPending, approveWorker, rejectWorker, getWorkerById } from "../../../api/admin.api";
import { Check, X, FileText, User, Phone, Mail, Loader2, AlertCircle, Eye, Download, GraduationCap, Briefcase } from "lucide-react";

export default function AdminWorkers() {
  const qc = useQueryClient();
  const [rejectingId, setRejectingId] = useState(null);
  const [viewingId, setViewingId] = useState(null); // ID for modal
  const [reason, setReason] = useState("");

  // List Query
  const { data, isLoading } = useQuery({
    queryKey: ["admin-workers-pending"],
    queryFn: getWorkersPending,
    staleTime: 30 * 1000,
  });

  const workers = data?.data?.data || [];

  // Details Query (enabled only when viewingId is set)
  const { data: detailsData, isLoading: isLoadingDetails } = useQuery({
    queryKey: ["admin-worker-details", viewingId],
    queryFn: () => getWorkerById(viewingId),
    enabled: !!viewingId,
  });

  const workerDetails = detailsData?.data?.data;

  const approveMut = useMutation({
    mutationFn: (id) => approveWorker(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-workers-pending"] });
      setViewingId(null); // Close modal
    },
  });

  const rejectMut = useMutation({
    mutationFn: ({ id, reason }) => rejectWorker(id, reason),
    onSuccess: () => {
      setRejectingId(null);
      setReason("");
      qc.invalidateQueries({ queryKey: ["admin-workers-pending"] });
      setViewingId(null); // Close modal
    },
  });

  const handleReject = (id) => {
    if (!reason.trim()) return;
    rejectMut.mutate({ id, reason });
  };

  const handleDownloadDiploma = (url) => {
    window.open(url, "_blank");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="animate-spin text-blue-600" size={32} />
      </div>
    );
  }

  return (
    <div className="p-6 relative">

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Validations en attente</h1>
          <p className="text-slate-500 mt-1">Gérez les demandes d'inscription des talents</p>
        </div>
        <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
          <AlertCircle size={16} />
          {workers.length} demande{workers.length !== 1 && "s"}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/50 text-slate-500 text-xs uppercase tracking-wider font-semibold border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">Candidat</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Statut</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {workers.length === 0 && (
                <tr>
                  <td className="px-6 py-12 text-center text-slate-500" colSpan={4}>
                    <div className="flex flex-col items-center justify-center gap-3">
                      <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center">
                        <Check size={24} className="text-slate-300" />
                      </div>
                      <p>Aucune demande en attente pour le moment.</p>
                    </div>
                  </td>
                </tr>
              )}

              {workers.map((w) => (
                <tr key={w.user_id} className="hover:bg-slate-50/50 transition-colors">

                  {/* Name & Role */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                        {w.first_name?.[0]}{w.last_name?.[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{w.first_name} {w.last_name}</p>
                        <p className="text-xs text-slate-500">Inscrit le {new Date().toLocaleDateString()}</p>
                      </div>
                    </div>
                  </td>

                  {/* Contact Info */}
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Mail size={14} className="text-slate-400" />
                        {w.user?.email || "-"}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Phone size={14} className="text-slate-400" />
                        {w.phone || "-"}
                      </div>
                    </div>
                  </td>

                  {/* Status Badge */}
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-100">
                      <Loader2 size={12} className="animate-spin" />
                      En attente
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setViewingId(w.user_id)}
                        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-blue-600 transition-colors"
                        title="Voir le profil"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        onClick={() => approveMut.mutate(w.user_id)}
                        disabled={approveMut.isPending}
                        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
                        title="Valider directement"
                      >
                        <Check size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL WORKER DETAILS */}
      {viewingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">

            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Détails du Candidat</h3>
                <p className="text-sm text-slate-500">Vérifiez les informations avant validation</p>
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
                    <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-2xl font-bold uppercase">
                      {workerDetails.profile.first_name?.[0]}{workerDetails.profile.last_name?.[0]}
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-2xl font-bold text-slate-900">{workerDetails.profile.first_name} {workerDetails.profile.last_name}</h2>
                      <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                        <span className="flex items-center gap-1.5"><Mail size={14} /> {workerDetails.user.email}</span>
                        <span className="flex items-center gap-1.5"><Phone size={14} /> {workerDetails.profile.phone}</span>
                      </div>
                      <p className="text-slate-600 italic">"{workerDetails.profile.bio || "Aucune bio renseignée"}"</p>
                    </div>
                  </div>

                  {/* Specialities */}
                  <div>
                    <h4 className="flex items-center gap-2 font-bold text-slate-900 mb-3">
                      <Briefcase size={18} className="text-blue-500" /> Spécialités
                    </h4>
                    <div className="flex gap-2 flex-wrap">
                      {workerDetails.specialities?.length > 0 ? workerDetails.specialities.map(s => (
                        <span key={s.speciality_id} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                          {s.name}
                        </span>
                      )) : (
                        <p className="text-slate-500 text-sm">Aucune spécialité.</p>
                      )}
                    </div>
                  </div>

                  {/* Diplomas */}
                  <div>
                    <h4 className="flex items-center gap-2 font-bold text-slate-900 mb-3">
                      <GraduationCap size={18} className="text-purple-500" /> Diplômes & Certifications
                    </h4>

                    <div className="grid gap-3">
                      {workerDetails.diplomas?.length > 0 ? workerDetails.diplomas.map(d => (
                        <div key={d.diploma_id} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl bg-slate-50 hover:border-blue-100 transition-colors">
                          <div>
                            <p className="font-bold text-slate-900">{d.name}</p>
                            <p className="text-sm text-slate-500">{d.institution}</p>
                          </div>
                          <button
                            onClick={() => handleDownloadDiploma(d.file_url)}
                            className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-blue-600 bg-blue-100 rounded-lg hover:bg-blue-200 transition-colors"
                          >
                            <Download size={14} /> Voir le document
                          </button>
                        </div>
                      )) : (
                        <div className="p-4 bg-yellow-50 text-yellow-700 rounded-xl text-sm border border-yellow-100 flex items-center gap-2">
                          <AlertCircle size={16} /> Ce candidat n'a pas encore ajouté de diplômes.
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              ) : (
                <p className="text-center text-red-500">Erreur de chargement du profil.</p>
              )}
            </div>

            {/* Modal Footer Actions */}
            <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3 rounded-b-2xl">
              {rejectingId ? (
                <div className="flex flex-1 items-center gap-2 animate-in slide-in-from-right">
                  <input
                    autoFocus
                    placeholder="Motif du refus..."
                    className="flex-1 input"
                    value={reason}
                    onChange={e => setReason(e.target.value)}
                  />
                  <button onClick={() => setRejectingId(null)} className="btn bg-white border">Annuler</button>
                  <button
                    onClick={() => rejectMut.mutate({ id: viewingId, reason })}
                    className="btn bg-red-600 text-white hover:bg-red-700"
                    disabled={rejectMut.isPending}
                  >
                    Confirmer Rejet
                  </button>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => setRejectingId(true)}
                    className="px-5 py-2.5 font-bold text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-colors"
                  >
                    Refuser le dossier
                  </button>
                  <button
                    onClick={() => approveMut.mutate(viewingId)}
                    disabled={approveMut.isPending}
                    className="px-5 py-2.5 font-bold text-white bg-green-600 hover:bg-green-700 rounded-xl shadow-lg shadow-green-200 transition-all flex items-center gap-2"
                  >
                    {approveMut.isPending ? <Loader2 className="animate-spin" /> : <Check size={18} />}
                    Valider le dossier
                  </button>
                </>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
