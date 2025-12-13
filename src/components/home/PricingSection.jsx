import { useNavigate } from 'react-router-dom'

export default function PricingSection() {
  const navigate = useNavigate()

  const plans = [
    {
      emoji: "🚗",
      title: "Vérifier 1 voiture",
      subtitle: "Lorem ipsum dolor sit amet",
      price: "700 DA",
      originalPrice: "1000 DA",
      discount: "30%",
      savings: "300 DA"
    },
    {
      emoji: "🚗🚗",
      title: "Vérifier 2 voiture",
      subtitle: "Lorem ipsum dolor sit amet",
      price: "1200 DA",
      originalPrice: "1800 DA",
      discount: "40%",
      savings: "600 DA"
    }
  ]

  const handlePurchase = (plan) => {
    // Navigate to lookup page or payment
    navigate('/lookup')
  }

  return (
    <section className="py-20 bg-gradient-primary section-padding">
      <div className="container-max">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-white">
          Économise jusqu'à 40 % avec les packs
        </h2>
        <p className="text-center text-white/90 mb-16 max-w-3xl mx-auto text-lg">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-2xl hover:scale-105 transition-transform duration-300">
              <div className="text-center mb-6">
                <div className="text-5xl mb-4">{plan.emoji}</div>
                <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                  {plan.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {plan.subtitle}
                </p>
              </div>
              <div className="text-center mb-8">
                <div className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
                  {plan.price}
                  <span className="text-base text-gray-500 ml-2">/Rapport</span>
                </div>
                <div className="flex items-center justify-center gap-3 flex-wrap">
                  <span className="bg-red-500 text-white px-3 py-1 rounded font-semibold text-sm">
                    {plan.discount}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400 line-through">
                    {plan.originalPrice}
                  </span>
                  <span className="text-success font-semibold">
                    Économisez {plan.savings}
                  </span>
                </div>
              </div>
              <button 
                onClick={() => handlePurchase(plan)}
                className="w-full py-4 bg-primary text-white rounded-lg font-semibold text-lg hover:opacity-90 transition-all shadow-lg hover:shadow-xl"
              >
                Acheter
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

