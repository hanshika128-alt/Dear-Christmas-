import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { createServer as createViteServer } from 'vite';

const PORT = 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const GIFTS_FILE = path.join(DATA_DIR, 'gifts.json');

interface GiftRecord {
  id: string;
  createdAt: string;
  [key: string]: unknown;
}

function ensureDataStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(GIFTS_FILE)) {
    fs.writeFileSync(GIFTS_FILE, JSON.stringify({}), 'utf-8');
  }
}

function readGiftsMap(): Record<string, GiftRecord> {
  ensureDataStore();
  try {
    const raw = fs.readFileSync(GIFTS_FILE, 'utf-8');
    return JSON.parse(raw) as Record<string, GiftRecord>;
  } catch {
    return {};
  }
}

function writeGiftsMap(map: Record<string, GiftRecord>) {
  ensureDataStore();
  fs.writeFileSync(GIFTS_FILE, JSON.stringify(map, null, 2), 'utf-8');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Create a persistent shareable gift link
  app.post('/api/gifts', (req, res) => {
    const payload = req.body as Record<string, unknown> | undefined;
    if (!payload || !payload.letter || !payload.bouquet || !payload.envelope) {
      res.status(400).json({ error: 'Gift payload must include letter, bouquet, and envelope.' });
      return;
    }

    const id = `dc-${crypto.randomBytes(4).toString('hex')}`;
    const gifts = readGiftsMap();
    const record: GiftRecord = {
      ...payload,
      id,
      createdAt: new Date().toISOString(),
    };
    gifts[id] = record;
    writeGiftsMap(gifts);

    res.status(201).json({ id });
  });

  // Retrieve a shared gift by ID
  app.get('/api/gifts/:id', (req, res) => {
    const id = req.params.id;
    if (!id || !/^[a-zA-Z0-9_-]{3,40}$/.test(id)) {
      res.status(400).json({ error: 'Invalid gift ID.' });
      return;
    }

    const gifts = readGiftsMap();
    const found = gifts[id];
    if (!found) {
      res.status(404).json({ error: 'Gift not found.' });
      return;
    }

    res.json(found);
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Dear Christmas server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
