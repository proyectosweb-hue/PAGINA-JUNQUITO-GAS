import React, { useState } from 'react';
import { ShieldCheck, HeadphonesIcon, Fuel, ArrowRight, Phone, ChevronDown, AlertTriangle } from 'lucide-react';
import { AnimateOnScroll } from './AnimateOnScroll';
import { DARK, ORANGE, RED, YELLOW, SectionHeading } from './brand';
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


function scrollTo(id: string) {
  scrollToId(id);
}

const linkBtn =
'inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] transition-opacity hover:opacity-70';

function Card({
  icon: Icon,
  bg,
  fg,
  title,
  children,
  actions




}: {icon: any;bg: string;fg: string;title: string;children: React.ReactNode;actions: React.ReactNode;}) {
  return (
    <div
      className="h-full rounded-2xl p-5 sm:p-8 border flex flex-col transition-colors duration-300 hover:border-[#FB900D]"
      style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>

      <div className="flex items-center gap-4 sm:block mb-3">
        <span className="inline-flex w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl items-center justify-center flex-shrink-0 sm:mb-6" style={{ backgroundColor: bg }}>
          <Icon className="w-6 h-6 sm:w-7 sm:h-7" style={{ color: fg }} strokeWidth={2} />
        </span>
        <h3 className="text-xl sm:text-2xl font-black tracking-tight" style={{ color: 'var(--text-primary)' }}>
          {title}
        </h3>
      </div>
      <div className="leading-relaxed text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
        {children}
      </div>
      <div className="mt-auto pt-5 sm:pt-6 flex flex-col gap-3">
        <div className="border-t" style={{ borderColor: 'var(--border-color)' }} />
        {actions}
      </div>
    </div>);

}

export function ServicesSection() {
  const [showTips, setShowTips] = useState(false);

  return (
    <section
      className="py-14 sm:py-24 transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-primary)' }}>

      <div className="container mx-auto px-6 md:px-12 max-w-screen-2xl">
        <AnimateOnScroll>
          <SectionHeading
            kicker="Lo que ofrecemos"
            title="Nuestros"
            accent="servicios"
            description="Combustible de calidad, atención rápida y seguridad en cada entrega." />

        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          <AnimateOnScroll delay={0} direction="up" className="h-full">
            <Card
              icon={Fuel}
              bg={ORANGE}
              fg="#FFFFFF"
              title="Combustibles de calidad"
              actions={
              <>
                  <button onClick={() => scrollTo('precios')} className={linkBtn} style={{ color: RED }}>
                    Ver precios de la semana <ArrowRight className="w-4 h-4" />
                  </button>
                  <button onClick={() => scrollTo('estaciones')} className={linkBtn} style={{ color: 'var(--text-secondary)' }}>
                    Ver nuestras estaciones <ArrowRight className="w-4 h-4" />
                  </button>
                </>
              }>

              GLP en nuestras estaciones, y gasolina y gasoil en la Estación El Puente, con los precios
              oficiales de cada semana.
            </Card>
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.1} direction="up" className="h-full">
            <Card
              icon={HeadphonesIcon}
              bg={RED}
              fg="#FFFFFF"
              title="Atención directa"
              actions={
              <>
                  <a
                  href={waLink('Hola Junquito Gas, tengo una consulta.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkBtn}
                  style={{ color: '#16A34A' }}>

                    <WhatsAppIcon className="w-4 h-4" />
                    Escríbenos por WhatsApp
                  </a>
                  <a href={`tel:${PHONE}`} className={linkBtn} style={{ color: 'var(--text-secondary)' }}>
                    <Phone className="w-4 h-4" /> Llamar al 809-247-2104
                  </a>
                </>
              }>

              Pide, pregunta o coordina una instalación por WhatsApp o por teléfono. Te responde nuestro
              equipo directamente.
            </Card>
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.2} direction="up" className="h-full">
            <Card
              icon={ShieldCheck}
              bg={YELLOW}
              fg={DARK}
              title="Seguridad y confianza"
              actions={
              <>
                  <button
                  onClick={() => {
                    setShowTips((v) => !v);
                    if (!showTips) setTimeout(() => scrollTo('consejos-seguridad'), 50);
                  }}
                  aria-expanded={showTips}
                  aria-controls="consejos-seguridad"
                  className={`${linkBtn} justify-between w-full`}
                  style={{ color: RED }}>

                    {showTips ? 'Ocultar consejos' : 'Consejos de seguridad con el GLP'}
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showTips ? 'rotate-180' : ''}`} />
                  </button>
                </>
              }>

              Instalamos y despachamos con cuidado. Aquí tienes lo que debes saber para usar el GLP de forma
              segura en casa o en tu negocio.
            </Card>
          </AnimateOnScroll>
        </div>

        {showTips &&
        <div
          id="consejos-seguridad"
          className="mt-5 rounded-2xl border p-6 sm:p-8"
          style={{ backgroundColor: 'var(--card-bg)', borderColor: ORANGE }}>
          
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
              <p className="flex items-center gap-3 text-lg sm:text-xl font-black" style={{ color: 'var(--text-primary)' }}>
                <AlertTriangle className="w-6 h-6" style={{ color: ORANGE }} />
                Si sospechas una fuga de gas
              </p>
              <a
              href={`tel:${PHONE}`}
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider"
              style={{ color: RED }}>
              
                <Phone className="w-4 h-4" /> Llámanos: 809-247-2104
              </a>
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {safetyTips.map((t, i) =>
            <li key={t} className="flex items-start gap-3 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                  <span
                className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-black"
                style={{ backgroundColor: YELLOW, color: DARK }}>
                
                    {i + 1}
                  </span>
                  {t}
                </li>
            )}
            </ol>
          </div>
        }
      </div>
    </section>);

}
