import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import type { NewsItem, NewsOrigin, NewsResponse, NewsSourceStatus } from './src/types/innova.ts';
import { parseRssFeedXml } from './src/utils/rssParser.ts';
import { AuthStore, toPublicUser, type StoredUserRecord } from './src/server/authStore.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface FeedConfig {
  name: string;
  origin: NewsOrigin;
  url: string;
}

const RSS_FEEDS: FeedConfig[] = [
  {
    name: 'Portafolio Negocios (CO)',
    origin: 'Colombia',
    url: 'https://www.portafolio.co/rss/negocios.xml',
  },
  {
    name: 'Google Noticias Colombia · Innovación y Empresas',
    origin: 'Colombia',
    url: 'https://news.google.com/rss/search?q=empresas+tecnologia+innovacion+Colombia&hl=es-419&gl=CO&ceid=CO:es-419',
  },
  {
    name: 'Google Noticias Colombia · Mercadeo y E-commerce',
    origin: 'Colombia',
    url: 'https://news.google.com/rss/search?q=mercadeo+comercio+electronico+emprendimiento+Colombia&hl=es-419&gl=CO&ceid=CO:es-419',
  },
  {
    name: 'Google Noticias Internacional · IA y Transformación Digital',
    origin: 'Internacional',
    url: 'https://news.google.com/rss/search?q=inteligencia+artificial+empresas+mercadeo+transformacion+digital&hl=es-419&gl=US&ceid=US:es-419',
  },
  {
    name: 'TechCrunch',
    origin: 'Internacional',
    url: 'https://techcrunch.com/feed/',
  },
];

let cachedNews: { data: NewsResponse; expiresAt: number } | null = null;
const CACHE_TTL_MS = 10 * 60 * 1000;

async function fetchSingleFeed(feed: FeedConfig): Promise<{ items: NewsItem[]; status: NewsSourceStatus }> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5500);
  try {
    const response = await fetch(feed.url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'InnovaLabBot/1.0 (+https://innovalab.edu)',
        Accept: 'application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8',
      },
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      return {
        items: [],
        status: {
          name: feed.name,
          origin: feed.origin,
          url: feed.url,
          ok: false,
          count: 0,
          error: `HTTP ${response.status}`,
        },
      };
    }

    const xml = await response.text();
    const parsed = parseRssFeedXml(xml, {
      sourceName: feed.name,
      defaultOrigin: feed.origin,
      maxItems: 10,
    });

    return {
      items: parsed,
      status: {
        name: feed.name,
        origin: feed.origin,
        url: feed.url,
        ok: true,
        count: parsed.length,
      },
    };
  } catch (err) {
    clearTimeout(timeoutId);
    return {
      items: [],
      status: {
        name: feed.name,
        origin: feed.origin,
        url: feed.url,
        ok: false,
        count: 0,
        error: err instanceof Error ? err.message : 'Error de conexión',
      },
    };
  }
}

async function fetchAllVerifiedNews(forceRefresh: boolean): Promise<NewsResponse> {
  if (!forceRefresh && cachedNews && Date.now() < cachedNews.expiresAt) {
    return cachedNews.data;
  }

  const results = await Promise.all(RSS_FEEDS.map((f) => fetchSingleFeed(f)));
  const seenUrls = new Set<string>();
  const combined: NewsItem[] = [];

  for (const res of results) {
    for (const item of res.items) {
      if (!seenUrls.has(item.link)) {
        seenUrls.add(item.link);
        combined.push(item);
      }
    }
  }

  // Prioritize Colombia first, then sort newest first within origin
  combined.sort((a, b) => {
    if (a.origin !== b.origin) {
      return a.origin === 'Colombia' ? -1 : 1;
    }
    return b.timestamp - a.timestamp;
  });

  const payload: NewsResponse = {
    items: combined.slice(0, 36),
    sources: results.map((r) => r.status),
    fetchedAt: new Date().toISOString(),
    hasRecentNews: combined.length > 0,
  };

  cachedNews = {
    data: payload,
    expiresAt: Date.now() + CACHE_TTL_MS,
  };

  return payload;
}

const SESSION_COOKIE_NAME = 'innova_session';
const authStore = new AuthStore();

function parseCookieValue(req: Request, name: string): string | null {
  const header = req.headers.cookie;
  if (!header) return null;
  const pairs = header.split(';');
  for (const part of pairs) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    const key = part.slice(0, eq).trim();
    if (key === name) {
      try {
        return decodeURIComponent(part.slice(eq + 1).trim());
      } catch {
        return null;
      }
    }
  }
  return null;
}

function getRequestToken(req: Request): { token: string | null; viaCookie: boolean } {
  const authHeader = req.headers.authorization;
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    const bearer = authHeader.slice(7).trim();
    if (bearer) return { token: bearer, viaCookie: false };
  }
  const cookieToken = parseCookieValue(req, SESSION_COOKIE_NAME);
  return { token: cookieToken, viaCookie: Boolean(cookieToken) };
}

function isSameOriginOrXhr(req: Request): boolean {
  if (req.headers['x-requested-with'] === 'XMLHttpRequest') {
    return true;
  }
  const origin = req.headers.origin;
  if (!origin) return false;
  try {
    const parsedOrigin = new URL(origin);
    const forwardedHost = req.headers['x-forwarded-host'];
    const expectedHost =
      (Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost) || req.headers.host;
    return Boolean(expectedHost && parsedOrigin.host === expectedHost);
  } catch {
    return false;
  }
}

function setSessionCookie(res: Response, token: string): void {
  res.setHeader(
    'Set-Cookie',
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; Max-Age=${7 * 24 * 60 * 60}; HttpOnly; Secure; SameSite=None; Partitioned`
  );
}

function clearSessionCookie(res: Response): void {
  res.setHeader(
    'Set-Cookie',
    `${SESSION_COOKIE_NAME}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=None; Partitioned`
  );
}

function authenticateRequest(req: Request): { user: StoredUserRecord; viaCookie: boolean } | null {
  const { token, viaCookie } = getRequestToken(req);
  if (!token) return null;
  const user = authStore.verifySessionToken(token);
  if (!user) return null;
  return { user, viaCookie };
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'innova-lab' });
  });

  app.get('/api/auth/me', (req, res) => {
    const auth = authenticateRequest(req);
    if (!auth) {
      res.json({ authenticated: false, user: null });
      return;
    }
    res.json({
      authenticated: true,
      user: toPublicUser(auth.user),
      progress: auth.user.progress ?? null,
    });
  });

  app.post('/api/auth/register', (req, res) => {
    if (!isSameOriginOrXhr(req)) {
      res.status(403).json({ error: 'Solicitud no autorizada.' });
      return;
    }
    const body = req.body ?? {};
    const result = authStore.registerUser({
      email: typeof body.email === 'string' ? body.email : '',
      password: typeof body.password === 'string' ? body.password : '',
      displayName: typeof body.displayName === 'string' ? body.displayName : '',
      recoveryPhrase: typeof body.recoveryPhrase === 'string' ? body.recoveryPhrase : '',
      initialProgress: body.initialProgress,
    });
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    setSessionCookie(res, result.token);
    res.status(201).json({
      user: result.user,
      token: result.token,
      progress: result.progress ?? null,
    });
  });

  app.post('/api/auth/login', (req, res) => {
    if (!isSameOriginOrXhr(req)) {
      res.status(403).json({ error: 'Solicitud no autorizada.' });
      return;
    }
    const body = req.body ?? {};
    const result = authStore.loginUser({
      email: typeof body.email === 'string' ? body.email : '',
      password: typeof body.password === 'string' ? body.password : '',
      rateKey: `${req.ip || 'local'}:${typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''}`,
    });
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    setSessionCookie(res, result.token);
    res.json({
      user: result.user,
      token: result.token,
      progress: result.progress ?? null,
    });
  });

  app.post('/api/auth/recover', (req, res) => {
    if (!isSameOriginOrXhr(req)) {
      res.status(403).json({ error: 'Solicitud no autorizada.' });
      return;
    }
    const body = req.body ?? {};
    const result = authStore.recoverPassword({
      email: typeof body.email === 'string' ? body.email : '',
      recoveryPhrase: typeof body.recoveryPhrase === 'string' ? body.recoveryPhrase : '',
      newPassword: typeof body.newPassword === 'string' ? body.newPassword : '',
      rateKey: `${req.ip || 'local'}:${typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''}`,
    });
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    clearSessionCookie(res);
    res.json({ ok: true, message: result.message });
  });

  app.post('/api/auth/logout', (req, res) => {
    if (!isSameOriginOrXhr(req)) {
      res.status(403).json({ error: 'Solicitud no autorizada.' });
      return;
    }
    clearSessionCookie(res);
    res.json({ ok: true });
  });

  app.put('/api/auth/progress', (req, res) => {
    if (!isSameOriginOrXhr(req)) {
      res.status(403).json({ error: 'Solicitud no autorizada.' });
      return;
    }
    const auth = authenticateRequest(req);
    if (!auth) {
      res.status(401).json({ error: 'Sesión no iniciada.' });
      return;
    }
    const updated = authStore.updateUserProgress(auth.user.id, req.body?.progress);
    if (!updated) {
      res.status(400).json({ error: 'Datos de progreso inválidos.' });
      return;
    }
    res.json({ ok: true, progress: updated });
  });

  app.get('/api/news', async (req, res) => {
    try {
      const forceRefresh = req.query.refresh === '1';
      const data = await fetchAllVerifiedNews(forceRefresh);
      res.json(data);
    } catch (error) {
      res.status(500).json({
        items: [],
        sources: RSS_FEEDS.map((f) => ({
          name: f.name,
          origin: f.origin,
          url: f.url,
          ok: false,
          count: 0,
          error: error instanceof Error ? error.message : 'Error al consultar fuentes RSS',
        })),
        fetchedAt: new Date().toISOString(),
        hasRecentNews: false,
      });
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
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`INNOVA LAB server running on http://0.0.0.0:${port}`);
  });
}

startServer();
