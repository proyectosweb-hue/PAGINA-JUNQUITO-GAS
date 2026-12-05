import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { waLink, WhatsAppIcon } from './WhatsAppButton';

const perks = [
{ title: 'Todos los combustibles', text: 'GLP, gasoil y gasolina a crédito para tu empresa.' },
{ title: 'Entrega con flota propia', text: 'Llevamos el combustible a tu negocio u operación en todo el país.' },
{ title: 'Solicitud en línea', text: 'Completa el formulario en pocos minutos y te contactamos.' }];


export function CreditBanner() {
  return (
    <section className="section bg-[#251F1F] text-white on-dark">
      <div className="wrap grid lg:grid-cols-[7fr_5fr] gap-12 lg:gap-20 items-center">
        <div>
          <p className="eyebrow">Para empresas</p>
          <h2 className="t-h2 mt-4 text-white max-w-[560px]">Crédito comercial para que tu operación no se detenga</h2>
          <p className="mt-5 text-[17px] sm:text-[19px] leading-[1.6] text-white/75 max-w-[540px]">
            Mantén tu negocio u operación abastecido sin interrupciones. Solicita tu línea de crédito y paga tus combustibles
            con facilidad.
          </p>

          <dl className="mt-10 grid sm:grid-cols-3 gap-px bg-white/15 border border-white/15">
            {perks.map((p) =>
            <div key={p.title} className="bg-[#251F1F] p-5">
                <dt className="font-bold text-[16px] text-white">{p.title}</dt>
                <dd className="mt-2 text-[14px] leading-[1.55] text-white/65">{p.text}</dd>
              </div>
            )}
          </dl>

          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <Link to="/solicitar" onClick={() => window.scrollTo(0, 0)} className="btn-primary">
              Solicitar crédito <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={waLink('Hola Junquito Gas, quiero información sobre el crédito comercial.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary">
              <WhatsAppIcon className="w-5 h-5" /> Más información
            </a>
          </div>
        </div>

        <figure className="relative max-w-[420px] lg:max-w-none mx-auto w-full">
          <img
            src="/tarjeta-credito-comercial.webp"
            alt="Tarjeta de crédito comercial de Junquito Gas"
            width={900}
            height={900}
            loading="lazy"
            className="w-full aspect-square object-cover rounded-md" />
          <figcaption className="mt-3 text-[13px] text-white/50">Línea de crédito sujeta a evaluación y aprobación.</figcaption>
        </figure>
      </div>
    </section>);

}
