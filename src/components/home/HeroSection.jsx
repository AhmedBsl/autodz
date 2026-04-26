import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'

export default function HeroSection() {
  const [vin, setVin] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => {
    const val = e.target.value.toUpperCase().replace(/[^A-HJ-NPR-Z0-9]/g, '').slice(0, 17)
    setVin(val)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (vin.trim()) {
      navigate(`/lookup?reg=${encodeURIComponent(vin)}`)
    }
  }

  return (
    <section className="bg-gradient-hero section-padding">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              L'historique complet de votre véhicule en quelques clics.
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              Entrez le numéro VIN et recevez un rapport PDF complet instantanément pour seulement <strong className="text-primary">100 DA</strong>.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Ex: 1HGBH41JXMN109186"
                  value={vin}
                  onChange={handleChange}
                  maxLength={17}
                  className="w-full px-6 py-4 pr-12 rounded-lg border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-primary outline-none text-lg transition-all uppercase font-mono tracking-widest"
                />
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>

              <button
                type="submit"
                className="px-8 py-4 bg-primary text-white rounded-lg font-semibold hover:opacity-90 transition-all whitespace-nowrap shadow-lg hover:shadow-xl"
              >
                Obtenir le rapport
              </button>
            </form>

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
              Le VIN se trouve sur la carte grise ou le pare-brise du véhicule
            </p>
          </div>

          <div className="order-1 lg:order-2 flex justify-center items-center">
            <img
              src="/images/hero-illustration.png"
              alt="Vehicle History Verification"
              className="w-full max-w-md lg:max-w-lg object-contain"
            />
          </div>

        </div>
      </div>
    </section>
  )
}
