import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, Newspaper, RefreshCw } from 'lucide-react';
import type { NewsOrigin, NewsResponse, NewsTopic } from '../types/innova.ts';

interface NewsViewProps {
  newsData: NewsResponse | null;
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
}

const TOPICS: ('Todas' | NewsTopic)[] = [
  'Todas',
  'Gestión empresarial',
  'Mercadeo',
  'Inteligencia artificial',
  'Transformación digital',
  'Emprendimiento',
  'Comercio electrónico',
  'Innovación',
  'Comportamiento del consumidor',
];

export const NewsView: React.FC<NewsViewProps> = ({
  newsData,
  loading,
  error,
  onRefresh,
}) => {
  const [originFilter, setOriginFilter] = useState<'Todas' | NewsOrigin>('Todas');
  const [topicFilter, setTopicFilter] = useState<'Todas' | NewsTopic>('Todas');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const items = newsData?.items ?? [];
  const filteredItems = items.filter((item) => {
    const matchOrigin = originFilter === 'Todas' || item.origin === originFilter;
    const matchTopic = topicFilter === 'Todas' || item.topic === topicFilter;
    return matchOrigin && matchTopic;
  });

  return (
    <div className="mx-auto max-w-[1380px] space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1733] sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-blue-600 dark:text-cyan-400">
            <Newspaper className="h-5 w-5" />
            <span className="text-sm font-semibold">Actualidad Empresarial · Fuentes RSS Verificables</span>
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Noticias reales de negocios, mercadeo, IA e innovación
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
            Prioriza publicaciones de Colombia y complementa con medios internacionales. Cada enlace dirige a la fuente original verificada.
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="innova-btn inline-flex items-center gap-2 self-start rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-50 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 whitespace-nowrap shrink-0"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          <span>{loading ? 'Actualizando RSS...' : 'Actualizar noticias'}</span>
        </button>
      </section>

      {/* Filters */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1">Región:</span>
          {(['Todas', 'Colombia', 'Internacional'] as const).map((origin) => (
            <button
              key={origin}
              type="button"
              onClick={() => setOriginFilter(origin)}
              className={`innova-btn rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                originFilter === origin
                  ? 'bg-blue-600 text-white shadow-sm dark:bg-cyan-500 dark:text-slate-950'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0B1733] dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {origin}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1">Temática:</span>
          {TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setTopicFilter(topic)}
              className={`innova-btn rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                topicFilter === topic
                  ? 'bg-slate-900 text-white shadow-sm dark:bg-slate-100 dark:text-slate-900'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0B1733] dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </section>

      {/* Main Content */}
      {loading ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0B1733]" />
          ))}
        </div>
      ) : error || !newsData?.hasRecentNews ? (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-50/70 p-6 space-y-3 dark:bg-amber-500/10">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300">
            <AlertCircle className="h-5 w-5" />
            <h2 className="font-display text-lg font-bold">
              No hay información reciente disponible desde los canales RSS en este momento
            </h2>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300">
            {error
              ? `Detalle técnico: ${error}`
              : 'Para garantizar rigor informativo y evitar inventar noticias, fechas o fuentes, INNOVA LAB muestra únicamente publicaciones obtenidas en tiempo real desde fuentes verificables.'}
          </p>
          <button
            type="button"
            onClick={onRefresh}
            className="rounded-lg bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-700"
          >
            Reintentar conexión RSS
          </button>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-[#0B1733]">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            No se encontraron noticias recientes para la combinación seleccionada ({originFilter} · {topicFilter}).
          </p>
          <button
            type="button"
            onClick={() => {
              setOriginFilter('Todas');
              setTopicFilter('Todas');
            }}
            className="mt-3 text-xs font-semibold text-blue-600 hover:underline dark:text-cyan-400"
          >
            Mostrar todas las noticias disponibles
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const showImage = Boolean(item.imageUrl) && !failedImages[item.id];
            return (
              <article
                key={item.id}
                className="innova-card group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1733]"
              >
                {showImage ? (
                  <div className="h-44 w-full overflow-hidden bg-slate-900">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImages((prev) => ({ ...prev, [item.id]: true }))}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="flex h-28 w-full items-center justify-between bg-gradient-to-br from-slate-900 to-blue-950 px-5 text-slate-200">
                    <div>
                      <p className="text-xs font-semibold text-cyan-400">{item.origin}</p>
                      <p className="font-display text-sm font-bold">{item.source}</p>
                    </div>
                    <Newspaper className="h-7 w-7 text-cyan-400/50 transition-transform duration-200 group-hover:scale-110" />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-blue-600 dark:text-cyan-400">{item.origin}</span>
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
                    <h2 className="mt-2 font-display text-base font-bold leading-snug text-slate-900 dark:text-white">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                    <span className="truncate pr-2 font-medium text-slate-500 dark:text-slate-400">
                      Fuente: {item.source}
                    </span>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline dark:text-cyan-400 shrink-0"
                    >
                      <span>Leer original</span>
                      <ExternalLink className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Verifiable RSS Sources Audit */}
      {newsData && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0B1733]">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Fuentes RSS consultadas
            </h3>
            <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
              Última consulta: {new Date(newsData.fetchedAt).toLocaleTimeString('es-CO')}
            </span>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {newsData.sources.map((src) => (
              <div
                key={src.url}
                className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-xs transition-colors hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700"
              >
                <div className="min-w-0 pr-2">
                  <p className="truncate font-semibold text-slate-800 dark:text-slate-200">{src.name}</p>
                  <p className="text-slate-500 dark:text-slate-400">{src.origin}</p>
                </div>
                {src.ok ? (
                  <span className="inline-flex items-center gap-1 font-mono-num text-emerald-600 dark:text-emerald-400 shrink-0">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{src.count}</span>
                  </span>
                ) : (
                  <span className="text-rose-600 dark:text-rose-400 shrink-0">Sin respuesta</span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
