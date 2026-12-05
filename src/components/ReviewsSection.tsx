import React from 'react';
import { Star, ArrowUpRight } from 'lucide-react';
import { stations } from './StationsSection';

// Calificaciones tomadas de Google Maps (5 dic 2026). Actualizar de vez en cuando.
const ratings = [
{ station: 'La Herradura Gas', rating: 4.4, count: 294 },
{ station: 'Monumental Gas', rating: 4.4, count: 269 },
{ station: 'Verdun Gas', rating: 4.6, count: 15 },
{ station: 'Ciruelo Gas', rating: 4.4, count: 14 }];


// Reseñas reales de Google, copiadas tal cual. Nunca inventar.
const reviews: { name: string; station: string; text: string; stars: number }[] = [];

const total = ratings.reduce((n, r) => n + r.count, 0);
const avg = ratings.reduce((n, r) => n + r.rating * r.count, 0) / total;
const mapsOf = (name: string) => stations.find((s) => s.name === name)?.mapsUrl;

function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) =>
      <Star key={i} size={size} strokeWidth={0} fill={value >= i - 0.25 ? '#FB900D' : 'var(--border-color-strong)'} />
      )}
    </span>);

}

export function ReviewsSection() {
  return (
    <div className="section">
      <div className="wrap grid lg:grid-cols-[4fr_8fr] gap-10 lg:gap-16">
        <div>
          <p className="eyebrow">Opiniones en Google</p>
          <div className="mt-5 flex items-end gap-4">
            <span className="text-[64px] lg:text-[80px] leading-none font-extrabold tracking-[-0.04em] tabular-nums" style={{ color: 'var(--text-primary)' }}>
              {avg.toFixed(1).replace('.', ',')}
            </span>
            <span className="pb-2">
              <Stars value={avg} size={20} />
              <span className="block mt-1 t-small" style={{ color: 'var(--text-muted)' }}>
                de 5, con más de {Math.floor(total / 10) * 10} reseñas
              </span>
            </span>
          </div>
          <p className="t-body mt-5 max-w-[380px]" style={{ color: 'var(--text-secondary)' }}>
            Lo que dicen los clientes de nuestras estaciones en Google Maps.
          </p>
        </div>

        <div>
          <ul className="grid sm:grid-cols-2 border-t rule">
            {ratings.map((r) =>
            <li key={r.station} className="border-b rule">
                <a
                href={mapsOf(r.station)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 sm:px-4">

                  <span className="min-w-0">
                    <span className="block font-bold" style={{ color: 'var(--text-primary)' }}>{r.station}</span>
                    <span className="mt-1 flex items-center gap-2 t-small" style={{ color: 'var(--text-muted)' }}>
                      <span className="font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>{r.rating.toFixed(1).replace('.', ',')}</span>
                      <Stars value={r.rating} size={13} />
                      <span className="tabular-nums">({r.count})</span>
                    </span>
                  </span>
                  <span className="shrink-0 inline-flex items-center gap-1 text-[14px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
                    Ver reseñas <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </li>
            )}
          </ul>

          {reviews.length > 0 &&
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map((rv) =>
            <figure key={rv.name + rv.station} className="surface p-6">
                  <Stars value={rv.stars} size={14} />
                  <blockquote className="mt-3 t-body" style={{ color: 'var(--text-primary)' }}>“{rv.text}”</blockquote>
                  <figcaption className="mt-4 t-small" style={{ color: 'var(--text-muted)' }}>
                    <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{rv.name}</span> · {rv.station}
                  </figcaption>
                </figure>
            )}
            </div>
          }
        </div>
      </div>
    </div>);

}
