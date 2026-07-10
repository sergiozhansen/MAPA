import { describe, expect, it } from 'vitest';
import { CATALOGO_AUTOMATIZACIONES } from '../../src/data/catalogo';

describe('automation catalog baseline', () => {
  it('keeps stable unique identifiers and valid estimates', () => {
    const ids = CATALOGO_AUTOMATIZACIONES.map((item) => item.id);

    expect(CATALOGO_AUTOMATIZACIONES.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
    expect(CATALOGO_AUTOMATIZACIONES.every((item) => item.savingsHours > 0)).toBe(true);
    expect(CATALOGO_AUTOMATIZACIONES.every((item) => ['Baja', 'Media', 'Alta'].includes(item.difficulty))).toBe(true);
  });
});
