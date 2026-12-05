import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { waLink } from './WhatsAppButton';

const socials = [
{ label: 'Facebook', href: 'https://www.facebook.com/junquitogas/?locale=es_LA' },
{ label: 'Instagram', href: 'https://www.instagram.com/junquitogas/' },
{ label: 'WhatsApp', href: 'https://wa.me/18092472104' }];


const columns = [
{
  title: 'Servicios',
  links: [
  { label: 'GLP y gasoil a domicilio', href: '/#domicilio' },
  { label: 'Instalación de tanques', href: '/solicitar' },
  { label: 'Crédito comercial', href: '/#credito' },
  { label: 'Precios de la semana', href: '/#precios' }]

},
{
  title: 'Empresa',
  links: [
  { label: 'Nuestras estaciones', href: '/#estaciones' },
  { label: 'Seguridad con el GLP', href: '/#consejos-seguridad' },
  { label: 'Trabaja con nosotros', href: '/#carreras' },
  { label: 'Contacto', href: '/contacto' }]

}];


export function Footer() {
  return (
    <footer className="bg-[#1C1717] text-white">
      {/* Llamado final */}
      <div className="border-b border-white/10">
        <div className="wrap py-12 lg:py-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <p className="text-[24px] sm:text-[28px] font-extrabold tracking-[-0.025em] leading-tight">¿Necesitas GLP o gasoil?</p>
            <p className="mt-2 text-white/65">Escríbenos o llámanos y coordinamos tu entrega.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={waLink('Hola Junquito Gas, quiero hacer un pedido.')} target="_blank" rel="noopener noreferrer" className="btn-wa">
              Pedir por WhatsApp
            </a>
            <a href="tel:+18092472104" className="btn border border-white/30 text-white hover:border-white hover:bg-white/5">
              809-247-2104
            </a>
          </div>
        </div>
      </div>

      <div className="wrap py-12 lg:py-16 grid grid-cols-2 lg:grid-cols-[4fr_2fr_2fr_3fr] gap-x-8 gap-y-10">
        <div className="col-span-2 lg:col-span-1">
          <img src="/logo-junquito-gas.webp" alt="Junquito Gas" width={600} height={320} loading="lazy" className="h-14 w-auto" />
          <p className="mt-5 max-w-[340px] text-[15px] leading-[1.6] text-white/60">
            Comercialización de GLP, gasolina y gasoil en República Dominicana desde hace más de 30 años.
          </p>
          <ul className="mt-6 flex gap-5 text-sm font-semibold">
            {socials.map((s) =>
            <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-white underline-offset-4 hover:underline">
                  {s.label}
                </a>
              </li>
            )}
          </ul>
        </div>

        {columns.map((c) =>
        <nav key={c.title} aria-label={c.title}>
            <p className="text-[13px] font-semibold text-white/45">{c.title}</p>
            <ul className="mt-4 space-y-3 text-[15px]">
              {c.links.map((l) =>
            <li key={l.label}>
                  {l.href.startsWith('/#') ?
              <a href={l.href} className="text-white/80 hover:text-white transition-colors">{l.label}</a> :
              <Link to={l.href} onClick={() => window.scrollTo(0, 0)} className="text-white/80 hover:text-white transition-colors">{l.label}</Link>
              }
                </li>
            )}
            </ul>
          </nav>
        )}

        <div className="col-span-2 lg:col-span-1">
          <p className="text-[13px] font-semibold text-white/45">Oficina principal</p>
          <address className="mt-4 not-italic text-[15px] leading-[1.7] text-white/80">
            Av. Presidente Antonio Guzmán Fernández
            <br />
            Santiago de los Caballeros, República Dominicana
          </address>
          <p className="mt-4 text-[15px] leading-[1.8]">
            <a href="tel:+18092472104" className="block text-white hover:text-[#FCEE02] transition-colors">+1 809-247-2104</a>
            <a href="mailto:info@junquitogas.com" className="block text-white/80 hover:text-white transition-colors">info@junquitogas.com</a>
          </p>
          <Link to="/contacto" onClick={() => window.scrollTo(0, 0)} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white">
            Todas las formas de contacto <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-[13px] text-white/45">
          <p>&copy; 2026 Junquito Gas, S.R.L. · RNC 1-30-16152-6 · Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <Link to="/privacidad" onClick={() => window.scrollTo(0, 0)} className="hover:text-white transition-colors">Política de Privacidad</Link>
            <Link to="/terminos" onClick={() => window.scrollTo(0, 0)} className="hover:text-white transition-colors">Términos de Servicio</Link>
          </div>
        </div>
      </div>
    </footer>);

}
