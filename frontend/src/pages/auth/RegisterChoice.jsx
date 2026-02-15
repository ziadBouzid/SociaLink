import { Link } from "react-router-dom";
import { User, Building2, Check, ArrowRight } from "lucide-react";

export default function RegisterChoice() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 relative overflow-hidden font-sans selection:bg-blue-100 selection:text-blue-900 px-4">

      {/* Background Decor */}
      <div className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("/arabesqueBlanc.png")',
          backgroundRepeat: 'repeat',
          backgroundSize: '600px',
          opacity: 0.6
        }}
      ></div>

      <div className="w-full max-w-6xl z-10 relative">

        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <Link to="/" className="inline-flex items-center gap-2 mb-6 group">
            <img src="/logo.png" alt="SociaLink" className="h-10 w-auto" />
            <span className="text-2xl font-bold text-slate-900">SociaLink</span>
          </Link>

          <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
            Bienvenue sur votre réseau
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium">
            Connectez-vous, échangez et grandissez.
          </p>
        </div>

        {/* Cards Container */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-10 max-w-5xl mx-auto">

          {/* Worker Card */}
          <div className="bg-white rounded-[2rem] p-8 lg:p-12 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-blue-200/20 transition-all duration-300 hover:-translate-y-1 group">

            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-200">
                <User size={28} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Intervenant</h2>
                <p className="text-sm font-medium text-blue-600">Pour les professionnels du social</p>
              </div>
            </div>

            <p className="text-slate-600 leading-relaxed mb-8 text-base">
              Accédez à des missions exclusives, développez votre réseau et gérez votre carrière simplement.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "Missions & opportunités",
                "Réseau professionnel",
                "Outils de gestion"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-slate-700 text-sm font-medium">
                  <Check size={16} className="text-blue-500 mr-3 shrink-0 stroke-[3]" />
                  {item}
                </li>
              ))}
            </ul>

            <Link
              to="/register/worker"
              className="w-full py-4 rounded-xl bg-blue-600 text-white font-bold text-center hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2 group-hover:gap-3"
            >
              Je suis Intervenant <ArrowRight size={18} />
            </Link>
          </div>

          {/* Establishment Card */}
          <div className="bg-white rounded-[2rem] p-8 lg:p-12 shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group border border-transparent hover:border-slate-100">

            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-white border-2 border-slate-100 rounded-full flex items-center justify-center text-slate-700 shadow-sm">
                <Building2 size={28} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Structure</h2>
                <p className="text-sm font-medium text-slate-500">Pour les établissements & assos</p>
              </div>
            </div>

            <p className="text-slate-600 leading-relaxed mb-8 text-base">
              Recrutez efficacement, gérez vos équipes et connectez-vous aux meilleurs talents vérifiés.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "Recrutement simplifié",
                "Vivier de talents",
                "Gestion administrative"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-slate-700 text-sm font-medium">
                  <Check size={16} className="text-slate-400 mr-3 shrink-0 stroke-[3]" />
                  {item}
                </li>
              ))}
            </ul>

            <Link
              to="/register/establishment"
              className="w-full py-4 rounded-xl bg-white border border-slate-200 text-blue-600 font-bold text-center hover:border-blue-200 hover:bg-blue-50/50 transition-all flex items-center justify-center gap-2 group-hover:gap-3"
            >
              Je suis une Structure <ArrowRight size={18} />
            </Link>
          </div>

        </div>

        <div className="text-center mt-12">
          <p className="text-slate-500 font-medium text-sm">
            Déjà membre ? <Link to="/login" className="text-blue-600 font-bold hover:underline">Connexion</Link>
          </p>
        </div>

      </div>
    </div>
  );
}
