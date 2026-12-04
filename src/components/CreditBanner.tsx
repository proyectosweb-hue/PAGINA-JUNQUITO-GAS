import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { AnimateOnScroll } from './AnimateOnScroll';
import { ORANGE, RED, YELLOW, DARK } from './brand';
import { waLink, WhatsAppIcon } from './WhatsAppButton';

const perks = [
'GLP, gasoil y gasolina a crédito para tu empresa',
'Entrega con nuestra flota en todo el país',
'Solicitud en línea en pocos minutos'];


export function CreditBanner() {
  return (
    <section className="py-12 sm:py-20" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container mx-auto px-6 md:px-12 max-w-screen-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-16 items-center">
          <AnimateOnScroll direction="left">
            <div className="rounded-3xl overflow-hidden mx-auto max-w-[260px] sm:max-w-md lg:max-w-none" style={{ backgroundColor: '#EDEDEF' }}>
              <img
                src="/tarjeta-credito-comercial.webp"
                alt="Tarjeta de crédito comercial de Junquito Gas"
                width={900}
                height={900}
                loading="lazy"
                className="w-full aspect-square object-cover" />
              
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll direction="right">
            <span
              className="flex items-center gap-4 mb-5 text-xs sm:text-sm font-bold uppercase tracking-[0.2em]"
              style={{ color: 'var(--text-secondary)' }}>
              
              <span className="w-10 sm:w-14 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: ORANGE }} />
              Para empresas
            </span>
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05]"
              style={{ color: 'var(--text-primary)' }}>
              
              Crédito{' '}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(90deg, #F59E0B, #EA580C)' }}>
                comercial
              </span>
            </h2>
            <p className="mt-5 text-lg sm:text-xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Mantén tu negocio u operación abastecido sin interrupciones. Solicita tu línea de crédito y paga
              tus combustibles con facilidad.
            </p>
            <ul className="mt-7 space-y-3">
              {perks.map((p) =>
              <li key={p} className="flex items-start gap-3 font-semibold" style={{ color: 'var(--text-primary)' }}>
                  <span className="mt-0.5 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: YELLOW }}>
                    <Check className="w-4 h-4" style={{ color: DARK }} strokeWidth={3} />
                  </span>
                  {p}
                </li>
              )}
            </ul>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Link
                to="/solicitar"
                onClick={() => window.scrollTo(0, 0)}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-white text-sm font-black uppercase tracking-wider transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: RED, boxShadow: '0 16px 32px -14px rgba(236,36,36,0.8)' }}>
                
                Solicitar crédito
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href={waLink('Hola Junquito Gas, quiero información sobre el crédito comercial.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-sm font-black uppercase tracking-wider border-2 transition-colors hover:border-[#25D366]"
                style={{ borderColor: 'var(--border-color-strong)', color: 'var(--text-primary)' }}>
                
                <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                Más información
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>);

}
