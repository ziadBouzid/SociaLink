import { Link } from "react-router-dom";
import { LayoutDashboard, CheckCircle2, Briefcase, Users, ShieldCheck, UserPlus, Building2 } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-slate-900 pt-20 pb-20 lg:pt-0 lg:pb-0">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero_bg.jpg"
          alt="Background Meeting"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/80 to-slate-900/50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left Column: Text Content */}
          <div className="space-y-8 animate-fade-in-up">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 backdrop-blur-sm text-slate-200 text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Plateforme Sociale #1 au Maroc
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.1]">
              Le réseau des <br />
              <span className="text-blue-500">travailleurs sociaux</span> engagés
            </h1>

            {/* Description */}
            <p className="text-lg text-slate-300 max-w-xl leading-relaxed">
              Connectez-vous avec les structures d'excellence. <br className="hidden sm:block" />
              Missions sécurisées, profils vérifiés, impact réel.
            </p>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/register/worker"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transform hover:-translate-y-1"
              >
                <UserPlus size={20} />
                Je suis Travailleur
              </Link>

              <Link
                to="/register/establishment"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-sm text-white rounded-full font-semibold transition-all hover:scale-105"
              >
                <Building2 size={20} />
                Je suis Établissement
              </Link>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 lg:gap-12 pt-8 border-t border-white/10">
              <div>
                <div className="text-3xl font-bold text-white">1200+</div>
                <div className="text-sm text-slate-400">Experts Vérifiés</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">350+</div>
                <div className="text-sm text-slate-400">Partenaires</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">98%</div>
                <div className="text-sm text-slate-400">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Right Column: Visuals */}
          <div className="relative hidden lg:block perspective-1000">

            {/* Floating Badge: Profil Validé */}
            <div className="absolute -top-12 -left-12 z-20 bg-white rounded-2xl p-4 shadow-xl flex items-center gap-4 animate-float">
              <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-500">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <div className="font-bold text-slate-900">Profil Validé</div>
                <div className="text-xs text-green-600 font-medium">Dossier complet</div>
                <div className="h-1.5 w-24 bg-green-100 rounded-full mt-2 overflow-hidden">
                  <div className="h-full w-full bg-green-500 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Main Glass Card */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl transform rotate-y-12 transition-transform duration-500 hover:rotate-y-0">
              <div className="space-y-6">
                {/* Mock Item 1 */}
                <div className="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center text-white font-bold text-sm">S</div>
                  <div className="flex-1 space-y-2">
                    <div className="h-2 w-24 bg-white/20 rounded-full"></div>
                    <div className="h-2 w-16 bg-white/10 rounded-full"></div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                    <CheckCircle2 size={16} />
                  </div>
                </div>

                {/* Mock Item 2 */}
                <div className="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm">K</div>
                  <div className="flex-1 space-y-2">
                    <div className="h-2 w-32 bg-white/20 rounded-full"></div>
                    <div className="h-2 w-20 bg-white/10 rounded-full"></div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                    <CheckCircle2 size={16} />
                  </div>
                </div>

                {/* Mock Item 3 */}
                <div className="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-sm">M</div>
                  <div className="flex-1 space-y-2">
                    <div className="h-2 w-28 bg-white/20 rounded-full"></div>
                    <div className="h-2 w-12 bg-white/10 rounded-full"></div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                    <CheckCircle2 size={16} />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badge: Nouvelle Mission */}
            <div className="absolute -bottom-8 -right-8 z-20 bg-white rounded-2xl p-4 shadow-xl flex items-center gap-4 animate-float animation-delay-2000">
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white">
                <Briefcase size={24} />
              </div>
              <div>
                <div className="font-bold text-slate-900">Nouvelle Mission</div>
                <div className="text-xs text-slate-500">+ 12 aujourd'hui</div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
