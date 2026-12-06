import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateAiAnalysisResponse,
  validateImageDataUrl,
} from '../api/analyze.js';

const validAnalysis = {
  category: 'Plastic Pollution',
  description: 'Plastic waste beside a drain.',
  severity: 'High',
  confidence: 84,
  recommended_actions: [
    {
      title: 'Notify the municipal team',
      priority: 'Short-term',
      department: 'Solid Waste Management',
    },
  ],
  environmental_impact: 'Plastic may enter nearby waterways.',
  uncertainty_notes: 'The location has not been independently verified.',
};

test('allows a report with no image', () => {
  assert.deepEqual(validateImageDataUrl(''), { ok: true, image: null });
});

test('rejects unsupported image types', () => {
  const result = validateImageDataUrl('data:image/gif;base64,AAAA');
  assert.equal(result.ok, false);
  assert.match(result.error, /unsupported image type/i);
});

test('rejects image data with the wrong file signature', () => {
  const base64 = Buffer.from('definitely not an image').toString('base64');
  const result = validateImageDataUrl(`data:image/png;base64,${base64}`);
  assert.equal(result.ok, false);
  assert.match(result.error, /signature/i);
});

test('accepts image data with a PNG signature', () => {
  const pngHeader = Buffer.from([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0,
  ]);
  const result = validateImageDataUrl(
    `data:image/png;base64,${pngHeader.toString('base64')}`,
  );
  assert.equal(result.ok, true);
  assert.equal(result.image.mimeType, 'image/png');
});

test('accepts a valid analysis and rounds confidence', () => {
  const result = validateAiAnalysisResponse(
    JSON.stringify({ ...validAnalysis, confidence: 84.6 }),
  );
  assert.equal(result.confidence, 85);
  assert.equal(result.category, 'Plastic Pollution');
});

test('rejects malformed AI JSON', () => {
  assert.throws(
    () => validateAiAnalysisResponse('{not JSON}'),
    /invalid JSON/i,
  );
});

test('rejects an unknown category', () => {
  assert.throws(
    () =>
      validateAiAnalysisResponse(
        JSON.stringify({ ...validAnalysis, category: 'Unknown Category' }),
      ),
    /invalid AI category/i,
  );
});