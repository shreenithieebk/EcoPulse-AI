import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import ReportDetailModal from './components/common/ReportDetailModal';
import DashboardPage from './pages/DashboardPage';
import ReportIssuePage from './pages/ReportIssuePage';
import AIAnalysisPage from './pages/AIAnalysisPage';
import ReportHistoryPage from './pages/ReportHistoryPage';
import AboutPage from './pages/AboutPage';
import {
  loadReports,
  saveReports,
  addReportToStorage,
  resetDemoReportsInStorage,
} from './utils/storage';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [reports, setReports] = useState(() => loadReports());
  const [selectedAnalysisId, setSelectedAnalysisId] = useState(() => {
    const initial = loadReports();
    return initial[0]?.id || null;
  });
  const [detailModalReport, setDetailModalReport] = useState(null);

  const handleAddReport = (newReport) => {
    const outcome = addReportToStorage(reports, newReport);
    setReports(outcome.reports);
    if (outcome.savedReport?.id) {
      setSelectedAnalysisId(outcome.savedReport.id);
    }
    return outcome;
  };

  const handleUpdateStatus = (reportId, nextStatus) => {
    const updated = reports.map((report) =>
      report.id === reportId ? { ...report, status: nextStatus } : report
    );
    setReports(updated);
    saveReports(updated);

    if (detailModalReport?.id === reportId) {
      setDetailModalReport((prev) => (prev ? { ...prev, status: nextStatus } : null));
    }
  };

  const handleDeleteReport = (reportId) => {
    const updated = reports.filter((report) => report.id !== reportId);
    setReports(updated);
    saveReports(updated);

    if (selectedAnalysisId === reportId) {
      setSelectedAnalysisId(updated[0]?.id || null);
    }
  };

  const handleResetDemoData = () => {
    const restored = resetDemoReportsInStorage();
    setReports(restored);
    setSelectedAnalysisId(restored[0]?.id || null);
  };

  const handleOpenAnalysis = (reportId) => {
    if (reportId) {
      setSelectedAnalysisId(reportId);
    }
    setActivePage('analysis');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f7f5] lg:flex-row">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        mobileOpen={mobileMenuOpen}
        onToggleMobile={setMobileMenuOpen}
        totalReports={reports.length}
      />

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 lg:px-10 lg:py-8">
        <div className="mx-auto max-w-7xl">
          {activePage === 'dashboard' && (
            <DashboardPage
              reports={reports}
              onNavigate={setActivePage}
              onSelectReportDetails={setDetailModalReport}
              onOpenAnalysis={handleOpenAnalysis}
            />
          )}

          {activePage === 'report' && (
            <ReportIssuePage
              onAddReport={handleAddReport}
              onOpenAnalysis={handleOpenAnalysis}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'analysis' && (
            <AIAnalysisPage
              reports={reports}
              selectedReportId={selectedAnalysisId}
              onSelectReportId={setSelectedAnalysisId}
              onUpdateStatus={handleUpdateStatus}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'history' && (
            <ReportHistoryPage
              reports={reports}
              onSelectReportDetails={setDetailModalReport}
              onOpenAnalysis={handleOpenAnalysis}
              onResetDemoData={handleResetDemoData}
            />
          )}

          {activePage === 'about' && <AboutPage onNavigate={setActivePage} />}
        </div>
      </main>

      {detailModalReport && (
        <ReportDetailModal
          report={detailModalReport}
          onClose={() => setDetailModalReport(null)}
          onOpenAnalysis={handleOpenAnalysis}
          onUpdateStatus={handleUpdateStatus}
          onDelete={handleDeleteReport}
        />
      )}
    </div>
  );
}
