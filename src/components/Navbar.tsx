import React, { useEffect, useState } from 'react';
import { LogIn, LogOut, Menu, Moon, Sun, Trophy, UserCheck, X } from 'lucide-react';
import type { AuthModalMode, AuthUser, LevelDefinition, SectionId } from '../types/innova.ts';
import { getLevelProgressPercent } from '../utils/gamification.ts';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  level: LevelDefinition;
  xp: number;
  badgesUnlockedCount: number;
  totalBadgesCount: number;
  onOpenProgress: () => void;
  currentUser: AuthUser | null;
  onOpenAuth: (mode?: AuthModalMode) => void;
  onLogout: () => void;
}

const NAV_ITEMS: { id: SectionId; label: string; fullLabel: string }[] = [
  { id: 'inicio', label: 'Inicio', fullLabel: 'Inicio' },
  { id: 'ciencia', label: 'Ciencia', fullLabel: 'Ciencia' },
  { id: 'investigacion', label: 'Investigación', fullLabel: 'Investigación' },
  { id: 'tecnologia', label: 'Tecnología', fullLabel: 'Tecnología' },
  { id: 'ideas', label: 'Laboratorio de Ideas', fullLabel: 'Laboratorio de Ideas' },
  { id: 'actualidad', label: 'Actualidad', fullLabel: 'Actualidad Empresarial' },
  { id: 'juegos', label: 'Zona de Juegos', fullLabel: 'Zona de Juegos' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  isDark,
  onToggleTheme,
  level,
  xp,
  badgesUnlockedCount,
  totalBadgesCount,
  onOpenProgress,
  currentUser,
  onOpenAuth,
  onLogout,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const doc = document.documentElement;
        const scrollable = Math.max(0, doc.scrollHeight - window.innerHeight);
        const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        setScrollProgress(pct);
        ticking = false;
      });
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [activeSection]);

  const handleSelect = (id: SectionId) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  const levelPct = getLevelProgressPercent(xp);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#060D1F]/90">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:gap-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('inicio')}
          className="group flex items-center gap-2 rounded-md px-1 py-1 text-left whitespace-nowrap shrink-0 transition-transform duration-150 active:scale-[0.98]"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0 transition-transform duration-200 group-hover:scale-105"
          >
            <rect
              x="2"
              y="2"
              width="28"
              height="28"
              rx="8"
              className="fill-blue-600 dark:fill-blue-500/20 stroke-blue-500"
              strokeWidth="1.5"
            />
            <circle cx="16" cy="16" r="3.5" className="fill-cyan-300 dark:fill-cyan-400" />
            <ellipse
              cx="16"
              cy="16"
              rx="10"
              ry="4.5"
              transform="rotate(-35 16 16)"
              className="stroke-white dark:stroke-blue-300"
              strokeWidth="1.5"
            />
            <ellipse
              cx="16"
              cy="16"
              rx="10"
              ry="4.5"
              transform="rotate(35 16 16)"
              className="stroke-cyan-200 dark:stroke-purple-400"
              strokeWidth="1.5"
            />
          </svg>
          <span className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-white sm:text-lg whitespace-nowrap shrink-0">
            INNOVA LAB
          </span>
        </button>

        {/* Zone 2: Single-line navigation links */}
        <nav aria-label="Navegación principal" className="hidden xl:flex items-center gap-3.5 2xl:gap-5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative rounded py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-blue-600 dark:text-cyan-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[13px] h-0.5 origin-center transition-transform duration-200 ${
                    isActive
                      ? 'scale-x-100 bg-blue-600 dark:bg-cyan-400'
                      : 'scale-x-0 bg-slate-400/60 group-hover:scale-x-100 dark:bg-cyan-400/50'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme Switch & Primary Progress Trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-700 transition-all duration-150 hover:-translate-y-0.5 hover:bg-slate-200 active:scale-95 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-blue-600" />}
          </button>

          <button
            type="button"
            onClick={onOpenProgress}
            aria-label={`Mi progreso: Nivel ${level.level}, ${xp} XP, ${badgesUnlockedCount} de ${totalBadgesCount} insignias`}
            title={`${level.title} · ${levelPct}% hacia el siguiente nivel`}
            className="relative flex h-9 sm:h-10 items-center gap-1.5 overflow-hidden rounded-lg bg-blue-600 px-2.5 sm:px-3.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-700 active:scale-95 dark:bg-blue-500 dark:hover:bg-blue-400 whitespace-nowrap shrink-0"
          >
            <Trophy className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
            <span className="font-mono-num">
              Niv. {level.level} · {xp} XP
            </span>
            {badgesUnlockedCount > 0 && (
              <span className="hidden xl:inline font-mono-num text-[11px] opacity-90">
                · {badgesUnlockedCount}/{totalBadgesCount}
              </span>
            )}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[2.5px] bg-white/25"
            >
              <span
                className="block h-full bg-cyan-300 transition-transform duration-300 origin-left"
                style={{ transform: `scaleX(${Math.max(0.06, levelPct / 100)})` }}
              />
            </span>
          </button>

          {currentUser ? (
            <button
              type="button"
              onClick={onLogout}
              data-testid="header-auth-btn"
              title={`Sesión iniciada como ${currentUser.email} (clic para cerrar sesión)`}
              className="hidden xl:inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-50 px-2.5 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500/25 whitespace-nowrap shrink-0"
            >
              <UserCheck className="h-3.5 w-3.5 shrink-0" />
              <span className="max-w-[96px] truncate 2xl:max-w-[130px]">{currentUser.displayName}</span>
              <LogOut className="h-3.5 w-3.5 shrink-0 opacity-75" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              data-testid="header-auth-btn"
              className="hidden xl:inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 2xl:px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <LogIn className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400 shrink-0" />
              <span>Iniciar sesión</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú de navegación'}
            aria-expanded={mobileOpen}
            className="flex xl:hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Indicator Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[2.5px] w-full bg-slate-200/40 dark:bg-slate-800/60"
      >
        <div
          data-testid="scroll-progress-bar"
          className="h-full w-full origin-left bg-gradient-to-r from-blue-600 via-cyan-400 to-purple-500 transition-transform duration-75 will-change-transform"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile / 3-Line Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Menú móvil"
          className="border-t border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-[#081229] xl:hidden"
        >
          <div className="grid grid-cols-1 gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-cyan-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <span>{item.fullLabel}</span>
                  {isActive && <span className="text-xs font-semibold">Activo</span>}
                </button>
              );
            })}
          </div>

          {/* Account / Sign-in section inside the 3-line menu */}
          <div className="mt-3 border-t border-slate-200 pt-3 dark:border-slate-800">
            <p className="px-3 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Cuenta de usuario
            </p>
            {currentUser ? (
              <div className="space-y-2 px-1">
                <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-50/70 px-3 py-2 dark:bg-emerald-500/10">
                  <UserCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
                      {currentUser.displayName}
                    </p>
                    <p className="truncate text-[11px] text-slate-600 dark:text-slate-400">
                      {currentUser.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onLogout();
                  }}
                  data-testid="menu-logout-btn"
                  className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-left text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50 dark:border-slate-800 dark:text-rose-400 dark:hover:bg-rose-500/10"
                >
                  <span>Cerrar sesión</span>
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('login');
                  }}
                  data-testid="menu-login-btn"
                  className="flex w-full items-center justify-between rounded-lg bg-blue-600 px-3 py-2.5 text-left text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
                >
                  <span className="flex items-center gap-2">
                    <LogIn className="h-4 w-4" />
                    <span>Iniciar sesión</span>
                  </span>
                  <span className="text-[11px] opacity-90">Correo personal</span>
                </button>
                <div className="flex items-center justify-between px-2 pt-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAuth('register');
                    }}
                    className="font-semibold text-blue-600 hover:underline dark:text-cyan-400"
                  >
                    Crear contraseña
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAuth('recover');
                    }}
                    className="font-medium text-slate-600 hover:underline dark:text-slate-400"
                  >
                    Olvidé mi contraseña
                  </button>
                </div>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
};
