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
import { DARK, RED, YELLOW } from './brand';

// ╔══════════════════════════════════════════════════════════╗
// ║  👇 ÚNICO LUGAR QUE DEBES EDITAR CADA VIERNES  👇          ║
// ║  Cambia la fecha, los 5 precios y el "change" (cuánto      ║
// ║  subió/bajó en RD$ vs la semana anterior).                 ║
// ║     trend:  1 = subió | -1 = bajó | 0 = igual              ║
// ║     change: el monto en pesos del cambio (0 si igual)      ║
// ╚══════════════════════════════════════════════════════════╝
export const VIGENCIA = '26 Dic 2026 – 1 Ene 2027';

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

// Símbolo de cambio vs semana anterior, como en los posts de redes: "=" igual, ▲ sube, ▼ baja
function Trend({ trend, change, big }: {trend: number;change: string;big?: boolean;}) {
  if (trend === 1)
  return (
    <span className={`inline-flex items-center gap-1 font-black ${big ? 'text-base' : 'text-sm'}`} style={{ color: '#DC2626' }}>
        <ArrowUpRight className="w-4 h-4" strokeWidth={3} /> Sube RD$ {change}
      </span>);

  if (trend === -1)
  return (
    <span className={`inline-flex items-center gap-1 font-black ${big ? 'text-base' : 'text-sm'}`} style={{ color: '#16A34A' }}>
        <ArrowDownRight className="w-4 h-4" strokeWidth={3} /> Baja RD$ {change}
      </span>);

  return (
    <span className="inline-flex items-center gap-2" style={{ color: DARK }} title="Sin cambio vs. semana anterior">
      <span className={`font-black leading-none ${big ? 'text-3xl' : 'text-2xl'}`}>=</span>
      <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">Sin cambio</span>
    </span>);

}

function PriceTile({ name, price, trend, change, big }: {name: string;price: string;trend: number;change: string;big?: boolean;}) {
  return (
    <div
      className={`rounded-2xl bg-white text-center flex flex-col items-center justify-center gap-1 ${big ? 'px-8 py-6 sm:py-7' : 'px-4 py-5 sm:py-6'}`}
      style={{ boxShadow: '6px 8px 0 rgba(0,0,0,0.35)' }}>
      
      <span className={`font-black leading-tight ${big ? 'text-lg sm:text-2xl' : 'text-base sm:text-xl'}`} style={{ color: '#EA580C' }}>
        {name}
      </span>
      <span className={`font-black tabular-nums whitespace-nowrap ${big ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-3xl'}`} style={{ color: '#111111' }}>
        RD$ {price}
      </span>
      <Trend trend={trend} change={change} big={big} />
    </div>);

}

export function PricesSection() {
  const [glp, premium, regular, optimo, gasoilRegular] = fuels;
  return (
    <section className="relative overflow-hidden text-white" style={{ backgroundColor: DARK }}>
      {/* Título como en los posts */}
      <div className="relative z-10 px-6 py-6 sm:py-8 text-center" style={{ backgroundColor: RED }}>
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tight leading-none" style={{ textShadow: '3px 3px 0 rgba(0,0,0,0.35)' }}>
          Precios de los combustibles
        </h2>
        <p className="mt-3 text-sm sm:text-lg font-black italic uppercase tracking-wide">
          Semana del {VIGENCIA}
        </p>
      </div>

      {/* Fondo: foto desenfocada */}
      <div className="relative">
      <div className="absolute inset-0" aria-hidden="true">
        <img src="/hero-estacion-800.webp" alt="" loading="lazy" className="w-full h-full object-cover scale-110 blur-md" />
        <div className="absolute inset-0" style={{ backgroundColor: 'rgba(37,31,31,0.55)' }} />
      </div>

      <div className="relative z-10 container mx-auto px-5 sm:px-6 md:px-12 max-w-4xl py-12 sm:py-16">
        <AnimateOnScroll direction="up">
          <div className="relative grid grid-cols-2 gap-x-5 sm:gap-x-16 gap-y-5 sm:gap-y-7">
            <span className="absolute left-1/2 top-2 bottom-2 w-0.5 -translate-x-1/2 bg-white/50" aria-hidden="true" />
            <PriceTile name="Gasolina Premium" price={premium.price} trend={premium.trend} change={premium.change} />
            <PriceTile name="Gasolina Regular" price={regular.price} trend={regular.trend} change={regular.change} />
            <PriceTile name="Gasoil Óptimo" price={optimo.price} trend={optimo.trend} change={optimo.change} />
            <PriceTile name="Gasoil Regular" price={gasoilRegular.price} trend={gasoilRegular.trend} change={gasoilRegular.change} />
          </div>
          <div className="mt-5 sm:mt-7 max-w-md mx-auto">
            <PriceTile name="Gas Licuado de Petróleo (GLP)" price={glp.price} trend={glp.trend} change={glp.change} big />
          </div>
        </AnimateOnScroll>

        <div className="mt-10 flex flex-col items-center gap-4 text-center">
          <img src="/logo-junquito-gas.webp" alt="Junquito Gas" width={600} height={320} className="h-16 sm:h-20 w-auto" />
          <p className="text-sm text-white/80">
            Precios oficiales por galón publicados por el MICM ·{' '}
            <a href={MICM_URL} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4 hover:text-[#FCEE02]">
              Ver aviso oficial
            </a>
          </p>
        </div>
      </div>
      </div>
    </section>);

}
