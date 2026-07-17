import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp, FIREBASE_AUTH_CSP_DIRECTIVES } from '../../server';

const app = createApp();

describe('HTTP security boundary', () => {
  it('keeps Firebase Google sign-in origins in the production CSP allow-list', () => {
    expect(FIREBASE_AUTH_CSP_DIRECTIVES.scriptSrc).toContain('https://apis.google.com');
    expect(FIREBASE_AUTH_CSP_DIRECTIVES.connectSrc).toContain('https://identitytoolkit.googleapis.com');
    expect(FIREBASE_AUTH_CSP_DIRECTIVES.frameSrc).toContain('https://accounts.google.com');
  });

  it('exposes a minimal health response', async () => {
    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body.status).toBe('ok');
    expect(response.body).not.toHaveProperty('env');
  });

  it('rejects malformed task input before calling Gemini', async () => {
    const response = await request(app)
      .post('/api/gemini/analyze-task')
      .send({ task: { name: '' } });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'La tarea contiene datos inválidos.' });
  });

  it('does not expose provider configuration errors', async () => {
    const response = await request(app)
      .post('/api/gemini/analyze-task')
      .send({ task: { name: 'Responder consultas frecuentes' } });

    expect(response.status).toBe(502);
    expect(response.body).toEqual({ error: 'No fue posible completar el análisis IA.' });
  });
});
