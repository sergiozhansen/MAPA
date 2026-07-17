import cors from 'cors';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { GoogleGenAI } from '@google/genai';
import { getAuth as getAdminAuth } from 'firebase-admin/auth';
import { getApps, initializeApp } from 'firebase-admin/app';
import pino from 'pino';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import { z } from 'zod';

dotenv.config();

const logger = pino({
  level: process.env.LOG_LEVEL || (process.env.NODE_ENV === 'production' ? 'info' : 'warn'),
  redact: ['req.headers.authorization', 'req.headers.cookie', '*.email', '*.prompt', '*.task'],
});

const ROOT = process.cwd();
const PORT = Number(process.env.PORT || 3000);
const NODE_ENV = process.env.NODE_ENV || 'development';
const REQUIRE_AUTH = NODE_ENV === 'production' || process.env.REQUIRE_AUTH === 'true';
const AI_TIMEOUT_MS = Number(process.env.AI_TIMEOUT_MS || 20_000);

// Firebase Google sign-in loads these origins before opening the OAuth popup.
// Keep the allow-list explicit so CSP changes cannot silently break authentication.
export const FIREBASE_AUTH_CSP_DIRECTIVES = {
  scriptSrc: ["'self'", 'https://apis.google.com', 'https://www.gstatic.com'],
  connectSrc: [
    "'self'",
    'https://*.googleapis.com',
    'https://securetoken.googleapis.com',
    'https://identitytoolkit.googleapis.com',
  ],
  frameSrc: ["'self'", 'https://*.firebaseapp.com', 'https://accounts.google.com'],
} as const;

const taskInputSchema = z.object({
  task: z.object({
    name: z.string().trim().min(1).max(256),
    area: z.string().trim().max(128).optional().default('General'),
    frequency: z.coerce.number().finite().min(0).max(10_000).optional().default(5),
    minutesPerTime: z.coerce.number().finite().min(0).max(1_440).optional().default(30),
    responsible: z.string().trim().max(128).optional().default('Equipo'),
    pain: z.coerce.number().finite().int().min(1).max(5).optional().default(3),
  }),
});

const analysisSchema = z.object({
  isAutomatizable: z.boolean(),
  nonAutomatizableReason: z.string().max(4_000),
  scores: z.object({
    impactScore: z.number().int().min(1).max(5),
    frequencyScore: z.number().int().min(1).max(5),
    painScore: z.number().int().min(1).max(5),
    facilityScore: z.number().int().min(1).max(5),
    riskScore: z.number().int().min(1).max(5),
  }),
  rationale: z.object({
    impact: z.string().max(2_000),
    facility: z.string().max(2_000),
    risk: z.string().max(2_000),
  }),
  actionPlan: z.string().max(4_000),
});

type AuthenticatedRequest = Request & { firebaseUser?: { uid: string; email?: string } };

let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error('AI provider is not configured');
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

function getFirebaseAuth() {
  if (getApps().length === 0) initializeApp();
  return getAdminAuth();
}

async function requireFirebaseAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const header = req.header('authorization');
  const token = header?.startsWith('Bearer ') ? header.slice('Bearer '.length).trim() : '';

  if (!token) {
    if (REQUIRE_AUTH) {
      res.status(401).json({ error: 'Autenticación requerida.' });
      return;
    }
    next();
    return;
  }

  try {
    const decoded = await getFirebaseAuth().verifyIdToken(token);
    req.firebaseUser = { uid: decoded.uid, email: decoded.email };
    next();
  } catch (error) {
    logger.warn({ err: error }, 'Invalid Firebase token');
    res.status(401).json({ error: 'Sesión inválida o expirada.' });
  }
}

function cleanModelJson(text: string): unknown {
  const cleaned = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  return JSON.parse(cleaned);
}

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(helmet({
    // Vite injects a development refresh preamble and websocket client.
    // Keep CSP strict for the deployed static build while allowing local HMR.
    ...(NODE_ENV === 'production' ? {
      contentSecurityPolicy: {
        directives: FIREBASE_AUTH_CSP_DIRECTIVES,
      },
    } : { contentSecurityPolicy: false }),
  }));
  app.use(express.json({ limit: '32kb', strict: true }));

  const allowedOrigins = [process.env.APP_URL, 'http://localhost:3000', 'http://127.0.0.1:3000']
    .filter((origin): origin is string => Boolean(origin));
  app.use(cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) callback(null, true);
      else callback(new Error('Origin not allowed'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
  }));

  const aiLimiter = rateLimit({
    windowMs: 60_000,
    limit: NODE_ENV === 'test' ? 1_000 : 10,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Límite de solicitudes alcanzado. Intenta nuevamente en un minuto.' },
  });

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  app.post('/api/gemini/analyze-task', aiLimiter, requireFirebaseAuth, async (req: AuthenticatedRequest, res) => {
    const parsedInput = taskInputSchema.safeParse(req.body);
    if (!parsedInput.success) {
      res.status(400).json({ error: 'La tarea contiene datos inválidos.' });
      return;
    }

    const { task } = parsedInput.data;
    const prompt = `Analiza la siguiente tarea repetitiva del negocio para estimar sus puntajes de priorización (en escala del 1 al 5) según la metodología M.A.P.A.™ y determinar rigurosamente si es apta para la automatización o si requiere criterio y empatía humana insustituible.

Regla especial de clasificación de tareas no automatizables:
- Si la tarea involucra planificación estratégica, toma de decisiones humanas directas que requieran juicio de alto nivel, creatividad conceptual profunda, empatía calurosa, coaching o contacto de alta confianza con personas, debes marcar obligatoriamente "isAutomatizable" como false y explicar el riesgo.

Tarea a analizar:
- Nombre: ${JSON.stringify(task.name)}
- Área/Sector: ${JSON.stringify(task.area)}
- Frecuencia semanal estimada: ${task.frequency}
- Minutos requeridos por vez: ${task.minutesPerTime}
- Responsable actual: ${JSON.stringify(task.responsible)}
- Nivel de dolor declarado (1 al 5): ${task.pain}

Devuelve SOLAMENTE un objeto JSON con isAutomatizable, nonAutomatizableReason, scores (impactScore, frequencyScore, painScore, facilityScore, riskScore), rationale (impact, facility, risk) y actionPlan. Todos los scores deben ser enteros entre 1 y 5.`;

    try {
      const responsePromise = getAIClient().models.generateContent({
        model: process.env.GEMINI_MODEL || 'gemini-3.1-flash-lite',
        contents: prompt,
        config: { responseMimeType: 'application/json', temperature: 0.1 },
      });
      const response = await Promise.race([
        responsePromise,
        new Promise<never>((_, reject) => setTimeout(() => reject(new Error('AI_TIMEOUT')), AI_TIMEOUT_MS)),
      ]);
      const result = analysisSchema.safeParse(cleanModelJson(response.text || '{}'));
      if (!result.success) {
        logger.error({ issues: result.error.issues }, 'Gemini returned invalid structured output');
        res.status(502).json({ error: 'El proveedor IA devolvió una respuesta inválida.' });
        return;
      }
      res.json(result.data);
    } catch (error) {
      const code = error instanceof Error ? error.message : 'unknown';
      logger.error({ code, uid: req.firebaseUser?.uid }, 'Gemini analysis failed');
      res.status(code === 'AI_TIMEOUT' ? 504 : 502).json({ error: 'No fue posible completar el análisis IA.' });
    }
  });

  app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (error instanceof SyntaxError) {
      res.status(400).json({ error: 'JSON inválido.' });
      return;
    }
    logger.error({ err: error }, 'Unhandled HTTP error');
    res.status(500).json({ error: 'Error interno del servidor.' });
  });

  return app;
}

async function startServer() {
  if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65_535) throw new Error('PORT inválido');
  if (NODE_ENV === 'production' && !process.env.APP_URL) throw new Error('APP_URL es requerido en producción');

  const app = createApp();
  if (NODE_ENV !== 'production') {
    const vite = await createViteServer({ server: { middlewareMode: true }, appType: 'spa' });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(ROOT, 'dist');
    const pageLimiter = rateLimit({
      windowMs: 60_000,
      limit: 300,
      standardHeaders: 'draft-7',
      legacyHeaders: false,
    });
    app.use(express.static(distPath, { maxAge: '1h', index: 'index.html' }));
    app.get('*', pageLimiter, (_req, res) => res.sendFile(path.join(distPath, 'index.html')));
  }

  app.listen(PORT, '0.0.0.0', () => logger.info({ port: PORT, env: NODE_ENV }, 'Mapa IA server started'));
}

if (NODE_ENV !== 'test') {
  startServer().catch((error) => {
    logger.fatal({ err: error }, 'Fatal server error');
    process.exitCode = 1;
  });
}
