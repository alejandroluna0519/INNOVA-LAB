import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { AuthStore, hashSecret, verifySecret } from './authStore.ts';

function withTempStore(fn: (store: AuthStore) => void) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'innova-auth-'));
  try {
    const store = new AuthStore(tmpDir);
    fn(store);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

test('hashSecret and verifySecret validate matching secrets and reject wrong ones', () => {
  const hash = hashSecret('MiClave2026');
  assert.equal(hash.includes(':'), true);
  assert.equal(hash.includes('MiClave2026'), false);
  assert.equal(verifySecret('MiClave2026', hash), true);
  assert.equal(verifySecret('OtraClave2026', hash), false);
});

test('registerUser creates isolated accounts, prevents duplicate emails, and verifies session tokens', () => {
  withTempStore((store) => {
    const res1 = store.registerUser({
      email: 'Ana@Correo.com ',
      password: 'Password123',
      displayName: 'Ana Innovadora',
      recoveryPhrase: 'PerroLuna',
    });
    assert.equal(res1.ok, true);
    if (!res1.ok) return;
    assert.equal(res1.user.email, 'ana@correo.com');

    const verified = store.verifySessionToken(res1.token);
    assert.ok(verified);
    assert.equal(verified?.id, res1.user.id);
    assert.equal(store.verifySessionToken(`${res1.token}tampered`), null);

    const dup = store.registerUser({
      email: 'ana@correo.com',
      password: 'Password456',
      displayName: 'Otra Ana',
      recoveryPhrase: 'GatoSol',
    });
    assert.equal(dup.ok, false);
    if (!dup.ok) {
      assert.equal(dup.status, 409);
    }
  });
});

test('loginUser enforces password verification and recoverPassword rotates credentials & sessions', () => {
  withTempStore((store) => {
    const reg = store.registerUser({
      email: 'carlos@ejemplo.co',
      password: 'PrimeraClave1',
      displayName: 'Carlos',
      recoveryPhrase: 'Medellin2026',
    });
    assert.equal(reg.ok, true);
    if (!reg.ok) return;

    const badLogin = store.loginUser({ email: 'carlos@ejemplo.co', password: 'WrongPassword1' });
    assert.equal(badLogin.ok, false);

    const badRecover = store.recoverPassword({
      email: 'carlos@ejemplo.co',
      recoveryPhrase: 'FraseIncorrecta',
      newPassword: 'NuevaClave2',
    });
    assert.equal(badRecover.ok, false);

    const goodRecover = store.recoverPassword({
      email: 'carlos@ejemplo.co',
      recoveryPhrase: 'medellin2026',
      newPassword: 'NuevaClave2',
    });
    assert.equal(goodRecover.ok, true);

    // Prior session token is invalidated after password recovery
    assert.equal(store.verifySessionToken(reg.token), null);

    // Old password fails, new password succeeds
    const oldLogin = store.loginUser({ email: 'carlos@ejemplo.co', password: 'PrimeraClave1' });
    assert.equal(oldLogin.ok, false);
    const newLogin = store.loginUser({ email: 'carlos@ejemplo.co', password: 'NuevaClave2' });
    assert.equal(newLogin.ok, true);
  });
});

test('updateUserProgress persists per-user XP independently across accounts', () => {
  withTempStore((store) => {
    const u1 = store.registerUser({
      email: 'uno@correo.com',
      password: 'ClaveUno1',
      displayName: 'Usuario Uno',
      recoveryPhrase: 'ClaveSecreta1',
    });
    const u2 = store.registerUser({
      email: 'dos@correo.com',
      password: 'ClaveDos2',
      displayName: 'Usuario Dos',
      recoveryPhrase: 'ClaveSecreta2',
    });
    assert.equal(u1.ok && u2.ok, true);
    if (!u1.ok || !u2.ok) return;

    store.updateUserProgress(u1.user.id, {
      xp: 180,
      completedActivities: ['science_branch_challenge'],
      unlockedBadges: ['science_spark'],
      highScores: { recybot: 210 },
      gamesPlayedCount: 2,
      savedIdeas: [],
      soundEnabled: true,
      reducedMotion: false,
    });

    const login1 = store.loginUser({ email: 'uno@correo.com', password: 'ClaveUno1' });
    const login2 = store.loginUser({ email: 'dos@correo.com', password: 'ClaveDos2' });
    assert.equal(login1.ok && login2.ok, true);
    if (!login1.ok || !login2.ok) return;

    assert.equal(login1.progress?.xp, 180);
    assert.equal(login2.progress, undefined);
  });
});
