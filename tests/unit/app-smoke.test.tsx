// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../../src/lib/useFirebaseSync', () => ({
  useFirebaseSync: () => ({
    user: null,
    authLoading: false,
    syncing: false,
    errorStatus: null,
    loginWithGoogle: vi.fn(),
    logout: vi.fn(),
    addTask: vi.fn(),
    updateTask: vi.fn(),
    deleteTask: vi.fn(),
    saveFlow: vi.fn(),
    deleteFlow: vi.fn(),
    saveWeeklyChecklist: vi.fn(),
    saveFinalChecklist: vi.fn(),
    savePilotTaskAndFlow: vi.fn(),
  }),
}));

import App from '../../src/App';

describe('Mapa IA application shell', () => {
  beforeEach(() => {
    window.localStorage?.clear();
  });

  it('shows the protected diagnostic entry points for an anonymous visitor', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Mapa IA' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Área de Diagnóstico MAPA IA.*Bloqueada/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Comenzar Registro/ })).toBeEnabled();
    expect(screen.getByRole('button', { name: /Ingresar Ahora/ })).toBeEnabled();
  });
});
