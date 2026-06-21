import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { AiService } from './ai.service';

// Load .env relative to the server folder or from root
dotenv.config({ path: '../.env' });
dotenv.config(); // fallback

const app = express();
const PORT = process.env.PORT || 3001;
const NODE_ENV = process.env.NODE_ENV || 'development';

// ── CORS ────────────────────────────────────────────────────────────────────
// Build an allowed-origin whitelist:
//   • Always allow localhost during development.
//   • In production, read FRONTEND_URL (comma-separated) set on Render.
//   • All other origins are rejected with a CORS error.
const buildAllowedOrigins = (): string[] => {
  const origins: Set<string> = new Set();

  // Always allow local dev origins
  origins.add('http://localhost:5173');
  origins.add('http://localhost:3000');

  // Read FRONTEND_URL env var (comma-separated list of production origins)
  const frontendUrl = process.env.FRONTEND_URL || '';
  frontendUrl
    .split(',')
    .map((url) => url.trim())
    .filter(Boolean)
    .forEach((url) => origins.add(url));

  return Array.from(origins);
};

const allowedOrigins = buildAllowedOrigins();

console.log(`[CORS] Allowed origins (${NODE_ENV}):`, allowedOrigins);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow server-to-server requests (e.g., Render health checks) with no Origin header
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.warn(`[CORS] Blocked origin: ${origin}`);
        callback(new Error(`CORS: Origin '${origin}' is not allowed.`));
      }
    },
    credentials: true, // Required for Supabase auth cookies / Authorization headers
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json());

// ── Routes ──────────────────────────────────────────────────────────────────

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', env: NODE_ENV, timestamp: new Date().toISOString() });
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message, context } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const responseText = await AiService.generateCoachResponse(message, context || {});

    res.json({ reply: responseText });
  } catch (error: unknown) {
    const err = error instanceof Error ? error : new Error(String(error));
    console.error('[/api/chat]', err);
    res.status(500).json({ error: err.message || 'Internal Server Error' });
  }
});

app.post('/api/audit', async (req, res) => {
  try {
    const { context } = req.body;

    if (!context) {
      return res.status(400).json({ error: 'Context is required' });
    }

    const responseText = await AiService.generateCarbonAudit(context);

    res.json({ reply: responseText });
  } catch (error: unknown) {
    const err = error instanceof Error ? error : new Error(String(error));
    console.error('[/api/audit]', err);
    res.status(500).json({ error: err.message || 'Internal Server Error' });
  }
});

// ── Start ────────────────────────────────────────────────────────────────────
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`ECOQUEST API Server running on http://localhost:${PORT}`);
  });
}

export { app };
