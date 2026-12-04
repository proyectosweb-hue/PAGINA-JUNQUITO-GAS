import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { DARK, YELLOW } from './brand';

const socials = [
{ label: 'Facebook', href: 'https://www.facebook.com/junquitogas/?locale=es_LA' },
{ label: 'Instagram', href: 'https://www.instagram.com/junquitogas/' },
{ label: 'WhatsApp', href: 'https://wa.me/18092472104' }];


const services = [
'GLP para hogares, negocios y vehículos',
'Instalación de tanques de GLP',
'Entrega a domicilio en todo el país',
'Gasolina y gasoil en Estación El Puente'];


const navLinks = [
{ label: 'Entrega a domicilio', href: '/#domicilio' },
{ label: 'Precios de la semana', href: '/#precios' },
{ label: 'Nuestras estaciones', href: '/#estaciones' },
{ label: 'Trabaja con nosotros', href: '/#carreras' }];


const headingClass = 'text-xs font-bold uppercase tracking-[0.2em] mb-6 text-white/50';
const linkHover = 'transition-colors hover:text-[#FCEE02]';

export function Footer() {
  return (
    <footer className="relative text-white" style={{ backgroundColor: DARK }}>
      <span className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: YELLOW }} />
      <div className="container mx-auto px-6 md:px-12 max-w-screen-2xl pt-16 sm:pt-20 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 mb-14">
          <div className="sm:col-span-2">
            <div className="flex items-center mb-6">
              <img
                src="/logo-junquito-gas.webp"
                alt="Junquito Gas"
                width={600}
                height={320}
                className="h-16 w-auto object-contain" />

              <span className="w-px h-10 mx-4 bg-white/20" />
              <span className="text-2xl font-black tracking-tight">
                Junquito{' '}
                <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(90deg, #F59E0B, #EA580C)' }}>
                  Gas
                </span>
              </span>
            </div>
            <p className="max-w-md mb-8 leading-relaxed text-white/70">
              Comercialización de combustibles. Llevamos GLP y gasoil a hogares, negocios y operaciones
              en todo el país con nuestra propia flota, y ofrecemos gasolina y gasoil en nuestra Estación
              El Puente.
            </p>
            <div className="flex flex-wrap gap-3">
              {socials.map((s) =>
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full border border-white/20 text-white/85 transition-colors hover:border-[#FCEE02] hover:text-[#FCEE02]">

                  {s.label}
                </a>
              )}
            </div>
          </div>

          <nav aria-label="Navegación del sitio">
            <h4 className={headingClass}>Navegación</h4>
            <ul className="space-y-3.5 text-white/80">
              {navLinks.map((l) =>
              <li key={l.href}>
                  <a href={l.href} className={linkHover}>{l.label}</a>
                </li>
              )}
              <li>
                <Link to="/solicitar" className={linkHover}>Solicitar servicio</Link>
              </li>
              <li>
                <Link to="/contacto" className={linkHover}>Contacto</Link>
              </li>
            </ul>
          </nav>

          <div>
            <h4 className={headingClass}>Servicios</h4>
            <ul className="space-y-3.5 text-white/80">
              {services.map((item) =>
              <li key={item} className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: YELLOW }} />
                  {item}
                </li>
              )}
            </ul>
          </div>

          <div>
            <h4 className={headingClass}>Contacto</h4>
            <ul className="space-y-3.5 text-white/80">
              <li>
                <a href="tel:+18092472104" className={`flex items-center gap-2.5 ${linkHover}`}>
                  <Phone className="w-4 h-4 flex-shrink-0" style={{ color: YELLOW }} />
                  +1-809-247-2104
                </a>
              </li>
              <li>
                <a href="mailto:info@junquitogas.com" className={`flex items-center gap-2.5 ${linkHover}`}>
                  <Mail className="w-4 h-4 flex-shrink-0" style={{ color: YELLOW }} />
                  info@junquitogas.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: YELLOW }} />
                <span>
                  Av. Presidente Antonio Guzmán Fernández
                  <br />
                  Santiago De Los Caballeros, RD
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>&copy; 2026 Junquito Gas, S.R.L. · RNC 1-30-16152-6 · Todos los derechos reservados.</p>
          <div className="flex gap-8">
            <Link to="/privacidad" onClick={() => window.scrollTo(0, 0)} className={linkHover}>
              Política de Privacidad
            </Link>
            <Link to="/terminos" onClick={() => window.scrollTo(0, 0)} className={linkHover}>
              Términos de Servicio
            </Link>
          </div>
        </div>
      </div>
    </footer>);

}
