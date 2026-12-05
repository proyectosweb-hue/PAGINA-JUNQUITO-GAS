import React from 'react';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { AnimateOnScroll } from './AnimateOnScroll';
import { ORANGE, RED, SectionHeading } from './brand';

// Horario y dirección: copiar de Google Maps de cada estación. Si no se tiene, dejar sin poner.
type Station = {
  name: string;
  location: string;
  mapsUrl: string;
  address?: string;
  hours?: { days: string; open: string; close: string }[];
};

export const stations: Station[] = [
{
  name: 'Ciruelo Gas',
  location: 'Santiago - Los Ciruelos',
  address: 'Calle M km 12, Santiago de los Caballeros',
  hours: [
  { days: 'Lun a sáb', open: '06:00', close: '21:00' },
  { days: 'Dom', open: '07:00', close: '18:30' }],
  mapsUrl:
  'https://www.google.com/maps/search/?api=1&query=Junquito+Gas+Los+Ciruelos+Santiago'
},
{
  name: 'Baitoa Gas',
  location: 'Santiago',
  address: 'Carretera Baitoa km 5, Baitoa, Santiago',
  hours: [{ days: 'Todos los días', open: '06:00', close: '20:00' }],
  mapsUrl:
  'https://www.google.com/maps/search/?api=1&query=Baitoa+Gas+Santiago+RD'
},
{
  name: 'La Herradura Gas',
  location: 'Santiago-Sajoma',
  hours: [{ days: 'Todos los días', open: '05:00', close: '23:00' }],
  mapsUrl:
  'https://www.google.com/maps/search/?api=1&query=La+Herradura+Gas+Santiago+RD'
},
{
  name: 'Verdun Gas',
  location: 'San José De Las Matas',
  hours: [{ days: 'Lun a sáb', open: '06:30', close: '20:00' }, { days: 'Dom', open: '', close: '' }],
  mapsUrl:
  'https://www.google.com/maps/search/?api=1&query=Verdun+Gas+SAJOMA+RD'
},
{
  name: 'Pedregal Gas',
  location: 'San José De Las Matas',
  mapsUrl:
  'https://www.google.com/maps/search/?api=1&query=Pedregal+Gas+SAJOMA+RD'
},
{
  name: 'Junquito Gas',
  location: 'Valverde Mao',
  address: 'Carretera Mao - Esperanza, Mao, Valverde',
  hours: [{ days: 'Todos los días', open: '05:30', close: '18:00' }],
  mapsUrl:
  'https://www.google.com/maps/search/?api=1&query=Junquito+Gas+Mao+RD'
},
{
  name: 'Burende Gas',
  location: 'La Vega',
  mapsUrl:
  'https://www.google.com/maps/search/?api=1&query=Burende+Gas+La+Vega+RD'
},
{
  name: 'San José Gas',
  location: 'Santiago',
  mapsUrl:
  'https://www.google.com/maps/search/?api=1&query=San+Jose+Gas+Santiago+RD'
},
{
  name: 'Monumental Gas',
  location: 'Santo Domingo',
  address: 'Palma Real 2, Santo Domingo',
  hours: [{ days: 'Lun a sáb', open: '05:00', close: '23:00' }, { days: 'Dom', open: '05:00', close: '22:00' }],
  mapsUrl:
  'https://www.google.com/maps/search/?api=1&query=Monumental+Gas+Santo+Domingo+Distrito+Nacional+RD'
},
{
  name: 'Estación El Puente',
  location: 'Santiago - Plaza Jardines Bella Vista',
  address: 'Plaza Jardines de Bella Vista, Av. Antonio Guzmán Fernández, Santiago',
  hours: [{ days: 'Todos los días', open: '06:00', close: '23:00' }],
  mapsUrl: 'https://maps.app.goo.gl/WA1ZwSVmuasLcXxb8'
}];


const fmt = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  const ap = h < 12 ? 'a.m.' : 'p.m.';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${ap}`;
};

const REGION: Record<string, string> = {
  'Santiago - Los Ciruelos': 'Santiago',
  'Santiago': 'Santiago',
  'Santiago-Sajoma': 'Santiago',
  'San José De Las Matas': 'Santiago',
  'Santiago - Plaza Jardines Bella Vista': 'Santiago',
  'Valverde Mao': 'Valverde',
  'La Vega': 'La Vega',
  'Santo Domingo': 'Santo Domingo'
};
const FILTERS = ['Todas', 'Santiago', 'Valverde', 'La Vega', 'Santo Domingo'];

export function StationsSection() {
  const [filter, setFilter] = React.useState('Todas');
  const list = stations.filter((st) => filter === 'Todas' || REGION[st.location] === filter);
  return (
    <section className="section" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="wrap grid lg:grid-cols-[5fr_7fr] gap-12 lg:gap-16">
        {/* Foto y texto */}
        <div className="lg:sticky lg:top-36 self-start min-w-0">
          <p className="eyebrow">Estaciones</p>
          <h2 className="t-h2 mt-4" style={{ color: 'var(--text-primary)' }}>{stations.length} estaciones en el Cibao y Santo Domingo</h2>
          <p className="t-lead mt-4">Encuentra la estación más cercana y ábrela en el mapa para llegar.</p>
          <figure className="mt-8 hidden sm:block">
            <img
              src="/estacion-burende.webp"
              alt="Estación Burende Gas de Junquito Gas en La Vega"
              width={635}
              height={800}
              loading="lazy"
              className="w-full aspect-[16/10] object-cover rounded-md" />
            <figcaption className="t-small mt-2">Burende Gas, La Vega</figcaption>
          </figure>
        </div>

        {/* Localizador */}
        <div className="min-w-0">
          <div role="group" aria-label="Filtrar por provincia" className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 sm:mx-0 sm:px-0">
            {FILTERS.map((f) => {
              const n = f === 'Todas' ? stations.length : stations.filter((st) => REGION[st.location] === f).length;
              const on = f === filter;
              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  aria-pressed={on}
                  className="h-10 px-4 rounded-sm border text-sm font-semibold whitespace-nowrap transition-colors duration-150"
                  style={on ?
                  { backgroundColor: 'var(--text-primary)', borderColor: 'var(--text-primary)', color: 'var(--bg-primary)' } :
                  { borderColor: 'var(--border-color-strong)', color: 'var(--text-primary)' }}>
                  {f} <span className="ml-1 tabular-nums opacity-60">{n}</span>
                </button>);
            })}
          </div>

          <ul className="mt-6 border-t rule">
            {list.map((st) => {
              const featured = st.name === 'Estación El Puente';
              return (
                <li key={st.name} className="border-b rule">
                  <a
                    href={st.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid grid-cols-[1fr_auto] items-center gap-4 py-5 px-1 transition-colors duration-150 hover:bg-[var(--bg-secondary)]">
                    <span className="flex items-start gap-4 min-w-0">
                      <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-[#EC2424]" strokeWidth={2} />
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="text-[17px] font-bold tracking-[-0.01em]" style={{ color: 'var(--text-primary)' }}>{st.name}</span>
                          {featured && <span className="text-[12px] font-semibold px-2 py-0.5 bg-[#FCEE02] text-[#251F1F]">Gasolina y gasoil</span>}
                        </span>
                        <span className="block t-small mt-0.5">{st.address || st.location}</span>
                        {st.hours &&
                        <span className="mt-1.5 flex flex-wrap gap-x-4 gap-y-0.5 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                            {st.hours.map((h) =>
                          <span key={h.days}>
                                <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{h.days}</span> {h.open ? `${fmt(h.open)} – ${fmt(h.close)}` : 'Cerrado'}
                              </span>
                          )}
                          </span>
                        }
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors group-hover:text-[#EC2424]" style={{ color: 'var(--text-secondary)' }}>
                      <span className="hidden sm:inline">Cómo llegar</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                </li>);
            })}
          </ul>
        </div>
      </div>
    </section>);

}
