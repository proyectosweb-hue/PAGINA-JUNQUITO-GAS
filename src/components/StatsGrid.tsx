import React from 'react';
import { AnimateOnScroll } from './AnimateOnScroll';
import { DARK, YELLOW, BlurBg } from './brand';

const stats = [
{ value: '10', suffix: '', label: 'Estaciones', desc: 'En toda la región' },
{ value: '10,000', suffix: '+', label: 'Clientes satisfechos', desc: 'Confiando en nosotros' },
{ value: '25', suffix: '+', label: 'Años de experiencia', desc: 'Sirviendo a RD' },
{ value: '99', suffix: '%', label: 'Calidad garantizada', desc: 'Producto certificado' }];


export function StatsGrid() {
  return (
    <section className="relative" style={{ backgroundColor: DARK }}>
      <BlurBg src="/camion-glp.webp" position="60% 50%" />
      <span className="absolute inset-x-0 top-0 h-1 z-10" style={{ backgroundColor: YELLOW }} />
      <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-screen-2xl py-14 sm:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10">
          {stats.map((stat, index) =>
          <AnimateOnScroll key={stat.label} delay={index * 0.08} direction="up">
              <div
              className={`${index === 0 ? 'pr-4 sm:pr-8' : index === 2 ? 'pr-4 sm:pr-8 lg:pl-8 lg:border-l' : 'px-4 sm:px-8 border-l'}`}
              style={{ borderColor: 'rgba(255,255,255,0.12)' }}>

                <p className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight tabular-nums text-white leading-none">
                  {stat.value}
                  <span style={{ color: YELLOW }}>{stat.suffix}</span>
                </p>
                <p className="mt-3 text-sm sm:text-base font-bold text-white">{stat.label}</p>
                <p className="mt-1 text-xs sm:text-sm text-white/55">{stat.desc}</p>
              </div>
            </AnimateOnScroll>
          )}
        </div>
      </div>
    </section>);

}
