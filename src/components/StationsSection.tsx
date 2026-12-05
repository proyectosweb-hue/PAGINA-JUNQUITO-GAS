import React from 'react';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { AnimateOnScroll } from './AnimateOnScroll';
import { ORANGE, RED, SectionHeading } from './brand';

export const stations = [
{
  name: 'Ciruelo Gas',
  location: 'Santiago',
  mapsUrl:
  'https://www.google.com/maps/search/?api=1&query=Ciruelo+Gas+Santiago+RD'
},
{
  name: 'Baitoa Gas',
  location: 'Santiago',
  mapsUrl:
  'https://www.google.com/maps/search/?api=1&query=Baitoa+Gas+Santiago+RD'
},
{
  name: 'La Herradura Gas',
  location: 'Santiago-Sajoma',
  mapsUrl:
  'https://www.google.com/maps/search/?api=1&query=La+Herradura+Gas+Santiago+RD'
},
{
  name: 'Verdun Gas',
  location: 'San José De Las Matas',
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
  mapsUrl:
  'https://www.google.com/maps/search/?api=1&query=Monumental+Gas+Santo+Domingo+Distrito+Nacional+RD'
},
{
  name: 'Estación El Puente',
  location: 'Santiago - Plaza Jardines Bella Vista',
  mapsUrl: 'https://maps.app.goo.gl/WA1ZwSVmuasLcXxb8'
}];


export function StationsSection() {
  return (
    <section
      className="py-14 sm:py-24 transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-primary)' }}>
      
      <div className="container mx-auto px-6 md:px-12 max-w-screen-2xl">
        <AnimateOnScroll>
          <SectionHeading
            kicker={`${stations.length} ubicaciones`}
            title="Nuestras"
            accent="estaciones"
            description="Encuentra la estación más cercana a ti. Estamos estratégicamente ubicados para brindarte el mejor servicio."
            aside={
            <div className="grid grid-cols-2 gap-3 w-full max-w-md lg:w-[440px]">
                <img
                src="/estacion-burende.webp"
                alt="Estación Burende Gas de Junquito Gas"
                width={635}
                height={800}
                loading="lazy"
                className="w-full aspect-[4/3] sm:aspect-[4/5] object-cover rounded-2xl" />
              
                <img
                src="/despacho-glp.webp"
                alt="Despachador de Junquito Gas llenando GLP a un vehículo"
                width={900}
                height={900}
                loading="lazy"
                className="w-full aspect-[4/3] sm:aspect-[4/5] object-cover object-[45%_40%] rounded-2xl" />
              
              </div>
            } />
          
        </AnimateOnScroll>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
          {stations.map((station, index) =>
          <AnimateOnScroll key={station.name} delay={index % 5 * 0.06} direction="up">
              <a
              href={station.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-full rounded-2xl border flex flex-col transition-colors duration-300 hover:border-[#FB900D]"
              style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
              
                <div className="p-4 sm:p-6 flex-1">
                  <span
                  className="hidden sm:inline-flex w-10 h-10 rounded-xl items-center justify-center mb-5"
                  style={{ backgroundColor: 'rgba(251,144,13,0.12)' }}>
                  
                    <MapPin className="w-5 h-5" style={{ color: ORANGE }} strokeWidth={2.25} />
                  </span>
                  <h3
                  className="text-base sm:text-xl font-black tracking-tight leading-snug"
                  style={{ color: 'var(--text-primary)' }}>
                  
                    {station.name}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-snug" style={{ color: 'var(--text-secondary)' }}>
                    {station.location}
                  </p>
                </div>
                <span
                className="px-4 sm:px-6 py-2.5 sm:py-4 border-t flex items-center justify-between text-[10px] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.15em]"
                style={{ borderColor: 'var(--border-color)', color: RED }}>
                
                  Ver en el mapa
                  <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2.5} />
                
                </span>
              </a>
            </AnimateOnScroll>
          )}
        </div>
      </div>
    </section>);

}
