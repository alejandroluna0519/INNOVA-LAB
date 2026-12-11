import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import type { AuthUser, GamificationState } from '../types/innova.ts';

export interface StoredUserRecord {
  id: string;
  email: string;
  displayName: string;
  passwordHash: string;
  recoveryHash: string;
  sessionVersion: number;
  createdAt: string;
  updatedAt: string;
  progress?: GamificationState;
}

interface UsersFileShape {
  users: StoredUserRecord[];
}

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_AUTH_ATTEMPTS = 10;

const runtimeFallbackSecret = crypto.randomBytes(32).toString('hex');

function getSessionSecret(): string {
  const configured = process.env.SESSION_SECRET?.trim();
  return configured && configured.length >= 16 ? configured : runtimeFallbackSecret;
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isValidEmail(email: string): boolean {
  const normalized = normalizeEmail(email);
  if (normalized.length < 5 || normalized.length > 160) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalized);
}

export function validatePasswordStrength(password: string): string | null {
  if (typeof password !== 'string' || password.length < 8) {
    return 'La contraseña debe tener al menos 8 caracteres.';
  }
  if (password.length > 128) {
    return 'La contraseña no puede superar los 128 caracteres.';
  }
  if (!/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(password) || !/\d/.test(password)) {
    return 'La contraseña debe incluir al menos una letra y un número.';
  }
  return null;
}

export function validateDisplayName(name: string): string | null {
  const clean = name.trim();
  if (clean.length < 2) {
    return 'Ingresa tu nombre (mínimo 2 caracteres).';
  }
  if (clean.length > 60) {
    return 'El nombre no debe superar los 60 caracteres.';
  }
  return null;
}

export function validateRecoveryPhrase(phrase: string): string | null {
  const clean = phrase.trim();
  if (clean.length < 4) {
    return 'La frase de recuperación debe tener al menos 4 caracteres.';
  }
  if (clean.length > 100) {
    return 'La frase de recuperación no debe superar los 100 caracteres.';
  }
  return null;
}

export function hashSecret(secret: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(secret, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifySecret(secret: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  try {
    const derived = crypto.scryptSync(secret, salt, 64);
    const expected = Buffer.from(expectedHex, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export function toPublicUser(record: StoredUserRecord): AuthUser {
  return {
    id: record.id,
    email: record.email,
    displayName: record.displayName,
    createdAt: record.createdAt,
  };
}

export function sanitizeProgress(raw: unknown): GamificationState | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const parsed = raw as Partial<GamificationState>;
  return {
    xp: typeof parsed.xp === 'number' && Number.isFinite(parsed.xp) && parsed.xp >= 0 ? Math.min(1000000, Math.round(parsed.xp)) : 0,
    completedActivities: Array.isArray(parsed.completedActivities)
      ? parsed.completedActivities.filter((x): x is string => typeof x === 'string').slice(0, 200)
      : [],
    unlockedBadges: Array.isArray(parsed.unlockedBadges)
      ? parsed.unlockedBadges.filter((x): x is string => typeof x === 'string').slice(0, 100)
      : [],
    highScores:
      parsed.highScores && typeof parsed.highScores === 'object'
        ? Object.fromEntries(
            Object.entries(parsed.highScores).filter(
              ([k, v]) => typeof k === 'string' && typeof v === 'number' && Number.isFinite(v) && v >= 0
            )
          )
        : {},
    gamesPlayedCount:
      typeof parsed.gamesPlayedCount === 'number' && Number.isFinite(parsed.gamesPlayedCount) && parsed.gamesPlayedCount >= 0
        ? Math.round(parsed.gamesPlayedCount)
        : 0,
    savedIdeas: Array.isArray(parsed.savedIdeas) ? parsed.savedIdeas.slice(0, 20) : [],
    soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
    reducedMotion: typeof parsed.reducedMotion === 'boolean' ? parsed.reducedMotion : false,
  };
}

export class AuthStore {
  private readonly filePath: string;
  private readonly rateLimits = new Map<string, RateLimitEntry>();

  constructor(baseDir?: string) {
    const dataDir = path.resolve(baseDir ?? path.join(process.cwd(), '.data'));
    const target = path.resolve(dataDir, 'users.json');
    if (!target.startsWith(dataDir + path.sep)) {
      throw new Error('Ruta de almacenamiento inválida');
    }
    this.filePath = target;
  }

  private readAll(): UsersFileShape {
    try {
      if (!fs.existsSync(this.filePath)) {
        return { users: [] };
      }
      const raw = fs.readFileSync(this.filePath, 'utf8');
      if (!raw.trim()) return { users: [] };
      const parsed = JSON.parse(raw) as Partial<UsersFileShape>;
      return {
        users: Array.isArray(parsed.users) ? parsed.users : [],
      };
    } catch {
      return { users: [] };
    }
  }

  private writeAll(data: UsersFileShape): void {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const tmpPath = `${this.filePath}.${process.pid}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), { mode: 0o600 });
    fs.renameSync(tmpPath, this.filePath);
  }

  private checkRateLimit(key: string): boolean {
    const now = Date.now();
    const entry = this.rateLimits.get(key);
    if (!entry || now > entry.resetAt) {
      return true;
    }
    return entry.count < MAX_AUTH_ATTEMPTS;
  }

  private recordFailedAttempt(key: string): void {
    const now = Date.now();
    const entry = this.rateLimits.get(key);
    if (!entry || now > entry.resetAt) {
      this.rateLimits.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    } else {
      entry.count += 1;
      this.rateLimits.set(key, entry);
    }
  }

  private clearRateLimit(key: string): void {
    this.rateLimits.delete(key);
  }

  createSessionToken(user: StoredUserRecord): string {
    const payload = {
      uid: user.id,
      sv: user.sessionVersion,
      exp: Date.now() + SESSION_TTL_MS,
    };
    const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
    const sig = crypto
      .createHmac('sha256', getSessionSecret())
      .update(encoded)
      .digest('base64url');
    return `${encoded}.${sig}`;
  }

  verifySessionToken(token: string): StoredUserRecord | null {
    if (!token || typeof token !== 'string') return null;
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [encoded, providedSig] = parts;
    if (!encoded || !providedSig) return null;

    const expectedSig = crypto
      .createHmac('sha256', getSessionSecret())
      .update(encoded)
      .digest('base64url');

    try {
      const a = Buffer.from(providedSig);
      const b = Buffer.from(expectedSig);
      if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
        return null;
      }
      const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
        uid?: string;
        sv?: number;
        exp?: number;
      };
      if (!parsed.uid || typeof parsed.sv !== 'number' || typeof parsed.exp !== 'number') {
        return null;
      }
      if (Date.now() > parsed.exp) {
        return null;
      }
      const { users } = this.readAll();
      const found = users.find((u) => u.id === parsed.uid);
      if (!found || found.sessionVersion !== parsed.sv) {
        return null;
      }
      return found;
    } catch {
      return null;
    }
  }

  registerUser(input: {
    email: string;
    password: string;
    displayName: string;
    recoveryPhrase: string;
    initialProgress?: unknown;
  }): { ok: true; user: AuthUser; token: string; progress?: GamificationState } | { ok: false; status: number; error: string } {
    if (!isValidEmail(input.email)) {
      return { ok: false, status: 400, error: 'Ingresa un correo electrónico personal válido.' };
    }
    const nameError = validateDisplayName(input.displayName);
    if (nameError) {
      return { ok: false, status: 400, error: nameError };
    }
    const pwdError = validatePasswordStrength(input.password);
    if (pwdError) {
      return { ok: false, status: 400, error: pwdError };
    }
    const recError = validateRecoveryPhrase(input.recoveryPhrase);
    if (recError) {
      return { ok: false, status: 400, error: recError };
    }

    const email = normalizeEmail(input.email);
    const data = this.readAll();
    if (data.users.some((u) => u.email === email)) {
      return { ok: false, status: 409, error: 'Ya existe una cuenta registrada con ese correo.' };
    }

    const now = new Date().toISOString();
    const record: StoredUserRecord = {
      id: `usr_${crypto.randomUUID()}`,
      email,
      displayName: input.displayName.trim(),
      passwordHash: hashSecret(input.password),
      recoveryHash: hashSecret(input.recoveryPhrase.trim().toLowerCase()),
      sessionVersion: 1,
      createdAt: now,
      updatedAt: now,
      progress: sanitizeProgress(input.initialProgress),
    };

    data.users.push(record);
    this.writeAll(data);

    return {
      ok: true,
      user: toPublicUser(record),
      token: this.createSessionToken(record),
      progress: record.progress,
    };
  }

  loginUser(input: {
    email: string;
    password: string;
    rateKey?: string;
  }): { ok: true; user: AuthUser; token: string; progress?: GamificationState } | { ok: false; status: number; error: string } {
    const email = normalizeEmail(input.email);
    const limitKey = `login:${input.rateKey ?? email}`;
    if (!this.checkRateLimit(limitKey)) {
      return {
        ok: false,
        status: 429,
        error: 'Demasiados intentos fallidos. Espera unos minutos antes de volver a intentar.',
      };
    }

    if (!isValidEmail(email) || typeof input.password !== 'string' || !input.password) {
      return { ok: false, status: 400, error: 'Ingresa tu correo personal y contraseña.' };
    }

    const { users } = this.readAll();
    const found = users.find((u) => u.email === email);
    if (!found || !verifySecret(input.password, found.passwordHash)) {
      this.recordFailedAttempt(limitKey);
      return { ok: false, status: 401, error: 'Correo o contraseña incorrectos.' };
    }

    this.clearRateLimit(limitKey);
    return {
      ok: true,
      user: toPublicUser(found),
      token: this.createSessionToken(found),
      progress: found.progress,
    };
  }

  recoverPassword(input: {
    email: string;
    recoveryPhrase: string;
    newPassword: string;
    rateKey?: string;
  }): { ok: true; message: string } | { ok: false; status: number; error: string } {
    const email = normalizeEmail(input.email);
    const limitKey = `recover:${input.rateKey ?? email}`;
    if (!this.checkRateLimit(limitKey)) {
      return {
        ok: false,
        status: 429,
        error: 'Demasiados intentos de recuperación. Intenta de nuevo en unos minutos.',
      };
    }

    if (!isValidEmail(email)) {
      return { ok: false, status: 400, error: 'Ingresa un correo electrónico válido.' };
    }
    if (typeof input.recoveryPhrase !== 'string' || !input.recoveryPhrase.trim()) {
      return { ok: false, status: 400, error: 'Ingresa tu frase secreta de recuperación.' };
    }
    const pwdError = validatePasswordStrength(input.newPassword);
    if (pwdError) {
      return { ok: false, status: 400, error: pwdError };
    }

    const data = this.readAll();
    const idx = data.users.findIndex((u) => u.email === email);
    const normalizedPhrase = input.recoveryPhrase.trim().toLowerCase();

    if (idx === -1 || !verifySecret(normalizedPhrase, data.users[idx].recoveryHash)) {
      this.recordFailedAttempt(limitKey);
      return {
        ok: false,
        status: 401,
        error: 'No pudimos validar los datos de recuperación. Verifica tu correo y frase secreta.',
      };
    }

    data.users[idx] = {
      ...data.users[idx],
      passwordHash: hashSecret(input.newPassword),
      sessionVersion: data.users[idx].sessionVersion + 1,
      updatedAt: new Date().toISOString(),
    };
    this.writeAll(data);
    this.clearRateLimit(limitKey);

    return {
      ok: true,
      message: 'Contraseña actualizada correctamente. Ya puedes iniciar sesión con tu nueva clave.',
    };
  }

  updateUserProgress(userId: string, progressRaw: unknown): GamificationState | null {
    const clean = sanitizeProgress(progressRaw);
    if (!clean) return null;
    const data = this.readAll();
    const idx = data.users.findIndex((u) => u.id === userId);
    if (idx === -1) return null;

    data.users[idx] = {
      ...data.users[idx],
      progress: clean,
      updatedAt: new Date().toISOString(),
    };
    this.writeAll(data);
    return clean;
  }
}
