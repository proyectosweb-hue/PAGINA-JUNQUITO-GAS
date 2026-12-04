import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Store, Truck, Check, ArrowRight, MessageCircle, CalendarCheck } from 'lucide-react';
import { AnimateOnScroll } from './AnimateOnScroll';
import { DARK, ORANGE, RED, YELLOW, SectionHeading } from './brand';
import { waLink, WhatsAppIcon } from './WhatsAppButton';

// Para poner foto en una tarjeta: copia la imagen en /public y escribe su ruta en "image".
const offers = [
{
  key: 'hogar',
  alt: 'Técnico de Junquito Gas con la pistola de llenado de GLP',
  pos: '50% 72%',
  icon: Home,
  color: ORANGE,
  image: '/llenado-glp-tecnico.webp',
  product: 'GLP',
  title: 'Para tu hogar',
  text: 'Instalamos tu tanque de GLP y lo llenamos en tu casa. Tú no tienes que salir a buscar el gas.',
  bullets: ['Instalación de tanques de GLP', 'Llenado en tu casa con nuestra flota', 'Cobertura en todo el país'],
  message: 'Hola Junquito Gas, quiero pedir GLP para mi hogar.'
},
{
  key: 'negocio',
  alt: 'Cliente pagando con tarjeta a un despachador de Junquito Gas',
  pos: '50% 55%',
  icon: Store,
  color: RED,
  image: '/pago-tarjeta-negocio.webp',
  product: 'GLP',
  title: 'Para tu negocio',
  text: 'Restaurantes, panaderías, lavanderías, hoteles y comercios: mantén tu negocio funcionando sin interrupciones.',
  bullets: ['Tanques de 60 a 1,000 galones', 'Entrega en tu negocio', 'Crédito comercial para empresas'],
  message: 'Hola Junquito Gas, quiero pedir GLP para mi negocio.'
},
{
  key: 'operacion',
  alt: 'Camión cisterna de Junquito Gas',
  pos: '60% 55%',
  icon: Truck,
  color: DARK,
  image: '/camion-glp.webp',
  product: 'Gasoil y GLP',
  title: 'Para tu operación',
  text: 'Flotas, plantas eléctricas, maquinaria, construcción y fincas: llevamos el combustible hasta donde trabajas.',
  bullets: ['Gasoil y GLP en tu operación', 'Entrega con nuestros camiones', 'Crédito comercial para empresas'],
  message: 'Hola Junquito Gas, quiero pedir gasoil o GLP para mi operación.'
}];


const steps = [
{ icon: MessageCircle, title: 'Escríbenos por WhatsApp', text: 'Cuéntanos qué necesitas y dónde.' },
{ icon: CalendarCheck, title: 'Coordinamos tu pedido', text: 'Cantidad, fecha y dirección de entrega.' },
{ icon: Truck, title: 'Te lo llevamos', text: 'Con nuestra flota, en todo el país.' }];


export function DeliverySection() {
  const navigate = useNavigate();
  const goSolicitar = () => {
    navigate('/solicitar');
    window.scrollTo(0, 0);
  };

  return (
    <section className="py-14 sm:py-24 transition-colors duration-300" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="container mx-auto px-6 md:px-12 max-w-screen-2xl">
        <AnimateOnScroll>
          <SectionHeading
            kicker="Servicio a domicilio en todo el país"
            title="Llevamos la energía"
            accent="a donde la necesitas"
            description="GLP y gasoil entregados con nuestra propia flota en tu hogar, tu negocio o tu operación, en toda la República Dominicana." />

        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {offers.map((o, index) =>
          <AnimateOnScroll key={o.key} delay={index * 0.1} direction="up" className="h-full">
              <article
              className="h-full rounded-2xl border overflow-hidden flex flex-col"
              style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>

                {/* Cabecera: foto (cuando la haya) o bloque de color con el ícono */}
                <div
                className="relative h-32 sm:h-52 overflow-hidden"
                style={{ backgroundColor: o.color === DARK ? 'var(--panel-dark)' : o.color }}>
                  {o.image ?
                <img src={o.image} alt={o.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: o.pos }} /> :

                <>
                      <o.icon
                    className="absolute -right-6 -bottom-8 w-48 h-48 text-white/10"
                    strokeWidth={1.25} />

                      <span className="absolute left-6 bottom-4 sm:bottom-6 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-white/15 flex items-center justify-center">
                        <o.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" strokeWidth={2} />
                      </span>
                    </>
                }
                  <span
                  className="absolute left-6 top-4 sm:top-6 text-[11px] font-black uppercase tracking-[0.18em] px-3 py-1.5 rounded-full"
                  style={{ backgroundColor: YELLOW, color: DARK }}>

                    {o.product}
                  </span>
                </div>

                <div className="p-5 sm:p-7 flex-1 flex flex-col">
                  <h3 className="text-2xl font-black tracking-tight" style={{ color: 'var(--text-primary)' }}>
                    {o.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {o.text}
                  </p>
                  <ul className="mt-4 sm:mt-5 space-y-2 sm:space-y-2.5">
                    {o.bullets.map((b) =>
                  <li key={b} className="flex items-start gap-2.5 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                        <span className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(251,144,13,0.15)' }}>
                          <Check className="w-3.5 h-3.5" style={{ color: ORANGE }} strokeWidth={3} />
                        </span>
                        {b}
                      </li>
                  )}
                  </ul>

                  <div className="mt-auto pt-5 sm:pt-7 flex flex-col gap-2 sm:gap-3">
                    <a
                    href={waLink(o.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-white text-sm font-black uppercase tracking-wider transition-transform duration-200 hover:-translate-y-0.5"
                    style={{ backgroundColor: RED, boxShadow: '0 12px 24px -12px rgba(236,36,36,0.8)' }}>

                      <WhatsAppIcon className="w-5 h-5" />
                      Pedir por WhatsApp
                    </a>
                    <button
                    onClick={goSolicitar}
                    className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.15em] py-2 transition-opacity hover:opacity-70"
                    style={{ color: 'var(--text-secondary)' }}>

                      Solicitar tanque o crédito
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            </AnimateOnScroll>
          )}
        </div>

        {/* Cómo funciona */}
        <AnimateOnScroll direction="up">
          <div className="relative mt-8 rounded-2xl overflow-hidden text-white" style={{ backgroundColor: 'var(--panel-dark)' }}>
            <span className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: YELLOW }} />
            <div className="grid grid-cols-1 lg:grid-cols-[3fr_9fr] gap-8 p-7 sm:p-10 items-center">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/55">Así de fácil</span>
                <p className="mt-2 text-2xl sm:text-3xl font-black leading-tight">Cómo pedir</p>
              </div>
              <ol className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {steps.map((s, i) =>
                <li key={s.title} className="flex items-start gap-4">
                    <span
                    className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 text-lg font-black"
                    style={{ backgroundColor: YELLOW, color: DARK }}>

                      {i + 1}
                    </span>
                    <div>
                      <p className="font-bold text-base">{s.title}</p>
                      <p className="mt-1 text-sm text-white/65">{s.text}</p>
                    </div>
                  </li>
                )}
              </ol>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>);

}

// Franja de aviso arriba de la portada
export function DeliveryBar() {
  return (
    <a
      href={waLink('Hola Junquito Gas, quiero pedir GLP o gasoil a domicilio.')}
      target="_blank"
      rel="noopener noreferrer"
      className="group block text-center px-4 py-2.5 text-xs sm:text-sm font-bold"
      style={{ backgroundColor: YELLOW, color: DARK }}>

      <span className="inline-flex items-center gap-2 flex-wrap justify-center">
        <Truck className="w-4 h-4" strokeWidth={2.5} />
        <span className="hidden sm:inline">Llevamos GLP y gasoil a tu hogar, negocio u operación en todo el país</span>
        <span className="sm:hidden">GLP y gasoil a domicilio en todo el país</span>
        <span className="inline-flex items-center gap-1 underline underline-offset-4 decoration-2">
          Pídelo por WhatsApp
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </span>
    </a>);

}
