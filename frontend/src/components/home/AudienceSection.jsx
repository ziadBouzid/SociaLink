import { ArrowRight, CheckCircle2, Briefcase, Building2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function AudienceSection() {
  return (
    <section id="audience" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Une plateforme pour tous
          </h2>
          <p className="text-lg text-slate-600">
            Que vous soyez travailleur social ou gestionnaire d'établissement
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">

          {/* Worker Card */}
          <div className="relative group overflow-hidden rounded-3xl bg-blue-600 p-8 lg:p-12 text-white shadow-xl transition-transform hover:-translate-y-1">
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-8">
                <Briefcase className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                Travailleurs Sociaux
              </h3>

              <p className="text-blue-100 mb-8 leading-relaxed">
                Accédez à des missions vérifiées dans tout le Maroc.
                Développez votre carrière avec des établissements de confiance.
              </p>

              <ul className="space-y-4 mb-10 flex-grow">
                {[
                  "Missions adaptées à votre profil",
                  "Établissements vérifiés",
                  "CV vérifié téléchargeable"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-blue-200 shrink-0" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/register/worker"
                className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 px-6 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors w-full sm:w-auto"
              >
                Je suis travailleur
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Decorative Background Pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/50 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
          </div>

          {/* Establishment Card */}
          <div className="relative group overflow-hidden rounded-3xl bg-slate-900 p-8 lg:p-12 text-white shadow-xl transition-transform hover:-translate-y-1">
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center mb-8">
                <Building2 className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                Établissements
              </h3>

              <p className="text-slate-400 mb-8 leading-relaxed">
                Recrutez des travailleurs sociaux qualifiés et vérifiés.
                Gérez vos missions en toute simplicité.
              </p>

              <ul className="space-y-4 mb-10 flex-grow">
                {[
                  "Candidats pré-validés",
                  "Gestion des missions simplifiée",
                  "Tableau de bord complet"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-blue-500 shrink-0" />
                    <span className="font-medium text-slate-200">{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/register/establishment"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors w-full sm:w-auto"
              >
                Je suis établissement
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Decorative Background Pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-600/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
          </div>
        </div>

      </div>
    </section>
  );
}
