import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { Search, Loader2, AlertCircle } from 'lucide-react'
import { vehicleAPI } from '../services/api'

export default function LookupPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [vin, setVin] = useState(searchParams.get('reg') || '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const regParam = searchParams.get('reg')
    if (regParam) setVin(regParam)
  }, [searchParams])

  const handleChange = (e) => {
    const val = e.target.value.toUpperCase().replace(/[^A-HJ-NPR-Z0-9]/g, '').slice(0, 17)
    setVin(val)
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!vin || vin.trim().length < 5) {
      setError('Veuillez entrer un numéro VIN valide (au moins 5 caractères)')
      return
    }

    setLoading(true)

    try {
      const data = await vehicleAPI.lookup(vin.trim())
      // Navigate to report page, passing full report data via router state
      navigate(`/report/${data.reportId}`, {
        state: { report: data.report, reportId: data.reportId, vin: vin.trim() }
      })
    } catch (err) {
      setError(err.message || 'Une erreur est survenue lors de la génération du rapport')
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
              Entrez le numéro VIN — votre rapport complet s'affichera instantanément
            </p>

            <div className="mb-6 p-4 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-between">
              <span className="text-gray-700 dark:text-gray-300 font-medium">Rapport complet PDF</span>
              <span className="text-2xl font-extrabold text-primary">100 DA</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Numéro VIN
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Ex: 1HGBH41JXMN109186"
                    value={vin}
                    onChange={handleChange}
                    maxLength={17}
                    disabled={loading}
                    className="input-field pr-12 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest font-mono"
                  />
                  <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  Le VIN se trouve sur la carte grise ou le pare-brise · {vin.length}/17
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
                disabled={loading || !vin.trim()}
                className="w-full py-4 bg-primary text-white rounded-lg font-semibold text-lg hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin w-5 h-5" />
                    Génération en cours... (peut prendre 30-60s)
                  </>
                ) : (
                  'Obtenir le rapport — 100 DA'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
