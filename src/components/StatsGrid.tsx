import React from 'react';
import { AnimateOnScroll } from './AnimateOnScroll';
import { DARK, YELLOW, BlurBg } from './brand';

const stats = [
{ value: '31', suffix: '', label: 'Años de trayectoria', desc: 'Sirviendo a RD' },
{ value: '10', suffix: '', label: 'Estaciones', desc: 'En el Cibao y Santo Domingo' },
{ value: '183', suffix: '', label: 'Colaboradores', desc: 'Gente Junquito' }];


export function StatsGrid() {
  return (
    <section className="relative" style={{ backgroundColor: DARK }}>
      <BlurBg src="/camion-glp.webp" position="60% 50%" />
      <span className="absolute inset-x-0 top-0 h-1 z-10" style={{ backgroundColor: YELLOW }} />
      <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-screen-2xl py-14 sm:py-20">
        <div className="grid grid-cols-3 gap-y-10">
          {stats.map((stat, index) =>
          <AnimateOnScroll key={stat.label} delay={index * 0.08} direction="up">
              <div
              className={index === 0 ? 'pr-3 sm:pr-8' : 'px-3 sm:px-8 border-l'}
              style={{ borderColor: 'rgba(255,255,255,0.12)' }}>

                <p className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight tabular-nums text-white leading-none">
                  {stat.value}
                  <span style={{ color: YELLOW }}>{stat.suffix}</span>
                </p>
                <p className="mt-3 text-[13px] leading-snug sm:text-base font-bold text-white">{stat.label}</p>
                <p className="mt-1 text-[11px] leading-snug sm:text-sm text-white/55">{stat.desc}</p>
              </div>
            </AnimateOnScroll>
          )}
        </div>
      </div>
    </section>);

}
