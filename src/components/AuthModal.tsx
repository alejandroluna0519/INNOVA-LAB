import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogIn,
  Mail,
  ShieldCheck,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import type { AuthModalMode, AuthUser, GamificationState } from '../types/innova.ts';

interface AuthModalProps {
  open: boolean;
  initialMode?: AuthModalMode;
  onClose: () => void;
  onAuthenticated: (payload: {
    user: AuthUser;
    token: string;
    progress: GamificationState | null;
    isNewAccount: boolean;
  }) => void;
  onNotify: (title: string, subtitle: string) => void;
  guestProgress: GamificationState;
  reducedMotion?: boolean;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  open,
  initialMode = 'login',
  onClose,
  onAuthenticated,
  onNotify,
  guestProgress,
  reducedMotion = false,
}) => {
  const [mode, setMode] = useState<AuthModalMode>(initialMode);
  const [email, setEmail] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [recoveryPhrase, setRecoveryPhrase] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setError(null);
      setSuccessMsg(null);
      setPassword('');
      setConfirmPassword('');
      setShowPassword(false);
    }
  }, [open, initialMode]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const switchMode = (next: AuthModalMode) => {
    setMode(next);
    setError(null);
    setSuccessMsg(null);
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    if (!email.trim() || !password) {
      setError('Ingresa tu correo personal y tu contraseña.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = (await res.json()) as {
        user?: AuthUser;
        token?: string;
        progress?: GamificationState | null;
        error?: string;
      };
      if (!res.ok || !data.user || !data.token) {
        setError(data.error ?? 'No se pudo iniciar sesión.');
        return;
      }
      onAuthenticated({
        user: data.user,
        token: data.token,
        progress: data.progress ?? null,
        isNewAccount: false,
      });
      onClose();
    } catch {
      setError('Error de conexión con el servidor. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (displayName.trim().length < 2) {
      setError('Ingresa tu nombre (mínimo 2 caracteres).');
      return;
    }
    if (!email.trim()) {
      setError('Ingresa tu correo electrónico personal.');
      return;
    }
    if (password.length < 8 || !/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(password) || !/\d/.test(password)) {
      setError('La contraseña debe tener al menos 8 caracteres, una letra y un número.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    if (recoveryPhrase.trim().length < 4) {
      setError('Escribe una frase secreta de recuperación de al menos 4 caracteres.');
      return;
    }

    setLoading(true);
    try {
      const hasGuestData =
        guestProgress.xp > 0 ||
        guestProgress.savedIdeas.length > 0 ||
        guestProgress.completedActivities.length > 0;
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({
          displayName: displayName.trim(),
          email: email.trim(),
          password,
          recoveryPhrase: recoveryPhrase.trim(),
          initialProgress: hasGuestData ? guestProgress : undefined,
        }),
      });
      const data = (await res.json()) as {
        user?: AuthUser;
        token?: string;
        progress?: GamificationState | null;
        error?: string;
      };
      if (!res.ok || !data.user || !data.token) {
        setError(data.error ?? 'No se pudo crear la cuenta.');
        return;
      }
      onAuthenticated({
        user: data.user,
        token: data.token,
        progress: data.progress ?? null,
        isNewAccount: true,
      });
      onClose();
    } catch {
      setError('Error de conexión al crear tu cuenta.');
    } finally {
      setLoading(false);
    }
  };

  const handleRecover = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (!email.trim()) {
      setError('Ingresa el correo personal de tu cuenta.');
      return;
    }
    if (recoveryPhrase.trim().length < 4) {
      setError('Ingresa tu frase secreta de recuperación.');
      return;
    }
    if (password.length < 8 || !/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(password) || !/\d/.test(password)) {
      setError('La nueva contraseña debe tener al menos 8 caracteres, una letra y un número.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Las contraseñas nuevas no coinciden.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/recover', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({
          email: email.trim(),
          recoveryPhrase: recoveryPhrase.trim(),
          newPassword: password,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? 'No fue posible restablecer la contraseña.');
        return;
      }
      const okMsg =
        data.message ?? 'Contraseña actualizada correctamente. Ya puedes iniciar sesión.';
      setSuccessMsg(okMsg);
      setPassword('');
      setConfirmPassword('');
      setRecoveryPhrase('');
      onNotify('Contraseña recuperada', 'Ya puedes iniciar sesión con tu nueva contraseña.');
      setMode('login');
      setSuccessMsg(okMsg);
    } catch {
      setError('Error de conexión al recuperar la contraseña.');
    } finally {
      setLoading(false);
    }
  };

  const titleByMode: Record<AuthModalMode, string> = {
    login: 'Iniciar sesión',
    register: 'Crear cuenta',
    recover: 'Recuperar contraseña',
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-modal-title"
            data-testid="auth-modal"
            initial={reducedMotion ? { scale: 1, opacity: 1 } : { scale: 0.97, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { scale: 0.98, opacity: 0, y: 6 }}
            transition={{ duration: reducedMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-[#081229] dark:text-slate-100"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                  Cuenta INNOVA LAB
                </p>
                <h2 id="auth-modal-title" className="font-display text-lg font-bold">
                  {titleByMode[mode]}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar ventana de acceso"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Mode Tabs */}
            <div className="grid grid-cols-3 gap-1 border-b border-slate-200 bg-slate-50 px-4 py-2 dark:border-slate-800 dark:bg-slate-900/60">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
                  mode === 'login'
                    ? 'bg-white text-blue-600 shadow-xs dark:bg-[#0B1733] dark:text-cyan-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                Iniciar sesión
              </button>
              <button
                type="button"
                onClick={() => switchMode('register')}
                className={`rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
                  mode === 'register'
                    ? 'bg-white text-blue-600 shadow-xs dark:bg-[#0B1733] dark:text-cyan-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                Crear cuenta
              </button>
              <button
                type="button"
                onClick={() => switchMode('recover')}
                className={`rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
                  mode === 'recover'
                    ? 'bg-white text-blue-600 shadow-xs dark:bg-[#0B1733] dark:text-cyan-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                Olvidé clave
              </button>
            </div>

            <div className="max-h-[75vh] overflow-y-auto px-6 py-5">
              {error && (
                <div
                  role="alert"
                  className="mb-4 rounded-xl border border-rose-500/40 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"
                >
                  {error}
                </div>
              )}

              {successMsg && (
                <div
                  role="status"
                  className="mb-4 flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              {/* LOGIN FORM */}
              {mode === 'login' && (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label htmlFor="auth-login-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Correo electrónico personal
                    </label>
                    <div className="relative mt-1.5">
                      <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="auth-login-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nombre@correo.com"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label htmlFor="auth-login-password" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Contraseña
                      </label>
                      <button
                        type="button"
                        onClick={() => switchMode('recover')}
                        className="text-xs font-semibold text-blue-600 hover:underline dark:text-cyan-400"
                      >
                        Olvidé mi contraseña
                      </button>
                    </div>
                    <div className="relative mt-1.5">
                      <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="auth-login-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Ingresa tu contraseña"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-9 pr-10 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="innova-btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
                  >
                    <LogIn className="h-4 w-4" />
                    <span>{loading ? 'Verificando...' : 'Iniciar sesión'}</span>
                  </button>

                  <p className="text-center text-xs text-slate-600 dark:text-slate-400">
                    ¿Aún no tienes usuario?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('register')}
                      className="font-semibold text-blue-600 hover:underline dark:text-cyan-400"
                    >
                      Crea tu cuenta y contraseña
                    </button>
                  </p>
                </form>
              )}

              {/* REGISTER FORM */}
              {mode === 'register' && (
                <form onSubmit={handleRegister} className="space-y-3.5">
                  <div>
                    <label htmlFor="auth-reg-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Nombre completo
                    </label>
                    <div className="relative mt-1">
                      <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="auth-reg-name"
                        type="text"
                        autoComplete="name"
                        required
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        placeholder="Ej. Laura Gómez"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="auth-reg-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Correo electrónico personal
                    </label>
                    <div className="relative mt-1">
                      <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="auth-reg-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nombre@correo.com"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="auth-reg-password" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Crear contraseña
                    </label>
                    <div className="relative mt-1">
                      <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="auth-reg-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Mínimo 8 caracteres, letras y números"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-9 pr-10 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="auth-reg-confirm" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Confirmar contraseña
                    </label>
                    <div className="relative mt-1">
                      <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="auth-reg-confirm"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Repite tu contraseña"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="auth-reg-recovery" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Frase secreta de recuperación
                    </label>
                    <div className="relative mt-1">
                      <ShieldCheck className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="auth-reg-recovery"
                        type="text"
                        required
                        value={recoveryPhrase}
                        onChange={(e) => setRecoveryPhrase(e.target.value)}
                        placeholder="Ej. Mi primera mascota o ciudad favorita"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      Te permitirá restablecer tu contraseña en «Olvidé mi contraseña».
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="innova-btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
                  >
                    <UserPlus className="h-4 w-4" />
                    <span>{loading ? 'Creando cuenta...' : 'Crear cuenta y entrar'}</span>
                  </button>
                </form>
              )}

              {/* RECOVER PASSWORD FORM */}
              {mode === 'recover' && (
                <form onSubmit={handleRecover} className="space-y-3.5">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    Ingresa tu correo personal y la frase secreta que definiste al crear tu usuario para definir una nueva contraseña.
                  </p>

                  <div>
                    <label htmlFor="auth-rec-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Correo electrónico personal
                    </label>
                    <div className="relative mt-1">
                      <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="auth-rec-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nombre@correo.com"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="auth-rec-phrase" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Frase secreta de recuperación
                    </label>
                    <div className="relative mt-1">
                      <ShieldCheck className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="auth-rec-phrase"
                        type="text"
                        required
                        value={recoveryPhrase}
                        onChange={(e) => setRecoveryPhrase(e.target.value)}
                        placeholder="La frase que guardaste al registrarte"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="auth-rec-password" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Nueva contraseña
                    </label>
                    <div className="relative mt-1">
                      <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="auth-rec-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Mínimo 8 caracteres, letras y números"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-9 pr-10 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="auth-rec-confirm" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Confirmar nueva contraseña
                    </label>
                    <div className="relative mt-1">
                      <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="auth-rec-confirm"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Repite la nueva contraseña"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="innova-btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
                  >
                    <KeyRound className="h-4 w-4" />
                    <span>{loading ? 'Actualizando clave...' : 'Restablecer contraseña'}</span>
                  </button>

                  <p className="text-center text-xs text-slate-600 dark:text-slate-400">
                    <button
                      type="button"
                      onClick={() => switchMode('login')}
                      className="font-semibold text-blue-600 hover:underline dark:text-cyan-400"
                    >
                      Volver a iniciar sesión
                    </button>
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
