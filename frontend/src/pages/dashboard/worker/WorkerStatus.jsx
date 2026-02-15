import { useContext } from "react";
import { AuthContext } from "../../../auth/AuthContext";

export default function WorkerStatus() {

  const { user } = useContext(AuthContext);

  if (!user) return null;

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow">

      {user.workerStatus === "PENDING" && (
        <>
          <h2 className="text-2xl font-bold text-yellow-600 mb-4">
            ⏳ Profil en cours de validation
          </h2>

          <p className="text-slate-600">
            Votre profil est actuellement en cours de vérification par
            l’administrateur.
          </p>

          <p className="mt-3 text-sm text-slate-500">
            Vous serez notifié dès que votre compte sera validé.
          </p>
        </>
      )}

      {user.workerStatus === "REJECTED" && (
        <>
          <h2 className="text-2xl font-bold text-red-600 mb-4">
            ❌ Profil refusé
          </h2>

          <p className="text-slate-600">
            Votre profil a été refusé par l’administrateur.
          </p>

          <p className="mt-3 text-sm text-slate-500">
            Veuillez consulter vos notifications pour plus de détails.
          </p>
        </>
      )}

    </div>
  );
}
