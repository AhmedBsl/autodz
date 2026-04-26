import { useState, useEffect } from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import {
  Download,
  Loader2,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Car,
  Calendar,
  Gauge,
  FileText,
  Shield,
} from 'lucide-react'
import { vehicleAPI } from '../services/api'

export default function ReportPage() {
  const { reportId: paramReportId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()

  // Data passed from LookupPage via router state
  const initial = location.state || {}
  const reportId = initial.reportId || paramReportId
  const [report, setReport] = useState(initial.report || null)
  const vin = initial.vin || report?.vin || ''

  const [downloading, setDownloading] = useState(false)
  const [downloadError, setDownloadError] = useState('')

  // If user landed here directly without state, redirect back to lookup
  useEffect(() => {
    if (!report && !reportId) navigate('/lookup', { replace: true })
  }, [report, reportId, navigate])

  const handleDownload = async () => {
    setDownloading(true)
    setDownloadError('')
    try {
      await vehicleAPI.downloadPdf(reportId)
    } catch (err) {
      setDownloadError(err.message || 'Téléchargement échoué')
    } finally {
      setDownloading(false)
    }
  }

  if (!report) {
    return (
      <div className="min-h-screen bg-gradient-hero section-padding flex items-center justify-center">
        <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
          <Loader2 className="animate-spin w-6 h-6" />
          Chargement du rapport...
        </div>
      </div>
    )
  }

  // Defensive accessors — adapt to whatever shape your external API returns
  const summary = report.summary || report
  const checks = report.checks || []

  return (
    <div className="min-h-screen bg-gradient-hero section-padding">
      <div className="container-max">
        <div className="max-w-5xl mx-auto">

          {/* Top bar */}
          <button
            onClick={() => navigate('/lookup')}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-primary mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Nouvelle recherche
          </button>

          {/* Header card */}
          <div className="card mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Car className="w-6 h-6 text-primary" />
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                    Rapport de véhicule
                  </h1>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-mono mt-2">
                  VIN : <span className="text-gray-900 dark:text-white">{vin}</span>
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  ID rapport : <span className="font-mono">{reportId}</span>
                </p>
              </div>

              <button
                onClick={handleDownload}
                disabled={downloading}
                className="px-6 py-4 bg-primary text-white rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg hover:shadow-xl whitespace-nowrap"
              >
                {downloading ? (
                  <>
                    <Loader2 className="animate-spin w-5 h-5" />
                    Téléchargement...
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5" />
                    Télécharger le PDF
                  </>
                )}
              </button>
            </div>

            {downloadError && (
              <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400" />
                <p className="text-sm text-red-600 dark:text-red-400">{downloadError}</p>
              </div>
            )}
          </div>

          {/* Vehicle summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <SummaryStat icon={Calendar} label="Année" value={summary.year || '—'} />
            <SummaryStat icon={Car} label="Marque / Modèle" value={
              [summary.make, summary.model].filter(Boolean).join(' ') || '—'
            } />
            <SummaryStat icon={Gauge} label="Kilométrage" value={
              summary.mileage ? `${summary.mileage.toLocaleString()} km` : '—'
            } />
          </div>

          {/* Checks */}
          <div className="card mb-6">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Vérifications effectuées
              </h2>
            </div>

            {checks.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Téléchargez le PDF pour voir l'historique complet du véhicule.
              </p>
            ) : (
              <div className="space-y-3">
                {checks.map((c, i) => (
                  <CheckRow key={i} {...c} />
                ))}
              </div>
            )}
          </div>

          {/* CTA reminder */}
          <div className="card bg-primary/5 border border-primary/20">
            <div className="flex items-start gap-4">
              <FileText className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                  Le rapport complet est dans le PDF
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Accidents, propriétaires, entretiens, rappels constructeur — tout est détaillé dans le document téléchargeable.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

function SummaryStat({ icon: Icon, label, value }) {
  return (
    <div className="card !p-5">
      <div className="flex items-center gap-3 mb-2">
        <Icon className="w-4 h-4 text-gray-400" />
        <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
          {label}
        </p>
      </div>
      <p className="text-lg font-semibold text-gray-900 dark:text-white">
        {value}
      </p>
    </div>
  )
}

function CheckRow({ label, status, detail }) {
  const ok = status === 'ok' || status === 'clean' || status === true
  const Icon = ok ? CheckCircle2 : AlertTriangle
  const color = ok ? 'text-green-600' : 'text-amber-600'
  const bg = ok ? 'bg-green-50 dark:bg-green-900/10' : 'bg-amber-50 dark:bg-amber-900/10'

  return (
    <div className={`flex items-start gap-3 p-3 rounded-lg ${bg}`}>
      <Icon className={`w-5 h-5 ${color} flex-shrink-0 mt-0.5`} />
      <div className="flex-1">
        <p className="font-medium text-gray-900 dark:text-white">{label}</p>
        {detail && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">{detail}</p>
        )}
      </div>
    </div>
  )
}