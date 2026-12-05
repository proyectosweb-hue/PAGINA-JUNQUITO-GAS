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
  caption: 'Llenado de GLP por nuestro personal',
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
  caption: 'Camión cisterna de 2,500 galones para entregas',
  alt: 'Camión cisterna de GLP de Junquito Gas con capacidad de 2,500 galones',
  pos: '50% 55%',
  icon: Store,
  color: RED,
  image: '/camion-glp.webp',
  product: 'GLP',
  title: 'Para tu negocio',
  text: 'Restaurantes, panaderías, lavanderías, hoteles y comercios: mantén tu negocio funcionando sin interrupciones.',
  bullets: ['Tanques de 60 a 1,000 galones', 'Entrega en tu negocio', 'Crédito comercial para empresas'],
  message: 'Hola Junquito Gas, quiero pedir GLP para mi negocio.'
},
{
  key: 'operacion',
  caption: 'Nuestro equipo y flota propia',
  alt: 'Equipo de Junquito Gas frente a un camión cisterna de 2,500 galones',
  pos: '50% 50%',
  icon: Truck,
  color: DARK,
  image: '/camion-equipo.webp',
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
  const [active, setActive] = React.useState(0);
  const goSolicitar = () => {
    navigate('/solicitar');
    window.scrollTo(0, 0);
  };

  const Detail = ({ o }: { o: (typeof offers)[number] }) =>
  <div>
      <div className="relative aspect-[4/3] lg:aspect-[16/11] overflow-hidden rounded-md bg-[#251F1F]">
        <img src={o.image} alt={o.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: o.pos }} />
        <span className="absolute left-0 bottom-0 bg-[#251F1F] text-white text-[13px] font-semibold px-3 py-2">{o.caption}</span>
      </div>
      <ul className="mt-6 grid sm:grid-cols-3 gap-x-6 gap-y-3">
        {o.bullets.map((b) =>
      <li key={b} className="flex gap-2.5 text-[15px] leading-snug" style={{ color: 'var(--text-primary)' }}>
            <Check className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#EC2424]" strokeWidth={3} />
            {b}
          </li>
      )}
      </ul>
      <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
        <a href={waLink(o.message)} target="_blank" rel="noopener noreferrer" className="btn-wa">
          <WhatsAppIcon className="w-5 h-5" /> Pedir por WhatsApp
        </a>
        <button onClick={goSolicitar} className="link-arrow">
          Solicitar tanque o crédito <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>;

  return (
    <section className="section" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="wrap">
        <SectionHeading
          kicker="Entrega a domicilio"
          title="GLP y gasoil donde lo necesites"
          description="Tenemos tanques, flota propia y cobertura en todo el país. Elige lo que necesitas y te lo llevamos." />

        <div className="grid lg:grid-cols-[5fr_7fr] gap-10 lg:gap-16 items-start">
          {/* Lista de opciones */}
          <div role="tablist" aria-label="Tipo de cliente" className="border-t rule">
            {offers.map((o, i) => {
              const on = i === active;
              return (
                <div key={o.key} className="border-b rule">
                  <button
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActive(i)}
                    className="relative w-full text-left py-6 pl-6 pr-4 transition-colors duration-200"
                    style={{ backgroundColor: on ? 'var(--bg-secondary)' : 'transparent' }}>
                    <span className={`absolute left-0 top-0 bottom-0 w-[3px] transition-colors duration-200 ${on ? 'bg-[#EC2424]' : 'bg-transparent'}`} aria-hidden="true" />
                    <span className="flex items-baseline gap-4">
                      <span className="text-sm font-semibold tabular-nums" style={{ color: 'var(--text-muted)' }}>0{i + 1}</span>
                      <span className="flex-1">
                        <span className="t-h3 block" style={{ color: 'var(--text-primary)' }}>{o.title}</span>
                        <span className={`t-body block mt-2 ${on ? '' : 'hidden lg:block lg:line-clamp-1 lg:opacity-70'}`}>{o.text}</span>
                      </span>
                    </span>
                  </button>
                  {/* En celular el detalle se abre debajo de la opción */}
                  {on && <div className="lg:hidden pb-8 pt-2"><Detail o={o} /></div>}
                </div>);
            })}
          </div>

          {/* Detalle en computadora */}
          <div className="hidden lg:block" role="tabpanel">
            <Detail o={offers[active]} />
          </div>
        </div>

        {/* Cómo pedir */}
        <div className="mt-16 lg:mt-20 pt-10 border-t rule grid lg:grid-cols-[3fr_9fr] gap-8">
          <div>
            <p className="eyebrow">Cómo pedir</p>
            <p className="t-h3 mt-3" style={{ color: 'var(--text-primary)' }}>Tres pasos, sin salir de casa</p>
          </div>
          <ol className="grid sm:grid-cols-3 gap-8 sm:gap-6">
            {steps.map((st, i) =>
            <li key={st.title} className="relative">
                <span className="flex items-center gap-3">
                  <span className="w-9 h-9 flex items-center justify-center text-sm font-bold bg-[#FCEE02] text-[#251F1F]">{i + 1}</span>
                  {i < steps.length - 1 && <span className="hidden sm:block flex-1 h-px" style={{ backgroundColor: 'var(--border-color-strong)' }} aria-hidden="true" />}
                </span>
                <p className="mt-4 font-bold text-[17px]" style={{ color: 'var(--text-primary)' }}>{st.title}</p>
                <p className="t-body mt-1">{st.text}</p>
              </li>
            )}
          </ol>
        </div>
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
