import { Scale, ShieldCheck, Lock, Headset } from "lucide-react";

export default function TrustedBy() {
  const features = [
    {
      icon: <Scale size={24} className="text-blue-600" />,
      text: "Conforme Loi 45-18",
    },
    {
      icon: <ShieldCheck size={24} className="text-blue-600" />,
      text: "Profils Vérifiés",
    },
    {
      icon: <Lock size={24} className="text-blue-600" />,
      text: "Données Sécurisées",
    },
    {
      icon: <Headset size={24} className="text-blue-600" />,
      text: "Support Dédié",
    },
  ];

  return (
    <section className="py-8 bg-white border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-3 transition-transform hover:scale-105 duration-200 cursor-default">
              {feature.icon}
              <span className="text-slate-600 font-medium text-sm sm:text-base">
                {feature.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
