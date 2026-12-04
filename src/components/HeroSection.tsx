import { useNavigate } from 'react-router-dom'
import { ArrowRight, Cylinder, Car, Building2 } from 'lucide-react'
import { fuels, VIGENCIA } from './PricesSection'

// Colores de la marca (los mismos de --color-* en index.css)
const DARK = '#251F1F'
const RED = '#EC2424'
const YELLOW = '#FCEE02'
const ORANGE = '#FB900D'

const features = [
  {
    icon: Cylinder,
    bg: ORANGE,
    fg: '#FFFFFF',
    title: 'GLP para hogares',
    text: 'Energía segura, eficiente y confiable para tu hogar.',
  },
  {
    icon: Car,
    bg: RED,
    fg: '#FFFFFF',
    title: 'Combustibles para vehículos',
    text: 'Gasolina y gasoil de alta calidad para un mejor desempeño.',
  },
  {
    icon: Building2,
    bg: YELLOW,
    fg: DARK,
    title: 'Soluciones para negocios',
    text: 'Suministro de combustibles y GLP adaptado a las necesidades de tu empresa.',
  },
]

function PriceRow({ label, sub, price, big }: { label: string; sub?: string; price: string; big?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <div className="min-w-0">
        <span
          className={big ? 'block text-xl xl:text-2xl font-black' : 'block text-base xl:text-lg font-semibold'}
          style={{ color: 'var(--text-primary)' }}
        >
          {label}
        </span>
        {sub && (
          <span className="hidden sm:block text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            {sub}
          </span>
        )}
      </div>
      <span className="whitespace-nowrap tabular-nums" style={{ color: 'var(--text-primary)' }}>
        <span className="text-xs font-semibold mr-1.5" style={{ color: 'var(--text-muted)' }}>
          RD$
        </span>
        <span className={big ? 'text-3xl xl:text-4xl font-black' : 'text-xl xl:text-2xl font-bold'}>{price}</span>
      </span>
    </div>
  )
}

function GroupLabel({ color, children }: { color: string; children: string }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <span className="w-1 h-4 rounded-full" style={{ backgroundColor: color }} />
      <span
        className="text-[11px] font-bold uppercase tracking-[0.18em]"
        style={{ color: 'var(--text-muted)' }}
      >
        {children}
      </span>
      <span className="flex-1 h-px" style={{ backgroundColor: 'var(--border-color)' }} />
    </div>
  )
}

function PriceCard() {
  const [glp, premium, regular, optimo, gasoilRegular] = fuels
  return (
    <div
      className="w-full rounded-3xl overflow-hidden shadow-2xl"
      style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
    >
      {/* Encabezado */}
      <div className="relative px-6 xl:px-7 py-5" style={{ backgroundColor: DARK }}>
        <span className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: YELLOW }} />
        <div className="flex items-center justify-between gap-4">
          <span className="text-base sm:text-lg xl:text-xl font-black uppercase tracking-wide text-white whitespace-nowrap">
            Precios de hoy
          </span>
          <span className="text-right text-xs leading-snug text-white/70">
            Semana
            <span className="block text-sm font-semibold text-white whitespace-nowrap">{VIGENCIA}</span>
          </span>
        </div>
      </div>

      <div className="px-6 xl:px-7 pt-5 pb-6 space-y-5">
        {/* GLP destacado */}
        <div
          className="rounded-2xl px-5 py-4 border-l-4"
          style={{ backgroundColor: 'rgba(251,144,13,0.08)', borderColor: ORANGE }}
        >
          <PriceRow label="GLP" sub="Gas licuado de petróleo" price={glp.price} big />
        </div>

        <div>
          <GroupLabel color={RED}>Gasolina</GroupLabel>
          <div className="space-y-3 pl-4 pr-5">
            <PriceRow label="Premium" price={premium.price} />
            <PriceRow label="Regular" price={regular.price} />
          </div>
        </div>

        <div>
          <GroupLabel color={DARK}>Gasoil</GroupLabel>
          <div className="space-y-3 pl-4 pr-5">
            <PriceRow label="Óptimo" price={optimo.price} />
            <PriceRow label="Regular" price={gasoilRegular.price} />
          </div>
        </div>
      </div>

      <div
        className="px-6 xl:px-7 py-3 text-xs flex items-center justify-between gap-3 border-t"
        style={{ color: 'var(--text-muted)', borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}
      >
        <span>Fuente: MICM · Precio por galón</span>
        <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: 'var(--text-secondary)' }}>
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          Vigente
        </span>
      </div>
    </div>
  )
}

export function HeroSection() {
  const navigate = useNavigate()

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <section className="relative w-full overflow-hidden" style={{ backgroundColor: DARK }}>
        {/* Fondo en pantallas grandes: foto + franjas diagonales */}
        <div className="hidden lg:block absolute inset-0" aria-hidden="true">
          <img
            src="/hero-estacion.webp"
            alt=""
            className="absolute inset-y-0 right-0 w-[62%] h-full object-cover object-[8%_50%]"
          />
          <div
            className="absolute inset-0 [clip-path:polygon(44%_100%,55.5%_86%,54.5%_100%)] xl:[clip-path:polygon(36%_100%,48%_86%,46.5%_100%)]"
            style={{ backgroundColor: ORANGE }}
          />
          <div
            className="absolute inset-0 [clip-path:polygon(0_0,67%_0,53.2%_100%,0_100%)] xl:[clip-path:polygon(0_0,60%_0,45.2%_100%,0_100%)]"
            style={{ backgroundColor: YELLOW }}
          />
          <div
            className="absolute inset-0 [clip-path:polygon(0_0,64%_0,52%_100%,0_100%)] xl:[clip-path:polygon(0_0,57%_0,44%_100%,0_100%)]"
            style={{ backgroundColor: DARK }}
          />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-screen-2xl py-14 sm:py-16 lg:py-24 xl:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Texto */}
            <div className="lg:max-w-[440px] xl:max-w-[500px] 2xl:max-w-[600px]">
              <span className="flex items-center gap-4 mb-6 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-white/90">
                <span className="w-10 sm:w-14 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: YELLOW }} />
                Comercialización de combustibles
              </span>

              <h1 className="text-5xl sm:text-6xl 2xl:text-[5.25rem] font-black tracking-tight leading-[1.02] text-white mb-6">
                Energía que mueve <span style={{ color: YELLOW }}>tu día.</span>
              </h1>

              <p className="text-lg sm:text-xl leading-relaxed text-white/85 mb-9">
                Ofrecemos <strong className="text-white">GLP, gasolina y gasoil</strong> de alta
                calidad para hogares, vehículos y negocios, con suministro confiable, seguridad y un
                excelente servicio en nuestras estaciones de República Dominicana.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => {
                    navigate('/solicitar')
                    window.scrollTo(0, 0)
                  }}
                  className="group inline-flex items-center justify-center gap-2 px-6 xl:px-7 py-4 rounded-xl text-white text-sm xl:text-base font-black uppercase tracking-wider whitespace-nowrap transition-transform duration-200 hover:-translate-y-0.5"
                  style={{ backgroundColor: RED, boxShadow: '0 16px 32px -14px rgba(236,36,36,0.8)' }}
                >
                  Solicitar servicio
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => scrollToSection('estaciones')}
                  className="inline-flex items-center justify-center px-6 xl:px-7 py-4 rounded-xl text-white text-sm xl:text-base font-black uppercase tracking-wider whitespace-nowrap border-2 border-white/90 transition-colors duration-200 hover:bg-white hover:text-[#251F1F]"
                >
                  Ver estaciones
                </button>
              </div>
            </div>

            {/* Foto en celular */}
            <img
              src="/hero-estacion.webp"
              alt="Estación Herradura Gas"
              className="lg:hidden w-full h-56 sm:h-72 object-cover object-[40%_55%] rounded-2xl"
            />

            {/* Tarjeta de precios */}
            <div className="lg:justify-self-end w-full lg:max-w-[420px] xl:max-w-[460px]">
              <PriceCard />
            </div>
          </div>
        </div>
      </section>

      {/* Franja de servicios */}
      <div style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="container mx-auto px-6 md:px-12 max-w-screen-2xl py-10 sm:py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
            {features.map((f, i) => (
              <div
                key={f.title}
                className={`flex items-start gap-5 ${i > 0 ? 'md:pl-8 md:border-l' : ''} ${i < 2 ? 'md:pr-8' : ''}`}
                style={{ borderColor: 'var(--border-color)' }}
              >
                <span
                  className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: f.bg }}
                >
                  <f.icon className="w-7 h-7" style={{ color: f.fg }} strokeWidth={2} />
                </span>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black mb-1.5" style={{ color: 'var(--text-primary)' }}>
                    {f.title}
                  </h3>
                  <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {f.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
