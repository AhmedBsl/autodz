import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { Search, Loader2, AlertCircle } from 'lucide-react'
import { vehicleAPI } from '../services/api'
import { validateRegistrationNumber, formatRegistrationNumber } from '../utils/validation'

export default function LookupPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [regNumber, setRegNumber] = useState(searchParams.get('reg') || '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    // Pre-fill from URL parameter
    const regParam = searchParams.get('reg')
    if (regParam) {
      setRegNumber(regParam)
    }
  }, [searchParams])

  const handleChange = (e) => {
    const formatted = formatRegistrationNumber(e.target.value)
    setRegNumber(formatted)
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Validate format
    if (!validateRegistrationNumber(regNumber)) {
      setError('Format invalide. Utilisez: XXXXX-XXX-XX (ex: 12345-678-16)')
      return
    }

    setLoading(true)

    try {
      // Send registration number to API
      const response = await vehicleAPI.lookup(regNumber.trim())

      if (response.success && response.reportId) {
        // Navigate to report page with reportId
        navigate(`/report/${response.reportId}`)
      } else {
        setError(response.message || 'Aucun rapport trouvé pour ce numéro d\'immatriculation')
      }
    } catch (err) {
      setError(err.message || 'Une erreur est survenue lors de la recherche')
      console.error('Lookup error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-hero section-padding">
      <div className="container-max">
        <div className="max-w-2xl mx-auto">
          <div className="card">
            <h1 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 dark:text-white mb-6">
              Rechercher un véhicule
            </h1>
            <p className="text-center text-gray-600 dark:text-gray-300 mb-8 text-lg">
              Entrez le numéro d'immatriculation pour obtenir l'historique complet
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Numéro d'immatriculation
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="XXXXX-XXX-XX"
                    value={regNumber}
                    onChange={handleChange}
                    maxLength={13}
                    disabled={loading}
                    className="input-field pr-12 disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                  <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  Format: 12345-678-16
                </p>
              </div>

              {error && (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !regNumber.trim()}
                className="w-full py-4 bg-primary text-white rounded-lg font-semibold text-lg hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin w-5 h-5" />
                    Recherche en cours...
                  </>
                ) : (
                  'Obtenir le rapport'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

