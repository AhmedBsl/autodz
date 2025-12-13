import { Check } from 'lucide-react'

export default function TrustSection() {
  const leftChecks = [
    "Dommages ou accidents",
    "Manipulation du compteur de vitesse",
    "Vols",
    "Découvre toute la vérité"
  ]
  const rightChecks = [
    "Entretiens et inspections",
    "Informations d'importation",
    "Changement de propriété",
    "Rappels ouverts du constructeur"
  ]

  return (
    <section className="py-20 bg-white dark:bg-gray-900 section-padding">
      <div className="container-max">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white">
          Nous vérifions ce que les vendeurs ne te diront pas
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-16 max-w-3xl mx-auto text-lg leading-relaxed">
          AutoVerif analyse plus d'un milliard d'enregistrements vérifiés pour t'aider à réduire les risques d'acheter une voiture d'occasion - en seulement 55 secondes.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="space-y-4">
            {leftChecks.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-success rounded flex items-center justify-center mt-1">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-800 dark:text-gray-200 text-lg">{item}</span>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            {rightChecks.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-success rounded flex items-center justify-center mt-1">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-800 dark:text-gray-200 text-lg">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

