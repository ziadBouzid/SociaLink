export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4">

        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.png" alt="SociaLink Logo" className="h-10 w-auto bg-white rounded-lg p-1" />
              <span className="text-xl font-bold text-white">SociaLink</span>
            </div>
            <p className="text-sm text-slate-400">
              Plateforme de mise en relation entre talents qualifiés et
              établissements pour des missions de confiance au Maroc.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-semibold text-white mb-3">
              Plateforme
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">
                Accueil
              </li>
              <li className="hover:text-white cursor-pointer">
                Comment ça marche
              </li>
              <li className="hover:text-white cursor-pointer">
                Tarifs
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-white mb-3">
              Support
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">
                Centre d’aide
              </li>
              <li className="hover:text-white cursor-pointer">
                Contact
              </li>
              <li className="hover:text-white cursor-pointer">
                FAQ
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white mb-3">
              Légal
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">
                Conditions d’utilisation
              </li>
              <li className="hover:text-white cursor-pointer">
                Confidentialité
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom section */}
        <div className="border-t border-slate-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
          <p>© 2025 SociaLink — Tous droits réservés</p>

          <div className="flex gap-4">
            <span className="hover:text-white cursor-pointer">
              LinkedIn
            </span>
            <span className="hover:text-white cursor-pointer">
              Twitter
            </span>
            <span className="hover:text-white cursor-pointer">
              Email
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
