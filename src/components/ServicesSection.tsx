import React, { useState } from 'react';
import { ArrowRight, Phone, AlertTriangle } from 'lucide-react';
import { waLink, WhatsAppIcon } from './WhatsAppButton';
import { scrollToId } from '../scroll';

const PHONE = '+18092472104';

const safetyTips = [
'Si hueles a gas, no enciendas luces, interruptores, fósforos ni encendedores.',
'Abre puertas y ventanas para ventilar el lugar.',
'Cierra la válvula del tanque o del cilindro.',
'Sal del lugar y llámanos desde afuera.',
'Revisa posibles fugas con agua y jabón, nunca con fuego.',
'Mantén el tanque en un lugar ventilado y lejos de fuentes de calor.'];


const services = [
{
  title: 'Combustibles en estación',
  text: 'GLP en nuestras estaciones, y gasolina y gasoil en la Estación El Puente, con los precios oficiales de cada semana.',
  links: [
  { label: 'Ver precios de la semana', id: 'precios' },
  { label: 'Ver estaciones', id: 'estaciones' }]

},
{
  title: 'Atención directa',
  text: 'Pide, pregunta o coordina una instalación por WhatsApp o por teléfono. Te responde nuestro equipo directamente.',
  contact: true
},
{
  title: 'Instalación de tanques',
  text: 'Tanques de 60 a 1,000 galones para casas, negocios e industria, instalados por nuestro personal.',
  route: '/solicitar'
}];


export function ServicesSection() {
  return (
    <section className="section" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="wrap grid lg:grid-cols-[5fr_7fr] gap-12 lg:gap-20">
        {/* Servicios */}
        <div>
          <p className="eyebrow">Servicio</p>
          <h2 className="t-h2 mt-4" style={{ color: 'var(--text-primary)' }}>Atención directa y seguridad en cada entrega</h2>
          <ul className="mt-10 border-t rule">
            {services.map((sv) =>
            <li key={sv.title} className="py-7 border-b rule">
                <h3 className="t-h3" style={{ color: 'var(--text-primary)' }}>{sv.title}</h3>
                <p className="t-body mt-2">{sv.text}</p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  {sv.links?.map((l) =>
                <button key={l.id} onClick={() => scrollToId(l.id)} className="link-arrow text-sm">
                      {l.label} <ArrowRight className="w-4 h-4" />
                    </button>
                )}
                  {sv.contact &&
                <>
                      <a href={waLink('Hola Junquito Gas, tengo una consulta.')} target="_blank" rel="noopener noreferrer" className="link-arrow text-sm">
                        <WhatsAppIcon className="w-4 h-4 text-[#1FAF54]" /> Escribir por WhatsApp
                      </a>
                      <a href={`tel:${PHONE}`} className="link-arrow text-sm">
                        <Phone className="w-4 h-4" /> 809-247-2104
                      </a>
                    </>
                }
                  {sv.route &&
                <a href={sv.route} className="link-arrow text-sm">
                      Solicitar instalación <ArrowRight className="w-4 h-4" />
                    </a>
                }
                </div>
              </li>
            )}
          </ul>
        </div>

        {/* Seguridad con el GLP */}
        <div id="consejos-seguridad" className="lg:mt-2 rounded-md overflow-hidden border rule" style={{ backgroundColor: 'var(--bg-secondary)' }}>
          <div className="relative aspect-[16/7] bg-[#251F1F]">
            <img src="/bomba-glp.webp" alt="Despachador de Junquito Gas operando un dispensador de GLP en Herradura Gas" loading="lazy" className="absolute inset-0 w-full h-full object-cover object-[50%_78%]" />
          </div>
          <div className="p-6 sm:p-8 lg:p-10">
            <h3 className="t-h3 flex items-center gap-3" style={{ color: 'var(--text-primary)' }}>
              <AlertTriangle className="w-5 h-5 text-[#EC2424]" /> Seguridad con el GLP
            </h3>
            <p className="t-body mt-2">Lo que debes hacer si sospechas una fuga en tu casa o negocio.</p>
            <ol className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {safetyTips.map((t, i) =>
              <li key={t} className="flex gap-3 text-[15px] leading-snug" style={{ color: 'var(--text-primary)' }}>
                  <span className="text-sm font-bold tabular-nums w-6 flex-shrink-0" style={{ color: 'var(--text-muted)' }}>{String(i + 1).padStart(2, '0')}</span>
                  {t}
                </li>
              )}
            </ol>
            <a href={`tel:${PHONE}`} className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 border-l-[3px] border-[#FCEE02] bg-[#251F1F] text-white px-5 py-4 rounded-sm hover:bg-black transition-colors">
              <span className="text-[15px]">¿Fuga o emergencia? Llámanos</span>
              <span className="font-bold text-lg tabular-nums flex items-center gap-2 whitespace-nowrap"><Phone className="w-4 h-4" /> 809-247-2104</span>
            </a>
          </div>
        </div>
      </div>
    </section>);

}
