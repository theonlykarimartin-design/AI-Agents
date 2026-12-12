import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { generateWeekendItinerary, refineWeekendItinerary } from './server/gemini.ts';
import type { TripPreferences, WeekendItinerary } from './src/types/itinerary.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/itinerary/generate', async (req, res) => {
    try {
      const prefs = req.body as TripPreferences;
      if (!prefs || !prefs.originCity || !prefs.region || !prefs.dog) {
        res.status(400).json({ error: 'Missing required trip preferences or dog profile.' });
        return;
      }
      const itinerary = await generateWeekendItinerary(prefs);
      res.json({ itinerary });
    } catch (err) {
      console.error('Error generating itinerary:', err);
      const message =
        err instanceof Error ? err.message : 'Unable to generate itinerary right now.';
      const status = message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID')
        ? 403
        : message.includes('RESOURCE_EXHAUSTED')
        ? 429
        : 500;
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/itinerary/refine', async (req, res) => {
    try {
      const { itinerary, instruction } = req.body as {
        itinerary?: WeekendItinerary;
        instruction?: string;
      };
      if (!itinerary || !instruction || !instruction.trim()) {
        res.status(400).json({ error: 'Both an existing itinerary and a refinement instruction are required.' });
        return;
      }
      const updated = await refineWeekendItinerary(itinerary, instruction.trim());
      res.json({ itinerary: updated });
    } catch (err) {
      console.error('Error refining itinerary:', err);
      const message =
        err instanceof Error ? err.message : 'Unable to refine itinerary right now.';
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
