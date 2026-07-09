import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

// Load variables from .env
dotenv.config();

const ROOT = process.cwd();
const PORT = 3000;

// Lazy initialize Gemini API client to prevent crash if key is missing on startup
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not set. Please set it in Settings.');
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Route: AI-powered Prioritization & Suggestions with low-latency gemini-3.1-flash-lite
  app.post('/api/gemini/analyze-task', async (req, res) => {
    try {
      const { task } = req.body;
      if (!task || !task.name) {
        res.status(400).json({ error: 'La tarea o el nombre de la tarea no fue proporcionado.' });
        return;
      }

      const client = getAIClient();

      const prompt = `Analiza la siguiente tarea repetitiva del negocio para estimar sus puntajes de priorización (en escala del 1 al 5) según la metodología M.A.P.A.™ y determinar rigurosamente si es apta para la automatización o si requiere criterio y empatía humana insustituible.

Regla especial de clasificación de tareas no automatizables:
- Si la tarea involucra planificación estratégica, toma de decisiones humanas directas que requieran juicio de alto nivel, creatividad conceptual profunda (como pensar o diseñar logotipos), empatía calurosa, coaching o contacto de alta confianza con personas (ejemplos claros: "Reunión estratégica con el directorio", "Diseño de logotipo creativo", "Sesión de coaching uno a uno con socio", "Negociar conflicto laboral", "Consulta médica integral"), debes marcar obligatoriamente "isAutomatizable" como false y argumentar en "nonAutomatizableReason" por qué es un riesgo delegarlo a un software.

Tarea a analizar:
- Nombre: "${task.name}"
- Área/Sector: "${task.area || 'General'}"
- Frecuencia semanal estimada: ${task.frequency || 5} veces por semana
- Minutos requeridos por vez: ${task.minutesPerTime || 30} minutos
- Responsable actual: "${task.responsible || 'Equipo'}"
- Nivel de dolor declarado (1 al 5): ${task.pain || 3}

Por favor, evalúa:
1. Impacto (1 a 5, donde 5 es muy alto impacto por tiempo recuperado semanal)
2. Frecuencia (1 a 5, de ocasional a constante diaria)
3. Dolor (1 a 5, estrés/fricción operativa actual)
4. Facilidad (1 a 5, donde 5 es súper fácil/herramientas estándar no-code y 1 requiere desarrollo complejo)
5. Riesgo Bajo (1 a 5, donde 5 es nulo riesgo si falla y se revierte a manual, 1 es catastrófico)

Devuelve tu respuesta en un formato JSON estrictamente estructurado de la siguiente manera:
{
  "isAutomatizable": boolean,
  "nonAutomatizableReason": "Explicación clara de por qué requiere criterio humano directo, creatividad o estrategia, y por qué NO conviene automatizar completamente (o campo vacío si sí es una tarea apta para automatizar)",
  "scores": {
    "impactScore": número del 1 al 5,
    "frequencyScore": número del 1 al 5,
    "painScore": número del 1 al 5,
    "facilityScore": número del 1 al 5,
    "riskScore": número del 1 al 5
  },
  "rationale": {
    "impact": "Explicación breve del porqué de este impacto.",
    "facility": "Explicación breve de por qué se considera fácil o compleja.",
    "risk": "Explicación breve del riesgo operacional."
  },
  "actionPlan": "Plan paso a paso corto e inteligente para automatizar o delegar esta actividad de inmediato usando herramientas modernas de IA o NoCode (Zapier, Make, etc.). Sé claro, conciso y accionable."
}

Devuelve SOLAMENTE el JSON válido. No incluyas explicaciones previas ni bloques de formato markdown markdown adicionales fuera del contenido JSON.`;

      const response = await client.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.1,
        }
      });

      const text = response.text || '{}';
      const cleanJsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const resultObj = JSON.parse(cleanJsonStr);

      res.json(resultObj);
    } catch (err: any) {
      console.error('Error in /api/gemini/analyze-task:', err);
      res.status(500).json({ error: err.message || 'Error analizando la tarea en el servidor.' });
    }
  });

  // API Route: Healthcheck
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Vite development middleware vs production static files
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(ROOT, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Fullstack Server] Running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal Server Error:', err);
});
