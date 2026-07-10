import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  RulesTestEnvironment,
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
} from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest';

let testEnv: RulesTestEnvironment;

const userState = {
  weeklyChecklist: {},
  finalChecklist: {},
  pilotTaskId: '',
  pilotFlow: null,
};

const task = {
  id: 'T-001',
  name: 'Responder consultas frecuentes',
  area: 'Ventas',
  frequency: 5,
  minutesPerTime: 30,
  responsible: 'Equipo',
  pain: 4,
  automatizable: true,
  hourlyValue: 25,
  createdAt: '2026-01-01T00:00:00.000Z',
};

beforeAll(async () => {
  testEnv = await initializeTestEnvironment({
    projectId: 'demo-mapa-ia',
    firestore: {
      rules: readFileSync(resolve('firestore.rules'), 'utf8'),
    },
  });
});

beforeEach(async () => {
  await testEnv.clearFirestore();
});

afterAll(async () => {
  await testEnv.cleanup();
});

describe('Firestore owner isolation', () => {
  it('allows a verified user to create and read their own data', async () => {
    const alice = testEnv.authenticatedContext('alice', { email_verified: true }).firestore();

    await assertSucceeds(setDoc(doc(alice, 'users/alice'), userState));
    await assertSucceeds(setDoc(doc(alice, 'users/alice/tasks/T-001'), task));
    await assertSucceeds(getDoc(doc(alice, 'users/alice/tasks/T-001')));
  });

  it('denies cross-user reads and unverified writes', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), 'users/alice'), userState);
      await setDoc(doc(context.firestore(), 'users/alice/tasks/T-001'), task);
    });

    const bob = testEnv.authenticatedContext('bob', { email_verified: true }).firestore();
    const unverifiedAlice = testEnv.authenticatedContext('alice', { email_verified: false }).firestore();

    await assertFails(getDoc(doc(bob, 'users/alice/tasks/T-001')));
    await assertFails(setDoc(doc(unverifiedAlice, 'users/alice/tasks/T-002'), { ...task, id: 'T-002' }));
  });
});
