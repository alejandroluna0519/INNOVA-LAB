import React from 'react';
import {
  ArrowRight,
  Atom,
  Compass,
  Cpu,
  ExternalLink,
  Gamepad2,
  Lightbulb,
  Microscope,
  Newspaper,
  Target,
} from 'lucide-react';
import type { GameId, NewsItem, SectionId } from '../types/innova.ts';
import { GAMES_CATALOG } from '../data/gamesData.ts';
import { OrbitalCanvas } from './OrbitalCanvas.tsx';

interface HomeViewProps {
  onNavigate: (section: SectionId) => void;
  onLaunchGame: (gameId: GameId) => void;
  isDark: boolean;
  reducedMotion?: boolean;
  recentNews: NewsItem[];
  newsLoading: boolean;
  completedActivities: string[];
  highScores: Partial<Record<GameId, number>>;
}

const FEATURED_THEMES: {
  id: SectionId;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  accentLabel: string;
}[] = [
  {
    id: 'ciencia',
    title: 'Ciencia',
    subtitle: 'Origen, evolución y puente hacia la tecnología',
    description: 'Recorre hitos históricos, explora ramas científicas con tarjetas interactivas y conecta teorías con innovaciones reales.',
    image: '/src/assets/images/theme_science_lab_1796818157872.jpg',
    icon: <Atom className="h-5 w-5 text-cyan-500 dark:text-cyan-400" />,
    accentLabel: 'Línea de tiempo · Clasificador · Puente Tech',
  },
  {
    id: 'investigacion',
    title: 'Investigación',
    subtitle: 'Método científico, observación y toma de decisiones',
    description: 'Distingue investigación cotidiana de científica, formula hipótesis comprobables y resuelve casos reales de campo y laboratorio.',
    image: '/src/assets/images/theme_research_hub_1796818158161.jpg',
    icon: <Microscope className="h-5 w-5 text-purple-600 dark:text-purple-400" />,
    accentLabel: 'Método en 6 pasos · Hipótesis · Casos',
  },
  {
    id: 'tecnologia',
    title: 'Tecnología',
    subtitle: 'Revoluciones, IA, gestión humana y sostenibilidad',
    description: 'Analiza tecnologías duras y blandas, evalúa impactos en empresas y simula decisiones sostenibles de alto impacto.',
    image: '/src/assets/images/theme_tech_future_1796818159656.jpg',
    icon: <Cpu className="h-5 w-5 text-blue-600 dark:text-blue-400" />,
    accentLabel: 'Revoluciones · IA · Gestión Humana',
  },
];

const FEATURED_CHALLENGES: {
  id: string;
  title: string;
  detail: string;
  rewardXp: number;
  targetSection: SectionId;
  activityKey: string;
}[] = [
  {
    id: 'ch-science',
    title: 'Clasifica las ramas de la ciencia',
    detail: 'Conecta disciplinas como estadística, ecología y biomedicina con su rama exacta.',
    rewardXp: 50,
    targetSection: 'ciencia',
    activityKey: 'science_branch_challenge',
  },
  {
    id: 'ch-research',
    title: 'Resuelve 3 dilemas de investigación',
    detail: 'Evita sesgos de muestreo y diseña pruebas empíricas válidas en campo y laboratorio.',
    rewardXp: 60,
    targetSection: 'investigacion',
    activityKey: 'research_decisions_challenge',
  },
  {
    id: 'ch-foster',
    title: 'Crea una idea con el método Jack Foster',
    detail: 'Aplica los 5 pasos creativos para diseñar una solución empresarial innovadora.',
    rewardXp: 80,
    targetSection: 'ideas',
    activityKey: 'idea_proposal_first',
  },
];

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onLaunchGame,
  isDark,
  reducedMotion = false,
  recentNews,
  newsLoading,
  completedActivities,
  highScores,
}) => {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-800/80 dark:bg-[#071128]">
        <img
          src="/src/assets/images/hero_innova_sphere_1796818159135.jpg"
          alt="Atrio arquitectónico futurista de investigación científica y tecnológica"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 dark:opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/65 dark:from-[#060D1F]/95 dark:via-[#060D1F]/85 dark:to-[#060D1F]/65"
        />

        <div className="relative mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
          <div className="space-y-6 lg:col-span-6">
            <div className="flex items-center gap-3">
              <Compass className="h-5 w-5 text-blue-600 dark:text-cyan-400" />
              <span className="text-sm font-semibold text-blue-700 dark:text-cyan-300">
                Plataforma Educativa Interactiva
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl text-balance">
                INNOVA LAB
              </h1>
              <p className="font-display text-xl font-medium text-blue-700 dark:text-cyan-300 sm:text-2xl">
                Explora, experimenta, crea e innova
              </p>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
              Descubre la ciencia, domina el método de investigación y comprende la tecnología conectándolas con creatividad empresarial, mercadeo, noticias verificadas y simulaciones jugables.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('ciencia')}
                className="innova-btn group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 whitespace-nowrap shrink-0"
              >
                <span>Comenzar a explorar</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('juegos')}
                className="innova-btn group inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <Gamepad2 className="h-4 w-4 text-purple-600 transition-transform duration-150 group-hover:scale-110 dark:text-purple-400" />
                <span>Ir a Zona de Juegos</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <OrbitalCanvas onSelectTheme={onNavigate} isDark={isDark} reducedMotion={reducedMotion} />
          </div>
        </div>
      </section>

      {/* 3 Core Themes */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Tres pilares para transformar ideas en valor
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Selecciona una temática para interactuar con simuladores, líneas de tiempo y retos prácticos.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('ideas')}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300 whitespace-nowrap shrink-0"
          >
            <Lightbulb className="h-4 w-4 transition-transform duration-150 group-hover:scale-110" />
            <span>Ir al Laboratorio de Ideas</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURED_THEMES.map((theme) => (
            <article
              key={theme.id}
              className="innova-card group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1733]"
            >
              <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                <img
                  src={theme.image}
                  alt={theme.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {theme.accentLabel}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="transition-transform duration-150 group-hover:scale-110">
                      {theme.icon}
                    </span>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {theme.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                    {theme.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {theme.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onNavigate(theme.id)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300"
                  >
                    <span>Explorar {theme.title}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Retos Destacados + Actualidad Reciente */}
      <section className="mx-auto grid max-w-[1380px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Featured Challenges */}
        <div className="lg:col-span-5">
          <div className="mb-5 flex items-center gap-2">
            <Target className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Retos destacados
            </h2>
          </div>
          <div className="space-y-3.5">
            {FEATURED_CHALLENGES.map((challenge) => {
              const done = completedActivities.includes(challenge.activityKey);
              return (
                <div
                  key={challenge.id}
                  className="innova-card group rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0B1733]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono-num font-semibold text-emerald-600 dark:text-emerald-400">
                          +{challenge.rewardXp} XP
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span>{done ? 'Completado' : 'Disponible'}</span>
                      </p>
                      <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                        {challenge.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {challenge.detail}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => onNavigate(challenge.targetSection)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300"
                    >
                      <span>{done ? 'Repasar reto' : 'Iniciar reto'}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Verified Business News Preview */}
        <div className="lg:col-span-7">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Newspaper className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Noticias recientes
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('actualidad')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-cyan-400 whitespace-nowrap shrink-0"
            >
              Ver todas en Actualidad
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0B1733]">
            {newsLoading ? (
              <div className="space-y-4 py-4">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Consultando fuentes RSS verificadas de Colombia e internacionales...
                </p>
                <div className="h-16 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800" />
                <div className="h-16 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800" />
              </div>
            ) : recentNews.length === 0 ? (
              <div className="py-6 text-center space-y-2">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  No hay noticias recientes disponibles en este momento desde las fuentes RSS externas.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('actualidad')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-cyan-400"
                >
                  <span>Revisar estado de fuentes en Actualidad Empresarial</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {recentNews.slice(0, 4).map((item) => (
                  <article key={item.id} className="py-3.5 first:pt-0 last:pb-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-blue-600 dark:text-cyan-400">{item.origin}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.source}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.topic}</span>
                      <span aria-hidden="true"> · </span>
                      <time dateTime={item.pubDate}>
                        {new Date(item.pubDate).toLocaleDateString('es-CO', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </time>
                    </p>
                    <h3 className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-start gap-1.5 transition-colors hover:text-blue-600 dark:hover:text-cyan-400"
                      >
                        <span>{item.title}</span>
                        <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                      </a>
                    </h3>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Minijuegos disponibles */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Minijuegos disponibles
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Aprende tomando decisiones, reciclando residuos y resolviendo misterios científicos.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('juegos')}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-purple-600 transition-colors hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 whitespace-nowrap shrink-0"
          >
            <span>Abrir Zona de Juegos</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GAMES_CATALOG.map((game) => {
            const best = highScores[game.id] ?? 0;
            return (
              <div
                key={game.id}
                className="innova-card group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0B1733]"
              >
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    <span>{game.category}</span>
                    {best > 0 && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span className="font-mono-num font-semibold text-emerald-600 dark:text-emerald-400">
                          Récord: {best}
                        </span>
                      </>
                    )}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {game.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {game.tagline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onLaunchGame(game.id)}
                  className="innova-btn mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-600 dark:bg-slate-800 dark:hover:bg-cyan-500 dark:hover:text-slate-950"
                >
                  <Gamepad2 className="h-3.5 w-3.5 transition-transform duration-150 group-hover:scale-110" />
                  <span>Jugar ahora</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
