import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import type {
  AuthModalMode,
  AuthUser,
  CelebrationEvent,
  GameId,
  GamificationState,
  IdeaProposal,
  IdeaRatings,
  NewsResponse,
  SectionId,
} from './types/innova.ts';
import {
  BADGES,
  completeActivityInState,
  createInitialGamificationState,
  getLevelForXp,
  loadGamificationFromStorage,
  rateIdeaProposalInState,
  recordGameScoreInState,
  saveGamificationToStorage,
  saveIdeaProposalInState,
} from './utils/gamification.ts';
import { playTone } from './utils/sound.ts';
import { Navbar } from './components/Navbar.tsx';
import { AuthModal } from './components/AuthModal.tsx';
import { ProgressDrawer } from './components/ProgressDrawer.tsx';
import { ToastCelebration } from './components/ToastCelebration.tsx';
import { AmbientTechBackdrop } from './components/AmbientTechBackdrop.tsx';
import { ScrollToTopButton } from './components/ScrollToTopButton.tsx';
import { HomeView } from './components/HomeView.tsx';
import { ScienceView } from './components/ScienceView.tsx';
import { ResearchView } from './components/ResearchView.tsx';
import { TechnologyView } from './components/TechnologyView.tsx';
import { IdeaLabView } from './components/IdeaLabView.tsx';
import { NewsView } from './components/NewsView.tsx';
import { GamesHubView } from './components/GamesHubView.tsx';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('inicio');
  const [activeGameId, setActiveGameId] = useState<GameId | null>(null);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return true;
  });

  const [gamification, setGamification] = useState<GamificationState>(() =>
    loadGamificationFromStorage()
  );
  const [progressOpen, setProgressOpen] = useState(false);
  const [toasts, setToasts] = useState<CelebrationEvent[]>([]);

  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>('login');
  const skipNextServerSyncRef = useRef(false);

  const [newsData, setNewsData] = useState<NewsResponse | null>(null);
  const [newsLoading, setNewsLoading] = useState(true);
  const [newsError, setNewsError] = useState<string | null>(null);

  const pushToast = useCallback((event: CelebrationEvent) => {
    setToasts((prev) => [event, ...prev.filter((t) => t.id !== event.id)].slice(0, 3));
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== event.id));
    }, 4800);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Restore session from HttpOnly cookie on initial load if present
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/auth/me', { credentials: 'same-origin' });
        if (!res.ok || !active) return;
        const data = (await res.json()) as {
          authenticated?: boolean;
          user?: AuthUser | null;
          progress?: GamificationState | null;
        };
        if (active && data.authenticated && data.user) {
          setAuthUser(data.user);
          if (data.progress) {
            skipNextServerSyncRef.current = true;
            setGamification(data.progress);
          }
        }
      } catch {
        // Offline/guest mode continues seamlessly
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // Sync gamification state to localStorage (guest mode) or user's server account (signed-in)
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('reduce-motion', gamification.reducedMotion);
    }
    if (!authUser) {
      saveGamificationToStorage(gamification);
      return;
    }
    if (skipNextServerSyncRef.current) {
      skipNextServerSyncRef.current = false;
      return;
    }
    const timerId = window.setTimeout(() => {
      fetch('/api/auth/progress', {
        method: 'PUT',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
        body: JSON.stringify({ progress: gamification }),
      }).catch(() => {
        // Ignore transient sync error cleanly
      });
    }, 500);
    return () => window.clearTimeout(timerId);
  }, [gamification, authUser, authToken]);

  const fetchNews = useCallback(
    async (forceRefresh = false) => {
      setNewsLoading(true);
      setNewsError(null);
      try {
        const url = forceRefresh ? '/api/news?refresh=1' : '/api/news';
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = (await response.json()) as NewsResponse;
        setNewsData(data);
        if (forceRefresh) {
          pushToast({
            id: `news-refresh-${Date.now()}`,
            title: 'Actualidad sincronizada',
            subtitle: `${data.items.length} noticias verificadas disponibles.`,
            xpEarned: 0,
            kind: 'info',
          });
        }
      } catch (err) {
        setNewsError(err instanceof Error ? err.message : 'No fue posible conectar con el servidor RSS.');
      } finally {
        setNewsLoading(false);
      }
    },
    [pushToast]
  );

  useEffect(() => {
    fetchNews(false);
  }, [fetchNews]);

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('innova_lab_theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('innova_lab_theme', 'light');
      }
      return next;
    });
  };

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    if (section !== 'juegos') {
      setActiveGameId(null);
    }
    window.scrollTo({
      top: 0,
      behavior: gamification.reducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleLaunchGame = (gameId: GameId) => {
    setActiveGameId(gameId);
    setActiveSection('juegos');
    window.scrollTo({
      top: 0,
      behavior: gamification.reducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleCompleteActivity = useCallback(
    (activityId: string, xpReward: number, label: string, badgeId?: string) => {
      setGamification((prev) => {
        const { nextState, event } = completeActivityInState(prev, {
          activityId,
          xpReward,
          label,
          badgeId,
        });
        if (event) {
          pushToast(event);
          playTone(event.leveledUpTo ? 'levelup' : 'success', prev.soundEnabled);
        }
        return nextState;
      });
    },
    [pushToast]
  );

  const handleRecordGameScore = useCallback(
    (gameId: GameId, score: number, label: string) => {
      setGamification((prev) => {
        const { nextState, event } = recordGameScoreInState(prev, {
          gameId,
          score,
          gameLabel: label,
        });
        if (event) {
          pushToast(event);
          if (event.leveledUpTo && event.badgeUnlocked) {
            pushToast({
              id: `lvl-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
              title: `¡Subiste a Nivel ${event.leveledUpTo.level}!`,
              subtitle: `Nuevo rango: ${event.leveledUpTo.title}`,
              xpEarned: 0,
              kind: 'level',
              leveledUpTo: event.leveledUpTo,
            });
          }
          playTone(event.leveledUpTo ? 'levelup' : 'success', prev.soundEnabled);
        }
        return nextState;
      });
    },
    [pushToast]
  );

  const handleSaveIdeaProposal = useCallback(
    (proposal: IdeaProposal) => {
      setGamification((prev) => {
        const { nextState, event } = saveIdeaProposalInState(prev, proposal);
        pushToast({ ...event, kind: event.badgeUnlocked ? 'achievement' : 'saved' });
        playTone(event.leveledUpTo ? 'levelup' : 'success', prev.soundEnabled);
        return nextState;
      });
    },
    [pushToast]
  );

  const handleDeleteIdeaProposal = useCallback(
    (id: string) => {
      setGamification((prev) => ({
        ...prev,
        savedIdeas: prev.savedIdeas.filter((item) => item.id !== id),
      }));
      pushToast({
        id: `idea-del-${Date.now()}`,
        title: 'Portafolio actualizado',
        subtitle: 'Se eliminó la propuesta seleccionada.',
        xpEarned: 0,
        kind: 'info',
      });
    },
    [pushToast]
  );

  const handleRateIdeaProposal = useCallback(
    (id: string, ratings: IdeaRatings) => {
      setGamification((prev) => {
        const { nextState, event } = rateIdeaProposalInState(prev, id, ratings);
        if (event) {
          pushToast(event);
          playTone(event.leveledUpTo ? 'levelup' : 'success', prev.soundEnabled);
        }
        return nextState;
      });
    },
    [pushToast]
  );

  const handleOpenAuth = useCallback((mode: AuthModalMode = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  }, []);

  const handleAuthenticated = useCallback(
    ({
      user,
      token,
      progress,
      isNewAccount,
    }: {
      user: AuthUser;
      token: string;
      progress: GamificationState | null;
      isNewAccount: boolean;
    }) => {
      setAuthUser(user);
      setAuthToken(token);
      if (progress) {
        skipNextServerSyncRef.current = true;
        setGamification(progress);
      } else if (!isNewAccount) {
        skipNextServerSyncRef.current = true;
        setGamification(createInitialGamificationState());
      }
      pushToast({
        id: `auth-ok-${Date.now()}`,
        title: isNewAccount ? `¡Cuenta creada, ${user.displayName}!` : `¡Bienvenido, ${user.displayName}!`,
        subtitle: `Sesión activa con ${user.email}`,
        xpEarned: 0,
        kind: 'saved',
      });
    },
    [pushToast]
  );

  const handleLogout = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
      });
    } catch {
      // Proceed clearing client state cleanly
    }
    setAuthUser(null);
    setAuthToken(null);
    setGamification(loadGamificationFromStorage());
    pushToast({
      id: `auth-out-${Date.now()}`,
      title: 'Sesión cerrada',
      subtitle: 'Volviste al modo invitado local.',
      xpEarned: 0,
      kind: 'info',
    });
  }, [authToken, pushToast]);

  const level = getLevelForXp(gamification.xp);
  const reduced = gamification.reducedMotion;

  return (
    <MotionConfig reducedMotion={reduced ? 'always' : 'user'}>
      <div className="relative flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-[#060D1F] dark:text-slate-100">
        <AmbientTechBackdrop isDark={isDark} reducedMotion={reduced} />

        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
          level={level}
          xp={gamification.xp}
          badgesUnlockedCount={gamification.unlockedBadges.length}
          totalBadgesCount={BADGES.length}
          onOpenProgress={() => setProgressOpen(true)}
          currentUser={authUser}
          onOpenAuth={handleOpenAuth}
          onLogout={handleLogout}
        />

        <main className="relative z-10 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: reduced ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeSection === 'inicio' && (
                <HomeView
                  onNavigate={handleNavigate}
                  onLaunchGame={handleLaunchGame}
                  isDark={isDark}
                  reducedMotion={reduced}
                  recentNews={newsData?.items ?? []}
                  newsLoading={newsLoading}
                  completedActivities={gamification.completedActivities}
                  highScores={gamification.highScores}
                />
              )}

              {activeSection === 'ciencia' && (
                <ScienceView
                  completedActivities={gamification.completedActivities}
                  onCompleteActivity={handleCompleteActivity}
                />
              )}

              {activeSection === 'investigacion' && (
                <ResearchView
                  completedActivities={gamification.completedActivities}
                  onCompleteActivity={handleCompleteActivity}
                />
              )}

              {activeSection === 'tecnologia' && (
                <TechnologyView
                  completedActivities={gamification.completedActivities}
                  onCompleteActivity={handleCompleteActivity}
                />
              )}

              {activeSection === 'ideas' && (
                <IdeaLabView
                  savedIdeas={gamification.savedIdeas}
                  onSaveProposal={handleSaveIdeaProposal}
                  onRateProposal={handleRateIdeaProposal}
                  onDeleteProposal={handleDeleteIdeaProposal}
                  soundEnabled={gamification.soundEnabled}
                />
              )}

              {activeSection === 'actualidad' && (
                <NewsView
                  newsData={newsData}
                  loading={newsLoading}
                  error={newsError}
                  onRefresh={() => fetchNews(true)}
                />
              )}

              {activeSection === 'juegos' && (
                <GamesHubView
                  activeGameId={activeGameId}
                  onSelectGame={setActiveGameId}
                  highScores={gamification.highScores}
                  soundEnabled={gamification.soundEnabled}
                  reducedMotion={reduced}
                  onToggleSound={() =>
                    setGamification((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
                  }
                  onReturnToInnovaMenu={() => handleNavigate('inicio')}
                  onRecordScore={handleRecordGameScore}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="relative z-10 border-t border-slate-200 bg-white/90 py-8 text-xs text-slate-500 backdrop-blur-sm dark:border-slate-800/80 dark:bg-[#050B1A]/90 dark:text-slate-400">
          <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div>
              <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                INNOVA LAB
              </p>
              <p className="mt-0.5">Explora, experimenta, crea e innova</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <button type="button" onClick={() => handleNavigate('ciencia')} className="transition-colors hover:text-slate-900 dark:hover:text-white">
                Ciencia
              </button>
              <button type="button" onClick={() => handleNavigate('investigacion')} className="transition-colors hover:text-slate-900 dark:hover:text-white">
                Investigación
              </button>
              <button type="button" onClick={() => handleNavigate('tecnologia')} className="transition-colors hover:text-slate-900 dark:hover:text-white">
                Tecnología
              </button>
              <button type="button" onClick={() => handleNavigate('ideas')} className="transition-colors hover:text-slate-900 dark:hover:text-white">
                Laboratorio de Ideas
              </button>
              <button type="button" onClick={() => handleNavigate('actualidad')} className="transition-colors hover:text-slate-900 dark:hover:text-white">
                Actualidad Empresarial
              </button>
              <button type="button" onClick={() => handleNavigate('juegos')} className="transition-colors hover:text-slate-900 dark:hover:text-white">
                Zona de Juegos
              </button>
            </div>
          </div>
          <div className="mx-auto mt-6 flex max-w-[1380px] flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-200/70 px-4 pt-4 pr-16 text-[11px] text-slate-400 dark:border-slate-800/60 dark:text-slate-500 sm:px-6 sm:pr-20 lg:px-8 lg:pr-20">
            <span className="font-medium uppercase tracking-wider text-slate-400/90 dark:text-slate-500">
              Creadores
            </span>
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-500 dark:text-slate-400">
              <span>José Luna</span>
              <span aria-hidden="true" className="opacity-40">·</span>
              <span>Julián Correa</span>
              <span aria-hidden="true" className="opacity-40">·</span>
              <span>Simón Acevedo</span>
              <span aria-hidden="true" className="opacity-40">·</span>
              <span>AI Studio</span>
            </p>
          </div>
        </footer>

        <ProgressDrawer
          open={progressOpen}
          onClose={() => setProgressOpen(false)}
          state={gamification}
          level={level}
          onToggleSound={() =>
            setGamification((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
          }
          onToggleReducedMotion={() => {
            setGamification((prev) => {
              const nextVal = !prev.reducedMotion;
              pushToast({
                id: `motion-pref-${Date.now()}`,
                title: nextVal ? 'Animaciones reducidas' : 'Animaciones completas',
                subtitle: 'Preferencia visual guardada para toda la plataforma.',
                xpEarned: 0,
                kind: 'saved',
              });
              return { ...prev, reducedMotion: nextVal };
            });
          }}
          onResetProgress={() => {
            setGamification((prev) => ({
              ...createInitialGamificationState(),
              reducedMotion: prev.reducedMotion,
            }));
            setToasts([]);
            pushToast({
              id: `reset-${Date.now()}`,
              title: 'Progreso reiniciado',
              subtitle: 'Tu cuenta local volvió a Nivel 1 (0 XP).',
              xpEarned: 0,
              kind: 'info',
            });
          }}
        />

        <AuthModal
          open={authModalOpen}
          initialMode={authModalMode}
          onClose={() => setAuthModalOpen(false)}
          onAuthenticated={handleAuthenticated}
          onNotify={(title, subtitle) =>
            pushToast({
              id: `auth-note-${Date.now()}`,
              title,
              subtitle,
              xpEarned: 0,
              kind: 'saved',
            })
          }
          guestProgress={gamification}
          reducedMotion={reduced}
        />

        <ToastCelebration events={toasts} onDismiss={dismissToast} reducedMotion={reduced} />
        <ScrollToTopButton reducedMotion={reduced} />
      </div>
    </MotionConfig>
  );
}
