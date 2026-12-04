import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, Fuel } from 'lucide-react';
import { Footer } from '../components/Footer';
import { ORANGE, RED, YELLOW } from '../components/brand';
import { waLink, WhatsAppIcon } from '../components/WhatsAppButton';

export function NotFoundPage() {
  return (
    <div className="min-h-screen transition-colors duration-300" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <section className="pt-28 sm:pt-36 pb-20 sm:pb-24" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container mx-auto px-6 md:px-12 max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-10 lg:gap-16 items-center">
            <div className="relative mx-auto w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[400px]">
              <span
                className="absolute inset-x-6 bottom-2 top-1/3 rounded-full blur-3xl opacity-30"
                style={{ backgroundColor: ORANGE }}
                aria-hidden="true" />

              <img
                src="/dispensador-404.webp"
                alt="Dispensador de GLP de Junquito Gas con la pantalla marcando 404"
                width={640}
                height={960}
                className="relative w-full h-auto" />

            </div>

            <div className="text-center lg:text-left">
              <span
                className="inline-flex items-center gap-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em]"
                style={{ color: 'var(--text-secondary)' }}>

                <span className="w-10 sm:w-14 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: YELLOW }} />
                Error 404
              </span>
              <h1
                className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05]"
                style={{ color: 'var(--text-primary)' }}>

                Esta página se quedó{' '}
                <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(90deg, #F59E0B, #EA580C)' }}>
                  sin gas
                </span>
              </h1>
              <p className="mt-5 text-lg sm:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0" style={{ color: 'var(--text-secondary)' }}>
                La dirección que buscas no existe o cambió de lugar. Pero no te preocupes: el GLP y el gasoil
                siguen llegando a domicilio.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <Link
                  to="/"
                  onClick={() => window.scrollTo(0, 0)}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-white text-sm font-black uppercase tracking-wider transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: RED, boxShadow: '0 16px 32px -14px rgba(236,36,36,0.8)' }}>

                  <Home className="w-5 h-5" />
                  Volver al inicio
                </Link>
                <a
                  href="/#precios"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-sm font-black uppercase tracking-wider border-2 transition-colors hover:border-[#FB900D]"
                  style={{ borderColor: 'var(--border-color-strong)', color: 'var(--text-primary)' }}>

                  <Fuel className="w-5 h-5" style={{ color: ORANGE }} />
                  Ver precios
                </a>
              </div>

              <a
                href={waLink('Hola Junquito Gas, quisiera información.')}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold underline underline-offset-4 decoration-[#25D366] decoration-2 transition-opacity hover:opacity-80"
                style={{ color: 'var(--text-primary)' }}>

                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                ¿Necesitas ayuda? Escríbenos por WhatsApp
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>);

}
