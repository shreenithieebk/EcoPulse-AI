import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const MAX_REQUEST_BODY_BYTES = 8 * 1024 * 1024; // 8 MB JSON limit for base64 image + text

/**
 * Local dev middleware so `/api/analyze` runs strictly on the Node.js server
 * during `npm run dev` without exposing GEMINI_API_KEY to the browser bundle.
 */
function localApiPlugin() {
  return {
    name: 'ecopulse-local-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith('/api/')) {
          return next();
        }

        const route = req.url.split('?')[0];
        if (route !== '/api/analyze') {
          res.statusCode = 404;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'API route not found' }));
          return;
        }

        // Load non-VITE environment variables strictly on the server side
        const env = loadEnv(server.config.mode, process.cwd(), '');
        if (env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY) {
          process.env.GEMINI_API_KEY = env.GEMINI_API_KEY;
        }

        res.status = (code) => {
          res.statusCode = code;
          return res;
        };
        res.json = (payload) => {
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(payload));
        };

        try {
          if (req.method === 'POST') {
            const chunks = [];
            let totalBytes = 0;
            for await (const chunk of req) {
              totalBytes += chunk.length;
              if (totalBytes > MAX_REQUEST_BODY_BYTES) {
                res.status(413).json({
                  error: 'Request payload too large. Maximum image size is 5 MB.',
                });
                return;
              }
              chunks.push(chunk);
            }
            const raw = Buffer.concat(chunks).toString('utf8');
            try {
              req.body = raw ? JSON.parse(raw) : {};
            } catch {
              res.status(400).json({ error: 'Invalid JSON request body.' });
              return;
            }
          }

          const mod = await server.ssrLoadModule('/api/analyze.js');
          await mod.default(req, res);
        } catch (error) {
          console.error('[ecopulse-local-api] Error:', error);
          if (!res.writableEnded) {
            res.status(500).json({
              error: 'Internal server error while processing analysis request.',
            });
          }
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApiPlugin()],
});
