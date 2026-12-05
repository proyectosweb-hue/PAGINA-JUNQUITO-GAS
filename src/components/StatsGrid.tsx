import React from 'react';

const stats = [
{ value: '31', label: 'Años de trayectoria', desc: 'Sirviendo a República Dominicana' },
{ value: '10', label: 'Estaciones', desc: 'En el Cibao y Santo Domingo' },
{ value: '183', label: 'Colaboradores', desc: 'Gente Junquito' }];


export function StatsGrid() {
  return (
    <section className="py-14 lg:py-20 border-y rule" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="wrap grid lg:grid-cols-[4fr_8fr] gap-10 lg:gap-16 items-end">
        <div>
          <p className="eyebrow">Trayectoria</p>
          <p className="t-h3 mt-4 max-w-[360px]" style={{ color: 'var(--text-primary)' }}>
            Una empresa dominicana que lleva más de tres décadas moviendo al país.
          </p>
        </div>
        <dl className="grid grid-cols-3">
          {stats.map((s, i) =>
          <div key={s.label} className={`${i ? 'pl-4 sm:pl-8 border-l rule' : ''} pr-4 sm:pr-8`}>
              <dd className="text-[40px] sm:text-[56px] lg:text-[64px] leading-none font-extrabold tracking-[-0.04em] tabular-nums" style={{ color: 'var(--text-primary)' }}>
                {s.value}
              </dd>
              <dt className="mt-3 text-[14px] sm:text-[15px] font-bold" style={{ color: 'var(--text-primary)' }}>{s.label}</dt>
              <p className="mt-1 text-[12px] sm:text-[13px] leading-snug" style={{ color: 'var(--text-muted)' }}>{s.desc}</p>
            </div>
          )}
        </dl>
      </div>
    </section>);

}
