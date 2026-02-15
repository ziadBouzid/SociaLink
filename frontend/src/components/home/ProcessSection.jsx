import { UserPlus, ShieldCheck, Handshake } from "lucide-react";

export default function ProcessSection() {
  const steps = [
    {
      id: 1,
      title: "Inscrivez-vous",
      description: "Créez votre profil en quelques minutes. Travailleur ou établissement, choisissez votre rôle.",
      icon: <UserPlus className="w-8 h-8 text-white" />,
      color: "bg-blue-600"
    },
    {
      id: 2,
      title: "Vérification",
      description: "Notre équipe valide vos documents et qualifications selon la loi 45-18.",
      icon: <ShieldCheck className="w-8 h-8 text-white" />,
      color: "bg-indigo-600"
    },
    {
      id: 3,
      title: "Collaborez",
      description: "Trouvez des missions ou recrutez les meilleurs profils pour vos besoins.",
      icon: <Handshake className="w-8 h-8 text-white" />,
      color: "bg-purple-600"
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Simple & Efficace
          </div>

          <h2 className="text-4xl font-bold text-slate-900 mb-6 font-display">
            Comment ça marche ?
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Un processus simplifié pour connecter travailleurs sociaux et établissements en toute confiance.
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-blue-200 via-indigo-200 to-purple-200" />

          <div className="grid md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, index) => (
              <div key={step.id} className="relative flex flex-col items-center text-center group">

                {/* Icon Wrapper */}
                <div className={`
                  w-24 h-24 rounded-3xl rotate-3 mb-8 
                  flex items-center justify-center 
                  shadow-lg shadow-blue-900/5 
                  transition-all duration-300
                  group-hover:rotate-6 group-hover:scale-110
                  ${step.color}
                `}>
                  <div className="-rotate-3 group-hover:-rotate-6 transition-transform duration-300">
                    {step.icon}
                  </div>

                  {/* Step Number Badge */}
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white border-4 border-white shadow-sm flex items-center justify-center text-sm font-bold text-slate-900">
                    {step.id}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-500 leading-relaxed max-w-sm mx-auto">
                  {step.description}
                </p>

                {/* Decorative Glow */}
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 ${step.color} opacity-20 blur-[50px] -z-10`} />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
