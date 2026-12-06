# EcoPulse AI

**From environmental problems to environmental action.**

Built for the **PromptWars x UDTech India AI Innovation Hackathon**, EcoPulse AI is an environmental intelligence platform that turns unstructured field photographs, text descriptions, and (in Stage 2) voice recordings into structured incident reports and actionable civic recommendations.

## Tech Stack

- **Frontend:** React 18, Vite, JavaScript
- **Styling:** Tailwind CSS v4
- **Charts:** Recharts
- **Icons:** Lucide React
- **AI Integration:** Gemini API through the secure server-side `/api/analyze` endpoint; the API key stays outside the browser bundle.

## Pages Implemented

1. **Dashboard** — Environmental KPIs (Total, Verified, Resolved, Active Hotspots), Recharts category & status charts, active hotspot list, and recent incident reports.
2. **Report an Issue** — Drag-and-drop image upload with instant preview, text description, location input, validation error states, loading state, and `localStorage` persistence with live Gemini analysis through the server-side endpoint.
3. **AI Analysis** — Structured view of issue category, description, severity classification, AI confidence indicator, recommended actions, verification status updates, and a municipal complaint draft generator (copy & `.txt` download).
4. **Report History** — Persistent `localStorage` archive with search, category filter, status filter, detail modal, and demo data reset.
5. **About** — Overview of the environmental problem, 3-stage workflow, and societal impact.

## Running Locally

```bash
cd "C:\Users\Shree Nithiee\projects\EcoPulse AI"
npm install
npm run dev
```

Then open the local Vite URL printed in the terminal (typically `http://localhost:5173`).

## Production Build Check

```bash
npm run build
```

## Testing

- `npm test` — runs 7 automated checks for image and AI-response validation.
- `npm run build` — builds the production app.

### Build
- `npm run build` — passed.

### Manual checks
- Submitted a photo to the deployed app — passed.
- Confirmed the analysis displays its category, severity, confidence, and recommended actions.