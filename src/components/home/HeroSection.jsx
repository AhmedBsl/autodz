import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { formatRegistrationNumber } from '../../utils/validation'
import { useMutation } from '@tanstack/react-query'
import { GetPdf } from '../../utils/http'

export default function HeroSection() {
  const [regNumber, setRegNumber] = useState('')
  const navigate = useNavigate()

  const { mutate } = useMutation({
    mutationFn: GetPdf,
    mutationKey: ['GETPDF'],
  })

  const handleChange = (e) => {
    const formatted = formatRegistrationNumber(e.target.value)
    setRegNumber(formatted)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (regNumber.trim()) {
      mutate(regNumber) // ✅ pass data to mutation
      navigate(`/lookup?reg=${encodeURIComponent(regNumber)}`)
    }
  }

  return (
    <section className="bg-gradient-hero section-padding">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              l'historique de mon véhicule en quelques clics.
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Ex: 12345-678-16"
                  value={regNumber}
                  onChange={handleChange}
                  maxLength={13}
                  className="w-full px-6 py-4 pr-12 rounded-lg border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-primary outline-none text-lg transition-all"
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
