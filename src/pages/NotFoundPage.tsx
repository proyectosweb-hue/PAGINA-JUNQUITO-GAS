import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, Fuel } from 'lucide-react';
import { Footer } from '../components/Footer';
import { ORANGE, RED, YELLOW } from '../components/brand';
import { waLink, WhatsAppIcon } from '../components/WhatsAppButton';

export function NotFoundPage() {
  return (
    <div className="min-h-screen transition-colors duration-300" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <section className="pt-28 md:pt-[148px] lg:pt-[164px] pb-20 sm:pb-24" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-10 lg:gap-16 items-center">
            <div className="relative mx-auto w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[400px]">

              <img
                src="/dispensador-404.webp"
                alt="Dispensador de GLP de Junquito Gas con la pantalla marcando 404"
                width={640}
                height={960}
                className="relative w-full h-auto" />

            </div>

            <div className="text-center lg:text-left">
              <p className="eyebrow">Error 404</p>
              <h1
                className="t-h1 mt-5"
                style={{ color: 'var(--text-primary)' }}>

                Esta página se quedó sin gas
              </h1>
              <p className="t-lead mt-5 max-w-xl mx-auto lg:mx-0">
                La dirección que buscas no existe o cambió de lugar. Pero no te preocupes: el GLP y el gasoil
                siguen llegando a domicilio.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <Link
                  to="/"
                  onClick={() => window.scrollTo(0, 0)}
                  className="btn-primary">

                  
                  Volver al inicio
                </Link>
                <a
                  href="/#precios"
                  className="btn-secondary">

                  
                  Ver precios
                </a>
              </div>

              <a
                href={waLink('Hola Junquito Gas, quisiera información.')}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 link-arrow text-sm"
                style={{ color: 'var(--text-primary)' }}>

                <WhatsAppIcon className="w-4 h-4 text-[#1FAF54]" />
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
