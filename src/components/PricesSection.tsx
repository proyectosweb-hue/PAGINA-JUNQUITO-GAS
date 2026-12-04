import React from 'react';
import {
  Fuel,
  Droplets,
  Flame,
  ArrowUpRight,
  ArrowDownRight,
  Minus } from
'lucide-react';
import { AnimateOnScroll } from './AnimateOnScroll';
import { DARK, ORANGE, RED, YELLOW, SectionHeading } from './brand';

// ╔══════════════════════════════════════════════════════════╗
// ║  👇 ÚNICO LUGAR QUE DEBES EDITAR CADA VIERNES  👇          ║
// ║  Cambia la fecha, los 5 precios y el "change" (cuánto      ║
// ║  subió/bajó en RD$ vs la semana anterior).                 ║
// ║     trend:  1 = subió | -1 = bajó | 0 = igual              ║
// ║     change: el monto en pesos del cambio (0 si igual)      ║
// ╚══════════════════════════════════════════════════════════╝
export const VIGENCIA = '28 Nov – 4 Dic 2026';

const prices = [
{ name: 'Gas Licuado (GLP)', price: '135.20', trend: 0, change: '0.00' },
{ name: 'Gasolina Premium', price: '362.10', trend: 0, change: '0.00' },
{ name: 'Gasolina Regular', price: '317.50', trend: 0, change: '0.00' },
{ name: 'Gasoil Óptimo', price: '322.10', trend: 0, change: '0.00' },
{ name: 'Gasoil Regular', price: '270.80', trend: 0, change: '0.00' }];

// ── Fin del bloque editable ──────────────────────────────────

// Cada combustible: color sólido + gradiente vivo (de-a) para acentos
const META: Record<
  string,
  {icon: any;solid: string;from: string;to: string;}> =
{
  'Gas Licuado (GLP)': { icon: Flame, solid: '#F59E0B', from: '#F59E0B', to: '#EA580C' },
  'Gasolina Premium': { icon: Fuel, solid: '#E11D48', from: '#F43F5E', to: '#BE123C' },
  'Gasolina Regular': { icon: Fuel, solid: '#EA580C', from: '#FB923C', to: '#EA580C' },
  'Gasoil Óptimo': { icon: Droplets, solid: '#0EA5E9', from: '#38BDF8', to: '#0284C7' },
  'Gasoil Regular': { icon: Droplets, solid: '#14B8A6', from: '#2DD4BF', to: '#0D9488' }
};

export const fuels = prices.map((p) => ({ ...p, ...META[p.name] }));

const MICM_URL =
'https://micm.gob.do/direcciones/combustibles/avisos-semanales-de-precios/avisos-semanales-de-precios-de-combustibles/';

// Grupo de cada fila (color de la marca en la barra lateral)
const GROUPS = [
{ key: 'GLP', color: ORANGE, rows: [0], labels: ['GLP'], subs: ['Gas licuado de petróleo'] },
{ key: 'Gasolina', color: RED, rows: [1, 2], labels: ['Premium', 'Regular'], subs: ['Gasolina', 'Gasolina'] },
{ key: 'Gasoil', color: 'var(--text-primary)', rows: [3, 4], labels: ['Óptimo', 'Regular'], subs: ['Gasoil', 'Gasoil'] }];


// Cambio vs semana anterior
function ChangeBadge({ trend, change }: {trend: number;change: string;}) {
  const up = trend === 1;
  const down = trend === -1;
  const Icon = up ? ArrowUpRight : down ? ArrowDownRight : Minus;
  const label = up ? `Sube RD$ ${change}` : down ? `Baja RD$ ${change}` : 'Sin cambio';
  const color = up ? '#DC2626' : down ? '#16A34A' : 'var(--text-muted)';
  const bg = up ? 'rgba(220,38,38,0.08)' : down ? 'rgba(22,163,74,0.08)' : 'var(--bg-secondary)';
  return (
    <span
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap"
      style={{ color, backgroundColor: bg }}>
      
      <Icon className="w-3.5 h-3.5" strokeWidth={2.75} />
      {label}
    </span>);

}

export function PricesSection() {
  return (
    <section
      className="py-20 sm:py-24 transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-secondary)' }}>
      
      <div className="container mx-auto px-6 md:px-12 max-w-screen-2xl">
        <AnimateOnScroll>
          <SectionHeading
            kicker="Precios oficiales del MICM"
            title="Precios de"
            accent="la semana"
            description="Precios por galón vigentes en nuestras estaciones y cómo cambiaron respecto a la semana anterior." />
          
        </AnimateOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-[8fr_4fr] gap-6 items-stretch">
        <AnimateOnScroll direction="up">
          <div
            className="rounded-2xl overflow-hidden border"
            style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
            
            {/* Encabezado de la tabla */}
            <div
              className="hidden sm:grid grid-cols-[1fr_auto_200px] gap-6 px-8 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-white/70"
              style={{ backgroundColor: DARK }}>
              
              <span>Combustible</span>
              <span className="text-right">Precio por galón</span>
              <span className="text-right">Vs. semana anterior</span>
            </div>

            {GROUPS.map((group) =>
            group.rows.map((rowIndex, i) => {
              const fuel = fuels[rowIndex];
              const isGlp = group.key === 'GLP';
              return (
                <div
                  key={fuel.name}
                  className="relative grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_auto_200px] items-center gap-x-6 gap-y-2 px-6 sm:px-8 py-5 border-t first:border-t-0"
                  style={{ borderColor: 'var(--border-color)' }}>
                  
                    <span className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: group.color }} />
                    <div className="min-w-0">
                      <span
                      className="block text-[11px] font-bold uppercase tracking-[0.18em]"
                      style={{ color: 'var(--text-muted)' }}>
                      
                        {group.subs[i]}
                      </span>
                      <span
                      className={`block font-black ${isGlp ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}
                      style={{ color: 'var(--text-primary)' }}>
                      
                        {group.labels[i]}
                      </span>
                    </div>
                    <span className="text-right whitespace-nowrap tabular-nums" style={{ color: 'var(--text-primary)' }}>
                      <span className="text-xs sm:text-sm font-semibold mr-1.5" style={{ color: 'var(--text-muted)' }}>
                        RD$
                      </span>
                      <span className={`font-black ${isGlp ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}>{fuel.price}</span>
                    </span>
                    <span className="col-span-2 sm:col-span-1 sm:text-right">
                      <ChangeBadge trend={fuel.trend} change={fuel.change} />
                    </span>
                  </div>);

            })
            )}
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll direction="up" delay={0.1} className="h-full">
          <aside className="relative h-full rounded-2xl p-7 sm:p-8 text-white overflow-hidden flex flex-col" style={{ backgroundColor: DARK }}>
            <span className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: YELLOW }} />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/55">Vigencia</span>
            <span className="mt-1 text-2xl sm:text-3xl font-black">{VIGENCIA}</span>
            <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-white/85">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              Precios vigentes
            </span>
            <p className="mt-6 text-sm sm:text-base leading-relaxed text-white/70">
              El Ministerio de Industria, Comercio y Mipymes (MICM) publica cada semana los precios
              oficiales de los combustibles. Actualizamos esta tabla con cada aviso semanal.
            </p>
            <a
              href={MICM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto pt-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] transition-opacity hover:opacity-80"
              style={{ color: YELLOW }}>
              
              Ver aviso oficial del MICM
              <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
            </a>
          </aside>
        </AnimateOnScroll>
        </div>
      </div>
    </section>);

}
