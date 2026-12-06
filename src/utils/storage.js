import { DEMO_REPORTS } from '../data/demoReports';

const STORAGE_KEY = 'ecopulse_ai_reports_v1';

/**
 * Loads incident reports from localStorage.
 * Seeds with clearly marked demonstration reports on first launch.
 */
export function loadReports() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_REPORTS));
      return DEMO_REPORTS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_REPORTS));
      return DEMO_REPORTS;
    }
    return parsed;
  } catch (error) {
    console.error('Failed to read EcoPulse reports from localStorage:', error);
    return DEMO_REPORTS;
  }
}

/**
 * Persists reports to localStorage with quota error handling.
 */
export function saveReports(reports) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
    return { ok: true };
  } catch (error) {
    console.error('Failed to save EcoPulse reports to localStorage:', error);
    return {
      ok: false,
      error:
        error?.name === 'QuotaExceededError'
          ? 'Browser storage quota exceeded. Try removing older reports or uploading a smaller image.'
          : 'Unable to save report to local browser storage.',
    };
  }
}

/**
 * Adds a newly submitted report to the top of the list and persists it.
 */
export function addReportToStorage(currentReports, newReport) {
  const updated = [newReport, ...currentReports];
  const result = saveReports(updated);
  if (!result.ok && newReport.imageUrl) {
    // Retry without embedding large image data URL in localStorage if quota exceeded
    const fallbackReport = {
      ...newReport,
      imageUrl: '',
      imageOmittedDueToQuota: true,
    };
    const fallbackList = [fallbackReport, ...currentReports];
    const retry = saveReports(fallbackList);
    if (retry.ok) {
      return {
        reports: fallbackList,
        savedReport: fallbackReport,
        warning:
          'Report saved, but the uploaded image exceeded browser storage limits and was kept for this session only.',
      };
    }
  }
  return {
    reports: result.ok ? updated : currentReports,
    savedReport: newReport,
    error: result.error,
  };
}

/**
 * Resets localStorage back to the initial demonstration dataset.
 */
export function resetDemoReportsInStorage() {
  saveReports(DEMO_REPORTS);
  return DEMO_REPORTS;
}
