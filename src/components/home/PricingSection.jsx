import { useNavigate } from 'react-router-dom'
import { Check } from 'lucide-react'

export default function PricingSection() {
  const navigate = useNavigate()

  const included = [
    "Historique complet du véhicule",
    "Vérification des accidents",
    "Kilométrage vérifié",
    "Rapport en PDF téléchargeable",
    "Résultats en quelques secondes",
  ]

  return (
    <section className="py-20 bg-gradient-primary section-padding">
      <div className="container-max">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-white">
          Un seul tarif, transparent
        </h2>
        <p className="text-center text-white/90 mb-16 max-w-2xl mx-auto text-lg">
          Pas d'abonnement, pas de frais cachés. Payez uniquement pour les rapports dont vous avez besoin.
        </p>

        {/* Single centered card */}
        <div className="max-w-md mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-10 shadow-2xl hover:scale-105 transition-transform duration-300 relative overflow-hidden">
            {/* Badge */}
            <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
              MEILLEUR CHOIX
            </div>

            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🚗</div>
              <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                Rapport Complet
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                1 véhicule · PDF immédiat
              </p>
            </div>

            {/* Price */}
            <div className="text-center mb-8">
              <div className="flex items-end justify-center gap-1">
                <span className="text-6xl font-extrabold text-gray-900 dark:text-white">100</span>
                <span className="text-2xl font-semibold text-gray-600 dark:text-gray-300 mb-2">DA</span>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">par rapport</p>
            </div>

            {/* Features */}
            <ul className="space-y-3 mb-8">
              {included.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-gray-700 dark:text-gray-300 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => navigate('/lookup')}
              className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg hover:opacity-90 transition-all shadow-lg hover:shadow-xl"
            >
              Obtenir mon rapport →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
