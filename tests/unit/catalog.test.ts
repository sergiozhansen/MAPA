// @vitest-environment jsdom
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CATALOGO_AUTOMATIZACIONES } from '../../src/data/catalogo';
import CatalogoAutomatizaciones from '../../src/components/CatalogoAutomatizaciones';

describe('automation catalog baseline', () => {
  it('keeps stable unique identifiers and valid estimates', () => {
    const ids = CATALOGO_AUTOMATIZACIONES.map((item) => item.id);

    expect(CATALOGO_AUTOMATIZACIONES).toHaveLength(120);
    expect(new Set(ids).size).toBe(ids.length);
    expect(CATALOGO_AUTOMATIZACIONES.every((item) => item.savingsHours > 0)).toBe(true);
    expect(CATALOGO_AUTOMATIZACIONES.every((item) => ['Baja', 'Media', 'Alta'].includes(item.difficulty))).toBe(true);
    expect(CATALOGO_AUTOMATIZACIONES.every((item) => item.templateUrl.startsWith('https://'))).toBe(true);
  });

  it('imports the selected item and opens its validated template URL', async () => {
    const onImportItem = vi.fn();
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    const item = CATALOGO_AUTOMATIZACIONES[0];

    render(React.createElement(CatalogoAutomatizaciones, { onImportItem, importedIds: [] }));
    await userEvent.click(screen.getByRole('button', { name: new RegExp(`Importar a Auditoría y abrir template: ${item.name}`) }));

    expect(onImportItem).toHaveBeenCalledWith(item);
    expect(openSpy).toHaveBeenCalledWith(item.templateUrl, '_blank', 'noopener,noreferrer');
    openSpy.mockRestore();
  });
});
