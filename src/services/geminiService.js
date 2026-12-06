/**
 * Client-side service for calling the secure server-side Gemini endpoint (/api/analyze).
 * Never stores or handles API keys in browser code.
 */
export async function analyzeIncidentWithGemini({ imageDataUrl = '', description = '', location = '' }) {
  const trimmedDescription = typeof description === 'string' ? description.trim() : '';
  const trimmedLocation = typeof location === 'string' ? location.trim() : '';

  if (!imageDataUrl && !trimmedDescription) {
    throw new Error('Please upload an incident photograph or enter a description.');
  }

  let response;
  try {
    response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        imageDataUrl: imageDataUrl || '',
        description: trimmedDescription,
        location: trimmedLocation,
      }),
    });
  } catch {
    throw new Error(
      'Unable to reach the EcoPulse analysis server. Ensure the dev server is running and try again.'
    );
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    throw new Error(`Analysis server returned an invalid response (HTTP ${response.status}).`);
  }

  if (!response.ok) {
    throw new Error(
      payload?.error || `Gemini analysis failed with HTTP ${response.status}.`
    );
  }

  const analysis = payload?.analysis;
  if (
    !analysis ||
    typeof analysis.category !== 'string' ||
    typeof analysis.description !== 'string' ||
    typeof analysis.severity !== 'string' ||
    typeof analysis.confidence !== 'number' ||
    !Array.isArray(analysis.recommended_actions) ||
    typeof analysis.environmental_impact !== 'string' ||
    typeof analysis.uncertainty_notes !== 'string'
  ) {
    throw new Error('Received an incomplete analysis structure from the server.');
  }

  return {
    analysis,
    meta: payload?.meta || {},
  };
}
