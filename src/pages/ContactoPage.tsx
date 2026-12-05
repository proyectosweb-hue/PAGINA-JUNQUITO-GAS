import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Phone, Mail, MapPin, ChevronDown } from 'lucide-react';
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
  a: 'Completa el formulario de la sección Trabaja con nosotros en la página de inicio y adjunta tu currículum.'
}];


export function ContactoPage() {
  const navigate = useNavigate();
  const quickLinks = [
  { title: 'Pedir GLP o gasoil a domicilio', text: 'Te lo llevamos a tu hogar, negocio u operación.', href: waLink('Hola Junquito Gas, quiero pedir GLP o gasoil a domicilio.'), external: true },
  { title: 'Solicitar tanque o crédito', text: 'Tanques de 60 a 1,000 galones y crédito comercial.', to: '/solicitar' },
  { title: 'Ver precios de la semana', text: 'Precios oficiales del MICM, actualizados cada semana.', href: '/#precios' },
  { title: 'Trabaja con nosotros', text: 'Envíanos tu currículum y forma parte del equipo.', href: '/#carreras' }];

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* Encabezado */}
      <section className="pt-16 md:pt-[100px] lg:pt-[116px] border-b rule">
        <div className="wrap grid lg:grid-cols-[7fr_5fr] gap-10 lg:gap-16 items-end">
          <div className="pt-8 pb-10 lg:pt-12 lg:pb-16">
            <nav aria-label="Ruta" className="t-small flex items-center gap-2">
              <a href="/" onClick={(e) => {e.preventDefault();navigate('/');window.scrollTo(0, 0);}} className="hover:underline underline-offset-4">Inicio</a>
              <span aria-hidden="true">/</span>
              <span style={{ color: 'var(--text-primary)' }}>Contacto</span>
            </nav>
            <h1 className="t-h1 mt-6" style={{ color: 'var(--text-primary)' }}>Contáctanos</h1>
            <p className="t-lead mt-4 max-w-[560px]">
              Pide tu GLP o gasoil a domicilio, solicita tu tanque o resuelve cualquier duda. Nuestro equipo te atiende por
              WhatsApp, por teléfono o por correo.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href={waLink('Hola Junquito Gas, quisiera información.')} target="_blank" rel="noopener noreferrer" className="btn-wa">
                <WhatsAppIcon className="w-5 h-5" /> Escríbenos por WhatsApp
              </a>
              <a href={`tel:${PHONE}`} className="btn-secondary">
                <Phone className="w-4 h-4" /> 809-247-2104
              </a>
            </div>
          </div>
          <figure className="hidden lg:block self-stretch relative">
            <img
              src="/atencion-cliente.webp"
              alt="Despachador de Junquito Gas en la estación"
              width={800}
              height={1200}
              className="absolute inset-0 w-full h-full object-cover object-[50%_20%]" />
          </figure>
        </div>
      </section>

      {/* Canales */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="wrap">
          <SectionHeading kicker="Atención al cliente" title="Canales de contacto" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l rule">
            {channels.map((c) =>
            <a
              key={c.title}
              href={c.href}
              target={c.external ? '_blank' : undefined}
              rel={c.external ? 'noopener noreferrer' : undefined}
              className="group border-r border-b rule p-6 lg:p-8 flex flex-col transition-colors duration-150 hover:bg-[var(--card-bg)]">
                <c.icon className="w-5 h-5" style={{ color: 'var(--text-muted)' }} />
                <h3 className="mt-5 text-[13px] font-semibold" style={{ color: 'var(--text-muted)' }}>{c.title}</h3>
                <p className="mt-1 text-[17px] font-bold leading-snug break-words" style={{ color: 'var(--text-primary)' }}>{c.value}</p>
                <p className="t-body mt-2">{c.note}</p>
                <span className="mt-auto pt-6 link-arrow text-sm">
                  Contactar <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Atajos y preguntas */}
      <section className="section">
        <div className="wrap grid lg:grid-cols-[5fr_7fr] gap-12 lg:gap-20">
          <div>
            <p className="eyebrow">Te ayudamos</p>
            <h2 className="t-h2 mt-4" style={{ color: 'var(--text-primary)' }}>¿Qué necesitas?</h2>
            <ul className="mt-8 border-t rule">
              {quickLinks.map((l) => {
                const inner =
                <>
                    <span>
                      <span className="block text-[17px] font-bold" style={{ color: 'var(--text-primary)' }}>{l.title}</span>
                      <span className="t-body block mt-1">{l.text}</span>
                    </span>
                    <ArrowRight className="w-5 h-5 flex-shrink-0 transition-transform duration-200 group-hover:translate-x-1" style={{ color: 'var(--text-primary)' }} />
                  </>;
                const cls = 'group flex items-center justify-between gap-6 py-5';
                return (
                  <li key={l.title} className="border-b rule">
                    {'to' in l && l.to ?
                    <Link to={l.to} onClick={() => window.scrollTo(0, 0)} className={cls}>{inner}</Link> :
                    <a href={l.href} target={l.external ? '_blank' : undefined} rel={l.external ? 'noopener noreferrer' : undefined} className={cls}>{inner}</a>
                    }
                  </li>);
              })}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Preguntas frecuentes</p>
            <h2 className="t-h2 mt-4" style={{ color: 'var(--text-primary)' }}>Respuestas rápidas</h2>
            <div className="mt-8 border-t rule">
              {faqs.map((f) =>
              <details key={f.q} className="group border-b rule">
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none py-5">
                    <h3 className="text-[17px] font-bold" style={{ color: 'var(--text-primary)' }}>{f.q}</h3>
                    <ChevronDown className="w-5 h-5 flex-shrink-0 transition-transform duration-200 group-open:rotate-180" style={{ color: 'var(--text-muted)' }} />
                  </summary>
                  <p className="t-body pb-6 -mt-1 max-w-text">{f.a}</p>
                </details>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>);

}
