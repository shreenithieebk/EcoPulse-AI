import { GoogleGenAI } from '@google/genai';

export const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

export const ALLOWED_CATEGORIES = [
  'Illegal Garbage Dumping',
  'Plastic Pollution',
  'Overflowing Dustbins',
  'Water Pollution',
  'Improper Waste Disposal',
  'Other Environmental Issue',
  'Insufficient Evidence',
];

export const ALLOWED_SEVERITIES = [
  'Critical',
  'High',
  'Medium',
  'Low',
  'Undetermined',
];

export const ALLOWED_PRIORITIES = ['Immediate', 'Short-term', 'Preventive'];

const GEMINI_MODEL = 'gemini-3.5-flash-lite';

const SYSTEM_INSTRUCTION = `You are EcoPulse AI, an objective environmental incident triage assistant.
Analyze the submitted environmental report (photograph and/or user text description) and return a structured JSON assessment.

Strict Epistemic & Safety Rules:
1. NEVER invent, guess, or infer a location, neighborhood, city, ward, landmark, or coordinates not explicitly provided by the user.
2. NEVER claim the incident is independently verified or confirmed on-site. AI triage is preliminary only.
3. Explicitly distinguish directly observable visual evidence in the photograph from user-reported claims or assumptions.
4. Express uncertainty honestly in uncertainty_notes whenever image evidence is missing (text-only), blurry, partial, or ambiguous.
5. NEVER fabricate precise pollution measurements, lab metrics, concentrations (e.g., ppm, mg/L, pH, BOD, COD), or exact weights from photographs.
6. Set confidence (0-100) conservatively to reflect actual evidentiary quality (e.g., lower when text-only or unclear).
7. Keep recommended_actions practical, proportionate, and civic-focused.`;

const ANALYSIS_RESPONSE_FORMAT = {
  type: 'text',
  mime_type: 'application/json',
  schema: {
    type: 'object',
    properties: {
      category: {
        type: 'string',
        enum: ALLOWED_CATEGORIES,
      },
      description: { type: 'string' },
      severity: {
        type: 'string',
        enum: ALLOWED_SEVERITIES,
      },
      confidence: { type: 'integer', minimum: 0, maximum: 100 },
      recommended_actions: {
        type: 'array',
        minItems: 1,
        maxItems: 5,
        items: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            priority: {
              type: 'string',
              enum: ALLOWED_PRIORITIES,
            },
            department: { type: 'string' },
          },
          required: ['title', 'priority', 'department'],
        },
      },
      environmental_impact: { type: 'string' },
      uncertainty_notes: { type: 'string' },
    },
    required: [
      'category',
      'description',
      'severity',
      'confidence',
      'recommended_actions',
      'environmental_impact',
      'uncertainty_notes',
    ],
  },
};

function hasValidMagicBytes(buffer, mimeType) {
  if (!buffer || buffer.length < 12) return false;
  if (mimeType === 'image/jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === 'image/png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (mimeType === 'image/webp') {
    return (
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  return false;
}

/**
 * Validates an optional base64 data URL image on the server side.
 */
export function validateImageDataUrl(imageDataUrl) {
  if (!imageDataUrl) {
    return { ok: true, image: null };
  }

  if (typeof imageDataUrl !== 'string') {
    return { ok: false, status: 400, error: 'Image payload must be a base64 data URL string.' };
  }

  const match = /^data:([^;]+);base64,([A-Za-z0-9+/=\s]+)$/.exec(imageDataUrl.trim());
  if (!match) {
    return {
      ok: false,
      status: 400,
      error: 'Invalid image format. Expected a base64-encoded JPG, PNG, or WebP data URL.',
    };
  }

  const mimeType = match[1].toLowerCase();
  if (!ALLOWED_IMAGE_MIME_TYPES.has(mimeType)) {
    return {
      ok: false,
      status: 400,
      error: `Unsupported image type "${mimeType}". Allowed types: JPG, PNG, WebP.`,
    };
  }

  const cleanBase64 = match[2].replace(/\s+/g, '');
  const buffer = Buffer.from(cleanBase64, 'base64');

  if (buffer.length === 0) {
    return { ok: false, status: 400, error: 'Uploaded image is empty.' };
  }

  if (buffer.length > MAX_IMAGE_BYTES) {
    return {
      ok: false,
      status: 413,
      error: 'Uploaded image exceeds the 5 MB backend limit.',
    };
  }

  if (!hasValidMagicBytes(buffer, mimeType)) {
    return {
      ok: false,
      status: 400,
      error: 'Image binary signature does not match a valid JPG, PNG, or WebP file.',
    };
  }

  return {
    ok: true,
    image: {
      mimeType,
      base64: cleanBase64,
      byteLength: buffer.length,
    },
  };
}

/**
 * Validates and normalizes the JSON output returned by Gemini before sending it to the client.
 */
export function validateAiAnalysisResponse(rawText) {
  if (typeof rawText !== 'string' || !rawText.trim()) {
    throw new Error('Gemini returned an empty response.');
  }

  const cleaned = rawText
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/, '');

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new Error('Gemini returned invalid JSON that failed schema validation.');
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Gemini response must be a JSON object.');
  }

  if (!ALLOWED_CATEGORIES.includes(parsed.category)) {
    throw new Error(`Invalid AI category returned: "${String(parsed.category)}".`);
  }

  if (typeof parsed.description !== 'string' || !parsed.description.trim()) {
    throw new Error('AI response is missing a valid description.');
  }

  if (!ALLOWED_SEVERITIES.includes(parsed.severity)) {
    throw new Error(`Invalid AI severity returned: "${String(parsed.severity)}".`);
  }

  const confidenceNum = Number(parsed.confidence);
  if (!Number.isFinite(confidenceNum) || confidenceNum < 0 || confidenceNum > 100) {
    throw new Error('AI confidence must be a number between 0 and 100.');
  }

  if (!Array.isArray(parsed.recommended_actions) || parsed.recommended_actions.length === 0) {
    throw new Error('AI response must include at least one recommended action.');
  }

  const normalizedActions = parsed.recommended_actions.map((item, idx) => {
    if (!item || typeof item !== 'object') {
      throw new Error(`Recommended action at index ${idx} is malformed.`);
    }
    if (typeof item.title !== 'string' || !item.title.trim()) {
      throw new Error(`Recommended action at index ${idx} is missing a title.`);
    }
    if (!ALLOWED_PRIORITIES.includes(item.priority)) {
      throw new Error(`Recommended action at index ${idx} has invalid priority.`);
    }
    if (typeof item.department !== 'string' || !item.department.trim()) {
      throw new Error(`Recommended action at index ${idx} is missing a department.`);
    }
    return {
      title: item.title.trim(),
      priority: item.priority,
      department: item.department.trim(),
    };
  });

  if (typeof parsed.environmental_impact !== 'string' || !parsed.environmental_impact.trim()) {
    throw new Error('AI response is missing environmental_impact.');
  }

  if (typeof parsed.uncertainty_notes !== 'string' || !parsed.uncertainty_notes.trim()) {
    throw new Error('AI response is missing uncertainty_notes.');
  }

  return {
    category: parsed.category,
    description: parsed.description.trim(),
    severity: parsed.severity,
    confidence: Math.round(confidenceNum),
    recommended_actions: normalizedActions,
    environmental_impact: parsed.environmental_impact.trim(),
    uncertainty_notes: parsed.uncertainty_notes.trim(),
  };
}

/**
 * Creates a request handler for POST /api/analyze.
 * Works with both Node/Vite dev middleware and serverless (req, res) runtimes.
 */
export function createAnalyzeHandler(
  createClient = (apiKey) => new GoogleGenAI({ apiKey, apiVersion: 'v1beta' })
) {
  return async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed. Use POST.' });
    return;
  }

  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    res.status(503).json({
      error:
        'Gemini API key is not configured on the server. Add GEMINI_API_KEY to .env.local and restart the server.',
    });
    return;
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const description = typeof body.description === 'string' ? body.description.trim() : '';
  const location = typeof body.location === 'string' ? body.location.trim() : '';
  const imageDataUrl = body.imageDataUrl || '';

  if (!imageDataUrl && !description) {
    res.status(400).json({
      error: 'Please provide an incident photograph, a text description, or both.',
    });
    return;
  }

  if (description.length > 4000) {
    res.status(400).json({ error: 'Description must be 4000 characters or fewer.' });
    return;
  }

  if (location.length > 300) {
    res.status(400).json({ error: 'Location must be 300 characters or fewer.' });
    return;
  }

  const imageCheck = validateImageDataUrl(imageDataUrl);
  if (!imageCheck.ok) {
    res.status(imageCheck.status).json({ error: imageCheck.error });
    return;
  }

  const promptParts = [
    'Analyze the following environmental incident submission and produce a structured JSON report.',
    `User-provided location: ${location || 'Not provided (do NOT invent or guess a location)'}`,
    `User-provided description: ${description || 'No text description provided (image-only submission)'}`,
    imageCheck.image
      ? 'An incident photograph is attached. Base visual observations strictly on what is visible in the image.'
      : 'No photograph was provided (text-only submission). Reflect the lack of visual evidence in confidence and uncertainty_notes.',
  ];

  const inputBlocks = [
    {
      type: 'text',
      text: promptParts.join('\n'),
    },
  ];

  if (imageCheck.image) {
    inputBlocks.push({
      type: 'image',
      data: imageCheck.image.base64,
      mime_type: imageCheck.image.mimeType,
    });
  }

  try {
    const ai = createClient(apiKey);
    const interaction = await ai.interactions.create({
      model: GEMINI_MODEL,
      api_version: 'v1beta',
      system_instruction: SYSTEM_INSTRUCTION,
      input: inputBlocks,
      response_format: ANALYSIS_RESPONSE_FORMAT,
      store: false,
    });

    if (interaction?.status && interaction.status !== 'completed') {
      res.status(502).json({
        error: `Gemini analysis did not complete (status: ${interaction.status}).`,
      });
      return;
    }

    const validatedAnalysis = validateAiAnalysisResponse(interaction?.output_text);

    res.status(200).json({
      analysis: validatedAnalysis,
      meta: {
        model: GEMINI_MODEL,
        analyzedAt: new Date().toISOString(),
        verificationStatus: 'Pending Review',
        hasImage: Boolean(imageCheck.image),
        hasDescription: Boolean(description),
      },
    });
  } catch (error) {
    const message = error?.message || 'Gemini analysis request failed.';
    const statusCode =
      error?.status === 401 || error?.status === 403
        ? 502
        : error?.status === 429
          ? 429
          : 502;

    console.error('[/api/analyze] Error:', message);
    res.status(statusCode).json({
      error:
        statusCode === 429
          ? 'Gemini API rate limit reached. Please wait a moment and try again.'
          : message.includes('validation') || message.includes('JSON')
            ? message
            : 'Unable to complete Gemini analysis right now. Verify server configuration and try again.',
    });
  }
  };
}

export default createAnalyzeHandler();
