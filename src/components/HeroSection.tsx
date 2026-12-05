import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { fuels, VIGENCIA } from './PricesSection'
import { scrollToId } from '../scroll'

const SHORT: Record<string, string> = {
  'Gas Licuado (GLP)': 'GLP',
  'Gasolina Premium': 'Gasolina Premium',
  'Gasolina Regular': 'Gasolina Regular',
  'Gasoil Óptimo': 'Gasoil Óptimo',
  'Gasoil Regular': 'Gasoil Regular',
}

// Franja de precios oficiales pegada al borde inferior de la portada
function PriceStrip() {
  const [glp, ...rest] = fuels
  return (
    <div className="surface shadow-lift overflow-hidden">
      <div className="grid grid-cols-2 lg:grid-cols-[1.25fr_1.1fr_repeat(4,1fr)]">
        {/* Encabezado */}
        <div className="col-span-2 lg:col-span-1 px-5 py-4 lg:py-6 lg:px-6 flex lg:flex-col items-center lg:items-start justify-between gap-2 border-b lg:border-b-0 lg:border-r rule">
          <div>
            <p className="text-[15px] font-bold" style={{ color: 'var(--text-primary)' }}>Precios oficiales</p>
            <p className="t-small">Semana {VIGENCIA}</p>
          </div>
          <button onClick={() => scrollToId('precios')} className="link-arrow text-sm lg:mt-auto">
            Ver detalle <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* GLP: producto principal */}
        <div className="col-span-2 lg:col-span-1 relative px-5 py-4 lg:py-6 lg:px-6 border-b lg:border-b-0 lg:border-r rule" style={{ backgroundColor: 'var(--bg-secondary)' }}>
          <span className="absolute left-0 top-0 bottom-0 w-[3px] lg:w-auto lg:h-[3px] lg:right-0 bg-[#FCEE02]" aria-hidden="true" />
          <div className="flex lg:block items-baseline justify-between">
            <p className="text-[13px] font-semibold" style={{ color: 'var(--text-secondary)' }}>GLP · por galón</p>
            <p className="lg:mt-2 tabular-nums" style={{ color: 'var(--text-primary)' }}>
              <span className="text-sm font-semibold mr-1" style={{ color: 'var(--text-muted)' }}>RD$</span>
              <span className="text-[30px] lg:text-[34px] font-extrabold tracking-[-0.03em]">{glp.price}</span>
            </p>
          </div>
        </div>

        {rest.map((f, i) => (
          <div
            key={f.name}
            className={`px-5 py-4 lg:py-6 lg:px-5 rule ${i % 2 === 0 ? 'border-r' : 'lg:border-r'} ${i < 2 ? 'border-b lg:border-b-0' : ''} ${i === 3 ? 'lg:border-r-0' : ''}`}
          >
            <p className="text-[13px] font-semibold" style={{ color: 'var(--text-secondary)' }}>{SHORT[f.name]}</p>
            <p className="mt-1 lg:mt-2 tabular-nums" style={{ color: 'var(--text-primary)' }}>
              <span className="text-xs font-semibold mr-1" style={{ color: 'var(--text-muted)' }}>RD$</span>
              <span className="text-[21px] lg:text-[24px] font-bold tracking-[-0.02em]">{f.price}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export function HeroSection() {
  const navigate = useNavigate()
  return (
    <section className="relative" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="relative bg-[#251F1F] on-dark overflow-hidden">
        <img
          src="/hero-estacion.webp"
          srcSet="/hero-estacion-800.webp 800w, /hero-estacion-1200.webp 1200w, /hero-estacion.webp 1920w"
          sizes="100vw"
          width={1920}
          height={1080}
          alt="Estación Herradura Gas de Junquito Gas"
          {...{ fetchpriority: "high" }}
          className="absolute inset-0 w-full h-full object-cover object-[62%_45%] lg:object-[60%_50%]"
        />
        {/* Oscurecido para que el texto se lea sobre la foto */}
        <div
          className="absolute inset-0 lg:hidden"
          style={{ background: 'linear-gradient(180deg, rgba(37,31,31,0.25) 0%, rgba(37,31,31,0.55) 38%, rgba(37,31,31,0.94) 72%)' }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 hidden lg:block"
          style={{ background: 'linear-gradient(90deg, rgba(37,31,31,0.94) 0%, rgba(37,31,31,0.82) 34%, rgba(37,31,31,0.2) 64%, rgba(37,31,31,0) 100%)' }}
          aria-hidden="true"
        />

        <div className="wrap relative pt-48 pb-28 sm:pt-56 lg:pt-28 lg:pb-40 xl:pb-44 lg:min-h-[640px] flex items-end lg:items-center">
          <div className="max-w-[600px]">
            <p className="eyebrow">Comercialización de combustibles</p>
            <h1 className="t-display text-white mt-5">Energía que mueve tu día.</h1>
            <p className="mt-5 text-[17px] sm:text-[19px] leading-[1.6] text-white/80 max-w-[540px]">
              <span className="hidden sm:inline">
                Ofrecemos GLP, gasolina y gasoil de alta calidad para hogares, vehículos y negocios, con suministro
                confiable, seguridad y un excelente servicio en nuestras estaciones de República Dominicana.
              </span>
              <span className="sm:hidden">GLP, gasolina y gasoil para hogares, vehículos y negocios, con entrega en todo el país.</span>
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  navigate('/solicitar')
                  window.scrollTo(0, 0)
                }}
                className="btn-primary"
              >
                Solicitar servicio
                <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={() => scrollToId('estaciones')} className="btn-secondary">
                Ver estaciones
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap relative z-10 -mt-16 lg:-mt-20">
        <PriceStrip />
      </div>
    </section>
  )
}
