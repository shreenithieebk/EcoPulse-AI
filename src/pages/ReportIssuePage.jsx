import { useState, useRef } from 'react';
import {
  UploadCloud,
  Image as ImageIcon,
  MapPin,
  Sparkles,
  Loader2,
  AlertCircle,
  CheckCircle2,
  X,
  ArrowRight,
  Mic,
} from 'lucide-react';
import { processUploadedImage } from '../utils/imageHelper';
import { analyzeIncidentWithGemini } from '../services/geminiService';

export default function ReportIssuePage({ onAddReport, onOpenAnalysis, onNavigate }) {
  const fileInputRef = useRef(null);

  const [imagePreview, setImagePreview] = useState('');
  const [imageMeta, setImageMeta] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');

  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submissionResult, setSubmissionResult] = useState(null);

  const handleImageFile = async (file) => {
    setErrorMessage('');
    try {
      const processed = await processUploadedImage(file);
      setImagePreview(processed.dataUrl);
      setImageMeta({
        name: processed.fileName,
        size: processed.fileSizeLabel,
      });
    } catch (err) {
      setErrorMessage(err.message || 'Unable to load image preview.');
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageFile(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleImageFile(file);
    }
  };

  const handleClearImage = () => {
    setImagePreview('');
    setImageMeta(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSubmissionResult(null);

    const hasImage = Boolean(imagePreview);
    const trimmedDesc = description.trim();
    const trimmedLoc = location.trim();

    if (!hasImage && (!trimmedDesc || trimmedDesc.length < 10)) {
      setErrorMessage(
        'Please upload an incident photograph or provide a text description (at least 10 characters).'
      );
      return;
    }

    setIsAnalyzing(true);
    try {
      const { analysis, meta } = await analyzeIncidentWithGemini({
        imageDataUrl: imagePreview,
        description: trimmedDesc,
        location: trimmedLoc,
      });

      const generatedId = `ECO-${Date.now().toString().slice(-6)}`;
      const fallbackHeadline = trimmedDesc
        ? trimmedDesc.slice(0, 58) + (trimmedDesc.length > 58 ? '...' : '')
        : `${analysis.category}${trimmedLoc ? ` — ${trimmedLoc.split(',')[0].trim()}` : ''}`;

      const newReport = {
        id: generatedId,
        isDemoData: false,
        isAiAnalyzed: true,
        title: title.trim() || fallbackHeadline,
        category: analysis.category,
        description:
          trimmedDesc || 'No text description provided (image-only submission).',
        aiSummary: analysis.description,
        environmentalImpact: analysis.environmental_impact,
        uncertaintyNotes: analysis.uncertainty_notes,
        location: trimmedLoc || 'Location not provided',
        hotspotZone: trimmedLoc ? trimmedLoc.split(',')[0].trim() : '',
        createdAt: meta?.analyzedAt || new Date().toISOString(),
        severity: analysis.severity,
        confidence: analysis.confidence,
        // AI triage is preliminary and never independently verified
        status: 'Pending Review',
        sourceType:
          hasImage && trimmedDesc
            ? 'Photo + Text'
            : hasImage
              ? 'Photo Only'
              : 'Text Only',
        imageUrl: imagePreview,
        recommendedActions: analysis.recommended_actions.map((action, index) => ({
          id: `act-${index + 1}`,
          title: action.title,
          priority: action.priority,
          department: action.department,
        })),
        modelUsed: meta?.model || 'gemini-4-hydrogen',
      };

      const saveOutcome = onAddReport(newReport);
      if (saveOutcome?.error) {
        setErrorMessage(saveOutcome.error);
        return;
      }

      setSubmissionResult({
        report: saveOutcome?.savedReport || newReport,
        message: `Gemini classified this submission as "${analysis.category}" (${analysis.severity} severity, ${analysis.confidence}% confidence) and saved it for review.`,
        warning: saveOutcome?.warning || '',
      });

      // Reset form fields after successful analysis and local persistence
      setTitle('');
      setDescription('');
      setLocation('');
      handleClearImage();
    } catch (err) {
      setErrorMessage(
        err.message || 'Unable to analyze the incident with Gemini right now.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Page Header */}
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/80 px-3 py-1 text-xs font-semibold text-emerald-900">
          Multimodal Incident Intake
        </span>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Report an Environmental Issue
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Upload field photographs and describe what you observed. Submitted incidents are stored
          locally and queued for Gemini multimodal structuring.
        </p>
      </div>

      {/* Error State Banner */}
      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3.5 text-sm text-rose-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
          <div className="flex-1">
            <p className="font-semibold">Unable to process submission</p>
            <p className="mt-0.5 text-xs text-rose-800">{errorMessage}</p>
          </div>
          <button
            type="button"
            onClick={() => setErrorMessage('')}
            className="rounded-lg p-1 text-rose-500 hover:bg-rose-100"
            aria-label="Dismiss error"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Placeholder Interaction Success / Integration Notice */}
      {submissionResult && (
        <div className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-xs">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">
                  Gemini Analysis Complete ({submissionResult.report.id})
                </h3>
                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 ring-1 ring-inset ring-amber-600/20">
                  {submissionResult.report.status}
                </span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {submissionResult.message}
              </p>
              {submissionResult.warning && (
                <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
                  {submissionResult.warning}
                </p>
              )}

              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenAnalysis(submissionResult.report.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#064e3b] px-4 py-2 text-xs font-semibold text-white hover:bg-[#052e16]"
                >
                  Open in AI Analysis
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('history')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  View Report History
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Form Card */}
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8"
      >
        {/* Image Upload & Live Preview */}
        <div>
          <label className="block text-sm font-semibold text-slate-900">
            Incident Photograph
          </label>
          <p className="mt-0.5 text-xs text-slate-500">
            Upload a clear photo of garbage dumping, plastic accumulation, overflowing bins, or water
            pollution (JPG, PNG, or WebP up to 5 MB).
          </p>

          {!imagePreview ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`mt-3 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${
                isDragging
                  ? 'border-emerald-500 bg-emerald-50/70'
                  : 'border-slate-300 bg-[#f8faf9] hover:border-emerald-400 hover:bg-emerald-50/40'
              }`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <UploadCloud className="h-6 w-6" />
              </div>
              <p className="mt-3 text-sm font-semibold text-slate-800">
                Click to upload or drag and drop an image
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Instant local preview • Optimized automatically for browser storage
              </p>
            </div>
          ) : (
            <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Uploaded environmental incident preview"
                  className="max-h-80 w-full object-cover"
                />
                <button
                  type="button"
                  onClick={handleClearImage}
                  className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-xl bg-slate-900/75 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-xs hover:bg-slate-900"
                >
                  <X className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600">
                <div className="flex items-center gap-2 truncate">
                  <ImageIcon className="h-4 w-4 shrink-0 text-emerald-700" />
                  <span className="truncate font-medium">{imageMeta?.name}</span>
                </div>
                <span className="shrink-0 font-mono text-slate-500">{imageMeta?.size}</span>
              </div>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {/* Optional Short Title */}
        <div>
          <label htmlFor="issue-title" className="block text-sm font-semibold text-slate-900">
            Short Headline <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input
            id="issue-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Overflowing market bins near main bus shelter"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
          />
        </div>

        {/* Description Input */}
        <div>
          <label htmlFor="issue-description" className="block text-sm font-semibold text-slate-900">
            Text Description{' '}
            <span className="font-normal text-slate-400">
              (required if no photo is uploaded)
            </span>
          </label>
          <textarea
            id="issue-description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the waste or pollution problem, approximate scale, nearby waterbodies/drains, and any immediate hazards..."
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
          />
          <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500">
            <span>Upload a photo, enter field notes, or provide both for multimodal triage.</span>
            <span className="tabular-nums">{description.trim().length} chars</span>
          </div>
        </div>

        {/* Location Input */}
        <div>
          <label htmlFor="issue-location" className="block text-sm font-semibold text-slate-900">
            Location <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <div className="relative mt-2">
            <MapPin className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-emerald-700" />
            <input
              id="issue-location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Sector 14 Market Drain, Gurugram or Canal Bank Road, Ward 172"
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
            />
          </div>
        </div>

        {/* Voice Note Roadmapped Indicator */}
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
          <Mic className="h-4 w-4 shrink-0 text-emerald-700" />
          <span>
            <strong>Multimodal Pipeline:</strong> Image and text analysis are powered by Gemini on
            the server; voice recording intake remains planned for a future iteration.
          </span>
        </div>

        {/* Submit Action */}
        <div className="flex flex-col items-stretch justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            Analyzed securely via server-side Gemini API • Stored in local history.
          </p>
          <button
            type="submit"
            disabled={isAnalyzing}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing with Gemini...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Analyze with Gemini
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
