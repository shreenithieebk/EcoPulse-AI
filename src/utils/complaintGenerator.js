/**
 * Builds a structured municipal / environmental authority complaint draft
 * strictly from the report's existing fields (no fabricated AI claims).
 */
export function buildComplaintDraft(report) {
  if (!report) return '';

  const formattedDate = new Date(report.createdAt).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const actionsText =
    Array.isArray(report.recommendedActions) && report.recommendedActions.length > 0
      ? report.recommendedActions
          .map((action, index) => `${index + 1}. [${action.priority}] ${action.title} (${action.department})`)
          .join('\n')
      : 'Pending Gemini API classification and recommended civic action plan.';

  return [
    'TO: Municipal Solid Waste & Environmental Health Officer',
    'SUBJECT: Structured Environmental Incident Complaint — ' + (report.category || 'Unclassified Issue'),
    '',
    `Report Reference ID: ${report.id}`,
    `Data Origin: ${report.isDemoData ? 'Sample Demonstration Data' : 'User Submitted Report'}`,
    `Reported On: ${formattedDate}`,
    `Location: ${report.location}`,
    `Hotspot Zone: ${report.hotspotZone || 'Not yet mapped'}`,
    `Issue Category: ${report.category || 'Pending Gemini AI Classification'}`,
    `Severity Classification: ${report.severity || 'Pending Gemini AI Classification'}`,
    `Verification Status: ${report.status}`,
    report.confidence !== null && report.confidence !== undefined
      ? `AI Confidence Score: ${report.confidence}%`
      : 'AI Confidence Score: Pending Gemini API Integration',
    '',
    'INCIDENT DESCRIPTION:',
    report.description,
    '',
    report.aiSummary ? `STRUCTURED ASSESSMENT:\n${report.aiSummary}\n` : '',
    report.environmentalImpact
      ? `ENVIRONMENTAL IMPACT:\n${report.environmentalImpact}\n`
      : '',
    report.uncertaintyNotes
      ? `EVIDENCE & UNCERTAINTY NOTES:\n${report.uncertaintyNotes}\n`
      : '',
    'RECOMMENDED CORRECTIVE ACTIONS:',
    actionsText,
    '',
    'REQUEST:',
    'Kindly inspect the reported location, initiate appropriate remediation measures, and update the incident verification status.',
    '',
    'Generated via EcoPulse AI — From environmental problems to environmental action.',
  ]
    .filter((line) => line !== undefined)
    .join('\n');
}
