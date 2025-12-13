import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Download, Loader2, FileText, ArrowLeft, AlertCircle } from 'lucide-react'
import { vehicleAPI } from '../services/api'

export default function ReportPage() {
  const { reportId } = useParams()
  const navigate = useNavigate()
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [downloading, setDownloading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (reportId) {
      fetchReport()
    }
  }, [reportId])

  const fetchReport = async () => {
    setLoading(true)
    setError('')

    try {
      // Get report data including HTML
      const response = await vehicleAPI.getReport(reportId)

      if (response.success) {
        setReport(response)
      } else {
        setError(response.message || 'Rapport non trouvé')
      }
    } catch (err) {
      setError(err.message || 'Impossible de charger le rapport')
      console.error('Report fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadPDF = async () => {
    if (!reportId) return

    setDownloading(true)
    try {
      // Download PDF from API
      const pdfBlob = await vehicleAPI.downloadPDF(reportId)
      
      // Download file
      const url = window.URL.createObjectURL(pdfBlob)
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `rapport-${report?.vehicleInfo?.registrationNumber || reportId}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch (err) {
      alert(err.message || 'Erreur lors du téléchargement du PDF')
      console.error('PDF download error:', err)
    } finally {
      setDownloading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center section-padding">
        <div className="text-center">
          <Loader2 className="animate-spin mx-auto mb-4 text-primary w-12 h-12" />
          <p className="text-lg text-gray-600 dark:text-gray-300">Chargement du rapport...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center section-padding">
        <div className="max-w-md card text-center">
          <AlertCircle className="mx-auto mb-4 text-red-500 w-12 h-12" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Erreur
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">{error}</p>
          <button
            onClick={() => navigate('/lookup')}
            className="btn-primary"
          >
            Nouvelle recherche
          </button>
        </div>
      </div>
    )
  }

  if (!report) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-hero section-padding">
      <div className="container-max">
        {/* Back Button */}
        <button
          onClick={() => navigate('/lookup')}
          className="mb-6 flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Retour à la recherche</span>
        </button>

        {/* Report Header */}
        <div className="card mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Rapport Véhicule
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                Numéro d'immatriculation: <span className="font-semibold">{report?.vehicleInfo?.registrationNumber}</span>
              </p>
            </div>
            <button
              onClick={handleDownloadPDF}
              disabled={downloading}
              className="btn-primary flex items-center gap-2 disabled:opacity-50"
            >
              {downloading ? (
                <>
                  <Loader2 className="animate-spin w-5 h-5" />
                  Téléchargement...
                </>
              ) : (
                <>
                  <Download className="w-5 h-5" />
                  Télécharger PDF
                </>
              )}
            </button>
          </div>

          {/* Vehicle Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Marque</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {report?.vehicleInfo?.make || 'N/A'}
              </p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Modèle</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {report?.vehicleInfo?.model || 'N/A'}
              </p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Année</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {report?.vehicleInfo?.year || 'N/A'}
              </p>
            </div>
          </div>
        </div>

        {/* Report Content - HTML Display */}
        <div className="card">
          <div 
            className="prose prose-lg dark:prose-invert max-w-none prose-headings:text-gray-900 dark:prose-headings:text-white prose-p:text-gray-700 dark:prose-p:text-gray-300"
            dangerouslySetInnerHTML={{ __html: report?.reportHtml || '<p>Aucun contenu disponible</p>' }}
          />
        </div>
      </div>
    </div>
  )
}

