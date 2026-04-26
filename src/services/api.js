/**
 * Vehicle report API.
 *
 * vehicleAPI.lookup(vin) is the one-call helper used by LookupPage:
 *   1. POST /api/report/generate          → get a reportId
 *   2. GET  /api/report/status/:id (poll) → wait until status === "completed"
 *   3. Returns { reportId, report } so the page can navigate to /report/:id
 */

import { http, downloadFile } from "../utils/http";

const POLL_INTERVAL_MS = 3000;
const POLL_TIMEOUT_MS = 180_000; // 3 minutes — PDF generation can be slow

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function pollUntilReady(reportId) {
  const started = Date.now();

  while (Date.now() - started < POLL_TIMEOUT_MS) {
    const data = await http.get(`/api/report/status/${reportId}`);

    if (data.status === "completed") {
      return data; // { reportId, report, downloadUrl, status }
    }

    if (data.status === "failed") {
      throw new Error("La génération du rapport a échoué");
    }

    // "processing" or "pending" → wait and retry
    await sleep(POLL_INTERVAL_MS);
  }

  throw new Error(
    "Délai d'attente dépassé. Le rapport prend plus de temps que prévu.",
  );
}

export const vehicleAPI = {
  async lookup(vin) {
    const start = await http.post("/api/report/generate", { vin });
    const reportId = start.reportId;

    if (!reportId) throw new Error("Réponse invalide du serveur");

    const ready = await pollUntilReady(reportId);

    return {
      reportId,
      report: ready.report,
      downloadUrl: ready.downloadUrl,
    };
  },

  async downloadPdf(reportId) {
    return downloadFile(
      `/api/report/download/${reportId}`,
      `autoverif-report-${reportId}.pdf`,
    );
  },
};