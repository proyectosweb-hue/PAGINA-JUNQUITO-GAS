import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Phone, Mail, MapPin, Truck, FileText, Fuel, Briefcase, ChevronDown } from 'lucide-react';
import { AnimateOnScroll } from '../components/AnimateOnScroll';
import { Footer } from '../components/Footer';
import { ORANGE, RED, YELLOW, SectionHeading, BlurBg } from '../components/brand';
import { waLink, WhatsAppIcon } from '../components/WhatsAppButton';

const PHONE = '+18092472104';
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Av+Presidente+Antonio+Guzman+Fernandez+Santiago+RD';

const channels = [
{
  icon: WhatsAppIcon,
  title: 'WhatsApp',
  value: '809-247-2104',
  note: 'La forma más rápida de pedir o consultar.',
  href: waLink('Hola Junquito Gas, quisiera información.'),
  color: '#25D366',
  external: true
},
{
  icon: Phone,
  title: 'Teléfono',
  value: '+1-809-247-2104',
  note: 'Llámanos para pedidos y consultas.',
  href: `tel:${PHONE}`,
  color: RED,
  external: false
},
{
  icon: Mail,
  title: 'Correo electrónico',
  value: 'info@junquitogas.com',
  note: 'Para cotizaciones y temas administrativos.',
  href: 'mailto:info@junquitogas.com',
  color: ORANGE,
  external: false
},
{
  icon: MapPin,
  title: 'Oficina',
  value: 'Av. Presidente Antonio Guzmán Fernández, Santiago de los Caballeros',
  note: 'Ver ubicación en el mapa.',
  href: MAPS_URL,
  color: '#251F1F',
  external: true
}];


const faqs = [
{
  q: '¿Llevan GLP y gasoil a domicilio?',
  a: 'Sí. Llevamos GLP y gasoil a hogares, negocios y operaciones en todo el país con nuestra propia flota. Escríbenos por WhatsApp con lo que necesitas y la dirección de entrega.'
},
{
  q: '¿Instalan tanques de GLP?',
  a: 'Sí. Instalamos tanques de GLP de 60, 120, 250, 500 y 1,000 galones. Puedes solicitar el tuyo desde la página Solicitar servicio.'
},
{
  q: '¿Ofrecen crédito a empresas?',
  a: 'Sí. Las empresas pueden solicitar crédito comercial en el segundo paso del formulario de Solicitar servicio.'
},
{
  q: '¿Dónde veo los precios de los combustibles?',
  a: 'En la sección Precios de la semana de nuestra página de inicio. Publicamos los precios oficiales del MICM y los actualizamos cada semana.'
},
{
  q: '¿Cómo puedo trabajar con ustedes?',
  a: 'Completa el formulario de la sección Trabaja con nosotros en la página de inicio y adjunta tu currículum al correo que se abre.'
}];


export function ContactoPage() {
  const navigate = useNavigate();

  const quickLinks = [
  { icon: Truck, title: 'Pedir GLP o gasoil a domicilio', text: 'Te lo llevamos a tu hogar, negocio u operación.', href: waLink('Hola Junquito Gas, quiero pedir GLP o gasoil a domicilio.'), external: true },
  { icon: FileText, title: 'Solicitar tanque o crédito', text: 'Tanques de 60 a 1,000 galones y crédito comercial.', to: '/solicitar' },
  { icon: Fuel, title: 'Ver precios de la semana', text: 'Precios oficiales del MICM actualizados cada semana.', href: '/#precios' },
  { icon: Briefcase, title: 'Trabaja con nosotros', text: 'Envíanos tu currículum y forma parte del equipo.', href: '/#carreras' }];


  return (
    <div className="min-h-screen transition-colors duration-300" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* Encabezado oscuro con foto */}
      <section className="relative pt-20 sm:pt-28 text-white overflow-hidden" style={{ backgroundColor: 'var(--panel-dark)' }}>
        <BlurBg src="/estacion-burende.webp" position="50% 35%" />
        <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-screen-2xl pt-8 sm:pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-10 lg:items-center">
            <div className="lg:py-12">
              <button
                onClick={() => {
                  navigate('/');
                  window.scrollTo(0, 0);
                }}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-white/70 transition-colors hover:text-[#FCEE02]">

                <ArrowLeft className="w-4 h-4" />
                Volver al inicio
              </button>
              <span className="mt-8 flex items-center gap-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-white/80">
                <span className="w-10 sm:w-14 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: YELLOW }} />
                Estamos para servirte
              </span>
              <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05]">
                Contácta<span style={{ color: YELLOW }}>nos</span>
              </h1>
              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-white/75">
                Pide tu GLP o gasoil a domicilio, solicita tu tanque o resuelve cualquier duda. Nuestro equipo te
                atiende por WhatsApp, por teléfono o por correo.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={waLink('Hola Junquito Gas, quisiera información.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-white text-sm font-black uppercase tracking-wider transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: '#25D366', boxShadow: '0 14px 28px -14px rgba(37,211,102,0.8)' }}>

                  <WhatsAppIcon className="w-5 h-5" />
                  Escríbenos por WhatsApp
                </a>
                <a
                  href={`tel:${PHONE}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-white text-sm font-black uppercase tracking-wider border-2 border-white/80 transition-colors hover:bg-white hover:text-[#251F1F]">

                  <Phone className="w-5 h-5" />
                  809-247-2104
                </a>
              </div>
              <div className="mt-6 flex items-center gap-4 text-sm text-white/70">
                <span>Síguenos:</span>
                <a href="https://www.facebook.com/junquitogas/?locale=es_LA" target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4 hover:text-[#FCEE02]">
                  Facebook
                </a>
                <a href="https://www.instagram.com/junquitogas/" target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4 hover:text-[#FCEE02]">
                  Instagram
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm lg:max-w-[420px] lg:mr-0 lg:self-end">
              <span className="absolute -inset-x-2 bottom-0 h-1/2 rounded-t-3xl" style={{ backgroundColor: YELLOW }} aria-hidden="true" />
              <img
                src="/atencion-cliente.webp"
                alt="Despachador de Junquito Gas en la estación"
                width={800}
                height={1200}
                className="relative w-full aspect-[4/5] object-cover object-top rounded-t-3xl" />

            </div>
          </div>
        </div>
      </section>

      {/* Canales */}
      <section className="py-16 sm:py-20" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container mx-auto px-6 md:px-12 max-w-screen-2xl">
          <AnimateOnScroll>
            <SectionHeading kicker="Atención al cliente" title="Canales de" accent="contacto" />
          </AnimateOnScroll>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {channels.map((c, i) =>
            <AnimateOnScroll key={c.title} delay={i * 0.08} direction="up" className="h-full">
                <a
                href={c.href}
                target={c.external ? '_blank' : undefined}
                rel={c.external ? 'noopener noreferrer' : undefined}
                className="group h-full rounded-2xl border p-6 flex flex-col transition-colors duration-300 hover:border-[#FB900D]"
                style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>

                  <span className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ backgroundColor: c.color }}>
                    <c.icon className="w-6 h-6 text-white" />
                  </span>
                  <h3 className="text-lg font-black" style={{ color: 'var(--text-primary)' }}>{c.title}</h3>
                  <p className="mt-1 text-base font-semibold break-words" style={{ color: 'var(--text-primary)' }}>{c.value}</p>
                  <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>{c.note}</p>
                  <span className="mt-auto pt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em]" style={{ color: RED }}>
                    Contactar <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </a>
              </AnimateOnScroll>
            )}
          </div>
        </div>
      </section>

      {/* Atajos */}
      <section className="py-16 sm:py-20" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="container mx-auto px-6 md:px-12 max-w-screen-2xl">
          <AnimateOnScroll>
            <SectionHeading kicker="Te ayudamos" title="¿Qué" accent="necesitas?" />
          </AnimateOnScroll>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickLinks.map((l, i) => {
              const inner =
              <>
                  <l.icon className="w-7 h-7" style={{ color: ORANGE }} strokeWidth={2} />
                  <h3 className="mt-4 text-lg font-black leading-snug" style={{ color: 'var(--text-primary)' }}>{l.title}</h3>
                  <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>{l.text}</p>
                  <ArrowRight className="mt-auto pt-4 w-9 h-9" style={{ color: RED }} />
                </>;

              const cls = 'h-full rounded-2xl border p-6 flex flex-col transition-colors duration-300 hover:border-[#FB900D]';
              const style = { backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' };
              return (
                <AnimateOnScroll key={l.title} delay={i * 0.08} direction="up" className="h-full">
                  {'to' in l && l.to ?
                  <Link to={l.to} onClick={() => window.scrollTo(0, 0)} className={cls} style={style}>{inner}</Link> :

                  <a
                    href={l.href}
                    target={l.external ? '_blank' : undefined}
                    rel={l.external ? 'noopener noreferrer' : undefined}
                    className={cls}
                    style={style}>

                      {inner}
                    </a>
                  }
                </AnimateOnScroll>);

            })}
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="py-16 sm:py-20" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container mx-auto px-6 md:px-12 max-w-screen-2xl">
          <AnimateOnScroll>
            <SectionHeading kicker="Respuestas rápidas" title="Preguntas" accent="frecuentes" />
          </AnimateOnScroll>
          <div className="max-w-4xl space-y-3">
            {faqs.map((f) =>
            <details
              key={f.q}
              className="group rounded-2xl border px-6 py-5"
              style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>

                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                  <h3 className="text-base sm:text-lg font-black" style={{ color: 'var(--text-primary)' }}>{f.q}</h3>
                  <ChevronDown className="w-5 h-5 flex-shrink-0 transition-transform duration-300 group-open:rotate-180" style={{ color: RED }} />
                </summary>
                <p className="mt-3 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{f.a}</p>
              </details>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>);

}
