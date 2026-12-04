import React from 'react';
import { ShieldCheck, HeadphonesIcon, Fuel } from 'lucide-react';
import { AnimateOnScroll } from './AnimateOnScroll';
import { DARK, ORANGE, RED, YELLOW, SectionHeading } from './brand';

const services = [
{
  title: 'Combustibles de calidad',
  description:
  'Además de ofrecer GLP, también operamos bajo la marca NEXT, suministrando gasolina y gasoil de alta calidad. Nuestro compromiso es brindar combustibles confiables, seguridad y un excelente servicio en cada una de nuestras estaciones.',
  icon: Fuel,
  color: ORANGE,
  fg: '#FFFFFF'
},
{
  title: 'Servicio al cliente superior',
  description:
  'Nos enorgullecemos de ofrecer un servicio al cliente excepcional. Nuestro equipo capacitado está comprometido a satisfacer sus necesidades de combustible y responder a sus consultas con prontitud y profesionalismo.',
  icon: HeadphonesIcon,
  color: RED,
  fg: '#FFFFFF'
},
{
  title: 'Seguridad y confianza',
  description:
  'La seguridad de nuestros clientes es nuestra principal prioridad. Implementamos rigurosos estándares de seguridad y control de calidad para garantizar que cada transacción de combustible sea segura y confiable.',
  icon: ShieldCheck,
  color: YELLOW,
  fg: DARK
}];


export function ServicesSection() {
  return (
    <section
      className="py-20 sm:py-24 transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-primary)' }}>

      <div className="container mx-auto px-6 md:px-12 max-w-screen-2xl">
        <AnimateOnScroll>
          <SectionHeading
            kicker="Lo que ofrecemos"
            title="Nuestros"
            accent="servicios"
            description="Comprometidos con ofrecer productos de la más alta calidad y un servicio excepcional a nuestros clientes." />

        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {services.map((service, index) =>
          <AnimateOnScroll key={service.title} delay={index * 0.1} direction="up">
              <div
              className="h-full rounded-2xl p-7 sm:p-8 border transition-colors duration-300 hover:border-[#FB900D]"
              style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>

                <span
                className="inline-flex w-14 h-14 rounded-2xl items-center justify-center mb-6"
                style={{ backgroundColor: service.color }}>

                  <service.icon className="w-7 h-7" style={{ color: service.fg }} strokeWidth={2} />
                </span>
                <h3
                className="text-xl sm:text-2xl font-black tracking-tight mb-3"
                style={{ color: 'var(--text-primary)' }}>

                  {service.title}
                </h3>
                <p
                className="leading-relaxed text-sm sm:text-base"
                style={{ color: 'var(--text-secondary)' }}>

                  {service.description}
                </p>
              </div>
            </AnimateOnScroll>
          )}
        </div>
      </div>
    </section>);

}
